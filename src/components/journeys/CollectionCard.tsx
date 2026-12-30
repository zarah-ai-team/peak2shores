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
import { Tied } from '@/components/ui/Tied';
import { useSwipe } from '@/components/ui/useDrag';
import { availability, limitedAvailability } from '@/lib/availability';
import type { CardCountry, CardRouteLine, CollectionCardData } from '@/lib/journeyCards';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import './collection-card.css';

/** The card's button, on every journey card of the site (Marc's review of December 2026). */
const CTA = 'Explore the Journey';
/** The same on a phone's Collection, beside the days (the client's layout of 24 December 2026). */
const CTA_SHORT = 'View Journey';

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
 * A place, or its pair ("Agrigento / Valley of the Temples"), with the bullet
 * after it where another follows. The bullet is drawn (collection-card.css),
 * so it is one size on every screen, and it is kept from a screen reader,
 * which hears a comma after the place instead. It breaks only after the
 * slash, never inside a name ("Lake Garda").
 */
function Place({ name, more }: { name: string; more: boolean }) {
  const names = name.split(' / ');
  return names.map((part, k) => {
    const last = k === names.length - 1;
    return (
      <Fragment key={part}>
        <span className="nb">
          <span className={last && more ? 'more' : undefined}>{part}</span>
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
  });
}

/**
 * One row of the Itinerary, as Marc sets it out (his review of December
 * 2026): "Switzerland – Lucerne ● Grindelwald ● Montreux ● Zermatt". The
 * places stand in order with a round bullet between them and the same space
 * on both sides of it (Place).
 *
 * A row breaks only between two places, after the bullet: each place is one
 * piece with the bullet that follows it and with its own country ("Zambia –
 * Livingstone ●") or its pair ("Agrigento / Valley of the Temples ●"), and a
 * piece goes to the next line whole. Only a piece wider than the card
 * itself (the narrowest phone) breaks inside, after the dash or the slash.
 */
function RouteLine({ line }: { line: CardRouteLine }) {
  return (
    <span className="pit-l">
      {line.lead && <Lead name={line.lead} />}
      {line.stops.map((stop, i) => {
        // A stop may name its own country: "Zambia – Livingstone".
        const at = stop.indexOf(` ${DASH} `);
        const country = at > 0 ? stop.slice(0, at) : null;
        return (
          <Fragment key={stop}>
            <span className="stop">
              {country && <Lead name={country} />}
              <Place name={at > 0 ? stop.slice(at + 3) : stop} more={i < line.stops.length - 1} />
            </span>{' '}
          </Fragment>
        );
      })}
    </span>
  );
}

/**
 * The Itinerary on a phone's Collection: a row to each country, its name at
 * the left and its places beside it (the client's layout of 24 December
 * 2026). The styles show it in place of the lines above, never both.
 *
 * A pair longer than the column ("Agrigento / Valley of the Temples") is no
 * single piece there: it starts on the line before and breaks after its
 * slash, where it would otherwise leave "Agrigento /" on a line of its own.
 */
function RouteRows({ rows }: { rows: CardCountry[] }) {
  return (
    <div className="pcr">
      <p className="pcr-k">Itinerary</p>
      <dl>
        {rows.map(({ country, places }) => (
          <div key={country}>
            <dt>{country}</dt>
            <dd>
              {places.map((place, i) => (
                <Fragment key={place}>
                  <span className={place.length > 30 ? undefined : 'stop'}>
                    <Place name={place} more={i < places.length - 1} />
                  </span>{' '}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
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

/**
 * The height, in rem, under which a photograph is thought too slight for the
 * words below it (Marc's review of December 2026: the words must not take
 * too much of the picture), so the first of the words gives way sooner.
 */
const PHOTO_EASE = 13;
/**
 * How the words give way where a card would not fit its screen, a step at a
 * time (`data-tight` on the list, or on the card's own place in it:
 * collection-card.css): 0, the itineraries of a row start each under its own
 * description, no longer level; price, a card with a price holds its own
 * description to three lines, so the cards beside it keep theirs; 1, every
 * description is held to three lines; price-2, that of a card with a price to
 * two; 2, the line about combining journeys goes; 3, the description goes; 4,
 * the tagline goes. The Collection on a phone held upright, which has neither
 * the description nor the tagline, draws its parts closer together at 0 and 3
 * instead, and at 4 sets the name a little smaller and lets the photograph
 * give way further. The name, the itinerary, the days and the button always
 * stay.
 */
const STEPS = ['0', 'price', '1', 'price-2', '2', '3', '4'] as const;

/** How a list, or one card's own place in it, was fitted. */
type Fit = { words: string | null; tight: string | null };

const pxOf = (el: Element, name: string) =>
  parseFloat(window.getComputedStyle(el).getPropertyValue(name));

const cardsOf = (list: HTMLElement) => [...list.querySelectorAll<HTMLElement>('.pc')];

/** A phone, held upright or sideways. */
const PHONE = '(max-width: 600px), (orientation: landscape) and (max-height: 500px)';

/**
 * What is fitted together: the whole list where its cards stand side by side,
 * and each card by itself where a phone shows them one above another, so a
 * photograph gives way to its own words alone and not to the wordiest card's.
 */
function groupsOf(list: HTMLElement) {
  const cards = cardsOf(list);
  const [first, ...rest] = cards.map((card) => Math.round(card.getBoundingClientRect().left));
  const column =
    window.matchMedia(PHONE).matches && rest.length > 0 && rest.every((left) => left === first);
  return column
    ? cards.map((card) => ({ at: card.parentElement ?? card, cards: [card] }))
    : [{ at: list, cards }];
}

function setFit(at: HTMLElement, { words, tight }: Fit) {
  if (tight) at.dataset.tight = tight;
  else at.removeAttribute('data-tight');
  if (words) at.style.setProperty('--pc-words', words);
  else at.style.removeProperty('--pc-words');
}

/** No fit, neither on the list nor on a card's own place in it. */
function unfit(list: HTMLElement) {
  for (const at of [list, ...list.querySelectorAll<HTMLElement>(':scope > li')])
    setFit(at, { words: null, tight: null });
}

/** Fits cards that share a height to the room (fitWords); none where none is on show. */
function fitGroup(at: HTMLElement, cards: HTMLElement[], room: number, rem: number): Fit | null {
  // Measured with every line in, and the photographs held to the room alone.
  setFit(at, { words: '0px', tight: null });
  const measure = () => {
    let words = 0;
    let tallest = 0;
    let least = 0;
    let side = false;
    for (const card of cards) {
      const photo = card.querySelector<HTMLElement>('.pcm');
      if (!photo || !card.offsetHeight) continue;
      tallest = Math.max(tallest, card.offsetHeight);
      // Side by side, the photograph is as tall as the card.
      if (photo.offsetHeight < card.offsetHeight) {
        words = Math.max(words, card.offsetHeight - photo.offsetHeight);
        least = Math.max(least, pxOf(photo, '--pc-least') || 0);
      } else side = true;
    }
    return { words, tallest, least, side };
  };
  let m = measure();
  if (!m.tallest) return null;
  /** Whether the cards keep within the room with a photograph of at least `photo` pixels. */
  const fits = (photo: number) =>
    m.side ? m.tallest <= room : room - m.words >= Math.max(photo, m.least);
  if (!fits(PHOTO_EASE * rem)) {
    for (const step of STEPS) {
      at.dataset.tight = step;
      m = measure();
      if (fits(step === '0' || step === 'price' ? PHOTO_EASE * rem : 0)) break;
    }
  }
  const fit = { words: m.side ? null : `${m.words}px`, tight: at.dataset.tight ?? null };
  setFit(at, fit);
  return fit;
}

/**
 * Each card fits within one screen (the owner's decision of 25 November
 * 2026), the room its page gives it (`--pc-room`, a registered length:
 * collection-card.css). The words are measured, and the photograph gives way
 * to them, down to the least its card allows (`--pc-least`, there too). The
 * cards of one row share a height, so the tallest words of the list (a card's
 * height less its photograph's) are set on the list itself as `--pc-words`,
 * and every photograph of the list keeps the same height, each name starting
 * in line with the next; a phone's, one above another, are each fitted alone
 * (groupsOf). Where that would leave the photograph too slight (PHOTO_EASE),
 * or even the smallest photograph would leave a card taller than the room (a
 * small phone), or a card set out side by side is taller than the room (a
 * small phone held sideways), the cards are marked `data-tight` and the words
 * give way a step at a time (STEPS).
 */
function fitWords(list: HTMLElement) {
  // Not on show (the Map view): nothing to fit, and nothing is undone, so the
  // cards keep their fit for when they come back.
  if (!list.clientWidth) return;
  const room = pxOf(list, '--pc-room');
  if (!(room > 0)) return;
  // Already fitted to these journeys, this width, this room and these type
  // faces: the observers' round that follows the fit's own change of size
  // (and each card's observer in the same frame) changes nothing, and nothing
  // is undone to measure again, so a page the browser has put back keeps its
  // place.
  const fit = fitKey(list, cardsOf(list), room);
  if (list.dataset.fit === fit) return;
  const rem = parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  // A turned phone may set out in a row the cards it had in a column.
  unfit(list);
  let fitted = false;
  for (const { at, cards } of groupsOf(list)) {
    const own = fitGroup(at, cards, room, rem);
    if (!own) continue;
    kept.set(fitKey(list, cards, room), own);
    fitted = true;
  }
  // No card on show after all: fitted afresh the next time.
  if (fitted) list.dataset.fit = fit;
  else delete list.dataset.fit;
}

/**
 * What a fit was made for: the kind of list, the journeys fitted together (a
 * filter changes a row's, and with them the tallest words), the list's width,
 * its room, its type faces.
 */
const fitKey = (list: HTMLElement, cards: HTMLElement[], room: number) =>
  [
    list.className,
    cards.map((card) => card.getAttribute('aria-labelledby')).join(),
    list.clientWidth,
    room,
    document.fonts?.status ?? '',
  ].join('|');

/**
 * Each fit, kept for the visit: the same cards drawn again (Back to the page,
 * its filter as it was left; a filter cleared) on the same screen take theirs
 * as they are drawn, before the browser puts the page back where the reader
 * left it, so the page is the height it was and they land where they were.
 */
const kept = new Map<string, Fit>();

function refit(list: HTMLElement) {
  if (!kept.size || !list.clientWidth) return;
  const room = pxOf(list, '--pc-room');
  if (!(room > 0) || list.dataset.fit === fitKey(list, cardsOf(list), room)) return;
  const groups = groupsOf(list).map(({ at, cards }) => ({
    at,
    fit: kept.get(fitKey(list, cards, room)),
  }));
  const whole = groups.every(({ fit }) => fit);
  // The fit of the cards that stood there before goes with them: a filter's
  // one card is fitted as a list, the cards of a column each alone.
  if (whole) unfit(list);
  for (const { at, fit } of groups) if (fit) setFit(at, fit);
  if (whole) list.dataset.fit = fitKey(list, cardsOf(list), room);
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
 * sets one (`price`); it then reads "USD 12,400 per person" above the days
 * and the button, with nothing to change here.
 *
 * On a phone held upright The Collection's cards are set out as the client
 * drew them on 24 December 2026: the name centered under the photograph, the
 * Itinerary as rows (RouteRows), and the days and a smaller "View Journey" on
 * one line under a hairline. The styles choose; both are in the page.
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
 * To a finger the whole card is the button: a tap on the photograph, the name
 * or the itinerary opens the journey too (the button's own cover,
 * collection-card.css); the dots and the partner journey's link stand above it.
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
  /** Whether it came by a swipe back: it then wipes in from the left, with the finger. */
  const [back, setBack] = useState(false);
  const backward = useRef(false);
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
  const nowhere = useRef<HTMLElement>(null);
  // A journey still to come: "Register your interest" opens the site's request
  // pop-up about it (RequestHost, from `data-request-interest` on the card),
  // as on the Experiences pages; a link to /plan before the script runs.
  const href = c.soon ? PRIVATE_TRAVEL_HREF : `/journeys/${c.slug}`;
  const imgs = compact ? c.imgs.slice(0, 1) : c.imgs;
  // "Guaranteed | Limited Availability" (the client's list of 21 December 2026).
  const limited = !c.soon && c.availability.status === 'guaranteed' && !!c.availability.limited;
  // The Collection shows two cards to a row on a phone held sideways
  // (collection.css). The compact row is laid out by More to discover's own
  // stylesheet (more-to-discover.css): below 761px one card and the edge of
  // the next, but two and the edge of a third on a phone held sideways, so
  // there half the screen's width bounds its photographs.
  const sizes = compact
    ? `${SIZES}, (orientation: landscape) and (max-height: 500px) 50vw, 100vw`
    : `${SIZES}, (min-width: 540px) and (orientation: landscape) 50vw, 100vw`;

  const turnTo = (i: number) => {
    setShot(i);
    setBack(backward.current);
  };
  const pick = (i: number, dir: 1 | -1 = 1) => {
    wanted.current = i;
    backward.current = dir < 0;
    setWant(i);
    if (loaded.current.has(i)) turnTo(i);
    else heat(i);
  };
  const arrived = (i: number) => {
    loaded.current.add(i);
    if (wanted.current === i) turnTo(i);
    // Once a reader has turned one photograph the next is fetched while they
    // look at it, so a swipe is answered at once.
    if (i > 0 && i + 1 < imgs.length) heat(i + 1);
  };
  const step = (dir: 1 | -1) => pick((wanted.current + dir + imgs.length) % imgs.length, dir);
  /* A sideways swipe on a touch screen, where the card has more than one
     photograph: leftward for the next, rightward for the one before. It is
     heard anywhere on the card: the labels, the dots and the words stand over
     so much of a phone's photograph that a swipe on it alone was often lost. */
  const swipes = touch && imgs.length > 1;
  useSwipe(swipes ? self : nowhere, step, { fromControls: true });

  // A card drawn again (Back to the page, a filter cleared) takes the fit it
  // had at once, as it is drawn (refit, above). One taken out by a filter
  // takes its fit with it, so the list is no longer the one that was fitted:
  // those left behind are measured again on the next frame. They may all keep
  // the size they had, and then no observer (below) would speak up for them.
  useBrowserLayoutEffect(() => {
    const list = self.current?.closest('ul');
    if (!list) return;
    refit(list);
    return () => {
      delete list.dataset.fit;
      window.requestAnimationFrame(() => {
        if (list.isConnected) fitWords(list);
      });
    };
  }, []);

  // The card fits within one screen: its list is measured again whenever a
  // card of it changes size (a new width rewraps the words, a turned phone
  // has a new height), on the next frame, so the fit's own change of size is
  // seen as a new size rather than within the observer's round. It is measured
  // once more when the type faces have arrived: on a slow first visit the
  // words are fitted in the stand-in face, which is wider, and the card need
  // not change size for its own, so a line taken out for it stayed out.
  useEffect(() => {
    const card = self.current;
    const list = card?.closest('ul');
    if (!card || !list) return;
    let frame = 0;
    const again = () => {
      if (!frame)
        frame = window.requestAnimationFrame(() => {
          frame = 0;
          fitWords(list);
        });
    };
    const watch = new ResizeObserver(again);
    watch.observe(card);
    document.fonts?.addEventListener('loadingdone', again);
    return () => {
      watch.disconnect();
      document.fonts?.removeEventListener('loadingdone', again);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article
      ref={self}
      className={`pc${c.soon ? ' soon' : ''}${compact ? ' compact' : ''}`}
      aria-labelledby={`pc-${c.slug}`}
      data-request-interest={c.soon ? '' : undefined}
      data-request-topic={c.soon ? c.title : undefined}
    >
      <div
        className="pcm"
        data-back={back || undefined}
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
            (AvailabilityTag): ringed once guaranteed, muted once sold out.
            Limited Availability is its own part, after a drawn bar, so a
            narrow card can set it on a line of its own (collection-card.css);
            `b`, not `span`, so it does not take the labels' pill. */}
        <span
          className={`st${c.soon ? ' soon' : ''}`}
          data-status={c.soon ? undefined : c.availability.status}
          data-limited={limited || undefined}
        >
          <i aria-hidden />
          {limited ? (
            <>
              {availability.guaranteed.label}
              <b className="st-lim">
                <b className="sr-only">, </b>
                {limitedAvailability.label}
              </b>
            </>
          ) : (
            c.status
          )}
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
            {/* On a phone's Collection the dots stand too close together for a
                finger: there these two take their place, each one half of the
                strip (collection-card.css). */}
            {!compact &&
              ([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  className="turn"
                  aria-label={`${dir < 0 ? 'Previous' : 'Next'} photograph, ${want + 1} of ${imgs.length} shown`}
                  onClick={() => step(dir)}
                />
              ))}
          </div>
        )}
        <h3 id={`pc-${c.slug}`}>
          <Tied>{c.title}</Tied>
        </h3>
        {/* The subtitle, on the compact card too (Marc's review of 9
            December 2026, paragraph 2725: the cards under a journey's page
            carry the "finalized titles, subtitles, itinerary summaries"). */}
        {c.tagline && <p className="tl">{c.tagline}</p>}
        {/* All that follows the subtitle, the description and (`.pci`) what
            comes after it: in a row of cards each name, subtitle and, where
            the photographs can spare the room, itinerary shares its line with
            its neighbors' (collection-card.css). */}
        <div className="pcw">
          {!compact && c.blurb && <p className="d">{c.blurb}</p>}
          <div className="pci">
            {c.route.length > 0 && (
              <p className="pit">
                <small>Itinerary</small>
                {c.route.map((line) => (
                  <RouteLine key={`${line.lead ?? ''}|${line.stops.join('|')}`} line={line} />
                ))}
              </p>
            )}
            {!compact && c.countries.length > 0 && <RouteRows rows={c.countries} />}
            {/* Combining this journey with another: one quiet line under the
                itinerary, the partner's name a link to its page. On a touch
                screen the link's own box is taller than its words (a 44px
                target, collection-card.css), so the ring of the keyboard's
                focus is drawn on the words inside it. */}
            {!compact && c.combine && (
              <p className="pcx">
                {c.combine.before}
                <Link href={c.combine.href}>
                  <span>
                    <Tied>{c.combine.title}</Tied>
                  </span>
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
                {/* One label on every card, The Collection's and More to
                    discover's alike, but for the shorter one on a phone's
                    Collection. */}
                {c.soon ? (
                  'Register your interest'
                ) : compact ? (
                  CTA
                ) : (
                  <>
                    <span className="cta-long">{CTA}</span>
                    <span className="cta-short">{CTA_SHORT}</span>
                  </>
                )}
                <span className="sr-only">
                  {c.soon ? ' in ' : ': '}
                  {c.title}
                </span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
