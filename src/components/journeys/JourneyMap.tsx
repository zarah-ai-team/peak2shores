import type { CSSProperties } from 'react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { geoCircle, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry, MultiPoint } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { Reveal } from '@/components/motion/Reveal';
import { SectionLabel } from '@/components/ui/Editorial';
import type { Journey } from '@/lib/content';
import { journeyStays, type RouteMode, type RouteStop } from '@/lib/journeys';
import { RouteDraw } from './RouteDraw';

type Country = Feature<Geometry, { name: string }>;
type Side = 'right' | 'left' | 'above' | 'below' | 'ne' | 'se' | 'nw' | 'sw';
const SIDES: Side[] = ['right', 'left', 'above', 'below', 'ne', 'se', 'nw', 'sw'];

const W = 1200;
const H = 800;
/** Around a journey with no route, how much of the world the map shows, in degrees. */
const REACH = 5;
/** The least a route map spans, in degrees of latitude, so a coast still reads as a coast. */
const MIN_SPAN = 0.6;
/** When the drawing starts after the map arrives, and how long a leg may take, in seconds. */
const START = 0.35;
const LEG_S: [number, number] = [0.7, 1.5];
/**
 * Label sizes are estimated at the map's smaller widths (about 560px across),
 * where labels take the most room, so they keep apart at every size.
 */
const PX = 560 / W;

/** The map key's name for each way of traveling (the client's review of 9 December 2026). */
export const modeLabel: Record<RouteMode, string> = {
  road: 'By Road',
  rail: 'By Rail',
  boat: 'By Boat',
  air: 'By Air',
};

/**
 * A leg of the route as a path, from one place to the next on the canvas: a
 * gentle curve, bowed to alternate sides leg by leg; a flight (`air`) as a
 * higher arc, bowed upward (north) whichever way it flies, so it reads as a
 * flight beside the roads. The route maps (JourneyMap, JyItinerary) share it.
 */
export function legPath(
  [x0, y0]: [number, number],
  [x1, y1]: [number, number],
  i: number,
  mode: RouteMode = 'road',
) {
  const bend = mode === 'air' ? (x1 >= x0 ? -0.3 : 0.3) : (i % 2 ? -1 : 1) * 0.16;
  const cx = (x0 + x1) / 2 - (y1 - y0) * bend;
  const cy = (y0 + y1) / 2 + (x1 - x0) * bend;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}

type XY = [number, number];

/**
 * The curve from p1 to p2 on a smooth line through p0, p1, p2, p3 (a
 * centripetal Catmull-Rom spline, as a cubic Bézier): it passes through every
 * point and never loops or overshoots between points set unevenly apart.
 * Where p0 is p1 (or p3 is p2) the line starts (or ends) there.
 */
function curveTo(p0: XY, p1: XY, p2: XY, p3: XY) {
  const d1 = Math.sqrt(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]));
  const d2 = Math.sqrt(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]));
  const d3 = Math.sqrt(Math.hypot(p3[0] - p2[0], p3[1] - p2[1]));
  const b1 = [0, 1].map((k) =>
    d1 < 1e-6 || d2 < 1e-6
      ? p1[k]
      : (d1 * d1 * p2[k] - d2 * d2 * p0[k] + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1[k]) /
        (3 * d1 * (d1 + d2)),
  );
  const b2 = [0, 1].map((k) =>
    d3 < 1e-6 || d2 < 1e-6
      ? p2[k]
      : (d3 * d3 * p1[k] - d2 * d2 * p3[k] + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2[k]) /
        (3 * d3 * (d3 + d2)),
  );
  return `C${b1[0].toFixed(1)} ${b1[1].toFixed(1)} ${b2[0].toFixed(1)} ${b2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
}

/**
 * A piece of a leg, traveled one way. `lead`: a day out from the journey's
 * first place before it moves on (the Lake Lucerne cruise and Mount Pilatus
 * from Lucerne), drawn lit from the start, as no leg leads there. `marks`:
 * where a boat's way too short to see at the map's scale is marked with a
 * small boat (the water taxi in Venice), a point of the canvas for each.
 */
export type RoutePart = { d: string; mode: RouteMode; lead?: boolean; marks?: XY[] };

/** A leg of the route as it is drawn: its whole path, and that path piece by piece, each traveled one way. */
export type RouteLeg = {
  /** The whole leg, from one place to the next. */
  d: string;
  /** How the leg arrives at its place. */
  mode: RouteMode;
  /** The leg in pieces, each traveled one way (a drive, then a boat). */
  parts: RoutePart[];
  /** The places it joins, counted among the route's places (its shape points left out). */
  from: number;
  to: number;
};

/**
 * The route as the journey travels it, leg by leg, from each place to the
 * next: one smooth line through every place and through the route's shape
 * points (`via`), which bend it along the real road, track or water and are
 * never shown. A leg is traveled as its place's `by` says; a shape point may
 * carry a `by` of its own (a drive that ends on a boat), else it takes its
 * leg's. A flight is no part of the smooth line: it is drawn as its own high
 * arc (legPath), and the line starts afresh where it lands. A shape point
 * that would be flown through (one inside a flight's leg) is left out, so the
 * arc stays whole; one with a way of its own before a flight (a drive to the
 * airfield) is kept.
 *
 * Shape points before the first place are its days out before the journey
 * moves on (Lucerne's lake and mountain), a line of their own that ends
 * there, added to the first leg as `lead` pieces. Shape points after the
 * last place are the way out of it (the water taxi from Venice to its
 * airport), a line of its own added to the last leg. A point with `mark`
 * marks its piece with a small boat there.
 */
export function routeLegs(stops: RouteStop[], at: (c: [number, number]) => XY): RouteLeg[] {
  /* How the way into point k of a list is traveled. */
  const wayIn = (list: RouteStop[], k: number): RouteMode =>
    list[k].by ?? (list[k].via ? (list.slice(k + 1).find((x) => !x.via)?.by ?? 'road') : 'road');
  const route = stops.filter((s, k) => !s.via || wayIn(stops, k) !== 'air');
  const pts = route.map((s) => at(s.coords));
  const mode = route.map((_, k) => wayIn(route, k));
  const first = route.findIndex((s) => !s.via);
  const last = route.findLastIndex((s) => !s.via);
  const end = route.length - 1;
  /* The way from point k to the next, after the pen is already at k, on the
     smooth line through the points from lo to hi (the days out before the
     first place, the journey from the first place to the last, the way out
     after it: each a line of its own). */
  const piece = (k: number, lo: number, hi: number) => {
    if (mode[k + 1] === 'air') return legPath(pts[k], pts[k + 1], k, 'air').replace(/^M[^Q]*/, '');
    const before = k > lo && mode[k] !== 'air' ? pts[k - 1] : pts[k];
    const after = k + 2 <= hi && mode[k + 2] !== 'air' ? pts[k + 2] : pts[k + 1];
    return curveTo(before, pts[k], pts[k + 1], after);
  };
  const start = (k: number) => `M${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}`;
  /* The pieces from point a to point b, each run of one way as one part. */
  const partsOf = (a: number, b: number, lo: number, hi: number, lead?: true) => {
    const parts: RoutePart[] = [];
    for (let j = a; j < b; j++) {
      const prev = parts[parts.length - 1];
      if (prev && prev.mode === mode[j + 1]) prev.d += piece(j, lo, hi);
      else parts.push({ d: start(j) + piece(j, lo, hi), mode: mode[j + 1], ...(lead && { lead }) });
      const part = parts[parts.length - 1];
      if (route[j + 1].mark) part.marks = [...(part.marks ?? []), pts[j + 1]];
    }
    return parts;
  };

  const legs: RouteLeg[] = [];
  let from = first;
  let place = 0;
  for (let k = first + 1; first >= 0 && k <= last; k++) {
    if (route[k].via) continue;
    let d = start(from);
    for (let j = from; j < k; j++) d += piece(j, first, last);
    legs.push({
      d,
      mode: mode[k],
      parts: partsOf(from, k, first, last),
      from: place,
      to: place + 1,
    });
    from = k;
    place++;
  }
  if (!legs.length) return legs;
  if (first > 0) legs[0].parts.unshift(...partsOf(0, first, 0, first, true));
  if (last < end) {
    const leg = legs[legs.length - 1];
    for (let j = last; j < end; j++) leg.d += piece(j, last, end);
    leg.parts.push(...partsOf(last, end, last, end));
  }
  return legs;
}

/** The key's sample of a leg: a short line, or a small arc for a flight. */
export const legKey = (mode: RouteMode) => (mode === 'air' ? 'M1 5.5 Q14 -2 27 5.5' : 'M1 3 H27');

/* The 1:50m atlas the globe uses, read once per server process. */
let countries: Country[] | null = null;
export function atlas(): Country[] {
  if (!countries) {
    const topology = JSON.parse(
      readFileSync(join(process.cwd(), 'public', 'geo', 'countries-50m.json'), 'utf8'),
    ) as Topology<{ countries: GeometryCollection<{ name: string }> }>;
    countries = (
      feature(topology, topology.objects.countries) as FeatureCollection<Geometry, { name: string }>
    ).features;
  }
  return countries;
}

/** A projection framed on the route, with room around it for the labels. */
export function frameRoute(stops: RouteStop[], w = W, h = H): GeoProjection {
  const lons = stops.map((s) => s.coords[0]);
  const lats = stops.map((s) => s.coords[1]);
  const [cx, cy] = [
    (Math.min(...lons) + Math.max(...lons)) / 2,
    (Math.min(...lats) + Math.max(...lats)) / 2,
  ];
  const halfLat = Math.max(Math.max(...lats) - Math.min(...lats), MIN_SPAN) / 2;
  const halfLon =
    Math.max(Math.max(...lons) - Math.min(...lons), MIN_SPAN / Math.cos((cy * Math.PI) / 180)) / 2;
  const box: MultiPoint = {
    type: 'MultiPoint',
    coordinates: [
      [cx - halfLon, cy - halfLat],
      [cx + halfLon, cy + halfLat],
    ],
  };
  return geoMercator().fitExtent(
    [
      [w * 0.16, h * 0.14],
      [w * 0.84, h * 0.86],
    ],
    box,
  );
}

/** "Day 3", "Days 1–2, 4": where a place falls in the day by day. */
function dayRange(days: number[]) {
  if (!days.length) return '';
  const runs: string[] = [];
  for (let i = 0; i < days.length; i++) {
    let j = i;
    while (j + 1 < days.length && days[j + 1] === days[j] + 1) j++;
    runs.push(i === j ? `${days[i]}` : `${days[i]}–${days[j]}`);
    i = j;
  }
  return `${days.length > 1 ? 'Days' : 'Day'} ${runs.join(', ')}`;
}

type Box = [number, number, number, number];
const overlaps = (a: Box, b: Box) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

/**
 * Which side of its marker each label sits: the first of right, left, above,
 * below, then the four diagonals, that stays on the map and clear of the labels and markers placed so
 * far — else the side with the fewest collisions.
 */
function placeLabels(points: { x: number; y: number; name: string }[]): Side[] {
  const gap = 14 / PX;
  const h = 30 / PX;
  const dot = 12 / PX;
  const d = 8 / PX;
  const taken: Box[] = points.map(({ x, y }) => [x - dot, y - dot, x + dot, y + dot]);
  return points.map(({ x, y, name }, i) => {
    const w = (46 + name.length * 7.4) / PX;
    const boxes: Record<Side, Box> = {
      right: [x + gap, y - h / 2, x + gap + w, y + h / 2],
      left: [x - gap - w, y - h / 2, x - gap, y + h / 2],
      above: [x - w / 2, y - gap - h, x + w / 2, y - gap],
      below: [x - w / 2, y + gap, x + w / 2, y + gap + h],
      ne: [x + d, y - d - h, x + d + w, y - d],
      se: [x + d, y + d, x + d + w, y + d + h],
      nw: [x - d - w, y - d - h, x - d, y - d],
      sw: [x - d - w, y + d, x - d, y + d + h],
    };
    let best: Side = 'right';
    let fewest = Infinity;
    for (const side of SIDES) {
      const b = boxes[side];
      const off = b[0] < 0 || b[1] < 0 || b[2] > W || b[3] > H ? 2 : 0;
      const hits = taken.filter((t, k) => k !== i && overlaps(b, t)).length + off;
      if (hits < fewest) [best, fewest] = [side, hits];
      if (hits === 0) break;
    }
    taken.push(boxes[best]);
    return best;
  });
}

/**
 * Where the journey goes — a map of the region drawn on the server as SVG,
 * with the route between the journey's places laid over it, leg by leg, in
 * the order the journey travels (road solid, rail long-dashed, boat dashed).
 * Each place is a numbered marker, named on the map and listed beside it
 * with its days. When the map scrolls into view the route draws itself and
 * each place lights as the line reaches it (RouteDraw); until then, and for
 * anyone who prefers less motion, the finished route shows.
 *
 * Every journey with a `route` gets its own; one without shows a single pin
 * at the journey's coordinates.
 */
export function JourneyMap({ journey }: { journey: Journey }) {
  /* The places alone: the route's shape points (`via`) are no places. */
  const stops = (journey.route ?? []).filter((s) => !s.via);
  const route: RouteStop[] = stops.length
    ? stops
    : [{ name: journey.region, coords: journey.coords }];
  const names = new Set(journey.country.split(' & '));
  const projection =
    route.length > 1
      ? frameRoute(route)
      : geoMercator().fitExtent(
          [
            [0, 0],
            [W, H],
          ],
          geoCircle().center(journey.coords).radius(REACH)(),
        );
  projection.clipExtent([
    [-2, -2],
    [W + 2, H + 2],
  ]);
  const path = geoPath(projection);
  const at = (c: [number, number]) => projection(c) ?? [W / 2, H / 2];

  /* Legs: a gentle curve between consecutive places, alternating sides, each
     timed by its length so the line travels at an even pace. */
  let clock = START;
  const legs = route.slice(1).map((stop, i) => {
    const [x0, y0] = at(route[i].coords);
    const [x1, y1] = at(stop.coords);
    const len = Math.hypot(x1 - x0, y1 - y0);
    const t = Math.min(LEG_S[1], Math.max(LEG_S[0], (len / W) * 2.4));
    const leg = {
      d: legPath([x0, y0], [x1, y1], i, stop.by),
      mode: stop.by ?? 'road',
      delay: clock,
      t,
    };
    clock += t;
    return leg;
  });

  /* Places: one marker per name, lit when the line first reaches it. */
  const days = journey.detail?.days ?? journey.itinerary ?? [];
  const seen = new Set<string>();
  const places = route.flatMap((stop, i) => {
    if (seen.has(stop.name)) return [];
    seen.add(stop.name);
    const needle = (stop.match ?? stop.name).toLowerCase();
    const [x, y] = at(stop.coords);
    return [
      {
        name: stop.name,
        x,
        y,
        reach: i === 0 ? START - 0.15 : legs[i - 1].delay + legs[i - 1].t - 0.1,
        days: dayRange(days.filter((d) => d.where.toLowerCase().includes(needle)).map((d) => d.n)),
      },
    ];
  });
  const sides = placeLabels(places);
  const modes = [...new Set(legs.map((l) => l.mode))];
  const stays = route.length > 1 ? [] : journeyStays(journey);
  const id = `route-${journey.slug}`;

  return (
    <section aria-labelledby="map-title" className="py-section-sm">
      <div className="container-site grid-site items-center gap-y-block">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel className="mb-stack">The route</SectionLabel>
          <Reveal variant="mask">
            <h2 id="map-title" className="h2 mb-stack max-w-[16ch]">
              {journey.region}, {journey.country}.
            </h2>
          </Reveal>
          {route.length > 1 ? (
            <ol className="m-0 list-none border-t border-line p-0">
              {places.map((place, i) => (
                <li
                  key={place.name}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-4"
                >
                  <span className="meta text-ink">
                    <span className="kicker-sm mr-3 text-acqua-text">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {place.name}
                  </span>
                  {place.days && (
                    <span className="meta whitespace-nowrap text-muted">{place.days}</span>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            stays.length > 0 && (
              <ol className="m-0 list-none border-t border-line p-0">
                {stays.map((stay, i) => (
                  <li
                    key={stay.name}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-4"
                  >
                    <span className="meta text-ink">
                      <span className="kicker-sm mr-3 text-acqua-text">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {stay.name}
                    </span>
                    {stay.nights && (
                      <span className="meta whitespace-nowrap text-muted">{stay.nights}</span>
                    )}
                  </li>
                ))}
              </ol>
            )
          )}
        </div>

        <figure className="col-span-4 m-0 md:col-span-8 lg:col-span-8">
          <RouteDraw className="route-map relative">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-label={`Map of ${journey.region}, ${journey.country}${
                places.length > 1
                  ? `: the route from ${places.map((p) => p.name).join(' to ')}`
                  : ''
              }`}
              className="block h-auto w-full"
            >
              <defs>
                {legs.map((leg, i) => (
                  <mask
                    key={i}
                    id={`${id}-${i}`}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={W}
                    height={H}
                  >
                    <path
                      className="route-reveal"
                      d={leg.d}
                      pathLength={1}
                      style={{ '--d': `${leg.delay}s`, '--t': `${leg.t}s` } as CSSProperties}
                    />
                  </mask>
                ))}
              </defs>
              <rect width={W} height={H} className="route-sea" />
              {atlas().map((country) => {
                // Only the countries the map actually shows reach the page.
                const [[x0, y0], [x1, y1]] = path.bounds(country);
                if (x1 < 0 || y1 < 0 || x0 > W || y0 > H) return null;
                const d = path(country);
                if (!d) return null;
                return (
                  <path
                    key={country.properties.name + (country.id ?? '')}
                    d={d}
                    className={
                      names.has(country.properties.name) ? 'route-land is-ours' : 'route-land'
                    }
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
              {legs.map((leg, i) => (
                <g key={i} className={`route-leg is-${leg.mode}`}>
                  <path className="route-leg-base" d={leg.d} />
                  <path className="route-leg-on" d={leg.d} mask={`url(#${id}-${i})`} />
                </g>
              ))}
            </svg>
            {/* The markers and their names, in px so they read at any size. The
                list beside the map carries the same places for screen readers. */}
            <ol aria-hidden className="route-places">
              {places.map((place, i) => (
                <li
                  key={place.name}
                  className="route-place"
                  data-side={sides[i]}
                  style={
                    {
                      left: `${(place.x / W) * 100}%`,
                      top: `${(place.y / H) * 100}%`,
                      '--d': `${Math.max(0, place.reach)}s`,
                    } as CSSProperties
                  }
                >
                  <span className="route-dot" />
                  <span className="route-label">
                    {places.length > 1 && <span className="route-num">{i + 1}</span>}
                    {place.name}
                  </span>
                </li>
              ))}
            </ol>
          </RouteDraw>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <span className="kicker-sm">
              {journey.days} days · {journey.departureWindow}
            </span>
            {legs.length > 0 && (
              <span className="route-legend">
                {modes.map((mode) => (
                  <span key={mode}>
                    <svg aria-hidden viewBox="0 0 28 6" width="28" height="6">
                      <path className={`route-key is-${mode}`} d={legKey(mode)} />
                    </svg>
                    {modeLabel[mode]}
                  </span>
                ))}
              </span>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
