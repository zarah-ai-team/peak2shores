'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useDragScroll } from '@/components/ui/useDrag';

/** From one card's edge to the next one's. */
const stepOf = (row: HTMLElement) => {
  const [first, second] = Array.from(row.children) as HTMLElement[];
  return first && second ? second.offsetLeft - first.offsetLeft : row.clientWidth;
};

/**
 * A row of cards that scrolls sideways wherever it is wider than its place:
 * always for a rail of five or more, on a phone for a row of three or four. It moves
 * by a finger, by a mouse's drag, by the arrow keys once it has the focus,
 * and by its two buttons, which show only while there is somewhere to go
 * (`aria-disabled`, not `disabled`, at the row's ends: a button switched off
 * under the keyboard would lose its focus).
 * A card the Tab key reaches comes wholly into view. Nothing moves by itself.
 */
export function WayRail({
  className,
  label,
  children,
}: {
  className: string;
  /** What the row holds, for a screen reader: "Destinations". */
  label: string;
  children: ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  useDragScroll(list);
  const [at, setAt] = useState({ scrolls: false, prev: false, next: false });
  /** Where the visitor has moved it to, in cards: at another width it opens there. */
  const place = useRef(0);

  // Its look as a rail can move the cards: the row is put back to its place.
  useLayoutEffect(() => {
    const el = list.current;
    if (el && at.scrolls) el.scrollTo({ left: place.current * stepOf(el), behavior: 'instant' });
  }, [at.scrolls]);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let scrolls = false;
    let width = 0;
    const read = () => {
      const max = el.scrollWidth - el.clientWidth;
      const prev = scrolls && el.scrollLeft > 4;
      const next = scrolls && el.scrollLeft < max - 4;
      setAt((was) =>
        was.scrolls === scrolls && was.prev === prev && was.next === next
          ? was
          : { scrolls, prev, next },
      );
    };
    // At a width not measured yet, the browser has moved the row, not the visitor.
    const moved = () => {
      if (scrolls && el.clientWidth === width) place.current = el.scrollLeft / stepOf(el);
      read();
    };
    // Its look as a rail (`wk-scrolls`) makes the row wider than its place, so
    // it is measured without: when a window grows or a phone is turned, cards
    // that fit side by side stand still again, and cards that no longer fit
    // open at the one the row was left at.
    const measure = () => {
      const rail = el.classList.contains('wk-scrolls');
      el.classList.remove('wk-scrolls');
      scrolls = el.scrollWidth - el.clientWidth > 4;
      if (rail) el.classList.add('wk-scrolls');
      if (scrolls) el.scrollTo({ left: place.current * stepOf(el), behavior: 'instant' });
      width = el.clientWidth;
      read();
    };
    // The row may have been swiped before this ran: it stays at that card.
    place.current = el.scrollLeft / stepOf(el);
    measure();
    el.addEventListener('scroll', moved, { passive: true });
    const sized = new ResizeObserver(measure);
    sized.observe(el);

    // The browser leaves a card the keyboard reaches where it is if part of
    // it is on show, its focus ring cut at the edge: bring it to the margin.
    // Only for the keyboard: a click must not move the card from under it.
    const reveal = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      let item: HTMLElement | null = target;
      while (item && item.parentElement !== el) item = item.parentElement;
      if (!item || !target.matches(':focus-visible')) return;
      const box = el.getBoundingClientRect();
      const at = item.getBoundingClientRect();
      const style = getComputedStyle(el);
      const padL = parseFloat(style.scrollPaddingLeft) || 0;
      const padR = parseFloat(style.scrollPaddingRight) || 0;
      if (at.left >= box.left + padL - 1 && at.right <= box.right - padR + 1) return;
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({
        left: el.scrollLeft + at.left - box.left - padL,
        behavior: still ? 'auto' : 'smooth',
      });
    };
    el.addEventListener('focusin', reveal);
    return () => {
      el.removeEventListener('scroll', moved);
      el.removeEventListener('focusin', reveal);
      sized.disconnect();
    };
  }, []);

  /** One card and the gap after it. */
  const move = (dir: 1 | -1) => {
    const el = list.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: still ? 'auto' : 'smooth' });
  };

  return (
    // `data-no-settle`: the site-wide slide-in stays off the rail, which has
    // its own entrance (it reaches a section's own children, as this box is
    // in the More section).
    <div className="wk-rail-box" data-no-settle>
      <ul
        ref={list}
        className={`${className} ${at.scrolls ? 'wk-scrolls' : ''}`.trim()}
        // A row that scrolls takes the focus, so the arrow keys move it.
        tabIndex={at.scrolls ? 0 : undefined}
        aria-label={at.scrolls ? label : undefined}
      >
        {children}
      </ul>
      {at.scrolls && (
        // `data-fab-clear`: "Connect with our team" steps aside for these.
        <div className="wk-rail-nav" data-fab-clear>
          <button
            type="button"
            aria-label="Previous"
            aria-disabled={!at.prev}
            onClick={() => move(-1)}
          >
            <Chevron dir="left" />
          </button>
          <button type="button" aria-label="Next" aria-disabled={!at.next} onClick={() => move(1)}>
            <Chevron dir="right" />
          </button>
        </div>
      )}
    </div>
  );
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      <path d={dir === 'left' ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} />
    </svg>
  );
}
