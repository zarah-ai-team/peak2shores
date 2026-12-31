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
    body: 'Intimate luxury group journeys shared with a small circle of fellow travelers — or a Private Journey designed entirely around the way you love to travel.',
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
    line: 'Villas with a strong sense of place, for families and friends.',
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
 * headline in capitals; the page sets it in title case, in an opening made
 * like a journey's (art.css; the user's choice of 22 Dec 2026).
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
  /** "Stellenbosch, South Africa": the caption at its foot. */
  place?: string;
  /** Where its frame crops it (CSS object-position). */
  pos?: string;
};

/**
 * One of a pillar's three cards: a signature experience, by its journey
 * (`title`, a part of the title, where a journey has two under the same
 * pillar); or a card of this page's own, for a moment its journey tells in the
 * itinerary: its title, its photograph and where it leads on the journey's
 * page (`at`, the end of the address: an anchor, before it the day of the
 * journey the moment belongs to).
 */
export type PillarCard =
  | { journey: string; title?: string }
  | { journey: string; title: string; media: MediaKey; at: string };

/**
 * One of the four pillars of every journey (Marc's point 45, 28 Nov 2026),
 * each with its symbol (components/ui/PillarSymbol, by `slug`), Marc's line,
 * one large photograph and three signature experiences from the journeys.
 */
export type Experience = {
  /** The pillar: 'taste', 'connect', 'discover' or 'adventure'. Also its anchor. */
  slug: string;
  title: string;
  /** Marc's line. */
  body: string;
  photo: ExperiencePhoto;
  /**
   * Its three cards. A signature experience's words and photograph are its
   * journey's own (content/index, getSignatureExperiences), so what Marc
   * changes there changes here. The place of a journey that has left or been
   * withdrawn goes to the pillar's next one.
   */
  signature: PillarCard[];
};

/**
 * Taste, Connect (was Meet), Discover and Adventure (was Move), in Marc's
 * order and of equal weight (point 45, 28 Nov 2026). The imagery he asked
 * for: Taste, vineyard dining and wine tastings; Connect, guests with local
 * artisans and winemakers; Discover, Egyptian temples, Italian villages and
 * landmarks; Adventure, safaris, the Alps, Mediterranean sailing and
 * Victoria Falls. The large photographs are from Marc's Drive, but for the
 * cellar of the Parmigiano Reggiano Consortium and the falls of the Palm River
 * Hotel, which the page credits at its foot.
 *
 * Between them the twelve experiences show every journey. They are chosen by
 * their photographs too: real places and people wherever a journey has them.
 */
export const experiences: Experience[] = [
  {
    slug: 'taste',
    title: 'Taste',
    body: 'Savor the soul of each destination through extraordinary flavors, exceptional wines and authentic culinary traditions.',
    photo: {
      src: '/images/drive/italy-parmigiano-reggiano-wheel-tapping.jpg',
      alt: 'An expert tapping a wheel of Parmigiano Reggiano with a small hammer in an aging warehouse, shelves of wheels on both sides',
      place: 'Emilia-Romagna, Italy',
      pos: '36% 10%',
    },
    signature: [
      { journey: 'swiss-elegance' },
      // Marc's title and photograph (his review of 26 December 2026). The
      // Winelands are Day 4 of the journey, in its first stay.
      {
        journey: 'rhythm-of-southern-africa',
        title: 'Savoring the Cape Winelands',
        media: 'dr-south-africa-guests-la-motte-tasting',
        at: '#day-4',
      },
      { journey: 'soul-of-sicily' },
    ],
  },
  {
    slug: 'connect',
    title: 'Connect',
    body: 'Share meaningful moments with remarkable people whose stories, passions and traditions bring each destination to life.',
    photo: {
      src: '/images/drive/croatia-istria-truffle-hunter.jpg',
      alt: 'A truffle hunter bends down to greet a dog in a sunlit wood',
      // No `place`: the page shows him without naming one.
      pos: '40% 34%',
    },
    signature: [
      { journey: 'italy-uncovered' },
      { journey: 'china-reimagined' },
      { journey: 'soul-of-sicily' },
    ],
  },
  {
    slug: 'discover',
    title: 'Discover',
    body: 'Immerse yourself in fascinating cultures, extraordinary heritage, architectural treasures and hidden gems.',
    photo: {
      src: '/images/home/jr-horizon-karnak-temple.jpg',
      alt: 'A traveler in a flowing white dress among the carved columns of the temple at Karnak',
      place: 'Karnak, Egypt',
      pos: '59% 80%',
    },
    signature: [
      { journey: 'soul-of-sicily' },
      { journey: 'swiss-elegance' },
      { journey: 'adriatic-collection' },
    ],
  },
  {
    slug: 'adventure',
    title: 'Adventure',
    body: 'Embrace extraordinary moments in nature, from breathtaking alpine landscapes and secluded coastlines to unforgettable wildlife encounters.',
    photo: {
      // From the Palm River Hotel's own library, its colors a little stronger
      // than on the hotel's page (the user's note of 26 December 2026: "a more
      // colorful picture"), in place of the falls from the air by day.
      src: '/images/hotels/palm-river-hotel-victoria-falls/20-victoria-falls-golden-light.jpg',
      alt: 'Victoria Falls across the gorge in low golden sun, a long curtain of water and rising spray above green bush',
      place: 'Victoria Falls',
      pos: '40% 60%',
    },
    signature: [
      { journey: 'rhythm-of-southern-africa', title: 'Kruger' },
      { journey: 'swiss-elegance', title: 'Top of Europe' },
      { journey: 'dolce-vita-southern-italy' },
    ],
  },
];

/* -- Journeys on the horizon ---------------------------------------------- */

/** A journey in the making: no page, no dates yet. */
export type HorizonJourney = {
  slug: string;
  /** The destination, as the Destinations page names it. */
  place: string;
  /** The journey's name, the Journey Book's or Marc's; none while the journey has no name yet. */
  title?: string;
  /** Its line in the Journey Book, or Marc's own. */
  line: string;
  /**
   * Its photograph: the Journey Book's (public/journey-book/img), one from
   * Marc's Drive (public/images/drive) where he chose it, one of the Journal's
   * (public/images/journal), or a free stock one (public/images/journeys,
   * recorded in credits.json).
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
 * The journeys in the making, in Marc's order (his review of 26 December
 * 2026). One list for every page: "More to come" on /destinations (Ishika's
 * notes of 24 and 28 Nov 2026), "Upcoming Journeys" on /journeys, and the
 * safaris among them on /experiences/safari; each until its journey
 * (`journey`) is in the catalog, as those of the last two are.
 *
 * Andalusia & Morocco, Australia & New Zealand, Southern Italy and China are
 * the Journey Book's ("Our curated collection", pages 21-28), with its own
 * photographs, and Kenya & Tanzania with another. Egypt, Peru, Thailand and
 * India are not in it (the user's list of 26 December 2026): Egypt's, Peru's
 * and Thailand's photographs are Marc's (Peru's is the daytime view he chose,
 * the client's note of 30 December 2026).
 *
 * The names and lines of the first seven are Marc's. Egypt's, Peru's and
 * Thailand's lines are the shorter ones of his earlier notes, word for word
 * (the client's note of 30 December 2026); the others are those of his note
 * of 28 December 2026.
 */
export const horizon: HorizonJourney[] = [
  {
    slug: 'egypt',
    place: 'Egypt',
    title: 'Ancient Splendors & the Magic of the Nile',
    line: 'From Cairo’s legendary pyramids to the magnificent temples of Luxor and the timeless beauty of the Nile.',
    photo: {
      src: '/images/drive/egypt-cairo-pyramid-camel.jpg',
      alt: 'A traveler on a camel with an embroidered saddle before one of the pyramids of Giza, under a blue sky',
      pos: '62% 50%',
    },
  },
  {
    slug: 'andalusia-morocco',
    place: 'Andalusia & Morocco',
    title: 'Andalusian Grace & Moroccan Mystique',
    line: 'From Andalusia’s magnificent Moorish palaces and passionate flamenco traditions to Morocco’s enchanting medinas and majestic Atlas Mountains, discover two beautifully intertwined cultures.',
    photo: {
      src: '/journey-book/img/andalusia.jpg',
      alt: 'A flamenco dancer in red at Plaza de España in Seville',
      pos: '40% 40%',
    },
  },
  {
    slug: 'kenya-tanzania',
    place: 'Kenya & Tanzania',
    title: 'From Savannah to the Indian Ocean',
    line: 'Discover extraordinary wildlife across East Africa’s legendary savannahs, immerse yourself in authentic cultural encounters and unwind along the idyllic Indian Ocean shores.',
    // Not the Journey Book's villa: the Safari page shows that villa a
    // section above this card. Tsavo, Kenya, from Marc's Drive (R073).
    photo: {
      src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
      alt: 'Guests on a wooden lodge deck in Tsavo watching elephants at a waterhole at sunset',
      pos: '58% 62%',
    },
  },
  {
    slug: 'peru',
    place: 'Peru',
    title: 'From the Andes to the Heart of the Inca Empire',
    line: 'Discover Lima’s celebrated culinary heritage, the enchanting Sacred Valley and the mystical wonders of Machu Picchu.',
    photo: {
      src: '/images/drive/peru-machu-picchu-terraces.jpg',
      alt: 'Machu Picchu by day: its stone walls and green terraces below the peak of Huayna Picchu, clouds over the Andes',
      pos: '46% 50%',
    },
  },
  {
    slug: 'australia',
    place: 'Australia & New Zealand',
    title: 'The Down Under & Aotearoa Collective',
    line: 'From Australia’s vibrant cities and spectacular coastlines to New Zealand’s majestic mountains, pristine lakes and celebrated wine regions, discover a world apart.',
    photo: {
      src: '/journey-book/img/sydney.jpg',
      alt: 'Sydney Harbour with the Opera House, the city skyline and the Harbour Bridge',
      pos: '0% 50%',
    },
  },
  {
    slug: 'thailand',
    place: 'Thailand',
    title: 'Golden Temples & Turquoise Shores',
    line: 'From the vibrant energy of Bangkok to the cultural treasures of northern Thailand and idyllic tropical island retreats.',
    photo: {
      src: '/images/drive/thailand-bangkok-wat-arun-sunset.jpg',
      alt: 'Wat Arun, the Temple of Dawn, lit in gold beside the Chao Phraya river in Bangkok at sunset',
      pos: '50% 50%',
    },
  },
  {
    slug: 'india',
    place: 'India',
    title: 'Royal Heritage & Timeless Traditions',
    line: 'Discover magnificent palaces, vibrant bazaars, centuries-old traditions and the extraordinary colors of Rajasthan, where India’s royal heritage comes beautifully to life.',
    photo: {
      src: '/images/journeys/jy-india-taj-mahal-sunrise.jpg',
      alt: 'The Taj Mahal at sunrise, its dome and four minarets mirrored in the long water channel of its gardens',
      // From its top: the sky above the dome keeps the spire whole in a
      // tablet's wider cut and the card's label clear of the minarets.
      pos: '50% 0%',
    },
  },
  // The Rhythm of Southern Africa is no longer in the making: it has its page
  // (rhythm-of-southern-africa) and is booking now (Marc's email of 28 Nov 2026).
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
  /** Our story's headline, in the lines it is set in where there is room for them. */
  headline: ['From the peaks', 'of Switzerland to', 'the shores of Miami.'],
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
  /**
   * Our story, the name: four ideas rather than a route (Marc, October 2026),
   * each the caption of a photograph. The headline is taken from the first
   * sentence under it (the user's note of 26 December 2026).
   */
  name: {
    headline: 'A personal journey and a lifelong passion for travel.',
    ideas: ['The Peaks', 'The Shores', 'The Places', 'The Connections'],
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
