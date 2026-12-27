import { availabilityText, type DepartureAvailability } from '@/lib/availability';
import { flipbook } from '@/lib/data/flipbook';
import { placesLabel } from '@/lib/destinationGroups';
import { fromPriceLine } from '@/lib/journeyPrice';
import { journeyModules } from '@/lib/journeyData';
import { getJourney, isLive, journeyAvailabilityOf, type Journey } from '@/lib/journeys';
import { DATE_ON_REQUEST, type CardPhoto } from '@/lib/journeyTypes';

export type { CardPhoto } from '@/lib/journeyTypes';

/** One row of a card's Itinerary: its places in order, after the country they lie in (`lead`). */
export type CardRouteLine = { lead?: string; stops: string[] };

/** One country of a card's Itinerary as a phone lists it, beside its places in order. */
export type CardCountry = { country: string; places: string[] };

/**
 * One journey as a card, the same on the Journeys page (The Collection) and
 * under a journey's own page (More to discover). Plain data, built on the
 * server from the full journey, so the itineraries never reach the browser.
 */
export type CollectionCardData = {
  slug: string;
  title: string;
  /** The countries, as the card's corner label reads them: "Switzerland & Italy". */
  region: string;
  tagline: string;
  blurb: string;
  /** The destinations it counts under, for the filter. */
  dest: string[];
  inspire: string[];
  days?: number;
  /** The months it departs in, earliest first; empty until the dates are set. */
  when: { ym: string; label: string }[];
  /**
   * The card's Itinerary, a row to a line: the journey's own card lines
   * (`cardRoute`, in Marc's wording: "Switzerland – Lucerne ● Grindelwald …"
   * over "Italy – Stresa ● Milan"), or the places of its map route, each
   * once, as one line.
   */
  route: CardRouteLine[];
  /** The same places by country, for the card on a phone (the client's layout of 24 December 2026). */
  countries: CardCountry[];
  /** The one pill on the card: its length in days, never its nights ("13 days"). */
  duration: string;
  /**
   * The length and, once Marc sets it, the departure (a date or a year), for
   * the lists that give both (the ways-to-travel pages). The card itself
   * shows the days alone (Marc's review of December 2026).
   */
  facts: string[];
  /**
   * The price line, "From USD 12,400 per person", once Marc has set the rate
   * (`priceFrom`). Absent until then, and the card then has no price line
   * at all (Marc's review of December 2026: no "Rates to be announced").
   */
  price?: string;
  /**
   * The line about combining this journey with another (`cardCombine`): the
   * partner journey's name, a link to its page, between `before` and `after`.
   */
  combine?: { before: string; title: string; href: string; after?: string };
  /**
   * Where it stands for booking, in Marc's words: the best of its departures
   * ("Booking Now", "Guaranteed", "Guaranteed | Limited Availability", "Sold
   * Out").
   */
  status: string;
  /** The same as data, for a label drawn by its status. */
  availability: DepartureAvailability;
  soon?: boolean;
  /** The photographs to browse on the card, the lead one first. */
  imgs: CardPhoto[];
};

/* Each card’s photographs, in the order of the journey (Marc’s reviews of 23
   November and December 2026): real photographs of places the journey
   visits, the client’s own where we have them (the journey flyers, the
   Journey Book, Marc’s Drive). Each journey’s list is `cardPhotos` in
   src/lib/journeyData/<slug>/card.ts, written out in full: where a card
   shows a place’s own photograph (placePhotos.ts), the list holds its own
   copy of it. */
const cardPhotos: Record<string, CardPhoto[]> = Object.fromEntries(
  journeyModules.map((m) => [m.journey.slug, m.cardPhotos]),
);

/** A departure month, '2027-06', as the Month filter names it: "June 2027". */
const monthLabel = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/**
 * The months a journey departs in: the starts of its dated departures, the
 * months Marc lists, and the month of its first departure, each once and
 * earliest first.
 */
function departureMonths(j: Journey) {
  const months = [
    ...(j.departures ?? []).map((d) => d.start.slice(0, 7)),
    ...(j.departureMonths ?? []),
    ...(j.departureISO ? [j.departureISO.slice(0, 7)] : []),
  ];
  return Array.from(new Set(months))
    .filter((ym) => /^\d{4}-(0[1-9]|1[0-2])$/.test(ym))
    .sort()
    .map((ym) => ({ ym, label: monthLabel(ym) }));
}

/** A journey's name as its card and the home slider give it (the flipbook's), else the catalog's. */
const cardTitle = (j: Pick<Journey, 'slug' | 'title'>) => flipbook[j.slug]?.title ?? j.title;

/**
 * The card's Itinerary lines: the journey's own (`cardRoute`), or each place
 * on its map route once, in the order the journey reaches it, as one line.
 * The route's shape points (`via`) are no places and are left out.
 */
function cardRoute(j: Journey): CardRouteLine[] {
  const own = (j.cardRoute ?? []).filter((line) => line.stops.length > 0);
  if (own.length > 0) return own;
  const stops = Array.from(new Set((j.route ?? []).filter((s) => !s.via).map((s) => s.name)));
  // A single place is no itinerary: the card then has no such line.
  return stops.length > 1 ? [{ stops }] : [];
}

/**
 * The Itinerary's places by country: as the journey sets them out
 * (`cardCountries`), or read from its lines, where a stop names its own
 * country ("Zambia – Livingstone"), its line does (`lead`), or the journey
 * has only the one.
 */
function cardCountries(j: Journey, route: CardRouteLine[]): CardCountry[] {
  if (j.cardCountries) return j.cardCountries;
  const rows: CardCountry[] = [];
  for (const { lead, stops } of route) {
    for (const stop of stops) {
      const [own, place] = stop.includes(' – ') ? stop.split(' – ', 2) : [undefined, stop];
      const country = own ?? lead ?? placesLabel(j.country);
      const last = rows.at(-1);
      if (last?.country === country) last.places.push(place);
      else rows.push({ country, places: [place] });
    }
  }
  return rows;
}

/**
 * The line about combining the journey with another, its partner named as
 * the partner's own card names it. No line when the partner has no page a
 * visitor can open (not in the catalog, or not released yet).
 */
function cardCombine(j: Journey): CollectionCardData['combine'] {
  if (!j.cardCombine) return undefined;
  const partner = getJourney(j.cardCombine.slug);
  if (!partner || partner.slug === j.slug || !isLive(partner) || partner.status === 'past')
    return undefined;
  return {
    before: j.cardCombine.before,
    title: cardTitle(partner),
    href: `/journeys/${partner.slug}`,
    after: j.cardCombine.after,
  };
}

/** A journey as its card shows it. */
export function toCollectionCard(j: Journey): CollectionCardData {
  const book = flipbook[j.slug];
  const availability = journeyAvailabilityOf(j);
  const duration = `${j.days} days`;
  const route = cardRoute(j);
  return {
    slug: j.slug,
    title: cardTitle(j),
    // Its countries by place: 'Southern Africa' for the four of its journey.
    region: placesLabel(j.country),
    tagline: book?.tagline ?? j.lead,
    blurb: j.blurb,
    // The Destination filter's choices, as the Destinations page names them:
    // Southern Africa once, not its four countries (DESTINATION_GROUPS).
    dest: placesLabel(j.country).split(' & '),
    inspire: j.inspire,
    days: j.days,
    when: departureMonths(j),
    route,
    countries: cardCountries(j, route),
    duration,
    facts: [duration, ...(j.departure && j.departure !== DATE_ON_REQUEST ? [j.departure] : [])],
    // Only a rate Marc has set: no placeholder stands in for one.
    price: fromPriceLine(j),
    combine: cardCombine(j),
    status: availabilityText(availability),
    availability,
    imgs: (cardPhotos[j.slug] ?? []).filter(Boolean),
  };
}
