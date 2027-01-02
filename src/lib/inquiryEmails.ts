/**
 * The two emails of a travel request, through Mailchimp Transactional (the
 * client's request of 31 December 2026): the note to the team the moment a
 * request arrives, and the acknowledgement to the guest. Setup:
 * docs/integrations/mailchimp-setup.md.
 *
 * SERVER ONLY — called by /api/enquiry. OFF until all four of these are set
 * (none has a NEXT_PUBLIC_ prefix, so nothing reaches a browser):
 *
 *   MAILCHIMP_TRANSACTIONAL_ENABLED     "true", and nothing else, switches it on
 *   MAILCHIMP_TRANSACTIONAL_API_KEY     the Transactional key (not the Marketing one)
 *   MAILCHIMP_TRANSACTIONAL_FROM_EMAIL  the sender, on a domain verified in Transactional
 *   MAILCHIMP_TRANSACTIONAL_NOTIFY_TO   who gets the team's note; commas between several
 *
 * and, optional:
 *
 *   MAILCHIMP_TRANSACTIONAL_FROM_NAME    the sender's name ("Peaks2Shores")
 *   MAILCHIMP_TRANSACTIONAL_REPLY_TO     where a guest's reply goes (the site's address)
 *   MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE  "false": the team's note only, no email to the guest
 *
 * Requests only (kind 'request': the pop-up, the /plan form, the villa inquiry
 * form). A flyer, a "Notify me", a Circle sign-up and the acceptance of the
 * booking conditions send nothing here.
 *
 * The acknowledgement goes to whatever address was typed, so, like the Google
 * script's reply, it never repeats words a stranger could have written: what
 * the request was about is one of the site's own values (lib/requestInput),
 * and the greeting uses a first name only when it is made of letters. It is
 * not sent when the webhook says it has already written to the guest, nor
 * twice for the same request within six hours.
 *
 * Never throws, and never logs who a request came from: only the form and the
 * outcome.
 */
import { createHash } from 'node:crypto';
import type { FormPayload } from '@/lib/delivery';
import { site } from '@/lib/site';

/** Sent (or queued by Mailchimp to send), not sent because it is off, or refused. */
export type EmailOutcome = 'sent' | 'skipped' | 'failed';

/** Mailchimp Transactional, once Mandrill: its "send a new message". */
const SEND_URL = 'https://mandrillapp.com/api/1.4/messages/send';

/** Short: the acknowledgement is sent after the webhook has had its 25 seconds. */
const TIMEOUT_MS = 4_000;

/** The same shape the forms accept (lib/forms `EMAIL_PATTERN`). */
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/;

type Config = {
  key: string;
  fromEmail: string;
  fromName: string;
  replyTo: string;
  notifyTo: string[];
  acknowledge: boolean;
};

const warned = new Set<string>();

function env(name: string) {
  return (process.env[name] ?? '').trim();
}

function config(): Config | null {
  if (env('MAILCHIMP_TRANSACTIONAL_ENABLED').toLowerCase() !== 'true') return null;

  const key = env('MAILCHIMP_TRANSACTIONAL_API_KEY');
  const fromEmail = env('MAILCHIMP_TRANSACTIONAL_FROM_EMAIL');
  const notifyTo = env('MAILCHIMP_TRANSACTIONAL_NOTIFY_TO')
    .split(/[,;]/)
    .map((address) => address.trim())
    .filter((address) => EMAIL.test(address));
  const replyTo = env('MAILCHIMP_TRANSACTIONAL_REPLY_TO');

  const missing = [
    !key && 'MAILCHIMP_TRANSACTIONAL_API_KEY',
    !EMAIL.test(fromEmail) && 'MAILCHIMP_TRANSACTIONAL_FROM_EMAIL',
    notifyTo.length === 0 && 'MAILCHIMP_TRANSACTIONAL_NOTIFY_TO',
  ].filter(Boolean);
  if (missing.length > 0) {
    // Said once for each thing missing, not with every request.
    const what = missing.join(', ');
    if (!warned.has(what)) {
      warned.add(what);
      console.warn(
        `[peaks2shores] MAILCHIMP_TRANSACTIONAL_ENABLED is true but no email is sent: set ${what}`,
      );
    }
    return null;
  }

  return {
    key,
    fromEmail,
    fromName: env('MAILCHIMP_TRANSACTIONAL_FROM_NAME') || site.name,
    replyTo: EMAIL.test(replyTo) ? replyTo : site.email,
    notifyTo,
    acknowledge: env('MAILCHIMP_TRANSACTIONAL_ACKNOWLEDGE').toLowerCase() !== 'false',
  };
}

/** Whether a request's emails currently go out through Mailchimp Transactional. */
export function isInquiryEmailOn() {
  return config() !== null;
}

/* -- Words: the same as the Google script's (docs/integrations/requests-apps-script.gs) -- */

/** Text on one line, with nothing invisible in it: for a subject. */
function oneLine(value: string) {
  return value.replace(/[\s\p{C}]+/gu, ' ').trim();
}

/** What a request is about, for a sentence: "Swiss Elegance, June 7 – 19, 2027". */
function aboutOf(p: FormPayload) {
  if (p.journey) {
    return [p.journey, p.date].filter(Boolean).join(', ') + (p.addOn ? ` (${p.addOn})` : '');
  }
  if (p.topic) return [p.topic, p.date].filter(Boolean).join(', ');
  if (p.destination) return `our journey to ${p.destination}`;
  if (p.form === 'villa') return 'a Private Villa';
  return p.way ? `a Private Journey (${p.way})` : 'a Private Journey';
}

function requestType(p: FormPayload) {
  if (p.form === 'plan') return p.journey ? 'Journey (long form)' : 'Private (long form)';
  if (p.form === 'villa') return 'Villa';
  if (p.journey) return 'Journey';
  if (p.destination) return 'Coming soon: interest';
  return 'Private';
}

/**
 * "Dear Jane," from a first name made of letters, else "Hello,". The name is
 * the one thing a visitor types that reaches the guest's email, and the
 * address can be anyone's, so it may not carry a dot, a digit or anything else
 * a mail app could turn into a link.
 */
function greeting(p: FormPayload) {
  const first = (p.name ?? '').trim().split(/\s+/)[0] ?? '';
  return /^\p{L}[\p{L}\p{M}'’-]{0,29}$/u.test(first) ? `Dear ${first},` : 'Hello,';
}

/** The note to the team: every detail, and Reply goes to the guest. */
export function teamNote(p: FormPayload) {
  const utm = p.utm ?? {};
  const rows: [string, string | number | undefined][] = [
    ['Type', requestType(p)],
    ['Name', p.name],
    ['Email', p.email],
    ['Phone', p.phone],
    ['Guests', p.guests],
    ['Journey', p.journey],
    ['Dates', p.date],
    ['Add-on', p.addOn],
    ['Experience', p.way],
    ['About', p.topic],
    ['Destination', p.destination],
    ['Form', p.form],
    ['Newsletter', p.joinCircle ? 'Yes' : undefined],
    ['Page', p.pageUrl ?? p.page],
    ['Source', p.source],
    ['UTM source', utm.source],
    ['UTM medium', utm.medium],
    ['UTM campaign', utm.campaign],
    ['UTM content', utm.content],
    ['UTM term', utm.term],
    ['First source', p.firstSource],
    ['First visit', p.firstSeen],
    ['Consent', p.consent],
    ['Received', p.sentAt],
  ];
  const lines = [`From the website: ${p.name ? `${p.name}, ${p.email}` : p.email}`, ''];
  for (const [name, value] of rows) {
    if (value !== undefined && value !== '') lines.push(`${name}: ${value}`);
  }
  if (p.message) lines.push('', 'Message:', p.message);
  lines.push('', 'Reply to this email to answer the guest directly.');
  return {
    subject: oneLine(`New request: ${aboutOf(p)} (${p.name || p.email})`).slice(0, 200),
    text: lines.join('\n'),
  };
}

/** The acknowledgement to the guest: plain, warm, signed Peaks2Shores. */
export function guestNote(p: FormPayload, replyTo: string = site.email) {
  const subject =
    p.journey || p.topic || p.destination || (p.form === 'villa' ? 'a Private Villa' : undefined);
  return {
    subject: oneLine(`Your request: ${subject ?? 'a Private Journey'}`).slice(0, 200),
    text: [
      greeting(p),
      '',
      `Thank you for your request about ${aboutOf(p)}. It has reached us, and ${site.founder.name.split(' ')[0]} will be in touch personally within two days.`,
      '',
      'Should anything come to mind in the meantime, simply reply to this email.',
      '',
      'Warm regards,',
      '',
      site.name,
      replyTo,
      site.url.replace(/^https?:\/\//, ''),
    ].join('\n'),
  };
}

/* -- One acknowledgement per request ------------------------------------------- */

const ONCE_PER_MS = 6 * 60 * 60 * 1000;
/** Acknowledgements one mailbox may get in that time, whatever it asks about. */
const PER_MAILBOX = 3;

/**
 * What has been acknowledged lately, by a hash of the address (never the
 * address). In memory, so per server instance, like the rate limit in
 * lib/api: it stops a form being used to write to one mailbox again and
 * again, without being a guarantee. The firewall rule in
 * docs/integrations/requests-setup.md is the firm limit.
 */
const acknowledged = new Map<string, number[]>();

function mailbox(email: string) {
  return createHash('sha256').update(email.trim().toLowerCase()).digest('hex');
}

function lately(key: string, now: number) {
  const times = (acknowledged.get(key) ?? []).filter((at) => now - at < ONCE_PER_MS);
  if (times.length > 0) acknowledged.set(key, times);
  else acknowledged.delete(key);
  return times;
}

/** Remembers an acknowledgement, whoever sent it. */
function remember(email: string, subject: string, now = Date.now()) {
  const box = mailbox(email);
  for (const key of [box, `${box}:${subject}`]) {
    acknowledged.set(key, [...lately(key, now), now]);
  }
  // Keep the map from growing without bound.
  if (acknowledged.size > 10_000) {
    for (const key of acknowledged.keys()) lately(key, now);
  }
}

/** Takes the latest one back: it was not sent after all, so a later try may send it. */
function forget(email: string, subject: string) {
  const box = mailbox(email);
  for (const key of [box, `${box}:${subject}`]) {
    const times = acknowledged.get(key)?.slice(0, -1) ?? [];
    if (times.length > 0) acknowledged.set(key, times);
    else acknowledged.delete(key);
  }
}

function mayAcknowledge(email: string, subject: string, now = Date.now()) {
  const box = mailbox(email);
  return lately(`${box}:${subject}`, now).length === 0 && lately(box, now).length < PER_MAILBOX;
}

/* -- Sending ---------------------------------------------------------------------- */

/** A message Mailchimp holds back for one of these reasons will not go out by itself. */
const HELD = new Set([
  'free-trial-sends-exhausted',
  'monthly-limit-reached',
  'sending-paused',
  'sending-suspended',
  'account-suspended',
]);

type Message = { subject: string; text: string; to: string[]; replyTo: string; tag: string };

async function send(mail: Config, form: string, message: Message): Promise<EmailOutcome> {
  const refused = (reason: string) => {
    console.error('[peaks2shores] request email not sent', { form, which: message.tag, reason });
    return 'failed' as const;
  };
  try {
    const res = await fetch(SEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        key: mail.key,
        message: {
          subject: message.subject,
          text: message.text,
          from_email: mail.fromEmail,
          from_name: mail.fromName,
          to: message.to.map((email) => ({ email, type: 'to' })),
          headers: { 'Reply-To': message.replyTo },
          // A personal note: nothing rewritten, nothing tracked.
          track_opens: false,
          track_clicks: false,
          auto_html: false,
          tags: [message.tag],
          metadata: { form },
        },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const read: unknown = await res.json().catch(() => null);
    if (!res.ok) {
      // { status: 'error', code, name: 'Invalid_Key', message }: the name says enough.
      const name =
        read && typeof read === 'object' && 'name' in read && typeof read.name === 'string'
          ? read.name.slice(0, 60)
          : `HTTP ${res.status}`;
      return refused(name);
    }
    // One result per recipient: sent, queued, scheduled, rejected or invalid.
    const results: Record<string, unknown>[] = Array.isArray(read) ? read : [];
    const accepted = results.some(
      (r) =>
        r.status === 'sent' ||
        r.status === 'scheduled' ||
        (r.status === 'queued' && !HELD.has(String(r.queued_reason ?? ''))),
    );
    if (!accepted) {
      const why = results
        .map((r) => String(r.reject_reason ?? r.queued_reason ?? r.status ?? 'unknown'))
        .join(', ');
      return refused(why.slice(0, 120) || 'no result');
    }
    return 'sent';
  } catch (error) {
    return refused(
      error instanceof Error && error.name === 'TimeoutError' ? 'timed out' : 'unreachable',
    );
  }
}

/** Tell the team about a request, at once. Nothing is sent while it is off. */
export async function notifyTeam(payload: FormPayload): Promise<EmailOutcome> {
  if (payload.kind !== 'request') return 'skipped';
  const mail = config();
  if (!mail) return 'skipped';
  return send(mail, payload.form, {
    ...teamNote(payload),
    to: mail.notifyTo,
    replyTo: payload.email,
    tag: 'website-request-team',
  });
}

/**
 * Acknowledge a request to the guest. `alreadyEmailed`: the webhook says it
 * has written to the guest, so this would be a second email. Call it only for
 * a request that has reached the team.
 */
export async function acknowledgeGuest(
  payload: FormPayload,
  { alreadyEmailed }: { alreadyEmailed: boolean },
): Promise<EmailOutcome> {
  if (payload.kind !== 'request') return 'skipped';
  const mail = config();
  if (!mail || !mail.acknowledge) return 'skipped';

  const note = guestNote(payload, mail.replyTo);
  if (alreadyEmailed) {
    remember(payload.email, note.subject);
    return 'skipped';
  }
  if (!mayAcknowledge(payload.email, note.subject)) return 'skipped';
  // Remembered before it is sent: two of the same request at once get one email.
  remember(payload.email, note.subject);
  const outcome = await send(mail, payload.form, {
    ...note,
    to: [payload.email],
    replyTo: mail.replyTo,
    tag: 'website-request-guest',
  });
  if (outcome === 'failed') forget(payload.email, note.subject);
  return outcome;
}
