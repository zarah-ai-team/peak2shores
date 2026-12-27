import { NextResponse } from 'next/server';
import { readJsonBody, sameOrigin, tooManyRequests } from '@/lib/api';
import { getSiteSettings } from '@/lib/content';
import { LEGAL } from '@/lib/data/legal';
import { deliver, type AcceptancePayload } from '@/lib/delivery';
import { acceptance, acceptanceFields, readAcceptance, serviceTermsName } from '@/lib/forms';
import { requestOrigin } from '@/lib/requestInput';

/**
 * The acceptance of the booking conditions, sent by /accept-terms: the guest's
 * name, email and booking reference, the name of the Service-Specific Terms &
 * Conditions in the team's link, `consent: true` for the tick box, and the
 * version of the Booking Terms & Conditions the page showed.
 *
 * The same guards as /api/enquiry. What is put on record beside the guest's own
 * details is the server's: the sentence, the version of the terms, and the
 * time. `deliver()` (src/lib/delivery.ts) posts it to ENQUIRY_WEBHOOK_URL, kind
 * 'acceptance'.
 *
 * The page may say "recorded" for `delivered: true` alone:
 *   200 { ok: true, delivered: true, acceptedOn, confirmation } — on record;
 *                                         `acceptedOn` is the time in words,
 *                                         `confirmation` when the webhook says
 *                                         it emailed the guest
 *   200 { ok: true, delivered: false }  — NO webhook is set: nothing is on
 *                                         record, and the page offers it as a
 *                                         ready-written email
 *   422 { error }                        — a field is missing or not valid; the
 *                                         error is a sentence the page shows
 *   502 { error }                        — the webhook failed; the page offers
 *                                         the same email
 * Logs never carry the person's details, nor the booking reference.
 */

/** Room for the webhook's 25 seconds (lib/delivery) and the checks around it. */
export const maxDuration = 30;

const PAGE = '/accept-terms';

/** A moment in the company's own time, in words: "December 27, 2026 at 10:05 AM EST". */
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZoneName: 'short',
});
const inWords = (moment: Date) => clock.format(moment).replace(/\s/g, ' ');

function refuse(error: string) {
  return NextResponse.json({ error }, { status: 422 });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (tooManyRequests(request, 'acceptance')) {
    return NextResponse.json({ error: 'Please try again in a minute.' }, { status: 429 });
  }

  const body = await readJsonBody(request);
  if (!body.ok) return body.response;
  const data = body.value;
  const given = (key: string) => {
    const value = data[key];
    return typeof value === 'string' ? value : '';
  };

  // Honeypot. Unlike the other forms it never answers `delivered: true`: should
  // a browser ever fill the field for a person, "recorded" would be untrue.
  if (given('website').trim() !== '') {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const { values, errors } = readAcceptance({
    name: given('name'),
    email: given('email'),
    reference: given('reference'),
    consent: data.consent === true,
  });
  for (const field of acceptanceFields) {
    const error = errors[field];
    if (error) return refuse(error);
  }

  // The wording the guest had on screen must be the one put on record. A page
  // left open while the terms changed is sent back to read them again.
  const terms = LEGAL.bookingTerms;
  if (data.bookingTerms !== terms.version) {
    return refuse(
      `Our ${terms.title} have changed since you opened this page. Please reload the page and read them again.`,
    );
  }

  const site = await getSiteSettings();
  const origin = requestOrigin(request, site.url);
  const now = new Date();
  const payload: AcceptancePayload = {
    kind: 'acceptance',
    form: 'accept-terms',
    ...values,
    serviceTerms: serviceTermsName(given('serviceTerms')) ?? undefined,
    bookingTermsVersion: terms.version,
    bookingTermsEffective: terms.effective,
    bookingTermsUrl: `${origin}${terms.href}`,
    page: PAGE,
    pageUrl: `${origin}${PAGE}`,
    consent: acceptance.statement,
    sentAt: now.toISOString(),
    acceptedOn: inWords(now),
  };
  const result = await deliver('enquiry', payload);

  console.info('[peaks2shores] acceptance received', {
    bookingTerms: terms.version,
    hasDocument: Boolean(payload.serviceTerms),
    delivered: result.delivered,
    at: payload.sentAt,
  });

  if (!result.delivered && result.reason === 'failed') {
    return NextResponse.json(
      { error: `Your acceptance could not be recorded. Please email ${site.email}.` },
      { status: 502 },
    );
  }
  return NextResponse.json({
    ok: true,
    delivered: result.delivered,
    ...(result.delivered && {
      acceptedOn: payload.acceptedOn,
      confirmation: result.guestEmailed,
    }),
  });
}
