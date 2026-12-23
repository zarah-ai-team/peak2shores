'use client';

import Image from 'next/image';
import { site } from '@/lib/site';
import { JImage } from './JImage';
import type {
  FactPage,
  FilmPage,
  GuestsPage,
  JournalPage,
  MomentsPage,
  PostcardPage,
  ScenicPage,
  TablePage,
} from './types';

/* The nine page templates of Marc's travel books (point C9, the client's list
   of 21 December 2026), each in two settings: the open double page of the
   concept on a desktop (`Spread`, sized in the book's container units), and
   one page to a screen on a phone (`PhonePage`), where the concept's spread
   set its words at 4-8px. Bracketed placeholders never reach the page: a part
   with nothing written for it is left out. */

/** A spread is up to 78% of a 1280px book. */
const SPREAD = '(max-width: 1279px) 78vw, 1000px';
const HALF = '(max-width: 1279px) 39vw, 500px';
/** A photograph across a phone's screen, at most 40rem wide. */
const PHONE = '(max-width: 640px) 100vw, 640px';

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
    case 'moments':
      return <MomentsSpread p={page} />;
    case 'closing':
      return <Closing />;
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
    case 'moments':
      return <MomentsPhone p={page} />;
    case 'closing':
      return <Closing phone />;
  }
}

function Credit({ text, phone = false }: { text?: string; phone?: boolean }) {
  if (!text) return null;
  return <p className={phone ? 'jb-ph-cr' : 'jb-cr'}>{text}</p>;
}

/* -- 1-2 Scenic ------------------------------------------------------------ */

function ScenicSpread({ p, eager }: { p: ScenicPage; eager: boolean }) {
  return (
    <div className="jb-sp">
      <JImage img={p.img} sizes={SPREAD} priority={eager} />
      <div className={`jb-shade jb-shade-${p.at}`} aria-hidden />
      <div className={`jb-cap jb-cap-${p.at}`}>
        <p className="jb-lb">{p.place}</p>
        <h2 className="jb-hl">{p.headline}</h2>
      </div>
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
        <p className="jb-ph-lb">{p.place}</p>
        <h2 className="jb-ph-hl">{p.headline}</h2>
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 3 Marc's postcard ----------------------------------------------------- */

/** The postcard itself: the message side on the left, the stamp, the address
    lines and the place on the right. Without Marc's words the message side
    keeps only its printed heading. */
function Postcard({ p }: { p: PostcardPage }) {
  return (
    <div className="jb-card">
      <div className="jb-card-l">
        <p className="jb-card-h">PostCard</p>
        <p className="jb-micro">This space for writing messages</p>
        {p.note && (
          <>
            <p className="jb-note">{p.note}</p>
            <p className="jb-sign">— Marc</p>
          </>
        )}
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
      <div className="jb-pc">
        {p.marc && (
          <div className="jb-print">
            <div className="jb-print-in">
              <JImage img={p.marc} sizes="(max-width: 1279px) 34vw, 440px" />
            </div>
          </div>
        )}
        <Postcard p={p} />
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function PostcardPhone({ p }: { p: PostcardPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={p.bg} sizes={PHONE} />
      </div>
      <div className="jb-ph-body jb-ph-pc">
        <p className="jb-ph-lb">Marc’s postcard</p>
        {p.marc && (
          <div className="jb-print">
            <div className="jb-print-in">
              <JImage img={p.marc} sizes={PHONE} />
            </div>
          </div>
        )}
        <Postcard p={p} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 4 Our guests ---------------------------------------------------------- */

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

function GuestsCard({ p }: { p: GuestsPage }) {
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
                <JImage img={p.photo} sizes="(max-width: 899px) 45vw, 240px" />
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
            {p.words && <p className="jb-gs-words">{p.words}</p>}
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

/* -- 5 Film ---------------------------------------------------------------- */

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

function FilmSpread({ p, playing, onPlay }: { p: FilmPage; playing: boolean; onPlay: () => void }) {
  return (
    <div className="jb-sp jb-sp-film">
      {p.backdrop && (
        <div className="jb-film-bd" aria-hidden>
          <JImage img={{ ...p.backdrop, alt: '' }} sizes="480px" />
        </div>
      )}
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
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 6 At the table -------------------------------------------------------- */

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

/** The place card: the table's photographs in a grid of nine, the name, what
    it is and that Marc keeps it. The concept's rating, travel time and map
    buttons are left out: they were placeholders and did nothing. */
function PlaceCard({ p, tile }: { p: TablePage; tile: string }) {
  return (
    <div className="jb-place">
      <ul className="jb-grid">
        {p.grid.map((g, i) => (
          <li key={i}>
            <JImage img={g} sizes={tile} />
          </li>
        ))}
      </ul>
      <div className="jb-place-text">
        <p className="jb-place-name">{p.name}</p>
        <p className="jb-place-kind">{p.kindLine}</p>
        <p className="jb-place-saved">
          <BookmarkIcon />
          Saved in Marc’s favorites
        </p>
      </div>
    </div>
  );
}

function TableSpread({ p }: { p: TablePage }) {
  return (
    <div className="jb-sp jb-sp-table">
      <div className="jb-paper">
        <div className="jb-tb-photo">
          <JImage img={p.photo} sizes="(max-width: 1279px) 34vw, 440px" />
        </div>
        <p className="jb-lb">At the table · 01</p>
        <h2 className="jb-tb-name">{p.name}</h2>
        <p className="jb-tb-where">{p.where}</p>
        <Rows p={p} />
      </div>
      <div className="jb-tb-side">
        <JImage img={p.side} sizes={HALF} />
        <PlaceCard p={p} tile="(max-width: 1279px) 9vw, 120px" />
      </div>
      <Credit text={p.credit} />
    </div>
  );
}

function TablePhone({ p }: { p: TablePage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo jb-ph-photo-table">
        <JImage img={p.photo} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">At the table · 01</p>
        <h2 className="jb-ph-hl">{p.name}</h2>
        <p className="jb-ph-text">{p.where}</p>
        <Rows p={p} />
        <PlaceCard p={p} tile="(max-width: 640px) 31vw, 200px" />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 7 Fun fact ------------------------------------------------------------ */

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

function FactNote({ p }: { p: FactPage }) {
  return (
    <div className="jb-fact">
      <Clip />
      <p className="jb-fact-h">Fun fact</p>
      <p className="jb-fact-t">{p.text}</p>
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
      <div className="jb-shade jb-shade-bottom jb-shade-soft" aria-hidden />
      <p className="jb-lb jb-fact-place">{p.place}</p>
      <FactNote p={p} />
      <Credit text={p.credit} />
    </div>
  );
}

function FactPhone({ p }: { p: FactPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-photo">
        <JImage img={p.bg} sizes={PHONE} />
      </div>
      <div className="jb-ph-body">
        <p className="jb-ph-lb">{p.place}</p>
        <FactNote p={p} />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 8 Moments that stayed ------------------------------------------------- */

/** Four moments as prints: the photograph, its date when known, what it was
    and where. The concept's app controls (search, add, like) did nothing and
    are left out. */
function Moments({ p, sizes }: { p: MomentsPage; sizes: string }) {
  return (
    <ul className="jb-mo">
      {p.cards.map((c, i) => (
        <li key={i} className="jb-mo-card">
          <div className="jb-mo-photo">
            <JImage img={c.img} sizes={sizes} />
          </div>
          <div className="jb-mo-text">
            {c.date && <p className="jb-mo-date">{c.date}</p>}
            <p className="jb-mo-title">{c.title}</p>
            <p className="jb-mo-where">{c.where}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function MomentsSpread({ p }: { p: MomentsPage }) {
  return (
    <div className="jb-sp jb-sp-moments">
      <div className="jb-mo-bd" aria-hidden>
        <JImage img={{ ...p.bg, alt: '' }} sizes="480px" />
      </div>
      <div className="jb-mo-head">
        <p className="jb-lb">P2S moments</p>
        <h2 className="jb-hl">Moments that stayed.</h2>
      </div>
      <Moments p={p} sizes="(max-width: 1279px) 18vw, 240px" />
      <Credit text={p.credit} />
    </div>
  );
}

function MomentsPhone({ p }: { p: MomentsPage }) {
  return (
    <div className="jb-ph">
      <div className="jb-ph-body">
        <p className="jb-ph-lb">P2S moments</p>
        <h2 className="jb-ph-hl">Moments that stayed.</h2>
        <Moments p={p} sizes="(max-width: 640px) 47vw, 300px" />
        <Credit text={p.credit} phone />
      </div>
    </div>
  );
}

/* -- 9 Until next time ----------------------------------------------------- */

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
    lake-blue ground (the concept recoloured it per book), and the two ways to
    write to us. */
function Closing({ phone = false }: { phone?: boolean }) {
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
      <h2 className="sr-only">Until next time</h2>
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
