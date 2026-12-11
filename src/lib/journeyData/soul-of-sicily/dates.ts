import { rates } from './rates';

/*
 * The Soul of Sicily's dates are entered once: its departures in its Dates &
 * Prices (rates.ts), which also give its table, its booking form and its
 * status. Its record (journey.ts), and La Dolce Vita's add-on, notes and
 * table of the two journeys combined, read them from here, written as Marc
 * writes them: "May 22 – 29", "May 22 – 29, 2027", "May & October 2027", and
 * in his tables, with the dash closed up, "May 22–29" (his review of 4
 * December 2026: dates "managed in one place", paragraph 2353). A
 * 'YYYY-MM-DD' date is read as a calendar day in UTC, as on the journey's
 * page (JyDates.tsx), so it is the same day wherever the page is built.
 */

/** A departure, or any run of days: its first and its last, 'YYYY-MM-DD'. */
export type DayRange = { start: string; end: string };

const dayOf = (iso: string) => new Date(`${iso}T00:00:00Z`);
const yearOf = (iso: string) => dayOf(iso).getUTCFullYear();
const monthDay = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' });

/** The Soul of Sicily's departures, in date order. */
export const sicilyDepartures: DayRange[] = rates.departures
  .map(({ start, end }) => ({ start, end }))
  .sort((a, b) => a.start.localeCompare(b.start));

/**
 * "May 22 – 29", or "May 27 – June 7" across the end of a month; with
 * `dash` '–', as in his tables, "May 22–29".
 */
export function rangeOf({ start, end }: DayRange, dash = ' – '): string {
  const [a, b] = [dayOf(start), dayOf(end)];
  const to = a.getUTCMonth() === b.getUTCMonth() ? String(b.getUTCDate()) : monthDay.format(b);
  return `${monthDay.format(a)}${dash}${to}`;
}

/** With its year: "May 22 – 29, 2027"; across a new year, "December 28, 2027 – January 8, 2028". */
export function rangeWithYear(range: DayRange): string {
  const [ya, yb] = [yearOf(range.start), yearOf(range.end)];
  if (ya === yb) return `${rangeOf(range)}, ${yb}`;
  return `${monthDay.format(dayOf(range.start))}, ${ya} – ${monthDay.format(dayOf(range.end))}, ${yb}`;
}

/**
 * The departures in one line, the year once where they share it: "May 22 –
 * 29 or October 16 – 23, 2027". With `hold`, a range after the first keeps
 * its month with its day (a no-break space), so a line too narrow for both
 * breaks before the month rather than after it ("or" over "October 16").
 */
export function rangesLine(ranges: readonly DayRange[], hold = false): string {
  const oneYear = new Set(ranges.flatMap((r) => [yearOf(r.start), yearOf(r.end)])).size === 1;
  const parts = ranges.map((r, i) => {
    const words = oneYear ? rangeOf(r) : rangeWithYear(r);
    return hold && i > 0 ? words.replace(' ', '\u00a0') : words;
  });
  const line =
    parts.length > 1 ? `${parts.slice(0, -1).join(', ')} or ${parts[parts.length - 1]}` : parts[0];
  return oneYear ? `${line}, ${yearOf(ranges[0].start)}` : line;
}

/** The months the departures begin in, 'YYYY-MM', each once: ['2027-05', '2027-10']. */
export function monthsOf(ranges: readonly DayRange[]): string[] {
  return [...new Set(ranges.map((r) => r.start.slice(0, 7)))];
}

/** The same months in words, the year once where they share it: "May & October 2027". */
export function monthsLine(ranges: readonly DayRange[]): string {
  const months = monthsOf(ranges);
  const years = new Set(months.map((ym) => ym.slice(0, 4)));
  const names = months.map(
    (ym) => monthName.format(dayOf(`${ym}-01`)) + (years.size > 1 ? ` ${ym.slice(0, 4)}` : ''),
  );
  const line =
    names.length > 1 ? `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}` : names[0];
  return years.size === 1 ? `${line} ${[...years][0]}` : line;
}
