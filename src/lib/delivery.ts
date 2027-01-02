/**
 * Where form submissions go once they have passed the guards in ./api.ts.
 *
 * SERVER ONLY — read by the route handlers in src/app/api. The env vars here
 * have no NEXT_PUBLIC_ prefix, so Next never inlines them into a browser
 * bundle; keep it that way.
 *
 * Every form posts to the site's own routes, which hand one flat JSON payload
 * (`FormPayload`; `AcceptancePayload` for the booking conditions) to a webhook
 * (the client's list of 21 December 2026, B4):
 *
 *   ENQUIRY_WEBHOOK_URL    requests: the request pop-up, the /plan form and
 *                          the villa inquiry form; and the acceptance of the
 *                          booking conditions (/accept-terms)
 *   SUBSCRIBE_WEBHOOK_URL  The Circle, journey flyers and "Notify me"
 *   WEBHOOK_SECRET         a shared secret the webhook checks (the older name
 *                          FORMS_WEBHOOK_SECRET is still read)
 *
 * The two URLs may be the same. The webhook the site is built for is a
 * Google Apps Script web app deployed from welcome@peaks2shores.com
 * (docs/integrations/requests-setup.md): it adds a row to its tab of one
 * Google Sheet, emails the guest from welcome@ and tells welcome@. Any other
 * endpoint that takes a JSON POST (Zapier, Make, n8n) works the same way; for an
 * acceptance it must answer { "ok": true } once the record is kept.
 *
 * The secret travels as the `X-Peaks2Shores-Secret` header and, because an
 * Apps Script web app cannot read request headers, as `secret` in the body.
 * `X-Peaks2Shores-Signature` carries an HMAC-SHA256 of the body for
 * receivers that check one.
 *
 * When the URL for a form is not set, nothing is sent and the result says so
 * (`delivered: false`), so the route stays truthful about what happened.
 * `.env.example` at the repo root lists the variables.
 *
 * Beside the webhook, and only once they are set up, the routes also hand a
 * newsletter sign-up to Mailchimp (./mailchimp.ts) and a request's two emails
 * to Mailchimp Transactional (./inquiryEmails.ts). Neither changes what the
 * webhook receives. See docs/integrations/mailchimp-setup.md.
 */
import { createHmac } from 'node:crypto';

/** Which list a submission belongs to: one tab of the Sheet each. */
export type FormKind = 'request' | 'circle' | 'flyer' | 'notify';

/** The five UTM fields of the visit a form was sent from. */
export type Utm = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
};

/**
 * What every form sends on, whichever kind: the contract with the webhook
 * (docs/integrations/requests-apps-script.gs reads exactly these names).
 * Fields a form does not have are left out. (The acceptance of the booking
 * conditions has its own, `AcceptancePayload`.)
 */
export type FormPayload = {
  kind: FormKind;
  /**
   * The form on the site: 'request' (the pop-up), 'plan' (the /plan form),
   * 'villa' (the villa inquiry form), 'circle', 'flyer', 'notify-departure'
   * or 'notify-destination'.
   */
  form: string;
  name?: string;
  email: string;
  /** In international form ("+41 79 123 45 67"). */
  phone?: string;
  guests?: number;
  message?: string;
  /** A journey of the catalog, by its title and its address on the site. */
  journey?: string;
  journeySlug?: string;
  /** A departure's dates ("June 7 – 19, 2027"), or a featured voyage's ("June 2027"). */
  date?: string;
  /** A destination still to come ("Kenya & Tanzania"). */
  destination?: string;
  /** The way to travel whose page the request came from ("Safari"). */
  way?: string;
  /** What else the button was about: a featured voyage, a journey in the making. */
  topic?: string;
  /**
   * The journey's add-ons asked about, by name, in the journey's order and
   * joined with commas (`addOnOf` in lib/requestInput). A name can hold a
   * comma itself, so this is for reading, not for splitting.
   */
  addOn?: string;
  /**
   * The guest also asked for The Circle, by ticking the newsletter box of the
   * flyer form, the request pop-up or the villa inquiry form. False on a flyer
   * without the tick; left out otherwise.
   */
  joinCircle?: boolean;
  /** Flyer only: the flyer's address, once the journey has one. */
  flyerUrl?: string;
  /** The page the form was sent from: its path, and its full address. */
  page: string;
  pageUrl?: string;
  /** Where this visit came from, as the team reads it: "Instagram (story)", "Direct". */
  source: string;
  utm?: Utm;
  /** Where the very first visit came from, and when (YYYY-MM-DD). */
  firstSource?: string;
  firstSeen?: string;
  /** The sentence the visitor agreed to with the tick box: the record of consent. */
  consent: string;
  /** When the site sent it on, as an ISO timestamp. */
  sentAt: string;
};

/**
 * A guest's acceptance of the booking conditions, given on /accept-terms before
 * the team sends the secure payment link (Marc's review of 26 December 2026).
 * A record of its own: it holds what was accepted, by whom and when, and not
 * where the visit came from. The server sets the sentence, the version and the
 * time, whatever the browser sends.
 */
export type AcceptancePayload = {
  kind: 'acceptance';
  form: 'accept-terms';
  name: string;
  email: string;
  /** The booking reference, from the team's link or as the guest typed it. */
  reference: string;
  /**
   * The Service-Specific Terms & Conditions, by the name and version in the
   * team's link; left out when the link named none.
   */
  serviceTerms?: string;
  /** The Booking Terms & Conditions in force: their version, that date in words, their page. */
  bookingTermsVersion: string;
  bookingTermsEffective: string;
  bookingTermsUrl: string;
  /** The page it was given on: its path, and its full address without the query. */
  page: string;
  pageUrl: string;
  /** The sentence the guest accepted. */
  consent: string;
  /** When: as an ISO timestamp, and in words, in the company's own time. */
  sentAt: string;
  acceptedOn: string;
};

/** Which webhook a submission goes to. */
export type DeliveryRoute = 'enquiry' | 'subscription';

export type DeliveryResult =
  /**
   * Handed to the webhook, which accepted it; `guestEmailed` when it says it
   * sent the guest the automatic reply.
   */
  | { delivered: true; provider: string; guestEmailed: boolean }
  /** No webhook configured for this form: nothing was sent anywhere. */
  | { delivered: false; reason: 'not-configured' }
  /** A webhook is configured but refused or could not be reached. */
  | { delivered: false; reason: 'failed'; provider: string };

/**
 * How long the site waits for the webhook. The Apps Script can be slow on a
 * cold start or behind a queue for the Sheet (it waits up to 10 seconds for
 * it, then writes the row and sends two emails). Giving up sooner would tell
 * the guest it failed while the script goes on to record it and email them,
 * and a second try would make a duplicate. The routes' `maxDuration` (30
 * seconds) leaves room for it.
 */
const TIMEOUT_MS = 25_000;

const ENV_NAME: Record<DeliveryRoute, string> = {
  enquiry: 'ENQUIRY_WEBHOOK_URL',
  subscription: 'SUBSCRIBE_WEBHOOK_URL',
};

/** An https URL (or http on localhost, for testing), else null. */
function endpoint(value: string | undefined): URL | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    return url.protocol === 'https:' || (local && url.protocol === 'http:') ? url : null;
  } catch {
    return null;
  }
}

function endpointFor(route: DeliveryRoute): URL | null {
  return endpoint(process.env[ENV_NAME[route]]);
}

/** The shared secret; `FORMS_WEBHOOK_SECRET` was its name before 21 December 2026. */
export function webhookSecret() {
  return process.env.WEBHOOK_SECRET || process.env.FORMS_WEBHOOK_SECRET || '';
}

/**
 * Posts the payload and reads the answer. An Apps Script web app answers a
 * POST with a redirect to its result, which fetch follows; when the script
 * fails, or the deployment is not open to "Anyone", it answers with an HTML
 * page and status 200, so an HTML answer counts as a failure, as does a JSON
 * answer with `ok: false`.
 */
async function post(
  url: URL,
  payload: FormPayload | AcceptancePayload,
): Promise<{ guestEmailed: boolean }> {
  const key = webhookSecret();
  const body = JSON.stringify(key ? { ...payload, secret: key } : payload);
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (key) {
    headers['X-Peaks2Shores-Secret'] = key;
    headers['X-Peaks2Shores-Signature'] =
      `sha256=${createHmac('sha256', key).update(body).digest('hex')}`;
  }
  const res = await fetch(url, {
    method: 'POST',
    headers,
    body,
    cache: 'no-store',
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  const type = res.headers.get('content-type') ?? '';
  if (type.includes('text/html')) throw new Error('webhook answered with a page, not a result');
  let read: unknown = null;
  if (type.includes('json')) read = await res.json().catch(() => null);
  const answer: { ok?: unknown; error?: unknown; guestEmailed?: unknown } =
    read && typeof read === 'object' ? read : {};
  if (answer.ok === false) {
    const why = typeof answer.error === 'string' ? answer.error : 'refused';
    throw new Error(`webhook refused: ${why.slice(0, 80)}`);
  }
  // Another endpoint may answer a form in its own way. A guest who accepts the
  // conditions is told that this is on record, so the webhook must say so.
  if (payload.kind === 'acceptance' && answer.ok !== true) {
    throw new Error('webhook did not confirm the record');
  }
  return { guestEmailed: answer.guestEmailed === true };
}

/** Whether submissions to this webhook currently go anywhere. */
export function isDeliveryConfigured(route: DeliveryRoute) {
  return endpointFor(route) !== null;
}

/**
 * Send a submission on. Never throws; never logs personal data — only the
 * route, the kind and the outcome.
 */
export async function deliver(
  route: DeliveryRoute,
  payload: FormPayload | AcceptancePayload,
): Promise<DeliveryResult> {
  const url = endpointFor(route);
  if (!url) {
    console.warn(
      `[peaks2shores] ${payload.kind} NOT delivered: no webhook configured (set ${ENV_NAME[route]})`,
    );
    return { delivered: false, reason: 'not-configured' };
  }
  if (!webhookSecret()) {
    console.warn('[peaks2shores] WEBHOOK_SECRET is not set: the webhook may refuse the request');
  }
  try {
    const { guestEmailed } = await post(url, payload);
    return { delivered: true, provider: 'webhook', guestEmailed };
  } catch (error) {
    console.error(`[peaks2shores] ${payload.kind} delivery failed`, {
      route,
      error: error instanceof Error ? error.message : 'unknown',
    });
    return { delivered: false, reason: 'failed', provider: 'webhook' };
  }
}
