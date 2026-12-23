'use client';

import { useSyncExternalStore } from 'react';

/**
 * The visitor's answer to the cookie banner (the client's list of 21 December
 * 2026, B6): Accept or Decline, kept for six months in a first-party cookie
 * (`p2s_consent`), after which the banner asks again. Nothing that measures or
 * advertises loads until the answer is Accept.
 *
 * Global Privacy Control counts as Decline: a browser that sends it
 * (`navigator.globalPrivacyControl`, the script side of the Sec-GPC header) is
 * never shown the banner and never loads the trackers, as /cookies promises.
 */

export type ConsentChoice = 'granted' | 'denied';

const COOKIE = 'p2s_consent';
const MAX_AGE = 60 * 60 * 24 * 182;
/** Raise when what the banner asks for changes, so everyone is asked again. */
const VERSION = '1';
const EVENT = 'p2s:consent';

/** The trackers this build can load; with none, there is nothing to ask about. */
export const trackers = {
  ga: process.env.NEXT_PUBLIC_GA_ID || '',
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  gtm: process.env.NEXT_PUBLIC_GTM_ID || '',
};
export const trackingConfigured = Boolean(trackers.ga || trackers.meta || trackers.gtm);

/** The browser asks sites not to share or sell its data. */
export function gpcOn(): boolean {
  if (typeof navigator === 'undefined') return false;
  return (
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

/** The answer given since the page loaded: all there is in a browser that keeps no cookies. */
let answered: ConsentChoice | null = null;

/** The stored answer, or null before the visitor has chosen. */
export function storedConsent(): ConsentChoice | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  if (!match) return answered;
  const [choice, version] = decodeURIComponent(match[1]).split('.');
  if (version !== VERSION) return answered;
  return choice === 'granted' || choice === 'denied' ? choice : answered;
}

/** What applies now: Global Privacy Control first, then the stored answer. */
export function currentConsent(): ConsentChoice | null {
  if (gpcOn()) return 'denied';
  return storedConsent();
}

export function saveConsent(choice: ConsentChoice) {
  answered = choice;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${encodeURIComponent(`${choice}.${VERSION}`)}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/**
 * The answer that applies, kept in step with the banner. `undefined` while
 * the page is still being drawn on the server, where no answer can be read.
 */
export function useConsent(): ConsentChoice | null | undefined {
  return useSyncExternalStore(subscribe, currentConsent, () => undefined);
}

/**
 * The cookies Google Analytics and the Meta pixel set, removed when a visitor
 * who had accepted declines. They may sit on this host or on its parent
 * domain, so both are cleared.
 */
export function clearTrackerCookies() {
  const names = document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter((n) => /^(_ga|_ga_.+|_gid|_gat.*|_gcl_.+|_fbp|_fbc)$/.test(n));
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = ['', host, ...parts.slice(1).map((_, i) => `.${parts.slice(i + 1).join('.')}`)];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`;
    }
  }
}
