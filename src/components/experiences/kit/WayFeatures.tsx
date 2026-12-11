import Link from 'next/link';
import { featuresOf } from '@/lib/data/ways/features';
import type { WayFeaturesSection } from '@/lib/data/ways/types';
import { WayHead, WayPicture, WaySectionFrame, headingId, turn } from './parts';
import type { FrameStep } from './sizes';

/**
 * The photograph's frame on screen (kit.css), by the number of cards: three
 * side by side, 3:2; two, 16:9; one, across seven twelfths of the page and
 * as tall as its words or clamp(20rem, 34vw, 32rem), so 7:5 or wider from
 * 1100px wide, 7:6 or wider from 1024px where the type is set a little
 * smaller (a mouse, globals.css), and as narrow as 4:5 at 900px (measured on
 * Sports & Events); under 900px wide (two: 700px) one under another, 16:9.
 */
const FRAMES: Record<1 | 2 | 3, FrameStep[]> = {
  1: [
    ['(min-width: 1100px)', '770px', 7 / 5],
    ['(min-width: 1024px) and (pointer: fine)', '55vw', 7 / 6],
    ['(min-width: 900px)', '55vw', 4 / 5],
    [null, '100vw', 16 / 9],
  ],
  2: [
    ['(min-width: 1100px)', '700px', 16 / 9],
    ['(min-width: 700px)', '50vw', 16 / 9],
    [null, '100vw', 16 / 9],
  ],
  3: [
    ['(min-width: 1100px)', '430px', 3 / 2],
    ['(min-width: 900px)', '33vw', 3 / 2],
    [null, '100vw', 16 / 9],
  ],
};

/**
 * Featured items: larger cards, each a wide photograph over a small caps
 * line, a title, a subtitle, a paragraph or two and a button. One card runs
 * across the page with its words beside the photograph; two or three stand
 * side by side. The items are kept once (features.ts) and listed here by id,
 * so the same one can stand on two pages. With no item to show, the section
 * is not drawn at all.
 */
export function WayFeatures({
  section,
  n,
}: {
  section: Omit<WayFeaturesSection, 'kind'>;
  /** The section's place on the page, or a name of its own on a first-template page. */
  n: number | string;
}) {
  const features = featuresOf(section.items).slice(0, 3);
  if (!features.length) return null;
  const id = typeof n === 'number' ? headingId(n) : `wk-${n}-title`;
  return (
    <WaySectionFrame kind="features" tone={section.tone} id={section.id} labelledBy={id}>
      <WayHead id={id} label={section.label} title={section.title} body={section.body} />
      <ul className={`wk-feat-list wk-f${features.length}`}>
        {features.map((feature, i) => (
          <li key={feature.id} className="wk-r" style={turn(i + 2)}>
            {/* A white card on any ground: `data-tone` keeps its focus ring dark. */}
            <article className="wk-feat" data-tone="light" aria-labelledby={`${id}-${feature.id}`}>
              <WayPicture photo={feature.photo} frame={FRAMES[features.length as 1 | 2 | 3]} />
              <div className="wk-feat-txt">
                {feature.kicker && <p className="k">{feature.kicker}</p>}
                <h3 id={`${id}-${feature.id}`}>{feature.title}</h3>
                {feature.subtitle && <p className="s">{feature.subtitle}</p>}
                {feature.body.map((paragraph, j) => (
                  <p key={j} className="f">
                    {paragraph}
                  </p>
                ))}
                {feature.button && (
                  <p className="wk-go" data-fab-clear>
                    <Link className="btn btn-ink" href={feature.button.href}>
                      {feature.button.label}
                    </Link>
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </WaySectionFrame>
  );
}
