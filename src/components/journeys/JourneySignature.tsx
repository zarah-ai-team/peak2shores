import Image from 'next/image';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import { PillarSymbol, pillarName } from '@/components/ui/PillarSymbol';
import { SlideRow } from '@/components/ui/SlideRow';
import { Tied } from '@/components/ui/Tied';
import { signatureId } from '@/lib/content';
import type { JourneyFlyer } from '@/lib/journeys';
import { getMedia } from '@/lib/media';
import './signature.css';

/** A phone held sideways (signature.css): two cards across the short screen. */
const SIDEWAYS = '(orientation: landscape) and (max-height: 500px) and (max-width: 1100px)';

/**
 * Each photograph's frame, by how many experiences share the section, at
 * each screen width (signature.css): its width and its shape. Three stand
 * three across, upright 4:5. Four stand two by two, 3:2 (four across, 4:5,
 * on a very wide screen), and are 4:5 below 1100px (1:1 on a tablet held
 * sideways, 3:2 on a phone held sideways). On a phone each takes most of the
 * screen in a row swiped sideways. A photograph wider in shape than its frame
 * is drawn wider than the frame, and `coverSizes` asks for that width, so a
 * wide photograph in an upright frame stays sharp and an upright one is not
 * sent a file twice as wide as it is drawn. Square pictures (`square`) are
 * shown whole where four would stand upright, on a phone in a slightly wider
 * card.
 */
const framesFor = (n: number, square = false): FrameStep[] =>
  n === 3
    ? [
        [SIDEWAYS, '44vw', 4 / 5],
        ['(max-width: 760px)', '82vw', 4 / 5],
        ['(max-width: 900px)', '44vw', 4 / 5],
        [null, '30vw', 4 / 5],
      ]
    : n === 4
      ? [
          [SIDEWAYS, '44vw', 3 / 2],
          ['(max-width: 600px)', '82vw', square ? 1 : 4 / 5],
          ['(max-width: 1100px) and (orientation: portrait)', '45vw', square ? 1 : 4 / 5],
          ['(max-width: 1100px)', '45vw', 1],
          ['(max-width: 1599px)', '46vw', 3 / 2],
          [null, '23vw', square ? 1 : 4 / 5],
        ]
      : n === 2
        ? [
            [SIDEWAYS, '44vw', 3 / 2],
            ['(max-width: 600px)', '82vw', 3 / 2],
            ['(max-width: 1599px)', '46vw', 3 / 2],
            [null, '23vw', 3 / 2],
          ]
        : n === 1
          ? [
              ['(max-width: 600px)', '100vw', 3 / 2],
              [null, '704px', 3 / 2],
            ]
          : [
              [SIDEWAYS, '44vw', 4 / 3],
              ['(max-width: 760px)', '82vw', 4 / 3],
              ['(max-width: 1100px)', '46vw', 4 / 3],
              [null, '30vw', 4 / 3],
            ];

/**
 * A journey's Signature Experiences: three or four chosen experiences that
 * define it, each a large photograph with its number, title and a short
 * description (the client's review of 9 December 2026: one design on every
 * journey, fewer experiences, larger pictures). After the overview. Three
 * stand three across; four stand two by two, never three and one; on a phone
 * a row swiped sideways. An experience tagged with one of the four pillars
 * (Taste, Connect, Discover, Adventure) carries its symbol and name beside
 * its number. An experience whose photograph is missing keeps its place, on
 * the slot's own colour, and says so in development. `signature.note` is one
 * small line under them all, about their pictures (China Reimagined's are
 * illustrations, and the line says so).
 */
export function JySignature({ signature }: { signature: NonNullable<JourneyFlyer['signature']> }) {
  const items = signature.items.map((x) => ({ ...x, m: getMedia(x.media) }));
  if (items.length === 0) return null;
  const dev = process.env.NODE_ENV !== 'production';
  const frames = framesFor(items.length, signature.square);

  return (
    <section
      className="jy sig"
      id="signature"
      aria-labelledby="sig-h"
      data-n={items.length}
      data-square={signature.square ? '' : undefined}
    >
      <div className="sig-head">
        <p className="lab">Peaks2Shores signature</p>
        <h2 id="sig-h">Signature Experiences</h2>
        {signature.intro && <p className="sig-intro">{signature.intro}</p>}
      </div>
      {/* On a phone the row slides sideways. */}
      <SlideRow className="sig-rail" label="Signature Experiences">
        <ol className="sig-row">
          {items.map((x, i) => {
            if (!x.m.src && dev)
              console.error(
                `[peaks2shores] Signature Experiences: no photograph for "${x.title}" (media key "${x.media}").`,
              );
            return (
              <li key={x.title} className="sig-card">
                {/* Where a link to this experience comes to rest (the
                    Experiences page), a little above its photograph. */}
                <span id={signatureId(x.title)} className="sig-mark" aria-hidden />
                <span className="ph" style={{ background: x.m.tone }}>
                  {x.m.src ? (
                    <Image
                      src={x.m.src}
                      alt={x.m.alt ?? ''}
                      fill
                      sizes={coverSizes(x.m.src, frames)}
                      style={x.m.pos ? { objectPosition: x.m.pos } : undefined}
                    />
                  ) : (
                    dev && <span className="sig-missing">Missing photograph: {x.media}</span>
                  )}
                </span>
                <span className="sig-meta">
                  <span className="n" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {x.pillar && (
                    <span className="sig-pillar">
                      <PillarSymbol pillar={x.pillar} size="100%" />
                      {pillarName(x.pillar)}
                    </span>
                  )}
                </span>
                <h3>
                  <Tied>{x.title}</Tied>
                </h3>
                <p>{x.text}</p>
              </li>
            );
          })}
        </ol>
      </SlideRow>
      {signature.note && <p className="sig-note">{signature.note}</p>}
    </section>
  );
}
