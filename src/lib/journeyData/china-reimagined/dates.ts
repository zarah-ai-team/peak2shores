/*
 * China Reimagined's departures, entered once: its record (journey.ts) and
 * its Dates & Prices (rates.ts) both read them here. Each begins on the day
 * of arrival in Beijing and ends on the day of departure from Shanghai, 15
 * days in all: April 10, May 15, September 11 and October 16, 2027 (the
 * client's list of 31 December 2026, each a day earlier than his list of 12
 * December 2026).
 */

/** A departure: its first and its last day, 'YYYY-MM-DD'. */
export type DayRange = { start: string; end: string };

export const chinaDepartures: DayRange[] = [
  { start: '2027-04-10', end: '2027-04-24' },
  { start: '2027-05-15', end: '2027-05-29' },
  { start: '2027-09-11', end: '2027-09-25' },
  { start: '2027-10-16', end: '2027-10-30' },
];
