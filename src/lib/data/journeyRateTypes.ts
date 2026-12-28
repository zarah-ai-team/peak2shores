/**
 * The shape of a journey’s Dates & Prices and Additional information
 * (data/journeyRates.ts), and the texts every journey shares there. Each
 * journey’s own values are in src/lib/journeyData/<slug>/rates.ts. This file
 * imports no journey, so those files can import from it without a circle;
 * data/journeyRates.ts re-exports it, and the rest of the site imports from
 * there.
 *
 * What is shared is held once (Marc's reviews of 9 and 26 December 2026: the
 * same wording on every journey) and is not a field of a journey's rates, so
 * no journey can drift from it:
 *  - the sentence under "Additional information" (INFORMATION_INTRO);
 *  - the standard statements of "Pricing & Journey Details" (PRICING), around
 *    which a journey sets only its own lines (`details`, `detailsAfter`);
 *  - the whole of "Booking & Payment" (BOOKING_PAYMENT);
 *  - the common lines of "What’s Not Included" (NOT_INCLUDED_COMMON), which
 *    follow a journey's own lines (`notIncluded`), unless Marc writes the
 *    whole list for a journey (China Reimagined).
 * The sentence under "Dates and prices" has a shared default (RATES_INTRO)
 * that a journey may replace with its own (`intro`), only where the
 * client's copy document gives that journey one (Swiss Elegance).
 *
 * The shared texts come from the client's copy document of 5 December 2026
 * (its template, S5 to S10); Pricing & Journey Details and Booking & Payment
 * are in Marc's wording of 26 December 2026. His ruling of 7 December holds:
 * one price per person, double occupancy, and no column or figure for single
 * occupancy anywhere, for good. A departure therefore has no field for one;
 * Pricing & Journey Details says that it is available at a supplement upon
 * request. A page says each of these things once: the price basis, single
 * occupancy and the guarantee stand in Pricing & Journey Details alone, so
 * neither RATES_INTRO nor a journey's own `intro` repeats them.
 */

import type { RateIconName } from '@/components/journeys/RateIcon';
import { booking, BOOKING_DEPOSIT, MAX_GUESTS, MIN_GUESTS } from '@/lib/availability';
import { LEGAL } from './legal';

/** A line of the additional information, with its icon; `title` is a short heading over it. */
export type RateItem = { icon: RateIconName; title?: string; text: string };

/** Lines of "What’s Included" under a short sub-heading: "Accommodation & Hospitality". */
export type RateGroup = { title: string; items: RateItem[] };

export type RateDeparture = {
  /** The day the journey begins, 'YYYY-MM-DD'. */
  start: string;
  /** The day the journey ends, 'YYYY-MM-DD'. */
  end: string;
  /**
   * Per person in US dollars, double occupancy: '$14,950' (also read:
   * '14,950', '14950', 'USD 14,950'). The page writes it "USD 14,950". Leave
   * it out until Marc supplies the price: the cell then reads "On request".
   */
  price?: string;
  /**
   * With the journey's extension, per person, where a combined price exists
   * for this departure, written as `price`. Left out on every departure: the
   * details show no combined price at all.
   */
  withExtension?: string;
  /**
   * The guests confirmed on it, which set its status: 0-9 Booking Now, 10-17
   * Guaranteed (14-17 also Limited Availability), 18 Sold Out. Left out: none
   * yet. Never shown to a visitor.
   */
  confirmed?: number;
  /**
   * Set by hand to show (true) or hide (false) Limited Availability on a
   * guaranteed departure, whatever its count. Left out: it follows the count
   * (LIMITED_FROM in lib/availability.ts).
   */
  limited?: boolean;
  /** Notes for this departure alone: where it begins and ends, a different hotel, a festival. */
  notes?: string[];
};

export type JourneyRates = {
  currency: 'USD';
  /** The opening sentence under the Dates & Prices heading, in place of the shared one (RATES_INTRO). */
  intro?: string;
  /**
   * The scheduled departures, real ones only. Empty while Marc has not
   * published a date: the section then shows one line inviting an inquiry
   * (`onInquiry`) in place of the table.
   */
  departures: RateDeparture[];
  /** That line, in place of the shared one (DATES_ON_INQUIRY). */
  onInquiry?: string;
  /**
   * Where the journey begins and where it ends, under each departure's two
   * dates in the table: 'Venice, Italy' and 'Dubrovnik, Croatia'. Optional;
   * set both or neither.
   */
  begins?: string;
  ends?: string;
  /**
   * What’s Included: a plain list, or groups under short sub-headings
   * (accommodation, meals, transportation, experiences, personal support).
   */
  included: RateItem[] | RateGroup[];
  /**
   * What’s Not Included: the journey's own lines (its flight line first),
   * then the lines every journey shares. Build it with `notIncluded`, unless
   * Marc gives the journey its whole list: then that list alone.
   */
  excluded: RateItem[];
  /**
   * Pricing & Journey Details: the journey's own lines only, set between the
   * shared statements on the price and those on the group (where the journey
   * begins and ends, an extension). The shared statements are PRICING.
   */
  details?: RateItem[];
  /** Its own lines that close the card, after the shared statements on the group. */
  detailsAfter?: RateItem[];
  /**
   * A topic under a heading of its own, in a card of its own: "Ferrari
   * Driving Experience – Eligibility" (Italy Uncovered).
   */
  topic?: { title: string; icon: RateIconName; items: RateItem[] };
};

/* -- The shared texts ------------------------------------------------------------ */

/**
 * The sentence under "Dates and prices" where a journey gives none of its
 * own: the first sentence of the client's standard introduction (S5 of the
 * copy document of 5 December 2026). Its other two, on the price basis and
 * on single occupancy, are the first lines of Pricing & Journey Details
 * (PRICING), just below on the same page, and are not said twice; the table
 * itself names its price "per person" and "double occupancy".
 */
export const RATES_INTRO = `Each departure welcomes a minimum of ${MIN_GUESTS} and a maximum of ${MAX_GUESTS} guests.`;

/**
 * In place of the table while a journey has no published date: one line that
 * the date is shared on inquiry. The year stands beside it, where the
 * journey's record gives one as its `departure` ("2027").
 */
export const DATES_ON_INQUIRY = 'We will gladly share the departure date with you on inquiry.';

/** The sentence under "Additional information", the same on every journey (the client's standard text S6). */
export const INFORMATION_INTRO =
  'Everything you need to know about what’s included in your journey, additional expenses and our booking process.';

/** The four cards' headings, as Marc lists them. */
export const INFORMATION_HEADINGS = {
  included: 'What’s Included',
  excluded: 'What’s Not Included',
  details: 'Pricing & Journey Details',
  booking: 'Booking & Payment',
} as const;

/**
 * The standard statements of Pricing & Journey Details, the same on every
 * journey, in Marc's wording of 26 December 2026: the price basis, single
 * occupancy (never a figure), the size of the group and when a departure is
 * guaranteed. The short explanations of the statuses (the Journeys page, a
 * departure's details in the table) are his too, in lib/availability.ts.
 */
export const PRICING = {
  basis: {
    icon: 'tag',
    text: 'Prices are per person in US dollars, based on double occupancy.',
  },
  single: {
    icon: 'single',
    text: 'Single occupancy is available at a supplement upon request.',
  },
  group: {
    icon: 'group',
    text: `Each departure is limited to a maximum of ${MAX_GUESTS} guests, with a minimum of ${MIN_GUESTS} paying guests required to operate.`,
  },
  guaranteed: {
    icon: 'check',
    text: 'Departures are officially guaranteed once the minimum group size has been reached and all essential supplier arrangements have been secured.',
  },
} as const satisfies Record<string, RateItem>;

/**
 * Pricing & Journey Details as the card lists it: the price basis and single
 * occupancy, the journey's own lines, the group and when a departure is
 * guaranteed, then any lines of its own that close the card.
 */
export function pricingDetails(
  rates: Pick<JourneyRates, 'details' | 'detailsAfter'> = {},
): RateItem[] {
  return [
    PRICING.basis,
    PRICING.single,
    ...(rates.details ?? []),
    PRICING.group,
    PRICING.guaranteed,
    ...(rates.detailsAfter ?? []),
  ];
}

/**
 * Booking & Payment, identical on every journey: Marc's three entries of 26
 * December 2026, each under its short heading. The card adds the link to the
 * booking terms.
 */
export const BOOKING_PAYMENT: readonly RateItem[] = [
  {
    icon: 'card',
    title: 'Secure Your Place',
    text: `Secure your place with an initial booking deposit of ${BOOKING_DEPOSIT} per person.`,
  },
  {
    icon: 'shield',
    title: 'Book with Confidence',
    text: 'Should Peaks2Shores decide not to proceed with the scheduled departure, your booking deposit will be fully refunded or, at your preference, applied as a credit toward a personalized Private Journey.',
  },
  { icon: 'document', title: LEGAL.bookingTerms.title, text: booking.terms },
];

/**
 * What’s Not Included, the lines every journey shares, word for word and in
 * this order: the client's standard text S10 ("the same on every journey";
 * "each journey adds its own flight line"), which her email of 12 December
 * 2026 confirms for the new journeys too. Held without a closing full stop,
 * as S10 lists them; `notIncluded` closes them as the journey's own lines
 * are closed.
 */
export const NOT_INCLUDED_COMMON = [
  { icon: 'sparkle', text: 'Optional experiences and activities during leisure time' },
  { icon: 'glass', text: 'Meals and beverages not specified in the itinerary' },
  { icon: 'sparkle', text: 'Personal expenses and spa treatments' },
  { icon: 'shield', text: 'Travel and medical insurance, which we strongly recommend' },
  { icon: 'passport', text: 'Applicable passport, visa and entry fees' },
  { icon: 'gratuity', text: 'Gratuities not specifically included' },
] as const satisfies readonly RateItem[];

/**
 * A journey's What’s Not Included: its own lines first (its flight line,
 * then any line that is this journey's alone and no rewording of a common
 * one), then the common lines. Those take a closing full stop where every
 * one of the journey's own lines has one, so each list reads in one style
 * (the lists of La Dolce Vita and Southern Africa carry none).
 */
export function notIncluded(own: RateItem[]): RateItem[] {
  const stop = own.length > 0 && own.every((line) => line.text.endsWith('.')) ? '.' : '';
  return [...own, ...NOT_INCLUDED_COMMON.map((line) => ({ ...line, text: `${line.text}${stop}` }))];
}

/** Whether "What’s Included" is given in groups. */
export function isGrouped(included: JourneyRates['included']): included is RateGroup[] {
  return included.length > 0 && 'items' in included[0];
}
