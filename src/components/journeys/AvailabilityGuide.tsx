import { StatusMark } from '@/components/ui/AvailabilityTag';
import {
  availability,
  booking,
  limitedAvailability,
  MAX_GUESTS,
  MIN_GUESTS,
  STATUSES,
  type DepartureStatus,
} from '@/lib/availability';
import './availability.css';

/** The board's three rows, each titled once, at its left. */
const ROWS = {
  means: 'What it means',
  know: 'Good to know',
  act: 'What you can do',
};

/**
 * Under each status's meaning (Marc's, in lib/availability.ts): one thing to
 * know about it, and what a traveler can do then, opening on the booking
 * buttons' own words. The deposit is in none of the three: it is the same for
 * every date, so it stands once, under them all.
 */
const STAGE: Record<DepartureStatus, { know: string; act: string; note: string }> = {
  'booking-now': {
    know: booking.guaranteed,
    act: `${availability['booking-now'].cta}.`,
    note: 'Sending a request commits you to nothing.',
  },
  guaranteed: {
    know: `When only a few places remain, the date also shows ${limitedAvailability.label}.`,
    act: `${availability.guaranteed.cta}.`,
    note: 'It starts with the same request.',
  },
  'sold-out': {
    know: 'A journey shows Sold Out only once every one of its dates is full.',
    act: 'Choose another date.',
    note: availability['sold-out'].detail,
  },
};

/**
 * Understanding Journey Availability, on the Journeys page after the journeys
 * themselves and before The Peaks2Shores Experience (Marc's review of 23
 * November 2026, section 3C; Ishika's placement), in the words of his review
 * of 9 December 2026: three statuses, their meanings, the booking deposit, when a
 * departure is guaranteed, and never how many guests have booked.
 *
 * One board since the user's note of 26 December 2026 ("cluttered and
 * scattered"): the three statuses side by side in the order a departure moves
 * through them, joined by a line and all drawn as the label on the journey
 * cards above them (one had a blue ground there and the next none); the rows
 * under them titled once, at the left; and the booking deposit said once, at
 * the foot, where it had stood in two of the three panels. On a tablet and a
 * phone the statuses stand one under another.
 */
export function AvailabilityGuide() {
  return (
    <section className="avg" id="availability" aria-labelledby="avg-h">
      <div className="avg-in">
        <div className="avg-head">
          <div>
            <p className="avg-lab">How booking works</p>
            <h2 id="avg-h">Understanding Journey Availability</h2>
          </div>
          <p className="avg-intro">
            Each departure welcomes a minimum of {MIN_GUESTS} and a maximum of {MAX_GUESTS} guests.
            As bookings are confirmed, its status moves through three stages, shown on every journey
            and beside each date. To begin, open a journey and choose Details beside your date.
          </p>
        </div>

        <div className="avg-board">
          {/* For the eye alone: each status names its own rows below. */}
          <div className="avg-rows" aria-hidden>
            <span>{ROWS.means}</span>
            <span>{ROWS.know}</span>
            <span>{ROWS.act}</span>
          </div>
          <ol className="avg-steps" role="list">
            {STATUSES.map((status) => (
              <li key={status} data-s={status}>
                <h3>
                  <span className="avg-chip">
                    <StatusMark status={status} />
                    {availability[status].label}
                  </span>
                </h3>
                <dl>
                  <div className="avg-means">
                    <dt>{ROWS.means}</dt>
                    <dd>{availability[status].meaning}</dd>
                  </div>
                  <div className="avg-know">
                    <dt>{ROWS.know}</dt>
                    <dd>{STAGE[status].know}</dd>
                  </div>
                  <div className="avg-act">
                    <dt>{ROWS.act}</dt>
                    <dd>
                      <b>{STAGE[status].act}</b> {STAGE[status].note}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
          <div className="avg-deposit">
            <h3>Booking deposit</h3>
            <p>
              <b>{booking.deposit}</b>
              <span>{booking.refund}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
