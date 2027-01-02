import { NextResponse } from 'next/server';
import { readJsonBody, sameOrigin, text, tooManyRequests } from '@/lib/api';
import { getJourneys, getSiteSettings } from '@/lib/content';
import { deliver, isDeliveryConfigured, type FormKind, type FormPayload } from '@/lib/delivery';
import { flyerUrlFor } from '@/lib/flyerLinks';
import {
  circleConsent,
  circleConsentText,
  EMAIL_PATTERN,
  newsletterConsentText,
  privacyConsent,
  privacyConsentText,
} from '@/lib/forms';
import { isMailchimpConfigured, newsletterAccepted, subscribeToCircle } from '@/lib/mailchimp';
import {
  departureOf,
  destinationOf,
  readAttribution,
  requestOrigin,
  sitePath,
  topicOf,
} from '@/lib/requestInput';

/**
 * The forms that ask for an email alone (the client's list of 21 December
 * 2026, B3-B5), by `kind`:
 *
 * - 'circle' (or no kind, as the Circle sign-ups have always posted): join
 *   The Circle. `consent: true` for its tick box ("I agree to the Privacy
 *   Policy. Unsubscribe at any time.").
 * - 'flyer': a journey's flyer for an email. `journeySlug`, and
 *   `newsletter: true` when the guest ticked the form's own newsletter box
 *   (the client's request of 31 December 2026). A flyer alone joins nobody to
 *   The Circle: the `joinCircle: true` the form posted for every flyer until
 *   then is no longer read. The answer carries `flyerUrl` once the journey
 *   has a flyer (lib/flyerLinks).
 * - 'notify': "Tell me if a place opens" on a sold-out departure
 *   (`journeySlug` and `departure`, its value or its dates), or "Notify me" on
 *   a destination still to come (`destination`, its name or key).
 *
 * Flyers and "Notify me" carry `consent: true` for the Privacy Policy tick
 * box. Every form sends its `page` and where the visit came from
 * (`formAttribution()` in lib/attribution).
 *
 * Validated, bounded and rate-limited here, then handed to `deliver()` in
 * src/lib/delivery.ts, which posts one payload to SUBSCRIBE_WEBHOOK_URL: the
 * Sheet's Circle, Flyers or Notify tab, and the guest's email from welcome@.
 * A "Notify me" is not a Circle sign-up: it is kept in its own tab.
 *
 * A newsletter sign-up also goes to the Mailchimp audience once that is set
 * up (`subscribeToCircle()` in src/lib/mailchimp.ts, the client's request of
 * 31 December 2026): the Circle's own form, and a flyer whose newsletter box
 * was ticked. A flyer without the tick and a "Notify me" never reach
 * Mailchimp. The answer then carries `newsletter`: 'subscribed', or 'pending'
 * while Mailchimp waits for the guest to confirm by email.
 *
 * `delivered` says whether what the form is for was stored. A Circle sign-up
 * counts when the webhook or Mailchimp took it. A flyer request counts when
 * the webhook took it: its newsletter box is answered by `newsletter` alone.
 *
 * Responses mirror /api/enquiry: `{ ok: true, delivered, confirmation }`
 * (delivered: false means nothing was stored anywhere — set the env var
 * before launch), 422 `{ error }` for an address that is not valid, a box not
 * ticked or a journey or destination the site does not know, 429, or 502 when
 * the webhook fails. The log records the kind and channel, never the address.
 */

/** Room for the webhook's 25 seconds (lib/delivery) and the checks around it. */
export const maxDuration = 30;

const KINDS = new Set<FormKind>(['circle', 'flyer', 'notify']);

function refuse(error: string) {
  return NextResponse.json({ error }, { status: 422 });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (tooManyRequests(request, 'subscribe')) {
    return NextResponse.json({ error: 'Please try again in a minute.' }, { status: 429 });
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;
  const data = body.value;

  // Honeypot: answer as a success would, so the bot learns nothing.
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    const circle = (data.kind ?? 'circle') === 'circle';
    return NextResponse.json({
      ok: true,
      delivered: isDeliveryConfigured('subscription') || (circle && isMailchimpConfigured()),
    });
  }

  const kind = (data.kind ?? 'circle') as FormKind;
  if (!KINDS.has(kind)) return refuse('This form could not be sent. Please email us instead.');

  const email = text(data.email, 254) ?? '';
  if (!EMAIL_PATTERN.test(email)) return refuse('A valid email address is required.');
  // The Privacy Policy tick box: nothing is delivered without it.
  if (data.consent !== true) {
    return refuse(kind === 'circle' ? circleConsent.unticked : privacyConsent.unticked);
  }

  const site = await getSiteSettings();
  const page = sitePath(data.page) ?? '/';
  const origin = requestOrigin(request, site.url);
  const base = {
    email,
    page,
    pageUrl: `${origin}${page}`,
    ...readAttribution(data),
    sentAt: new Date().toISOString(),
  };

  let payload: FormPayload;
  // For Mailchimp alone: the journey whose page a Circle sign-up was made on.
  let pageJourney: string | undefined;
  if (kind === 'circle') {
    payload = { kind, form: 'circle', ...base, consent: circleConsentText };
    const onJourney = /^\/journeys\/([\w-]+)$/.exec(page)?.[1];
    if (onJourney && isMailchimpConfigured()) {
      pageJourney = (await getJourneys()).find((j) => j.slug === onJourney)?.title;
    }
  } else {
    const slug = text(data.journeySlug ?? data.slug, 120);
    const journey = slug ? (await getJourneys()).find((j) => j.slug === slug) : undefined;
    if (slug && !journey) {
      return refuse(`This journey can’t be found just now. Please email ${site.email}.`);
    }

    if (kind === 'flyer') {
      if (!journey) return refuse(`Please choose a journey, or email ${site.email}.`);
      // The newsletter's own box (FlyerForm): optional, never ticked in
      // advance, and the only thing that joins a flyer's guest to The Circle.
      const joinCircle = data.newsletter === true;
      payload = {
        kind,
        form: 'flyer',
        ...base,
        journey: journey.title,
        journeySlug: journey.slug,
        joinCircle,
        flyerUrl: flyerUrlFor(journey.slug, origin),
        // The Privacy Policy box's sentence and, when it was ticked, the
        // newsletter box's: the record of consent.
        consent: joinCircle ? `${privacyConsentText} ${newsletterConsentText}` : privacyConsentText,
      };
    } else if (journey) {
      payload = {
        kind,
        form: 'notify-departure',
        ...base,
        journey: journey.title,
        journeySlug: journey.slug,
        date: departureOf(journey, text(data.departure ?? data.date, 120)),
        consent: privacyConsentText,
      };
    } else {
      const destination = destinationOf(text(data.destination, 120));
      if (!destination) {
        return refuse(`This can’t be requested here just now. Please email ${site.email}.`);
      }
      payload = {
        kind,
        form: 'notify-destination',
        ...base,
        destination,
        topic: topicOf(text(data.topic, 200)),
        consent: privacyConsentText,
      };
    }
  }

  // The webhook as before and, beside it, Mailchimp: only for a sign-up the
  // guest asked for themselves, which is the Circle's own form or a flyer with
  // its newsletter box ticked. For a flyer without it, or a "Notify me",
  // Mailchimp is not called.
  const optIn = kind === 'circle' || (kind === 'flyer' && payload.joinCircle === true);
  const [result, newsletter] = await Promise.all([
    deliver('subscription', payload),
    subscribeToCircle(payload, { optIn, journey: pageJourney }),
  ]);
  const signedUp = newsletterAccepted(newsletter);
  // A Circle sign-up is stored once Mailchimp has it. A flyer request is not:
  // only the webhook keeps that.
  const received = result.delivered || (kind === 'circle' && signedUp);

  console.info('[peaks2shores] email form received', {
    form: payload.form,
    journey: payload.journeySlug,
    destination: payload.destination,
    page,
    source: payload.source,
    delivered: result.delivered,
    newsletter: newsletter.outcome,
    at: payload.sentAt,
  });

  if (!received && !result.delivered && result.reason === 'failed') {
    return NextResponse.json(
      { error: `That didn’t go through. Please try again later, or email ${site.email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({
    ok: true,
    delivered: received,
    confirmation: result.delivered && result.guestEmailed,
    ...(signedUp ? { newsletter: newsletter.outcome } : {}),
    ...(payload.flyerUrl ? { flyerUrl: payload.flyerUrl } : {}),
  });
}
