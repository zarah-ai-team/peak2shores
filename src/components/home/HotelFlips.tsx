'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { homeHotels as hotels, staysNote } from '@/lib/data/homeHotels';
import { Chevron, HomeMedia } from './HomeMedia';
import { useDragScroll } from '@/components/ui/useDrag';
import './hotel-flips.css';

/**
 * 08 — Hotels & lodges: tall cards that turn over on hover or tap to show the
 * one detail that earns the place its booking and what lies near it, under
 * Marc's note that the final hotels may vary by departure (his review of
 * 23 Nov 2026; off the phone since 24 December). Four since that review
 * (src/lib/data/homeHotels.ts): a row of four from 1140px, 1280px on a touch
 * screen (hotel-flips.css), a rail below that, swiped on a touch screen and
 * moved with the arrows beside the hint on a desktop. The section ends on the
 * hint (and the arrows), with no button: /where-we-stay is reached from the
 * site menu. A bracketed value is still to come from Marc and is set in the
 * lake blue, in the sans face, so it cannot ship unnoticed.
 *
 * Where a mouse turns a card by resting on it (CSS), its click does nothing:
 * a click that also toggled the card left it stuck turned, or turning back
 * under the pointer. A tap or Enter turns one card at a time.
 */
/** Two arrows chasing round: turn the card over. */
function TurnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" />
    </svg>
  );
}

export function HotelFlips() {
  const [flipped, setFlipped] = useState(-1);
  const pointer = useRef('');
  const rail = useRef<HTMLDivElement>(null);
  useDragScroll(rail);

  /* One card and the gap after it, read from the page (both follow the viewport). */
  const move = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector<HTMLElement>('.flip');
    if (!el || !card) return;
    const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="hc-hot" aria-labelledby="hotels-title">
      <div className="head solo">
        <h2 id="hotels-title">Hotels &amp; Lodges</h2>
        <p className="sub-h">Exceptional Places to Stay. Extraordinary Experiences to Remember.</p>
        <p className="hot-note">
          {staysNote.map((sentence) => (
            <span key={sentence}>{sentence} </span>
          ))}
        </p>
      </div>

      <div className="flips" ref={rail} data-rail data-count={hotels.length}>
        {hotels.map((h, i) => {
          const placeholder = (v: string) => (v.startsWith('[') ? 'ph' : undefined);
          const id = `hotel-${i}`;
          return (
            <button
              key={h.name}
              type="button"
              className={`flip ${i === flipped ? 'on' : ''}`}
              aria-pressed={i === flipped}
              // Named by what it shows (place and hotel); the turned side's
              // details are its description, so they are read without turning.
              aria-labelledby={`${id}-place ${id}-name`}
              aria-describedby={`${id}-more`}
              onPointerDown={(e) => {
                pointer.current = e.pointerType;
              }}
              onClick={(e) => {
                // A mouse click (never Enter or Space, whose clicks have no
                // detail), and only where the stylesheet turns cards on hover.
                const byHover =
                  e.detail > 0 &&
                  pointer.current === 'mouse' &&
                  window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                if (!byHover) setFlipped(i === flipped ? -1 : i);
              }}
            >
              <span className="fin">
                <span
                  className="face"
                  style={h.posNarrow ? ({ '--pos-n': h.posNarrow } as CSSProperties) : undefined}
                >
                  {/* A landscape photograph covering an upright card is drawn
                      about one and a half times the card's height wide (690 to
                      810px; 540 to 600px on a phone, whose card gives it less
                      height). `sizes` states that width, not the card's: told
                      the card's width, the browser fetches a file half the
                      size it needs and stretches it. On a phone it says 533px,
                      which keeps the file to 1600px. */}
                  <span className="pic">
                    <HomeMedia
                      visual={h}
                      sizes="(max-width: 600px) 533px, (max-width: 1699px) 720px, 810px"
                    />
                    {/* Out of sight, and so never fetched, on wider screens. */}
                    {h.phone && <HomeMedia visual={h.phone} sizes="533px" className="fill phone" />}
                  </span>
                  <span className="fs" />
                  {/* The mark that says the card turns over. */}
                  <span className="turn" aria-hidden>
                    <TurnIcon />
                  </span>
                  <span className="fb">
                    <span className="lab" id={`${id}-place`}>
                      {h.place}
                    </span>
                    <h3 id={`${id}-name`}>{h.name}</h3>
                  </span>
                </span>
                <span
                  className="face back"
                  style={
                    h.backPosNarrow ? ({ '--pos-n': h.backPosNarrow } as CSSProperties) : undefined
                  }
                >
                  {/* A second view of the place, so the turned side is a picture too. */}
                  <span className="bimg" aria-hidden>
                    <Image
                      src={h.back ?? h.img}
                      alt={(h.back && h.backAlt) || h.alt}
                      fill
                      sizes="(max-width: 1699px) 360px, 20vw"
                      className="fill"
                      style={h.backPos ? { objectPosition: h.backPos } : undefined}
                    />
                  </span>
                  {/* The name again, for the eye only: it is already the button's name. */}
                  <span aria-hidden>
                    <span className="lab">{h.place}</span>
                    <span className="hn">{h.name}</span>
                  </span>
                  <dl id={`${id}-more`}>
                    <div>
                      <dt>Signature detail</dt>
                      <dd className={placeholder(h.signature)}>{h.signature}</dd>
                    </div>
                    <div>
                      <dt>Nearby</dt>
                      <dd className={placeholder(h.nearby)}>{h.nearby}</dd>
                    </div>
                  </dl>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flip-foot">
        <div className="flip-hint">
          <span className="turn" aria-hidden>
            <TurnIcon />
          </span>
          <span className="by-hover">Hover over a hotel to turn it over</span>
          <span className="by-tap">Tap a hotel to turn it over</span>
        </div>
        <div className="fnav">
          {/* `data-fab-clear`: on a touch screen the floating "Connect"
              button steps aside while the arrows are at the foot of the
              screen, rather than sit over them (shown there only: home.css). */}
          <span className="fab-mark" data-fab-clear aria-hidden />
          <button
            type="button"
            className="circ"
            aria-label="Previous hotels"
            onClick={() => move(-1)}
          >
            <Chevron dir="left" />
          </button>
          <button type="button" className="circ" aria-label="Next hotels" onClick={() => move(1)}>
            <Chevron dir="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
