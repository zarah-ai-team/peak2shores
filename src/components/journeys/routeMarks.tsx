import type { RouteMode } from '@/lib/journeyTypes';

/*
 * What the itinerary's live map (RouteLive) draws beside its lines: the
 * aircraft on a flight's arc, and the key's sample of each way of traveling.
 *
 * A flight is one fine, unbroken arc with a small aircraft on it, so that it
 * is told at a glance, and without its color, from the dashed railway, the
 * dotted boat and the solid road (Marc's review of 26 December 2026).
 */

/** The aircraft of the site's icons (RateIcon), its nose up, on a 24-unit grid that `PLANE_BOX` centers on it. */
export const PLANE =
  'M21 15.5 13.5 11V5a1.5 1.5 0 0 0-3 0v6L3 15.5v2l7.5-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5l-2-1.5v-4l7.5 2.5v-2Z';
export const PLANE_BOX = '0 0.75 24 24';

/**
 * A point of a flight's arc (legPath: "M x y Q x y x y"), `t` of the way
 * along it from 0 to 1, and the turn, in whole degrees, that points the
 * aircraft's nose where the flight is going there.
 */
export function flightAt(d: string, t: number) {
  const [x0, y0, cx, cy, x1, y1] = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y1,
    turn:
      90 +
      Math.round(
        (Math.atan2(u * (cy - y0) + t * (y1 - cy), u * (cx - x0) + t * (x1 - cx)) * 180) / Math.PI,
      ),
  };
}

/**
 * The key's sample of a way of traveling: a short line, dashed or dotted as
 * on the map, and for a flight a small arc with its aircraft.
 */
export function WaySample({ mode }: { mode: RouteMode }) {
  const name = `is-${mode}`;
  if (mode === 'air') {
    return (
      <svg aria-hidden viewBox="0 0 28 13" width="28" height="13">
        <path className={name} d="M1 12 Q14 -1 27 12" />
        <path
          className="plane"
          d={PLANE}
          transform="translate(14 5.5) rotate(90) scale(0.52) translate(-12 -12.75)"
        />
      </svg>
    );
  }
  return (
    <svg aria-hidden viewBox="0 0 28 6" width="28" height="6">
      <path className={name} d="M1 3 H27" />
    </svg>
  );
}
