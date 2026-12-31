/**
 * The ways to travel, each with a page of its own (/experiences/<slug>).
 *
 * Each page's words and photographs are in a file of its own under ./ways
 * (ways/private.ts, ways/safari.ts…), with the shared pieces beside them:
 * the types (ways/types.ts), the words every page shares (ways/shared.ts)
 * and the featured items a page can list by id (ways/features.ts). This file
 * puts the pages in the homepage's order and is what the rest of the site
 * imports.
 *
 * The pages are built from the kit's sections (`sections`, after the client's
 * review of 9 Dec 2026: Private Travel first; Private Villas followed on the
 * user's note of 26 December 2026). Only the small group journeys are still
 * in the first template's shape (`lead` and `parts`, written 23 Nov 2026),
 * drawn as they were. No prices, numbers or partners are added anywhere.
 *
 * Every private way's call to action opens the Private Travel form
 * (PRIVATE_TRAVEL_HREF), in place of the old intake section (Marc's review
 * of 23 Nov 2026), but Private Villas': its "Find a Villa" buttons lead to
 * the villa inquiry form (VILLA_INQUIRY_HREF, the client's review of
 * 30 December 2026).
 */
import { cruises } from './ways/cruises';
import { privateTravel } from './ways/private';
import { safari } from './ways/safari';
import { smallGroup } from './ways/small-group';
import { sportsEvents } from './ways/sports-events';
import type { WayPage } from './ways/types';
import { villas } from './ways/villas';

export type * from './ways/types';
export { isKitPage } from './ways/types';

export const wayPages: WayPage[] = [
  smallGroup,
  privateTravel,
  safari,
  cruises,
  sportsEvents,
  villas,
];

export const wayBySlug = (slug: string) => wayPages.find((w) => w.slug === slug);
