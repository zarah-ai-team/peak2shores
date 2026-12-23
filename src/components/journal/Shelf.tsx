'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { FabMark } from '@/components/ui/FabMark';
import { useSwipe } from '@/components/ui/useDrag';
import { JImage } from './JImage';
import { journalBooks } from './books';
import { bookName } from './types';

/** Where a book stands on the shelf, `d` places from the one in front: the
    concept's fan, the books either side turned toward the middle, three each
    way in sight. */
function bookStyle(d: number): CSSProperties {
  const ad = Math.abs(d);
  const sg = Math.sign(d);
  const x = d === 0 ? 0 : sg * (150 + ad * 120);
  const z = d === 0 ? 60 : -80 - ad * 30;
  const r = d === 0 ? 0 : d < 0 ? 42 : -42;
  return {
    transform: `translateX(${x}px) translateZ(${z}px) rotateY(${r}deg)`,
    opacity: ad > 3 ? 0 : 1,
    zIndex: 20 - ad,
    filter: d === 0 ? 'saturate(1)' : 'saturate(.8)',
  };
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

/**
 * The shelf of Marc's travel books (point C9, the client's list of 21
 * December 2026): the illustrated covers fanned out in 3D, one in front. A
 * click on a book at the side brings it to the front; on the one in front, it
 * opens. The arrows, a sideways swipe or mouse drag, a sideways trackpad
 * stroke, or the arrow keys (with the shelf focused) move along it; Enter
 * opens the book in front.
 */
export function Shelf({
  active,
  setActive,
  onOpen,
}: {
  active: number;
  setActive: (i: number) => void;
  onOpen: (i: number) => void;
}) {
  const n = journalBooks.length;
  const fanRef = useRef<HTMLDivElement>(null);
  const [say, setSay] = useState('');
  const moved = useRef(false);
  const keyed = useRef(false);
  const latest = useRef({ active, setActive });
  latest.current = { active, setActive };

  const move = (to: number) => {
    const i = ((to % n) + n) % n;
    moved.current = true;
    setActive(i);
  };

  // The book now in front is announced, and keeps the focus when the keys moved it.
  useEffect(() => {
    if (!moved.current) return;
    setSay(`${journalBooks[active].title}, book ${active + 1} of ${n}`);
    if (keyed.current) {
      keyed.current = false;
      fanRef.current
        ?.querySelector<HTMLButtonElement>(`[data-book="${active}"]`)
        ?.focus({ preventScroll: true });
    }
  }, [active, n]);

  useSwipe(fanRef, (dir) => move(latest.current.active + dir), { fromControls: true });

  // A sideways trackpad stroke moves one book (the concept's pacing: the
  // deltas add up, a step at 30px, at most one every 420ms).
  useEffect(() => {
    const el = fanRef.current;
    if (!el) return;
    const w = { acc: 0, last: 0, step: 0 };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = Date.now();
      if (now - w.last > 220) w.acc = 0;
      w.last = now;
      w.acc += e.deltaX;
      if (now - w.step < 420 || Math.abs(w.acc) < 30) return;
      w.step = now;
      const dir = w.acc > 0 ? 1 : -1;
      w.acc = 0;
      const { active: a, setActive: set } = latest.current;
      moved.current = true;
      set((((a + dir) % n) + n) % n);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [n]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const to =
      e.key === 'ArrowRight'
        ? active + 1
        : e.key === 'ArrowLeft'
          ? active - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null;
    if (to === null) return;
    e.preventDefault();
    keyed.current = true;
    move(to);
  };

  const current = journalBooks[active];

  return (
    <section className="jb-shelf" aria-labelledby="jb-shelf-title">
      <h2 id="jb-shelf-title" className="sr-only">
        The books
      </h2>
      <div
        ref={fanRef}
        className="jb-fan"
        role="group"
        aria-roledescription="shelf"
        aria-label="Marc’s travel books"
        onKeyDown={onKeyDown}
        data-no-settle
      >
        {journalBooks.map((b, i) => {
          const d = i - active;
          return (
            <button
              key={b.slug}
              type="button"
              data-book={i}
              className="jb-sbook"
              style={bookStyle(d)}
              tabIndex={d === 0 ? 0 : -1}
              inert={Math.abs(d) > 3}
              aria-label={d === 0 ? `Open ${bookName(b.title)}` : `Show ${bookName(b.title)}`}
              onClick={() => (d === 0 ? onOpen(i) : move(i))}
            >
              <JImage img={{ ...b.cover, alt: '' }} sizes="270px" priority={Math.abs(d) <= 1} />
              <span className="jb-sbook-t" aria-hidden>
                <span className="jb-sbook-k">Marc’s travel books</span>
                <span className={`jb-sbook-n${b.title.length > 11 ? ' jb-sbook-n-long' : ''}`}>
                  {b.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {say}
      </p>

      {/* `FabMark`: on a phone "Connect with our team" steps aside for the
          arrows and the button. */}
      <div className="jb-shelf-nav relative" data-no-settle>
        <button
          type="button"
          className="circ"
          onClick={() => move(active - 1)}
          aria-label="Previous book"
        >
          <Chevron dir="left" />
        </button>
        <div className="jb-shelf-now">
          <p className="jb-shelf-title">{current.title}</p>
          <p className="jb-shelf-line">{current.line}</p>
        </div>
        <button
          type="button"
          className="circ"
          onClick={() => move(active + 1)}
          aria-label="Next book"
        >
          <Chevron dir="right" />
        </button>
        <FabMark />
      </div>
      <div className="jb-shelf-open relative" data-no-settle>
        {/* The visible words open the accessible name (voice control: "click
            Open the book"); the book's name follows for a screen reader. */}
        <button type="button" className="btn btn-ink" onClick={() => onOpen(active)}>
          Open the book<span className="sr-only">: {current.title}</span>
        </button>
        <p className="jb-hint">Tap the cover or swipe to browse</p>
        <FabMark />
      </div>
    </section>
  );
}
