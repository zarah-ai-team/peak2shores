'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useSwipe } from '@/components/ui/useDrag';
import type { WayPhoto } from '@/lib/data/ways/types';

/**
 * Several photographs of one subject in one frame, one at a time: the dots
 * under the frame change the photograph (each a button, so the keyboard
 * reaches them), a finger's tap on the photograph shows the next, and outside
 * a sideways rail a swipe turns them too. The dots stand under the
 * photograph, never on it, where they sat on its subject (a yacht's hull).
 * The photographs not on show are hidden from a screen reader, which hears
 * the one shown.
 *
 * Only the first is fetched with the page. The others follow once the frame
 * is really being looked at, or touched: in a row of cards on a phone they
 * would otherwise all come down with it, a megabyte or more unseen. Until
 * then they are in the page but `hidden`: a lazy picture that is not laid out
 * is not fetched. One asked for before it has arrived takes its place as it
 * does; until then the last one stays, so the frame is never empty.
 */
export function WayShots({
  photos,
  label,
  sizes,
  swipe = true,
}: {
  photos: WayPhoto[];
  /** What they show, for a screen reader, which meets several sliders on a page: "Lake Como". */
  label?: string;
  /** Each photograph's `sizes`, in the same order (sizes.ts: each file has its own shape). */
  sizes: string[];
  /** Off inside a rail, where a sideways swipe moves the rail. */
  swipe?: boolean;
}) {
  const [shot, setShot] = useState(0);
  const frame = useRef<HTMLSpanElement>(null);
  const none = useRef<HTMLSpanElement>(null);
  const turn = (dir: 1 | -1) => setShot((s) => (s + dir + photos.length) % photos.length);
  useSwipe(swipe ? frame : none, turn);

  /** The photographs that have arrived, and the one on show: the one asked for, once it has. */
  const [here, setHere] = useState<readonly number[]>([0]);
  const [shown, setShown] = useState(0);
  if (shown !== shot && here.includes(shot)) setShown(shot);

  /** The frame has been looked at for a moment, or touched. */
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = frame.current;
    if (!el || near) return;
    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (entry.isIntersecting) timer = window.setTimeout(() => setNear(true), 700);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      window.clearTimeout(timer);
      seen.disconnect();
    };
  }, [near]);

  return (
    <span
      className="wk-shots"
      data-swipe={swipe || undefined}
      onPointerDown={() => setNear(true)}
      onFocus={() => setNear(true)}
    >
      <span
        ref={frame}
        className="wk-pic"
        onClick={() => {
          if (window.matchMedia('(hover: none)').matches) turn(1);
        }}
      >
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={i !== shown}
            hidden={!near && i !== shot && i !== shown}
            fill
            sizes={sizes[i]}
            onLoad={() => setHere((all) => (all.includes(i) ? all : [...all, i]))}
            className={`fill photo-grade ${i === shown ? 'on' : ''}`}
            style={photo.pos ? { objectPosition: photo.pos } : undefined}
          />
        ))}
      </span>
      {/* `data-fab-clear`: "Connect with our team" steps aside for the dots. */}
      <span
        className="wk-dots"
        role="group"
        aria-label={label ? `Photographs: ${label}` : 'Photographs'}
        data-fab-clear
      >
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Photograph ${i + 1} of ${photos.length}`}
            aria-pressed={i === shot}
            onClick={() => setShot(i)}
          />
        ))}
      </span>
    </span>
  );
}
