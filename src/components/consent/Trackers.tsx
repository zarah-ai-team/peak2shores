'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { deniedConsent, grantedConsent, markTrackerLoaded } from '@/lib/analytics';
import { clearTrackerCookies, trackers, useConsent } from './consent';

type TrackerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: FbqStub;
  _fbq?: FbqStub;
};
type FbqStub = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: FbqStub;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

/** Its address names a guest's booking: nothing is loaded there, and no visit to it is counted. */
const UNCOUNTED = '/accept-terms';

/** Each tracker's script goes in once per page load, however often consent changes. */
const started = { ga: false, meta: false, gtm: false };

function addScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** gtag's queue: it must push the `arguments` object itself, not an array. */
function ensureGtag(w: TrackerWindow) {
  w.dataLayer = w.dataLayer ?? [];
  if (typeof w.gtag === 'function') return;
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  // No Tag Manager defaults on the page: start denied, then grant below.
  w.gtag('consent', 'default', { ...deniedConsent, wait_for_update: 500 });
}

/** Google Analytics 4, straight from Google (gtag.js), with Consent Mode v2 granted. */
function loadGa(w: TrackerWindow, id: string) {
  if (started.ga) return;
  started.ga = true;
  ensureGtag(w);
  w.gtag!('consent', 'update', grantedConsent);
  w.gtag!('js', new Date());
  // Page views of later pages come from GA4's enhanced measurement ("page
  // changes based on browser history events"), which is on by default.
  w.gtag!('config', id);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
  markTrackerLoaded('ga');
}

/**
 * The Meta pixel: Meta's own base code, written out, then PageView.
 *
 * Automatic configuration is switched off before `init`, and `init` is given
 * no user data: the pixel then sends only the events lib/analytics names, and
 * never reads the page's form fields (name, email, phone) for advanced
 * matching, as /cookies promises. That switch does not cover "Automatic
 * advanced matching", so the pixel is opted out of it by name as well; it must
 * also stay off in Events Manager (.env.example, requests-setup.md).
 */
function loadMeta(w: TrackerWindow, id: string) {
  if (started.meta) return;
  started.meta = true;
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as FbqStub;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    // The pixel would count every change of the address by itself, /accept-terms
    // among them. Later pages are counted below, each once.
    fbq.disablePushState = true;
    fbq.queue = [];
    w.fbq = fbq;
    if (!w._fbq) w._fbq = fbq;
    addScript('https://connect.facebook.net/en_US/fbevents.js');
  }
  w.fbq!('consent', 'grant');
  w.fbq!('set', 'autoConfig', false, id);
  w.fbq!('optOut', id, 'AutomaticMatching');
  w.fbq!('init', id);
  w.fbq!('track', 'PageView');
  markTrackerLoaded('meta');
}

/** A Tag Manager container, for an agency that prefers to set tags up there. */
function loadGtm(w: TrackerWindow, id: string) {
  if (started.gtm) return;
  started.gtm = true;
  ensureGtag(w);
  w.gtag!('consent', 'update', grantedConsent);
  w.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`);
  markTrackerLoaded('gtm');
}

/**
 * Loads Google Analytics 4 and the Meta pixel (and a Tag Manager container,
 * where one is configured instead) once the visitor accepts the cookie
 * banner, never before (the client's list of 21 December 2026, B6). Each is
 * configured by its environment variable alone (.env.example); without them
 * nothing is loaded, and the visitor's answer waits for the day they are set.
 *
 * Direct tags rather than Tag Manager: two IDs to paste and nothing else to
 * build, and the events are sent from the code (lib/analytics), so they work
 * the day the IDs are set. Tag Manager stays possible through
 * NEXT_PUBLIC_GTM_ID; use one way or the other for the same tags, not both,
 * or every visit is counted twice.
 *
 * A visitor who accepted and later declines (on /cookies): consent is
 * withdrawn in both tags, their cookies are cleared and the page reloads, so
 * no tracker script is left running.
 */
export function Trackers() {
  const consent = useConsent();
  const pathname = usePathname();
  const was = useRef<typeof consent>(undefined);

  useEffect(() => {
    const w = window as TrackerWindow;
    const before = was.current;
    was.current = consent;
    if (consent === 'granted') {
      if (pathname === UNCOUNTED) return;
      if (trackers.ga) loadGa(w, trackers.ga);
      if (trackers.meta) loadMeta(w, trackers.meta);
      if (trackers.gtm) loadGtm(w, trackers.gtm);
      return;
    }
    if (
      consent === 'denied' &&
      before === 'granted' &&
      (started.ga || started.meta || started.gtm)
    ) {
      w.gtag?.('consent', 'update', deniedConsent);
      w.fbq?.('consent', 'revoke');
      markTrackerLoaded('ga', false);
      markTrackerLoaded('meta', false);
      markTrackerLoaded('gtm', false);
      clearTrackerCookies();
      window.location.reload();
    }
  }, [consent, pathname]);

  // The pixel counts the first page itself (loadMeta); later pages of the
  // visit are drawn without a page load, so each is counted here.
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    const previous = lastPath.current;
    lastPath.current = pathname;
    if (previous === null || previous === pathname) return;
    // The page after it is counted as the tags load (loadMeta).
    if (previous === UNCOUNTED || pathname === UNCOUNTED) return;
    if (started.meta) (window as TrackerWindow).fbq?.('track', 'PageView');
  }, [pathname]);

  return null;
}
