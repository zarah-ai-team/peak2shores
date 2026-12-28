'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { useFootClearance } from '@/components/consent/useFootClearance';
import { track } from '@/lib/analytics';
import { readVisitTouch } from '@/lib/attribution';
import { circleJoined, circlePromptSeen, rememberCirclePromptSeen } from '@/lib/circle';
import { circle } from '@/lib/data/copy';
import './circle-prompt.css';

/** At least this long on the page first: never on arrival. */
const MIN_MS = 15000;
/** "Most of the page": this far down it... */
const READ_FRACTION = 0.7;
/** ...with at least this much of it seen on the way, not jumped over by a tab of the page's menu. */
const SEEN_FRACTION = 0.5;
/** The page is counted in this many slices... */
const SLICES = 50;
/** ...and those on screen this often count as seen. */
const LOOK_MS = 500;
/** Too short a screen for the card (the test connect.css uses for a phone held sideways). */
const SHORT_SCREEN = '(max-height: 500px)';
/** Where the card takes a phone's width, and the floating button steps aside for it. */
const PHONE = '(max-width: 719.98px)';

/** What must not be interrupted: a pop-up form, the site menu, the cookie banner, a form on its way, typing. */
function busy(): boolean {
  if (document.querySelector('dialog[open], [data-consent-banner], form[aria-busy="true"]')) {
    return true;
  }
  // The site menu and every dialog hold the page still while open (Dialog, SiteMenu).
  if (document.documentElement.style.overflow === 'hidden') return true;
  const active = document.activeElement as HTMLElement | null;
  if (active && (active.matches('input, textarea, select') || active.isContentEditable)) {
    return true;
  }
  // The footer holds The Circle's own sign-up: no need to ask over it. Nor, on
  // a phone, where the card covers half the screen, over the dates and prices
  // or the band with the flyer's form.
  const kept = window.matchMedia(PHONE).matches ? 'footer, #dates, .ess-pdf' : 'footer';
  return Array.from(document.querySelectorAll(kept)).some((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top < window.innerHeight && bottom > 0;
  });
}

/**
 * The Circle sign-up pop-up of a journey page (the client's list of
 * 21 December 2026, B7): shown once, only after the guest has read most of
 * the page, never on arrival and never twice.
 *
 * - When: 70% of the page has been scrolled, at least half of it has been on
 *   screen on the way (a jump to Dates & Prices is not reading), and the guest
 *   has been on the page at least 15 seconds since the cookie banner was
 *   answered: never as its successor.
 * - Never: a second time in this browser (`p2s:circle-prompt`, set the moment
 *   it shows, whatever the guest does with it); to someone who has joined
 *   from any form (`p2s:circle-joined`, lib/circle); to a visit that came from
 *   one of our emails; while the request pop-up or the site menu is open,
 *   the cookie banner is waiting, a field has focus, the footer's own sign-up
 *   is on screen or, on a phone, the dates and prices or the flyer's form are
 *   (it waits for these to pass); on a screen 500px tall or less, where the
 *   card would cover most of it.
 * - What: a small card, bottom left from a tablet up, a sheet at the foot of
 *   a phone's screen standing on the journey's booking bar, never over it. The
 *   site's own sign-up form (NewsletterForm), so its consent box, its words
 *   and what it sends are the same as everywhere.
 * - Not modal: the page stays usable. Focus moves into the card as it
 *   appears (so a screen reader announces it) and back where it was when it
 *   closes. The close button or Escape closes it.
 */
export function CirclePrompt() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLElement | null>(null);
  const foot = useFootClearance(open);
  // Counted afresh on each journey page: going from one journey to another
  // keeps this component, but not the time or the reading.
  const pathname = usePathname();

  useEffect(() => {
    if (circlePromptSeen() || circleJoined()) return;
    if (readVisitTouch()?.medium?.toLowerCase() === 'email') return;

    let start = Date.now();
    const seen = new Set<number>();
    let reached = false;
    let done = false;

    const check = () => {
      if (done) return;
      // Read again on every check: the guest may join from the flyer band, the
      // footer or another tab while this page is open.
      if (circleJoined() || circlePromptSeen()) {
        done = true;
        stop();
        return;
      }
      if (!reached || Date.now() - start < MIN_MS || busy()) return;
      // A short screen (a phone held sideways, a laptop at high zoom): the
      // card would cover most of it, its close button out of reach. Not shown
      // there; it may still show later if the window grows.
      if (window.matchMedia(SHORT_SCREEN).matches) return;
      done = true;
      stop();
      rememberCirclePromptSeen();
      before.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      track('circle_prompt_shown');
    };
    // Looked at on a clock rather than on every scroll: what only flies past
    // on the way to somewhere else is not read. It also covers what happens
    // while nothing moves: the minimum time passing, a pop-up closing.
    const look = () => {
      if (document.visibilityState === 'hidden') return;
      if (document.querySelector('[data-consent-banner]')) start = Date.now();
      const height = document.documentElement.scrollHeight;
      const top = window.scrollY / height;
      const bottom = (window.scrollY + window.innerHeight) / height;
      for (let i = Math.floor(top * SLICES); i < Math.ceil(bottom * SLICES); i++) seen.add(i);
      const max = height - window.innerHeight;
      if (max > 0 && window.scrollY / max >= READ_FRACTION && seen.size / SLICES >= SEEN_FRACTION) {
        reached = true;
      }
      check();
    };
    const timer = window.setInterval(look, LOOK_MS);
    function stop() {
      window.clearInterval(timer);
    }
    return stop;
  }, [pathname]);

  // Up to 720px wide the full "Connect with our team" pill (from 601px) would
  // reach over the card's sign-up button: there it steps aside while the card
  // is in its strip (`data-fab-clear`), as it does on a phone.
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const close = useCallback(() => {
    const inside = box.current?.contains(document.activeElement) ?? false;
    setOpen(false);
    if (inside) {
      const back = before.current;
      if (back && back.isConnected && back !== document.body) back.focus({ preventScroll: true });
      else document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    box.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      // A pop-up form above it takes its own Escape.
      if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, close]);

  if (!open) return null;
  return (
    <div
      ref={box}
      className="cp"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cp-h"
      aria-describedby="cp-t"
      tabIndex={-1}
      data-over-bar={foot ? '' : undefined}
      data-fab-clear={phone ? '' : undefined}
      style={foot ? ({ '--foot': `${foot}px` } as CSSProperties) : undefined}
    >
      <button type="button" className="cp-x" aria-label="Close" onClick={close}>
        <svg aria-hidden focusable="false" viewBox="0 0 16 16">
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
      <p className="cp-lab">The Circle</p>
      <h2 id="cp-h" className="cp-h">
        {circle.headline}
      </h2>
      {/* The last sentence of the Circle's words as Marc approved them for
          the homepage band (lib/data/copy, `circle.body`). */}
      <p id="cp-t" className="cp-t">
        Join The Circle for a little inspiration from the world of Peaks2Shores, delivered to your
        inbox.
      </p>
      <NewsletterForm variant="compact" className="cp-form" />
    </div>
  );
}
