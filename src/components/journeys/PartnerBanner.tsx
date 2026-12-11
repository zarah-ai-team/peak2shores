import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/ui/Button';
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
 * The pictures are set one of three ways (`layout`, from the journey's
 * `photosLayout`). 'composition', the default, is the composition the client
 * asked to keep ("Retain the existing three destination images", "Retain the
 * existing four-image composition"): one picture a single frame, two side by
 * side, three or four as one tall picture with the others stacked beside
 * it. 'tiles' sets them as equal, separate pictures. 'carousel' shows one at
 * a time in a frame the size of the composition (PartnerCarousel: "a small
 * image carousel", his words for the Southern Italy section of The Soul of
 * Sicily). One picture alone is a single frame in every layout.
 *
 * What belongs to the partner journey is read from its own record, so it
 * never differs from that journey's card and page: its title and its card's
 * tagline (`partnerTitle`, `partnerTagline`), its days, its stays and its
 * lead picture. Only the connecting copy is typed on the page that shows it.
 */

export type PartnerPhoto = { src: string; alt: string; label?: string; tone: string; pos?: string };
export type PartnerTable = { title: string; head: string[]; rows: string[][] };
/** How a partner section sets its pictures (`photosLayout` in the journey's data). */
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
 * How wide a tile's picture is drawn, by how many the group holds
 * (jy-mid.css): the group is the banner's right half on a laptop and the
 * width of the page below 1101px.
 */
const tileSizes = (count: number) =>
  count === 1
    ? '(min-width: 1101px) 50vw, 100vw'
    : count === 2
      ? '(min-width: 1101px) 25vw, 50vw'
      : count === 3
        ? '(min-width: 1101px) 17vw, 33vw'
        : '(min-width: 1101px) 25vw, (min-width: 601px) 25vw, 50vw';

/**
 * A frame as tall as the composition (jy-mid.css: 36vw on a laptop, 20rem
 * on a phone): the single picture, the carousel's, each of two, and the
 * tall first of three or four. A landscape photograph is cut to the frame's
 * height, so it is drawn about one and a half times as wide as the frame is
 * tall, wider than the frame itself (480px on a phone).
 */
const TALL = '(min-width: 1101px) 54vw, (min-width: 601px) 65vw, 30rem';
/** The same frame the width of the page on a tablet: one picture, or the carousel. */
const WIDE = '(min-width: 1101px) 54vw, (min-width: 481px) 100vw, 30rem';
/** The pictures stacked beside the tall one: two of them, or three. */
const stackedSizes = (count: number) =>
  count === 3
    ? '(min-width: 1101px) 27vw, (min-width: 601px) 42vw, 60vw'
    : '(min-width: 1101px) 22vw, 42vw';

/** A composition's picture `i` of `count`. */
const compositionSizes = (count: number, i: number) =>
  count === 1 ? WIDE : count === 2 || i === 0 ? TALL : stackedSizes(count);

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
  /** How the pictures are set (see above). Left out: the composition. */
  layout?: PartnerLayout;
  /** The partner journey's page. */
  href: string;
  cta: string;
}) {
  const more = tables.length > 0 || notes.length > 0;
  /* One picture is a single frame however the journey asks for its pictures:
     a carousel of one has nothing to turn. */
  const carousel = layout === 'carousel' && photos.length > 1;
  const tiles = layout === 'tiles';
  const button = (
    <div className="xctas">
      <Link className="btn btn-blue" href={href}>
        {cta} <Arrow />
      </Link>
    </div>
  );

  return (
    <section className="jy ext" id={id} aria-labelledby={`${id}-h`}>
      <div className="ext-c">
        <p className="lab">{label}</p>
        <h2 id={`${id}-h`}>{title}</h2>
        {tagline && <p className="sub">{tagline}</p>}
        <div className="xtx">
          {text.map((p) => (
            <p key={p} className="tx">
              {p}
            </p>
          ))}
        </div>
        {route.length > 0 && (
          <ol className="xroute" data-n={route.length}>
            {route.map((r) => (
              <li key={r.place}>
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
        {/* The one button: here, or under the tables where the section has them. */}
        {!more && button}
      </div>

      {photos.length > 0 &&
        (carousel ? (
          <PartnerCarousel photos={photos} sizes={WIDE} label={`Photographs of ${title}`} />
        ) : (
          /* The composition (`xcomp`) or the equal tiles (`xpics`); `data-n`
             is how many pictures there are. */
          <ul className={tiles ? 'xpics' : 'xcomp'} data-n={photos.length}>
            {photos.map((p, i) => (
              <li key={p.src} style={{ background: p.tone }}>
                <Image
                  className="fill"
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={tiles ? tileSizes(photos.length) : compositionSizes(photos.length, i)}
                  style={p.pos ? { objectPosition: p.pos } : undefined}
                />
                {p.label && <span className="xpill">{p.label}</span>}
              </li>
            ))}
          </ul>
        ))}

      {more && (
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
                    {t.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={`${i}-${cell}`} scope="row">
                              {cell}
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
          {button}
        </div>
      )}
    </section>
  );
}
