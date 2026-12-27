import type { ReactNode } from 'react';
import type { Journey, JourneyFlyer } from '@/lib/content';
import { hotelByName } from '@/lib/data/hotels';
import type { FlyerStay } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import type { DayView } from './JourneyDays';
import { frameRoute, modeLabel, routeLegs } from './JourneyMap';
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
/** How small a phone may draw it to show a tall route whole (RouteLive), and how much more land that shows at each side. */
const LEAST = 0.64;
const SIDE = (W / LEAST - W) / 2;

/** Does a stay ("Stresa & Lake Maggiore") name a stop on the route ("Stresa")? */
const names = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return x.includes(y) || y.includes(x);
};

/**
 * A chapter's heading as every journey words it, "Chapter One – Cape Town"
 * (ruling R25): a no-break space before the dash, so the dash never starts a
 * line of its own at any width. A line break after the dash in the data keeps
 * the chapter's name together: where the two do not fit one line, the name
 * starts the next ("The Wonders of Imperial China", never "Chapter One – The"
 * over "Wonders of Imperial China"). RouteLive draws it so.
 */
const chapterTitle = (title: string) => title.replace(/ ([–—])(?=\s)/g, '\u00a0$1');

/**
 * A place's name on its tab, its hyphenated words kept whole on a narrow
 * screen ("Emilia-Romagna", never "Emilia-" over "Romagna"): a word joiner,
 * which has no width and is not read out, after each hyphen.
 */
const tabName = (place: string) => place.replace(/-/g, '-\u2060');

/**
 * A stay's line, its hotel's name never broken at a hyphen ("2 nights at The
 * Ritz-" over "Carlton, Xi’an") nor after "St.".
 */
const hotelLine = (line: string, hotel?: string) =>
  hotel ? line.replace(hotel, tabName(hotel).replace(/\bSt\. /g, 'St.\u00a0')) : line;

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
 *
 * The route's shape points (`via`) bend its line along the real road, track
 * or water and are nothing else: no marker, no name, no stay, no day.
 *
 * A place visited on the day the journey travels on to its next stay (a
 * stop's `step: 'next'`: Bern, between Lucerne and Grindelwald) is drawn with
 * that stay, not with the stay before. A stop's `mapLabel` is its name on its
 * marker alone ("Lazise / Lake Garda"). An arrival only some guests travel
 * (`arrival`: Milan, then Modena, into Bologna for guests continuing from
 * Swiss Elegance) is drawn apart, dashed and quiet, with its own line in the
 * key: none of the journey's stays, nights, places or steps, and the map is
 * framed on the journey alone, so its line may come in from the map's edge.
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
  /* The line runs through every point of the journey's route; the places are
     its points that are not shape points. The points of an arrival only some
     guests travel come before it (`arrival`), and lead into its first place. */
  const all = journey.route ?? [];
  const lead = Math.max(
    0,
    all.findIndex((s) => !s.arrival),
  );
  const line = all.slice(lead);
  const route = line.filter((s) => !s.via);
  if (route.length < 2) return null;

  const projection = frameRoute(line, W, H).clipExtent([
    [-2, -2],
    [W + 2, H + 2],
  ]);
  const at = (c: [number, number]) => projection(c) ?? [W / 2, H / 2];

  /* One marker per place; a place visited twice (Split) keeps one. Its name
     sits on the side with more room; its marker may word it otherwise
     (`mapLabel`). */
  const markers: {
    name: string;
    label?: string;
    x: number;
    y: number;
    side: 'l' | 'r';
    minor?: boolean;
    arrival?: boolean;
  }[] = [];
  const markerOf = route.map((stop) => {
    const k = markers.findIndex((m) => m.name === stop.name);
    if (k >= 0) return k;
    const [x, y] = at(stop.coords);
    markers.push({ name: stop.name, label: stop.mapLabel, x, y, side: 'r' });
    return markers.length - 1;
  });

  /* Each leg from one place to the next, on one smooth line through the
     route's shape points (a flight as its own higher arc), drawn by how it
     is traveled, and the places it leaves and reaches (routeLegs). */
  const legs = routeLegs(line, at).map((l) => ({
    d: l.d,
    mode: l.mode,
    parts: l.parts,
    from: markerOf[l.from],
    to: markerOf[l.to],
  }));

  /* The arrival, if any: one dashed line through its points into the
     journey's first place, and a marker for each of its places on the map
     (Modena; Milan lies beyond the map's west edge). */
  const arrivalLine = lead > 0 ? all.slice(0, lead + 1) : [];
  const arrivalPlaces = arrivalLine.slice(0, -1).filter((s) => !s.via);
  const arrival = arrivalLine.length
    ? {
        d: routeLegs(arrivalLine, at)
          .map((l) => l.d)
          .join(' '),
        label: arrivalLine[0].arrival as string,
      }
    : undefined;
  for (const stop of arrivalPlaces) {
    const [x, y] = at(stop.coords);
    if (x < 0 || x > W || y < 0 || y > H || markers.some((m) => m.name === stop.name)) continue;
    markers.push({ name: stop.name, label: stop.mapLabel, x, y, side: 'r', arrival: true });
  }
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

  /* The places the journey sleeps in are the map's main points; every other
     place (a visit along the way, a day out, where the journey ends) is
     marked smaller and lighter. */
  const sleptAt = new Set(stays.filter((s) => s.stay.nights && s.i >= 0).map((s) => markerOf[s.i]));
  markers.forEach((m, k) => {
    m.minor = !sleptAt.has(k);
  });

  /* A chapter's heading stands once, over its first stay in the order the
     route takes them, whether or not its stays follow one another there. A
     part that is only stops along the way, scattered between the stays,
     has none: each of its stops says "Along the way" itself. */
  const headed = flyer.parts.map((part, p) => {
    if (!part.title) return false;
    const ks = stays.flatMap((s, k) => (s.p === p ? [k] : []));
    const together = ks.every((k, j) => j === 0 || k === ks[j - 1] + 1);
    return together || part.stays.some((s) => s.nights);
  });
  const opened = new Set<number>();
  /* How much of the route a stay draws: the legs that lead to it, and the
     days out from it, to places with no stay of their own (the Cape
     Peninsula from Cape Town, Hvar from Split), up to the leg that leaves for
     the next stay; the last stay on the route draws the rest of it. A place
     visited on the way to the next stay (`step: 'next'`) is the next stay's:
     this one stops short of the leg that leaves for it. */
  const drawnTo = (k: number, i: number) => {
    const next = stays.slice(k + 1).find((s) => s.i > i)?.i;
    if (next === undefined) return legs.length;
    const onward = route.findIndex((stop, j) => j > i && j < next && stop.step === 'next');
    return Math.max(i, (onward < 0 ? next : onward) - 1);
  };
  const last = stays.findLastIndex((s) => s.stay.nights);
  /* Each chapter's large photographs, as its heading shows them (a part
     with no heading shows none). */
  const partPhotos = flyer.parts.map((part, p) =>
    headed[p]
      ? (part.photos ?? [])
          .map((key) => getMedia(key))
          .flatMap((x) => (x.src ? [{ src: x.src, alt: x.alt ?? '', pos: x.pos }] : []))
      : [],
  );
  /* Does a stay show its own small photograph beside its row? Not where it
     is one of its chapter's large photographs, nor where its chapter has
     large photographs and the stay is the chapter's one overnight stay, or
     its one stay: the chapter's photograph is the stay's too (ruling R28;
     the client's review of 9 December 2026, paragraph 600). The stay keeps
     its photograph in the data, though no page draws it at present. A stay
     that asks for it (`showMedia`) shows its own there too: another picture
     than the chapter's (the Sichuan opera under the pandas of Chengdu). */
  const ownPhoto = (stay: FlyerStay, p: number, src: string | undefined) => {
    const big = partPhotos[p];
    if (!src || big.some((x) => x.src === src)) return false;
    if (!big.length || stay.showMedia) return true;
    const all = flyer.parts[p].stays;
    const overnight = all.filter((s) => s.nights).length;
    return !(all.length === 1 || (stay.nights && overnight === 1));
  };
  let day = 1;
  const steps: RouteStep[] = stays.map(({ stay, p, i }, k) => {
    const n = stay.nights ?? 0;
    let days = 'Along the way';
    if (n) {
      const end = day + n - 1 + (k === last ? 1 : 0);
      days = end > day ? `Days ${day}–${end}` : `Day ${day}`;
      day += n;
    }
    const media = stay.media ? getMedia(stay.media) : undefined;
    const m = ownPhoto(stay, p, media?.src) ? media : undefined;
    const part = flyer.parts[p];
    const heads = headed[p] && !opened.has(p);
    opened.add(p);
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
      name: tabName(stay.place),
      pin: i >= 0 ? route[i].name : stay.place,
      days,
      nights: n ? `${n} ${n === 1 ? 'night' : 'nights'}` : '',
      tagline: hotelLine(stay.tagline, hotel?.name),
      intro: stay.intro,
      doing: stay.doing,
      program: stay.days?.length ? daysOf(stay, hotel, flyer.hotels) : undefined,
      hotel: hotel ? { name: hotel.name, opens: !!hotelByName(hotel.name) } : undefined,
      moment: stay.moment,
      img: m?.src ?? undefined,
      alt: m?.alt ?? stay.place,
      pos: m?.pos,
      part: heads
        ? {
            title: chapterTitle(part.title as string),
            sub: part.subtitle,
            intro: part.intro,
            photos: partPhotos[p],
          }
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
  /* The columns of tiles that cover the canvas from one line across it to another. */
  const tiles = (from: number, to: number) => {
    const all: ReactNode[] = [];
    for (let j = Math.floor(-y0 / T); j * T + y0 < H; j++) {
      for (let i = Math.floor((from - x0) / T + 1e-6); i * T + x0 < to; i++) {
        all.push(
          <image
            key={`${z}/${j}/${i}`}
            href={`${TILE_URL}/${z}/${j}/${i}`}
            x={x0 + i * T}
            y={y0 + j * T}
            width={T + 0.5}
            height={T + 0.5}
            preserveAspectRatio="none"
          />,
        );
      }
    }
    return all;
  };
  /* The canvas's own first and last columns, and the land at each side. */
  const west = x0 + Math.floor(-x0 / T) * T;
  const east = x0 + Math.ceil((W - x0) / T) * T;
  const nights = flyer.parts.flatMap((p) => p.stays).reduce((t, s) => t + (s.nights ?? 0), 0);
  const slept = stays.filter((s) => s.stay.nights).length;
  /* The ways the route is traveled, in the key's order: road, rail, boat, air. */
  const ways = new Set(legs.flatMap((l) => l.parts.map((x) => x.mode)));
  const modes = (['road', 'rail', 'boat', 'air'] as const).filter((x) => ways.has(x));
  /* The key's places, in words, "Palermo to Taormina" (the client's review
     of 9 December 2026), and the arrival's way in, read out with the map. */
  const ends = `${route[0].name} to ${route[route.length - 1].name}`;
  const by = arrivalPlaces.slice(1).map((s) => s.name);
  const arrivalWords =
    arrival && arrivalPlaces.length
      ? `. ${arrival.label}: from ${arrivalPlaces[0].name} to ${route[0].name}${by.length ? `, by ${by.join(' and ')}` : ''}`
      : '';

  return (
    <RouteLive
      W={W}
      H={H}
      legs={legs}
      markers={markers}
      steps={steps}
      label={`Map of ${journey.region}, ${journey.country}: the route from ${ends}${arrivalWords}`}
      summary={`${slept} stays · ${nights} nights`}
      ends={ends}
      legend={modes.map((mode) => ({ mode, label: modeLabel[mode] }))}
      arrival={arrival}
      end={`Day ${journey.days}`}
      before={before}
      after={after}
      crowded={crowded}
      sides={[...tiles(-SIDE, west), ...tiles(east, W + SIDE)]}
      least={LEAST}
    >
      {/* The ground the tiles load over, as .jr-frame's: a calm blue-grey. */}
      <rect x={0} y={0} width={W} height={H} fill="#dde6eb" />
      {tiles(0, W)}
    </RouteLive>
  );
}
