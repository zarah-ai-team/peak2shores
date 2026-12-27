'use client';

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';

/**
 * A row that slides sideways where the screen is too narrow for it (a phone)
 * and stands still where it is not: a named region that takes the keyboard's
 * focus while it slides, so the arrow keys move it in every browser, and is
 * no stop for the Tab key where there is nothing to move, or where the row
 * runs by itself and only a phone may move it (Our Story's strip of guests).
 * A link on a card reached with the Tab key brings its card to the row's
 * start; a tap moves nothing.
 */
export function SlideRow({
  className,
  label,
  children,
  ...rest
}: {
  className: string;
  /** What the row holds, for a screen reader: "Signature Experiences". */
  label: string;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>) {
  const row = useRef<HTMLDivElement>(null);
  const [slides, setSlides] = useState(true);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const sized = new ResizeObserver(() =>
      setSlides(el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== 'hidden'),
    );
    sized.observe(el);
    return () => sized.disconnect();
  }, []);
  return (
    <div
      {...rest}
      ref={row}
      className={className}
      role="region"
      aria-label={label}
      tabIndex={slides ? 0 : undefined}
      onFocus={({ target, currentTarget }) => {
        if (target === currentTarget || !target.matches(':focus-visible')) return;
        target.closest('li')?.scrollIntoView({ block: 'nearest', inline: 'start' });
      }}
    >
      {children}
    </div>
  );
}
