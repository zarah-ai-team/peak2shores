import { Tied } from '@/components/ui/Tied';
import type { WayIntroSection } from '@/lib/data/ways/types';
import { WayCopy, WayPicture, WaySectionFrame, headingId, turn } from './parts';
import type { FrameStep } from './sizes';

/**
 * The photograph's frame on screen (kit.css): 4:5, the narrower of the two
 * columns, at most 28rem; on a phone, under the words, at most 24rem.
 */
const FRAME: FrameStep[] = [
  ['(min-width: 900px)', '448px', 4 / 5],
  ['(min-width: 700px)', '37vw', 4 / 5],
  ['(min-width: 424px)', '384px', 4 / 5],
  [null, '92vw', 4 / 5],
];

/** A wide photograph under the words (`wide`, kit.css): the page's width, 16:9; on a phone 4:3. */
const WIDE: FrameStep[] = [
  ['(min-width: 1410px)', '1312px', 16 / 9],
  ['(min-width: 641px)', '94vw', 16 / 9],
  [null, '92vw', 4 / 3],
];

/**
 * The introduction under the opening: a label, a headline and a few
 * paragraphs. Without a photograph the headline stands on the left and the
 * paragraphs on the right; with one, the words stand beside it, or over it
 * where it is a wide one (`wide`).
 */
export function WayIntro({ section, n }: { section: WayIntroSection; n: number }) {
  const id = headingId(n);
  const head = (
    <>
      <p className="lab wk-r" style={turn(0)}>
        {section.label}
      </p>
      <h2 id={id} className="wk-r" style={turn(1)}>
        <Tied>{section.title}</Tied>
      </h2>
    </>
  );
  return (
    <WaySectionFrame kind="intro" tone={section.tone} id={section.id} labelledBy={id}>
      {section.photo && !section.wide ? (
        <div className={`wk-intro-pic ${section.flip ? 'wk-flip' : ''}`}>
          <div className="wk-intro-copy">
            {head}
            <WayCopy body={section.body} from={2} />
          </div>
          <WayPicture photo={section.photo} frame={FRAME} className="wk-intro-ph wk-r" />
        </div>
      ) : (
        <div className="wk-intro-words">
          <div className="wk-intro-head">{head}</div>
          <div className="wk-intro-copy">
            <WayCopy body={section.body} from={2} />
          </div>
        </div>
      )}
      {section.photo && section.wide && (
        <WayPicture photo={section.photo} frame={WIDE} className="wk-intro-wide wk-r" />
      )}
    </WaySectionFrame>
  );
}
