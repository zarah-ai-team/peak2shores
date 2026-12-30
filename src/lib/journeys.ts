import { availabilityOf, type DepartureAvailability } from './availability';
import { departurePrices, statusDepartures } from './data/journeyRates';
import { DESTINATION_GROUPS } from './destinationGroups';
import { journeyModules } from './journeyData';
import { pricePerPerson } from './journeyPrice';
import type { Journey } from './journeyTypes';

export * from './journeyTypes';

/**
 * The journey catalog.
 *
 * The launch journeys, as Marc's flyers describe them (`flyer`). Nothing has
 * been invented: a price Marc has not set reads "On request", and a journey
 * whose dates he has not published shows its year and invites an inquiry.
 * The older shapes (`detail`, a day-by-day write-up, and
 * `itinerary`, a working plan) still render for any journey that uses them.
 *
 * Each journey has its own folder, src/lib/journeyData/<slug>/: its record
 * (journey.ts), its Dates & Prices (rates.ts) and its card (card.ts), gathered
 * in catalog order by journeyData/index.ts. The types, and the constants the
 * records share, are in journeyTypes.ts, re-exported above, so the rest of the
 * site still imports them from here.
 */

/*
 * The launch journeys, worded as in Marc's flyers (Oct 28) via the launch
 * brief. Departure dates and prices come from Marc, and nothing is guessed:
 * until he sets a journey's dates its departure reads the year alone ("2027"),
 * and until he supplies a price a slot that must stay reads "On request" while
 * every other place leaves the price out (journeyPrice.ts). No departure is
 * marked "Hosted by Marc" until he confirms which ones he hosts.
 */
const allJourneys: Journey[] = journeyModules.map((m) => m.journey);

/** How long a newly released journey carries its "New" label. */
const NEW_FOR_DAYS = 30;

/** Released, or never scheduled. */
export function isLive(journey: Journey, now = new Date()) {
  return !journey.publishAt || new Date(journey.publishAt) <= now;
}

/**
 * Every journey visitors may see, as of now. A function rather than a list so
 * a page rebuilt after a journey's release time picks it up.
 */
export function liveJourneys(now = new Date()): Journey[] {
  return allJourneys.filter((journey) => isLive(journey, now));
}

export function featuredJourneys(now = new Date()): Journey[] {
  return liveJourneys(now).filter((journey) => journey.featured);
}

/** Released within the last NEW_FOR_DAYS days. */
export function isNew(journey: Journey, now = new Date()) {
  if (!journey.publishAt) return false;
  const age = now.getTime() - new Date(journey.publishAt).getTime();
  return age >= 0 && age < NEW_FOR_DAYS * 24 * 60 * 60 * 1000;
}

/**
 * A journey's booking status: the best of its departures (availabilityOf),
 * read from the departures that set it (statusDepartures): Booking Now while
 * none is confirmed yet. What its card, the home slider, its page's header and
 * the Plan page show.
 */
export function journeyAvailabilityOf(
  journey: Pick<Journey, 'slug' | 'departures'>,
): DepartureAvailability {
  return availabilityOf(statusDepartures(journey.slug, journey.departures));
}

/**
 * A journey's price in a line, "USD 13,995 per person", read from its
 * departures (departurePrices): the one price for its page's hero and sticky
 * bar, its cards, the home slider and the Plan page. Nothing while Marc has
 * set none (journeyPrice.ts says what a page shows then).
 */
export function journeyPriceOf(journey: Pick<Journey, 'slug' | 'departures'>): string | undefined {
  return pricePerPerson(departurePrices(journey.slug, journey.departures));
}

/**
 * What an index card or row needs — and nothing a detail page needs. The
 * journeys list is a client component (it filters), so this is the shape that
 * crosses to the browser; the itineraries, hotel notes and quotes stay on the
 * server.
 */
export type JourneySummary = Pick<
  Journey,
  | 'slug'
  | 'n'
  | 'title'
  | 'lead'
  | 'blurb'
  | 'country'
  | 'region'
  | 'coords'
  | 'days'
  | 'departure'
  | 'departureWindow'
  | 'departureISO'
  | 'group'
  | 'groupMax'
  | 'season'
  | 'who'
  | 'inspire'
  | 'tags'
  | 'listMedia'
  | 'cardMedia'
  | 'promoMedia'
  | 'status'
> & {
  isNew: boolean;
  stays: JourneyStay[];
  /** Its booking status, the best of its departures' (availabilityOf). */
  availability: DepartureAvailability;
  /** Its price in a line, "USD 13,995 per person" (journeyPriceOf); absent until Marc sets it. */
  price?: string;
};

/** One stop of a journey: where we sleep, and for how long. */
export type JourneyStay = { name: string; nights: string };

/**
 * Where a journey sleeps, in order: the flyer's stays, or its hotels once the
 * write-up exists, else the stops of the working day by day (consecutive
 * nights in one place).
 */
export function journeyStays(journey: Journey): JourneyStay[] {
  if (journey.flyer)
    return journey.flyer.parts.flatMap((part) =>
      part.stays
        .filter((s) => s.nights)
        .map((s) => ({
          name: s.place,
          nights: `${s.nights} ${s.nights === 1 ? 'night' : 'nights'}`,
        })),
    );
  if (journey.detail)
    return journey.detail.hotels.map((h) => ({ name: h.name, nights: h.nights ?? '' }));
  const stops: { name: string; nights: number }[] = [];
  for (const day of journey.itinerary ?? []) {
    if (!day.stay || day.stay === '—') continue;
    const last = stops[stops.length - 1];
    if (last && last.name === day.stay) last.nights++;
    else stops.push({ name: day.stay, nights: 1 });
  }
  return stops.map((s) => ({
    name: s.name,
    nights: `${s.nights} ${s.nights === 1 ? 'night' : 'nights'}`,
  }));
}

export function toSummary(journey: Journey): JourneySummary {
  const {
    slug,
    n,
    title,
    lead,
    blurb,
    country,
    region,
    coords,
    days,
    departure,
    departureWindow,
    departureISO,
    group,
    groupMax,
    season,
    who,
    inspire,
    tags,
    listMedia,
    cardMedia,
    promoMedia,
    status,
  } = journey;
  return {
    slug,
    n,
    title,
    lead,
    blurb,
    country,
    region,
    coords,
    days,
    departure,
    departureWindow,
    departureISO,
    group,
    groupMax,
    season,
    who,
    inspire,
    tags,
    listMedia,
    cardMedia,
    promoMedia,
    status,
    isNew: isNew(journey),
    stays: journeyStays(journey),
    availability: journeyAvailabilityOf(journey),
    price: journeyPriceOf(journey),
  };
}

/** A live journey by its address; unreleased ones do not exist yet. */
export function getJourney(slug: string): Journey | undefined {
  const journey = allJourneys.find((j) => j.slug === slug);
  return journey && isLive(journey) ? journey : undefined;
}

/* -- Filters ------------------------------------------------------------- */

export type FilterKey = 'country' | 'season' | 'who' | 'inspire';

/*
 * With a handful of journeys, destination alone is enough (launch brief).
 * Add 'season' and 'who' groups back once there are more journeys to sort.
 */
/**
 * Whether a journey goes to a destination as the Destination filter names it:
 * a country ('Italy'), or a place gathering several ('Southern Africa', the
 * four countries of its journey; DESTINATION_GROUPS).
 */
export function goesTo(j: Pick<JourneySummary, 'country'>, destination: string) {
  const group = DESTINATION_GROUPS.find((g) => g.country === destination);
  return group
    ? group.countries.some((c) => j.country.includes(c))
    : j.country.includes(destination);
}

export const filterGroups: {
  key: FilterKey;
  label: string;
  options: string[];
  match: (j: JourneySummary, value: string) => boolean;
}[] = [
  {
    key: 'country',
    label: 'Destination',
    // Southern Africa first (Marc's bestseller), one choice for the four
    // countries of its journey, as on the Destinations page and in the menu.
    // China last, as its journey is (China Reimagined, No. 07).
    options: ['Southern Africa', 'Switzerland', 'Italy', 'Croatia', 'China'],
    match: (j, v) => goesTo(j, v),
  },
];

/* -- Content source ------------------------------------------------------ */

/**
 * The whole catalog, unfiltered — scheduled journeys included.
 *
 * Read only by the local content source (`src/lib/content/sources/local.ts`),
 * which hands it to the provider, where the publishing rules are applied in
 * one place. Pages never import this: they call `getJourneys()` and friends
 * from `@/lib/content`.
 */
export const journeyCatalog: readonly Journey[] = allJourneys;

/* -- Related journeys ---------------------------------------------------- */

/**
 * Up to `limit` journeys from `all` most like the one at `slug`: a shared
 * country counts most, then shared inspirations, then the same season. Ties
 * keep catalog order. Departed journeys are left out. Pure — the caller
 * decides which journeys are visible.
 */
export function rankRelated<T extends Journey>(all: readonly T[], slug: string, limit = 3): T[] {
  const self = all.find((j) => j.slug === slug);
  if (!self) return [];
  const countries = new Set(self.country.split(' & '));
  return all
    .filter((j) => j.slug !== slug && j.status !== 'past')
    .map((j, index) => {
      let score = 0;
      if (j.country.split(' & ').some((c) => countries.has(c))) score += 3;
      score += j.inspire.filter((i) => self.inspire.includes(i)).length;
      if (j.season === self.season) score += 1;
      return { j, score, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, Math.max(0, limit))
    .map(({ j }) => j);
}

/** Synchronous form for legacy callers. Prefer `getRelatedJourneys` from `@/lib/content`. */
export function relatedJourneys(slug: string, limit = 3, now = new Date()): JourneySummary[] {
  return rankRelated(liveJourneys(now), slug, limit).map(toSummary);
}
