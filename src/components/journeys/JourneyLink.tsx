import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/ui/Button';
import { getJourneyBySlug, type JourneyFlyer } from '@/lib/content';
import { getMedia } from '@/lib/media';
import './journey-link.css';

/**
 * "Continue your discovery" (`flyer.link`): the journey this one pairs with,
 * for a journey that has no extension banner of its own (La Dolce Vita in
 * Southern Italy points on to The Soul of Sicily, and Sicily back to it;
 * Marc's emails of 27 November 2026). The paired journey's own card
 * photograph beside Marc's words and a button to it, on the page's paper,
 * after the stays and before the dates. Nothing renders when the journey it
 * names is not published.
 */
export async function JyLink({ link }: { link: NonNullable<JourneyFlyer['link']> }) {
  const to = await getJourneyBySlug(link.slug);
  if (!to) return null;
  const photo = getMedia(to.cardMedia ?? to.listMedia);

  return (
    <section className="jy jln" aria-labelledby="jln-h">
      <div className="jln-in">
        {photo.src && (
          <div className="jln-ph" style={{ background: photo.tone }}>
            <Image
              className="fill"
              src={photo.src}
              alt={photo.alt ?? to.title}
              fill
              sizes="(max-width: 860px) 100vw, 46vw"
            />
          </div>
        )}
        <div className="jln-c">
          <p className="lab">{link.kicker}</p>
          <h2 id="jln-h">{link.title}</h2>
          <p className="pl">{link.places}</p>
          <p className="tx">{link.text}</p>
          <Link className="btn btn-ink" href={`/journeys/${link.slug}`}>
            {link.cta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
