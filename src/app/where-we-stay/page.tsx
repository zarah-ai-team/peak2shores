import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from '@/components/ui/Button';
import { PageTitle } from '@/components/ui/Editorial';
import { Reveal } from '@/components/motion/Reveal';
import { stayHotels, staysNote } from '@/lib/data/homeHotels';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { pageMetadata } from '@/lib/seo';
import './where-we-stay.css';

export const metadata = pageMetadata({
  title: 'Where we stay',
  description:
    'The hotels, lodges and hideaways Peaks2Shores travelers return to, from Lake Lucerne, Zermatt and Lake Maggiore to Venice, the Zambezi, the Adriatic and the Kenyan coast.',
  path: '/where-we-stay',
});

/**
 * Where we stay (2 Nov notes), reached from the site menu. Each place in a
 * few words, beside one photograph of the hotel: Marc's point 47 (28 Nov
 * 2026) took away the second picture that overlapped it. Brought up to date
 * for Marc's review of 23 Nov 2026 (Ishika's note on this page): the Swiss
 * Elegance hotels as they now are, Marc's note that the final hotels may vary
 * by departure, and the Private Travel form in place of "Request details";
 * and on 28 Nov, the journeys' new Venice hotel. The list is
 * src/lib/data/homeHotels.ts, which the homepage's cards share. The hotels'
 * own photographs are credited on /credits; what is known of Marc's is
 * recorded in reports/image-asset-plan.md, and one gets a row on /credits
 * once its author and licence are confirmed.
 */
export default function WhereWeStayPage() {
  return (
    <>
      <PageTitle kicker="Where we stay" title="Hotels & Lodges">
        Exceptional Places to Stay. Extraordinary Experiences to Remember.
        <span className="wws-note">
          {staysNote.map((sentence) => (
            <span key={sentence}>{sentence} </span>
          ))}
        </span>
      </PageTitle>

      <ol className="wws container-site" aria-label="Hotels and lodges">
        {stayHotels.map((h, i) => (
          <Reveal as="li" key={h.name} className="wws-item">
            <div className="wws-photos">
              {/* One 4:3 frame, cropped where the homepage card is (`pos`), so
                  a hotel at one side of a wide photograph stays in view. The
                  first is in the first screen, and the largest thing in it:
                  it loads first. */}
              <div className="wws-main">
                <Image
                  src={h.img}
                  alt={h.alt}
                  fill
                  sizes="(max-width: 559px) 100vw, 50vw"
                  priority={i === 0}
                  style={h.pos ? { objectPosition: h.pos } : undefined}
                />
              </div>
            </div>
            <div className="wws-text">
              <p className="wws-num" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="wws-place">{h.place}</p>
              <h2>{h.name}</h2>
              <p className="wws-sig">{h.signature}</p>
              <div className="wws-near">
                <p className="wws-lab">Nearby</p>
                <p>{h.nearby}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <section className="container-site wws-end">
        <p>Each of these places can be part of a private journey shaped around you.</p>
        <Link className="btn btn-ink" href={PRIVATE_TRAVEL_HREF}>
          Start a private journey <Arrow />
        </Link>
      </section>
    </>
  );
}
