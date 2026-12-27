import { AvailabilityTag, StatusMark } from '@/components/ui/AvailabilityTag';
import { SlideRow } from '@/components/ui/SlideRow';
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
 * What a traveler can do at each status, as a phone's cards say it: the
 * booking buttons' own words, for Booking Now with the line the request form
 * itself opens with.
 */
const NEXT: Record<DepartureStatus, { act: string; note?: string }> = {
  'booking-now': { act: availability['booking-now'].cta, note: STAGE['booking-now'].note },
  guaranteed: { act: availability.guaranteed.cta },
  'sold-out': {
    act: `Choose another date, ${lower(availability['sold-out'].cta)}, or ${lower(availability['sold-out'].altCta)}`,
  },
};
function lower(words = '') {
  return words.toLowerCase();
}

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
 * phone held sideways the statuses stand one under another.
 *
 * A phone held upright has the client's layout of 24 December 2026 instead
 * (PhoneGuide): the styles show one or the other.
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
            Each departure welcomes a minimum of {MIN_GUESTS} and a maximum of {MAX_GUESTS} guests.{' '}
            <span className="avg-wide">
              As bookings are confirmed, its status moves through three stages, shown on every
              journey and beside each date. To begin, open a journey and choose Details beside your
              date.
            </span>
            <span className="avg-phone">
              Every date shows its own status, which changes as bookings are confirmed.
            </span>
          </p>
        </div>

        <div className="avg-board avg-wide">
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
        <PhoneGuide />
      </div>
    </section>
  );
}

/**
 * The section on a phone held upright (the client's layout of 24 December
 * 2026): where a status is seen, each place with the status on its own line
 * as it looks there; then the three statuses as cards that slide sideways,
 * one at a time, each with its meaning, what follows from it (the deposit
 * and its refund among it) and what the traveler can do.
 */
function PhoneGuide() {
  return (
    <div className="avg-phone">
      <div className="avg-where">
        <h3 className="avg-k" id="avg-where">
          Where you’ll see it
        </h3>
        <ul role="list" aria-labelledby="avg-where">
          <li>
            <b>On each journey</b>
            {/* As on a journey card's photograph (collection-card.css). */}
            <span className="avg-chip" aria-hidden>
              <StatusMark status="booking-now" />
              {availability['booking-now'].label}
            </span>
            <p>
              A journey shows Guaranteed as soon as one of its dates is guaranteed, and Sold Out
              only once every date is full.
            </p>
          </li>
          <li>
            <b>Beside every date</b>
            {/* As beside a date in a journey's Dates & Prices. */}
            <span aria-hidden>
              <AvailabilityTag status="booking-now" />
            </span>
            <p>
              In Dates &amp; Prices, each date shows its own status. Choose Details beside a date to
              request your place.
            </p>
          </li>
        </ul>
      </div>
      <SlideRow className="avg-slides" label="The three statuses">
        <ol role="list">
          {STATUSES.map((status) => (
            <li key={status} data-s={status}>
              <h3>
                <AvailabilityTag status={status} />
              </h3>
              <p className="avg-sec">{availability[status].meaning}</p>
              <p>{availability[status].detail}</p>
              {status === 'guaranteed' && (
                <div className="avg-few">
                  {/* One label after its mark, as the client drew it: a second
                      line of it stands under its words, not under the mark. */}
                  <span className="kicker-sm flex items-center gap-2 font-semibold text-ink">
                    <StatusMark status="guaranteed" className="text-acqua-deep" />
                    <span>
                      {availability.guaranteed.label} · {limitedAvailability.label}
                    </span>
                  </span>
                  <p>
                    When only a few places remain, a guaranteed date also shows{' '}
                    {limitedAvailability.label}.
                  </p>
                </div>
              )}
              <div className="avg-do">
                <p className="avg-k">{ROWS.act}</p>
                <b>{NEXT[status].act}</b>
                {NEXT[status].note && <p>{NEXT[status].note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </SlideRow>
    </div>
  );
}
