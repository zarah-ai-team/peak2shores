'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
  type TouchEvent as ReactTouchEvent,
} from 'react';

/** A step the row is still gliding to: where to, and since when. */
type Steer = { to: number; since: number };

/** Where a step left the row, and whether that was the row's end. */
type Hold = { at: number; end: boolean };

/** How long a step may glide before the row is read again as it stands. */
const GLIDE_MS = 1500;

/**
 * Where the row's cards come to rest, from its left edge: its snap padding.
 * One given in percentages comes back unresolved; the first card's place
 * at the row's start stands in for it then.
 */
function snapLine(el: HTMLElement, cards: HTMLElement[]) {
  const given = getComputedStyle(el).scrollPaddingLeft;
  if (/^-?\d*\.?\d+px$/.test(given)) return parseFloat(given);
  const first = cards[0];
  return first
    ? first.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
    : 0;
}

/**
 * Where a sideways row of cards stands, for its arrows, its count and its
 * bar (the homepage's ways to travel, the Experiences page's).
 *
 * The arrows step through every card, one at a time: the row scrolls to
 * bring the card to its start where it can. On a wide screen the last few
 * cards are all on screen before the row can go further, and there the step
 * still moves on, to the next card, which the row marks (`current`), so a
 * press is never lost; after the last card the next step goes back to the
 * first, the one before the first to the last. A swipe, a drag, the wheel
 * or the keyboard moves the count with the row instead: to the card at its
 * start, or to the last card once the row has reached its end. A vertical
 * wheel over the row scrolls the page and leaves the count alone, and so
 * does a change of the window's width while a step holds the row at its end.
 *
 * The row's own children are its cards.
 */
export function useRailStep(ref: RefObject<HTMLElement | null>) {
  const [current, setCurrent] = useState(0);
  const at = useRef(0);
  const steer = useRef<Steer | null>(null);
  // Where the last step left the row: while it stays there (or, left at its
  // end, stays at its end), the card the step gave holds, whatever the row's
  // position alone would say.
  const held = useRef<Hold | null>(null);

  const go = useCallback(
    (to: number) => {
      const el = ref.current;
      if (!el) return;
      const cards = [...el.children] as HTMLElement[];
      const n = cards.length;
      if (!n) return;
      const i = ((to % n) + n) % n;
      at.current = i;
      setCurrent(i);
      const max = el.scrollWidth - el.clientWidth;
      const pad = snapLine(el, cards);
      const left =
        cards[i].getBoundingClientRect().left -
        el.getBoundingClientRect().left +
        el.scrollLeft -
        pad;
      const target = Math.round(Math.max(0, Math.min(max, left)));
      if (Math.abs(target - el.scrollLeft) < 2) {
        steer.current = null;
        held.current = { at: el.scrollLeft, end: el.scrollLeft >= max - 2 };
        return;
      }
      held.current = null;
      steer.current = { to: target, since: performance.now() };
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({ left: target, behavior: still ? 'auto' : 'smooth' });
    },
    [ref],
  );

  const next = useCallback(() => go(at.current + 1), [go]);
  const prev = useCallback(() => go(at.current - 1), [go]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* The card the row stands at, read from where it is. */
    const read = () => {
      const cards = [...el.children] as HTMLElement[];
      if (!cards.length) return;
      const max = el.scrollWidth - el.clientWidth;
      let i = cards.length - 1;
      if (max <= 2 || el.scrollLeft < max - 2) {
        const pad = snapLine(el, cards);
        const box = el.getBoundingClientRect().left;
        let best = Infinity;
        cards.forEach((card, k) => {
          const off = Math.abs(card.getBoundingClientRect().left - box - pad);
          if (off < best) {
            best = off;
            i = k;
          }
        });
      }
      if (i !== at.current) {
        at.current = i;
        setCurrent(i);
      }
    };

    /* A step that has come to rest where it was going holds the row. */
    const hold = (to: number) => {
      held.current = { at: to, end: to >= el.scrollWidth - el.clientWidth - 2 };
    };

    const onScroll = () => {
      const s = steer.current;
      if (s) {
        // A step gliding to its card keeps the card it was given, even where
        // the row stops short of it; one cut short is read as it stands.
        const reached = Math.abs(el.scrollLeft - s.to) <= 2;
        if (!reached && performance.now() - s.since < GLIDE_MS) return;
        steer.current = null;
        if (reached) {
          hold(s.to);
          return;
        }
      }
      const h = held.current;
      if (h) {
        if (Math.abs(el.scrollLeft - h.at) <= 2) return;
        // Held at its end, the row stays at its end when the window's width
        // moves that end: the step's card still holds.
        if (h.end && el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) {
          h.at = el.scrollLeft;
          return;
        }
      }
      held.current = null;
      read();
    };
    /* A hand on the row takes over from a step still gliding. */
    const take = () => {
      steer.current = null;
    };
    /* Only a sideways wheel moves the row; an upright one scrolls the page. */
    const takeWheel = (e: WheelEvent) => {
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) take();
    };
    /* A step that has stopped: held where it came to rest, or, cut short
       (a snap elsewhere), read as it stands. */
    const ended = () => {
      const s = steer.current;
      if (!s) return;
      steer.current = null;
      if (Math.abs(el.scrollLeft - s.to) <= 2) hold(s.to);
      else read();
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('scrollend', ended);
    el.addEventListener('pointerdown', take, { passive: true });
    el.addEventListener('wheel', takeWheel, { passive: true });
    el.addEventListener('touchstart', take, { passive: true });
    el.addEventListener('keydown', take);
    // The row may have been moved before this ran (a swipe while the page
    // was loading): the count starts from where it stands.
    const first = requestAnimationFrame(read);
    return () => {
      cancelAnimationFrame(first);
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('scrollend', ended);
      el.removeEventListener('pointerdown', take);
      el.removeEventListener('wheel', takeWheel);
      el.removeEventListener('touchstart', take);
      el.removeEventListener('keydown', take);
    };
  }, [ref]);

  return { current, go, next, prev };
}

/**
 * Touch handlers for a row that call `onSideways` once a finger moves it
 * sideways, and not for a touch that scrolls the page up or down over it.
 * Spread them on the row.
 */
export function useSidewaysTouch(onSideways: () => void) {
  const start = useRef<{ x: number; y: number; done: boolean } | null>(null);
  const onTouchStart = useCallback((e: ReactTouchEvent) => {
    const t = e.touches[0];
    start.current = t ? { x: t.clientX, y: t.clientY, done: false } : null;
  }, []);
  const onTouchMove = useCallback(
    (e: ReactTouchEvent) => {
      const s = start.current;
      const t = e.touches[0];
      if (!s || s.done || !t) return;
      const dx = Math.abs(t.clientX - s.x);
      const dy = Math.abs(t.clientY - s.y);
      if (dx < 8 && dy < 8) return;
      s.done = true;
      if (dx > dy) onSideways();
    },
    [onSideways],
  );
  return { onTouchStart, onTouchMove };
}
