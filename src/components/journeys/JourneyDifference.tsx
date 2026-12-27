import { DIFFERENCE_CLOSING, DIFFERENCE_TITLE, differencePoints } from '@/lib/journeyDifference';
import type { JourneyFlyer } from '@/lib/journeys';
import type { MediaKey } from '@/lib/media';
import { DifferenceIcon } from './DifferenceIcon';
import { DifferencePath } from './DifferencePath';
import './difference.css';

/**
 * "The Peaks2Shores Difference" on a journey's page (`flyer.difference`), the
 * same design on every journey, arranged as the client's page structure of
 * December 2026 has it (the round of 17 December): the label, the headline
 * and the journey's introduction on top; under them the six points as a grid,
 * three across and two down on a laptop (01 to 03 in the first row, 04 to 06
 * in the second), two across on a tablet, one under another on a phone, each
 * with its drawing in a round brand-blue disc, its number, its title and its
 * words; then the closing quote, set apart on the light blue. There is no
 * photograph in the section any more.
 *
 * The first three points are the journey's own (`items`). The last three and
 * the closing quote are the same on every journey, word for word: both are
 * held once, in lib/journeyDifference.ts, and a journey's own `shared` or
 * `closing` is not read, so no journey can drift from them. A journey for
 * which Marc writes all six points shows those six alone (China Reimagined),
 * and closes on the same quote. The introduction is the journey's own
 * (`intro`). Copy is the client's; nothing here adds to it.
 *
 * `media` was the photograph beside the points; the page may still pass it,
 * and it is no longer shown.
 */
export function JyDifference({
  difference,
}: {
  difference: NonNullable<JourneyFlyer['difference']>;
  media?: MediaKey;
}) {
  const points = differencePoints(difference);
  if (points.length === 0) return null;
  const total = String(points.length).padStart(2, '0');

  return (
    <section className="jy jdf" id="difference" aria-labelledby="jdf-h">
      <div className="jdf-in">
        <div className="jdf-head">
          <p className="lab">Why this journey</p>
          <h2 id="jdf-h">{difference.title ?? DIFFERENCE_TITLE}</h2>
          {difference.intro && <p className="jdf-intro">{difference.intro}</p>}
        </div>
        <DifferencePath>
          {points.map((point, i) => (
            <li key={point.title}>
              <span className="jdf-node" aria-hidden>
                <DifferenceIcon name={point.icon} />
              </span>
              <div className="jdf-txt">
                <span className="no" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                  <span> / {total}</span>
                </span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            </li>
          ))}
        </DifferencePath>
      </div>
      <blockquote className="jdf-close">
        <span className="mark" aria-hidden>
          “
        </span>
        <p>{DIFFERENCE_CLOSING}</p>
      </blockquote>
    </section>
  );
}
