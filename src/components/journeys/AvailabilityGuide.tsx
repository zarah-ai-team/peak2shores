import Link from 'next/link';
import { AvailabilityTag, StatusMark } from '@/components/ui/AvailabilityTag';
import { SlideRow } from '@/components/ui/SlideRow';
import {
  availability,
  booking,
  MAX_GUESTS,
  MIN_GUESTS,
  STATUSES,
  statusGuide,
  type DepartureStatus,
} from '@/lib/availability';
import './availability.css';

/** What is said of each status, a row each, titled once at its left. */
const ROWS = [
  { part: 'means', title: 'What it means' },
  { part: 'know', title: 'Good to know' },
  { part: 'act', title: 'What you can do' },
] as const;

/** The page the last sentence of Sold Out leads on to, by the name it has there. */
const PRIVATE_TRAVEL = { name: 'Private Travel', href: '/experiences/private' };

/**
 * Understanding Journey Availability, on the Journeys page after the journeys
 * themselves and before The Peaks2Shores Experience (Marc's review of 23
 * November 2026, section 3C; Ishika's placement), in the words of his review
 * of 26 December 2026: a table of the three statuses, what each means, what
 * is good to know about it and what a traveler can do then; and the booking
 * deposit under it, once for them all. Never how many guests have booked.
 *
 * One board since the user's note of 26 December 2026: the statuses side by
 * side in the order a departure moves through them, joined by a line and all
 * drawn as the label on the journey cards above them, the rows under them
 * titled once, and the deposit on navy at the foot. It is a real table, so a
 * screen reader gives each text with its status and its row.
 *
 * Where the screen is too narrow for three columns, or a reader's letters too
 * large for it, each status is a card with all three rows (Cards). The styles
 * show one or the other.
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
            Our Small Luxury Group Journeys are thoughtfully designed for an intimate group of{' '}
            {MIN_GUESTS} to {MAX_GUESTS} guests. To help you plan your journey with confidence, each
            scheduled departure displays one of three availability statuses, explained below. Simply
            select your preferred journey and departure date to begin.
          </p>
        </div>

        <div className="avg-board">
          <table className="avg-table">
            <caption className="sr-only">The three availability statuses</caption>
            <thead>
              <tr>
                <td />
                {STATUSES.map((status) => (
                  <th key={status} scope="col">
                    <span className="avg-step">
                      <Chip status={status} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(({ part, title }) => (
                /* `data-fab-clear`: the floating "Connect with our team" steps
                   aside rather than cover the links of the last row. */
                <tr
                  key={part}
                  className={`avg-${part}`}
                  data-fab-clear={part === 'act' ? '' : undefined}
                >
                  <th scope="row">{title}</th>
                  {STATUSES.map((status) => (
                    <td key={status}>
                      <Words status={status} part={part} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <Cards />
          <div className="avg-deposit">
            <p className="avg-dlab">Booking deposit</p>
            <h3>{booking.deposit}</h3>
            <p>{booking.refund}</p>
            <p>{booking.terms}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A status as a journey card shows it on its photograph (collection-card.css). */
function Chip({ status, hidden }: { status: DepartureStatus; hidden?: boolean }) {
  return (
    <span className="avg-chip" data-s={status} aria-hidden={hidden}>
      <StatusMark status={status} />
      {availability[status].label}
    </span>
  );
}

/**
 * A status's words in one of the rows. In the last its opening words are the
 * way there: the journeys above, where a departure is chosen and requested;
 * and Private Travel, where a sentence names it, leads to its page.
 */
function Words({ status, part }: { status: DepartureStatus; part: (typeof ROWS)[number]['part'] }) {
  const words = statusGuide[status];
  if (part !== 'act') return words[part];
  const [before, after] = words.next.split(PRIVATE_TRAVEL.name);
  return (
    <>
      <a className="avg-go" href="#collection">
        {words.act}
      </a>{' '}
      {before}
      {after !== undefined && (
        <>
          <Link href={PRIVATE_TRAVEL.href}>{PRIVATE_TRAVEL.name}</Link>
          {after}
        </>
      )}
    </>
  );
}

/**
 * The section on a narrow screen, in the client's phone layout of 24 December
 * 2026: where a status is seen, each place with the status on its own line as
 * it looks there; then the three statuses as cards with the table's three
 * rows, which on a phone held upright slide sideways, one at a time.
 */
function Cards() {
  return (
    <div className="avg-cards">
      <div className="avg-where">
        <h3 className="avg-k" id="avg-where">
          Where you’ll see it
        </h3>
        <ul role="list" aria-labelledby="avg-where">
          <li>
            <b>On each journey</b>
            <Chip status="booking-now" hidden />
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
              <dl>
                {ROWS.map(({ part, title }) => (
                  <div
                    key={part}
                    className={`avg-${part}`}
                    data-fab-clear={part === 'act' ? '' : undefined}
                  >
                    <dt className="avg-k">{title}</dt>
                    <dd>
                      <Words status={status} part={part} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </SlideRow>
    </div>
  );
}
