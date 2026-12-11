import Link from 'next/link';
import type { WaySplitSection } from '@/lib/data/ways/types';
import { WayCopy, WayPicture, WaySectionFrame, buttonOn, headingId, turn } from './parts';
import type { FrameStep } from './sizes';

/*
 * The frames on screen (kit.css), at each screen width: their width and
 * their shape. `between`: a side is a third of the row less the words'
 * share, 3:4, under 940px wide one of two 4:5 frames side by side within
 * 40rem; two photographs on the right share one side's frame, one above the
 * other, each about 3:2 (8:5 under 940px). `beside`: one photograph, 4:5, up
 * to 34rem (26rem from 940px down, 24rem on a phone); two, 4:5, the first
 * the larger, under 940px within 40rem.
 */
const SIDE: FrameStep[] = [
  ['(min-width: 1100px)', '400px', 3 / 4],
  ['(min-width: 940px)', '28vw', 3 / 4],
  ['(min-width: 700px)', '320px', 4 / 5],
  [null, '50vw', 4 / 5],
];
const PAIR: FrameStep[] = [
  ['(min-width: 1100px)', '400px', 3 / 2],
  ['(min-width: 940px)', '28vw', 3 / 2],
  ['(min-width: 700px)', '320px', 8 / 5],
  [null, '50vw', 8 / 5],
];
const ONE: FrameStep[] = [
  ['(min-width: 940px)', '560px', 4 / 5],
  ['(min-width: 700px)', '38vw', 4 / 5],
  ['(min-width: 424px)', '384px', 4 / 5],
  [null, '92vw', 4 / 5],
];
const FIRST: FrameStep[] = [
  ['(min-width: 1100px)', '420px', 4 / 5],
  ['(min-width: 940px)', '29vw', 4 / 5],
  ['(min-width: 687px)', '350px', 4 / 5],
  [null, '52vw', 4 / 5],
];
const SECOND: FrameStep[] = [
  ['(min-width: 1100px)', '310px', 4 / 5],
  ['(min-width: 940px)', '23vw', 4 / 5],
  ['(min-width: 687px)', '280px', 4 / 5],
  [null, '42vw', 4 / 5],
];

/**
 * Words beside photographs. `beside`: the words on one side, one or two
 * upright photographs on the other (the first the larger, the second a
 * smaller frame beside it), the sides swapped by `flip`. `between`: the words
 * in the middle, an upright photograph on the left and one or two on the
 * right. Every photograph stands in a frame of its own; none overlaps.
 */
export function WaySplit({ section, n }: { section: WaySplitSection; n: number }) {
  const id = headingId(n);
  // With one photograph there is nothing for the far side: the words stand beside it.
  const between = section.layout === 'between' && section.photos.length > 1;
  const copy = (
    <div className="wk-split-copy">
      <p className="lab wk-r" style={turn(0)}>
        {section.label}
      </p>
      <h2 id={id} className="wk-r" style={turn(1)}>
        {section.title}
      </h2>
      <WayCopy body={section.body} from={2} />
      {section.points && section.points.length > 0 && (
        <ul className="wk-points">
          {section.points.map((point, i) => (
            <li key={point} className="wk-r" style={turn(i + 3)}>
              {point}
            </li>
          ))}
        </ul>
      )}
      {section.button && (
        <p className="wk-go wk-r" style={turn(5)} data-fab-clear>
          <Link className={buttonOn(section.tone)} href={section.button.href}>
            {section.button.label}
          </Link>
        </p>
      )}
    </div>
  );

  if (between) {
    const [first, ...rest] = section.photos;
    const right = rest.slice(0, 2);
    return (
      <WaySectionFrame kind="split" tone={section.tone} id={section.id} labelledBy={id}>
        <div className="wk-between">
          <div className="wk-side wk-left">
            {first && <WayPicture photo={first} frame={SIDE} className="wk-r" />}
          </div>
          {copy}
          <div className={`wk-side wk-right wk-k${right.length}`}>
            {right.map((photo) => (
              <WayPicture
                key={photo.src}
                photo={photo}
                frame={right.length > 1 ? PAIR : SIDE}
                className="wk-r"
              />
            ))}
          </div>
        </div>
      </WaySectionFrame>
    );
  }

  const photos = section.photos.slice(0, 2);
  return (
    <WaySectionFrame kind="split" tone={section.tone} id={section.id} labelledBy={id}>
      <div
        className={`wk-beside ${section.flip ? 'wk-flip' : ''} ${photos.length === 1 ? 'wk-one' : ''}`}
      >
        {copy}
        <div className={`wk-split-pics wk-n${photos.length}`}>
          {photos.map((photo, i) => (
            <WayPicture
              key={photo.src}
              photo={photo}
              frame={photos.length === 1 ? ONE : i === 0 ? FIRST : SECOND}
              className="wk-r"
            />
          ))}
        </div>
      </div>
    </WaySectionFrame>
  );
}
