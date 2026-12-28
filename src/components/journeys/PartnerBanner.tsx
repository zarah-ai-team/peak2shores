import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { Arrow } from '@/components/ui/Button';
import { SlideRow } from '@/components/ui/SlideRow';
import { Tied } from '@/components/ui/Tied';
import type { Journey } from '@/lib/journeys';
import { flipbook } from '@/lib/data/flipbook';
import { getMedia, type MediaKey } from '@/lib/media';
import { PartnerCarousel } from './PartnerCarousel';
import './journey-editorial.css';
import './jy-mid.css';

/*
 * The one pattern for a section that presents a partner journey (the
 * client's review of December 2026: "the same visual and functional
 * approach" on every journey): on dark navy, a label, the partner journey's
 * title and tagline, a short text, its route with the nights of each stay,
 * a few facts, its pictures and one button to the partner journey's page.
 * The extension banner (JyExtension: Swiss Elegance and Italy Uncovered) and
 * the paired-journey box (JyLink: La Dolce Vita in Southern Italy and The
 * Soul of Sicily) both draw it.
 *
 * The band is arranged as the client's wireframe of December 2026 has it
 * ("Combine / extend"): the label, the title, the tagline and the text
 * across the top, from 960px side by side; the route and, beside it, the
 * two journeys' days together; the tables and notes where the journey has
 * them; then the pictures in one row of equal frames across the band, and
 * the button under them. Two, three or four pictures make a row of two,
 * three or four frames: the row never holds an empty one, and the words and
 * the route's stops above it begin on the frames' own edges (jy-mid.css).
 *
 * `layout` (the journey's `photosLayout`) is read for one thing: 'carousel'
 * shows the pictures one at a time in a single frame beside the words
 * (PartnerCarousel: "a small image carousel", the client's words for the
 * Southern Italy section of The Soul of Sicily). 'composition', the default,
 * and 'tiles' both give the row. One picture alone is a single frame beside
 * the words, whatever the layout.
 *
 * What belongs to the partner journey is read from its own record, so it
 * never differs from that journey's card and page: its title and its card's
 * tagline (`partnerTitle`, `partnerTagline`), its days, its stays and its
 * lead picture. Only the connecting copy is typed on the page that shows it.
 */

export type PartnerPhoto = { src: string; alt: string; label?: string; tone: string; pos?: string };
export type PartnerTable = { title: string; head: string[]; rows: string[][] };
/**
 * How a partner section sets its pictures (`photosLayout` in the journey's
 * data): 'carousel' is one frame beside the words; the other two are the row
 * of equal frames (see above).
 */
export type PartnerLayout = 'composition' | 'tiles' | 'carousel';

/** A journey's title as its own page and card give it. */
export const partnerTitle = (journey: Pick<Journey, 'slug' | 'title'>) =>
  flipbook[journey.slug]?.title ?? journey.title;

/**
 * A journey's tagline as its card in the journey collection shows it
 * (`book.tagline` in its card.ts), else its page's: the client's "finalized
 * subtitle from the Southern Italy journey collection card" for the Southern
 * Italy section of The Soul of Sicily (his review of 9 December 2026), and
 * the same line wherever another journey presents a partner.
 */
export const partnerTagline = (journey: Pick<Journey, 'slug' | 'flyer'>) =>
  flipbook[journey.slug]?.tagline || journey.flyer?.tagline || undefined;

/** A journey's stays with their nights, in order: its route as a short timeline. */
export const partnerRoute = (journey: Pick<Journey, 'flyer'>) =>
  (journey.flyer?.parts ?? [])
    .flatMap((part) => part.stays)
    .filter((stay): stay is typeof stay & { nights: number } => !!stay.nights)
    .map((stay) => ({ place: stay.place, nights: stay.nights }));

/**
 * The pictures of a partner section: the ones the page names, at most four,
 * else the partner journey's own lead picture. A named picture keeps its
 * subject where the media library puts it (`pos`), unless the page gives a
 * position of its own for this frame.
 */
export function partnerPhotos(
  named: { media: MediaKey; label: string; pos?: string }[] | undefined,
  partner?: Pick<Journey, 'title' | 'heroMedia' | 'cardMedia' | 'listMedia'> | null,
): PartnerPhoto[] {
  const own = (named ?? [])
    .map((p) => ({ label: p.label, pos: p.pos, m: getMedia(p.media) }))
    .filter((p) => p.m.src)
    .slice(0, 4)
    .map((p) => ({
      src: p.m.src as string,
      alt: p.m.alt ?? p.label,
      label: p.label,
      tone: p.m.tone,
      pos: p.pos ?? p.m.pos,
    }));
  if (own.length > 0 || !partner) return own;
  const lead = getMedia(partner.heroMedia ?? partner.cardMedia ?? partner.listMedia);
  return lead.src
    ? [{ src: lead.src, alt: lead.alt ?? partner.title, tone: lead.tone, pos: lead.pos }]
    : [];
}

const nights = (n: number) => `${n} ${n === 1 ? 'night' : 'nights'}`;

/**
 * A table's cell, kept from breaking where it would read badly on a phone:
 * never after the dash of a range of dates ("May 17–" over "20"), never
 * before the dot or stroke between two figures ("10 days ·" stays together),
 * and never between a number and its word or a month and its day ("9" over
 * "nights", "October" over "2–11"). A cell too wide for its column breaks
 * only after its dot: "10 days ·" over "9 nights".
 */
const unbroken = (cell: string) =>
  cell
    .replace(/([–—-])(?=\d)/g, '$1\u2060')
    .replace(/ ([·●/]) /g, '\u00a0$1 ')
    .replace(/(\d) (?=\p{L})/gu, '$1\u00a0')
    .replace(/(\p{L}) (?=\d)/gu, '$1\u00a0');

/**
 * The frame of each of `n` pictures in the row (jy-mid.css), for
 * `coverSizes`. Wider than a phone, `n` columns of the band less its
 * margins, as tall as clamp(15rem, 24vw, 22rem): 240px up to 1000px wide,
 * 24vw at most beyond. Four to a row are each narrower than they are tall
 * there, so a frame of their height in width, as wide as tall, describes
 * them; two or three are given by their column's width, and their shape
 * where it is narrowest (601px wide) and beyond 1000px. Narrower than that,
 * four stand two by two (from 760px down), 4:3 each; on a phone (from 600px
 * down) the row is swiped sideways, one picture and the edge of the next.
 */
const SWIPED: FrameStep = ['(max-width: 600px)', '76vw', 4 / 3];
function rowFrame(n: number): FrameStep[] {
  if (n >= 4) {
    return [
      SWIPED,
      ['(max-width: 760px)', '47vw', 4 / 3],
      ['(max-width: 1000px)', '240px', 1],
      [null, '24vw', 1],
    ];
  }
  const column = Math.ceil(94 / n);
  return [
    SWIPED,
    ['(max-width: 1000px)', `${column}vw`, (column * 6.01) / 240],
    [null, `${column}vw`, column / 24],
  ];
}

/**
 * The single frame (jy-mid.css: beside the words and as tall as they are from
 * 960px, half the screen's width tall on a tablet, 20rem on a phone): one
 * picture, or the carousel's. A landscape photograph is cut to the frame's
 * height, so it is drawn about one and a half times as wide as the frame is
 * tall, wider than the frame itself on a phone (480px).
 */
const WIDE = '(min-width: 1281px) 54vw, (min-width: 1000px) 46rem, (min-width: 481px) 100vw, 30rem';

export function PartnerBanner({
  id,
  label,
  title,
  tagline,
  text,
  route = [],
  facts = [],
  tables = [],
  notes = [],
  photos,
  layout = 'composition',
  href,
  cta,
}: {
  /** The section's address on the page: "extension", "paired-journey". */
  id: string;
  /** The small label above the title, typed on the page that shows it. */
  label: string;
  title: string;
  tagline?: string;
  /** The connecting copy, paragraph by paragraph. */
  text: string[];
  route?: { place: string; nights: number }[];
  facts?: { label: string; value: string }[];
  tables?: PartnerTable[];
  notes?: string[];
  photos: PartnerPhoto[];
  /** 'carousel': one frame, one picture at a time. Left out, or the other two: the row (see above). */
  layout?: PartnerLayout;
  /** The partner journey's page. */
  href: string;
  cta: string;
}) {
  const more = tables.length > 0 || notes.length > 0;
  /* One picture is a single frame however the journey asks for its pictures:
     a carousel of one has nothing to turn. */
  const carousel = layout === 'carousel' && photos.length > 1;
  /* Two to four pictures stand in one row across the band, under the words
     and over the button; a single frame (one picture, or the carousel)
     stands beside the words, the button under them or under the tables. */
  const row = photos.length > 1 && !carousel;
  /* How the pictures stand, for jy-mid.css: 'row', or one 'frame'. */
  const pics = photos.length === 0 ? undefined : row ? 'row' : 'frame';
  const frame = row ? rowFrame(photos.length) : [];
  /* Where the pictures name every stop, in the route's order, from the first
     picture to the last, each stop stands over its own from a tablet up. */
  const over = route.map((r) => photos.findIndex((p) => p.label && r.place.startsWith(p.label)));
  const named =
    row &&
    over[0] === 0 &&
    over.at(-1) === photos.length - 1 &&
    over.every((at, i) => i === 0 || at > over[i - 1]);
  const button = (
    <div className="xctas">
      <Link className="btn btn-blue" href={href}>
        {cta} <Arrow />
      </Link>
    </div>
  );
  /* The tables and the notes, the width of the band: with the words, above
     the row of pictures; under a single frame, where the button closes them. */
  const details = more && (
    <div className="xmore">
      {tables.length > 0 && (
        <div className="xtables" data-n={tables.length}>
          {tables.map((t) => (
            <table key={t.title} className="xtable">
              <caption>{t.title}</caption>
              <thead>
                <tr>
                  {t.head.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r) => (
                  <tr key={r.join('|')}>
                    {r.map((cell, i) =>
                      i === 0 ? (
                        <th key={`${i}-${cell}`} scope="row">
                          <Tied>{cell}</Tied>
                        </th>
                      ) : (
                        <td key={`${i}-${cell}`}>{unbroken(cell)}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      )}
      {notes.map((n) => (
        <p key={n} className="xnote">
          {n}
        </p>
      ))}
      {!row && button}
    </div>
  );

  return (
    <section
      className="jy ext"
      id={id}
      aria-labelledby={`${id}-h`}
      data-pics={pics}
      data-n={row ? photos.length : undefined}
    >
      <div className="ext-c">
        <div className="xhd">
          <p className="lab">{label}</p>
          <h2 id={`${id}-h`}>
            <Tied>{title}</Tied>
          </h2>
          {tagline && <p className="sub">{tagline}</p>}
        </div>
        <div className="xtx">
          {text.map((p) => (
            <p key={p} className="tx">
              {p}
            </p>
          ))}
        </div>
        {route.length > 0 && (
          <ol
            className="xroute"
            data-n={route.length}
            data-named={named || undefined}
            style={{ '--stops': route.length } as CSSProperties}
          >
            {route.map((r, i) => (
              <li
                key={r.place}
                style={named ? ({ '--at': over[i] + 1 } as CSSProperties) : undefined}
              >
                {/* A word joiner after a hyphen: "Emilia-Romagna" never breaks there. */}
                <b>{r.place.replace(/-/g, '-⁠')}</b>
                <span>{nights(r.nights)}</span>
              </li>
            ))}
          </ol>
        )}
        {facts.length > 0 && (
          <dl className="xfacts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {/* The one button: here beside a single frame; else under the
            tables, or under the row of pictures. */}
        {!more && !row && button}
        {row && details}
      </div>

      {row ? (
        /* The row (`xpics`), a column for each picture (`data-n`, how many
           there are), and the button under it. On a phone the row slides
           sideways, as the Rome extension's does (JourneyAddOn). */
        <div className="xrow">
          <SlideRow className="xrail" label={`${title}, in pictures`}>
            <ul className="xpics" data-n={photos.length}>
              {photos.map((p) => (
                <li key={p.src} style={{ background: p.tone }}>
                  <Image
                    className="fill"
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes={coverSizes(p.src, frame)}
                    style={p.pos ? { objectPosition: p.pos } : undefined}
                  />
                  {p.label && <span className="xpill">{p.label}</span>}
                </li>
              ))}
            </ul>
          </SlideRow>
          {button}
        </div>
      ) : (
        <>
          {photos.length > 0 &&
            (carousel ? (
              <PartnerCarousel photos={photos} sizes={WIDE} label={`Photographs of ${title}`} />
            ) : (
              /* One picture: a single frame (`xone`). */
              <div className="xone" style={{ background: photos[0].tone }}>
                <Image
                  className="fill"
                  src={photos[0].src}
                  alt={photos[0].alt}
                  fill
                  sizes={WIDE}
                  style={photos[0].pos ? { objectPosition: photos[0].pos } : undefined}
                />
                {photos[0].label && <span className="xpill">{photos[0].label}</span>}
              </div>
            ))}
          {details}
        </>
      )}
    </section>
  );
}
