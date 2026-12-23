import { NextResponse } from 'next/server';
import { getJourneys, getSiteSettings } from '@/lib/content';
import { readJsonBody, text, sameOrigin, tooManyRequests } from '@/lib/api';
import { deliver, isDeliveryConfigured, type FormPayload } from '@/lib/delivery';
import {
  EMAIL_PATTERN,
  internationalPhone,
  journeyFormLimits as limits,
  privacyConsent,
  privacyConsentText,
} from '@/lib/forms';
import {
  addOnOf,
  departureOf,
  destinationOf,
  featureDateOf,
  readAttribution,
  requestOrigin,
  sitePath,
  topicOf,
  wayOf,
} from '@/lib/requestInput';

/**
 * Requests: the request pop-up, opened from every "Request your place",
 * "Plan a private journey" and "Bespoke private travel" button and the
 * Experiences pages' buttons (the client's list of 21 December 2026, B1), and
 * the long form on /plan.
 *
 * - The pop-up sends `form: 'request'`, with what its button was about (a
 *   journey's `journeySlug` and `departure`, its `addOn`, or a `way`, `topic`,
 *   `date` or `destination`), the guest's name, email, phone, guests and
 *   message, the `page`, where the visit came from, and `consent: true` for
 *   the Privacy Policy tick box. Name and email are required.
 * - The /plan form sends no `form` field; its own fields are folded into the
 *   message.
 * - The journey pop-ups of before 21 December 2026 sent `form` 'enquiry',
 *   'group' or 'private'; a page still open from then is read as a request.
 *
 * Each is validated, bounded and rate-limited here, then handed to `deliver()`
 * in src/lib/delivery.ts, which posts one payload (kind 'request') to
 * ENQUIRY_WEBHOOK_URL. What a button was about is kept only when it is one of
 * the site's own (lib/requestInput), since the guest's automatic reply names it.
 *
 * The response is truthful about delivery:
 *   200 { ok: true, delivered: true, confirmation } — accepted and forwarded;
 *                                         `confirmation` when the webhook says
 *                                         it emailed the guest
 *   200 { ok: true, delivered: false }  — accepted, but NO webhook is set: the
 *                                         request exists only as an anonymous
 *                                         log line, and the form offers it as
 *                                         a ready-written email instead
 *   422 { error }                        — a field is missing or not valid; the
 *                                         error is a sentence the form shows
 *   502 { error }                        — the webhook failed; the form shows
 *                                         its "email us" fallback
 * Logs never carry the person's details.
 */

/** Room for the webhook's 25 seconds (lib/delivery) and the checks around it. */
export const maxDuration = 30;

const PARTY = new Set(['Couple', 'Friends', 'Family', 'Solo']);

/** The journey pop-ups' `form` values before 21 December 2026. */
const OLD_JOURNEY_FORMS = new Set(['enquiry', 'group', 'private']);

function refuse(error: string) {
  return NextResponse.json({ error }, { status: 422 });
}

function answer(result: Awaited<ReturnType<typeof deliver>>, email: string) {
  if (!result.delivered && result.reason === 'failed') {
    return NextResponse.json(
      { error: `That didn’t send. Please email ${email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({
    ok: true,
    delivered: result.delivered,
    confirmation: result.delivered && result.guestEmailed,
  });
}

/** Guests as typed or chosen: a whole number from 1 to `max`, nothing, or 'invalid'. */
function guestsOf(value: unknown, max: number): number | undefined | 'invalid' {
  if (value === undefined || value === null || value === '') return undefined;
  const n = typeof value === 'string' ? Number(value.trim()) : value;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1) return 'invalid';
  return n > max ? 'invalid' : n;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (tooManyRequests(request, 'enquiry')) {
    return NextResponse.json({ error: 'Please try again in a minute.' }, { status: 429 });
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;
  const data = body.value;

  // Honeypot: a real browser never fills it. Answer exactly as a success
  // would, so the bot learns nothing.
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return NextResponse.json({ ok: true, delivered: isDeliveryConfigured('enquiry') });
  }

  if (data.form === undefined) return planEnquiry(data, request);
  if (
    data.form === 'request' ||
    (typeof data.form === 'string' && OLD_JOURNEY_FORMS.has(data.form))
  ) {
    return popupRequest(data, request);
  }
  return refuse('This form could not be sent. Please email us instead.');
}

/**
 * The request pop-up. The refusals are the sentences the pop-up shows beside
 * its fields, for a browser that skipped those checks.
 */
async function popupRequest(data: Record<string, unknown>, request: Request) {
  const [site, journeys] = await Promise.all([getSiteSettings(), getJourneys()]);

  const slug = text(data.journeySlug ?? data.slug, 120);
  const journey = slug ? journeys.find((j) => j.slug === slug) : undefined;
  if (slug && !journey) {
    return refuse(`This journey can’t be requested here just now. Please email ${site.email}.`);
  }

  const name = text(data.name, limits.name) ?? '';
  const email = text(data.email, limits.email) ?? '';
  const phoneRaw = text(data.phone, limits.phone);
  const phone = phoneRaw ? internationalPhone(phoneRaw) : null;
  const guests = guestsOf(data.guests, site.maxGuests);
  const message = text(data.message ?? data.notes, limits.notes);

  if (!name) return refuse('Please enter your name.');
  if (!EMAIL_PATTERN.test(email)) {
    return refuse('Please enter an email address like name@example.com.');
  }
  if (phoneRaw && !phone) {
    return refuse(
      'Please check the phone number. Use digits, and choose the country code beside it.',
    );
  }
  if (guests === 'invalid') {
    return refuse(`Please choose from 1 to ${site.maxGuests} guests, or tell us in your message.`);
  }
  if (data.consent !== true) return refuse(privacyConsent.unticked);

  // What the button was about: only the site's own values are kept.
  const date = journey
    ? departureOf(journey, text(data.departure, 120))
    : featureDateOf(text(data.date, 120));
  const addOn = journey
    ? addOnOf(
        journey,
        text(data.addOn, 120) ?? (Array.isArray(data.addOns) ? data.addOns : undefined),
      )
    : undefined;
  const page = sitePath(data.page) ?? '/';

  const payload: FormPayload = {
    kind: 'request',
    form: 'request',
    name,
    email,
    phone: phone ?? undefined,
    guests,
    message,
    journey: journey?.title,
    journeySlug: journey?.slug,
    date,
    destination: destinationOf(text(data.destination, 120)),
    way: wayOf(text(data.way, 120)),
    topic: topicOf(text(data.topic, 200)),
    addOn,
    page,
    pageUrl: `${requestOrigin(request, site.url)}${page}`,
    ...readAttribution(data),
    consent: privacyConsentText,
    sentAt: new Date().toISOString(),
  };
  const result = await deliver('enquiry', payload);

  // No personal data: what the request was about, its shape, the channel
  // that brought the traveler in, and whether it went anywhere.
  console.info('[peaks2shores] request received', {
    form: 'request',
    journey: journey?.slug ?? 'private',
    way: payload.way,
    hasDate: Boolean(date),
    guests,
    hasMessage: Boolean(message),
    hasPhone: Boolean(phone),
    page,
    source: payload.source,
    delivered: result.delivered,
    at: payload.sentAt,
  });

  return answer(result, site.email);
}

/**
 * The long form on /plan. Its own questions (traveling as, when, how they
 * heard of us) go to the team as the first lines of the message.
 */
async function planEnquiry(data: Record<string, unknown>, request: Request) {
  const [site, journeys] = await Promise.all([getSiteSettings(), getJourneys()]);

  const name = text(data.name, 200) ?? '';
  const email = text(data.email, 254) ?? '';
  const party = typeof data.party === 'string' && PARTY.has(data.party) ? data.party : undefined;
  const journey = journeys.find((j) => j.title === data.journey);
  const notes = text(data.notes, 2000);
  const phoneRaw = text(data.phone, 40);
  const phone = phoneRaw && /^[+()\d\s.-]{6,40}$/.test(phoneRaw) ? phoneRaw : undefined;
  const travelWindow = text(data.travelWindow, 120);
  const heardFrom = text(data.heardFrom, 120);
  const guests = guestsOf(data.guests, site.maxGuests);

  if (!name) return refuse('A name is required.');
  if (!EMAIL_PATTERN.test(email)) return refuse('A valid email address is required.');
  if (data.consent !== true) return refuse(privacyConsent.unticked);

  // The dates the form was opened with go in their own column. Anything else
  // typed there stays in the message: `date` is repeated in the automatic reply,
  // so it is only ever one of the journey's own departures.
  const date = journey ? departureOf(journey, travelWindow) : undefined;

  const message = [
    party && `Traveling as: ${party}`,
    travelWindow && !date && `When: ${travelWindow}`,
    heardFrom && `Heard about us: ${heardFrom}`,
    notes,
  ]
    .filter(Boolean)
    .join('\n');
  const page = sitePath(data.page) ?? '/plan';

  const payload: FormPayload = {
    kind: 'request',
    form: 'plan',
    name,
    email,
    phone,
    guests: guests === 'invalid' ? undefined : guests,
    message: message || undefined,
    journey: journey?.title,
    journeySlug: journey?.slug,
    date,
    page,
    pageUrl: `${requestOrigin(request, site.url)}${page}`,
    ...readAttribution(data),
    consent: privacyConsentText,
    sentAt: new Date().toISOString(),
  };
  const result = await deliver('enquiry', payload);

  console.info('[peaks2shores] request received', {
    form: 'plan',
    journey: journey?.slug ?? 'private',
    party,
    guests: payload.guests,
    hasMessage: Boolean(notes),
    hasPhone: Boolean(phone),
    source: payload.source,
    delivered: result.delivered,
    at: payload.sentAt,
  });

  return answer(result, site.email);
}
