'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LEGAL } from '@/lib/data/legal';
import {
  saveConsent,
  trackers,
  trackingConfigured,
  useConsent,
  type ConsentChoice,
} from './consent';
import { useFootClearance } from './useFootClearance';
import './consent.css';

/** The tags the banner asks about, named as the visitor knows them. */
const asked = [
  trackers.ga || trackers.gtm ? 'Google Analytics' : '',
  trackers.meta ? 'Meta' : '',
].filter(Boolean);

/** A phone, held upright or sideways: there the banner covers a third of the screen or more. */
const PHONE = '(max-width: 600px), (max-height: 500px)';

/**
 * The cookie banner (the client's list of 21 December 2026, B6; /cookies
 * promised one). A small navy card at the foot of the screen, bottom left on
 * a laptop and the screen's width on a phone, with Accept and Decline drawn
 * alike, so declining is as easy as accepting. It asks once; the answer is
 * kept for six months (consent.ts) and can be changed on /cookies.
 *
 * - Shown only when a tracker is configured: with no IDs there is nothing to
 *   ask about. Never shown to a browser that sends Global Privacy Control,
 *   which counts as Decline.
 * - Appears a moment after the page, once the opening animation has lifted; on
 *   a phone, where it would cover the opening's words and both its buttons,
 *   once the visitor has scrolled past them.
 * - Never over the page's key buttons: above a journey page's booking bar on
 *   a phone (useFootClearance), beside the floating "Connect with our team"
 *   on a laptop, and up to 720px wide that button steps aside while the
 *   banner is in its strip (`data-fab-clear`, ConnectButton). Under the site
 *   menu.
 * - Not a modal: the page stays usable, and no tracker is loaded meanwhile. It
 *   is announced when it appears; after a choice, focus goes to the page's
 *   main content if it was on the banner.
 * - Its words say what is kept whatever the answer: the site's own note of
 *   how the visitor reached it (`p2s_src`, lib/attribution, written by the
 *   layout's Analytics on the first page), which credits a request to its
 *   source. /cookies says the same.
 */
export function ConsentBanner() {
  const consent = useConsent();
  const pending = trackingConfigured && consent === null;
  const [ready, setReady] = useState(false);
  /** Narrow enough that "Connect with our team" would cover part of the card. */
  const [phone, setPhone] = useState(false);
  const box = useRef<HTMLElement>(null);
  const foot = useFootClearance(pending && ready);

  // After the opening animation (`data-preload`, lib/intro.ts) and a short
  // pause, so the banner is not the first thing that moves. On a phone it also
  // waits for the page to have moved most of a screen (or, a short page, most
  // of the way); no tracker is loaded before the answer, so waiting is safe.
  useEffect(() => {
    if (!pending) return;
    let timer = 0;
    const wait = () => {
      timer = window.setTimeout(
        () => (document.documentElement.hasAttribute('data-preload') ? wait() : setReady(true)),
        900,
      );
    };
    if (!window.matchMedia(PHONE).matches) {
      wait();
      return () => window.clearTimeout(timer);
    }
    const past = () => {
      const { scrollHeight } = document.documentElement;
      const rest = scrollHeight - window.innerHeight;
      if (window.scrollY < 0.6 * Math.min(window.innerHeight, rest)) return;
      window.removeEventListener('scroll', past);
      wait();
    };
    window.addEventListener('scroll', past, { passive: true });
    past();
    return () => {
      window.removeEventListener('scroll', past);
      window.clearTimeout(timer);
    };
  }, [pending]);

  // Up to 720px wide the full "Connect with our team" pill (from 601px) would
  // reach over the card's Decline button, and on a phone held sideways, where
  // the card runs the width of the screen (consent.css), its round one does:
  // there the button steps aside while the card is in its strip
  // (`data-fab-clear`), as it does on a phone held upright.
  useEffect(() => {
    const query = window.matchMedia(
      '(max-width: 719.98px), (orientation: landscape) and (max-height: 500px)',
    );
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const choose = (choice: ConsentChoice) => {
    const hadFocus = box.current?.contains(document.activeElement) ?? false;
    saveConsent(choice);
    if (hadFocus) document.getElementById('main')?.focus({ preventScroll: true });
  };

  // An empty live region from the first client render, so the card is
  // announced when it is put into it.
  if (consent === undefined || !trackingConfigured) return null;
  return (
    <div aria-live="polite">
      {pending && ready && (
        <section
          ref={box}
          className="p2s-cb"
          aria-labelledby="p2s-cb-h"
          data-consent-banner
          data-over-bar={foot ? '' : undefined}
          data-fab-clear={phone ? '' : undefined}
          style={foot ? ({ '--foot': `${foot}px` } as CSSProperties) : undefined}
        >
          <h2 id="p2s-cb-h" className="p2s-cb-h">
            Cookies
          </h2>
          <p className="p2s-cb-t">
            With your consent, we use cookies from {asked.join(' and ')} to understand how our site
            is used and to measure our advertising; they are set only if you accept. We keep a small
            note of how you reached us either way, so we know where a request comes from.{' '}
            <Link href={LEGAL.cookies.href}>{LEGAL.cookies.title}</Link>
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
