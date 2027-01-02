'use client';

import Image, { getImageProps } from 'next/image';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { preload } from 'react-dom';
import { Dialog } from '@/components/ui/Dialog';
import { useSwipe } from '@/components/ui/useDrag';
import {
  hotelByName,
  hotelCardPhoto,
  hotels,
  hotelShownTabs,
  hotelTabLabels,
  hotelTabPhotos,
  type HotelPhoto,
  type HotelRecord,
  type HotelTabId,
} from '@/lib/data/hotels';
import { STAY_CTA, staysDisclaimer, staysOpening } from '@/lib/data/homeHotels';
import type { Journey } from '@/lib/journeys';
import { placePhotos } from './placePhotos';
import './stays.css';

/*
 * Where you'll stay, on a journey's page: a card for each hotel, and a pop-up
 * for each (Ishika's notes of 9 Nov 2026, item 23, after A&K's): the hotel's
 * name as the title, its photographs with arrows, tabs for what the hotel
 * offers, its website and the photographs' credits at the foot. The cards and
 * the write-ups come from src/lib/data/hotels.ts. A hotel still to be
 * confirmed is no longer marked on the page.
 *
 * The client's review of December 2026: one opening sentence on the journeys
 * (`staysOpening`, the standard line of Marc's ruling of 7 December, unless he
 * gives a journey its own: `staysIntro`, China Reimagined's); the
 * accommodation disclaimer below the cards, in small type (`staysDisclaimer`,
 * or the journey's `hotelsNote`); each card's button reads "Discover Your Stay";
 * and the cards never leave one alone on a row: three across, six as three
 * by two, four as two by two (four across on a wide screen), five as three
 * and two (stays.css, by `data-n`).
 *
 * Ishika's change list of 28 Nov 2026, item 8, and Marc's voice note: each
 * tab has its own photographs, so The Rooms shows rooms, Dining the
 * restaurants and bars and Spa & Wellness the spa, and choosing a tab turns
 * the gallery to that tab's photographs, from its first. A tab with no
 * photographs, or a facility the hotel does not have, is not listed at all.
 * A hotel with one description shows it without a row of tabs, and one with
 * no website shows no link to it.
 */

type StayCard = {
  key: string;
  name: string;
  /** "Lucerne · 3 nights": the place as the journey labels the hotel (`label`, else `place`). */
  where: string;
  /** That place alone, "Lucerne". */
  place: string;
  /**
   * The hotel's card photograph (`hotelCardPhoto`), else the photograph of
   * its town; `pos` keeps its subject in the card's frame.
   */
  photo?: { src: string; alt: string; pos?: string };
  url?: string;
  /** The hotel's record; without one the card does not open a pop-up. */
  hotel?: HotelRecord;
};

const nights = (n?: number) => (n ? `${n} ${n === 1 ? 'night' : 'nights'}` : '');

/**
 * A card's place and nights, "Rovinj, Croatia · 2 nights". Where a narrow card
 * needs two lines for them, the nights go down whole: the dot stays with the
 * place, and "2 nights" is never split.
 */
const whereLine = (place: string, length: string) =>
  length ? `${place}\u00a0· ${length.replace(' ', '\u00a0')}` : place;

/**
 * The gallery's photographs' sizes. The frame is 3:2, so a wider photograph
 * is drawn wider than the frame to cover it: 44rem leaves room for one up to
 * 16:9, and so does 90vh on a phone held sideways, where the frame is small.
 */
const GALLERY_SIZES =
  '(orientation: landscape) and (max-height: 500px) 90vh, (min-width: 640px) 44rem, 100vw';

/** How wide a card's photograph is drawn, by how many cards the grid holds (stays.css). */
const cardSizes = (count: number) =>
  count === 4
    ? '(min-width: 1280px) 25vw, (min-width: 601px) 50vw, 100vw'
    : count % 3 === 0
      ? '(min-width: 880px) 33vw, (min-width: 700px) 50vw, 100vw'
      : '(min-width: 1101px) 33vw, (min-width: 601px) 50vw, 100vw';

/**
 * The hotel of the journey's own extension (`addOn.hotel`: Rome, on La Dolce
 * Vita in Southern Italy). It has no card here, since it is not one of the
 * journey's stays, but its button in the extension opens the same pop-up.
 */
function addOnCard(journey: Journey): StayCard | undefined {
  const stay = journey.flyer?.addOn?.hotel;
  if (!stay) return undefined;
  const hotel =
    (stay.hotelId ? hotels.find((h) => h.id === stay.hotelId) : undefined) ??
    hotelByName(stay.name);
  if (!hotel) return undefined;
  return {
    key: `add-on-${stay.name}`,
    name: stay.name,
    where: whereLine(stay.place, nights(stay.nights)),
    place: stay.place,
    hotel,
  };
}

/**
 * Each hotel of the journey, with its stay's nights and its photograph. The
 * stay is found by the hotel's `place`; the card and the pop-up print the
 * place as the client labels the hotel where he writes it otherwise (`label`:
 * "Rovinj, Croatia · 2 nights" on The Adriatic Collection, "Fasano & Valle
 * d’Itria · 3 nights" on La Dolce Vita in Southern Italy).
 */
function cardsOf(journey: Journey): StayCard[] {
  const flyer = journey.flyer;
  if (!flyer) return [];
  const stays = flyer.parts.flatMap((part) => part.stays);
  return flyer.hotels.map((h) => {
    const stay = stays.find((s) => s.place.toLowerCase().includes(h.place.toLowerCase()));
    const hotel = hotelByName(h.name);
    const lead = hotel && hotelCardPhoto(hotel);
    const length = nights(stay?.nights);
    const place = h.label ?? h.place;
    return {
      key: `${h.place}-${h.name}`,
      name: h.name,
      where: whereLine(place, length),
      place,
      photo: lead ? { src: lead.src, alt: lead.alt, pos: lead.pos } : placePhotos[h.place],
      url: hotel?.url ?? h.url,
      hotel,
    };
  });
}

/**
 * The credit line at the foot of a pop-up, one format for every hotel (the
 * client's list of 21 December 2026, A10): "Photos © [Hotel name]" for the
 * hotel's own photographs, always "Photos", however many the tab shows. The
 * name is the credit name of the client's Hotel Gallery Tracker where the
 * record has one (`creditName`), else the hotel's name as the pop-up's title
 * shows it. The photographs' own `credit` strings stay in the data as the
 * record of who supplied them, and on /credits. A town's photograph
 * (`place`) keeps its own whole credit after it, each once, when that credit
 * names someone: a Creative Commons licence asks for its author ("Photo of
 * Palermo: Bengt Nyman, Wikimedia Commons, CC BY 2.0"). A free stock photo's
 * line is only a caption ("Photo of Capri"): free stock is never credited
 * (Ishika, 13 December 2026), so it is not printed, and a tab that shows
 * nothing else has no credit line at all (an empty string).
 */
function creditLine(photos: HotelPhoto[], hotel: HotelRecord) {
  const own = photos.some((p) => !p.place) ? [`Photos © ${hotel.creditName ?? hotel.name}`] : [];
  const town = [
    ...new Set(photos.filter((p) => p.place && namesSomeone(p.credit)).map((p) => p.credit)),
  ];
  return [...own, ...town].join(' · ');
}

/**
 * Whether a town photograph's `credit` is a credit, not just a caption: a
 * bare "Photo of <place>" (no colon, comma or © after it) names no one. Read
 * from the shape of the line rather than from a licence's name, so a credit
 * that names its author under any licence is still printed.
 */
function namesSomeone(credit: string) {
  const line = credit.trim();
  return line !== '' && !/^Photo of [^:©,]*$/i.test(line);
}

/**
 * `note`: the journey's own accommodation disclaimer, in place of the shared
 * one; without it, the journey's `hotelsNote` (JourneyFlyer), else the
 * shared disclaimer.
 */
export function Stays({ journey, note }: { journey: Journey; note?: string }) {
  const cards = useMemo(() => cardsOf(journey), [journey]);
  /** Every hotel a button on the page may open: the cards', and the extension's. */
  const openable = useMemo(() => {
    const extra = addOnCard(journey);
    return extra ? [...cards, extra] : cards;
  }, [cards, journey]);
  const disclaimer = note ?? journey.flyer?.hotelsNote ?? staysDisclaimer;
  const [active, setActive] = useState<StayCard | null>(null);
  const [open, setOpen] = useState(false);
  /** Counts the openings, so a hotel opened again starts on its first tab and photograph. */
  const [opened, setOpened] = useState(0);
  /** The button that opened the pop-up (a card's, or the itinerary's); focus goes back to it on close. */
  const opener = useRef<HTMLElement | null>(null);
  const whereId = useId();

  /* The itinerary names each stay's hotel, and each day's night, on a button
     carrying the hotel's name (`data-hotel`: RouteLive, JourneyDays), and the
     journey's own extension has one for its hotel (JourneyAddOn): a press
     opens the same pop-up as the hotel's card here, and focus goes back to
     that button when it closes (the owner's brief of 30 November 2026). */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const button = target?.closest<HTMLElement>('button[data-hotel]');
      if (!button) return;
      const card = openable.find((c) => c.hotel && c.name === button.dataset.hotel);
      if (!card) return;
      opener.current = button;
      setActive(card);
      setOpened((n) => n + 1);
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openable]);

  if (cards.length === 0) return null;

  const show = (card: StayCard, button: HTMLElement) => {
    opener.current = button;
    setActive(card);
    setOpened((n) => n + 1);
    setOpen(true);
  };

  return (
    <section className="jy jst" id="stays" aria-labelledby="jy-stay-h">
      <div className="head">
        <div>
          <p className="lab">Stays</p>
          <h2 id="jy-stay-h">Where you’ll stay</h2>
        </div>
        <p className="say">{journey.flyer?.staysIntro ?? staysOpening}</p>
      </div>
      <ul className="jst-grid" data-n={cards.length}>
        {cards.map((card) => (
          <li key={card.key} className="jst-card" data-opens={card.hotel ? '' : undefined}>
            <div className="jst-ph">
              {card.photo && (
                <Image
                  className="jst-img"
                  src={card.photo.src}
                  alt={card.photo.alt}
                  fill
                  sizes={cardSizes(cards.length)}
                  style={card.photo.pos ? { objectPosition: card.photo.pos } : undefined}
                />
              )}
              <span className="jst-pill">{card.where}</span>
            </div>
            <div className="jst-body">
              <h3 className="jst-name">
                {card.hotel ? (
                  // The button covers the whole card (stays.css), so a press
                  // anywhere on it opens the pop-up. Its name ends with the
                  // card's visible "Discover Your Stay", so a voice command
                  // that says those words finds it; it is given whole, since
                  // a hidden span would be read with a space before its comma.
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`${card.name}, ${STAY_CTA}`}
                    onClick={(event) => show(card, event.currentTarget)}
                  >
                    {card.name}
                  </button>
                ) : (
                  card.name
                )}
              </h3>
              {card.hotel ? (
                <p className="jst-more" aria-hidden>
                  {STAY_CTA}
                  <svg viewBox="0 0 12 12" focusable="false">
                    <path d="M6 1.5v9M1.5 6h9" />
                  </svg>
                </p>
              ) : (
                card.url && (
                  <a className="jst-site" href={card.url} target="_blank" rel="noopener noreferrer">
                    Visit hotel website <span aria-hidden>↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )
              )}
            </div>
          </li>
        ))}
      </ul>
      {/* The accommodation disclaimer, below the cards in small type. */}
      <p className="jst-note">{disclaimer}</p>

      {/* The pop-up is placed only once a hotel is opened, already open (as
          the journey forms' is), so the page never carries its title empty
          (Ishika's notes of 24 Nov 2026: "an empty heading at the bottom").
          It stays placed afterwards, since `active` is never cleared. */}
      {active?.hotel && (
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          title={active.hotel.name}
          describedBy={whereId}
          returnFocus={opener}
          closeLabel="Close hotel details"
        >
          <HotelPopup
            key={`${active.key}-${opened}`}
            card={active}
            hotel={active.hotel}
            whereId={whereId}
          />
        </Dialog>
      )}
    </section>
  );
}

/**
 * A hotel's pop-up: where it is, the chosen tab's photographs, the tabs and
 * the foot. Only the tabs with photographs are listed (`hotelShownTabs`), and
 * each tab's gallery holds its own photographs only, from its first. A hotel
 * with a single description (one tab, or none with a photograph) shows it as
 * plain text under its photograph, with no row of tabs; its website is
 * linked only where the record has one.
 */
function HotelPopup({
  card,
  hotel,
  whereId,
}: {
  card: StayCard;
  hotel: HotelRecord;
  whereId: string;
}) {
  const shown = hotelShownTabs(hotel);
  /* A hotel whose record has words but no photograph yet still says them. */
  const tabs = shown.length > 0 ? shown : hotel.tabs.slice(0, 1);
  const tabbed = tabs.length > 1;
  const [tab, setTab] = useState<HotelTabId | undefined>(tabs[0]?.id);
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = tabs.find((t) => t.id === tab);
  const photos = current ? hotelTabPhotos(hotel, current.id) : [];
  const credit = creditLine(photos, hotel);
  /** The photograph the pop-up opened with has come, and the one after it. */
  const [ready, setReady] = useState(false);

  /* The other tabs' first photographs are fetched quietly once the one on
     show and the next have come, so a swipe is answered first and choosing a
     tab shows its photograph at once (the gallery holds only the chosen
     tab's). `preload` places each one only once. */
  for (const t of ready ? tabs : []) {
    const first = t.id === tab ? undefined : hotelTabPhotos(hotel, t.id)[0];
    if (!first) continue;
    const { props } = getImageProps({ src: first.src, alt: '', fill: true, sizes: GALLERY_SIZES });
    preload(props.src, {
      as: 'image',
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: 'low',
    });
  }

  const go = (i: number) => setIndex((i + photos.length) % photos.length);

  /** A tab is chosen: its text shows, and the gallery turns to its own photographs, from the first. */
  const choose = (next: HotelTabId) => {
    if (next === tab) return;
    setTab(next);
    setIndex(0);
  };

  /* A tab list: the arrow keys, Home and End move between the tabs and choose them. */
  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const at = tabs.findIndex((t) => t.id === tab);
    const count = tabs.length;
    const moves: Record<string, number> = {
      ArrowRight: (at + 1) % count,
      ArrowLeft: (at - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    const to = moves[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(tabs[to].id);
    tabRefs.current[to]?.focus();
  };

  return (
    <div className="hpop">
      <p className="hpop-where" id={whereId}>
        {card.where}
      </p>

      {/* Keyed by the tab, so a new tab's photographs fade in from its first. */}
      {current && photos.length > 0 && (
        <Gallery
          key={current.id}
          id={`${id}-gallery`}
          photos={photos}
          index={index}
          go={go}
          onShown={() => setReady(true)}
          label={
            photos.every((p) => p.place)
              ? `Photographs of ${card.place}`
              : `Photographs of ${hotel.name}: ${hotelTabLabels[current.id]}`
          }
        />
      )}

      {!tabbed && current && (
        <div className="hpop-panel hpop-only">
          <p>{current.text}</p>
        </div>
      )}

      {tabbed && (
        <>
          <div
            role="tablist"
            aria-label={`About ${hotel.name}`}
            className="hpop-tabs"
            onKeyDown={onTabKey}
          >
            {tabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${t.id}`}
                aria-selected={t.id === tab}
                // A tab governs both the gallery above and the text below.
                aria-controls={`${id}-gallery ${id}-panel`}
                tabIndex={t.id === tab ? 0 : -1}
                className="hpop-tab"
                onClick={() => choose(t.id)}
              >
                {hotelTabLabels[t.id]}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id={`${id}-panel`}
            aria-labelledby={`${id}-tab-${tab}`}
            tabIndex={0}
            className="hpop-panel"
          >
            {tabs.map((t) => (
              <p key={t.id} aria-hidden={t.id === tab ? undefined : true}>
                {t.text}
              </p>
            ))}
          </div>
        </>
      )}

      {(hotel.url || credit) && (
        <div className="hpop-foot">
          {hotel.url && (
            <a className="hpop-site" href={hotel.url} target="_blank" rel="noopener noreferrer">
              Visit hotel website <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {/* The chosen tab's credit line: "Photos © [Hotel name]", and a
              town's credit only under the tab that shows the town. None
              under a tab of free stock photos alone. */}
          {credit && <p className="hpop-credit">{credit}</p>}
        </div>
      )}
    </div>
  );
}

/**
 * The photographs, one at a time: round Previous and Next buttons, the arrow
 * keys while focus is on them, and a sideways swipe or mouse drag. A swipe may
 * start anywhere on the gallery, its round buttons included (on a phone they
 * cover much of the photograph's middle, where a thumb starts a swipe); a
 * press on a button that does not travel stays a press on it. The count below
 * is read out as the photograph changes. It holds the chosen tab's
 * photographs only, and fetches the one on show and the next: a tab can hold
 * a dozen.
 */
function Gallery({
  id,
  photos,
  index,
  go,
  onShown,
  label,
}: {
  id: string;
  photos: HotelPhoto[];
  index: number;
  go: (i: number) => void;
  /** The photograph after the one on show has come. */
  onShown: () => void;
  /** "Photographs of Hotel Schweizerhof Luzern: The Rooms" */
  label: string;
}) {
  const gallery = useRef<HTMLDivElement>(null);
  const many = photos.length > 1;
  const next = (index + 1) % photos.length;
  /** The photographs fetched so far; one seen before stays in place. */
  const [fetched, setFetched] = useState<ReadonlySet<number>>(() => new Set([index, next]));
  useEffect(() => {
    setFetched((was) => (was.has(index) && was.has(next) ? was : new Set([...was, index, next])));
  }, [index, next]);
  useSwipe(
    gallery,
    (dir) => {
      if (many) go(index + dir);
    },
    { fromControls: true },
  );

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!many || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    go(index + (event.key === 'ArrowRight' ? 1 : -1));
  };

  return (
    <div
      ref={gallery}
      id={id}
      className="hpop-gal"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKey}
    >
      <div className="hpop-frame">
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            className="hpop-slide"
            data-on={i === index ? '' : undefined}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${photos.length}`}
            aria-hidden={i !== index}
          >
            {(i === index || fetched.has(i)) && (
              <Image
                className="hpop-img"
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={GALLERY_SIZES}
                draggable={false}
                onLoad={i === next ? onShown : undefined}
                style={photo.pos ? { objectPosition: photo.pos } : undefined}
              />
            )}
          </div>
        ))}
      </div>
      {many && (
        <>
          <button
            type="button"
            className="hpop-arrow"
            data-dir="prev"
            onClick={() => go(index - 1)}
            aria-label="Previous photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden focusable="false">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="hpop-arrow"
            data-dir="next"
            onClick={() => go(index + 1)}
            aria-label="Next photo"
          >
            <svg viewBox="0 0 24 24" aria-hidden focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <p className="hpop-count" aria-live="polite">
            <span className="sr-only">Photo </span>
            {index + 1}
            <span aria-hidden> / </span>
            <span className="sr-only"> of </span>
            {photos.length}
          </p>
        </>
      )}
    </div>
  );
}
