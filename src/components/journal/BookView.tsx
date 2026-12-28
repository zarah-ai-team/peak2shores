'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { useSwipe, useWheelStep } from '@/components/ui/useDrag';
import { PhonePage, Spread } from './BookPages';
import { JImage, PhotosWanted } from './JImage';
import { onePress } from './onePress';
import { bookName, hasContent, pageName, type JournalBook } from './types';

/** One page to a screen below this (the concept's open book set its words at
    4-8px on a phone), and on a screen too short for the double page. */
const PHONE_QUERY = '(max-width: 899px), (max-height: 579px)';

/** Where a reader left the book, kept with its entry in the history and not in
    the address: who follows a journey from the last page and comes Back, or
    loads the page again, finds the book open there. A book opened on the shelf
    or by a link has none, and starts closed. */
const LEFT_AT = 'journalPage';

function pageLeftAt(n: number): number | null {
  const at: unknown = window.history.state?.[LEFT_AT];
  return typeof at === 'number' && at >= 0 && at < n ? at : null;
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (on) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', on);
      return () => mq.removeEventListener('change', on);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Where each page stands in the open book: the current one flat in front, its
    neighbours turned away to either side (the concept's geometry, in the
    book's container units). */
function spreadStyle(d: number, open: boolean): CSSProperties {
  const ad = Math.abs(d);
  const sg = Math.sign(d);
  if (!open) return { transform: 'translateZ(-30cqw) scale(.42)', opacity: 0, zIndex: 30 - ad };
  let transform = 'translateX(0) translateZ(0) rotateY(0deg)';
  let opacity = 1;
  if (ad === 1) transform = `translateX(${sg * 47}cqw) translateZ(-16cqw) rotateY(${-sg * 66}deg)`;
  else if (ad === 2)
    transform = `translateX(${sg * 52}cqw) translateZ(-26cqw) rotateY(${-sg * 70}deg)`;
  else if (ad > 2) {
    transform = `translateX(${sg * 55}cqw) translateZ(-36cqw) rotateY(${-sg * 72}deg)`;
    opacity = 0;
  }
  return { transform, opacity, zIndex: 30 - ad };
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

/**
 * The book's stage: a sideways swipe or a drag with the mouse turns a page,
 * and so does a sideways stroke on a trackpad, one page per stroke. Its own
 * component, so the phone's stage and the desktop's each take the gestures
 * when they are the one on screen.
 */
function Stage({
  onStep,
  stageRef,
  className,
  label,
  children,
}: {
  onStep: (dir: 1 | -1) => void;
  stageRef: RefObject<HTMLDivElement | null>;
  className: string;
  label: string;
  children: ReactNode;
}) {
  const own = useRef<HTMLDivElement>(null);
  useSwipe(own, onStep, { fromControls: true });
  useWheelStep(own, onStep);
  return (
    <div
      ref={(el) => {
        own.current = el;
        stageRef.current = el;
      }}
      className={className}
      tabIndex={-1}
      role="group"
      aria-roledescription="book"
      aria-label={label}
    >
      {children}
    </div>
  );
}

/**
 * An open travel book (point C9, the client's list of 21 December 2026). It
 * arrives closed, on its cover; the cover swings open like a door and the
 * pages come forward as a row of double pages, the current one flat in front.
 * The arrows, a click on a page to either side, a sideways swipe or drag, the
 * trackpad, or the arrow keys turn them; Home and End go to the first and last;
 * Escape goes back to the shelf. "Next" on the last page closes the book.
 * On a phone, one page to a screen.
 */
export function BookView({ book, onBack }: { book: JournalBook; onBack: () => void }) {
  const phone = useMedia(PHONE_QUERY);
  // Only the pages with something on them: the count and the names follow.
  const pages = useMemo(() => book.pages.filter(hasContent), [book.pages]);
  const n = pages.length;
  const [leftAt] = useState(() => pageLeftAt(n));
  const [open, setOpen] = useState(leftAt !== null);
  const [s, setS] = useState(leftAt ?? 0);
  const [playing, setPlaying] = useState(false);
  /** Pages whose photographs have been asked for: the cover's first pages, then
      each page as it comes within two of the one in front. */
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1, 2, s]));
  /** On a phone: the page beside which the photographs are fetched ahead. */
  const [rested, setRested] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const name = bookName(book.title);

  // The reader arrives at the book's title, so the keys work at once.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  // And returns to it when the window changes between one page and the double
  // page: the stage that had the focus is gone.
  useEffect(() => {
    if (document.activeElement === document.body) titleRef.current?.focus({ preventScroll: true });
  }, [phone]);

  // Once a page has rested a moment it is noted (a key held down turns many a
  // second, and Safari takes only so many changes to the history), and the
  // photographs beside it are fetched.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const entry = { ...window.history.state, [LEFT_AT]: open ? s : null };
      window.history.replaceState(entry, '');
      setRested(s);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [open, s]);

  /* On a phone a page is as tall as its photographs and words, and the arrows
     stand at its foot: a turned page starts at its head, not wherever the last
     one was left. Where the book's name still stands clear of the header, the
     page is on the screen from its head already and nothing moves. */
  const turned = useRef(false);
  useLayoutEffect(() => {
    if (!turned.current) {
      turned.current = true;
      return;
    }
    const stage = stageRef.current;
    const title = titleRef.current;
    if (!phone || !stage || !title) return;
    // The header's foot: the page's own offset, less the 1.5rem of air in it (globals.css).
    const page = getComputedStyle(document.documentElement);
    const header = (parseFloat(page.scrollPaddingTop) || 0) - 1.5 * parseFloat(page.fontSize);
    if (title.getBoundingClientRect().top < header)
      stage.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [s, open, phone]);

  useEffect(() => {
    setSeen((prev) => {
      const want = [s - 2, s - 1, s, s + 1, s + 2].filter((i) => i >= 0 && i < n);
      if (want.every((i) => prev.has(i))) return prev;
      const next = new Set(prev);
      want.forEach((i) => next.add(i));
      return next;
    });
  }, [s, n]);

  const announce = useCallback(
    (i: number) => setSay(`Page ${i + 1} of ${n}: ${pageName(pages[i])}`),
    [n, pages],
  );

  /** Focus leaves a part of the book that is about to go inert, to be removed,
      or to be disabled ("Previous page" on the first page), so the keys keep
      working in the book. */
  const keepFocus = useCallback((to: () => HTMLElement | null) => {
    const active = document.activeElement;
    if (active && active !== document.body && rootRef.current?.contains(active)) {
      requestAnimationFrame(() => {
        if (
          active.closest('[inert]') ||
          !active.isConnected ||
          (active instanceof HTMLButtonElement && active.disabled)
        )
          to()?.focus({ preventScroll: true });
      });
    }
  }, []);

  /** "Play the film": its button goes, so the focus moves to the book. */
  const play = useCallback(() => {
    setPlaying(true);
    keepFocus(() => stageRef.current);
  }, [keepFocus]);

  const openBook = useCallback(() => {
    setOpen(true);
    setS(0);
    setPlaying(false);
    announce(0);
    keepFocus(() => stageRef.current);
  }, [announce, keepFocus]);

  const closeCover = useCallback(() => {
    setOpen(false);
    setS(0);
    setPlaying(false);
    setSay(`${book.title}, closed`);
    keepFocus(() => coverRef.current);
  }, [book.title, keepFocus]);

  const go = useCallback(
    (i: number) => {
      const to = Math.max(0, Math.min(n - 1, i));
      setS(to);
      setPlaying(false);
      announce(to);
      keepFocus(() => stageRef.current);
    },
    [n, announce, keepFocus],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      if (!open) {
        if (dir > 0) openBook();
        return;
      }
      if (dir > 0) {
        if (s === n - 1) closeCover();
        else go(s + 1);
      } else if (s > 0) go(s - 1);
    },
    [open, s, n, openBook, closeCover, go],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t.tagName === 'VIDEO' || t.tagName === 'INPUT') return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      onBack();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Home' && open) {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      if (!open) setOpen(true);
      go(n - 1);
    }
  };

  const controls = (
    // `data-fab-clear`: "Connect with our team" steps aside for the arrows.
    <div className="jb-ctl" data-fab-clear>
      {open && (
        <div className="jb-ctl-pages">
          <button
            type="button"
            className="circ"
            onClick={() => step(-1)}
            disabled={s === 0}
            aria-label="Previous page"
          >
            <Chevron dir="left" />
          </button>
          <p className="jb-ctl-name">
            <span>{pageName(pages[s])}</span>
            <span className="jb-ctl-count">
              {s + 1} of {n}
            </span>
          </p>
          <button
            type="button"
            className="circ"
            onClick={() => step(1)}
            aria-label={s === n - 1 ? 'Close the book' : 'Next page'}
          >
            <Chevron dir="right" />
          </button>
        </div>
      )}
      <div className="jb-ctl-row">
        {/* The visible words open the accessible name (voice control: "click
            Open the book"); the book's name follows for a screen reader. */}
        <button
          type="button"
          className="btn btn-ink"
          onClick={onePress(open ? closeCover : openBook)}
        >
          {open ? 'Close the book' : 'Open the book'}
          <span className="sr-only">: {book.title}</span>
        </button>
        <button type="button" className="btn jb-btn-line" onClick={onePress(onBack)}>
          <span aria-hidden>←</span> Back to the shelf
        </button>
      </div>
      {!open && <p className="jb-hint">Or tap the cover</p>}
    </div>
  );

  const cover = (
    <button
      ref={coverRef}
      type="button"
      className="jb-cover"
      onClick={onePress(openBook)}
      aria-label={`Open ${name}`}
      inert={open}
      data-open={open || undefined}
    >
      <JImage img={book.cover} sizes="(max-width: 899px) 80vw, 460px" priority />
      <span className="jb-cover-t" aria-hidden>
        <span className="jb-cover-k">Marc’s travel books</span>
        <span className="jb-cover-n">{book.title}</span>
      </span>
    </button>
  );

  return (
    // `tabIndex`: Safari gives no focus to a pressed button but to what holds
    // it, and the keys are heard from there.
    <div
      ref={rootRef}
      className={`jb-book${phone ? ' jb-book-ph' : ''}`}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      data-page-keys
      data-no-settle
    >
      <div className="jb-book-head">
        <h1 ref={titleRef} tabIndex={-1} className="jb-book-title">
          {book.title}
        </h1>
        <p className="jb-book-line">{book.line}</p>
      </div>
      <p className="sr-only" aria-live="polite">
        {say}
      </p>

      {phone ? (
        <>
          <Stage onStep={step} stageRef={stageRef} className="jb-ph-stage" label={book.title}>
            {open ? (
              <PhotosWanted value="now">
                <div key={s} className="jb-ph-turn">
                  <PhonePage page={pages[s]} playing={playing} onPlay={play} />
                </div>
              </PhotosWanted>
            ) : (
              <div className="jb-ph-cover">{cover}</div>
            )}
          </Stage>
          {/* The page and those beside it, unseen: a turned page has its
              photographs at once. */}
          {rested !== null && (
            <PhotosWanted value="ahead">
              <div hidden inert>
                {[rested - 1, rested, rested + 1].map(
                  (i) =>
                    pages[i] && <PhonePage key={i} page={pages[i]} playing={false} onPlay={play} />,
                )}
              </div>
            </PhotosWanted>
          )}
        </>
      ) : (
        <div className="jb-bk">
          <Stage onStep={step} stageRef={stageRef} className="jb-stage" label={book.title}>
            {pages.map((page, i) => {
              const d = i - s;
              const ad = Math.abs(d);
              const current = open && d === 0;
              const reachable = open && ad > 0 && ad < 3;
              return (
                <div
                  key={i}
                  className="jb-spw"
                  style={{
                    ...spreadStyle(d, open),
                    pointerEvents: open && ad < 3 ? 'auto' : 'none',
                  }}
                >
                  <div
                    className="jb-spi"
                    inert={!current}
                    role="group"
                    aria-roledescription="page"
                    aria-label={`${i + 1} of ${n}, ${pageName(page)}`}
                  >
                    {seen.has(i) ? (
                      <Spread
                        page={page}
                        playing={playing && current}
                        onPlay={play}
                        eager={i === 0}
                      />
                    ) : (
                      <div className="jb-sp" />
                    )}
                  </div>
                  {reachable && (
                    // A mouse can bring a page beside the open one forward;
                    // the keys and the arrows do the same for everyone.
                    <button
                      type="button"
                      className="jb-hit"
                      tabIndex={-1}
                      aria-hidden
                      onClick={() => go(i)}
                    />
                  )}
                </div>
              );
            })}
            {cover}
          </Stage>
        </div>
      )}
      {controls}
    </div>
  );
}
