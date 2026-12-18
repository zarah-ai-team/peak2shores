'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Cinema, lean } from '@/components/experiences/Cinema';

/**
 * A pillar's film on the Experiences page, as one of its three plates
 * (looks.css): the still in the film's own 4:5 frame with the silent film
 * over it (Cinema), and under it, where a photograph has its caption, a
 * small control that pauses and plays it. The film plays on its own; under
 * reduced motion, with a data saver on or on a 2G link it holds its still,
 * and the control offers to play it. The reader's choice then stands. Where
 * the browser blocks the film from playing on its own, the control says
 * Play, and a press starts it there and then.
 */
export function FilmPrint({
  still,
  alt,
  video,
  sizes,
  className,
  style,
}: {
  still: string;
  alt: string;
  video: string;
  sizes: string;
  /** Its place among the pillar's plates (`is-…`). */
  className: string;
  /** What its plate reads (`--i`, its turn in the entrance). */
  style?: CSSProperties;
}) {
  const frame = useRef<HTMLElement>(null);
  // What the film does on its own: play, unless less motion or a lighter
  // connection is asked for. Assumed on the server, read once in the browser.
  const [auto, setAuto] = useState(true);
  const [choice, setChoice] = useState<boolean | null>(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setAuto(!(calm.matches || lean()));
    read();
    calm.addEventListener('change', read);
    return () => calm.removeEventListener('change', read);
  }, []);

  // The browser would not play it: the control offers to.
  const refused = useCallback(() => setChoice(false), []);

  const on = choice ?? auto;
  const press = () => {
    const film = frame.current?.querySelector('video');
    if (on) {
      film?.pause();
      setChoice(false);
      return;
    }
    // Started within the press itself, which a browser that blocks films
    // playing on their own still allows.
    if (film) {
      if (!film.getAttribute('src')) {
        film.preload = 'auto';
        film.src = video;
      }
      film.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'NotAllowedError') refused();
      });
    }
    setChoice(true);
  };

  return (
    <figure ref={frame} className={`xl-fig ${className}`} style={style}>
      <div className="xl-frame">
        {/* One frame for the still and the film, which zooms as one on hover. */}
        <div className="xl-reel">
          <Cinema
            still={still}
            alt={alt}
            video={video}
            sizes={sizes}
            playing={on}
            onRefused={refused}
          />
        </div>
      </div>
      {/* The line under it holds a control, not a caption: the figure keeps
          the still's own description. */}
      <div className="xl-cap">
        <button
          type="button"
          className="xa-cue"
          aria-label={on ? 'Pause the film' : 'Play the film'}
          onClick={press}
        >
          <span className="knob" aria-hidden>
            <svg viewBox="0 0 8 8" fill="currentColor" focusable="false">
              {on ? (
                <>
                  <rect x="1" y="0.5" width="2" height="7" rx="0.5" />
                  <rect x="5" y="0.5" width="2" height="7" rx="0.5" />
                </>
              ) : (
                <path d="M2 0.9v6.2a.5.5 0 0 0 .76.43l5-3.1a.5.5 0 0 0 0-.86l-5-3.1A.5.5 0 0 0 2 .9Z" />
              )}
            </svg>
          </span>
          Film
        </button>
      </div>
    </figure>
  );
}
