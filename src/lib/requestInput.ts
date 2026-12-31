/**
 * What a form sent, read and checked on the server: the page it came from,
 * where the visit came from, and what its button was about.
 *
 * SERVER ONLY — read by /api/enquiry and /api/subscribe (and /api/acceptance,
 * for the site's address).
 *
 * The guest's automatic reply is sent from welcome@ to whatever address was
 * typed, so it must never repeat words a stranger could have written. What a
 * button was about (a journey, its dates, a way to travel, a featured voyage,
 * a destination still to come) is therefore only kept when it is one of the
 * site's own: each value is matched against the data the pages are built
 * from, and anything else is dropped. The guest's own message goes to the
 * team only.
 */
import { channelOf, type FirstTouch } from '@/lib/attribution';
import { readSource, text } from '@/lib/api';
import type { Journey } from '@/lib/content';
import { horizon } from '@/lib/data/copy';
import { comingSoon } from '@/lib/data/flipbook';
import { scheduledDepartures } from '@/lib/data/journeyRates';
import { wayPages } from '@/lib/data/ways';
import { wayFeatures } from '@/lib/data/ways/features';
import { isKitPage } from '@/lib/data/ways/types';
import type { Utm } from '@/lib/delivery';

/** A path on this site (`/journeys/swiss-elegance`), or undefined. */
export function sitePath(value: unknown) {
  const path = text(value, 200);
  return path && /^\/(?!\/)[\w\-./]*$/.test(path) ? path : undefined;
}

/**
 * An address's origin (`https://example.com`) where it is one the site answers
 * at, or undefined: its domain (`home`), the address it is reviewed at,
 * Vercel's own names for a deployment, or, where the site runs on this
 * computer (`local`), a server on it. A new address of the site is added here.
 */
function ownOrigin(value: string | null, home: string, local: boolean) {
  if (!value) return undefined;
  try {
    const { protocol, host, hostname, origin } = new URL(value);
    const domain = new URL(home).host;
    const own = [
      domain,
      `www.${domain}`,
      'peak2shores-theta.vercel.app',
      process.env.VERCEL_URL,
      process.env.VERCEL_BRANCH_URL,
    ];
    if (!own.includes(host) && !(local && hostname === 'localhost')) return undefined;
    return protocol === 'https:' || protocol === 'http:' ? origin : undefined;
  } catch {
    return undefined;
  }
}

/**
 * The address the visitor sent the form from, for the "Page" link in the
 * team's email and the flyer's in the guest's: the site answers at more than
 * one address, and a link should open the one that was on screen. It is the
 * Origin the browser sent, else the address the request reached. Both can be
 * forged, and the guest's email comes from welcome@, so any address but the
 * site's own gives way to `home`.
 */
export function requestOrigin(request: Request, home: string) {
  const local = new URL(request.url).hostname === 'localhost';
  return (
    ownOrigin(request.headers.get('origin'), home, local) ??
    ownOrigin(request.url, home, local) ??
    home
  );
}

/* -- Where the visit came from --------------------------------------------- */

const UTM_KEYS = ['source', 'medium', 'campaign', 'content', 'term'] as const;

/**
 * Where a request came from (the client's list of 21 December 2026, B4).
 * Forms spread `formAttribution()` (lib/attribution) into what they post:
 * `source` (this visit, in words), `utm`, `firstSource` and `firstTouch`. A
 * form written before then sends the first touch alone as `source`; this
 * visit then reads as the first. It all arrives from the browser, so only
 * short strings of known keys are kept.
 */
export function readAttribution(data: Record<string, unknown>): {
  source: string;
  utm?: Utm;
  firstSource?: string;
  firstSeen?: string;
} {
  const legacy = data.source && typeof data.source === 'object' ? data.source : undefined;
  const first = readSource(legacy ?? data.firstTouch) as Partial<FirstTouch>;
  const hasFirst = Object.keys(first).length > 0;
  const firstSource = text(data.firstSource, 120) ?? (hasFirst ? channelOf(first) : undefined);

  let utm: Utm | undefined;
  if (data.utm && typeof data.utm === 'object' && !Array.isArray(data.utm)) {
    const sent = data.utm as Record<string, unknown>;
    const kept: Utm = {};
    for (const key of UTM_KEYS) {
      const value = text(sent[key], 200);
      if (value) kept[key] = value;
    }
    if (Object.keys(kept).length) utm = kept;
  }

  const at = typeof first.at === 'string' && /^\d{4}-\d{2}-\d{2}/.test(first.at) ? first.at : '';
  return {
    source: text(data.source, 120) ?? firstSource ?? 'Unknown',
    utm,
    firstSource,
    firstSeen: at ? at.slice(0, 10) : undefined,
  };
}

/* -- What the button was about --------------------------------------------- */

/* A date in UTC as the journey pages write it ("June 7 – 19, 2027"); the
   same rules as the pages' own (JyDates), so the two agree. */
const monthDay = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const longDate = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const calendarDay = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** "October 16 – 23, 2027", "May 27 – June 7, 2027", or across a new year both dates in full. */
export function departureLabel(d: { start: string; end: string }) {
  const [a, b] = [calendarDay(d.start), calendarDay(d.end)];
  const [ya, yb] = [a.getUTCFullYear(), b.getUTCFullYear()];
  if (ya !== yb) return `${longDate.format(a)} – ${longDate.format(b)}`;
  const end = a.getUTCMonth() === b.getUTCMonth() ? String(b.getUTCDate()) : monthDay.format(b);
  return `${monthDay.format(a)} – ${end}, ${yb}`;
}

/**
 * One of the journey's departures still to come, by its value ('2027-06-07/
 * 2027-06-19', as the pages send it) or its dates in words: its dates in
 * words, or undefined.
 */
export function departureOf(journey: Journey, value: string | undefined) {
  if (!value) return undefined;
  const departures = scheduledDepartures(journey.slug, journey.departures ?? []);
  const found = departures.find(
    (d) => `${d.start}/${d.end}` === value || departureLabel(d) === value,
  );
  return found ? departureLabel(found) : undefined;
}

/**
 * The journey's add-ons asked about (La Dolce Vita's Rome extension, "Continue
 * to The Soul of Sicily"), by id or name: one value (a button's `addOn`) or
 * the list the request pop-up sends (`addOns`, the boxes ticked). Their names,
 * in the journey's order and joined with commas, or undefined.
 */
export function addOnOf(journey: Journey, value: unknown) {
  const asked = (Array.isArray(value) ? value.slice(0, 10) : [value])
    .map((v) => text(v, 120))
    .filter((v): v is string => Boolean(v));
  if (!asked.length) return undefined;
  const names = (journey.flyer?.addOns ?? [])
    .filter((a) => asked.includes(a.id) || asked.includes(a.label))
    .map((a) => a.label);
  return names.length ? names.join(', ') : undefined;
}

/** The journeys in the making the Experiences pages show, as each card names it. */
function soonEntries() {
  return wayPages.flatMap((way) =>
    isKitPage(way)
      ? way.sections.flatMap((section) =>
          section.kind === 'journeys'
            ? (section.soon ?? []).map((entry) => {
                const known = horizon.find((h) => h.slug === entry.slug);
                return {
                  title: entry.title ?? known?.title,
                  place: entry.place ?? known?.place,
                };
              })
            : [],
        )
      : [],
  );
}

/** A way to travel, by its name or its opening's heading: its name. */
export function wayOf(value: string | undefined) {
  if (!value) return undefined;
  return wayPages.find((w) => w.title === value || w.hero.heading === value)?.title;
}

/** Private Villas, as the site names it: the way a villa inquiry is recorded under. */
export function villasWay() {
  return wayPages.find((w) => w.slug === 'villas')?.title;
}

/**
 * The regions of Private Villas, by the name on each card and in the page's
 * order: what the villa inquiry form offers as destinations.
 */
export function villaRegions(): string[] {
  const page = wayPages.find((w) => w.slug === 'villas');
  if (!page || !isKitPage(page)) return [];
  return page.sections.flatMap((section) =>
    section.kind === 'gallery' && section.large
      ? section.items.flatMap((item) => item.kicker ?? [])
      : [],
  );
}

/** What the Experiences pages' collections ask about ("Iconic Sporting Events"). */
function collectionTopics() {
  return wayPages.flatMap((way) =>
    isKitPage(way)
      ? way.sections.flatMap((section) =>
          section.kind === 'gallery' && section.topic ? [section.topic] : [],
        )
      : [],
  );
}

/**
 * A featured voyage or event, a collection or a journey in the making, by its title: the Experiences
 * pages' and the homepage slider's coming-soon journeys (flipbook
 * `comingSoon`) included.
 */
export function topicOf(value: string | undefined) {
  if (!value) return undefined;
  const titles = [
    ...Object.values(wayFeatures).map((f) => f.title),
    ...collectionTopics(),
    ...horizon.flatMap((h) => h.title ?? []),
    ...soonEntries().map((s) => s.title),
    ...comingSoon.map((c) => c.title),
  ];
  return titles.find((t) => t === value);
}

/** A featured voyage's date ("June 2027"), as its card shows it. */
export function featureDateOf(value: string | undefined) {
  if (!value) return undefined;
  return Object.values(wayFeatures).find((f) => f.kicker === value)?.kicker;
}

/** A destination still to come, by its name or its key: its name. */
export function destinationOf(value: string | undefined) {
  if (!value) return undefined;
  const fromHorizon = horizon.find((h) => h.place === value || h.slug === value)?.place;
  return fromHorizon ?? soonEntries().find((s) => s.place === value)?.place;
}
