'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { ways } from '@/lib/data/home';
import { Chevron, forScreen } from './HomeMedia';
import { useDragScroll } from '@/components/ui/useDrag';
import { useRailStep, useSidewaysTouch } from '@/components/ui/useRailStep';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * 03 — Experiences (the ways to travel): six upright tiles on a rail that scrolls sideways,
 * group journeys first as "our signature". A tile's film plays only while the
 * pointer (or focus) is on it; its line opens beneath the name. Every tile is
 * the same size; the signature one is marked by its badge and blue name.
 *
 * A touch screen has no hover, so there the tile that is mostly on screen
 * plays instead, as it is swiped into view, and every line shows. On a phone
 * the line stands under the photograph, not on it (home.css; the user's
 * choice of 22 December 2026, for phones only).
 *
 * While the section is on screen the rail moves on by itself, one tile every
 * few seconds, playing the film of the tile it lands on, and starts over at the
 * end. Pointing at the rail pauses it; using the arrows or swiping stops it.
 * Not on a phone: there the edge of the next tile already says that the row
 * goes on, each tile's line takes longer to read than the rail waited, and
 * nothing on its screen could stop it (WCAG 2.2.2).
 *
 * The arrows, and the rail moving by itself, step through all six tiles
 * (ui/useRailStep): on a wide screen the last tiles are all on screen before
 * the rail can scroll further, and there a step moves on to the next tile,
 * which opens its line as one being pointed at does, and the count and the
 * bar go with it to the sixth; the next step starts over at the first. On a
 * touch screen every line is already open, so the tile the arrows come to is
 * ringed instead (home.css), and the rail moving by itself starts over as
 * soon as it reaches its end, as it did before: there it marks no tile. The
 * count is read out after an arrow is pressed, not while the rail moves by
 * itself.
 */
const AUTO_MS = 5000;

/** A phone, held upright or sideways: its tiles are the ones of home.css, moved by the finger. */
const PHONE =
  '(max-width: 599.98px) and (hover: none), (orientation: landscape) and (max-height: 500px) and (hover: none)';

/** Starts a tile's film, its cut chosen for the screen the first time it plays. */
const roll = (el: HTMLVideoElement, film?: string) => {
  if (film && !el.getAttribute('src')) el.src = forScreen(film);
  el.play().catch(() => {});
};

export function WaysToTravel() {
  const rail = useRef<HTMLDivElement>(null);
  useDragScroll(rail);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const { current, go, next, prev } = useRailStep(rail);
  const [inView, setInView] = useState(-1);
  // The arrows have been used: from then on the tile they stand at is open,
  // on any screen, until a finger swipes the rail sideways again.
  const [steered, setSteered] = useState(false);
  const swipe = useSidewaysTouch(useCallback(() => setSteered(false), []));
  const steering = useRef(false);
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused || !onScreen || reduced) return;
    if (window.matchMedia(PHONE).matches) return;
    const id = window.setInterval(() => {
      const el = rail.current;
      const end = el && el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      if (end && window.matchMedia('(hover: none)').matches) go(0);
      else next();
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [auto, paused, onScreen, reduced, go, next]);

  /* The tile the rail stands at plays: once the arrows have been used, on
     any screen; before that, on a pointer device while the rail moves by
     itself. */
  useEffect(() => {
    steering.current = steered;
    if (!onScreen) return;
    if (steered) {
      setInView(current);
      return;
    }
    if (!auto || reduced || window.matchMedia('(hover: none)').matches) return;
    setInView(current);
  }, [auto, current, onScreen, reduced, steered]);

  useEffect(() => {
    const el = rail.current;
    if (!el || reduced || !window.matchMedia('(hover: none)').matches) return;
    const tiles = [...el.querySelectorAll<HTMLElement>('.wt')];
    const shown = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          shown.set(tiles.indexOf(entry.target as HTMLElement), entry.intersectionRatio);
        // While the arrows lead, the tile they stand at stays open.
        if (steering.current) return;
        let best = -1;
        let ratio = 0.6;
        shown.forEach((r, i) => {
          if (r >= ratio) [best, ratio] = [i, r];
        });
        setInView(best);
      },
      { threshold: [0, 0.6, 0.8, 1] },
    );
    tiles.forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    films.current.forEach((film, i) => {
      if (!film) return;
      if (i === inView && !reduced) roll(film, ways[i].video);
      else film.pause();
    });
  }, [inView, reduced]);

  const play = (i: number) => {
    const el = films.current[i];
    if (el && !reduced) roll(el, ways[i].video);
  };
  const stop = (i: number) => films.current[i]?.pause();

  const shown = current + 1;
  const step = (move: () => void) => {
    setAuto(false);
    setSteered(true);
    move();
  };

  return (
    <section ref={section} className="hc-ways" id="ways" aria-labelledby="ways-title">
      <div className="head dk">
        <div>
          {/* "The Art of Travel" (2 Nov notes): the six ways to travel with us,
              in the line agreed with Marc (review of 23 Nov). No call to action
              up here; the floating button covers it. */}
          <h2 id="ways-title">The Art of Travel</h2>
          <p className="sub-h">Six ways to discover the world with Peaks2Shores.</p>
        </div>
      </div>

      <div
        ref={rail}
        data-rail
        className="rail"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          setAuto(false);
          swipe.onTouchStart(e);
        }}
        onTouchMove={swipe.onTouchMove}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setAuto(false)}
      >
        {ways.map((way, i) => (
          <Link
            key={way.title}
            href={way.href}
            className={`wt ${way.lead ? 'lead' : ''} ${i === inView ? 'playing' : ''} ${
              steered && i === current ? 'on' : ''
            }`}
            onMouseEnter={() => play(i)}
            onMouseLeave={() => i !== inView && stop(i)}
            onFocus={() => play(i)}
            onBlur={() => stop(i)}
          >
            <Image
              src={way.img}
              alt={way.alt}
              fill
              // A landscape photograph covers the upright tile by its height,
              // so on a phone or tablet it is drawn about 700px wide whatever
              // the tile's width (460px tall, 1.5 times as wide).
              sizes={
                way.wide ? '(max-width: 900px) 700px, 460px' : '(max-width: 900px) 80vw, 460px'
              }
              className="fill"
              style={way.pos ? { objectPosition: way.pos } : undefined}
            />
            {way.video && (
              <video
                ref={(el) => {
                  films.current[i] = el;
                }}
                // No poster: the still beneath is the same frame. The source is
                // set when the film first plays, cut for the screen.
                className="fill"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                tabIndex={-1}
              />
            )}
            <span className="ws" />
            <span className="wn">{pad(i + 1)}</span>
            {way.lead ? (
              <span className="badge">Our signature</span>
            ) : (
              way.video && (
                <span className="wplay" aria-hidden>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              )
            )}
            <span className="wb">
              <h3>{way.title}</h3>
              <span className="wl">{way.line}</span>
              <span className="more">Explore</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="wfoot dk">
        <div className="wnav">
          <button type="button" className="circ" aria-label="Previous" onClick={() => step(prev)}>
            <Chevron dir="left" />
          </button>
          <button type="button" className="circ" aria-label="Next" onClick={() => step(next)}>
            <Chevron dir="right" />
          </button>
          <span className="count" aria-live={steered ? 'polite' : 'off'} aria-atomic="true">
            {pad(shown)} / {pad(ways.length)}
          </span>
        </div>
        <div className="prog" aria-hidden>
          <i style={{ width: `${Math.round((shown / ways.length) * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
