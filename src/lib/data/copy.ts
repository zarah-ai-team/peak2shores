import type { MediaKey } from '../media';

/**
 * Editorial copy, lifted verbatim from the approved design canvas.
 * Nothing factual has been added. Where a section had no written content yet
 * (the journal), entries are marked `draft: true` and render as such.
 */

/* -- Home: philosophy ---------------------------------------------------- */

export const philosophy = {
  headline: 'Great travel isn’t about seeing everything. It’s about experiencing the right things.',
  // Trimmed to one line in the October 2026 review: the headline carries it.
  body: [
    'A remarkable hotel should be enjoyed, not slept in before an early departure. A free afternoon isn’t a gap in the plan; it is the plan.',
  ],
};

/* -- Home: the four pillars ---------------------------------------------- */

export type Pillar = {
  n: string;
  title: string;
  lead: string;
  body: string;
  media: MediaKey;
  /** Which side the photograph sits on at desktop. */
  imageFirst: boolean;
};

export const pillars: Pillar[] = [
  {
    n: '01',
    title: 'Personal',
    lead: 'Thoughtful service. Genuine attention.',
    body: 'Every journey is shaped by personal destination knowledge, genuine relationships, and a commitment to exceptional service from beginning to end.',
    media: 'pillar-1',
    imageFirst: true,
  },
  {
    n: '02',
    title: 'Curated',
    lead: 'Every detail has its purpose.',
    body: 'Handpicked destinations, exceptional hotels, and meaningful experiences — carefully selected to create journeys that feel distinctive and effortless.',
    media: 'pillar-2',
    imageFirst: false,
  },
  {
    n: '03',
    title: 'Connected',
    lead: 'Local expertise. Meaningful connections.',
    body: 'Our trusted network of local specialists and hospitality partners opens doors to authentic experiences and a deeper connection with each destination.',
    media: 'pillar-3',
    imageFirst: true,
  },
  {
    n: '04',
    title: 'Thoughtfully paced',
    lead: 'The luxury of time.',
    body: 'A considered balance of discovery and leisure, with time to enjoy exceptional hotels, embrace spontaneous moments, and truly experience each destination.',
    media: 'pillar-4',
    imageFirst: false,
  },
];

/* -- Home: why us -------------------------------------------------------- */

export const reasons = [
  {
    n: '01',
    title: 'Small by design',
    body: 'Intimate luxury group journeys shared with a small circle of fellow travelers — or a private journey designed entirely around the way you love to travel.',
  },
  {
    n: '02',
    title: 'Personally curated',
    body: 'Journeys shaped by Marc’s own experience and recommendations — not a catalog.',
  },
  {
    n: '03',
    title: 'Local relationships',
    body: 'Trusted people on the ground who provide access beyond the guidebook.',
  },
  {
    n: '04',
    title: 'Time to enjoy',
    body: 'Thoughtful pacing and meaningful free time, built in on purpose.',
  },
  {
    n: '05',
    title: 'Exceptional stays',
    body: 'Handpicked luxury hotels that are an integral part of the journey.',
  },
  {
    n: '06',
    title: 'Seamless by nature',
    body: 'Thoughtful planning, professional coordination, and trusted local support throughout the experience.',
  },
];

/* -- Home: how we travel (the why) --------------------------------------- */

export type Belief = {
  label: string;
  title: string;
  body: string;
  /** Omitted on the closing card, which carries the way on instead. */
  img?: string;
  alt?: string;
  /** object-position for the photograph. */
  pos?: string;
};

/**
 * The principles behind every journey, group or private, as the homepage's
 * six cards; 06 closes the row with the way on. Lines are the client's notes
 * of 30 Oct. The labels avoid "Thoughtfully paced" and the other promises the
 * Signature Journeys section already makes.
 */
export const beliefs: Belief[] = [
  {
    label: 'Personally curated',
    title: 'Personal by Design.',
    body: 'Every journey is shaped by decades of travel expertise, genuine relationships, and a passion for creating extraordinary experiences.',
    img: '/images/home/hw-personal-zambia.jpg',
    alt: 'Marc Haeni with two local experts on safari in Zambia',
    pos: '50% 38%',
  },
  {
    label: 'Balance',
    title: 'The Luxury of Time.',
    body: 'Thoughtfully balanced itineraries combine extraordinary discoveries, memorable experiences, and time to truly enjoy each destination.',
    img: '/images/drive/switzerland-guests-grindelwald-bench.jpg',
    alt: 'Guests resting on a bench facing the peaks above Grindelwald',
    pos: '50% 50%',
  },
  {
    label: 'Meaningful experiences',
    title: 'Beyond the Ordinary.',
    body: 'Authentic encounters, extraordinary experiences, and exceptional hospitality create moments that stay with you long after the journey ends.',
    img: '/images/drive/south-africa-safari-game-drive-sunset.jpg',
    alt: 'An open game-drive vehicle under an acacia at golden sunrise, Qwabi, South Africa',
    pos: '50% 55%',
  },
  {
    label: 'Local connections',
    title: 'Access comes from people, not passes.',
    body: 'Our trusted network of carefully selected local experts and hospitality partners opens doors to authentic experiences and a deeper connection with each destination.',
    // The file is the whole upright frame. The card's square shows it from the
    // top of the turban down to the pour (9 Nov: show more of the picture).
    img: '/images/home/hw-local-desert-tea.jpg',
    alt: 'A host in an orange turban pouring a drink into a stemmed glass beside a fire at a desert camp at dusk, with two musicians in red behind him',
    pos: '50% 16%',
  },
  {
    label: 'Every detail',
    title: 'Seamless by Nature.',
    body: 'From exceptional accommodations to thoughtfully coordinated experiences, every detail is carefully considered so you can simply enjoy the journey.',
    // Supplied by the client (9 Nov): the sundowner rock at Kipalo Hills.
    img: '/images/home/hw-seamless-sundowner-rock.jpg',
    alt: 'A guest in a straw hat with a glass of wine, seated on a red woven rug at the sundowner rock at Kipalo Hills, looking out over the bush',
    pos: '50% 60%',
  },
  {
    label: 'Your journey',
    title: 'Your Extraordinary Journey Begins Here.',
    body: 'Explore our intimate luxury group journeys or let us create a privately tailored experience inspired by you.',
  },
];

/* -- Home: the Peaks2Shores Experience (the what) ------------------------- */

/** The signature touches: the tangible parts of a Peaks2Shores journey. What
    each journey includes is set out on its own page. */
export const included = [
  {
    icon: 'bell',
    title: 'Personal Attention',
    body: 'Thoughtful service and genuine attention to detail, creating a more personal travel experience.',
  },
  {
    icon: 'car',
    title: 'Private Transfers',
    body: 'Comfortable, carefully coordinated transportation throughout your journey, allowing you to travel with ease.',
  },
  {
    icon: 'guide',
    title: 'Expert Local Guides',
    body: 'Knowledgeable local specialists who bring destinations to life through authentic stories, insights, and personal connections.',
  },
  {
    icon: 'bed',
    title: 'Exceptional Hotels',
    body: 'Handpicked luxury properties, selected for their character, outstanding hospitality, and sense of place.',
  },
  {
    icon: 'glass',
    title: 'Culinary Discoveries',
    body: 'From regional specialties and celebrated wines to memorable dining experiences that reveal the flavors of each destination.',
  },
  {
    icon: 'compass',
    title: 'Extraordinary Experiences',
    body: 'Carefully curated encounters, unique discoveries, and memorable moments that go beyond the expected.',
  },
] as const;

/* -- Home: the four pillars, word by word --------------------------------- */

export type Rhythm = {
  /** The pillar, for its symbol (components/ui/PillarSymbol). */
  pillar: 'taste' | 'connect' | 'discover' | 'adventure';
  word: string;
  line: string;
  example: string;
  img: string;
  alt: string;
  /** Silent clip, played muted over the still. */
  video?: string;
};

/**
 * Taste · Connect · Discover · Adventure (Marc's point 45, 28 Nov 2026; they
 * were Taste · Meet · Pause · Wander): each pillar's line in Marc's words and
 * a real example from the journeys, the examples in his own words too (the
 * Discover one from The Soul of Sicily's signature experiences).
 */
export const rhythm: Rhythm[] = [
  {
    pillar: 'taste',
    word: 'Taste',
    line: 'Savor the soul of each destination through extraordinary flavors, exceptional wines and authentic culinary traditions.',
    example:
      'Join a local truffle hunter and his dog in the forests of Istria, followed by a memorable lunch celebrating the region’s culinary treasures.',
    img: '/images/home/xp-taste.jpg',
    alt: 'Friends dining by candlelight on a lakeside terrace at dusk, the lights of a village across the water',
  },
  {
    pillar: 'connect',
    word: 'Connect',
    line: 'Share meaningful moments with remarkable people whose stories, passions and traditions bring each destination to life.',
    example:
      'Step inside a traditional Venetian workshop and meet a master craftsman preserving the centuries-old art of gondola making.',
    img: '/images/home/rh-meet-gondola-workshop.jpg',
    alt: 'A master craftsman shaping the hull of a gondola in a Venetian boatyard, the domes of the city across the water',
  },
  {
    pillar: 'discover',
    word: 'Discover',
    line: 'Immerse yourself in fascinating cultures, extraordinary heritage, architectural treasures and hidden gems.',
    example:
      'Explore the magnificent Valley of the Temples in Agrigento as the setting sun casts its golden light across one of the Mediterranean’s most extraordinary archaeological landscapes.',
    img: '/images/drive/italy-agrigento-valley-of-the-temples.jpg',
    alt: 'The Temple of Concordia above the olive groves of the Valley of the Temples, Agrigento',
  },
  {
    pillar: 'adventure',
    word: 'Adventure',
    line: 'Embrace extraordinary moments in nature, from breathtaking alpine landscapes and secluded coastlines to unforgettable wildlife encounters.',
    example:
      'Explore the magic of Croatia’s Dalmatian Coast on a private speedboat adventure through Šolta, the Pakleni Islands, and Hvar.',
    img: '/images/drive/croatia-hvar-harbour.jpg',
    alt: 'Hvar town and its harbor on the Dalmatian coast, the Pakleni Islands beyond',
  },
];

/* -- Home: also designed for you ---------------------------------------- */

/** The secondary offers — smaller than the journeys, but present. Each
    leads to its own page, as the homepage's ways do (23 Nov 2026). */
export const services = [
  {
    n: '01',
    title: 'Private Travel',
    line: 'Designed around you alone — your dates, your pace, your people.',
    href: '/experiences/private',
    media: 'svc-private' as MediaKey,
  },
  {
    n: '02',
    title: 'Cruises & Yachts',
    line: 'Small ships and private yachts, chosen the way we choose hotels.',
    href: '/experiences/cruises',
    media: 'svc-cruises' as MediaKey,
  },
  {
    n: '03',
    title: 'Sports & Special Events',
    line: 'The event, and everything around it, arranged with the same care.',
    href: '/experiences/sports-events',
    media: 'svc-events' as MediaKey,
  },
  {
    n: '04',
    title: 'Villas',
    line: 'Houses with a strong sense of place, for families and friends.',
    href: '/experiences/villas',
    media: 'svc-villas' as MediaKey,
  },
];

/* -- Home: speak to a travel designer ----------------------------------- */

export const speak = {
  label: 'Speak to a travel designer',
  headline: 'Every journey begins with a conversation.',
  // Only the ways that exist today: no WhatsApp number or booking calendar
  // yet (Ishika's notes of 24 Nov 2026).
  body: 'Call us or write to us. Most of our guests talk to us before they book — we would rather you did.',
};

/* -- The Peaks → Shores transition --------------------------------------- */

export const peaksToShores = {
  headlineParts: ['Peaks.', '2.', 'Shores.'],
  /** The two halves of the body, for the homepage drag-compare. */
  peaks: 'Peaks is where the journey began — the Alps, childhood, the outdoors.',
  shores: 'Shores is where it lives now — Miami, the ocean, a different light.',
  between: 'Between them sit the places we love most: where mountains meet water.',
  body: 'Peaks is where the journey began — the Alps, childhood, the outdoors. Shores is where it lives now — Miami, the ocean, a different light. Between them sit the places we love most: where mountains meet water. Alpine lakes. The Amalfi coast. Mallorca. The Mediterranean.',
  frames: [
    { n: 'Peaks', label: 'The Alps', media: 'tr-1' as MediaKey },
    { n: 'Then', label: 'An alpine lake', media: 'tr-2' as MediaKey },
    { n: 'Then', label: 'The Mediterranean', media: 'tr-3' as MediaKey },
    { n: 'Shores', label: 'Miami', media: 'tr-4' as MediaKey },
  ],
};

/* -- Experiences: the four pillars --------------------------------------- */

/**
 * The Experiences page's opening and introduction, in Marc's words (point
 * 45 of his reply, Ishika's change list of 28 Nov 2026). Marc wrote the
 * headline in capitals; the page sets it so (art.css), in an opening made
 * like the ways' openings since 11 Dec 2026 (hero.css).
 */
export const experiencesIntro = {
  headline: 'The Art of Experiencing the World',
  subline: 'More than places. Moments that stay with you.',
  body: 'Every Peaks2Shores journey is thoughtfully woven together through extraordinary flavors, meaningful human connections, fascinating cultural discoveries and unforgettable adventures. It is this beautiful balance that transforms travel into something truly personal.',
};

/** A photograph of a pillar, with the place it was taken where it is known. */
export type ExperiencePhoto = {
  src: string;
  alt: string;
  /** "Stellenbosch, South Africa": the caption beside it. */
  place?: string;
  /** Where its frame crops it (CSS object-position). */
  pos?: string;
};

/**
 * One of the four pillars of every journey (Marc's point 45, 28 Nov 2026),
 * each with its symbol (components/ui/PillarSymbol, by `slug`), Marc's line
 * and its imagery: a leading photograph from the journeys themselves, a short
 * film (a light 4:5 cut, muted and looping) and one more photograph.
 */
export type Experience = {
  /** The pillar: 'taste', 'connect', 'discover' or 'adventure'. Also its anchor. */
  slug: string;
  title: string;
  /** Marc's line. */
  body: string;
  lead: ExperiencePhoto;
  /** The film and the still it opens on (the same 4:5 crop of the frame). */
  film: { src: string; still: string; alt: string };
  photo: ExperiencePhoto;
};

/**
 * Taste, Connect (was Meet), Discover and Adventure (was Move), in Marc's
 * order and of equal weight (point 45, 28 Nov 2026). The imagery he asked
 * for: Taste, vineyard dining and wine tastings; Connect, guests with local
 * artisans and winemakers; Discover, Egyptian temples, Italian villages and
 * landmarks; Adventure, safaris, the Alps, Mediterranean sailing and
 * Victoria Falls. The leading photographs are Marc's own from the journeys
 * (Drive), but for the temple at Karnak.
 */
export const experiences: Experience[] = [
  {
    slug: 'taste',
    title: 'Taste',
    body: 'Savor the soul of each destination through extraordinary flavors, exceptional wines and authentic culinary traditions.',
    lead: {
      src: '/images/drive/south-africa-winelands-barrel-cellar.jpg',
      alt: 'Oak barrels lining a Stellenbosch wine cellar',
      place: 'Stellenbosch, South Africa',
      pos: '50% 60%',
    },
    film: {
      src: '/video/experiences/taste.mp4',
      still: '/images/home/way-group.jpg',
      alt: 'Friends raising their glasses over a long table laid for lunch',
    },
    photo: {
      src: '/images/drive/switzerland-lucerne-mandarin-oriental-terrace.jpg',
      alt: 'A terrace table above Lake Lucerne at dusk, Mount Pilatus beyond',
      place: 'Lucerne, Switzerland',
    },
  },
  {
    slug: 'connect',
    title: 'Connect',
    body: 'Share meaningful moments with remarkable people whose stories, passions and traditions bring each destination to life.',
    lead: {
      src: '/images/drive/south-africa-guests-african-feast.jpg',
      alt: 'Guests in colorful shirts sharing a long dinner table at an African feast',
      place: 'Cape Town, South Africa',
      pos: '45% 50%',
    },
    film: {
      src: '/video/experiences/connect.mp4',
      still: '/images/home/xp-meet.jpg',
      alt: 'A musician playing a street piano beside the Chapel Bridge in Lucerne',
    },
    photo: {
      src: '/images/drive/switzerland-alpine-cheesemaker.jpg',
      alt: 'An alpine cheesemaker in his white apron beside the copper cauldron of his dairy',
      place: 'Switzerland',
      pos: '50% 35%',
    },
  },
  {
    slug: 'discover',
    title: 'Discover',
    body: 'Immerse yourself in fascinating cultures, extraordinary heritage, architectural treasures and hidden gems.',
    lead: {
      src: '/images/home/jr-horizon-karnak-temple.jpg',
      alt: 'A traveler in a flowing white dress among the carved columns of the temple at Karnak',
      place: 'Karnak, Egypt',
      pos: '55% 50%',
    },
    film: {
      src: '/video/experiences/discover.mp4',
      still: '/images/home/reel-capri.jpg',
      alt: 'Capri’s harbor and the white houses of the island climbing the hill above it, from the air',
    },
    photo: {
      src: '/images/drive/italy-monreale-cloister.jpg',
      alt: 'The arcaded cloister of Monreale Cathedral, its paired columns inlaid with mosaic, the bell tower above the palms',
      place: 'Monreale, Sicily',
    },
  },
  {
    slug: 'adventure',
    title: 'Adventure',
    body: 'Embrace extraordinary moments in nature, from breathtaking alpine landscapes and secluded coastlines to unforgettable wildlife encounters.',
    lead: {
      src: '/images/drive/zimbabwe-victoria-falls-gorge.jpg',
      alt: 'Spray rising from Victoria Falls beyond the green forest of the gorge',
      place: 'Victoria Falls, Zimbabwe',
    },
    film: {
      src: '/video/experiences/adventure.mp4',
      still: '/images/home/reel-safari-giraffes.jpg',
      alt: 'Giraffes on golden grassland in the afternoon sun',
    },
    photo: {
      src: '/images/drive/croatia-hvar-sailing.jpg',
      alt: 'A yacht at anchor over turquoise water off Hvar',
      place: 'Hvar, Croatia',
    },
  },
];

/* -- Journeys on the horizon ---------------------------------------------- */

/** A journey in the making, as the Journey Book shows it: no page, no dates yet. */
export type HorizonJourney = {
  slug: string;
  /** The destination, as the Destinations page names it. */
  place: string;
  /** The journey's name in the Journey Book. */
  title: string;
  /** Its line in the Journey Book. */
  line: string;
  /**
   * Its photograph: the Journey Book's (public/journey-book/img), or one from
   * Marc's Drive (public/images/drive) where he chose it.
   */
  photo: { src: string; alt: string; pos?: string };
  /**
   * The slug of its journey page, for a journey that has or is getting one
   * (Ishika's notes of 28 November 2026): once that journey is in the
   * catalog, the place is no longer "coming soon" (the Destinations page
   * shows it among the countries open for booking).
   */
  journey?: string;
};

/**
 * The journeys in the making, in the Journey Book's order ("Our curated
 * collection", pages 21-28), each with the Journey Book's own photograph.
 * Shown as coming soon on /destinations, full screen under "More to come"
 * (Ishika's notes of 24 and 28 Nov 2026), each until its journey (`journey`)
 * is in the catalog; the safaris among them on /experiences/safari.
 */
export const horizon: HorizonJourney[] = [
  {
    slug: 'southern-italy',
    place: 'Southern Italy',
    title: 'Experience La Dolce Vita in Southern Italy',
    line: 'From Puglia to the Amalfi Coast and the allure of Capri.',
    journey: 'dolce-vita-southern-italy',
    photo: {
      src: '/journey-book/img/positano.jpg',
      alt: 'Positano on the Amalfi Coast from the sea',
      pos: '62% 50%',
    },
  },
  {
    slug: 'andalusia-morocco',
    place: 'Andalusia & Morocco',
    title: 'Andalusian Grace & Moroccan Mystique',
    line: 'Where royal heritage meets the romance of discovery.',
    photo: {
      src: '/journey-book/img/andalusia.jpg',
      alt: 'A flamenco dancer in red at Plaza de España in Seville',
      pos: '40% 40%',
    },
  },
  // The Rhythm of Southern Africa is no longer in the making: it has its page
  // (rhythm-of-southern-africa) and is booking now (Marc's email of 28 Nov 2026).
  {
    slug: 'kenya-tanzania',
    place: 'Kenya & Tanzania',
    title: 'From Savannah to the Indian Ocean',
    // The line from the Safari page's review (para 363), here at its source.
    line: 'An extraordinary exploration of East Africa’s wilderness and Indian Ocean shores.',
    // Not the Journey Book's villa: the Safari page shows that villa a
    // section above this card. Tsavo, Kenya, from Marc's Drive (R073).
    photo: {
      src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
      alt: 'Guests on a wooden lodge deck in Tsavo watching elephants at a waterhole at sunset',
      pos: '58% 62%',
    },
  },
  {
    slug: 'china',
    place: 'China',
    title: 'China Reimagined',
    line: 'Where ancient wonders meet modern marvels.',
    // Its page (the client's copy document of 5 December 2026): while that
    // journey is in the catalog, China is no longer "coming soon".
    journey: 'china-reimagined',
    photo: {
      src: '/journey-book/img/china.jpg',
      alt: 'The Temple of Heaven in Beijing framed by a painted gateway and a paper parasol',
    },
  },
  {
    slug: 'australia',
    place: 'Australia & New Zealand',
    title: 'The Down Under & Aotearoa Collective',
    line: 'Australia & New Zealand, a world apart.',
    photo: {
      src: '/journey-book/img/sydney.jpg',
      alt: 'Sydney Harbour with the Opera House, the city skyline and the Harbour Bridge',
      pos: '0% 50%',
    },
  },
];

/* -- Hotels (home) ------------------------------------------------------- */

export const signatureHotels = [
  {
    name: 'A clifftop hotel above Positano',
    place: 'Amalfi Coast, Italy',
    why: 'Because the terrace faces west, the kitchen garden feeds the restaurant, and nobody will hurry you off a sunbed. We stay three nights so you can actually live here.',
    detail: 'Breakfast served until noon, on your own terrace.',
    nearby: 'A private boat to Nerano for lunch, 20 minutes across the bay.',
    media: 'hotel-1' as MediaKey,
    imageFirst: true,
  },
  {
    name: 'A lakeside grand hotel, reimagined',
    place: 'Lake Lucerne, Switzerland',
    why: 'A 19th-century hotel where the boats still stop at the front door. Marc has been coming since childhood, and the family who run it still know his order.',
    detail: 'The lake bath — a wooden jetty and a cold swim before breakfast.',
    nearby: 'The Bürgenstock ridge walk, an hour on foot from the door.',
    media: 'hotel-2' as MediaKey,
    imageFirst: false,
  },
  {
    name: 'A restored finca in the Tramuntana',
    place: 'Mallorca, Spain',
    why: 'Twelve rooms, a working olive estate, and an owner who cooks. When we said we wanted to stay for four nights, she asked what we’d like for dinner on the Tuesday.',
    detail: 'Oil pressed in November from the trees you walk past to your room.',
    nearby: 'The coastal path to a cove with no road access.',
    media: 'hotel-3' as MediaKey,
    imageFirst: true,
  },
];

/* -- The founder --------------------------------------------------------- */

export const founder = {
  headline: 'From the peaks of Switzerland to the shores of Miami.',
  body: [
    'Born and raised in Switzerland and based in Miami for more than 25 years, Peaks2Shores founder Marc Haeni has built an international career spanning three decades in travel and hospitality, including leadership roles with some of the world’s leading travel and cruise brands.',
    'His passion for extraordinary destinations, combined with decades of trusted industry relationships, forms the foundation of Peaks2Shores — bringing together vetted and carefully selected local experts and exceptional hospitality partners to create thoughtfully curated luxury journeys.',
  ],
  /** Our story, "Why it exists" (Marc, October 2026). */
  why: {
    headline: 'Inspired by a lifetime of travel. Created to share the extraordinary.',
    body: [
      'Peaks2Shores was born from a simple belief: the most memorable journeys aren’t about how many destinations we visit or places we check off a list. They’re about thoughtfully designed, beautifully paced experiences, exceptional hospitality, authentic discoveries, and the meaningful connections we make along the way.',
      'From iconic destinations to hidden gems, every journey brings together extraordinary places, local expertise, and carefully curated experiences that create lasting memories.',
    ],
  },
  /** Our story, the name: four ideas rather than a route (Marc, October 2026). */
  name: {
    stops: [
      { label: 'The Peaks', media: 'tr-1' as MediaKey },
      { label: 'The Shores', media: 'tr-4' as MediaKey },
      { label: 'The Places', media: 'tr-3' as MediaKey },
      {
        label: 'The Connections',
        img: '/images/home/xp-meet.jpg',
        alt: 'A musician playing a street piano beside the Chapel Bridge in Lucerne, Switzerland',
      },
    ],
    body: [
      'The name Peaks2Shores reflects both a personal journey and a lifelong passion for travel. From the Swiss Alps to the shores of Miami, it represents the places that shaped our beginnings — and the extraordinary destinations we’ve come to know and love along the way.',
      'From majestic mountains and alpine lakes to spectacular coastlines and vibrant cultures, Peaks2Shores celebrates the beauty of discovery and the connections that make every journey memorable.',
    ],
  },
  quote: 'Iconic places. Extraordinary experiences. Lifelong connections.',
};

/* -- The circle ---------------------------------------------------------- */

/* The Journal page's invitation, in the words Marc approved for the homepage
   band (29 Oct): The Circle speaks for Peaks2Shores, not as a letter from him,
   and promises no early access. */
export const circle = {
  headline: 'A World of Inspiration, Delivered.',
  body: 'Discover extraordinary destinations, inspiring travel stories, insider perspectives, and thoughtfully curated journeys. Join The Circle for a little inspiration from the world of Peaks2Shores, delivered to your inbox.',
};

/* -- Journal ------------------------------------------------------------- */

export const journalCategories = [
  'Places we love',
  'Hotels worth staying in',
  'At the table',
  'Behind the journey',
  'Marc’s notes',
  'Travel slowly',
  'People we know',
] as const;

export type JournalEntry = {
  slug: string;
  category: (typeof journalCategories)[number];
  title: string;
  standfirst: string;
  date: string;
  media: MediaKey;
  /**
   * True until the piece is actually written. Draft entries render with a
   * visible "in preparation" marker rather than pretending to be published.
   */
  draft: boolean;
};

export const journal: JournalEntry[] = [
  {
    slug: 'the-engadin-in-autumn',
    category: 'Places we love',
    title: 'The Engadin, and a lake we keep returning to',
    standfirst: 'A high valley in larch-gold light, and why late autumn is the moment to be in it.',
    date: 'Autumn 2026',
    media: 'jn-1',
    draft: true,
  },
  {
    slug: 'the-coast-in-september',
    category: 'Travel slowly',
    title: 'A note on the coast in September',
    standfirst:
      'Why we take the Amalfi coast at the end of the season: softer light, warm water, and the towns back in the hands of the people who live in them.',
    date: 'September',
    media: 'jn-2',
    draft: true,
  },
  {
    slug: 'at-the-table',
    category: 'At the table',
    title: 'The lunch that runs until four',
    standfirst:
      'A farmhouse in the Sorrento hills, mozzarella pulled that hour, and the case for one long meal instead of three short ones.',
    date: 'In preparation',
    media: 'jn-3',
    draft: true,
  },
  {
    slug: 'hotels-worth-the-trip',
    category: 'Hotels worth staying in',
    title: 'What makes a hotel worth the trip',
    standfirst:
      'Not the thread count. The terrace that faces west, the kitchen garden that feeds the restaurant, and breakfast served until noon.',
    date: 'In preparation',
    media: 'jn-4',
    draft: true,
  },
];
