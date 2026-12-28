'use client';

import Image from 'next/image';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Tied } from '@/components/ui/Tied';
import type { RouteMode } from '@/lib/journeys';
import { bringUp, keepPlace } from '@/lib/keepPlace';
import { HotelName, JourneyDays, type DayView } from './JourneyDays';
import { flightAt, PLANE, PLANE_BOX, WaySample } from './routeMarks';
import { stayPhotoSizes } from './stayPhoto';
import { TravelIcon } from './TravelIcons';

export type RouteStep = {
  /** The marker the stay is at; -1 when it is not on the route. */
  at: number;
  /** How many legs of the route lead there. */
  legs: number;
  /** A stay of one night or more, or a stop along the way. */
  kind: 'stay' | 'pass';
  name: string;
  /** The marker's name for it: "Stresa" for "Stresa & Lake Maggiore". */
  pin: string;
  /** "Days 1–3", "Day 6" or "Along the way". */
  days: string;
  /** "3 nights", or empty for a stop along the way. */
  nights: string;
  tagline: string;
  /** The stay's own introduction, under its title. */
  intro?: string;
  /** "What you'll do": the flyer's lines, listed where Marc has not written the days. */
  doing: string[];
  /** The stay's days in Marc's words, listed in place of `doing` where he has written them. */
  program?: DayView[];
  /** The stay's hotel, as the journey lists it; `opens`: it has a pop-up under "Where you'll stay". */
  hotel?: { name: string; opens: boolean };
  moment?: string;
  img?: string;
  alt: string;
  /** Where the photograph's crop centres (CSS object-position). */
  pos?: string;
  /** The chapter of the journey this stay begins: its heading, introduction and photographs. */
  part?: {
    title: string;
    sub?: string;
    intro?: string;
    photos?: { src: string; alt: string; pos?: string }[];
  };
};

/**
 * A stay's button: the same words on every stay of every journey, whether it
 * opens to its days or to what you will do there (the client's review of
 * 9 December 2026).
 */
const SHOW = 'Explore the Itinerary';

/**
 * A stay's line longer than this (in characters) is a whole sentence (Swiss
 * Elegance: "Three nights at Hotel Schweizerhof Luzern, discovering…"), not a
 * few words: in a narrow column it is set a step smaller, across the column
 * (itinerary.css, `is-long`).
 */
const LONG_LINE = 100;
/** A place's name too long to have its days beside it on a small laptop. */
const LONG_NAME = 20;

/**
 * How wide a chapter's photographs are drawn: across the stays' column, or
 * half of it. On a phone held upright a photograph is cropped by its height
 * (4:3 across, 4:5 or square in half: itinerary.css), so the file is as wide
 * as a 3:2 photograph that fills the frame.
 */
const partPhotoSizes = (one: boolean) =>
  one
    ? '(max-width: 599px) 100vw, (max-width: 1023px) 60vw, 44vw'
    : '(max-width: 599px) 80vw, (max-width: 1023px) 30vw, 22vw';

/**
 * A leg of the route: its path, how it is traveled and the markers it leaves
 * and reaches. `parts`: the same path in pieces, where it is traveled more
 * than one way; a piece that is a day out from the first place before the
 * journey moves on (`lead`: Lake Lucerne and Mount Pilatus from Lucerne) is
 * lit from the start, and a piece may mark a boat's way too short to see
 * (`marks`: points of the canvas).
 */
type Leg = {
  d: string;
  mode: RouteMode;
  from?: number;
  to?: number;
  parts?: { d: string; mode: RouteMode; lead?: boolean; marks?: [number, number][] }[];
};
/**
 * A place on the map; `label`: its name on the map, where it is worded
 * otherwise ("Lazise / Lake Garda"); `minor`: one the journey does not sleep
 * in, marked smaller and lighter; `arrival`: a place on the arrival only some
 * guests travel (Modena), never lit as the journey's own.
 */
type Marker = {
  name: string;
  label?: string;
  x: number;
  y: number;
  side: 'l' | 'r';
  minor?: boolean;
  arrival?: boolean;
};
/** Where a place's name sits: right or left of its dot (chosen on the server), or above or below it. */
type Side = Marker['side'] | 't' | 'b';
/** A name's side, and how far a name above or below its dot is slid along to stay on the map (px). */
/** A name's side and slide; `ny`, how far it is nudged down (up, below 0) off a dot where its side is
    taken (px); `hide` for a day visit's name that finds no clear place. */
type Name = { side: Side; nx: number; ny?: number; hide?: boolean };
/** A box on the map, in px from the frame's top left corner. */
type Box = { l: number; t: number; r: number; b: number };

/** How long the map rests on each stay while it plays, and on the whole route. */
const DWELL = 4200;
const OVERVIEW = 3000;
/** How close the camera comes to a stay. */
const ZOOM = 1.75;
/** A phone, held upright or sideways. */
const PHONE = '(max-width: 599.98px), (orientation: landscape) and (max-height: 500px)';

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** A length an element's style works out to, in px; 0 where it has none. */
const lengthOf = (el: Element, name: string) =>
  parseFloat(getComputedStyle(el).getPropertyValue(name)) || 0;
const overlap = (a: Box, c: Box) =>
  Math.max(0, Math.min(a.r, c.r) - Math.max(a.l, c.l)) *
  Math.max(0, Math.min(a.b, c.b) - Math.max(a.t, c.t));

/**
 * How long a leg's path is at most, in canvas units: the length of the line
 * through its points and its curves' control points, which a curve is never
 * longer than. Each leg is drawn in by a dash this long (a little more), so
 * the whole leg is hidden or shown whatever its shape, however it turns back
 * on itself (Rovinj to Motovun and back, the Krka loop).
 */
function reach(d: string) {
  const n = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  let len = 0;
  for (let k = 2; k + 1 < n.length; k += 2) len += Math.hypot(n[k] - n[k - 2], n[k + 1] - n[k - 1]);
  return len * 1.02 + 4;
}

/**
 * Points along a path, about 3 canvas units apart: on the lines through its
 * points and its curves' control points, which the curves keep close to.
 */
function pointsOn(d: string) {
  const v = (d.match(/-?\d*\.?\d+/g) ?? []).map(Number);
  const out: [number, number][] = [];
  for (let k = 2; k + 1 < v.length; k += 2) {
    const [x0, y0, x1, y1] = [v[k - 2], v[k - 1], v[k], v[k + 1]];
    const m = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3));
    for (let t = 0; t < m; t++) out.push([x0 + ((x1 - x0) * t) / m, y0 + ((y1 - y0) * t) / m]);
  }
  return out;
}

/** The order the ways are drawn in, one over the other: the roads first, a boat on top. */
const LAYER: Record<RouteMode, number> = { road: 0, air: 1, rail: 2, boat: 3 };

/** The boat of the site's icons (RateIcon), on a 24-unit grid. */
const BOAT =
  'M3 16.5 5 20h14l2-3.5H3ZM6 16.5V11h12v5.5M9 11V7h6v4M12 7V3M3 21.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1';

/** Where on its arc a flight's aircraft may fly (0 its start, 1 its end): halfway, or up to a tenth from either end. */
const HALFWAY = 0.5;
const ALONG = Array.from({ length: 21 }, (_, k) => 0.1 + k * 0.04);

/**
 * The itinerary, live: the map follows the stays as you read them. Scrolling
 * down the days moves the map with you — the stay at your eye line lights in
 * the list, the camera glides and closes in on its place, the route draws the
 * leg that led there and a marker travels along it. Above the first stay the
 * map shows the whole route. Opening a stay, or a place on the map, takes you
 * there. The play button tours the stays on its own instead (the pointer over
 * the map pauses it), and any scroll hands the map back to your reading.
 *
 * The stays are the left, wider column and the map stands on their right,
 * pinned in view while they are read (the client's wireframe of December
 * 2026). The map stays first in the markup, as a phone shows it, riding above
 * the stays; itinerary.css puts it on the right where the two stand side by
 * side. Under the map, its key: the two kinds of place (overnight, along the
 * way) and the ways the route is traveled.
 *
 * On a phone held upright the pinned map would leave a slot of the screen to
 * read the stays through, so it gives way to them (`view`, itinerary.css):
 * whole while the route is read from above, a low band once the stays pass
 * under it, and out of the way while an opened stay's days are read. Its box
 * keeps its height throughout, so nothing under it moves.
 *
 * The land is drawn on the server and handed in as `children` (and `sides`).
 */
export function RouteLive({
  W,
  H,
  legs,
  markers,
  steps,
  label,
  summary,
  ends,
  legend,
  arrival,
  end,
  before,
  after,
  crowded = false,
  sides,
  least,
  children,
}: {
  W: number;
  H: number;
  legs: Leg[];
  markers: Marker[];
  steps: RouteStep[];
  label: string;
  summary: string;
  ends: string;
  /** Each way of traveling the route takes, in the key's words. */
  legend: { mode: Leg['mode']; label: string }[];
  /**
   * An arrival only some guests travel, into the journey's first place (from
   * Milan by Modena, for guests continuing from Swiss Elegance): its path,
   * drawn dashed and quiet under the route and never lit by it, and its line
   * in the key ("For guests continuing from Swiss Elegance").
   */
  arrival?: { d: string; label: string };
  /** The journey's last day ("Day 10"), marked at the foot of the stays as its end. */
  end?: string;
  /** What opens the timeline before the first stay: an optional journey travelled first, if any. */
  before?: ReactNode;
  /** What follows the journey's end on the timeline: the optional extension, if any. */
  after?: ReactNode;
  /**
   * Places close together on the map (days out from a stay at the scale of
   * a continent: The Rhythm of Southern Africa): their names are kept clear
   * of each other at every size, as on a small map, not on a phone alone.
   */
  crowded?: boolean;
  /** The land carried on at both sides of the canvas, for a phone that draws the whole route smaller. */
  sides: ReactNode;
  /** How small it may draw it (1: the canvas as it is); `sides` reach as far as this shows. */
  least: number;
  children: ReactNode;
}) {
  // The stay the map is on (-1: the whole route), and the one opened in the list.
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  // The map's tiles are fetched once the reader comes near the map.
  const [near, setNear] = useState(false);
  // Where each place's name sits, once measured against the frame.
  const [names, setNames] = useState<Name[]>([]);
  // How the frame shows the whole route: at the canvas's own size, on a phone
  // lifted a little or drawn smaller (`s`, and `y` in canvas units).
  const [overview, setOverview] = useState({ s: 1, y: 0 });
  // The land at both sides of the canvas, from the first view that shows it.
  // It stays: a phone turned upright glides back to the canvas's own size.
  const [beyond, setBeyond] = useState(false);
  // On a phone held upright: whether the stays have come up behind the map,
  // and how much of the map's foot its low band leaves out (px; 0 elsewhere).
  const [reading, setReading] = useState(false);
  const [fold, setFold] = useState(0);
  // How much of the canvas lies above what the frame shows, and as much below
  // it, on the whole map and in its low band (canvas units).
  const [spare, setSpare] = useState({ whole: 0, low: 0 });
  const frame = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const pins = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  // A chosen stay holds the map a moment, while its body opens and the page settles.
  const holdUntil = useRef(0);
  /* Opening a stay below the open one closes that one at once (`snap`), and the
     page moves by what it lost, so the stay just chosen stays where it was
     pressed rather than leaping off the top of the screen (a stay with its
     days is long: The Soul of Sicily). `anchor` is where its button was; without a `top`, the stay
     itself goes to the top of the screen (chosen on the map, `pick`). */
  const [snap, setSnap] = useState(-1);
  const anchor = useRef<{ k: number; top?: number } | null>(null);
  const n = steps.length;

  /* Each leg's length at most (`reach`); its pieces, in the order they are
     drawn (by way, the boats last); and the small boats that mark a boat's
     way too short to see (the water taxi in Venice), each with its leg. */
  const reaches = useMemo(() => legs.map((leg) => reach(leg.d)), [legs]);
  const pieces = useMemo(
    () =>
      legs
        .flatMap((leg, i) =>
          (leg.parts ?? [{ d: leg.d, mode: leg.mode }]).map((part, j) => ({ part, i, j })),
        )
        .sort((a, b) => LAYER[a.part.mode] - LAYER[b.part.mode] || a.i - b.i || a.j - b.j),
    [legs],
  );
  const marks = useMemo(
    () =>
      legs.flatMap((leg, i) =>
        (leg.parts ?? []).flatMap((part) =>
          (part.marks ?? []).map(([x, y]) => ({ x, y, leg: i, lead: !!part.lead })),
        ),
      ),
    [legs],
  );
  /* The flights: each one's arc, on which a small aircraft flies, and its leg. */
  const flights = useMemo(
    () =>
      legs.flatMap((leg, i) =>
        (leg.parts ?? [leg])
          .filter((part) => part.mode === 'air')
          .map((part) => ({ d: part.d, leg: i })),
      ),
    [legs],
  );
  /* Points along the route: its boats' ways, each on its own, which no name
     hides on the whole route, and every piece of it, which a small boat keeps
     off. */
  const sails = useMemo(
    () =>
      legs.flatMap((leg) =>
        (leg.parts ?? [leg]).filter((part) => part.mode === 'boat').map((part) => pointsOn(part.d)),
      ),
    [legs],
  );
  const lines = useMemo(
    () => legs.flatMap((leg) => (leg.parts ?? [leg]).flatMap((part) => pointsOn(part.d))),
    [legs],
  );
  // Where each boat sits beside its point, once measured against the frame
  // (px); `hide` for one not shown in this view (off the map, or on another
  // boat's point at this size).
  const [spots, setSpots] = useState<{ x: number; y: number; hide?: boolean }[]>([]);
  // How far along its arc each flight's aircraft flies in the view shown
  // (halfway, until that is measured against the frame too); `hide` where the
  // part of the arc on the map has no room for it.
  const [flown, setFlown] = useState<{ t: number; hide?: boolean }[]>([]);

  /* Follow the reading: the stay whose top has passed the eye line is the one
     on the map. The eye line sits just under the map where the map rides
     pinned above the stays (tablet and phone), and 45% down the screen where
     it does not (beside the stays on a laptop; scrolled away on a short
     screen). */
  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    let raf = 0;
    let last = Number.NaN;
    const read = () => {
      raf = 0;
      const vh = window.innerHeight;
      const el = side.current;
      const mapFoot =
        el && getComputedStyle(el).position === 'sticky' ? el.getBoundingClientRect().bottom : null;
      // The stays fill the room the low band gives back: only then is it given.
      const low = el ? lengthOf(el, '--jr-low') : 0;
      const freed = low > 0 ? (frame.current?.clientHeight ?? 0) - low : 0;
      const top = main.current?.getBoundingClientRect().top;
      setReading(mapFoot !== null && freed > 0 && top !== undefined && top <= mapFoot - freed);
      // A stay just chosen keeps the map while the page settles; the map has
      // made room for it by then (above), or it would lie over its heading.
      if (performance.now() < holdUntil.current) return;
      const line = mapFoot !== null ? mapFoot + (vh - mapFoot) * 0.2 : vh * 0.45;
      const items = Array.from(ol.children) as HTMLElement[];
      let k = -1;
      for (let i = 0; i < items.length; i++) {
        if (items[i].getBoundingClientRect().top <= line) k = i;
      }
      // Once the foot of the list is well up the screen, the map is on the
      // last stay (Milan), while the whole itinerary is still in view.
      const foot = ol.getBoundingClientRect().bottom;
      if (items.length && foot <= vh * 0.88 && items[0].getBoundingClientRect().top < vh * 0.5)
        k = items.length - 1;
      if (k === last) return;
      const first = Number.isNaN(last);
      last = k;
      if (first) {
        if (k >= 0) setActive(k);
        return;
      }
      setPlaying(false);
      setActive(k);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), {
      threshold: 0.45,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* The tiles (the children) are 30 images, nearly 1 MB: they are asked for
     as the reader comes within 600px of the map, not with the page (the map
     is 1.5 to 8 screens down). Until then the frame shows the same blue-grey
     ground they load over. */
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* On a phone the map shows a band across the middle of the canvas. For the
     whole route it is taken a little lower (7% of the canvas at most, as far
     as the canvas reaches), so the route sits higher, clear of the play
     button and the credit at the frame's foot (the owner's decision of 19
     November 2026); never so far that the route's first place north comes
     within 1rem of the frame's top. A route taller than the band
     (The Rhythm of Southern Africa, from Cape Town to the Victoria Falls; most
     on a small phone held sideways) is drawn smaller, so its first place and
     its last both show. Nothing of this where the frame shows the whole
     canvas. */
  useEffect(() => {
    const el = frame.current;
    const camEl = pins.current?.parentElement;
    if (!el || !camEl) return;
    const phone = window.matchMedia(`(max-width: 640px), ${PHONE}`);
    const own = markers.filter((m) => !m.arrival).map((m) => m.y);
    const north = Math.min(...own);
    const south = Math.max(...own);
    const measure = () => {
      const ch = camEl.offsetHeight;
      const fh = el.clientHeight;
      const out = (ch - fh) / 2;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const tall = ((south - north) / H) * ch;
      let whole = { s: 1, y: 0 };
      if (out > 1 && tall > fh - 1.5 * rem) {
        const s = Math.max(least, (fh - 2.75 * rem) / tall);
        whole = { s, y: H / 2 - ((north + south) / 2) * s - ((0.25 * rem) / ch) * H };
      } else if (phone.matches) {
        const px = Math.min(out - 1, (north / H) * ch - out - rem);
        if (px > 0) whole = { s: 1, y: -Math.min(0.07 * H, (px / ch) * H) };
      }
      setOverview((was) => (was.s === whole.s && was.y === whole.y ? was : whole));
      if (whole.s < 1) setBeyond(true);
      const low = lengthOf(el, '--jr-low');
      const less = low > 0 ? Math.max(0, el.clientHeight - low) : 0;
      const units = (d: number) => (ch > 0 && d > 1 ? (d / ch) * H : 0);
      const next = { whole: units(out), low: units(out + less / 2) };
      setFold(less);
      setSpare((was) => (was.whole === next.whole && was.low === next.low ? was : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    phone.addEventListener('change', measure);
    return () => {
      ro.disconnect();
      phone.removeEventListener('change', measure);
    };
  }, [H, markers, least]);

  // The clock: each stay for DWELL, the whole route for OVERVIEW, round again.
  useEffect(() => {
    if (!playing || !inView || held || n < 2) return;
    const t = window.setTimeout(
      () => setActive((a) => (a + 1 >= n ? -1 : a + 1)),
      active === -1 ? OVERVIEW : DWELL,
    );
    return () => window.clearTimeout(t);
  }, [playing, inView, held, active, n]);

  /** A visitor's choice: the map goes there and stays; the stay opens, or closes. */
  const choose = (k: number) => {
    holdUntil.current = performance.now() + 900;
    setPlaying(false);
    setActive(k);
    if (open >= 0 && open < k) {
      const button = list.current?.children[k]?.querySelector('.jr-acc');
      if (button) anchor.current = { k, top: button.getBoundingClientRect().top };
      setSnap(open);
    }
    setOpen((o) => (o === k ? -1 : k));
  };
  /** A stay at the top of the screen: with its chapter's name on a phone, beside the map elsewhere. */
  const bring = (k: number) => {
    const li = list.current?.children[k];
    const stay = window.matchMedia(PHONE).matches ? li : li?.querySelector('.jr-stay');
    if (stay) bringUp(stay);
  };
  /** Whether a stay stands in the window, with room for its first day's title (8rem) below it. */
  const inSight = (k: number) => {
    const top = list.current?.children[k]?.querySelector('.jr-top')?.getBoundingClientRect();
    const page = getComputedStyle(document.documentElement);
    const bars = parseFloat(page.scrollPaddingTop) || 0;
    const room = 8 * (parseFloat(page.fontSize) || 16);
    return !!top && top.top >= bars - 1 && top.bottom + room <= window.innerHeight;
  };
  /**
   * A place chosen on the map. Its stay may be many screens from the one being
   * read: it is brought to the reader, opened, at the top of the screen. On a
   * tablet and a laptop a stay in sight beside the map opens where it stands.
   */
  const pick = (k: number) => {
    if (!window.matchMedia(PHONE).matches && inSight(k)) {
      choose(k);
      return;
    }
    holdUntil.current = performance.now() + 900;
    setPlaying(false);
    setActive(k);
    if (open === k) {
      bring(k);
      return;
    }
    anchor.current = { k };
    if (open >= 0 && open < k) setSnap(open);
    setOpen(k);
  };

  useLayoutEffect(() => {
    const a = anchor.current;
    if (!a) return;
    anchor.current = null;
    const button = list.current?.children[a.k]?.querySelector('.jr-acc');
    if (a.top === undefined) bring(a.k);
    else if (button) keepPlace(button.getBoundingClientRect().top - a.top);
    // The next stay closed is closed slowly again.
    const t = window.setTimeout(() => setSnap(-1), 50);
    return () => window.clearTimeout(t);
  }, [open]);

  /* An address can name a day (`#day-4`: the Experiences page's card for the
     Cape Winelands). Its stay stands open on arrival, at once, so the page's
     menu finds the day at its full height and brings it to its place
     (JourneyTabs, as it does a section). */
  useEffect(() => {
    const day = Number(/^#day-(\d+)$/.exec(window.location.hash)?.[1]);
    const k = steps.findIndex((x) => x.program?.some((d) => d.n === day));
    if (k < 0) return;
    setActive(k);
    setSnap(k);
    setOpen(k);
    const t = window.setTimeout(() => setSnap(-1), 900);
    return () => window.clearTimeout(t);
  }, [steps]);

  const step = active >= 0 ? steps[active] : null;
  const here = step && step.at >= 0 ? markers[step.at] : null;
  /* Under chapter headings (h3) a stay is an h4 and its days h5; without
     chapters a stay is an h3 and its days h4. */
  const chapters = steps.some((x) => x.part);
  const StayH = chapters ? 'h4' : 'h3';

  /* How a phone held upright shows the map (above): whole, a low band while
     the stays are read, away while an opened stay's days are. Playing, and
     where the map does not ride above the stays, it is whole. */
  const view = !reading || playing ? 'whole' : active >= 0 && open === active ? 'away' : 'low';
  const low = view !== 'whole' && active >= 0;
  const cut = low ? fold : 0;

  // The camera: centred on the place, never past the edge of the map as the
  // frame shows it (a phone's frame is a band of the canvas, so a place near
  // the canvas's top or foot still comes to its middle); for the whole route,
  // lifted or drawn smaller on a phone (above).
  const s = here ? ZOOM : overview.s;
  const past = low ? spare.low : spare.whole;
  const tx = here ? clamp(W / 2 - here.x * s, W - W * s, 0) : (W - W * s) / 2;
  const ty = here ? clamp(H / 2 - here.y * s, H - H * s - past, past) : overview.y;
  const cam = {
    transform: `translate(${(tx / W) * 100}%, ${(ty / H) * 100}%) scale(${s})`,
    '--s': s,
  } as CSSProperties;

  // The route so far: up to the stay shown, or all of it; the places it has
  // reached are the stays up to this one and the places its legs join (the
  // first among them where the journey begins: Bari, on the way to Fasano).
  // A place of the arrival is never lit as the journey's own.
  const drawn = step ? step.legs : legs.length;
  const reached = new Set(
    step
      ? [
          ...steps.slice(0, active + 1).map((x) => x.at),
          ...legs.slice(0, drawn).flatMap((l) => [l.from ?? -1, l.to ?? -1]),
        ]
      : markers.map((_, i) => i),
  );
  // Between rounds the traveller waits, unseen, at the first place.
  const tr = here ?? markers[Math.max(0, steps[0]?.at ?? 0)];
  const hereAt = here ? markers.indexOf(here) : -1;

  /* Each place's name sits on the side of its dot chosen on the server. Where
     the map is drawn smaller than on a laptop, a place near its edge could
     have its name run out of the frame ("or Valley"), and on a small map the
     names crowd: for the view the camera is moving to, a name that would be
     cut, or lie over a dot, another name or what sits on the map (the pill,
     the play button, the credit), goes to the other side, or above or below
     its dot (slid along it, and to stay on the map), wherever it is most
     whole and clear. No name is drawn through a dot. The names are placed in
     turn, the place the map is on first, then the places the journey sleeps,
     then the rest, each clear of those before it: where two cannot both
     fit, the overnight place's name stays and the other gives way. A place
     just off the map turns its name away from it, so that no name, or part
     of one ("ontreux"), shows without its dot. A map whose places crowd
     (`crowded`), or that marks places along the way beside its overnight
     places (`minor`), is placed so at every size. The small boats and the
     flights' aircraft are set after the names, clear of them. */
  useEffect(() => {
    const el = frame.current;
    const layer = pins.current;
    const camEl = layer?.parentElement;
    if (!el || !layer || !camEl) return;
    const small = window.matchMedia('(max-width: 1279.98px), (pointer: coarse)');
    let live = true;
    const place = () => {
      if (!live) return;
      const next: Name[] = markers.map((m) => ({ side: m.side, nx: 0 }));
      let boatsAt: { x: number; y: number; hide?: boolean }[] = marks.map(() => ({ x: 0, y: 0 }));
      let planesAt: { t: number; hide?: boolean }[] = flights.map(() => ({ t: HALFWAY }));
      if (
        crowded ||
        small.matches ||
        markers.some((m) => m.minor) ||
        marks.length ||
        flights.length
      ) {
        const fw = el.clientWidth;
        const fh = el.clientHeight - cut;
        // The camera's box is centred in the frame (on a laptop it is the frame).
        const cw = camEl.offsetWidth;
        const ch = camEl.offsetHeight;
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        const fr = el.getBoundingClientRect();
        // What sits on the map is held to the foot of the part shown: where it
        // will be once the band has finished moving. (The low band shows the
        // credit alone.)
        const still = lengthOf(el, '--jr-cut') - cut;
        const over = Array.from(
          el.querySelectorAll(cut > 0 ? '.jr-attr' : '.jr-pill, .jr-play, .jr-attr'),
          (c) => {
            const r = c.getBoundingClientRect();
            return {
              l: r.left - fr.left,
              t: r.top - fr.top + still,
              r: r.right - fr.left,
              b: r.bottom - fr.top + still,
            };
          },
        );
        const tags = Array.from(layer.querySelectorAll<HTMLElement>('.jr-pin .nm'));
        const at = markers.map((m) => ({
          x: (fw - cw) / 2 + ((m.x * s + tx) / W) * cw,
          y: (fh - ch) / 2 + ((m.y * s + ty) / H) * ch,
        }));
        // A place along the way is drawn smaller (itinerary.css), unless the
        // map is on it.
        const quiet = (i: number) => !!markers[i].minor && i !== hereAt;
        // Each dot as drawn, with its white ring (`ring`: 18px, 12px along the
        // way, and 1.45 times larger where the map is) and without (12px, 8px).
        const box = ({ x, y }: { x: number; y: number }, r: number): Box => ({
          l: x - r,
          t: y - r,
          r: x + r,
          b: y + r,
        });
        const dots = at.map((p, i) =>
          box(p, (i === hereAt ? 0.5625 : quiet(i) ? 0.25 : 0.375) * rem),
        );
        const rings = at.map((p, i) =>
          box(p, (i === hereAt ? 0.8125 : quiet(i) ? 0.375 : 0.5625) * rem),
        );
        // A name's box on a side, with the offsets of itinerary.css; the
        // current place's name is drawn 1.15 times larger. Above or below the
        // dot, it slides along (nx): to one end or the other (`slide`), and to
        // stay on the map, as far as the dot's edge.
        // Where its side is taken by a dot, a name can be nudged (`ny`, px):
        // beside its dot, up or down; above or below it, further out.
        const label = (i: number, to: Side, slide = 0, ny = 0): Name & Box => {
          const k = i === hereAt ? 1.15 : 1;
          const w = (tags[i]?.offsetWidth ?? 0) * k;
          const h = tags[i]?.offsetHeight ?? 0;
          const { x, y } = at[i];
          const q = quiet(i);
          if (to === 'l' || to === 'r') {
            const gap = (q ? 0.75 : 1) * rem;
            const mid = y + (q ? -0.5625 : -0.875) * rem + h / 2 + ny;
            const l = to === 'r' ? x + gap : x - gap - w;
            const t = mid - (h * k) / 2;
            // Against the frame's edge it draws in towards its dot, as far as
            // the dot's ring, to end 4px inside.
            const give = gap - (i === hereAt ? 0.8125 : q ? 0.375 : 0.5625) * rem - 1;
            const nx = Math.round(clamp(clamp(0, 4 - l, fw - 4 - (l + w)), -give, give));
            return { side: to, nx, ny, l: l + nx, r: l + w + nx, t, b: t + h * k };
          }
          const t =
            (to === 't' ? y + (q ? -1.75 : -2.25) * rem + h - h * k : y + (q ? 0.6875 : 1) * rem) +
            ny;
          const reach = Math.max(0, w / 2 - rem / 2);
          const nx = Math.round(
            clamp(clamp(slide * reach, 2 - (x - w / 2), fw - 2 - (x + w / 2)), -reach, reach),
          );
          return { side: to, nx, ny, l: x - w / 2 + nx, r: x + w / 2 + nx, t, b: t + h * k };
        };
        // How much of a box falls outside the frame, in px².
        const outside = (b: Box) =>
          (Math.max(0, -b.l) + Math.max(0, b.r - fw)) * (b.b - b.t) +
          (Math.max(0, -b.t) + Math.max(0, b.b - fh)) * (b.r - b.l);
        const map: Box = { l: 0, t: 0, r: fw, b: fh };
        // The order the names are placed in: where the map is, the places the
        // journey sleeps, a stop along the way with its own stay in the list
        // (Cefalù), then the rest, each kind in the route's order.
        const rank = (i: number) =>
          i === hereAt ? 0 : !markers[i].minor ? 1 : steps.some((x) => x.at === i) ? 2 : 3;
        const order = markers.map((_, i) => i).sort((a, b) => rank(a) - rank(b) || a - b);
        const shown = at.map(({ x, y }) => x >= 0 && x <= fw && y >= 0 && y <= fh);
        // A point of the canvas on the screen.
        const px = ({ x, y }: { x: number; y: number }) => ({
          x: (fw - cw) / 2 + ((x * s + tx) / W) * cw,
          y: (fh - ch) / 2 + ((y * s + ty) / H) * ch,
        });
        // Each flight's arc in steps of a 24th: an overnight place's name may
        // cross a flight (up to five steps of it) but does not lie along it,
        // where it would hide the way between two places (the Three Gorges'
        // over the flight from Yichang to Shanghai, on a phone).
        const flyAt = (d: string, t: number) => px(flightAt(d, t));
        const arcs = flights.map(({ d }) =>
          Array.from({ length: 23 }, (_, k) => flyAt(d, (k + 1) / 24)),
        );
        const inside = (all: { x: number; y: number }[], b: Box) =>
          all.filter((p) => p.x > b.l && p.x < b.r && p.y > b.t && p.y < b.b).length;
        const onFlights = (b: Box) =>
          arcs.reduce((sum, arc) => sum + Math.max(0, inside(arc, b) - 5), 0);
        // On the whole route, nor does it hide more than a quarter of a
        // boat's way long enough to be read there (3.5rem: the Yangtze from
        // Chongqing to the Three Gorges, under Chengdu's on a tablet).
        const rivers =
          hereAt < 0
            ? sails
                .filter((way) => way.length * 3 * s * (cw / W) >= 3.5 * rem)
                .map((way) => way.map(([x, y]) => px({ x, y })))
            : [];
        const onRivers = (b: Box) =>
          rivers.reduce((sum, way) => {
            const more = inside(way, b) - way.length / 4;
            return sum + (more > 0 ? more + 2 : 0);
          }, 0);
        // The names placed so far, each kept 2px clear; among them the name
        // of the place the map is on (`plate`).
        const named: Box[] = [];
        let plate: Box | null = null;
        for (const i of order) {
          const { x, y } = at[i];
          const mine = label(i, next[i].side);
          if (!shown[i]) {
            // A place off the map keeps its name off it too: no name without its dot.
            if (overlap(mine, map) < 1) continue;
            const away: Side = x < 0 ? 'l' : x > fw ? 'r' : y < 0 ? 't' : 'b';
            next[i] = { side: away, nx: 0 };
            continue;
          }
          // What a box lies on, in px²: the other places' dots and their white
          // rings, the frame's edge, what sits on the map and the names placed
          // before it. A dot counts eight times over: a name is never drawn
          // through one. A name whose end beside its dot (the point of it
          // nearest the dot) lies as near another place's dot would read as
          // that place's: as bad as one cut short, and twice as bad where that
          // place is one the journey sleeps in, with its own name. An
          // overnight place's name may lie nearer a smaller dot along the way
          // (Sorrento's, beyond Positano's a few px off), whose own name gives
          // way if need be.
          const onDots = (b: Box) =>
            dots.reduce((sum, d, j) => sum + (j === i ? 0 : overlap(b, d)), 0);
          const onRings = (b: Box) =>
            rings.reduce((sum, d, j) => sum + (j === i ? 0 : overlap(b, d)), 0);
          const astray = (b: Box) => {
            const ax = clamp(x, b.l, b.r);
            const ay = clamp(y, b.t, b.b);
            const own = Math.hypot(ax - x, ay - y) + 1;
            return at.reduce(
              (worst, p, j) =>
                j === i ||
                !shown[j] ||
                (quiet(j) && !quiet(i)) ||
                Math.hypot(ax - p.x, ay - p.y) >= own
                  ? worst
                  : Math.max(worst, quiet(j) ? 80 : 160),
              0,
            );
          };
          const cost = (b: Box) =>
            onDots(b) * 8 +
            onRings(b) +
            outside(b) +
            astray(b) +
            (quiet(i) ? 0 : (onFlights(b) + onRivers(b)) * 40) +
            over.reduce((sum, o) => sum + overlap(b, o), 0) +
            named.reduce(
              (sum, o) => sum + overlap(b, { l: o.l - 2, t: o.t - 2, r: o.r + 2, b: o.b + 2 }),
              0,
            );
          // Clear: touched by no more than a sliver (40px², 2px along it), and
          // by no dot itself, at most the edge of its white ring.
          const clear = (b: Box) => onDots(b) <= 4 && cost(b) <= 40;
          let best = mine;
          let low = cost(mine);
          const consider = (b: Name & Box) => {
            const c = cost(b);
            if (c < low - 0.5) {
              best = b;
              low = c;
            }
          };
          if (!clear(mine)) {
            const other = mine.side === 'l' ? 'r' : 'l';
            [
              label(i, other),
              label(i, 't'),
              label(i, 'b'),
              label(i, 't', -1),
              label(i, 't', 1),
              label(i, 'b', -1),
              label(i, 'b', 1),
            ].forEach(consider);
          }
          // Still on a dot, say: half a line up or down beside the dot, or a
          // step or two further out above or below it.
          if (!clear(best)) {
            const half = 0.5 * rem;
            for (const side of ['l', 'r'] as const) {
              consider(label(i, side, 0, -half));
              consider(label(i, side, 0, half));
            }
            for (const out of [0.75 * rem, 1.25 * rem]) {
              for (const slide of [0, -1, 1]) {
                consider(label(i, 't', slide, -out));
                consider(label(i, 'b', slide, out));
              }
            }
          }
          next[i] = { side: best.side, nx: best.nx, ny: best.ny };
          // A place the journey does not sleep in (a day's visit, a stop
          // along the way, a place on the arrival) whose name is still cut by
          // the frame or lies on a dot or another name keeps its dot and
          // gives up its name, so the overnight places stay clear: the stays
          // below name it (Livingstone beside Victoria Falls, Cape Peninsula
          // beside Cape Town on a phone). On the smallest maps, once the map
          // is on a stay, so does any other place ("Greater Kruger" behind
          // the pill at Victoria Falls on a phone held sideways). And so does a
          // place along the way whose name had to step out while its own dot
          // lies under a larger one: nothing would stand beside that name
          // (Three Gorges Dam, under Yichang, on the whole of China).
          const buried =
            quiet(i) &&
            !!best.ny &&
            (best.side === 't' || best.side === 'b') &&
            rings.some(
              (ring, j) =>
                j !== i && !quiet(j) && overlap(dots[i], ring) > overlap(dots[i], dots[i]) / 2,
            );
          if (
            buried ||
            (!clear(best) && i !== hereAt && (markers[i].minor || (hereAt >= 0 && fw < 340)))
          ) {
            next[i] = { ...next[i], hide: true };
            continue;
          }
          named.push(best);
          if (i === hereAt) plate = best;
        }
        /* The small boats, each beside its point (often under a place's
           dot: Venice's water taxi), after the names: on the side of the
           point away from the nearest place where that is clear, else
           wherever it lies least on the dots and their rings, the names,
           what sits on the map, the frame's edge (the more so on a phone's
           small map, where a sign cut by it reads as a slip, and may step
           further out), the other boats and the route's lines. A boat whose
           point or nearest place is off the map
           in this view, or whose place is under the pill, Play or the
           credit, is not shown (Stresa's below the frame at Grindelwald),
           nor one whose point lies within 1.5rem of another boat's
           (Sirmione's beside Lazise's on the whole route): one boat says the
           boats there. A boat at another place does not stand on the line of
           the name of the place the map is on, within 1rem of its ends, where
           it reads as part of that name (the Borromean Islands' boat beside
           "Zermatt" on a small map). */
        const half = 0.6875 * rem;
        const aside: Box | null = plate && {
          l: plate.l - rem,
          t: plate.t,
          r: plate.r + rem,
          b: plate.b,
        };
        const boats: Box[] = [];
        const points: { x: number; y: number }[] = [];
        const route = marks.length
          ? lines.map(([x, y]) => ({
              x: (fw - cw) / 2 + ((x * s + tx) / W) * cw,
              y: (fh - ch) / 2 + ((y * s + ty) / H) * ch,
            }))
          : [];
        const onMap = (p: { x: number; y: number }) =>
          p.x >= 0 &&
          p.x <= fw &&
          p.y >= 0 &&
          p.y <= fh &&
          !over.some((o) => p.x > o.l && p.x < o.r && p.y > o.t && p.y < o.b);
        boatsAt = marks.map((mk) => {
          const ax = (fw - cw) / 2 + ((mk.x * s + tx) / W) * cw;
          const ay = (fh - ch) / 2 + ((mk.y * s + ty) / H) * ch;
          const near = at.reduce((a, p) =>
            Math.hypot(p.x - ax, p.y - ay) < Math.hypot(a.x - ax, a.y - ay) ? p : a,
          );
          if (
            !onMap({ x: ax, y: ay }) ||
            !onMap(near) ||
            points.some((p) => Math.hypot(p.x - ax, p.y - ay) < 1.5 * rem)
          )
            return { x: 0, y: 0, hide: true };
          points.push({ x: ax, y: ay });
          // The lit place's name and the room at its ends, where this boat is another place's.
          const keep = aside && near !== at[hereAt] ? aside : null;
          // Down and to the left where the point is on the place's dot.
          const away =
            Math.hypot(ax - near.x, ay - near.y) < 2
              ? (3 * Math.PI) / 4
              : Math.atan2(ay - near.y, ax - near.x);
          let best = { x: 0, y: 0, c: Infinity, box: { l: 0, t: 0, r: 0, b: 0 } };
          (fw < 400 ? [1.375, 1.875, 2.5, 3] : [1.375, 1.875, 2.5]).forEach((out, o) =>
            [0, 1, -1, 2, -2, 3, -3, 4].forEach((turn, t) => {
              const x = Math.cos(away + (turn * Math.PI) / 4) * out * rem;
              const y = Math.sin(away + (turn * Math.PI) / 4) * out * rem;
              const b = { l: ax + x - half, t: ay + y - half, r: ax + x + half, b: ay + y + half };
              const c =
                dots.reduce((sum, d) => sum + overlap(b, d), 0) * 8 +
                rings.reduce((sum, d) => sum + overlap(b, d), 0) +
                outside(b) * (fw < 400 ? 12 : 4) +
                over.reduce((sum, d) => sum + overlap(b, d), 0) * 4 +
                named.reduce(
                  (sum, d) => sum + overlap(b, { l: d.l - 2, t: d.t - 2, r: d.r + 2, b: d.b + 2 }),
                  0,
                ) *
                  4 +
                boats.reduce((sum, d) => sum + overlap(b, d), 0) * 4 +
                (keep ? overlap(b, keep) * 4 : 0) +
                route.filter((p) => p.x > b.l && p.x < b.r && p.y > b.t && p.y < b.b).length * 30 +
                o * 12 +
                t * 3;
              if (c < best.c) best = { x, y, c, box: b };
            }),
          );
          boats.push(best.box);
          return { x: Math.round(best.x), y: Math.round(best.y) };
        });
        /* The flights' aircraft, each on its own arc: halfway along it where it
           is clear there of the places, their names, what sits on the map, its
           edge and the other flights, else at the nearest point to halfway that
           is (with the camera close to one end of a long flight, its middle is
           off the map: Greater Kruger). An aircraft that would be cut by the
           frame, or lie on the credit, wherever it flew, is not shown: the arc
           says the flight there. */
        const wing = lengthOf(layer.querySelector('.jr-plane svg') ?? layer, 'width') * 0.42;
        const planes: Box[] = [];
        planesAt = flights.map(({ d }, j) => {
          const others = arcs.filter((_, k) => k !== j).flat();
          let best = { t: HALFWAY, c: Infinity, box: map };
          for (const t of ALONG) {
            const p = flyAt(d, t);
            const b = box(p, wing);
            const on = (all: Box[]) => all.reduce((sum, o) => sum + overlap(b, o), 0);
            const c =
              on(dots) * 8 +
              on(rings) +
              outside(box(p, wing + 0.625 * rem)) * 4 +
              on([...over, ...named, ...boats, ...planes]) * 4 +
              inside(others, b) * 30 +
              Math.abs(t - HALFWAY) * 400;
            if (c < best.c) best = { t, c, box: b };
          }
          if (outside(best.box) + over.reduce((sum, o) => sum + overlap(best.box, o), 0) > 1)
            return { t: best.t, hide: true };
          planes.push(best.box);
          return { t: best.t };
        });
      }
      const key = (a: Name[]) =>
        a.map((x) => `${x.side}${x.nx}/${x.ny ?? 0}${x.hide ? 'h' : ''}`).join();
      setNames((was) => (key(was) === key(next) ? was : next));
      const spot = (a: { x: number; y: number; hide?: boolean }[]) =>
        a.map((p) => `${p.x}/${p.y}${p.hide ? 'h' : ''}`).join();
      setSpots((was) => (spot(was) === spot(boatsAt) ? was : boatsAt));
      const air = (a: { t: number; hide?: boolean }[]) =>
        a.map((p) => `${p.t}${p.hide ? 'h' : ''}`).join();
      setFlown((was) => (air(was) === air(planesAt) ? was : planesAt));
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    small.addEventListener('change', place);
    // Once the names' font has come in, they are measured again.
    void document.fonts?.ready.then(place);
    return () => {
      live = false;
      ro.disconnect();
      small.removeEventListener('change', place);
    };
  }, [markers, marks, flights, sails, lines, steps, W, H, s, tx, ty, hereAt, active, crowded, cut]);

  return (
    <section className="jy jr" id="itinerary" aria-labelledby="jr-h">
      <div className="jr-side" ref={side} data-view={low ? view : undefined}>
        <div className="jr-stick">
          <div
            ref={frame}
            className="jr-frame"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
          >
            <div className="jr-cam" style={cam}>
              <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
                {near ? children : null}
                {near && beyond ? sides : null}
                {/* Each leg is drawn in, and out, by one dash along it as long
                    as the leg (`reach`): off, the dash lies wholly before the
                    leg's start, a little further than its round end reaches,
                    so no part of the leg shows; on, it covers the whole leg,
                    its round ends past both of the leg's ends. */}
                <defs>
                  {legs.map((leg, i) => (
                    <mask
                      key={i}
                      id={`jr-m-${i}`}
                      maskUnits="userSpaceOnUse"
                      x={-W}
                      y={-H}
                      width={W * 3}
                      height={H * 3}
                    >
                      <path
                        className="jr-reveal"
                        d={leg.d}
                        style={{
                          strokeDasharray: `${reaches[i]} ${reaches[i] + 60}`,
                          strokeDashoffset: i < drawn ? 0 : reaches[i] + 22,
                        }}
                      />
                    </mask>
                  ))}
                </defs>
                {/* The arrival only some guests travel: dashed and quiet,
                    drawn whole from the start, under the journey's own line. */}
                {arrival && (
                  <g className="jr-arr">
                    <path className="case" d={arrival.d} vectorEffect="non-scaling-stroke" />
                    <path className="ln" d={arrival.d} vectorEffect="non-scaling-stroke" />
                  </g>
                )}
                {/* Each leg in the line of how it is traveled; a leg traveled
                    more than one way (a drive, then a boat) piece by piece,
                    all drawn in by the leg's one mask (a day out from the
                    first place, lit from the start, by none). The faint
                    line of every piece first, so none crosses a lit one;
                    then the lit pieces, a way at a time: the roads, the
                    flights, the rail, and the boats on top, so a boat that
                    keeps to the shore shows over the road beside it. */}
                {pieces.map(({ part, i, j }) => (
                  <g key={`b${i}-${j}`} className={`jr-leg is-${part.mode}`}>
                    <path className="base" d={part.d} vectorEffect="non-scaling-stroke" />
                  </g>
                ))}
                {pieces.map(({ part, i, j }) => {
                  const mask = part.lead ? undefined : `url(#jr-m-${i})`;
                  return (
                    <g key={`${i}-${j}`} className={`jr-leg is-${part.mode}`}>
                      <path
                        className="glow"
                        d={part.d}
                        mask={mask}
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        className="on"
                        d={part.d}
                        mask={mask}
                        vectorEffect="non-scaling-stroke"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="jr-pins" ref={pins}>
                <span
                  className={`jr-traveller${here ? ' on' : ''}`}
                  aria-hidden
                  style={{ left: `${(tr.x / W) * 100}%`, top: `${(tr.y / H) * 100}%` }}
                />
                {/* A small boat beside a boat's way too short to see, quiet
                    until its leg is drawn, then in the route's blue; shown
                    once its place beside the point is measured. */}
                {marks.map((mk, j) => (
                  <span
                    key={`${mk.x},${mk.y}`}
                    className={`jr-boat${mk.lead || mk.leg < drawn ? ' on' : ''}`}
                    data-hide={!spots[j] || spots[j].hide ? '' : undefined}
                    aria-hidden
                    style={
                      {
                        left: `${(mk.x / W) * 100}%`,
                        top: `${(mk.y / H) * 100}%`,
                        '--bx': `${spots[j]?.x ?? 0}px`,
                        '--by': `${spots[j]?.y ?? 0}px`,
                      } as CSSProperties
                    }
                  >
                    <svg viewBox="0 0 24 24">
                      <path d={BOAT} />
                    </svg>
                  </span>
                ))}
                {/* A flight's aircraft, on its arc and turned the way it flies,
                    quiet until its leg is drawn, then in the route's blue. */}
                {flights.map((f, j) => {
                  const p = flightAt(f.d, flown[j]?.t ?? HALFWAY);
                  return (
                    <span
                      key={f.d}
                      className={`jr-plane${f.leg < drawn ? ' on' : ''}`}
                      aria-hidden
                      data-hide={flown[j]?.hide || undefined}
                      style={
                        {
                          left: `${(p.x / W) * 100}%`,
                          top: `${(p.y / H) * 100}%`,
                          '--turn': `${p.turn}deg`,
                        } as CSSProperties
                      }
                    >
                      <svg viewBox={PLANE_BOX}>
                        <path d={PLANE} />
                      </svg>
                    </span>
                  );
                })}
                {markers.map((m, i) => {
                  const k = steps.findIndex((x) => x.at === i);
                  const nx = names[i]?.nx;
                  const ny = names[i]?.ny;
                  /* Out of the Tab order: a place can be outside the part of
                     the map shown, and each has its row in the stays below,
                     which does the same. A tap or a click still takes it. */
                  return (
                    <button
                      key={m.name}
                      type="button"
                      tabIndex={-1}
                      className={`jr-pin${m.minor ? ' minor' : ''}${m.arrival ? ' arr' : ''}${here === m ? ' here' : ''}${reached.has(i) && !m.arrival ? ' seen' : ''}`}
                      data-side={names[i]?.side ?? m.side}
                      data-idle={k < 0 ? '' : undefined}
                      data-hide={names[i]?.hide ? '' : undefined}
                      style={
                        {
                          left: `${(m.x / W) * 100}%`,
                          top: `${(m.y / H) * 100}%`,
                          '--nx': nx ? `${nx}px` : undefined,
                          '--ny': ny ? `${ny}px` : undefined,
                        } as CSSProperties
                      }
                      onClick={k >= 0 ? () => pick(k) : undefined}
                      aria-label={
                        k >= 0 ? `${steps[k].name}, ${steps[k].days}` : (m.label ?? m.name)
                      }
                    >
                      <span className="dot" aria-hidden />
                      <span className="nm" aria-hidden>
                        {m.label ?? m.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <span className="jr-vig" aria-hidden />
            <span className="jr-attr">Map: Esri, HERE, Garmin, USGS</span>

            {/* Where a long place takes two lines, it never breaks inside its
                nights or days ("3 nights" stays whole), nor before the dot:
                a space that does not break ties the dot to the place's last
                word, so no line starts with it. */}
            <span className="jr-pill" aria-live="polite" data-whole={step ? undefined : ''}>
              <i aria-hidden />
              <span className="jr-pt">
                {step ? (
                  <>
                    {step.pin}&nbsp;· <span className="jr-pn">{step.nights || step.days}</span>
                  </>
                ) : (
                  'The whole route'
                )}
              </span>
            </span>
            <button
              type="button"
              className="jr-play"
              onClick={() => {
                // On a phone the days being read stay open: they may be all
                // the screen shows.
                if (!playing && !window.matchMedia(PHONE).matches) setOpen(-1);
                // The mouse that pressed it rests on the map: the tour starts
                // all the same, and pauses the next time a mouse comes over it.
                setHeld(false);
                setPlaying(!playing);
              }}
              aria-label={playing ? 'Pause the route' : 'Play the route'}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                {playing ? <path d="M9 6v12M15 6v12" /> : <path d="M8 5.5v13l11-6.5z" />}
              </svg>
            </button>
          </div>

          <div className="jr-foot">
            {/* The places' key, on its own line above the rest (the client's
                wireframe of December 2026): the dot of a place the journey
                sleeps in and, where the map marks any, the smaller dot of a
                place along the way. */}
            <span className="jr-pkey">
              <span>
                <i aria-hidden />
                Overnight
              </span>
              {markers.some((m) => m.minor && !m.arrival) && (
                <span>
                  <i className="minor" aria-hidden />
                  Along the way
                </span>
              )}
            </span>
            <span>{summary}</span>
            <span className="jr-key">
              {legend.map((l) => (
                <span key={l.mode}>
                  <WaySample mode={l.mode} />
                  {/* Where a boat's way is too short to see at the map's
                      scale it is marked with the small boat: the key shows
                      that mark beside the boat's line. */}
                  {l.mode === 'boat' && marks.length > 0 && (
                    <svg aria-hidden className="jr-keyboat" viewBox="0 0 24 24">
                      <path d={BOAT} />
                    </svg>
                  )}
                  {l.label}
                </span>
              ))}
            </span>
            <span>{ends}</span>
            {arrival && (
              <span className="jr-arrkey">
                <svg aria-hidden viewBox="0 0 28 6" width="28" height="6">
                  <path d="M1 3 H27" />
                </svg>
                {arrival.label}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="jr-main" ref={main}>
        <p className="lab">Stay by stay</p>
        <h2 id="jr-h">Itinerary</h2>
        {/* The stays on one timeline (itinerary.css): a node for each, filled
            as far as the stay the map is on, which glows ("live"); the stays
            read are filled navy, those to come are open rings, a stop along
            the way a smaller ring. Each stay shows its place on a tab, its
            days, its hotel and its photograph; its button (stretched over
            all of it) opens its days, or what you will do there. An optional
            journey travelled first (`before`) opens the timeline above them,
            its dashed line running down into the first stay's node. */}
        {before}
        <ol
          className="jr-stays"
          ref={list}
          data-long={steps.some((x) => x.img && x.name.length > LONG_NAME) ? '' : undefined}
          data-photos={steps.some((x) => x.img && x.kind === 'stay') ? '' : undefined}
        >
          {steps.map((x, k) => (
            <li
              key={x.name}
              className={`${x.kind}${k < active ? ' past' : ''}${k === active ? ' on' : ''}`}
            >
              {x.part && (
                <div className="jr-part">
                  {/* The chapter's name on a line of its own where the
                      data asks for it (JyItinerary's `chapterTitle`). */}
                  <h3>
                    {x.part.title.split('\n').flatMap((words, i) =>
                      i
                        ? [
                            ' ',
                            <span key={i} className="jr-cname">
                              {words}
                            </span>,
                          ]
                        : words,
                    )}
                  </h3>
                  {x.part.sub && (
                    <p className="sub">
                      <Tied>{x.part.sub}</Tied>
                    </p>
                  )}
                  {x.part.intro && <p className="pi">{x.part.intro}</p>}
                  {x.part.photos && x.part.photos.length > 0 && (
                    <ul className="jr-pph" data-n={Math.min(x.part.photos.length, 4)}>
                      {x.part.photos.slice(0, 4).map((ph, j, all) => (
                        <li key={ph.src}>
                          <Image
                            src={ph.src}
                            alt={ph.alt}
                            fill
                            sizes={partPhotoSizes(
                              all.length === 1 || (all.length === 3 && j === 0),
                            )}
                            style={ph.pos ? { objectPosition: ph.pos } : undefined}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              <div className="jr-stay">
                <span className="jr-node" aria-hidden />
                <div className="jr-top">
                  <div className={`jr-grid${x.tagline.length > LONG_LINE ? ' is-long' : ''}`}>
                    {/* The tab and its days on one line where they fit. */}
                    <div className="jr-hd">
                      <StayH className="jr-name">
                        <span className="jr-tag">
                          <TravelIcon name="pin" />
                          {x.name}
                        </span>
                      </StayH>
                      <p className="when">{x.nights ? `${x.days} · ${x.nights}` : x.days}</p>
                    </div>
                    <div className="jr-tx">
                      {/* A stay without a line of its own ("Along the Way – Cefalù") prints none. */}
                      {x.tagline && <p className="tl">{x.tagline}</p>}
                      {x.intro && <p className="si">{x.intro}</p>}
                    </div>
                    {/* The hotel, and the stay's button (beside it on a laptop). */}
                    <div className="jr-act">
                      {x.hotel && (
                        <p className="jr-ht">
                          <TravelIcon name="bed" />
                          <span className="sr-only">Hotel: </span>
                          {x.hotel.opens ? (
                            <button
                              type="button"
                              className="jr-hotel"
                              data-hotel={x.hotel.name}
                              aria-haspopup="dialog"
                            >
                              <HotelName name={x.hotel.name} />
                            </button>
                          ) : (
                            <span>{x.hotel.name}</span>
                          )}
                        </p>
                      )}
                      <button
                        type="button"
                        className="jr-acc"
                        aria-expanded={open === k}
                        aria-controls={`jr-b-${k}`}
                        onClick={() => choose(k)}
                      >
                        {/* The same words open or closed (the chevron turns),
                            so nothing beside them moves as the stay opens. */}
                        <span className="lb">
                          {SHOW}
                          <span className="sr-only">, {x.name}</span>
                        </span>
                        <span className="chev" aria-hidden>
                          <svg viewBox="0 0 24 24">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </span>
                      </button>
                    </div>
                    {x.img && (
                      <span className="ph">
                        <Image
                          src={x.img}
                          alt={x.alt}
                          fill
                          sizes={stayPhotoSizes(260)}
                          style={x.pos ? { objectPosition: x.pos } : undefined}
                        />
                      </span>
                    )}
                  </div>
                </div>
                <div
                  id={`jr-b-${k}`}
                  className={`jr-body${open === k ? ' on' : ''}${snap === k ? ' snap' : ''}`}
                  inert={open !== k}
                >
                  <div>
                    <div className="in">
                      {x.program?.length ? (
                        <JourneyDays days={x.program} level={chapters ? 5 : 4} anchors />
                      ) : (
                        <div className="jr-do">
                          <p className="lb">What you’ll do</p>
                          <ul>
                            {x.doing.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {x.moment && (
                        <p className="mo">
                          <b>A Peaks2Shores moment</b>
                          {x.moment}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        {/* The journey's last day closes the timeline; anything after it
            (`after`: the optional extension) branches off below on a dashed
            line, so it never reads as more of the journey's own days. */}
        {end && (
          <div className={`jr-end${active === n - 1 ? ' on' : ''}`}>
            <span className="jr-node" aria-hidden />
            <p>
              <span className="d">{end}</span>
              <span className="t">End of the journey</span>
            </p>
          </div>
        )}
        {after}
      </div>
    </section>
  );
}
