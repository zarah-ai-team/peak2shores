/**
 * The shape of a journey’s Dates & Prices and Additional information
 * (data/journeyRates.ts), and the texts every journey shares there. Each
 * journey’s own values are in src/lib/journeyData/<slug>/rates.ts. This file
 * imports no journey, so those files can import from it without a circle;
 * data/journeyRates.ts re-exports it, and the rest of the site imports from
 * there.
 *
 * What is shared is held once (Marc's review of 9 December 2026: the same
 * wording on every journey) and is not a field of a journey's rates, so no
 * journey can drift from it:
 *  - the sentence under "Additional information" (INFORMATION_INTRO);
 *  - the standard statements of "Pricing & Journey Details" (PRICING), around
 *    which a journey sets only its own lines (`details`, `detailsAfter`);
 *  - the whole of "Booking & Payment" (BOOKING_PAYMENT).
 * The sentence under "Dates and prices" has a shared default (RATES_INTRO)
 * that a journey may replace with its own (`intro`).
 */

import type { RateIconName } from '@/components/journeys/RateIcon';
import { booking, MAX_GUESTS, MIN_GUESTS } from '@/lib/availability';

/** A line of the additional information, with its icon. */
export type RateItem = { icon: RateIconName; text: string };

/** Lines of "What’s Included" under a short sub-heading: "Accommodation & Hospitality". */
export type RateGroup = { title: string; items: RateItem[] };

export type RateDeparture = {
  /** The day the journey begins, 'YYYY-MM-DD'. */
  start: string;
  /** The day the journey ends, 'YYYY-MM-DD'. */
  end: string;
  /**
   * Per person in US dollars, double or twin occupancy: '$14,950' (also read:
   * '14,950', '14950', 'USD 14,950'). The page writes it "USD 14,950". Leave
   * it out until Marc supplies the price: the cell then reads "On request".
   */
  price?: string;
  /** The single supplement, written as `price`. Left out: "On request". */
  single?: string;
  /**
   * With the journey's extension, per person, where a combined price exists
   * for this departure, written as `price`. Left out on every departure: the
   * details show no combined price at all.
   */
  withExtension?: string;
  /**
   * The guests confirmed on it, which set its status: 0-9 Booking Now, 10-17
   * Guaranteed, 18 Sold Out. Left out: none yet. Never shown to a visitor.
   */
  confirmed?: number;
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
  /** What’s Not Included. */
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
   * A small sub-heading over `detailsAfter`, where those lines are a topic of
   * their own: "Ferrari Driving Experience – Eligibility" (Italy Uncovered).
   */
  detailsAfterTitle?: string;
};

/* -- The shared texts ------------------------------------------------------------ */

/**
 * The sentence under "Dates and prices" where a journey gives none of its
 * own: Marc's for The Soul of Sicily, the latest of his four versions.
 */
export const RATES_INTRO = `Each departure travels with a minimum of ${MIN_GUESTS} and a maximum of ${MAX_GUESTS} guests. Prices are per person in US dollars, based on double or twin occupancy.`;

/**
 * In place of the table while a journey has no published date: one line that
 * the date is shared on inquiry. The year stands beside it, where the
 * journey's record gives one as its `departure` ("2027").
 */
export const DATES_ON_INQUIRY = 'We will gladly share the departure date with you on inquiry.';

/** The sentence under "Additional information", the same on every journey. */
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
 * journey. Marc words them a little differently in each review; these are
 * the Sicily review's, his latest (4 December 2026).
 */
export const PRICING = {
  basis: {
    icon: 'tag',
    text: 'Prices are per person in US dollars, based on double or twin occupancy.',
  },
  single: {
    icon: 'single',
    text: 'A single supplement applies for guests requesting their own room.',
  },
  group: {
    icon: 'group',
    text: `Each departure travels with a minimum of ${MIN_GUESTS} and a maximum of ${MAX_GUESTS} guests.`,
  },
  guaranteed: { icon: 'check', text: booking.guaranteed },
} as const satisfies Record<string, RateItem>;

/**
 * Pricing & Journey Details as the card lists it: the price basis and the
 * single supplement, the journey's own lines, the group and when a departure
 * is guaranteed, then any lines of its own that close the card.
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
 * Booking & Payment, identical on every journey: Marc's three sentences (the
 * later version, which he wrote for Italy Uncovered, The Adriatic Collection
 * and The Soul of Sicily). The card adds the link to the booking terms.
 */
export const BOOKING_PAYMENT: readonly RateItem[] = [
  { icon: 'card', text: booking.deposit },
  { icon: 'shield', text: booking.refund },
  { icon: 'document', text: booking.terms },
];

/** Whether "What’s Included" is given in groups. */
export function isGrouped(included: JourneyRates['included']): included is RateGroup[] {
  return included.length > 0 && 'items' in included[0];
}
