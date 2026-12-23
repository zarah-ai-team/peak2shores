import { AvailabilityTag } from '@/components/ui/AvailabilityTag';
import {
  availability,
  limitedAvailability,
  MAX_GUESTS,
  MIN_GUESTS,
  STATUSES,
  type DepartureStatus,
} from '@/lib/availability';
import './availability.css';

const soldOut = availability['sold-out'];

/** Limited Availability in the Guaranteed panel (the client's list of 21 December 2026). */
const LIMITED_LINE = `When only a few places remain, a guaranteed date also shows ${limitedAvailability.label}.`;

/**
 * What a traveller can do at each status, in the booking buttons' own words;
 * for Booking Now with the line the request form itself opens with.
 */
const NEXT: Record<DepartureStatus, { act: string; note?: string }> = {
  'booking-now': {
    act: availability['booking-now'].cta,
    note: 'Sending a request commits you to nothing.',
  },
  guaranteed: { act: availability.guaranteed.cta },
  'sold-out': {
    act: `Choose another date, ${soldOut.cta.toLowerCase()}, or ${(soldOut.altCta ?? '').toLowerCase()}`,
  },
};

/**
 * Understanding Journey Availability, on the Journeys page between The
 * Collection and The Peaks2Shores Experience (Marc's review of 23 November
 * 2026, section 3C; Ishika's placement), brought in line with his review of
 * 9 December 2026: three statuses, each with the meaning he gives in the
 * legend; the booking deposit and when a departure is guaranteed, in the
 * sentences of every journey's Booking & Payment; and no number of guests or
 * places anywhere.
 *
 * The head: the heading, the group size and how a status changes, and where
 * a status is shown, each with the status as it looks there (the chip on a
 * journey card's photograph; the tag beside a date), in the plainer words of
 * the client's list of 21 December 2026. Then the three statuses as three
 * panels in their order (Booking Now → Guaranteed → Sold Out): the status,
 * its meaning, what follows from it, and what the traveller can do then (the
 * booking buttons' words). The Guaranteed panel also shows Limited
 * Availability, the indicator beside Guaranteed when few places remain (the
 * same list), inside its words so the panels' four rows still line up.
 */
export function AvailabilityGuide() {
  const now = availability['booking-now'];
  return (
    <section className="avg" id="availability" aria-labelledby="avg-h">
      <div className="avg-in">
        <div className="avg-head">
          <div className="avg-title">
            <p className="avg-lab">How booking works</p>
            <h2 id="avg-h">Understanding Journey Availability</h2>
          </div>
          <p className="avg-intro">
            Each departure welcomes a minimum of {MIN_GUESTS} and a maximum of {MAX_GUESTS} guests.
            Every date shows its own status, which changes as bookings are confirmed.
          </p>
          <p className="avg-k avg-where-k" id="avg-where">
            Where you’ll see it
          </p>
          <ul className="avg-where" role="list" aria-labelledby="avg-where">
            <li>
              {/* As on a journey card's photograph (collection-card.css). */}
              <span className="avg-sample" aria-hidden>
                <span className="avg-chip">
                  <i />
                  {now.label}
                </span>
              </span>
              <span className="avg-wt">
                <b>On each journey</b>A journey shows Guaranteed as soon as one of its dates is
                guaranteed, and Sold Out only once every date is full.
              </span>
            </li>
            <li>
              {/* As beside a date in a journey's Dates & Prices. */}
              <span className="avg-sample" aria-hidden>
                <AvailabilityTag status="booking-now" />
              </span>
              <span className="avg-wt">
                <b>Beside every date</b>
                In Dates &amp; Prices, each date shows its own status. Choose Details beside a date
                to request your place.
              </span>
            </li>
          </ul>
        </div>

        <ol className="avg-steps" role="list">
          {STATUSES.map((status) => (
            <li key={status} data-s={status}>
              <h3>
                <AvailabilityTag status={status} />
              </h3>
              <p className="avg-sec">{availability[status].meaning}</p>
              <p className="avg-w">
                {availability[status].detail}
                {status === 'guaranteed' && (
                  <span className="mt-4 flex flex-col items-start gap-2">
                    <AvailabilityTag status="guaranteed" limited />
                    <span>{LIMITED_LINE}</span>
                  </span>
                )}
              </p>
              <p className="avg-do">
                <span className="avg-k">What you can do</span>
                {NEXT[status].act}
                {NEXT[status].note && <span className="avg-note">{NEXT[status].note}</span>}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
