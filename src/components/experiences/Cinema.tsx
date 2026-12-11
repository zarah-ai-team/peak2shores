'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { posterOf, shown } from '@/components/home/HomeMedia';

/** The connection asks for less: a data saver, or a 2G link. */
export function lean() {
  const c = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  return Boolean(c?.saveData || (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)));
}

/**
 * A still with a silent film over it, after the homepage's pattern (HomeMedia
 * and HomeHero): the still is a real image, with the alt text, and is what
 * the page paints first; the film is decoration — muted, looping, hidden from
 * assistive technology — and joins only once the page has loaded. It is
 * fetched when it first comes near the screen, plays only while on screen,
 * and stays transparent until its first frame is ready, so the still never
 * flickers. A phone takes `phone` (a lighter cut) where there is one. Under
 * reduced motion, with a data saver on, or on a 2G link, the still holds.
 *
 * `playing`, where a film has its own control (FilmPrint), is the reader's
 * choice and stands over all of that: `false` holds the still (or the frame
 * the film was paused on), `true` plays the film whenever it is on screen,
 * even where it would not have started on its own. `onRefused` hears when
 * the browser will not let the film play (autoplay blocked), so that the
 * control can say so.
 */
export function Cinema({
  still,
  alt,
  video,
  phone,
  sizes,
  pos,
  priority = false,
  playing,
  onRefused,
}: {
  still: string;
  alt: string;
  video: string;
  /** A lighter cut for a phone (up to 900px wide, or a phone held sideways). */
  phone?: string;
  sizes: string;
  /** Where the frame crops the still and the film (CSS object-position). */
  pos?: string;
  priority?: boolean;
  /** Play or hold the film, as its control asks; left out, the film decides. */
  playing?: boolean;
  /** Called when the browser refuses to play the film. */
  onRefused?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [played, setPlayed] = useState(false);

  // The film joins once the page has loaded, never before.
  useEffect(() => {
    const arm = () => setArmed(true);
    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });
    return () => window.removeEventListener('load', arm);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!armed || !el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // The control's word, or else the film's own: it plays unless less motion
    // or a lighter connection is asked for (the connection read once, here).
    const auto = !(still.matches || lean());
    const wanted = () => playing ?? (auto && !still.matches);
    if (!wanted()) {
      if (el.getAttribute('src')) el.pause();
      return;
    }
    const small = window.matchMedia(
      '(max-width: 900px), (max-height: 500px) and (pointer: coarse)',
    ).matches;
    let visible = false;
    const load = () => {
      if (el.getAttribute('src')) return;
      el.preload = 'auto';
      el.src = phone && small ? phone : video;
    };
    const sync = () => {
      if (visible && !document.hidden && wanted()) {
        load();
        el.play().catch((error: unknown) => {
          // Blocked, rather than cut short by a pause or a new source.
          if (error instanceof DOMException && error.name === 'NotAllowedError') onRefused?.();
        });
      } else if (el.getAttribute('src')) el.pause();
    };
    // Fetched a little before it scrolls into view, so its first frame is
    // ready as it arrives; played only while some of it is on screen.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load();
      },
      { rootMargin: '0px 0px 50% 0px' },
    );
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    near.observe(el);
    seen.observe(el);
    document.addEventListener('visibilitychange', sync);
    still.addEventListener('change', sync);
    return () => {
      near.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', sync);
      still.removeEventListener('change', sync);
    };
  }, [armed, phone, video, playing, onRefused]);

  const at = pos ? { objectPosition: pos } : undefined;
  return (
    <>
      <Image
        src={still}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className="fill"
        style={at}
      />
      <video
        ref={ref}
        className="fill"
        style={{ ...at, ...shown(played) }}
        poster={armed ? posterOf(still) : undefined}
        onPlaying={() => setPlayed(true)}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
      />
    </>
  );
}
