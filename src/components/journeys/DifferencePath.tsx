'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * The six points of "The Peaks2Shores Difference" (difference.css draws
 * every state and lays them out: a grid of three across on a laptop, two on
 * a tablet, a path of one under another on a phone): the list is marked
 * `data-anim` once the script runs, then each point is marked `data-seen` as
 * it comes up the screen, so its drawing fills with the brand blue and its
 * words rise in; on a phone the line on to the next point draws down too.
 *
 * Nothing is hidden until the script has run: points already on screen (a
 * reload further down, a link to #difference) are marked seen at once, and
 * a reader who asks for less motion, or a browser without the script, sees
 * every point filled and every line drawn.
 */
export function DifferencePath({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const points = [...list.querySelectorAll<HTMLElement>(':scope > li')];
    const line = window.innerHeight * 0.82;
    for (const point of points) {
      if (point.getBoundingClientRect().top < line) point.dataset.seen = '';
    }
    list.dataset.anim = '';
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.seen = '';
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -18% 0px' },
    );
    for (const point of points) if (!('seen' in point.dataset)) seen.observe(point);
    return () => seen.disconnect();
  }, []);

  return (
    <ol ref={ref} className="jdf-path">
      {children}
    </ol>
  );
}
