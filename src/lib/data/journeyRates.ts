/**
 * Dates & Prices for a journey's page, laid out after A&K's "Dates & Prices"
 * (each departure a row that opens on its rates, availability and notes) with
 * the additional information beneath: what is included and not, the pricing
 * and journey details, and booking and payment.
 *
 * Only real, scheduled departures are entered (Marc's review of 9 December
 * 2026): no sample date, price or status exists anywhere. A journey whose
 * date Marc has not published has no departure here, and its page invites an
 * inquiry instead of showing a table. A price he has not supplied is left
 * out, and its cell reads "On request".
 *
 * Each departure's status follows its confirmed guests (`confirmed`; his
 * review of 23 November 2026): 0-9 Booking Now, 10-17 Guaranteed, 18 Sold
 * Out. Only confirmed reservations count, never inquiries or requested
 * places, and the count is never shown. These rows set the journey's status
 * everywhere (statusDepartures) and are the dates its booking form offers
 * (scheduledDepartures); the price entered on a departure is the journey's
 * price everywhere too (departurePrices), so it is typed in no other place.
 * Keep the journey's own `departures`, `departure`,
 * `departureWindow`, `departureISO` and `departureMonths` in its record
 * (journey.ts) in step with them, since the hero and the cards' filters read
 * those; the structured data reads these rows (one offer per departure still
 * to come).
 *
 * Each journey’s values are in its own file,
 * src/lib/journeyData/<slug>/rates.ts, beside its record (journey.ts); the
 * types and the texts every journey shares are in journeyRateTypes.ts
 * (re-exported here).
 */

import { departureAvailability, isUpcoming, type GuestCount } from '@/lib/availability';
import { journeyModules } from '@/lib/journeyData';
import type { JourneyRates } from './journeyRateTypes';

export * from './journeyRateTypes';

/** Every journey’s Dates & Prices by its slug, in catalog order. */
export const journeyRates: Record<string, JourneyRates> = Object.fromEntries(
  journeyModules.map((m) => [m.journey.slug, m.rates]),
);

export function ratesOf(slug: string): JourneyRates | undefined {
  return journeyRates[slug];
}

/**
 * A journey's scheduled departures still to come, in date order: its Dates &
 * Prices rows, else (a journey without rates) the `departures` of its record.
 * One that has already begun is neither offered nor sets a status.
 */
export function scheduledDepartures(
  slug: string,
  departures: readonly { start: string; end: string }[] = [],
): { start: string; end: string }[] {
  const from: readonly { start: string; end: string }[] =
    journeyRates[slug]?.departures ?? departures;
  return from.filter((d) => isUpcoming(d)).sort((a, b) => a.start.localeCompare(b.start));
}

/**
 * The departures whose confirmed guests set a journey's status (its card, the
 * home slider, its page's header): its scheduled departures still to come.
 */
export function statusDepartures(
  slug: string,
  departures?: readonly (GuestCount & { start: string })[],
): readonly GuestCount[] {
  const from = journeyRates[slug]?.departures ?? departures ?? [];
  return from.filter((d) => isUpcoming(d));
}

/**
 * The prices a journey's own price is read from (journeyPriceOf): one for each
 * scheduled departure still to come, undefined where Marc has not set it. A
 * sold-out departure's price counts only when no other can be booked.
 */
export function departurePrices(
  slug: string,
  departures?: readonly (GuestCount & { start: string; price?: string })[],
): (string | undefined)[] {
  const from = journeyRates[slug]?.departures ?? departures ?? [];
  const upcoming = from.filter((d) => isUpcoming(d));
  const open = upcoming.filter((d) => departureAvailability(d).status !== 'sold-out');
  return (open.length > 0 ? open : upcoming).map((d) => d.price);
}
