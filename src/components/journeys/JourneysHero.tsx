import Image from 'next/image';
import { FabMark } from '@/components/ui/FabMark';
import { getMedia, type MediaKey } from '@/lib/media';
import './journeys-index.css';

/**
 * The hero's photograph, by its key in the media registry (src/lib/media.ts).
 * To change it, change this one key. Since 30 November 2026 it is Marc's
 * Valpolicella photograph (his reply, point 42; Ishika's notes of 28 November
 * 2026, item 4), in place of the Unsplash table under a tree (`jn-3`).
 */
const HERO_MEDIA: MediaKey = 'jx-hero';

/**
 * The Journeys page's opening, after Ishika's notes of 9 November 2026 (items
 * 10 and 11, after A&K's Small Group Journeys) and the owner's decision of
 * 18 November: half and half, the page's words on one half and one photograph
 * on the other, with no map and no button. The in-page menu follows at once.
 *
 * The words are the ones the page has carried since 3 November: the
 * "Journeys" label, the name, Marc's line and the short intro. The photograph
 * is Marc's choice, guests at a long table above the Valpolicella vineyards
 * (Shutterstock), shown nowhere else on the page. On a phone held upright the
 * photograph stands at its full height and fades into the navy, the words
 * centered on the fade below the guests' faces (the client's layout of 24
 * December 2026).
 */
export function JourneysHero() {
  const photo = getMedia(HERO_MEDIA);

  return (
    <section className="jxh" data-hero aria-labelledby="jxh-h1">
      <div className="jxh-text">
        <p className="jxh-lab">Journeys</p>
        <h1 id="jxh-h1" className="relative">
          Small Luxury Group Journeys
          <FabMark />
        </h1>
        {/* Each phrase holds together; the line breaks only between them. */}
        <p className="jxh-line">
          <span>Extraordinary destinations.</span> <span>Intimate groups.</span>{' '}
          <span>Thoughtfully curated experiences.</span>
        </p>
        <p className="jxh-say relative">
          <FabMark />
          Intimate journeys shared with a small circle of fellow travelers, bringing together
          exceptional places, meaningful experiences and the joy of discovering the world together.
        </p>
      </div>
      <div className="jxh-photo">
        {/* The photograph is square, so it is drawn as wide as the larger
            of the half's width and height. Above 1100px wide that is the
            half, so `sizes` asks for 50% of the screen. From 761 to 1100px
            wide the half is narrow for the hero's height, and the photograph
            is drawn as wide as the hero is tall: at most 576px (the hero is
            at most 36rem tall), so `sizes` asks for that. On a phone held
            upright it is drawn 1.235 times as wide as the screen. The file
            is 1024px, so a 2x screen gets it at full size. */}
        {photo.src && (
          <Image
            src={photo.src}
            alt={photo.alt ?? photo.label}
            fill
            priority
            // The page's largest paint: fetched ahead of everything.
            fetchPriority="high"
            quality={85}
            sizes="(max-width: 600px) and (orientation: portrait) 124vw, (max-width: 760px) 100vw, (max-width: 1100px) 576px, 50vw"
          />
        )}
      </div>
    </section>
  );
}
