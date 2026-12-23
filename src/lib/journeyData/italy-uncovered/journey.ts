import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey } from '@/lib/journeyTypes';
// The one tagline, typed once: the card's and the hero's.
import { book } from './card';

/*
 * Italy Uncovered, as Marc sets it out in his review of 9 December 2026
 * (section 2, paragraphs 1104-1505), from Liberty Italy's itinerary of
 * 30 November 2026. His words throughout: the overview, his note, the
 * highlights, the four signature experiences, the three chapters and their
 * days, the stays and The Peaks2Shores Difference. A journey in its own
 * right that can also follow Swiss Elegance (paragraph 1107), so the hero
 * carries no line about the extension (paragraph 1115) and not the route as
 * a subtitle (paragraph 1117); its line is the tagline Marc approved on
 * 8 December 2026. The overview's label keeps the lead (paragraph 1146).
 */
export const journey: Journey = {
  slug: 'italy-uncovered',
  n: 'No. 03',
  // The journey's name as Marc keeps it (paragraph 1113); the page's title
  // for search engines (`seo`) keeps the places.
  title: 'Italy Uncovered',
  lead: 'From Bologna to Venice',
  blurb:
    'From the celebrated culinary traditions of Emilia-Romagna and Italy’s legendary automotive heritage to the enchanting shores of Lake Garda, the romantic charm of Verona and the timeless allure of Venice.',
  country: 'Italy',
  mainCountry: 'Italy',
  // "More journeys to discover", the three the client's copy document names
  // for this journey, in its order (5 December 2026, part 12).
  moreJourneys: ['swiss-elegance', 'adriatic-collection', 'dolce-vita-southern-italy'],
  // The places whose own photographs this page shows, each credit exactly as
  // the client gave it (Ishika's email of 13 December 2026), in the order
  // the pictures come: the Pagani Museum in the overview's collage, the
  // Parmigiano Reggiano Consortium's in Signature Experiences.
  photoCredits: ['Pagani Automobili', 'Parmigiano Reggiano Consortium'],
  region: 'Bologna to Venice',
  coords: [11.34, 44.49],
  /*
   * The journey as it travels (paragraphs 1303-1310): the three places it
   * sleeps (Bologna, Lazise on Lake Garda, Venice) and the places it visits,
   * Motor Valley and Food Valley as days out from Bologna, Sirmione on the
   * way to Lake Garda, Valpolicella and Verona on the way to Venice, and the
   * last stretch into Venice by private water taxi (Day 6). The hero's
   * timeline leaves Sirmione off, as Marc's timeline does (paragraphs
   * 1134-1139). The shape points (`via`) only bend the line along the roads:
   * the Pagani Museum at San Cesario on the way back from Maranello, the
   * motorway past Modena and Reggio Emilia to Parma, Mantua and San Martino
   * della Battaglia on the way north, Colombare at the foot of the Sirmione
   * peninsula (up to Sirmione and back the same road), Peschiera on the way
   * round the lake to Lazise, and Vicenza, Padua, Mestre and the Ponte della
   * Libertà to Piazzale Roma, where the water taxi waits. Other shape points
   * keep the boats on the water (paragraphs 1216 and 1310): the private boat
   * at Sirmione (Day 4), the sunset sail from Lazise (Day 5), the water taxi
   * to the hotel in Venice (Day 6) and the one to Marco Polo Airport (Day 9).
   */
  route: [
    // Day 1 for guests continuing from Swiss Elegance only: from Milan by
    // Modena, for lunch, to Bologna (paragraphs 1228 and 1309), drawn apart.
    {
      name: 'Milan',
      coords: [9.19, 45.4642],
      arrival: 'For guests continuing from Swiss Elegance',
      timeline: false,
    },
    {
      name: 'Modena',
      coords: [10.9252, 44.6471],
      arrival: 'For guests continuing from Swiss Elegance',
      timeline: false,
    },
    { name: 'Bologna', coords: [11.343, 44.494] },
    { name: 'Motor Valley', coords: [10.866, 44.525], mapLabel: 'Maranello / Motor Valley' },
    { name: 'San Cesario sul Panaro', coords: [11.035, 44.565], via: true },
    { name: 'Bologna', coords: [11.343, 44.494] },
    { name: 'Modena', coords: [10.925, 44.647], via: true },
    { name: 'Reggio Emilia', coords: [10.631, 44.698], via: true },
    { name: 'Food Valley', coords: [10.328, 44.801] },
    { name: 'Reggio Emilia', coords: [10.631, 44.698], via: true },
    { name: 'Modena', coords: [10.925, 44.647], via: true },
    { name: 'Bologna', coords: [11.343, 44.494] },
    { name: 'Modena', coords: [10.93, 44.67], via: true, by: 'road' },
    { name: 'Mantua', coords: [10.8, 45.16], via: true, by: 'road' },
    { name: 'San Martino della Battaglia', coords: [10.6, 45.43], via: true, by: 'road' },
    { name: 'Colombare', coords: [10.603, 45.466], via: true, by: 'road' },
    // Day 4: the private boat round the tip of the peninsula from the
    // castle, and back; marked with a boat, as it is too small to see.
    { name: 'Rocca Scaligera', coords: [10.607, 45.492], via: true, by: 'road' },
    { name: 'via', coords: [10.6135, 45.4995], via: true, by: 'boat' },
    { name: 'Grotte di Catullo', coords: [10.6065, 45.5065], via: true, by: 'boat', mark: true },
    { name: 'via', coords: [10.5995, 45.4985], via: true, by: 'boat' },
    { name: 'Sirmione', coords: [10.607, 45.492], by: 'boat', timeline: false, step: 'next' },
    { name: 'Colombare', coords: [10.603, 45.466], via: true, by: 'road' },
    { name: 'Peschiera del Garda', coords: [10.69, 45.442], via: true, by: 'road' },
    // Day 5: the two-hour sunset sail from Lazise, out on the lake and back.
    { name: 'Lazise', coords: [10.733, 45.505], via: true, by: 'road' },
    { name: 'via', coords: [10.712, 45.5095], via: true, by: 'boat' },
    { name: 'via', coords: [10.69, 45.503], via: true, by: 'boat', mark: true },
    { name: 'via', coords: [10.708, 45.4965], via: true, by: 'boat' },
    {
      name: 'Lake Garda',
      coords: [10.733, 45.505],
      by: 'boat',
      mapLabel: 'Lazise / Lake Garda',
    },
    { name: 'Valpolicella', coords: [10.838, 45.517], step: 'next' },
    { name: 'Verona', coords: [10.992, 45.438], step: 'next' },
    { name: 'Vicenza', coords: [11.546, 45.548], via: true, by: 'road' },
    { name: 'Padua', coords: [11.877, 45.407], via: true, by: 'road' },
    { name: 'Mestre', coords: [12.24, 45.49], via: true, by: 'road' },
    { name: 'Ponte della Libertà', coords: [12.28, 45.455], via: true, by: 'road' },
    // Day 6: the water taxi from Piazzale Roma up the Grand Canal and the
    // Cannaregio Canal, then along the lagoon to the hotel; marked with a
    // boat, as it is too short to see at the map's scale.
    { name: 'Piazzale Roma', coords: [12.3197, 45.4381], via: true, by: 'road' },
    { name: 'Ponte degli Scalzi', coords: [12.3236, 45.4412], via: true, by: 'boat' },
    { name: 'San Geremia', coords: [12.3262, 45.4428], via: true, by: 'boat' },
    { name: 'Canale di Cannaregio', coords: [12.3214, 45.4457], via: true, by: 'boat', mark: true },
    { name: 'Venice', coords: [12.3325, 45.4455], by: 'boat' },
    // Day 9: the departure water taxi across the lagoon, between San Michele
    // and Murano, to Venice Marco Polo Airport.
    { name: 'via', coords: [12.3385, 45.4505], via: true, by: 'boat' },
    { name: 'via', coords: [12.3455, 45.4548], via: true, by: 'boat' },
    { name: 'via', coords: [12.3445, 45.4705], via: true, by: 'boat' },
    { name: 'via', coords: [12.346, 45.488], via: true, by: 'boat' },
    { name: 'Venice Marco Polo Airport', coords: [12.3475, 45.4995], via: true, by: 'boat' },
  ],
  /* The card's Itinerary and its line about combining journeys, in Marc's
     words (his review of December 2026); the card sets the partner
     journey's name, a link to its page, between `before` and `after`. */
  cardRoute: [
    { stops: ['Bologna / Emilia-Romagna', 'Motor Valley', 'Lake Garda', 'Verona', 'Venice'] },
  ],
  cardCombine: {
    before: 'Available as a standalone journey or as an extension to ',
    slug: 'swiss-elegance',
    after: '.',
  },
  days: 9,
  // One departure in 2027 (paragraph 1125). It begins on June 19 (Marc's
  // ruling of 7 December 2026; Ishika's list of 12 December); its last day,
  // June 27, is counted from the nine days and still to be confirmed. The
  // same dates stand in this journey's rates.ts.
  departure: 'June 2027',
  departureWindow: 'June 19 – 27, 2027',
  departureISO: '2027-06-19',
  departureMonths: ['2027-06'],
  departures: [{ start: '2027-06-19', end: '2027-06-27' }],
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Food & Wine', 'Culture', 'Art & Design'],
  tags: ['Food & Wine', 'Culture'],
  listMedia: 'ie-list',
  cardMedia: 'ie-card',
  // Marc's panorama of Sirmione, his hero picture for Lake Garda (paragraphs 1119-1121).
  heroMedia: 'dr-italy-sirmione-lake-garda-aerial',
  featured: true,
  seo: {
    title: 'Italy Uncovered: Emilia-Romagna, Lake Garda & Venice',
    description:
      '9 days through Bologna, Motor Valley, Lake Garda and Venice for 10–18 guests, on its own or after Swiss Elegance.',
  },
  flyer: {
    included: experience,
    // Under the title in the hero: the card's tagline (`book.tagline` in
    // card.ts), so the two cannot differ (the client's list of 21 December 2026).
    tagline: book.tagline,
    /* The hero's timeline as Marc recommends it (paragraphs 1134-1139), in
       his order: the three places the journey sleeps in, their nights worked
       out from the stays (his "3 Nights", "2 Nights", "3 Nights"), and his
       lines for the two regional entries, Valpolicella named beside Verona
       (paragraph 1140). Each entry's photograph is its stop's (`stop`):
       Verona's is the flyer's Valpolicella & Verona picture. */
    heroTimeline: [
      { place: 'Bologna / Emilia-Romagna', stop: 'Bologna' },
      { place: 'Motor Valley & Food Valley', stop: 'Motor Valley', note: 'Regional experiences' },
      { place: 'Lake Garda' },
      { place: 'Valpolicella & Verona', stop: 'Verona', note: 'Along the way to Venice' },
      { place: 'Venice' },
    ],
    introTitle: 'Discovering Italy Through Its Flavors, Craftsmanship & Timeless Beauty',
    intro: [
      'Discover a different side of Italy, from the extraordinary culinary traditions and legendary automotive heritage of Emilia-Romagna to the picturesque shores of Lake Garda, the celebrated vineyards of Valpolicella and the timeless romance of Venice.',
      'Meet passionate local producers and artisans, discover the extraordinary world of Ferrari and Pagani, savor exceptional regional cuisine and wines, and embrace the effortless elegance of Italian lakeside living.',
      'Thoughtfully paced and complemented by three exceptional luxury stays, this journey celebrates the art of living well — the very essence of la dolce vita.',
    ],
    /* "Combining Our Journeys": Marc's separate line under the introduction
       (paragraph 1156), the Swiss journey's name linked to its section
       further down the page, the extension banner (paragraph 1157). */
    introNote: {
      text: 'Experience Italy Uncovered as a journey in its own right, or seamlessly combine it with our Swiss Elegance, Italian Lakes & Milanese Flair journey for an extraordinary 21-day discovery of Switzerland and northern Italy.',
      link: { words: 'Swiss Elegance, Italian Lakes & Milanese Flair', href: '#extension' },
    },
    /* The collage under the introduction (paragraph 1159): the four places
       the client's copy document names, in its order (5 December 2026:
       "Bologna · Motor Valley · Lake Garda · Venice"). The flyer's Bologna
       photograph takes the large frame; Motor Valley is the hall of the
       Pagani Museum, from Pagani's own press kit (the red Ferrari is
       Signature Experience 01, just below); Lake Garda is Sirmione's
       waterfront (the panorama is the hero's and Chapter Two's); and the
       Grand Canal, a wide view, takes the wide, low frame. */
    introPhotos: ['ie-bologna-flyer', 'dr-italy-pagani-museum-hall', 'ie-card', 'ie-venice'],
    // Founder's Perspective (paragraphs 1167-1168).
    marcNote: {
      quote: [
        'Italy has always fascinated me, not only for its extraordinary landscapes and rich cultural heritage, but for the passion Italians bring to everything they do — from food and wine to craftsmanship, design and hospitality.',
        'This journey brings together so many of the things I personally love about Italy, while allowing us the time to truly appreciate them.',
      ],
    },
    highlights: [
      'Discover Bologna’s medieval streets, historic porticoes, magnificent architecture and extraordinary culinary and artisan traditions.',
      'Immerse yourself in Italy’s legendary Motor Valley, exploring the world of Ferrari and Pagani, complemented by an exhilarating Ferrari driving experience.',
      'Meet passionate local producers and discover the centuries-old traditions behind Parmigiano Reggiano, Prosciutto di Parma and Modena’s celebrated balsamic vinegar.',
      'Embrace the beauty of Lake Garda, complemented by Michelin-starred dining, luxurious wellness facilities and an enchanting sunset sailing experience.',
      'Discover the celebrated wines of Valpolicella at Masi and Serego Alighieri, and explore the architectural treasures and romantic heritage of Verona.',
      'Experience Venice through its authentic traditions, historic palazzos, gondola craftsmanship, enchanting waterways and vibrant bacari culture.',
    ],
    /* Marc's four, with his photographs (paragraphs 1184-1198). He names no
       pillar: the Ferrari at the wheel (Adventure), the producers' table
       (Taste), Lake Garda from the water (Discover), the gondola makers
       (Connect), as Lecce's artisans are on La Dolce Vita. The second
       photograph is the Parmigiano Reggiano Consortium's own (the client's
       library of 13 December 2026), in place of the stock one from his
       Drive; its credit is in `photoCredits`. */
    signature: {
      intro:
        'Exceptional moments that take us beyond the expected, bringing us closer to Italy’s extraordinary traditions, passionate people and distinctive way of life.',
      items: [
        {
          title: 'Behind the Legends of Italy’s Motor Valley',
          text: 'Immerse yourself in the extraordinary world of Ferrari and Pagani, enjoy lunch at the legendary Cavallino restaurant and experience the exhilaration of taking the wheel of a Ferrari in the heart of Italy’s Motor Valley.',
          media: 'dr-italy-motor-valley-ferrari-drive',
          pillar: 'adventure',
        },
        {
          title: 'The Culinary Soul of Emilia-Romagna',
          text: 'Meet the passionate producers behind some of Italy’s most celebrated culinary treasures, from Parmigiano Reggiano and Prosciutto di Parma to traditional balsamic vinegar, complemented by an authentic lunch with a family-owned producer.',
          media: 'dr-italy-parmigiano-reggiano-wheel-tapping',
          pillar: 'taste',
        },
        {
          title: 'Sailing into the Lake Garda Sunset',
          text: 'As the afternoon gives way to golden light, take to the waters of Lake Garda aboard a traditional sailing vessel, savoring Prosecco and Italian delicacies against the spectacular backdrop of one of Italy’s most enchanting lakes.',
          media: 'dr-italy-lake-garda-sunset-sail',
          pillar: 'discover',
        },
        {
          title: 'Venice Through the Eyes of Its Artisans',
          text: 'Step inside a traditional Venetian gondola boatyard on a private visit and discover the remarkable craftsmanship behind the city’s most iconic symbol, before experiencing the enchanting waterways aboard a gondola yourself.',
          media: 'dr-italy-venice-gondola-craftsman',
          pillar: 'connect',
        },
      ],
    },
    /*
     * The three chapters, one for each place the journey sleeps (paragraphs
     * 1210-1302), set as on the other journeys: the chapter and its place as
     * the heading, Marc's line in capitals under it, his picture, then the
     * stay with his opening sentence and its days. Each day ends with his
     * Overnight and Meals lines; the days out (Motor Valley, Food Valley),
     * Sirmione, Valpolicella and Verona are in their chapters' days, not
     * chapters of their own (paragraph 1211).
     */
    parts: [
      {
        title: 'Chapter One – Bologna & Emilia-Romagna',
        subtitle: 'Extraordinary Culinary Traditions, Italian Craftsmanship & Automotive Legends',
        photos: ['dr-italy-bologna-rooftops-aerial'],
        stays: [
          {
            place: 'Bologna & Emilia-Romagna',
            nights: 3,
            tagline:
              'Spend three nights in the historic heart of Bologna, discovering the extraordinary culinary heritage of Emilia-Romagna, meeting passionate local producers and artisans, and exploring the legendary automotive traditions that have earned this region worldwide recognition.',
            doing: [],
            media: 'ie-bologna',
            days: [
              {
                n: 1,
                title: 'Benvenuti in Emilia-Romagna',
                text: 'Welcome to the culinary heartland of Italy!\n\nFor guests continuing from our Swiss Elegance, Italian Lakes & Milanese Flair journey, our discoveries begin with a scenic journey from Milan to Bologna, stopping in the charming city of Modena for a traditional Italian lunch and time to explore its historic streets and inviting piazzas.\n\nUpon arrival in Bologna, settle into the elegant Grand Hotel Majestic già Baglioni, our historic home for the next three nights.\n\nDiscover the city’s extraordinary heritage on a privately guided walking tour, exploring its magnificent architecture, medieval streets, celebrated porticoes and historic Archiginnasio.\n\nOur introduction to Bologna also includes a delightful hands-on leather workshop, where two of the city’s most cherished traditions — artisan leather craftsmanship and its iconic pasta — come together in a wonderfully creative experience.\n\nThe evening is yours to discover Bologna’s wonderful culinary scene independently.',
                overnight: 'Grand Hotel Majestic già Baglioni',
                meals: 'Lunch for guests traveling from Milan; Dinner at leisure',
                // Paragraph 1201: the three highlights to give prominence in the days.
                highlight: 'The leather tortellino workshop in Bologna',
              },
              {
                n: 2,
                title: 'Behind the Legends of Italy’s Motor Valley',
                text: 'Today, immerse yourself in the extraordinary world of Italian automotive excellence, where passion, innovation, engineering and design have created some of the world’s most iconic supercars.\n\nDiscover Ferrari’s legendary heritage in Maranello, exploring its celebrated museum and enjoying a panoramic factory tour.\n\nFor those wishing to experience the thrill firsthand and meeting the applicable driving requirements, take the wheel of a Ferrari for an unforgettable driving experience.\n\nEnjoy lunch at Cavallino, the legendary restaurant closely associated with Ferrari’s history, before continuing our automotive discoveries at the Pagani Museum, where visionary engineering meets extraordinary Italian craftsmanship.\n\nReturn to Bologna with time to explore independently before enjoying dinner at Il Donatello, a traditional Bolognese restaurant celebrating the region’s authentic culinary heritage.',
                overnight: 'Grand Hotel Majestic già Baglioni',
                meals: 'Breakfast, Lunch & Dinner',
              },
              {
                n: 3,
                title: 'The Extraordinary Flavors of Italy’s Food Valley',
                text: 'Journey into the heart of one of Italy’s most celebrated gastronomic regions, discovering the passion, patience and centuries-old traditions behind its world-renowned culinary treasures.\n\nVisit local producers of authentic Parmigiano Reggiano and Prosciutto di Parma, gaining a deeper appreciation of the craftsmanship and dedication behind these celebrated Italian specialties.\n\nDiscover the extraordinary world of traditional balsamic vinegar, where generations of family traditions and years of careful aging create one of Italy’s most treasured culinary ingredients.\n\nEnjoy an authentic lunch with a family-owned balsamic vinegar producer before continuing our discoveries of Emilia-Romagna’s remarkable Food Valley.\n\nReturn to Bologna for the remainder of the day and evening at leisure.',
                overnight: 'Grand Hotel Majestic già Baglioni',
                meals: 'Breakfast & Lunch',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Two – Lake Garda',
        subtitle: 'Lakeside Elegance, Exceptional Gastronomy & the Art of La Dolce Vita',
        photos: ['dr-italy-sirmione-lake-garda-aerial'],
        stays: [
          {
            place: 'Lake Garda',
            nights: 2,
            tagline:
              'Retreat to the beautiful surroundings of Lake Garda, where picturesque villages, exceptional Michelin-starred dining, luxurious wellness facilities and memorable moments on the water capture the very essence of la dolce vita.',
            doing: [],
            // His panorama of Sirmione, the picture for everything to do with
            // the lake (paragraph 1121): the chapter's in the itinerary (ruling
            // R28), and the Lake Garda card's on /destinations.
            media: 'dr-italy-sirmione-lake-garda-aerial',
            days: [
              {
                n: 4,
                title: 'The Enchanting Beauty & Flavors of Lake Garda',
                text: 'Depart Bologna and journey north toward the spectacular shores of Lake Garda.\n\nDiscover the timeless charm of Sirmione, beautifully situated on a narrow peninsula extending into the lake’s shimmering waters.\n\nExplore its historic streets and remarkable heritage on a privately guided visit, complemented by a scenic private boat experience offering a different perspective of this enchanting lakeside setting.\n\nOne of today’s highlights is an exceptional culinary experience with a Michelin-starred tasting menu, complemented by carefully selected wine pairings, celebrating the sophistication of contemporary Italian gastronomy.\n\nContinue our discoveries of Sirmione before arriving at the beautiful Quellenhof Luxury Resort Lazise, our luxurious retreat for the next two nights.\n\nEnjoy dinner at our resort this evening.',
                overnight: 'Quellenhof Luxury Resort Lazise',
                // A word joiner after the hyphen: "Michelin-Starred" stays on one line.
                meals: 'Breakfast, Michelin-\u2060Starred Lunch with Wine Pairings & Dinner',
                highlight: 'The Michelin-starred dining experience at Tancredi',
              },
              {
                n: 5,
                title: 'The Luxury of Time & a Lake Garda Sunset',
                text: 'Today is intentionally designed to embrace one of the most important elements of our Peaks2Shores philosophy — the luxury of time.\n\nEnjoy a leisurely breakfast and spend the day entirely at your own pace.\n\nRelax by the pool, discover the resort’s exceptional wellness facilities, indulge in a spa treatment or simply enjoy the tranquility of our beautiful surroundings.\n\nAs the afternoon gives way to golden light, take to the waters of Lake Garda aboard a traditional sailing vessel for a memorable two-hour sunset cruise.\n\nSavor Prosecco and Italian delicacies as we admire the spectacular lakeside scenery from the water — a wonderful celebration of la dolce vita.\n\nReturn to our resort for dinner.',
                overnight: 'Quellenhof Luxury Resort Lazise',
                meals: 'Breakfast, Sunset Aperitifs & Dinner',
              },
            ],
          },
        ],
      },
      {
        title: 'Chapter Three – Venice',
        subtitle: 'Celebrated Vineyards, Timeless Romance & Venetian Traditions',
        photos: ['dr-italy-venice-spritz-grand-canal'],
        stays: [
          {
            place: 'Venice',
            nights: 3,
            tagline:
              'Our final chapter takes us through the celebrated vineyards of Valpolicella and the romantic city of Verona before arriving in Venice, where historic palazzos, authentic craftsmanship, enchanting waterways and centuries-old traditions provide a memorable finale to our Italian journey.',
            doing: [],
            media: 'ac-venice',
            days: [
              {
                n: 6,
                title: 'Celebrated Wines, Romantic Verona & Arrival in Venice',
                text: 'Depart Lake Garda and journey into the celebrated wine-producing region of Valpolicella, renowned for its exceptional Amarone wines and centuries-old winemaking traditions.\n\nDiscover the heritage of Masi and the historic Serego Alighieri wine estate through a guided visit, wine tasting and memorable lunch.\n\nContinue to Verona, one of Italy’s most romantic cities, discovering its magnificent architecture, historic streets and remarkable Roman heritage on a privately guided walking tour.\n\nOur journey continues to Venice, where we leave the roads behind and arrive at our historic palazzo by private water taxi — a wonderfully fitting introduction to this extraordinary city.\n\nThe evening is yours to begin discovering the magic of Venice independently.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 7,
                title: 'Venice Through the Eyes of Its Artisans',
                text: 'Discover a more authentic side of Venice through its extraordinary heritage, enchanting waterways and centuries-old traditions.\n\nBegin with a private visit to a traditional Venetian gondola boatyard, gaining a fascinating insight into the remarkable craftsmanship behind one of the city’s most iconic symbols.\n\nExperience Venice from the water aboard a traditional gondola before enjoying lunch and continuing our discoveries on a privately guided walking tour.\n\nLater in the afternoon, immerse yourself in one of Venice’s most cherished social traditions — the bacari.\n\nDiscover authentic Venetian wine bars, savor local cicchetti and enjoy a traditional Venetian spritz, experiencing the city through the flavors and customs of its residents.\n\nThe remainder of the evening is yours to enjoy at leisure.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Breakfast, Lunch & Venetian Aperitifs',
              },
              {
                n: 8,
                title: 'Design Your Day in Venice & A Memorable Farewell',
                text: 'Our final full day in Venice is yours to design.\n\nTake time to discover the city’s hidden squares, charming neighborhoods, inviting cafés, artistic heritage and beautiful boutiques at your own pace.\n\nAlternatively, simply embrace the luxury of time, enjoying the beautiful surroundings of our historic palazzo and the timeless atmosphere of Venice.\n\nThis evening, come together for a memorable farewell dinner and savor a four-course Italian dinner complemented by selected wines as we celebrate our extraordinary discoveries and shared experiences throughout northern Italy.',
                overnight: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
                meals: 'Breakfast & Farewell Dinner with Wines',
                highlight: 'Our farewell dinner at Do Forni',
                // Paragraph 1294, set apart from what the day includes.
                // The copy document of 5 December 2026: "Optional: a visit to …"; the
                // page prints the label "Optional" itself.
                optional:
                  'A visit to the colorful islands of Murano and Burano or an encounter with Venice’s celebrated Carnival mask-making traditions.',
              },
              {
                n: 9,
                title: 'Arrivederci, Italia',
                text: 'Enjoy a final breakfast in the beautiful surroundings of our Venetian palazzo before departing for Venice Marco Polo Airport and your onward journey.\n\nTake with you the extraordinary flavors, memorable encounters, timeless landscapes and wonderful traditions that have made our journey through northern Italy so special.',
                meals: 'Breakfast',
                // Paragraph 1302, his closing line under the meals.
                included: 'Departure transfer to Venice Marco Polo Airport',
              },
            ],
          },
        ],
      },
    ],
    hotels: [
      { place: 'Bologna', name: 'Grand Hotel Majestic già Baglioni' },
      { place: 'Lake Garda', name: 'Quellenhof Luxury Resort Lazise' },
      { place: 'Venice', name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi' },
    ],
    // No `staysIntro`: the standard hotel introduction stands on every page
    // (Marc's ruling of 7 December 2026; Ishika's list of 12 December), in
    // place of the paragraph this journey had of its own.

    // Marc's intro line and his points 01-03 for this journey; 04-06 in the
    // wording every journey shares, Swiss Elegance's (his ruling of 7 December
    // 2026; Ishika's list of 12 December).
    difference: {
      intro: 'A more personal, thoughtfully paced and immersive way to experience northern Italy.',
      items: [
        {
          title: 'Italy Beyond the Expected',
          icon: 'compass',
          text: 'Discover a different side of Italy, from the extraordinary culinary heritage of Emilia-Romagna and the automotive legends of Motor Valley to the celebrated vineyards of Valpolicella and the authentic traditions of Venice.',
        },
        {
          title: 'A Celebration of Italian Passion & Craftsmanship',
          icon: 'craft',
          text: 'Meet the people behind Italy’s extraordinary traditions — passionate food producers, visionary automotive craftsmen, winemakers and local artisans whose dedication has helped shape Italy’s distinctive cultural identity.',
        },
        {
          title: 'Exceptional Stays with a Sense of Place',
          icon: 'stay',
          text: 'From the historic grandeur of Bologna to the sophisticated wellness facilities of our Lake Garda retreat and the timeless elegance of a Venetian palazzo, each property has been thoughtfully selected to complement the character of its surroundings.',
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
    /*
     * Swiss Elegance, travelled before this journey (paragraphs 1312-1342):
     * Marc's label, description and button; its title and tagline are its
     * own record's, and the combined length is counted from both records
     * (21 days). The four pictures are the Swiss Elegance page's own for the
     * same four places, Zermatt the one with the Matterhorn he links
     * (paragraph 1339), set as the tall picture of the composition.
     */
    extension: {
      tab: 'Swiss Elegance',
      kicker: 'Begin your journey in Switzerland',
      row: 'Begin in Lucerne with Swiss Elegance',
      before: true,
      tag: '+12 nights',
      title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
      sub: 'Where Storybook Villages Meet Italy’s Stunning Contrasts',
      text: 'Begin your discoveries amid Switzerland’s majestic Alpine peaks, pristine lakes and charming villages before embracing the timeless elegance of the Italian Lakes and the cosmopolitan flair of Milan.\n\nContinue seamlessly into Emilia-Romagna, Lake Garda and Venice, creating an extraordinary 21-day journey through Switzerland and northern Italy.',
      route: [
        { place: 'Lucerne', nights: 3 },
        { place: 'Grindelwald', nights: 2 },
        { place: 'Montreux', nights: 1 },
        { place: 'Zermatt', nights: 2 },
        { place: 'Stresa', nights: 2 },
        { place: 'Milan', nights: 2 },
      ],
      adds: 'Adds 12 nights · 21 days in all',
      combo: 'Swiss Elegance + Italy Uncovered',
      slug: 'swiss-elegance',
      cta: 'Explore Swiss Elegance, Italian Lakes & Milanese Flair',
      photos: [
        {
          media: 'dr-switzerland-zermatt-guests-matterhorn-flag',
          label: 'Zermatt',
          pos: '45% 20%',
        },
        { media: 'dr-switzerland-lake-lucerne-passenger-ship', label: 'Lucerne', pos: '45% 58%' },
        { media: 'se-grindelwald', label: 'Grindelwald' },
        { media: 'se-stresa', label: 'Lake Maggiore' },
      ],
      /* The way from Milan to Bologna, with the stop and lunch in Modena, as
         part of the combined journey (paragraph 1333), in Marc's own words
         from Pricing & Journey Details (paragraph 1466). */
      notes: [
        'The combined journey includes the connection from Milan to Bologna, complemented by a stop and lunch in Modena.',
      ],
    },
  },
};
