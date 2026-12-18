import { getJourneyBySlug, type JourneyFlyer } from '@/lib/content';
import {
  PartnerBanner,
  partnerPhotos,
  partnerRoute,
  partnerTagline,
  partnerTitle,
} from './PartnerBanner';

/** The paired journey's address on the page, and its in-page menu entry's (`link.tab`). */
export const PAIRED_ID = 'paired-journey';

/**
 * The paired journey (`flyer.link`): the journey this one pairs with, for a
 * journey that has no extension banner (La Dolce Vita in Southern Italy
 * points on to The Soul of Sicily, and Sicily back to it; Marc's emails of
 * 27 November 2026). It is drawn in the same pattern as the extension banner
 * of Swiss Elegance and Italy Uncovered (PartnerBanner; the client's review
 * of December 2026): on dark navy, after the itinerary with the other
 * partner sections.
 *
 * The paired journey's title, tagline, days and stays are read from its own
 * record, and its lead picture where the page names no pictures; the label,
 * the text, and any facts, tables and notes are typed on this page, which
 * also says how several pictures are set (`photosLayout`: one row of equal
 * frames across the band, or a small carousel beside the words). `places`
 * stands in for the tagline only where the paired journey has none. Nothing
 * renders when the journey it names is not published.
 */
export async function JyLink({ link }: { link: NonNullable<JourneyFlyer['link']> }) {
  const to = await getJourneyBySlug(link.slug);
  if (!to) return null;

  return (
    <PartnerBanner
      id={PAIRED_ID}
      label={link.kicker}
      title={partnerTitle(to)}
      tagline={partnerTagline(to) ?? link.places}
      text={link.text.split(/\n{2,}/)}
      route={link.route ?? partnerRoute(to)}
      facts={link.facts ?? [{ label: 'Journey Duration', value: `${to.days} days` }]}
      tables={link.tables}
      notes={link.notes}
      photos={partnerPhotos(link.photos, to)}
      layout={link.photosLayout}
      href={`/journeys/${link.slug}`}
      cta={link.cta}
    />
  );
}
