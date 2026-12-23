/**
 * The journey flyers (PDF), by journey slug: a path the site serves
 * (public/flyers/<slug>.pdf → '/flyers/<slug>.pdf') or a full https address.
 *
 * Empty until the final flyers arrive ("Final flyers come later", the
 * client's list of 21 December 2026, B3). Add a line per journey as its PDF
 * is in place, for example:
 *   'swiss-elegance': '/flyers/swiss-elegance.pdf',
 *
 * /api/subscribe sends the link with a flyer request, so the guest's email
 * carries it; a journey without one gets "we'll send it as soon as it's
 * ready", and the Sheet's Flyers tab is the list to send it to.
 */
export const flyerLinks: Partial<Record<string, string>> = {};

/** The flyer's full address for a journey, on the address the guest was on, or undefined. */
export function flyerUrlFor(slug: string, origin: string): string | undefined {
  const link = flyerLinks[slug];
  if (!link) return undefined;
  if (link.startsWith('/') && !link.startsWith('//')) return `${origin}${link}`;
  return /^https:\/\//.test(link) ? link : undefined;
}
