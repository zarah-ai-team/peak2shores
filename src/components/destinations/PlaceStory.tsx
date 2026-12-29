'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Fragment,
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type SyntheticEvent,
} from 'react';
import { Chevron } from '@/components/home/HomeMedia';
import { StatusTag } from '@/components/ui/StatusTag';
import { Tied } from '@/components/ui/Tied';
import { useDragScroll } from '@/components/ui/useDrag';
import type { StoryPlace, StoryScene } from './story';

/** The Circle's sign-up, on the homepage: where every "hear first" on the site leads. */
const CIRCLE_HREF = '/#circle';

/**
 * The countries as one story told by scrolling, after the reference film:
 *
 * 1. Arrival. Each country's photograph slides up with the last one, a hard
 *    edge between them, and the country's name rises into the middle of the
 *    frame from behind the land: the name sits between the photograph and a
 *    cut-out of its foreground (the same picture with the sky removed), and
 *    travels up faster than its photograph.
 * 2. Hold. The name settled; one "See details" pill and a thin progress line
 *    stay put over the whole story. Scrolling goes on to the next country:
 *    the details never open by themselves.
 * 3. Details, only from the pill. The page holds still, the name shrinks to a
 *    heading at top left, the photograph darkens and drifts, the country's
 *    line and its journeys come in on the left and the same journeys as cards
 *    slide in from the right: one alone in the middle of the space beside the
 *    words, several as a row (the review of 24 December 2026; until then the
 *    places the journeys stay had cards of their own before them). The row
 *    moves in every way a reader may try (the user's note of 26 December
 *    2026): by the wheel or a trackpad, by a mouse that takes hold of it, by
 *    a swipe, by the arrow keys and by the two buttons under it (`cardRow`).
 *    Close (or Escape) puts the scene back and lets the page scroll again.
 *    Under a finger, and where a single card leaves nothing for the wheel to
 *    move, the page is never held: scrolling closes the details and goes on,
 *    as does leaving for another country from the site's menu.
 *
 * Layout is CSS (destinations.css): one tall article per country holding a
 * pinned stage, so the next stage scrolls up with the one it replaces. The
 * stage is pulled up by `--dz-x`, so the article's own top rests at the
 * scroll padding exactly when its name has settled: /destinations#italy, the
 * index chips and the site menu land there. The arrivals are driven here from
 * the scroll position and the details by time, once a frame, by transform
 * and opacity only.
 *
 * The places still to come (`soon`, "More to come": Ishika's notes of 28
 * November 2026) are told the same way, each name with a small "Coming
 * soon" above it and its journey's name beneath; they have no details, and
 * the pill is "Hear first", to The Circle's sign-up.
 *
 * Readers who ask for reduced motion get no pinning and no movement: each
 * country is its photograph with its name, then its details, in the flow. So
 * does a phone held sideways, a very small one or a low window, too short for
 * a country's details to stand in the stage (`FLOW`). A turn of the device,
 * which changes every country's length and may change the layout, keeps the
 * reader in the same country, at the same moment in it.
 */
export function PlaceStory({
  places,
  lead = false,
  soon = false,
}: {
  places: StoryPlace[];
  /** The story is the first thing on its page: the first country opens it, its name already standing. */
  lead?: boolean;
  /** The places still to come: no details, and "Hear first" in place of "See details". */
  soon?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  /** The country on screen, for the pill's name. */
  const [current, setCurrent] = useState(0);
  /** Countries up to this one may load their photographs now (the next one ahead of time). */
  const [near, setNear] = useState(-1);
  /** Not a phone: the cards' photographs come with their country's, ahead of the details. */
  const [wide, setWide] = useState(false);
  /** The country whose details were opened last: its cards' photographs all come now. */
  const [seen, setSeen] = useState(-1);
  const currentRef = useRef(0);
  const story = useRef<Story | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setWide(window.matchMedia('(min-width: 600.02px)').matches);
    const run = drive(el, {
      onCurrent: (i) => {
        currentRef.current = i;
        setCurrent(i);
        setNear((n) => Math.max(n, i + 1));
      },
      onNear: () => setNear((n) => Math.max(n, 0)),
    });
    story.current = run ?? null;
    return () => {
      run?.destroy();
      story.current = null;
    };
  }, []);

  const seeDetails = (event: MouseEvent<HTMLButtonElement>) => {
    const place = places[currentRef.current];
    if (!place) return;
    setSeen(currentRef.current);
    story.current?.open(currentRef.current);
    // From the keyboard, the reader goes on from the details' heading.
    if (event.detail === 0)
      document.getElementById(`${place.slug}-title`)?.focus({ preventScroll: true });
  };

  return (
    // The header stays over the story (`data-pin-header`): the stage is pinned
    // beneath it, and a header stepping aside would open a gap above it.
    <div
      ref={root}
      className="dz-story"
      data-lead={lead ? '' : undefined}
      data-tone="dark"
      data-fab-away
      data-pin-header
    >
      {/* Over the whole story and still while the countries change. The frame
          about the button takes the focus where scrolling has closed the
          details (`close`). */}
      <div className="dz-ui">
        <div className="dz-ui-in" tabIndex={-1}>
          {soon ? (
            <Link
              className="btn btn-light dz-see"
              href={CIRCLE_HREF}
              aria-label={`Hear first about ${places[current]?.country ?? 'our next journeys'}: join The Circle`}
            >
              Hear first
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-light dz-see"
              aria-label={`See details: ${places[current]?.country ?? ''}`}
              onClick={seeDetails}
            >
              See details
            </button>
          )}
          <span className="dz-rail" aria-hidden>
            <i style={{ '--dz-count': places.length } as CSSProperties} />
          </span>
        </div>
      </div>

      {places.map((place, index) => (
        <Place
          key={place.slug}
          place={place}
          eager={index <= near + 1 && near >= 0}
          cards={index === seen || (wide && index <= near + 1 && near >= 0)}
          first={index === 0}
          opens={lead && index === 0}
        />
      ))}

      {/* Without JavaScript nothing would open the details: the story is laid
          out as for reduced motion instead (destinations.css). */}
      <noscript>
        <style>{STATIC}</style>
      </noscript>
    </div>
  );
}

/**
 * Where the story is laid out in the flow, nothing pinned and nothing moving:
 * for readers who ask for less motion, and on a screen too short for the
 * details to stand in the stage, a phone held sideways, a very small one or a
 * low window. In em, so that text set larger in the browser counts as well.
 * The same query as destinations.css.
 */
const FLOW = [
  '(prefers-reduced-motion: reduce)',
  '(max-height: 31.25em)',
  '(min-width: 600.02px) and (max-width: 68.74em) and (max-height: 37.5em)',
  '(max-width: 19.99em) and (max-height: 40em)',
].join(', ');

/**
 * The stage photograph's `sizes`. On a screen narrower than the photograph's
 * shape, `object-fit: cover` draws it by the stage's height, wider than the
 * screen, so its file is chosen for that width: four-fifths of it, which
 * keeps it sharp without the weight of a file for the full crop. A screen of
 * three device pixels to the CSS pixel takes the file a two-pixel one would,
 * no softer to the eye and far lighter. The photograph and its cut-out take
 * the same value, so the two files always match.
 */
const COVER = 0.8;
const DENSE = 2 / 3;
const stageSizes = ({ width, height }: StoryScene) => {
  const cover = (k: number) => {
    const wide = (width / height) * COVER * k;
    return `(max-aspect-ratio: ${Math.round(wide * 1000)}/1000) calc((100vh - 4.25rem) * ${wide.toFixed(3)})`;
  };
  return `(min-resolution: 2.5dppx) and ${cover(DENSE)}, ${cover(1)}, 100vw`;
};

/** A card's photograph: in a row, and alone (destinations.css). On a phone it
    fills the height its card's words leave it, so a wide photograph is drawn a
    little wider than the card; both name one width there, so a journey that
    stands in a row and alone (Swiss Elegance) loads its photograph once. */
const ROW_SIZES =
  '(max-width: 639px) 90vw, (max-width: 899px) 47vw, (max-aspect-ratio: 4/5) 47vw, (min-width: 2800px) 16vw, (min-width: 2100px) 22vw, 28vw';
const ONE_SIZES =
  '(max-width: 699px) 90vw, (max-width: 1023px) 46vw, (max-aspect-ratio: 4/5) 47vw, (min-width: 1800px) 36rem, 32vw';

/** The flow layout of destinations.css, for a page without JavaScript. */
const STATIC = [
  '.dz-ui,.dz-mark,.dz-foot{display:none}',
  '.dz-place,.dz-place:last-of-type{height:auto;padding:0}',
  '.dz-ui+.dz-place,.dz-story[data-lead] .dz-ui+.dz-place{margin-top:0}',
  '.dz-stage{position:relative;top:auto;height:auto;margin-top:0}',
  '.dz-scene{position:relative;height:var(--dz-hs);overflow:hidden;overflow:clip}',
  '.dz-detail,.dz-detail[data-one]{position:relative;height:auto;padding-top:clamp(2.5rem,5vw,4.5rem);padding-bottom:clamp(3rem,6vw,5.5rem);pointer-events:auto}',
  '.dz-h,.dz-copy-body,.dz-cards{opacity:1}',
  '.dz-scroll{padding-bottom:.75rem;scrollbar-width:thin;scrollbar-color:#fff transparent}',
  '.dz-card-img,.dz-detail[data-one] .dz-card-img{max-height:none}',
  '.hc .dz-shut{display:none}',
  '.dz-story{--dz-hroom:100vw}',
  '.dz-tl{display:block}',
  '.hc .btn.dz-hear{display:inline-flex}',
].join('');

/**
 * One country. Memoised: the story re-renders for the pill's name; a country
 * re-renders only when its photographs may start loading.
 */
const Place = memo(function Place({
  place,
  eager,
  cards,
  first,
  opens,
}: {
  place: StoryPlace;
  eager: boolean;
  /**
   * Its cards' photographs may load now. On a phone they wait for its details
   * to be opened: two dozen closed cards were three quarters of the page's
   * weight, and held up the photograph the page opens with.
   */
  cards: boolean;
  first: boolean;
  /** Its photograph is the first thing on the page: announced in the page's head. */
  opens: boolean;
}) {
  const { scene, soon } = place;
  /** A single journey: its card stands alone, with nothing to move. */
  const one = place.journeys.length === 1;
  const titleId = `${place.slug}-title`;
  const cardsId = `${place.slug}-cards`;
  /** The row of cards: a mouse draws it along, as a finger does. */
  const scroller = useRef<HTMLDivElement>(null);
  useDragScroll(scroller);
  const loading = eager ? 'eager' : 'lazy';
  const cardLoading = cards ? 'eager' : 'lazy';
  const sizes = stageSizes(scene);
  const name = nameLines(place.country);
  const vars = {
    '--dz-ar': scene.height / scene.width,
    '--dz-px': scene.x,
    '--dz-pxn': scene.xNarrow,
    '--dz-py': scene.y,
    ...(scene.frame ? { '--dz-f0': scene.frame[0], '--dz-f1': scene.frame[1] } : {}),
    '--dz-sky': scene.skyline,
    '--dz-sink': scene.sink,
    ...(scene.shade ? { '--dz-shade': scene.shade } : {}),
    // The name's width in em until the face has been measured (PlaceStory
    // measures it as soon as it runs, and again once the font is in): its
    // widest line, or the whole name where it breaks on an upright screen
    // only (the wider, so it never starts too large).
    '--dz-em': (name.mode === 'two'
      ? Math.max(...name.lines.map(capsEm))
      : capsEm(place.country)
    ).toFixed(3),
    // The heading's: on a phone it keeps to one line, level with Close.
    '--dz-hem': capsEm(place.country).toFixed(3),
  } as CSSProperties;

  return (
    <article
      id={place.slug}
      className="dz-place"
      aria-labelledby={titleId}
      style={vars}
      data-lines={name.mode}
      data-framed={scene.frame ? '' : undefined}
      data-soon={soon ? '' : undefined}
    >
      {/* The catalog's own countries gathered under this place land here too. */}
      {place.aliases?.map((alias) => (
        <span key={alias} id={alias} className="dz-alias" aria-hidden />
      ))}
      {/* A place still to come has no details: its name, and that it is
          coming, for a screen reader (the scene is drawn for the eye). */}
      {soon && (
        <div className="sr-only">
          <h3 id={titleId}>{place.country}</h3>
          <p>
            Coming soon: {soon.journey}. {soon.line}
          </p>
        </div>
      )}
      <div className="dz-stage">
        <div className="dz-scene" aria-hidden>
          <div className="dz-media">
            <Image
              src={scene.src}
              alt=""
              fill
              sizes={sizes}
              {...(opens
                ? { priority: true }
                : { loading, fetchPriority: first ? undefined : 'low' })}
              onLoad={warm}
              className="dz-img"
            />
          </div>
          <span className="dz-dim" />
          <div className="dz-name">
            <span>
              <Name lines={name.lines} />
            </span>
            {soon && (
              <>
                <p className="dz-kick">Coming soon</p>
                <p className="dz-line">{soon.journey}</p>
              </>
            )}
          </div>
          {scene.cutout && (
            <div className="dz-fgw">
              <Image
                src={scene.cutout}
                alt=""
                fill
                sizes={sizes}
                loading={loading}
                fetchPriority={first ? undefined : 'low'}
                onLoad={warm}
                className="dz-img"
              />
            </div>
          )}
        </div>

        {/* Laid out in the flow (reduced motion, a phone held sideways, no
            JavaScript) the story has no pill: each place still to come
            carries its own way to hear first. */}
        {soon && (
          <Link
            className="btn btn-light dz-hear"
            href={CIRCLE_HREF}
            aria-label={`Hear first about ${place.country}: join The Circle`}
          >
            Hear first
          </Link>
        )}

        {!soon && (
          <div className="dz-detail" data-one={one ? '' : undefined}>
            <button
              type="button"
              className="dz-shut"
              aria-label={`Close details: ${place.country}`}
              data-shut
            >
              Close
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
            </button>
            <div className="dz-copy">
              <h3 id={titleId} className="dz-h" tabIndex={-1}>
                <Name lines={name.lines} />
              </h3>
              <div className="dz-copy-body">
                {place.tagline && <p className="dz-tl">{place.tagline}</p>}
                {/* More than three journeys (Italy) are listed by their short
                  names alone, so the column stands within the screen; their
                  facts and status are on their cards in the row. */}
                <ul
                  className="dz-js"
                  aria-label={`Journeys to ${place.country}`}
                  data-many={place.journeys.length > 3 ? '' : undefined}
                >
                  {place.journeys.map((journey) => (
                    <li key={journey.slug}>
                      <Link href={`/journeys/${journey.slug}`} className="dz-j">
                        <span className="dz-j-main">
                          <span className="dz-j-title">
                            <span className="dz-j-full">
                              <Tied>{journey.title}</Tied>
                            </span>
                            <span className="dz-j-short">
                              <Tied>{journey.short}</Tied>
                            </span>
                          </span>
                          {/* Its route, its days and, where Marc has set
                              them, its dates and its rate: one still to come
                              is left out with its bullet (destinations.css
                              draws one before every fact but the first). */}
                          <span className="dz-j-facts">
                            {[
                              journey.region,
                              `${journey.days} days`,
                              journey.departureWindow && held(journey.departureWindow),
                              journey.price,
                            ]
                              .filter(given)
                              .map((fact) => (
                                <span key={fact}>{fact}</span>
                              ))}
                          </span>
                          <StatusTag
                            status={journey.tag.status}
                            limited={journey.tag.limited}
                            tone="dark"
                            className="dz-j-tag"
                          />
                        </span>
                        <Arrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dz-cards">
              {/* One card has nowhere to go: no hand to take hold of it with. */}
              <div ref={one ? undefined : scroller} id={cardsId} className="dz-scroll">
                <ol
                  className="dz-row"
                  aria-label={`Journeys to ${place.country}, with photographs`}
                >
                  {place.journeys.map((journey) => (
                    <li key={journey.slug} className="dz-card">
                      <Link href={`/journeys/${journey.slug}`} className="dz-card-a">
                        {journey.photo && (
                          <span className="dz-card-img">
                            <Image
                              src={journey.photo.src}
                              alt=""
                              fill
                              sizes={one ? ONE_SIZES : ROW_SIZES}
                              loading={cardLoading}
                            />
                          </span>
                        )}
                        <span className="dz-card-cap">
                          <span className="dz-card-k">
                            Journey <Dot /> {journey.days} days
                          </span>
                          <span className="dz-card-t">
                            <Tied>{journey.title}</Tied>
                          </span>
                          {/* Its route and, where Marc has set them, its dates
                              and its rate: a date or a price still to come is
                              left out, never stood in for. */}
                          <span className="dz-card-f">
                            {[
                              journey.region,
                              journey.departureWindow && held(journey.departureWindow),
                              journey.price,
                            ]
                              .filter(given)
                              .map((fact) => (
                                <span key={fact}>{fact}</span>
                              ))}
                          </span>
                        </span>
                        {/* The bottom line of every card: its booking status and
                            the button. The whole card is the link, so the
                            button is drawn, not one of its own. */}
                        <span className="dz-card-foot">
                          <StatusTag
                            status={journey.tag.status}
                            limited={journey.tag.limited}
                            tone="dark"
                          />
                          <span className="dz-card-go">
                            View Journey <Arrow />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
              {/* Under the row, how far it has travelled and a button each way
                  (`cardRow`; the user's note of 26 December 2026). At an end
                  the button that way is marked as disabled, neither taken away
                  nor switched off (`disabled`), which would drop the focus of
                  a reader on the keyboard. */}
              {!one && (
                <div className="dz-foot">
                  <span className="dz-bar" aria-hidden>
                    <i />
                  </span>
                  <button
                    type="button"
                    className="dz-step"
                    aria-label={`Previous journeys to ${place.country}`}
                    aria-controls={cardsId}
                    aria-disabled
                  >
                    <Chevron dir="left" />
                  </button>
                  <button
                    type="button"
                    className="dz-step"
                    aria-label={`Next journeys to ${place.country}`}
                    aria-controls={cardsId}
                  >
                    <Chevron dir="right" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {/* Where the page is taken to: the country's last moment before the
          next one (snapping). */}
      <span id={`${place.slug}-end`} className="dz-mark" aria-hidden />
    </article>
  );
});

/**
 * A name's width in em, in the face's capitals (about 0.47em, I 0.22em), until
 * the face itself has been measured.
 */
const capsEm = (text: string) =>
  [...text.toUpperCase()].reduce((em, c) => em + (c === 'I' ? 0.22 : c === ' ' ? 0.25 : 0.47), 0);

/**
 * A long name on two lines, so it stands as large as the short ones: one
 * with "&" always breaks after it ("Andalusia & / Morocco"); another of
 * several words and more than 12 letters breaks at its middle space on an
 * upright screen only ("Southern / Africa"), where the width is short.
 */
function nameLines(name: string): { lines: string[]; mode?: 'two' | 'narrow' } {
  const amp = name.indexOf(' & ');
  if (amp > 0) return { lines: [name.slice(0, amp + 2), name.slice(amp + 3)], mode: 'two' };
  const words = name.split(' ');
  if (words.length < 2 || name.length <= 12) return { lines: [name] };
  let at = 1;
  for (let k = 1, best = Infinity; k < words.length; k++) {
    const first = words.slice(0, k).join(' ').length;
    const off = Math.abs(first - (name.length - first - 1));
    if (off < best) [best, at] = [off, k];
  }
  return { lines: [words.slice(0, at).join(' '), words.slice(at).join(' ')], mode: 'narrow' };
}

/**
 * The name's lines. Between two lines a space and a break (`.dz-br`) that
 * only stands as a line of its own where the name is set on two lines
 * (destinations.css): elsewhere the name runs on one line, the space between.
 */
function Name({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && (
        <>
          {' '}
          <span className="dz-br" />
        </>
      )}
      <span className="dz-ln">{line}</span>
    </Fragment>
  ));
}

/** Decodes a photograph as soon as it has loaded, so its first frame on screen does not wait for it. */
const warm = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.decode?.().catch(() => {});
};

function Arrow() {
  return (
    <svg
      className="dz-arrow"
      width="18"
      height="10"
      viewBox="0 0 18 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M0 5h16M12 1l4 4-4 4" />
    </svg>
  );
}

/**
 * The small dot between the parts of a journey card's line (the review of 24
 * December 2026): drawn at one size (destinations.css), a space on each side
 * of it, and kept from a screen reader.
 */
function Dot() {
  return (
    <i className="dz-dot" aria-hidden>
      ·
    </i>
  );
}

/**
 * Whether a journey card's fact is one to show: a date or a rate Marc has
 * set. One still to come ("Date on request", "On request", the older "… to
 * be announced") is left out of the card, never stood in for.
 */
const given = (fact: string | undefined): fact is string =>
  !!fact && !/\bon request\b|\bto be announced\b/i.test(fact);

/**
 * Dates that hold together, "July 10 – 21, 2027" never parted at the dash (a
 * word joiner after it, as a browser may break there), from their month or
 * from their year.
 */
const held = (when: string) =>
  when
    .replace(/ ([–—]) /g, '\u00a0$1\u2060\u00a0')
    .replace(/([A-Za-z]+) (\d)/g, '$1\u00a0$2')
    .replace(/(\d), (\d{4})/g, '$1,\u00a0$2');

/* -------------------------------------------------------------------------- */

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/**
 * An opacity that never quite reaches 0: a layer at 0 is not drawn, so it
 * would be painted for the first time on the frame it appears; at 0.001 it is
 * ready beforehand, and still invisible.
 */
const shown = (v: number) => Math.max(0.001, v).toFixed(3);
/** 0 → 1 as `v` goes from `a` to `b`. */
const span = (v: number, a: number, b: number) =>
  b > a ? clamp((v - a) / (b - a)) : v >= b ? 1 : 0;

type Parts = {
  article: HTMLElement;
  stage: HTMLElement;
  /** A place still to come: "Coming soon" above its name and its journey beneath, rising with it. */
  extras: HTMLElement[];
  media: HTMLElement | null;
  fg: HTMLElement | null;
  dim: HTMLElement | null;
  name: HTMLElement | null;
  lines: HTMLElement[];
  head: HTMLElement | null;
  headLines: HTMLElement[];
  body: HTMLElement | null;
  detail: HTMLElement | null;
  cards: HTMLElement | null;
  row: HTMLElement | null;
  end: HTMLElement | null;
};

/** Where one country's phases fall, in scroll positions (px), and what moves how far. */
type Geo = {
  arrive: number;
  pin: number;
  rest: number;
  release: number;
  height: number;
  rise: number;
  shrink: { dx: number; dy: number; s: number };
  /** Each line of the name: its way to its place in the heading, at the name's own size. */
  ways: { x: number; y: number }[];
  slide: number;
};

/**
 * Where the reader is, kept on every frame so a turn of the device can bring
 * them back: a country, whether (in the flow) its details hold the middle of
 * the screen, and in the pinned story the phase and how far through it
 * (`phases`); or, past the story, how far past its end.
 */
type Spot = { i: number; details: boolean; phase: number; t: number } | { after: number } | null;

/** The running story: its details opened and closed from the pill, and its clean-up. */
type Story = { open: (i: number) => void; close: () => void; destroy: () => void };

/** A country's row of cards, for the story that opens it. */
type CardRow = {
  wheel: (event: WheelEvent) => void;
  /** On (1) or back (-1) by the cards in view; `held`, from a key held down. */
  step: (dir: 1 | -1, held?: boolean) => void;
  /** Back at its first card, at once. */
  reset: () => void;
  destroy: () => void;
};

/**
 * A country's row of cards and the foot under it: the line that shows how far
 * the row has travelled, and its two buttons. The row is a plain sideways
 * scroller: a finger moves it by itself, and a mouse takes hold of it
 * (`useDragScroll`, in Place). From here come the wheel's glide and the steps
 * of the buttons and the arrow keys. Each sets off from where the row really
 * stands and lets go as soon as something else moves it, so that no two of
 * them ever pull at it together.
 */
function cardRow(cards: HTMLElement): CardRow | null {
  const el = cards.querySelector<HTMLElement>('.dz-scroll');
  const row = cards.querySelector<HTMLElement>('.dz-row');
  const line = cards.querySelector<HTMLElement>('.dz-bar > i');
  const [back, on] = cards.querySelectorAll<HTMLElement>('.dz-step');
  if (!el || !row || !line || !back || !on) return null;

  /** Where the wheel or a step has sent the row, until it is there. */
  let goal: number | null = null;
  /** The wheel's glide: its next frame, and where it last put the row, to the
      fraction (the browser may keep whole pixels only). */
  let frame = 0;
  let at = 0;

  /** How far the row can go. */
  const room = () => el.scrollWidth - el.clientWidth;

  /** The foot, as the row stands. */
  const show = () => {
    const left = el.scrollLeft;
    const end = room();
    // Every card in view: nothing to move, so no foot (destinations.css).
    cards.toggleAttribute('data-still', end < 2);
    back.setAttribute('aria-disabled', String(left < 2));
    on.setAttribute('aria-disabled', String(left > end - 2));
    line.style.transform = `scaleX(${clamp((left + el.clientWidth) / el.scrollWidth).toFixed(4)})`;
    if (!frame && goal !== null && Math.abs(left - goal) < 2) goal = null;
  };

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    goal = null;
  };
  /** Ends a smooth scroll of the browser's own where the row stands. */
  const halt = () => el.scrollTo({ left: el.scrollLeft, behavior: 'instant' });

  const glide = () => {
    frame = 0;
    // Moved by something else since the last frame: it has the row now.
    if (goal === null || Math.abs(el.scrollLeft - at) > 2) return stop();
    at += (goal - at) * 0.18;
    if (Math.abs(goal - at) < 0.5) at = goal;
    el.scrollLeft = at;
    if (at === goal) goal = null;
    else frame = requestAnimationFrame(glide);
  };
  const wheel = (event: WheelEvent) => {
    // The mouse has hold of the row: its wheel, turned meanwhile, does nothing.
    if (event.buttons & 1) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? el.clientWidth : 1;
    goal = clamp((goal ?? el.scrollLeft) + delta * unit, 0, room());
    if (frame) return;
    halt();
    at = el.scrollLeft;
    frame = requestAnimationFrame(glide);
  };

  /** Moves the row by the browser's own smooth scrolling, or at once for a
      reader who asks for less motion. */
  const send = (to: number) => {
    stop();
    if (Math.abs(to - el.scrollLeft) < 1) return;
    goal = to;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: to, behavior: still ? 'instant' : 'smooth' });
  };
  /** Where a card stands: how far the row has gone with it at the start, and its far edge. */
  const place = (card: HTMLElement) => ({
    start: card.offsetLeft - (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0),
    edge: card.offsetLeft + card.offsetWidth,
    half: card.offsetWidth / 2,
  });
  // A step goes by whole cards, as many as are in view: on, the first card the
  // far edge cuts off or hides comes to the row's start; back, the last one
  // hidden before the start comes into view, again with a whole card first. It
  // counts from where the row is already going, so a quick second press counts
  // in full, and it takes along what would be left at an end, if that is less
  // than half a card.
  const step = (dir: 1 | -1, held = false) => {
    if (held && goal !== null) return;
    const from = goal ?? el.scrollLeft;
    const view = el.clientWidth;
    const end = room();
    const all = Array.from(row.children as HTMLCollectionOf<HTMLElement>, place);
    let to: number;
    if (dir > 0) {
      const next = all.find((card) => card.start > from + 1 && card.edge > from + view + 1);
      to = next && end - next.start >= next.half ? next.start : end;
    } else {
      const last = all.filter((card) => card.start < from - 1).pop();
      const first = last && all.find((card) => card === last || card.start + view >= last.edge);
      to = first && first.start >= first.half ? first.start : 0;
    }
    send(to);
  };
  // A card the Tab key reaches comes wholly into view: the browser leaves one
  // that is partly in view as it is, cut off at the edge.
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    const card = target.closest<HTMLElement>('.dz-card');
    if (!card || !target.matches(':focus-visible')) return;
    const { start, edge } = place(card);
    const left = el.scrollLeft;
    if (start < left - 1 || edge > left + el.clientWidth + 1) send(Math.min(start, room()));
  };

  const onBack = () => step(-1);
  const onOn = () => step(1);
  // A hand on the row has it at once. Under a mouse the browser's own smooth
  // scrolling is ended too, or the row would jump as the drag begins; a finger
  // ends that by itself.
  const onHand = (event: PointerEvent) => {
    stop();
    if (event.pointerType === 'mouse') halt();
  };
  const onRest = () => {
    if (!frame) goal = null;
  };
  back.addEventListener('click', onBack);
  on.addEventListener('click', onOn);
  el.addEventListener('focusin', onFocus);
  el.addEventListener('pointerdown', onHand);
  el.addEventListener('scroll', show, { passive: true });
  el.addEventListener('scrollend', onRest);
  const sizes = new ResizeObserver(() => {
    stop();
    show();
  });
  sizes.observe(el);
  sizes.observe(row);

  return {
    wheel,
    step,
    reset: () => {
      stop();
      el.scrollTo({ left: 0, behavior: 'instant' });
    },
    destroy: () => {
      stop();
      back.removeEventListener('click', onBack);
      on.removeEventListener('click', onOn);
      el.removeEventListener('focusin', onFocus);
      el.removeEventListener('pointerdown', onHand);
      el.removeEventListener('scroll', show);
      el.removeEventListener('scrollend', onRest);
      sizes.disconnect();
    },
  };
}

/** How long the details take to open, and to close (ms). */
const OPENING = 1100;
const CLOSING = 750;

/**
 * Runs the story: measures where every phase falls, then on every frame in
 * which the page moved, or the details are opening or closing, writes each
 * moving part's transform and opacity.
 */
function drive(
  story: HTMLElement,
  hooks: {
    onCurrent: (i: number) => void;
    onNear: () => void;
  },
): Story | undefined {
  const flow = window.matchMedia(FLOW);
  const finger = window.matchMedia('(hover: none)');
  const parts: Parts[] = Array.from(story.querySelectorAll<HTMLElement>(':scope > .dz-place')).map(
    (article) => {
      const q = (s: string) => article.querySelector<HTMLElement>(s);
      return {
        article,
        stage: q('.dz-stage')!,
        extras: Array.from(article.querySelectorAll<HTMLElement>('.dz-kick, .dz-line')),
        media: q('.dz-media'),
        fg: q('.dz-fgw'),
        dim: q('.dz-dim'),
        name: q('.dz-name > span'),
        lines: Array.from(article.querySelectorAll<HTMLElement>('.dz-name .dz-ln')),
        head: q('.dz-h'),
        headLines: Array.from(article.querySelectorAll<HTMLElement>('.dz-h .dz-ln')),
        body: q('.dz-copy-body'),
        detail: q('.dz-detail'),
        cards: q('.dz-cards'),
        row: q('.dz-scroll'),
        end: document.getElementById(`${article.id}-end`),
      };
    },
  );
  /** Each country's row of cards; none for a single one, nor for a place still to come. */
  const rows = parts.map((p) => p.cards && cardRow(p.cards));
  /** The site's menu open over the page (SiteMenu). */
  const menuOpen = () => document.documentElement.hasAttribute('data-nav-open');
  const pill = story.querySelector<HTMLElement>('.dz-see');
  const rail = story.querySelector<HTMLElement>('.dz-rail');
  const thumb = story.querySelector<HTMLElement>('.dz-rail > i');
  if (!parts.length) return;

  let geo: Geo[] = [];
  let railRoom = 0;
  /** Where the story ends: the scroll position at which its last edge reaches the top. */
  let end = 0;
  let frame = 0;
  let current = -1;
  let running = false;
  /** Pinned and moving, or laid out in the flow; null until the story starts. */
  let layout: 'pinned' | 'flow' | null = null;
  let spot: Spot = null;
  let width = window.innerWidth;
  /** How far each country's details are open, 0 → 1. */
  const amount = parts.map(() => 0);
  /** The country whose details are open (or opening), and the tween under way. */
  let opened: number | null = null;
  /** Where the page stood when they were opened. */
  let openedAt = 0;
  let tween: { i: number; from: number; to: number; t0: number; ms: number } | null = null;
  const written = new Map<HTMLElement, Record<string, string>>();
  const set = (el: HTMLElement | null, prop: string, value: string) => {
    if (!el) return;
    let cache = written.get(el);
    if (!cache) written.set(el, (cache = {}));
    if (cache[prop] === value) return;
    cache[prop] = value;
    el.style.setProperty(prop, value);
  };

  const fontSize = (el: HTMLElement) => parseFloat(getComputedStyle(el).fontSize) || 0;

  /** The name's width and the heading's in em, from the face itself, once it has loaded. */
  const fitNames = () => {
    for (const p of parts)
      for (const [el, unit] of [
        [p.name, '--dz-em'],
        [p.head, '--dz-hem'],
      ] as const) {
        const size = el ? fontSize(el) : 0;
        if (!el || !size || !el.offsetWidth) continue;
        p.article.style.setProperty(unit, (el.offsetWidth / size).toFixed(4));
      }
  };

  const docTop = (el: HTMLElement) => {
    let y = 0;
    for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null)
      y += e.offsetTop;
    return y;
  };
  /** An element's box within its stage, untouched by any transform. */
  const inStage = (el: HTMLElement, stage: HTMLElement) => {
    let x = 0;
    let y = 0;
    for (
      let e: HTMLElement | null = el;
      e && e !== stage;
      e = e.offsetParent as HTMLElement | null
    ) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  const measure = () => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;

    geo = parts.map((p) => {
      const sc = getComputedStyle(p.stage);
      const top = parseFloat(sc.top) || 0;
      const pull = -(parseFloat(sc.marginTop) || 0);
      const height = p.stage.offsetHeight;
      const a = docTop(p.article);
      const content =
        p.article.clientHeight - (parseFloat(getComputedStyle(p.article).paddingBottom) || 0);
      const pin = a - pull - top;
      const release = Math.max(pin, a + content - height - top);
      const rest = clamp(a - pad, pin, release);
      const arrive = pin + top - vh;

      const nameBox = p.name ? inStage(p.name, p.stage) : { x: 0, y: 0, w: 1, h: 1 };
      const headBox = p.head ? inStage(p.head, p.stage) : nameBox;
      // By the letters, not the boxes: on a phone a name on two lines shrinks
      // to a heading on one.
      const s = (p.name && p.head && fontSize(p.head) / fontSize(p.name)) || 1;
      const cardsBox = p.cards ? inStage(p.cards, p.stage) : { x: 0, y: 0, w: 0, h: 0 };

      // The country's last moment before the next (SmoothScroll rests a
      // target at the scroll padding).
      if (p.end) p.end.style.top = `${Math.round(release - 1 + pad - a)}px`;

      return {
        arrive,
        pin,
        rest,
        release,
        height,
        rise: Math.max(nameBox.h * 1.3, height * 0.2),
        shrink: { dx: headBox.x - nameBox.x, dy: headBox.y - nameBox.y, s },
        ways: p.lines.map((line, k) => {
          const from = inStage(line, p.stage);
          const to = p.headLines[k] ? inStage(p.headLines[k], p.stage) : headBox;
          return {
            x: (to.x - headBox.x) / s - (from.x - nameBox.x),
            y: (to.y - headBox.y) / s - (from.y - nameBox.y),
          };
        }),
        slide: Math.min(vw * 0.5, Math.max(0, vw - cardsBox.x) * 0.6),
      };
    });
    railRoom = rail && thumb ? Math.max(0, rail.offsetHeight - thumb.offsetHeight) : 0;
    end = docTop(story) + story.offsetHeight;
  };

  /**
   * A country's phases in the pinned story, as scroll positions: its stage
   * over half the screen, pinned, its name settled, its release, and the next
   * stage over half the screen (after the last country, the story's end).
   */
  const phases = (i: number) => {
    const g = geo[i];
    const next = geo[i + 1];
    return [
      g.pin - g.height / 2,
      g.pin,
      g.rest,
      g.release,
      next ? next.pin - next.height / 2 : end,
    ];
  };

  /** Where the reader is in the pinned story. */
  const locate = (y: number): Spot => {
    if (y + window.innerHeight / 2 >= end) return { after: y - end };
    for (let i = geo.length - 1; i >= 0; i--) {
      const m = phases(i);
      if (y < m[0]) continue;
      let phase = 0;
      while (phase < m.length - 2 && y >= m[phase + 1]) phase++;
      const room = m[phase + 1] - m[phase];
      return { i, details: false, phase, t: room > 0 ? clamp((y - m[phase]) / room) : 0 };
    }
    return null;
  };

  /** Where the reader is in the flow: the country, or its details, at the middle of the screen. */
  const locateFlow = (): Spot => {
    const y = window.scrollY;
    const mid = y + window.innerHeight / 2;
    const bottom = docTop(story) + story.offsetHeight;
    if (mid >= bottom) return { after: y - bottom };
    for (let i = parts.length - 1; i >= 0; i--) {
      const { article, detail } = parts[i];
      if (mid < docTop(article)) continue;
      return { i, details: !!detail && mid >= docTop(detail), phase: 0, t: 0 };
    }
    return null;
  };

  /**
   * After a turn of the device, the reader back where they were: within the
   * pinned story, the same country at the same phase and as far through it;
   * between the two layouts, the same country's photograph, or (into the
   * flow) its details if they were open; past the story, the same distance
   * past it (what follows the story no lower than the middle of the screen).
   */
  const restore = (from: 'pinned' | 'flow') => {
    const s = spot;
    if (!s) return;
    let to: number;
    if ('after' in s) {
      const bottom = docTop(story) + story.offsetHeight;
      to = bottom + Math.max(s.after, -window.innerHeight / 2);
    } else if (layout === 'pinned') {
      const g = geo[s.i];
      if (!g) return;
      if (from === 'pinned') {
        const m = phases(s.i);
        to = m[s.phase] + s.t * (m[s.phase + 1] - m[s.phase]);
      } else {
        to = g.rest;
      }
    } else {
      // In the flow, the photograph or the details land as a link to them would.
      const el = s.details ? parts[s.i]?.detail : parts[s.i]?.article;
      if (!el) return;
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      to = docTop(el) - pad;
    }
    window.scrollTo({ top: Math.max(0, Math.round(to)), behavior: 'instant' });
  };

  const render = () => {
    frame = 0;
    if (!running) {
      if (layout === 'flow') spot = locateFlow();
      return;
    }
    const y = window.scrollY;
    let pillOn = 0;
    let now = -1;

    // The reader has left with the details open, for another country (the
    // site's menu) or by scrolling on: they close behind them.
    if (opened !== null) {
      const { pin, release } = geo[opened];
      if (y < pin - 2 || y > release + 2 || (!holds(opened) && Math.abs(y - openedAt) > 40))
        close(true);
    }

    if (tween) {
      const t = clamp((performance.now() - tween.t0) / tween.ms);
      amount[tween.i] = tween.from + (tween.to - tween.from) * t;
      if (t >= 1) arrived();
      else schedule();
    }

    geo.forEach((g, i) => {
      const p = parts[i];
      // Before its arrival and after its departure a country holds its last state.
      const s = clamp(y, g.arrive, g.release);
      if (y >= g.pin - g.height / 2) now = i;

      // The name rises from behind the land, faster than its photograph, and
      // settles a little after the photograph has.
      const riseFrom = g.pin - g.height * 0.5;
      const r = span(s, riseFrom, g.rest);
      // The details, opened from the pill: the name to the heading, the
      // photograph darker, the words and the row in.
      const d = amount[i];

      const ds = easeInOut(span(d, 0, 0.55));
      const lift = g.rise * (1 - r) * (1 - r);
      const sc = 1 + (g.shrink.s - 1) * ds;
      set(
        p.name,
        'transform',
        `translate3d(${(g.shrink.dx * ds).toFixed(2)}px, ${(lift + g.shrink.dy * ds).toFixed(2)}px, 0) scale(${sc.toFixed(4)})`,
      );
      // A name on two lines is centered and the heading set left, on a phone
      // on one line, so on the way each line goes to its own place in it:
      // "Africa" stood twice, side by side, for a moment as the heading took
      // over. A line that joins the one above first moves out past its end,
      // then rises beside it, so the two never cross. On one line the two are
      // plain text, which a transform does not move.
      p.lines.forEach((line, k) => {
        const way = g.ways[k];
        const joins = way.y < -1;
        const x = way.x * (joins ? span(ds, 0, 0.55) : ds);
        const up = way.y * (joins ? span(ds, 0.5, 1) : ds);
        set(line, 'transform', `translate3d(${x.toFixed(2)}px, ${up.toFixed(2)}px, 0)`);
      });
      const nameIn = span(r, 0, 0.3);
      const swap = span(d, 0.47, 0.56);
      set(p.name, 'opacity', shown(Math.min(nameIn, 1 - swap)));
      for (const el of p.extras) {
        set(el, 'transform', `translate3d(0, ${lift.toFixed(2)}px, 0)`);
        set(el, 'opacity', shown(nameIn));
      }
      set(p.head, 'opacity', shown(swap));

      // The photograph darkens and drifts; its cut-out drifts with it (so the
      // two never part) and fades as the name leaves it: the land goes into
      // the shade that lies on its photograph, the first of the darkening.
      const drift = easeInOut(d);
      const zoom = 1 + 0.055 * drift;
      const pan = -0.012 * drift * g.height;
      const photo = `translate3d(0, ${pan.toFixed(2)}px, 0) scale(${zoom.toFixed(4)})`;
      set(p.media, 'transform', photo);
      set(p.fg, 'transform', photo);
      set(p.fg, 'opacity', shown(1 - span(d, 0.1, 0.38)));
      set(p.dim, 'opacity', shown(easeInOut(span(d, 0.3, 0.75))));

      const words = span(d, 0.5, 0.82);
      set(p.body, 'opacity', shown(words));
      set(p.body, 'transform', `translate3d(0, ${((1 - easeOut(words)) * 24).toFixed(2)}px, 0)`);

      // The scroller itself, not the list in it: moved within its scroller, the
      // list counts as further to scroll, and Safari kept that room, empty,
      // after the last card.
      const enter = easeOut(span(d, 0.5, 1));
      set(p.row, 'transform', `translate3d(${((1 - enter) * g.slide).toFixed(2)}px, 0, 0)`);
      set(p.cards, 'opacity', shown(enter));
      set(p.detail, 'pointer-events', d > 0.6 ? 'auto' : 'none');

      // The pill: in as a country arrives, out as its details open.
      pillOn = Math.max(pillOn, span(s, g.pin - g.height * 0.35, g.pin));
    });
    // Out as any country's details open: a country passed before it has
    // arrived for good, and kept the pill on over the details of the next.
    pillOn = Math.min(pillOn, 1 - span(Math.max(...amount), 0, 0.2));

    // Out, the pill is out of reach as well; not while the details close,
    // when the focus has already come back to it (close).
    const closing = tween?.to === 0;
    set(pill, 'opacity', pillOn.toFixed(3));
    set(pill, 'visibility', pillOn < 0.02 && !closing ? 'hidden' : 'visible');
    // The progress line shows with the pill, and steps back for the details.
    set(rail, 'opacity', pillOn.toFixed(3));
    if (thumb && geo.length) {
      const first = geo[0];
      const last = geo[geo.length - 1];
      const t = span(y, first.rest, last.rest);
      set(thumb, 'transform', `translate3d(0, ${(t * railRoom).toFixed(2)}px, 0)`);
    }
    // The country on screen, once the story has begun.
    if (now >= 0 && now !== current) {
      current = now;
      hooks.onCurrent(now);
    }
    spot = locate(y);
  };

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  const clear = () => {
    for (const [el, props] of written)
      for (const prop of Object.keys(props)) el.style.removeProperty(prop);
    written.clear();
  };

  /**
   * Closed details are out of reach of the keyboard and screen readers in the
   * pinned story (they are not on screen); in the flow they are always there.
   */
  const reach = () => {
    parts.forEach((p, i) => {
      if (p.detail) p.detail.inert = running && opened !== i;
    });
  };

  /**
   * Whether the page holds still under a country's open details, for the wheel
   * to move its row. Not under a finger, which has the row for its sideways
   * strokes and the page for the others; and not where a single card leaves
   * the wheel nothing to move. There, scrolling closes the details (render).
   */
  const holds = (i: number) => !!rows[i] && !finger.matches;

  let held = false;
  const lockPage = (on: boolean) => {
    if (on === held) return;
    held = on;
    document.documentElement.toggleAttribute('data-dz-open', on);
    // Stopped, the page's smooth scrolling still cancels every stroke of a
    // finger that is not quite level, for the page's own: on a touch laptop
    // the row then stood still under it. And the site's menu, closing over the
    // open details, starts it again, and the wheel moved the page as well as
    // the row. So it is told to leave the wheel and the finger alone.
    document.body.toggleAttribute('data-lenis-prevent', on);
    window.dispatchEvent(new Event(on ? 'p2s:scroll-lock' : 'p2s:scroll-unlock'));
  };

  /** The end of a way in or out: the details stand open, or are gone. */
  const arrived = () => {
    if (!tween) return;
    const { i, to } = tween;
    tween = null;
    amount[i] = to;
    if (!to) parts[i].article.removeAttribute('data-open');
  };

  const tweenTo = (i: number, to: number) => {
    // One country's details move at a time: another's, still on their way out
    // for a reader who went on fast, are gone at once.
    if (tween && tween.i !== i) arrived();
    const from = amount[i];
    const ms = (to ? OPENING : CLOSING) * Math.abs(to - from);
    tween = { i, from, to, t0: performance.now(), ms: Math.max(1, ms) };
    schedule();
  };

  const open = (i: number) => {
    if (!running || opened !== null || !geo[i]) return;
    // A glide still under way ends here, or it would carry the reader off.
    window.dispatchEvent(new Event('p2s:scroll-halt'));
    const g = geo[i];
    // The stage pinned in full before the page holds still.
    const y = window.scrollY;
    if (y < g.pin || y > g.release)
      window.scrollTo({ top: Math.round(g.rest), behavior: 'instant' });
    opened = i;
    openedAt = window.scrollY;
    parts[i].article.setAttribute('data-open', '');
    rows[i]?.reset();
    reach();
    if (holds(i))
      requestAnimationFrame(() => {
        if (opened === i) lockPage(true);
      });
    tweenTo(i, 1);
  };

  /** `passed`: not by the reader's hand, but because the page has moved on. */
  const close = (passed = false) => {
    if (opened === null) return;
    const i = opened;
    opened = null;
    // Focus inside the details goes back to the pill before they leave reach.
    // It is hidden while they are open, and could not take it. Where the page
    // has moved on, the frame about the pill has the focus instead: on the
    // pill, the next press of the space bar, which reads on, would open the
    // details again and bring the reader back. Tab still finds the pill next.
    if (parts[i].detail?.contains(document.activeElement)) {
      set(pill, 'visibility', 'visible');
      (passed ? pill?.parentElement : pill)?.focus({ preventScroll: true });
    }
    reach();
    lockPage(false);
    tweenTo(i, 0);
  };

  /**
   * Lays the story out for the screen, pinned and moving or in the flow, and
   * after a switch (a phone turned sideways, or back) brings the reader back
   * to where they were. True if the layout changed.
   */
  const start = () => {
    const next = flow.matches ? 'flow' : 'pinned';
    if (next === layout) return false;
    const from = layout;
    if (opened !== null) {
      const i = opened;
      opened = null;
      lockPage(false);
      amount[i] = 0;
      tween = null;
      parts[i].article.removeAttribute('data-open');
    }
    layout = next;
    running = next === 'pinned';
    width = window.innerWidth;
    reach();
    if (running) measure();
    else clear();
    if (from) restore(from);
    if (running) render();
    else spot = locateFlow();
    return true;
  };

  const onResize = () => {
    // A name set on two lines on an upright screen only is on one once the
    // screen is turned: its width is measured afresh.
    fitNames();
    if (start() || !running) return;
    // A turn that keeps the story pinned (a tablet) brings the reader back to
    // the same moment; a change of height alone (a phone's toolbar) leaves
    // the page where it is.
    const turned = window.innerWidth !== width;
    width = window.innerWidth;
    measure();
    if (turned) {
      restore('pinned');
      openedAt = window.scrollY;
    }
    schedule();
  };

  // The first photographs start loading a screen and a half before the story.
  const ahead = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) hooks.onNear();
    },
    { rootMargin: '150% 0px 150% 0px' },
  );
  ahead.observe(story);

  // Gentle snapping. When a wheel or trackpad gesture (smooth scrolling on)
  // comes to rest between two countries, the page glides on to the next one
  // in the direction it was going, or back if it had barely left the last.
  // Never on touch, keys or a glide of its own, never in the flow (nothing is
  // pinned then), and any new gesture takes over at once. The glide is
  // SmoothScroll's own (`p2s:scroll-to`, as the site menu's in-page links
  // use): everything that decides it lives here, and leaves with the story.
  let lastWheel = -Infinity;
  let heading = 1;
  let idle = 0;
  const restingPoint = (y: number) => {
    // On to the next resting point, unless the page had barely left the last.
    const onward = (t: number) => (heading > 0 ? t > 0.06 : t > 0.94);
    for (let i = 0; i < geo.length; i++) {
      const g = geo[i];
      const slug = parts[i].article.id;
      const last = geo[i - 1];
      if (last && y > last.release + 2 && y < g.rest - 2)
        return onward((y - last.release) / (g.rest - last.release))
          ? slug
          : `${parts[i - 1].article.id}-end`;
      // The first country, once it fills most of the screen on the way down,
      // finishes arriving; on the way up the page is left to go back.
      if (!last && heading > 0 && y > g.pin - g.height * 0.4 && y < g.rest - 2) return slug;
    }
    return null;
  };
  const settle = () => {
    idle = 0;
    const html = document.documentElement;
    if (
      !running ||
      opened !== null ||
      performance.now() - lastWheel > 1200 ||
      !html.classList.contains('lenis') ||
      html.classList.contains('lenis-stopped') ||
      menuOpen()
    )
      return;
    const to = restingPoint(window.scrollY);
    if (to) window.dispatchEvent(new CustomEvent('p2s:scroll-to', { detail: to }));
  };
  const onMove = () => {
    if (idle) window.clearTimeout(idle);
    idle = window.setTimeout(settle, 160);
  };

  // With the details open, the wheel moves their row of cards sideways,
  // wherever on the screen the pointer is. Not with Ctrl, which is how a pinch
  // on a trackpad arrives: that zooms the page. And not while the site's menu
  // is open over them: it scrolls by the wheel itself.
  const onWheel = (event: WheelEvent) => {
    lastWheel = performance.now();
    if (event.deltaY) heading = Math.sign(event.deltaY);
    if (!running || opened === null || event.ctrlKey || menuOpen()) return;
    const row = rows[opened];
    if (!row) return;
    event.preventDefault();
    row.wheel(event);
  };

  const onClick = (event: Event) => {
    if ((event.target as HTMLElement).closest('[data-shut]')) close();
  };
  // Open details stand still on the screen, so the browser's own scroll to
  // what takes focus in them only carried the page on, and in the end shut
  // them: the page goes back before that is drawn. Safari scrolls after the
  // focus event, the others before it.
  const onFocusIn = (event: FocusEvent) => {
    if (opened === null || !parts[opened].detail?.contains(event.target as Node)) return;
    const stay = () => {
      if (opened !== null && window.scrollY !== openedAt)
        window.scrollTo({ top: openedAt, behavior: 'instant' });
    };
    stay();
    requestAnimationFrame(stay);
  };
  // The keys: Escape closes the open details, and the left and right arrows
  // move their row as its buttons do, wherever in the story the reader is. In
  // the flow, where every country's details stand open, the arrows move the
  // row that has the focus. The site's menu, open over them, has its own keys.
  const onKey = (event: KeyboardEvent) => {
    if (menuOpen()) return;
    if (event.key === 'Escape' && opened !== null) return close();
    const dir = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    // With one of these held the arrows are the browser's own (Alt and Left, back a page).
    if (!dir || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const i = opened ?? parts.findIndex((p) => p.cards?.contains(document.activeElement));
    if (!rows[i]) return;
    event.preventDefault();
    rows[i].step(dir, event.repeat);
  };

  const onFonts = () => {
    fitNames();
    onResize();
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('scroll', onMove, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('resize', onResize);
  document.addEventListener('keydown', onKey);
  story.addEventListener('click', onClick);
  story.addEventListener('focusin', onFocusIn);
  flow.addEventListener('change', start);
  const sizes = new ResizeObserver(onResize);
  sizes.observe(story);
  document.fonts?.ready.then(onFonts).catch(() => {});

  fitNames();
  start();

  return {
    open,
    close,
    destroy: () => {
      if (opened !== null) lockPage(false);
      opened = null;
      running = false;
      layout = null;
      if (frame) cancelAnimationFrame(frame);
      if (idle) window.clearTimeout(idle);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      story.removeEventListener('click', onClick);
      story.removeEventListener('focusin', onFocusIn);
      for (const row of rows) row?.destroy();
      flow.removeEventListener('change', start);
      sizes.disconnect();
      ahead.disconnect();
      for (const p of parts) {
        p.article.removeAttribute('data-open');
        if (p.detail) p.detail.inert = false;
      }
      clear();
    },
  };
}
