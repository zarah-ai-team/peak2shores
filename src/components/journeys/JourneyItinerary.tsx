import type { ReactNode } from 'react';
import type { Journey, JourneyFlyer } from '@/lib/content';
import { hotelByName } from '@/lib/data/hotels';
import type { FlyerStay, RouteMode } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import type { DayView } from './JourneyDays';
import { frameRoute, legKey, legPath } from './JourneyMap';
import { RouteLive, type RouteStep } from './RouteLive';
import './itinerary.css';

type FlyerHotel = JourneyFlyer['hotels'][number];

/** A name for comparing: no accents, no case, one kind of apostrophe. */
const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘]/g, "'")
    .toLowerCase()
    .trim();

/**
 * Is a day's night ("Cape Grace, Cape Town", as Marc writes it) spent at this
 * hotel ("Cape Grace, A Fairmont Managed Hotel", as the journey lists it)?
 * His line names the hotel, then often its town.
 */
const sleepsAt = (overnight: string, hotel: string) => {
  const o = plain(overnight);
  const h = plain(hotel);
  return o.startsWith(h) || h.startsWith(plain(overnight.split(',')[0]));
};

/**
 * A stay's days as they are shown: each night's hotel opens its pop-up under
 * "Where you'll stay" where the hotel has one. Where Marc names no night for
 * any of the stay's days (The Soul of Sicily), the stay's own nights are its
 * first days' nights, at its hotel; its last day, the departure, has none.
 * Meals are never filled in: only Marc's are shown.
 */
function daysOf(stay: FlyerStay, hotel: FlyerHotel | undefined, hotels: FlyerHotel[]): DayView[] {
  const days = stay.days ?? [];
  const opens = (name: string) => (hotelByName(name) ? name : undefined);
  if (!days.some((d) => d.overnight)) {
    const nights = stay.nights ?? 0;
    return days.map((d, i) =>
      hotel && i < nights ? { ...d, overnight: hotel.name, opens: opens(hotel.name) } : d,
    );
  }
  return days.map((d) => {
    if (!d.overnight) return d;
    const at = [hotel, ...hotels].find((h) => h && sleepsAt(d.overnight as string, h.name));
    return at ? { ...d, opens: opens(at.name) } : d;
  });
}

/**
 * The map itself is Esri's World Topographic basemap (relief, lakes, roads and
 * the towns around the route, labelled), laid as tiles under the route, so the
 * stops read against real places — Bern, Interlaken, Lake Geneva, Lake Como.
 * Tiles are fetched straight from Esri; the attribution sits on the map.
 */
const TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile';
/** A tile's size on the canvas, at most: small enough to stay sharp at the camera's zoom. */
const TILE_MAX = 230;

/** The map's canvas: a little taller than wide, as in the design sample. */
const W = 600;
const H = 640;

const modeLabel: Record<RouteMode, string> = {
  road: 'By road',
  rail: 'By rail',
  boat: 'By boat',
  air: 'By air',
};

/** Does a stay ("Stresa & Lake Maggiore") name a stop on the route ("Stresa")? */
const names = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return x.includes(y) || y.includes(x);
};

/**
 * The itinerary, stay by stay, after the design sample "Itinerary": a dark
 * map of the region held beside the stays while they scroll, and the stays
 * themselves, each with its hotel and photograph, opening to its days (or
 * what you will do there). The map follows the stays (RouteLive).
 *
 * Drawn here, on the server: the land, the route's legs and the places, in
 * the order the journey travels. Each stay is matched to its stop on the
 * route by name, and its days counted from the nights before it: a stay of
 * three nights from day 1 is "Days 1–3", and the last stay keeps its
 * departure day. A stay with no nights is a stop "Along the way".
 */
export function JyItinerary({
  journey,
  flyer,
  before,
  after,
}: {
  journey: Journey;
  flyer: JourneyFlyer;
  /** Above the stays: an optional journey travelled before this one. */
  before?: ReactNode;
  /** Under the stays, after the journey's end: an optional extension. */
  after?: ReactNode;
}) {
  const route = journey.route ?? [];
  if (route.length < 2) return null;

  const projection = frameRoute(route, W, H).clipExtent([
    [-2, -2],
    [W + 2, H + 2],
  ]);
  const at = (c: [number, number]) => projection(c) ?? [W / 2, H / 2];

  /* One marker per place; a place visited twice (Split) keeps one. Its name
     sits on the side with more room. */
  const markers: { name: string; x: number; y: number; side: 'l' | 'r' }[] = [];
  const markerOf = route.map((stop) => {
    const k = markers.findIndex((m) => m.name === stop.name);
    if (k >= 0) return k;
    const [x, y] = at(stop.coords);
    markers.push({ name: stop.name, x, y, side: 'r' });
    return markers.length - 1;
  });

  // Each leg a gentle curve, a flight a higher arc (legPath), and the place it reaches.
  const legs = route.slice(1).map((stop, i) => ({
    d: legPath(at(route[i].coords), at(stop.coords), i, stop.by),
    mode: stop.by ?? 'road',
    to: markerOf[i + 1],
  }));
  /* Places within 40 canvas units of each other (about 40px on a laptop):
     their names are placed in the browser at every size (RouteLive). */
  const crowded = markers.some((m, k) =>
    markers.slice(k + 1).some((o) => Math.hypot(o.x - m.x, o.y - m.y) < 40),
  );
  for (const m of markers) {
    const besideIt = markers.some(
      (o) => o !== m && o.x > m.x && o.x - m.x < 150 && Math.abs(o.y - m.y) < 30,
    );
    m.side = m.x > W * 0.64 || besideIt ? 'l' : 'r';
  }

  /* The stays, in the order the route takes them. */
  const used = new Set<number>();
  const stays = flyer.parts
    .flatMap((part, p) => part.stays.map((stay) => ({ stay, p })))
    .map(({ stay, p }) => {
      const i = route.findIndex((stop, k) => !used.has(k) && names(stay.place, stop.name));
      if (i >= 0) used.add(i);
      return { stay, p, i };
    })
    .sort((a, b) => (a.i < 0 ? 1 : b.i < 0 ? -1 : a.i - b.i));

  // Parts are headings only while the route takes them in turn.
  const inTurn = stays.every((s, k) => k === 0 || s.p >= stays[k - 1].p);
  /* How much of the route a stay draws: the legs that lead to it, and the
     days out from it, to places with no stay of their own (the Cape
     Peninsula from Cape Town, Hvar from Split), up to the leg that leaves for
     the next stay; the last stay on the route draws the rest of it. */
  const drawnTo = (k: number, i: number) => {
    const next = stays.slice(k + 1).find((s) => s.i > i)?.i;
    return next === undefined ? legs.length : Math.max(i, next - 1);
  };
  const last = stays.findLastIndex((s) => s.stay.nights);
  let day = 1;
  const steps: RouteStep[] = stays.map(({ stay, p, i }, k) => {
    const n = stay.nights ?? 0;
    let days = 'Along the way';
    if (n) {
      const end = day + n - 1 + (k === last ? 1 : 0);
      days = end > day ? `Days ${day}–${end}` : `Day ${day}`;
      day += n;
    }
    const m = stay.media ? getMedia(stay.media) : undefined;
    const part = flyer.parts[p];
    /* The stay's hotel, matched by its place as "Where you'll stay" matches
       it (Stays): "Stresa" in "Stresa & Lake Maggiore". None for a stop
       along the way. */
    const hotel = n
      ? flyer.hotels.find((h) => stay.place.toLowerCase().includes(h.place.toLowerCase()))
      : undefined;
    return {
      at: i >= 0 ? markerOf[i] : -1,
      legs: i >= 0 ? drawnTo(k, i) : legs.length,
      kind: n ? ('stay' as const) : ('pass' as const),
      name: stay.place,
      pin: i >= 0 ? route[i].name : stay.place,
      days,
      nights: n ? `${n} ${n === 1 ? 'night' : 'nights'}` : '',
      tagline: stay.tagline,
      doing: stay.doing,
      program: stay.days?.length ? daysOf(stay, hotel, flyer.hotels) : undefined,
      hotel: hotel ? { name: hotel.name, opens: !!hotelByName(hotel.name) } : undefined,
      moment: stay.moment,
      img: m?.src ?? undefined,
      alt: m?.alt ?? stay.place,
      part:
        inTurn && part.title && (k === 0 || stays[k - 1].p !== p)
          ? { title: part.title, sub: part.subtitle }
          : undefined,
    };
  });

  /* The basemap tiles that cover the canvas. d3's Mercator and the web's
     tiles share a projection: at zoom z a tile spans T = 2π·scale / 2^z
     canvas units, and tile (i, j) starts at T·i − π·scale + tx (and ty). */
  const scale = projection.scale();
  const [tx, ty] = projection.translate();
  const z = Math.min(16, Math.ceil(Math.log2((2 * Math.PI * scale) / TILE_MAX)));
  const T = (2 * Math.PI * scale) / 2 ** z;
  const x0 = tx - Math.PI * scale;
  const y0 = ty - Math.PI * scale;
  const tiles: { key: string; href: string; x: number; y: number }[] = [];
  for (let j = Math.floor(-y0 / T); j * T + y0 < H; j++) {
    for (let i = Math.floor(-x0 / T); i * T + x0 < W; i++) {
      tiles.push({
        key: `${z}/${j}/${i}`,
        href: `${TILE_URL}/${z}/${j}/${i}`,
        x: x0 + i * T,
        y: y0 + j * T,
      });
    }
  }
  const nights = flyer.parts.flatMap((p) => p.stays).reduce((t, s) => t + (s.nights ?? 0), 0);
  const slept = stays.filter((s) => s.stay.nights).length;
  const modes = [...new Set(legs.map((l) => l.mode))];

  return (
    <RouteLive
      W={W}
      H={H}
      legs={legs}
      markers={markers}
      steps={steps}
      label={`Map of ${journey.region}, ${journey.country}: the route from ${route[0].name} to ${route[route.length - 1].name}`}
      summary={`${slept} stays · ${nights} nights`}
      ends={`${route[0].name} → ${route[route.length - 1].name}`}
      legend={modes.map((mode) => ({ mode, label: modeLabel[mode], d: legKey(mode) }))}
      end={`Day ${journey.days}`}
      before={before}
      after={after}
      crowded={crowded}
    >
      {/* The ground the tiles load over, as .jr-frame's: a calm blue-grey. */}
      <rect x={0} y={0} width={W} height={H} fill="#dde6eb" />
      {tiles.map((t) => (
        <image
          key={t.key}
          href={t.href}
          x={t.x}
          y={t.y}
          width={T + 0.5}
          height={T + 0.5}
          preserveAspectRatio="none"
        />
      ))}
    </RouteLive>
  );
}
