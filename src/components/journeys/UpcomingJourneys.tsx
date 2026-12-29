import { placesToCome } from '@/lib/comingPlaces';
import { getDestinations, getJourneys } from '@/lib/content';
import { UpcomingCards } from './UpcomingCards';

/**
 * Upcoming Journeys, on the Journeys page under The Collection (the user's
 * note of 26 December 2026): the journeys in the making, in Marc's order
 * (`horizon` in lib/data/copy.ts) and in a color of their own (UpcomingCards),
 * so a visitor knows at a glance that these cannot be booked yet.
 */
export async function UpcomingJourneys() {
  const [journeys, destinations] = await Promise.all([getJourneys(), getDestinations()]);
  const places = placesToCome(journeys, destinations);
  if (places.length === 0) return null;

  return (
    <section className="jup" id="upcoming" aria-labelledby="jup-title">
      <div className="jup-head">
        <div>
          <p className="jup-lab">On the horizon</p>
          <h2 id="jup-title">Upcoming Journeys</h2>
        </div>
        <p className="jup-say">
          New journeys we are preparing now. Tell us which one speaks to you, and you will be the
          first to know when its dates open.
        </p>
      </div>
      <UpcomingCards places={places} />
    </section>
  );
}
