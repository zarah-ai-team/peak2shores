/**
 * Where a visitor first came from — Instagram, Google, an email, an ad.
 *
 * Captured once, on the first page of the first visit, and kept for 90 days in
 * a first-party cookie, so an inquiry sent a week later is still credited to
 * the post or ad that brought the traveler in (first touch). Sent with every
 * form, stored with the inquiry, and never shown to the visitor.
 */
export type FirstTouch = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  /** Google Ads and Meta click IDs, for matching conversions later. */
  gclid?: string;
  fbclid?: string;
  /** The external page that linked here, if there was one. */
  referrer?: string;
  /** The first page seen on this site. */
  landing: string;
  /** When, as an ISO timestamp. */
  at: string;
};

const COOKIE = 'p2s_src';
const MAX_AGE = 60 * 60 * 24 * 90;

function readCookie(): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/** Record the first touch, unless one is already on file. */
export function captureFirstTouch() {
  if (typeof document === 'undefined' || readCookie()) return;

  const touch: FirstTouch = {
    ...readTouch(new URLSearchParams(window.location.search)),
    landing: window.location.pathname,
    at: new Date().toISOString(),
  };

  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(touch))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function readFirstTouch(): FirstTouch | null {
  if (typeof document === 'undefined') return null;
  try {
    const raw = readCookie();
    return raw ? (JSON.parse(raw) as FirstTouch) : null;
  } catch {
    return null;
  }
}

/* -- This visit ---------------------------------------------------------------
   The first touch alone credits a guest who first found us on Google and came
   back from an Instagram story to Google. Every request must also show where
   this visit came from (the client's list of 21 December 2026, B4), so the
   visit's own tags are kept too: in sessionStorage, which the browser clears
   when the tab closes, and never in a cookie. A later page of the same visit
   that arrives with new tags (another story, another email) replaces them. */

/** The tags of this visit: same fields as the first touch. */
export type VisitTouch = FirstTouch;

/** The five UTM fields, as the request payload carries them. */
export type Utm = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
};

const VISIT_KEY = 'p2s:visit';

function readTouch(params: URLSearchParams): Omit<FirstTouch, 'landing' | 'at'> {
  const get = (key: string) => params.get(key)?.slice(0, 200) || undefined;
  let referrer: string | undefined;
  try {
    if (document.referrer && new URL(document.referrer).host !== window.location.host) {
      referrer = document.referrer.slice(0, 300);
    }
  } catch {
    // An unparseable referrer is no referrer.
  }
  return {
    source: get('utm_source'),
    medium: get('utm_medium'),
    campaign: get('utm_campaign'),
    term: get('utm_term'),
    content: get('utm_content'),
    gclid: get('gclid'),
    fbclid: get('fbclid'),
    referrer,
  };
}

/**
 * Record where this visit came from. Called on every full page load (the
 * layout's Analytics). A page that arrives with tags or a click ID, or from
 * another site, starts a new record; a page reached from our own pages keeps
 * the visit's record as it is.
 */
export function captureVisitTouch() {
  if (typeof window === 'undefined') return;
  try {
    const touch = readTouch(new URLSearchParams(window.location.search));
    const tagged = Boolean(
      touch.source || touch.medium || touch.campaign || touch.gclid || touch.fbclid,
    );
    const existing = window.sessionStorage.getItem(VISIT_KEY);
    if (existing && !tagged && !touch.referrer) return;
    const visit: VisitTouch = {
      ...touch,
      landing: window.location.pathname,
      at: new Date().toISOString(),
    };
    window.sessionStorage.setItem(VISIT_KEY, JSON.stringify(visit));
  } catch {
    // Storage switched off: the request carries the first touch alone.
  }
}

export function readVisitTouch(): VisitTouch | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(VISIT_KEY);
    return raw ? (JSON.parse(raw) as VisitTouch) : null;
  } catch {
    return null;
  }
}

const SOURCE_NAMES: Record<string, string> = {
  instagram: 'Instagram',
  ig: 'Instagram',
  facebook: 'Facebook',
  fb: 'Facebook',
  meta: 'Meta',
  google: 'Google',
  bing: 'Bing',
  newsletter: 'Email',
  email: 'Email',
  circle: 'The Circle',
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
  pinterest: 'Pinterest',
  youtube: 'YouTube',
  tiktok: 'TikTok',
};

const PAID = /^(cpc|ppc|paid|paid[_-]?social|paid[_-]?search|display|ads?)$/;

/** Sites that send visitors without tags, by the host's main name. */
const REFERRER_NAMES: [RegExp, string][] = [
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'Facebook'],
  [/(^|\.)google\.[a-z.]+$/, 'Google (search)'],
  [/(^|\.)bing\.com$/, 'Bing (search)'],
  [/(^|\.)duckduckgo\.com$/, 'DuckDuckGo (search)'],
  [/(^|\.)yahoo\.com$/, 'Yahoo (search)'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'LinkedIn'],
  [/(^|\.)pinterest\.[a-z.]+$/, 'Pinterest'],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, 'WhatsApp'],
  [/(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com)$/, 'Email'],
];

/**
 * A touch as the team reads it in the sheet: "Instagram (story)", "Google
 * Ads", "Google (search)", "Direct". Tags win over click IDs, click IDs over
 * the referring site.
 */
export function channelOf(touch: Partial<FirstTouch> | null | undefined): string | undefined {
  if (!touch) return undefined;
  const source = touch.source?.trim();
  const medium = touch.medium?.trim().toLowerCase();
  if (source) {
    const name = SOURCE_NAMES[source.toLowerCase()] ?? source;
    if (medium && PAID.test(medium)) return `${name} (paid)`;
    return medium ? `${name} (${medium})` : name;
  }
  if (touch.gclid) return 'Google Ads';
  // Meta adds fbclid to links from both Facebook and Instagram.
  if (touch.fbclid) return 'Facebook or Instagram';
  if (touch.referrer) {
    try {
      const host = new URL(touch.referrer).hostname.replace(/^www\./, '');
      return REFERRER_NAMES.find(([pattern]) => pattern.test(host))?.[1] ?? host;
    } catch {
      return undefined;
    }
  }
  return 'Direct';
}

/**
 * Where a request came from, in the fields of the request payload (the
 * client's list of 21 December 2026, B4), for every form to spread into what
 * it posts:
 *
 * - `source`: this visit's channel, read as the team will read it
 *   ("Instagram (story)"); the first touch's when this visit has no record.
 * - `utm`: this visit's five UTM fields, when it had any.
 * - `firstSource`: the channel of the very first visit, kept 90 days.
 * - `firstTouch`: the first touch's whole record, for the routes that read it
 *   (`readSource` in lib/api).
 */
export function formAttribution(): {
  source?: string;
  utm?: Utm;
  firstSource?: string;
  firstTouch?: FirstTouch;
} {
  const visit = readVisitTouch();
  const first = readFirstTouch();
  const utm: Utm | undefined =
    visit && (visit.source || visit.medium || visit.campaign || visit.content || visit.term)
      ? {
          source: visit.source,
          medium: visit.medium,
          campaign: visit.campaign,
          content: visit.content,
          term: visit.term,
        }
      : undefined;
  return {
    source: channelOf(visit) ?? channelOf(first),
    utm,
    firstSource: channelOf(first),
    firstTouch: first ?? undefined,
  };
}
