/**
 * Featured items of the ways to travel, each kept once and shown wherever a
 * page lists its id: in a `features` section of a kit page, or under
 * `featured` on a first-template page. So one item can stand on two pages
 * (a Grand Prix voyage on Cruises and on Sports & Events) and is edited here
 * alone.
 *
 * Add an entry under a short id of its own ('monaco-grand-prix'); a page
 * shows it once that id is in its list.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import type { WayFeature } from './types';

export const wayFeatures: Record<string, WayFeature> = {
  // Cruises, "Featured Voyages" (the client's review of 8 Dec 2026, paras
  // 75-94): his words. The partners, departures, availability and prices are
  // to be settled before the campaigns start (para 104), so none is shown;
  // until each voyage has its own page the button leads to the private
  // travel form (D13). The Grand Prix is also shown on Sports & Events (para 87).
  'monaco-grand-prix': {
    // Under his second picture: "F1 Monaco Grand Prix / June 2027".
    kicker: 'June 2027',
    title: 'The Thrill & Glamour of the Monaco Grand Prix',
    subtitle: 'The excitement of Formula 1 meets the elegance of luxury cruising.',
    body: [
      'Experience one of the world’s most iconic sporting events against the spectacular backdrop of the French Riviera. From the electrifying atmosphere of Monaco’s legendary street circuit to the refined hospitality of an exceptional luxury ship, discover a truly extraordinary way to immerse yourself in the glamour and excitement of Formula 1.',
      'Complement your voyage with exclusive hospitality experiences, personalized discoveries ashore and exceptional stays along the French Riviera.',
    ],
    photo: {
      src: '/images/drive/monaco-grand-prix-port-hercule.jpg',
      alt: 'Monaco’s harbor lined with yachts during the Grand Prix, the grandstands in front and a cruise ship anchored offshore',
      pos: '50% 40%',
    },
    button: { label: 'Discover Monaco Grand Prix Voyages', href: PRIVATE_TRAVEL_HREF },
  },
  'christmas-markets': {
    kicker: 'November & December 2027',
    title: 'The Magic of Europe’s Christmas Markets',
    subtitle: 'Timeless traditions, festive discoveries and the elegance of river cruising.',
    body: [
      'Discover Europe’s most enchanting Christmas markets as historic towns and cities transform into magical winter wonderlands. From the romantic Rhine to the majestic Danube, experience centuries-old festive traditions, beautifully illuminated squares and authentic seasonal delights, complemented by the exceptional hospitality of a handpicked collection of premium and luxury river cruise ships.',
      'Enhance your festive voyage with thoughtfully curated experiences and exceptional stays before or after your cruise, making this magical time of year even more memorable.',
    ],
    photo: {
      src: '/images/drive/austria-salzburg-christmas-market.jpg',
      alt: 'The Christmas market beside Salzburg Cathedral at dusk, with a lit Christmas tree and garlands of lights',
      // The cathedral's spire reaches almost to the top of the photograph.
      pos: '50% 0%',
    },
    button: { label: 'Explore Christmas Market Cruises', href: PRIVATE_TRAVEL_HREF },
  },
};

/** The featured items of the ids given, in that order; an id with no entry is skipped. */
export const featuresOf = (ids: readonly string[]): (WayFeature & { id: string })[] =>
  ids.flatMap((id) => (wayFeatures[id] ? [{ id, ...wayFeatures[id] }] : []));
