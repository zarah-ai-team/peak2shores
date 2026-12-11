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
  img?: string;
  pos?: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The ways to travel on the Experiences page as one row of cards that slides
 * sideways (the user's choice of 11 December 2026, in place of the grid of
 * three), as the homepage's Art of Travel does: a finger or a mouse drags
 * it, the arrows step through every card (ui/useRailStep), and the count and
 * the bar below follow. Where the last cards are already on screen, a step
 * still moves on and the card it comes to lifts, as one pointed at does.
 * Below 901px, as on the homepage, a finger is the way through and the
 * arrows and the count give way to the bar alone (art.css).
 */
export function WaysRail({ items }: { items: WayCard[] }) {
  const list = useRef<HTMLUListElement>(null);
  useDragScroll(list);
  const { current, next, prev } = useRailStep(list);
  // The arrows have been used: from then on the card they stand at is lifted,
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
        {...swipe}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setSteered(false)}
      >
        {items.map((w, i) => (
          <li key={w.slug} className={steered && i === current ? 'on' : undefined}>
            <Link href={`/experiences/${w.slug}`} className="xa-way">
              <span className="pic">
                {w.img && (
                  <Image
                    src={w.img}
                    // The link's own words name it; the photograph is its mood.
                    alt=""
                    fill
                    // The card less its border of 0.625rem each side (art.css):
                    // the card is 80vw on a phone, 260px from 641px, 28vw from
                    // 929px, and at most 25rem: 360px at the laptop's root size
                    // (90%, to 1440px), 400px at the full size.
                    sizes="(min-width: 1440px) 380px, (min-width: 1287px) 342px, (min-width: 929px) calc(28vw - 18px), (min-width: 641px) 240px, calc(80vw - 20px)"
                    className="fill photo-grade"
                    style={w.pos ? { objectPosition: w.pos } : undefined}
                  />
                )}
              </span>
              <span className="t">{w.title}</span>
              <span className="f">{w.body}</span>
              <span className="go" aria-hidden>
                Discover <span>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="xa-wfoot dk">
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
          {/* Read out as it changes: on a wide screen a press may only lift a
              card that is already in view. */}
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
