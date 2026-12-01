'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';

/**
 * The rest of a day's text, under "Read more" (JourneyDays): the owner's
 * brief of 30 November 2026 asks that the itinerary not show everything at
 * once. A day opens with its first lines whole; the button opens the rest in
 * place, and closes it again. Every word is in the page from the start, for
 * search engines and screen readers alike (as the overview's IntroMore); the
 * button only changes what is drawn.
 */
export function DayFold({ paras, day }: { paras: string[]; day: number }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const id = useId();

  /* Closed again from far down a long day, the button would be left above
     the screen (or under the map that rides at the top of a phone's): it is
     brought back into view, where the reader was. */
  useLayoutEffect(() => {
    if (open || !closing.current) return;
    closing.current = false;
    const b = button.current;
    if (!b) return;
    if (b.getBoundingClientRect().top < window.innerHeight * 0.3)
      b.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [open]);

  return (
    <>
      <div id={id} className="jr-dmore" data-open={open ? '' : undefined}>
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
        onClick={() => {
          if (open) closing.current = true;
          setOpen(!open);
        }}
      >
        <span>
          {open ? 'Show less' : 'Read more'}
          <span className="sr-only"> of day {day}</span>
        </span>
        <svg viewBox="0 0 24 24" aria-hidden focusable="false">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </>
  );
}
