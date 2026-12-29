/**
 * The photography registry.
 *
 * Nothing has been shot for Peaks2Shores yet. Every slot carries the art
 * direction written for the photographer plus the tonal ground the frame sits
 * on; until a commission lands, each is filled with licensed stock chosen
 * against that brief (`scripts/source-photography.mjs`, provenance in
 * `public/images/credits.json`). `alt` describes the photograph actually in
 * the slot — update it when the file changes.
 *
 * TO ADD A PHOTOGRAPH — name the file after the slot key, drop it in, sync:
 *
 *     public/images/home-hero.jpg      →  the `home-hero` slot
 *     npm run images
 *
 * That writes `media.generated.ts`, which `getMedia()` merges over this file,
 * and refreshes `PHOTOGRAPHY-BRIEF.md` with what is still outstanding. Nothing
 * here needs hand-editing, and <Frame> switches from the placeholder to
 * next/image on its own.
 */

import { discovered } from './media.generated';

export type MediaSlot = {
  /** Art direction for the photographer. Rendered on the placeholder. */
  brief: string;
  /** Short caps label shown on the placeholder. */
  label: string;
  /**
   * The color the frame holds before and behind the photograph: a calm blue-grey
   * in the journey cards' family (navy #0e2f42, #1d4a66, teal-blue #0f5767), at
   * the lightness of the picture it waits for. Never a sand, beige, brown, olive
   * or green (the owner's decision of 19 Nov 2026: blues like the journey cards).
   */
  tone: string;
  /** Set this once a real photograph exists. */
  src?: string;
  /** Alt text for the real photograph. Falls back to the brief. */
  alt?: string;
  /**
   * Where the subject sits, as a CSS `object-position` (“62% 40%”), for frames that crop.
   * Optional: without it the crop is centred.
   */
  pos?: string;
  /**
   * A journey hero's crop on a phone held upright, where the hero shows only about a quarter of
   * a wide photograph's width (a screen at least half as tall again as it is wide), and the crop
   * of the small square pictures of a journey's overview on a phone, as a CSS `object-position`.
   * Optional: without it both keep `pos` there too. Read by those two only.
   */
  posNarrow?: string;
  /** Intrinsic size, for images that are not laid out with `fill`. */
  width?: number;
  height?: number;
};

export const media = {
  /* ---- Home ------------------------------------------------------------ */
  'home-hero': {
    label: 'Hero · coastline at first light',
    brief:
      'A boat approaching a Mediterranean coastline at first light — wide, natural light, no landmarks.',
    tone: '#2a2c2b',
    alt: 'A sailing boat at anchor off the Amalfi Coast, a cliffside town and the coast fading into haze behind',
  },
  // The hero rotates peaks → shores, so the name is the first thing the page says.
  'home-hero-2': {
    label: 'Hero · the peaks',
    brief: 'Alpine peaks above a lake — cool light, wide, no landmarks.',
    tone: '#31383c',
    alt: 'An alpine lake at dusk, forest and peaks mirrored in still water under pink-lit cloud',
  },
  'home-hero-3': {
    label: 'Hero · the shores',
    brief: 'Open water at the end of the day — warm light, wide, no landmarks.',
    tone: '#2f3a3e',
    alt: 'Open sea at dusk, a dark headland and a small island against an orange horizon',
  },
  'pillar-1': {
    label: 'Personal',
    brief: 'Marc greeting a local host — two people, natural light.',
    tone: '#aec3ce',
    alt: 'A narrow stone lane in an old Italian town, a few people walking towards the castle gate',
  },
  'pillar-2': {
    label: 'Curated',
    brief: 'A single set table on a stone terrace above the water.',
    tone: '#aec3ce',
    alt: 'A taverna terrace of potted plants and old roofs above a calm blue sea',
  },
  'pillar-3': {
    label: 'Connected',
    brief: 'Hands at a market stall — produce, conversation, detail.',
    tone: '#aec3ce',
    alt: 'Oranges, artichokes and greens in crates at an Italian market stall',
  },
  'pillar-4': {
    label: 'Thoughtfully paced',
    brief: 'A single chair or a terrace facing the sea, a book left on it — soft evening light.',
    tone: '#aec3ce',
    alt: 'A single chair on a Mallorcan headland, facing the sea in the last light',
  },
  'feat-1': {
    label: 'Amalfi',
    brief: 'Amalfi — a fishing boat below lemon terraces.',
    tone: '#819098',
    alt: 'Amalfi from the water, the town at the foot of green mountains',
  },
  'feat-2': {
    label: 'The Swiss Lakes',
    brief: 'Swiss lake — still water, larches, first snow on the peaks.',
    tone: '#4d5c5e',
    alt: 'A weathered wooden jetty on Lake Lucerne, the Alps beyond under soft cloud',
  },
  'feat-3': {
    label: 'Mallorca',
    brief: 'Mallorca — a stone finca, olive trees, the Tramuntana behind.',
    tone: '#8798a1',
    alt: 'A stone house among olive trees in Mallorca, the Tramuntana in evening haze',
  },
  'tr-1': {
    label: 'The Alps',
    brief: 'Swiss peaks — cool light, snow, rock.',
    tone: '#3b4241',
    alt: 'Swiss peaks in cool light, the summit catching the first sun above snow and rock',
  },
  'tr-2': {
    label: 'An alpine lake',
    brief: 'Alpine lake — glassy water, mountains reflected.',
    tone: '#4d5c5e',
    alt: 'Snow-capped mountains reflected in a still alpine lake at low light',
  },
  'tr-3': {
    label: 'The Mediterranean',
    brief: 'Mediterranean coast — warm stone, blue water, late afternoon.',
    tone: '#6c7f86',
    alt: 'Limestone cliffs above a Mediterranean bay in warm late-afternoon light',
  },
  'tr-4': {
    label: 'Miami',
    brief: 'Miami — ocean light, palms, pastel sky.',
    tone: '#7f9aa3',
    alt: 'Palms silhouetted against the Miami skyline across the bay at dusk',
  },
  'ex-1': {
    label: 'Taste',
    brief: 'A long lunch table, half-eaten, sun through vines.',
    tone: '#8798a1',
    alt: 'A long table laid for lunch beneath a pergola in the Tuscan hills',
  },
  'ex-2': {
    label: 'Connect',
    brief: 'An artisan at work in a small workshop.',
    tone: '#778890',
    alt: 'An artisan’s hands shaping a clay bowl on a potter’s wheel',
  },
  'ex-3': {
    label: 'Discover',
    brief: 'A quiet cloister or hillside village lane.',
    tone: '#8798a1',
    alt: 'A quiet stone lane in an old Tuscan village, lined with potted plants',
  },
  'ex-4': {
    label: 'Adventure',
    brief: 'A ridge trail or a sailboat, two people, wide.',
    tone: '#7b8b93',
    // Marc's own photograph (Drive), in place of the stock sailboat.
    src: '/images/drive/switzerland-alpine-suspension-bridge.jpg',
    alt: 'A suspension bridge strung across a forested alpine valley above Zermatt',
  },
  'ex-5': {
    label: 'Stay',
    brief: 'A hotel room with the doors open to a view.',
    tone: '#8c9ea6',
    // Marc's own photograph (Drive) of a lodge the journeys use, in place of stock.
    src: '/images/drive/south-africa-qwabi-lodge-suite.jpg',
    alt: 'A thatched safari suite at Qwabi, its glass doors open onto a pool deck and the bush',
  },
  'hotel-1': {
    label: 'Amalfi Coast',
    brief: 'Hotel terrace above the sea, umbrella pines, evening light.',
    tone: '#a2b5bf',
    alt: 'A hotel terrace above the sea at Positano, boats scattered on blue water',
  },
  'hotel-2': {
    label: 'Lake Lucerne',
    brief: 'Belle-époque hotel facade on a lake, mountains behind.',
    tone: '#a2b5bf',
    alt: 'Belle-époque facades along the Lucerne waterfront, reflected in the lake',
  },
  'hotel-3': {
    label: 'Mallorca',
    brief: 'Stone finca courtyard, olive trees, a long table.',
    tone: '#a2b5bf',
    alt: 'An arcaded stone courtyard with citrus trees in Palma',
  },

  /* ---- Home, redesign (client review, October 2026) -------------------- */
  // These slots carry an explicit `src` while they borrow a photograph from
  // another slot; point them at Marc's own photography as it is sorted.
  'home-video-poster': {
    label: 'Hero · reel poster',
    brief: 'The first frame of the hero reel — Marc’s own footage.',
    tone: '#1c2930',
    src: '/video/hero-poster.jpg',
    alt: '',
  },
  'home-peaks': {
    label: 'Peaks',
    brief: 'The Alps — snow, rock, cool light. Wide, room for type on the left.',
    tone: '#3b4241',
    src: '/images/drive/switzerland-gornergrat-matterhorn.jpg',
    alt: 'Gornergrat observatory with the Matterhorn and glaciers',
  },
  'home-shores': {
    label: 'Shores',
    brief: 'Open water and a coastline in warm light. Wide, room for type on the right.',
    tone: '#6c7f86',
    src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
    alt: 'Boats on the Zambezi as the sun sets',
  },
  'principle-1': {
    label: 'Personal',
    brief: 'Marc with guests or a local host — real people, natural light.',
    tone: '#aec3ce',
    src: '/images/drive/switzerland-guests-lucerne-chapel-bridge.jpg',
    alt: 'Marc’s small group by the Chapel Bridge, Lucerne',
  },
  'principle-2': {
    label: 'Curated',
    brief: 'One exceptional place — a terrace, a view, nothing extra.',
    tone: '#aec3ce',
    src: '/images/drive/switzerland-pilatus-summit.jpg',
    alt: 'Pilatus summit terrace above a sea of cloud and Lake Lucerne',
  },
  'principle-3': {
    label: 'Connected',
    brief: 'A market, a cellar, a kitchen — access through people.',
    tone: '#aec3ce',
    src: '/images/drive/south-africa-winelands-barrel-cellar.jpg',
    alt: 'Oak barrels lining a Stellenbosch wine cellar',
  },
  'principle-4': {
    label: 'Thoughtfully paced',
    brief: 'A free afternoon — a pool, a lake, a book. Stillness.',
    tone: '#aec3ce',
    src: '/images/drive/south-africa-qwabi-lodge-pool.jpg',
    alt: 'A lodge plunge pool overlooking the bushveld hills, Qwabi',
  },
  'exp-taste': {
    label: 'Taste',
    brief: 'Food, wine, a table worth booking. Wide.',
    tone: '#8798a1',
    src: '/images/drive/switzerland-guests-lavaux-vineyards.jpg',
    alt: 'Two guests among the Lavaux vineyards above Lake Geneva',
  },
  'exp-meet': {
    label: 'Connect',
    brief: 'A local host, artisan or guide at work. Wide.',
    tone: '#778890',
    src: '/images/drive/switzerland-alpine-cheesemaker.jpg',
    alt: 'Alpine cheesemaker beside his copper cauldron',
  },
  'exp-discover': {
    label: 'Discover',
    brief: 'Architecture, history, a hidden place. Wide.',
    tone: '#8798a1',
    src: '/images/drive/switzerland-lucerne-water-tower.jpg',
    alt: 'Chapel Bridge and Water Tower on the clear Reuss, Lucerne',
  },
  'exp-move': {
    label: 'Adventure',
    brief: 'On foot, on the water or on safari — the outdoors. Wide.',
    tone: '#7b8b93',
    src: '/images/drive/botswana-chobe-wild-dogs.jpg',
    alt: 'A pack of African wild dogs on the road, Chobe',
  },
  'home-hotel-1': {
    label: 'Hotel · Amalfi Coast',
    brief: 'The hotel itself, large — terrace, view, evening light.',
    tone: '#a2b5bf',
    src: '/images/hotel-1.jpg',
    alt: 'A hotel terrace above the sea at Positano, boats scattered on blue water',
  },
  'home-hotel-2': {
    label: 'Hotel · Lake Lucerne',
    brief: 'The hotel itself, large — the lake, the mountains behind.',
    tone: '#a2b5bf',
    src: '/images/drive/switzerland-lake-lucerne-grand-hotel.jpg',
    alt: 'Belle-epoque grand hotel on the green water of Lake Lucerne',
  },
  'home-hotel-3': {
    label: 'Hotel · Mallorca',
    brief: 'The hotel itself, large — stone, olive trees, a long table.',
    tone: '#a2b5bf',
    src: '/images/hotel-3.jpg',
    alt: 'An arcaded stone courtyard with citrus trees in Palma',
  },
  'svc-private': {
    label: 'Private Travel',
    brief: 'Two or a family, somewhere quiet and beautiful — their own pace.',
    tone: '#8c9ea6',
    src: '/images/drive/switzerland-guests-grindelwald-bench.jpg',
    alt: 'Guests on a bench facing the Grindelwald peaks',
  },
  'svc-cruises': {
    label: 'Cruises & Yachts',
    brief: 'A small ship or private yacht on clear water.',
    tone: '#7f9aa3',
    src: '/images/drive/switzerland-lugano-lake-steamer.jpg',
    alt: 'A paddle steamer and wooden jetty on Lake Lugano',
  },
  'svc-events': {
    label: 'Sports & Special Events',
    brief: 'The atmosphere of a great event — no logos, no identifiable venue.',
    tone: '#819098',
    src: '/images/drive/south-africa-guests-african-feast.jpg',
    alt: 'Guests sharing a long dinner table at an African feast',
  },
  'svc-villas': {
    label: 'Villas',
    brief: 'A house with a strong sense of place — terrace, garden, view.',
    tone: '#8c9ea6',
    src: '/images/drive/switzerland-bettmeralp-snow-chapel.jpg',
    alt: 'Snow-covered chalets and chapel at Bettmeralp',
  },
  'home-talk': {
    label: 'Speak to a travel designer',
    brief: 'A calm, wide view at dusk — room for type over it.',
    tone: '#2f3a3e',
    alt: 'Lake Lucerne and Mount Pilatus from a hotel balcony above the lakeside promenade, Switzerland',
    src: '/images/drive/switzerland-lake-lucerne-balcony-view.jpg',
  },

  /* ---- Home, Sample C (bright stills where the sample repeated a frame) - */
  'home-curated': {
    label: 'Principle · Personally curated',
    brief: 'One exceptional place in full sun — a lakeside villa, a garden, still water.',
    tone: '#7f9aa3',
    alt: 'Villa del Balbianello on its wooded point above the still water of Lake Como',
  },
  'home-way-cruises': {
    label: 'Ways · Cruises',
    brief: 'A yacht on clear, bright water, from above. Upright crop.',
    tone: '#3f8da0',
    alt: 'A motor yacht crossing turquoise water, seen from above',
  },
  'home-way-villas': {
    label: 'Ways · Private villas',
    brief: 'A private pool and terrace in warm light, the landscape beyond. Upright crop.',
    tone: '#8a9faa',
    alt: 'A curved infinity pool and terrace chairs above wooded hills',
  },
  'home-cove': {
    label: 'Shores · a turquoise cove',
    brief: 'Clear water below pine cliffs, a boat at anchor. Wide, room for type on the right.',
    tone: '#2f7f8f',
    alt: 'A white motor yacht at anchor in a turquoise cove below pine-covered cliffs',
  },

  /* ---- Home, Marc's update of 23 October 2026 ----------------------------
     Marc's own photographs, from the shared Google Drive. Save each one as
     public/images/<slot>.jpg and run `npm run images`; until a file lands the
     homepage keeps the frame (or film) it shows today. A slot with `src`
     already has a photograph of the same place standing in. */
  'client-way-group': {
    label: 'Ways · Small luxury group journeys',
    brief: 'Drive › Destinations › Kenya — the group journeys frame Marc chose. A still, no film.',
    tone: '#69808c',
    alt: 'Guests together on a small-group journey in Kenya',
  },
  'client-way-cruises': {
    label: 'Ways · Cruises',
    brief: 'Drive › Cruises — the cruise frame Marc chose.',
    tone: '#3f8da0',
    alt: 'A luxury yacht on open water',
  },
  'client-way-events': {
    label: 'Ways · Sports & events',
    brief: 'Drive › Sport & Event — the events frame Marc chose.',
    tone: '#657983',
    alt: 'Guests at a sporting event',
  },
  'client-way-villas': {
    label: 'Ways · Private villas',
    brief: 'Drive › Private Villas — the villa frame Marc chose.',
    tone: '#8a9faa',
    alt: 'A private villa in an extraordinary setting',
  },
  'client-why-curated': {
    label: 'Why · Personally curated',
    brief: 'Drive › Marc — Marc on the road.',
    tone: '#7f9aa3',
    alt: 'Marc Haeni on one of his journeys',
  },
  'client-why-paced': {
    label: 'Why · Thoughtfully paced',
    brief: 'Drive › Egypt — the frame Marc chose.',
    tone: '#89a6b4',
    alt: 'An unhurried moment in Egypt',
  },
  'client-why-moments': {
    label: 'Why · Meaningful experiences',
    brief: 'Drive › Morocco — the frame Marc chose.',
    tone: '#6b8a99',
    alt: 'An experience in Morocco',
  },
  'client-why-local': {
    label: 'Why · Local connections',
    brief: 'Drive › Kenya — the frame Marc chose.',
    tone: '#69808c',
    alt: 'Guests with local friends in Kenya',
  },
  'client-peaks': {
    label: 'Name · Peaks',
    brief: 'Drive › Marc — the "Peaks" photograph of Marc in the Alps. Wide, subject on the left.',
    tone: '#31383c',
    alt: 'Marc Haeni in the Swiss Alps',
  },
  'client-shores': {
    label: 'Name · Shores',
    brief:
      'Drive › Marc — the "Shores" photograph of Marc on the coast. Wide, subject on the right.',
    tone: '#2f7f8f',
    alt: 'Marc Haeni on the shore in Miami',
  },
  'client-hotel-victoria-falls': {
    label: 'Stay · The Palm River Hotel, Victoria Falls',
    brief:
      'Drive — "Palm River Pool" (Marc, 9 Nov): the hotel at dusk across its pool. Upright crop holds the guest wing on the right. The hotel’s HD pictures (Dropbox) may replace it later.',
    tone: '#2a2f45',
    src: '/images/home/hotel-palm-river-pool.jpg',
    alt: 'The Palm River Hotel at dusk, its lit balconies and terraces behind the pool, Victoria Falls',
  },
  'client-hotel-rovinj': {
    label: 'Stay · Grand Park Hotel Rovinj',
    brief:
      'Drive — "Grand Park exterior" (Marc, 9 Nov): the hotel and its garden terraces above the marina at sunset. Upright crop holds the terraces.',
    tone: '#4f7f95',
    src: '/images/home/hotel-grand-park-exterior.jpg',
    alt: 'Grand Park Hotel Rovinj at sunset, its garden terraces stepping down to the marina, the Old Town across the harbor',
  },
  'client-hotel-vipingo': {
    label: 'Stay · Cardamom House, Vipingo',
    brief:
      'Drive — "Cardamom_House_2023_Area_View_Manda_Toto_with_pool" (Marc, 9 Nov), the whole frame: zoomed out to the house with its pool (Marc’s review of 23 Nov; the crop to the pool and the bougainvillea, hotel-cardamom-pool.jpg, was shown until then). Upright crop holds the house and the pool.',
    tone: '#8a9faa',
    src: '/images/home/hotel-cardamom-pool-aerial.jpg',
    alt: 'Cardamom House, Vipingo, from the air: the house under its thatched roof above a long pool, pink bougainvillea and two guests at the water’s edge',
  },

  /* ---- Home, the journeys slider: the client's photographs (30 Oct) ---- */
  'home-jr-swiss': {
    label: 'Home slider · Swiss Elegance',
    brief: 'Oeschinensee from above, peaks all round. Wide.',
    tone: '#3f8fb0',
    src: '/images/home/jr-swiss-oeschinensee.jpg',
    alt: 'The turquoise Oeschinensee below rock walls and snowy peaks in the Bernese Oberland',
  },
  'home-jr-italy': {
    label: 'Home slider · Italy Uncovered',
    brief:
      'The salumeria frame again (8 Nov), from the client: a traveler with a board of prosciutto and an aperitivo in an Italian food hall. Wide.',
    tone: '#537484',
    src: '/images/home/italian-experience.jpg',
    alt: 'A smiling traveler holding a board of prosciutto and an aperitivo in an Italian food hall',
  },
  'home-jr-adriatic': {
    label: 'Home slider · The Adriatic Collection',
    brief:
      'Pexels 16908309 (8 Nov): Dubrovnik’s walls and Lovrijenac above the sea, golden light. Wide.',
    tone: '#3f6f80',
    src: '/images/home/jr-adriatic-dubrovnik-walls.jpg',
    alt: 'Dubrovnik’s old town walls and the Lovrijenac fortress above the Adriatic in golden light',
  },
  'home-jr-adriatic-turquoise': {
    label: 'Home slider · The Adriatic Collection (Marc’s choice)',
    brief:
      'Drive — Marc’s point 6 (28 Nov): the photo with the turquoise water, Dubrovnik’s walls and Lovrijenac above a clear cove. Wide. Also The Adriatic Collection’s hero (ac-hero).',
    tone: '#3f6f80',
    src: '/images/drive/croatia-dubrovnik-old-town-walls.jpg',
    alt: 'Dubrovnik’s walls and the Lovrijenac fortress above clear turquoise Adriatic water',
  },
  'home-xp-photo': {
    label: 'Home · The Peaks2Shores Experience',
    brief: 'One aspirational photograph beside the six signature touches. Upright.',
    tone: '#2f8f9d',
    src: '/images/drive/croatia-hvar-sailing.jpg',
    alt: 'A sailing yacht at anchor in clear turquoise water off the Croatian coast',
  },
  'home-jr-horizon': {
    label: 'Home slider · More journeys coming',
    // The Journey Book's own opener of "Journeys on the horizon" (page 18), in
    // place of the old draft photograph of Karnak (Ishika's notes of 24 Nov).
    brief: 'Sydney Harbour at sunset, the Journey Book’s “Journeys on the horizon”. Wide.',
    tone: '#525869',
    src: '/journey-book/img/sydney.jpg',
    alt: 'Sydney Harbour at sunset, with the Opera House, the city skyline and the Harbour Bridge',
  },

  /* ---- Home, all departures (one small bright frame per journey) ------- */
  'dep-swiss-lakes': {
    label: 'Departures · The Swiss Lakes',
    brief: 'A paddle steamer on Lake Lucerne under a clear sky. Small landscape crop.',
    tone: '#5f8fae',
    alt: 'A white paddle steamer on Lake Lucerne below Mount Pilatus',
  },
  'dep-amalfi': {
    label: 'Departures · Amalfi, Slowly',
    brief: 'Positano in full sun above the sea. Small landscape crop.',
    tone: '#4f8aa0',
    alt: 'Positano’s pastel houses climbing the hillside above a blue sea',
  },
  'dep-como': {
    label: 'Departures · Como & the Engadin',
    brief: 'A villa balcony with flowers, the lake and mountains beyond. Small landscape crop.',
    tone: '#6f8f9f',
    alt: 'A stone balcony with flowers above the lake and mountains',
  },
  'dep-mallorca': {
    label: 'Departures · Mallorca, Beyond the Coast',
    brief: 'A bright bay with boats at anchor and palms. Small landscape crop.',
    tone: '#4f97a3',
    alt: 'Boats at anchor in a turquoise bay below a hillside town, palms in the foreground',
  },
  'dep-cape': {
    label: 'Departures · The Cape, Unhurried',
    brief: 'The Twelve Apostles above the Atlantic shore. Small landscape crop.',
    tone: '#4a7f99',
    alt: 'The Twelve Apostles above the Atlantic coast near Cape Town',
  },

  /* ---- One photograph, one place --------------------------------------- */
  // Each of these gives a page its own frame where it used to borrow one that
  // already appears elsewhere on the site.
  'destinations-hero': {
    label: 'Destinations · where mountains meet water',
    brief: 'A lake below the Alps, wide — mountains and water in one frame.',
    tone: '#4d5c5e',
    src: '/images/drive/switzerland-lugano-bell-tower.jpg',
    alt: 'A bell tower among pines above Lake Lugano, mountains beyond',
  },
  'dest-italy': {
    label: 'Destination · Italy',
    brief:
      'The Experiences page’s opening, for Italy in the menu (Marc’s note of 29 December 2026).',
    tone: '#527186',
    src: '/images/drive/italy-amalfi-coast-village-aerial.jpg',
    alt: 'The village of Atrani on the Amalfi Coast, pastel houses and a domed church above a small beach',
  },
  'dest-switzerland': {
    label: 'Destination · Switzerland',
    brief: 'A Swiss lake beneath cliffs. Upright.',
    tone: '#4d5c5e',
    src: '/images/drive/switzerland-lake-lucerne-cliffs.jpg',
    alt: 'Still lake water beneath green cliffs on Lake Lucerne',
  },
  'dest-spain': {
    label: 'Destination · Spain',
    brief: 'The Mallorcan coast at the end of the day. Wide.',
    tone: '#8798a1',
    src: '/images/pillar-4.jpg',
    alt: 'A single chair on a Mallorcan headland, facing the sea in the last light',
  },
  'dest-south-africa': {
    label: 'Destination · South Africa',
    brief: 'The Cape from Table Mountain. Upright.',
    tone: '#6c7f86',
    src: '/images/drive/south-africa-lions-head-table-mountain.jpg',
    alt: 'Lion’s Head and the Atlantic seaboard from Table Mountain',
  },
  'dest-private': {
    label: 'Destinations · private travel',
    brief: 'A wide, quiet view with room for type over it — mountains, meadow, sky.',
    tone: '#4d5c5e',
    alt: 'The Eiger above Grindelwald, Switzerland, a gondola crossing green meadows and chalets',
    src: '/images/drive/switzerland-grindelwald-eiger.jpg',
  },
  /* ---- Launch journeys --------------------------------------------------
     Each journey: hero (its page), list (Journeys index, upright), card
     (related journeys), a homepage frame, and a photograph per stay where
     one exists. The client's own where we have the place: the journey
     flyers' and the Journey Book's photographs (Ishika's notes of 24 Nov
     2026; web copies in public/images/journeys, recorded in
     reports/image-asset-plan.md) and Marc's Drive; Unsplash for the rest
     (provenance in public/images/credits.json). A `-flyer` slot holds the
     flyer's photograph of a stay whose older slot keeps its own file. */
  'se-hero': {
    label: 'Hero · Swiss Elegance',
    brief: 'Lake Lucerne and the Alps. Wide.',
    tone: '#5f7580',
    src: '/images/drive/switzerland-lake-lucerne-balcony-view.jpg',
    alt: 'Lake Lucerne, the town’s waterfront and boats, with Mount Pilatus beyond',
  },
  'se-list': {
    label: 'Swiss Elegance',
    brief: 'A Lucerne grand hotel. Upright.',
    tone: '#4d5c5e',
    src: '/images/drive/switzerland-grand-hotel-facade.jpg',
    alt: 'The entrance of a belle-époque grand hotel in Lucerne, under its glass canopy',
  },
  // The journey's photograph in the Map view, the menu and the Plan page: the
  // Swiss Elegance flyer's cover, in place of a steamer under low cloud
  // (Marc's review of 23 Nov: "replace the current Switzerland pictures").
  'se-card': {
    label: 'Card · Swiss Elegance',
    brief:
      'The Swiss Elegance flyer’s cover (28 Oct): Lucerne from above, its lake steamers and the Alps. Wide.',
    tone: '#56707c',
    src: '/images/journeys/jy-lucerne-from-above.jpg',
    alt: 'Lucerne from above, its old town roofs and towers, paddle steamers at the quay and the lake reaching to the Alps',
  },
  'se-lucerne': {
    label: 'Swiss Elegance · Lucerne',
    brief: 'The Chapel Bridge and old town.',
    tone: '#5f7580',
    src: '/images/sl-1.jpg',
    alt: 'The Chapel Bridge and old town of Lucerne reflected in the still river',
  },
  'se-grindelwald': {
    label: 'Swiss Elegance · Grindelwald',
    brief:
      'The flyer’s Grindelwald photograph (the Journey Book’s f_train.jpg): a mountain train below the Jungfrau peaks.',
    tone: '#56707c',
    src: '/images/journeys/jy-grindelwald-train.jpg',
    alt: 'A red mountain train climbing through wildflower meadows below the snowy peaks and glaciers of the Jungfrau region',
  },
  'se-montreux': {
    label: 'Swiss Elegance · Montreux',
    brief: 'The Lavaux vineyards above Lake Geneva.',
    tone: '#506874',
    src: '/images/drive/switzerland-guests-lavaux-vineyards.jpg',
    alt: 'Two travelers among the Lavaux vineyards above Lake Geneva',
  },
  'se-zermatt': {
    label: 'Swiss Elegance · Zermatt',
    brief: 'Zermatt village.',
    tone: '#3f5059',
    src: '/images/drive/switzerland-zermatt-chalets.jpg',
    alt: 'Old larch chalets with geraniums on a lane in Zermatt',
  },
  'se-stresa': {
    label: 'Swiss Elegance · Stresa',
    brief: 'The flyer’s Stresa & Lake Maggiore photograph: Isola Bella from the air.',
    tone: '#5f8394',
    src: '/images/journeys/jy-stresa-isola-bella-aerial.jpg',
    alt: 'Isola Bella from the air, the Borromeo palace and its terraced gardens on Lake Maggiore, the Stresa shore and the Alps beyond',
  },
  // The Stresa & Lake Maggiore stay's own picture in the itinerary, so it no
  // longer repeats the aerial of Signature Experience 04 (SE-065): Villa e
  // Palazzo Aminta's photograph of Isola Bella at dusk (credits.json,
  // hotel-villa-aminta-stresa-06), the palace kept in a tall or square crop.
  'se-stresa-dusk': {
    label: 'Swiss Elegance · Stresa (stay)',
    brief: 'Isola Bella at dusk, the palace lit up. The hotel’s own photograph.',
    tone: '#1d4a66',
    src: '/images/hotels/villa-aminta-stresa/06-isola-bella-at-night.jpg',
    alt: 'Isola Bella and the Borromeo palace lit up at dusk on Lake Maggiore',
    pos: '82% 50%',
  },
  'se-milan': {
    label: 'Swiss Elegance · Milan',
    brief: 'The Duomo.',
    tone: '#62737b',
    alt: 'The marble facade of Milan’s Duomo on the cathedral square under an evening sky',
  },
  'se-milan-flyer': {
    label: 'Swiss Elegance · Milan (flyer)',
    brief:
      'The flyer’s Milan photograph, cut 4:3 around the Duomo clear of its printed label (949x712: the flyer holds it no larger).',
    tone: '#4f6573',
    src: '/images/journeys/jy-milan-duomo.jpg',
    alt: 'Milan’s Duomo at sunset across an empty Piazza del Duomo',
  },
  'ie-hero': {
    label: 'Hero · The Italian Experience',
    brief: 'Lake Garda. Wide.',
    tone: '#4f7380',
    alt: 'The Scaliger Castle at Sirmione rising from the clear water of Lake Garda',
  },
  'ie-list': {
    label: 'The Italian Experience',
    brief: 'Bologna’s arcades. Upright.',
    tone: '#537484',
    alt: 'Ocher arcades along a busy street in Bologna in the sun',
  },
  'ie-card': {
    label: 'Card · The Italian Experience',
    brief: 'Sirmione on Lake Garda.',
    tone: '#5d7884',
    alt: 'Sirmione’s waterfront and castle towers on Lake Garda, a snow-capped mountain beyond',
  },
  'ie-bologna': {
    label: 'The Italian Experience · Bologna',
    brief: 'Bologna’s porticoes.',
    tone: '#537484',
    alt: 'Looking along the vaulted ocher porticoes of a street in Bologna',
  },
  'ie-bologna-flyer': {
    label: 'Italy Uncovered · Bologna & Emilia-Romagna (flyer)',
    brief:
      'The flyer’s Bologna & Emilia-Romagna photograph, the homepage’s Italy Uncovered frame: a traveler with prosciutto and an aperitivo.',
    tone: '#537484',
    src: '/images/home/italian-experience.jpg',
    alt: 'A smiling traveler holding a board of prosciutto and an aperitivo in an Italian salumeria',
  },
  'ie-motor-valley': {
    label: 'Italy Uncovered · Motor Valley',
    brief: 'A Ferrari at the Ferrari Museum, Maranello (Wikimedia Commons, credited).',
    tone: '#5d7682',
    src: '/images/journeys/jy-motor-valley-ferrari.jpg',
    alt: 'A Ferrari race car on display at the Ferrari Museum in Maranello',
  },
  'ie-verona': {
    label: 'Italy Uncovered · Valpolicella & Verona',
    brief: 'The flyer’s Verona photograph (Marc’s Drive, 25 Oct): the Arena on Piazza Bra.',
    tone: '#6a8390',
    src: '/images/home/jr-italy-verona-arena.jpg',
    alt: 'The Roman Arena on Piazza Bra in Verona at dawn, the pastel houses of the square beside it',
  },
  'ie-garda': {
    label: 'The Italian Experience · Lake Garda',
    brief: 'Lake Garda from above.',
    tone: '#3f7c86',
    alt: 'The Sirmione peninsula reaching into turquoise water on Lake Garda, seen from above',
  },
  'ie-venice': {
    label: 'The Italian Experience · Venice',
    brief: 'A Venetian canal.',
    tone: '#4e6a7c',
    alt: 'Colorful palazzi along the Grand Canal in Venice, boats on the water',
  },
  'dep-italian-experience': {
    label: 'Departures · The Italian Experience',
    brief: 'A gondola in Venice. Small landscape crop.',
    tone: '#4e616a',
    alt: 'A gondolier steering a gondola with passengers along a Venice canal',
  },
  'ac-hero': {
    label: 'Hero · The Adriatic Collection',
    brief: 'Dubrovnik’s walls above the sea. Wide.',
    tone: '#3f6f80',
    src: '/images/drive/croatia-dubrovnik-old-town-walls.jpg',
    alt: 'Dubrovnik’s walls and the Lovrijenac fortress above clear Adriatic water',
  },
  'ac-list': {
    label: 'The Adriatic Collection',
    brief: 'Hvar harbor. Upright.',
    tone: '#3f6f80',
    src: '/images/drive/croatia-hvar-harbour.jpg',
    alt: 'Hvar town harbor and the Pakleni Islands beyond',
  },
  'ac-card': {
    label: 'Card · The Adriatic Collection',
    brief: 'Split from above.',
    tone: '#4b6b78',
    src: '/images/drive/croatia-split-waterfront.jpg',
    alt: 'Split’s old town and harbor from above',
  },
  'ac-venice': {
    label: 'The Adriatic Collection · Venice',
    brief: 'The Grand Canal.',
    tone: '#6c7c88',
    alt: 'The Grand Canal in Venice, the domes of Santa Maria della Salute beyond',
  },
  'ac-venice-flyer': {
    label: 'The Adriatic Collection · Venice (flyer)',
    brief: 'The Adriatic flyer’s Venice photograph: two spritzes above the Grand Canal.',
    tone: '#66808c',
    src: '/images/home/way-private-venice.jpg',
    alt: 'Two Aperol spritzes and cicchetti on a ledge above the Grand Canal at golden hour, Santa Maria della Salute beyond',
  },
  'ac-istria': {
    label: 'The Adriatic Collection · Rovinj & Istria',
    brief:
      'The flyer’s “A Peaks2Shores moment”: a truffle hunter and his dog in an Istrian wood (1180x676, the size the flyer holds).',
    tone: '#4a616c',
    src: '/images/journeys/jy-istria-truffle-hunter.jpg',
    alt: 'A truffle hunter in a hat greeting his white truffle dog in a green spring wood',
  },
  'ac-split': {
    label: 'The Adriatic Collection · Split',
    brief:
      'The flyer’s Diocletian’s Palace photograph (625x535, the size the flyer holds): the cathedral’s bell tower above the harbor.',
    tone: '#5b7d8c',
    src: '/images/journeys/jy-split-diocletians-palace.jpg',
    alt: 'The bell tower of St Domnius Cathedral above Diocletian’s Palace in Split, the harbor and the sea beyond',
  },
  'ac-dubrovnik': {
    label: 'The Adriatic Collection · Dubrovnik',
    brief:
      'The flyer’s Mount Srđ photograph (the Journey Book’s f_dubrovnik_hd.jpg): the Panorama Restaurant above the old town.',
    tone: '#465e6a',
    src: '/images/journeys/jy-dubrovnik-mount-srd.jpg',
    alt: 'Tables set on the terrace of the Panorama Restaurant on Mount Srđ, Dubrovnik’s old town and harbor far below',
  },
  /*
   * The Rhythm of Southern Africa (Marc's email of 28 Nov 2026). Marc's own
   * photographs of his journey with Liberty Southern Africa earlier this year
   * (public/images/drive: south-africa-*, botswana-chobe-*, zambia-*,
   * zimbabwe-*), and, where he has none of an experience, licensed photographs
   * of the real place from Wikimedia Commons (public/images/journeys/jy-africa-*,
   * credited in credits.json). His first choice for the hero: elephants; a
   * three-part film (Cape Town, Kapama, Victoria Falls) waits for footage.
   */
  'sa-hero': {
    label: 'Hero · The Rhythm of Southern Africa',
    brief:
      'Marc’s first choice: elephants in a beautiful natural landscape, ideally in golden evening light. Marc’s Drive: an elephant drinking in the Chobe River. Wide.',
    tone: '#5a7486',
    src: '/images/drive/botswana-chobe-elephant-river.jpg',
    alt: 'An elephant standing in the Chobe River, raising its trunk to drink, the floodplain and a wide sky beyond',
  },
  'sa-list': {
    label: 'The Rhythm of Southern Africa',
    brief: 'Marc’s Drive: a giraffe on a sandy track in the South African bush. Upright.',
    tone: '#6a7a86',
    src: '/images/drive/south-africa-safari-giraffe-track.jpg',
    alt: 'A giraffe standing on a red sandy track in the South African bush, hills beyond',
  },
  'sa-card': {
    label: 'Card · The Rhythm of Southern Africa',
    brief: 'Marc’s Drive: Victoria Falls from the Zimbabwean side.',
    tone: '#5d7a8c',
    src: '/images/drive/zimbabwe-victoria-falls-curtain.jpg',
    alt: 'The curtain of Victoria Falls in its mist, seen from the rainforest on the Zimbabwean side',
  },
  'home-jr-africa': {
    label: 'Home slider · The Rhythm of Southern Africa',
    brief: 'Marc’s Drive: boats on the Zambezi at sunset. Wide.',
    tone: '#3c5a70',
    src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
    alt: 'Boats on the Zambezi as the sun sets red over the river',
  },
  'sa-cape-town': {
    label: 'The Rhythm of Southern Africa · Cape Town',
    brief: 'Marc’s Drive: his group in the colorful streets of Bo-Kaap.',
    tone: '#7a8794',
    src: '/images/drive/south-africa-guests-bo-kaap.jpg',
    alt: 'A small group of travelers before a bright pink house painted with the word Bo-Kaap, Cape Town',
  },
  'sa-kapama': {
    label: 'The Rhythm of Southern Africa · Kapama',
    brief: 'A lion on Kapama Private Game Reserve (Wikimedia Commons, credited).',
    tone: '#7a8a8e',
    src: '/images/journeys/jy-africa-kapama-lion.jpg',
    alt: 'A male lion resting in the long grass below acacia trees on Kapama Private Game Reserve',
  },
  'sa-victoria-falls': {
    label: 'The Rhythm of Southern Africa · Victoria Falls',
    brief: 'Marc’s Drive: Victoria Falls from the bridge between Zimbabwe and Zambia.',
    tone: '#5f7e8e',
    src: '/images/drive/zimbabwe-victoria-falls-bridge.jpg',
    alt: 'Victoria Falls and its spray seen past the yellow railing of the Victoria Falls Bridge',
  },
  'sa-table-mountain': {
    label: 'The Rhythm of Southern Africa · Cape Town from above',
    brief: 'Marc’s Drive: Lion’s Head and the Atlantic seaboard from Table Mountain.',
    tone: '#5b7d94',
    src: '/images/drive/south-africa-lions-head-table-mountain.jpg',
    alt: 'Lion’s Head and the Atlantic seaboard seen from the top of Table Mountain',
  },
  'sa-catamaran': {
    label: 'The Rhythm of Southern Africa · Cape Town from the sea',
    brief: 'Table Mountain from a sunset cruise in Table Bay (Wikimedia Commons, credited).',
    tone: '#5e7f98',
    src: '/images/journeys/jy-africa-table-mountain-from-the-sea.jpg',
    alt: 'Table Mountain above Cape Town seen from the water of Table Bay, a red buoy in the foreground',
  },
  'sa-peninsula': {
    label: 'The Rhythm of Southern Africa · The Cape Peninsula',
    brief: 'Marc’s Drive: the African penguins of Boulders Beach.',
    tone: '#6f8ea4',
    src: '/images/drive/south-africa-boulders-beach-penguins.jpg',
    alt: 'African penguins on the sand of Boulders Beach among granite boulders, the sea beyond',
  },
  'sa-winelands': {
    label: 'The Rhythm of Southern Africa · The Cape Winelands',
    brief: 'Marc’s Drive: the barrel cellar of Lanzerac, Stellenbosch.',
    tone: '#4e5f6c',
    src: '/images/drive/south-africa-winelands-barrel-cellar.jpg',
    alt: 'Oak barrels marked Lanzerac lining a vaulted wine cellar in Stellenbosch',
  },
  'sa-gold': {
    label: 'The Rhythm of Southern Africa · The Spirit of Africa',
    brief: 'The drums of GOLD Restaurant, Cape Town (Wikimedia Commons, credited).',
    tone: '#4b5866',
    src: '/images/journeys/jy-africa-gold-restaurant-drums.jpg',
    alt: 'Rows of carved djembe drums stacked at GOLD Restaurant, Cape Town',
  },
  'sa-safari': {
    label: 'The Rhythm of Southern Africa · Into the wild',
    brief: 'A white rhino on Kapama Private Game Reserve (Wikimedia Commons, credited).',
    tone: '#6c7a72',
    src: '/images/journeys/jy-africa-kapama-white-rhino.jpg',
    alt: 'A white rhino in the warm evening light among the bushes of Kapama Private Game Reserve',
  },
  'sa-sundowners': {
    label: 'The Rhythm of Southern Africa · Sundowners',
    brief: 'Marc’s Drive: an open game-drive vehicle under an acacia in the golden light.',
    tone: '#6a7480',
    src: '/images/drive/south-africa-safari-game-drive-sunset.jpg',
    alt: 'An open game-drive vehicle under an acacia in the golden light of the South African bush',
  },
  'sa-zambezi': {
    label: 'The Rhythm of Southern Africa · Sunset on the Zambezi',
    brief: 'Marc’s Drive: boats on the Zambezi at sunset.',
    tone: '#3c5a70',
    src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
    alt: 'River boats on the Zambezi as the sun sets red over the water',
  },
  'sa-elephant-cafe': {
    label: 'The Rhythm of Southern Africa · Zambia',
    brief: 'Marc’s Drive: elephants under the trees near Livingstone, Zambia.',
    tone: '#6a7d78',
    src: '/images/drive/zambia-livingstone-elephants.jpg',
    alt: 'Elephants in the shade of tall trees near Livingstone, Zambia, a lawn before them',
  },
  'sa-chobe': {
    label: 'The Rhythm of Southern Africa · Chobe',
    brief: 'Marc’s Drive: elephants grazing the Chobe floodplain.',
    tone: '#6d8794',
    src: '/images/drive/botswana-chobe-elephants-floodplain.jpg',
    alt: 'Two elephants grazing the green floodplain of the Chobe River, Botswana',
  },
  'sa-falls': {
    label: 'The Rhythm of Southern Africa · The Smoke That Thunders',
    brief: 'Marc’s Drive: Victoria Falls through the rainforest.',
    tone: '#5f7e8e',
    src: '/images/drive/zimbabwe-victoria-falls-gorge.jpg',
    alt: 'Victoria Falls plunging into its gorge, mist rising past the rainforest trees',
  },
  'sa-farewell': {
    label: 'The Rhythm of Southern Africa · A farewell celebration',
    brief: 'Marc’s Drive: his group at an evening of African food and music.',
    tone: '#4c5662',
    src: '/images/drive/south-africa-guests-african-feast.jpg',
    alt: 'Guests in colorful African print shirts sharing a long dinner table at an African feast',
  },
  // The journey's countries on the Destinations page and in the menu, each
  // with a photograph of its own rather than the journey's list photograph.
  'dest-zimbabwe': {
    label: 'Destination · Zimbabwe',
    brief: 'Marc’s Drive: a hippo in the Zambezi.',
    tone: '#5f7686',
    src: '/images/drive/zimbabwe-zambezi-hippo.jpg',
    alt: 'A hippo yawning in the Zambezi, the evening light on the water',
  },
  'dest-botswana': {
    label: 'Destination · Botswana',
    brief: 'Marc’s Drive: giraffes in Chobe National Park.',
    tone: '#7a8a90',
    src: '/images/drive/botswana-chobe-giraffes.jpg',
    alt: 'Two giraffes among the dry bush of Chobe National Park, Botswana',
  },
  'dest-zambia': {
    label: 'Destination · Zambia',
    brief: 'Marc’s Drive: elephants near Livingstone.',
    tone: '#6a7d78',
    src: '/images/drive/zambia-livingstone-elephants.jpg',
    alt: 'Elephants in the shade of tall trees near Livingstone, Zambia',
  },
  /*
   * The Soul of Sicily (Marc's brief of 27 Nov 2026). Two sources: Marc's
   * Drive (Destinations / Italy / Sicily: Shutterstock photographs he
   * licensed; web copies in public/images/drive and sc-card, sc-list), and the
   * photographs of the Liberty Sicily itinerary (22-29 May 2027), upscaled
   * 4x with Magnific Precision for the experiences the Drive has no photograph
   * of (public/images/journeys/jy-sicily-*, and sc-hero).
   */
  'sc-hero': {
    label: 'Hero · The Soul of Sicily',
    brief:
      'Marc’s brief: Taormina above the Mediterranean with Mount Etna beyond. The Liberty itinerary’s photograph, upscaled 4x. Wide.',
    tone: '#3f6f86',
    alt: 'The bay below Taormina from the hillside, oleander in bloom, Mount Etna rising beyond the coast',
  },
  'sc-list': {
    label: 'The Soul of Sicily',
    brief: 'Marc’s Drive: the Benedictine cloister of Monreale Cathedral. Upright.',
    tone: '#4d6d7c',
    alt: 'Carved columns and arches in the cloister of Monreale Cathedral, a palm and the bell tower beyond',
  },
  'sc-card': {
    label: 'Card · The Soul of Sicily',
    brief: 'Marc’s Drive: the Teatro Antico of Taormina above the coast.',
    tone: '#3d6f8c',
    alt: 'The Teatro Antico of Taormina on its hilltop above the coast and Isola Bella',
  },
  'sc-palermo': {
    label: 'The Soul of Sicily · Palermo',
    brief: 'The Liberty itinerary’s Palermo street photograph, upscaled 4x.',
    tone: '#6a7a86',
    src: '/images/journeys/jy-sicily-palermo-street.jpg',
    alt: 'A lively lane in Palermo’s old town, café tables and a street vendor in the afternoon sun',
  },
  'sc-cefalu': {
    label: 'The Soul of Sicily · Cefalù',
    brief: 'Marc’s Drive: Cefalù Cathedral from above.',
    tone: '#5a7a8e',
    src: '/images/drive/italy-cefalu-cathedral.jpg',
    alt: 'The Norman cathedral of Cefalù and its twin towers below the cliffs of La Rocca',
  },
  'sc-agrigento': {
    label: 'The Soul of Sicily · Agrigento',
    brief: 'Marc’s Drive: the Valley of the Temples.',
    tone: '#64808c',
    src: '/images/drive/italy-agrigento-valley-of-the-temples.jpg',
    alt: 'The Temple of Concordia among olive and almond trees in the Valley of the Temples, Agrigento',
  },
  'sc-taormina': {
    label: 'The Soul of Sicily · Taormina',
    brief: 'Marc’s Drive: a lane off Taormina’s Corso Umberto.',
    tone: '#5f7686',
    src: '/images/drive/italy-taormina-corso.jpg',
    alt: 'A flight of steps lined with shops and ceramics off Corso Umberto in Taormina',
  },
  'sc-gangi': {
    label: 'The Soul of Sicily · Behind the doors of Sicilian aristocracy',
    brief: 'Marc’s Drive: Palermo from above, its maiolica dome and the mountains.',
    tone: '#5d7a8a',
    src: '/images/drive/italy-palermo-maiolica-dome.jpg',
    alt: 'A maiolica-tiled dome above the rooftops and churches of Palermo, the mountains beyond',
  },
  'sc-monreale': {
    label: 'The Soul of Sicily · Monreale after hours',
    brief: 'The Liberty itinerary’s photograph of Monreale Cathedral’s nave, upscaled 4x. Upright.',
    tone: '#5c6f80',
    src: '/images/journeys/jy-sicily-monreale-mosaics.jpg',
    alt: 'The golden mosaics of Monreale Cathedral, Christ Pantocrator in the apse above the nave',
  },
  'sc-cooking': {
    label: 'The Soul of Sicily · From garden to table',
    brief: 'The Liberty itinerary’s cooking class photograph, upscaled 4x.',
    tone: '#6c7f8a',
    src: '/images/journeys/jy-sicily-cooking-class.jpg',
    alt: 'Two guests in aprons preparing fresh vegetables at a countryside cooking class in Sicily',
  },
  'sc-temples': {
    label: 'The Soul of Sicily · Ancient Sicily in the golden light',
    brief: 'Marc’s Drive: the Valley of the Temples.',
    tone: '#64808c',
    src: '/images/drive/italy-agrigento-valley-of-the-temples.jpg',
    alt: 'The Temple of Concordia above the olive groves of the Valley of the Temples, Agrigento',
  },
  'sc-boat': {
    label: 'The Soul of Sicily · Sicily from the sea',
    brief: 'The Liberty itinerary’s private boat photograph, upscaled 4x.',
    tone: '#3c78a0',
    src: '/images/journeys/jy-sicily-private-boat.jpg',
    alt: 'A two-masted wooden sailing boat on the open Ionian Sea under a blue sky',
  },
  'sc-etna': {
    label: 'The Soul of Sicily · Mount Etna',
    brief: 'The Liberty itinerary’s photograph of a 4x4 on Mount Etna, upscaled 4x.',
    tone: '#5a7186',
    src: '/images/journeys/jy-sicily-etna-jeep.jpg',
    alt: 'A green 4x4 on a lava track across the slopes of Mount Etna, the volcano’s summit beyond',
    // Toward the right, so an upright frame keeps the whole 4x4 (it stands
    // at the photograph's right edge) with the summit still in view.
    pos: '96% 50%',
  },
  'home-jr-sicily': {
    label: 'Home slider · The Soul of Sicily',
    brief: 'Marc’s Drive: Cefalù from above, below La Rocca. Wide.',
    tone: '#3f7c96',
    src: '/images/home/jr-sicily-cefalu.jpg',
    alt: 'Cefalù on its headland below the cliffs of La Rocca, the turquoise sea around it',
  },
  /*
   * La Dolce Vita in Southern Italy (Marc's email of 27 Nov 2026). No client
   * photographs exist yet (Ishika will source them from Liberty Italy), so
   * every slot holds a licensed photograph of the real place: Unsplash, and
   * Lecce from Wikimedia Commons (public/images/journeys/jy-dolce-*, author
   * and licence in public/images/credits.json).
   */
  'dv-hero': {
    label: 'Hero · La Dolce Vita in Southern Italy',
    brief:
      'Marc’s first choice: Capri’s Faraglioni and turquoise water, ideally with a traditional boat. Wide.',
    tone: '#2f7f95',
    src: '/images/journeys/jy-dolce-capri-faraglioni-turquoise.jpg',
    alt: 'Capri’s Faraglioni at the end of a turquoise bay below wooded cliffs, small boats on the water',
  },
  'dv-list': {
    label: 'La Dolce Vita in Southern Italy',
    brief: 'Polignano a Mare above the Adriatic. Upright.',
    tone: '#4f8aa0',
    src: '/images/journeys/jy-dolce-polignano-upright.jpg',
    alt: 'The whitewashed old town of Polignano a Mare on its limestone cliff above the Adriatic',
  },
  'dv-card': {
    label: 'Card · La Dolce Vita in Southern Italy',
    brief: 'Positano on the Amalfi Coast. Wide.',
    tone: '#3f7891',
    src: '/images/journeys/jy-dolce-positano.jpg',
    alt: 'Positano’s colorful houses climbing the cliff above its beach, boats on the blue sea',
  },
  'home-jr-dolce-vita': {
    label: 'Home slider · La Dolce Vita in Southern Italy',
    brief: 'Marc’s choice of 24 Dec 2026: Hotel Punta Tragara and the Faraglioni from the air.',
    tone: '#344754',
    src: '/images/drive/italy-capri-punta-tragara-aerial.jpg',
    alt: 'Hotel Punta Tragara on its cliff above the Faraglioni rocks, Capri',
  },
  'dv-fasano': {
    label: 'La Dolce Vita in Southern Italy · Fasano & the Valle d’Itria',
    brief: 'The trulli of Alberobello.',
    tone: '#5f86a0',
    src: '/images/journeys/jy-dolce-alberobello-trulli.jpg',
    alt: 'A row of whitewashed trulli in Alberobello, symbols painted on their conical stone roofs, cypresses behind',
  },
  'dv-monopoli': {
    label: 'La Dolce Vita in Southern Italy · Monopoli & Polignano a Mare',
    brief: 'Monopoli’s old town and harbor from above.',
    tone: '#2f7f95',
    src: '/images/journeys/jy-dolce-monopoli-aerial.jpg',
    alt: 'Monopoli’s white old town on its point from above, the harbor and turquoise Adriatic around it',
  },
  'dv-lecce': {
    label: 'La Dolce Vita in Southern Italy · Lecce',
    brief: 'Lecce’s Piazza del Duomo.',
    tone: '#3d6f95',
    src: '/images/journeys/jy-dolce-lecce-duomo.jpg',
    alt: 'The bell tower and Baroque facades of Lecce’s Piazza del Duomo under a deep blue sky',
  },
  'dv-amalfi-coast': {
    label: 'La Dolce Vita in Southern Italy · Sorrento & the Amalfi Coast',
    brief: 'The Amalfi Coast from Ravello.',
    tone: '#3a6f8e',
    src: '/images/journeys/jy-dolce-ravello-view.jpg',
    alt: 'The Amalfi Coast from a garden terrace in Ravello, an umbrella pine above the blue sea and the mountains',
  },
  'dv-capri': {
    label: 'La Dolce Vita in Southern Italy · Capri',
    brief: 'Capri from above, the Faraglioni and the boats. Upright.',
    tone: '#3a9bb5',
    src: '/images/journeys/jy-dolce-capri-from-above.jpg',
    alt: 'Capri’s cliffs and the Faraglioni from high above, boats crossing the turquoise sea',
  },
  'dv-sig-puglia': {
    label: 'La Dolce Vita in Southern Italy · The timeless charm of Puglia',
    brief: 'Ostuni, the White City.',
    tone: '#6a8ea6',
    src: '/images/journeys/jy-dolce-ostuni.jpg',
    alt: 'Ostuni, the White City, its whitewashed houses and cathedral crowning the hill under a cloud-dappled sky',
  },
  'dv-sig-matera': {
    label: 'La Dolce Vita in Southern Italy · Matera, a city carved in stone',
    brief: 'The Sassi of Matera in the evening.',
    tone: '#4a5f7e',
    src: '/images/journeys/jy-dolce-matera-blue-hour.jpg',
    alt: 'The Sassi of Matera at dusk, lamps lit along the stone lanes and a bell tower against the evening sky',
  },
  'dv-sig-adriatic': {
    label: 'La Dolce Vita in Southern Italy · Along the Adriatic',
    brief: 'Polignano a Mare above the Adriatic.',
    tone: '#3a8ea5',
    src: '/images/journeys/jy-dolce-polignano.jpg',
    alt: 'Polignano a Mare’s white houses on the cliffs above the turquoise water of the Lama Monachile cove',
  },
  'dv-sig-lecce': {
    label: 'La Dolce Vita in Southern Italy · Lecce',
    brief: 'Lecce’s Baroque in the evening light.',
    tone: '#3b62a0',
    src: '/images/journeys/jy-dolce-lecce-baroque.jpg',
    alt: 'A carved Baroque crown of Lecce stone glowing in the late sun against a deep blue sky, on the Piazza del Duomo',
  },
  'dv-sig-sorrento': {
    label: 'La Dolce Vita in Southern Italy · An evening in Sorrento',
    brief: 'Sorrento’s Marina Grande at sunset.',
    tone: '#5a7896',
    src: '/images/journeys/jy-dolce-sorrento-evening.jpg',
    alt: 'Wooden fishing boats at Sorrento’s Marina Grande as the sun sets over the bay',
  },
  'dv-sig-amalfi': {
    label: 'La Dolce Vita in Southern Italy · Beyond the icons of the Amalfi Coast',
    brief: 'The town of Amalfi from its pier.',
    tone: '#4f7f98',
    src: '/images/journeys/jy-dolce-amalfi.jpg',
    alt: 'Amalfi from its pier, the waterfront and cathedral bell tower below green mountains',
  },
  'dv-sig-capri-arrival': {
    label: 'La Dolce Vita in Southern Italy · Arriving in Capri in style',
    brief: 'Capri’s Marina Grande from the water.',
    tone: '#3a92ad',
    src: '/images/journeys/jy-dolce-capri-marina-grande.jpg',
    alt: 'Boats in the turquoise harbor of Capri’s Marina Grande, white and colored houses below the island’s cliffs',
  },
  'dv-sig-capri-sea': {
    label: 'La Dolce Vita in Southern Italy · Capri from the sea',
    brief: 'A traditional wooden boat at the Faraglioni.',
    tone: '#4f7e95',
    src: '/images/journeys/jy-dolce-capri-boat-faraglioni.jpg',
    alt: 'A wooden motorboat cutting across the sea toward the Faraglioni of Capri',
  },
  'dv-sig-farewell': {
    label: 'La Dolce Vita in Southern Italy · A farewell to remember',
    brief: 'Capri in the evening.',
    tone: '#5a6f8e',
    src: '/images/journeys/jy-dolce-capri-marina-dusk.jpg',
    alt: 'Capri’s Marina Grande at dusk, the waterfront lit beneath the island’s cliffs and boats moored in the harbor',
  },
  'dv-rome-colosseum': {
    label: 'La Dolce Vita in Southern Italy · Rome extension · The Colosseum',
    brief: 'The Colosseum at blue hour.',
    tone: '#4a6f95',
    src: '/images/journeys/jy-dolce-rome-colosseum.jpg',
    alt: 'The Colosseum in Rome in the blue hour before dawn, its arches lit from within under a cloudy sky',
  },
  'dv-rome-pompeii': {
    label: 'La Dolce Vita in Southern Italy · Rome extension · Pompeii',
    brief: 'The Forum of Pompeii and Mount Vesuvius.',
    tone: '#4a6f9e',
    src: '/images/journeys/jy-dolce-pompeii-forum.jpg',
    alt: 'The Forum of Pompeii, its ruined columns and arches below Mount Vesuvius',
  },
  'dv-rome-piazza': {
    label: 'La Dolce Vita in Southern Italy · Rome extension · Piazza Navona',
    brief: 'Piazza Navona.',
    tone: '#5a7186',
    src: '/images/journeys/jy-dolce-rome-piazza-navona.jpg',
    alt: 'Piazza Navona in Rome, its fountains, obelisk and the church of Sant’Agnese in Agone',
  },
  'dv-rome-vatican': {
    label: 'La Dolce Vita in Southern Italy · Rome extension · The Vatican',
    brief: 'St. Peter’s Basilica from the outside.',
    tone: '#5d82a8',
    src: '/images/journeys/jy-dolce-rome-st-peters.jpg',
    alt: 'St. Peter’s Basilica and the obelisk of St. Peter’s Square under a clear blue sky',
  },
  'dep-adriatic': {
    label: 'Departures · The Adriatic Collection',
    brief: 'Sailing off Hvar. Small landscape crop.',
    tone: '#2f7a8a',
    src: '/images/drive/croatia-hvar-sailing.jpg',
    alt: 'A yacht at anchor over turquoise water off Hvar',
  },
  'dest-croatia': {
    label: 'Destination · Croatia',
    brief: 'A Dalmatian old town by the sea.',
    tone: '#5b6f78',
    src: '/images/drive/croatia-korcula-old-town.jpg',
    alt: 'The old town of Korčula on its peninsula in the Adriatic',
  },
  'sl-hero': {
    label: 'Hero · The Swiss Lakes',
    brief: 'Lucerne’s old town on the water. Wide.',
    tone: '#5f7580',
    src: '/images/drive/switzerland-lucerne-old-town-river.jpg',
    alt: 'Lucerne old town facades across the turquoise Reuss',
  },
  // List photographs for the Journeys index: upright, 4K, and nowhere else.
  'sl-list': {
    label: 'The Swiss Lakes',
    brief: 'Lake Lucerne country from above. Upright.',
    tone: '#4d5c5e',
    src: '/images/drive/switzerland-pilatus-cable-car.jpg',
    alt: 'A red cable car descending over forest from Pilatus',
  },
  'ma-list': {
    label: 'Mallorca',
    brief: 'The Tramuntana coast — cliffs, pines, clear water. Upright.',
    tone: '#4d6f7a',
    alt: 'Pine-covered cliffs falling to a cove of clear turquoise water on the Mallorcan coast',
  },
  'cp-list': {
    label: 'The Cape',
    brief: 'The Cape Peninsula from the cliffs. Upright.',
    tone: '#6c7f86',
    src: '/images/drive/south-africa-cape-point-cliffs.jpg',
    alt: 'The Cape Point headland and the Atlantic from the cliff path',
  },
  'ce-list': {
    label: 'Como & the Engadin',
    brief: 'A villa on Lake Como, the mountains behind. Upright.',
    tone: '#5e6e76',
    alt: 'A lakeside villa and its gardens on Lake Como, a motor launch passing',
  },
  // The Instagram links page leads with this, not a photograph from the site.
  'links-amalfi': {
    label: 'Amalfi, Slowly',
    brief: 'The Amalfi coast from the water.',
    tone: '#819098',
    src: '/images/home-hero.jpg',
    alt: 'A sailing boat at anchor off the Amalfi Coast, a cliffside town and the coast fading into haze behind',
  },
  'plan-private': {
    label: 'Bespoke private travel',
    brief: 'Guests on their own journey, somewhere memorable. Upright.',
    tone: '#8c9ea6',
    src: '/images/drive/switzerland-guests-jungfraujoch.jpg',
    alt: 'Guests with the Swiss flag on the Jungfraujoch snowfield',
  },
  'not-found': {
    label: 'Not found',
    brief: 'A quiet path through open country. Upright.',
    tone: '#758892',
    src: '/images/drive/switzerland-gstaad-meadow.jpg',
    alt: 'Alpine meadow and footpath above Gstaad',
  },

  /* ---- Journeys index -------------------------------------------------- */
  'jl-1': {
    label: 'Amalfi, Slowly',
    brief: 'Amalfi — a fishing boat below lemon terraces.',
    tone: '#819098',
    alt: 'Positano rising from the sea beneath steep mountains, seen from a boat',
  },
  'jl-2': {
    label: 'The Swiss Lakes',
    brief: 'Swiss lake — still water, larches, first snow on the peaks.',
    tone: '#4d5c5e',
    alt: 'A belle-époque grand hotel on the green water of Lake Lucerne, wooded slopes behind',
  },
  'jl-3': {
    label: 'Mallorca',
    brief: 'Mallorca — a stone finca, olive trees, the Tramuntana behind.',
    tone: '#8798a1',
    alt: 'Valldemossa among the wooded slopes of the Tramuntana',
  },
  'jl-4': {
    label: 'The Cape',
    brief: 'Cape winelands — vines, mountains, a farmhouse in warm light.',
    tone: '#5c707b',
    alt: 'A Franschhoek wine farm among vineyards beneath the mountains',
  },
  'jl-5': {
    label: 'Como & the Engadin',
    brief: 'Lake Como — a villa garden meeting the water.',
    tone: '#5e6e76',
    alt: 'A lakeside villa garden meeting the water at Varenna on Lake Como',
  },
  // The Journeys page's opening photograph: the Shutterstock image Marc chose
  // (his reply, point 42; Ishika's notes of 28 November 2026, item 4),
  // Shutterstock AI image 4221711959, from the client's Google Drive.
  'jx-hero': {
    label: 'Journeys · the opening',
    brief: 'Marc’s choice: guests at a long table under a pergola above the vineyards at dusk.',
    tone: '#4f6875',
    src: '/images/journeys/jx-hero-valpolicella-table.jpg',
    alt: 'Guests raising their glasses at a long candlelit table under a pergola above the Valpolicella vineyards at dusk',
  },

  /* ---- Journey: Amalfi, Slowly ----------------------------------------- */
  'am-hero': {
    label: 'Hero · Amalfi from the water',
    brief: 'Amalfi coast from the water, a single boat, early light — no crowds, no landmarks.',
    tone: '#5a6971',
    alt: 'Amalfi from the water, the town stacked against terraced cliffs, boats in the harbor',
  },
  'am-why': {
    label: 'Lemon terraces',
    brief: 'Lemon terraces above the sea, a person picking, warm light.',
    tone: '#7c97a5',
    alt: 'Terraced hillsides falling to the sea below Ravello',
  },
  'am-map': {
    label: 'Map · Sorrento peninsula',
    brief: 'Sorrento peninsula, hand-drawn or muted — Positano, Nerano, Ravello, Capri marked.',
    tone: '#c7dae3',
    alt: 'The Sorrento coast and harbor from above, the peninsula stretching into the bay',
  },
  'am-h1': {
    label: 'Above Positano',
    brief: 'Hotel terrace above the sea, umbrella pines, evening light.',
    tone: '#a2b5bf',
    alt: 'A tiled hotel terrace above Positano, table and chairs facing the sea',
  },
  'am-h2': {
    label: 'The quiet side',
    brief: 'Cloister courtyard with citrus trees and stone arches.',
    tone: '#95a7b0',
    alt: 'Cloister arches around a quiet courtyard garden',
  },
  d1: {
    label: 'Day 01',
    brief: 'Hotel terrace, first evening, glasses on a table.',
    tone: '#7b8b93',
    alt: 'Glasses of prosecco and a candle on a terrace table in Positano, first evening',
  },
  d2: {
    label: 'Day 02',
    brief: 'Steep lane in Positano, morning shade, one figure.',
    tone: '#7c97a5',
    alt: 'A steep stepped lane in Positano, a glimpse of blue sea at its end',
  },
  d3: {
    label: 'Day 03',
    brief: 'Wooden boat at anchor, turquoise water, people swimming.',
    tone: '#4d6f7a',
    alt: 'Small boats on clear water beside a rocky islet off the Amalfi Coast',
  },
  d4: {
    label: 'Day 04',
    brief: 'Lemon grove path, dappled light, a set table below.',
    tone: '#7a98a7',
    alt: 'A historic villa garden in Ravello under umbrella pines',
  },
  d5: {
    label: 'Day 05',
    brief: 'Empty sunbeds at a beach club, late morning.',
    tone: '#6c7f86',
    alt: 'A beach club from above at Positano, blue umbrellas lined up by the water',
  },
  d6: {
    label: 'Day 06',
    brief: 'Capri cliffs from the water, a small boat.',
    tone: '#5a6d78',
    alt: 'Capri’s sea stacks from the water, a small boat passing beneath the arch',
  },
  d7: {
    label: 'Day 07',
    brief: 'Hands stretching fresh mozzarella, farmhouse kitchen.',
    tone: '#78909d',
    alt: 'Hands stretching fresh mozzarella in a Campanian dairy',
  },
  d8: {
    label: 'Day 08',
    brief: 'Coastal footpath high above the sea, two walkers.',
    tone: '#758892',
    alt: 'Walkers on the Path of the Gods high above the Amalfi Coast',
  },
  d9: {
    label: 'Day 09',
    brief: 'Breakfast table on a terrace, morning light.',
    tone: '#96abb5',
    alt: 'Coffee and sugared pastries on a marble table, morning',
  },
  g1: {
    label: 'Wide',
    brief: 'The coast from the water at dusk.',
    tone: '#4d6f7a',
    alt: 'The Amalfi Coast at dusk, a town on the cliffs above the harbor',
  },
  g2: {
    label: 'Detail',
    brief: 'Lemons in a crate.',
    tone: '#7c97a5',
    alt: 'Ripe lemons, some halved, in wooden crates',
  },
  g3: {
    label: 'Human',
    brief: 'Two guests laughing at a table.',
    tone: '#7b8b93',
    alt: 'A white tablecloth laid with crystal glasses, plates and lemons in dappled light',
  },
  g4: {
    label: 'Architecture',
    brief: 'A cloister arch.',
    tone: '#7a98a7',
    alt: 'A cloister arcade of stone columns and greenery',
  },
  g5: {
    label: 'Quiet',
    brief: 'An empty terrace at noon.',
    tone: '#6c7f86',
    alt: 'An empty whitewashed terrace above Positano at noon',
  },

  /* ---- Journey: The Swiss Lakes — day by day --------------------------- */
  'sl-1': {
    label: 'Day 01',
    brief: 'Lucerne’s lakefront, a steamer at the jetty.',
    tone: '#6f8088',
    alt: 'The Chapel Bridge and old town of Lucerne reflected in the still river',
  },
  'sl-2': {
    label: 'Day 02',
    brief: 'A paddle steamer on Lake Lucerne, mountains behind.',
    tone: '#5f7580',
    alt: 'A paddle steamer on Lake Lucerne under low cloud',
  },
  'sl-3': {
    label: 'Day 03',
    brief: 'Pilatus above the cloud, cogwheel rail.',
    tone: '#6b7a7c',
    alt: 'The view from Pilatus at sunrise, ridges falling to Lake Lucerne below the cloud',
  },
  'sl-4': {
    label: 'Day 04',
    brief: 'The Albula line — a viaduct in the forest.',
    tone: '#5c6d76',
    alt: 'A red Rhaetian Railway train crossing the Landwasser Viaduct in the forest',
  },
  'sl-5': {
    label: 'Day 05',
    brief: 'Lake Sils, still water, larches.',
    tone: '#4d5c5e',
    alt: 'Golden larches above Lake Sils, peaks and a clear autumn sky',
  },
  'sl-6': {
    label: 'Day 06',
    brief: 'An Engadin village lane, sgraffito houses.',
    tone: '#8798a1',
    alt: 'Sgraffito walls and flower boxes on an Engadin house in Guarda',
  },
  'sl-7': {
    label: 'Day 07',
    brief: 'A rowing boat on an Engadin lake, nobody hurrying.',
    tone: '#5d6f78',
    alt: 'A wooden jetty on Lej da Staz, larch forest and peaks mirrored in the lake',
  },
  'sl-8': {
    label: 'Day 08',
    brief: 'Zürich’s lake shore in morning light.',
    tone: '#8a949a',
    alt: 'Sailboats at anchor on Lake Zurich at sunrise',
  },

  /* ---- Journey: Mallorca — day by day ---------------------------------- */
  'ma-1': {
    label: 'Day 01',
    brief: 'The Tramuntana from the road, olives below.',
    tone: '#748c97',
    alt: 'The Tramuntana mountains from a high pass, ridges fading towards the sea',
  },
  'ma-2': {
    label: 'Day 02',
    brief: 'Deià on its hill, the sea behind.',
    tone: '#8798a1',
    alt: 'Deià on its hill beneath the Tramuntana, terracotta roofs in the foreground',
  },
  'ma-3': {
    label: 'Day 03',
    brief: 'A cove on the west coast, clear water.',
    tone: '#4d6f7a',
    alt: 'A turquoise cove on the Mallorcan coast framed by pines',
  },
  'ma-4': {
    label: 'Day 04',
    brief: 'Old olive trees on a terrace.',
    tone: '#748c97',
    alt: 'Old olive trees in a dry field, cloud on the Mallorcan mountains',
  },
  'ma-5': {
    label: 'Day 05',
    brief: 'The wooden train to Sóller, orange groves.',
    tone: '#7c97a5',
    alt: 'Boats in the bay at Port de Sóller, the town on the hill',
  },
  'ma-6': {
    label: 'Day 06',
    brief: 'A finca pool at noon, empty.',
    tone: '#8798a1',
    alt: 'A long stone-edged pool at a Mallorcan finca, palms and mountains behind',
  },
  'ma-7': {
    label: 'Day 07',
    brief: 'Palma’s old town, morning.',
    tone: '#96abb5',
    alt: 'Palma Cathedral reflected in calm water',
  },

  /* ---- Journey: The Cape — day by day ---------------------------------- */
  'cp-1': {
    label: 'Day 01',
    brief: 'Table Mountain from the city, late light.',
    tone: '#6c7f86',
    alt: 'Table Mountain across the bay from Bloubergstrand at sunset',
  },
  'cp-2': {
    label: 'Day 02',
    brief: 'The city from the mountain top.',
    tone: '#7f9aa3',
    alt: 'Camps Bay and the Twelve Apostles from above',
  },
  'cp-3': {
    label: 'Day 03',
    brief: 'Vineyards and a Cape Dutch farmhouse.',
    tone: '#5c707b',
    alt: 'A whitewashed Cape Dutch farmhouse at the end of a brick path under old oaks',
  },
  'cp-4': {
    label: 'Day 04',
    brief: 'Vines in rows under the mountains.',
    tone: '#637c88',
    alt: 'Rows of vines beneath the mountains near Stellenbosch',
  },
  'cp-5': {
    label: 'Day 05',
    brief: 'A long table laid outdoors at dusk.',
    tone: '#78909d',
    alt: 'A wine estate terrace and lawn beneath the mountains, Stellenbosch',
  },
  'cp-6': {
    label: 'Day 06',
    brief: 'Sunset over the winelands.',
    tone: '#7c97a5',
    alt: 'Vineyards climbing towards a mountain in the Stellenbosch winelands',
  },
  'cp-7': {
    label: 'Day 07',
    brief: 'Chapman’s Peak, the coast road above the Atlantic.',
    tone: '#5a6d78',
    alt: 'Chapman’s Peak Drive cut into the cliffs above the Atlantic, late light',
  },
  'cp-8': {
    label: 'Day 08',
    brief: 'Cape Point cliffs, or the penguins at Boulders.',
    tone: '#6c7f86',
    alt: 'The lighthouse on the cliffs at Cape Point above a deep blue sea',
  },
  'cp-9': {
    label: 'Day 09',
    brief: 'A long empty Atlantic beach.',
    tone: '#8a949a',
    alt: 'The long white beach at Noordhoek from the hillside',
  },
  'cp-10': {
    label: 'Day 10',
    brief: 'A fire on the beach, evening.',
    tone: '#5c707b',
    alt: 'Dune grass on Noordhoek beach in warm evening light',
  },
  'cp-11': {
    label: 'Day 11',
    brief: 'Cape Town harbor, morning.',
    tone: '#7f9aa3',
    alt: 'The V&A Waterfront harbor with Table Mountain behind',
  },

  /* ---- Journey: Como & the Engadin — day by day ------------------------ */
  'ce-1': {
    label: 'Day 01',
    brief: 'A villa garden meeting Lake Como.',
    tone: '#5e6e76',
    alt: 'Stone arches and potted plants on a villa balcony above Lake Como',
  },
  'ce-2': {
    label: 'Day 02',
    brief: 'A boat on Lake Como, villas along the shore.',
    tone: '#5a6d78',
    alt: 'Lake Como from the bow of a wooden motorboat',
  },
  'ce-3': {
    label: 'Day 03',
    brief: 'Bellagio’s point and its gardens.',
    tone: '#657983',
    alt: 'Bellagio on its point between the arms of Lake Como',
  },
  'ce-4': {
    label: 'Day 04',
    brief: 'A jetty on the lake, empty chairs.',
    tone: '#6c7f86',
    alt: 'A jetty with a classic wooden boat on Lake Como',
  },
  'ce-5': {
    label: 'Day 05',
    brief: 'The Bernina line crossing a viaduct.',
    tone: '#5c6d76',
    alt: 'A red Bernina train crossing a stone viaduct in Valposchiavo',
  },
  'ce-6': {
    label: 'Day 06',
    brief: 'St. Moritz and its lake, first snow.',
    tone: '#8a949a',
    alt: 'St. Moritz lake in early snow, autumn larches on the shore',
  },
  'ce-7': {
    label: 'Day 07',
    brief: 'Val Roseg larches in October gold.',
    tone: '#7c97a5',
    alt: 'Engadin larch needles turned gold in October',
  },
  'ce-8': {
    label: 'Day 08',
    brief: 'A still Engadin lake at dawn.',
    tone: '#4d5c5e',
    alt: 'Lake Sils at dusk, trees silhouetted on the shore beneath the mountains',
  },
  'ce-9': {
    label: 'Day 09',
    brief: 'Soglio on its ledge, granite behind.',
    tone: '#657983',
    alt: 'Soglio at night on its ledge in Val Bregaglia',
  },
  'ce-10': {
    label: 'Day 10',
    brief: 'A train leaving the mountains.',
    tone: '#6b7a7c',
    alt: 'A Rhaetian Railway train on the Albula line in autumn color',
  },

  /* ---- Marc ------------------------------------------------------------ */
  'marc-portrait': {
    label: 'Marc Haeni',
    brief: 'Studio portrait of Marc Haeni.',
    tone: '#dfecf5', // the stone ground he is cut out against (--color-stone)
    src: '/brand/marc.webp',
    alt: 'Marc Haeni, founder of Peaks2Shores',
    width: 1150,
    height: 1400,
  },
  // Chosen by Marc for Our Story (October 2026).
  'story-hero': {
    label: 'Our story · the opening',
    brief: 'The Bachalpsee trail above Grindelwald: a path, an alpine lake, the peaks beyond.',
    tone: '#527283',
    src: '/images/story-hero.jpg',
    alt: 'A gravel trail through green alpine meadows to the Bachalpsee above Grindelwald, Switzerland, snow-capped peaks beyond',
  },
  'marc-eiger': {
    label: 'Marc Haeni',
    brief: 'Marc in the VIP lounge of the Eiger Express, Grindelwald.',
    tone: '#2f3b45',
    src: '/images/marc-eiger.jpg',
    alt: 'Marc Haeni, founder of Peaks2Shores, in the VIP lounge of the Eiger Express in Grindelwald, a gondola passing the window behind him',
  },

  /* ---- Journal --------------------------------------------------------- */
  'jn-1': {
    label: 'The Engadin',
    brief: 'A high valley in larch-gold light, late autumn.',
    tone: '#657983',
    alt: 'Golden larches framing Lake Sils in the Engadin, late autumn',
  },
  'jn-2': {
    label: 'September on the coast',
    brief: 'An empty Amalfi beach in soft September light.',
    tone: '#6c7f86',
    alt: 'The Amalfi Coast in soft light, boats moored below the town',
  },
  'jn-3': {
    label: 'At the table',
    brief: 'A family table mid-meal, plates and hands, no faces.',
    tone: '#78909d',
    alt: 'A long table laid outdoors in the shade of a great tree',
  },
  'jn-4': {
    label: 'A hotel worth the trip',
    brief: 'A hotel corridor or reading room, nobody in it.',
    tone: '#95a7b0',
    alt: 'Two wooden chairs on a whitewashed terrace above the sea',
  },
  /* ---- Marc’s Drive, 9 Dec 2026 round ---------------------------------------- */
  // One slot per picture Marc linked in his review of 3-8 Dec 2026, exported from the raw
  // Drive files by the round’s preparation script. Keys are `dr-` + the file name. `pos` is the
  // subject’s place in the frame, for the crops that need it.
  'dr-africa-community-visit-children': {
    label: 'Drive · africa community visit children',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R055).',
    tone: '#5c7e95',
    src: '/images/drive/africa-community-visit-children.jpg',
    alt: 'Traveler crouching with a group of smiling local children on a green savannah',
  },
  'dr-antarctica-expedition-ship-ice': {
    label: 'Drive · antarctica expedition ship ice',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R110).',
    tone: '#5e8299',
    src: '/images/drive/antarctica-expedition-ship-ice.jpg',
    alt: 'Expedition ship among snow-covered polar shores at low sun',
  },
  'dr-antarctica-expedition-ship-penguin': {
    label: 'Drive · antarctica expedition ship penguin',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R008).',
    tone: '#819eb1',
    src: '/images/drive/antarctica-expedition-ship-penguin.jpg',
    alt: 'Gentoo penguin on a rock with an expedition ship and snowy peaks behind, Antarctica',
    pos: '72% 60%',
  },
  'dr-antarctica-zodiac-landing': {
    label: 'Drive · antarctica zodiac landing',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R009).',
    tone: '#819eb1',
    src: '/images/drive/antarctica-zodiac-landing.jpg',
    alt: 'Travelers in a Zodiac boat watching two humpback whales in front of a glacier',
  },
  'dr-austria-melk-abbey-hall-guests': {
    label: 'Drive · austria melk abbey hall guests',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R087).',
    tone: '#2f404c',
    src: '/images/drive/austria-melk-abbey-hall-guests.jpg',
    alt: 'Guests with wine glasses listening to a host in a baroque hall at Melk Abbey',
  },
  'dr-austria-salzburg-christmas-market': {
    label: 'Drive · austria salzburg christmas market',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R109).',
    tone: '#394e5d',
    src: '/images/drive/austria-salzburg-christmas-market.jpg',
    alt: 'Salzburg Christmas market at dusk, with the cathedral, a lit Christmas tree and strings of lights',
  },
  'dr-botswana-chobe-elephant-river': {
    label: 'Drive · botswana chobe elephant river',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R056).',
    tone: '#7f9db1',
    src: '/images/drive/botswana-chobe-elephant-river.jpg',
    alt: 'Elephant drinking at the edge of a wide river',
  },
  'dr-botswana-okavango-lodge-deck': {
    label: 'Drive · botswana okavango lodge deck',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R015).',
    tone: '#547489',
    src: '/images/drive/botswana-okavango-lodge-deck.jpg',
    alt: 'Wooden deck with lanterns and a daybed overlooking a channel of the Okavango Delta',
  },
  'dr-botswana-okavango-lodge-treetop-lounge': {
    label: 'Drive · botswana okavango lodge treetop lounge',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R016).',
    tone: '#415969',
    src: '/images/drive/botswana-okavango-lodge-treetop-lounge.jpg',
    alt: 'Shaded lounge deck among the treetops of the Okavango Delta, a host setting out drinks',
    pos: '38% 65%',
  },
  'dr-botswana-okavango-mokoro': {
    label: 'Drive · botswana okavango mokoro',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R013).',
    tone: '#6e90a6',
    src: '/images/drive/botswana-okavango-mokoro.jpg',
    alt: 'Guide poling a mokoro canoe toward an elephant in the reeds of the Okavango Delta',
    pos: '35% 55%',
  },
  'dr-botswana-okavango-mokoros-aerial': {
    label: 'Drive · botswana okavango mokoros aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R014).',
    tone: '#2e404c',
    src: '/images/drive/botswana-okavango-mokoros-aerial.jpg',
    alt: 'Two mokoro canoes crossing a dark lily-covered lagoon in the Okavango Delta, seen from above',
    pos: '47% 40%',
  },
  'dr-china-beijing-temple-of-heaven': {
    label: 'Drive · china beijing temple of heaven',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R010).',
    tone: '#55758a',
    src: '/images/drive/china-beijing-temple-of-heaven.jpg',
    alt: 'Woman with a painted parasol facing the Hall of Prayer for Good Harvests in Beijing',
    pos: '42% 60%',
  },
  'dr-croatia-dubrovnik-panorama-restaurant': {
    label: 'Drive · croatia dubrovnik panorama restaurant',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R030).',
    tone: '#466173',
    src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
    alt: 'Restaurant terrace on Mount Srd looking down on Dubrovnik old town and the sea',
    pos: '62% 45%',
  },
  'dr-croatia-dubrovnik-rooftops': {
    label: 'Drive · croatia dubrovnik rooftops',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R031).',
    tone: '#7998ad',
    src: '/images/drive/croatia-dubrovnik-rooftops.jpg',
    alt: 'Terracotta rooftops and church domes of Dubrovnik old town with the Adriatic behind',
    pos: '42% 40%',
  },
  'dr-croatia-hvar-town-aerial': {
    label: 'Drive · croatia hvar town aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R027).',
    tone: '#61859e',
    src: '/images/drive/croatia-hvar-town-aerial.jpg',
    alt: 'Hvar town and harbor seen from above the hilltop fortress, with the Pakleni islands offshore',
  },
  'dr-croatia-istria-truffle-hunter': {
    label: 'Drive · croatia istria truffle hunter',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R127).',
    tone: '#4c687b',
    src: '/images/drive/croatia-istria-truffle-hunter.jpg',
    alt: 'A truffle hunter bends down to greet his dog in a sunlit wood',
    pos: '62% 33%', // The whole man in the upright crops (the client's list of 21 Dec 2026).
  },
  'dr-croatia-rovinj-old-town-harbour': {
    label: 'Drive · croatia rovinj old town harbour',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R106).',
    tone: '#5f839b',
    src: '/images/drive/croatia-rovinj-old-town-harbour.jpg',
    alt: 'Rovinj old town and harbor from the air, with the bell tower of St. Euphemia above the rooftops',
    pos: '45% 40%',
  },
  'dr-croatia-split-old-town-aerial': {
    label: 'Drive · croatia split old town aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R117).',
    tone: '#597b92',
    src: '/images/drive/croatia-split-old-town-aerial.jpg',
    alt: 'Split old town from above, with the bell tower of St. Domnius Cathedral and the harbor beyond',
    pos: '48% 40%',
  },
  'dr-cruise-ship-lobby-bar': {
    label: 'Drive · cruise ship lobby bar',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R033).',
    tone: '#57788e',
    src: '/images/drive/cruise-ship-lobby-bar.jpg',
    alt: 'Lobby bar aboard a luxury cruise ship with a backlit display wall and chandelier',
  },
  'dr-cruise-ship-mediterranean-coast': {
    label: 'Drive · cruise ship mediterranean coast',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R086).',
    tone: '#466173',
    src: '/images/drive/cruise-ship-mediterranean-coast.jpg',
    alt: 'Cruise ship off a rocky Mediterranean coast framed by pine trees',
    pos: '32% 58%',
  },
  'dr-cruise-ship-pool-deck-sunset': {
    label: 'Drive · cruise ship pool deck sunset',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R116).',
    tone: '#537388',
    src: '/images/drive/cruise-ship-pool-deck-sunset.jpg',
    alt: 'Pool deck of a luxury cruise ship at sunset, with sun loungers, cabanas and a bar open to the sea',
    pos: '50% 62%',
  },
  'dr-cruise-ship-restaurant-guests': {
    label: 'Drive · cruise ship restaurant guests',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R036).',
    tone: '#55758a',
    src: '/images/drive/cruise-ship-restaurant-guests.jpg',
    alt: 'Guests sharing a Mediterranean lunch by a round sea-view window aboard a luxury cruise ship',
    pos: '65% 30%',
  },
  'dr-egypt-aswan-nile-terrace': {
    label: 'Drive · egypt aswan nile terrace',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R090).',
    tone: '#344855',
    src: '/images/drive/egypt-aswan-nile-terrace.jpg',
    alt: 'Feluccas sailing on the Nile at Aswan, seen from a terrace garden',
  },
  'dr-egypt-hurghada-mosque': {
    label: 'Drive · egypt hurghada mosque',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R046).',
    tone: '#3d5564',
    src: '/images/drive/egypt-hurghada-mosque.jpg',
    alt: 'El Mina mosque and fishing boats in Hurghada harbor in golden light',
  },
  'dr-egypt-nile-cruise-ship': {
    label: 'Drive · egypt nile cruise ship',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R091).',
    tone: '#61869e',
    src: '/images/drive/egypt-nile-cruise-ship.jpg',
    alt: 'Boutique Nile cruise ship sailing past green fields and desert cliffs',
    pos: '48% 72%',
  },
  'dr-egypt-temple-columns-guest': {
    label: 'Drive · egypt temple columns guest',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R111).',
    tone: '#466172',
    src: '/images/drive/egypt-temple-columns-guest.jpg',
    alt: 'Traveler in a cream dress and sun hat among the giant carved columns of an Egyptian temple',
  },
  'dr-hungary-budapest-chain-bridge-dusk': {
    label: 'Drive · hungary budapest chain bridge dusk',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R017).',
    tone: '#405868',
    src: '/images/drive/hungary-budapest-chain-bridge-dusk.jpg',
    alt: 'Chain Bridge and the Hungarian Parliament lit up at dusk on the Danube in Budapest',
    pos: '35% 55%',
  },
  'dr-hungary-budapest-river-cruise-ship-night': {
    label: 'Drive · hungary budapest river cruise ship night',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R005).',
    tone: '#25333c',
    src: '/images/drive/hungary-budapest-river-cruise-ship-night.jpg',
    alt: 'River cruise ship passing the floodlit Hungarian Parliament in Budapest at night',
  },
  'dr-italy-agrigento-temple-of-concordia-aerial': {
    label: 'Drive · italy agrigento temple of concordia aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R114).',
    tone: '#6589a1',
    src: '/images/drive/italy-agrigento-temple-of-concordia-aerial.jpg',
    alt: 'Temple of Concordia in the Valley of the Temples, Agrigento, seen from the air',
  },
  'dr-italy-alberobello-trulli-street': {
    label: 'Drive · italy alberobello trulli street',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R097).',
    tone: '#6f90a7',
    src: '/images/drive/italy-alberobello-trulli-street.jpg',
    alt: 'Trulli with conical stone roofs lining a street in Alberobello, Puglia',
    pos: '58% 38%',
  },
  'dr-italy-amalfi-coast-village-aerial': {
    label: 'Drive · italy amalfi coast village aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R007).',
    tone: '#527186',
    src: '/images/drive/italy-amalfi-coast-village-aerial.jpg',
    alt: 'The village of Atrani on the Amalfi Coast, pastel houses and a domed church above a small beach',
  },
  'dr-italy-amalfi-paper-museum-workshop': {
    label: 'Drive · italy amalfi paper museum workshop',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R006).',
    tone: '#4f6d81',
    src: '/images/drive/italy-amalfi-paper-museum-workshop.jpg',
    alt: 'Papermaker lifting a mold from a vat as four visitors watch in a stone paper mill in Amalfi',
    pos: '60% 42%',
  },
  'dr-italy-bologna-rooftops-aerial': {
    label: 'Drive · italy bologna rooftops aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R011).',
    tone: '#7494aa',
    src: '/images/drive/italy-bologna-rooftops-aerial.jpg',
    alt: 'Rooftops and Piazza Maggiore in Bologna seen from above in warm light',
  },
  'dr-italy-capri-boat-tour': {
    label: 'Drive · italy capri boat tour',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R020).',
    tone: '#496477',
    src: '/images/drive/italy-capri-boat-tour.jpg',
    alt: 'Small boats gathered below the cliffs near the Blue Grotto on Capri',
    pos: '50% 62%',
  },
  'dr-italy-capri-marina-grande': {
    label: 'Drive · italy capri marina grande',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R062).',
    tone: '#60849c',
    src: '/images/drive/italy-capri-marina-grande.jpg',
    alt: 'Colorful waterfront and boats at Marina Grande on Capri, below limestone cliffs',
    pos: '40% 45%',
  },
  'dr-italy-capri-punta-tragara-aerial': {
    label: 'Drive · italy capri punta tragara aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R021).',
    tone: '#344754',
    src: '/images/drive/italy-capri-punta-tragara-aerial.jpg',
    alt: 'Hotel Punta Tragara on its cliff above the Faraglioni rocks, Capri',
  },
  'dr-italy-cefalu-aerial': {
    label: 'Drive · italy cefalu aerial',
    brief: 'Marc’s Drive, as on The Soul of Sicily’s card (card.ts).',
    tone: '#3f7c96',
    src: '/images/drive/italy-cefalu-aerial.jpg',
    alt: 'Cefalù on its headland below the cliffs of La Rocca, the turquoise sea around it',
  },
  'dr-italy-lake-garda-sunset-sail': {
    label: 'Drive · italy lake garda sunset sail',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R065).',
    tone: '#678aa2',
    src: '/images/drive/italy-lake-garda-sunset-sail.jpg',
    alt: 'Sailboat on Lake Garda at sunset with mountains behind',
  },
  'dr-italy-lecce-papier-mache-workshop': {
    label: 'Drive · italy lecce papier mache workshop',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R080).',
    tone: '#547489',
    src: '/images/drive/italy-lecce-papier-mache-workshop.jpg',
    alt: 'Visitors sharing pastries and coffee with an artisan in a Lecce papier-mâché workshop',
  },
  'dr-italy-lecce-rooftop-bar': {
    label: 'Drive · italy lecce rooftop bar',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R079).',
    tone: '#486375',
    src: '/images/drive/italy-lecce-rooftop-bar.jpg',
    alt: 'Rooftop bar in Lecce with the baroque facade of Santa Croce at sunset',
  },
  'dr-italy-motor-valley-ferrari-drive': {
    label: 'Drive · italy motor valley ferrari drive',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R063).',
    tone: '#668aa1',
    src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
    alt: 'Red Ferrari parked in front of pastel Italian houses with green shutters',
    // Toward the left: the car is wider than an upright frame can hold, so
    // the frame keeps its whole nose and front wheel rather than its middle.
    pos: '12% 62%',
  },
  'dr-italy-palermo-cathedral-aerial': {
    label: 'Drive · italy palermo cathedral aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R093).',
    tone: '#7e9cb0',
    src: '/images/drive/italy-palermo-cathedral-aerial.jpg',
    alt: 'Palermo Cathedral and the city’s terracotta rooftops from above, with Monte Pellegrino and the sea behind',
    pos: '40% 52%',
  },
  'dr-italy-palermo-maiolica-dome': {
    label: 'Drive · italy palermo maiolica dome',
    brief: 'Marc’s Drive, as on The Soul of Sicily’s card (card.ts), the dome right of center.',
    tone: '#5d7a8a',
    src: '/images/drive/italy-palermo-maiolica-dome.jpg',
    alt: 'A maiolica-tiled dome above the rooftops and churches of Palermo, the mountains beyond',
    pos: '70% 50%',
  },
  'dr-italy-parma-parmigiano-cheesemaker': {
    label: 'Drive · italy parma parmigiano cheesemaker',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R066).',
    tone: '#5b7e95',
    src: '/images/drive/italy-parma-parmigiano-cheesemaker.jpg',
    alt: 'Cheesemaker lifting a wheel of Parmigiano Reggiano in an aging warehouse in Parma',
  },
  'dr-italy-polignano-a-mare-aerial': {
    label: 'Drive · italy polignano a mare aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R100).',
    tone: '#506e82',
    src: '/images/drive/italy-polignano-a-mare-aerial.jpg',
    alt: 'Polignano a Mare’s white old town on cliffs above the cove of Lama Monachile, seen from the air',
    pos: '38% 48%',
  },
  'dr-italy-pompeii-ruins': {
    label: 'Drive · italy pompeii ruins',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R096).',
    tone: '#506e83',
    src: '/images/drive/italy-pompeii-ruins.jpg',
    alt: 'The ruins of Pompeii under a bright blue sky, seen from above the old city walls',
  },
  'dr-italy-puglia-masseria-lunch': {
    label: 'Drive · italy puglia masseria lunch',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R099).',
    tone: '#5e8199',
    src: '/images/drive/italy-puglia-masseria-lunch.jpg',
    alt: 'Long lunch table under a vine pergola at a Puglian farmhouse, hosts serving pasta to guests',
  },
  'dr-italy-rome-piazza-navona-aerial': {
    label: 'Drive · italy rome piazza navona aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R103).',
    tone: '#4e6b7f',
    src: '/images/drive/italy-rome-piazza-navona-aerial.jpg',
    alt: 'Piazza Navona and the dome of Sant’Agnese in Agone seen from above, Rome',
  },
  'dr-italy-rome-st-peters-dome': {
    label: 'Drive · italy rome st peters dome',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R104).',
    tone: '#7f9db1',
    src: '/images/drive/italy-rome-st-peters-dome.jpg',
    alt: 'The dome of St. Peter’s Basilica rising over the rooftops of Rome',
    pos: '48% 40%',
  },
  'dr-italy-sirmione-lake-garda-aerial': {
    label: 'Drive · italy sirmione lake garda aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R067).',
    tone: '#4f6c80',
    src: '/images/drive/italy-sirmione-lake-garda-aerial.jpg',
    alt: 'Aerial view of Sirmione and the Scaliger Castle on its peninsula in Lake Garda',
    pos: '80% 48%',
  },
  'dr-italy-stresa-isola-bella-aerial': {
    label: 'Drive · italy stresa isola bella aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R119).',
    tone: '#60849c',
    src: '/images/drive/italy-stresa-isola-bella-aerial.jpg',
    alt: 'Isola Bella and its terraced gardens on Lake Maggiore, with snow-capped Alps behind',
    // A little right of centre, so an upright frame keeps the whole island.
    pos: '58% 50%',
  },
  'dr-italy-taormina-panorama-aerial': {
    label: 'Drive · italy taormina panorama aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R124).',
    tone: '#58798f',
    src: '/images/drive/italy-taormina-panorama-aerial.jpg',
    alt: 'Taormina’s Greek theater and old town above the sea, with Mount Etna smoking in the distance',
    pos: '60% 50%',
    // The Soul of Sicily's hero on a phone: Etna and its plume beside the title, the coast below.
    posNarrow: '35% 50%',
  },
  'dr-italy-venice-gondola-craftsman': {
    label: 'Drive · italy venice gondola craftsman',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R130).',
    tone: '#394f5e',
    src: '/images/drive/italy-venice-gondola-craftsman.jpg',
    alt: 'A craftsman planing the hull of a gondola in a Venetian boatyard',
    pos: '35% 42%',
  },
  'dr-italy-venice-spritz-grand-canal': {
    label: 'Drive · italy venice spritz grand canal',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R133).',
    tone: '#61859d',
    src: '/images/drive/italy-venice-spritz-grand-canal.jpg',
    alt: 'Two glasses of spritz on a ledge above the Grand Canal in Venice at sunset',
    pos: '68% 90%',
  },
  'dr-jx-hero-valpolicella-table': {
    label: 'Drive · jx hero valpolicella table',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R129).',
    tone: '#466172',
    src: '/images/journeys/jx-hero-valpolicella-table.jpg',
    alt: 'Friends sharing dinner and red wine at a long table under a pergola among the Valpolicella vineyards at dusk',
  },
  'dr-kenya-coast-villa-pool-aerial': {
    label: 'Drive · kenya coast villa pool aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R024).',
    tone: '#527287',
    src: '/images/drive/kenya-coast-villa-pool-aerial.jpg',
    alt: 'Thatched white villa with a turquoise pool and pink bougainvillea on the Kenyan coast',
  },
  'dr-kenya-lion-savannah': {
    label: 'Drive · kenya lion savannah',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R108).',
    tone: '#5e829a',
    src: '/images/drive/kenya-lion-savannah.jpg',
    alt: 'Male lion resting on a grassy mound at sunset in Kenya',
  },
  'dr-kenya-mara-bush-lunch-table': {
    label: 'Drive · kenya mara bush lunch table',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R029).',
    tone: '#517084',
    src: '/images/drive/kenya-mara-bush-lunch-table.jpg',
    alt: 'Lunch table set on a sandy riverbank in the Masai Mara',
  },
  'dr-kenya-mara-bush-walk-family': {
    label: 'Drive · kenya mara bush walk family',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R058).',
    tone: '#7c9aaf',
    src: '/images/drive/kenya-mara-bush-walk-family.jpg',
    alt: 'Two children on a guided bush walk with a ranger and a Maasai guide in the Masai Mara',
    pos: '68% 58%',
  },
  'dr-kenya-mara-bush-walk-guide': {
    label: 'Drive · kenya mara bush walk guide',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R059).',
    tone: '#6589a1',
    src: '/images/drive/kenya-mara-bush-walk-guide.jpg',
    alt: 'Guests and a guide crouching to read tracks on a bush walk in the Masai Mara',
    pos: '50% 60%',
  },
  'dr-kenya-mara-villa-plunge-pool': {
    label: 'Drive · kenya mara villa plunge pool',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R060).',
    tone: '#537287',
    src: '/images/drive/kenya-mara-villa-plunge-pool.jpg',
    alt: 'Couple relaxing at the plunge pool of a tented private villa in the Masai Mara',
  },
  'dr-kenya-masai-mara-hot-air-balloon': {
    label: 'Drive · kenya masai mara hot air balloon',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R045).',
    tone: '#7696ab',
    src: '/images/drive/kenya-masai-mara-hot-air-balloon.jpg',
    alt: 'Red hot-air balloon over the Masai Mara plains with a lioness watching from the grass',
  },
  'dr-kenya-masai-mara-lion-family': {
    label: 'Drive · kenya masai mara lion family',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R071).',
    tone: '#55768b',
    src: '/images/drive/kenya-masai-mara-lion-family.jpg',
    alt: 'Male lion under an acacia tree with a lioness and cubs in the grass, Masai Mara',
  },
  'dr-kenya-tsavo-lodge-deck-elephants': {
    label: 'Drive · kenya tsavo lodge deck elephants',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R073).',
    tone: '#6589a1',
    src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
    alt: 'Guests on a wooden lodge deck in Tsavo watching elephants at a waterhole at sunset',
    pos: '58% 62%',
  },
  'dr-kenya-tsavo-sundowner-rock': {
    label: 'Drive · kenya tsavo sundowner rock',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R074).',
    tone: '#506f83',
    src: '/images/drive/kenya-tsavo-sundowner-rock.jpg',
    alt: 'Sundowner drinks table on a rock overlooking the plains of Tsavo',
  },
  'dr-monaco-grand-prix-port-hercule': {
    label: 'Drive · monaco grand prix port hercule',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R034).',
    tone: '#4b677a',
    src: '/images/drive/monaco-grand-prix-port-hercule.jpg',
    alt: 'Monaco harbor full of yachts during the Grand Prix, a cruise ship at anchor offshore',
    pos: '50% 40%',
  },
  'dr-monaco-grand-prix-race-car': {
    label: 'Drive · monaco grand prix race car',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R037).',
    tone: '#466173',
    src: '/images/drive/monaco-grand-prix-race-car.jpg',
    alt: 'Race car passing a terrace of spectators on the Monaco Grand Prix street circuit',
    pos: '52% 78%',
  },
  'dr-morocco-desert-host-welcome': {
    label: 'Drive · morocco desert host welcome',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R028).',
    tone: '#496577',
    src: '/images/drive/morocco-desert-host-welcome.jpg',
    alt: 'Host in an orange turban pouring sparkling wine beside a fire in the desert at dusk',
    pos: '52% 35%',
  },
  'dr-morocco-marrakech-riad-courtyard': {
    label: 'Drive · morocco marrakech riad courtyard',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R085).',
    tone: '#5e829a',
    src: '/images/drive/morocco-marrakech-riad-courtyard.jpg',
    alt: 'Woman drinking mint tea in the tiled courtyard of a Marrakech riad',
    pos: '70% 40%',
  },
  'dr-rwanda-forest-lodge': {
    label: 'Drive · rwanda forest lodge',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R092).',
    tone: '#597a91',
    src: '/images/drive/rwanda-forest-lodge.jpg',
    alt: 'Low timber lodge set among gardens and eucalyptus forest in Rwanda',
  },
  'dr-rwanda-gorilla-trekking-guests': {
    label: 'Drive · rwanda gorilla trekking guests',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R107).',
    tone: '#405868',
    src: '/images/drive/rwanda-gorilla-trekking-guests.jpg',
    alt: 'Trekkers photographing a mountain gorilla moving through thick forest undergrowth in Rwanda',
  },
  'dr-rwanda-kigali-hotel-pool-dusk': {
    label: 'Drive · rwanda kigali hotel pool dusk',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R072).',
    tone: '#688ba2',
    src: '/images/drive/rwanda-kigali-hotel-pool-dusk.jpg',
    alt: 'Contemporary hotel and swimming pool in Kigali lit up at dusk',
  },
  'dr-rwanda-mountain-gorilla-portrait': {
    label: 'Drive · rwanda mountain gorilla portrait',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R043).',
    tone: '#3d5464',
    src: '/images/drive/rwanda-mountain-gorilla-portrait.jpg',
    alt: 'Mountain gorilla sitting among wet green leaves in the forest',
    pos: '54% 40%',
  },
  'dr-rwanda-volcanoes-lodge-dusk': {
    label: 'Drive · rwanda volcanoes lodge dusk',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R137).',
    tone: '#212e36',
    src: '/images/drive/rwanda-volcanoes-lodge-dusk.jpg',
    alt: 'Thatched hillside villas of a lodge in Rwanda glowing at dusk',
  },
  'dr-south-africa-cape-point-cliffs': {
    label: 'Drive · south africa cape point cliffs',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R048).',
    tone: '#56778d',
    src: '/images/drive/south-africa-cape-point-cliffs.jpg',
    alt: 'Diaz Beach and the Cape of Good Hope headland seen from the Cape Point path',
    pos: '55% 30%',
  },
  'dr-south-africa-cape-town-aerial-table-mountain': {
    label: 'Drive · south africa cape town aerial table mountain',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R019).',
    tone: '#537287',
    src: '/images/drive/south-africa-cape-town-aerial-table-mountain.jpg',
    alt: 'Cape Town from the air with Table Mountain, Lion’s Head and the stadium by the sea',
  },
  'dr-south-africa-cape-town-catamaran': {
    label: 'Drive · south africa cape town catamaran',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R018).',
    tone: '#5c7f96',
    src: '/images/drive/south-africa-cape-town-catamaran.jpg',
    alt: 'Sailing catamaran with guests on deck off Camps Bay, the Twelve Apostles glowing at sunset',
    pos: '50% 70%',
  },
  'dr-south-africa-guests-cape-of-good-hope': {
    label: 'Drive · south africa guests cape of good hope',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R049).',
    tone: '#496476',
    src: '/images/drive/south-africa-guests-cape-of-good-hope.jpg',
    alt: 'Travelers waving behind the Cape of Good Hope sign on the rocky shore',
  },
  'dr-south-africa-kapama-river-lodge-lounge': {
    label: 'Drive · south africa kapama river lodge lounge',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R070).',
    tone: '#445e6f',
    src: '/images/drive/south-africa-kapama-river-lodge-lounge.jpg',
    alt: 'Thatched lounge with a chandelier and fireplace at Kapama River Lodge',
  },
  'dr-south-africa-qwabi-lodge-suite': {
    label: 'Drive · south africa qwabi lodge suite',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R052).',
    tone: '#4e6c7f',
    src: '/images/drive/south-africa-qwabi-lodge-suite.jpg',
    alt: 'Thatched safari suite with a sitting area, freestanding bathtub and a private plunge pool on the deck',
  },
  'dr-south-africa-sabi-sand-rock-suite': {
    label: 'Drive · south africa sabi sand rock suite',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R128).',
    tone: '#445d6e',
    src: '/images/drive/south-africa-sabi-sand-rock-suite.jpg',
    alt: 'Safari lodge suite with a canopy bed and doors open to a deck and pool above the bush',
  },
  'dr-south-africa-safari-game-drive-vehicles': {
    label: 'Drive · south africa safari game drive vehicles',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R051).',
    tone: '#597b92',
    src: '/images/drive/south-africa-safari-game-drive-vehicles.jpg',
    alt: 'Guests on a game drive in open safari vehicles on a red-dirt track at Qwabi Private Game Reserve',
    pos: '60% 38%',
  },
  'dr-south-africa-safari-lions-tree': {
    label: 'Drive · south africa safari lions tree',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R038).',
    tone: '#597a91',
    src: '/images/drive/south-africa-safari-lions-tree.jpg',
    alt: 'Young lion resting in the fork of an acacia while another stands in the grass below',
  },
  'dr-south-africa-safari-young-lion-grass': {
    label: 'Drive · south africa safari young lion grass',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R054).',
    tone: '#4d6b7e',
    src: '/images/drive/south-africa-safari-young-lion-grass.jpg',
    alt: 'Young lion resting in dry grass under a tree, looking at the camera',
  },
  'dr-south-africa-winelands-tasting-lunch': {
    label: 'Drive · south africa winelands tasting lunch',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R077).',
    tone: '#57788e',
    src: '/images/drive/south-africa-winelands-tasting-lunch.jpg',
    alt: 'Group raising glasses at a wine-tasting lunch beside the vineyards of the Cape Winelands',
  },
  'dr-southern-africa-guests-drum-dinner-show': {
    label: 'Drive · southern africa guests drum dinner show',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R050).',
    tone: '#25333c',
    src: '/images/drive/southern-africa-guests-drum-dinner-show.jpg',
    alt: 'Guests in African-print shirts at a long dinner table beside a stage of djembe drums',
    pos: '45% 60%',
  },
  'dr-spain-mallorca-cove-aerial': {
    label: 'Drive · spain mallorca cove aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R082).',
    tone: '#4e6b7f',
    src: '/images/drive/spain-mallorca-cove-aerial.jpg',
    alt: 'Turquoise cove with anchored boats and a small beach on the coast of Mallorca',
    pos: '48% 40%',
  },
  'dr-switzerland-alpabzug-cattle-descent': {
    label: 'Drive · switzerland alpabzug cattle descent',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R004).',
    tone: '#2d3e49',
    src: '/images/drive/switzerland-alpabzug-cattle-descent.jpg',
    alt: 'Farmers fixing a flower headdress to a cow for the Alpine cattle descent',
  },
  'dr-switzerland-jungfraujoch-sphinx-observatory': {
    label: 'Drive · switzerland jungfraujoch sphinx observatory',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R069).',
    tone: '#6488a0',
    src: '/images/drive/switzerland-jungfraujoch-sphinx-observatory.jpg',
    alt: 'Sphinx Observatory at Jungfraujoch above the glacier, with a snowy summit behind',
    pos: '45% 60%',
  },
  'dr-switzerland-lake-lucerne-passenger-ship': {
    label: 'Drive · switzerland lake lucerne passenger ship',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R002).',
    tone: '#678aa2',
    src: '/images/drive/switzerland-lake-lucerne-passenger-ship.jpg',
    alt: 'Passenger boat flying a Swiss flag moored at a lakeside quay under a blue sky',
  },
  'dr-switzerland-lavaux-vineyard-terraces': {
    label: 'Drive · switzerland lavaux vineyard terraces',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R078).',
    tone: '#5d8198',
    src: '/images/drive/switzerland-lavaux-vineyard-terraces.jpg',
    alt: 'Terraced vineyards of Lavaux sloping down to Lake Geneva',
  },
  'dr-switzerland-lucerne-water-tower': {
    label: 'Drive · switzerland lucerne water tower',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R057).',
    tone: '#5a7c93',
    src: '/images/drive/switzerland-lucerne-water-tower.jpg',
    alt: 'Chapel Bridge and the Water Tower on the River Reuss in Lucerne',
    pos: '28% 28%',
  },
  'dr-switzerland-murren-village': {
    label: 'Drive · switzerland murren village',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R089).',
    tone: '#4d6b7e',
    src: '/images/drive/switzerland-murren-village.jpg',
    alt: 'Mürren village on its cliff-top terrace beneath snow-covered Alpine peaks',
  },
  'dr-switzerland-pilatus-summit-aerial': {
    label: 'Drive · switzerland pilatus summit aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R081).',
    tone: '#6c8ea5',
    src: '/images/drive/switzerland-pilatus-summit-aerial.jpg',
    alt: 'Mount Pilatus summit with its hotel terrace and red cable car above Lake Lucerne',
    pos: '66% 48%',
  },
  // Swiss Elegance's Chapter One picture (GEN-054): Lake Lucerne, where the
  // journey begins, and the Alps beyond it. Marc's Drive (catalog.json).
  'dr-switzerland-rigi-lake-view': {
    label: 'Drive · switzerland rigi lake view',
    brief: 'Marc’s Drive (public/images/drive/catalog.json).',
    tone: '#4f7891',
    src: '/images/drive/switzerland-rigi-lake-view.jpg',
    alt: 'Lake Lucerne and the Alps seen from a meadow on the Rigi',
    pos: '50% 40%',
  },
  'dr-switzerland-zermatt-guests-matterhorn-flag': {
    label: 'Drive · switzerland zermatt guests matterhorn flag',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R047).',
    tone: '#57788e',
    src: '/images/drive/switzerland-zermatt-guests-matterhorn-flag.jpg',
    alt: 'Couple seated on a mountain terrace near Zermatt with the Matterhorn and a Swiss flag behind them',
    pos: '45% 40%',
  },
  'dr-switzerland-zermatt-hotel-winter-matterhorn': {
    label: 'Drive · switzerland zermatt hotel winter matterhorn',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R141).',
    tone: '#4c697d',
    src: '/images/drive/switzerland-zermatt-hotel-winter-matterhorn.jpg',
    alt: 'A hotel in Zermatt lit up on a winter evening with the Matterhorn behind',
  },
  'dr-tanzania-serengeti-balloons-sunrise': {
    label: 'Drive · tanzania serengeti balloons sunrise',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R121).',
    tone: '#324451',
    src: '/images/drive/tanzania-serengeti-balloons-sunrise.jpg',
    alt: 'Two hot-air balloons over the Serengeti at sunrise, acacia trees in silhouette',
    pos: '20% 38%',
  },
  'dr-tanzania-serengeti-great-migration': {
    label: 'Drive · tanzania serengeti great migration',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R122).',
    tone: '#4e6c7f',
    src: '/images/drive/tanzania-serengeti-great-migration.jpg',
    alt: 'Wildebeest and zebra crowd a waterhole during the great migration in the Serengeti',
    pos: '50% 68%',
  },
  'dr-tanzania-serengeti-lodge-aerial': {
    label: 'Drive · tanzania serengeti lodge aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R039).',
    tone: '#354a57',
    src: '/images/drive/tanzania-serengeti-lodge-aerial.jpg',
    alt: 'Safari lodge in the Serengeti from the air, with thatched roofs and an infinity pool',
  },
  'dr-tanzania-wildebeest-river-crossing': {
    label: 'Drive · tanzania wildebeest river crossing',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R123).',
    tone: '#466173',
    src: '/images/drive/tanzania-wildebeest-river-crossing.jpg',
    alt: 'A herd of wildebeest crossing a river during the migration',
  },
  'dr-tanzania-zanzibar-beach-aerial': {
    label: 'Drive · tanzania zanzibar beach aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R139).',
    tone: '#7d9baf',
    src: '/images/drive/tanzania-zanzibar-beach-aerial.jpg',
    alt: 'A palm-lined white beach and turquoise sea on Zanzibar seen from the air',
    pos: '45% 62%',
  },
  'dr-yacht-sailing-sicily-coast': {
    label: 'Drive · yacht sailing sicily coast',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R042).',
    tone: '#4e6b7f',
    src: '/images/drive/yacht-sailing-sicily-coast.jpg',
    alt: 'A luxury yacht sailing past Isola Bella on the Taormina coast of Sicily',
    pos: '50% 70%',
  },
  'dr-yacht-stern-aerial-mediterranean': {
    label: 'Drive · yacht stern aerial mediterranean',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R138).',
    tone: '#435c6d',
    src: '/images/drive/yacht-stern-aerial-mediterranean.jpg',
    alt: 'A white motor yacht seen from above, leaving a wake across the deep blue Mediterranean',
    pos: '62% 46%',
  },
  'dr-yacht-suite-living-room': {
    label: 'Drive · yacht suite living room',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R040).',
    tone: '#4c697c',
    src: '/images/drive/yacht-suite-living-room.jpg',
    alt: 'Two-story yacht suite living room with a glass wall and spiral staircase',
  },
  'dr-yacht-suite-private-deck-night': {
    label: 'Drive · yacht suite private deck night',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R041).',
    tone: '#2c3d48',
    src: '/images/drive/yacht-suite-private-deck-night.jpg',
    alt: 'Private deck of a yacht suite at night, with lounge seating under a starry sky',
    pos: '45% 62%',
  },
  'dr-zambia-elephant-encounter-group': {
    label: 'Drive · zambia elephant encounter group',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R001).',
    tone: '#60859d',
    src: '/images/drive/zambia-elephant-encounter-group.jpg',
    alt: 'Twelve travelers standing beside a large tusked elephant on a dry riverbank',
    pos: '55% 33%',
  },
  'dr-zambia-elephant-encounter-guest': {
    label: 'Drive · zambia elephant encounter guest',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R053).',
    tone: '#5a7c93',
    src: '/images/drive/zambia-elephant-encounter-guest.jpg',
    alt: 'Traveler standing beside a large tusked elephant on a riverbank',
    pos: '50% 38%',
  },
  'dr-zambia-marc-with-guides': {
    label: 'Drive · zambia marc with guides',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R084).',
    tone: '#57788f',
    src: '/images/drive/zambia-marc-with-guides.jpg',
    alt: 'Marc with two tour guides in Zambia',
  },
  'dr-zimbabwe-boma-dinner-dancers': {
    label: 'Drive · zimbabwe boma dinner dancers',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R126).',
    tone: '#30424f',
    src: '/images/drive/zimbabwe-boma-dinner-dancers.jpg',
    alt: 'Dancers in colorful traditional costume performing at the Boma dinner and drum show in Victoria Falls',
  },
  'dr-zimbabwe-palm-river-riverside-dining': {
    label: 'Drive · zimbabwe palm river riverside dining',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R094).',
    tone: '#537388',
    src: '/images/drive/zimbabwe-palm-river-riverside-dining.jpg',
    alt: 'Table set for dinner by the river at Palm River Hotel, lantern lit, boats passing at dusk',
    pos: '43% 62%',
  },
  'dr-zimbabwe-victoria-falls-aerial': {
    label: 'Drive · zimbabwe victoria falls aerial',
    brief: 'Marc’s Drive, 9 Dec 2026 round (R136).',
    tone: '#4d6a7d',
    src: '/images/drive/zimbabwe-victoria-falls-aerial.jpg',
    alt: 'Victoria Falls seen from above, the Zambezi dropping into the gorge beside the Victoria Falls Bridge',
    pos: '45% 68%',
  },
  'dr-italy-rome-colosseum-spring': {
    label: 'Drive · italy rome colosseum spring',
    brief: 'Ishika’s email of 12 Dec 2026 (pictures), added 17 Dec 2026.',
    tone: '#647a90',
    src: '/images/drive/italy-rome-colosseum-spring.jpg',
    alt: 'The Colosseum in Rome in bright spring light, its arches framed by fresh green branches',
  },
  'dr-italy-lake-maggiore-isola-bella-alps': {
    label: 'Drive · italy lake maggiore isola bella alps',
    brief: 'Ishika’s email of 12 Dec 2026 (pictures), added 17 Dec 2026.',
    tone: '#517995',
    src: '/images/drive/italy-lake-maggiore-isola-bella-alps.jpg',
    alt: 'Isola Bella and its terraced palace gardens on the blue water of Lake Maggiore, snow-capped Alps beyond',
  },
  'dr-italy-milan-duomo-piazza-sunset': {
    label: 'Drive · italy milan duomo piazza sunset',
    brief: 'Ishika’s email of 12 Dec 2026 (pictures), added 17 Dec 2026.',
    tone: '#546779',
    src: '/images/drive/italy-milan-duomo-piazza-sunset.jpg',
    alt: 'Piazza del Duomo in Milan at sunset, the cathedral and the Galleria Vittorio Emanuele II glowing under an orange sky',
  },
  'dr-zimbabwe-victoria-falls-zambezi-aerial': {
    label: 'Drive · zimbabwe victoria falls zambezi aerial',
    brief: 'Ishika’s email of 12 Dec 2026 (pictures), added 17 Dec 2026.',
    tone: '#4e5e70',
    src: '/images/drive/zimbabwe-victoria-falls-zambezi-aerial.jpg',
    alt: 'Victoria Falls from the air, the wide Zambezi and its green islands pouring into the gorge beside the bridge',
    pos: '50% 62%',
  },
  'dr-italy-matera-sassi-cathedral-ravine': {
    label: 'Drive · italy matera sassi cathedral ravine',
    brief: 'Ishika’s email of 12 Dec 2026 (pictures), added 17 Dec 2026.',
    tone: '#6f7c88',
    src: '/images/drive/italy-matera-sassi-cathedral-ravine.jpg',
    alt: 'The Sassi of Matera, stone houses climbing to the cathedral bell tower above the green ravine',
  },
  'dr-china-great-wall-watchtower-sunset': {
    label: 'Drive · china great wall watchtower sunset',
    brief: 'Marc’s China destination imagery (Drive), added 17 Dec 2026.',
    tone: '#647a90',
    src: '/images/drive/china-great-wall-watchtower-sunset.jpg',
    alt: 'The Great Wall of China climbing over green hills to a watchtower as the sun sets behind the mountains',
  },
  'dr-italy-parmigiano-reggiano-wheel-tapping': {
    label: 'Drive · italy parmigiano reggiano wheel tapping',
    brief:
      'The Parmigiano Reggiano Consortium’s own library (the client’s Drive link of 13 Dec 2026), added 17 Dec 2026. Credit line on the page: Parmigiano Reggiano Consortium.',
    tone: '#384551',
    src: '/images/drive/italy-parmigiano-reggiano-wheel-tapping.jpg',
    alt: 'An expert tapping a wheel of Parmigiano Reggiano with a small hammer in an aging warehouse, shelves of wheels on both sides',
    pos: '35% 50%',
  },
  'dr-italy-pagani-museum-hall': {
    label: 'Drive · italy pagani museum hall',
    brief:
      'Pagani Automobili’s press kit (the client’s Drive link of 13 Dec 2026), added 17 Dec 2026. Credit line on the page: Pagani Automobili.',
    tone: '#506273',
    src: '/images/drive/italy-pagani-museum-hall.jpg',
    alt: 'A silver Pagani on a low platform in the hall of the Pagani Museum, more cars and framed drawings behind it',
  },
  'dr-italy-palermo-cathedral': {
    label: 'Drive · italy palermo cathedral',
    brief:
      'Marc’s Drive (Destinations / Italy / Sicily); on the site since 27 Nov 2026 as the hero’s picture of Palermo (placePhotos.ts). Key added 17 Dec 2026 for The Soul of Sicily’s collage.',
    tone: '#5c7084',
    src: '/images/drive/italy-palermo-cathedral.jpg',
    alt: 'Palermo Cathedral seen from its square, its towers, dome and palm trees under a sky of scattered clouds',
  },
  'dr-italy-taormina-teatro-antico': {
    label: 'Drive · italy taormina teatro antico',
    brief:
      'Marc’s Drive (Destinations / Italy / Sicily); the fifth photograph of The Soul of Sicily’s card (card.ts). Key added 17 Dec 2026 for the collage’s wide frame, held low so the theatre stays whole.',
    tone: '#5f7488',
    src: '/images/drive/italy-taormina-teatro-antico.jpg',
    alt: 'The Teatro Antico of Taormina on its hilltop above the coast and Isola Bella',
    pos: '50% 78%',
  },
  'dr-italy-amalfi-paper-museum-stampers': {
    label: 'Drive · italy amalfi paper museum stampers',
    brief:
      'The Museo della Carta di Amalfi’s own library (Ishika’s email of 13 Dec 2026), added 17 Dec 2026. Credited on the page, never on the picture.',
    tone: '#536577',
    src: '/images/drive/italy-amalfi-paper-museum-stampers.jpg',
    alt: 'Wooden stamping hammers and stone troughs under the rock vault of the medieval paper mill at the Paper Museum of Amalfi',
  },
  'dr-south-africa-cape-town-mirage-catamaran-aerial': {
    label: 'Drive · south africa cape town mirage catamaran aerial',
    brief:
      'Mirage Catamaran gallery, from the client’s Content Library (Ishika’s email of 13 Dec 2026), added 17 Dec 2026. A 1200px original: for small frames only.',
    tone: '#546779',
    src: '/images/drive/south-africa-cape-town-mirage-catamaran-aerial.jpg',
    alt: 'The Mirage sailing catamaran seen from above on turquoise water, guests seated on its open deck',
  },
  'dr-south-africa-cape-town-gold-restaurant-guests-drumming': {
    label: 'Drive · south africa cape town gold restaurant guests drumming',
    brief:
      'GOLD Restaurant image library, from the client’s Content Library (Ishika’s email of 13 Dec 2026), added 17 Dec 2026.',
    tone: '#36424e',
    src: '/images/drive/south-africa-cape-town-gold-restaurant-guests-drumming.jpg',
    alt: 'Guests at a dinner table at GOLD Restaurant in Cape Town clapping and playing djembe drums, two drummers on the stage before them',
  },
  'dr-croatia-dubrovnik-panorama-terrace-parasols': {
    label: 'Drive · croatia dubrovnik panorama terrace parasols',
    brief:
      'Panorama Restaurant & Bar photo gallery (nautikarestaurants.com), the source named in Ishika’s email of 13 Dec 2026; added 17 Dec 2026. A 1900px original.',
    tone: '#56697c',
    src: '/images/drive/croatia-dubrovnik-panorama-terrace-parasols.jpg',
    alt: 'Tables set under white parasols on the terrace of the Panorama Restaurant on Mount Srđ, Dubrovnik’s Old Town and the Adriatic far below',
    pos: '50% 60%',
  },
  'dr-croatia-dubrovnik-panorama-terraces-sunset': {
    label: 'Drive · croatia dubrovnik panorama terraces sunset',
    brief:
      'Panorama Restaurant & Bar photo gallery (nautikarestaurants.com), the source named in Ishika’s email of 13 Dec 2026; added 17 Dec 2026. A 1900px original.',
    tone: '#576a7d',
    src: '/images/drive/croatia-dubrovnik-panorama-terraces-sunset.jpg',
    alt: 'The terraces of the Panorama Restaurant beside the upper cable car station on Mount Srđ at sunset, guests at tables under white parasols, the coast and islands beyond',
    pos: '62% 68%',
  },
  'dr-croatia-dubrovnik-cable-car-old-town-lokrum': {
    label: 'Drive · croatia dubrovnik cable car old town lokrum',
    brief:
      'Dubrovnik Cable Car press corner (dubrovnikcablecar.com/press-corner), the source named in Ishika’s email of 13 Dec 2026; added 17 Dec 2026. The press corner asks for no credit line.',
    tone: '#586b7e',
    src: '/images/drive/croatia-dubrovnik-cable-car-old-town-lokrum.jpg',
    alt: 'A cable car cabin high above Dubrovnik’s walled Old Town and the island of Lokrum, the Adriatic stretching to the horizon',
    pos: '50% 45%',
  },
  'dr-switzerland-montreux-chillon-castle': {
    label: 'Drive · switzerland montreux chillon castle',
    brief:
      'Marc’s Drive: the Chillon / Lake Geneva photograph of the journey card (Ishika’s notes of 28 Nov 2026). Given a key on 17 Dec 2026 for the Swiss Elegance overview collage.',
    tone: '#647a90',
    src: '/images/drive/switzerland-montreux-chillon-castle.jpg',
    alt: 'Chillon Castle on the shore of Lake Geneva near Montreux',
    pos: '88% 50%',
  },
  'dr-switzerland-lauterbrunnen-valley-staubbach-falls': {
    label: 'Drive · switzerland lauterbrunnen valley staubbach falls',
    brief:
      'Jungfrau Railways media library (dam.jungfrau.ch), from the client’s list of 13 Dec 2026. Credit © Jungfrau Railways. Added 17 Dec 2026.',
    tone: '#5f7388',
    src: '/images/drive/switzerland-lauterbrunnen-valley-staubbach-falls.jpg',
    alt: 'Lauterbrunnen in its cliff-walled valley in summer, the Staubbach Falls dropping from the rock face above the village and snowy peaks at the head of the valley',
    pos: '45% 20%',
  },
  'dr-croatia-dubrovnik-panorama-table-for-two': {
    label: 'Drive · croatia dubrovnik panorama table for two',
    brief:
      'Panorama Restaurant & Bar photo gallery (nautikarestaurants.com), the source named in Ishika’s email of 13 Dec 2026; added 17 Dec 2026. A 1900px square original.',
    tone: '#3c4957',
    src: '/images/drive/croatia-dubrovnik-panorama-table-for-two.jpg',
    alt: 'A table laid for two with wine glasses at the terrace railing of the Panorama Restaurant on Mount Srđ, the blue Adriatic far below',
    pos: '50% 55%',
  },
  'dr-china-great-wall-watchtower-green-hills': {
    label: 'Drive · china great wall watchtower green hills',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit.',
    tone: '#526476',
    src: '/images/drive/china-great-wall-watchtower-green-hills.jpg',
    alt: 'The Great Wall of China running over green hills to a watchtower under a blue sky with white clouds',
    pos: '50% 100%',
  },
  'dr-china-chengdu-giant-pandas-resting': {
    label: 'Drive · china chengdu giant pandas resting',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit.',
    tone: '#536678',
    src: '/images/drive/china-chengdu-giant-pandas-resting.jpg',
    alt: 'Two giant pandas resting side by side on a platform of logs in Chengdu',
    pos: '50% 62%',
  },
  'dr-china-chengdu-panda-base-eating-bamboo': {
    label: 'Drive · china chengdu panda base eating bamboo',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#55687a',
    src: '/images/drive/china-chengdu-panda-base-eating-bamboo.jpg',
    alt: 'A giant panda sitting among bamboo stalks and eating a shoot at the panda base in Chengdu',
    pos: '50% 85%',
  },
  'dr-china-chengdu-panda-base-panda-in-tree': {
    label: 'Drive · china chengdu panda base panda in tree',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#586b7f',
    src: '/images/drive/china-chengdu-panda-base-panda-in-tree.jpg',
    alt: 'A giant panda in the fork of a tree at the panda base in Chengdu',
    pos: '36% 30%',
  },
  'dr-china-xian-tang-paradise-night': {
    label: 'Drive · china xian tang paradise night',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit.',
    tone: '#323d48',
    src: '/images/drive/china-xian-tang-paradise-night.jpg',
    alt: 'A pavilion in Tang Paradise park, Xi’an, lit in gold against the night sky',
  },
  'dr-china-xian-calligraphy-class-guests-writing': {
    label: 'Drive · china xian calligraphy class guests writing',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#697f96',
    src: '/images/drive/china-xian-calligraphy-class-guests-writing.jpg',
    alt: 'Guests writing Chinese characters with brushes at a long table during a calligraphy class in Xi’an, their teacher at the head of the table',
    pos: '50% 100%',
  },
  'dr-china-xian-calligraphy-class-teacher': {
    label: 'Drive · china xian calligraphy class teacher',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#697f96',
    src: '/images/drive/china-xian-calligraphy-class-teacher.jpg',
    alt: 'A calligrapher in a red jacket pointing to a character on a board before guests at a class in Xi’an',
    pos: '30% 42%',
  },
  'dr-china-chengdu-sichuan-cuisine-museum-chef': {
    label: 'Drive · china chengdu sichuan cuisine museum chef',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#576a7d',
    src: '/images/drive/china-chengdu-sichuan-cuisine-museum-chef.jpg',
    alt: 'A chef in whites and a purple apron cooking at a wok station at the Sichuan Cuisine Museum in Chengdu',
    pos: '50% 70%',
  },
  'dr-china-chengdu-sichuan-opera-performer': {
    label: 'Drive · china chengdu sichuan opera performer',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#36414d',
    src: '/images/drive/china-chengdu-sichuan-opera-performer.jpg',
    alt: 'A masked Sichuan opera performer with a red fan on stage in Chengdu, musicians behind him',
    pos: '50% 62%',
  },
  'dr-china-chongqing-hongyadong-night': {
    label: 'Drive · china chongqing hongyadong night',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit.',
    tone: '#323d48',
    src: '/images/drive/china-chongqing-hongyadong-night.jpg',
    alt: 'The stilted houses of Hongyadong in Chongqing lit in gold at night, below the city’s towers',
    pos: '62% 60%',
  },
  'dr-china-yangtze-gorge-green-river-boats': {
    label: 'Drive · china yangtze gorge green river boats',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit. Only 1200 px wide: opens Chapter Three, no larger frame.',
    tone: '#465665',
    src: '/images/drive/china-yangtze-gorge-green-river-boats.jpg',
    alt: 'Small boats on a green river winding between steep, forest-covered cliffs in the gorges of the Yangtze',
    pos: '50% 72%',
  },
  'dr-china-yangtze-gorge-green-river-boats-detail': {
    label: 'Drive · china yangtze gorge green river boats detail',
    brief:
      'Part of the gorge photograph above, 840 px wide, for small frames on a page that shows the whole of it too (China Reimagined).',
    tone: '#465665',
    src: '/images/drive/china-yangtze-gorge-green-river-boats-detail.jpg',
    alt: 'Boats on the green water of a Yangtze gorge, sheer cliffs on both sides',
  },
  'dr-china-yangtze-victoria-isabella-ship': {
    label: 'Drive · china yangtze victoria isabella ship',
    brief:
      'The client’s Drive, Victoria Isabella Yangtze cruise (17 Dec 2026): the cruise line’s own picture.',
    tone: '#697f96',
    src: '/images/drive/china-yangtze-victoria-isabella-ship.jpg',
    alt: 'The river cruise ship Victoria Isabella on the Yangtze, hills in the haze behind her',
    pos: '60% 50%',
  },
  'dr-china-shanghai-lujiazui-skyline-dusk': {
    label: 'Drive · china shanghai lujiazui skyline dusk',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit. Only 1600 px wide: small frames only.',
    tone: '#60758a',
    src: '/images/drive/china-shanghai-lujiazui-skyline-dusk.jpg',
    alt: 'The skyline of Lujiazui in Shanghai at dusk, with the Oriental Pearl Tower and the Shanghai Tower, seen across the Huangpu River',
  },
  'dr-china-shanghai-huangpu-night-skyline': {
    label: 'Drive · china shanghai huangpu night skyline',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#323d48',
    src: '/images/drive/china-shanghai-huangpu-night-skyline.jpg',
    alt: 'The lit towers of Lujiazui in Shanghai at night, seen across the Huangpu River, with an illuminated cruise boat on the water',
  },
  'dr-china-shanghai-rooftop-terrace-dinner': {
    label: 'Drive · china shanghai rooftop terrace dinner',
    brief: 'The client’s Drive, China experiences (17 Dec 2026): no credit line needed.',
    tone: '#323d48',
    src: '/images/drive/china-shanghai-rooftop-terrace-dinner.jpg',
    alt: 'Tables set for dinner on a rooftop terrace in Shanghai at night, the lit towers of Lujiazui beyond',
  },
  'dr-china-shanghai-yuyuan-bazaar-dusk': {
    label: 'Drive · china shanghai yuyuan bazaar dusk',
    brief:
      'Marc’s China destination imagery (the client’s Drive), added 17 Dec 2026. Stock: no credit.',
    tone: '#576a7e',
    src: '/images/drive/china-shanghai-yuyuan-bazaar-dusk.jpg',
    alt: 'The lit pavilions of the Yuyuan bazaar in Shanghai’s Old Town at dusk, people crossing the square',
  },
  'dr-monaco-grand-prix-quayside-race': {
    label: 'Drive · monaco grand prix quayside race',
    brief: 'Client Drive, 22 Dec 2026 (a part of Explora Monaco 1).',
    tone: '#55687b',
    src: '/images/drive/monaco-grand-prix-quayside-race.jpg',
    alt: 'Race cars passing yachts moored along the quay in Monaco, the grandstand full in front',
  },
  'dr-england-wimbledon-court-spectators': {
    label: 'Drive · england wimbledon court spectators',
    brief: 'Unsplash Dp6BUuxupJw (Barney Goodman), 22 Dec 2026.',
    tone: '#596c80',
    src: '/images/drive/england-wimbledon-court-spectators.jpg',
    alt: 'Spectators watching a match on a grass court at Wimbledon in evening sun',
  },
  'dr-france-paris-roland-garros-match': {
    label: 'Drive · france paris roland garros match',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#384450',
    src: '/images/drive/france-paris-roland-garros-match.jpg',
    alt: 'A player striking a forehand on the clay of Roland-Garros, Paris',
  },
  'dr-brazil-rio-carnival-parade': {
    label: 'Drive · brazil rio carnival parade',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2425059297).',
    tone: '#404e5c',
    src: '/images/drive/brazil-rio-carnival-parade.jpg',
    alt: 'A samba school float and dancers parading at night during the Rio Carnival',
  },
  'dr-spain-pamplona-san-fermin-friends': {
    label: 'Drive · spain pamplona san fermin friends',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 449873836).',
    tone: '#55687b',
    src: '/images/drive/spain-pamplona-san-fermin-friends.jpg',
    alt: 'Friends in white with red scarves before the city hall of Pamplona during San Fermín',
  },
  'dr-switzerland-gstaad-cattle-descent': {
    label: 'Drive · switzerland gstaad cattle descent',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#5b6f83',
    src: '/images/drive/switzerland-gstaad-cattle-descent.jpg',
    alt: 'Cows with flower headdresses and large bells walking through Gstaad on their descent from the Alpine pastures',
  },
  'dr-italy-teatro-del-silenzio-concert': {
    label: 'Drive · italy teatro del silenzio concert',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#323d48',
    src: '/images/drive/italy-teatro-del-silenzio-concert.jpg',
    alt: 'The audience before the lit stage of an open-air concert at Teatro del Silenzio, Tuscany, at night',
  },
  'dr-italy-teatro-del-silenzio-stage': {
    label: 'Drive · italy teatro del silenzio stage',
    brief: 'Client Drive, 22 Dec 2026: a part of the photograph above.',
    tone: '#323d48',
    src: '/images/drive/italy-teatro-del-silenzio-stage.jpg',
    alt: 'The orchestra and singers on the lit stage of Teatro del Silenzio, Tuscany, at night',
  },
  'dr-switzerland-montreux-lakeside-concert': {
    label: 'Drive · switzerland montreux lakeside concert',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#323d48',
    src: '/images/drive/switzerland-montreux-lakeside-concert.jpg',
    alt: 'A large crowd before a lit lakeside stage in Montreux at dusk, Lake Geneva behind',
  },
  'dr-italy-verona-arena-opera-evening': {
    label: 'Drive · italy verona arena opera evening',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#435160',
    src: '/images/drive/italy-verona-arena-opera-evening.jpg',
    alt: 'An evening at the opera in a Roman amphitheater in Verona, the sun setting behind the stage',
  },
  'dr-austria-salzburg-festival-evening': {
    label: 'Drive · austria salzburg festival evening',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#3c4a57',
    src: '/images/drive/austria-salzburg-festival-evening.jpg',
    alt: 'A summer evening audience on a square in Salzburg below the lit Hohensalzburg Fortress',
  },
  'dr-austria-vienna-new-years-concert': {
    label: 'Drive · austria vienna new years concert',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#506173',
    src: '/images/drive/austria-vienna-new-years-concert.jpg',
    alt: 'The Golden Hall of the Musikverein in Vienna decorated with flowers for the New Year’s Concert',
  },
  'dr-austria-bregenz-lake-stage': {
    label: 'Drive · austria bregenz lake stage',
    brief: 'Client Drive, 22 Dec 2026.',
    tone: '#414f5d',
    src: '/images/drive/austria-bregenz-lake-stage.jpg',
    alt: 'The lake stage of the Bregenz Festival at sunset, with a giant head and a balloon rising from the water',
  },
  'dr-france-riviera-seaside-villa': {
    label: 'Drive · france riviera seaside villa',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2727090171).',
    tone: '#495969',
    src: '/images/drive/france-riviera-seaside-villa.jpg',
    alt: 'A villa with a pool and lawn on a headland of the French Riviera, waves breaking below',
  },
  'dr-spain-madrid-bernabeu-match': {
    label: 'Drive · spain madrid bernabeu match',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2727569149).',
    tone: '#323d48',
    src: '/images/drive/spain-madrid-bernabeu-match.jpg',
    alt: 'A Real Madrid player beside the touchline of the full Santiago Bernabéu stadium in Madrid',
  },
  'dr-england-london-emirates-stadium': {
    label: 'Drive · england london emirates stadium',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2232018521).',
    tone: '#526476',
    src: '/images/drive/england-london-emirates-stadium.jpg',
    alt: 'The facade of the Emirates Stadium in London under a blue sky',
  },
  'dr-germany-munich-champions-league-final': {
    label: 'Drive · germany munich champions league final',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2635311273).',
    tone: '#323d48',
    src: '/images/drive/germany-munich-champions-league-final.jpg',
    alt: 'The winning team lifting the trophy in falling confetti after the Champions League final in Munich',
  },
  'dr-italy-siena-palio-race': {
    label: 'Drive · italy siena palio race',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 490377160).',
    tone: '#677d94',
    src: '/images/drive/italy-siena-palio-race.jpg',
    alt: 'Horses and riders racing past the packed Piazza del Campo in the Palio di Siena',
  },
  'dr-italy-venice-carnival-costumes': {
    label: 'Drive · italy venice carnival costumes',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2615990453).',
    tone: '#485867',
    src: '/images/drive/italy-venice-carnival-costumes.jpg',
    alt: 'Guests in red feathered costumes and masks on St. Mark’s Square during the Venice Carnival',
  },
  'dr-spain-seville-april-fair-carriage': {
    label: 'Drive · spain seville april fair carriage',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 1663263877).',
    tone: '#697f96',
    src: '/images/drive/spain-seville-april-fair-carriage.jpg',
    alt: 'A horse-drawn carriage and women in flamenco dresses at the April Fair in Seville',
  },
  'dr-germany-oktoberfest-tent-friends': {
    label: 'Drive · germany oktoberfest tent friends',
    brief: 'Client Drive, 22 Dec 2026 (Shutterstock 2602136147).',
    tone: '#687e95',
    src: '/images/drive/germany-oktoberfest-tent-friends.jpg',
    alt: 'Friends in traditional Bavarian dress sharing beer and a pretzel in an Oktoberfest tent in Munich',
  },
  /* ---- The client’s Drive, December 26 ----------------------------------- */
  'dr-china-shanghai-pudong-panorama-night': {
    label: 'Drive · china shanghai pudong panorama night',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#4d5e6f',
    src: '/images/drive/china-shanghai-pudong-panorama-night.jpg',
    alt: 'Shanghai after dark from above: the lit towers of Pudong in a bend of the Huangpu River, boats on the water and the rooftops of the Bund in front',
    pos: '50% 40%',
  },
  'dr-china-beijing-forbidden-city-meridian-gate': {
    label: 'Drive · china beijing forbidden city meridian gate',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#738ca5',
    src: '/images/drive/china-beijing-forbidden-city-meridian-gate.jpg',
    alt: 'The Forbidden City in Beijing: the red walls and golden roofs of the Meridian Gate behind the carved marble railings of the Golden Water River',
    pos: '78% 40%',
  },
  'dr-china-xian-terracotta-warriors-pit': {
    label: 'Drive · china xian terracotta warriors pit',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#526476',
    src: '/images/drive/china-xian-terracotta-warriors-pit.jpg',
    alt: 'The Terracotta Warriors near Xi’an: rows of clay soldiers in the long trenches of the great excavation hall',
    pos: '80% 72%',
  },
  'dr-zimbabwe-zambezi-sunset-boats': {
    label: 'Drive · zimbabwe zambezi sunset boats',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#657a90',
    src: '/images/drive/zimbabwe-zambezi-sunset-boats.jpg',
    alt: 'Boats on the Zambezi above Victoria Falls as a red sun sinks behind the trees on the far bank',
    pos: '55% 40%',
  },
  'dr-south-africa-guests-table-mountain-frame': {
    label: 'Drive · south africa guests table mountain frame',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#7088a0',
    src: '/images/drive/south-africa-guests-table-mountain-frame.jpg',
    alt: 'A group of travelers in and around a large yellow picture frame in Cape Town, Table Mountain behind them',
    pos: '50% 36%',
  },
  'dr-south-africa-guests-la-motte-tasting': {
    label: 'Drive · south africa guests la motte tasting',
    brief: 'Marc’s Drive (his review of 26 December 2026).',
    tone: '#60758a',
    src: '/images/drive/south-africa-guests-la-motte-tasting.jpg',
    alt: 'Travelers on both sides of a long wooden table at a wine tasting at La Motte in the Cape Winelands',
    pos: '50% 70%',
  },
  'dr-china-xian-calligraphy-illustration': {
    label: 'Drive · china xian calligraphy illustration',
    brief:
      'Marc’s Drive (his review of 26 December 2026). Made with AI: shown as an illustration, with a line that says so.',
    tone: '#4e5f70',
    src: '/images/drive/china-xian-calligraphy-illustration.jpg',
    alt: 'An elderly calligrapher writing a large character on a paper scroll while a small group of travelers watches from around the table',
    pos: '50% 70%',
  },
  'dr-china-sichuan-cooking-illustration': {
    label: 'Drive · china sichuan cooking illustration',
    brief:
      'Marc’s Drive (his review of 26 December 2026). Made with AI: shown as an illustration, with a line that says so.',
    tone: '#4f6071',
    src: '/images/drive/china-sichuan-cooking-illustration.jpg',
    alt: 'A chef and a small group in white jackets cooking Sichuan dishes together at a long stove, chilies and dumplings in front of them',
    pos: '50% 44%',
  },
  'dr-china-three-gorges-tribe-illustration': {
    label: 'Drive · china three gorges tribe illustration',
    brief:
      'Marc’s Drive (his review of 26 December 2026). Made with AI: shown as an illustration, with a line that says so.',
    tone: '#657a90',
    src: '/images/drive/china-three-gorges-tribe-illustration.jpg',
    alt: 'A dancer in an embroidered blue dress and two musicians performing for travelers beside a river gorge',
    pos: '22% 40%',
  },
  'dr-china-three-gorges-tribe-dancer-illustration': {
    label: 'Drive · china three gorges tribe dancer illustration',
    brief:
      'Part of the illustration above, 660 px wide, for the small frame of the Yichang stay. Made with AI: shown as an illustration, with a line that says so.',
    tone: '#657a90',
    src: '/images/drive/china-three-gorges-tribe-dancer-illustration.jpg',
    alt: 'A dancer in a silver headdress and an embroidered blue dress, with a flutist and a lute player beside her, in a river gorge',
    pos: '15% 40%',
  },
  'dr-china-shanghai-river-cruise-illustration': {
    label: 'Drive · china shanghai river cruise illustration',
    brief:
      'Marc’s Drive (his review of 26 December 2026). Made with AI: shown as an illustration, with a line that says so.',
    tone: '#55677a',
    src: '/images/drive/china-shanghai-river-cruise-illustration.jpg',
    alt: 'Travelers on the deck of a river cruise at dusk, the lit skyline of Shanghai across the water',
    pos: '80% 26%',
  },
} as const satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof media;

export function getMedia(key: MediaKey): MediaSlot {
  const slot: MediaSlot = media[key];
  // A file dropped into public/images/ wins over anything declared here.
  const found = discovered[key];
  return found ? { ...slot, ...found } : slot;
}

/** Whether a photograph has been dropped into public/images/ for this slot. */
export function hasPhoto(key: MediaKey): boolean {
  return key in discovered;
}
