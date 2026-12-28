import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey } from '@/lib/journeyTypes';
// The Soul of Sicily's dates, entered once, in its own Dates & Prices.
import { rangeOf, rangesLine, sicilyDepartures } from '../soul-of-sicily/dates';
// The one tagline, typed once: the card's and the Journey Book's.
import { book } from './card';

/*
 * La Dolce Vita in Southern Italy. Every word on the page is Marc's: his
 * email of 27 November 2026 ("LA DOLCE VITA IN SOUTHERN ITALY"), as his
 * review of 9 December 2026 rewrites it: the overview and its headline, his
 * own note, six highlights, four Signature Experiences, two chapters of four
 * stays with every day, the Rome extension, the hotels' descriptions, The
 * Peaks2Shores Difference and the combinations. That review promises the
 * after-hours visit of the Vatican Museums (Day 12 of the extension) and
 * names Michelin nowhere. Both 2027 departures are his; no price is set yet
 * (the page reads "On request"), and no guest count is ever shown.
 *
 * The round of 17 December 2026 (the client's copy document of 5 December,
 * pages 67 to 80, with Marc's reply of 7 December and Ishika's list of 12
 * December, which overrule it): the hero carries the one tagline, the card's
 * and the Journey Book's (`book.tagline`); the Difference opens with a line
 * and words points 04 to 06 as every journey does; Day 12 names no clock
 * time; the extension counts its days alone. The pictures of the same round:
 * the overview's collage shows Puglia, Matera, Capri and the Amalfi Coast;
 * Signature Experience 03 shows the paper museum's own photograph, credited
 * in `photoCredits`; `moreJourneys` names the journeys under the page.
 */
export const journey: Journey = {
  slug: 'dolce-vita-southern-italy',
  n: 'No. 05',
  title: 'Experience La Dolce Vita in Southern Italy',
  // The hero's label names the country alone: "JOURNEYS — ITALY" (his review).
  eyebrow: 'Italy',
  /* Marc's headline for the overview, whose label so reads "The journey"
     alone. It is no longer the hero's line: that is the one tagline
     (`flyer.tagline`). */
  lead: 'From Puglia to the Amalfi Coast and the Allure of Capri',
  blurb:
    'From the enchanting trulli of Puglia and the ancient stone-carved city of Matera to the Baroque elegance of Lecce, the spectacular Amalfi Coast and the timeless allure of Capri, discover the authentic flavors, rich traditions and effortless charm of Southern Italy.',
  country: 'Italy',
  mainCountry: 'Italy',
  /* "More journeys to discover" under this page, as the copy document of
     5 December 2026 names them (its part 12), in its order. */
  moreJourneys: ['soul-of-sicily', 'italy-uncovered', 'adriatic-collection'],
  /* The one place whose own photograph this page shows outside the hotel
     pop-ups: the paper museum in Amalfi (Signature Experience 03). Its credit
     word for word as the client's email of 13 December 2026 gives it. */
  photoCredits: ['Museo della Carta di Amalfi - Cartiera Medievale del XIII secolo'],
  region: 'Puglia to Capri',
  coords: [16.2, 40.7],
  /* The journey as it is traveled, day by day. The hero's timeline lists the
     four stays and Matera, as Marc's timeline does; every other place is on
     the map only (`timeline: false`): Bari, where the journey begins;
     Alberobello and Ostuni (Day 2); Monopoli and Polignano a Mare, along the
     way to Lecce (Day 4); Positano on the Amalfi Coast (Day 7); and the port
     of Naples, where it ends (Day 10). Amalfi and Ravello, so close to
     Positano and Sorrento at the map's scale that their names would cover
     each other, are shape points of that day's road.
     The shape points (`via`) keep the drives on the roads: the coast road
     from Bari, the lanes of the Valle d'Itria, the road to Matera and back,
     the coast road past Brindisi to Lecce, then west by Taranto, the Ionian
     coast, the Basento valley, Potenza and Salerno round to Sorrento, and the
     Amalfi coast road; the boats cross open water to Capri and to Naples. */
  route: [
    // Day 1: from Bari down the coast road to Fasano.
    { name: 'Bari', coords: [16.871, 41.117], timeline: false },
    { name: 'via', coords: [17.08, 41.045], via: true },
    { name: 'via', coords: [17.205, 40.982], via: true },
    { name: 'via', coords: [17.29, 40.932], via: true },
    { name: 'Fasano', coords: [17.358, 40.836] },
    // Day 2: Alberobello, then Ostuni by Locorotondo and Cisternino.
    { name: 'Alberobello', coords: [17.2365, 40.7845], timeline: false },
    { name: 'via', coords: [17.326, 40.756], via: true },
    { name: 'via', coords: [17.426, 40.742], via: true },
    { name: 'Ostuni', coords: [17.5776, 40.729], timeline: false },
    { name: 'Fasano', coords: [17.358, 40.836] },
    // Day 3: to Matera by Noci, Gioia del Colle and Santeramo, and back.
    { name: 'via', coords: [17.2365, 40.7845], via: true },
    { name: 'via', coords: [17.127, 40.792], via: true },
    { name: 'via', coords: [16.923, 40.799], via: true },
    { name: 'via', coords: [16.758, 40.795], via: true },
    { name: 'Matera', coords: [16.6043, 40.6664] },
    { name: 'via', coords: [16.758, 40.795], via: true },
    { name: 'via', coords: [16.923, 40.799], via: true },
    { name: 'via', coords: [17.127, 40.792], via: true },
    { name: 'via', coords: [17.2365, 40.7845], via: true },
    { name: 'Fasano', coords: [17.358, 40.836] },
    // Day 4: Monopoli and Polignano a Mare, then the coast road past Brindisi.
    { name: 'Monopoli', coords: [17.304, 40.951], timeline: false, step: 'next' },
    { name: 'Polignano a Mare', coords: [17.219, 40.995], timeline: false, step: 'next' },
    { name: 'via', coords: [17.29, 40.932], via: true },
    { name: 'via', coords: [17.46, 40.82], via: true },
    { name: 'via', coords: [17.68, 40.74], via: true },
    { name: 'via', coords: [17.9, 40.61], via: true },
    { name: 'via', coords: [18.04, 40.44], via: true },
    { name: 'Lecce', coords: [18.172, 40.352] },
    // Day 6: west across Southern Italy to the Sorrentine Peninsula.
    { name: 'via', coords: [17.75, 40.43], via: true },
    { name: 'via', coords: [17.3, 40.54], via: true },
    { name: 'via', coords: [17.05, 40.55], via: true },
    { name: 'via', coords: [16.92, 40.46], via: true },
    { name: 'via', coords: [16.79, 40.39], via: true },
    { name: 'via', coords: [16.45, 40.5], via: true },
    { name: 'via', coords: [16.18, 40.6], via: true },
    { name: 'via', coords: [15.8, 40.64], via: true },
    { name: 'via', coords: [15.6, 40.65], via: true },
    { name: 'via', coords: [15.24, 40.645], via: true },
    { name: 'via', coords: [14.98, 40.63], via: true },
    { name: 'via', coords: [14.77, 40.69], via: true },
    { name: 'via', coords: [14.64, 40.74], via: true },
    { name: 'via', coords: [14.5, 40.75], via: true },
    { name: 'via', coords: [14.49, 40.69], via: true },
    { name: 'via', coords: [14.43, 40.655], via: true },
    { name: 'Sorrento', coords: [14.375, 40.626] },
    // Day 7: over the hills to Positano, along the coast to Amalfi and up to Ravello.
    { name: 'via', coords: [14.415, 40.62], via: true },
    { name: 'Positano', coords: [14.485, 40.628], timeline: false },
    { name: 'via', coords: [14.53, 40.612], via: true },
    { name: 'via', coords: [14.6027, 40.634], via: true },
    { name: 'via', coords: [14.611, 40.649], via: true },
    { name: 'via', coords: [14.6027, 40.634], via: true },
    { name: 'via', coords: [14.53, 40.612], via: true },
    { name: 'via', coords: [14.485, 40.628], via: true },
    { name: 'via', coords: [14.415, 40.62], via: true },
    { name: 'Sorrento', coords: [14.375, 40.626] },
    // Day 8: across the bay to Capri by private motorboat.
    { name: 'via', coords: [14.34, 40.648], via: true, by: 'boat' },
    { name: 'via', coords: [14.28, 40.6], via: true, by: 'boat' },
    { name: 'Capri', coords: [14.243, 40.551], by: 'boat' },
    // Day 10: by private motorboat to the port of Naples.
    { name: 'Naples', coords: [14.2555, 40.8375], by: 'boat', timeline: false },
  ],
  /* The card's Itinerary and its line about extending the journey, in
     Marc's words (his review of December 2026); the card sets the partner
     journey's name, a link to its page, between `before` and `after`. */
  cardRoute: [{ stops: ['Puglia', 'Matera', 'Lecce', 'Sorrento', 'Amalfi Coast', 'Capri'] }],
  cardCombine: {
    before:
      'Enhance your Italian experience with an optional extension to Rome or continue your discoveries with ',
    slug: 'soul-of-sicily',
    after: '.',
  },
  days: 10,
  departure: 'May & October 2027',
  departureWindow: 'May 8 – 17 & October\u00a02 – 11, 2027',
  departureISO: '2027-05-08',
  departureMonths: ['2027-05', '2027-10'],
  departures: [
    { start: '2027-05-08', end: '2027-05-17' },
    { start: '2027-10-02', end: '2027-10-11' },
  ],
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Coast & Islands', 'Food & Wine', 'Culture'],
  tags: ['Coast & Islands', 'Food & Wine'],
  listMedia: 'dv-list',
  cardMedia: 'dv-card',
  heroMedia: 'dv-hero',
  featured: true,
  seo: {
    title: 'Experience La Dolce Vita in Southern Italy',
    description:
      '10 days from Puglia to Capri for 10–18 guests: Alberobello, Matera, Lecce, the Amalfi Coast and Capri, with an optional three-night Rome extension.',
  },
  flyer: {
    included: experience,
    /* One tagline, the same on the card, in the hero, on the flyer and in the
       Journey Book (Marc's ruling of 7 December 2026; Ishika's list of 12
       December): "A celebration of Italian heritage, coastal beauty and the
       art of living well." Read from the Journey Book's record, so the two
       cannot differ. */
    tagline: book.tagline,
    /* The hero's timeline as Marc sets it out (paragraph 1978): "Puglia ●
       Matera ● Lecce ● Sorrento ● Amalfi Coast ● Capri". He gives no lines
       under the places, so each has the one the route works out for its
       stop: the four stays their nights (Puglia is the stay near Fasano),
       Matera and the Amalfi Coast (Day 7, from Sorrento, by Positano) "Day
       trip". The Amalfi Coast shows the card's photograph, "the existing
       image of Positano and the Amalfi Coast" (paragraph 1919). */
    heroTimeline: [
      { place: 'Puglia', stop: 'Fasano' },
      { place: 'Matera' },
      { place: 'Lecce' },
      { place: 'Sorrento' },
      { place: 'Amalfi Coast', stop: 'Positano', photo: 'dv-card' },
      { place: 'Capri' },
    ],
    // Marc's five paragraphs (paragraphs 1987-1991).
    intro: [
      'There is a certain magic to Southern Italy — a place where life unfolds a little more slowly, centuries-old traditions remain part of everyday life, and the simple pleasures of a beautiful meal, a conversation or a moment overlooking the Mediterranean become extraordinary memories.',
      'Our journey begins among the ancient olive groves, whitewashed villages and timeless landscapes of Puglia, where authentic Italian hospitality and deeply rooted culinary traditions invite us to experience a different rhythm of life.',
      'From the enchanting trulli of Alberobello and the extraordinary stone-carved city of Matera to the elegant Baroque streets of Lecce, discover a Southern Italy rich in character, craftsmanship and cultural heritage.',
      'We then journey west to the spectacular Sorrento Peninsula and Amalfi Coast before embracing the timeless glamour and natural beauty of Capri.',
      'Thoughtfully paced and complemented by exceptional hospitality, authentic local encounters and meaningful time to explore independently, this journey is an invitation to experience Southern Italy not simply as a destination, but as a way of life.',
    ],
    /* His "Separate extension reference" (paragraph 1993), under the
       introduction: the combine line, The Soul of Sicily's name a link to its
       page as on the card (the copy document's template: "combine line with
       link"). */
    introNote: {
      text: 'For those wishing to continue their Italian discoveries, our optional three-night Rome extension and complementary journey, The Soul of Sicily, offer wonderful opportunities to personalize and extend the experience.',
      link: { words: 'The Soul of Sicily', href: '/journeys/soul-of-sicily' },
    },
    /* The collage as the copy document of 5 December 2026 names it: "Puglia ·
       Matera · Amalfi Coast · Capri". Set by its frames (one large picture,
       two small ones, then a wide, low one): Ostuni, the White City, large;
       Matera at dusk and the Faraglioni from the sea, small; Atrani on the
       Amalfi Coast, the widest of the four and one of Marc's own, wide and
       low. None of the four stands anywhere else on this page. */
    introPhotos: [
      'dv-sig-puglia',
      'dv-sig-matera',
      'dv-sig-capri-sea',
      'dr-italy-amalfi-coast-village-aerial',
    ],
    marcNote: {
      quote: [
        'What I particularly love about Southern Italy is the extraordinary contrast between the authenticity of Puglia, the fascinating cultural heritage of Matera and Lecce, and the timeless elegance of the Amalfi Coast and Capri.',
        'Yet, beyond these beautiful destinations, it is the warmth of the people, the passion behind their culinary traditions and the wonderful Italian appreciation for life’s simple pleasures that make this part of the world so special to me.',
      ],
    },
    /* His two chapters ("Chapter I — Puglia & Matera", "Chapter II —
       Sorrento, the Amalfi Coast & Capri", paragraphs 2060 and 2062), headed as
       on every journey (ruling R25), his line under each. */
    parts: [
      {
        title: 'Chapter One – Puglia & Matera',
        subtitle: 'Ancient olive groves, whitewashed villages & Baroque elegance',
        photos: ['dr-italy-alberobello-trulli-street'],
        stays: [
          {
            place: 'Fasano & the Valle d’Itria',
            nights: 3,
            tagline: 'Where la dolce vita begins.',
            doing: [
              'Discover Alberobello, renowned for its extraordinary collection of traditional conical-roofed trulli, before continuing to Ostuni, the beautiful White City overlooking the surrounding olive groves and Adriatic countryside.',
              'Complementing our discoveries, enjoy a leisurely lunch at a traditional Puglian masseria, celebrating the region’s authentic culinary heritage and wonderful local produce.',
              'Venture into neighboring Basilicata to discover Matera, one of Italy’s most extraordinary and atmospheric destinations.',
            ],
            days: [
              {
                n: 1,
                title: 'Benvenuti in Puglia!',
                subtitle: 'Where la dolce vita begins.',
                text: 'Welcome to Southern Italy!\n\nUpon arrival in Bari, enjoy a comfortable transfer through the beautiful Puglian countryside to our exceptional retreat near Fasano, where traditional architecture, ancient olive groves and warm Mediterranean hospitality provide a wonderful introduction to our journey.\n\nTake time to settle in, unwind and enjoy your surroundings before coming together for a welcome dinner celebrating the authentic flavors of Puglia.',
                overnight: 'Borgo Egnazia',
                meals: 'Welcome Dinner',
              },
              {
                n: 2,
                title: 'Trulli, Whitewashed Villages & Puglian Traditions',
                subtitle: 'Discovering the authentic soul of Puglia.',
                text: 'Today, we explore the enchanting landscapes and traditions of the Valle d’Itria.\n\nDiscover Alberobello, renowned for its extraordinary collection of traditional conical-roofed trulli, before continuing to Ostuni, the beautiful White City overlooking the surrounding olive groves and Adriatic countryside.\n\nComplementing our discoveries, enjoy a leisurely lunch at a traditional Puglian masseria, celebrating the region’s authentic culinary heritage and wonderful local produce.',
                overnight: 'Borgo Egnazia',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 3,
                title: 'Matera – A City Carved in Stone',
                subtitle: 'An extraordinary journey through centuries of history.',
                text: 'Venture into neighboring Basilicata to discover Matera, one of Italy’s most extraordinary and atmospheric destinations.\n\nAccompanied by an expert local guide, explore the remarkable Sassi, where ancient cave dwellings, stone-carved architecture and centuries of human history reveal a truly fascinating cultural landscape.\n\nOur discoveries are complemented by a memorable gourmet lunch before returning to our beautiful retreat in Puglia.',
                overnight: 'Borgo Egnazia',
                meals: 'Breakfast & Lunch',
              },
            ],
            media: 'dv-fasano',
          },
          {
            place: 'Lecce',
            nights: 2,
            tagline: 'Baroque beauty and the art of living well.',
            doing: [
              'Experience the authentic charm of Monopoli, with its picturesque harbor and atmospheric historic streets, before continuing to Polignano a Mare, dramatically perched above the turquoise waters of the Adriatic.',
              'Enjoy a beautiful seafood lunch celebrating the region’s maritime culinary traditions before continuing to Lecce, renowned for its magnificent Baroque architecture and distinctive Southern Italian character.',
              'Beyond its magnificent churches and elegant streets, connect with local traditions through an authentic papier-\u2060mâché artisan experience, complemented by traditional pasticciotto and Leccese coffee.',
            ],
            days: [
              {
                n: 4,
                title: 'Along the Adriatic – Monopoli, Polignano a Mare & Lecce',
                subtitle: 'Coastal beauty and Mediterranean flavors.',
                text: 'Leaving our countryside retreat behind, we discover two of Puglia’s most captivating coastal destinations.\n\nExperience the authentic charm of Monopoli, with its picturesque harbor and atmospheric historic streets, before continuing to Polignano a Mare, dramatically perched above the turquoise waters of the Adriatic.\n\nEnjoy a beautiful seafood lunch celebrating the region’s maritime culinary traditions before continuing to Lecce, renowned for its magnificent Baroque architecture and distinctive Southern Italian character.',
                overnight: 'Patria Palace',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 5,
                title: 'Lecce – Baroque Beauty & the Art of Southern Italian Living',
                subtitle: 'Craftsmanship, culture and time to wander.',
                text: 'This morning, discover the extraordinary architectural and cultural treasures of Lecce, often celebrated for its remarkable Baroque heritage.\n\nBeyond its magnificent churches and elegant streets, connect with local traditions through an authentic papier-\u2060mâché artisan experience, complemented by traditional pasticciotto and Leccese coffee.\n\nEnjoy time to embrace the relaxed rhythm of the city before coming together for dinner.',
                overnight: 'Patria Palace',
                meals: 'Breakfast & Dinner',
              },
            ],
            // Marc's photograph for this stay: Polignano a Mare, Day 4.
            media: 'dr-italy-polignano-a-mare-aerial',
          },
        ],
      },
      {
        title: 'Chapter Two – Sorrento, the Amalfi Coast & Capri',
        subtitle: 'Colorful villages, dramatic cliffs & the allure of Capri',
        photos: ['dr-italy-capri-marina-grande'],
        stays: [
          {
            place: 'Sorrento & the Amalfi Coast',
            nights: 2,
            tagline: 'Beyond the picture postcard.',
            doing: [
              'Upon arrival in Sorrento, enjoy time to settle into our hotel, relax and appreciate the spectacular surroundings overlooking the Bay of Naples.',
              'From the timeless beauty of Amalfi, Positano and Ravello to the fascinating traditions of Amalfi’s historic papermaking and the remarkable Roman villa beneath Positano, experience a different perspective on this celebrated Mediterranean coastline.',
              'Our discoveries are complemented by a memorable lunch and opportunities to appreciate the region’s extraordinary beauty.',
            ],
            days: [
              {
                n: 6,
                title: 'From Puglia to the Sorrentine Peninsula',
                subtitle: 'A new chapter of our Southern Italian adventure.',
                text: 'Today, we leave the landscapes of Puglia behind and journey west across Southern Italy toward the beautiful Sorrentine Peninsula.\n\nUpon arrival in Sorrento, enjoy time to settle into our hotel, relax and appreciate the spectacular surroundings overlooking the Bay of Naples.\n\nThis evening, come together for an exceptional dining experience celebrating the creativity, flavors and culinary heritage of Southern Italy.',
                overnight: 'Hilton Sorrento Palace',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 7,
                title: 'The Amalfi Coast – Beyond the Picture Postcard',
                subtitle: 'Dramatic landscapes and hidden cultural treasures.',
                text: 'Few coastlines capture the imagination quite like the Amalfi Coast.\n\nToday, discover the spectacular landscapes, colorful villages and extraordinary cultural heritage that have made this stretch of Italy legendary.\n\nFrom the timeless beauty of Amalfi, Positano and Ravello to the fascinating traditions of Amalfi’s historic papermaking and the remarkable Roman villa beneath Positano, experience a different perspective on this celebrated Mediterranean coastline.\n\nOur discoveries are complemented by a memorable lunch and opportunities to appreciate the region’s extraordinary beauty.',
                overnight: 'Hilton Sorrento Palace',
                meals: 'Breakfast & Lunch',
              },
            ],
            media: 'dv-amalfi-coast',
          },
          {
            place: 'Capri',
            nights: 2,
            tagline: 'The allure of an extraordinary island.',
            doing: [
              'Travel by private motorboat, with thoughtfully coordinated luggage handling and arrival arrangements, allowing us to begin our island experience in comfort and style.',
              'Experience Capri from the sea aboard traditional private gozzo boats, discovering its spectacular coastline, dramatic cliffs and iconic Faraglioni rock formations.',
              'This evening, celebrate our Southern Italian discoveries with a farewell aperitivo and dinner, bringing together exceptional cuisine, wonderful company and the unmistakable atmosphere of Capri.',
            ],
            days: [
              {
                n: 8,
                title: 'Capri – Arriving in Style',
                subtitle: 'The timeless allure of an extraordinary island.',
                text: 'Today, our journey takes us across the Mediterranean to the legendary island of Capri.\n\nTravel by private motorboat, with thoughtfully coordinated luggage handling and arrival arrangements, allowing us to begin our island experience in comfort and style.\n\nThe remainder of the day is yours to enjoy at your own pace — discover Capri’s charming streets, relax at our beautiful hotel or simply embrace the extraordinary atmosphere of this celebrated Mediterranean island.',
                overnight: 'Hotel Punta Tragara',
                meals: 'Breakfast',
              },
              {
                n: 9,
                title: 'Capri – Your Island, Your Way',
                subtitle: 'Turquoise waters, timeless glamour and a farewell to remember.',
                text: 'Experience Capri from the sea aboard traditional private gozzo boats, discovering its spectacular coastline, dramatic cliffs and iconic Faraglioni rock formations.\n\nThe remainder of the day is intentionally left open, allowing you to experience the island in your own way, whether exploring its charming villages, enjoying its elegant boutiques or simply taking time to relax and appreciate the beautiful surroundings.\n\nThis evening, celebrate our Southern Italian discoveries with a farewell aperitivo and dinner, bringing together exceptional cuisine, wonderful company and the unmistakable atmosphere of Capri.',
                overnight: 'Hotel Punta Tragara',
                meals: 'Breakfast & Farewell Dinner',
              },
              {
                n: 10,
                title: 'Arrivederci, Southern Italy',
                subtitle: 'Until we meet again.',
                text: 'Following breakfast, depart Capri by private motorboat for the port of Naples, where onward transfers are arranged for guests concluding their Southern Italian journey.\n\nFor those wishing to continue their Italian discoveries, our optional three-night Rome extension begins today, taking us from the shores of Capri through ancient Pompeii to the Eternal City.',
                meals: 'Breakfast',
              },
            ],
            media: 'dv-capri',
          },
        ],
      },
    ],
    /* The places as the stays name them, so each card finds its nights;
       `label`: Marc's card label for the first, without "the" (paragraph
       2230). */
    hotels: [
      {
        place: 'Fasano & the Valle d’Itria',
        name: 'Borgo Egnazia',
        url: 'https://www.borgoegnazia.com/',
        label: 'Fasano & Valle d’Itria',
      },
      { place: 'Lecce', name: 'Patria Palace', url: 'https://patriapalace.com/en/' },
      {
        place: 'Sorrento',
        name: 'Hilton Sorrento Palace',
        url: 'https://www.hiltonsorrentopalace.it/en/',
      },
      {
        place: 'Capri',
        name: 'Hotel Punta Tragara',
        url: 'https://www.manfredihotels.com/en/punta-tragara/',
      },
    ],
    highlights: [
      'Discover the enchanting trulli of Alberobello, the White City of Ostuni and the timeless landscapes of the Valle d’Itria, complemented by an authentic masseria lunch.',
      'Explore the extraordinary Sassi of Matera, a city carved in stone, through the eyes of an expert local guide.',
      'Discover Lecce’s magnificent Baroque architecture and meet the artisans preserving its centuries-old papier-\u2060mâché traditions.',
      'Experience the spectacular Amalfi Coast beyond the picture postcard, including Amalfi, Positano, Ravello and their remarkable cultural treasures.',
      'Discover Capri from the sea aboard traditional private gozzo boats, exploring its dramatic coastline and iconic Faraglioni rock formations.',
      'Savor the extraordinary flavors of Southern Italy through authentic regional cuisine, exceptional dining experiences and memorable moments of Mediterranean hospitality.',
    ],
    /* Marc's four, with his photographs; the third now shows the paper
       museum's own (below). He names no pillar: Puglia's is a
       lunch at a masseria (Taste), Lecce's its artisans (Connect), the Amalfi
       Coast's its heritage (Discover), Capri's the sea (Adventure). */
    signature: {
      // The opening line Marc approved on 8 December 2026, word for word
      // (the client's list of 21 December 2026).
      intro:
        'Extraordinary moments that bring us closer to the people, traditions and flavors of Southern Italy.',
      items: [
        {
          title: 'The Authentic Flavors & Traditions of Puglia',
          text: 'Discover the enchanting landscapes of the Valle d’Itria, where ancient olive groves, whitewashed villages and centuries-old traditions provide the setting for an authentic culinary experience at a traditional Puglian masseria.',
          media: 'dr-italy-puglia-masseria-lunch',
          pillar: 'taste',
        },
        {
          title: 'Lecce Through the Eyes of Its Artisans',
          text: 'Step inside the world of Lecce’s traditional papier-\u2060mâché artisans and discover the passion and craftsmanship behind one of Southern Italy’s most distinctive artistic traditions, complemented by traditional pasticciotto and Leccese coffee.',
          media: 'dr-italy-lecce-papier-mache-workshop',
          pillar: 'connect',
        },
        {
          title: 'Beyond the Icons of the Amalfi Coast',
          text: 'Discover a different side of the legendary Amalfi Coast through its centuries-old papermaking traditions, remarkable archaeological treasures and authentic cultural heritage, revealing stories that lie beyond its celebrated coastal landscapes.',
          /* The museum's own photograph of its medieval mill, from the
             library the client sent on 13 December 2026, credited in
             `photoCredits`. Before it: the picture from Marc's Drive,
             'dr-italy-amalfi-paper-museum-workshop'. */
          media: 'dr-italy-amalfi-paper-museum-stampers',
          pillar: 'discover',
        },
        {
          title: 'Capri from the Sea',
          text: 'Experience the extraordinary beauty of Capri aboard traditional private gozzo boats, discovering dramatic cliffs, hidden coves and the iconic Faraglioni rock formations from an entirely different perspective.',
          media: 'dr-italy-capri-boat-tour',
          pillar: 'adventure',
        },
      ],
    },
    /* Points 01 to 03 in Marc's words for this journey. Points 04 to 06 are
       the standard words every journey shares (the Swiss Elegance wording,
       the copy document's standard text S3; Marc's ruling of 7 December
       2026), as is the closing quote (lib/journeyDifference.ts). */
    difference: {
      // An intro line on every journey (Ishika's list of 12 December 2026).
      // This one is the copy document's suggestion for Southern Italy, which
      // Marc approved on 8 December 2026 (the client's list of 21 December 2026).
      intro: 'A more personal, thoughtfully paced and immersive way to experience Southern Italy.',
      items: [
        {
          title: 'Southern Italy Beyond the Expected',
          icon: 'compass',
          text: 'From the ancient olive groves and whitewashed villages of Puglia to the extraordinary cultural treasures of Matera, Lecce and the Amalfi Coast, our journey reveals a more authentic and personal side of Southern Italy, beyond its celebrated icons.',
        },
        {
          title: 'A Celebration of La Dolce Vita',
          icon: 'taste',
          text: 'Discover the extraordinary flavors, craftsmanship and traditions that define Southern Italian living. From authentic masseria lunches and passionate local artisans to exceptional dining experiences and moments overlooking the Mediterranean, our journey celebrates the Italian art of living well.',
        },
        {
          title: 'Exceptional Stays with a Sense of Place',
          icon: 'stay',
          text: 'Our carefully selected properties are an integral part of the journey itself, offering distinctive character, authentic regional identity and beautiful surroundings in which to relax, reconnect and embrace the destination.',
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
    // Marc: "guests should be able to indicate their interest in the Rome
    // extension and the Sicily journey directly from the Southern Italy
    // journey page"; the main journey stays the product booked.
    addOns: [
      {
        id: 'rome-extension',
        label: 'Optional Rome Extension (3 nights, with Pompeii)',
        detail: 'May 17 – 20 & October 11 – 14, 2027',
      },
      {
        id: 'soul-of-sicily',
        label: 'Continue to The Soul of Sicily',
        detail: rangesLine(sicilyDepartures),
      },
    ],
    addOn: {
      id: 'rome-extension',
      tab: 'Rome extension',
      kicker: 'Optional Rome Extension',
      title: 'The Eternal City',
      sub: 'History, Elegance & La Dolce Vita',
      intro: [
        'Few cities bring together history, culture, art, architecture and the pleasures of everyday life quite like Rome.',
        'Our optional three-night extension invites you to continue your Italian discoveries from the shores of Capri through the extraordinary archaeological treasures of ancient Pompeii to the magnificent Eternal City.',
        'Combining expertly guided discoveries of Rome’s remarkable heritage with meaningful time to explore independently, this extension offers a wonderful opportunity to experience one of the world’s most captivating cities at a thoughtfully relaxed pace.',
      ],
      days: [
        {
          n: 10,
          title: 'From Capri to Rome via Ancient Pompeii',
          subtitle: 'From Mediterranean shores to the Eternal City.',
          text: 'Depart Capri by private motorboat and continue to Pompeii, one of the world’s most extraordinary archaeological treasures.\n\nAccompanied by an expert local guide, discover the remarkably preserved remains of this ancient Roman city and gain fascinating insights into everyday life nearly two thousand years ago.\n\nContinue to Rome and settle into our elegant hotel, where the remainder of the evening is yours to enjoy.',
          overnight: 'Anantara Palazzo Naiadi Rome',
          meals: 'Breakfast & Lunch',
        },
        {
          n: 11,
          title: 'Ancient Rome, Curated',
          subtitle: 'Discovering the extraordinary legacy of an empire.',
          text: 'This morning, discover the magnificent heritage of ancient Rome accompanied by an expert local guide.\n\nExplore the iconic Colosseum and Roman Forum, bringing to life the remarkable stories, personalities and events that shaped one of history’s greatest civilizations.\n\nEnjoy the remainder of the day at leisure, allowing time to discover Rome’s beautiful piazzas, atmospheric streets and wonderful culinary scene independently.',
          overnight: 'Anantara Palazzo Naiadi Rome',
          meals: 'Breakfast',
        },
        {
          /* The evening as the copy document of 5 December 2026 words it,
             without the clock time ("no exact timings on the page"). */
          n: 12,
          title: 'Rome at Leisure & an Exclusive Evening at the Vatican',
          subtitle:
            'The luxury of time and a truly extraordinary encounter with artistic masterpieces.',
          text: 'Enjoy a leisurely day discovering Rome at your own pace. Wander through its enchanting piazzas and historic streets, explore elegant boutiques, savor an authentic Italian lunch or simply embrace the Roman art of la dolce vita.\n\nThis evening, one of the most extraordinary highlights of our Rome extension awaits: an exclusive after-hours tour of the Vatican Museums and the Sistine Chapel (St. Peter’s Basilica not included).\n\nOur privately guided, two-and-a-half-hour evening experience offers a rare opportunity to discover the Vatican’s magnificent galleries, extraordinary artistic treasures and Michelangelo’s breathtaking masterpieces away from the usual daytime crowds.\n\nImmerse yourself in centuries of art, history and spirituality in a more intimate and atmospheric setting — a truly privileged experience and an unforgettable finale to our Italian journey.',
          overnight: 'Anantara Palazzo Naiadi Rome',
          meals: 'Breakfast',
        },
        {
          n: 13,
          title: 'Arrivederci, Roma',
          text: 'Following breakfast, enjoy a comfortable transfer to Rome Airport for your onward journey.\n\nFor guests continuing to Sicily, our Peaks2Shores team would be delighted to assist with personalized arrangements connecting both journeys.',
          meals: 'Breakfast',
        },
      ],
      hotel: {
        name: 'Anantara Palazzo Naiadi Rome',
        place: 'Rome',
        nights: 3,
        hotelId: 'anantara-palazzo-naiadi-rome',
      },
      /* Marc's four, in his order. The Colosseum is the picture Ishika sent
         for this extension (her email of 12 December 2026). */
      photos: [
        { media: 'dr-italy-pompeii-ruins', label: 'Ancient Pompeii' },
        { media: 'dr-italy-rome-colosseum-spring', label: 'The Colosseum' },
        { media: 'dr-italy-rome-st-peters-dome', label: 'The Vatican' },
        { media: 'dr-italy-rome-piazza-navona-aerial', label: 'Piazza Navona' },
      ],
      adds: 'Adds 3 nights · 13 days in all',
      // Marc's table, in place of the "Adds" and "Dates" rows; the whole
      // journey in days alone (the copy document of 5 December 2026).
      facts: [
        { label: 'Extension', value: '3 nights' },
        { label: 'Total journey including Rome', value: '13 days' },
        { label: 'Spring 2027', value: 'May 17 – 20' },
        { label: 'Autumn 2027', value: 'October 11 – 14' },
        { label: 'Accommodation', value: 'Anantara Palazzo Naiadi Rome' },
      ],
      cta: 'Speak With Our Journey Specialists',
    },
    combinations: {
      title: 'Experience Southern Italy Your Way',
      intro:
        'Our two complementary Southern Italian journeys can be experienced independently or beautifully combined, with the option to extend your discoveries through the Eternal City of Rome. Choose the experience that inspires you most, and allow us to personalize the journey in between.',
      options: [
        {
          title: 'Experience La Dolce Vita in Southern Italy',
          length: '10 days',
          text: 'Puglia, Matera, Lecce, Sorrento, the Amalfi Coast and Capri.',
        },
        {
          title: 'Southern Italy & Rome',
          length: '13 days',
          text: 'Our signature Southern Italy journey followed by three nights in the Eternal City, including a discovery of ancient Pompeii.',
          href: '#rome-extension',
          cta: 'Discover Our Rome Extension',
        },
        {
          title: 'Southern Italy & Sicily',
          length: '10 + 8 days',
          text: 'Combine two signature journeys, with personalized arrangements connecting your Southern Italian and Sicilian discoveries.',
          href: '/journeys/soul-of-sicily',
          cta: 'Explore The Soul of Sicily',
        },
        {
          /* No button: the copy document of 5 December 2026 lists this way
             with a dash in its Button column. */
          title: 'The Ultimate Southern Italian Experience',
          length: '22 days',
          text: 'Southern Italy, our three-night Rome extension and The Soul of Sicily, with personalized transition arrangements between Rome and Sicily.',
        },
      ],
      dates: [
        {
          season: 'Spring 2027',
          rows: [
            { dates: 'May 8 – 17', label: 'Experience La Dolce Vita in Southern Italy' },
            { dates: 'May 17 – 20', label: 'Optional Rome Extension', kind: 'optional' },
            /* From the end of the Rome extension to the first day of The
               Soul of Sicily, whose dates are its own (rates.ts). */
            {
              dates: rangeOf({ start: '2027-05-20', end: sicilyDepartures[0].start }),
              label: 'Independent or personalized transition arrangements',
              kind: 'between',
            },
            { dates: rangeOf(sicilyDepartures[0]), label: 'The Soul of Sicily' },
          ],
        },
        {
          season: 'Autumn 2027',
          rows: [
            { dates: 'October 2 – 11', label: 'Experience La Dolce Vita in Southern Italy' },
            { dates: 'October 11 – 14', label: 'Optional Rome Extension', kind: 'optional' },
            /* The two days between Marc's Rome and Sicily dates (his review
               of 9 December 2026, under The Soul of Sicily), as in the spring. */
            {
              dates: rangeOf({ start: '2027-10-14', end: sicilyDepartures[1].start }),
              label: 'Independent or personalized transition arrangements',
              kind: 'between',
            },
            { dates: rangeOf(sicilyDepartures[1]), label: 'The Soul of Sicily' },
          ],
        },
      ],
      closing:
        'Why let your Italian adventure end here? Experience either journey independently or combine them for an unforgettable Southern Italian adventure, with or without our optional Rome extension.',
    },
    link: {
      kicker: 'Continue your discovery',
      slug: 'soul-of-sicily',
      title: 'The Soul of Sicily',
      places: 'Palermo, Agrigento and Taormina',
      text: 'Continue your discovery of Southern Italy with The Soul of Sicily, our beautifully curated eight-day journey through Palermo, Agrigento and Taormina. From Sicily’s extraordinary cultural heritage and ancient temples to its remarkable culinary traditions, volcanic landscapes and Mediterranean coastline, this complementary journey offers an entirely different perspective on the Italian way of life.',
      cta: 'Explore The Soul of Sicily',
      // After the ways to combine the journeys, where the live site has it (his review does not move it).
      after: 'combinations',
      /* The partner pattern of Swiss Elegance and Italy Uncovered (the
         composition), with four of The Soul of Sicily's own pictures in the
         order of its route: Palermo and Cefalù from its card, his Agrigento
         and Taormina photographs from its chapters (paragraphs 2489, 2503).
         He gives none for this section, so these are ours to confirm. */
      photos: [
        { media: 'dr-italy-palermo-maiolica-dome', label: 'Palermo' },
        { media: 'dr-italy-cefalu-aerial', label: 'Cefalù' },
        { media: 'dr-italy-agrigento-temple-of-concordia-aerial', label: 'Agrigento' },
        { media: 'dr-italy-taormina-panorama-aerial', label: 'Taormina' },
      ],
    },
    faq: [
      {
        question: 'Can I combine this journey with Rome or The Soul of Sicily?',
        answer:
          'Yes. Experience either journey independently or combine them, with or without our optional three-night Rome extension. For guests combining both journeys, our team can assist with the additional accommodation, transportation and personalized experiences required between them.',
      },
    ],
  },
};
