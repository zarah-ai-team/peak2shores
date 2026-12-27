import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey, type RouteMode, type RouteStop } from '@/lib/journeyTypes';
import type { MediaKey } from '@/lib/media';
import { chinaDepartures } from './dates';

/*
 * China Reimagined, the seventh journey: 15 days from Beijing to Shanghai.
 *
 * Its words are the client's: the 92-page copy document of 5 December 2026
 * (pages 81-92, a draft Marc has still to sign off), read with his rulings of
 * 7 and 12 December: 15 days, Day 1 the arrival in Beijing (the document's
 * Day 1, the flight from the United States, is dropped and its days are
 * renumbered); The St. Regis Chengdu; the optional day in Suzhou is shown;
 * the Victoria Isabella is named in the hotels' note. Where the document is
 * silent (the Beijing hotel's full name), Marc's own brief of 1 December 2026
 * fills in. No rate yet. The overview's words, Marc's note, the overview's
 * five pictures, the names on the hero's timeline and the "&" in its dates
 * are Marc's own review of 26 December 2026, word for word.
 *
 * PICTURES: all from the client's own library (her Drive of 17 December
 * 2026): Marc's destination imagery, the China office's photographs of the
 * experiences, and one each from the cruise line's and the Yichang hotel's
 * folders (the ship on the Yangtze; Yichang's riverside). The Temple of
 * Heaven is the hero Marc prefers (`heroMedia`). The library has no
 * Terracotta Warriors, no Forbidden City, no Three Gorges Dam and no large
 * picture of the Three Gorges: where the client asks for one of these, the
 * nearest true picture stands there, and the place says which is wanted.
 */

/** The Great Wall at sunset, Marc's: the overview's large picture, the lists and the card. */
const GREAT_WALL: MediaKey = 'dr-china-great-wall-watchtower-sunset';

/** A shape point of a leg: it bends the line along the real road, track or river and is no place. */
const via = (by: RouteMode, lng: number, lat: number): RouteStop => ({
  name: 'via',
  coords: [lng, lat],
  via: true,
  by,
});

export const journey: Journey = {
  slug: 'china-reimagined',
  n: 'No. 07',
  title: 'China Reimagined',
  eyebrow: 'China',
  // The overview's label: "The journey · Beijing to Shanghai".
  lead: 'Beijing to Shanghai',
  // The card's description, the client's (page 82).
  blurb:
    'From the Great Wall and the Forbidden City to the Terracotta Warriors, the giant pandas of Chengdu, the dramatic gorges of the Yangtze and the glittering skyline of Shanghai, discover China’s great icons at a more personal and thoughtful pace.',
  country: 'China',
  mainCountry: 'China',
  // "More journeys to discover", the three the client's copy document names
  // for this journey, in its order (5 December 2026, page 89), where it marks
  // them "any three".
  moreJourneys: ['rhythm-of-southern-africa', 'swiss-elegance', 'adriatic-collection'],
  /* The two places whose own photographs this page shows outside the hotel
     pop-ups: the cruise line (the ship on the Yangtze: Signature Experience
     03 and the hero's timeline). The Yichang hotel's own view of the river
     is held until the client releases that library (18 December 2026). The
     client has given no credit line for the ship yet ("Liberty China will confirm the credit lines"), so
     each carries the line its hotel record carries until she does. Marc's
     destination imagery is stock and the China office's photographs of the
     experiences need no credit line (her email of 13 December 2026). */
  photoCredits: ['© Victoria Isabella'],
  region: 'Beijing to Shanghai',
  coords: [112.5, 34],
  /* The map the client asks for (page 86; Marc's brief): Beijing to Xi'an,
     Chengdu and Chongqing by bullet train, Chongqing to Yichang by river,
     Yichang to Shanghai by air; along the way the Great Wall, the Three
     Gorges and the Three Gorges Dam.

     The Great Wall is a day out from Beijing by road, at Mutianyu, north of
     the city. The shape points keep each leg on its real way: the trains on
     the high-speed lines (through Shijiazhuang and Zhengzhou to Xi'an; under
     the Qinling by Hanzhong and Guangyuan to Chengdu; by Neijiang to
     Chongqing), the ship on the Yangtze bend by bend, from the meeting of
     the rivers in Chongqing past Fuling, Fengdu and Wanzhou, through the
     Qutang and Wu Gorges to the dam at Sandouping and down to Yichang (each
     point checked against the basemap the page draws).

     "Yangtze River" is the three nights on board: the stop the cruise stay
     and the hero's timeline find, marked in the Wu Gorge and named "The
     Three Gorges" on the map. Chongqing, where the ship is boarded, and the
     dam, visited on the morning the ship reaches Yichang, are places on the
     way to the next stay (`step: 'next'`). */
  route: [
    { name: 'Beijing', coords: [116.397, 39.908] },
    via('road', 116.5, 40.1),
    via('road', 116.62, 40.3),
    { name: 'The Great Wall', coords: [116.568, 40.432] },
    via('road', 116.62, 40.3),
    via('road', 116.5, 40.1),
    { name: 'Beijing', coords: [116.397, 39.908] },
    // The Beijing–Xi'an high-speed line.
    via('rail', 116.03, 39.47),
    via('rail', 115.6, 38.87),
    via('rail', 114.56, 38.01),
    via('rail', 114.56, 36.63),
    via('rail', 114.45, 36.09),
    via('rail', 113.99, 35.3),
    via('rail', 113.77, 34.76),
    via('rail', 112.46, 34.6),
    via('rail', 111.17, 34.72),
    via('rail', 110.08, 34.6),
    via('rail', 109.52, 34.55),
    { name: 'Xi’an', coords: [108.94, 34.26], by: 'rail' },
    // The Xi'an–Chengdu high-speed line, under the Qinling mountains.
    via('rail', 108.6, 34.11),
    via('rail', 107.98, 33.53),
    via('rail', 107.5, 33.22),
    via('rail', 107.03, 33.07),
    via('rail', 106.25, 32.83),
    via('rail', 105.84, 32.44),
    via('rail', 105.55, 32.2),
    via('rail', 104.75, 31.78),
    via('rail', 104.73, 31.46),
    via('rail', 104.4, 31.13),
    { name: 'Chengdu', coords: [104.066, 30.657], by: 'rail' },
    // The Chengdu–Chongqing high-speed line.
    via('rail', 104.55, 30.36),
    via('rail', 104.67, 30.14),
    via('rail', 104.87, 29.79),
    via('rail', 105.05, 29.62),
    via('rail', 105.3, 29.36),
    via('rail', 105.6, 29.43),
    via('rail', 105.78, 29.49),
    via('rail', 105.95, 29.38),
    via('rail', 106.23, 29.59),
    // Chongqing, at Chaotianmen, where the Jialing meets the Yangtze and the ships sail from.
    { name: 'Chongqing', coords: [106.587, 29.567], by: 'rail', step: 'next' },
    // Down the Yangtze: Changshou, Fuling, Fengdu, Zhongxian, Wanzhou, Yunyang, Fengjie.
    via('boat', 106.625, 29.605),
    via('boat', 106.85, 29.595),
    via('boat', 106.94, 29.74),
    via('boat', 107.075, 29.825),
    via('boat', 107.145, 29.713),
    via('boat', 107.2, 29.683),
    via('boat', 107.31, 29.742),
    via('boat', 107.39, 29.725),
    via('boat', 107.47, 29.88),
    via('boat', 107.553, 29.83),
    via('boat', 107.731, 29.882),
    via('boat', 107.848, 30.018),
    via('boat', 107.862, 30.077),
    via('boat', 108.006, 30.266),
    via('boat', 108.232, 30.444),
    via('boat', 108.3, 30.586),
    via('boat', 108.41, 30.716),
    via('boat', 108.424, 30.763),
    via('boat', 108.397, 30.805),
    via('boat', 108.534, 30.917),
    via('boat', 108.617, 30.947),
    via('boat', 108.7, 30.929),
    via('boat', 108.95, 30.94),
    via('boat', 109.4, 30.99),
    // The Qutang Gorge, from Fengjie to Daxi, then Wushan and into the Wu Gorge.
    via('boat', 109.575, 31.04),
    via('boat', 109.66, 31.01),
    via('boat', 109.88, 31.08),
    { name: 'Yangtze River', mapLabel: 'The Three Gorges', coords: [110.03, 31.03], by: 'boat' },
    // Past Badong and Zigui to the dam.
    via('boat', 110.42, 31.045),
    via('boat', 110.65, 31.01),
    { name: 'Three Gorges Dam', coords: [111.003, 30.823], by: 'boat', step: 'next' },
    // The Xiling Gorge below the dam.
    via('boat', 111.08, 30.86),
    via('boat', 111.19, 30.79),
    via('boat', 111.27, 30.77),
    { name: 'Yichang', coords: [111.29, 30.7], by: 'boat' },
    { name: 'Shanghai', coords: [121.49, 31.238], by: 'air' },
  ],
  // The card's Itinerary, the client's line (page 82).
  cardRoute: [{ stops: ['Beijing', 'Xi’an', 'Chengdu', 'Yangtze River', 'Shanghai'] }],
  days: 15,
  /* The four 2027 departures (dates.ts), each from the day of arrival in
     Beijing. The long line is worded as the client's hero words it (page
     82), with the ruled dates and Marc's "&" before the last (26 December
     2026). */
  departure: 'April, May, September & October 2027',
  departureWindow: 'April 11, May 16, September 12 & October 17, 2027',
  departureISO: chinaDepartures[0].start,
  departureMonths: chinaDepartures.map((d) => d.start.slice(0, 7)),
  departures: chinaDepartures,
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Culture', 'Food & Wine', 'Nature'],
  tags: ['Culture', 'Food & Wine'],
  // For the lists that show one picture of the journey: the Great Wall, the
  // first of the card's five (card.ts), so a list and the hero never repeat.
  listMedia: GREAT_WALL,
  cardMedia: GREAT_WALL,
  // The hero Marc prefers: the Temple of Heaven, from his Drive. Not a stand-in.
  heroMedia: 'dr-china-beijing-temple-of-heaven',
  featured: true,
  seo: {
    title: 'China Reimagined',
    description:
      '15 days in China for 10–18 guests: Beijing and the Great Wall, the Terracotta Warriors of Xi’an, the giant pandas of Chengdu, the Three Gorges of the Yangtze and Shanghai.',
  },
  flyer: {
    included: experience,
    tagline: 'Where Ancient Wonders Meet Modern Marvels',
    /* The hero's timeline as the client sets it out (page 82): the six
       stays and, lighter, along the way, the Great Wall, Chongqing and the
       Three Gorges, named as Marc names them (his review of 26 December
       2026: a capital "C" for "Cruise", no "Dam"; the map and the
       itinerary keep the dam's name). The nights and the lines under the
       names are worked out from the stays and the route. A place's picture
       fills the hero while the place is pointed at, so only large pictures
       stand here. Xi'an's is Tang Paradise at night (the library has no
       Terracotta Warriors); the cruise's is the ship herself. The Three
       Gorges have none: the library's one picture of them is 1200 pixels
       wide, too small for the hero, which keeps its own. */
    heroTimeline: [
      { place: 'Beijing', photo: 'dr-china-beijing-temple-of-heaven' },
      { place: 'The Great Wall', photo: GREAT_WALL },
      { place: 'Xi’an', photo: 'dr-china-xian-tang-paradise-night' },
      { place: 'Chengdu', photo: 'dr-china-chengdu-panda-base-panda-in-tree' },
      { place: 'Chongqing', photo: 'dr-china-chongqing-hongyadong-night' },
      {
        place: 'Yangtze River Cruise',
        stop: 'Yangtze River',
        photo: 'dr-china-yangtze-victoria-isabella-ship',
      },
      // PICTURE WANTED (`photo`): the Three Gorges, large.
      { place: 'Three Gorges', stop: 'Three Gorges Dam' },
      // PICTURE WANTED (`photo`): Yichang. The hotel's own view of the river
      // waits until the client releases its library (see the Wyndham record).
      { place: 'Yichang' },
      { place: 'Shanghai', photo: 'dr-china-shanghai-yuyuan-bazaar-dusk' },
    ],
    introTitle: 'Where Ancient Wonders Meet Modern Marvels',
    // Marc's four paragraphs (his review of 26 December 2026), word for word.
    intro: [
      'Discover the extraordinary beauty and cultural richness of China, where ancient imperial treasures, centuries-old traditions, dramatic natural landscapes and the remarkable energy of modern cities come together in a fascinating world of contrasts.',
      'From the imperial grandeur of Beijing and the timeless majesty of the Great Wall to the extraordinary Terracotta Warriors of Xi’an, the spectacular Three Gorges of the Yangtze River and the cosmopolitan sophistication of Shanghai, experience a country where past and present are beautifully intertwined.',
      'Encounter Chengdu’s beloved giant pandas, discover the rich culinary traditions of Sichuan, immerse yourself in the ancient art of Chinese calligraphy and connect with the people and traditions that bring this remarkable country to life.',
      'Complemented by exceptional five-star accommodations, a scenic Yangtze River cruise, first-class rail journeys and thoughtfully incorporated leisure time, this personally curated journey invites you to discover China beyond the ordinary.',
    ],
    /* Marc's composition (26 December 2026): the Great Wall large, and beside
       it four pictures of one size: Xi'an and Shanghai above, the giant
       pandas and the Yangtze below. The library has no Terracotta Warriors:
       Xi'an's Tang Paradise stands in their place (PICTURE WANTED). */
    introPhotos: [
      GREAT_WALL,
      'dr-china-xian-tang-paradise-night',
      'dr-china-shanghai-lujiazui-skyline-dusk',
      'dr-china-chengdu-giant-pandas-resting',
      'dr-china-yangtze-gorge-green-river-boats',
    ],
    // Marc's note, in his words (26 December 2026).
    marcNote: {
      quote: [
        'What particularly fascinates me about China is its extraordinary diversity and the remarkable coexistence of ancient traditions and modern innovation. Within one journey, we can immerse ourselves in thousands of years of history, discover fascinating cultural and culinary traditions, experience the natural beauty of the Yangtze River and marvel at the energy of modern Shanghai.',
        'Yet, equally special are those more personal moments — learning an ancient art, sharing an authentic local meal or simply taking the time to observe everyday life and appreciate a culture so different from our own.',
      ],
    },
    /* Three chapters (pages 84-86), headed as on every journey, each with
       the client's capitals line under it. The stays' own lines are their
       nights and hotel, as the document words them ("3 nights at …", "3
       nights aboard the Victoria Isabella"). Each day stands under the stay
       where its night is spent, names that night's hotel, which opens the
       hotel's pop-up, and lists its meals in the site's one style. What is
       optional that day, at extra cost, is in the day's line for it: the
       page prints "Optional" before it.

       PICTURES: Chapter One has the Great Wall by day (the overview shows
       it at sunset), Chapter Two a giant panda at Chengdu's panda base,
       Chapter Three the skyline of Lujiazui across the Huangpu at night.
       Each stay has a small picture of its own beside its row; Shanghai's,
       its chapter's one stay, is its chapter's (a stay's picture is not
       shown while it is its chapter's too). */
    parts: [
      {
        title: 'Chapter One – Imperial China',
        subtitle: 'Beijing, the Great Wall & Xi’an',
        photos: ['dr-china-great-wall-watchtower-green-hills'],
        stays: [
          {
            place: 'Beijing',
            nights: 3,
            tagline: '3 nights at The Ritz-Carlton Beijing, Financial Street',
            // Not shown (the stay opens to its days); kept for search engines.
            doing: [
              'Walk the Great Wall and discover the imperial treasures of the Forbidden City and the Temple of Heaven.',
            ],
            days: [
              {
                n: 1,
                title: 'Welcome to Beijing',
                text: 'Arrive in Beijing, where a personal welcome at the airport and luggage sent directly to our hotel make for an effortless start. Settle in before coming together for a welcome dinner.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Dinner',
              },
              {
                n: 2,
                title: 'The Imperial Heart of China',
                text: 'Discover the vast courtyards and palaces of the Forbidden City, home to emperors for five centuries, and the serene Temple of Heaven, where they prayed for good harvests.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 3,
                title: 'The Great Wall',
                text: 'Walk a section of the Great Wall as it winds across the mountains north of Beijing. This evening, enjoy Beijing’s most celebrated dish at a Peking duck dinner.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Breakfast & Dinner',
              },
            ],
            // Beijing's own picture, the Temple of Heaven: not a stand-in here.
            // (The client names the Forbidden City too.)
            media: 'dr-china-beijing-temple-of-heaven',
          },
          {
            place: 'Xi’an',
            nights: 2,
            tagline: '2 nights at The Ritz-Carlton, Xi’an',
            doing: [
              'Stand before the Terracotta Warriors of Xi’an and learn the art of Chinese calligraphy from a practicing master.',
            ],
            days: [
              {
                n: 4,
                title: 'The Summer Palace & the Road to Xi’an',
                text: 'Stroll the lakeside gardens of the Summer Palace before traveling by first-class bullet train to Xi’an, the ancient capital at the start of the Silk Road.',
                overnight: 'The Ritz-Carlton, Xi’an',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 5,
                title: 'The Terracotta Army & the Art of the Brush',
                text: 'Stand before the thousands of Terracotta Warriors, each with its own face, guarding the tomb of China’s first emperor. In the afternoon, enjoy a private calligraphy class with a master, followed by a dumpling banquet and a Tang Dynasty performance.',
                overnight: 'The Ritz-Carlton, Xi’an',
                meals: 'Breakfast & Dinner',
              },
            ],
            // The calligraphy class of Day 5. PICTURE WANTED: the Terracotta
            // Warriors (the library has none).
            media: 'dr-china-xian-calligraphy-class-teacher',
          },
        ],
      },
      {
        title: 'Chapter Two – Sichuan & the Yangtze',
        subtitle: 'Pandas, Spice & the Three Gorges',
        photos: ['dr-china-chengdu-panda-base-eating-bamboo'],
        stays: [
          {
            place: 'Chengdu',
            nights: 2,
            tagline: '2 nights at The St. Regis Chengdu',
            doing: [
              'Meet the giant pandas of Chengdu and cook the celebrated dishes of Sichuan at the Sichuan Cuisine Museum.',
            ],
            days: [
              {
                n: 6,
                title: 'Xi’an’s City Wall & the Journey to Chengdu',
                text: 'Discover Xi’an’s remarkably preserved City Wall before continuing by bullet train to Chengdu, where a traditional hotpot dinner introduces the bold flavors of Sichuan.',
                overnight: 'The St. Regis Chengdu',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 7,
                title: 'Giant Pandas & the Flavors of Sichuan',
                text: 'Begin early, when the giant pandas are at their most active. In the afternoon, cook Sichuan classics at the Sichuan Cuisine Museum, then end the day with the astonishing face-changers of Sichuan opera.',
                overnight: 'The St. Regis Chengdu',
                // The document: "Breakfast, cooking class".
                meals: 'Breakfast & Cooking Class',
              },
            ],
            // Sichuan opera, the evening of Day 7 (the pandas are the chapter's picture).
            media: 'dr-china-chengdu-sichuan-opera-performer',
          },
          {
            place: 'Yangtze River',
            nights: 3,
            tagline: '3 nights aboard the Victoria Isabella',
            doing: [
              'Sail through the Qutang and Wu Gorges of the Yangtze aboard the Victoria Isabella, with a private balcony in every cabin.',
            ],
            days: [
              {
                n: 8,
                title: 'Chongqing & Embarkation',
                text: 'Travel by bullet train to Chongqing, the gateway to the Yangtze. Enjoy Eling Park with a tea break and dinner before boarding the Victoria Isabella in the evening.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 9,
                title: 'Life on the Yangtze',
                text: 'Explore Shuanggui Mountain, then enjoy the river at a gentle pace from your private balcony.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast, Lunch & Dinner',
                // The document: "Optional, at extra cost: …"; the page prints "Optional" itself.
                optional: 'At extra cost: the Ghost City and a Three Kingdoms show.',
              },
              {
                n: 10,
                title: 'The Qutang and Wu Gorges',
                text: 'Sail through the most dramatic stretch of the Yangtze, where sheer cliffs rise from the river, and explore the Goddess Stream by smaller boat. The evening ends with the Captain’s farewell dinner.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast, Lunch & Dinner',
                optional: 'At extra cost: White Emperor City or the Peak of the Three Gorges.',
              },
            ],
            // Chongqing at night, where the ship is boarded on the evening of Day
            // 8: the library's one picture of the gorges stands in the overview
            // (Marc, 26 December 2026), and the ship under the Signature
            // Experiences. PICTURE WANTED: the Qutang or the Wu Gorge, large.
            media: 'dr-china-chongqing-hongyadong-night',
          },
          {
            place: 'Yichang',
            nights: 1,
            tagline: '1 night at Wyndham Grand Yichang Riverside',
            doing: [
              'Visit the Three Gorges Dam, one of the largest engineering projects on Earth, before disembarking in Yichang and discovering the Tribes of the Three Gorges.',
            ],
            days: [
              {
                n: 11,
                title: 'The Three Gorges Dam & Yichang',
                text: 'Visit the Three Gorges Dam, one of the largest engineering projects on Earth, before disembarking in Yichang and discovering the Tribes of the Three Gorges.',
                overnight: 'Wyndham Grand Yichang Riverside',
                meals: 'Breakfast & Dinner',
              },
            ],
            // PICTURE WANTED (`media`): Yichang. The hotel's own view of the river
            // waits until the client releases its library (see the Wyndham record).
          },
        ],
      },
      {
        title: 'Chapter Three – Shanghai',
        subtitle: 'The City of the Future, by the River',
        photos: ['dr-china-shanghai-huangpu-night-skyline'],
        stays: [
          {
            place: 'Shanghai',
            nights: 3,
            tagline: '3 nights at Waldorf Astoria Shanghai on the Bund',
            doing: [
              'Discover Shanghai by night on a private Huangpu River cruise and celebrate with a rooftop farewell above the Bund.',
            ],
            days: [
              {
                n: 12,
                title: 'Shanghai by Night',
                text: 'Fly to Shanghai and settle into our hotel on the Bund. After dinner, discover the illuminated city from the water on a private Huangpu River cruise.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 13,
                title: 'Classical Gardens & Modern Shanghai',
                text: 'Wander the classical Yuyuan Garden and the lanes of the Old Town, then the stylish restored shikumen houses of Xintiandi. The afternoon is yours.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast',
              },
              {
                n: 14,
                title: 'Shanghai, Your Way & a Farewell Above the Bund',
                text: 'A day entirely at leisure. This evening, gather on a rooftop terrace above the Bund for our farewell dinner.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast & Farewell Dinner',
                // Shown: Marc's ruling of 7 December 2026.
                optional: 'At extra cost: a day trip to the canal town of Suzhou.',
              },
              {
                n: 15,
                title: 'Farewell, China',
                text: 'After breakfast, transfer to Shanghai airport for your journey home.',
                meals: 'Breakfast',
              },
            ],
            // Its chapter's picture, so not shown beside the row.
            media: 'dr-china-shanghai-huangpu-night-skyline',
          },
        ],
      },
    ],
    /* The six cards of "Where you'll stay" (page 87), each hotel's record in
       data/hotels/. The Beijing hotel's full name is Marc's (his brief of 1
       December 2026). */
    hotels: [
      {
        place: 'Beijing',
        name: 'The Ritz-Carlton Beijing, Financial Street',
        url: 'https://www.ritzcarlton.com/en/hotels/bjsfs-the-ritz-carlton-beijing-financial-street/overview/',
      },
      {
        place: 'Xi’an',
        name: 'The Ritz-Carlton, Xi’an',
        url: 'https://www.ritzcarlton.com/en/hotels/xiyrz-the-ritz-carlton-xian/overview/',
      },
      {
        place: 'Chengdu',
        name: 'The St. Regis Chengdu',
        url: 'https://www.marriott.com/en-us/hotels/ctuxr-the-st-regis-chengdu/overview/',
      },
      {
        place: 'Yangtze River',
        name: 'Victoria Isabella',
        url: 'https://www.victoriacruises.com/',
      },
      {
        place: 'Yichang',
        name: 'Wyndham Grand Yichang Riverside',
        url: 'https://www.wyndhamhotels.com/wyndham-grand/yichang-china/wyndham-grand-yichang-riverside/overview',
      },
      {
        place: 'Shanghai',
        name: 'Waldorf Astoria Shanghai on the Bund',
        url: 'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/',
      },
    ],
    // The journey's own note under the cards: the ship is named in it (Marc's ruling of 7 December 2026).
    hotelsNote:
      'Our featured hotels and the Victoria Isabella are subject to availability at the time of confirmation. Should an alternative be required, we will carefully select a property or ship of comparable quality and character.',
    // The client's six (page 84).
    highlights: [
      'Walk the Great Wall and discover the imperial treasures of the Forbidden City and the Temple of Heaven.',
      'Stand before the Terracotta Warriors of Xi’an and learn the art of Chinese calligraphy from a practicing master.',
      'Meet the giant pandas of Chengdu and cook the celebrated dishes of Sichuan at the Sichuan Cuisine Museum.',
      'Travel between Beijing, Xi’an, Chengdu and Chongqing by first-class bullet train.',
      'Sail through the Qutang and Wu Gorges of the Yangtze aboard the Victoria Isabella, with a private balcony in every cabin.',
      'Discover Shanghai by night on a private Huangpu River cruise and celebrate with a rooftop farewell above the Bund.',
    ],
    /* The client's four (page 84), each with the client's own photograph of
       it: the calligraphy class in Xi'an; the chef of the cooking class at
       the Sichuan Cuisine Museum; the Victoria Isabella on the Yangtze (the
       library has no large picture of the gorges themselves); the rooftop
       terrace set for the farewell dinner. The pillar beside each is our
       choice. */
    signature: {
      intro:
        'Extraordinary moments that bring us closer to China’s traditions, flavors and people.',
      items: [
        {
          title: 'The Art of the Brush in Xi’an',
          text: 'In a private studio in Xi’an’s historic lane of brush and ink makers, a practicing calligrapher introduces the “four treasures of the study” and guides you as you write a character of personal meaning, such as fortune, harmony or your own name, to take home.',
          media: 'dr-china-xian-calligraphy-class-guests-writing',
          pillar: 'connect',
        },
        {
          title: 'The Flavors of Sichuan, Hands On',
          text: 'At the Sichuan Cuisine Museum, where chili-bean paste ferments in hundreds of clay jars, step into chef’s whites to prepare kung pao chicken, mapo tofu and panda-shaped dumplings, and taste more than twenty Sichuan specialties.',
          media: 'dr-china-chengdu-sichuan-cuisine-museum-chef',
          pillar: 'taste',
        },
        {
          title: 'Through the Three Gorges',
          text: 'Sail the Yangtze through the dramatic Qutang and Wu Gorges aboard the Victoria Isabella, with time to explore the Goddess Stream and the remarkable Three Gorges Dam.',
          media: 'dr-china-yangtze-victoria-isabella-ship',
          pillar: 'adventure',
        },
        {
          title: 'Shanghai Above the Bund',
          text: 'After a private evening cruise on the Huangpu River, gather on a rooftop terrace above the Bund for a farewell dinner, with Shanghai’s historic waterfront on one side and the Lujiazui skyline on the other.',
          media: 'dr-china-shanghai-rooftop-terrace-dinner',
          pillar: 'discover',
        },
      ],
    },
    /* The Peaks2Shores Difference (page 87): the intro and points 01 to 03.
       Points 04 to 06 and the closing quote are the standard ones, held once
       for every journey (lib/journeyDifference.ts). The drawings beside the
       points are our choice. */
    difference: {
      intro: 'A more personal, thoughtfully paced and immersive way to experience China.',
      items: [
        {
          title: 'China’s Great Icons, Thoughtfully Paced',
          icon: 'compass',
          text: 'From the Great Wall and the Terracotta Warriors to the giant pandas and the Three Gorges, discover China’s most extraordinary sights without the rush, with time to understand and enjoy them.',
        },
        {
          title: 'Seamless Travel Throughout',
          icon: 'rail',
          text: 'First-class bullet trains with station lounges, a river cruise with a balcony in every cabin, personal arrival assistance and luggage carried separately on every travel day.',
        },
        {
          title: 'Traditions You Take Part In',
          icon: 'craft',
          text: 'Learn calligraphy from a master, cook the dishes of Sichuan and share the flavors of each region, connecting with China’s culture rather than simply observing it.',
        },
      ],
    },
  },
};
