'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { useSwipe } from '@/components/ui/useDrag';
import type { WayPhoto } from '@/lib/data/ways/types';

/**
 * Several photographs of one subject in one frame, one at a time: the dots
 * under the frame change the photograph (each a button, so the keyboard
 * reaches them), and outside a sideways rail a finger's swipe does too. The
 * dots stand under the photograph, never on it, where they sat on its
 * subject (a yacht's hull). The photographs not on show are hidden from a
 * screen reader, which hears the one shown.
 */
export function WayShots({
  photos,
  sizes,
  swipe = true,
}: {
  photos: WayPhoto[];
  /** Each photograph's `sizes`, in the same order (sizes.ts: each file has its own shape). */
  sizes: string[];
  /** Off inside a rail, where a sideways swipe moves the rail. */
  swipe?: boolean;
}) {
  const [shot, setShot] = useState(0);
  const frame = useRef<HTMLSpanElement>(null);
  const none = useRef<HTMLSpanElement>(null);
  useSwipe(swipe ? frame : none, (dir) =>
    setShot((s) => (s + dir + photos.length) % photos.length),
  );

  return (
    <span className="wk-shots">
      <span ref={frame} className="wk-pic">
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={i !== shot}
            fill
            sizes={sizes[i]}
            className={`fill photo-grade ${i === shot ? 'on' : ''}`}
            style={photo.pos ? { objectPosition: photo.pos } : undefined}
          />
        ))}
      </span>
      {/* `data-fab-clear`: "Connect with our team" steps aside for the dots. */}
      <span className="wk-dots" role="group" aria-label="Photographs" data-fab-clear>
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
