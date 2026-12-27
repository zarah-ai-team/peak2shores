'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';
import { captureFirstTouch, captureVisitTouch } from '@/lib/attribution';

/**
 * Measurement, all invisible.
 *
 * - Records where this visitor first came from, and where this visit came
 *   from (see lib/attribution), so every request carries its source. This is
 *   the site's own note, kept whatever the cookie banner's answer, and the
 *   banner and /cookies say so (`p2s_src`, `p2s:visit`); it goes nowhere but
 *   with a form the guest sends.
 * - Counts every one-tap phone, WhatsApp and email link and every journey
 *   flyer opened anywhere on the site, so no link has to remember to report
 *   itself.
 *
 * Google Analytics, the Meta pixel and a Tag Manager container are loaded by
 * components/consent/Trackers, only after the visitor accepts the cookie
 * banner (the client's list of 21 December 2026, B6). Until then `track()`
 * sends nothing anywhere.
 */
export function Analytics() {
  useEffect(() => {
    captureFirstTouch();
    captureVisitTouch();

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      // Without its query: a ready-written email or WhatsApp message can hold
      // the guest's name and details, which must never reach a tracker.
      const linkUrl = href.split('?')[0];
      if (href.startsWith('tel:')) track('phone_tap', { link_url: linkUrl });
      else if (href.startsWith('mailto:')) track('email_tap', { link_url: linkUrl });
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
        track('whatsapp_tap', { link_url: linkUrl });
      } else if (/\/flyers\/[^/]+\.pdf$/.test(linkUrl)) track('flyer_tap', { link_url: linkUrl });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
