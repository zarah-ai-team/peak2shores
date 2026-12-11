import Image from 'next/image';
import { DIFFERENCE_CLOSING, DIFFERENCE_TITLE, differencePoints } from '@/lib/journeyDifference';
import type { JourneyFlyer } from '@/lib/journeys';
import { getMedia, type MediaKey } from '@/lib/media';
import { DifferenceIcon } from './DifferenceIcon';
import { DifferencePath } from './DifferencePath';
import './difference.css';

/**
 * "The Peaks2Shores Difference" on a journey's page (`flyer.difference`), the
 * same design on every journey. Told as a story (the user's note of 10
 * December 2026: less like a generated grid, with icons and a photograph,
 * the client's words unchanged): the label, headline and introduction beside
 * one of the journey's photographs, held in view on a laptop while the six
 * points are read one after another down a path, each with its drawing in a
 * round brand-blue disc; then the closing quote, set apart on the light blue.
 *
 * The first three points are the journey's own (`items`). The last three
 * carry the same titles on every journey, with this journey's words under
 * each (`shared`), and the closing quote is the same everywhere: both are
 * held once, in lib/journeyDifference.ts, so no journey can drift from them.
 * Copy is the client's own; nothing here adds to it.
 *
 * `media` is the journey's card photograph (`cardMedia`), seen on the
 * Journeys page but nowhere else on its own page.
 */
export function JyDifference({
  difference,
  media,
}: {
  difference: NonNullable<JourneyFlyer['difference']>;
  media?: MediaKey;
}) {
  const points = differencePoints(difference);
  if (points.length === 0) return null;
  const closing = difference.closing ?? DIFFERENCE_CLOSING;
  const photo = media ? getMedia(media) : null;
  const total = String(points.length).padStart(2, '0');

  return (
    <section className="jy jdf" id="difference" aria-labelledby="jdf-h">
      <div className="jdf-in">
        <div className="jdf-side">
          <p className="lab">Why this journey</p>
          <h2 id="jdf-h">{difference.title ?? DIFFERENCE_TITLE}</h2>
          {difference.intro && <p className="jdf-intro">{difference.intro}</p>}
          {photo?.src && (
            <figure className="jdf-photo">
              {/* About two-fifths of a laptop's width beside the points; the
                  page's width above them on a tablet or a phone. */}
              <Image
                src={photo.src}
                alt={photo.alt ?? ''}
                fill
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="fill photo-grade"
                style={photo.pos ? { objectPosition: photo.pos } : undefined}
              />
            </figure>
          )}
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
        <p>{closing}</p>
      </blockquote>
    </section>
  );
}
