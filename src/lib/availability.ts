/**
 * Journey availability and booking status, after Marc's "Journey Availability &
 * Booking Status" notes in his website review of 23 November 2026, as he
 * standardized them in his review of 9 December 2026.
 *
 * Exactly three statuses, in the order a departure moves through them:
 * Booking Now -> Guaranteed -> Sold Out. There is no other status and no
 * secondary indicator beside one ("Limited Availability" is gone).
 *
 * The status belongs to each departure date, not to the journey, because two
 * departures of the same journey can be at different stages. A journey's card
 * and its page header show the best status among its departures (the owner's
 * choice of 25 November 2026): Guaranteed if any departure is guaranteed,
 * otherwise Booking Now, and Sold Out only when every departure is sold out.
 *
 * The status follows the number of confirmed guests on a departure (0-9
 * Booking Now, 10-17 Guaranteed, 18 Sold Out), so it changes by itself when the
 * count is updated. Only confirmed reservations count: not inquiries, and not
 * requested places. The count itself is never shown to a visitor: no page
 * says how many guests have booked a departure.
 *
 * Where the count lives: each departure's `confirmed` in the journey's Dates
 * & Prices (src/lib/journeyData/<slug>/rates.ts), updated by the web team
 * from the Liberty offices' confirmed bookings. There is no booking system or
 * CMS behind the site today, so an inquiry or a requested place never reaches
 * the count: only a booking confirmed by hand does.
 */

export type DepartureStatus = 'booking-now' | 'guaranteed' | 'sold-out';

/** The three statuses in the order a departure moves through them. */
export const STATUSES: readonly DepartureStatus[] = ['booking-now', 'guaranteed', 'sold-out'];

/** The smallest group a journey operates with. */
export const MIN_GUESTS = 10;
/** The largest group on any journey. */
export const MAX_GUESTS = 18;

/** The guests a group journey takes, in words: "10–18 guests". */
export const groupSizeLabel = `${MIN_GUESTS}–${MAX_GUESTS} guests`;

/** The booking deposit, per person, the client's way of writing a price: "USD 500". */
export const BOOKING_DEPOSIT = 'USD 500';

/**
 * The booking concept in Marc's sentences (his review of 9 December 2026),
 * held once: the Booking & Payment card of every journey, the words beside a
 * departure's status and the guide on the Journeys page all read them here,
 * so they can never differ. `guaranteed` is his line on when a departure is
 * confirmed (the Sicily review, the latest of the four wordings he gives).
 */
export const booking = {
  deposit: `Secure your place with a booking deposit of ${BOOKING_DEPOSIT} per person.`,
  refund:
    'Should Peaks2Shores not proceed with the scheduled departure, your booking deposit will be fully refunded or, at your preference, applied as a credit toward a personalized private journey.',
  terms:
    'All further details regarding deposits, payment schedules, cancellation policies and other booking conditions are outlined in our journey-specific Terms & Conditions.',
  guaranteed: `Departures are officially guaranteed once the minimum of ${MIN_GUESTS} paying guests has been reached and all essential services have been reconfirmed.`,
} as const;

type StatusWords = {
  /** The visual label, set in capitals by the design: "Booking Now". */
  label: string;
  /** What the status means, in the legend's words (Marc's review of 9 December 2026). */
  meaning: string;
  /**
   * What follows from it for a traveller: when a departure is guaranteed and
   * the deposit that secures a place, or the ways on once it is sold out.
   * Marc's sentences throughout. Shown under the meaning.
   */
  detail: string;
  /** The booking call to action for a departure in this status. */
  cta: string;
  /** A second way on, where there is one. */
  altCta?: string;
};

const statusWords: Record<DepartureStatus, StatusWords> = {
  'booking-now': {
    label: 'Booking Now',
    meaning: 'Reservations open; departure not yet guaranteed.',
    detail: `${booking.guaranteed} ${booking.deposit} ${booking.refund}`,
    cta: 'Request your place',
  },
  guaranteed: {
    label: 'Guaranteed',
    meaning: 'Minimum group size reached and departure officially confirmed.',
    detail: booking.deposit,
    cta: 'Secure your place',
  },
  'sold-out': {
    label: 'Sold Out',
    meaning: `All ${MAX_GUESTS} guest places have been reserved.`,
    detail:
      'Explore another available departure or let us create a personalized experience through our Private Travel collection.',
    cta: 'Explore other journeys',
    altCta: 'Discover private travel',
  },
};

/**
 * The three statuses in words. `wording` is the whole explanation as one
 * text, the meaning and then the detail, for a place that shows it as a
 * single note (the top of a booking form).
 */
export const availability: Record<DepartureStatus, StatusWords & { wording: string }> = {
  'booking-now': withWording(statusWords['booking-now']),
  guaranteed: withWording(statusWords.guaranteed),
  'sold-out': withWording(statusWords['sold-out']),
};

function withWording(words: StatusWords): StatusWords & { wording: string } {
  return { ...words, wording: `${words.meaning} ${words.detail}` };
}

/** A departure's status from its confirmed guest count. */
export function statusFromGuests(confirmed: number): DepartureStatus {
  if (confirmed >= MAX_GUESTS) return 'sold-out';
  if (confirmed >= MIN_GUESTS) return 'guaranteed';
  return 'booking-now';
}

export type DepartureAvailability = {
  status: DepartureStatus;
};

/**
 * A journey's status from its departures: the best of them. Guaranteed if any
 * departure is guaranteed, otherwise Booking Now while any departure is open,
 * and Sold Out only when every departure is sold out. A journey with no
 * departures yet is Booking Now.
 */
export function journeyAvailability(departures: DepartureAvailability[]): DepartureAvailability {
  if (departures.some((d) => d.status === 'guaranteed')) return { status: 'guaranteed' };
  if (departures.length && departures.every((d) => d.status === 'sold-out')) {
    return { status: 'sold-out' };
  }
  return { status: 'booking-now' };
}

/** A departure as the data files hold it: its confirmed guests (absent, none yet). */
export type GuestCount = { confirmed?: number };

/**
 * A departure still to come: it starts after today. One that has run (or set
 * off) neither sets a journey's status nor is offered, whether or not its row
 * has been taken out of the data yet (the pages are rebuilt hourly).
 */
export function isUpcoming({ start }: { start: string }, now = new Date()): boolean {
  return start > now.toISOString().slice(0, 10);
}

/** A departure's status, from its confirmed guests. */
export function departureAvailability({ confirmed = 0 }: GuestCount): DepartureAvailability {
  return { status: statusFromGuests(confirmed) };
}

/** A journey's status from its departures as the data files hold them (see journeyAvailability). */
export function availabilityOf(departures: readonly GuestCount[] = []): DepartureAvailability {
  return journeyAvailability(departures.map(departureAvailability));
}

/**
 * The status in words: "Booking Now", "Guaranteed", "Sold Out". For a line of
 * plain text (a card's label, an aria label); the tags draw it themselves.
 */
export function availabilityText({ status }: Pick<DepartureAvailability, 'status'>): string {
  return availability[status].label;
}

/** Where "Explore other journeys" leads from a sold-out journey or departure. */
export const OTHER_JOURNEYS_HREF = '/journeys#collection';
