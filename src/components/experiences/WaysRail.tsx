'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Chevron } from '@/components/home/HomeMedia';
import { useDragScroll } from '@/components/ui/useDrag';
import { useRailStep, useSidewaysTouch } from '@/components/ui/useRailStep';

export type WayCard = {
  slug: string;
  title: string;
  body: string;
  img: string;
  /** The photograph's `sizes` in its tile (coverSizes). */
  sizes: string;
  pos?: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The ways to travel on the Experiences page as one row of upright tiles that
 * slides sideways (the user's choice of 11 December 2026, in place of the grid
 * of three), as the homepage's Art of Travel does: a finger or a mouse drags
 * it, the arrows step through every tile (ui/useRailStep), and the count and
 * the bar below follow. Where the last tiles are already on screen, a step
 * still moves on and the one it comes to is marked.
 * Below 901px, as on the homepage, a finger is the way through and the
 * arrows and the count give way to the bar alone; on a phone, as there, the
 * photograph stands clear and the words under it (art.css).
 */
export function WaysRail({ items }: { items: WayCard[] }) {
  const list = useRef<HTMLUListElement>(null);
  useDragScroll(list);
  const { current, next, prev } = useRailStep(list);
  // The arrows have been used: from then on the one they stand at is marked,
  // until a finger or a sideways wheel moves the row again.
  const [steered, setSteered] = useState(false);
  const swipe = useSidewaysTouch(useCallback(() => setSteered(false), []));
  const shown = current + 1;

  return (
    <>
      <ul
        ref={list}
        id="xa-wlist"
        className="xa-wlist"
        data-no-settle
        {...swipe}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setSteered(false)}
      >
        {items.map((w, i) => (
          <li key={w.slug} className={steered && i === current ? 'on' : undefined}>
            <Link
              href={`/experiences/${w.slug}`}
              className="xa-way"
              // A card partly in view is not scrolled to by the browser when the
              // Tab key reaches it: the row brings the whole of it in, to its
              // start, where the row's own snapping lets it rest.
              onFocus={(e) => {
                const card = e.currentTarget;
                if (!list.current || !card.matches(':focus-visible')) return;
                const { left, right } = card.getBoundingClientRect();
                const row = list.current.getBoundingClientRect();
                if (left < row.left || right > row.right)
                  card.scrollIntoView({ block: 'nearest', inline: 'start' });
              }}
            >
              <span className="pic">
                <Image
                  src={w.img}
                  // The link's own words name it; the photograph is its mood.
                  alt=""
                  fill
                  sizes={w.sizes}
                  className="fill photo-grade"
                  style={w.pos ? { objectPosition: w.pos } : undefined}
                />
              </span>
              <span className="w">
                <span className="t">{w.title}</span>
                <span className="f">{w.body}</span>
                <span className="go" aria-hidden>
                  Discover <span>→</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="xa-wfoot dk" data-no-settle>
        <div className="xa-wnav">
          <button
            type="button"
            className="circ"
            aria-label="Previous"
            aria-controls="xa-wlist"
            onClick={() => {
              setSteered(true);
              prev();
            }}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            className="circ"
            aria-label="Next"
            aria-controls="xa-wlist"
            onClick={() => {
              setSteered(true);
              next();
            }}
          >
            <Chevron dir="right" />
          </button>
          {/* Read out as it changes: on a wide screen a press may only mark
              one that is already in view. */}
          <span className="count" aria-live="polite" aria-atomic="true">
            {pad(shown)} / {pad(items.length)}
          </span>
        </div>
        <div className="prog" aria-hidden>
          <i style={{ width: `${Math.round((shown / items.length) * 100)}%` }} />
        </div>
      </div>
    </>
  );
}
