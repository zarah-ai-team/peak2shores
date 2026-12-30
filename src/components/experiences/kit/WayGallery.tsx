import Link from 'next/link';
import type { WayGalleryItem, WayGallerySection } from '@/lib/data/ways/types';
import { WayRail } from './WayRail';
import { WayShots } from './WayShots';
import { WayHead, WayPicture, WaySectionFrame, buttonOn, headingId, turn } from './parts';
import { coverSizes, frameOf, type FrameStep, type FrameWidth } from './sizes';

/** A frame's width on screen at each screen width, widest screens first. */
type Widths = readonly (readonly [media: string | null, width: FrameWidth])[];

/** Each layout's frame width on screen (kit.css), at each screen width. */
const WIDTHS: Record<WayGallerySection['layout'], Widths> = {
  two: [
    ['(min-width: 1100px)', '640px'],
    ['(min-width: 641px)', '50vw'],
    [null, '100vw'],
  ],
  three: [
    ['(min-width: 1100px)', '430px'],
    ['(min-width: 641px)', '33vw'],
    [null, '80vw'],
  ],
  four: [
    ['(min-width: 1100px)', '320px'],
    ['(min-width: 700px)', '25vw'],
    ['(min-width: 641px)', '50vw'],
    [null, '80vw'],
  ],
  grid: [
    ['(min-width: 1100px)', '430px'],
    ['(min-width: 900px)', '33vw'],
    ['(min-width: 641px)', '50vw'],
    [null, '80vw'],
  ],
  // Four across the page, 315px each at most; three from 740px on; 240px each under that.
  rail: [
    ['(min-width: 1260px)', '315px'],
    ['(min-width: 1000px)', '25vw'],
    ['(min-width: 740px)', '31vw'],
    ['(min-width: 641px)', '240px'],
    [null, '80vw'],
  ],
};

/**
 * A rail with larger cards (`large`, kit.css): two across the page, 650px
 * each at most; 384px each on a small tablet; most of a phone's screen.
 */
const RAIL_LARGE: Widths = [
  ['(min-width: 1410px)', '650px'],
  ['(min-width: 740px)', '47vw'],
  ['(min-width: 641px)', '384px'],
  [null, '86vw'],
];

/** The frames' shapes, width over height. */
const SHAPES = { upright: 4 / 5, landscape: 3 / 2, square: 1 };
/** On a phone a landscape frame stands a little taller (kit.css). */
const PHONE_SHAPES = { ...SHAPES, landscape: 4 / 3 };
/** Four squares on a phone: one across the page, two side by side, one across (kit.css). */
const PHONE_FOUR: readonly FrameStep[] = [
  [null, '92vw', 4 / 3],
  [null, '45vw', 1],
  [null, '45vw', 1],
  [null, '92vw', 4 / 3],
];
/** Or all of one size, two to a row (`even`). */
const PHONE_EVEN: FrameStep = [null, '45vw', 1];

/**
 * Photographs side by side in frames of one shape, each with or without a
 * caption (a small caps line, a title, a subtitle, a paragraph or two, a
 * link): two to a row, a row of three or four, a grid of three to a row, or a
 * rail that scrolls sideways. On a phone every row but the pairs is swiped
 * sideways, one card and the edge of the next; only four squares, which have
 * no words, stand all in sight, as the journey pages' photographs do. Under
 * them, where the section has them, a closing line and one button. No frame
 * overlaps another and no words stand on a photograph.
 */
export function WayGallery({ section, n }: { section: WayGallerySection; n: number }) {
  const id = headingId(n);
  const { layout } = section;
  const shape = section.shape ?? (layout === 'two' || layout === 'grid' ? 'landscape' : 'upright');
  // Always a sideways row (`rail`), or one on a phone alone (kit.css).
  const scrolls = layout !== 'two';
  const large = layout === 'rail' && section.large === true;
  const widths = large ? RAIL_LARGE : WIDTHS[layout];
  const wide = frameOf(SHAPES[shape], widths.slice(0, -1));
  const frame = [...wide, ...frameOf(PHONE_SHAPES[shape], widths.slice(-1))];
  const squares = layout === 'four' && shape === 'square';
  const marks = `${section.even ? ' wk-even' : ''}${large ? ' wk-g-large' : ''}`;
  const listClass = `wk-gal-list wk-g-${layout} wk-s-${shape}${marks}`;
  const cards = section.items.map((item, i) => (
    <li key={item.photo.src} className="wk-r" style={turn(i + 2)}>
      <Card
        item={item}
        frame={squares ? [...wide, section.even ? PHONE_EVEN : PHONE_FOUR[i % 4]] : frame}
        inRail={scrolls}
      />
    </li>
  ));

  return (
    <WaySectionFrame kind="gal" tone={section.tone} id={section.id} labelledBy={id}>
      <WayHead id={id} label={section.label} title={section.title} body={section.body} />
      {scrolls ? (
        <WayRail className={listClass} label={section.title}>
          {cards}
        </WayRail>
      ) : (
        <ul className={listClass}>{cards}</ul>
      )}
      {(section.closing || section.button) && (
        // `data-request-topic`: its button opens the request pop-up with what
        // the section is about (components/request/RequestHost).
        <div className="wk-foot" data-request-topic={section.topic}>
          {section.closing && <p className="wk-closing wk-r">{section.closing}</p>}
          {section.button && (
            // `data-fab-clear`: "Connect with our team" steps aside for it.
            <p className="wk-go wk-r" data-fab-clear>
              <Link className={buttonOn(section.tone)} href={section.button.href}>
                {section.button.label}
              </Link>
            </p>
          )}
        </div>
      )}
    </WaySectionFrame>
  );
}

function Card({
  item,
  frame,
  inRail,
}: {
  item: WayGalleryItem;
  frame: readonly FrameStep[];
  inRail: boolean;
}) {
  const text = item.text === undefined ? [] : Array.isArray(item.text) ? item.text : [item.text];
  const photos = [item.photo, ...(item.more ?? [])];
  const captioned = Boolean(item.kicker || item.title || item.subtitle || text.length || item.link);
  // A card that leads somewhere as a whole: its title is the link, and the
  // link's area covers the photograph too (kit.css), so the two are one
  // link, named by the title.
  const href = item.title && !item.link ? item.href : undefined;
  return (
    <figure className={href ? 'wk-card wk-card-link' : 'wk-card'}>
      {photos.length > 1 ? (
        <WayShots
          photos={photos}
          label={item.kicker ?? item.title}
          sizes={photos.map((photo) => coverSizes(photo.src, frame))}
          swipe={!inRail}
        />
      ) : (
        <WayPicture photo={item.photo} frame={frame} />
      )}
      {captioned && (
        <figcaption>
          {item.kicker && <span className="k">{item.kicker}</span>}
          {item.title && (
            <h3>
              {href ? (
                <Link className="wk-card-a" href={href}>
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
          )}
          {item.subtitle && <p className="s">{item.subtitle}</p>}
          {text.map((paragraph, i) => (
            <p key={i} className="f">
              {paragraph}
            </p>
          ))}
          {item.link && (
            <p className="wk-card-go">
              <Link className="tlink" href={item.link.href}>
                {item.link.label}
              </Link>
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
