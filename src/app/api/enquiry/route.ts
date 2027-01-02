import { NextResponse } from 'next/server';
import { getJourneys, getSiteSettings } from '@/lib/content';
import { readJsonBody, text, sameOrigin, tooManyRequests } from '@/lib/api';
import { deliver, isDeliveryConfigured, type FormPayload } from '@/lib/delivery';
import {
  EMAIL_PATTERN,
  internationalPhone,
  journeyFormLimits as limits,
  newsletterConsentText,
  privacyConsent,
  privacyConsentText,
} from '@/lib/forms';
import { acknowledgeGuest, isInquiryEmailOn, notifyTeam } from '@/lib/inquiryEmails';
import { VILLA_INQUIRY_HREF } from '@/lib/links';
import { newsletterAccepted, subscribeToCircle } from '@/lib/mailchimp';
import {
  addOnOf,
  departureOf,
  destinationOf,
  featureDateOf,
  readAttribution,
  requestOrigin,
  sitePath,
  topicOf,
  villaRegions,
  villasWay,
  wayOf,
} from '@/lib/requestInput';
import {
  VILLA_FORM,
  VILLA_UNDECIDED,
  villaBedrooms,
  villaFlexibility,
  villaLimits,
  villaNewsletter,
  villaParty,
  villaWishes,
} from '@/lib/villaInquiry';

/**
 * Requests: the request pop-up, opened from every "Request your place",
 * "Plan a private journey" and "Bespoke private travel" button and the
 * Experiences pages' buttons (the client's list of 21 December 2026, B1), the
 * long form on /plan, and the villa inquiry form.
 *
 * - The pop-up sends `form: 'request'`, with what its button was about (a
 *   journey's `journeySlug` and `departure`, its `addOn`, or a `way`, `topic`,
 *   `date` or `destination`), the guest's name, email, phone, guests and
 *   message, the `page`, where the visit came from, `consent: true` for the
 *   Privacy Policy tick box, and `newsletter`, true only when the newsletter
 *   box of its own was ticked. Name and email are required.
 * - The /plan form sends no `form` field; its own fields are folded into the
 *   message.
 * - The villa inquiry form (/experiences/villas/inquiry) sends `form: 'villa'`:
 *   name, email and phone; the destinations, amenities and services ticked;
 *   the dates and how far they can move; adults, children, bedrooms and a
 *   budget; a message; `consent: true`, and `newsletter`, true only when that
 *   box of its own was ticked. Its answers are folded into the message too.
 * - The journey pop-ups of before 21 December 2026 sent `form` 'enquiry',
 *   'group' or 'private'; a page still open from then is read as a request.
 *
 * Each is validated, bounded and rate-limited here, then handed to `deliver()`
 * in src/lib/delivery.ts, which posts one payload (kind 'request') to
 * ENQUIRY_WEBHOOK_URL. What a button was about is kept only when it is one of
 * the site's own (lib/requestInput), since the guest's automatic reply names it.
 *
 * Beside the webhook, and only once each is set up (the client's request of 31
 * December 2026; docs/integrations/mailchimp-setup.md), `handOn()` also:
 * - emails the team about the request, and acknowledges it to the guest,
 *   through Mailchimp Transactional (src/lib/inquiryEmails.ts). Off by
 *   default. A request then counts as received when the webhook took it or the
 *   team's note went out, and the guest is not written to twice;
 * - adds the guest to the Mailchimp audience (src/lib/mailchimp.ts) when, and
 *   only when, the newsletter box of the request pop-up or of the villa
 *   inquiry form was ticked. No other request reaches Mailchimp's audience: a
 *   request is not a sign-up, and the /plan form has no such box. The answer
 *   then carries `newsletter`: 'subscribed' or 'pending'.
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

/**
 * Room for the webhook's 25 seconds (lib/delivery), the guest's
 * acknowledgement after it (4 seconds at most, lib/inquiryEmails) and the
 * checks around them.
 */
export const maxDuration = 35;

const PARTY = new Set(['Couple', 'Friends', 'Family', 'Solo']);

/** The journey pop-ups' `form` values before 21 December 2026. */
const OLD_JOURNEY_FORMS = new Set(['enquiry', 'group', 'private']);

function refuse(error: string) {
  return NextResponse.json({ error }, { status: 422 });
}

/**
 * Hands a request on: to the webhook as before and, beside it, to what
 * Mailchimp is switched on for. `newsletter` is true only when the guest
 * ticked a newsletter box of its own; without it the audience is not touched.
 * While Mailchimp is not set up, this is `deliver()` and nothing more.
 */
async function handOn(payload: FormPayload, newsletter = false) {
  const [result, team, circle] = await Promise.all([
    deliver('enquiry', payload),
    notifyTeam(payload),
    subscribeToCircle(payload, { optIn: newsletter }),
  ]);
  // Received: in the Sheet (the webhook), or in the team's inbox.
  const received = result.delivered || team === 'sent';
  const replied = result.delivered && result.guestEmailed;
  // Only a request that has reached us is acknowledged, and only once.
  const guest = received ? await acknowledgeGuest(payload, { alreadyEmailed: replied }) : 'skipped';
  return {
    result,
    received,
    confirmation: replied || guest === 'sent',
    newsletter: newsletterAccepted(circle) ? circle.outcome : undefined,
  };
}

function answer(sent: Awaited<ReturnType<typeof handOn>>, email: string) {
  const { result } = sent;
  if (!sent.received && !result.delivered && result.reason === 'failed') {
    return NextResponse.json(
      { error: `That didn’t send. Please email ${email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({
    ok: true,
    delivered: sent.received,
    confirmation: sent.confirmation,
    ...(sent.newsletter ? { newsletter: sent.newsletter } : {}),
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
  // would, so the bot learns nothing. The villa inquiry, a long form on a
  // page of its own, never answers `delivered: true` here: should a browser
  // ever fill the field for a person, "received" would be untrue, and the
  // page offers the same details as an email instead.
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    const delivered =
      data.form !== VILLA_FORM && (isDeliveryConfigured('enquiry') || isInquiryEmailOn());
    return NextResponse.json({ ok: true, delivered });
  }

  if (data.form === undefined) return planEnquiry(data, request);
  if (data.form === VILLA_FORM) return villaInquiry(data, request);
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
 * its fields, for a browser that skipped those checks. The newsletter has a
 * box of its own (the client's request of 31 December 2026): only a guest who
 * ticked it is marked for The Circle, and only then does its sentence join the
 * record of consent.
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
  const newsletter = data.newsletter === true;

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
    joinCircle: newsletter || undefined,
    page,
    pageUrl: `${requestOrigin(request, site.url)}${page}`,
    ...readAttribution(data),
    consent: newsletter ? `${privacyConsentText} ${newsletterConsentText}` : privacyConsentText,
    sentAt: new Date().toISOString(),
  };
  const sent = await handOn(payload, newsletter);
  const { result } = sent;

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
    newsletter,
    page,
    source: payload.source,
    delivered: result.delivered,
    at: payload.sentAt,
  });

  return answer(sent, site.email);
}

/** The values sent that are among `allowed`, in the order of `allowed`. */
function chosenFrom(sent: unknown, allowed: readonly string[]) {
  const asked = Array.isArray(sent) ? sent.slice(0, 40) : [];
  return allowed.filter((value) => asked.includes(value));
}

/** The value sent when it is one of `allowed`. */
function oneOf(sent: unknown, allowed: readonly string[]) {
  return typeof sent === 'string' && allowed.includes(sent) ? sent : undefined;
}

/** The whole number sent when it is from `min` to `max`. */
function countOf(sent: unknown, min: number, max: number) {
  return typeof sent === 'number' && Number.isInteger(sent) && sent >= min && sent <= max
    ? sent
    : undefined;
}

/**
 * The villa inquiry form. Its own questions go to the team as the first lines
 * of the message; a choice is kept only when it is one of the form's own
 * (lib/villaInquiry, and the regions of Private Villas). What the guest typed
 * (the dates, the budget, the message) goes to the team only. The newsletter
 * has a box of its own: only a guest who ticked it is marked for The Circle,
 * and only then does its sentence join the record of consent.
 */
async function villaInquiry(data: Record<string, unknown>, request: Request) {
  const site = await getSiteSettings();

  const name = text(data.name, limits.name) ?? '';
  const email = text(data.email, limits.email) ?? '';
  const phoneRaw = text(data.phone, limits.phone);
  const phone = phoneRaw ? internationalPhone(phoneRaw) : null;

  if (!name) return refuse('Please enter your name.');
  if (!EMAIL_PATTERN.test(email)) {
    return refuse('Please enter an email address like name@example.com.');
  }
  if (phoneRaw && !phone) {
    return refuse(
      'Please check the phone number. Use digits, and choose the country code beside it.',
    );
  }
  if (data.consent !== true) return refuse(privacyConsent.unticked);

  const destinations = chosenFrom(data.destinations, [...villaRegions(), VILLA_UNDECIDED]);
  const dates = text(data.dates, villaLimits.dates);
  const flexibility = oneOf(data.flexibility, villaFlexibility);
  const adults = countOf(data.adults, 1, villaParty.adults);
  const children = countOf(data.children, 0, villaParty.children);
  const bedrooms = oneOf(data.bedrooms, villaBedrooms);
  const budget = text(data.budget, villaLimits.budget);
  const wishes = chosenFrom(data.wishes, villaWishes);
  const notes = text(data.message, limits.notes);
  const newsletter = data.newsletter === true;

  const message = [
    destinations.length > 0 && `Preferred destinations: ${destinations.join(', ')}`,
    dates && `Approximate travel dates: ${dates}`,
    flexibility && `Flexibility: ${flexibility}`,
    adults !== undefined && `Adults: ${adults}`,
    children !== undefined && `Children: ${children}`,
    bedrooms && `Bedrooms: ${bedrooms}`,
    budget && `Indicative accommodation budget: ${budget}`,
    wishes.length > 0 && `Amenities and services: ${wishes.join(', ')}`,
    notes,
  ]
    .filter(Boolean)
    .join('\n');
  const page = sitePath(data.page) ?? VILLA_INQUIRY_HREF;

  const payload: FormPayload = {
    kind: 'request',
    form: VILLA_FORM,
    name,
    email,
    phone: phone ?? undefined,
    guests: adults === undefined ? undefined : adults + (children ?? 0),
    message: message || undefined,
    way: villasWay(),
    joinCircle: newsletter || undefined,
    page,
    pageUrl: `${requestOrigin(request, site.url)}${page}`,
    ...readAttribution(data),
    consent: newsletter ? `${privacyConsentText} ${villaNewsletter}` : privacyConsentText,
    sentAt: new Date().toISOString(),
  };
  const sent = await handOn(payload, newsletter);
  const { result } = sent;

  // No personal data: the shape of the inquiry, the channel that brought the
  // traveler in, and whether it went anywhere.
  console.info('[peaks2shores] request received', {
    form: VILLA_FORM,
    destinations: destinations.length,
    guests: payload.guests,
    hasMessage: Boolean(notes),
    hasPhone: Boolean(phone),
    newsletter,
    page,
    source: payload.source,
    delivered: result.delivered,
    at: payload.sentAt,
  });

  return answer(sent, site.email);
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
  const sent = await handOn(payload);
  const { result } = sent;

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

  return answer(sent, site.email);
}
