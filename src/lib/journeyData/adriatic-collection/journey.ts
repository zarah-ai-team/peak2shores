import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey } from '@/lib/journeyTypes';

/*
 * The Adriatic Collection, as Marc's review of 3 December 2026 sets it out
 * (in the round of 9 December): 12 days, May 27 to June 7, 2027, with three
 * nights in Venice, two in Rovinj, three in Split and three in Dubrovnik.
 * Every line of copy below is his, word for word (apostrophes set as ’).
 */
export const journey: Journey = {
  slug: 'adriatic-collection',
  n: 'No. 04',
  title: 'The Adriatic Collection',
  eyebrow: 'Italy ● Croatia',
  lead: 'Venice to Dubrovnik',
  blurb:
    'From the timeless elegance of Venice and the picturesque coastal towns of Istria to the sun-kissed islands of the Dalmatian Coast and the magnificent walled city of Dubrovnik, discover the rich heritage, authentic flavors and captivating beauty of the Adriatic.',
  country: 'Italy & Croatia',
  mainCountry: 'Croatia',
  // "More journeys to discover", the three the client's copy document names
  // for this journey, in its order (5 December 2026, part 12). It adds
  // "Marc: The Soul of Sicily is another option"; the row shows three.
  moreJourneys: ['swiss-elegance', 'italy-uncovered', 'dolce-vita-southern-italy'],
  // The place whose own photographs this page shows, its credit exactly as
  // the client gave it (Ishika's email of 13 December 2026): the Panorama
  // Restaurant & Bar's, in the overview's collage and in Signature
  // Experiences. The Dubrovnik Cable Car's press picture (Chapter Four)
  // carries none: its press corner asks for no credit and the client gave
  // no line for it.
  photoCredits: ['Nautika d.o.o., Panorama Restaurant & Bar, Dubrovnik'],
  region: 'Venice to Dubrovnik',
  coords: [15.97, 43.51],
  /*
   * The hero's timeline shows the four overnight destinations only (his
   * paragraph 1582); Motovun, Krka National Park, Šolta, the Pakleni Islands,
   * Hvar and Ston are on the map and in the itinerary (`timeline: false`).
   * By road throughout, except the water taxi from the hotel to Piazzale Roma
   * and the speedboat day from Split (paragraphs 1640-1641). The shape points
   * keep the roads on land and along the coast, and the boats on the water.
   * Two shape points carry a town's name ("Rovinj", "Split"), by which a stay
   * there ("Rovinj / Istria") can be matched to its country; no page needs
   * that at present.
   */
  route: [
    { name: 'Venice', coords: [12.333, 45.445] },
    // By water taxi from the hotel's pier along the lagoon, down the
    // Cannaregio Canal and the Grand Canal to Piazzale Roma, then by road;
    // the water taxi is marked with a boat, as it is too short to see at the
    // map's scale.
    { name: 'via', coords: [12.3214, 45.4457], via: true, by: 'boat', mark: true },
    { name: 'via', coords: [12.3262, 45.4428], via: true, by: 'boat' },
    { name: 'via', coords: [12.3236, 45.4412], via: true, by: 'boat' },
    { name: 'via', coords: [12.319, 45.438], via: true, by: 'boat' },
    { name: 'via', coords: [12.265, 45.468], via: true },
    { name: 'via', coords: [12.45, 45.6], via: true },
    { name: 'via', coords: [12.8, 45.73], via: true },
    { name: 'via', coords: [13.15, 45.82], via: true },
    { name: 'via', coords: [13.5, 45.835], via: true },
    { name: 'via', coords: [13.66, 45.778], via: true },
    { name: 'via', coords: [13.78, 45.7], via: true },
    { name: 'via', coords: [13.85, 45.605], via: true },
    { name: 'via', coords: [13.775, 45.52], via: true },
    { name: 'via', coords: [13.68, 45.44], via: true },
    { name: 'via', coords: [13.75, 45.27], via: true },
    { name: 'via', coords: [13.83, 45.15], via: true },
    { name: 'Rovinj', coords: [13.73, 45.103], via: true },
    { name: 'Rovinj / Istria', coords: [13.638, 45.081] },
    // Day 5: the countryside and Motovun, back to Rovinj.
    { name: 'via', coords: [13.71, 45.096], via: true },
    { name: 'via', coords: [13.82, 45.13], via: true },
    { name: 'via', coords: [13.79, 45.24], via: true },
    { name: 'Motovun', coords: [13.828, 45.336], timeline: false },
    { name: 'via', coords: [13.8, 45.245], via: true },
    { name: 'via', coords: [13.835, 45.125], via: true },
    { name: 'via', coords: [13.7, 45.092], via: true },
    { name: 'Rovinj / Istria', coords: [13.638, 45.081] },
    // Day 6: through the Učka tunnel to Rijeka, then down the coast to Split.
    { name: 'via', coords: [13.74, 45.11], via: true },
    { name: 'via', coords: [13.84, 45.12], via: true },
    { name: 'via', coords: [13.94, 45.235], via: true },
    { name: 'via', coords: [14.16, 45.31], via: true },
    { name: 'via', coords: [14.33, 45.355], via: true },
    { name: 'via', coords: [14.47, 45.35], via: true },
    { name: 'via', coords: [14.56, 45.315], via: true },
    { name: 'via', coords: [14.72, 45.19], via: true },
    { name: 'via', coords: [14.82, 45.125], via: true },
    { name: 'via', coords: [14.925, 44.985], via: true },
    { name: 'via', coords: [14.945, 44.82], via: true },
    { name: 'via', coords: [14.965, 44.66], via: true },
    { name: 'via', coords: [15.1, 44.525], via: true },
    { name: 'via', coords: [15.3, 44.405], via: true },
    { name: 'via', coords: [15.455, 44.3], via: true },
    { name: 'via', coords: [15.525, 44.235], via: true },
    { name: 'via', coords: [15.38, 44.17], via: true },
    { name: 'via', coords: [15.27, 44.105], via: true },
    { name: 'via', coords: [15.35, 44.05], via: true },
    { name: 'via', coords: [15.45, 43.955], via: true },
    { name: 'via', coords: [15.55, 43.89], via: true },
    { name: 'via', coords: [15.685, 43.835], via: true },
    { name: 'via', coords: [15.9, 43.745], via: true },
    { name: 'via', coords: [15.97, 43.67], via: true },
    { name: 'via', coords: [15.95, 43.6], via: true },
    { name: 'via', coords: [16.03, 43.54], via: true },
    { name: 'via', coords: [16.23, 43.535], via: true },
    { name: 'via', coords: [16.38, 43.56], via: true },
    { name: 'Split', coords: [16.475, 43.537], via: true },
    { name: 'Split / Dalmatian Coast', coords: [16.44, 43.508] },
    // Day 7: Krka National Park, back to Split.
    { name: 'via', coords: [16.39, 43.567], via: true },
    { name: 'via', coords: [16.2, 43.6], via: true },
    { name: 'via', coords: [16.02, 43.73], via: true },
    { name: 'Krka National Park', coords: [15.964, 43.805], timeline: false },
    { name: 'via', coords: [16.03, 43.725], via: true },
    { name: 'via', coords: [16.21, 43.595], via: true },
    { name: 'via', coords: [16.4, 43.565], via: true },
    { name: 'Split / Dalmatian Coast', coords: [16.44, 43.508] },
    // Day 8: by speedboat to Šolta, round its western end to the Pakleni
    // Islands and Hvar, and back to Split through the Splitska vrata strait.
    { name: 'via', coords: [16.39, 43.46], via: true },
    { name: 'via', coords: [16.27, 43.44], via: true },
    { name: 'Šolta', coords: [16.207, 43.398], by: 'boat', timeline: false },
    { name: 'via', coords: [16.165, 43.385], via: true },
    { name: 'via', coords: [16.2, 43.33], via: true },
    { name: 'via', coords: [16.31, 43.215], via: true },
    { name: 'via', coords: [16.35, 43.168], via: true },
    { name: 'Pakleni Islands', coords: [16.395, 43.163], by: 'boat', timeline: false },
    { name: 'Hvar', coords: [16.441, 43.172], by: 'boat', timeline: false },
    { name: 'via', coords: [16.4, 43.172], via: true },
    { name: 'via', coords: [16.345, 43.19], via: true },
    { name: 'via', coords: [16.36, 43.27], via: true },
    { name: 'via', coords: [16.4, 43.355], via: true },
    { name: 'via', coords: [16.43, 43.44], via: true },
    { name: 'Split / Dalmatian Coast', coords: [16.44, 43.508], by: 'boat' },
    // Day 9: down the coast road, over the Pelješac bridge to Ston, and on
    // to Dubrovnik.
    { name: 'via', coords: [16.52, 43.515], via: true },
    { name: 'via', coords: [16.62, 43.48], via: true },
    { name: 'via', coords: [16.7, 43.452], via: true },
    { name: 'via', coords: [16.84, 43.405], via: true },
    { name: 'via', coords: [16.945, 43.378], via: true },
    { name: 'via', coords: [17.03, 43.305], via: true },
    { name: 'via', coords: [17.1, 43.25], via: true },
    { name: 'via', coords: [17.2, 43.18], via: true },
    { name: 'via', coords: [17.295, 43.145], via: true },
    { name: 'via', coords: [17.36, 43.11], via: true },
    { name: 'via', coords: [17.445, 43.06], via: true },
    { name: 'via', coords: [17.53, 43.025], via: true },
    { name: 'via', coords: [17.54, 42.955], via: true },
    { name: 'via', coords: [17.535, 42.927], via: true },
    { name: 'via', coords: [17.56, 42.895], via: true },
    { name: 'via', coords: [17.63, 42.865], via: true },
    { name: 'Ston', coords: [17.697, 42.836], timeline: false, step: 'next' },
    { name: 'via', coords: [17.76, 42.835], via: true },
    { name: 'via', coords: [17.89, 42.795], via: true },
    { name: 'via', coords: [17.99, 42.72], via: true },
    { name: 'via', coords: [18.075, 42.676], via: true },
    { name: 'Dubrovnik', coords: [18.108, 42.641] },
  ],
  /* The card's Itinerary by region, not by every stop (Marc's review of
     December 2026: Hvar has its place on the journey's own page). */
  cardRoute: [{ stops: ['Venice', 'Rovinj / Istria', 'Split / Dalmatian Coast', 'Dubrovnik'] }],
  cardCountries: [
    { country: 'Italy', places: ['Venice'] },
    { country: 'Croatia', places: ['Rovinj / Istria', 'Split / Dalmatian Coast', 'Dubrovnik'] },
  ],
  days: 12,
  departure: 'May 2027',
  departureWindow: 'May 27 – June 7, 2027',
  departureISO: '2027-05-27',
  departureMonths: ['2027-05'],
  departures: [{ start: '2027-05-27', end: '2027-06-07' }],
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Coast & Islands', 'Culture', 'Food & Wine'],
  tags: ['Coast & Islands', 'Culture'],
  listMedia: 'ac-list',
  cardMedia: 'ac-card',
  heroMedia: 'ac-hero',
  featured: true,
  seo: {
    title: 'The Adriatic Collection: Venice to Dubrovnik',
    description:
      'A 12-day small luxury group journey from Venice to Dubrovnik through Istria and the Dalmatian Coast, for 10–18 guests.',
  },
  flyer: {
    included: experience,
    /* The journey's one tagline, under the title in the hero: the same line
       as on its card and in the Journey Book (`book.tagline` in card.ts;
       Marc's answer in Ishika's list of 12 December 2026). The hero shows
       no "Venice to Dubrovnik". */
    tagline: 'Timeless cities, hidden coves and the magic of the Adriatic.',
    introTitle: 'Timeless Cities, Hidden Coves & the Magic of the Adriatic',
    intro: [
      'Discover the extraordinary beauty and rich cultural heritage of the Adriatic, where centuries-old maritime traditions, picturesque coastal towns, enchanting islands and authentic Mediterranean flavors come together.',
      'From the timeless romance of Venice and the truffle-rich countryside of Istria to the crystalline waters of the Dalmatian Coast and the magnificent medieval walls of Dubrovnik, experience a region where history, culture and the art of living well are beautifully intertwined.',
      'Meet passionate local artisans and producers, savor exceptional regional cuisine and wines, discover secluded island landscapes and embrace the relaxed elegance of Adriatic coastal living.',
      'Complemented by four exceptional luxury stays and thoughtfully incorporated leisure time, this journey invites you to discover the Adriatic beyond the ordinary.',
    ],
    /* The four themes the client's copy document names for the collage
       (5 December 2026, part 2; Marc's paragraph 1604), in its order:
       Venetian traditions (a spritz and cicchetti above the Grand Canal),
       Istrian gastronomy (the truffle hunter and his dog), Adriatic islands
       (a yacht off Hvar) and coastal living (a table for two above the sea
       on the terrace of the Panorama Restaurant in Dubrovnik: the
       restaurant's own picture, whose credit is in `photoCredits`). The
       first fills the large frame on the left; the fourth is the wide, low
       frame, which the table and the sea fill with nothing tall cut. The
       truffle hunter is Signature Experience 02 as well: it is the one
       picture of Istrian gastronomy on file. */
    introPhotos: [
      'dr-italy-venice-spritz-grand-canal',
      'dr-croatia-istria-truffle-hunter',
      'dep-adriatic',
      'dr-croatia-dubrovnik-panorama-table-for-two',
    ],
    marcNote: {
      quote: [
        'What I particularly love about the Adriatic is its extraordinary diversity. Within one journey, we can experience the timeless romance of Venice, discover the wonderful culinary traditions of Istria, explore the enchanting islands of the Dalmatian Coast and immerse ourselves in centuries of history.',
        'Yet, equally special are those quieter moments — a wonderful meal overlooking the sea, a glass of local wine or simply taking the time to embrace the relaxed Mediterranean way of life.',
      ],
    },
    highlights: [
      'Discover Venice beyond the ordinary, from its enchanting canals and historic palazzi to authentic Venetian traditions and centuries-old gondola craftsmanship.',
      'Explore the picturesque coastal town of Rovinj and Istria’s enchanting countryside, medieval hilltop villages, celebrated wines and extraordinary truffle traditions.',
      'Discover the historic treasures of the Dalmatian Coast, including the remarkable waterfalls of Krka National Park and Split’s magnificent Diocletian’s Palace.',
      'Experience the magic of the Adriatic islands on a private speedboat adventure to Šolta, the Pakleni Islands and Hvar.',
      'Discover the maritime and culinary traditions of Ston, renowned for its historic salt pans and exceptional oysters.',
      'Immerse yourself in the timeless beauty of Dubrovnik, from its magnificent medieval walls to spectacular panoramic views over the Adriatic.',
    ],
    /* His four, with the pictures he links (paragraphs 1622-1630). The
       pillars are ours, one each; he did not name them. The fourth showed
       the picture of the Panorama Restaurant's terrace from his Drive
       (paragraph 1630; 'ac-dubrovnik', the Journey Book's copy of it); it
       now shows the restaurant's own picture of that terrace (the client's
       library of 13 December 2026), whose credit is in `photoCredits`.
       `intro`: the section's opening line (Marc's answer in Ishika's list
       of 12 December 2026). */
    signature: {
      intro: 'Extraordinary moments, thoughtfully selected to capture the spirit of the Adriatic.',
      items: [
        {
          title: 'Behind the Scenes of Venetian Gondola Craftsmanship',
          text: 'Step inside a traditional Venetian gondola boatyard and meet the artisans preserving one of Venice’s most iconic centuries-old traditions. Experience the magic of the city’s waterways aboard a gondola before savoring the authentic flavors of Venice.',
          media: 'dr-italy-venice-gondola-craftsman',
          pillar: 'connect',
        },
        {
          title: 'In Search of Istria’s Culinary Treasures',
          text: 'Join a local truffle hunter and his dog in search of Istria’s prized culinary treasures. Continue your discoveries over a memorable countryside lunch, complemented by the region’s picturesque landscapes, medieval villages and exceptional wines.',
          media: 'dr-croatia-istria-truffle-hunter',
          pillar: 'taste',
        },
        {
          title: 'Island Hopping Through the Turquoise Waters of the Adriatic',
          text: 'Set out aboard private speedboats to discover the enchanting islands of the Dalmatian Coast. Experience Šolta’s traditional olive oil heritage, enjoy lunch amid the beautiful Pakleni Islands and explore the timeless charm of Hvar at your own pace.',
          media: 'dr-croatia-hvar-town-aerial',
          pillar: 'adventure',
        },
        {
          title: 'Above the Rooftops of Dubrovnik — A Toast to the Adriatic',
          text: 'Discover the timeless beauty of Dubrovnik, wandering through its UNESCO-listed Old Town and along its legendary medieval walls before ascending Mount Srđ by cable car. Raise a glass overlooking the terracotta rooftops, the shimmering Adriatic and the islands beyond — a memorable moment to celebrate our journey along this extraordinary coastline.',
          media: 'dr-croatia-dubrovnik-panorama-terrace-parasols',
          pillar: 'discover',
        },
      ],
    },
    /*
     * Four chapters, one for each overnight destination (paragraphs
     * 1643-1738), headed as on every journey (ruling R25): "Chapter One –
     * Venice", his chapter title as the capitals line under it, his
     * introduction, and the picture he links for the chapter, large (ruling
     * R28; it is the stay's photograph too). The
     * stay's own line is his nights and featured hotel, worded as his Sicily
     * review words them ("2 nights at Grand Hotel et des Palmes"). Each day
     * keeps his date line under its title, names its night's hotel, which
     * opens the hotel's pop-up, and lists his meals in the site's one style
     * (ruling R26); the optional experiences of Days 3 and 11 are in the
     * day's line for them.
     */
    parts: [
      {
        title: 'Chapter One – Venice',
        subtitle: 'Timeless Romance, Venetian Traditions & the Art of Living Well',
        intro:
          'Discover Venice beyond its iconic landmarks and immerse yourself in the authentic traditions, enchanting waterways and timeless elegance of one of the world’s most extraordinary cities. Our three-night stay allows us to discover Venice at a more relaxed pace, combining memorable experiences with the luxury of time.',
        // His picture (paragraph 1645), 1024 px: shown at about 520 px (ruling R15).
        photos: ['dr-italy-venice-gondola-craftsman'],
        stays: [
          {
            place: 'Venice',
            nights: 3,
            tagline: '3 nights at NH Collection Venezia Grand Hotel Palazzo dei Dogi',
            media: 'dr-italy-venice-gondola-craftsman',
            doing: [],
            days: [
              {
                n: 1,
                title: 'Benvenuti a Venezia!',
                subtitle: 'Thursday, May 27, 2027',
                text: 'Arrive in Venice and begin your journey in true Venetian style as you travel by private water taxi to our beautiful historic palazzo hotel in the charming Cannaregio district.\n\nTake time to settle in, relax and begin discovering the enchanting surroundings at your own pace.\n\nThis evening, join your fellow travelers for a wonderful welcome dinner celebrating the authentic flavors and culinary traditions of Venice.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Dinner',
              },
              {
                n: 2,
                title: 'Venice Beyond the Ordinary',
                subtitle: 'Friday, May 28, 2027',
                text: 'Discover the fascinating world of traditional Venetian gondola craftsmanship during a private visit to a historic gondola boatyard, where skilled artisans continue to preserve this centuries-old tradition.\n\nExperience the magic of Venice’s waterways aboard a gondola, complemented by a delightful lunch.\n\nLater in the day, explore Venice’s historic treasures and hidden corners with our local guide before embracing the authentic Venetian tradition of enjoying a spritz and cicchetti in traditional neighborhood bacari.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Breakfast, Lunch & Venetian Aperitifs and Cicchetti',
              },
              {
                n: 3,
                title: 'Design Your Day in Venice',
                subtitle: 'Saturday, May 29, 2027',
                text: 'Today is yours to experience Venice at your own pace.\n\nExplore its enchanting neighborhoods, discover extraordinary art and architecture, linger over lunch in a picturesque piazza or simply enjoy the relaxed elegance of our historic hotel and its beautiful surroundings.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Breakfast',
                optional:
                  'For those wishing to explore further, optional experiences include discovering the colorful islands of Murano and Burano or immersing yourself in the traditional art of Venetian Carnival mask-making.',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Two – Rovinj & Istria',
        subtitle: 'Adriatic Coastal Charm, Medieval Villages & Extraordinary Culinary Traditions',
        intro:
          'Discover a different side of the Adriatic, where picturesque coastal towns meet rolling countryside, medieval hilltop villages and a remarkable culinary heritage. Istria’s authentic traditions, celebrated wines and exceptional local produce provide the perfect introduction to Croatia.',
        photos: ['dr-croatia-rovinj-old-town-harbour'],
        stays: [
          {
            place: 'Rovinj / Istria',
            nights: 2,
            tagline: '2 nights at Grand Park Hotel Rovinj',
            media: 'dr-croatia-rovinj-old-town-harbour',
            doing: [],
            days: [
              {
                n: 4,
                title: 'From Venetian Romance to Istrian Coastal Elegance',
                subtitle: 'Sunday, May 30, 2027',
                text: 'Following breakfast, bid farewell to Venice as we travel by private water taxi to Piazzale Roma before continuing by road to Croatia’s beautiful Istrian Peninsula.\n\nArrive in the picturesque coastal town of Rovinj and settle into our exceptional waterfront hotel, overlooking the Adriatic and the historic Old Town.\n\nEnjoy a welcome drink and light refreshments before taking time to appreciate our beautiful surroundings.\n\nThis evening, enjoy a wonderful dinner at our hotel.',
                overnight: 'Grand Park Hotel Rovinj',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 5,
                title: 'Discovering the Culinary Soul of Istria',
                subtitle: 'Monday, May 31, 2027',
                text: 'Discover the charming cobblestone streets and historic character of Rovinj with our local guide before venturing into Istria’s picturesque countryside.\n\nJoin a local truffle hunter and his dog in search of one of the region’s most prized culinary treasures, followed by an authentic countryside lunch.\n\nContinue to the enchanting medieval hilltop village of Motovun and discover the region’s celebrated winemaking traditions during a tasting of exceptional Istrian wines.',
                overnight: 'Grand Park Hotel Rovinj',
                meals: 'Breakfast, Lunch & Wine Tasting',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Three – Split & the Dalmatian Coast',
        subtitle: 'Ancient Civilizations, Natural Wonders & Adriatic Island Magic',
        intro:
          'Immerse yourself in the extraordinary diversity of the Dalmatian Coast, where Roman history, spectacular waterfalls, picturesque islands and crystalline waters come together. From authentic local flavors to unforgettable discoveries by private speedboat, this chapter celebrates the natural and cultural beauty of Croatia.',
        photos: ['dr-croatia-split-old-town-aerial'],
        stays: [
          {
            place: 'Split / Dalmatian Coast',
            nights: 3,
            tagline: '3 nights at Hotel Ambasador Split',
            media: 'dr-croatia-split-old-town-aerial',
            doing: [],
            days: [
              {
                n: 6,
                title: 'Along the Spectacular Dalmatian Coast',
                subtitle: 'Tuesday, June 1, 2027',
                text: 'Following breakfast, journey south from Istria toward the beautiful Dalmatian Coast.\n\nAlong the way, discover some of the region’s historic coastal cities with our local guide and enjoy lunch showcasing regional culinary traditions.\n\nContinue to Split and settle into our stylish waterfront hotel, where a welcome drink awaits overlooking the beautiful Adriatic.\n\nThis evening, enjoy dinner together in Split.',
                overnight: 'Hotel Ambasador Split',
                meals: 'Breakfast, Lunch & Dinner',
              },
              {
                n: 7,
                title: 'Natural Wonders & the Legacy of Ancient Rome',
                subtitle: 'Wednesday, June 2, 2027',
                text: 'Discover the extraordinary natural beauty of Krka National Park, renowned for its spectacular waterfalls, lush landscapes and enchanting waterways.\n\nEnjoy an exceptional four-course lunch complemented by carefully paired local wines before returning to Split.\n\nStep back in time as our local guide introduces us to the remarkable history of Diocletian’s Palace, including its fascinating ancient cellars and the historic streets that have evolved within the former Roman imperial residence.',
                overnight: 'Hotel Ambasador Split',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 8,
                title: 'The Magic of the Adriatic — Šolta, the Pakleni Islands & Hvar',
                subtitle: 'Thursday, June 3, 2027',
                text: 'Embark on a memorable private speedboat adventure across the crystalline waters of the Adriatic.\n\nDiscover the island of Šolta and its traditional olive oil heritage during an authentic tasting experience before continuing to the enchanting Pakleni Islands for lunch amid beautiful Mediterranean surroundings.\n\nExplore the historic charm and relaxed island lifestyle of Hvar, with time to discover its picturesque streets, waterfront cafés and beautiful harbor at your own pace.\n\nReturn to Split following an unforgettable day on the Adriatic.',
                overnight: 'Hotel Ambasador Split',
                meals: 'Breakfast & Lunch',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Four – Dubrovnik',
        subtitle: 'Maritime Heritage, Timeless Beauty & the Jewel of the Adriatic',
        intro:
          'Conclude our Adriatic discoveries in one of the Mediterranean’s most captivating destinations. From the maritime traditions and celebrated oysters of Ston to Dubrovnik’s magnificent medieval walls, spectacular coastal views and elegant seaside hospitality, this final chapter provides a memorable conclusion to our journey.',
        // The Dubrovnik Cable Car's own press picture of the cabin above the
        // Old Town and Lokrum (the client's library of 13 December 2026; it
        // asks for no credit), in place of the rooftops from his Drive, which
        // stay the stay's photograph (no page draws it at present).
        photos: ['dr-croatia-dubrovnik-cable-car-old-town-lokrum'],
        stays: [
          {
            place: 'Dubrovnik',
            nights: 3,
            tagline: '3 nights at Hotel Excelsior Dubrovnik',
            media: 'dr-croatia-dubrovnik-rooftops',
            doing: [],
            days: [
              {
                n: 9,
                title: 'Maritime Traditions & the Flavors of Ston',
                subtitle: 'Friday, June 4, 2027',
                text: 'Journey south along the Dalmatian Coast toward Dubrovnik, stopping in the historic town of Ston, renowned for its remarkable defensive walls, traditional salt production and exceptional oysters.\n\nDiscover the town’s fascinating heritage with our local guide, including a visit to its historic salt pans, before enjoying an authentic oyster lunch celebrating the region’s maritime culinary traditions.\n\nContinue to Dubrovnik and settle into our exceptional seafront hotel, overlooking the Adriatic and the magnificent historic Old Town.\n\nEnjoy a welcome drink and the remainder of the day at leisure.',
                overnight: 'Hotel Excelsior Dubrovnik',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 10,
                title: 'The Timeless Jewel of the Adriatic',
                subtitle: 'Saturday, June 5, 2027',
                text: 'Discover the extraordinary beauty and fascinating history of Dubrovnik’s UNESCO-listed Old Town with our local guide.\n\nExplore its legendary medieval city walls and beautifully preserved historic streets before taking the cable car to Mount Srđ, where spectacular panoramic views await.\n\nRaise a glass overlooking Dubrovnik and the Adriatic, complemented by delicious light refreshments, and enjoy lunch featuring local flavors.',
                overnight: 'Hotel Excelsior Dubrovnik',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 11,
                title: 'Design Your Day in Dubrovnik',
                subtitle: 'Sunday, June 6, 2027',
                text: 'Enjoy a full day at leisure to experience Dubrovnik at your own pace.\n\nRelax at our beautiful waterfront hotel, explore the enchanting streets of the Old Town, discover charming local boutiques or simply linger over a leisurely Mediterranean lunch overlooking the Adriatic.\n\nThis evening, come together for a memorable farewell dinner within Dubrovnik’s historic Old Town, celebrating the wonderful discoveries and friendships made throughout our Adriatic journey.',
                overnight: 'Hotel Excelsior Dubrovnik',
                meals: 'Breakfast & Dinner',
                optional:
                  'For those wishing to explore further, optional experiences include sea kayaking, a traditional cooking experience in the Konavle Valley or a private speedboat excursion to the beautiful Elaphiti Islands.',
              },
              {
                n: 12,
                title: 'Farewell to the Adriatic',
                subtitle: 'Monday, June 7, 2027',
                text: 'Following breakfast, bid farewell to Dubrovnik and the beautiful Adriatic as your journey comes to an end.\n\nTransfer to Dubrovnik Airport for your onward travels, taking with you wonderful memories of the extraordinary destinations, authentic encounters and unforgettable experiences shared along the way.',
                meals: 'Breakfast',
              },
            ],
          },
        ],
      },
    ],
    /* `label`: each card's place line as he writes it, the place with its
       country (paragraphs 1750, 1753, 1756 and 1759). */
    hotels: [
      {
        place: 'Venice',
        name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
        label: 'Venice, Italy',
      },
      {
        place: 'Rovinj',
        name: 'Grand Park Hotel Rovinj',
        credit: 'Photo: Maistra Hospitality Group',
        label: 'Rovinj, Croatia',
      },
      { place: 'Split', name: 'Hotel Ambasador Split', label: 'Split, Croatia' },
      { place: 'Dubrovnik', name: 'Hotel Excelsior Dubrovnik', label: 'Dubrovnik, Croatia' },
    ],
    /* His points 01 to 03 for this journey (paragraphs 1782-1787). Points
       04 to 06 are the standard wording of every journey, Swiss Elegance's
       (standard text S3 of the client's copy document; Ishika's list of
       12 December 2026); the three shared titles and the closing quote are
       the constants every journey shows. `intro`: an opening line on every
       journey (the same list); its words here are the document's own
       suggestion for this journey, which Marc approved on 8 December 2026
       (the client's list of 21 December 2026). */
    difference: {
      intro: 'A more personal, thoughtfully paced and immersive way to experience the Adriatic.',
      items: [
        {
          title: 'The Adriatic Beyond the Expected',
          icon: 'compass',
          text: 'From the iconic beauty of Venice and Dubrovnik to Istria’s picturesque countryside, traditional villages and enchanting Adriatic islands, discover a region that extends far beyond its celebrated landmarks.',
        },
        {
          title: 'A Celebration of Mediterranean Flavors & Traditions',
          icon: 'taste',
          text: 'Discover the Adriatic through its people, culinary heritage and authentic traditions — from Venetian gondola artisans and Istrian truffle hunters to local winemakers, olive oil producers and the celebrated oyster traditions of Ston.',
        },
        {
          title: 'Exceptional Waterfront Stays',
          icon: 'stay',
          text: 'Experience four distinctive luxury properties, each thoughtfully selected for its character, exceptional hospitality and privileged location, from a historic Venetian palazzo to some of Croatia’s most beautiful waterfront retreats.',
        },
      ],
      shared: {
        time: 'Thoughtfully paced days balance inspiring discoveries with meaningful leisure time, allowing you to enjoy our exceptional hotels and explore independently.',
        connections:
          'Meaningful local encounters, expert guides, distinctive culinary experiences and carefully curated moments bring you closer to the spirit of each destination.',
        groups:
          'With just 10–18 guests and a dedicated Peaks2Shores Journey Director accompanying the group throughout, enjoy a more intimate, personal and enriching travel experience.',
      },
    },
  },
};
