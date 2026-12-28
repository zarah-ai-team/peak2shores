'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LEGAL } from '@/lib/data/legal';
import { saveConsent, useConsent, type ConsentChoice } from './consent';
import { useFootClearance } from './useFootClearance';
import './consent.css';

/** How long the answered card takes to go (its fade in consent.css, and a little). */
const LEAVE_MS = 400;

/**
 * The cookie banner (the client's list of 21 December 2026, B6): shown to
 * everyone on their first visit, whichever page they arrive on (the user's note
 * of 28 December 2026). Accept and Decline are drawn alike, so declining is as
 * easy as accepting. It asks once; the answer is kept for six months
 * (consent.ts) and can be changed on /cookies.
 *
 * - Shown whether or not a tracker is configured yet (Trackers): it names both,
 *   and an answer given today holds on the day their IDs are set. Never shown
 *   to a browser that sends Global Privacy Control, which counts as Decline.
 * - Appears a moment after the page, once the opening animation has lifted.
 * - Never over the page's key buttons: above a journey page's booking bar on
 *   a phone (useFootClearance), and "Connect with our team" steps aside while
 *   the banner is in its strip (`data-fab-clear`, ConnectButton). Under the
 *   site menu.
 * - Not a modal: the page stays usable, and no tracker is loaded meanwhile. It
 *   is announced when it appears; after a choice, focus goes to the page's
 *   main content if it was on the banner, or to an open travel book, which
 *   listens for its keys (`data-page-keys`, BookView).
 * - Answered, it fades and takes no answer more, but still takes the presses:
 *   the second one of a double click must not open what lies under the card.
 * - Its words say what is kept whatever the answer: the site's own note of
 *   how the visitor reached it (`p2s_src`, lib/attribution, written by the
 *   layout's Analytics on the first page), which credits a request to its
 *   source. /cookies says the same.
 */
export function ConsentBanner() {
  const consent = useConsent();
  const pending = consent === null;
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const shown = ready && (pending || leaving);
  const box = useRef<HTMLElement>(null);
  const foot = useFootClearance(shown);

  // After the opening animation (`data-preload`, lib/intro.ts) and a short
  // pause, so the banner is not the first thing that moves; nor under the site
  // menu, if that was opened meanwhile (`data-nav-open`, SiteMenu).
  useEffect(() => {
    if (!pending) return;
    let timer = 0;
    const wait = () => {
      timer = window.setTimeout(
        () =>
          document.documentElement.matches('[data-preload], [data-nav-open]')
            ? wait()
            : setReady(true),
        900,
      );
    };
    wait();
    return () => window.clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setLeaving(false), LEAVE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const choose = (choice: ConsentChoice) => {
    if (leaving) return;
    // Safari gives no focus to a pressed button: there it is on nothing now.
    const active = document.activeElement;
    const adrift = !active || active === document.body || box.current?.contains(active);
    setLeaving(true);
    saveConsent(choice);
    if (!adrift) return;
    const page =
      document.querySelector<HTMLElement>('[data-page-keys]') ?? document.getElementById('main');
    page?.focus({ preventScroll: true });
  };

  // An empty live region from the first client render, so the card is
  // announced when it is put into it.
  if (consent === undefined) return null;
  return (
    <div aria-live="polite">
      {shown && (
        <section
          ref={box}
          className="p2s-cb"
          aria-labelledby="p2s-cb-h"
          data-consent-banner
          data-leaving={leaving ? '' : undefined}
          onMouseDown={leaving ? (event) => event.preventDefault() : undefined}
          data-over-bar={foot ? '' : undefined}
          data-fab-clear
          style={foot ? ({ '--foot': `${foot}px` } as CSSProperties) : undefined}
        >
          <h2 id="p2s-cb-h" className="p2s-cb-h">
            Cookies
          </h2>
          <p className="p2s-cb-t">
            With your consent, we may use cookies from Google Analytics and Meta to understand how
            our site is used and to measure our advertising. Either way, we keep a small note of how
            you reached us. <Link href={LEGAL.cookies.href}>{LEGAL.cookies.title}</Link>
          </p>
          <div className="p2s-cb-b">
            <button type="button" className="p2s-cb-btn" onClick={() => choose('granted')}>
              Accept
            </button>
            <button type="button" className="p2s-cb-btn" onClick={() => choose('denied')}>
              Decline
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
