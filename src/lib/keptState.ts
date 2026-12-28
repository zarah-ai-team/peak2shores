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

if (typeof window !== 'undefined') {
  window.addEventListener(
    'popstate',
    () => {
      returnedTo = window.location.pathname;
    },
    true,
  );
}

/** Whether a step Back or Forward has just led to this page. React may draw it
    while that step is still being announced, before the listener above hears
    of it: Chrome calls the listeners in the order they were added, and on a
    visit that began on another page the router's is the earlier one. */
const isReturnTo = (page: string) =>
  returnedTo === page || (window.event?.type === 'popstate' && window.location.pathname === page);

/** `useState`, its value kept under `key` for a visitor who comes Back to the page. */
export function useKeptState<T>(key: string, fresh: T) {
  const state = useState<T>(() => {
    const last = kept.get(key);
    return last && isReturnTo(last.at) ? (last.value as T) : fresh;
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
