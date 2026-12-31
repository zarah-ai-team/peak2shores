import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey, type RouteMode, type RouteStop } from '@/lib/journeyTypes';
import type { MediaKey } from '@/lib/media';
import { chinaDepartures } from './dates';

/*
 * China Reimagined, the seventh journey: 15 days from Beijing to Shanghai.
 *
 * Its words are Marc's. His review of 26 December 2026 gave, word for word,
 * the overview and his note, the highlights, the Signature Experiences, the
 * four chapters with their fifteen days, the introduction to the hotels and
 * the six points of The Peaks2Shores Difference. The route, the hotels and
 * the card's description are the client's copy document of 5 December 2026
 * (pages 81-92), read with his rulings of 7 and 12 December: 15 days, Day 1
 * the arrival in Beijing; The St. Regis Chengdu; the optional day in Suzhou
 * is shown; the Victoria Isabella is named in the hotels' note.
 *
 * PICTURES: all from the client's own library: Marc's destination imagery,
 * the China office's photographs of the experiences and the cruise line's of
 * its ship. The Temple of Heaven is the hero Marc prefers (`heroMedia`). The
 * four Signature Experiences and the Yichang stay show illustrations, and
 * the page says so: under the four (`signature.note`) and in the line at its
 * foot (`photoCredits`).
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
  /* The one place whose own photograph this page shows outside the hotel
     pop-ups, the cruise line (her ship on the Yangtze, on the hero's
     timeline), with the credit its hotel record carries; Marc's destination
     imagery is stock and the China office's photographs of the experiences
     need no credit line. Then where the page shows illustrations. */
  photoCredits: ['© Victoria Isabella', { illustrations: 'Signature Experiences and Yichang' }],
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
     82), with the dates of his list of 31 December 2026 and Marc's "&"
     before the last (26 December 2026). */
  departure: 'April, May, September & October 2027',
  departureWindow: 'April 10, May 15, September 11 & October 16, 2027',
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
       stand here: the Three Gorges and Yichang have none, and the hero keeps
       its own for them. */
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
      { place: 'Three Gorges', stop: 'Three Gorges Dam' },
      { place: 'Yichang' },
      { place: 'Shanghai', photo: 'dr-china-shanghai-huangpu-night-skyline' },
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
       pandas and the Yangtze below. The Yangtze's is a part, closer by, of
       the photograph that opens Chapter Three, so that the page shows two
       views of the gorge and not one picture twice. */
    introPhotos: [
      GREAT_WALL,
      'dr-china-xian-tang-paradise-night',
      'dr-china-shanghai-lujiazui-skyline-dusk',
      'dr-china-chengdu-giant-pandas-resting',
      'dr-china-yangtze-gorge-green-river-boats-detail',
    ],
    // Marc's note, in his words (26 December 2026).
    marcNote: {
      quote: [
        'What particularly fascinates me about China is its extraordinary diversity and the remarkable coexistence of ancient traditions and modern innovation. Within one journey, we can immerse ourselves in thousands of years of history, discover fascinating cultural and culinary traditions, experience the natural beauty of the Yangtze River and marvel at the energy of modern Shanghai.',
        'Yet, equally special are those more personal moments — learning an ancient art, sharing an authentic local meal or simply taking the time to observe everyday life and appreciate a culture so different from our own.',
      ],
    },
    /* Marc's four chapters and fifteen days (his review of 26 December 2026),
       each chapter headed as on every journey, with its subtitle under it.
       The stays' own lines are their nights and hotel. Each day stands under
       the stay where its night is spent, names that night's hotel, which
       opens the hotel's pop-up, and lists its meals in the site's one style.
       What is optional that day, at additional cost, is in the day's line for
       it: the page prints "Optional" before it. A stay's `doing` lines are not
       shown (the stay opens to its days); search engines read them.

       PICTURES: each chapter opens with a large photograph: the Great Wall by
       day (the overview shows it at sunset), a giant panda at Chengdu's panda
       base, the gorge and Pudong at night. Each stay has a small picture of
       its own beside its row; so do Chengdu and Shanghai, the only stays of
       their chapters (`showMedia`). */
    parts: [
      {
        // The line break keeps the chapter's name together after the dash.
        title: 'Chapter One –\nThe Wonders of Imperial China',
        subtitle: 'Beijing, the Great Wall & Xi’an',
        photos: ['dr-china-great-wall-watchtower-green-hills'],
        stays: [
          {
            place: 'Beijing',
            nights: 3,
            tagline: '3 nights at The Ritz-Carlton Beijing, Financial Street',
            doing: [
              'Walk the Great Wall and discover the imperial treasures of the Forbidden City and the Temple of Heaven.',
            ],
            days: [
              {
                n: 1,
                title: 'Welcome to Beijing',
                text: 'Welcome to China and its fascinating capital, where centuries of imperial history meet the energy of a modern metropolis. A personalized airport welcome and dedicated luggage arrangements ensure a seamless introduction to our journey.\n\nSettle into the elegant surroundings of The Ritz-\u2060Carlton and take some time to relax after your travels. This evening, come together with your fellow travelers for a welcome dinner as we celebrate the beginning of our discoveries across China.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Dinner',
              },
              {
                n: 2,
                title: 'The Imperial Heart of China',
                text: 'Immerse yourself in the grandeur of imperial Beijing as we discover the magnificent Forbidden City, home to China’s emperors for nearly five centuries. Explore its majestic courtyards, ornate palaces and remarkable architectural treasures, revealing fascinating stories of life within the imperial court.\n\nDiscover the exquisite Temple of Heaven, a masterpiece of traditional Chinese architecture where emperors once performed sacred ceremonies in the hope of abundant harvests. Together, these extraordinary landmarks offer a captivating introduction to China’s rich cultural and spiritual heritage.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 3,
                title: 'The Legendary Great Wall of China',
                text: 'Experience one of the world’s most extraordinary architectural achievements as we venture into the mountains north of Beijing to discover the legendary Great Wall of China. Walk along its ancient ramparts, admire the sweeping mountain vistas and appreciate the remarkable history behind this enduring symbol of Chinese civilization.\n\nThis evening, discover another of Beijing’s celebrated traditions as we savor an authentic Peking duck dinner, experiencing the distinctive flavors and culinary craftsmanship behind one of China’s most iconic dishes.',
                overnight: 'The Ritz-Carlton Beijing, Financial Street',
                meals: 'Breakfast & Dinner',
              },
            ],
            media: 'dr-china-beijing-forbidden-city-meridian-gate',
          },
          {
            place: 'Xi’an',
            nights: 2,
            tagline: '2 nights at The Ritz-Carlton, Xi’an',
            doing: [
              'Marvel at the extraordinary Terracotta Warriors of Xi’an and immerse yourself in the centuries-old art of Chinese calligraphy.',
            ],
            days: [
              {
                n: 4,
                title: 'Beijing’s Imperial Gardens & the Ancient Silk Road',
                text: 'Discover the tranquil beauty of Beijing’s magnificent Summer Palace, where ornate pavilions, beautifully landscaped gardens and the shimmering waters of Kunming Lake reflect the elegance of China’s imperial past.\n\nExperience China’s remarkable high-speed rail network in first-class comfort as we journey to Xi’an, an ancient imperial capital and historic gateway to the legendary Silk Road. Settle into the elegant surroundings of The Ritz-\u2060Carlton before enjoying dinner.',
                overnight: 'The Ritz-Carlton, Xi’an',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 5,
                title: 'The Terracotta Warriors & the Art of the Brush',
                text: 'Marvel at the extraordinary Terracotta Warriors, one of the world’s greatest archaeological discoveries. Created more than 2,000 years ago to accompany China’s first emperor into the afterlife, these remarkably detailed figures offer a fascinating glimpse into the history and craftsmanship of ancient China.\n\nImmerse yourself in the centuries-old art of Chinese calligraphy during a hands-on experience, discovering the beauty and meaning behind this treasured cultural tradition. This evening, savor a traditional dumpling banquet and experience the splendor of the Tang Dynasty through an enchanting performance of traditional music, dance and colorful costumes.',
                overnight: 'The Ritz-Carlton, Xi’an',
                meals: 'Breakfast & Dinner',
              },
            ],
            media: 'dr-china-xian-terracotta-warriors-pit',
          },
        ],
      },
      {
        title: 'Chapter Two –\nThe Soul of Sichuan',
        subtitle: 'Chengdu · Giant Pandas, Culinary Traditions & Cultural Discovery',
        photos: ['dr-china-chengdu-panda-base-eating-bamboo'],
        stays: [
          {
            place: 'Chengdu',
            nights: 2,
            tagline: '2 nights at The St. Regis Chengdu',
            doing: [
              'Encounter Chengdu’s beloved giant pandas, discover authentic Sichuan flavors through a hands-on cooking experience and enjoy traditional Sichuan opera.',
            ],
            days: [
              {
                n: 6,
                title: 'Ancient City Walls & the Flavors of Sichuan',
                text: 'Discover Xi’an’s remarkably preserved ancient City Wall, an impressive testament to the city’s imperial heritage. Admire its imposing fortifications and gain a fascinating perspective on the contrast between the historic city and the vibrant metropolis that surrounds it.\n\nContinue by first-class high-speed train to Chengdu, the cultural and culinary heart of Sichuan, celebrated for its relaxed way of life and extraordinary gastronomic traditions. This evening, experience the convivial atmosphere and distinctive flavors of an authentic Sichuan hotpot dinner.',
                overnight: 'The St. Regis Chengdu',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 7,
                title: 'Giant Pandas & the Art of Sichuan Living',
                text: 'Begin our day with an unforgettable encounter with China’s beloved giant pandas, observing these remarkable animals during the cooler morning hours when they are typically most active. Discover more about the conservation efforts dedicated to protecting one of the world’s most treasured species.\n\nImmerse yourself in Sichuan’s celebrated culinary heritage during a hands-on cooking experience, discovering the distinctive ingredients, aromatic spices and traditional techniques behind its wonderfully complex flavors. This evening, experience the captivating artistry of traditional Sichuan opera, including its extraordinary face-changing performance, where performers transform their colorful masks in the blink of an eye.',
                overnight: 'The St. Regis Chengdu',
                meals: 'Breakfast & Cooking Experience',
              },
            ],
            // The Sichuan opera of Day 7's evening; the pandas open the chapter.
            media: 'dr-china-chengdu-sichuan-opera-performer',
            showMedia: true,
          },
        ],
      },
      {
        title: 'Chapter Three – The Mighty Yangtze',
        subtitle: 'Chongqing, the Three Gorges & Yichang',
        photos: ['dr-china-yangtze-gorge-green-river-boats'],
        stays: [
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
                title: 'Chongqing & the Gateway to the Yangtze',
                text: 'Journey by first-class high-speed train to Chongqing, a fascinating metropolis built among steep hills at the confluence of the Yangtze and Jialing rivers.\n\nDiscover the scenic surroundings of Eling Park and enjoy a traditional Chinese tea break, taking time to appreciate the city’s remarkable setting. Following dinner, embark on the Victoria Isabella, settle into your elegantly appointed Executive Cabin with its private balcony and prepare for three memorable nights on the mighty Yangtze.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 9,
                title: 'Life Along the Mighty Yangtze',
                text: 'Awaken to the ever-changing landscapes of the Yangtze, a river that has shaped China’s history, culture and daily life for thousands of years. Venture ashore to explore Shuanggui Mountain, discovering its tranquil natural surroundings and cultural heritage.\n\nEnjoy the unhurried rhythm of river cruising, relax on board and watch the passing landscapes unfold from the comfort of your private balcony.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast, Lunch & Dinner',
                optional:
                  'At additional cost: Fengdu Ghost City and a Three Kingdoms cultural performance.',
              },
              {
                n: 10,
                title: 'The Spectacular Three Gorges',
                text: 'Experience some of China’s most breathtaking natural scenery as we sail through the magnificent Qutang and Wu Gorges, where towering cliffs, mist-covered mountains and dramatic rock formations rise above the waters of the Yangtze.\n\nExplore the enchanting Goddess Stream aboard a smaller boat, allowing us to venture deeper into this remarkable landscape and appreciate its natural beauty from a different perspective. This evening, come together for the Captain’s farewell dinner as we celebrate our discoveries along the river.',
                overnight: 'Victoria Isabella',
                meals: 'Breakfast, Lunch & Dinner',
                optional: 'At additional cost: White Emperor City or the Peak of the Three Gorges.',
              },
            ],
            // Chongqing at night, where the ship is boarded on the evening of Day 8.
            media: 'dr-china-chongqing-hongyadong-night',
          },
          {
            place: 'Yichang',
            nights: 1,
            tagline: '1 night at Wyndham Grand Yichang Riverside',
            doing: [
              'Discover the extraordinary Three Gorges Dam, one of the world’s most ambitious engineering achievements and a fascinating illustration of modern China’s technological capabilities.',
              'Following disembarkation, discover a different side of life along the Yangtze at the Three Gorges Tribe scenic area, where traditional riverside architecture, local customs and cultural traditions offer a glimpse into the region’s rich heritage.',
            ],
            days: [
              {
                n: 11,
                title: 'Engineering Marvels & Riverside Traditions',
                text: 'Discover the extraordinary Three Gorges Dam, one of the world’s most ambitious engineering achievements and a fascinating illustration of modern China’s technological capabilities.\n\nFollowing disembarkation, discover a different side of life along the Yangtze at the Three Gorges Tribe scenic area, where traditional riverside architecture, local customs and cultural traditions offer a glimpse into the region’s rich heritage.\n\nConclude our day in Yichang, relaxing in the comfortable surroundings of our riverside hotel before continuing to Shanghai the following morning.',
                overnight: 'Wyndham Grand Yichang Riverside',
                meals: 'Breakfast & Dinner',
              },
            ],
            // An illustration (`photoCredits` says so): a part, closer by, of the
            // one under Signature Experience 03, so the two are not one picture.
            media: 'dr-china-three-gorges-tribe-dancer-illustration',
          },
        ],
      },
      {
        title: 'Chapter Four – Shanghai Reimagined',
        subtitle: 'Timeless Elegance & the City of Tomorrow',
        photos: ['dr-china-shanghai-pudong-panorama-night'],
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
                title: 'Shanghai Illuminated',
                text: 'Fly to Shanghai, China’s captivating cosmopolitan metropolis, and settle into the elegant surroundings of our hotel on the historic Bund.\n\nThis evening, following dinner, experience one of the most spectacular cityscapes in the world during an exclusive private cruise along the Huangpu River. Admire the beautifully illuminated historic waterfront on one side and the futuristic skyline of Pudong on the other — a magnificent introduction to Shanghai’s extraordinary contrasts.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 13,
                title: 'The Timeless & Contemporary Faces of Shanghai',
                text: 'Discover a different side of Shanghai as we explore the exquisite classical architecture, tranquil ponds and intricately designed pavilions of Yuyuan Garden, before wandering through the atmospheric lanes of the Old Town.\n\nExperience the city’s more contemporary character in fashionable Xintiandi, where beautifully restored traditional shikumen houses blend seamlessly with stylish boutiques, cafés and restaurants.\n\nThe remainder of the day is yours to discover Shanghai at your own pace.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast',
              },
              {
                n: 14,
                title: 'Shanghai at Your Leisure & a Spectacular Farewell',
                text: 'Enjoy the luxury of an unhurried day in Shanghai. Perhaps explore its elegant neighborhoods, discover contemporary art galleries, indulge in some shopping, stroll along the historic Bund or simply unwind in the exceptional surroundings of our hotel.\n\nThis evening, gather for a memorable rooftop farewell dinner overlooking Shanghai’s magnificent waterfront and illuminated skyline. Raise a glass to the extraordinary places, fascinating people, shared experiences and wonderful memories that have made our journey through China so special.',
                overnight: 'Waldorf Astoria Shanghai on the Bund',
                meals: 'Breakfast & Farewell Dinner',
                // Shown: Marc's ruling of 7 December 2026.
                optional:
                  'At additional cost: An excursion to Suzhou, celebrated for its picturesque canals, classical gardens and rich cultural heritage.',
              },
              {
                n: 15,
                title: 'Until We Meet Again, China',
                text: 'Following breakfast, bid farewell to China as you transfer to Shanghai Airport for your onward journey, taking home wonderful memories of a country of extraordinary beauty, fascinating traditions and captivating contrasts.',
                meals: 'Breakfast',
              },
            ],
            // The Old Town of Day 13; Pudong at night opens the chapter.
            media: 'dr-china-shanghai-yuyuan-bazaar-dusk',
            showMedia: true,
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
    // Marc's introduction for this journey, which speaks of the cruise too (26 December 2026).
    staysIntro:
      'Handpicked luxury hotels and an exceptional river cruise experience, selected for their distinctive character, exceptional hospitality and authentic sense of place.',
    // The journey's own note under the cards: the ship is named in it (Marc's ruling of 7 December 2026).
    hotelsNote:
      'Our featured hotels and the Victoria Isabella are subject to availability at the time of confirmation. Should an alternative be required, we will carefully select a property or ship of comparable quality and character.',
    // Marc's six (his review of 26 December 2026).
    highlights: [
      'Walk along the legendary Great Wall and discover Beijing’s imperial treasures, including the Forbidden City, Temple of Heaven and magnificent Summer Palace.',
      'Marvel at the extraordinary Terracotta Warriors of Xi’an and immerse yourself in the centuries-old art of Chinese calligraphy.',
      'Encounter Chengdu’s beloved giant pandas, discover authentic Sichuan flavors through a hands-on cooking experience and enjoy traditional Sichuan opera.',
      'Experience China’s remarkable contrasts aboard first-class high-speed trains and discover the fascinating mountain metropolis of Chongqing.',
      'Sail through the spectacular Three Gorges of the Yangtze aboard Victoria Isabella and marvel at the monumental Three Gorges Dam.',
      'Experience Shanghai’s dazzling skyline aboard a private Huangpu River cruise and celebrate our journey with a memorable rooftop farewell overlooking the Bund.',
    ],
    /* Marc's four (his review of 26 December 2026), one for each of his four
       pillars. Their pictures are illustrations of the experiences, and the
       note under the cards says so. They are square, and a phone shows them
       whole, so that nobody in them is cut off (his notes of 29 December
       2026). */
    signature: {
      intro:
        'Extraordinary moments that invite us to look beyond China’s iconic landmarks and connect more deeply with its people, traditions and culture.',
      items: [
        {
          title: 'The Art of the Brush in Xi’an',
          text: 'Discover the beauty and meaning behind one of China’s most treasured artistic traditions. Through a hands-on calligraphy experience, explore the delicate relationship between brush, ink and paper while creating your own personal expression of this centuries-old art.',
          media: 'dr-china-xian-calligraphy-illustration',
          pillar: 'connect',
        },
        {
          title: 'The Art of Sichuan Cuisine',
          text: 'Immerse yourself in one of China’s most celebrated culinary traditions. Discover the distinctive ingredients, aromatic spices and fascinating techniques behind Sichuan cuisine as you prepare and savor authentic regional dishes during a hands-on cooking experience.',
          media: 'dr-china-sichuan-cooking-illustration',
          pillar: 'taste',
        },
        {
          title: 'Beyond the Three Gorges',
          text: 'Discover the dramatic landscapes and fascinating cultural heritage of the Yangtze River aboard Victoria Isabella. Beyond its towering cliffs and picturesque river valleys, explore the traditions, stories and distinctive ways of life of the communities that call this remarkable region home.',
          media: 'dr-china-three-gorges-tribe-illustration',
          pillar: 'adventure',
        },
        {
          title: 'Shanghai Illuminated',
          text: 'Experience the magic of Shanghai after dark aboard a private Huangpu River cruise, taking in the city’s spectacular illuminated skyline. Celebrate our journey with an elegant rooftop farewell dinner overlooking the iconic Bund, a memorable finale to our discoveries across China.',
          media: 'dr-china-shanghai-river-cruise-illustration',
          pillar: 'discover',
        },
      ],
      note: 'Illustrative imagery',
      square: true,
    },
    /* The Peaks2Shores Difference: the introduction and all six points are
       Marc's for this journey (his review of 26 December 2026), each with the
       drawing he names for it. The closing quote is the standard one, held
       once for every journey (lib/journeyDifference.ts). */
    difference: {
      intro: 'A more personal, thoughtfully curated and immersive way to experience China.',
      items: [
        {
          title: 'China’s Great Icons, Reimagined',
          icon: 'compass',
          text: 'From the Great Wall and the Terracotta Warriors to the giant pandas and the majestic Three Gorges, experience China’s extraordinary landmarks through a thoughtfully curated journey that goes beyond the expected.',
        },
        {
          title: 'Seamless Travel Throughout',
          icon: 'rail',
          text: 'First-class high-speed rail, VIP station lounges, personalized arrival assistance, dedicated luggage arrangements and a scenic Yangtze River cruise make discovering China remarkably effortless.',
        },
        {
          title: 'Authentic Connections & Signature Moments',
          icon: 'connect',
          text: 'Discover the art of Chinese calligraphy, master the flavors of Sichuan alongside local culinary experts and experience traditions through meaningful encounters with the people who keep them alive.',
        },
        {
          title: 'The Luxury of Time',
          icon: 'time',
          text: 'Thoughtfully paced days balance inspiring discoveries with meaningful time at leisure, allowing you to enjoy your surroundings, explore independently or simply savor the moment.',
        },
        {
          title: 'Exceptional Stays, Thoughtfully Selected',
          icon: 'building',
          text: 'From distinguished luxury hotels in China’s most fascinating cities to a private balcony overlooking the Yangtze, our carefully selected accommodations are an integral part of the journey itself.',
        },
        {
          title: 'Small Groups. Personal Attention.',
          icon: 'group',
          text: 'With just 10–18 guests, a dedicated English-\u2060speaking Journey Director accompanying you throughout and expert local guides, enjoy a more intimate, personal and enriching way to discover China.',
        },
      ],
    },
  },
};
