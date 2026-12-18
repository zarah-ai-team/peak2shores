'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type KeyboardEvent, type SyntheticEvent } from 'react';
import { useSwipe } from '@/components/ui/useDrag';
import type { PartnerPhoto } from './PartnerBanner';

/**
 * A partner section's pictures as a small carousel (`photosLayout:
 * 'carousel'`; the client's review of December 2026, for the Southern Italy
 * section of The Soul of Sicily): one frame beside the words, the size of a
 * single picture's, one picture at a time with its place's name on the pill.
 *
 * It is worked as the site's other photographs are (the journey cards, the
 * hotel pop-up): round Previous and Next buttons over the frame's sides, a
 * dot for each picture under it (each a button; the current one is marked
 * pressed), the left and right arrow keys while focus is on any of them, and
 * a sideways swipe or mouse drag across the frame, its buttons included. It
 * never moves by itself. One picture fades into the next; under reduced
 * motion it simply changes (jy-mid.css).
 *
 * Only the first picture is in the page as it opens. The others are fetched
 * once the carousel comes onto the screen or a reader reaches for a control,
 * and the picture asked for shows once it has arrived, the one before it
 * staying until then, so the frame is never left empty on a slow connection.
 * The pictures not on show are hidden from a screen reader, which hears the
 * one shown and, as it changes, its number and place.
 */
export function PartnerCarousel({
  photos,
  sizes,
  label,
}: {
  photos: PartnerPhoto[];
  sizes: string;
  /** What the pictures are of: "Photographs of Experience La Dolce Vita in Southern Italy". */
  label: string;
}) {
  const n = photos.length;
  /** The picture shown. */
  const [shot, setShot] = useState(0);
  /** The picture asked for (the dots show it at once); shown once loaded. */
  const [want, setWant] = useState(0);
  const wanted = useRef(0);
  const loaded = useRef(new Set<number>([0]));
  /** Whether the pictures after the first may load. */
  const [warm, setWarm] = useState(false);
  /** Whether a reader has changed the picture: only then is the change read out. */
  const [turned, setTurned] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  // The other pictures load as the carousel comes onto the screen.
  useEffect(() => {
    const el = root.current;
    if (!el || warm) return;
    const watch = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setWarm(true);
      },
      { rootMargin: '200px 0px' },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, [warm]);

  const pick = (i: number) => {
    const k = ((i % n) + n) % n;
    wanted.current = k;
    setWant(k);
    setWarm(true);
    setTurned(true);
    if (loaded.current.has(k)) setShot(k);
  };
  const arrived = (i: number) => {
    loaded.current.add(i);
    if (wanted.current === i) setShot(i);
  };
  /* A picture that cannot load is shown as it is (its ground and its place's
     name), rather than keep the reader waiting on the last one. React passes
     an image's error up to the frame. */
  const failed = (event: SyntheticEvent<HTMLDivElement>) => {
    const slide = (event.target as Element).closest<HTMLElement>('[data-i]');
    if (slide) arrived(Number(slide.dataset.i));
  };

  useSwipe(frame, (dir) => pick(wanted.current + dir), { fromControls: true });

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    pick(wanted.current + (event.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <div
      ref={root}
      className="xcar"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKey}
    >
      <div ref={frame} className="xcar-frame" onError={failed}>
        {photos.map((p, i) => (
          <div
            key={p.src}
            className="xcar-slide"
            data-i={i}
            data-on={i === shot ? '' : undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={i === shot ? undefined : true}
            style={{ background: p.tone }}
          >
            {(i === 0 || warm) && (
              <Image
                className="fill"
                src={p.src}
                alt={p.alt}
                fill
                sizes={sizes}
                loading={i > 0 ? 'eager' : undefined}
                draggable={false}
                style={p.pos ? { objectPosition: p.pos } : undefined}
                onLoad={() => arrived(i)}
              />
            )}
            {p.label && <span className="xpill">{p.label}</span>}
          </div>
        ))}
        <button
          type="button"
          className="xcar-arrow"
          data-dir="prev"
          aria-label="Previous photograph"
          onPointerDown={() => setWarm(true)}
          onFocus={() => setWarm(true)}
          onClick={() => pick(wanted.current - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden focusable="false">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        {/* `data-fab-clear`: the floating "Connect with our team" steps aside
            rather than sit over this arrow as the page scrolls. */}
        <button
          type="button"
          className="xcar-arrow"
          data-dir="next"
          data-fab-clear
          aria-label="Next photograph"
          onPointerDown={() => setWarm(true)}
          onFocus={() => setWarm(true)}
          onClick={() => pick(wanted.current + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden focusable="false">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="xcar-dots" role="group" aria-label="Photographs">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            aria-label={`Photograph ${i + 1} of ${n}`}
            aria-pressed={i === want}
            onPointerDown={() => setWarm(true)}
            onFocus={() => setWarm(true)}
            onClick={() => pick(i)}
          >
            <i />
          </button>
        ))}
      </div>
      {/* Read out once the picture asked for is the one shown, never as the
          page opens, and not while that picture is still on its way. */}
      <p className="sr-only" aria-live="polite">
        {turned &&
          shot === want &&
          `Photograph ${shot + 1} of ${n}${photos[shot]?.label ? `: ${photos[shot].label}` : ''}`}
      </p>
    </div>
  );
}
