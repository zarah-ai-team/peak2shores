'use client';

import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react';
import { useDragScroll } from '@/components/ui/useDrag';
import { JImage } from './JImage';
import { journalLetters } from './books';

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

/**
 * Letters: Marc's longer reads, as a row of tickets (point C9, the client's
 * list of 21 December 2026). Touch, trackpad and the keys scroll the row
 * natively, a mouse can drag it, and the arrows move it one ticket at a time.
 *
 * No letter is written yet, so a ticket links nowhere and its stub says
 * "In preparation" (the journal's own word for a piece not yet out) where the
 * concept had "Read the letter" and a placeholder date.
 */
export function JournalLetters() {
  const track = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  useDragScroll(track);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  // Measured when the row scrolls or its own size changes, which includes
  // coming back into view when a book closes. A hidden row (a book open over
  // the page) measures nothing, and is left alone, so its arrows are not
  // both disabled by it.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const run = () => {
      if (el.clientWidth > 0) measure();
    };
    run();
    el.addEventListener('scroll', run, { passive: true });
    const ro = new ResizeObserver(run);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', run);
      ro.disconnect();
    };
  }, [measure]);

  /** The arrow that last had the focus, until the focus moves on to something
      else: a browser may already have dropped the focus of a button that was
      disabled before the effect below reads it. */
  const lastArrow = useRef<HTMLButtonElement | null>(null);
  const arrowFocus = {
    onFocus: (e: FocusEvent<HTMLButtonElement>) => {
      lastArrow.current = e.currentTarget;
    },
    onBlur: (e: FocusEvent<HTMLButtonElement>) => {
      if (e.relatedTarget) lastArrow.current = null;
    },
  };

  // An arrow that has just reached the end of the row is disabled, and a
  // disabled button drops the focus: it moves to the other arrow, or to the
  // row itself when both are disabled, so the keys go on working.
  useEffect(() => {
    const active = document.activeElement;
    const from =
      active === prevRef.current || active === nextRef.current
        ? (active as HTMLButtonElement)
        : !active || active === document.body
          ? lastArrow.current
          : null;
    if (!from?.disabled) return;
    const other = from === prevRef.current ? nextRef.current : prevRef.current;
    (other && !other.disabled ? other : track.current)?.focus({ preventScroll: true });
  }, [atStart, atEnd]);

  const by = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>('.jb-tkw');
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 24;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <section className="jb-letters" aria-labelledby="jb-letters-title">
      <div className="jb-sec-head">
        <p className="lab jb-lab">Letters</p>
        <h2 id="jb-letters-title" className="jb-h2">
          Longer reads from Marc.
        </h2>
      </div>
      <div className="jb-lwrap">
        <div
          ref={track}
          className="jb-ltrack"
          role="region"
          aria-label="Letters from Marc"
          tabIndex={0}
        >
          {journalLetters.map((l) => (
            <article key={l.n} className="jb-tkw">
              <div className="jb-tk">
                <div className="jb-tk-img">
                  <JImage img={l.img} sizes="(max-width: 640px) 33vw, 240px" />
                </div>
                <div className="jb-tk-main">
                  <p className="jb-tk-lbl">Letter from Marc</p>
                  <h3 className="jb-tk-title">{l.title}</h3>
                  <p className="jb-tk-foot">
                    <span>{l.place}</span>
                    <span className="jb-tk-no">{l.n}</span>
                  </p>
                </div>
                <div className="jb-tk-stub">
                  <span>In preparation</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="jb-larrows">
          <button
            ref={prevRef}
            {...arrowFocus}
            type="button"
            className="circ"
            onClick={() => by(-1)}
            disabled={atStart}
            aria-label="Previous letters"
          >
            <Chevron dir="left" />
          </button>
          <button
            ref={nextRef}
            {...arrowFocus}
            type="button"
            className="circ"
            onClick={() => by(1)}
            disabled={atEnd}
            aria-label="More letters"
          >
            <Chevron dir="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
