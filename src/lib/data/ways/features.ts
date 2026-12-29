/**
 * Featured items of the ways to travel (voyages, events), each kept once and
 * shown wherever a page's `features` section lists its id.
 *
 * To add one: an entry here under a short id of its own ('oktoberfest-munich'),
 * and that id in the page's list (`items`, in ways/sports-events.ts or
 * ways/cruises.ts), in the place it should stand. To take one away, remove the
 * id from the list; the entry can stay here for the next year. Another page or
 * a newsletter links straight to it:
 * /experiences/sports-events#oktoberfest-munich. Once an event has a page of
 * its own, its `button` leads there instead of to the request form.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import type { WayFeature } from './types';

export const wayFeatures: Record<string, WayFeature> = {
  // Cruises, "Featured Voyages" (the client's review of 8 Dec 2026, paras
  // 75-94): his words. The partners, departures, availability and prices are
  // to be settled before the campaigns start (para 104), so none is shown;
  // until each voyage has its own page the button leads to the private
  // travel form (D13). Sports & Events has an entry of its own for the Grand
  // Prix, by land and by sea; the two link to each other.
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
    link: {
      label: 'Monaco by land and sea',
      href: '/experiences/sports-events#monaco-grand-prix-experiences',
    },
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

  // Sports & Events, "Featured Experiences" (the client's review of 21 Dec
  // 2026, section 9): his words and his three flagship events for 2027. No
  // price, ticket, hotel or partner is named. The dates over the titles: his
  // own for Monaco and Tuscany, the City of Munich's for the Oktoberfest.
  'monaco-grand-prix-experiences': {
    kicker: 'June 2027',
    title: 'The Thrill & Glamour of the Monaco Grand Prix',
    subtitle: 'The excitement of Formula 1 meets the elegance of the French Riviera.',
    body: [
      'Experience one of the world’s most iconic sporting events against the spectacular backdrop of Monaco and the Mediterranean.',
      'From exceptional race-day hospitality and luxury yacht experiences to extraordinary hotels, personalized discoveries along the French Riviera and the opportunity to combine the event with a luxury cruise, discover Monaco in a way that is uniquely yours.',
    ],
    photo: {
      // Race day in the streets of the town: the page opens on its harbor.
      src: '/images/home/way-sports-monaco-race-start.jpg',
      alt: 'Formula 1 cars climbing a street in Monaco past full balconies and a terrace with white parasols',
    },
    button: { label: 'Discover Monaco Grand Prix Experiences', href: PRIVATE_TRAVEL_HREF },
    link: {
      label: 'Our Monaco Grand Prix voyages',
      href: '/experiences/cruises#monaco-grand-prix',
    },
  },
  'andrea-bocelli-tuscany': {
    kicker: 'July 22 & 24, 2027',
    title: 'An Enchanting Evening with Andrea Bocelli',
    subtitle: 'The magic of music beneath the Tuscan sky.',
    body: [
      'Join one of the world’s most celebrated voices in the extraordinary setting of Teatro del Silenzio, nestled within the rolling hills of his native Tuscany.',
      'Complement this unforgettable musical experience with exceptional countryside retreats, authentic culinary discoveries, renowned wineries and the timeless beauty of Tuscany — thoughtfully brought together in a personalized journey.',
    ],
    photo: {
      src: '/images/drive/italy-teatro-del-silenzio-concert.jpg',
      alt: 'The audience before the lit stage of an open-air concert at Teatro del Silenzio, Tuscany, at night',
      pos: '50% 60%',
    },
    button: { label: 'Discover Andrea Bocelli in Tuscany', href: PRIVATE_TRAVEL_HREF },
  },
  'oktoberfest-munich': {
    kicker: 'September 18 – October 3, 2027',
    title: 'Oktoberfest – A Celebration of Bavarian Heritage',
    subtitle: 'Centuries of tradition, infectious energy and the warmth of Bavarian hospitality.',
    body: [
      'Immerse yourself in the extraordinary atmosphere of Munich’s legendary Oktoberfest, where traditional music, colorful costumes, authentic Bavarian cuisine and festive hospitality come together in one of the world’s most iconic cultural celebrations.',
      'From carefully selected festival hospitality experiences to exceptional hotels, private discoveries of Munich and unforgettable journeys through the picturesque Bavarian countryside, discover the true spirit of Bavaria in a way that is uniquely yours.',
    ],
    photo: {
      src: '/images/drive/germany-oktoberfest-tent-friends.jpg',
      alt: 'Friends in traditional Bavarian dress sharing beer and a pretzel in an Oktoberfest tent in Munich',
    },
    button: { label: 'Discover Oktoberfest Experiences', href: PRIVATE_TRAVEL_HREF },
  },
};

/** The featured items of the ids given, in that order; an id with no entry is skipped. */
export const featuresOf = (ids: readonly string[]): (WayFeature & { id: string })[] =>
  ids.flatMap((id) => (wayFeatures[id] ? [{ id, ...wayFeatures[id] }] : []));
