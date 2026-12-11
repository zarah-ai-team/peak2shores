'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Arrow } from '@/components/ui/Button';
import { useSwipe } from '@/components/ui/useDrag';
import type { CardRouteLine, CollectionCardData } from '@/lib/journeyCards';
// The three blues stay defined on every page that shows a journey card
// (the dates and rates read the azure), though the card itself is navy now.
import './card-tones.css';
import './collection-card.css';

/** The card's button, on every journey card of the site (Marc's review of December 2026). */
const CTA = 'Explore the Journey';

/** The dash after a country, as Marc writes the lines: "Switzerland – Lucerne". */
const DASH = '–';

/** A country before its places, "Switzerland –", the dash kept on its line. */
function Lead({ name }: { name: string }) {
  return (
    <>
      <span className="nb">
        <b>{name}</b> {DASH}
      </span>{' '}
    </>
  );
}

/**
 * One row of the Itinerary, as Marc sets it out (his review of December
 * 2026): "Switzerland – Lucerne ● Grindelwald ● Montreux ● Zermatt". The
 * places stand in order with a round bullet between them and the same space
 * on both sides of it. The bullet is drawn (collection-card.css), so it is
 * one size on every screen, and it is kept from a screen reader, which hears
 * a comma after each place instead.
 *
 * A row breaks only between two places, after the bullet: each place is one
 * piece with the bullet that follows it and with its own country ("Zambia –
 * Livingstone ●") or its pair ("Agrigento / Valley of the Temples ●"), and a
 * piece goes to the next line whole. Only a piece wider than the card
 * itself (the narrowest phone) breaks inside, after the dash or the slash,
 * never inside a name ("Lake Garda").
 */
function RouteLine({ line }: { line: CardRouteLine }) {
  return (
    <span className="pit-l">
      {line.lead && <Lead name={line.lead} />}
      {line.stops.map((stop, i) => {
        // A stop may name its own country: "Zambia – Livingstone".
        const at = stop.indexOf(` ${DASH} `);
        const country = at > 0 ? stop.slice(0, at) : null;
        const names = (at > 0 ? stop.slice(at + 3) : stop).split(' / ');
        const more = i < line.stops.length - 1;
        return (
          <Fragment key={stop}>
            <span className="stop">
              {country && <Lead name={country} />}
              {names.map((name, k) => {
                const last = k === names.length - 1;
                return (
                  <Fragment key={name}>
                    <span className="nb">
                      <span className={last && more ? 'more' : undefined}>{name}</span>
                      {!last && ' /'}
                      {last && more && (
                        <>
                          {' '}
                          <i className="sep" aria-hidden>
                            ●
                          </i>
                        </>
                      )}
                    </span>
                    {!last && ' '}
                  </Fragment>
                );
              })}
            </span>{' '}
          </Fragment>
        );
      })}
    </span>
  );
}

/* A touch screen, where a finger swipes a card's photographs; with a mouse
   the dots alone change them, as before. Read on the client only: the server
   renders the card without the swipe. */
const TOUCH = '(pointer: coarse)';
const onTouchChange = (change: () => void) => {
  const query = window.matchMedia(TOUCH);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
};
const isTouch = () => window.matchMedia(TOUCH).matches;
const onServer = () => false;

/** The photographs' sizes: the grid's columns (three from 1101px, two from 761px, one below). */
const SIZES = '(min-width: 1101px) 33vw, (min-width: 761px) 50vw';

/** The smallest a card's photograph is made to fit the screen, in rem (collection-card.css). */
const PHOTO_MIN = 9;
/**
 * The height, in rem, under which a photograph is thought too slight for the
 * words below it (Marc's review of December 2026: the words must not take
 * too much of the picture), so the first of the words gives way sooner.
 */
const PHOTO_EASE = 13;
/**
 * How the words give way where a card would not fit its screen, a step at a
 * time (`data-tight` on the list, collection-card.css): 1, the description
 * is held to three lines; 2, the line about combining journeys goes; 3, the
 * description goes; 4, the tagline goes. The name, the itinerary, the days
 * and the button always stay.
 */
const TIGHTEST = 4;

/**
 * Each card fits within one screen (the owner's decision of 25 November
 * 2026), the room its page gives it (`--pc-room`, a registered length:
 * collection-card.css). The words are measured, and the photograph gives way
 * to them. The cards of one row share a height, so the tallest words of the
 * list (a card's height less its photograph's) are set on the list itself as
 * `--pc-words`, and every photograph of the list keeps the same height, each
 * name starting in line with the next. Where that would leave the photograph
 * too slight (PHOTO_EASE), or even the smallest photograph would leave a card
 * taller than the room (a small phone), or a card set out side by side is
 * taller than the room (a small phone held sideways), the list is marked
 * `data-tight` and the words give way a step at a time (TIGHTEST).
 */
function fitWords(list: HTMLElement) {
  // Not on show (the Map view): nothing to fit, and nothing is undone, so the
  // cards keep their fit for when they come back.
  if (!list.clientWidth) return;
  const room = parseFloat(window.getComputedStyle(list).getPropertyValue('--pc-room'));
  if (!(room > 0)) return;
  // Already fitted to these journeys, this width, this room and these type
  // faces: the observers' round that follows the fit's own change of size
  // (and each card's observer in the same frame) changes nothing, and nothing
  // is undone to measure again, so a page the browser has put back keeps its
  // place.
  const fit = fitKey(list, room);
  if (list.dataset.fit === fit) return;
  const cards = [...list.querySelectorAll<HTMLElement>('.pc')];
  // Measured with every line in, and the photographs held to the room alone.
  list.removeAttribute('data-tight');
  list.style.setProperty('--pc-words', '0px');
  const measure = () => {
    let words = 0;
    let tallest = 0;
    let side = false;
    for (const card of cards) {
      const photo = card.querySelector<HTMLElement>('.pcm');
      if (!photo || !card.offsetHeight) continue;
      tallest = Math.max(tallest, card.offsetHeight);
      // Side by side, the photograph is as tall as the card.
      if (photo.offsetHeight < card.offsetHeight)
        words = Math.max(words, card.offsetHeight - photo.offsetHeight);
      else side = true;
    }
    return { words, tallest, side };
  };
  let m = measure();
  // No card on show after all: fitted afresh the next time.
  if (!m.tallest) {
    delete list.dataset.fit;
    return;
  }
  const rem = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  /** Whether the cards keep within the room with a photograph of at least `photo` rem. */
  const fits = (photo: number) => (m.side ? m.tallest <= room : room - m.words >= photo * rem);
  if (!fits(PHOTO_EASE)) {
    for (let step = 1; step <= TIGHTEST; step++) {
      list.dataset.tight = String(step);
      m = measure();
      if (fits(PHOTO_MIN)) break;
    }
  }
  const words = m.side ? null : `${m.words}px`;
  if (words) list.style.setProperty('--pc-words', words);
  list.dataset.fit = fit;
  kept.set(listKey(list), { fit, words, tight: list.dataset.tight ?? null });
}

/** A list of cards by its kind and its journeys, in order. */
const listKey = (list: HTMLElement) =>
  `${list.className}|${[...list.querySelectorAll('.pc')]
    .map((card) => card.getAttribute('aria-labelledby'))
    .join(',')}`;

/**
 * The state a list's fit was made for: its journeys (a filter changes them,
 * and with them the tallest words), its width, its room, its type faces.
 */
const fitKey = (list: HTMLElement, room: number) =>
  `${listKey(list)}|${list.clientWidth}|${room}|${document.fonts?.status ?? ''}`;

/**
 * The last fit of each list, kept for the visit: the same list drawn again
 * (Back to the page) on the same screen takes it as it is drawn, before the
 * browser puts the page back where the reader left it, so the page is the
 * height it was and they land where they were.
 */
const kept = new Map<string, { fit: string; words: string | null; tight: string | null }>();

function refit(list: HTMLElement) {
  if (list.dataset.fit || !list.clientWidth) return;
  const room = parseFloat(window.getComputedStyle(list).getPropertyValue('--pc-room'));
  if (!(room > 0)) return;
  const last = kept.get(listKey(list));
  if (!last || last.fit !== fitKey(list, room)) return;
  if (last.tight) list.dataset.tight = last.tight;
  else list.removeAttribute('data-tight');
  if (last.words) list.style.setProperty('--pc-words', last.words);
  list.dataset.fit = last.fit;
}

/** A layout effect in the browser, nothing on the server. */
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * A journey as a product card, the same on every page that shows one: its
 * photographs to browse at the top, in the order of the journey, fading into
 * the card's one ground, the house navy (Marc's review of December 2026: one
 * dark navy for every journey card, and one fade); the region at the top
 * left of the photograph and the booking status at its top right, at every
 * width; then the name, the tagline, the description, the Itinerary (a small
 * label and the places in order, a row to a country where Marc groups them,
 * round bullets between the places), the line about combining the journey
 * with another where it has one (the partner's name a link to its page), the
 * days as a pill beside a white button, "Explore the Journey".
 *
 * The pill gives the days alone: no nights, and no departure month (the
 * dates are on the journey's own page). There is no price line until Marc
 * sets a rate (`price`); it then reads "From $12,400 per person" over a
 * hairline, above the button, with nothing to change here.
 *
 * `compact` is the card of the row under a journey's page (More to discover):
 * the lead photograph with the status label on it, the name, its italic
 * subtitle (the tagline), the itinerary, the days and the button, with no
 * region label, description or combining line.
 *
 * A photograph after the first loads once a reader reaches for its dot (a
 * press or the keyboard's focus) or swipes to it. The one asked for shows
 * once it has arrived, and the one before it stays until then, so the frame
 * is never left empty on a slow connection. Every photograph carries its
 * words (Ishika's notes of 24 November 2026: 12 of 15 were empty); the ones
 * not on show are hidden from a screen reader, which hears the one shown.
 *
 * The button is marked `data-fab-clear`: the floating "Connect with our
 * team" steps aside while a card's button is in the strip of the screen
 * where it sits, so it never covers one (ConnectButton).
 */
export function CollectionCard({
  card: c,
  priority = false,
  compact = false,
}: {
  card: CollectionCardData;
  /** Load the lead photograph first: the cards seen as the page opens. */
  priority?: boolean;
  compact?: boolean;
}) {
  /** The photograph shown. */
  const [shot, setShot] = useState(0);
  /** The photograph asked for (the dots show it at once); shown once loaded. */
  const [want, setWant] = useState(0);
  const wanted = useRef(0);
  const loaded = useRef(new Set<number>());
  /** The photographs that may load now, the first aside (it loads as the card comes near). */
  const [warm, setWarm] = useState<ReadonlySet<number>>(() => new Set());
  const heat = (...ks: number[]) =>
    setWarm((w) => (ks.every((k) => w.has(k)) ? w : new Set([...w, ...ks])));
  const touch = useSyncExternalStore(onTouchChange, isTouch, onServer);
  const self = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const noFrame = useRef<HTMLDivElement>(null);
  const href = c.soon ? '/plan#contact' : `/journeys/${c.slug}`;
  const imgs = compact ? c.imgs.slice(0, 1) : c.imgs;
  // One label on every card, The Collection's and More to discover's alike.
  const cta = c.soon ? 'Register your interest' : CTA;
  // The Collection shows two cards to a row on a phone held sideways
  // (collection.css). The compact row is laid out by More to discover's own
  // stylesheet (more-to-discover.css): below 761px one card and the edge of
  // the next, but two and the edge of a third on a phone held sideways, so
  // there half the screen's width bounds its photographs.
  const sizes = compact
    ? `${SIZES}, (orientation: landscape) and (max-height: 500px) 50vw, 100vw`
    : `${SIZES}, (min-width: 540px) and (orientation: landscape) 50vw, 100vw`;

  const pick = (i: number) => {
    wanted.current = i;
    setWant(i);
    if (loaded.current.has(i)) setShot(i);
    else heat(i);
  };
  const arrived = (i: number) => {
    loaded.current.add(i);
    if (wanted.current === i) setShot(i);
  };
  /* A sideways swipe across the photograph on a touch screen, where the card
     has more than one: leftward for the next, rightward for the one before. */
  const swipes = touch && imgs.length > 1;
  useSwipe(swipes ? frame : noFrame, (dir) =>
    pick((wanted.current + dir + imgs.length) % imgs.length),
  );

  // A list drawn again (Back to the page) takes the fit it had at once, as it
  // is drawn (refit, above).
  useBrowserLayoutEffect(() => {
    const list = self.current?.closest('ul');
    if (list) refit(list);
  }, []);

  // The card fits within one screen: its list is measured again whenever a
  // card of it changes size (a new width rewraps the words, a turned phone
  // has a new height), on the next frame, so the fit's own change of size is
  // seen as a new size rather than within the observer's round.
  useEffect(() => {
    const card = self.current;
    const list = card?.closest('ul');
    if (!card || !list) return;
    let frame = 0;
    const watch = new ResizeObserver(() => {
      if (!frame)
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          fitWords(list);
        });
    });
    watch.observe(card);
    return () => {
      watch.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article
      ref={self}
      className={`pc${c.soon ? ' soon' : ''}${compact ? ' compact' : ''}`}
      aria-labelledby={`pc-${c.slug}`}
    >
      <div
        className="pcm"
        ref={swipes ? frame : undefined}
        // A photograph that cannot load is shown as it is, rather than keep
        // the reader waiting on the last one. (React passes an image's error
        // up to here; given to next/image itself, an onError that changes on
        // every render would load every photograph again.)
        onError={(e) => {
          const i = [...e.currentTarget.children].indexOf(e.target as Element);
          if (i >= 0 && i < imgs.length) arrived(i);
        }}
      >
        {imgs.map((m, i) => (
          <Image
            key={m.src}
            className={i === shot ? 'on' : undefined}
            src={m.src}
            // Every photograph is described. One not on show is see-through
            // (collection-card.css), so a photograph still loading draws no
            // words over the frame, and a screen reader hears the one shown.
            alt={m.alt}
            aria-hidden={i === shot ? undefined : true}
            fill
            // Where the crop centres, for a photograph whose subject is not
            // in its middle (the journey's card.ts).
            style={m.pos ? { objectPosition: m.pos } : undefined}
            sizes={sizes}
            priority={priority && i === 0}
            loading={i > 0 && warm.has(i) ? 'eager' : undefined}
            onLoad={() => arrived(i)}
          />
        ))}
        <div className="pcg" aria-hidden />
      </div>
      {/* The region at the photograph's top left, the status at its top
          right on every card, at every width (collection-card.css). */}
      <div className="pctop">
        {!compact && <span>{c.region}</span>}
        {/* The dot drawn by the status, as on the journey pages
            (AvailabilityTag): ringed once guaranteed, muted once sold out. */}
        <span
          className={`st${c.soon ? ' soon' : ''}`}
          data-status={c.soon ? undefined : c.availability.status}
        >
          <i aria-hidden />
          {c.status}
        </span>
      </div>
      <div className="pcb">
        {imgs.length > 1 && (
          <div className="dots" role="group" aria-label="Photographs">
            {imgs.map((m, i) => (
              <button
                key={m.src}
                type="button"
                className={i === want ? 'on' : undefined}
                aria-label={`Photograph ${i + 1} of ${imgs.length}`}
                aria-pressed={i === want}
                onPointerDown={() => heat(i)}
                onFocus={() => heat(i)}
                onClick={() => pick(i)}
              >
                <i />
              </button>
            ))}
          </div>
        )}
        <h3 id={`pc-${c.slug}`}>{c.title}</h3>
        {/* The subtitle, on the compact card too (Marc's review of 9
            December 2026, paragraph 2725: the cards under a journey's page
            carry the "finalized titles, subtitles, itinerary summaries"). */}
        {c.tagline && <p className="tl">{c.tagline}</p>}
        {!compact && c.blurb && <p className="d">{c.blurb}</p>}
        {c.route.length > 0 && (
          <p className="pit">
            <small>Itinerary</small>
            {c.route.map((line) => (
              <RouteLine key={`${line.lead ?? ''}|${line.stops.join('|')}`} line={line} />
            ))}
          </p>
        )}
        {/* Combining this journey with another: one quiet line under the
            itinerary, the partner's name a link to its page. On a touch
            screen the link's own box is taller than its words (a 44px
            target, collection-card.css), so the ring of the keyboard's
            focus is drawn on the words inside it. */}
        {!compact && c.combine && (
          <p className="pcx">
            {c.combine.before}
            <Link href={c.combine.href}>
              <span>{c.combine.title}</span>
            </Link>
            {c.combine.after}
          </p>
        )}
        {/* The foot: the days and the button in one row, under the price
            once there is one (collection-card.css). */}
        <div className="pfoot">
          <div className="ptags">
            <span>{c.duration}</span>
          </div>
          {c.price && <p className="pprice">{c.price}</p>}
          <Link className="pbtn" href={href} data-fab-clear>
            {cta}
            <span className="sr-only">
              {c.soon ? ' in ' : ': '}
              {c.title}
            </span>{' '}
            <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}
