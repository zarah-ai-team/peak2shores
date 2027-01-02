import { PRICE_ON_REQUEST, PRICE_ON_REQUEST_NEXT } from '@/lib/journeyTypes';

/**
 * How the site writes a price, in one place (Marc's review of 9 December
 * 2026): always in US dollars, his way, "USD 12,400"; and while he has not
 * supplied a price, "On request" where a price slot must stay (the journey
 * hero's information bar, the sticky bar, a cell of the departures table,
 * the Plan page's table) and nothing at all elsewhere (cards, menu rows,
 * one-line summaries). Nothing says a rate is still "to be announced".
 *
 * A price is entered once, on the departure it is for (`price` in
 * src/lib/journeyData/<slug>/rates.ts). Everything else that shows it reads
 * it from there, through journeyPriceOf() in journeys.ts.
 */

/**
 * The figure of a price: 12400 for '$12,400', '12,400', '12400', 12400 and
 * 'USD 12,400' alike; none where the text is no figure.
 */
export function priceFigure(written?: string | number | null): number | undefined {
  const figure = String(written ?? '')
    .trim()
    .replace(/^(?:USD|US\$|\$)\s*/i, '')
    .replace(/,/g, '');
  const n = Number(figure);
  return figure !== '' && Number.isFinite(n) ? n : undefined;
}

/**
 * A US-dollar amount as the site writes it: "USD 12,400" (priceFigure reads
 * it); anything that is not a figure is returned as written. Its space is a
 * non-breaking one, so no line ends on "USD".
 */
export function usd(amount: string | number): string {
  const n = priceFigure(amount);
  if (n === undefined) return String(amount).trim();
  // Whole dollars as they are; an amount with cents keeps both of them.
  const cents = Number.isInteger(n) ? 0 : 2;
  return `USD\u00a0${n.toLocaleString('en-US', { minimumFractionDigits: cents, maximumFractionDigits: cents })}`;
}

/** A price slot: the amount, "USD 14,950", or "On request" while there is none. */
export function priceOrRequest(amount?: string | number | null): string {
  return amount === undefined || amount === null || amount === '' ? PRICE_ON_REQUEST : usd(amount);
}

/**
 * The line under a price slot of the departures table: what follows a
 * request, while the slot reads "On request"; nothing under an amount.
 */
export function priceRequestNote(amount?: string | number | null): string | undefined {
  return priceOrRequest(amount) === PRICE_ON_REQUEST ? PRICE_ON_REQUEST_NEXT : undefined;
}

/** The words after a journey's price; they stay together where a line breaks. */
export const PER_PERSON = 'per\u00a0person';

/**
 * A journey's price in a line, from the prices of its departures: "USD 12,400
 * per person" where they all have the same one; the lowest of them, "From USD
 * 12,400 per person", where they differ or one is still without a price; and
 * nothing while none has one. A line too short for it breaks before "per
 * person", a very short one after "From" as well; the figure stays whole.
 */
export function pricePerPerson(prices: readonly (string | undefined)[]): string | undefined {
  const figures = prices.map(priceFigure).filter((n) => n !== undefined);
  if (figures.length === 0) return undefined;
  const lowest = Math.min(...figures);
  const one = figures.length === prices.length && figures.every((n) => n === lowest);
  return `${one ? '' : 'From '}${usd(lowest)} ${PER_PERSON}`;
}
