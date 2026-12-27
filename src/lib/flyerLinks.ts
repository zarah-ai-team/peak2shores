/**
 * The journey flyers (PDF), by journey slug: a path the site serves
 * (public/flyers/<slug>.pdf → '/flyers/<slug>.pdf') or a full https address.
 *
 * The client's own files of 26 December 2026, as they came. La Dolce Vita's
 * and The Soul of Sicily's follow: add their lines once their PDFs are in
 * place.
 * To renew a flyer, put the new file in the old one's place.
 *
 * A journey listed here has "Download the flyer" in its page's hero
 * (JyHero), and its band under Essential information gives the flyer for an
 * email (FlyerForm). /api/subscribe sends the link with a flyer request, so
 * the guest's email carries it. A journey without one has no button in its
 * hero, its band says "we'll send it as soon as it's ready", and the Sheet's
 * Flyers tab is the list to send it to.
 */
export const flyerLinks: Partial<Record<string, string>> = {
  'rhythm-of-southern-africa': '/flyers/rhythm-of-southern-africa.pdf',
  'swiss-elegance': '/flyers/swiss-elegance.pdf',
  'italy-uncovered': '/flyers/italy-uncovered.pdf',
  'adriatic-collection': '/flyers/adriatic-collection.pdf',
  'china-reimagined': '/flyers/china-reimagined.pdf',
};

/** The name a flyer is saved under on the guest's device. */
export const flyerFileName = (title: string) => `Peaks2Shores - ${title}.pdf`;

/** The flyer's full address for a journey, on the address the guest was on, or undefined. */
export function flyerUrlFor(slug: string, origin: string): string | undefined {
  const link = flyerLinks[slug];
  if (!link) return undefined;
  if (link.startsWith('/') && !link.startsWith('//')) return `${origin}${link}`;
  return /^https:\/\//.test(link) ? link : undefined;
}
