/**
 * Journey availability and booking status, after Marc's "Journey Availability &
 * Booking Status" notes in his website review of 23 November 2026, as he
 * standardized them in his review of 9 December 2026.
 *
 * Three statuses, in the order a departure moves through them:
 * Booking Now -> Guaranteed -> Sold Out. Limited Availability is not a status
 * of its own: it is shown beside Guaranteed when only a few places remain
 * ("GUARANTEED | LIMITED AVAILABILITY"), the client's list of 21 December
 * 2026. It says "a few places", never how many.
 *
 * The status belongs to each departure date, not to the journey, because two
 * departures of the same journey can be at different stages. A journey's card
 * and its page header show the best status among its departures (the owner's
 * choice of 25 November 2026): Guaranteed if any departure is guaranteed,
 * otherwise Booking Now, and Sold Out only when every departure is sold out.
 * A journey shows Limited Availability only when every departure still on
 * sale (not sold out) shows it: one date with room, at Booking Now or
 * guaranteed, and the journey is not short of places.
 *
 * The status follows the number of confirmed guests on a departure (0-9
 * Booking Now, 10-17 Guaranteed, 14-17 also Limited Availability, 18 Sold
 * Out), so it changes by itself when the count is updated. Only confirmed
 * reservations count: not inquiries, and not requested places. The count
 * itself is never shown to a visitor: no page says how many guests have
 * booked a departure.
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
/**
 * At or below this many places left, a guaranteed departure also shows
 * Limited Availability: from 14 confirmed guests to 17. The client's list of
 * 21 December 2026 says "when 3–4 places are left"; it stays on down to the
 * last place rather than switch off again.
 */
export const LIMITED_FROM = 4;

/** The guests a group journey takes, in words: "10–18 guests". */
export const groupSizeLabel = `${MIN_GUESTS}–${MAX_GUESTS} guests`;

/** The booking deposit, per person, the client's way of writing a price: "USD 500". */
export const BOOKING_DEPOSIT = 'USD 500';

/**
 * The booking concept in Marc's sentences (his review of 9 December 2026),
 * held once: the Booking & Payment card of every journey, the words beside a
 * departure's status and the guide on the Journeys page all read them here,
 * so they can never differ. `guaranteed`, when a departure is confirmed, is
 * the client's wording of 21 December 2026, the same in Pricing & Journey
 * Details, the Booking Now explanation and the booking pop-up. The status
 * itself follows the guest count only: see statusFromGuests for the open
 * point about the sentence's supplier arrangements.
 */
export const booking = {
  deposit: `Secure your place with a booking deposit of ${BOOKING_DEPOSIT} per person.`,
  refund:
    'Should Peaks2Shores not proceed with the scheduled departure, your booking deposit will be fully refunded or, at your preference, applied as a credit toward a personalized private journey.',
  terms:
    'All further details regarding deposits, payment schedules, cancellation policies and other booking conditions are outlined in our journey-specific Terms & Conditions.',
  guaranteed: `Departures are guaranteed once ${MIN_GUESTS} paying guests have booked and supplier arrangements are secured.`,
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

/**
 * The indicator beside Guaranteed when a departure is nearly full (the
 * client's list of 21 December 2026). Never a number of places or guests.
 */
export const limitedAvailability = {
  label: 'Limited Availability',
  wording: 'Only a few places remain.',
} as const;

/**
 * A departure's status from its confirmed guest count.
 *
 * Open point, for the owner to decide (review of 21 December 2026):
 * `booking.guaranteed` says a departure is guaranteed once MIN_GUESTS paying
 * guests have booked and supplier arrangements are secured, but the status
 * turns Guaranteed at MIN_GUESTS confirmed guests alone: nothing in the data
 * records the suppliers. So a date with 10 or more confirmed guests whose
 * suppliers are not yet secured shows Guaranteed on the page whose sentence
 * says it is not yet. Holding the count back is no way round it, because the
 * same count sets Limited Availability and Sold Out. If the two must match,
 * the change is a by-hand `guaranteed` flag on the departure (false keeps it
 * at Booking Now whatever the count). Until then the count alone decides, as
 * here.
 */
export function statusFromGuests(confirmed: number): DepartureStatus {
  if (confirmed >= MAX_GUESTS) return 'sold-out';
  if (confirmed >= MIN_GUESTS) return 'guaranteed';
  return 'booking-now';
}

/**
 * Whether a departure shows Limited Availability: only once guaranteed, and
 * then as set by hand on the departure (`limited`), else when no more than
 * LIMITED_FROM places remain.
 */
export function isLimited(confirmed: number, limited?: boolean): boolean {
  if (statusFromGuests(confirmed) !== 'guaranteed') return false;
  return limited ?? MAX_GUESTS - confirmed <= LIMITED_FROM;
}

export type DepartureAvailability = {
  status: DepartureStatus;
  /** With Guaranteed: only a few places remain (Limited Availability). */
  limited?: boolean;
};

/**
 * A journey's status from its departures: the best of them. Guaranteed if any
 * departure is guaranteed, otherwise Booking Now while any departure is open,
 * and Sold Out only when every departure is sold out. A journey with no
 * departures yet is Booking Now.
 *
 * With Guaranteed, Limited Availability only when every departure still on
 * sale shows it: each one is either sold out or guaranteed with Limited
 * Availability. A date still at Booking Now, or guaranteed with room, means
 * the journey is not short of places, so its card, header and slider never
 * claim "only a few places" while another date is open.
 */
export function journeyAvailability(departures: DepartureAvailability[]): DepartureAvailability {
  if (departures.some((d) => d.status === 'guaranteed')) {
    return {
      status: 'guaranteed',
      limited: departures.every(
        (d) => d.status === 'sold-out' || (d.status === 'guaranteed' && !!d.limited),
      ),
    };
  }
  if (departures.length && departures.every((d) => d.status === 'sold-out')) {
    return { status: 'sold-out', limited: false };
  }
  return { status: 'booking-now', limited: false };
}

/**
 * A departure as the data files hold it: its confirmed guests (absent, none
 * yet) and, where set by hand, whether it shows Limited Availability.
 */
export type GuestCount = { confirmed?: number; limited?: boolean };

/**
 * A departure still to come: it starts after today. One that has run (or set
 * off) neither sets a journey's status nor is offered, whether or not its row
 * has been taken out of the data yet (the pages are rebuilt hourly).
 */
export function isUpcoming({ start }: { start: string }, now = new Date()): boolean {
  return start > now.toISOString().slice(0, 10);
}

/** A departure's status and Limited Availability, from its confirmed guests. */
export function departureAvailability({
  confirmed = 0,
  limited,
}: GuestCount): DepartureAvailability {
  return { status: statusFromGuests(confirmed), limited: isLimited(confirmed, limited) };
}

/** A journey's status from its departures as the data files hold them (see journeyAvailability). */
export function availabilityOf(departures: readonly GuestCount[] = []): DepartureAvailability {
  return journeyAvailability(departures.map(departureAvailability));
}

/**
 * The status in words: "Booking Now", "Guaranteed", "Sold Out", and
 * "Guaranteed | Limited Availability" (the client's list of 21 December
 * 2026). For a line of plain text (a card's label, an aria label); the tags
 * draw the two parts themselves.
 */
export function availabilityText({
  status,
  limited,
}: Pick<DepartureAvailability, 'status' | 'limited'>): string {
  return limited && status === 'guaranteed'
    ? `${availability[status].label} | ${limitedAvailability.label}`
    : availability[status].label;
}

/** Where "Explore other journeys" leads from a sold-out journey or departure. */
export const OTHER_JOURNEYS_HREF = '/journeys#collection';
