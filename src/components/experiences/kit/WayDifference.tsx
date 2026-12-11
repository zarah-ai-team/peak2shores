import type { WayDifferenceSection } from '@/lib/data/ways/types';
import { WayIcon } from './WayIcon';
import { WayHead, WaySectionFrame, headingId, turn } from './parts';

/**
 * "The Peaks2Shores Difference": the features of a way, each a line drawing,
 * a title and a line. Three to a row, centred, or two to a row with the
 * drawing beside the words where the lines run longer (`columns: 2`).
 */
export function WayDifference({ section, n }: { section: WayDifferenceSection; n: number }) {
  const id = headingId(n);
  return (
    <WaySectionFrame kind="diff" tone={section.tone} id={section.id} labelledBy={id}>
      <WayHead id={id} label={section.label} title={section.title} body={section.body} center />
      <ul className={`wk-diff-list wk-diff-${section.columns ?? 3}`}>
        {section.items.map((item, i) => (
          <li key={item.title} className="wk-r" style={turn(i + 2)}>
            <WayIcon name={item.icon} className="wk-diff-ic" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </WaySectionFrame>
  );
}
