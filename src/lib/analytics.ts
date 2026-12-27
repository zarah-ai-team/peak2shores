import { rememberCircleJoined } from './circle';

/**
 * The moments that matter, as named events.
 *
 * Google Analytics 4 and the Meta pixel are loaded by the site itself
 * (components/consent/Trackers), only after the visitor accepts the cookie
 * banner, from NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_META_PIXEL_ID (the client's
 * list of 21 December 2026, B6). Each event below is sent to them under the
 * names in GA4_EVENTS and META_EVENTS. Where a Google Tag Manager container
 * is used instead (NEXT_PUBLIC_GTM_ID), the same names are pushed onto its
 * data layer as before, for tags set up inside the container.
 *
 * Safe to call at any time: before consent, or with nothing configured,
 * nothing leaves the browser. Never pass a name, an email or a phone number.
 */
export type TrackedEvent =
  | 'enquiry_sent'
  | 'newsletter_signup'
  | 'flyer_download'
  | 'interest_registered'
  | 'circle_prompt_shown'
  | 'question_submitted'
  | 'call_booked'
  | 'phone_tap'
  | 'whatsapp_tap'
  | 'email_tap'
  | 'flyer_tap';

type Params = Record<string, unknown>;

type TrackerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/**
 * GA4's name for each event. `generate_lead` and `sign_up` are GA4's own
 * recommended events, so they can be marked as key events without setup; the
 * rest are custom names.
 */
const GA4_EVENTS: Partial<Record<TrackedEvent, { name: string; params?: Params }>> = {
  enquiry_sent: { name: 'generate_lead', params: { lead_type: 'request' } },
  // A flyer asked for with an email, the form's; `flyer_tap` is the PDF itself
  // taken, from the journey's hero or after the form.
  flyer_download: { name: 'flyer_download' },
  newsletter_signup: { name: 'sign_up', params: { method: 'The Circle' } },
  interest_registered: { name: 'notify_me' },
  circle_prompt_shown: { name: 'circle_prompt_shown' },
  whatsapp_tap: { name: 'whatsapp_click' },
  phone_tap: { name: 'phone_click' },
  email_tap: { name: 'email_click' },
  flyer_tap: { name: 'flyer_click' },
};

/**
 * The Meta pixel's name for each event: its standard events where one fits
 * (Lead, CompleteRegistration, Contact), so they can be used for ads without
 * custom conversions. A request and a flyer are both a Lead, told apart by
 * `content_category`.
 */
const META_EVENTS: Partial<Record<TrackedEvent, { name: string; params?: Params }>> = {
  enquiry_sent: { name: 'Lead', params: { content_category: 'request' } },
  flyer_download: { name: 'Lead', params: { content_category: 'flyer' } },
  newsletter_signup: { name: 'CompleteRegistration', params: { content_name: 'The Circle' } },
  interest_registered: { name: 'Lead', params: { content_category: 'notify' } },
  whatsapp_tap: { name: 'Contact', params: { content_category: 'whatsapp' } },
  phone_tap: { name: 'Contact', params: { content_category: 'phone' } },
  email_tap: { name: 'Contact', params: { content_category: 'email' } },
};

/** Events that stand for a request or a sign-up: not counted when it went nowhere. */
const LEADS = new Set<TrackedEvent>([
  'enquiry_sent',
  'newsletter_signup',
  'flyer_download',
  'interest_registered',
]);

/** Which trackers the site has loaded (after consent). Set by Trackers. */
const loaded = { ga: false, meta: false, gtm: false };

export function markTrackerLoaded(tracker: keyof typeof loaded, on = true) {
  loaded[tracker] = on;
}

export function track(event: TrackedEvent, params: Params = {}) {
  if (typeof window === 'undefined') return;
  const w = window as TrackerWindow;

  // A request the server could not deliver (no webhook yet) is not a lead.
  if (LEADS.has(event) && params.delivered === false) return;
  // A sign-up from any form (the footer's, the homepage's, the pop-up's)
  // means the journey pages' Circle pop-up is never shown (B7).
  if (event === 'newsletter_signup') rememberCircleJoined();

  // Tag Manager: the event waits in the data layer until the container loads
  // (only after consent), as before.
  if (process.env.NEXT_PUBLIC_GTM_ID) {
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event, ...params });
  }

  const ga = GA4_EVENTS[event];
  if (ga && loaded.ga && typeof w.gtag === 'function') {
    w.gtag('event', ga.name, { ...ga.params, ...params });
  }
  const meta = META_EVENTS[event];
  if (meta && loaded.meta && typeof w.fbq === 'function') {
    w.fbq('track', meta.name, { ...meta.params, ...metaParams(params) });
  }
}

/** The pixel's own parameter names for what our events carry. */
function metaParams(params: Params): Params {
  const out: Params = {};
  if (typeof params.journey === 'string') out.content_name = params.journey;
  return out;
}

/**
 * Consent Mode v2 defaults, written by the layout when a Tag Manager container
 * is configured.
 *
 * Visitors in the EEA, UK and Switzerland start with every category denied,
 * everyone else granted. Since the cookie banner (the client's list of
 * 21 December 2026, B6) no tag of any kind loads for anyone until the visitor
 * accepts, and Trackers sends `consent update` with every category granted
 * just before it loads one, so these defaults only describe the moment before
 * that update.
 */
const CONSENT_REGIONS = [
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'NL',
  'NO',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  'GB',
  'CH',
];

export const deniedConsent = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};
export const grantedConsent = {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted',
};

export const consentDefaults = [
  'window.dataLayer=window.dataLayer||[];',
  'function gtag(){dataLayer.push(arguments);}',
  `gtag('consent','default',${JSON.stringify({ ...deniedConsent, region: CONSENT_REGIONS, wait_for_update: 500 })});`,
  `gtag('consent','default',${JSON.stringify(grantedConsent)});`,
  "gtag('set','ads_data_redaction',true);",
].join('');
