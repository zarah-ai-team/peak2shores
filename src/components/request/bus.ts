/**
 * How a button reaches the one request pop-up and the one "Notify me" pop-up
 * of the site (the client's list of 21 December 2026, B1 and B5).
 *
 * RequestHost, mounted once in the root layout, registers itself here; a
 * button calls `openRequest()` or `openNotify()` with what it is about. Each
 * answers false while no host is there (the script has not run yet), and the
 * button is then an ordinary link to the long form on /plan.
 */

/** A journey of the catalog, as its page knows it. */
export type JourneyContext = {
  slug: string;
  title: string;
  /** Its departures still to come: the value sent and the dates in words. */
  departures?: { value: string; label: string }[];
  /**
   * Its add-ons (La Dolce Vita's Rome extension and "Continue to The Soul of
   * Sicily"): the pop-up offers each as a tick box, as the journey forms did
   * (Marc, 30 November 2026), and sends the ids ticked as `addOns`.
   */
  addOns?: { id: string; label: string; detail?: string }[];
};

/** One press of a button that opens the request pop-up: what it is about. */
export type RequestOpen = {
  /** The pop-up's title: the words of the button that opened it ("Request your place"). */
  title?: string;
  /** What the departure's or the journey's status means, at the top of the pop-up. */
  note?: string;
  journey?: JourneyContext;
  /** The departure the button named, by its value. */
  departure?: string;
  /** The journey's add-on the button asks about (its Rome extension): ticked as the pop-up opens. */
  addOn?: { id: string; label: string };
  /** Offer the Booking Terms & Conditions: a journey that can be booked. */
  terms?: boolean;
  /** The way to travel whose page the button stands on ("Safari"). */
  way?: string;
  /** A featured voyage or a journey in the making. */
  topic?: string;
  /** A featured voyage's date ("June 2027"). */
  date?: string;
  /** A destination still to come ("Kenya & Tanzania"). */
  destination?: string;
  /** A journey in the making: "Register your interest" in it. */
  interest?: boolean;
};

/** One press of a "Notify me" button. */
export type NotifyOpen = {
  /** A sold-out departure: the journey, the departure's value and its dates in words. */
  journey?: { slug: string; title: string };
  departure?: string;
  date?: string;
  /** A destination still to come: its name and its journey's title. */
  destination?: string;
  topic?: string;
};

type Host = {
  request: (open: RequestOpen) => void;
  notify: (open: NotifyOpen) => void;
};

let host: Host | null = null;

/** Called by RequestHost as it mounts; returns what unregisters it. */
export function setRequestHost(next: Host) {
  host = next;
  return () => {
    if (host === next) host = null;
  };
}

/** Opens the request pop-up; false while there is none to open. */
export function openRequest(open: RequestOpen): boolean {
  if (!host) return false;
  host.request(open);
  return true;
}

/** Opens the "Notify me" pop-up; false while there is none to open. */
export function openNotify(open: NotifyOpen): boolean {
  if (!host) return false;
  host.notify(open);
  return true;
}

/** A click the page should leave alone: another button, a modifier key, a new tab. */
export function isPlainClick(event: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  defaultPrevented: boolean;
}) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/** The words of the "Notify me" buttons (the client's list of 21 December 2026, B5). */
export const NOTIFY_WORDS = {
  departure: 'Tell me if a place opens',
  destination: 'Notify me',
} as const;
