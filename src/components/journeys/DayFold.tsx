'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { keepPlace } from '@/lib/keepPlace';

/**
 * The rest of a day's text, under "Read more" (JourneyDays): the owner's
 * brief of 30 November 2026 asks that the itinerary not show everything at
 * once. A day opens with its first lines whole; the button opens the rest in
 * place, and closes it again. Every word is in the page from the start, for
 * search engines; while folded, the rest is out of reach of screen readers
 * and the keyboard too (`inert`), as the overview's IntroMore, so that
 * "collapsed" is true for them as well.
 */
export function DayFold({ paras, day }: { paras: string[]; day: number }) {
  const [open, setOpen] = useState(false);
  /* Closing folds the rest away at once (`data-snap`), so the page can move
     by what it lost in the same frame; opening glides. `pressed` is where
     the button was when "Show less" was pressed. */
  const [snap, setSnap] = useState(false);
  const pressed = useRef<number | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  /* Closed again from far down a long day, the button would rise by
     everything folded away, off the top of the screen or under the map that
     rides at the top of a phone's: the page moves by as much, so it stays
     where it was pressed, with the reader. */
  useLayoutEffect(() => {
    const at = pressed.current;
    if (open || at === null) return;
    pressed.current = null;
    const b = button.current;
    if (b) keepPlace(b.getBoundingClientRect().top - at);
    // The next opening glides again.
    const t = window.setTimeout(() => setSnap(false), 50);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <>
      <div
        id={id}
        className="jr-dmore"
        data-open={open ? '' : undefined}
        data-snap={snap ? '' : undefined}
        inert={!open}
      >
        <div>
          {paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <button
        ref={button}
        type="button"
        className="jr-dtog"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          if (open) {
            pressed.current = e.currentTarget.getBoundingClientRect().top;
            setSnap(true);
          }
          setOpen(!open);
        }}
      >
        {/* What shows: the words and the chevron on their underline (`.u`),
            inside a button a fingertip's 44px tall (itinerary.css). */}
        <span className="u">
          <span>
            {open ? 'Show less' : 'Read more'}
            <span className="sr-only"> of day {day}</span>
          </span>
          <svg viewBox="0 0 24 24" aria-hidden focusable="false">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
    </>
  );
}
