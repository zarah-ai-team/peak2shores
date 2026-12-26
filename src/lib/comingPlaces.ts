import { horizon, type HorizonJourney } from '@/lib/data/copy';
import { destinationGroupOf } from '@/lib/destinationGroups';

/**
 * The places of `horizon` still to come, for "More to come" on /destinations
 * and "Upcoming Journeys" on /journeys: a place leaves both as soon as its
 * journey is in the catalog, or any journey of the catalog goes there.
 */
export function placesToCome(
  journeys: { slug: string }[],
  destinations: { slug: string; country: string }[],
): HorizonJourney[] {
  const live = new Set(journeys.map((journey) => journey.slug));
  const open = new Set(
    destinations.map((dest) => destinationGroupOf(dest.country)?.slug ?? dest.slug),
  );
  return horizon.filter(
    (place) => !(place.journey && live.has(place.journey)) && !open.has(place.slug),
  );
}
