import Link from 'next/link';
import { StatusMark } from '@/components/ui/AvailabilityTag';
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
 * A phone shows the same board (the user's note of 29 December 2026): the
 * statuses slide sideways, the next one showing at the edge, while the rows'
 * titles and the deposit stay where they are.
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
          <SlideRow className="avg-slide" label="The three statuses">
            {/* The roles are written out because a phone draws the rows as
                grids, and a browser may then no longer take them for a table's. */}
            <table className="avg-table" role="table">
              <caption className="sr-only">The three availability statuses</caption>
              <thead role="rowgroup">
                <tr role="row">
                  <td role="cell" />
                  {STATUSES.map((status) => (
                    <th key={status} scope="col" role="columnheader">
                      <span className="avg-step">
                        <span className="avg-chip" data-s={status}>
                          <StatusMark status={status} />
                          {availability[status].label}
                        </span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {ROWS.map(({ part, title }) => (
                  /* `data-fab-clear`: the floating "Connect with our team" steps
                     aside rather than cover the links of the last row. */
                  <tr
                    key={part}
                    role="row"
                    className={`avg-${part}`}
                    data-fab-clear={part === 'act' ? '' : undefined}
                  >
                    <th scope="row" role="rowheader">
                      {title}
                    </th>
                    {STATUSES.map((status) => (
                      <td key={status} role="cell">
                        <Words status={status} part={part} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </SlideRow>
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
