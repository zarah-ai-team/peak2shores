'use client';

import { useEffect, useRef } from 'react';

/**
 * Ends the opening once its page has gone (a link followed in its last
 * second): the mark it runs on is on <html>, which stays, and coming Back
 * would play it again over the page.
 */
export function IntroEnd() {
  const here = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = here.current;
    return () => {
      if (el && !el.isConnected) document.documentElement.removeAttribute('data-preload');
    };
  }, []);
  return <span ref={here} hidden />;
}
