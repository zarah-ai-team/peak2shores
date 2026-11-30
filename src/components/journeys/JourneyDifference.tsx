import type { JourneyFlyer } from '@/lib/journeys';
import './difference.css';

/** The section's title where the journey gives none. */
export const DIFFERENCE_TITLE = 'The Peaks2Shores Difference';

/**
 * "The Peaks2Shores Difference" on a journey's page (`flyer.difference`): the
 * label, title and intro on the left, the points as a calm ruled grid on the
 * right, each with its serif numeral, short title and words, as the Journeys
 * page sets "The details that make the difference" (DetailsDifference). Its
 * closing line stands apart under the grid, in the serif's italic. Copy is
 * Marc's own; nothing here adds to it.
 */
export function JyDifference({
  difference,
}: {
  difference: NonNullable<JourneyFlyer['difference']>;
}) {
  const { items } = difference;
  if (items.length === 0) return null;
  // Three across where the points make rows of three, else two.
  const cols = items.length % 3 === 0 || items.length > 6 ? 3 : 2;

  return (
    <section className="jy jdf" id="difference" aria-labelledby="jdf-h">
      <div className="jdf-head">
        <p className="lab">Why this journey</p>
        <h2 id="jdf-h">{difference.title ?? DIFFERENCE_TITLE}</h2>
        {difference.intro && <p className="jdf-intro">{difference.intro}</p>}
      </div>
      <div className="jdf-main">
        <ol className="jdf-grid" data-cols={cols} data-n={items.length}>
          {items.map((item, i) => (
            <li key={item.title}>
              <span className="no" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        {difference.closing && <p className="jdf-close">{difference.closing}</p>}
      </div>
    </section>
  );
}
