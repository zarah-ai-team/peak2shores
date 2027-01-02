/**
 * The Circle in Mailchimp: a newsletter sign-up goes to the client's Mailchimp
 * audience through the Marketing API (the client's request of 31 December
 * 2026). Setup: docs/integrations/mailchimp-setup.md.
 *
 * SERVER ONLY — called by the route handlers in src/app/api. The variables
 * have no NEXT_PUBLIC_ prefix, so the key never reaches a browser:
 *
 *   MAILCHIMP_API_KEY        the Marketing API key ("…-us21")
 *   MAILCHIMP_AUDIENCE_ID    the audience the sign-ups join
 *   MAILCHIMP_SERVER_PREFIX  optional: "us21"; read from the key when empty
 *   MAILCHIMP_DOUBLE_OPT_IN  "true": a new contact confirms by email first
 *   MAILCHIMP_MERGE_FIELDS   "off": send tags only, no audience fields
 *   MAILCHIMP_MARKETING_PERMISSION_IDS  optional, for an audience with GDPR fields
 *
 * While the key or the audience is unset nothing is called, and every form
 * behaves exactly as it did before.
 *
 * THE RULES (Marc Haeni, 31 December 2026):
 *
 * - Only an explicit opt-in subscribes. The caller says so with `optIn`: the
 *   Circle's own form, or a flyer or a request whose newsletter box was ticked.
 *   A flyer or a request without that tick, and a "Notify me", are not one, and
 *   then Mailchimp is not called at all, so whatever the contact's subscription
 *   is, it stays as it is.
 * - One contact per address. Mailchimp keys a contact on the MD5 of the
 *   address in lower case, and the call is its "add or update": a second
 *   sign-up updates the same contact.
 * - A subscription is never changed by the back door. The call sends
 *   `status_if_new` only, never `status`: someone already subscribed stays
 *   subscribed, someone who unsubscribed is not quietly put back. Because they
 *   are asking again, Mailchimp sends them its own confirmation email
 *   (`pending`), and they rejoin by confirming.
 * - Where it came from travels with it: as tags, which add up over several
 *   sign-ups (the form, the source, the campaign, the journey), as audience
 *   fields, which hold the latest sign-up's values, and as a note on the
 *   contact with the sentence agreed to, the page and the time.
 *
 * Never throws, and never logs an address: only the form and the outcome.
 * Mailchimp's error `detail` can quote the address, so only its `title` is
 * logged.
 */
import { createHash } from 'node:crypto';
import type { FormPayload } from '@/lib/delivery';

export type NewsletterResult =
  /** On the list, or (pending) sent Mailchimp's email to confirm. */
  | { outcome: 'subscribed' | 'pending' }
  /** Mailchimp was not called: no opt-in, or it is not set up. */
  | { outcome: 'skipped'; reason: 'no-consent' | 'not-configured' }
  /** Called, and it did not take the sign-up. */
  | { outcome: 'failed'; reason: string };

/** What the caller knows that the payload does not say. */
export type NewsletterConsent = {
  /** True only when the guest asked for the newsletter themselves. */
  optIn: boolean;
  /** The journey whose page the form stood on, when the payload names none. */
  journey?: string;
};

/**
 * All the calls of one sign-up share this much time. They run beside the
 * webhook (25 seconds, lib/delivery), inside the routes' `maxDuration`.
 */
const TIMEOUT_MS = 12_000;

type Config = {
  key: string;
  audience: string;
  base: string;
  doubleOptIn: boolean;
  mergeFields: boolean;
  permissions: string[];
};

const SERVER_PREFIX = /^[a-z]{2,4}\d{1,3}$/;
const ID = /^[A-Za-z0-9]{4,40}$/;

let warned = false;

function config(): Config | null {
  const key = (process.env.MAILCHIMP_API_KEY ?? '').trim();
  const audience = (process.env.MAILCHIMP_AUDIENCE_ID ?? '').trim();
  if (!key && !audience) return null;

  // A Marketing API key ends with its data center: "…-us21".
  const prefix = (
    (process.env.MAILCHIMP_SERVER_PREFIX ?? '').trim() || key.slice(key.lastIndexOf('-') + 1)
  ).toLowerCase();
  if (!key || !ID.test(audience) || !SERVER_PREFIX.test(prefix)) {
    if (!warned) {
      warned = true;
      console.warn(
        '[peaks2shores] Mailchimp is not complete, so no sign-up is sent to it: set MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID (and MAILCHIMP_SERVER_PREFIX when the key does not end with "-usNN")',
      );
    }
    return null;
  }

  const permissions = (process.env.MAILCHIMP_MARKETING_PERMISSION_IDS ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter((id) => ID.test(id));

  return {
    key,
    audience,
    base: `https://${prefix}.api.mailchimp.com/3.0`,
    doubleOptIn: (process.env.MAILCHIMP_DOUBLE_OPT_IN ?? '').trim().toLowerCase() === 'true',
    mergeFields: (process.env.MAILCHIMP_MERGE_FIELDS ?? '').trim().toLowerCase() !== 'off',
    permissions,
  };
}

/** Whether newsletter sign-ups currently go to Mailchimp. */
export function isMailchimpConfigured() {
  return config() !== null;
}

/** Whether Mailchimp took the sign-up: subscribed, or waiting for the guest to confirm. */
export function newsletterAccepted(
  result: NewsletterResult,
): result is { outcome: 'subscribed' | 'pending' } {
  return result.outcome === 'subscribed' || result.outcome === 'pending';
}

/** How Mailchimp names a contact: the MD5 of the address in lower case. */
export function subscriberHash(email: string) {
  return createHash('md5').update(email.trim().toLowerCase()).digest('hex');
}

/* -- What travels with a sign-up --------------------------------------------- */

/** The site's forms, as the audience reads them. */
const FORM_LABELS: Record<string, string> = {
  circle: 'The Circle',
  villa: 'Villa inquiry',
  request: 'Request',
  plan: 'Plan a journey',
  flyer: 'Flyer',
  'notify-departure': 'Notify me',
  'notify-destination': 'Notify me',
};

/** One line, nothing invisible, cut to `max`. */
function tidy(value: string | undefined, max: number) {
  return (value ?? '')
    .replace(/[\s\p{C}]+/gu, ' ')
    .trim()
    .slice(0, max);
}

/**
 * The same, for what a link or a browser supplied (the source, the campaign):
 * letters, digits and plain marks only, so a link cannot write anything else
 * into the audience's list of tags.
 */
function plain(value: string | undefined, max: number) {
  return tidy((value ?? '').replace(/[^\p{L}\p{N} ._+&/()'’-]/gu, ' '), max);
}

function formLabel(payload: FormPayload) {
  return FORM_LABELS[payload.form] ?? tidy(payload.form, 40);
}

/** "Instagram (story)" → "Instagram": the channel, for a tag worth filtering on. */
function channel(source: string) {
  const name = plain(source.replace(/\s*\(.*$/, ''), 40);
  return name && name !== 'Unknown' ? name : '';
}

/**
 * The tags of a sign-up. Mailchimp adds them to the ones the contact has and
 * makes a tag it does not know, so they add up across sign-ups: two journeys
 * asked about are two tags on one contact. A tag holds 100 characters.
 */
export function newsletterTags(payload: FormPayload, journey?: string): string[] {
  const about = tidy(journey ?? payload.journey, 80);
  const campaign = plain(payload.utm?.campaign, 60);
  const from = channel(payload.source);
  return [
    'Website',
    `Form: ${formLabel(payload)}`,
    from && `Source: ${from}`,
    campaign && `Campaign: ${campaign}`,
    about && `Journey: ${about}`,
    payload.destination && `Destination: ${tidy(payload.destination, 80)}`,
    payload.way && `Experience: ${tidy(payload.way, 80)}`,
  ].filter((tag): tag is string => Boolean(tag));
}

/**
 * The audience fields of a sign-up, by merge tag: the fields the setup notes
 * ask to be added to the audience (FNAME and LNAME are there from the start).
 * A value the sign-up does not have is left out, so the contact keeps what it
 * had. Mailchimp keeps 255 bytes of a text field.
 */
export function newsletterFields(payload: FormPayload, journey?: string): Record<string, string> {
  const [first, ...rest] = tidy(payload.name, 200).split(' ');
  const source = tidy(payload.source, 120);
  const fields: Record<string, string> = {
    FNAME: first ?? '',
    LNAME: rest.join(' '),
    SOURCE: source === 'Unknown' ? '' : source,
    UTMSOURCE: tidy(payload.utm?.source, 120),
    UTMMEDIUM: tidy(payload.utm?.medium, 120),
    UTMCAMP: tidy(payload.utm?.campaign, 120),
    PAGE: tidy(payload.page, 200),
    FORM: formLabel(payload),
    JOURNEY: tidy(journey ?? payload.journey, 120),
  };
  return Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== ''));
}

/** The record of consent kept on the contact: a note holds 1,000 characters. */
function consentNote(payload: FormPayload, journey: string | undefined, asked: boolean) {
  const utm = payload.utm
    ? Object.entries(payload.utm)
        .map(([key, value]) => `${key} ${tidy(value, 80)}`)
        .join(', ')
    : '';
  return [
    'Newsletter consent, given on the website.',
    `When: ${payload.sentAt}`,
    `Form: ${formLabel(payload)}`,
    `Page: ${tidy(payload.pageUrl ?? payload.page, 200)}`,
    `Agreed to: “${tidy(payload.consent, 400)}”`,
    `Source: ${tidy(payload.source, 120)}`,
    utm && `UTM: ${utm}`,
    (journey ?? payload.journey) && `Journey: ${tidy(journey ?? payload.journey, 120)}`,
    asked && 'Had unsubscribed before: Mailchimp has asked them to confirm by email.',
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 1000);
}

/* -- The calls ----------------------------------------------------------------- */

type Answer = { ok: boolean; status: number; body: Record<string, unknown> };

async function call(
  mailchimp: Config,
  signal: AbortSignal,
  method: 'PUT' | 'PATCH' | 'POST',
  path: string,
  body: unknown,
): Promise<Answer> {
  try {
    const res = await fetch(`${mailchimp.base}${path}`, {
      method,
      headers: {
        // Mailchimp takes the key as the password of HTTP Basic, with any user name.
        Authorization: `Basic ${Buffer.from(`peaks2shores:${mailchimp.key}`).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal,
    });
    const read: unknown = res.status === 204 ? null : await res.json().catch(() => null);
    return {
      ok: res.ok,
      status: res.status,
      body: read && typeof read === 'object' ? (read as Record<string, unknown>) : {},
    };
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    return { ok: false, status: 0, body: { title: timedOut ? 'Timed out' : 'Unreachable' } };
  }
}

/** Mailchimp's name for what went wrong ("Invalid Resource"); never its `detail`. */
function problem(answer: Answer) {
  const title = typeof answer.body.title === 'string' ? answer.body.title : '';
  return tidy(title, 60) || `HTTP ${answer.status}`;
}

function statusOf(answer: Answer) {
  return typeof answer.body.status === 'string' ? answer.body.status : '';
}

/**
 * Add a newsletter sign-up to the Mailchimp audience, or update the contact it
 * already is. Does nothing, and calls nothing, without `optIn`.
 */
export async function subscribeToCircle(
  payload: FormPayload,
  consent: NewsletterConsent,
): Promise<NewsletterResult> {
  if (!consent.optIn) return { outcome: 'skipped', reason: 'no-consent' };
  const mailchimp = config();
  if (!mailchimp) return { outcome: 'skipped', reason: 'not-configured' };

  const signal = AbortSignal.timeout(TIMEOUT_MS);
  const member = `/lists/${mailchimp.audience}/members/${subscriberHash(payload.email)}`;
  const wanted = mailchimp.doubleOptIn ? 'pending' : 'subscribed';
  const fail = (step: string, answer: Answer): NewsletterResult => {
    const reason = problem(answer);
    console.error('[peaks2shores] newsletter sign-up failed', {
      form: payload.form,
      step,
      status: answer.status,
      reason,
    });
    return { outcome: 'failed', reason };
  };

  // Add or update. `status_if_new` alone: a contact who is there keeps the
  // subscription they have. Required audience fields the forms do not ask for
  // must not stop a sign-up, hence skip_merge_validation.
  const contact = {
    email_address: payload.email,
    status_if_new: wanted,
    ...(mailchimp.permissions.length > 0 && {
      marketing_permissions: mailchimp.permissions.map((id) => ({
        marketing_permission_id: id,
        enabled: true,
      })),
    }),
  };
  const fields = mailchimp.mergeFields ? newsletterFields(payload, consent.journey) : {};
  const hasFields = Object.keys(fields).length > 0;
  const put = (body: unknown) =>
    call(mailchimp, signal, 'PUT', `${member}?skip_merge_validation=true`, body);

  let fieldsSent = hasFields;
  let saved = await put(hasFields ? { ...contact, merge_fields: fields } : contact);
  if (!saved.ok && saved.status === 400 && hasFields) {
    // An audience without these fields refuses them: the sign-up matters more.
    console.warn(
      '[peaks2shores] Mailchimp refused the audience fields; the sign-up is sent without them. Add the fields in docs/integrations/mailchimp-setup.md, or set MAILCHIMP_MERGE_FIELDS=off',
      { reason: problem(saved) },
    );
    fieldsSent = false;
    saved = await put(contact);
  }
  if (!saved.ok) return fail('add-or-update', saved);

  // What the contact is now. Anything but subscribed or pending means it was
  // there before in another state.
  let status = statusOf(saved);
  let askedToConfirm = false;
  if (status === 'cleaned') {
    // Mailchimp removed the address after it bounced: it cannot be mailed.
    return fail('cleaned-address', { ok: false, status: saved.status, body: { title: 'Cleaned' } });
  }
  if (status !== 'subscribed' && status !== 'pending') {
    // Someone who unsubscribed and now asks again confirms it by Mailchimp's
    // own email. A contact kept without a subscription (archived, or
    // transactional only) gets what a new one would.
    askedToConfirm = status === 'unsubscribed';
    const changed = await call(mailchimp, signal, 'PATCH', member, {
      status: askedToConfirm ? 'pending' : wanted,
    });
    if (!changed.ok) return fail('resubscribe', changed);
    status = statusOf(changed);
    if (status !== 'subscribed' && status !== 'pending') {
      return fail('resubscribe', {
        ok: false,
        status: changed.status,
        body: { title: 'Not subscribed' },
      });
    }
  }

  // The tags and the note: worth having, never worth losing the sign-up for.
  const [tagged, noted] = await Promise.all([
    call(mailchimp, signal, 'POST', `${member}/tags`, {
      tags: newsletterTags(payload, consent.journey).map((name) => ({ name, status: 'active' })),
    }),
    call(mailchimp, signal, 'POST', `${member}/notes`, {
      note: consentNote(payload, consent.journey, askedToConfirm),
    }),
  ]);
  if (!tagged.ok || !noted.ok) {
    console.warn('[peaks2shores] newsletter sign-up saved without all its details', {
      form: payload.form,
      tags: tagged.ok ? 'saved' : problem(tagged),
      note: noted.ok ? 'saved' : problem(noted),
    });
  }

  console.info('[peaks2shores] newsletter sign-up', {
    form: payload.form,
    outcome: status,
    fields: !mailchimp.mergeFields ? 'off' : fieldsSent ? 'sent' : 'left out',
    at: payload.sentAt,
  });
  return { outcome: status };
}
