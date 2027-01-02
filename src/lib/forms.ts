/**
 * What to tell the reader when a form endpoint says no.
 *
 * The endpoints answer a refusal with `{ error }` in plain words — a bad
 * address, too many attempts. Those are worth showing as they are: "please try
 * again" is wrong when trying again cannot work. Anything else (a 500, a body
 * that is not JSON) falls back to the form's own message.
 */
export async function failureMessage(res: Response): Promise<string> {
  if (res.status !== 422 && res.status !== 429) return '';
  try {
    const body: unknown = await res.json();
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') {
      return body.error;
    }
  } catch {
    // Not JSON. Fall through to the generic message.
  }
  return '';
}

/** The line above a form's button while `count` of its fields are marked. */
export function markedAbove(count: number): string {
  if (count === 0) return '';
  return count === 1
    ? 'Please check the field marked above.'
    : `Please check the ${count} fields marked above.`;
}

/**
 * Send a form to its endpoint.
 *
 * The static build has no endpoints, so there it answers as the server does
 * when nothing is wired to receive the form (`delivered: false`): the form
 * then shows what was entered and offers it as a ready-written email, rather
 * than claiming something was sent.
 */
export async function postForm(path: string, body: unknown): Promise<Response> {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT === '1') {
    return new Response(JSON.stringify({ ok: true, delivered: false }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/**
 * The tick box at the foot of the inquiry form on /plan and of a journey
 * page's pop-up forms (the inquiry and the two booking requests), in the words
 * the visitor reads. The forms build their label from these parts and show
 * `unticked` under the box when a request is sent without the tick;
 * /api/enquiry refuses such a request with the same words, and sends the
 * label's sentence on with each request as its record of consent. Change the
 * wording here and both follow.
 */
export const privacyConsent = {
  before: 'I agree to the',
  policy: { label: 'Privacy Policy', href: '/privacy' },
  unticked: 'Please check the box to agree to the Privacy Policy.',
} as const;

/** The tick box's label as one sentence, for the request's record. */
export const privacyConsentText = `${privacyConsent.before} ${privacyConsent.policy.label}.`;

/**
 * The tick box under a Circle sign-up field, in the words the visitor reads:
 * the box's label ("I agree to the Privacy Policy"), then "Unsubscribe at any
 * time." beside it. The form builds its line from these parts and shows
 * `unticked` under the box when a sign-up is sent without the tick (the same
 * words as the other forms'); /api/subscribe refuses such a sign-up with the
 * same words, and sends the whole line shown with the box
 * (`circleConsentText`) on with each sign-up, so the mailing list can hold
 * what was agreed to. Change the wording here and both follow.
 */
export const circleConsent = {
  before: 'I agree to the',
  policy: { label: 'Privacy Policy', href: '/privacy' },
  after: 'Unsubscribe at any time.',
  unticked: privacyConsent.unticked,
} as const;

/**
 * The line shown with the tick box, for the sign-up's record of consent: the
 * box's label, then "Unsubscribe at any time.". The box itself is named by
 * its label alone.
 */
export const circleConsentText = `${circleConsent.before} ${circleConsent.policy.label}. ${circleConsent.after}`;

/**
 * The newsletter tick box of the request pop-up and of the journey flyer form
 * (the client's request of 31 December 2026): a box of its own under the
 * Privacy Policy's, optional and never ticked in advance. The forms show this
 * sentence beside the box and post `newsletter: true` only when it is ticked;
 * the routes then send the sentence on as the record of that consent, and only
 * then is the guest put on the newsletter's list. The villa inquiry form's box
 * reads the same (`villaNewsletter` in lib/villaInquiry): a test holds the two
 * together.
 */
export const newsletterConsentText =
  'I’d also like to receive The Circle, the Peaks2Shores newsletter. Unsubscribe at any time.';

/**
 * The longest value each field of the journey pop-up forms may hold. The
 * fields stop there, and /api/enquiry cuts anything longer to the same size.
 */
export const journeyFormLimits = {
  name: 200,
  email: 254,
  /** The number as typed, without the country code. */
  phoneNumber: 30,
  /** The whole number with its country code, as the request carries it. */
  phone: 40,
  dates: 120,
  notes: 2000,
} as const;

/** The two rooms a booking request can ask for. */
export const roomOptions = ['Double', 'Single'] as const;
export type RoomOption = (typeof roomOptions)[number];

/**
 * An email address in the shape name@example.com: what the forms and the routes
 * accept. No brackets, quotes or commas, so nothing but one bare address reaches
 * the automatic reply's To line. The Apps Script checks the same shape
 * (`EMAIL` in docs/integrations/requests-apps-script.gs): change both together.
 */
export const EMAIL_PATTERN = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/;

/**
 * A phone number in international form: "+", the country code, then the
 * number, with spaces, dots, dashes or brackets allowed between the digits.
 * Returns it with its spaces tidied, or null when it cannot be a phone number:
 * with its country code a number has from 7 to 15 digits (ITU E.164).
 */
export function internationalPhone(value: string): string | null {
  const phone = value.trim().replace(/\s+/g, ' ');
  if (phone.length > journeyFormLimits.phone || !/^\+[\d\s().-]+$/.test(phone)) return null;
  const digits = phone.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15 ? phone : null;
}

/* -- The acceptance of the booking conditions (/accept-terms) --------------- */

/**
 * The words of the acceptance (Marc's review of 26 December 2026). The page
 * shows `statement` beside its tick box, and /api/acceptance puts this same
 * sentence on record, never one the browser sent. Change the wording here and
 * both follow.
 */
export const acceptance = {
  statement:
    'I confirm that I have read and agree to the Peaks2Shores Booking Terms & Conditions and the applicable Service-Specific Terms & Conditions, including the deposit, payment and cancellation conditions.',
  /** The document that comes with a guest's own booking documents. */
  serviceTerms: 'Service-Specific Terms & Conditions',
} as const;

/** The longest booking reference, and the longest name of a document with its version. */
export const acceptanceLimits = { reference: 40, serviceTerms: 120 } as const;

/** Text on one line, its spaces tidied, with nothing invisible in it. */
export function oneLine(value: string) {
  return value
    .replace(/\p{Cf}/gu, '')
    .replace(/[\s\p{C}]+/gu, ' ')
    .trim();
}

/** What a mail program turns into a link ("example.com"). */
const WEB_ADDRESS = /[\p{L}\p{N}-]\.\p{L}{2,}/u;

/**
 * A booking reference: letters and digits, with spaces, dots, dashes, slashes,
 * "_" or "#" among them, or null for anything else and for what reads as a web
 * address. Every kind of dash reads as a plain one, since a mail program may
 * have changed it. The Apps Script makes the team's links by the same rule
 * (`REFERENCE` in docs/integrations/requests-apps-script.gs): change both
 * together.
 */
export function bookingReference(value: string): string | null {
  const reference = oneLine(value).replace(/[\p{Pd}\u2212]/gu, '-');
  return reference.length <= acceptanceLimits.reference &&
    /^#?[\p{L}\p{N}][\p{L}\p{M}\p{N} ._/#-]*$/u.test(reference) &&
    !WEB_ADDRESS.test(reference)
    ? reference
    : null;
}

/**
 * The name and version of the Service-Specific Terms & Conditions as the team's
 * link gives them ("Swiss Elegance, June 2027, version 1"): letters, digits and
 * plain marks, and nothing that reads as a web address. Null for anything else,
 * never a part of it: a name cut short would put another document on record.
 * The Apps Script has the same rule (`DOCUMENT`): change both together.
 */
export function serviceTermsName(value: string): string | null {
  const name = oneLine(value);
  return name.length <= acceptanceLimits.serviceTerms &&
    /^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,:;'‘’&+/()#_·–—-]*$/u.test(name) &&
    !WEB_ADDRESS.test(name)
    ? name
    : null;
}

/** What the acceptance asks for, in the order of its form. */
export const acceptanceFields = ['name', 'email', 'reference', 'consent'] as const;
export type AcceptanceField = (typeof acceptanceFields)[number];

/**
 * An acceptance as it was given: its fields tidied, and what is wrong with it,
 * field by field, in the sentences shown under the fields. The page asks before
 * it sends and /api/acceptance before it records, so the two always agree.
 * Nothing is cut to size: what is too long is refused, since the record holds
 * what the guest wrote.
 */
export function readAcceptance(given: {
  name: string;
  email: string;
  reference: string;
  consent: boolean;
}) {
  const values = {
    name: oneLine(given.name),
    email: oneLine(given.email),
    reference: bookingReference(given.reference) ?? '',
  };
  const errors: Partial<Record<AcceptanceField, string>> = {};
  if (!values.name || values.name.length > journeyFormLimits.name) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.email) errors.email = 'Please enter your email address.';
  else if (values.email.length > journeyFormLimits.email || !EMAIL_PATTERN.test(values.email)) {
    errors.email = 'Please enter an email address like name@example.com.';
  }
  if (!values.reference) {
    errors.reference = oneLine(given.reference)
      ? 'Please check the reference: letters, digits and dashes, as in our email.'
      : 'Please enter the booking reference from our email.';
  }
  if (!given.consent) errors.consent = 'Please check the box to accept the conditions.';
  return { values, errors };
}
