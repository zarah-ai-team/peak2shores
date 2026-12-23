'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { posterOf, shown } from '@/components/home/HomeMedia';

/** The connection asks for less: a data saver, or a 2G link. */
function lean() {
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
 * flickers. A phone takes a lighter cut where there is one: `phone`, or
 * `upright` where the frame is as tall as that cut. Under reduced motion, with
 * a data saver on, or on a 2G link, the still holds.
 */
export function Cinema({
  still,
  alt,
  video,
  phone,
  upright,
  sizes,
  pos,
  priority = false,
}: {
  still: string;
  alt: string;
  video: string;
  /** A lighter cut for a phone (up to 900px wide, or a phone held sideways). */
  phone?: string;
  /** The same, cut upright to 5:6 around `pos`: a tall frame shows only that
      part of a wide film, much enlarged. */
  upright?: string;
  sizes: string;
  /** Where the frame crops the still and the film (CSS object-position). */
  pos?: string;
  priority?: boolean;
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
    // It plays unless less motion or a lighter connection is asked for.
    if (still.matches || lean()) return;
    const small = window.matchMedia(
      '(max-width: 900px), (max-height: 500px) and (pointer: coarse)',
    ).matches;
    const frame = el.getBoundingClientRect();
    const tall = frame.height >= frame.width * 1.2;
    const cut = (small && ((tall && upright) || phone)) || video;
    let visible = false;
    const load = () => {
      if (el.getAttribute('src')) return;
      el.preload = 'auto';
      el.src = cut;
    };
    const sync = () => {
      if (visible && !document.hidden && !still.matches) {
        load();
        // Blocked, or cut short by a pause: the still stays.
        el.play().catch(() => {});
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
  }, [armed, phone, upright, video]);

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
