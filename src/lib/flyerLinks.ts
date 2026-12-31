/**
 * The journey flyers (PDF), by journey slug: a path the site serves
 * (public/flyers) or a full https address.
 *
 * The client's own files of 26 December 2026; two have their prices set into
 * them (below), and each one's WhatsApp button opens the business number of
 * 31 December 2026. La Dolce Vita's and The Soul of Sicily's follow: add their
 * lines once their PDFs are in place.
 * To renew a flyer, put the new file in the old one's place. A file's name is
 * the name it is saved under on the guest's device, so it begins with ours.
 *
 * A flyer prints its journey's price, once there is one, by itself: it does
 * not follow the journey's rates.ts. Southern Africa's and China Reimagined's
 * give the price on the first page, and the dates, the price and the terms on
 * the last, set into the client's file; a new price, or a new file from the
 * client, needs them again, and a new file its WhatsApp link too.
 *
 * A journey listed here has "Download the flyer" in its page's hero
 * (JyHero), and its band under Essential information gives the flyer for an
 * email (FlyerForm). /api/subscribe sends the link with a flyer request, so
 * the guest's email carries it. A journey without one has no button in its
 * hero, its band says "we'll send it as soon as it's ready", and the Sheet's
 * Flyers tab is the list to send it to.
 */
export const flyerLinks: Partial<Record<string, string>> = {
  'rhythm-of-southern-africa': '/flyers/Peaks2Shores-The-Rhythm-of-Southern-Africa.pdf',
  'swiss-elegance': '/flyers/Peaks2Shores-Swiss-Elegance.pdf',
  'italy-uncovered': '/flyers/Peaks2Shores-Italy-Uncovered.pdf',
  'adriatic-collection': '/flyers/Peaks2Shores-The-Adriatic-Collection.pdf',
  'china-reimagined': '/flyers/Peaks2Shores-China-Reimagined.pdf',
};

/** The flyer's full address for a journey, on the address the guest was on, or undefined. */
export function flyerUrlFor(slug: string, origin: string): string | undefined {
  const link = flyerLinks[slug];
  if (!link) return undefined;
  if (link.startsWith('/') && !link.startsWith('//')) return `${origin}${link}`;
  return /^https:\/\//.test(link) ? link : undefined;
}
