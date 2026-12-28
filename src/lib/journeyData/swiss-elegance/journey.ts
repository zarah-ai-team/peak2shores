import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { combineFaq, experience, type Journey } from '@/lib/journeyTypes';

/*
 * Swiss Elegance, Italian Lakes & Milanese Flair, in Marc's words (his
 * review of December 2026): the tagline, introduction, highlights and note,
 * four Signature Experiences, both chapters day by day, the Italian
 * extension and The Peaks2Shores Difference; the card's and the overview's
 * combine lines and the label of the Italy Uncovered band as in the client's
 * copy document of 5 December 2026. One departure, June 7 to 19, 2027 (Marc
 * gave the day it begins; its row is in rates.ts).
 *
 * The pictures of the round of 17 December 2026: the overview's collage
 * shows the four places the copy document names, set for the collage's
 * frames, the wide one Jungfrau Railways' own photograph, credited in
 * `photoCredits`; Chapter Two opens with the Milan photograph the client
 * offers for it; `moreJourneys` names the journeys under the page.
 *
 * The route: the six places the journey sleeps in, the main entries of the
 * hero's timeline (his paragraph 758); the places visited along the way
 * that the days name, of which Bern, Gstaad, Lavaux and Lake Orta stand on
 * the timeline too, lighter (the client's copy document of 5 December 2026,
 * "Along the way (lighter)"), and the Simplon Pass on the map only
 * (`timeline: false`); and shape points (`via`) that keep each leg in its
 * valley, over its pass or on the lake. Rail where the days
 * travel by train (the GoldenPass, the Valais to Zermatt, and the only way
 * out of car-free Zermatt, to Täsch), boat for the Lake Geneva cruise,
 * road for the rest. Chillon Castle, 3 km from Montreux, is a shape point:
 * as a marker it would sit on Montreux's. The days out by boat, rail and
 * mountain lift are drawn with their stay, in shape points only: Lake
 * Lucerne, the Bürgenstock and Mount Pilatus from Lucerne, Jungfraujoch
 * from Grindelwald and the Borromean Islands from Stresa.
 */
export const journey: Journey = {
  slug: 'swiss-elegance',
  n: 'No. 02',
  title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
  eyebrow: 'Switzerland ● Italy',
  lead: 'Lucerne to Milan',
  blurb:
    'From Switzerland’s majestic Alpine peaks, pristine lakes and charming villages to the timeless elegance of the Italian Lakes and the cosmopolitan flair of Milan.',
  country: 'Switzerland & Italy',
  mainCountry: 'Switzerland',
  /* "More journeys to discover" under this page, the three the client's copy
     document of 5 December 2026 names for it (part 12), in its order. */
  moreJourneys: ['italy-uncovered', 'adriatic-collection', 'dolce-vita-southern-italy'],
  /* The one place whose own photograph this page shows outside the hotel
     pop-ups: Jungfrau Railways (the Lauterbrunnen Valley, in the overview's
     collage). The client's email of 13 December 2026 gives the library and
     no credit line; the library's own terms of use ask for this notice. The
     wording is for the client to confirm. */
  photoCredits: ['© Jungfrau Railways'],
  region: 'Lucerne to Milan',
  coords: [8.31, 47.05],
  route: [
    // Days 2 and 3 from Lucerne, drawn lit from the start: by boat across
    // Lake Lucerne to Kehrsiten, below the Bürgenstock (its funicular, under
    // a kilometer, too short to draw), and back; then the Golden Round Trip,
    // by boat to Alpnachstad, up the cogwheel railway to Pilatus Kulm, down
    // by cable car and gondola to Kriens (the mountain's lifts drawn as rail,
    // as the key has no way of their own for them) and back to Lucerne by
    // road. So close to Lucerne the cruise is marked with a boat too.
    { name: 'Lucerne', coords: [8.3093, 47.0502], via: true },
    { name: 'via', coords: [8.333, 47.044], via: true, by: 'boat' },
    { name: 'via', coords: [8.355, 47.027], via: true, by: 'boat' },
    { name: 'Kehrsiten', coords: [8.371, 47.002], via: true, by: 'boat' },
    { name: 'via', coords: [8.355, 47.027], via: true, by: 'boat' },
    { name: 'via', coords: [8.333, 47.044], via: true, by: 'boat' },
    { name: 'Lucerne', coords: [8.3093, 47.0502], via: true, by: 'boat' },
    { name: 'via', coords: [8.333, 47.044], via: true, by: 'boat' },
    { name: 'via', coords: [8.348, 47.022], via: true, by: 'boat' },
    { name: 'via', coords: [8.343, 47.003], via: true, by: 'boat' },
    { name: 'Hergiswil', coords: [8.322, 46.987], via: true, by: 'boat', mark: true },
    { name: 'Acheregg', coords: [8.33, 46.978], via: true, by: 'boat' },
    { name: 'via', coords: [8.31, 46.966], via: true, by: 'boat' },
    { name: 'Alpnachstad', coords: [8.279, 46.956], via: true, by: 'boat' },
    { name: 'Pilatus Kulm', coords: [8.2546, 46.979], via: true, by: 'rail' },
    { name: 'Fräkmüntegg', coords: [8.27, 46.997], via: true, by: 'rail' },
    { name: 'Kriens', coords: [8.279, 47.031], via: true, by: 'rail' },
    { name: 'Lucerne', coords: [8.3093, 47.0502] },
    // By road through the Entlebuch and the Emmental to Bern (Day 4).
    { name: 'via', coords: [8.18, 47.036], via: true },
    { name: 'via', coords: [8.072, 47.058], via: true },
    { name: 'via', coords: [8.064, 46.993], via: true },
    { name: 'via', coords: [8.017, 46.952], via: true },
    { name: 'via', coords: [7.935, 46.913], via: true },
    { name: 'via', coords: [7.786, 46.94], via: true },
    { name: 'via', coords: [7.638, 46.906], via: true },
    { name: 'via', coords: [7.563, 46.93], via: true },
    { name: 'Bern', coords: [7.4474, 46.948], step: 'next' },
    // By road to Thun, along the south shore of Lake Thun to Interlaken and
    // up the Lütschine valley to Grindelwald.
    { name: 'via', coords: [7.49, 46.928], via: true, by: 'road' },
    { name: 'via', coords: [7.561, 46.873], via: true, by: 'road' },
    { name: 'via', coords: [7.583, 46.82], via: true, by: 'road' },
    { name: 'via', coords: [7.628, 46.758], via: true, by: 'road' },
    { name: 'via', coords: [7.655, 46.727], via: true, by: 'road' },
    { name: 'via', coords: [7.68, 46.686], via: true, by: 'road' },
    { name: 'via', coords: [7.7, 46.674], via: true, by: 'road' },
    { name: 'via', coords: [7.775, 46.653], via: true, by: 'road' },
    { name: 'via', coords: [7.808, 46.661], via: true, by: 'road' },
    { name: 'via', coords: [7.858, 46.684], via: true, by: 'road' },
    { name: 'via', coords: [7.872, 46.664], via: true, by: 'road' },
    { name: 'via', coords: [7.901, 46.632], via: true, by: 'road' },
    { name: 'via', coords: [7.95, 46.637], via: true, by: 'road' },
    // Day 5 from Grindelwald: up by the Eiger Express and the Jungfrau
    // Railway to Jungfraujoch, down to Kleine Scheidegg, by mountain railway
    // to Wengen and Lauterbrunnen, and back to Grindelwald by rail.
    { name: 'Grindelwald', coords: [8.0413, 46.6242], via: true, by: 'road' },
    { name: 'Grindelwald Terminal', coords: [8.0317, 46.6196], via: true, by: 'road' },
    { name: 'Eigergletscher', coords: [7.9746, 46.5754], via: true, by: 'rail' },
    { name: 'Eismeer', coords: [8.007, 46.562], via: true, by: 'rail' },
    { name: 'Jungfraujoch', coords: [7.9853, 46.5474], via: true, by: 'rail' },
    { name: 'Eismeer', coords: [8.007, 46.562], via: true, by: 'rail' },
    { name: 'Eigergletscher', coords: [7.9746, 46.5754], via: true, by: 'rail' },
    { name: 'Kleine Scheidegg', coords: [7.9614, 46.5853], via: true, by: 'rail' },
    { name: 'Wengen', coords: [7.9217, 46.6055], via: true, by: 'rail' },
    { name: 'Lauterbrunnen', coords: [7.909, 46.5985], via: true, by: 'rail' },
    { name: 'Zweilütschinen', coords: [7.901, 46.632], via: true, by: 'rail' },
    { name: 'via', coords: [7.95, 46.637], via: true, by: 'rail' },
    { name: 'Grindelwald', coords: [8.0413, 46.6242], by: 'rail' },
    // Day 6 by rail: down to Interlaken, then the GoldenPass along Lake
    // Thun and up the Simmental to Gstaad.
    { name: 'via', coords: [7.95, 46.637], via: true },
    { name: 'via', coords: [7.901, 46.632], via: true },
    { name: 'via', coords: [7.872, 46.664], via: true },
    { name: 'via', coords: [7.858, 46.684], via: true },
    { name: 'via', coords: [7.808, 46.661], via: true },
    { name: 'via', coords: [7.775, 46.653], via: true },
    { name: 'via', coords: [7.7, 46.674], via: true },
    { name: 'via', coords: [7.68, 46.686], via: true },
    { name: 'via', coords: [7.64, 46.676], via: true },
    { name: 'via', coords: [7.555, 46.66], via: true },
    { name: 'via', coords: [7.39, 46.628], via: true },
    { name: 'via', coords: [7.373, 46.555], via: true },
    { name: 'via', coords: [7.31, 46.517], via: true },
    { name: 'Gstaad', coords: [7.2856, 46.475], by: 'rail', step: 'next' },
    // The GoldenPass on to Montreux, by Château-d'Oex and Les Avants.
    { name: 'via', coords: [7.26, 46.49], via: true },
    { name: 'via', coords: [7.21, 46.488], via: true },
    { name: 'via', coords: [7.132, 46.474], via: true },
    { name: 'via', coords: [7.046, 46.488], via: true },
    { name: 'via', coords: [6.97, 46.47], via: true },
    { name: 'via', coords: [6.944, 46.455], via: true },
    { name: 'via', coords: [6.925, 46.445], via: true },
    { name: 'Montreux', coords: [6.9106, 46.4312], by: 'rail' },
    // Day 7: the first-class cruise along Lake Geneva to Lutry, off shore.
    { name: 'via', coords: [6.87, 46.438], via: true },
    { name: 'via', coords: [6.835, 46.452], via: true },
    { name: 'via', coords: [6.79, 46.465], via: true },
    { name: 'via', coords: [6.745, 46.478], via: true },
    { name: 'via', coords: [6.71, 46.49], via: true },
    { name: 'Lavaux', coords: [6.6868, 46.5025], by: 'boat', step: 'next' },
    // By road along the shore to Chillon Castle, then by train up the Rhône
    // valley to Visp and the Mattertal to Zermatt.
    { name: 'via', coords: [6.728, 46.491], via: true, by: 'road' },
    { name: 'via', coords: [6.779, 46.478], via: true, by: 'road' },
    { name: 'via', coords: [6.843, 46.463], via: true, by: 'road' },
    { name: 'via', coords: [6.893, 46.443], via: true, by: 'road' },
    { name: 'via', coords: [6.912, 46.434], via: true, by: 'road' },
    { name: 'via', coords: [6.925, 46.424], via: true, by: 'road' },
    { name: 'Chillon Castle', coords: [6.9275, 46.4142], via: true, by: 'road' },
    { name: 'via', coords: [6.927, 46.397], via: true },
    { name: 'via', coords: [6.969, 46.317], via: true },
    { name: 'via', coords: [7.009, 46.252], via: true },
    { name: 'via', coords: [7.003, 46.218], via: true },
    { name: 'via', coords: [7.072, 46.103], via: true },
    { name: 'via', coords: [7.224, 46.172], via: true },
    { name: 'via', coords: [7.358, 46.228], via: true },
    { name: 'via', coords: [7.534, 46.292], via: true },
    { name: 'via', coords: [7.633, 46.31], via: true },
    { name: 'via', coords: [7.8, 46.31], via: true },
    { name: 'via', coords: [7.882, 46.294], via: true },
    { name: 'via', coords: [7.872, 46.234], via: true },
    { name: 'via', coords: [7.804, 46.177], via: true },
    { name: 'via', coords: [7.783, 46.099], via: true },
    { name: 'via', coords: [7.778, 46.069], via: true },
    { name: 'Zermatt', coords: [7.7491, 46.0207], by: 'rail' },
    // Day 9: by train to Täsch (Zermatt is car-free), then by road down the
    // Mattertal to Brig and over the Simplon Pass.
    { name: 'via', coords: [7.778, 46.069], via: true, by: 'rail' },
    { name: 'via', coords: [7.783, 46.099], via: true },
    { name: 'via', coords: [7.804, 46.177], via: true },
    { name: 'via', coords: [7.872, 46.234], via: true },
    { name: 'via', coords: [7.882, 46.294], via: true },
    { name: 'via', coords: [7.99, 46.316], via: true },
    { name: 'via', coords: [8.02, 46.305], via: true },
    { name: 'via', coords: [8.045, 46.275], via: true },
    { name: 'Simplon Pass', coords: [8.0306, 46.2511], timeline: false, step: 'next' },
    // Down through Gondo and Domodossola to Lake Orta's eastern shore.
    { name: 'via', coords: [8.056, 46.196], via: true },
    { name: 'via', coords: [8.141, 46.196], via: true },
    { name: 'via', coords: [8.25, 46.207], via: true },
    { name: 'via', coords: [8.3, 46.152], via: true },
    { name: 'via', coords: [8.292, 46.116], via: true },
    { name: 'via', coords: [8.26, 46.022], via: true },
    { name: 'via', coords: [8.29, 45.99], via: true },
    { name: 'via', coords: [8.416, 45.968], via: true },
    { name: 'via', coords: [8.432, 45.928], via: true },
    { name: 'via', coords: [8.405, 45.877], via: true },
    { name: 'via', coords: [8.412, 45.818], via: true },
    { name: 'Lake Orta', coords: [8.4071, 45.7975], step: 'next' },
    // Over the hills by Armeno and Gignese to Stresa.
    { name: 'via', coords: [8.44, 45.82], via: true, by: 'road' },
    { name: 'via', coords: [8.508, 45.865], via: true, by: 'road' },
    // Day 10 from Stresa: by private boat to Isola Bella, Isola Madre and
    // Isola dei Pescatori, and back; too small at the map's scale to see,
    // so marked with a boat.
    { name: 'Stresa', coords: [8.5378, 45.8839], via: true, by: 'road' },
    { name: 'Isola Bella', coords: [8.5264, 45.8956], via: true, by: 'boat' },
    { name: 'Isola Madre', coords: [8.5431, 45.9111], via: true, by: 'boat', mark: true },
    { name: 'Isola dei Pescatori', coords: [8.5172, 45.8997], via: true, by: 'boat' },
    { name: 'Stresa', coords: [8.5378, 45.8839], by: 'boat' },
    // Day 11: by road along Lake Maggiore to Arona, then to Milan.
    { name: 'via', coords: [8.57, 45.84], via: true },
    { name: 'via', coords: [8.54, 45.792], via: true },
    { name: 'via', coords: [8.556, 45.758], via: true },
    { name: 'via', coords: [8.63, 45.72], via: true },
    { name: 'via', coords: [8.79, 45.66], via: true },
    { name: 'via', coords: [8.92, 45.6], via: true },
    { name: 'via', coords: [9.04, 45.53], via: true },
    { name: 'Milan', coords: [9.19, 45.4642] },
  ],
  /* The card's Itinerary, two lines by country (Marc's review of December 2026). */
  cardRoute: [
    { lead: 'Switzerland', stops: ['Lucerne', 'Grindelwald', 'Montreux', 'Zermatt'] },
    { lead: 'Italy', stops: ['Stresa', 'Milan'] },
  ],
  /* The card's combine line (the client's copy document of 5 December 2026):
     "Continue with Italy Uncovered for a 21-day journey." The partner's name
     is its card's own, a link to its page. The word joiner keeps "21-day"
     on one line. */
  cardCombine: {
    before: 'Continue with ',
    slug: 'italy-uncovered',
    after: ' for a 21-\u2060day journey.',
  },
  days: 13,
  // The one departure: it begins June 7, 2027 (Marc's ruling of 7 December
  // 2026) and Day 13 is June 19, the day Italy Uncovered begins. Its row,
  // status and price are in rates.ts.
  departure: 'June 2027',
  departureWindow: 'June 7 – 19, 2027',
  departureISO: '2027-06-07',
  departureMonths: ['2027-06'],
  departures: [{ start: '2027-06-07', end: '2027-06-19' }],
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Mountains & Lakes', 'Culture', 'Food & Wine'],
  tags: ['Mountains & Lakes', 'Culture'],
  listMedia: 'se-list',
  cardMedia: 'se-card',
  heroMedia: 'se-hero',
  featured: true,
  seo: {
    title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
    description:
      '13 days from Lucerne to Milan for 10–18 guests: Swiss lakes and Alps, Lake Maggiore and Milan, with an optional 8-night Italian extension.',
  },
  flyer: {
    included: experience,
    // Under the title in the hero; the card and the Journey Book read the
    // same words (`book.tagline` in card.ts).
    tagline: 'Where Storybook Villages Meet Italy’s Stunning Contrasts',
    // The overview's headline, under its label "The journey · Lucerne to
    // Milan" (the client's copy document of 5 December 2026).
    introTitle: 'Where Storybook Villages Meet Italy’s Stunning Contrasts',
    intro: [
      'From Switzerland’s pristine lakes, majestic Alpine peaks and storybook villages to the timeless elegance of the Italian Lakes and the cosmopolitan flair of Milan, this personally curated journey celebrates two countries of extraordinary beauty and captivating contrasts.',
      'Experience legendary mountain railways, scenic lake cruises, historic cities, celebrated vineyards and exceptional culinary traditions. Discover authentic Alpine hamlets, journey across spectacular mountain passes and unwind in handpicked luxury hotels that reflect the distinctive character of each destination.',
      'Inspired by our founder’s Swiss heritage, this journey is a particularly personal expression of the Peaks2Shores philosophy.',
    ],
    // The combine line under the introduction, the partner's name linked to
    // its band on this page (the client's copy document: "Links to section 6").
    // The word joiner keeps "21-day" on one line.
    introNote: {
      text: 'Continue into Emilia-\u2060Romagna, Lake Garda and Venice with Italy Uncovered, for a 21-\u2060day journey.',
      link: { words: 'Italy Uncovered', href: '#extension' },
    },
    // The overview's collage: the four places the client's copy document
    // names (5 December 2026: "Lucerne · the Jungfrau region or Zermatt with
    // the Matterhorn · Lavaux / Lake Geneva · Lake Maggiore or Milan"), set
    // for the collage's frames. Lucerne, large on the left; Chillon Castle on
    // Lake Geneva and Milan's Duomo in the two small frames; and in the wide,
    // low frame the Lauterbrunnen Valley of Day 5, Jungfrau Railways' own
    // wide photograph (its credit is in `photoCredits`). None is a Signature
    // Experience's or a chapter's picture; the Duomo is the Milan stay's
    // too, far down the page, as the journey has two photographs of Milan
    // and two of Lake Maggiore for five places on this page. Until
    // 17 December 2026: 'dest-private' (the Eiger above Grindelwald) and
    // 'se-zermatt' in the small frames and 'se-milan' in the wide one, which
    // cut the cathedral.
    introPhotos: [
      'dr-switzerland-lucerne-water-tower',
      'dr-switzerland-montreux-chillon-castle',
      'se-milan',
      'dr-switzerland-lauterbrunnen-valley-staubbach-falls',
    ],
    marcNote: {
      quote:
        'Switzerland is where my own journey began. Sharing the extraordinary beauty of my homeland, its traditions and some of my favorite places and experiences is something particularly close to my heart. Combined with the effortless elegance of northern Italy, this journey captures the very essence of Peaks2Shores.',
    },
    highlights: [
      'Discover the beauty of Lake Lucerne, the iconic Bürgenstock Resort and the spectacular mountain landscapes of Mount Pilatus.',
      'Explore Switzerland’s historic capital of Bern and journey to Jungfraujoch – Top of Europe, complemented by the charming Alpine village of Wengen and the spectacular Lauterbrunnen Valley.',
      'Travel first class aboard the panoramic GoldenPass railway, with a leisurely stop in the sophisticated Alpine resort of Gstaad.',
      'Savor exceptional Swiss wines in the UNESCO-listed Lavaux vineyards, enjoy panoramic dining overlooking Lake Geneva and discover historic Chillon Castle.',
      'Experience authentic Alpine life in Zermatt, explore the traditional hamlets of Furi and cross into Italy via the spectacular Simplon Pass.',
      'Embrace the timeless elegance of Lake Maggiore, the magnificent Borromean Islands and the sophisticated lifestyle of Milan.',
    ],
    signature: {
      intro:
        'Extraordinary moments, thoughtfully selected to capture the very essence of our journey through Switzerland and northern Italy.',
      items: [
        {
          title: 'Mount Pilatus – The Spectacular Golden Round Trip',
          text: 'Cruise across the pristine waters of Lake Lucerne, ascend Mount Pilatus aboard the world’s steepest cogwheel railway and enjoy lunch surrounded by breathtaking Alpine panoramas before descending by spectacular cable car and panoramic gondola.',
          media: 'dr-switzerland-pilatus-summit-aerial',
          pillar: 'adventure',
        },
        {
          title: 'An Extraordinary Journey to the Top of Europe',
          text: 'Ascend aboard legendary mountain railways to Jungfraujoch, discovering a spectacular world of eternal snow, glaciers and majestic Alpine peaks at 11,332 feet (3,454 m).',
          media: 'dr-switzerland-jungfraujoch-sphinx-observatory',
          pillar: 'adventure',
        },
        {
          title: 'Fine Wines & Dining Above the Swiss Riviera',
          text: 'Savor distinctive Swiss wines among the UNESCO-listed vineyards of Lavaux, complemented by a memorable lunch overlooking Lake Geneva and the Alps.',
          media: 'dr-switzerland-lavaux-vineyard-terraces',
          pillar: 'taste',
        },
        {
          title: 'The Timeless Romance of the Borromean Islands',
          text: 'Discover the magnificent island palaces and enchanting gardens of Lake Maggiore, an extraordinary expression of Italian elegance and la dolce vita.',
          media: 'dr-italy-stresa-isola-bella-aerial',
          pillar: 'discover',
        },
      ],
    },
    parts: [
      {
        title: 'Chapter One – The Magic of Switzerland',
        subtitle: 'Enchanting Lakes, Majestic Alpine Peaks & Timeless Traditions',
        // The chapter's large picture (ruling R28; GEN-054), a wide view from
        // Marc's Drive that the page shows nowhere else: Lake Lucerne, where
        // the journey begins, and the Alps beyond it (Day 2's "views across
        // the lake and surrounding mountains"). For him to confirm.
        photos: ['dr-switzerland-rigi-lake-view'],
        stays: [
          {
            place: 'Lucerne',
            nights: 3,
            tagline:
              'Three nights at Hotel Schweizerhof Luzern, discovering the timeless charm of historic Lucerne, its spectacular lakeside setting and surrounding Alpine landscapes.',
            doing: [],
            media: 'dr-switzerland-lake-lucerne-passenger-ship',
            days: [
              {
                n: 1,
                title: 'Welcome to Switzerland',
                text: 'Upon arrival at Zurich Airport, journey to beautiful Lucerne, nestled between pristine lakeshores and majestic Alpine peaks.\n\nSettle into our historic lakeside grand hotel and enjoy time to unwind before coming together for a memorable welcome dinner, a wonderful introduction to Swiss hospitality and the extraordinary journey ahead.',
                overnight: 'Hotel Schweizerhof Luzern',
                meals: 'Dinner',
              },
              {
                n: 2,
                title: 'Lake Lucerne & Bürgenstock Elegance',
                text: 'Cruise first class across the shimmering waters of Lake Lucerne before ascending by historic funicular to the iconic Bürgenstock Resort.\n\nEnjoy breathtaking views across the lake and surrounding mountains, complemented by a leisurely lunch at this celebrated resort.\n\nReturn to Lucerne for an afternoon and evening at leisure, allowing time to explore independently or simply enjoy the exceptional surroundings of our hotel.',
                overnight: 'Hotel Schweizerhof Luzern',
                meals: 'Breakfast, Lunch',
              },
              {
                n: 3,
                title: 'Historic Lucerne & the Majesty of Mount Pilatus',
                text: 'Our adventure begins with the spectacular Golden Round Trip to Mount Pilatus, combining a scenic lake cruise with an ascent aboard the world’s steepest cogwheel railway.\n\nEnjoy an Alpine lunch at Pilatus Kulm, surrounded by extraordinary mountain panoramas, before descending aboard the Dragon Ride cable car and panoramic gondola.\n\nBack in Lucerne, discover the beautifully preserved Old Town, historic squares and iconic Chapel Bridge during a guided walking tour.\n\nThis evening, savor Swiss culinary traditions at the historic Zunfthausrestaurant Pfistern.',
                overnight: 'Hotel Schweizerhof Luzern',
                meals: 'Breakfast, Lunch, Dinner',
              },
            ],
          },
          {
            place: 'Grindelwald',
            nights: 2,
            tagline:
              'Two nights at Bergwelt Grindelwald, immersed in the spectacular mountain landscapes of the Jungfrau region beneath the legendary Eiger.',
            doing: [],
            media: 'se-grindelwald',
            days: [
              {
                n: 4,
                title: 'Switzerland’s Historic Capital & the Bernese Alps',
                text: 'Depart Lucerne for Bern, Switzerland’s charming capital, where a guided walking tour reveals the medieval streets, historic arcades and distinctive character of its beautifully preserved Old Town.\n\nEnjoy lunch at Altes Tramdepot before continuing into the spectacular landscapes of the Bernese Oberland.\n\nOur home for the next two nights is the contemporary Bergwelt Grindelwald, surrounded by some of Switzerland’s most iconic mountain scenery.\n\nEnjoy the remainder of the evening at leisure.',
                overnight: 'Bergwelt Grindelwald',
                meals: 'Breakfast, Lunch',
              },
              {
                n: 5,
                title: 'Top of Europe, Alpine Villages & Waterfall Valleys',
                text: 'An extraordinary day of Alpine discoveries awaits as we ascend aboard the Eiger Express and legendary Jungfrau Railway to Jungfraujoch – Top of Europe.\n\nAt 11,332 feet (3,454 m) above sea level, discover a spectacular world of snow-covered peaks, glaciers and breathtaking panoramas.\n\nDescend to Kleine Scheidegg for lunch at leisure before continuing by mountain railway to the charming car-free village of Wengen.\n\nEnjoy time to explore before descending into the spectacular Lauterbrunnen Valley, where dramatic cliffs and the iconic Staubbach Falls provide a fitting conclusion to our day of discovery.\n\nReturn to Grindelwald by scenic railway.',
                overnight: 'Bergwelt Grindelwald',
                // Marc's line adds "dinner inclusion to be confirmed": until
                // he confirms, the dinner is not shown as included.
                meals: 'Breakfast',
              },
            ],
          },
          {
            place: 'Montreux',
            nights: 1,
            tagline:
              'One night at Fairmont Le Montreux Palace, combining legendary scenic rail travel with the timeless elegance of the Swiss Riviera.',
            doing: [],
            media: 'se-montreux',
            days: [
              {
                n: 6,
                title: 'The GoldenPass, Glamorous Gstaad & the Swiss Riviera',
                text: 'Today, the journey itself becomes one of our most memorable experiences.\n\nTravel first class aboard Switzerland’s panoramic GoldenPass railway through picturesque villages, rolling Alpine meadows and majestic mountain landscapes.\n\nEnjoy a leisurely stop in Gstaad, renowned for its traditional chalet architecture and understated sophistication, with time for lunch and independent exploration.\n\nContinue by panoramic train to Montreux on the shores of Lake Geneva, where our magnificent Belle Époque grand hotel awaits.\n\nWith our luggage transferred directly to the hotel, the evening is yours to enjoy the relaxed elegance of the Swiss Riviera.',
                overnight: 'Fairmont Le Montreux Palace',
                meals: 'Breakfast',
              },
            ],
          },
          {
            place: 'Zermatt',
            nights: 2,
            tagline:
              'Two nights at The Omnia, discovering authentic Alpine traditions and the charm of car-free Zermatt beneath Switzerland’s iconic Matterhorn.',
            doing: [],
            media: 'dr-switzerland-zermatt-guests-matterhorn-flag',
            days: [
              {
                n: 7,
                title: 'Storied Vineyards, Medieval Castles & the Allure of Zermatt',
                text: 'Begin the day with a scenic first-class cruise along Lake Geneva, arriving in Lutry beneath the UNESCO-listed terraced vineyards of Lavaux.\n\nDiscover Switzerland’s distinctive winemaking traditions during a tasting at Domaine du Daley, followed by a memorable lunch at Le Deck, overlooking the vineyards, lake and distant Alpine peaks.\n\nContinue to the magnificent Chillon Castle for a guided journey through centuries of Swiss history.\n\nOur adventure then takes us into the heart of the Valais region, arriving by train in the legendary car-free mountain village of Zermatt.\n\nConclude the day with a traditional Swiss dinner.',
                overnight: 'The Omnia',
                meals: 'Breakfast, Lunch, Dinner',
              },
              {
                n: 8,
                title: 'Authentic Alpine Life & the Luxury of Time',
                text: 'Discover a more intimate side of Zermatt as we ascend aboard the Matterhorn Express to Furi.\n\nExplore traditional Alpine hamlets, historic wooden barns and picturesque mountain landscapes before continuing on foot to the dramatic Gorner Gorge, where glacial waters have sculpted remarkable rock formations over centuries.\n\nReturn to Zermatt for an afternoon and evening entirely at leisure. Explore the charming car-free village, discover its boutiques and cafés or unwind in the exceptional surroundings of our mountain retreat.',
                overnight: 'The Omnia',
                meals: 'Breakfast',
                // The copy document of 5 December 2026: "Optional, at additional cost:
                // excursions to Gornergrat or Matterhorn Glacier Paradise." The page
                // prints the label "Optional" itself.
                optional:
                  'At additional cost: excursions to Gornergrat or Matterhorn Glacier Paradise.',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Two – The Italian Lakes & Milan',
        subtitle: 'Lakeside Elegance, La Dolce Vita & Cosmopolitan Flair',
        // The chapter's large picture, one of the two wide ones the client
        // offers for it (Ishika's email of 12 December 2026: "Lake Maggiore
        // … or Milan"): Milan, the Piazza del Duomo at sunset. Her Lake
        // Maggiore picture ('dr-italy-lake-maggiore-isola-bella-alps') is
        // the photograph of Signature Experience 04, so it would show twice
        // on this page, both times large. The Milan one is the flyer's Milan
        // photograph in full, so the Milan stay below shows another.
        photos: ['dr-italy-milan-duomo-piazza-sunset'],
        stays: [
          {
            place: 'Stresa & Lake Maggiore',
            nights: 2,
            tagline:
              'Two nights on the enchanting shores of Lake Maggiore, discovering the timeless romance of the Italian Lakes, magnificent island palaces and exquisite gardens.',
            doing: [],
            // Isola Bella at dusk: the aerial is Signature Experience 04's
            // and a hero slide (SE-065).
            media: 'se-stresa-dusk',
            days: [
              {
                n: 9,
                title: 'From Majestic Alpine Peaks to Michelin-Starred Italian Indulgence',
                text: 'Bid farewell to Zermatt as we journey through the spectacular landscapes of the Swiss Alps, crossing the historic Simplon Pass into northern Italy.\n\nDiscover one of the region’s lesser-known treasures, the enchanting Lake Orta, where an exceptional tasting menu with expertly paired wines awaits us at a Michelin-starred restaurant. Savor the creativity and culinary traditions of northern Italy in an intimate and picturesque lakeside setting.\n\nContinue to Stresa on the shores of magnificent Lake Maggiore, our home for the next two nights. Enjoy the remainder of the afternoon at leisure, exploring the charming lakeside town or unwinding in the elegant surroundings of our hotel.\n\nThis evening, come together for a delightful Italian welcome dinner at Villa e Palazzo Aminta, celebrating the beginning of our Italian discoveries.\n\nFrom majestic Alpine peaks to enchanting Italian lakeshores, today beautifully captures the very essence of Peaks2Shores.',
                overnight: 'Villa e Palazzo Aminta, Stresa',
                meals: 'Breakfast, Lunch, Dinner',
              },
              {
                n: 10,
                title: 'Island Palaces, Enchanting Gardens & Italian Lakeside Living',
                text: 'Discover the timeless beauty of Lake Maggiore during an exclusive, privately guided exploration of the magnificent Borromean Islands, traveling between the islands aboard our private boat.\n\nExplore the extraordinary Baroque palace and magnificent terraced gardens of Isola Bella, as well as the enchanting botanical gardens and historic residence of Isola Madre.\n\nEnjoy a leisurely lunch with wine pairings on the picturesque Isola dei Pescatori, a charming island that has retained much of its traditional fishing village character.\n\nFollowing our island discoveries, return to Villa e Palazzo Aminta for the remainder of the afternoon and evening at leisure. Unwind in the elegant surroundings of our hotel or explore the charming streets and waterfront of Stresa at your own pace.',
                overnight: 'Villa e Palazzo Aminta, Stresa',
                meals: 'Breakfast, Lunch',
              },
            ],
          },
          {
            place: 'Milan',
            nights: 2,
            tagline:
              'Two nights at Palazzo Cordusio Gran Meliá, discovering Milan’s extraordinary architectural and cultural heritage, celebrated culinary traditions and sophisticated cosmopolitan lifestyle.',
            doing: [],
            // The Duomo's facade under an evening sky. Until 17 December 2026
            // the flyer's Milan photograph ('se-milan-flyer'): it is a crop
            // of the wide photograph that now opens this chapter, so the two
            // would show the same picture one under the other.
            media: 'se-milan',
            days: [
              {
                n: 11,
                title: 'From Lakeside Romance to Milanese Sophistication',
                text: 'Bid farewell to the enchanting shores of Lake Maggiore as we journey to Milan, Italy’s celebrated capital of fashion, design and sophisticated urban living.\n\nDiscover the city’s most iconic landmarks during a privately guided exploration, including the magnificent Duomo and its spectacular rooftop terraces, as well as the legendary Teatro alla Scala, one of the world’s most celebrated opera houses.\n\nEnjoy lunch and the remainder of the afternoon at leisure, with time to discover Milan’s elegant boutiques, historic streets and vibrant café culture or simply unwind in the luxurious surroundings of our hotel.\n\nAs evening unfolds, embrace the art of the Italian aperitivo with rooftop cocktails overlooking the Milanese skyline, followed by an exceptional and stylish dinner.',
                overnight: 'Palazzo Cordusio Gran Meliá, Milan',
                meals: 'Breakfast, Dinner',
              },
              {
                n: 12,
                title: 'The Luxury of Time – Milan, Your Way',
                text: 'Today is entirely yours to experience Milan at your own pace.\n\nDiscover the prestigious boutiques of the Quadrilatero della Moda, wander through the charming artistic neighborhood of Brera, explore the city’s museums and galleries or linger over an espresso in one of its elegant historic cafés.\n\nAlternatively, simply enjoy the exceptional surroundings of Palazzo Cordusio and embrace the Italian art of dolce far niente – the sweetness of doing nothing.\n\nThis evening, come together for a memorable farewell dinner at a traditional Milanese restaurant in the atmospheric Navigli district.\n\nSavor authentic regional specialties and Italian wines as we celebrate our extraordinary journey from Switzerland’s majestic Alpine peaks to the enchanting Italian Lakes and the sophisticated streets of Milan.',
                overnight: 'Palazzo Cordusio Gran Meliá, Milan',
                meals: 'Breakfast, Dinner',
              },
              {
                n: 13,
                title: 'Arrivederci, Italia – or Let the Journey Continue',
                text: 'Enjoy a leisurely final breakfast before bidding farewell to Milan and transferring to the airport for your onward journey, taking with you unforgettable memories of Switzerland and northern Italy.',
                meals: 'Breakfast',
                optional:
                  'For those wishing to continue their Italian discoveries, our optional eight-night Italy Uncovered – Emilia-\u2060Romagna, Lake Garda & Venice journey offers a seamless continuation into the culinary heart of Italy, its legendary automotive heritage, enchanting lakeside landscapes and the timeless romance of Venice.',
              },
            ],
          },
        ],
      },
    ],
    // Marc's review of 23 Nov 2026: Hotel Schweizerhof Luzern, The Omnia and
    // Villa e Palazzo Aminta in place of the Mandarin Oriental Palace, the
    // Grand Hotel Zermatterhof and Hotel La Palma. Bergwelt Grindelwald as
    // his review of December 2026 names it. The addresses are the hotels'
    // own, as in their records (data/hotels). The section opens with the
    // line every journey shares (the client's rulings of 7 and 12 December
    // 2026), so no `staysIntro` is set here.
    hotels: [
      {
        place: 'Lucerne',
        name: 'Hotel Schweizerhof Luzern',
        url: 'https://www.schweizerhof-luzern.ch/en',
      },
      {
        place: 'Grindelwald',
        name: 'Bergwelt Grindelwald',
        url: 'https://bergwelt-grindelwald.com/en/',
      },
      {
        place: 'Montreux',
        name: 'Fairmont Le Montreux Palace',
        url: 'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
      },
      { place: 'Zermatt', name: 'The Omnia', url: 'https://the-omnia.com/en' },
      { place: 'Stresa', name: 'Villa e Palazzo Aminta', url: 'https://www.villa-aminta.it/' },
      {
        place: 'Milan',
        name: 'Palazzo Cordusio Gran Meliá',
        url: 'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
      },
    ],
    extension: {
      tab: 'Italian extension',
      kicker: 'Let the journey continue',
      row: 'Continue from Milan with Italy Uncovered',
      tag: '+8 nights',
      title: 'Italy Uncovered',
      // Shown only if Italy Uncovered's card tagline cannot be read; the
      // same line as that tagline (the client's list of 21 December 2026).
      sub: 'Discovering Italy Through Its Flavors, Craftsmanship & Timeless Beauty',
      text: 'Extend your journey into the culinary heart of Emilia-\u2060Romagna, discover Italy’s legendary automotive heritage, embrace the lakeside elegance of Lake Garda and conclude with the timeless romance of Venice.\n\nAvailable as an optional eight-\u2060night extension or as a standalone Peaks2Shores journey.',
      route: [
        { place: 'Bologna & Emilia-Romagna', nights: 3 },
        { place: 'Lake Garda', nights: 2 },
        { place: 'Venice', nights: 3 },
      ],
      adds: 'Adds 8 nights · 21 days in all',
      combo: 'Swiss Elegance + Italy Uncovered',
      slug: 'italy-uncovered',
      cta: 'Explore Italy Uncovered',
      // The three pictures kept, Bologna alone replaced by Marc's (his
      // review of December 2026, paragraph 955): Lake Garda and Venice stay
      // as they were.
      photos: [
        { media: 'dr-italy-bologna-rooftops-aerial', label: 'Bologna' },
        { media: 'ie-garda', label: 'Lake Garda' },
        { media: 'ac-venice-flyer', label: 'Venice' },
      ],
    },
    difference: {
      intro:
        'A more personal, thoughtfully paced and immersive way to experience Switzerland and northern Italy.',
      items: [
        {
          title: 'Two Countries. Extraordinary Contrasts.',
          icon: 'globe',
          text: 'From Switzerland’s majestic Alpine peaks and pristine lakes to the effortless elegance of northern Italy, discover two distinctive cultures within one beautifully connected journey.',
        },
        {
          title: 'Inspired by Our Founder’s Swiss Heritage',
          icon: 'peaks',
          text: 'A particularly personal journey inspired by our founder’s homeland, bringing together cherished destinations, authentic discoveries and meaningful experiences beyond the conventional tourist routes.',
        },
        {
          title: 'The Journey Is Part of the Experience',
          icon: 'rail',
          text: 'First-class panoramic trains, scenic lake cruises, legendary mountain railways and spectacular Alpine passes transform the journey between destinations into some of its most memorable experiences.',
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
    faq: [combineFaq],
  },
};
