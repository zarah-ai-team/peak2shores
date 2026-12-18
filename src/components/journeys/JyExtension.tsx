import { isUpcoming } from '@/lib/availability';
import { getJourneyBySlug, type Journey, type JourneyFlyer } from '@/lib/content';
import { ratesOf } from '@/lib/data/journeyRates';
import { usd } from '@/lib/journeyPrice';
import { getMedia } from '@/lib/media';
import { OptionalBranch } from './OptionalBranch';
import { PartnerBanner, partnerPhotos, partnerTagline, partnerTitle } from './PartnerBanner';

/* The extension on a journey’s page (see JourneyEditorial.tsx for the page as a whole). */

/* -- 3. The extension: the slim last row of the itinerary, and its banner ----- */

/** The row's link, where the journey's data names none: the banner presents both journeys as one. */
export const PARTNER_ROW_CTA = 'Explore the Combined Journey';

/**
 * The journey this one pairs with, on the itinerary's timeline after the
 * journey's last day: a dashed branch marked "Optional", with what it adds,
 * its row ("Continue from Milan with Italy Uncovered") and its places,
 * leading down to its banner (OptionalBranch). The link's words come from
 * the journey's data (`rowCta`).
 */
export function JyExtensionRow({ flyer }: { flyer: JourneyFlyer }) {
  const x = flyer.extension;
  if (!x) return null;
  const photo = x.photos.map((p) => getMedia(p.media)).find((m) => m.src);
  return (
    <OptionalBranch
      href="#extension"
      pre={x.before}
      when={x.before ? `Before Day 1 · ${x.adds}` : x.adds}
      title={x.row}
      places={x.route.map((r) => r.place)}
      cta={x.rowCta ?? PARTNER_ROW_CTA}
      photo={photo?.src ? { src: photo.src, alt: photo.alt ?? x.title } : undefined}
    />
  );
}

/**
 * The extension banner (`flyer.extension`: Italy Uncovered after Swiss
 * Elegance, and Swiss Elegance before Italy Uncovered), in the partner
 * pattern (PartnerBanner). The partner journey's title, tagline and days are
 * its own record's; the label, the text, the route and the pictures are this
 * page's, the pictures set in one row of equal frames across the band (the
 * client's wireframe of December 2026) unless the journey's data asks for
 * the small carousel (`photosLayout`). The two
 * journeys' days together are counted from both records, the
 * day one ends being the day the other begins. A combined price shows only
 * once a departure carries one (`withExtension` in the journey's rates):
 * until then no price, and no word about one, is shown.
 */
export async function JyExtension({ journey }: { journey: Journey }) {
  const x = journey.flyer?.extension;
  if (!x) return null;
  const partner = await getJourneyBySlug(x.slug);

  /* The lowest price for both journeys together, where the Dates & Prices
     data has one (the same figure as its table). */
  const combo = ratesOf(journey.slug)
    ?.departures.filter((d) => isUpcoming(d))
    .map((d) => d.withExtension)
    .filter((p): p is string => !!p)
    .sort((a, b) => Number(a.replace(/\D/g, '')) - Number(b.replace(/\D/g, '')))[0];

  const facts = [
    ...(x.facts ??
      (partner
        ? [
            {
              label: 'Combined Journey Duration',
              value: `${journey.days + partner.days - 1} days`,
            },
          ]
        : [])),
    ...(combo ? [{ label: x.combo, value: `From ${usd(combo)} per person` }] : []),
  ];

  return (
    <PartnerBanner
      id="extension"
      label={x.kicker}
      title={partner ? partnerTitle(partner) : x.title}
      tagline={(partner && partnerTagline(partner)) || x.sub}
      text={x.text.split(/\n{2,}/)}
      route={x.route}
      facts={facts}
      tables={x.tables}
      notes={x.notes}
      photos={partnerPhotos(x.photos, partner)}
      layout={x.photosLayout}
      href={`/journeys/${x.slug}`}
      cta={x.cta}
    />
  );
}
