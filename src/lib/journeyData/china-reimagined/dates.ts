/*
 * China Reimagined's departures, entered once: its record (journey.ts) and
 * its Dates & Prices (rates.ts) both read them here. Each begins on the day
 * of arrival in Beijing and ends on the day of departure from Shanghai, 15
 * days in all: April 11, May 16, September 12 and October 17, 2027 (the
 * client's lists of 12 December 2026 and 2 January 2027). The days before
 * them, April 10 and so on, are those of the flight out of the United
 * States: the site shows the dates in China only.
 */

/** A departure: its first and its last day, 'YYYY-MM-DD'. */
export type DayRange = { start: string; end: string };

export const chinaDepartures: DayRange[] = [
  { start: '2027-04-11', end: '2027-04-25' },
  { start: '2027-05-16', end: '2027-05-30' },
  { start: '2027-09-12', end: '2027-09-26' },
  { start: '2027-10-17', end: '2027-10-31' },
];
