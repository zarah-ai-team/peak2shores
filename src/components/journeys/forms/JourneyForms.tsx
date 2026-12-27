'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { isPlainClick, openRequest, type RequestOpen } from '@/components/request/bus';
import { NotifyLink } from '@/components/request/NotifyLink';

/**
 * A journey page's buttons that open the site's request pop-up (the
 * client's list of 21 December 2026, B1: a small panel on the same page,
 * already filled in with the journey and the date clicked, in place of the
 * long form on /plan).
 *
 * The page wraps its content in `JourneyFormsProvider` with the journey, and
 * places `OpenJourneyForm` buttons wherever a request should open: the menu
 * bar's "Request your place" (titled with the journey's booking call to
 * action, `cta`, with what its status means, `statusNote`, at the top), each
 * departure's own button (that departure already chosen), and the buttons
 * that ask about an add-on (its Rome extension). `NotifyDeparture` is "Tell me
 * if a place opens" on a sold-out departure (B5).
 *
 * The pop-ups themselves are the site's own (components/request/RequestHost,
 * mounted once in the root layout), so what was typed stays from page to
 * page. Each button is a link to /plan with the journey in its address
 * first, for a page whose script has not run.
 */
export type JourneyFormKind = 'enquiry' | 'group' | 'private';

export type JourneyRef = {
  slug: string;
  title: string;
  /** The journey's departures still to come, for the pop-up's date choice. */
  departures?: { value: string; label: string }[];
  /**
   * The journey's booking call to action, as its status gives it ("Request
   * your place", "Secure your place"): the title of the pop-up its menu bar's
   * button opens. Absent once it cannot be booked.
   */
  cta?: string;
  /**
   * What the journey's status means, in Marc's words ("With a minimum of 10
   * guests required…"), at the top of the pop-up the bar's button opens.
   */
  statusNote?: string;
  /**
   * The journey's add-ons (its `flyer.addOns`: the Rome extension), offered
   * as tick boxes in the pop-up; a button can ask about one, which opens it ticked.
   */
  addOns?: { id: string; label: string; detail?: string }[];
};

const JourneyContext = createContext<JourneyRef | null>(null);

export function JourneyFormsProvider({
  journey,
  children,
}: {
  journey: JourneyRef;
  children: ReactNode;
}) {
  return <JourneyContext.Provider value={journey}>{children}</JourneyContext.Provider>;
}

/** The journey of the page, inside JourneyFormsProvider. */
export function useJourneyForms(): { journey: JourneyRef } | null {
  const journey = useContext(JourneyContext);
  return journey ? { journey } : null;
}

/** The long form on /plan, with the journey (and the departure) in its address. */
function planHref(journey: JourneyRef | null, departure?: string) {
  if (!journey) return '/plan#contact';
  const query = new URLSearchParams({ journey: journey.slug });
  if (departure) query.set('departure', departure);
  return `/plan?${query}#contact`;
}

/** What a journey button asks the pop-up to open with. */
function requestOf(
  journey: JourneyRef,
  kind: JourneyFormKind,
  opts: { departure?: string; title?: string; note?: string; addOn?: string },
): RequestOpen {
  const addOn = journey.addOns?.find((a) => a.id === opts.addOn);
  return {
    // The button's own words ("Request your place" on a departure), else the
    // journey's call to action, as the bar's button says it.
    title: opts.title ?? journey.cta,
    note: opts.note ?? (kind === 'enquiry' ? journey.statusNote : undefined),
    // Its add-ons go too: the pop-up offers each as a tick box, whichever
    // button opened it (Marc, 30 November 2026).
    journey: {
      slug: journey.slug,
      title: journey.title,
      departures: journey.departures,
      addOns: journey.addOns,
    },
    // The date clicked; with a single departure, that one.
    departure:
      opts.departure ??
      (journey.departures?.length === 1 ? journey.departures[0].value : undefined),
    addOn: addOn ? { id: addOn.id, label: addOn.label } : undefined,
    // The Booking Terms & Conditions, beside the deposit, while the journey can
    // be booked.
    terms: Boolean(journey.cta) && !addOn,
  };
}

/**
 * A button that opens the request pop-up for the page's journey; it must sit
 * inside JourneyFormsProvider (outside one it is a link to /plan).
 * `departure` chooses that departure, `dialogTitle` titles the pop-up with
 * the button's own words, so that "Request your place" opens "Request your
 * place", `dialogNote` (what the departure's status means) stands at the top,
 * and `addOn` (one of the journey's `addOns`, by id) names that add-on.
 * `fabClear` marks it `data-fab-clear`, so "Connect with our team" steps
 * aside while it passes the foot of the screen. `kind` is kept for the
 * callers of before 21 December 2026: every kind opens the same pop-up.
 */
export function OpenJourneyForm({
  kind,
  departure,
  dialogTitle,
  dialogNote,
  addOn,
  className,
  fabClear,
  children,
}: {
  kind: JourneyFormKind;
  departure?: string;
  dialogTitle?: string;
  dialogNote?: string;
  addOn?: string;
  className?: string;
  fabClear?: boolean;
  children: ReactNode;
}) {
  const journey = useContext(JourneyContext);
  return (
    <a
      href={planHref(journey, departure)}
      className={className}
      data-fab-clear={fabClear || undefined}
      aria-haspopup={journey ? 'dialog' : undefined}
      onClick={(event) => {
        if (!journey || !isPlainClick(event)) return;
        // Safari does not focus a link it clicks; focus has to be here to
        // come back here when the pop-up closes.
        event.currentTarget.focus({ preventScroll: true });
        const opened = openRequest(
          requestOf(journey, kind, { departure, title: dialogTitle, note: dialogNote, addOn }),
        );
        if (opened) event.preventDefault();
      }}
    >
      {children}
    </a>
  );
}

/**
 * "Tell me if a place opens" on a sold-out departure (the client's list of
 * 21 December 2026, B5): the "Notify me" pop-up, asking for an email alone,
 * with the page's journey and this departure. A link to /plan with the
 * journey first.
 */
export function NotifyDeparture({
  departure,
  dates,
  className,
  children,
}: {
  /** The departure's value ('2027-06-07/2027-06-19'). */
  departure: string;
  /** Its dates in words ("June 7 – 19, 2027"). */
  dates: string;
  className?: string;
  /** The button's words. */
  children: string;
}) {
  const journey = useContext(JourneyContext);
  if (!journey) {
    return (
      <a href={planHref(null)} className={className}>
        {children}
      </a>
    );
  }
  return (
    <NotifyLink
      href={planHref(journey, departure)}
      className={className}
      label={`${children}: ${dates}`}
      notify={{ journey: { slug: journey.slug, title: journey.title }, departure, date: dates }}
    >
      {children}
    </NotifyLink>
  );
}
