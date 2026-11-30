/*
 * The hotels of the three launch journeys, for the stay cards and the hotel
 * pop-ups on the journey pages (Ishika's notes of 9 Nov 2026, item 23, and the
 * owner's decision of 18 Nov 2026).
 *
 * Each record holds the hotel's own website, short write-ups for the tabs its
 * official information supports, and its photographs. The write-ups are our
 * own words, written from the facts the hotel publishes on its official site
 * (for the NH Collection hotels, whose pages refuse automated readers, from
 * the group's own newsroom and website, Minor Hotels); nothing in them comes
 * from anywhere else.
 * The photographs come from the hotel's official website or its group's
 * official image servers, saved under public/images/hotels/<id>/ at up to
 * 2400px wide (2560px for the three added on 25 Nov); each carries the credit
 * the hotel gives and the page it was taken from, and each is listed on
 * /credits.
 *
 * Marc's review of 23 Nov 2026: on Swiss Elegance, Hotel Schweizerhof Luzern
 * replaces the Mandarin Oriental Palace in Lucerne, The Omnia replaces the
 * Grand Hotel Zermatterhof in Zermatt, and Villa e Palazzo Aminta replaces
 * Hotel La Palma in Stresa. Their photographs are from their own websites
 * (the owner's approval of 25 Nov; the hotels' own approval is pending
 * through Ishika). Villa e Palazzo Aminta's site offers its photographs at
 * 1024px (its view of the villa at 1600px), so they are shown at that size
 * until the hotel sends larger ones.
 *
 * Ishika's change list of 28 Nov 2026 (item 8) and Marc's voice note: every
 * photograph carries its tab, each tab of the pop-up shows only its own, and a
 * tab without photographs is not shown; a hotel's card is the photograph
 * marked `card` (`hotelCardPhoto`). The Swiss Elegance hotels' "The Hotel"
 * tabs open with Marc's own descriptions (point 14 of his reply).
 *
 * For the hotels of Italy Uncovered, The Adriatic Collection and The Soul of
 * Sicily, the empty tabs were filled from the same official sources, and the
 * Hotel Excelsior Dubrovnik now shows its own photographs, from its page on
 * adriaticluxuryhotels.com. Where a hotel's site shows its town only in agency
 * photographs, Nearby shows a licensed photograph of the town instead
 * (`place: true`, with its own credit; Wikimedia Commons or the site's library).
 */

/** The tabs a hotel pop-up can have, in the order they appear. */
export type HotelTabId = 'hotel' | 'rooms' | 'dining' | 'spa' | 'nearby';

/** Each tab's label in the pop-up. */
export const hotelTabLabels: Record<HotelTabId, string> = {
  hotel: 'The Hotel',
  rooms: 'The Rooms',
  dining: 'Dining',
  spa: 'Spa & Wellness',
  nearby: 'Nearby',
};

export type HotelPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * The tab the photograph belongs with: each tab of the pop-up shows its own
   * photographs only (Ishika's change list of 28 Nov 2026, item 8, and Marc's
   * voice note: "Rooms shows rooms, Dining shows the restaurants and Spa shows
   * the spa"). 'hotel': the outside, the lobby and the setting; 'rooms': rooms
   * and suites only; 'dining': restaurants and bars only; 'spa': the spa, a
   * pool or the gym only; 'nearby': the area around the hotel.
   */
  tab: HotelTabId;
  /**
   * The photograph for the hotel's card on the journey pages and elsewhere
   * (see `hotelCardPhoto`); without one, the first 'hotel' photograph.
   */
  card?: boolean;
  /** The credit as the hotel (or the library) gives it. */
  credit: string;
  /** The page the photograph was taken from. */
  source: string;
  /**
   * A licensed photograph of the town from the site's own library, with its
   * own credit: a Nearby photograph, or one shown until the hotel's own
   * photographs are supplied.
   */
  place?: boolean;
};

export type HotelRecord = {
  id: string;
  /** The name as the journey lists it. */
  name: string;
  /** The stay it belongs to, as the journey lists it ("Lucerne"). */
  place: string;
  country: string;
  /** The hotel's official website. */
  url: string;
  /**
   * The tabs the hotel's official information supports, each one to three
   * sentences. List only what the hotel has (no Spa tab for a hotel without
   * a spa); a tab none of the photographs carries is not shown either.
   */
  tabs: { id: HotelTabId; text: string }[];
  /** Each carries its tab; one may be marked as the hotel's card (`card`). */
  photos: HotelPhoto[];
};

/** The photographs of one of a hotel's tabs, in their order. */
export const hotelTabPhotos = (hotel: HotelRecord, tab: HotelTabId): HotelPhoto[] =>
  hotel.photos.filter((photo) => photo.tab === tab);

/**
 * The tabs a hotel's pop-up shows: those of its `tabs` that have at least one
 * photograph, in their order. A tab without photographs is left out rather
 * than shown with a placeholder (Ishika's change list of 28 Nov 2026, item 8).
 */
export const hotelShownTabs = (hotel: HotelRecord): HotelRecord['tabs'] =>
  hotel.tabs.filter((tab) => hotel.photos.some((photo) => photo.tab === tab.id));

/**
 * The photograph for a hotel's card, on the journey pages and elsewhere: the
 * one marked `card`, else its first 'hotel' photograph, else its first.
 */
export const hotelCardPhoto = (hotel: HotelRecord): HotelPhoto | undefined =>
  hotel.photos.find((photo) => photo.card) ??
  hotel.photos.find((photo) => photo.tab === 'hotel') ??
  hotel.photos[0];

type Shot = Omit<HotelPhoto, 'credit' | 'source'> & { source?: string };

/** A hotel's photographs, all under one credit and, unless a photograph says otherwise, from one page. */
const shots = (credit: string, source: string, list: Shot[]): HotelPhoto[] =>
  list.map((shot) => ({ ...shot, credit, source: shot.source ?? source }));

export const hotels: HotelRecord[] = [
  /* -- The Rhythm of Southern Africa ------------------------------------------------
     Marc's email of 28 Nov 2026. Each hotel's "The Hotel" tab opens with Marc's
     own description of it; the other tabs are our words from the facts the hotel
     publishes. Photographs from each hotel's official website: Cape Grace's
     media centre (capegrace.com, its image server dq5r178u4t83b.cloudfront.net),
     kapama.com and palmriverhotel.com. Kapama River Lodge's suite photographs
     show the lodge's suites in general: Marc asks for the suite category
     offered to our guests, still to be confirmed with Liberty Southern Africa. */
  {
    id: 'cape-grace-cape-town',
    name: 'Cape Grace, A Fairmont Managed Hotel',
    place: 'Cape Town',
    country: 'South Africa',
    url: 'https://www.capegrace.com/',
    tabs: [
      {
        id: 'hotel',
        text: 'Waterfront elegance in the heart of the Mother City. Beautifully situated within Cape Town’s iconic V&A Waterfront, Cape Grace offers an extraordinary combination of refined hospitality, contemporary elegance and authentic South African character. With its beautiful marina setting, elegant interiors and views toward Table Mountain, the hotel provides an exceptional base from which to discover Cape Town and its surrounding regions. Its location also allows guests to independently explore the vibrant waterfront, with its restaurants, cafés, boutiques and beautiful harbor atmosphere. Following our days discovering the Cape Peninsula, Cape Winelands and Cape Town’s cultural treasures, Cape Grace becomes our own welcoming sanctuary in the heart of the city.',
      },
      {
        id: 'rooms',
        text: '113 rooms and suites in a calm, contemporary style, looking out over the working harbor, the yacht marina or Table Mountain; some open onto a step-out balcony.',
      },
      {
        id: 'dining',
        text: 'Heirloom Restaurant serves modern South African cuisine, inspired by heritage recipes and seasonal produce, overlooking the marina toward Table Mountain, with sommelier-led wine tastings. Bascule Bar, on the edge of the hotel’s private marina, holds more than 500 whiskies from around the world, and the Library Lounge serves coffee and cocktails.',
      },
      {
        id: 'spa',
        text: 'Fairmont Spa draws on the Cape’s coastal elements and indigenous botanicals, with a halotherapy salt room, a sauna, a steam room, a sensation shower and a couples’ suite. The heated outdoor pool on the hotel’s quay is open all year, and the Fairmont Fit gym completes it.',
      },
      {
        id: 'nearby',
        text: 'Cape Grace stands on a private quay in the V&A Waterfront, among its restaurants, cafés and boutiques, with Table Mountain rising beyond the marina. The concierge arranges reservations and tours across the city and the Cape.',
      },
    ],
    photos: shots('© Cape Grace, A Fairmont Managed Hotel', 'https://www.capegrace.com/', [
      {
        src: '/images/hotels/cape-grace-cape-town/01-hotel-on-the-marina.jpg',
        alt: 'Cape Grace on its quay in the V&A Waterfront, a motor yacht moored before the hotel’s terracotta facade',
        width: 2560,
        height: 1832,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/cape-grace-cape-town/02-lobby-lounge.jpg',
        alt: 'The lobby lounge: cream armchairs and green velvet stools around a round table beneath arched mirrors',
        width: 2200,
        height: 1200,
        tab: 'hotel',
        source: 'https://www.capegrace.com/media-centre/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/03-room-with-table-mountain-view.jpg',
        alt: 'A guest room with French doors open to a balcony over the marina, Table Mountain beyond',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://www.capegrace.com/media-centre/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/04-fairmont-harbour-view-room.jpg',
        alt: 'A Fairmont Harbour View room: a king bed, an ottoman and armchairs on a patterned rug by the window',
        width: 2200,
        height: 1200,
        tab: 'rooms',
        source: 'https://www.capegrace.com/rooms/fairmont-harbour-view/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/05-heirloom-restaurant.jpg',
        alt: 'Heirloom Restaurant beneath woven pendant lights, a bar dressed with flowers among the laid tables',
        width: 2200,
        height: 1200,
        tab: 'dining',
        source: 'https://www.capegrace.com/restaurant/heirloom-restaurant/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/06-bascule-bar.jpg',
        alt: 'A corner of Bascule Bar: green bar stools at a counter set with bottles, wood-paneled cabinets behind',
        width: 2200,
        height: 1200,
        tab: 'dining',
        source: 'https://www.capegrace.com/media-centre/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/07-pool.jpg',
        alt: 'The heated outdoor pool and its loungers before the hotel, Table Mountain behind',
        width: 2200,
        height: 1200,
        tab: 'spa',
        source: 'https://www.capegrace.com/hotel-facilities/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/08-fairmont-spa.jpg',
        alt: 'Two heated loungers beside a glowing salt wall in the Fairmont Spa',
        width: 2200,
        height: 1200,
        tab: 'spa',
        source: 'https://www.capegrace.com/media-centre/',
      },
      {
        src: '/images/hotels/cape-grace-cape-town/09-waterfront-and-table-mountain.jpg',
        alt: 'The V&A Waterfront at dusk, the hotel by the water and Table Mountain lit pink above the city',
        width: 2200,
        height: 1238,
        tab: 'nearby',
      },
    ]),
  },
  {
    id: 'kapama-river-lodge',
    name: 'Kapama River Lodge',
    place: 'Kapama',
    country: 'South Africa',
    url: 'https://kapama.com/kapama-river-lodge/',
    tabs: [
      {
        id: 'hotel',
        text: 'Contemporary safari luxury in the heart of the African wilderness. Set within the extraordinary landscapes of Kapama Private Game Reserve, River Lodge combines the magic of an authentic African safari with contemporary luxury, exceptional hospitality and beautiful natural surroundings. Our stay invites guests to fully embrace the rhythm of the wilderness, from early morning wildlife encounters and golden afternoon game drives to peaceful moments spent enjoying the lodge. Beautifully appointed suites, inviting outdoor spaces, exceptional dining and the opportunity to unwind between safari experiences make Kapama an integral part of our African adventure. Here, the wilderness is not simply something we visit. It becomes part of our everyday experience.',
      },
      {
        id: 'rooms',
        text: 'Spacious, air-conditioned suites in a blend of rustic elegance and contemporary African design, each looking out over the reserve from a private patio or balcony, with a deep-soaking bath facing the bush.',
      },
      {
        id: 'dining',
        text: 'Modern African cuisine in several settings: Xitsumbeni for breakfast, lunch and dinner, with its fireplaces and open-air firepits under the stars; the open-sided Boma around a roaring fire; and Siyadla by its fireplace. The lodge’s cellar holds more than 600 South African wines.',
      },
      {
        id: 'spa',
        text: 'The River Lodge Spa & Wellness Centre, among Africa’s renowned safari spas, has treatment rooms set in the bushveld, a lap pool, a steam room, hydrotherapy baths and a gym. The main pool has its own cocktail bar, and the River Bar’s rim-flow pool looks toward a watering hole that elephants visit.',
      },
      {
        id: 'nearby',
        text: 'Kapama Private Game Reserve covers 15,000 hectares of bushveld in the Greater Kruger, home to the Big Five and some 350 bird species. Twice-daily game drives in open vehicles, with a guide and an assistant guide, set out from the lodge.',
      },
    ],
    photos: shots('© Kapama Private Game Reserve', 'https://kapama.com/kapama-river-lodge/', [
      {
        src: '/images/hotels/kapama-river-lodge/01-entrance-at-dusk.jpg',
        alt: 'A thatched entrance pavilion at Kapama at dusk, the Kapama name on a stone wall and the bush around it',
        width: 2000,
        height: 1333,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/kapama-river-lodge/02-entrance-lounge.jpg',
        alt: 'A lounge under a high thatched roof, cream armchairs before lit niches and the stone walls of the lodge',
        width: 1600,
        height: 1080,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/kapama-river-lodge/03-tamboti-superior-suite.jpg',
        alt: 'A suite at Kapama River Lodge: a wide bed and armchairs before glass doors onto a balcony over the bush',
        width: 2000,
        height: 1334,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/kapama-river-lodge/04-suite.jpg',
        alt: 'A suite under a beamed ceiling, the bed facing open glass doors and the bushveld beyond',
        width: 2560,
        height: 1690,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/kapama-river-lodge/05-boma.jpg',
        alt: 'The lodge’s open-air Boma at dusk, a fire burning in its pit before the lit dining pavilion',
        width: 1920,
        height: 850,
        tab: 'dining',
      },
      {
        src: '/images/hotels/kapama-river-lodge/06-siyadla.jpg',
        alt: 'Siyadla’s dining room, tables laid before a stone fireplace with a fire burning',
        width: 1600,
        height: 1080,
        tab: 'dining',
      },
      {
        src: '/images/hotels/kapama-river-lodge/07-main-pool-and-cocktail-bar.jpg',
        alt: 'The lodge’s main pool and cocktail bar from the air, loungers along the water and the bush around',
        width: 1519,
        height: 966,
        tab: 'spa',
      },
      {
        src: '/images/hotels/kapama-river-lodge/08-spa-pool.jpg',
        alt: 'The spa’s lap pool between thatched treatment rooms under a cloudy sky',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
      {
        src: '/images/hotels/kapama-river-lodge/09-elephant-on-the-reserve.jpg',
        alt: 'An elephant in tall golden grass on Kapama Private Game Reserve',
        width: 1600,
        height: 1080,
        tab: 'nearby',
        source: 'https://kapama.com/',
      },
      {
        src: '/images/hotels/kapama-river-lodge/10-rhinos-on-a-game-drive.jpg',
        alt: 'Two white rhinos crossing a track in front of guests in an open game-drive vehicle',
        width: 1980,
        height: 1080,
        tab: 'nearby',
        source: 'https://kapama.com/game-drives/',
      },
    ]),
  },
  {
    id: 'palm-river-hotel-victoria-falls',
    name: 'Palm River Hotel',
    place: 'Victoria Falls',
    country: 'Zimbabwe',
    url: 'https://www.palmriverhotel.com/',
    tabs: [
      {
        id: 'hotel',
        text: 'Contemporary riverside elegance on the banks of the Zambezi. Beautifully situated along the banks of the mighty Zambezi River, Palm River Hotel offers a contemporary luxury retreat surrounded by the extraordinary natural beauty of Zimbabwe. Its elegant architecture, spacious outdoor areas and tranquil riverside setting provide the perfect environment in which to relax following our adventures in Zimbabwe, Zambia and Botswana. Rather than changing hotels or safari lodges as we explore the region, we return each evening to the comfort and familiarity of this exceptional property. From leisurely breakfasts and riverside sunsets to relaxing afternoons beside the pool, Palm River Hotel allows us to experience another beautiful rhythm of African life.',
      },
      {
        id: 'rooms',
        text: '73 rooms and suites, designed to bring the outside in with natural tones, locally sourced materials and artwork from the region. Every Deluxe Room has a private balcony over the riverside gardens and the Zambezi, and a contemporary bathroom with an open shower and a double vanity.',
      },
      {
        id: 'dining',
        text: 'The grand dining hall, with its tall ceilings, parquet floor and sliding doors onto the river, serves breakfast, lunch and dinner from fresh, local ingredients, and flows onto a veranda and an al fresco terrace under the trees. The Zambezi River Deck hosts African barbecue-style dinners by the water, and the outdoor bar is open from 10 am to 10 pm.',
      },
      {
        id: 'spa',
        text: 'A 34 m infinity pool runs parallel to the Zambezi, with a 24 m lap pool and a shallow splash pool, lit at night. The spa looks out over the river, with aromatherapy treatments, massages, manicures and pedicures, and the gym stands by the hotel’s walking and running track.',
      },
      {
        id: 'nearby',
        text: 'Victoria Falls is only 4 km away: on a clear, quiet day its thunder and spray reach the hotel. Ra-Ikane river cruises, at sunset among others, leave from the jetty in front of the hotel, and a complimentary shuttle runs to Victoria Falls town and the falls’ rainforest.',
      },
    ],
    photos: shots('© The Palm River Hotel', 'https://www.palmriverhotel.com/', [
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/01-hotel-on-the-zambezi.jpg',
        alt: 'Palm River Hotel from the air at dusk, its lit buildings among the trees on the bank of the Zambezi',
        width: 2560,
        height: 1707,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/02-entrance.jpg',
        alt: 'A white timber building with verandas at the hotel, a path winding through planted gardens',
        width: 2000,
        height: 1333,
        tab: 'hotel',
        source: 'https://www.palmriverhotel.com/gallery/',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/03-deluxe-room.jpg',
        alt: 'A Deluxe Room: the bed, a writing desk and glass doors onto a balcony over the river',
        width: 2048,
        height: 1365,
        tab: 'rooms',
        source: 'https://www.palmriverhotel.com/deluxe-rooms/',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/04-deluxe-room-balcony.jpg',
        alt: 'A Deluxe Room’s balcony with an armchair, looking over the trees to the Zambezi',
        width: 2048,
        height: 1365,
        tab: 'rooms',
        source: 'https://www.palmriverhotel.com/deluxe-rooms/',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/05-riverside-dining-deck.jpg',
        alt: 'Tables laid on the riverside dining deck at dusk, lanterns lit beside the Zambezi',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/06-restaurant-veranda.jpg',
        alt: 'A table laid on the restaurant’s veranda, the gardens and the river beyond',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://www.palmriverhotel.com/dining/',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/07-pool.jpg',
        alt: 'The pool among palms and tall trees, the Zambezi beyond the lawn',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/08-spa.jpg',
        alt: 'A spa treatment room with two massage beds by tall windows onto the trees',
        width: 1900,
        height: 1300,
        tab: 'spa',
        source: 'https://www.palmriverhotel.com/facilities/',
      },
      {
        src: '/images/hotels/palm-river-hotel-victoria-falls/09-sunset-cruise.jpg',
        alt: 'A Ra-Ikane cruise boat on the Zambezi at sunset',
        width: 2048,
        height: 1365,
        tab: 'nearby',
        source: 'https://www.palmriverhotel.com/experiences/',
      },
    ]),
  },

  /* -- Swiss Elegance, Italian Lakes & Milanese Flair --------------------------- */
  {
    id: 'schweizerhof-luzern',
    name: 'Hotel Schweizerhof Luzern',
    place: 'Lucerne',
    country: 'Switzerland',
    url: 'https://www.schweizerhof-luzern.ch/en',
    tabs: [
      {
        id: 'hotel',
        // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
        text: 'Gracing the shores of Lake Lucerne since 1845, this legendary five-star hotel embodies timeless Swiss elegance and generations of family hospitality. Once a retreat for Mark Twain, Leo Tolstoy and Richard Wagner, it remains an enchanting landmark at the heart of Lucerne’s vibrant cultural scene.',
      },
      {
        id: 'rooms',
        text: '101 rooms and suites of 25 to 65 m², each telling the story of someone who stayed here. The Lucerne Luxury Suites look straight out over the lake to the mountains, some from a balcony.',
      },
      {
        id: 'dining',
        text: 'Brasserie VICO brings French brasserie classics and Swiss and international dishes to the hotel’s historic rooms, and the Schweizerhof Bar has piano music every day and a sun terrace in summer. VILLA Schweizerhof, the hotel’s restaurant in a lakeside park, holds 13 Gault&Millau points.',
      },
      {
        id: 'spa',
        text: 'A wellness area on the fifth floor with a Finnish sauna, a bio sauna and experience showers looking out over Lake Lucerne, massages by appointment and a Technogym fitness room.',
      },
      {
        id: 'nearby',
        text: 'The hotel stands on the Schweizerhofquai: the car-free Old Town, the Chapel Bridge, the KKL and the lake steamers toward Mount Rigi and Mount Pilatus are all a walk away.',
      },
    ],
    photos: shots('© Hotel Schweizerhof Luzern', 'https://www.schweizerhof-luzern.ch/en', [
      {
        src: '/images/hotels/schweizerhof-luzern/01-hotel-at-blue-hour.jpg',
        alt: 'Hotel Schweizerhof Luzern lit up at dusk on the Schweizerhofquai, its facade and the Swiss flag reflected in Lake Lucerne',
        width: 2560,
        height: 1702,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/schweizerhof-luzern/07-hotel-from-the-air.jpg',
        alt: 'The hotel from the air at dusk, its lit facade above the tree-lined promenade and a jetty on Lake Lucerne',
        width: 2560,
        height: 1501,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/05-staircase.jpg',
        alt: 'The hotel’s historic staircase from above, a red runner winding down beside a wrought-iron balustrade',
        width: 2560,
        height: 1612,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/02-lucerne-luxury-suite.jpg',
        alt: 'A Lucerne Luxury Suite: a chandelier, a chaise longue and balcony doors open to the lake',
        width: 2560,
        height: 1706,
        tab: 'rooms',
        source: 'https://www.schweizerhof-luzern.ch/en/rooms/lucerne-luxury-suite',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/03-lifestyle-junior-suite.jpg',
        alt: 'A Lifestyle Junior Suite, a line about music written on the wall above the bed, an arched window onto the lake',
        width: 2560,
        height: 1706,
        tab: 'rooms',
        source: 'https://www.schweizerhof-luzern.ch/en/rooms/lifestyle-junior-suite',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/04-brasserie-vico.jpg',
        alt: 'Brasserie VICO beneath stucco ceilings and chandeliers, velvet banquettes along the laid tables',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://www.schweizerhof-luzern.ch/en/restaurants-bar',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/08-schweizerhof-bar.jpg',
        alt: 'The Schweizerhof Bar beneath chandeliers and a gilded ceiling, bar stools along the counter',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://www.schweizerhof-luzern.ch/en/restaurants-bar/schweizerhof-bar',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/09-sauna.jpg',
        alt: 'The sauna lined in pale wood, warm lights either side of a window strip',
        width: 2560,
        height: 1612,
        tab: 'spa',
        source: 'https://www.schweizerhof-luzern.ch/en/wellness/fitness-sauna',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/10-fitness-room.jpg',
        alt: 'The fitness room: exercise bikes and cross trainers in a bright white room',
        width: 2560,
        height: 1612,
        tab: 'spa',
        source: 'https://www.schweizerhof-luzern.ch/en/wellness/fitness-sauna',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/06-chapel-bridge.jpg',
        alt: 'Lucerne’s Chapel Bridge and Water Tower on the Reuss at dusk, the old town behind',
        width: 2560,
        height: 1612,
        tab: 'nearby',
        source: 'https://www.schweizerhof-luzern.ch/en/luzern',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/11-lucerne-from-above.jpg',
        alt: 'Lucerne from above, a covered wooden bridge across the Reuss in the old town, the mountains beyond',
        width: 2560,
        height: 1612,
        tab: 'nearby',
        source: 'https://www.schweizerhof-luzern.ch/en/luzern',
      },
    ]),
  },
  {
    id: 'bergwelt-grindelwald',
    name: 'Hotel Bergwelt Grindelwald',
    place: 'Grindelwald',
    country: 'Switzerland',
    url: 'https://bergwelt-grindelwald.com/en/',
    tabs: [
      {
        id: 'hotel',
        // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
        text: 'Nestled in the heart of Grindelwald, this sophisticated alpine retreat blends natural Swiss craftsmanship with contemporary design, framed by breathtaking views of the Eiger, Mönch and Jungfrau. A distinguished member of The Living Circle.',
      },
      {
        id: 'rooms',
        text: '90 rooms, suites and residences, each with a private balcony facing the mountains. The Eiger View rooms and suites look straight at the Eiger.',
      },
      {
        id: 'dining',
        text: 'BG’s Grill cooks over a wood fire, Almer’s serves fondue in honor of the mountain guide Christian Almer, and the Seven Spirits Bar mixes its own signature cocktails. The Other Club is a fireside lounge for cigars.',
      },
      {
        id: 'spa',
        text: 'The Fire & Ice Spa is for adults (16 and over): four saunas, a steam bath, indoor and outdoor pools, an ice fountain and a rest room with mountain views. Guests reserve a 90-minute visit on arrival.',
      },
      {
        id: 'nearby',
        text: 'Grindelwald lies at the foot of the Eiger, with mountain railways and cable cars climbing from the village into the Jungfrau region.',
      },
    ],
    photos: shots('© Bergwelt Grindelwald', 'https://bergwelt-grindelwald.com/en/', [
      {
        src: '/images/hotels/bergwelt-grindelwald/01-chalets-and-pool.jpg',
        alt: 'Bergwelt Grindelwald’s timber chalet buildings above a steaming outdoor pool, snowy peaks behind',
        width: 2400,
        height: 2355,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/02-lounge.jpg',
        alt: 'The lounge: orange armchairs and a long sofa beneath a timber ceiling and globe lights',
        width: 2400,
        height: 1601,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/07-room-with-mountain-view.jpg',
        alt: 'A guest room with a wide bed and orange armchairs, floor-to-ceiling windows onto snowy slopes and forest',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/08-suite-with-fireplace.jpg',
        alt: 'A suite beneath timber beams, a hanging fireplace between the bed and a red sofa',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/09-residence-living-room.jpg',
        alt: 'A residence’s living room with deep sofas and sheepskins, its balcony looking out to the mountains',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/03-grill-restaurant.jpg',
        alt: 'A restaurant table laid with glasses and folded napkins, red banquettes and checked chairs around it',
        width: 2400,
        height: 1600,
        tab: 'dining',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/04-pinte.jpg',
        alt: 'A wood-paneled dining corner, a table for four laid beside the window',
        width: 2400,
        height: 1601,
        tab: 'dining',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/11-bar.jpg',
        alt: 'The bar: leather stools along a lit counter, bottles and wine shelves behind',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/05-spa-fireplace.jpg',
        alt: 'A spa rest room lined in pale wood, a round hanging fireplace in the middle',
        width: 2400,
        height: 1601,
        tab: 'spa',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/10-spa-pool.jpg',
        alt: 'The spa’s indoor pool in low light, two loungers beside the water and tall windows behind',
        width: 2560,
        height: 1707,
        tab: 'spa',
        source: 'https://bergwelt-grindelwald.com/en/fire-ice-spa/',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/06-eiger-view.jpg',
        alt: 'The Eiger framed by a window, chalet roofs in the foreground',
        width: 2400,
        height: 1601,
        tab: 'nearby',
      },
    ]),
  },
  {
    id: 'fairmont-montreux',
    name: 'Fairmont Le Montreux Palace',
    place: 'Montreux',
    country: 'Switzerland',
    url: 'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
    tabs: [
      {
        id: 'hotel',
        // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
        text: 'An enchanting Belle Époque palace gracing the shores of Lake Geneva since 1906, where timeless grandeur meets spectacular Alpine views and refined Swiss hospitality.',
      },
      {
        id: 'rooms',
        text: '236 rooms and suites, many with a balcony over the lake and the Alps. Renovated rooms borrow their soft colors from the lake, and the bathrooms carry Le Labo products.',
      },
      {
        id: 'dining',
        text: 'The Montreux Jazz Café takes its spirit from the festival, Funky Claude’s Bar has live music from Thursday to Saturday, and in summer La Terrasse du Petit Palais serves Mediterranean dishes above the lake. Breakfast is at La Palmeraie, looking over the water.',
      },
      {
        id: 'spa',
        text: 'A 2,000 m² Fairmont Spa with indoor and outdoor pools and treatments by Swiss Perfection.',
      },
      {
        id: 'nearby',
        text: 'The hotel looks over Lake Geneva from the heart of Montreux; Chillon Castle and the Lavaux vineyard terraces are a short trip along the shore.',
      },
    ],
    photos: shots(
      '© Fairmont Hotels & Resorts, part of Accor',
      'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
      [
        {
          // Marc asked for a photograph of the palace on the lake (28 Nov
          // 2026): the hotel's own aerial, its card in place of the facade.
          src: '/images/hotels/fairmont-montreux/07-palace-on-the-lake.jpg',
          alt: 'Fairmont Le Montreux Palace from the air, its yellow Belle Époque facade and gardens on the shore of Lake Geneva, Montreux on the hillside behind',
          width: 2560,
          height: 1918,
          tab: 'hotel',
          card: true,
        },
        {
          src: '/images/hotels/fairmont-montreux/01-belle-epoque-facade.jpg',
          alt: 'The Belle Époque facade of Fairmont Le Montreux Palace, the Swiss flag on its roof',
          width: 2400,
          height: 1601,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/fairmont-montreux/02-grand-hall.jpg',
          alt: 'A high Belle Époque hall with chandeliers, arched windows and a grand piano',
          width: 2400,
          height: 1601,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/fairmont-montreux/03-lake-view-room.jpg',
          alt: 'A light guest room in soft blues, a balcony door open to Lake Geneva',
          width: 2400,
          height: 1601,
          tab: 'rooms',
          source:
            'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/rooms.html',
        },
        {
          src: '/images/hotels/fairmont-montreux/08-suite-living-room.jpg',
          alt: 'A suite’s living room in blues beneath a crystal chandelier, a tall window between long curtains',
          width: 2560,
          height: 1921,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/fairmont-montreux/04-glass-roofed-restaurant.jpg',
          alt: 'A restaurant under a glass roof, tables laid beside tall windows on the lake',
          width: 2400,
          height: 1601,
          tab: 'dining',
        },
        {
          src: '/images/hotels/fairmont-montreux/09-funky-claudes-bar.jpg',
          alt: 'Funky Claude’s Bar: a bartender behind the long wooden bar, leather stools along the counter',
          width: 2560,
          height: 1707,
          tab: 'dining',
          source:
            'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/dining.html',
        },
        {
          src: '/images/hotels/fairmont-montreux/05-indoor-pool.jpg',
          alt: 'The indoor pool, guests in the water and daylight through the windows',
          width: 2400,
          height: 1601,
          tab: 'spa',
          source:
            'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/wellness.html',
        },
        {
          src: '/images/hotels/fairmont-montreux/10-fitness-lake-view.jpg',
          alt: 'The fitness room, a row of treadmills facing tall windows onto the gardens',
          width: 2560,
          height: 1707,
          tab: 'spa',
          source:
            'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/wellness.html',
        },
        {
          src: '/images/hotels/fairmont-montreux/06-balcony-lake-view.jpg',
          alt: 'A wrought-iron balcony above the gardens, Lake Geneva and the Alps beyond',
          width: 2400,
          height: 1601,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/fairmont-montreux/11-boat-on-lake-geneva.jpg',
          alt: 'A classic wooden motorboat crossing Lake Geneva, the mountains on the far shore',
          width: 2560,
          height: 1708,
          tab: 'nearby',
        },
      ],
    ),
  },
  {
    id: 'the-omnia-zermatt',
    name: 'The Omnia',
    place: 'Zermatt',
    country: 'Switzerland',
    url: 'https://the-omnia.com/en',
    tabs: [
      {
        id: 'hotel',
        // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
        text: 'Perched high above the charming, car-free village of Zermatt, THE OMNIA is an exceptional mountain retreat where contemporary alpine elegance meets warm, intuitive hospitality. Recognized as Switzerland’s Leading Boutique Hotel for ten consecutive years.',
      },
      {
        id: 'rooms',
        text: 'Light-filled rooms and suites, each with a balcony facing the village, the Matterhorn or the rock, furnished with 20th-century design classics and pieces made in the Valais. Some have an open fireplace, a cedar tub, a bay-window bath or a private sauna.',
      },
      {
        id: 'dining',
        text: 'Dinner in the restaurant feels like an evening at a friend’s home, with seasonal Alpine cooking by chef Markian Barmettler (three forks from Falstaff). The sun terrace has the Matterhorn for a neighbor, and the lounge has art books and an open fire.',
      },
      {
        id: 'spa',
        text: 'A spa kept for hotel guests: an indoor-outdoor pool, saunas, floral and herbal steam rooms and an outdoor whirlpool facing the village and the Matterhorn, with treatments using Aesop and Farfalla products.',
      },
      {
        id: 'nearby',
        text: 'The lodge stands on its rock high above Zermatt’s rooftops, and its own taxi brings guests up from the railway station, the taxi terminal or the heliport.',
      },
    ],
    photos: shots('© THE OMNIA AG', 'https://the-omnia.com/en/gallery', [
      {
        // Marc asked for a brighter photograph of the outside (28 Nov 2026):
        // the hotel's own, from its contact page, cut to a landscape frame
        // from its upright original. The card in place of 01.
        src: '/images/hotels/the-omnia-zermatt/07-lodge-and-matterhorn.jpg',
        alt: 'The Omnia’s timber-clad lodge and glass tower beneath the snow-capped Matterhorn on a clear day',
        width: 2221,
        height: 1665,
        tab: 'hotel',
        card: true,
        source: 'https://the-omnia.com/en/contact',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/01-lodge-above-zermatt.jpg',
        alt: 'The Omnia on its rock above the old timber chalets of Zermatt, a sheer cliff and larch forest behind',
        width: 2560,
        height: 1807,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/03-suite-living-room.jpg',
        alt: 'A suite’s living room, a curved sofa in the sunlight and tall windows onto the snowy roofs of Zermatt',
        width: 2560,
        height: 1715,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/08-design-double-room.jpg',
        alt: 'A Design Double Room: a wide bed with a dark throw, pale wood floors and white curtains across tall windows',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://the-omnia.com/en/stay',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/04-restaurant.jpg',
        alt: 'The restaurant’s wooden tables beneath a timber ceiling, a fire burning in a stone wall',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://the-omnia.com/en/dine',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/09-lounge.jpg',
        alt: 'The lounge: leather armchairs around an open fire in a stone chimney, bookshelves behind',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://the-omnia.com/en/dine',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/02-whirlpool-and-matterhorn.jpg',
        alt: 'A guest in the lodge’s outdoor whirlpool, looking across Zermatt to the Matterhorn',
        width: 2560,
        height: 1707,
        tab: 'spa',
        source: 'https://the-omnia.com/en/relax',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/05-indoor-pool.jpg',
        alt: 'The indoor pool lit turquoise at night, glass walls looking out to the lights of the village',
        width: 2560,
        height: 1707,
        tab: 'spa',
        source: 'https://the-omnia.com/en/relax',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/06-zermatt-at-night.jpg',
        alt: 'Zermatt at night under falling snow, its lit church and snowy chalet roofs seen from above',
        width: 2560,
        height: 1715,
        tab: 'nearby',
      },
      {
        src: '/images/hotels/the-omnia-zermatt/10-matterhorn.jpg',
        alt: 'The Matterhorn wrapped in cloud above snowy slopes and larch forest',
        width: 2560,
        height: 1440,
        tab: 'nearby',
        source: 'https://the-omnia.com/en',
      },
    ]),
  },
  {
    id: 'villa-aminta-stresa',
    name: 'Villa e Palazzo Aminta',
    place: 'Stresa',
    country: 'Italy',
    url: 'https://www.villa-aminta.it/',
    tabs: [
      {
        id: 'hotel',
        text: 'A five-star member of The Leading Hotels of the World on the shore of Lake Maggiore, looking across the Gulf of the Borromean Islands. Beatrice, Roberto and Daniela Zanetta welcome guests to the villa and its park of palms, azaleas, camellias and rhododendrons.',
      },
      {
        id: 'rooms',
        text: 'Rooms and suites look out over the centuries-old park or, from a balcony or a terrace, over the lake to the Borromean Islands. The Liz Taylor Suites remember the actress, a guest of the villa in the 1960s.',
      },
      {
        id: 'dining',
        text: 'Two restaurants cook the regional dishes of Lake Maggiore: I Mori, an Italian bistro of tradition and invention, and the gourmet Le Isole, for breakfast and dinner, with a terrace over the lake.',
      },
      {
        id: 'spa',
        text: 'A pool above the lake with a sun terrace facing the Borromean Islands, and the Grotta Aminta spa, with a steam bath, sensory showers, a whirlpool, massages and beauty treatments.',
      },
      {
        id: 'nearby',
        text: 'Private boat trips to the Borromean Islands leave from the hotel’s own pier, and the concierge books Palazzo Borromeo on Isola Bella and Isola Madre and the gardens of Villa Taranto. Mount Mottarone and the Val Grande National Park are close by for walks.',
      },
    ],
    photos: shots(
      '© Villa e Palazzo Aminta',
      'https://www.villa-aminta.it/en/gallery-lake-maggiore-luxury-resorts',
      [
        {
          src: '/images/hotels/villa-aminta-stresa/01-villa-and-isola-bella.jpg',
          alt: 'Villa e Palazzo Aminta above Lake Maggiore, Isola Bella and the mountains across the water',
          width: 1600,
          height: 824,
          tab: 'hotel',
          card: true,
          source: 'https://www.villa-aminta.it/',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/07-villa-from-the-lake.jpg',
          alt: 'Villa e Palazzo Aminta seen from Lake Maggiore, its cream facades and gardens beneath wooded hills',
          width: 1024,
          height: 768,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/03-veranda.jpg',
          alt: 'A salon beneath a crystal chandelier, pink velvet sofas and floral curtains framing the lake',
          width: 1023,
          height: 768,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/02-junior-suite-lake-view.jpg',
          alt: 'A Junior Suite with painted walls, a balcony door open to the lake and the islands',
          width: 1024,
          height: 768,
          tab: 'rooms',
          source:
            'https://www.villa-aminta.it/en/luxury-hotel-rooms-lake-maggiore-view/junior-suite-lake-view',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/09-liz-taylor-suite.jpg',
          alt: 'A Liz Taylor Suite’s salon: gilded armchairs, red sofas and striped columns, the lake through the windows',
          width: 1024,
          height: 683,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/08-borromea-suite.jpg',
          alt: 'The Borromea Suite’s bedroom, a tall padded headboard and red-and-white striped columns',
          width: 1024,
          height: 683,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/04-i-mori-restaurant.jpg',
          alt: 'The I Mori restaurant, its tables laid inside a wrought-iron glass veranda above the lake',
          width: 1024,
          height: 682,
          tab: 'dining',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/10-le-isole-terrace.jpg',
          alt: 'Tables laid on Le Isole’s terrace above Lake Maggiore, the Borromean Islands and the mountains beyond',
          width: 1024,
          height: 768,
          tab: 'dining',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/05-pool.jpg',
          alt: 'The pool among palms and flowering terraces below the villa’s balconies',
          width: 1024,
          height: 768,
          tab: 'spa',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/11-grotta-aminta-spa.jpg',
          alt: 'The Grotta Aminta spa: a whirlpool lit violet in a rock grotto, loungers beside it',
          width: 1024,
          height: 768,
          tab: 'spa',
        },
        {
          src: '/images/hotels/villa-aminta-stresa/06-isola-bella-at-night.jpg',
          alt: 'Isola Bella and the Borromeo palace lit up at dusk on Lake Maggiore',
          width: 1024,
          height: 768,
          tab: 'nearby',
          source: 'https://www.villa-aminta.it/',
        },
      ],
    ),
  },
  {
    id: 'palazzo-cordusio-milan',
    name: 'Palazzo Cordusio Gran Meliá',
    place: 'Milan',
    country: 'Italy',
    url: 'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
    tabs: [
      {
        id: 'hotel',
        // Marc's description (Ishika's change list of 28 Nov 2026, point 14),
        // and a fact from the hotel's own page.
        text: 'Milan’s first Gran Meliá brings timeless Italian elegance to a magnificent 19th-century palazzo on Piazza Cordusio, designed by Luca Beltrami. Two spectacular rooftop terraces offer enchanting views toward the iconic Duomo.',
      },
      {
        id: 'rooms',
        text: 'Rooms and suites furnished with Rubelli fabrics, the suites also with Molteni pieces. Some suites look onto the Castello Sforzesco or have a balcony facing the Duomo.',
      },
      {
        id: 'dining',
        text: 'Giardino Cordusio is a cocktail bar and restaurant styled as a garden beneath chandeliers, Sachi serves Japanese cuisine and Café Kitsuné specialty coffee and matcha. Isola, on the roof, is the place for an aperitif with a view.',
      },
      {
        id: 'spa',
        text: 'An adults-only spa (18 and over) with a large indoor pool, a water circuit, a sauna, a steam room and a gym.',
      },
      {
        id: 'nearby',
        text: 'The Duomo and the Galleria Vittorio Emanuele II are a few minutes away on foot, with La Scala, the Castello Sforzesco and the fashion district close by.',
      },
    ],
    photos: shots(
      '© Meliá Hotels International',
      'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
      [
        {
          src: '/images/hotels/palazzo-cordusio-milan/01-palazzo-facade.jpg',
          alt: 'The ornate stone facade of the Palazzo Cordusio, its mosaic and clock tower above the street',
          width: 2400,
          height: 1600,
          tab: 'hotel',
        },
        {
          // Cut to a landscape frame from the hotel's upright original.
          src: '/images/hotels/palazzo-cordusio-milan/07-lobby-mosaic.jpg',
          alt: 'The lobby: a classical mosaic of a laurel-crowned woman above the reception, flowers on the desk',
          width: 2560,
          height: 1706,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/02-junior-suite.jpg',
          alt: 'A Junior Suite with a king bed, a chaise longue and a small dining table by the window',
          width: 2400,
          height: 1600,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/08-duomo-view-suite.jpg',
          alt: 'The Duomo View Suite’s bedroom, a white bed against wood paneling beneath floral wall art, the lounge beyond',
          width: 2560,
          height: 1707,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/09-cordusio-suite.jpg',
          alt: 'The Cordusio Suite’s living room beneath a ring chandelier, wood paneling and the bedroom beyond',
          width: 2560,
          height: 1707,
          tab: 'rooms',
        },
        {
          // The card (Marc, 28 Nov 2026: "use the 3rd photo (lobby / lounge)
          // instead of the exterior").
          src: '/images/hotels/palazzo-cordusio-milan/03-giardino-cordusio.jpg',
          alt: 'The Giardino Cordusio restaurant beneath crystal chandeliers, palms and plants between the tables',
          width: 2400,
          height: 1681,
          tab: 'dining',
          card: true,
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/04-rooftop-terrace.jpg',
          alt: 'Isola’s rooftop terrace with armchairs and parasols, Milan’s rooftops and towers beyond',
          width: 2400,
          height: 1602,
          tab: 'dining',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/10-isola-bar.jpg',
          alt: 'The Isola Bar: green stools along a marble counter beneath a sloping wooden ceiling',
          width: 2560,
          height: 1707,
          tab: 'dining',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/05-spa-pool.jpg',
          alt: 'The spa’s indoor pool with a waterfall spout and lounge chairs beneath chandeliers',
          width: 2400,
          height: 1600,
          tab: 'spa',
        },
        {
          src: '/images/hotels/palazzo-cordusio-milan/06-piazza-cordusio.jpg',
          alt: 'Piazza Cordusio and the center of Milan from above, the spires of the Duomo on the skyline',
          width: 2400,
          height: 1350,
          tab: 'nearby',
        },
      ],
    ),
  },

  /* -- Italy Uncovered ------------------------------------------------------------ */
  {
    id: 'majestic-bologna',
    name: 'Grand Hotel Majestic già Baglioni',
    place: 'Bologna',
    country: 'Italy',
    url: 'https://grandhotelmajestic.duetorrihotels.com/en',
    tabs: [
      {
        id: 'hotel',
        text: 'Set in an 18th-century palazzo in central Bologna, the hotel has received guests for more than a century, from royalty and politicians to Nobel laureates and film stars.',
      },
      {
        id: 'rooms',
        text: '106 rooms furnished in Venetian and 19th-century French style with antique pieces. Suites are named after artists such as Giambologna and Guido Reni, and the Giuseppe Verdi Royal Suite after the composer.',
      },
      {
        id: 'dining',
        text: 'I Carracci serves Emilian cooking beneath a 16th-century vaulted ceiling frescoed by the school of the Carracci brothers. Café Marinetti has a pianist, and the hotel keeps a historic wine cellar.',
      },
      {
        id: 'nearby',
        text: 'Bologna’s cathedral, museums, theaters and galleries are a short walk away.',
      },
    ],
    photos: shots(
      '© Grand Hotel Majestic già Baglioni',
      'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/rooms-suites',
      [
        {
          src: '/images/hotels/majestic-bologna/07-hall-fireplace.jpg',
          alt: 'A porter with a luggage trolley, a guest perched on it, beside a marble fireplace and painted wall panels in the hotel’s hall',
          width: 1440,
          height: 800,
          tab: 'hotel',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
        },
        {
          src: '/images/hotels/majestic-bologna/03-frescoed-ceiling.jpg',
          alt: 'A painted Renaissance ceiling with mythological figures in an ornate frame',
          width: 1440,
          height: 800,
          tab: 'hotel',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
        },
        // A suite's terrace, so it belongs with the rooms; it stays the hotel's card.
        {
          src: '/images/hotels/majestic-bologna/01-terrace-over-bologna.jpg',
          alt: 'A suite’s private terrace among plants, Bologna’s red rooftops and towers beyond',
          width: 1440,
          height: 800,
          tab: 'rooms',
          card: true,
        },
        {
          src: '/images/hotels/majestic-bologna/02-junior-suite.jpg',
          alt: 'A Junior Suite with a canopied bed, silk drapes and antique furniture',
          width: 1440,
          height: 800,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/majestic-bologna/08-suite.jpg',
          alt: 'A suite in gold damask: tulips and armchairs among white columns, the bed beneath a canopy beyond',
          width: 1440,
          height: 800,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/majestic-bologna/04-i-carracci.jpg',
          alt: 'The I Carracci restaurant, round tables laid beneath a frescoed vaulted ceiling',
          width: 1440,
          height: 800,
          tab: 'dining',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/i-carracci-restaurant',
        },
        {
          src: '/images/hotels/majestic-bologna/05-majestic-terraces.jpg',
          alt: 'Diners at candlelit tables on a garden terrace at night, chandeliers hanging among the greenery',
          width: 1440,
          height: 800,
          tab: 'dining',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/majestic-terraces',
        },
        {
          src: '/images/hotels/majestic-bologna/09-cafe-marinetti.jpg',
          alt: 'Café Marinetti beneath a stained-glass skylight, yellow velvet armchairs between marble columns',
          width: 1440,
          height: 800,
          tab: 'dining',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/cafe-marinetti',
        },
        {
          src: '/images/hotels/majestic-bologna/06-bologna-from-above.jpg',
          alt: 'Looking straight down from a tower onto Bologna’s streets and red-brick rooftops',
          width: 1440,
          height: 800,
          tab: 'nearby',
          source:
            'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
        },
      ],
    ),
  },
  {
    id: 'quellenhof-lazise',
    name: 'Quellenhof Luxury Resort Lazise',
    place: 'Lake Garda',
    country: 'Italy',
    url: 'https://www.quellenhof-lazise.it/en',
    tabs: [
      {
        id: 'hotel',
        text: 'A five-star resort at Lazise, on the south-eastern shore of Lake Garda, with olive trees, palms and cypresses all around. Children are welcome from the age of four.',
      },
      {
        id: 'rooms',
        text: 'Suites and villas with views of Lake Garda, among them pool villas, and suites whose terraces step straight into the resort’s natural bathing lake.',
      },
      {
        id: 'dining',
        text: 'Gourmet half board with Mediterranean cooking and an international touch, served in the glass-walled Panorama Restaurant. Bistro La Piazza is the casual alternative.',
      },
      {
        id: 'spa',
        text: 'Four pools (one for children, one for adults only, a sports pool and a natural bathing lake), several saunas with daily infusions in a Finnish event sauna, and treatments at the Onda Spa.',
      },
      {
        id: 'nearby',
        text: 'Lazise’s old town, with its Scaliger castle, medieval walls and small harbor, sits on the lake, and the waterfront promenade and boat trips start there.',
      },
    ],
    photos: [
      ...shots(
        '© Quellenhof Luxury Resort Lazise',
        'https://www.quellenhof-lazise.it/en/quellenhof-lazise/impressions',
        [
          {
            src: '/images/hotels/quellenhof-lazise/07-arrival.jpg',
            alt: 'The resort’s driveway at dusk, a stone wall with the Quellenhof sign and its fountain, olive trees and the suites beyond',
            width: 2560,
            height: 1657,
            tab: 'hotel',
          },
          {
            src: '/images/hotels/quellenhof-lazise/08-reception.jpg',
            alt: 'The reception hall: a polished stone floor, low sofas, a lit marble wall and a gallery above',
            width: 2560,
            height: 1585,
            tab: 'hotel',
          },
          {
            src: '/images/hotels/quellenhof-lazise/02-suite-oliva.jpg',
            alt: 'A suite in gray and olive tones, a sofa, armchairs and the bed beyond',
            width: 2400,
            height: 1501,
            tab: 'rooms',
          },
          {
            src: '/images/hotels/quellenhof-lazise/03-suite-terrace-bathing-lake.jpg',
            alt: 'A suite terrace with a whirlpool, stepping straight down to the resort’s bathing lake',
            width: 2400,
            height: 1394,
            tab: 'rooms',
          },
          {
            src: '/images/hotels/quellenhof-lazise/09-penthouse-pool-villa.jpg',
            alt: 'The terrace of a Penthouse Pool Villa at sunset, a dining table, a sofa and the lake on the horizon',
            width: 2560,
            height: 1639,
            tab: 'rooms',
          },
          {
            src: '/images/hotels/quellenhof-lazise/04-panorama-restaurant.jpg',
            alt: 'The glass-walled Panorama Restaurant, white-laid tables and the evening sky outside',
            width: 2400,
            height: 1493,
            tab: 'dining',
          },
          {
            src: '/images/hotels/quellenhof-lazise/10-bistro-la-piazza.jpg',
            alt: 'Bistro La Piazza lit up at night, tables beneath a pergola and in the glass-fronted rooms above, palms in front',
            width: 2560,
            height: 1707,
            tab: 'dining',
          },
          // The resort's pool: the Spa & Wellness tab, and still the hotel's card.
          {
            src: '/images/hotels/quellenhof-lazise/01-resort-pool.jpg',
            alt: 'A long outdoor pool reflecting the sky at sunset, the resort’s glass pavilion beside it',
            width: 2400,
            height: 1549,
            tab: 'spa',
            card: true,
          },
          {
            src: '/images/hotels/quellenhof-lazise/05-onda-spa.jpg',
            alt: 'A dim rest room in the Onda Spa, deep loungers either side of a lit walkway',
            width: 2400,
            height: 1545,
            tab: 'spa',
          },
          {
            src: '/images/hotels/quellenhof-lazise/06-bathing-lake.jpg',
            alt: 'The natural bathing lake with a sandy shore and day beds, the resort’s suites behind',
            width: 2400,
            height: 2237,
            tab: 'spa',
          },
        ],
      ),
      // The hotel's own site shows Lazise only in agency photographs, so a
      // licensed photograph from Wikimedia Commons stands for the town.
      {
        src: '/images/journeys/jy-lazise-harbor.jpg',
        alt: 'Lazise’s harbor on Lake Garda, its pastel houses and café awnings along the quay',
        width: 2560,
        height: 1709,
        tab: 'nearby',
        credit: 'Photo of Lazise: Marie-Lan Nguyen, Wikimedia Commons, CC BY 3.0',
        source: 'https://commons.wikimedia.org/wiki/File:Harbour_Lazise_2015-09-06_n2.jpg',
        place: true,
      },
    ],
  },

  /* -- Italy Uncovered and The Adriatic Collection --------------------------------- */
  /*
   * Marc's confirmation (Ishika's change list of 28 Nov 2026, item 6): both
   * journeys stay at the NH Collection Venezia Grand Hotel Palazzo dei Dogi,
   * in place of the JW Marriott Venice Resort & Spa (whose photographs stay in
   * public/images/hotels/jw-marriott-venice/, used nowhere). nh-collection.com
   * refuses automated readers, so the facts are from the hotel's media kit in
   * the Minor Hotels newsroom and its page on minorhotels.com, and the
   * photographs from that media kit (the pier photograph cropped to a
   * landscape frame). The hotel has no spa, so it has no Spa tab; its Nearby
   * photograph is the canal it stands on, from Wikimedia Commons.
   */
  {
    id: 'nh-collection-venezia-palazzo-dei-dogi',
    name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
    place: 'Venice',
    country: 'Italy',
    url: 'https://www.nh-collection.com/en/hotel/nh-collection-venezia-grand-hotel-palazzo-dei-dogi',
    tabs: [
      {
        id: 'hotel',
        text: 'A five-star hotel in the 17th-century Palazzo Rizzo Patarol, on the quiet Rio Madonna dell’Orto in Cannaregio, one of the most authentic corners of Venice. Once a monastery and later the French and Savoy embassy, the palazzo has been carefully restored, reviving its original frescoes, sculptures and paintings. Behind it lies the Secret Garden, the city’s oldest private botanical garden: more than 2,000 m² laid out in the 18th century by the botanist Lorenzo Patarol, looking out to Murano, San Michele and the distant Alps.',
      },
      {
        id: 'rooms',
        text: '64 rooms and suites, all renovated in 2023, with original coffered ceilings, Murano glass chandeliers, handcrafted details and marble bathrooms, looking out over the canals, the garden or, from some, the lagoon. The Presidential Suite opens directly onto the garden.',
      },
      {
        id: 'dining',
        text: 'Da Lorenzo – Al Giardino Segreto, the restaurant of Michelin-starred chef Paulo Airaudo and listed in the Michelin Guide, seats just 18 for modern Italian tasting menus built on seasonal, local ingredients. The bar, in a historic rowing school, mixes cocktails inspired by the garden, and from late morning to early evening an all-day menu can be served on request in the garden or on the pier overlooking the lagoon.',
      },
      {
        id: 'nearby',
        text: 'Cannaregio’s artisan workshops and boutiques are a few steps from the door, and the Madonna dell’Orto boat stop is a two-minute walk away. From the hotel’s private pier, boat trips cross the lagoon to St. Mark’s Square and Murano, and guests can reserve seats on the hotel’s shuttle to St. Mark’s.',
      },
    ],
    photos: [
      ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/242051/', [
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/01-palazzo-on-the-canal.jpg',
          alt: 'The hotel’s white palazzo on a Cannaregio canal, a burgundy awning over its door and striped mooring poles at the water’s edge',
          width: 2560,
          height: 1707,
          tab: 'hotel',
          card: true,
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/02-private-pier.jpg',
          alt: 'A wooden water taxi drawing up at the hotel’s pier, between striped mooring poles below the burgundy awning',
          width: 2560,
          height: 1704,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/03-secret-garden.jpg',
          alt: 'The Secret Garden: a lawn with loungers and parasols, palms and tall trees around a white villa',
          width: 2560,
          height: 1707,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/04-sala-nobile.jpg',
          alt: 'A salon of the palazzo under a beamed ceiling, glass chandeliers, gilded furniture and portraits in stucco frames',
          width: 2560,
          height: 2488,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/05-presidential-suite-salon.jpg',
          alt: 'The Presidential Suite’s salon: a sofa and striped armchairs before tall windows onto the lagoon, a glass chandelier above',
          width: 2560,
          height: 1707,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/06-presidential-suite-bedroom.jpg',
          alt: 'The Presidential Suite’s bedroom under painted beams, a round window and a wrought-iron balustrade beside the bed',
          width: 2560,
          height: 1707,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/07-bar.jpg',
          alt: 'The hotel bar under wooden beams: a curved counter with yellow stools, armchairs and blue banquettes',
          width: 2560,
          height: 1707,
          tab: 'dining',
        },
      ]),
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/10-rio-madonna-dell-orto.jpg',
        alt: 'The Rio Madonna dell’Orto in Cannaregio, boats moored along a quiet canal between old houses',
        width: 2560,
        height: 1709,
        tab: 'nearby',
        credit: 'Photo of Cannaregio: Didier Descouens, Wikimedia Commons, CC BY-SA 4.0',
        source:
          'https://commons.wikimedia.org/wiki/File:Rio_Madonna_dell%27Orto_(Venice)_East_exposure.jpg',
        place: true,
      },
    ],
  },

  /* -- The Adriatic Collection ------------------------------------------------------ */
  {
    id: 'grand-park-rovinj',
    name: 'Grand Park Hotel Rovinj',
    place: 'Rovinj',
    country: 'Croatia',
    url: 'https://www.maistra.com/properties/grand-park-hotel-rovinj/',
    tabs: [
      {
        id: 'hotel',
        text: 'A Maistra Collection hotel on Rovinj’s eastern shore, its planted terraces stepping down to the marina across from the old town. It is listed on The World’s 50 Best Hotels 2025.',
      },
      {
        id: 'rooms',
        text: '209 rooms and suites in earth tones and natural materials, with Mediterranean plants on the balconies; many look across the sea to the old town or down to the marina.',
      },
      {
        id: 'dining',
        text: 'Seven restaurants and bars, two of them with Michelin stars: Cap Aureo, with Istrian cooking by chef Jeffrey Vella, and Agli Amici Rovinj by Emanuele Scarello. Primi Terreni grills over wood charcoal and has an Istrian deli.',
      },
      {
        id: 'spa',
        text: 'The Albaro Wellness & Spa spreads over two floors, indoors and out, with pools that look toward the old town and the open sea.',
      },
      {
        id: 'nearby',
        text: 'The Lungomare promenade runs along the ground floor of the hotel, and the old town is about 800 meters away around the harbor.',
      },
    ],
    photos: shots(
      '© Maistra Hospitality Group',
      'https://www.maistra.com/properties/grand-park-hotel-rovinj/',
      [
        {
          src: '/images/hotels/grand-park-rovinj/01-terraces-and-marina.jpg',
          alt: 'The hotel’s planted terraces stepping down to the marina at sunset, Rovinj’s old town across the water',
          width: 2400,
          height: 1348,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/grand-park-rovinj/06-rovinj-bay.jpg',
          alt: 'The bay and marina below the hotel from the air at sunset, wooded islands offshore',
          width: 2400,
          height: 1797,
          tab: 'nearby',
        },
        {
          src: '/images/hotels/grand-park-rovinj/02-sea-view-room.jpg',
          alt: 'A guest room with a wide bed and floor-to-ceiling glass onto a balcony and the sea',
          width: 2400,
          height: 1600,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/grand-park-rovinj/08-suite-balcony.jpg',
          alt: 'A guest on a suite’s planted balcony at sunset, a sofa behind her and the bell tower of Rovinj across the water',
          width: 2560,
          height: 1579,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/grand-park-rovinj/03-restaurant-terrace.jpg',
          alt: 'A restaurant terrace at dusk, the lit harbor and the bell tower of Rovinj beyond',
          width: 1800,
          height: 1200,
          tab: 'dining',
        },
        {
          src: '/images/hotels/grand-park-rovinj/09-restaurant-view.jpg',
          alt: 'A restaurant beneath a dark wooden ceiling, its glass walls looking across the bay to Rovinj’s old town',
          width: 2560,
          height: 1479,
          tab: 'dining',
        },
        {
          src: '/images/hotels/grand-park-rovinj/10-marina-terrace.jpg',
          alt: 'Tables laid on a shaded restaurant terrace above the marina, Rovinj’s old town and its bell tower across the water',
          width: 2379,
          height: 1540,
          tab: 'dining',
        },
        {
          src: '/images/hotels/grand-park-rovinj/04-indoor-pool.jpg',
          alt: 'An indoor pool with loungers, glass walls looking out to the old town',
          width: 2400,
          height: 1535,
          tab: 'spa',
        },
        {
          src: '/images/hotels/grand-park-rovinj/05-infinity-pool.jpg',
          alt: 'An infinity pool and sun loungers facing the open sea and the low sun',
          width: 2400,
          height: 1332,
          tab: 'spa',
        },
        {
          src: '/images/hotels/grand-park-rovinj/11-lungomare.jpg',
          alt: 'The Lungomare promenade below the hotel’s terraces in the evening sun, the marina and the old town beyond',
          width: 2400,
          height: 1346,
          tab: 'nearby',
        },
        {
          src: '/images/hotels/grand-park-rovinj/12-rovinj-old-town.jpg',
          alt: 'Rovinj’s old town between pine branches, its colored houses climbing to the church of St Euphemia and its bell tower',
          width: 2560,
          height: 1668,
          tab: 'nearby',
        },
      ],
    ),
  },
  {
    id: 'ambasador-split',
    name: 'Hotel Ambasador Split',
    place: 'Split',
    country: 'Croatia',
    url: 'https://ambasadorsplit.com/en',
    tabs: [
      {
        id: 'hotel',
        text: 'Split’s West Coast promenade is the hotel’s address: the Adriatic in front, Marjan hill rising behind and the Riva a short stroll away. An outdoor pool is kept for hotel guests.',
      },
      {
        id: 'rooms',
        text: 'Rooms from 25 m² with king-size or twin beds; on the first to third floors many have a balcony over the marina or the city. A 110 m² suite looks out to the islands and the Adriatic.',
      },
      {
        id: 'dining',
        text: 'Restaurant Méditerranée gives Dalmatian cooking a modern touch, Bar Split opens onto the promenade, and the rooftop terrace serves dinner above the Riva and Diocletian’s Palace when the weather allows.',
      },
      {
        id: 'spa',
        text: 'The Hacelia Spa has a Finnish sauna, a steam sauna, cold showers and treatments, with a fitness center open from 7 am to 9 pm.',
      },
      {
        id: 'nearby',
        text: 'Diocletian’s Palace and the old town are a walk along the Riva.',
      },
    ],
    // 07 and 10 are the same photographs as 01 and 04, in the larger copies
    // the hotel's site now serves; 01 and 04 are no longer shown.
    photos: shots('© Ambasador Split', 'https://ambasadorsplit.com/en', [
      {
        src: '/images/hotels/ambasador-split/07-pool-terrace.jpg',
        alt: 'The hotel’s pool terrace and parasols, Split’s old town and the mountains across the harbor',
        width: 1920,
        height: 1278,
        tab: 'spa',
      },
      {
        src: '/images/hotels/ambasador-split/08-hotel-on-the-harbor.jpg',
        alt: 'Split from the air above the hotel: the West Coast waterfront, the harbor and the city stretching to the mountains',
        width: 1920,
        height: 1080,
        tab: 'hotel',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
      {
        src: '/images/hotels/ambasador-split/02-sea-view-suite.jpg',
        alt: 'A suite’s sitting room with a corner of windows onto the harbor and the old town',
        width: 1500,
        height: 998,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/03-room-at-dusk.jpg',
        alt: 'A guest room at dusk, a wide window onto the lights of the harbor',
        width: 1500,
        height: 998,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/09-sea-view-room.jpg',
        alt: 'A guest room with a wide bed and a corner of windows onto the turquoise harbor',
        width: 1500,
        height: 1000,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/10-waterfront-dining.jpg',
        alt: 'A table laid on the waterfront among red flowers, Split’s cathedral tower beyond',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/dining',
      },
      {
        src: '/images/hotels/ambasador-split/11-terrace-restaurant.jpg',
        alt: 'Tables laid among tall plants on a terrace of the hotel, the evening sun low over the harbor',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/experiences',
      },
      {
        src: '/images/hotels/ambasador-split/12-bar.jpg',
        alt: 'The hotel bar in the evening, guests at a glowing counter before a lit wall of bottles',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/dining',
      },
      {
        src: '/images/hotels/ambasador-split/05-hacelia-spa.jpg',
        alt: 'The Hacelia Spa’s sauna and showers, lit in pink and blue',
        width: 1920,
        height: 1278,
        tab: 'spa',
        source: 'https://ambasadorsplit.com/en/hacelia-spa',
      },
      {
        src: '/images/hotels/ambasador-split/13-salt-wall-lounge.jpg',
        alt: 'Curved loungers beside a glowing wall of salt bricks in the Hacelia Spa',
        width: 1920,
        height: 1278,
        tab: 'spa',
        source: 'https://ambasadorsplit.com/en/hacelia-spa',
      },
      {
        src: '/images/hotels/ambasador-split/06-split-from-above.jpg',
        alt: 'Split from above: the harbor, the old town’s rooftops and the wooded Marjan hill',
        width: 1920,
        height: 1011,
        tab: 'nearby',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
      {
        src: '/images/hotels/ambasador-split/14-diocletians-palace-from-above.jpg',
        alt: 'Diocletian’s Palace and the cathedral bell tower from the air, the old town’s rooftops and the harbor beyond',
        width: 1920,
        height: 1080,
        tab: 'nearby',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
    ]),
  },
  {
    id: 'excelsior-dubrovnik',
    name: 'Hotel Excelsior Dubrovnik',
    place: 'Dubrovnik',
    country: 'Croatia',
    url: 'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/',
    tabs: [
      {
        id: 'hotel',
        text: 'A five-star hotel on the sea, part of Adriatic Luxury Hotels, whose oldest wing, Villa Odak, dates from 1913. Its guests have ranged from Queen Elizabeth II to Elizabeth Taylor.',
      },
      {
        id: 'rooms',
        text: 'Rooms and suites in the main building and in Villa Odak, many with sea-view balconies facing Lokrum Island; from the bathtubs of the Excelsior Signature Suites you see the walled city.',
      },
      {
        id: 'dining',
        text: 'Sensus serves contemporary cooking with Croatian wines from the hotel’s cellar, Prora is the beach restaurant from June to October, Salin serves breakfast on the terrace, and the Abakus Piano Bar has live music and sea views.',
      },
      {
        id: 'spa',
        text: 'A spa and fitness center with an indoor pool, and a beach on the hotel’s shore.',
      },
      {
        id: 'nearby',
        text: 'The Old Town is about 600 meters away, a five-minute walk to its walls, and Lokrum Island lies just offshore.',
      },
    ],
    // The hotel's own photographs, from its page on adriaticluxuryhotels.com
    // (the gallery's are 1170px wide, the largest the site offers); Nearby keeps
    // the licensed photograph of Dubrovnik already on the site (credits.json,
    // home-jr-adriatic).
    photos: [
      ...shots(
        '© Adriatic Luxury Hotels',
        'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/gallery/',
        [
          {
            src: '/images/hotels/excelsior-dubrovnik/01-hotel-and-old-town.jpg',
            alt: 'The hotel on the rocky shore from the air, Villa Odak beside its modern wing and Dubrovnik’s Old Town beyond',
            width: 1170,
            height: 587,
            tab: 'hotel',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/02-facade.jpg',
            alt: 'The hotel’s white wings and long balconies rising against a blue sky',
            width: 1170,
            height: 878,
            tab: 'hotel',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/03-room-with-old-town-view.jpg',
            alt: 'A guest room with blue armchairs and a corner window onto the sea and Dubrovnik’s Old Town',
            width: 2560,
            height: 1263,
            tab: 'rooms',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/04-villa-odak-balcony-room.jpg',
            alt: 'A Villa Odak room in soft gray, a writing desk and balcony doors open to the sea',
            width: 2560,
            height: 1627,
            tab: 'rooms',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/05-tower-suite.jpg',
            alt: 'A suite’s living room in the evening light, a tufted leather ottoman set with champagne and a palm by the window',
            width: 2560,
            height: 1920,
            tab: 'rooms',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/06-dinner-by-the-sea.jpg',
            alt: 'A table laid by candlelight at the water’s edge, the lit walls of the Old Town across the bay at dusk',
            width: 1920,
            height: 1080,
            tab: 'dining',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/restaurants-and-bars/',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/07-terrace-at-dusk.jpg',
            alt: 'Round tables laid on a stone terrace among palms and olive trees, the Old Town on the shore beyond at dusk',
            width: 1170,
            height: 877,
            tab: 'dining',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/08-restaurant.jpg',
            alt: 'A light dining room with tables laid in white, tall windows onto the sea and Lokrum Island',
            width: 2560,
            height: 1324,
            tab: 'dining',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/restaurants-and-bars/',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/09-indoor-pool.jpg',
            alt: 'The spa’s indoor pool between white pillars, loungers along its edge and a sculpted tree on the far wall',
            width: 1920,
            height: 1080,
            tab: 'spa',
            source:
              'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/wellness-and-spa/',
          },
        ],
      ),
      {
        src: '/images/home/jr-adriatic-dubrovnik-walls.jpg',
        alt: 'Dubrovnik’s defensive walls and old town above the Adriatic',
        width: 2400,
        height: 1602,
        tab: 'nearby',
        credit: 'Photo of Dubrovnik: Diego F. Parra, Pexels',
        source:
          'https://www.pexels.com/photo/defensive-walls-and-the-old-town-of-dubrovnik-16908309/',
        place: true,
      },
    ],
  },
  /* -- The Soul of Sicily (Marc’s brief of 27 Nov 2026) ----------------------------
     Photographs from each hotel’s official website; NH Collection Taormina’s from
     the official media kit of its group, Minor Hotels (nh-hotels.com refuses
     automated downloads). */
  {
    id: 'grand-hotel-des-palmes-palermo',
    name: 'Grand Hotel et des Palmes',
    place: 'Palermo',
    country: 'Italy',
    url: 'https://despalmes.mangias.com/en',
    tabs: [
      {
        id: 'hotel',
        text: 'A historic five-star address in the heart of Palermo, where magnificent interiors, frescoed ceilings, Art Nouveau details and contemporary refinement reflect the city’s rich cultural heritage. Its central location allows guests to step outside and discover Palermo independently. Richard Wagner finished Parsifal under its roof.',
      },
      {
        id: 'rooms',
        text: '100 rooms and suites in the spirit of the Belle Époque, with velvet, inlaid wood and marble, some with a private terrace above the old streets. The 156 m² Richard Wagner Suite has stucco and gold leaf, a crystal chandelier and a grand piano that once belonged to the composer.',
      },
      {
        id: 'dining',
        text: 'In winter the Des Palmes Neobistrot and the Sensus Mixology Bar bring Sicilian cooking and signature cocktails to the Salone degli Specchi, the Ingham family’s old ballroom. The Ouverture Terrace above Palermo’s rooftops, where chef Giuseppe Sole cooks with the seasons and the bar moves in summer, opens for summer 2027.',
      },
      {
        id: 'nearby',
        text: 'The hotel is a starting point for Palermo’s historic center: the Cathedral, the gold mosaics of the Palatine Chapel, Teatro Massimo, the Quattro Canti and the Ballarò, Vucciria and Capo markets. The concierge arranges private transfers, guided tours and tailor-made itineraries.',
      },
    ],
    photos: [
      ...shots('© Grand Hotel et Des Palmes', 'https://despalmes.mangias.com/en', [
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/01-marble-hall.jpg',
          alt: 'The hotel’s entrance hall: stone columns, curving marble steps, a small fountain and a white marble statue before a gilded mirror',
          width: 2560,
          height: 1707,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/07-grand-hall.jpg',
          alt: 'The hotel’s columned hall: a long patterned carpet, marble steps and an arched doorway into a further salon',
          width: 2560,
          height: 1707,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/05-piano-salon.jpg',
          alt: 'A long salon beneath a coffered wooden ceiling, a grand piano among plum velvet armchairs and tall windows onto green plants',
          width: 2560,
          height: 1707,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/02-richard-wagner-suite.jpg',
          alt: 'The Richard Wagner Suite beneath a crystal chandelier and gilded stucco, a grand piano by the windows and the bed beyond the sitting area',
          width: 2560,
          height: 1707,
          tab: 'rooms',
          source: 'https://despalmes.mangias.com/en/rooms-and-suites',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/03-junior-suite.jpg',
          alt: 'A Junior Suite in soft gray, a velvet sofa and black-and-gold furniture beside the king-size bed',
          width: 2560,
          height: 1707,
          tab: 'rooms',
          source: 'https://despalmes.mangias.com/en/rooms-and-suites',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/08-deluxe-room-terrace.jpg',
          alt: 'A Deluxe Room’s doors open onto its private terrace, a table and chairs above Palermo’s rooftops',
          width: 2560,
          height: 1707,
          tab: 'rooms',
          source: 'https://despalmes.mangias.com/en/rooms-and-suites',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/04-salone-degli-specchi-bar.jpg',
          alt: 'The bar of the Salone degli Specchi framed by drawn curtains and gilded mirror panels, bottles lit on glass shelves',
          width: 2560,
          height: 1707,
          tab: 'dining',
          source: 'https://despalmes.mangias.com/en/restaurants',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/06-ouverture-terrace.jpg',
          alt: 'The Ouverture Terrace laid under an awning, Palermo’s rooftops, domes and bell towers and the mountains beyond',
          width: 2560,
          height: 1707,
          tab: 'dining',
          source: 'https://despalmes.mangias.com/en/restaurants',
        },
        {
          src: '/images/hotels/grand-hotel-des-palmes-palermo/09-ouverture-terrace-lounge.jpg',
          alt: 'Sofas with mustard and blue cushions among potted shrubs on the Ouverture Terrace, the mountains above Palermo beyond',
          width: 2560,
          height: 1709,
          tab: 'dining',
          source: 'https://despalmes.mangias.com/en/restaurants',
        },
      ]),
      // The hotel's site shows Palermo only in stock photographs, so a licensed
      // photograph from Wikimedia Commons stands for the town.
      {
        src: '/images/journeys/jy-palermo-quattro-canti.jpg',
        alt: 'The Quattro Canti in Palermo, its baroque corner facades with fountains and statues, Via Maqueda beyond',
        width: 2560,
        height: 1674,
        tab: 'nearby',
        credit: 'Photo of Palermo: Bengt Nyman, Wikimedia Commons, CC BY 2.0',
        source: 'https://commons.wikimedia.org/wiki/File:Palermo_0613_2013.jpg',
        place: true,
      },
    ],
  },
  {
    id: 'villa-athena-agrigento',
    name: 'Villa Athena',
    place: 'Agrigento',
    country: 'Italy',
    url: 'https://www.hotelvillaathena.it/en',
    tabs: [
      {
        id: 'hotel',
        text: 'An exceptional five-star retreat situated within the UNESCO-listed Valley of the Temples. Set in an elegant historic residence near the magnificent Temple of Concordia, Villa Athena offers an extraordinary connection to Sicily’s ancient history in a setting of tranquility and natural beauty. It is the only hotel inside the archaeological park, with 27 rooms and suites among centuries-old olive trees.',
      },
      {
        id: 'rooms',
        text: 'Rooms keep the villa’s original 18th-century majolica floors, and the Temple View Rooms face the Temple of Concordia from both bedroom and bathroom. The 60 m² Villa Suite adds a living room with a bar, a private Jacuzzi and a panoramic terrace over the whole archaeological site.',
      },
      {
        id: 'dining',
        text: 'The Terrazza degli Dei, the signature restaurant, serves Sicilian fine dining by chef Massimiliano Ballarò to live piano, with the Temples of Concordia and Juno beyond the terrace. From June to October, Federico II serves an à la carte breakfast, lunch and sunset drinks on its terrace facing the temples and by the pool.',
      },
      {
        id: 'spa',
        text: 'Villa Athena SPA, set in an old storeroom around an ancient Greek cistern, is booked privately for up to two guests: a Jacuzzi, a sensory shower and a steam bath among 18th-century majolica. The outdoor pool is for resort guests only, and the gym is in a former barn.',
      },
      {
        id: 'nearby',
        text: 'Guests enter the Valley of the Temples through their own private entrance, and a ten-minute walk leads to the foot of the Temple of Concordia; the hotel arranges private guides. Agrigento’s medieval old town is five minutes from the hotel, and private boat trips run along the coast toward the Scala dei Turchi.',
      },
    ],
    photos: shots(
      '© Villa Athena Resort',
      'https://www.hotelvillaathena.it/en/location-in-agrigento',
      [
        {
          src: '/images/hotels/villa-athena-agrigento/01-villa-and-temple-of-concordia.jpg',
          alt: 'Villa Athena’s honey-colored facade among palms and pines, the Temple of Concordia on the ridge behind',
          width: 1920,
          height: 1080,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/07-villa-among-palms.jpg',
          alt: 'Villa Athena from above among palms and pines, the hills of the Valley of the Temples beyond',
          width: 1920,
          height: 1280,
          tab: 'hotel',
          source: 'https://www.hotelvillaathena.it/en',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/02-villa-suite.jpg',
          alt: 'The Villa Suite: a blue-and-white majolica floor, a four-poster bed and glass doors onto a balustraded terrace facing the Temple of Concordia',
          width: 1920,
          height: 1280,
          tab: 'rooms',
          source:
            'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/villa-suite',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/08-temple-view-room.jpg',
          alt: 'A Temple View Room: a white padded headboard, and the Temple of Concordia framed in the window',
          width: 1920,
          height: 1280,
          tab: 'rooms',
          source:
            'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/temple-view-room',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/09-temple-view-window.jpg',
          alt: 'White curtains drawn back from a balcony door, the Temple of Concordia on the ridge beyond the olive trees',
          width: 1920,
          height: 1280,
          tab: 'rooms',
          source:
            'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/temple-view-room',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/03-terrazza-degli-dei.jpg',
          alt: 'A table laid on the Terrazza degli Dei, a palm and the Temple of Concordia in the evening sun beyond the olive trees',
          width: 1920,
          height: 1080,
          tab: 'dining',
          source: 'https://www.hotelvillaathena.it/en/terrazza-degli-dei-restaurant-agrigento',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/10-terrazza-at-night.jpg',
          alt: 'A candlelit table on the Terrazza degli Dei at night, the Temple of Concordia lit up on the ridge beyond',
          width: 1920,
          height: 1080,
          tab: 'dining',
          source: 'https://www.hotelvillaathena.it/en/terrazza-degli-dei-restaurant-agrigento',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/11-federico-ii.jpg',
          alt: 'Federico II’s garden terrace: tables and white parasols beneath a spreading tree, the Temple of Concordia beyond',
          width: 1920,
          height: 1080,
          tab: 'dining',
          source: 'https://www.hotelvillaathena.it/en/federico-ii-restaurant-temples-terrace',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/05-spa.jpg',
          alt: 'The spa’s Jacuzzi beneath a waterfall spout, a glass sensory shower and blue-and-white majolica tiles',
          width: 1920,
          height: 1280,
          tab: 'spa',
          source: 'https://www.hotelvillaathena.it/en/private-spa-agrigento-valley-of-temples',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/04-pool.jpg',
          alt: 'The pool lined with loungers and white parasols in the garden, the villa’s balustraded terrace and tall palms above',
          width: 1920,
          height: 1280,
          tab: 'spa',
          source: 'https://www.hotelvillaathena.it/en',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/06-temple-of-concordia.jpg',
          alt: 'The Temple of Concordia from the front, its Doric columns and pediment against a clear sky',
          width: 1920,
          height: 1280,
          tab: 'nearby',
          source: 'https://www.hotelvillaathena.it/en/private-access-valley-of-temples-agrigento',
        },
        {
          src: '/images/hotels/villa-athena-agrigento/12-private-entrance.jpg',
          alt: 'A member of staff opens the hotel’s private gate into the Valley of the Temples for two guests under parasols',
          width: 1920,
          height: 1280,
          tab: 'nearby',
          source: 'https://www.hotelvillaathena.it/en/private-access-valley-of-temples-agrigento',
        },
      ],
    ),
  },
  {
    id: 'nh-collection-taormina',
    name: 'NH Collection Taormina',
    place: 'Taormina',
    country: 'Italy',
    url: 'https://www.nh-hotels.com/en/hotel/nh-collection-taormina',
    tabs: [
      {
        id: 'hotel',
        text: 'Combining contemporary elegance with the timeless charm of Taormina, this five-star property offers a superb central location, stylish accommodations and a panoramic infinity pool, providing a beautiful retreat from which to discover one of Sicily’s most enchanting destinations. Its early-20th-century building looks over the town and the coast to Mount Etna.',
      },
      {
        id: 'rooms',
        text: '58 rooms and suites in colors drawn from the Sicilian landscape, with handmade ceramics and volcanic stone; some have a private balcony or terrace over the town, the mountains and the coast. The Presidential Suite adds a living area, a Jacuzzi and a large terrace.',
      },
      {
        id: 'dining',
        text: 'Zefiro cooks contemporary Sicilian food from island produce such as Mazara del Vallo red prawns, Avola almonds and Cinisara beef, and in summer moves up to the seventh-floor rooftop terrace, with views over Taormina and the coast to Etna. Lu Souli, by the pool, serves Sicilian street food, granita, ice cream and cocktails.',
      },
      {
        id: 'spa',
        text: 'The 260 m² Fusion Spa has a Turkish bath, a Finnish sauna, thalasso and a Jacuzzi, with massages, facials, yoga and meditation classes; the panoramic infinity pool has wide views over the town.',
      },
      {
        id: 'nearby',
        text: 'Corso Umberto, Taormina’s finest shopping street, is a few steps away, and the Teatro Antico and the medieval Palazzo Corvaja are a few minutes’ walk. Isola Bella, the nearest beach, is about 1.2 km away.',
      },
    ],
    // The group's media kit has no photographs of the Fusion Spa or of Lu Souli,
    // so Spa & Wellness shows the pool and Dining Zefiro only.
    photos: [
      ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/242047/', [
        {
          src: '/images/hotels/nh-collection-taormina/02-entrance.jpg',
          alt: 'The hotel’s glass-canopied entrance lit at dusk, a revolving door between potted topiary',
          width: 2560,
          height: 1709,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/nh-collection-taormina/05-lobby-lounge.jpg',
          alt: 'The lobby lounge: curved terracotta sofas, woven armchairs and arching floor lamps between tall curtains',
          width: 2560,
          height: 1709,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/nh-collection-taormina/03-presidential-suite.jpg',
          alt: 'The Presidential Suite: a bed with a palm-patterned throw and glass doors onto a balcony above the rooftops and the sea',
          width: 2560,
          height: 1709,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/nh-collection-taormina/06-terrace-over-taormina.jpg',
          alt: 'The Presidential Suite’s terrace, daybeds and cobalt urns before Taormina’s rocky hillside and the sea',
          width: 2560,
          height: 1709,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/nh-collection-taormina/07-junior-suite.jpg',
          alt: 'A Junior Suite: a padded blue headboard, a leaf-patterned throw and the bathroom beyond an open door',
          width: 2560,
          height: 1709,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/nh-collection-taormina/04-zefiro-restaurant.jpg',
          alt: 'Zefiro’s dining room under rattan pendant lights, mustard armchairs and ceramic prickly-pear branches on the walls',
          width: 2560,
          height: 1709,
          tab: 'dining',
        },
        // The pool over the rooftops stays the hotel's card.
        {
          src: '/images/hotels/nh-collection-taormina/01-infinity-pool.jpg',
          alt: 'The infinity pool on a terrace above Taormina’s rooftops, the wooded hillside and the sea beyond',
          width: 2560,
          height: 1709,
          tab: 'spa',
          card: true,
        },
      ]),
      {
        src: '/images/journeys/jy-taormina-teatro-antico.jpg',
        alt: 'The Teatro Antico of Taormina in the low evening sun, the coast and Mount Etna beyond',
        width: 2560,
        height: 1440,
        tab: 'nearby',
        credit: 'Photo of Taormina: Radek Kucharski, Wikimedia Commons, CC BY 2.0',
        source:
          'https://commons.wikimedia.org/wiki/File:Teatro_Antico_di_Taormina_(44895386195).jpg',
        place: true,
      },
    ],
  },
  /* -- La Dolce Vita in Southern Italy --------------------------------------------
     Marc's email of 27 Nov 2026, with his decisions of 28 Nov (Ishika's change
     list, item 7): Sorrento will most likely be the Hilton Sorrento Palace, and
     Capri stays Hotel Punta Tragara. Each "The Hotel" tab opens with Marc's own
     description where he wrote one. Photographs from each hotel's official
     website or press room: Borgo Egnazia's site and its press room
     (egnazia-press.vercel.app, linked from its Media Hub), Patria Palace's and
     the Hilton Sorrento Palace's own sites (hiltonsorrentopalace.it; hilton.com
     refuses automated readers), and the Anantara's from the Minor Hotels
     newsroom media kit and anantara.com. Hotel Punta Tragara's site
     (manfredihotels.com) refuses automated readers, so its photographs are not
     saved yet: it shows licensed photographs of Capri (`place: true`) until
     the hotel or Liberty Italy supplies its own. */
  {
    id: 'borgo-egnazia',
    name: 'Borgo Egnazia',
    place: 'Fasano',
    country: 'Italy',
    url: 'https://www.borgoegnazia.com/',
    tabs: [
      {
        id: 'hotel',
        text: 'Inspired by the architecture and traditions of a timeless Puglian village, Borgo Egnazia captures the extraordinary character of Southern Italy. Surrounded by ancient olive groves, its beautifully designed spaces, exceptional hospitality and relaxed Mediterranean atmosphere make it the perfect setting to begin our journey. Built of pale tufo, it has welcomed guests since 2010, between the Adriatic and the olive groves of the Valle d’Itria.',
      },
      {
        id: 'rooms',
        text: 'Three ways to stay: La Corte, rooms and suites in the spirit of a Puglian masseria; Il Borgo, rooms and casette among the lanes and squares of a village; and Le Case, private villas with gardens and their own pools.',
      },
      {
        id: 'dining',
        text: 'The cooking starts in the Borgo’s own gardens and with local producers: Puglian family recipes at La Frasca, the grill at Il Cannucciato, wood-fired pizza at A Pizzerì and fresh fish at Cala Masciola, the beach club, with cocktails of Puglian ingredients at the Bar del Portico.',
      },
      {
        id: 'spa',
        text: 'Vair, the spa, takes its name from the Puglian word for “true”, with treatments inspired by traditional Puglian practices. Four outdoor pools among stone and Mediterranean gardens, an indoor heated pool with a sauna and steam bath, and an open-air Technogym gym.',
      },
      {
        id: 'nearby',
        text: 'Cala Masciola, the Borgo’s private beach, is on the Adriatic, and the 18 holes of San Domenico Golf run between the countryside and the sea, past ancient olive groves and the ancient city of Egnathia. Alberobello, Ostuni and the Valle d’Itria lie inland.',
      },
    ],
    photos: [
      ...shots('© Borgo Egnazia', 'https://egnazia-press.vercel.app/en/gallery', [
        {
          src: '/images/hotels/borgo-egnazia/01-il-borgo-at-sunset.jpg',
          alt: 'Il Borgo’s pale tufo houses, outside stairways and chimneys under a pink evening sky, bougainvillea on the walls',
          width: 2560,
          height: 1438,
          tab: 'hotel',
          card: true,
        },
        {
          src: '/images/hotels/borgo-egnazia/02-la-corte-from-above.jpg',
          alt: 'La Corte and its pools from above in the evening light, olive groves around it and the Adriatic beyond',
          width: 2560,
          height: 1438,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/borgo-egnazia/03-la-corte-room.jpg',
          alt: 'A La Corte room: a white bed beneath a draped canopy, tufo walls and shuttered doors open onto a terrace',
          width: 2560,
          height: 1707,
          tab: 'rooms',
          source: 'https://www.borgoegnazia.com/rooms/la-corte/',
        },
        {
          src: '/images/hotels/borgo-egnazia/04-casetta-magnifica.jpg',
          alt: 'The living room of a casetta in Il Borgo: white sofas, a dining table and shuttered windows',
          width: 2500,
          height: 1667,
          tab: 'rooms',
          source: 'https://www.borgoegnazia.com/rooms/il-borgo/',
        },
        {
          src: '/images/hotels/borgo-egnazia/05-bar-and-lounge.jpg',
          alt: 'A bar beneath tufo arches, white sofas and cushions before the counter and its stools',
          width: 1700,
          height: 1133,
          tab: 'dining',
          source: 'https://www.borgoegnazia.com/food-and-drink/',
        },
        {
          src: '/images/hotels/borgo-egnazia/07-vair-spa-pool.jpg',
          alt: 'A guest in the turquoise indoor pool of Vair Spa, candles along the tufo walls',
          width: 1428,
          height: 948,
          tab: 'spa',
          source: 'https://www.borgoegnazia.com/?section=time-for-you&t=sport&rn=vair-spa',
        },
        {
          src: '/images/hotels/borgo-egnazia/08-among-the-olive-groves.jpg',
          alt: 'Borgo Egnazia from the air at sunset among olive groves and fields, the Adriatic coast beyond',
          width: 2560,
          height: 1438,
          tab: 'nearby',
        },
        {
          src: '/images/hotels/borgo-egnazia/09-puglian-countryside.jpg',
          alt: 'Olive groves and fields of the Puglian countryside in the low evening sun',
          width: 1700,
          height: 956,
          tab: 'nearby',
          source: 'https://www.borgoegnazia.com/altri-servizi/',
        },
      ]),
    ],
  },
  {
    id: 'patria-palace-lecce',
    name: 'Patria Palace',
    place: 'Lecce',
    country: 'Italy',
    url: 'https://patriapalace.com/en/',
    tabs: [
      {
        id: 'hotel',
        text: 'Located in the heart of Lecce’s historic center, Patria Palace combines the architectural heritage of an elegant historic palazzo with contemporary comforts and refined Italian hospitality. Its exceptional location allows guests to step directly into the atmospheric streets, piazzas and cultural treasures of this beautiful Baroque city. Built in the 18th century by Mauro Manieri, a master of Leccese Baroque, the palace became Puglia’s first five-star hotel in 1997.',
      },
      {
        id: 'rooms',
        text: 'Rooms and suites beneath the palace’s high vaults, in Art Deco, Baroque and contemporary styles with marble bathrooms; some look onto the lanes of the old town, others onto the Basilica of Santa Croce, and one suite has a terrace of over 100 m² with a private pool facing it.',
      },
      {
        id: 'dining',
        text: 'Atenze, the gourmet restaurant of chef Cristiano Stamerra, maps the flavors of Salento and moves out to its terrace facing Santa Croce on summer evenings. Sira, the rooftop bar, serves aperitivo with the basilica so close it almost feels within reach.',
      },
      {
        id: 'spa',
        text: 'Idume, the spa, takes its name from the legendary hidden river that flows beneath Lecce. A fitness room with Technogym equipment is open 24 hours a day.',
      },
      {
        id: 'nearby',
        text: 'The Basilica of Santa Croce, the finest expression of Lecce’s Baroque, stands across the street, and the old town’s piazzas, churches and boutiques are on the doorstep.',
      },
    ],
    photos: shots('© Patria Palace', 'https://patriapalace.com/en/gallery', [
      {
        src: '/images/hotels/patria-palace-lecce/01-facade.jpg',
        alt: 'The 18th-century facade of Patria Palace in golden Lecce stone, wrought-iron balconies above its entrance',
        width: 1920,
        height: 1080,
        tab: 'hotel',
        card: true,
        source: 'https://patriapalace.com/en/hotel-lecce',
      },
      {
        src: '/images/hotels/patria-palace-lecce/02-entrance-hall.jpg',
        alt: 'The vaulted entrance hall, a carved stone arch and palms on either side of the steps to the bar',
        width: 1500,
        height: 1000,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/patria-palace-lecce/03-room-with-frieze.jpg',
        alt: 'A room with a peacock frieze above the bed, a checkered marble floor and a writing desk',
        width: 1500,
        height: 1000,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/patria-palace-lecce/04-room-facing-santa-croce.jpg',
        alt: 'A room with a green velvet headboard and herringbone floor, the Basilica of Santa Croce beyond the balcony door',
        width: 1500,
        height: 1000,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/patria-palace-lecce/05-atenze-restaurant.jpg',
        alt: 'Atenze restaurant: tables laid in white beneath a Baroque arch onto a garden of palms',
        width: 1500,
        height: 1000,
        tab: 'dining',
        source: 'https://patriapalace.com/en/restaurant',
      },
      {
        src: '/images/hotels/patria-palace-lecce/06-rooftop-at-dusk.jpg',
        alt: 'Two glasses of spritz on a candlelit rooftop table at dusk, the facade of Santa Croce beyond',
        width: 1000,
        height: 1500,
        tab: 'dining',
        source: 'https://patriapalace.com/en/restaurant',
      },
      {
        src: '/images/hotels/patria-palace-lecce/07-idume-spa.jpg',
        alt: 'The Idume spa beneath stone vaults, water pouring from a spout into a softly lit pool',
        width: 1200,
        height: 800,
        tab: 'spa',
        source: 'https://patriapalace.com/en/spa/idume',
      },
      {
        src: '/images/hotels/patria-palace-lecce/08-basilica-di-santa-croce.jpg',
        alt: 'The Baroque facade of the Basilica of Santa Croce across the street, an aperitivo table in the foreground',
        width: 1000,
        height: 1500,
        tab: 'nearby',
      },
    ]),
  },
  {
    id: 'hilton-sorrento-palace',
    name: 'Hilton Sorrento Palace',
    place: 'Sorrento',
    country: 'Italy',
    url: 'https://www.hiltonsorrentopalace.it/en/',
    tabs: [
      {
        id: 'hotel',
        text: 'Overlooking the historic city of Sorrento, with views of the Bay of Naples and Mount Vesuvius beyond, set among gardens and citrus groves close to the town’s historic center.',
      },
      {
        id: 'rooms',
        text: 'Rooms and suites in Mediterranean colors with large windows and furnished balconies, looking out to the sea, the hill or the citrus garden; Deluxe Sea View rooms face the coast, and Executive rooms add the Executive Lounge.',
      },
      {
        id: 'dining',
        text: 'Ristorante Sorrento looks out over the pools, with vegetables and herbs from the hotel’s own garden. Happyssimo is a sea-view terrace for drinks and dinner, J serves contemporary Japanese cooking, L’Agrumeto grills fish, meat and pizza, and the Sorrento Lounge pours cocktails with views of the Bay of Naples.',
      },
      {
        id: 'spa',
        text: 'Six outdoor pools among the gardens, open from April to October, and a grotto-style indoor pool among marble columns and frescoes, heated and open from November to March; a modern fitness room and two padel courts.',
      },
      {
        id: 'nearby',
        text: 'Sorrento’s historic center and its marina, with ferries to Capri and Naples, are close by, and Pompeii, Positano, Ravello and the Amalfi Coast are within easy reach. Naples Airport is about 50 km away.',
      },
    ],
    photos: [
      ...shots('© Hilton Sorrento Palace', 'https://www.hiltonsorrentopalace.it/en/gallery/', [
        {
          src: '/images/hotels/hilton-sorrento-palace/01-hotel-at-dusk.jpg',
          alt: 'The hotel and its lit pools from the air at dusk, Sorrento and the Bay of Naples beyond',
          width: 2560,
          height: 2352,
          tab: 'hotel',
          card: true,
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/02-hotel-and-pools.jpg',
          alt: 'The hotel’s white terraced buildings above its gardens and turquoise pools',
          width: 2560,
          height: 1920,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/03-deluxe-room.jpg',
          alt: 'A Deluxe room in white and blue, the bed facing a balcony with a view of the sea',
          width: 2560,
          height: 1920,
          tab: 'rooms',
          source: 'https://www.hiltonsorrentopalace.it/en/stay/',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/04-garden-suite.jpg',
          alt: 'A suite with a deep-blue wall behind the bed and turquoise cushions, a sitting room beyond',
          width: 2560,
          height: 1707,
          tab: 'rooms',
          source: 'https://www.hiltonsorrentopalace.it/en/stay/',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/05-ristorante-sorrento.jpg',
          alt: 'Ristorante Sorrento: tables by a tall window onto Sorrento, the bay and Mount Vesuvius',
          width: 2560,
          height: 1710,
          tab: 'dining',
          source: 'https://www.hiltonsorrentopalace.it/en/dine/',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/06-terrace.jpg',
          alt: 'A terrace of wicker armchairs among flowers, the Bay of Naples and Mount Vesuvius beyond',
          width: 2560,
          height: 1707,
          tab: 'dining',
          source: 'https://www.hiltonsorrentopalace.it/en/dine/',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/07-indoor-pool.jpg',
          alt: 'The indoor pool beneath painted frescoes and columns, loungers along its edge',
          width: 2560,
          height: 1920,
          tab: 'spa',
          source: 'https://www.hiltonsorrentopalace.it/en/about/',
        },
        {
          src: '/images/hotels/hilton-sorrento-palace/08-rooftop-pool.jpg',
          alt: 'A long pool on a terrace above Sorrento, loungers beside it and the sea beyond',
          width: 2560,
          height: 1707,
          tab: 'spa',
          source: 'https://www.hiltonsorrentopalace.it/en/about/',
        },
      ]),
      {
        src: '/images/journeys/jy-dolce-sorrento.jpg',
        alt: 'Sorrento on its cliffs above the harbor and its fishing boats, the bay and the coast of the peninsula beyond',
        width: 2560,
        height: 1707,
        tab: 'nearby',
        credit: 'Photo of Sorrento: Nick Fewings, Unsplash',
        source:
          'https://unsplash.com/photos/aerial-view-of-city-buildings-near-body-of-water-during-daytime-a61Cp6eFkPg',
        place: true,
      },
    ],
  },
  {
    id: 'punta-tragara-capri',
    name: 'Hotel Punta Tragara',
    place: 'Capri',
    country: 'Italy',
    url: 'https://www.manfredihotels.com/en/punta-tragara/',
    tabs: [
      {
        id: 'hotel',
        text: 'Hotel Punta Tragara represents a beautiful example of Capri’s distinctive luxury hospitality, with its remarkable setting overlooking the Mediterranean and the iconic Faraglioni. This five-star hotel lies a few minutes from the historic Piazzetta, surrounded by greenery and the scents of the Mediterranean.',
      },
      {
        id: 'rooms',
        text: 'Suites with private terraces looking out to the sea and the Faraglioni; the largest, the Pegaso Suite, has a panoramic terrace on the rooftop.',
      },
      {
        id: 'dining',
        text: 'Le Monzù restaurant, The Grill by the pool and the Tragara Club cocktail bar.',
      },
      {
        id: 'spa',
        text: 'Two freshwater pools, one of them heated with massage jets, and a fitness area by the garden.',
      },
      {
        id: 'nearby',
        text: 'Capri’s Piazzetta is a few minutes away, and the Faraglioni rise from the sea before the hotel.',
      },
    ],
    // Until the hotel's own photographs are saved here, licensed photographs
    // of Capri already on the site stand in (credits.json, jy-dolce-*).
    photos: [
      {
        src: '/images/journeys/jy-dolce-capri-faraglioni-from-above-tragara.jpg',
        alt: 'The Faraglioni rising from the blue sea off Capri, seen from the pine-clad cliffs, boats around them',
        width: 2560,
        height: 1711,
        tab: 'hotel',
        credit: 'Photo of Capri: Alessio Maffeis, Unsplash',
        source:
          'https://unsplash.com/photos/a-rocky-coast-line-with-faraglioni-in-the-background-bcZLfIGvMe8',
        place: true,
      },
      {
        src: '/images/journeys/jy-dolce-capri-marina-dusk.jpg',
        alt: 'Capri’s Marina Grande at dusk, the waterfront lit beneath the island’s cliffs and boats moored in the harbor',
        width: 2560,
        height: 1440,
        tab: 'nearby',
        credit: 'Photo of Capri: Manou Azadi, Unsplash',
        source:
          'https://unsplash.com/photos/boats-in-a-harbor-with-a-coastal-town-at-dusk-bfprcSYG85o',
        place: true,
      },
    ],
  },
  {
    id: 'anantara-palazzo-naiadi-rome',
    name: 'Anantara Palazzo Naiadi Rome',
    place: 'Rome',
    country: 'Italy',
    url: 'https://www.anantara.com/en/palazzo-naiadi-rome',
    tabs: [
      {
        id: 'hotel',
        text: 'Set within an impressive historic palace overlooking Piazza della Repubblica, Anantara Palazzo Naiadi combines Rome’s architectural grandeur with refined contemporary luxury. Its elegant interiors, exceptional hospitality and beautiful rooftop spaces offer a wonderful retreat from which to discover the Eternal City.',
      },
      {
        id: 'rooms',
        text: '232 rooms and suites in a Neoclassical style, in greens and golds with marble bathrooms; some look over the Baths of Diocletian, and suites add a balcony, an oversized Jacuzzi or a separate living room.',
      },
      {
        id: 'dining',
        text: 'INEO serves an innovative menu by chef Heros de Agostinis; SEEN by Olivier, on the roof, pairs Olivier Da Costa’s signature dishes with cocktails and views over Piazza della Repubblica.',
      },
      {
        id: 'spa',
        text: 'The Anantara Spa, a 24-hour fitness center and a rooftop pool with views over the city, open from May to September.',
      },
      {
        id: 'nearby',
        text: 'The hotel faces the Baths of Diocletian across Piazza della Repubblica, with the metro outside; the Spanish Steps, the Trevi Fountain and the Colosseum are close by, and the Monti district within walking distance.',
      },
    ],
    photos: [
      ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/01-facade-at-dusk.jpg',
          alt: 'The crescent facade of Anantara Palazzo Naiadi lit at dusk behind the Fountain of the Naiads on Piazza della Repubblica',
          width: 2560,
          height: 2098,
          tab: 'hotel',
          card: true,
        },
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/02-facade-and-fountain.jpg',
          alt: 'The palazzo’s colonnaded crescent in the morning light, the Fountain of the Naiads before it',
          width: 2560,
          height: 1652,
          tab: 'hotel',
          source: 'https://media.minorhotels.com/en-GLO/assets/234821/',
        },
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/03-junior-suite.jpg',
          alt: 'A Junior Suite with striped walls, a wide bed and an armchair by the tall window',
          width: 2560,
          height: 1707,
          tab: 'rooms',
        },
      ]),
      ...shots(
        '© Anantara Hotels & Resorts',
        'https://www.anantara.com/en/palazzo-naiadi-rome/gallery',
        [
          {
            src: '/images/hotels/anantara-palazzo-naiadi-rome/04-junior-suite-piazza-view.jpg',
            alt: 'A Junior Suite with a gilded mirror above the bed and a balcony door onto the piazza',
            width: 1920,
            height: 1037,
            tab: 'rooms',
          },
        ],
      ),
      ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/05-lobby-bar.jpg',
          alt: 'The Lobby Bar beneath a curved, coffered wall, orange stools along the lit bar',
          width: 2560,
          height: 1720,
          tab: 'dining',
        },
      ]),
      ...shots(
        '© Anantara Hotels & Resorts',
        'https://www.anantara.com/en/palazzo-naiadi-rome/gallery',
        [
          {
            src: '/images/hotels/anantara-palazzo-naiadi-rome/06-seen-rooftop-bar.jpg',
            alt: 'The rooftop bar of SEEN by Olivier at night, its gold-lit counter beneath a canopy of flowers',
            width: 1920,
            height: 1037,
            tab: 'dining',
          },
          {
            src: '/images/hotels/anantara-palazzo-naiadi-rome/07-rooftop-pool.jpg',
            alt: 'The rooftop pool beside the palazzo’s sculpted pediment, Rome’s rooftops beyond',
            width: 1920,
            height: 1037,
            tab: 'spa',
          },
          {
            src: '/images/hotels/anantara-palazzo-naiadi-rome/08-anantara-spa.jpg',
            alt: 'A treatment room of the Anantara Spa, two massage beds between soft curtains and wood panels',
            width: 1920,
            height: 1037,
            tab: 'spa',
          },
        ],
      ),
      ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/09-rome-by-vespa.jpg',
          alt: 'Guests riding Vespas, one with a sidecar, along a tree-lined street in Rome',
          width: 2560,
          height: 1707,
          tab: 'nearby',
        },
      ]),
    ],
  },
];

const normal = (name: string) => name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** The record for a hotel as a journey lists it, by its name. */
export const hotelByName = (name: string): HotelRecord | undefined =>
  hotels.find((hotel) => normal(hotel.name) === normal(name));
