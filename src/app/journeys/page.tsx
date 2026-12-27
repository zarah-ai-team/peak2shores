import Link from 'next/link';
import { AvailabilityGuide } from '@/components/journeys/AvailabilityGuide';
import { JourneyCollection } from '@/components/journeys/JourneyCollection';
import { JourneysHero } from '@/components/journeys/JourneysHero';
import { JourneysMap } from '@/components/journeys/JourneysMap';
import { JourneyTabs } from '@/components/journeys/JourneyTabs';
import { UpcomingJourneys } from '@/components/journeys/UpcomingJourneys';
import { DetailsDifference } from '@/components/journeys/DetailsDifference';
import { Faq } from '@/components/ui/Faq';
import { getJourneys, pageMetadata } from '@/lib/content';
import { journeysFaq } from '@/lib/data/faq';
import { journeyRank } from '@/lib/data/flipbook';
import { toCollectionCard } from '@/lib/journeyCards';
import { DATE_ON_REQUEST } from '@/lib/journeys';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';

/* Rebuilt hourly, so a journey scheduled with `publishAt` appears on time. */
export const revalidate = 3600;

export const metadata = pageMetadata({
  title: 'Small Luxury Group Journeys',
  description:
    'Extraordinary destinations. Intimate groups. Thoughtfully curated experiences. Intimate journeys shared with a small circle of fellow travelers, bringing together exceptional places, meaningful experiences and the joy of discovering the world together.',
  path: '/journeys',
});

/**
 * The Journeys page, after Ishika's notes of 9 November 2026 and the owner's
 * decisions of 18 November 2026:
 *
 * 1. The hero, half and half: the page's words on the navy, one photograph
 *    beside them (JourneysHero).
 * 2. The in-page menu, straight after it and pinned under the header once
 *    passed. Its tabs alone: no "Request details".
 * 3. The Collection: the journey cards with their dropdown filters, and a
 *    Cards / Map switch whose Map view is the globe with the journeys as a
 *    carousel. Each card shows its journey's booking status.
 *    Under it, whichever filter or view is chosen, Upcoming Journeys: the
 *    places whose journeys are still being prepared, on pale cards so that
 *    they are never taken for ones to book (the user's note of 26 December
 *    2026; UpcomingJourneys).
 *    Then Understanding Journey Availability: a table of the three statuses,
 *    Booking Now, Guaranteed and Sold Out, and the booking deposit under it,
 *    in Marc's words (his review of 26 December 2026).
 *    On a phone held upright (the client's layout of 24 December 2026) the
 *    filters are one button with a sheet (FilterSheet), each card lists its
 *    itinerary by country, and the three statuses are cards of their own,
 *    swiped sideways.
 * 4. The details that make the difference.
 * 5. Bespoke Private Travel: one slim navy banner with one button.
 * 6. Good to know: the questions, in four groups (Marc's review of 26 December
 *    2026). No button of its own since the chat notes of 9 November 2026: it
 *    repeated the floating "Connect with our team".
 *
 * The Collection holds only the journeys with a page, in Marc's order
 * (`journeyOrder` in data/flipbook.ts: The Rhythm of Southern Africa first
 * since Ishika's notes of 28 November 2026), every card on the one navy
 * (Marc's review of December 2026; CollectionCard). A place leaves Upcoming
 * Journeys for it as soon as its journey is in the catalog.
 */
export default async function JourneysPage() {
  // The full journeys stay on the server: the cards and the map take only
  // what they show.
  const journeys = (await getJourneys())
    .filter((j) => j.status !== 'past')
    .sort((a, b) => journeyRank(a.slug) - journeyRank(b.slug));

  return (
    <>
      <JourneysHero />
      <JourneyTabs
        label="On this page"
        tabs={[
          { id: 'collection', label: 'Our journeys' },
          { id: 'experience', label: 'The Peaks2Shores Experience' },
          { id: 'private', label: 'Bespoke private travel' },
          { id: 'faq', label: 'Good to know' },
        ]}
      />
      <JourneyCollection
        cards={journeys.map(toCollectionCard)}
        tba={DATE_ON_REQUEST}
        map={<JourneysMap journeys={journeys} />}
      />
      <UpcomingJourneys />
      <AvailabilityGuide />
      <DetailsDifference />

      <section className="jxb" id="private" aria-labelledby="jxb-h">
        <div className="jxb-in">
          <div>
            <p className="jxb-lab">Bespoke Private Travel</p>
            <h2 id="jxb-h">Or a journey with only your names on the list.</h2>
            <p>
              Not sure which one is yours? Our team will help you choose the right journey — or
              design one around you.
            </p>
          </div>
          {/* `data-fab-clear`: the floating "Connect with our team" steps aside
              rather than cover the button. */}
          <div className="jxb-ctas" data-fab-clear>
            <Link className="jxb-btn solid" href={PRIVATE_TRAVEL_HREF}>
              Bespoke Private Travel
            </Link>
          </div>
        </div>
      </section>

      {/* On a phone and a tablet the questions start on the page's own
          gutter, in line with every section above them (a laptop keeps the
          site container's). */}
      <Faq
        groups={journeysFaq}
        label="Good to know"
        title="Frequently asked questions"
        intro="Everything you need to know as you begin planning your extraordinary journey with us."
        className="pt-section-sm max-lg:px-[clamp(1.25rem,3.39vw,4rem)] pointer-coarse:px-[clamp(1.25rem,3.39vw,4rem)]"
      />
    </>
  );
}
