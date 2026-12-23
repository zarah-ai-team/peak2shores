import Link from 'next/link';
import { Tied } from '@/components/ui/Tied';
import { featuresOf } from '@/lib/data/ways/features';
import type { WayFeaturesSection } from '@/lib/data/ways/types';
import { WayHead, WayPicture, WaySectionFrame, headingId, turn } from './parts';
import type { FrameStep } from './sizes';

/**
 * The photograph's frame on screen (kit.css), by the number of cards: three
 * side by side, 3:2; two, 16:9; one, across seven twelfths of the page and
 * as tall as its words or clamp(20rem, 34vw, 32rem), so 7:5 or wider from
 * 1100px wide, 7:6 or wider from 1024px where the type is set a little
 * smaller (a mouse, globals.css), and as narrow as 4:5 at 900px; under 900px
 * wide (two: 700px) one under another, 16:9, and 4:3 on a phone.
 */
const PHONE: FrameStep = ['(max-width: 640px)', '100vw', 4 / 3];
const FRAMES: Record<1 | 2 | 3, FrameStep[]> = {
  1: [
    PHONE,
    ['(min-width: 1100px)', '770px', 7 / 5],
    ['(min-width: 1024px) and (pointer: fine)', '55vw', 7 / 6],
    ['(min-width: 900px)', '55vw', 4 / 5],
    [null, '100vw', 16 / 9],
  ],
  2: [
    PHONE,
    ['(min-width: 1100px)', '700px', 16 / 9],
    ['(min-width: 700px)', '50vw', 16 / 9],
    [null, '100vw', 16 / 9],
  ],
  3: [
    PHONE,
    ['(min-width: 1100px)', '430px', 3 / 2],
    ['(min-width: 900px)', '33vw', 3 / 2],
    [null, '100vw', 16 / 9],
  ],
};

/**
 * Featured items: larger cards, each a wide photograph over a small caps
 * line, a title, a subtitle, a paragraph or two and a button. One card runs
 * across the page with its words beside the photograph; two or three stand
 * side by side, or, with `layout: 'rows'`, any number run across the page one
 * under another, the photograph's side alternating (kit.css). The items are
 * kept once (features.ts) and listed here by id, so the same one can stand on
 * two pages. With no item to show, the section is not drawn at all.
 */
export function WayFeatures({ section, n }: { section: WayFeaturesSection; n: number }) {
  const found = featuresOf(section.items);
  const features = section.layout === 'rows' ? found : found.slice(0, 3);
  if (!features.length) return null;
  /** How many stand side by side: in rows each has the page's width to itself. */
  const across = section.layout === 'rows' ? 1 : (features.length as 1 | 2 | 3);
  const id = headingId(n);
  return (
    <WaySectionFrame kind="features" tone={section.tone} id={section.id} labelledBy={id}>
      <WayHead id={id} label={section.label} title={section.title} body={section.body} />
      <ul className={`wk-feat-list wk-f${across}`}>
        {features.map((feature, i) => (
          <li key={feature.id} className="wk-r" style={turn(i + 2)}>
            {/* A white card on any ground: `data-tone` keeps its focus ring dark.
                `data-request-*`: its button opens the request pop-up with the
                voyage and its date (the client's list of 21 December 2026,
                B1; components/request/RequestHost). */}
            <article
              // Another page links to the item itself (#andrea-bocelli-tuscany).
              id={feature.id}
              className="wk-feat"
              data-tone="light"
              aria-labelledby={`${id}-${feature.id}`}
              data-request-topic={feature.title}
              data-request-date={feature.kicker}
            >
              <WayPicture photo={feature.photo} frame={FRAMES[across]} />
              <div className="wk-feat-txt">
                {feature.kicker && <p className="k">{feature.kicker}</p>}
                <h3 id={`${id}-${feature.id}`}>
                  <Tied>{feature.title}</Tied>
                </h3>
                {feature.subtitle && <p className="s">{feature.subtitle}</p>}
                {feature.body.map((paragraph, j) => (
                  <p key={j} className="f">
                    {paragraph}
                  </p>
                ))}
                {(feature.button || feature.link) && (
                  <p className="wk-go" data-fab-clear>
                    {feature.button && (
                      <Link className="btn btn-ink" href={feature.button.href}>
                        {feature.button.label}
                      </Link>
                    )}
                    {feature.link && (
                      <Link className="tlink" href={feature.link.href}>
                        {feature.link.label}
                      </Link>
                    )}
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
