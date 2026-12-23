'use client';

import { useEffect, useState } from 'react';

/*
 * State a visitor finds as they left it when they come Back to a page: the
 * journeys' filters, say, after opening one of the journeys (comparing them on
 * a phone is opening one, going Back, and opening the next). An arrival by a
 * link starts afresh, and on the site's first page nothing is kept yet, so
 * what the server drew still matches.
 */
const kept = new Map<string, { at: string; value: unknown }>();

/** The page a step Back or Forward has just led to, until it is drawn. */
let returnedTo: string | null = null;

// Heard before the router's own listener, which draws the page returned to.
if (typeof window !== 'undefined') {
  window.addEventListener(
    'popstate',
    () => {
      returnedTo = window.location.pathname;
    },
    true,
  );
}

/** `useState`, its value kept under `key` for a visitor who comes Back to the page. */
export function useKeptState<T>(key: string, fresh: T) {
  const state = useState<T>(() => {
    const last = kept.get(key);
    return last && last.at === returnedTo ? (last.value as T) : fresh;
  });
  const [value] = state;
  useEffect(() => {
    kept.set(key, { at: window.location.pathname, value });
  }, [key, value]);
  useEffect(() => {
    returnedTo = null;
    return () => {
      returnedTo = null;
    };
  }, []);
  return state;
}
