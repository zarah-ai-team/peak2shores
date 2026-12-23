import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey } from '@/lib/journeyTypes';
import { monthsLine, monthsOf, rangeOf, rangesLine, sicilyDepartures } from './dates';

/*
 * The Soul of Sicily, from Marc's brief of 27 November 2026 (his email, with
 * the Liberty Sicily itinerary of 22-29 May 2027), in the words of his review
 * of 4 December 2026 (the round of 9 December): two departures in 2027, May
 * 22-29 and October 16-23 (entered in rates.ts, the one place for them),
 * coordinated with La Dolce Vita in Southern Italy.
 * No rate yet. The day by day, the highlights, the founder's note and the
 * Southern Italy section are his wording.
 */
export const journey: Journey = {
  slug: 'soul-of-sicily',
  n: 'No. 06',
  title: 'The Soul of Sicily',
  eyebrow: 'Palermo, Cefalù, Agrigento & Taormina',
  lead: 'From Palermo to Taormina',
  blurb:
    'Ancient wonders, timeless traditions and Mediterranean beauty, from the aristocratic palaces of Palermo to the volcanic slopes of Mount Etna.',
  country: 'Italy',
  mainCountry: 'Italy',
  // "More journeys to discover", as the client's copy document of 5 December
  // 2026 names them (part 12). La Dolce Vita is not among them: it has its
  // own section higher up this page.
  moreJourneys: ['swiss-elegance', 'italy-uncovered', 'adriatic-collection'],
  region: 'Palermo to Taormina',
  coords: [14.2, 37.6],
  /* The hero's timeline shows Marc's four places (Palermo, Cefalù along the
     way, Agrigento / Valley of the Temples, Taormina); Monreale and Mount
     Etna, the evening in Monreale and the day on Etna, are on the map only
     (`timeline: false`). The shape points (`via`) keep the drives on the
     roads: along the coast past Termini Imerese, down the A19 and the SS640
     to Agrigento, back up to Caltanissetta and across to Catania, then up the
     coast to the boat near Taormina. */
  route: [
    { name: 'Palermo', coords: [13.361, 38.116] },
    { name: 'Monreale', coords: [13.292, 38.082], timeline: false },
    { name: 'Palermo', coords: [13.361, 38.116] },
    { name: 'via', coords: [13.52, 38.075], via: true },
    { name: 'via', coords: [13.7, 37.975], via: true },
    { name: 'via', coords: [13.86, 37.988], via: true },
    { name: 'Cefalù', coords: [14.022, 38.039] },
    { name: 'via', coords: [13.86, 37.988], via: true },
    { name: 'via', coords: [13.8, 37.96], via: true },
    { name: 'via', coords: [13.905, 37.855], via: true },
    { name: 'via', coords: [14.03, 37.68], via: true },
    { name: 'via', coords: [14.07, 37.52], via: true },
    { name: 'via', coords: [13.87, 37.43], via: true },
    { name: 'Agrigento / Valley of the Temples', coords: [13.585, 37.291] },
    { name: 'via', coords: [13.87, 37.43], via: true },
    { name: 'via', coords: [14.07, 37.52], via: true },
    { name: 'via', coords: [14.28, 37.555], via: true },
    { name: 'via', coords: [14.69, 37.57], via: true },
    { name: 'via', coords: [15.04, 37.49], via: true },
    { name: 'via', coords: [15.15, 37.62], via: true },
    { name: 'via', coords: [15.21, 37.79], via: true },
    // Day 5: the drive ends at the water at Giardini Naxos, below Taormina;
    // the caicco follows the coast round Capo Taormina, past Isola Bella and
    // Capo Sant'Andrea, to the bay of Mazzarò (marked with a boat, as so
    // close to Taormina it hides under its marker), and the road climbs to
    // the hotel.
    { name: 'via', coords: [15.272, 37.823], via: true },
    { name: 'via', coords: [15.302, 37.843], via: true, by: 'boat' },
    { name: 'via', coords: [15.3035, 37.8505], via: true, by: 'boat', mark: true },
    { name: 'via', coords: [15.3075, 37.8555], via: true, by: 'boat' },
    { name: 'via', coords: [15.2985, 37.8605], via: true, by: 'boat' },
    { name: 'Taormina', coords: [15.287, 37.852] },
    { name: 'Mount Etna', coords: [14.995, 37.751], timeline: false },
    { name: 'Taormina', coords: [15.287, 37.852] },
  ],
  /* The card's Itinerary and its line about combining journeys, in Marc's
     words (his review of December 2026); the card sets the partner
     journey's name, a link to its page, between `before` and `after`. */
  cardRoute: [{ stops: ['Palermo', 'Cefalù', 'Agrigento / Valley of the Temples', 'Taormina'] }],
  cardCombine: {
    before: 'Available as a standalone journey or in combination with ',
    slug: 'dolce-vita-southern-italy',
    after: ', with or without our optional Rome extension.',
  },
  days: 8,
  /* The dates are entered once, as the departures of its Dates & Prices
     (rates.ts), and read from there (dates.ts): "May & October 2027", "May
     22 – 29 or October 16 – 23, 2027", the months and the departures. */
  departure: monthsLine(sicilyDepartures),
  departureWindow: rangesLine(sicilyDepartures, true),
  departureISO: sicilyDepartures[0].start,
  departureMonths: monthsOf(sicilyDepartures),
  departures: sicilyDepartures,
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Culture', 'Food & Wine', 'Coast & Islands'],
  tags: ['Culture', 'Food & Wine'],
  listMedia: 'sc-list',
  cardMedia: 'sc-card',
  // Marc's new hero (his review, paragraph 2370): Taormina's Greek theatre
  // above the coast, Mount Etna beyond.
  heroMedia: 'dr-italy-taormina-panorama-aerial',
  featured: true,
  seo: {
    title: 'The Soul of Sicily',
    description:
      '8 days in Sicily for 10–18 guests: Palermo, Monreale after hours, Cefalù, the Valley of the Temples in the golden light, Taormina and Mount Etna.',
  },
  flyer: {
    included: experience,
    tagline: 'A Timeless Mediterranean Love Affair',
    introTitle: 'A Timeless Mediterranean Love Affair',
    intro: [
      'Discover the extraordinary soul of Sicily, an island where ancient civilizations, aristocratic heritage, authentic culinary traditions and the timeless beauty of the Mediterranean come together.',
      'From the magnificent palaces and vibrant markets of Palermo to the enchanting shores of Cefalù, the ancient Greek temples of Agrigento and the effortless elegance of Taormina, experience an island shaped by centuries of history and cultural influences.',
      'Step behind the doors of historic palaces, discover extraordinary artistic treasures, connect with passionate local artisans and producers, and savor the distinctive flavors and celebrated wines of Sicily.',
      'Complemented by three exceptional luxury stays and thoughtfully incorporated leisure time, this journey invites you to embrace the warmth, character and unmistakable charm of Sicilian life.',
    ],
    /* The combine line under the introduction (the client's copy document of
       5 December 2026, part 2), the Southern Italy journey's name linked to
       its section further down the page: the paired journey's box, whose
       address is PAIRED_ID in JourneyLink.tsx. */
    introNote: {
      text: 'Begin your Italian discoveries with Experience La Dolce Vita in Southern Italy and our optional Rome extension.',
      link: { words: 'Experience La Dolce Vita in Southern Italy', href: '#paired-journey' },
    },
    /* The journey's places in four pictures from Marc's Drive, in the order
       of the route and of the client's copy document of 5 December 2026
       ("Palermo / Palazzo Gangi · Cefalù · Valley of the Temples · Taormina
       or Etna"), each chosen for its frame in the collage: Palermo Cathedral
       from its square, the large one; Cefalù below La Rocca and the Valley
       of the Temples, the two small ones; Taormina's Teatro Antico above the
       coast, a wide picture for the wide, low frame. None stands in another
       section of this page; the hero shows the first three while the reader
       points at their places (placePhotos.ts). A photograph of Palazzo
       Gangi may take the first place once Liberty Sicily sends one. */
    introPhotos: [
      'dr-italy-palermo-cathedral',
      'home-jr-sicily',
      'sc-temples',
      'dr-italy-taormina-teatro-antico',
    ],
    marcNote: {
      quote: [
        'What I particularly love about Sicily is its extraordinary personality. There is a wonderful authenticity to the island, from its centuries-old culinary traditions and magnificent architectural heritage to the warmth and passion of its people.',
        'Whether enjoying a glass of wine on the slopes of Mount Etna, discovering the remarkable treasures of Palermo or simply taking in the Mediterranean views from a terrace in Taormina, Sicily has a beautiful way of reminding us what the art of living well is all about.',
      ],
    },
    /* Three chapters and the stop along the way between them, as Marc sets
       them out (his review, paragraphs 2465-2522), headed as on every journey
       ("Chapter One – Palermo", ruling R25; "Along the Way – Cefalù" as he
       wrote it), each with his capitals line under it. Each chapter's picture
       is the one he links for it, shown large under its heading (ruling R28);
       the hero and Chapter Three share his Taormina photograph, as he asks.
       Meals are in the site's one style (ruling R26). */
    parts: [
      {
        title: 'Chapter One – Palermo',
        subtitle: 'Aristocratic Heritage, Golden Mosaics & Vibrant Sicilian Traditions',
        photos: ['dr-italy-palermo-cathedral-aerial'],
        stays: [
          {
            place: 'Palermo',
            nights: 2,
            tagline: '2 nights at Grand Hotel et des Palmes',
            // Not shown (the stay opens to its days); kept for search engines.
            doing: [
              'Discover Palermo’s extraordinary aristocratic heritage, vibrant street-food culture and the magnificent golden mosaics of Monreale.',
            ],
            days: [
              {
                n: 1,
                title: 'Benvenuti in Sicilia!',
                text: 'Welcome to Sicily! Upon arrival at Palermo Airport, a private transfer takes you to your elegant hotel in the heart of this fascinating city.\n\nEnjoy time to settle in, relax after your journey or take a leisurely stroll through Palermo’s historic streets, discovering your first impressions of the island’s unmistakable character.\n\nThis evening, come together with your fellow travelers for a wonderful welcome dinner celebrating the authentic flavors and warm hospitality of Sicily.',
                overnight: 'Grand Hotel et des Palmes',
                meals: 'Dinner',
              },
              {
                n: 2,
                title: 'Palermo’s Hidden Treasures & Monreale After Hours',
                text: 'Discover Palermo’s extraordinary cultural heritage, from the magnificent Palatine Chapel and its golden mosaics to the city’s historic streets and vibrant markets, where traditional street-food specialties introduce you to the authentic flavors of Sicily.\n\nStep behind the doors of the magnificent Palazzo Gangi during an intimate private visit, discovering the extraordinary interiors and fascinating heritage of Sicilian aristocracy.\n\nLater, enjoy a truly special experience at Monreale Cathedral. During an exclusive evening visit, discover its magnificent golden mosaics away from the daytime crowds, accompanied by a private organ performance arranged especially for our group.\n\nReturn to Palermo, with the remainder of the evening at leisure.',
                overnight: 'Grand Hotel et des Palmes',
                meals: 'Breakfast & Lunch',
              },
            ],
            media: 'dr-italy-palermo-cathedral-aerial',
          },
        ],
      },
      {
        title: 'Along the Way – Cefalù',
        // His line under the heading (paragraph 2480), set in capitals like the chapters' lines.
        subtitle: 'A Mediterranean Gem on Sicily’s Northern Coast',
        stays: [
          {
            place: 'Cefalù',
            // None: his line is the heading's, and is not said twice.
            tagline: '',
            doing: [
              'Discover Cefalù’s picturesque fishing harbor and enchanting medieval streets.',
              'Explore its magnificent Norman cathedral, part of Sicily’s UNESCO-listed Arab-Norman architectural heritage.',
              'Embrace the relaxed atmosphere of this charming Mediterranean town before enjoying a delightful lunch at a local restaurant.',
            ],
            media: 'sc-cefalu',
          },
        ],
      },
      {
        title: 'Chapter Two – Agrigento',
        subtitle: 'Authentic Sicilian Flavors, Countryside Traditions & Ancient Greek Wonders',
        photos: ['dr-italy-agrigento-temple-of-concordia-aerial'],
        stays: [
          {
            place: 'Agrigento',
            nights: 2,
            tagline: '2 nights at Villa Athena Resort',
            // Not shown (the stay opens to its days); kept for search engines.
            doing: [
              'Immerse yourself in authentic Sicilian culinary traditions during a hands-on countryside cooking experience and discover the magnificent Valley of the Temples.',
            ],
            days: [
              {
                n: 3,
                title: 'Cefalù – A Timeless Mediterranean Gem',
                text: 'Journey along Sicily’s northern coastline to the enchanting seaside town of Cefalù, where medieval streets, a picturesque fishing harbor and the magnificent Norman cathedral create one of the island’s most captivating settings.\n\nEnjoy a guided discovery of the town, complemented by time to wander independently and soak up the relaxed Mediterranean atmosphere before savoring a delightful four-course lunch at a local restaurant.\n\nContinue through the Sicilian countryside to Agrigento and settle into your exceptional hotel, beautifully situated within the historic landscape of the Valley of the Temples.\n\nThe remainder of the day is yours to relax and enjoy your surroundings.',
                overnight: 'Villa Athena Resort',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 4,
                title: 'From Garden to Table & Ancient Sicily in the Golden Light',
                text: 'Immerse yourself in Sicily’s extraordinary culinary traditions during a hands-on cooking experience in the countryside. Discover seasonal ingredients, prepare fresh pasta and traditional Sicilian specialties, and learn about the art of making homemade limoncello before enjoying the wonderful flavors of your creations.\n\nLater, as the afternoon light softens, explore the magnificent Valley of the Temples with your local guide. Set amid olive and almond trees, its remarkably preserved ancient Greek temples offer a fascinating glimpse into Sicily’s extraordinary past.\n\nReturn to your hotel and enjoy the evening at leisure.',
                overnight: 'Villa Athena Resort',
                meals: 'Breakfast & Lunch',
              },
            ],
            media: 'dr-italy-agrigento-temple-of-concordia-aerial',
          },
        ],
      },
      {
        title: 'Chapter Three – Taormina & Mount Etna',
        subtitle: 'Volcanic Landscapes, Mediterranean Elegance & the Art of La Dolce Vita',
        photos: ['dr-italy-taormina-panorama-aerial'],
        stays: [
          {
            place: 'Taormina',
            nights: 3,
            tagline: '3 nights at NH Collection Taormina',
            // Not shown (the stay opens to its days); kept for search engines.
            doing: [
              'Experience Sicily from the sea aboard a privately chartered boat along the spectacular coastline of Taormina.',
              'Explore the dramatic volcanic landscapes of Mount Etna, discover traditional Sicilian granita and savor the distinctive wines of the region.',
              'Embrace the timeless elegance of Taormina, its ancient Greek Theatre, exceptional Mediterranean views and thoughtfully incorporated leisure time.',
            ],
            days: [
              {
                n: 5,
                title: 'Across Sicily – Discovering Taormina from the Sea',
                text: 'Travel across the island toward Sicily’s spectacular eastern coastline, where a privately chartered traditional wooden caicco awaits.\n\nDiscover the enchanting coastline surrounding Taormina from the sparkling waters of the Ionian Sea, enjoying beautiful coastal scenery, Mediterranean sunshine and a leisurely lunch on board.\n\nContinue to your elegant hotel in the heart of Taormina, where the remainder of the day is yours to explore, relax or simply embrace the wonderful atmosphere of this celebrated destination.',
                overnight: 'NH Collection Taormina',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 6,
                title: 'Mount Etna – Volcanic Landscapes, Vineyards & Local Flavors',
                text: 'Discover the extraordinary landscapes of Mount Etna during a private 4x4 adventure through its dramatic volcanic terrain.\n\nLearn about Sicily’s historic snow-collecting traditions and discover the fascinating art behind authentic Sicilian granita, one of the island’s most beloved culinary specialties.\n\nContinue to an Etna winery, where the unique character of Sicily’s volcanic terroir comes to life through its celebrated wines and a thoughtfully curated wine-pairing lunch.\n\nReturn to Taormina, with the remainder of the day at leisure.',
                overnight: 'NH Collection Taormina',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 7,
                title: 'Taormina – Timeless Beauty & La Dolce Vita',
                text: 'Explore the elegant streets and historic treasures of Taormina with your local guide, including the magnificent Teatro Antico, beautifully framed by Mount Etna and the Ionian Sea.\n\nThe remainder of the day is intentionally left at leisure. Discover charming boutiques, enjoy a leisurely lunch, relax by the hotel pool or simply find a beautiful terrace overlooking the Mediterranean and embrace the Sicilian art of living well.\n\nThis evening, come together one final time for a memorable farewell dinner celebrating our wonderful discoveries, shared experiences and new friendships.',
                overnight: 'NH Collection Taormina',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 8,
                title: 'Arrivederci, Sicilia!',
                text: 'Enjoy breakfast before your private transfer to Catania Airport, taking home wonderful memories, new friendships and a deeper connection to this extraordinary Mediterranean island.',
                meals: 'Breakfast',
              },
            ],
            media: 'dr-italy-taormina-panorama-aerial',
          },
        ],
      },
    ],
    hotels: [
      {
        place: 'Palermo',
        name: 'Grand Hotel et des Palmes',
        url: 'https://despalmes.mangias.com/en',
      },
      {
        place: 'Agrigento',
        name: 'Villa Athena Resort',
        url: 'https://www.hotelvillaathena.it/en',
      },
      {
        place: 'Taormina',
        name: 'NH Collection Taormina',
        url: 'https://www.nh-hotels.com/en/hotel/nh-collection-taormina',
      },
    ],
    highlights: [
      'Discover Palermo’s extraordinary aristocratic heritage, vibrant street-food culture and the magnificent golden mosaics of Monreale.',
      'Wander through the picturesque fishing harbor, medieval streets and enchanting coastal setting of Cefalù.',
      'Immerse yourself in authentic Sicilian culinary traditions during a hands-on countryside cooking experience and discover the magnificent Valley of the Temples.',
      'Experience Sicily from the sea aboard a privately chartered boat along the spectacular coastline of Taormina.',
      'Explore the dramatic volcanic landscapes of Mount Etna, discover traditional Sicilian granita and savor the distinctive wines of the region.',
      'Embrace the timeless elegance of Taormina, its ancient Greek Theatre, exceptional Mediterranean views and thoughtfully incorporated leisure time.',
    ],
    /* Marc's four (his review, paragraphs 2434-2451). The photographs of
       Palazzo Gangi's interiors and of Etna's vineyards are to come from
       Liberty Sicily; until then the earlier ones stay. */
    signature: {
      intro:
        'This is not simply a journey through Sicily. It is an invitation to experience its soul.',
      items: [
        {
          title: 'Behind the Doors of Sicilian Aristocracy',
          text: 'Step behind the doors of Palermo’s magnificent Palazzo Gangi during an intimate private visit, discovering its extraordinary interiors, fascinating history and the enduring traditions of Sicilian aristocracy. Enjoy a moment of refined Sicilian hospitality within one of Palermo’s most remarkable historic residences.',
          media: 'sc-gangi',
          pillar: 'connect',
        },
        {
          title: 'Monreale After Hours',
          text: 'Experience the extraordinary golden mosaics of Monreale Cathedral during an exclusive, behind-closed-doors evening visit. Away from the daytime crowds, immerse yourself in the magnificence of this architectural masterpiece, accompanied by the enchanting sounds of a private organ performance arranged especially for our group.',
          media: 'sc-monreale',
          pillar: 'discover',
        },
        {
          title: 'From Farm to Table',
          text: 'Discover the authentic culinary soul of Sicily during an intimate, hands-on countryside cooking experience. Working with seasonal ingredients and traditional recipes, prepare local specialties, discover the secrets of homemade Sicilian limoncello and share the wonderful flavors of the island around the table.',
          media: 'sc-cooking',
          pillar: 'taste',
        },
        {
          title: 'The Flavors & Landscapes of Mount Etna',
          text: 'Explore the dramatic volcanic landscapes of Mount Etna aboard private 4x4 vehicles, discover the fascinating traditions behind authentic Sicilian granita and experience the distinctive character of the island’s volcanic terroir during a memorable wine-pairing lunch at an Etna winery.',
          media: 'sc-etna',
          pillar: 'adventure',
        },
      ],
    },
    // The Peaks2Shores Difference (his review, paragraphs 2603-2615); the
    // titles of points 04 to 06 and the closing line are shared.
    difference: {
      // An intro line on every journey (the client's list of 12 December
      // 2026). This one is the copy document's suggestion for Sicily, which
      // Marc approved on 8 December 2026 (the client's list of 21 December 2026).
      intro: 'A more personal, thoughtfully paced and immersive way to experience Sicily.',
      items: [
        {
          title: 'Sicily Beyond the Expected',
          icon: 'compass',
          text: 'From private encounters within historic aristocratic residences to an exclusive evening visit to Monreale Cathedral, discover a more intimate and authentic side of Sicily, beyond the traditional tourist experience.',
        },
        {
          title: 'A Celebration of Sicilian Flavors & Traditions',
          icon: 'taste',
          text: 'Connect with passionate local people, discover centuries-old culinary traditions, prepare authentic Sicilian specialties and savor exceptional regional wines shaped by the island’s remarkable volcanic terroir.',
        },
        {
          title: 'Exceptional Stays with a Sense of Place',
          icon: 'stay',
          text: 'From a historic grand hotel in Palermo to an extraordinary retreat within the Valley of the Temples and an elegant Mediterranean sanctuary in Taormina, each property has been thoughtfully selected to complement the character of its destination.',
        },
      ],
      // Points 04 to 06 in the standard wording, the same on every journey
      // (the Swiss Elegance wording; the client's list of 12 December 2026).
      shared: {
        time: 'Thoughtfully paced days balance inspiring discoveries with meaningful leisure time, allowing you to enjoy our exceptional hotels and explore independently.',
        connections:
          'Meaningful local encounters, expert guides, distinctive culinary experiences and carefully curated moments bring you closer to the spirit of each destination.',
        groups:
          'With just 10–18 guests and a dedicated Peaks2Shores Journey Director accompanying the group throughout, enjoy a more intimate, personal and enriching travel experience.',
      },
    },
    /* Combining the two Italian journeys (his review, paragraphs 2549-2597):
       his label, words and tables, and four pictures in a small carousel.
       The two lines under the tables and the days in the first table are as
       the client's copy document of 5 December 2026 words them. The title,
       tagline and stays are read from La Dolce Vita's own record. */
    link: {
      kicker: 'Begin your journey in Southern Italy',
      slug: 'dolce-vita-southern-italy',
      title: 'Experience La Dolce Vita in Southern Italy',
      places: 'Puglia, Matera, Lecce, Sorrento, the Amalfi Coast and Capri',
      text: 'Begin your Italian discoveries amid the picturesque landscapes and timeless traditions of Puglia, the extraordinary heritage of Matera and Lecce, the spectacular beauty of the Amalfi Coast and the enchanting island of Capri.\n\nExtend your experience with an optional three-night stay in Rome before continuing to Sicily, where another extraordinary chapter of your Italian journey awaits.\n\nWith thoughtfully coordinated departures in May and October, experience either journey independently or combine them for an unforgettable exploration of Southern Italy and Sicily.',
      // No-break spaces keep "La Dolce Vita" whole when the button wraps on a phone.
      cta: 'Explore La Dolce Vita in Southern Italy',
      tab: 'Southern Italy',
      // After the stays, as in his review (2.7 Where You'll Stay, 2.8 Combining) and on the live site.
      after: 'stays',
      photosLayout: 'carousel',
      photos: [
        // The file Marc linked for "Puglia and its distinctive trulli
        // architecture" (his review, paragraph 2591): it shows Polignano a
        // Mare. Pictures follow his links, so it stays until he says which
        // he means (the trulli of Alberobello are 'dr-italy-alberobello-trulli-street').
        { media: 'dr-italy-polignano-a-mare-aerial', label: 'Puglia' },
        // The Sassi below the cathedral, the picture the client sent for this section (12 December 2026).
        { media: 'dr-italy-matera-sassi-cathedral-ravine', label: 'Matera' },
        { media: 'dr-italy-amalfi-coast-village-aerial', label: 'Amalfi Coast' },
        // Held near its top, so the wide tablet frame keeps both Faraglioni summits and the hotel.
        { media: 'dr-italy-capri-punta-tragara-aerial', label: 'Capri', pos: '50% 10%' },
      ],
      facts: [],
      tables: [
        {
          title: 'Journey Combination Overview',
          head: ['Journey', 'Duration'],
          rows: [
            // Days alone for the two journeys, as the copy document of 5 December 2026 lists them.
            ['Experience La Dolce Vita in Southern Italy', '10 days'],
            ['Optional Rome Extension', '3 nights'],
            ['The Soul of Sicily', '8 days'],
          ],
        },
        {
          title: 'Coordinated Departure Dates',
          head: ['Journey', 'Spring 2027', 'Autumn 2027'],
          rows: [
            ['Southern Italy', 'May 8–17', 'October 2–11'],
            ['Optional Rome Extension', 'May 17–20', 'October 11–14'],
            // Its spring and autumn departures, from rates.ts: "May 22–29", "October 16–23".
            ['The Soul of Sicily', ...sicilyDepartures.map((d) => rangeOf(d, '–'))],
          ],
        },
      ],
      notes: [
        'The coordinated dates also give guests time to enjoy Italy independently before continuing to Sicily.',
        'For guests combining both journeys, including the Rome extension, our team can personalize the arrangements in between.',
      ],
    },
  },
};
