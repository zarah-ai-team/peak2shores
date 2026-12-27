import { getMedia, type MediaKey } from '@/lib/media';
import type { HomeVisual } from './home';

/*
 * 08 — Hotels & lodges: the homepage's cards that turn over, and the fuller
 * list on /where-we-stay (moved here from home.ts for Marc's review of
 * 23 Nov 2026). Each place has two photographs: the hotel on the front, the
 * place around it on the turned side. Every front is a landscape photograph
 * in an upright card, which shows its full height and about half its width:
 * `pos` says which part. /where-we-stay crops the front to 4:3 at the same
 * point and shows it alone.
 *
 * The review's changes: The Omnia (Zermatt) takes the homepage card of the
 * Mandarin Oriental Palace (Lucerne), which is no longer on the journeys;
 * Hotel Schweizerhof Luzern and Villa e Palazzo Aminta, which replace it and
 * Hotel La Palma on Swiss Elegance, are on /where-we-stay. Marc does not
 * need Villa e Palazzo Aminta on the homepage, and it joins the cards only
 * with excellent photographs: its website has them at 1024px, too small for
 * a card on a large screen, so the homepage shows four hotels until the
 * hotel sends larger ones. Cardamom House shows the whole of Marc's aerial
 * (zoomed out to the house with its pool).
 *
 * The notes are Marc's own words where he wrote them (9 Nov). The new
 * hotels' "Signature detail" lines are drafted from each hotel's own facts,
 * for Marc to approve; their "Nearby" lines keep his words for Lucerne and
 * Stresa. The hotels' photographs are credited on /credits.
 */

/**
 * Marc's note on the hotels (his review of 23 Nov 2026): under the Hotels &
 * Lodges subheading on the homepage and under the title of /where-we-stay.
 * The journey pages carry `staysDisclaimer` below their cards instead.
 */
/*
 * Marc's notes and Ishika's change list of 28 Nov 2026: the homepage keeps
 * four cards and no arrows, and Villa e Palazzo Aminta stays off it (more may
 * join later, Taormina for one); the Grand Park Hotel Rovinj card shifts its
 * crop so the water is on the left and the town behind (point 11);
 * /where-we-stay shows one photograph per hotel, with no second picture over
 * it (point 47), so `back` is now the turned card's alone; and the journeys'
 * new Venice hotel, the NH Collection Venezia Grand Hotel Palazzo dei Dogi,
 * joins /where-we-stay (item 6).
 */
export const staysNote = [
  'A curated selection of hotels and lodges that capture the spirit and standard of our stays.',
  // On a line of its own (the user's note of 26 December 2026).
  'Final properties are thoughtfully chosen for each journey and may vary by departure.',
];

/**
 * The opening line of "Where you'll stay" on the journey pages: the client's
 * standard hotel introduction (S1 of the copy document of 5 December 2026),
 * the same line on every page (Marc's ruling of 7 December), unless he writes
 * a journey one of its own (`staysIntro` in its record: China Reimagined's,
 * which speaks of its cruise too).
 */
export const staysOpening =
  'Handpicked luxury properties, selected for their character, exceptional hospitality and authentic sense of place.';

/**
 * The accommodation disclaimer, in small type below the hotel cards on every
 * journey page (the client's review of December 2026: one standard wording,
 * in place of the note above and of the "intended hotels" line of 27 Nov
 * 2026; S2 of the copy document), unless a journey sets its own
 * (`hotelsNote`: The Rhythm of Southern Africa's says "hotels and lodges",
 * and a journey with a cruise may name its ship).
 */
export const staysDisclaimer =
  'Our featured hotels are subject to availability at the time of confirmation. Should an alternative be required, we will carefully select a property of comparable quality and character.';

/**
 * The words on every hotel's button on a journey page, which opens its
 * pop-up: the hotel cards, the journey's own extension and, read out, the
 * hotel names in the itinerary.
 */
export const STAY_CTA = 'Discover Your Stay';

export type StayHotel = HomeVisual & {
  /** The front photograph of its card on an upright phone, where it is another. */
  phone?: Pick<HomeVisual, 'img' | 'alt' | 'pos'>;
  place: string;
  name: string;
  signature: string;
  nearby: string;
  /**
   * A second view of the place, on the homepage card's turned-over side.
   * Falls back to the front. /where-we-stay shows the front only (point 47).
   */
  back?: string;
  backAlt?: string;
  /** Where the second view's crop centres (CSS object-position) in the turned card's band. */
  backPos?: string;
  /** The same on a phone, whose band is lower, where the subject needs it. */
  backPosNarrow?: string;
  /** One of the homepage's cards, as well as a row on /where-we-stay. */
  home: boolean;
};

/** One of Marc's photographs, from the registry (src/lib/media.ts). */
const still = (key: MediaKey): Pick<HomeVisual, 'img' | 'alt'> => {
  const slot = getMedia(key);
  return { img: slot.src ?? '', alt: slot.alt ?? '' };
};

/** Every hotel, in the order of /where-we-stay: Swiss Elegance's, then the rest. */
export const stayHotels: StayHotel[] = [
  {
    place: 'Lucerne | Switzerland',
    name: 'Hotel Schweizerhof Luzern',
    home: false,
    signature:
      'Gracing the shores of Lake Lucerne since 1845, this legendary five-star hotel embodies timeless Swiss elegance and generations of family hospitality. Once a retreat for Mark Twain, Leo Tolstoy and Richard Wagner, it remains an enchanting landmark at the heart of Lucerne’s vibrant cultural scene.',
    nearby:
      'Explore Lucerne’s charming Old Town, discover the “Queen of the Mountains,” or cruise across the lake into the heart of the Swiss Alps.',
    // The hotel's own photograph (hotels.ts, credited on /credits).
    img: '/images/hotels/schweizerhof-luzern/01-hotel-at-blue-hour.jpg',
    alt: 'Hotel Schweizerhof Luzern lit up at dusk on the Schweizerhofquai, its facade and the Swiss flag reflected in Lake Lucerne',
    // The turned side keeps the lake boat at Lucerne's quay (Marc, 23 Nov:
    // "Backside picture can be retained").
    back: '/images/home/hotel-mandarin-lake-steamer.jpg',
    backAlt:
      'A lake boat at the quay in Lucerne, flying the Swiss flag, the old town along the shore',
    backPos: '50% 56%',
  },
  {
    place: 'Zermatt | Switzerland',
    name: 'The Omnia',
    home: true,
    signature:
      'Perched high above the charming, car-free village of Zermatt, THE OMNIA is an exceptional mountain retreat where contemporary alpine elegance meets warm, intuitive hospitality.',
    nearby:
      'Wander Zermatt’s charming car-free village, ride the mountain railways to spectacular Matterhorn panoramas, or ski and hike among the highest peaks of the Swiss Alps.',
    // The lodge's outdoor whirlpool and the Matterhorn (its own photograph).
    // The guest's head is at 27% of the width and the summit at 56%, so the
    // card holds both on a laptop, a tablet and a phone held sideways; the
    // lodge itself by day on the back (the user's note of 26 December 2026:
    // a daytime picture in place of the village at night).
    img: '/images/hotels/the-omnia-zermatt/02-whirlpool-and-matterhorn.jpg',
    alt: 'A guest in The Omnia’s outdoor whirlpool, looking across Zermatt to the Matterhorn',
    pos: '35% 50%',
    // On a phone the lodge itself on a winter evening, from Marc's Drive (the
    // client's phone layout of 24 December 2026).
    phone: {
      img: '/images/drive/switzerland-zermatt-hotel-winter-matterhorn.jpg',
      alt: 'The Omnia lit up on a winter evening, the Matterhorn behind it',
      pos: '55% 60%',
    },
    // The summit stands near the top of the photograph and the lodge's roof
    // under it: the band holds both.
    back: '/images/hotels/the-omnia-zermatt/11-lodge-by-day.jpg',
    backAlt:
      'The Omnia’s timber lodge and glass tower on its green slope by day, the snow-capped Matterhorn behind',
    backPos: '50% 14%',
    backPosNarrow: '50% 10%',
  },
  {
    place: 'Stresa | Italy',
    name: 'Villa e Palazzo Aminta',
    home: false,
    signature:
      'Classic Italian grandeur on the shores of Lake Maggiore, with lush gardens, a lakeside pool and sweeping views across the Borromean Islands.',
    nearby:
      'Explore the enchanting Borromean Islands, stroll through Stresa’s charming lakeside streets, or venture into the surrounding mountains for spectacular panoramic views.',
    // The villa stands on the right of its photograph, Isola Bella on the left.
    img: '/images/hotels/villa-aminta-stresa/01-villa-and-isola-bella.jpg',
    alt: 'Villa e Palazzo Aminta above Lake Maggiore, Isola Bella and the mountains across the water',
    pos: '72% 50%',
    back: '/images/hotels/villa-aminta-stresa/06-isola-bella-at-night.jpg',
    backAlt: 'Isola Bella and the Borromeo palace lit up at dusk on Lake Maggiore',
    backPos: '66% 50%',
  },
  {
    place: 'Victoria Falls | Zimbabwe',
    name: 'Palm River Hotel',
    home: true,
    signature:
      'Understated riverside luxury on the banks of the Zambezi, where lush gardens meet the wilderness and elephants occasionally wander past.',
    nearby:
      'Marvel at the thundering Victoria Falls, enjoy a sunset cruise along the Zambezi, or discover the wildlife of nearby Zambezi National Park.',
    ...still('client-hotel-victoria-falls'),
    // Two buildings with a gap between them: the card holds the lit guest wing.
    pos: '90% 50%',
    // The falls, the gorge and the bridge fill the frame: its centre suits
    // both the band and the upright frame, so no `backPos`.
    back: '/images/home/hotel-palm-river-victoria-falls.jpg',
    backAlt:
      'Victoria Falls and the Victoria Falls Bridge from the air, spray rising from the gorge',
  },
  {
    place: 'Venice | Italy',
    name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
    home: false,
    // Drafted from the hotel's own facts (hotels.ts), for Marc to approve.
    signature:
      'A restored 17th-century palazzo on a quiet canal in Cannaregio, where original frescoes and Murano glass meet the city’s oldest private botanical garden.',
    nearby:
      'Wander the quiet canals and artisan workshops of Cannaregio, take a boat from the hotel’s private pier to St. Mark’s Square, or cross the lagoon to Murano.',
    // The hotel's own photographs (hotels.ts, credited on /credits): the
    // palazzo on its canal, the Secret Garden on the turned side.
    img: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/01-palazzo-on-the-canal.jpg',
    alt: 'The hotel’s white palazzo on a Cannaregio canal, a burgundy awning over its door and striped mooring poles at the water’s edge',
    pos: '30% 50%',
    back: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/03-secret-garden.jpg',
    backAlt:
      'The Secret Garden: a lawn with loungers and parasols, palms and tall trees around a white villa',
    backPos: '50% 60%',
  },
  {
    place: 'Rovinj | Croatia',
    name: 'Grand Park Hotel Rovinj',
    home: true,
    signature:
      'Contemporary Mediterranean elegance overlooking Rovinj’s picturesque Old Town, where breathtaking Adriatic views meet exceptional design and understated luxury.',
    nearby:
      'Wander Rovinj’s charming cobblestone streets, explore the beautiful Istrian countryside with its vineyards and truffle treasures, or sail along the Adriatic coast.',
    // The hotel from outside and the Old Town from the air (9 Nov), in place
    // of the room and the pool (8 Nov). Marc's point 11 (28 Nov): the photo
    // moves right in the card, so the marina's water is on the left with the
    // Old Town behind it, then the glass canopy and the first terraces.
    ...still('client-hotel-rovinj'),
    pos: '42% 50%',
    // A phone's narrower card shows less: further left, so the water and the
    // Old Town still stand in it.
    posNarrow: '28% 50%',
    back: '/images/home/hotel-grand-park-rovinj-aerial.jpg',
    backAlt:
      'The Old Town of Rovinj and the bell tower of St. Euphemia from the air, wooded islands in the Adriatic beyond',
    backPos: '24% 75%',
    // And the bell tower its top.
    backPosNarrow: '24% 68%',
  },
  {
    place: 'Vipingo | Kenya',
    name: 'Cardamom House',
    home: true,
    signature:
      'An intimate coastal hideaway overlooking the Indian Ocean, where Swahili-inspired elegance, barefoot luxury and warm Kenyan hospitality create a truly personal escape.',
    nearby:
      'Discover pristine beaches and turquoise waters, explore the vibrant Swahili culture of the Kenyan coast, or sail the Indian Ocean aboard a traditional dhow.',
    // Marc's aerial of 9 Nov uncropped (zoomed out, 23 Nov): the house under
    // its thatched roof above the pool. The card holds the house and most of
    // the pool; the estate from higher up on the back.
    ...still('client-hotel-vipingo'),
    pos: '55% 50%',
    back: '/images/home/hotel-cardamom-estate-aerial.jpg',
    backAlt:
      'Cardamom House from the air, its white roof terraces among the trees above the beach and the Indian Ocean, Vipingo',
    backPos: '50% 60%',
  },
];

/** The homepage's cards: four, with no arrows (Marc, 28 Nov 2026). */
export const homeHotels = stayHotels.filter((hotel) => hotel.home);
