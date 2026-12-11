'use client';

import Link from 'next/link';
import { Fragment, useId, useState } from 'react';
import { AvailabilityTag } from '@/components/ui/AvailabilityTag';
import { availability, OTHER_JOURNEYS_HREF, type DepartureStatus } from '@/lib/availability';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { OpenJourneyForm } from './forms/JourneyForms';

/** A departure as the table shows it, already in words. */
export type RateRow = {
  /** The departure's ISO interval, 'start/end': the booking form's value for it. */
  id: string;
  /** 'October 16 – 23, 2027' or 'May 27 – June 7, 2027', for the row's button label. */
  dates: string;
  /** 'May 16, 2027', its weekday, 'Sunday', and where the journey begins there, if given. */
  starts: { date: string; day: string; place?: string };
  /** The same for the day and the place the journey ends. */
  ends: { date: string; day: string; place?: string };
  year: string;
  /** 'USD 14,950', or 'On request' until the price is supplied. */
  price: string;
  /** The single supplement, as `price`. */
  single: string;
  /** With the journey's extension, where this departure has a price for both. */
  withExtension?: string;
  /** Where it stands: Booking Now, Guaranteed or Sold Out. */
  status: DepartureStatus;
  notes: string[];
};

/** The columns, in Marc's words (his review of 9 December 2026), the same on every journey. */
const COLUMNS = {
  begins: 'Journey Begins',
  ends: 'Journey Ends',
  price: 'Price per Person',
  single: 'Single Supplement',
  availability: 'Availability',
} as const;

const ALL = 'all';
const count = (n: number) => `${n} ${n === 1 ? 'departure' : 'departures'}`;

/**
 * The Dates & Prices table, after A&K's: a ruled table with a row for each
 * departure (journey begins, journey ends, price per person, single
 * supplement, availability) and a Details button that opens a line beneath
 * it with the prices again, the price with the extension where there is one,
 * the departure's notes, and its status in Marc's words with the next step it
 * offers: "Request your place" while booking now and "Secure your place"
 * once guaranteed, each opening the booking form on that departure; once
 * sold out, "Explore other journeys" and "Discover private travel".
 *
 * One structure however many departures a journey has: a single departure is
 * the same table with one row. Above it, a filter by year, which appears by
 * itself only when the departures start in more than one year. On a tablet
 * and a phone each row stacks, every value under its column's name.
 */
export function JourneyRatesTable({
  rows,
  extensionLabel,
}: {
  rows: RateRow[];
  /** "With Italy Uncovered", when a departure has a price with the extension. */
  extensionLabel?: string;
}) {
  const id = useId();
  const years = [...new Set(rows.map((r) => r.year))];
  const [pick, setPick] = useState(ALL);
  const [open, setOpen] = useState<string | null>(null);
  const shown = pick === ALL ? rows : rows.filter((r) => r.year === pick);

  return (
    <div className="rtw">
      {years.length > 1 && (
        <div className="dfilter">
          <span className="lab" id={`${id}-by`}>
            Departures in
          </span>
          <div className="dopts" role="radiogroup" aria-labelledby={`${id}-by`}>
            {[ALL, ...years].map((y) => (
              <label key={y}>
                <input
                  className="sr-only"
                  type="radio"
                  name={`${id}-pick`}
                  value={y}
                  checked={pick === y}
                  onChange={() => setPick(y)}
                />
                <span>{y === ALL ? 'All' : y}</span>
              </label>
            ))}
          </div>
          <p className="sr-only" role="status">
            {`Showing ${count(shown.length)}${pick === ALL ? '' : ` in ${pick}`}.`}
          </p>
        </div>
      )}

      <table className="rt">
        <caption className="sr-only">Dates, prices per person and availability</caption>
        <thead>
          <tr>
            <th scope="col">{COLUMNS.begins}</th>
            <th scope="col">{COLUMNS.ends}</th>
            <th scope="col" className="num">
              {COLUMNS.price}
            </th>
            <th scope="col" className="num">
              {COLUMNS.single}
            </th>
            <th scope="col">{COLUMNS.availability}</th>
            <th scope="col">
              <span className="sr-only">Details</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {shown.map((r) => {
            const isOpen = open === r.id;
            const panel = `${id}-${r.id.replace(/\W/g, '')}`;
            const words = availability[r.status];
            return (
              <Fragment key={r.id}>
                <tr
                  className={`rt-row${isOpen ? ' is-open' : ''}${r.status === 'sold-out' ? ' is-out' : ''}`}
                >
                  <th scope="row" className="rt-d" data-k={COLUMNS.begins}>
                    <b>{r.starts.date}</b>
                    <small>{r.starts.day}</small>
                    {r.starts.place && <small className="rt-pl">{r.starts.place}</small>}
                  </th>
                  <td className="rt-d" data-k={COLUMNS.ends}>
                    <b>{r.ends.date}</b>
                    <small>{r.ends.day}</small>
                    {r.ends.place && <small className="rt-pl">{r.ends.place}</small>}
                  </td>
                  <td className="num rt-p" data-k={COLUMNS.price}>
                    {r.price}
                  </td>
                  <td className="num rt-s" data-k={COLUMNS.single}>
                    {r.single}
                  </td>
                  <td className="rt-av" data-k={COLUMNS.availability}>
                    <AvailabilityTag status={r.status} />
                  </td>
                  {/* `data-fab-clear`: the floating "Connect with our team" steps
                      aside rather than sit over a row's Details button. */}
                  <td className="rt-t" data-fab-clear>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panel}
                      aria-label={`${isOpen ? 'Hide' : 'Show'} details of the ${r.dates} departure`}
                      onClick={() => setOpen(isOpen ? null : r.id)}
                    >
                      <span aria-hidden>{isOpen ? 'Close' : 'Details'}</span>
                      <svg viewBox="0 0 24 24" aria-hidden>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </td>
                </tr>
                <tr className="rt-x" id={panel} hidden={!isOpen}>
                  <td colSpan={6}>
                    <div className="rt-xc">
                      <dl className="rt-facts">
                        <div>
                          <dt>Per person, double or twin occupancy</dt>
                          <dd>{r.price}</dd>
                        </div>
                        <div>
                          <dt>Single supplement</dt>
                          <dd>{r.single}</dd>
                        </div>
                        {extensionLabel && r.withExtension && (
                          <div>
                            <dt>{extensionLabel}</dt>
                            <dd>{r.withExtension}</dd>
                          </div>
                        )}
                      </dl>
                      {r.notes.length > 0 && (
                        <div className="rt-notes">
                          <p className="lab">Departure notes</p>
                          <ul>
                            {r.notes.map((n) => (
                              <li key={n}>{n}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {/* The departure's status, what it means and the next step. */}
                      <div className="rt-st">
                        <AvailabilityTag status={r.status} />
                        <p className="rt-stm">{words.meaning}</p>
                        <p className="rt-stw">{words.detail}</p>
                        <div className="rt-cta">
                          {r.status === 'sold-out' ? (
                            <>
                              <Link className="btn btn-ink" href={OTHER_JOURNEYS_HREF}>
                                {words.cta}
                              </Link>
                              {words.altCta && (
                                <Link className="tlink" href={PRIVATE_TRAVEL_HREF}>
                                  {words.altCta}
                                </Link>
                              )}
                            </>
                          ) : (
                            /* The form opens with the status alone: its
                               explanation has just been read, right above. */
                            <OpenJourneyForm
                              kind="group"
                              departure={r.id}
                              dialogTitle={words.cta}
                              dialogNote={words.meaning}
                              className="btn btn-ink"
                            >
                              {words.cta}
                            </OpenJourneyForm>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
