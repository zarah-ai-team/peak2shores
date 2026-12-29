'use client';

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

/**
 * A row that slides sideways where the screen is too narrow for it (a phone)
 * and stands still where it is not: a named region that takes the keyboard's
 * focus while it slides, so the arrow keys move it in every browser, and is
 * no stop for the Tab key where there is nothing to move, or where the row
 * runs by itself and only a phone may move it (Our Story's strip of guests).
 * A link on a card (or in a table's column) reached with the Tab key brings it
 * to the row's start; a tap moves nothing. With `bar`, a line under the row fills card by
 * card as the row goes on, as under the homepage's ways to travel.
 */
export function SlideRow({
  className,
  label,
  bar,
  children,
  ...rest
}: {
  className: string;
  /** What the row holds, for a screen reader: "Signature Experiences". */
  label: string;
  /** The class of the bar under the row; none where it is left out. */
  bar?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>) {
  const row = useRef<HTMLDivElement>(null);
  const [slides, setSlides] = useState(true);
  // How much of the bar is filled; its stylesheet says so until the row moves.
  const [filled, setFilled] = useState<string>();
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const sized = new ResizeObserver(() =>
      setSlides(el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'hidden'),
    );
    sized.observe(el);
    return () => sized.disconnect();
  }, []);
  useEffect(() => {
    const el = row.current;
    if (!el || !bar) return;
    const read = () => {
      const cards = el.querySelectorAll('li').length;
      const end = el.scrollWidth - el.clientWidth;
      // Held within the row: Safari lets it be pulled past its ends.
      const along = end > 1 ? Math.min(1, Math.max(0, el.scrollLeft / end)) : 0;
      const shown = Math.round(along * (cards - 1)) + 1;
      setFilled(`${Math.round((shown / cards) * 100)}%`);
    };
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, [bar]);
  const track = (
    <div
      {...rest}
      ref={row}
      className={className}
      role="region"
      aria-label={label}
      tabIndex={slides ? 0 : undefined}
      onFocus={({ target, currentTarget }) => {
        if (target === currentTarget || !target.matches(':focus-visible')) return;
        target.closest('li, td')?.scrollIntoView({ block: 'nearest', inline: 'start' });
      }}
    >
      {children}
    </div>
  );
  if (!bar) return track;
  return (
    <>
      {track}
      <div className={bar} aria-hidden>
        <i style={filled ? { width: filled } : undefined} />
      </div>
    </>
  );
}
