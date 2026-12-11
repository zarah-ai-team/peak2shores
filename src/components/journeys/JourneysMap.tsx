import type { Journey } from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { journeyAvailabilityOf } from '@/lib/journeys';
import { getMedia, type MediaKey } from '@/lib/media';
import type { HeroJourney } from './HeroCarousel';
import { HeroCarouselLazy } from './HeroCarouselLazy';
import './journeys-index.css';
import { placesLabel } from '@/lib/destinationGroups';

/** Does a stay ("Stresa & Lake Maggiore") name a stop on the route ("Stresa")? */
const names = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return x.includes(y) || y.includes(x);
};

/* Where a card's 3:2 crop centres, when the middle of the photograph is not
   its subject (CSS object-position). */
const cardPos: Record<string, string> = {
  // An upright frame: the castle and the waterfront sit in its lower half.
  'italy-uncovered': '50% 73%',
  // A wide frame: keep the harbor and the old tower, not the hillside.
  'adriatic-collection': '42% 50%',
};

/** A registry photograph as a card shows it. */
const cardPhoto = (key: MediaKey, pos?: string) => {
  const slot = getMedia(key);
  return { src: slot.src, alt: slot.alt ?? slot.label, tone: slot.tone, pos };
};

/**
 * The Journeys map: the earth as a globe with the journeys as a carousel under
 * it (a list beside it on a wide screen). Choosing a journey turns the globe to its region and draws its route,
 * with its stops and nights; "Stay tuned" draws back to the whole earth.
 *
 * It is the Map view of The Collection (JourneyCollection), which follows the
 * page's half-and-half hero and its in-page menu. The globe's code comes only
 * once that view is wanted (HeroCarouselLazy).
 */
export function JourneysMap({ journeys }: { journeys: Journey[] }) {
  const items: HeroJourney[] = journeys.map((j) => {
    const route = j.route ?? [];
    const stays = j.flyer?.parts.flatMap((p) => p.stays) ?? [];
    const seen = new Set<string>();
    /* The route's shape points (`via`) bend the line of the journey's own map
       and are no places: no stop, no name, and not on the globe's line either,
       which runs from place to place as it always has (at the globe's scale a
       road's shape does not show, and its curve between two points would make
       small waves of them). A place kept off the hero's timeline (`timeline:
       false`) is still a place here: stop, name and line. An arrival only
       some guests travel (`arrival`: from Milan by Modena, into Italy
       Uncovered) is not: the globe shows the journey alone. */
    const places = route.filter((s) => !s.via && !s.arrival);
    const stops = places.flatMap((stop) => {
      if (seen.has(stop.name)) return [];
      seen.add(stop.name);
      const nights = stays
        .filter((s) => names(s.place, stop.name))
        .reduce((t, s) => t + (s.nights ?? 0), 0);
      return [{ name: stop.name, at: stop.coords, nights }];
    });
    return {
      slug: j.slug,
      title: flipbook[j.slug]?.title ?? j.title,
      country: placesLabel(j.country),
      availability: journeyAvailabilityOf(j),
      // One line under the name: how long, and from where to where.
      facts: [`${j.days} days`, j.region],
      // The journey's own card photograph, as the menu shows it.
      photo: cardPhoto(j.cardMedia, cardPos[j.slug]),
      label: `${flipbook[j.slug]?.title.split(',')[0] ?? j.title} · ${j.region}`,
      route: places.map((s) => s.coords),
      stops,
    };
  });

  return (
    <HeroCarouselLazy
      journeys={items}
      label="A globe showing the chosen journey’s route, its stops and nights"
      // "Stay tuned" names no place, so its photograph promises none: a boat
      // on open water, the coast fading behind it.
      soonPhoto={cardPhoto('home-hero')}
    />
  );
}
