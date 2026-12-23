'use client';

import { useEffect, useState } from 'react';

/**
 * How far above the foot of the screen a floating card must sit so it never
 * covers a journey page's booking bar: on a phone or a tablet that bar
 * (`.jt-ibar`, JourneyTabs) is fixed to the foot of the screen once the hero
 * has gone, with "Request your place" in it. The cookie banner and the Circle
 * pop-up stand just above it while it shows (the client's list of
 * 21 December 2026: never over the page's key buttons). 0 where there is no
 * bar, or while it is down.
 */
export function useFootClearance(active: boolean): number {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!active) return;
    let bar: HTMLElement | null = null;
    const measure = () => {
      const on =
        bar && bar.hasAttribute('data-on') && getComputedStyle(bar).display !== 'none'
          ? Math.round(bar.getBoundingClientRect().height)
          : 0;
      setHeight(on);
    };
    const resize = new ResizeObserver(measure);
    const flags = new MutationObserver(measure);
    const find = () => {
      const found = document.querySelector<HTMLElement>('.jt-ibar');
      if (found === bar) return;
      resize.disconnect();
      flags.disconnect();
      bar = found;
      if (bar) {
        resize.observe(bar);
        flags.observe(bar, { attributes: true, attributeFilter: ['data-on'] });
      }
      measure();
    };
    find();
    // The bar belongs to a journey page: look again when the page changes.
    const pages = new MutationObserver(find);
    const main = document.getElementById('main') ?? document.body;
    pages.observe(main, { childList: true, subtree: true });
    window.addEventListener('resize', measure);
    return () => {
      resize.disconnect();
      flags.disconnect();
      pages.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [active]);

  return active ? height : 0;
}
