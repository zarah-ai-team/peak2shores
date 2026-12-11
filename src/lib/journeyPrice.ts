import { PRICE_ON_REQUEST, type Journey } from '@/lib/journeyTypes';

/**
 * How the site writes a price, in one place (Marc's review of 9 December
 * 2026): always in US dollars, his way, "USD 12,400"; and while he has not
 * supplied a price, "On request" where a price slot must stay (the journey
 * hero's information bar, the sticky bar, a cell of the departures table,
 * the Plan page's table) and nothing at all elsewhere (cards, menu rows,
 * one-line summaries). Nothing says a rate is still "to be announced".
 */

/**
 * A US-dollar amount as the site writes it: "USD 12,400". Reads '$12,400',
 * '12,400', '12400', 12400 and 'USD 12,400' alike; anything that is not a
 * figure is returned as written.
 */
export function usd(amount: string | number): string {
  const text = String(amount).trim();
  const figure = text.replace(/^(?:USD|US\$|\$)\s*/i, '').replace(/,/g, '');
  const n = Number(figure);
  if (figure === '' || !Number.isFinite(n)) return text;
  // Whole dollars as they are; an amount with cents keeps both of them.
  const cents = Number.isInteger(n) ? 0 : 2;
  return `USD ${n.toLocaleString('en-US', { minimumFractionDigits: cents, maximumFractionDigits: cents })}`;
}

/** A price slot: the amount, "USD 14,950", or "On request" while there is none. */
export function priceOrRequest(amount?: string | number | null): string {
  return amount === undefined || amount === null || amount === '' ? PRICE_ON_REQUEST : usd(amount);
}

/**
 * A journey's "from" price for a slot that must stay (the hero's Price, the
 * Plan page's Price column): "From USD 12,400 per person" once Marc has
 * confirmed a price (`priceFrom`), "On request" until then.
 */
export function fromPriceLabel(journey: Pick<Journey, 'priceFrom'>): string {
  return fromPriceLine(journey) ?? PRICE_ON_REQUEST;
}

/**
 * The same line where a missing price is simply left out (a card, a menu
 * row, a summary): "From USD 12,400 per person", or nothing.
 */
export function fromPriceLine(journey: Pick<Journey, 'priceFrom'>): string | undefined {
  return journey.priceFrom ? `From ${usd(journey.priceFrom)} per person` : undefined;
}
