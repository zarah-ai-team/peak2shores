'use client';

import { gpcOn, saveConsent, useConsent } from './consent';
import './consent.css';

/**
 * "Your cookie choice" on /cookies: what the visitor chose, and Accept and
 * Decline (the one chosen pressed) to change it, so a choice can be changed
 * later as easily as it was made (the
 * client's list of 21 December 2026, B6). Accepting loads the trackers at
 * once; declining after accepting clears their cookies and reloads the page
 * (Trackers).
 */
export function ConsentChoice() {
  const consent = useConsent();

  let text: string;
  if (consent === undefined) {
    text = '';
  } else if (consent === 'denied' && gpcOn()) {
    text =
      'Your browser sends Global Privacy Control, so we treat it as Decline: no analytics or advertising cookies are set.';
  } else if (consent === 'granted') {
    text = 'You accepted analytics and advertising cookies.';
  } else if (consent === 'denied') {
    text = 'You declined analytics and advertising cookies.';
  } else {
    text = 'You have not chosen yet.';
  }

  const buttons = consent !== undefined && !gpcOn();

  return (
    <div className="p2s-cc" id="cookie-choice" aria-live="polite">
      <h2 className="p2s-cc-h">Your cookie choice</h2>
      <p className="p2s-cc-t">{text}</p>
      {/* Both buttons stay, the one chosen shown pressed: a button that
          vanished under the pointer would leave keyboard focus nowhere. */}
      {buttons && (
        <div className="p2s-cc-b">
          <button
            type="button"
            className="p2s-cc-btn"
            aria-pressed={consent === 'granted'}
            onClick={() => {
              if (consent !== 'granted') saveConsent('granted');
            }}
          >
            Accept
          </button>
          <button
            type="button"
            className="p2s-cc-btn"
            aria-pressed={consent === 'denied'}
            onClick={() => {
              if (consent !== 'denied') saveConsent('denied');
            }}
          >
            Decline
          </button>
        </div>
      )}
    </div>
  );
}
