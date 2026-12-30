'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { site } from '@/lib/site';
import { JImage } from './JImage';
import type {
  AlbumPage,
  ClosingPage,
  FactPage,
  FilmPage,
  GuestsCardData,
  GuestsPage,
  JImg,
  JournalPage,
  JPrint,
  MomentsPage,
  PostcardPage,
  ScenicPage,
  StoryPage,
  TablePage,
} from './types';

/* The page templates of Marc's travel books (point C9, the client's list of
   21 December 2026, and his note of 28 December 2026), each in two settings:
   the open double page of the concept on a desktop (`Spread`, sized in the
   book's container units), and one page to a screen on a phone (`PhonePage`),
   where the concept's spread set its words at 4-8px. Bracketed placeholders
   never reach the page: a part with nothing written for it is left out. */

/** A spread is up to 78% of a 1280px book. */
const SPREAD = '(max-width: 1279px) 78vw, 1000px';
const HALF = '(max-width: 1279px) 39vw, 500px';
/** One of two photographs side by side on a page's paper. */
const PAIR = '(max-width: 1279px) 18vw, 290px';
/** A photograph across a phone's screen, at most 40rem wide. */
const PHONE = '(max-width: 640px) 100vw, 640px';

/** A photograph as a phone frames it. */
const onPhone = (img: JImg): JImg => ({ ...img, ...img.phone });

/** "Rome · Italy": where the line breaks, the dot stays with the word before it. */
const dotted = (label: string) => label.replaceAll(' · ', '\u00a0· ');

type Props = { page: JournalPage; playing: boolean; onPlay: () => void; eager?: boolean };

export function Spread({ page, playing, onPlay, eager = false }: Props) {
  switch (page.kind) {
    case 'scenic':
      return <ScenicSpread p={page} eager={eager} />;
    case 'postcard':
      return <PostcardSpread p={page} />;
    case 'guests':
      return <GuestsSpread p={page} />;
    case 'film':
      return <FilmSpread p={page} playing={playing} onPlay={onPlay} />;
    case 'table':
      return <TableSpread p={page} />;
    case 'fact':
      return <FactSpread p={page} />;
    case 'story':
      return <StorySpread p={page} />;
    case 'album':
      return <AlbumSpread p={page} />;
    case 'moments':
      return <MomentsSpread p={page} />;
    case 'closing':
      return <Closing p={page} />;
  }
}

export function PhonePage({ page, playing, onPlay }: Props) {
  switch (page.kind) {
    case 'scenic':
      return <ScenicPhone p={page} />;
    case 'postcard':
      return <PostcardPhone p={page} />;
    case 'guests':
      return <GuestsPhone p={page} />;
    case 'film':
      return <FilmPhone p={page} playing={playing} onPlay={onPlay} />;
    case 'table':
      return <TablePhone p={page} />;
    case 'fact':
      return <FactPhone p={page} />;
    case 'story':
      return <StoryPhone p={page} />;
    case 'album':
      return <AlbumPhone p={page} />;
    case 'moments':
      return <MomentsPhone p={page} />;
    case 'closing':
      return <Closing p={page} phone />;
  }
}

function Credit({ text, phone = false }: { text?: string; phone?: boolean }) {
  if (!text) return null;
  return <p className={phone ? 'jb-ph-cr' : 'jb-cr'}>{text}</p>;
}

/** A straight print with a white border. */
function Print({ p, sizes }: { p: JPrint; sizes: string }) {
  return (
    <figure className={`jb-print jb-print-${p.shape ?? 'tall'}`}>
      <div className="jb-print-in">
        <JImage img={p.img} sizes={sizes} />
      </div>
      {p.caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  );
}

/** Marc's own words, in the italic of his postcards, and how he signs them. */
function Note({ note, sign }: { note?: string[]; sign?: string[] }) {
  if (!note?.length) return null;
  return (
    <div className="jb-note">
      {note.map((t) => (
        <p key={t}>{t}</p>
      ))}
      {sign?.length ? (
        <p className="jb-sign">
          {sign.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
      ) : null}
    </div>
  );
}

/* -- Scenic: one photograph across the double page ------------------------- */

function ScenicSpread({ p, eager }: { p: ScenicPage; eager: boolean }) {
  return (
    <div className="jb-sp">
      <JImage img={p.img} sizes={SPREAD} priority={eager} />
      <div className={`jb-shade jb-shade-${p.at}${p.text ? ' jb-shade-words' : ''}`} aria-hidden />
      <div className={`jb-cap jb-cap-${p.at}`}>
        <p className="jb-lb">{dotted(p.place)}</p>
        <h2 className="jb-hl">{p.headline}</h2>
        {p.text && <p className="jb-cap-text">{p.text}</p>}
      </div>
      {p.print && (
        <div
          className={[
            'jb-sc-print',
            p.print.shape === 'wide' && 'jb-sc-print-wide',
            p.printLarge && 'jb-sc-print-large',
            p.printLeft && 'jb-sc-print-left',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <Print
            p={p.print}
            sizes={
              p.printLarge
                ? '(max-width: 1279px) 34vw, 440px'
                : p.print.shape === 'wide'
                  ? '(max-width: 1279px) 24vw, 310px'
                  : '(max-width: 1279px) 17vw, 220px'
            }
          />
        </div>
      )}
      <Credit text={p.credit} />
    </div>
  );
}

function ScenicPhone({ p }: { p: ScenicPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={p.img} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{dotted(p.place)}</p>
        <h2 className="jb-ph-hl">{p.headline}</h2>
        {p.text && <p className="jb-ph-text">{p.text}</p>}
        {p.print && <Print p={p.print} sizes={PHONE} />}
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Marc's postcard ------------------------------------------------------- */

/** The postcard itself: his message on the left, the stamp, the address lines
    and the place on the right. On a phone the message has the card's whole
    width, under its heading and the stamp. */
function Postcard({ p }: { p: PostcardPage }) {
  return (
    <div className="jb-card">
      <div className="jb-card-l">
        <div className="jb-card-top">
          <p className="jb-card-h">PostCard</p>
          <p className="jb-micro">This space for writing messages</p>
        </div>
        <Note note={p.note} sign={p.sign ?? ['— Marc']} />
      </div>
      <div className="jb-card-r">
        <div className="jb-stamp">
          <div className="jb-stamp-in">
            <JImage img={p.stamp} sizes="96px" />
          </div>
        </div>
        <div className="jb-lines" aria-hidden>
          <span />
          <span />
          <span />
          <span />
        </div>
        {p.place && <p className="jb-card-place">{p.place}</p>}
      </div>
    </div>
  );
}

function PostcardSpread({ p }: { p: PostcardPage }) {
  return (
    <div className="jb-sp">
      <JImage img={p.bg} sizes={SPREAD} />
      <div className={`jb-pc${p.low ? ' jb-pc-low' : ''}`}>
        {p.marc && <Print p={p.marc} sizes="(max-width: 1279px) 29vw, 380px" />}
        <Postcard p={p} />
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function PostcardPhone({ p }: { p: PostcardPage }) {
  return (
    <div className="jb-ph">
      {/* A soft echo of the page before is a double page's ground only. */}
      {!p.bg.blur && (
        <div className="jb-ph-photo">
          <JImage img={p.bg} sizes={PHONE} />
        </div>
      )}
      <div className="jb-ph-body jb-ph-pc">
        <p className="jb-ph-lb">Marc’s postcard</p>
        {p.marc && <Print p={p.marc} sizes={PHONE} />}
        <Postcard p={p} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Our guests ------------------------------------------------------------ */

/** The wavy lines of a postmark, struck across the stamp's edge. */
function Postmark() {
  return (
    <svg viewBox="0 0 110 44" className="jb-postmark" aria-hidden focusable="false">
      <path
        d="M0 10 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 M0 22 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 M0 34 q9 -7 18 0 t18 0 t18 0 t18 0 t18 0 t18 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function GuestsCard({ p }: { p: GuestsCardData }) {
  // `.jb-perf` is the perforated edge: a ring of the stamp's paper as wide as
  // its holes, with the card's own layout inside it.
  return (
    <div className={`jb-perf jb-gs-card${p.photo ? '' : ' jb-gs-card-plain'}`}>
      <div className="jb-gs-in">
        <p className="jb-gs-h">From our guests</p>
        <div className="jb-gs-cols">
          <div className="jb-gs-l">
            <p className="jb-micro">Postcard from</p>
            <p className="jb-gs-place">{p.place}</p>
            {p.photo && (
              <div className="jb-gs-photo">
                <JImage img={p.photo} sizes="(max-width: 899px) 60vw, 240px" />
              </div>
            )}
          </div>
          <div className="jb-gs-r">
            <div className="jb-gs-mark">
              <Postmark />
              <div className="jb-perf jb-gs-stamp">
                <div className="jb-gs-stamp-in">
                  <span className="jb-fill">
                    <JImage img={p.stamp} sizes="96px" />
                  </span>
                </div>
              </div>
            </div>
            {p.words ? (
              <p className="jb-gs-words">{p.words}</p>
            ) : (
              <div className="jb-lines" aria-hidden>
                <span />
                <span />
                <span />
              </div>
            )}
            {p.byline && <p className="jb-gs-by">{p.byline}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function GuestsSpread({ p }: { p: GuestsPage }) {
  return (
    <div className="jb-sp">
      <JImage img={p.bg} sizes={SPREAD} />
      <div className="jb-gs">
        <GuestsCard p={p} />
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function GuestsPhone({ p }: { p: GuestsPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={p.bg} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">Our guests</p>
        <GuestsCard p={p} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Film ------------------------------------------------------------------ */

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M7 4l13 8-13 8z" fill="currentColor" />
    </svg>
  );
}

/** A press on the film is the film's: dragging along its timeline does not
    turn the page (the book's swipe listens on the stage around it). */
function keepPress(v: HTMLVideoElement | null) {
  if (!v) return;
  const stop = (e: PointerEvent) => e.stopPropagation();
  v.addEventListener('pointerdown', stop);
  return () => v.removeEventListener('pointerdown', stop);
}

/** The film, playing: muted, looping, with the browser's own controls. It
    starts only when asked (the play button), so reduced motion is respected. */
function Film({ p }: { p: FilmPage }) {
  return (
    <video
      ref={keepPress}
      className={p.portrait ? 'jb-film-v jb-film-portrait' : 'jb-film-v'}
      src={p.video}
      poster={p.poster.src}
      autoPlay
      muted
      loop
      playsInline
      controls
      aria-label={p.videoLabel}
    />
  );
}

/** The soft ground beside an upright film. */
function FilmGround({ p }: { p: FilmPage }) {
  if (!p.backdrop) return null;
  return (
    <div className="jb-film-bd" aria-hidden>
      <JImage img={{ ...p.backdrop, alt: '' }} sizes="480px" />
    </div>
  );
}

function FilmSpread({ p, playing, onPlay }: { p: FilmPage; playing: boolean; onPlay: () => void }) {
  return (
    <div className="jb-sp jb-sp-film">
      <FilmGround p={p} />
      {playing ? (
        <Film p={p} />
      ) : (
        <>
          <div className={p.portrait ? 'jb-film-still jb-film-portrait' : 'jb-film-still'}>
            <JImage
              img={p.poster}
              sizes={p.portrait ? '(max-width: 1279px) 30vw, 380px' : SPREAD}
            />
          </div>
          <div className="jb-shade jb-shade-bottom" aria-hidden />
          <button type="button" className="jb-play" onClick={onPlay} aria-label="Play the film">
            <PlayIcon />
          </button>
          <div className="jb-cap jb-cap-bottom">
            <p className="jb-lb">{p.label}</p>
            <h2 className="jb-hl">{p.title}</h2>
          </div>
          {p.fact && <FactNote text={p.fact} place="right" />}
        </>
      )}
      <Credit text={p.credit} />
    </div>
  );
}

function FilmPhone({ p, playing, onPlay }: { p: FilmPage; playing: boolean; onPlay: () => void }) {
  return (
    <div className="jb-ph">
      <div className={`jb-ph-film${p.portrait ? ' jb-ph-film-portrait' : ''}`}>
        <FilmGround p={p} />
        {playing ? (
          <Film p={p} />
        ) : (
          <>
            <JImage img={p.poster} sizes={PHONE} />
            <button type="button" className="jb-play" onClick={onPlay} aria-label="Play the film">
              <PlayIcon />
            </button>
          </>
        )}
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{p.label}</p>
        <h2 className="jb-ph-hl">{p.title}</h2>
        {p.fact && <FactNote text={p.fact} />}
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- At the table ---------------------------------------------------------- */

function Rows({ p }: { p: TablePage }) {
  if (!p.rows?.length) return null;
  return (
    <dl className="jb-rows">
      {p.rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" />
    </svg>
  );
}

/** The place card: its photographs (one wide over two or three square ones, or
    two wide ones, one under the other), the name, what it is and that Marc
    keeps it. The concept's rating, travel time and map buttons are left out:
    they were placeholders and did nothing. */
function PlaceCard({
  p,
  photos,
  wide,
  tile,
}: {
  p: TablePage;
  photos?: JImg[];
  wide: string;
  tile: string;
}) {
  // Two photographs on the card: each across it, so neither is cut to a tile.
  const rows = p.grid?.length === 2;
  return (
    <div className="jb-place">
      {photos && (
        <ul className={`jb-grid jb-grid-${photos.length}${rows ? ' jb-grid-rows' : ''}`}>
          {photos.map((g, i) => (
            <li key={i}>
              <JImage img={g} sizes={rows || (i === 0 && photos.length !== 2) ? wide : tile} />
            </li>
          ))}
        </ul>
      )}
      <div className="jb-place-text">
        <p className="jb-place-name">{p.cardName ?? p.title}</p>
        <p className="jb-place-kind">{dotted(p.kindLine)}</p>
        <p className="jb-place-saved">
          <BookmarkIcon />
          Saved in Marc’s favorites
        </p>
      </div>
    </div>
  );
}

function TableSpread({ p }: { p: TablePage }) {
  // With `photo` on a page of its own, the place's other photograph and the
  // print stand side by side above the words.
  const pair = p.photoPage && p.print;
  const paper = (
    <div className="jb-paper">
      {pair ? (
        <div className="jb-tb-pair">
          <div className="jb-tb-photo">
            <JImage img={p.side} sizes={PAIR} />
          </div>
          <div className="jb-tb-photo">
            <JImage img={pair.img} sizes={PAIR} />
          </div>
        </div>
      ) : (
        <div className="jb-tb-photo">
          <JImage img={p.photoPage ? p.side : p.photo} sizes="(max-width: 1279px) 34vw, 440px" />
        </div>
      )}
      <p className="jb-lb">At the table</p>
      <h2 className="jb-tb-name">{p.title}</h2>
      <p className="jb-tb-where">{dotted(p.where)}</p>
      <p className="jb-tb-intro">{p.intro}</p>
      <Rows p={p} />
    </div>
  );
  if (p.photoPage) {
    return (
      <div className="jb-sp jb-sp-table jb-sp-table-photo">
        <div className="jb-tb-side">
          <JImage img={p.photo} sizes={HALF} />
        </div>
        {paper}
        <Credit text={p.credit} />
      </div>
    );
  }
  const card = (
    <PlaceCard
      p={p}
      photos={p.grid}
      wide="(max-width: 1279px) 26vw, 340px"
      tile="(max-width: 1279px) 13vw, 170px"
    />
  );
  const print = p.print && <Print p={p.print} sizes="(max-width: 1279px) 22vw, 300px" />;
  return (
    <div className="jb-sp jb-sp-table">
      {paper}
      {p.cardAbove ? (
        <div className="jb-tb-side jb-tb-side-open">
          {card}
          <div className="jb-tb-view">
            <JImage img={p.side} sizes={HALF} />
            {print}
          </div>
        </div>
      ) : (
        <div className="jb-tb-side">
          <JImage img={p.side} sizes={HALF} />
          {card}
          {print}
        </div>
      )}
      <Credit text={p.credit} />
    </div>
  );
}

/** The card's photographs on a phone, with the one that lies behind the card on
    a double page: as the large one, or as the first of the small ones. A card
    of two wide photographs keeps to those two. */
function phonePhotos({ side, sideLeads, grid }: TablePage): JImg[] {
  const ground = onPhone(side);
  if (!grid) return [ground];
  if (grid.length === 2) return grid;
  const [first, ...rest] = grid;
  return sideLeads ? [ground, first, ...rest] : [first, ground, ...rest];
}

function TablePhone({ p }: { p: TablePage }) {
  const photos = phonePhotos(p);
  return (
    <div className="jb-ph">
      <div className={`jb-ph-photo ${p.photoPage ? 'jb-ph-photo-upright' : 'jb-ph-photo-table'}`}>
        <JImage img={onPhone(p.photo)} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">At the table</p>
        <h2 className="jb-ph-hl">{p.title}</h2>
        <p className="jb-tb-where">{dotted(p.where)}</p>
        <p className="jb-tb-intro">{p.intro}</p>
        <Rows p={p} />
        <PlaceCard
          p={p}
          photos={photos}
          wide={PHONE}
          tile={
            photos.length > 3 ? '(max-width: 640px) 31vw, 200px' : '(max-width: 640px) 46vw, 300px'
          }
        />
        {p.print && <Print p={p.print} sizes={PHONE} />}
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Did you know? --------------------------------------------------------- */

function Clip() {
  return (
    <svg viewBox="0 0 30 90" className="jb-clip" aria-hidden focusable="false">
      <path
        d="M9 82 V16 a7 7 0 0 1 14 0 V70 a3.5 3.5 0 0 1 -7 0 V24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A longer fact has a wider note, so it stays shorter than the page. */
const LONG_FACT = 150;

/** The note with its paper clip, on the left of the page or, where a film's
    title or the photograph's faces stand there, on the right. */
function FactNote({ text, place = 'left' }: { text: string; place?: 'left' | 'right' }) {
  return (
    <div className={`jb-fact jb-fact-${place}${text.length > LONG_FACT ? ' jb-fact-long' : ''}`}>
      <Clip />
      <p className="jb-fact-h">Did you know?</p>
      <p className="jb-fact-t">{text}</p>
      <span className="jb-fact-mark" aria-hidden>
        <Image src="/brand/p2s-icon.png" alt="" width={40} height={40} />
      </span>
    </div>
  );
}

function FactSpread({ p }: { p: FactPage }) {
  return (
    <div className="jb-sp">
      <JImage img={p.bg} sizes={SPREAD} />
      <div
        className={`jb-shade jb-shade-bottom${p.headline ? '' : ' jb-shade-soft'}`}
        aria-hidden
      />
      <div className="jb-cap jb-cap-bottom">
        <p className="jb-lb">{dotted(p.place)}</p>
        {p.headline && <h2 className="jb-hl">{p.headline}</h2>}
      </div>
      <FactNote text={p.text} place={p.noteAt} />
      {p.print && (
        <div className="jb-sc-print">
          <Print p={p.print} sizes="(max-width: 1279px) 17vw, 220px" />
        </div>
      )}
      <Credit text={p.credit} />
    </div>
  );
}

function FactPhone({ p }: { p: FactPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={onPhone(p.bg)} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{dotted(p.place)}</p>
        {p.headline && <h2 className="jb-ph-hl">{p.headline}</h2>}
        <FactNote text={p.text} />
        {p.print && <Print p={p.print} sizes={PHONE} />}
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- A story: a photograph on one page, the words on the other ------------- */

function StorySecond({ p, sizes }: { p: StoryPage; sizes: string }) {
  if (!p.second) return null;
  return (
    <figure className="jb-st-second">
      <div className="jb-st-second-in">
        <JImage img={p.second.img} sizes={sizes} />
      </div>
      {p.second.caption && <figcaption>{p.second.caption}</figcaption>}
    </figure>
  );
}

function StorySpread({ p }: { p: StoryPage }) {
  const second = <StorySecond p={p} sizes="(max-width: 1279px) 34vw, 440px" />;
  return (
    <div className={`jb-sp jb-sp-story jb-sp-story-${p.side}`}>
      <figure className="jb-st-main">
        <JImage img={p.main.img} sizes={HALF} />
        {p.main.caption && <figcaption>{p.main.caption}</figcaption>}
      </figure>
      <div className={`jb-paper jb-st-paper${p.second ? '' : ' jb-st-alone'}`}>
        <div className="jb-st-words">
          <p className="jb-lb">{dotted(p.place)}</p>
          <h2 className="jb-st-hl">{p.headline}</h2>
          {p.text && <p className="jb-st-text">{p.text}</p>}
          <Note note={p.note} sign={p.sign ? [p.sign] : undefined} />
        </div>
        {p.fact ? (
          <div className="jb-st-pair">
            <FactNote text={p.fact} />
            {second}
          </div>
        ) : (
          second
        )}
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function StoryPhone({ p }: { p: StoryPage }) {
  return (
    <div className="jb-ph">
      <figure className="jb-ph-photo jb-ph-photo-tall jb-st-main">
        <JImage img={p.main.img} sizes={PHONE} />
        {p.main.caption && <figcaption>{p.main.caption}</figcaption>}
      </figure>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{dotted(p.place)}</p>
        <h2 className="jb-ph-hl">{p.headline}</h2>
        {p.text && <p className="jb-ph-text">{p.text}</p>}
        <Note note={p.note} sign={p.sign ? [p.sign] : undefined} />
        {p.fact && <FactNote text={p.fact} />}
        <StorySecond p={p} sizes={PHONE} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- From the album: Marc's note and his prints over the place ------------- */

function AlbumSpread({ p }: { p: AlbumPage }) {
  return (
    <div className="jb-sp">
      <JImage img={p.bg} sizes={SPREAD} />
      <div className={`jb-al jb-al-${p.side}`}>
        <div className="jb-al-card">
          <p className="jb-lb">{dotted(p.place)}</p>
          <h2 className="jb-al-hl">{p.headline}</h2>
          <Note note={p.note} sign={p.sign ? [p.sign] : undefined} />
        </div>
        <div className={`jb-al-prints${p.prints.length > 1 ? ' jb-al-column' : ''}`}>
          {p.prints.map((x) => (
            <Print key={x.img.src} p={x} sizes="(max-width: 1279px) 22vw, 280px" />
          ))}
        </div>
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function AlbumPhone({ p }: { p: AlbumPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={p.bg} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{dotted(p.place)}</p>
        <h2 className="jb-ph-hl">{p.headline}</h2>
        <Note note={p.note} sign={p.sign ? [p.sign] : undefined} />
        <div className="jb-ph-prints">
          {p.prints.map((x) => (
            <Print key={x.img.src} p={x} sizes={PHONE} />
          ))}
        </div>
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Moments that stay with us --------------------------------------------- */

/** Three or four moments as prints: the photograph, what it was and where; the
    guests' postcard may stand beside them. `third`: the sizes of the last of
    three where it lies across both columns. The concept's app controls
    (search, add, like) did nothing and are left out. */
function Moments({ p, sizes, third = sizes }: { p: MomentsPage; sizes: string; third?: string }) {
  const n = p.cards.length + (p.postcard ? 1 : 0);
  return (
    <ul className={`jb-mo jb-mo-${n}${p.postcard ? ' jb-mo-post' : ''}`}>
      {p.cards.map((c, i) => (
        <li key={c.title} className="jb-mo-card">
          <div className="jb-mo-photo">
            <JImage img={c.img} sizes={p.cards.length === 3 && i === 2 ? third : sizes} />
          </div>
          <div className="jb-mo-text">
            <p className="jb-mo-title">{c.title}</p>
            <p className="jb-mo-where">{c.where}</p>
          </div>
        </li>
      ))}
      {p.postcard && (
        <li className="jb-mo-guests">
          <GuestsCard p={p.postcard} />
        </li>
      )}
    </ul>
  );
}

const MOMENTS_LABEL = 'Peaks2Shores moments';
const MOMENTS_HEADLINE = 'Moments that stay with us.';

function MomentsSpread({ p }: { p: MomentsPage }) {
  return (
    <div className="jb-sp jb-sp-moments">
      <div className="jb-mo-bd" aria-hidden>
        <JImage img={{ ...p.bg, alt: '' }} sizes="480px" />
      </div>
      <div className="jb-mo-head">
        <p className="jb-lb">{MOMENTS_LABEL}</p>
        <h2 className="jb-hl">{p.headline ?? MOMENTS_HEADLINE}</h2>
      </div>
      <Moments
        p={p}
        sizes={
          p.cards.length + (p.postcard ? 1 : 0) > 3
            ? '(max-width: 1279px) 18vw, 240px'
            : '(max-width: 1279px) 23vw, 300px'
        }
      />
      <Credit text={p.credit} />
    </div>
  );
}

function MomentsPhone({ p }: { p: MomentsPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{MOMENTS_LABEL}</p>
        <h2 className="jb-ph-hl">{p.headline ?? MOMENTS_HEADLINE}</h2>
        <Moments p={p} sizes="(max-width: 640px) 57vw, 525px" third={PHONE} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- Until next time ------------------------------------------------------- */

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** The closing page: the Peaks2Shores mark in its own blues on the site's
    lake-blue ground (the concept recoloured it per book), Marc's last words,
    our group journey there, a journey of one's own, and the two ways to write
    to us. */
function Closing({ p, phone = false }: { p: ClosingPage; phone?: boolean }) {
  return (
    <div className={phone ? 'jb-ph jb-ph-closing' : 'jb-sp jb-sp-closing'}>
      <Image
        src="/brand/p2s-logo.svg"
        alt={site.name}
        unoptimized
        width={2454}
        height={1017}
        className="jb-logo"
      />
      <div className="jb-cl-words">
        <h2 className="jb-cl-hl">{p.headline}</h2>
        <p className="jb-cl-text">{p.text}</p>
      </div>
      {p.journeys && (
        <div className="jb-cl-journeys">
          <p className="jb-lb">
            {p.journeys.length > 1
              ? 'Our Small Luxury Group Journeys'
              : 'Our Small Luxury Group Journey'}
          </p>
          {p.journeys.map((j) => (
            <Link key={j.href} className="jb-cl-link" href={j.href}>
              {j.title}
            </Link>
          ))}
        </div>
      )}
      <Link className="btn jb-btn-line" href={PRIVATE_TRAVEL_HREF}>
        Design Your Private Journey
      </Link>
      <div className="jb-ico-row">
        <a
          className="jb-ico"
          href={`mailto:${site.email}`}
          aria-label={`Email Peaks2Shores, ${site.email}`}
          title={site.email}
        >
          <MailIcon />
        </a>
        {site.instagram && (
          <a
            className="jb-ico"
            href={site.instagram}
            target="_blank"
            rel="noopener"
            aria-label="Peaks2Shores on Instagram (opens in a new tab)"
            title="@peaks2shores"
          >
            <InstagramIcon />
          </a>
        )}
      </div>
    </div>
  );
}
