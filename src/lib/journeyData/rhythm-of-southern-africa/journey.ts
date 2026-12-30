import { groupSizeLabel, MAX_GUESTS } from '@/lib/availability';
import { experience, type Journey } from '@/lib/journeyTypes';

/*
 * The Rhythm of Southern Africa, from Marc's email of 28 November 2026 ("THE
 * RHYTHM OF SOUTHERN AFRICA"), built like Swiss Elegance and given the first
 * place everywhere, as he asks: he expects it to be one of the bestsellers.
 * Its main message (Marc, 28 Nov): four countries, just three hotels. The
 * July 2027 departure is his primary one; May and June departures may follow
 * once the hotels and lodges are reconfirmed, so none is entered. Its price
 * stands with its departure (rates.ts), and no guest count is ever shown. The
 * words are Marc's own, his short paragraphs joined; "venturing into
 * Botswana's on the next day" in his introduction reads "venturing into
 * Botswana the next day".
 *
 * His review of 9 December 2026 (paragraphs 538-702) is applied throughout:
 * the tagline, Greater Kruger and Chobe National Park on the timeline, the
 * overview's pictures, the six Journey Highlights, four of his twelve
 * revised Signature Experiences (the coordinator's choice, three or four per
 * journey), the chapters' headings, lines and pictures, the new last
 * paragraph of Day 3, the stays' opening line and disclaimer, and the six
 * points of The Peaks2Shores Difference. He asked for shorter day texts
 * without supplying them: they are shortened by cutting only, no word added.
 *
 * The round of 17 December 2026 (the client's copy document of 5 December,
 * pages 8-18, with Marc's later rulings): the overview's label names the
 * route without "From" and its headline is kept; his note for this page (13
 * December); Chobe by land and water takes the place of the Zambia elephant
 * encounter among the four Signature Experiences; the stays open with the
 * line every journey shares; and points 04 to 06 of The Peaks2Shores
 * Difference carry the wording every journey shares. Its pictures: the
 * overview's four placed for the collage's frames, and under the large
 * photographs of Chapters One and Three the evenings the client's Content
 * Library covers (the sunset catamaran, GOLD Restaurant, The Boma), each
 * credited in `photoCredits`.
 *
 * His review of 26 December 2026 gives two stays their own picture: Cape
 * Town the travelers in the yellow frame before Table Mountain, beside the
 * stay's row; Victoria Falls the sunset on the Zambezi, which stands among
 * its chapter's photographs.
 */
export const journey: Journey = {
  slug: 'rhythm-of-southern-africa',
  n: 'No. 01',
  title: 'The Rhythm of Southern Africa',
  eyebrow: 'South Africa ● Zimbabwe ● Botswana ● Zambia',
  // The route as the overview's label gives it, "The journey · Cape Town to
  // Victoria Falls" (the client's copy document of 5 December 2026, page 10).
  // The overview's headline is the flyer's introTitle.
  lead: 'Cape Town to Victoria Falls',
  blurb:
    'From Cape Town’s spectacular coastline and celebrated wine estates to the untamed wilderness of Greater Kruger, the mighty Victoria Falls and the wildlife-rich waters of the Chobe River, discover the remarkable diversity of Southern Africa.',
  country: 'South Africa & Zimbabwe & Botswana & Zambia',
  mainCountry: 'South Africa',
  // The places whose own photographs this page shows, each credit exactly as
  // the client gave it (Ishika's email of 13 December 2026), in the order the
  // pictures come: the sunset catamaran and GOLD Restaurant in Chapter One,
  // The Boma in Chapter Three. No `moreJourneys`: the client's copy document
  // names none for this page ("Keep as live").
  photoCredits: ['Mirage Catamaran', 'GOLD Restaurant', 'Victoria Falls Safari Collection'],
  region: 'Cape Town to Victoria Falls',
  coords: [24.5, -25.5],
  /* Marc's journey map: the three hubs, with the Cape Peninsula and the
     Winelands as days out from Cape Town and Zambia (Livingstone) and
     Botswana (Chobe National Park) as days out from Victoria Falls, so each
     returns to its hub; the flights as he gives them: Cape Town to the
     Greater Kruger, on to Victoria Falls, and the last to Johannesburg.
     His review of 9 December 2026: "Greater Kruger" for Kapama and "Chobe
     National Park" for Chobe on the timeline (paragraphs 553-554). The hero's
     timeline lists the seven places of his itinerary line (paragraph 539);
     Johannesburg, where the last flight lands, stays on the map only.
     Unnamed shape points (`via`) keep the drives on their roads: down the
     Atlantic side of the peninsula by Camps Bay, Hout Bay and Chapman's Peak
     to Cape Point and back by Boulders Beach and Kalk Bay (Day 3); out to the
     Winelands by Stellenbosch and back from Franschhoek by Paarl (Day 4); and
     to Chobe by the Kazungula border (Day 10). */
  route: [
    { name: 'Cape Town', coords: [18.424, -33.925] },
    { name: 'via', coords: [18.378, -33.951], via: true },
    { name: 'via', coords: [18.351, -34.046], via: true },
    { name: 'via', coords: [18.357, -34.087], via: true },
    { name: 'via', coords: [18.374, -34.199], via: true },
    { name: 'Cape Peninsula', coords: [18.497, -34.357] },
    { name: 'via', coords: [18.451, -34.197], via: true },
    { name: 'via', coords: [18.449, -34.128], via: true },
    { name: 'via', coords: [18.47, -34.03], via: true },
    { name: 'Cape Town', coords: [18.424, -33.925] },
    { name: 'via', coords: [18.62, -33.97], via: true },
    { name: 'via', coords: [18.86, -33.935], via: true },
    { name: 'Cape Winelands', coords: [19.0, -33.92] },
    { name: 'via', coords: [19.12, -33.91], via: true },
    { name: 'via', coords: [18.96, -33.73], via: true },
    { name: 'via', coords: [18.65, -33.86], via: true },
    { name: 'Cape Town', coords: [18.424, -33.925] },
    { name: 'Greater Kruger', coords: [31.05, -24.4], by: 'air' },
    { name: 'Victoria Falls', coords: [25.84, -17.93], by: 'air' },
    { name: 'Livingstone', coords: [25.86, -17.84] },
    { name: 'Victoria Falls', coords: [25.84, -17.93] },
    { name: 'via', coords: [25.265, -17.79], via: true },
    { name: 'Chobe National Park', coords: [25.15, -17.82] },
    { name: 'via', coords: [25.265, -17.79], via: true },
    { name: 'Victoria Falls', coords: [25.84, -17.93] },
    { name: 'Johannesburg', coords: [28.05, -26.2], by: 'air', timeline: false },
  ],
  /* The card's Itinerary, two lines by country (Marc's review of December
     2026): the dash after a country is set by the card. */
  cardRoute: [
    {
      lead: 'South Africa',
      stops: ['Cape Town', 'Cape Peninsula', 'Cape Winelands', 'Greater Kruger'],
    },
    {
      stops: [
        'Zimbabwe – Victoria Falls',
        'Zambia – Livingstone',
        'Botswana – Chobe National Park',
      ],
    },
  ],
  days: 12,
  departure: 'July 2027',
  departureWindow: 'July 10 – 21, 2027',
  departureISO: '2027-07-10',
  departureMonths: ['2027-07'],
  departures: [{ start: '2027-07-10', end: '2027-07-21' }],
  group: groupSizeLabel,
  groupMax: MAX_GUESTS,
  hostedByMarc: false,
  who: [],
  inspire: ['Nature', 'Culture', 'Food & Wine'],
  tags: ['Nature', 'Culture'],
  listMedia: 'sa-list',
  cardMedia: 'sa-card',
  heroMedia: 'sa-hero',
  featured: true,
  seo: {
    title: 'The Rhythm of Southern Africa',
    description:
      '12 days through South Africa, Zimbabwe, Botswana and Zambia with just three hotels and 10–18 guests: Cape Town and the Winelands, a Greater Kruger safari at Kapama, Victoria Falls, Chobe National Park and the Elephant Café.',
  },
  flyer: {
    included: experience,
    // Marc's review of 9 December 2026, paragraph 551; the card carries the same line (card.ts).
    tagline: 'From the shores of Cape Town to the wild heart of Africa.',
    // The overview's headline, as it is live (the same document: "Keep as live").
    introTitle: 'From Cape Town to Victoria Falls',
    intro: [
      'There are places in the world that stay with you long after you return home. Southern Africa is undoubtedly one of them.',
      'It is a land of extraordinary contrasts — where mountains meet oceans, vineyards unfold beneath dramatic landscapes, wildlife roams freely across vast wilderness reserves, and mighty rivers sustain some of the most remarkable natural environments on Earth.',
      'Our journey begins in Cape Town, one of the world’s most beautifully situated cities, where the iconic silhouette of Table Mountain overlooks a vibrant coastal metropolis rich in culture, history and culinary creativity. From spectacular coastal drives and encounters with African penguins to the elegant wine estates of the Cape Winelands, we discover the many different rhythms of South African life.',
      'We then exchange the ocean for the wilderness as we journey into the heart of the Greater Kruger region, where our exceptional safari retreat at Kapama Private Game Reserve invites us to experience Africa in its most captivating and untamed form. Early morning game drives, intimate wildlife encounters, golden African sunsets and evenings surrounded by the sounds of the bush create memories that will remain with us forever.',
      'Our adventure continues to the banks of the mighty Zambezi River in Zimbabwe, where the extraordinary Victoria Falls provides the backdrop for our final chapter. From here, we cross into Zambia for an unforgettable elephant encounter and riverside dining experience before venturing into Botswana the next day, visiting the legendary Chobe National Park and discovering its remarkable wildlife both on land and from the water.',
      'Throughout our journey, three exceptional retreats become our home away from home, offering the comfort, warmth and freedom to truly enjoy each destination.',
      'Thoughtfully paced, personally curated and enriched by authentic encounters, extraordinary landscapes and exceptional hospitality, The Rhythm of Southern Africa invites us to discover not simply the beauty of Africa, but its remarkable spirit.',
      'Africa is not simply a place you visit. It is a place you feel.',
    ],
    /* The overview's four pictures (the client's list of 21 December 2026,
       A8: no group photographs; Cape Town, Kruger wildlife and Victoria Falls,
       one per chapter, as Marc asked): Cape Town and Lion's Head from Table
       Mountain in the large frame on the left (Chapter One), the young lion (Chapter
       Two) and the curtain of Victoria Falls (Chapter Three) in the two small
       frames, and the coast below Cape Point in the wide, low frame. All
       Marc's own photographs, so none is credited. */
    introPhotos: [
      'sa-table-mountain',
      'dr-south-africa-safari-young-lion-grass',
      'sa-card',
      'dr-south-africa-cape-point-cliffs',
    ],
    // A note from Marc: the text he chose for this page, word for word
    // (Ishika's email of 13 December 2026).
    marcNote: {
      quote:
        'Some places stay with you. For me, it was standing at Cape Point, sharing lunch at the Elephant Café and feeling the spray of Victoria Falls. This journey is how I would want to experience Southern Africa again: four countries, three exceptional retreats, and every moment taken at an unhurried pace.',
    },
    parts: [
      {
        // Paragraphs 603-604; his "VINYARDS" set right as "Vineyards". The
        // heading names the chapter's place, as on every journey (ruling R25).
        title: 'Chapter One – Cape Town',
        subtitle: 'Iconic Mountains, Captivating Coastlines & Storied Vineyards',
        // Under the chapter's large photograph, two of its evenings in the
        // places' own photographs (the client's Content Library, 13 December
        // 2026): the sunset catamaran of Day 2 and GOLD Restaurant of Day 5.
        // Their credits are in `photoCredits`.
        photos: [
          'dr-south-africa-cape-town-aerial-table-mountain',
          'dr-south-africa-cape-town-mirage-catamaran-aerial',
          'dr-south-africa-cape-town-gold-restaurant-guests-drumming',
        ],
        stays: [
          {
            place: 'Cape Town',
            nights: 5,
            tagline:
              'Five nights at Cape Grace, discovering iconic mountain landscapes, spectacular coastlines, vibrant culture and celebrated winelands.',
            doing: [
              'Ascend Table Mountain and see Cape Town from the sea aboard a luxury sunset catamaran.',
              'Discover the Cape Peninsula, from Chapman’s Peak Drive and Cape Point to the African penguins of Boulders Beach.',
              'Savor the Cape Winelands, then an evening of food, music and rhythm at GOLD Restaurant.',
            ],
            // Marc's picture for the stay, beside its row: the chapter's three
            // photographs above it stay as they are.
            media: 'dr-south-africa-guests-table-mountain-frame',
            showMedia: true,
            days: [
              {
                n: 1,
                title: 'Welcome to South Africa',
                subtitle: 'Where our African adventure begins',
                text: 'Welcome to Cape Town! Beautifully situated between the Atlantic Ocean and the dramatic backdrop of Table Mountain, Cape Town offers an extraordinary introduction to the diversity and beauty of Southern Africa.\n\nUpon arrival, enjoy a comfortable transfer to our beautiful waterfront retreat, Cape Grace. The remainder of the day is intentionally left at leisure, allowing you to unwind after your international journey.\n\nPerhaps take a leisurely stroll through the vibrant V&A Waterfront or simply relax at our exceptional hotel. Our African adventure has only just begun.',
                overnight: 'Cape Grace, Cape Town',
                meals: 'None – arrival day at leisure',
              },
              {
                n: 2,
                title: 'Cape Town: From Mountain to Ocean',
                subtitle: 'Discovering the extraordinary Mother City',
                text: 'Weather permitting, ascend iconic Table Mountain by cableway and take in spectacular panoramic views across Cape Town, the Atlantic Ocean and the surrounding mountain landscapes.\n\nOur exploration continues through the city’s fascinating neighborhoods and historic landmarks, including the colorful streets of Bo-\u2060Kaap, St. George’s Cathedral and the beautiful Company’s Garden. Enjoy a memorable lunch at The Bungalow, or a similarly selected coastal restaurant.\n\nLater, experience the city from the water aboard a luxury sunset catamaran cruise, enjoying a glass of bubbly as we admire Cape Town’s extraordinary coastline. This evening, we gather for dinner celebrating the beginning of our shared African adventure.',
                overnight: 'Cape Grace, Cape Town',
                meals: 'Breakfast, Lunch & Dinner',
              },
              {
                n: 3,
                title: 'The Cape Peninsula: Where Mountains Meet the Sea',
                subtitle: 'Spectacular coastal landscapes and unforgettable wildlife encounters',
                text: 'Few coastal journeys rival the extraordinary beauty of the Cape Peninsula. Today, we discover its dramatic landscapes, charming coastal communities and remarkable wildlife.\n\nOur journey takes us through beautiful Camps Bay and Hout Bay, where a boat excursion offers the opportunity to observe Cape fur seals in their natural surroundings, sea conditions permitting. Continue along the spectacular Chapman’s Peak Drive toward the legendary Cape of Good Hope and Cape Point, where rugged cliffs and endless ocean views create an extraordinary sense of place.\n\nEnjoy lunch in charming Kalk Bay before encountering the African penguins of Boulders Beach. Further discoveries include a planned visit to Cape Point Vineyards before returning to Cape Town for an evening at leisure.',
                overnight: 'Cape Grace, Cape Town',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 4,
                title: 'The Cape Winelands: A Celebration of Wine & Lifestyle',
                subtitle: 'Beautiful landscapes, exceptional wines and timeless hospitality',
                text: 'Today, we exchange the Atlantic coastline for the Cape Winelands. Surrounded by dramatic mountains, rolling vineyards and historic estates, this region is celebrated for its remarkable wines, culinary traditions and relaxed sophistication.\n\nOur carefully curated experience introduces us to some of South Africa’s most celebrated wine estates, with planned visits to properties such as La Motte, Waterford and Lanzerac. Enjoy guided wine tastings, a wine pairing and a fascinating cellar experience.\n\nA beautiful lunch at one of the region’s renowned estates provides another opportunity to savor the flavors and hospitality of the Cape. We also enjoy time to explore the charming town of Franschhoek independently before returning to Cape Town.',
                overnight: 'Cape Grace, Cape Town',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 5,
                title: 'Cape Town: Your City, Your Way',
                subtitle: 'The luxury of time and an evening celebrating Africa',
                text: 'Today is intentionally left largely at leisure. Perhaps enjoy a leisurely morning at Cape Grace, explore the V&A Waterfront, indulge in a spa treatment or revisit one of your favorite corners of the city.\n\nThis evening, we come together for a memorable celebration at GOLD Restaurant. Through interactive drumming, traditional entertainment and African-inspired dishes, we experience the warmth, diversity and extraordinary energy of the continent. A fitting conclusion to our Cape Town chapter.',
                overnight: 'Cape Grace, Cape Town',
                meals: 'Breakfast & Dinner',
                // His paragraph on the optional experiences, word for word, in the day's field for them.
                optional:
                  'For those seeking additional adventure, our Peaks2Shores Journey Director can assist with a curated selection of optional experiences, including a scenic helicopter flight over Cape Town, a guided cultural experience, a vintage sidecar adventure, an Atlantic Dunes jeep and sandboarding experience, shark cage diving and abseiling on Table Mountain. Optional activities are subject to availability, weather conditions and additional charges.',
              },
            ],
          },
        ],
      },
      {
        // Paragraphs 605-607: the picture is unchanged (the lion, now the
        // chapter's own, larger). His "GREATER KRUGER –" is the heading's
        // place (ruling R25).
        title: 'Chapter Two – Greater Kruger',
        subtitle: 'Into the Heart of the African Wilderness',
        photos: ['sa-kapama'],
        stays: [
          {
            // "Greater Kruger", as on the timeline and the map (paragraph 553).
            place: 'Greater Kruger',
            nights: 2,
            tagline:
              'Two nights at Kapama River Lodge, immersed in the untamed beauty of the African bush and extraordinary wildlife encounters.',
            doing: [
              'Set out on morning and afternoon game drives with expert safari rangers.',
              'Enjoy the timeless African tradition of sundowners in the wilderness.',
              'Relax by the pool, or with an optional spa treatment, between safari experiences.',
            ],
            // The lion is the chapter's picture now, and so the stay's in the
            // itinerary (ruling R28); no page draws this one at present.
            media: 'sa-sundowners',
            days: [
              {
                n: 6,
                title: 'From the Cape to the African Wilderness',
                subtitle: 'The beginning of our safari adventure',
                text: 'Today, we leave the coastal landscapes of Cape Town behind and journey by air toward the Greater Kruger region, one of Africa’s most celebrated wildlife destinations. Upon arrival, we continue to Kapama Private Game Reserve, where our exceptional safari lodge welcomes us into an entirely different world.\n\nFollowing lunch and afternoon refreshments, our first safari adventure begins. Accompanied by experienced safari rangers, venture into the reserve in search of its remarkable wildlife, from majestic elephants and giraffes to the legendary Big Five. As the afternoon light transforms the landscape, enjoy the timeless African tradition of sundowners in the wilderness.\n\nReturn to our lodge for a wonderful dinner and our first evening surrounded by the sounds of the African bush.',
                overnight: 'Kapama River Lodge',
                meals: 'Breakfast, Lunch & Dinner, subject to arrival flight timing',
              },
              {
                n: 7,
                title: 'Kapama: The Extraordinary Rhythm of the Wild',
                subtitle: 'From the first light of dawn to the golden African sunset',
                text: 'There is something truly magical about waking up in the African wilderness. As the first light appears across the bush, we set out on an early morning game drive, when wildlife is often particularly active and the landscape comes alive with the sounds of nature.\n\nEnjoy morning coffee in the bush before returning to our lodge for breakfast. The middle of the day is yours to enjoy the exceptional surroundings of Kapama. Perhaps relax by the pool, indulge in an optional spa treatment or simply appreciate the tranquility of this beautiful natural setting.\n\nFollowing afternoon refreshments, we venture out once again for another unforgettable safari experience, discovering the wilderness as the day gives way to evening. Our day concludes with sundowners and dinner at the lodge, sharing stories and memories of our remarkable wildlife encounters.',
                overnight: 'Kapama River Lodge',
                meals: 'Breakfast, Lunch & Dinner',
              },
            ],
          },
        ],
      },
      {
        // Paragraphs 608-610; his "VICTORIA FALLS –" is the heading's place
        // (ruling R25).
        title: 'Chapter Three – Victoria Falls',
        subtitle: 'The Wonders of the Zambezi & Beyond',
        // Under the chapter's large photograph, its first and last evenings:
        // the sunset on the Zambezi of Day 8 (Marc's picture for the stay)
        // and the dancers of The Boma, the farewell dinner of Day 11 (the
        // Victoria Falls Safari Collection's own photograph; its credit is in
        // `photoCredits`).
        photos: [
          'dr-zimbabwe-victoria-falls-aerial',
          'dr-zimbabwe-zambezi-sunset-boats',
          'dr-zimbabwe-boma-dinner-dancers',
        ],
        stays: [
          {
            place: 'Victoria Falls',
            nights: 4,
            tagline:
              'Four nights at Palm River Hotel, discovering the majestic Victoria Falls, the wonders of Zambia and Botswana’s wildlife-rich Chobe National Park.',
            doing: [
              'Cruise the Zambezi at sunset from our riverside retreat.',
              'Cross into Zambia for the Elephant Café, and into Botswana for Chobe by land and water.',
              'Discover Victoria Falls, The Smoke That Thunders, before a farewell Boma dinner.',
            ],
            // One of the chapter's photographs above, so not shown again here.
            media: 'dr-zimbabwe-zambezi-sunset-boats',
            days: [
              {
                n: 8,
                title: 'From the African Bush to the Mighty Zambezi',
                subtitle: 'A new chapter of our Southern African adventure',
                text: 'Flight schedules permitting, enjoy one final early morning game drive before bidding farewell to Kapama and the extraordinary landscapes of the Greater Kruger region. Today, our journey takes us by air to Zimbabwe, where the mighty Zambezi River and legendary Victoria Falls await.\n\nUpon arrival, we transfer to our beautiful riverside retreat, Palm River Hotel.\n\nSubject to our arrival timing, we experience the Zambezi River aboard a beautiful sunset cruise, discovering its extraordinary landscapes and wildlife while enjoying drinks and light refreshments. Watch as the golden African light transforms the river. This evening, enjoy a relaxed dinner at our hotel.',
                overnight: 'Palm River Hotel, Victoria Falls',
                meals: 'Breakfast & Dinner',
              },
              {
                n: 9,
                title: 'Zambia: An Extraordinary Encounter on the Zambezi',
                subtitle: 'Gentle giants, local culture and exceptional riverside dining',
                text: 'Today, we cross into neighboring Zambia for one of the most anticipated experiences of our Southern African adventure. Discover the historic town of Livingstone.\n\nOur signature experience takes us by boat to the renowned Elephant Café. Here, we have the opportunity to experience a carefully managed encounter with elephants. Our experience continues with a memorable lunch, complemented by beautiful surroundings and the distinctive flavors of the region.\n\nLater, discover local markets and Zambian craftsmanship before returning across the border to Zimbabwe. The evening is yours to relax at our riverside retreat or enjoy an optional dining experience.',
                overnight: 'Palm River Hotel, Victoria Falls',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 10,
                title: 'Botswana: The Extraordinary Wildlife of Chobe',
                subtitle: 'An African safari from two remarkable perspectives',
                text: 'Today, we cross into Botswana to discover one of Africa’s most extraordinary wildlife destinations — Chobe National Park. Renowned for its remarkable elephant populations and incredible diversity of wildlife, Chobe offers an entirely different safari experience from the landscapes we discovered at Kapama.\n\nOur adventure begins with a land-based safari, exploring the park’s natural landscapes and searching for its extraordinary wildlife. Following lunch, we take to the waters of the Chobe River for a remarkable river safari. From this unique perspective, observe the wildlife that gathers along the riverbanks, with opportunities to encounter elephants, hippos, crocodiles, buffalo and an extraordinary variety of birdlife.\n\nAt the end of our adventure, we return to the comfort of our beautiful hotel in Zimbabwe.',
                overnight: 'Palm River Hotel, Victoria Falls',
                meals: 'Breakfast & Lunch',
              },
              {
                n: 11,
                title: 'Victoria Falls: The Smoke That Thunders',
                subtitle: 'One of nature’s greatest wonders and a farewell to remember',
                text: 'Today, we discover one of the most extraordinary natural wonders on Earth. Accompanied by an expert local guide, experience Victoria Falls from the Zimbabwean side, where the mighty Zambezi plunges into a dramatic gorge. Known locally as Mosi-\u2060oa-\u2060Tunya, or The Smoke That Thunders, the falls are an unforgettable reminder of the remarkable power of nature.\n\nThe remainder of the day is intentionally left largely at leisure. Perhaps relax beside the Zambezi at our beautiful hotel, enjoy an optional spa treatment, explore Victoria Falls independently or experience the falls from above on an optional scenic helicopter flight, subject to scheduling and weather conditions.\n\nThis evening, we gather for our special Peaks2Shores farewell celebration at The Boma. Enjoy an atmospheric African dining experience, traditional entertainment and interactive drumming as we celebrate the extraordinary places, people and wildlife we have encountered throughout our journey.',
                overnight: 'Palm River Hotel, Victoria Falls',
                meals: 'Breakfast & Farewell Dinner',
              },
              {
                n: 12,
                title: 'Farewell, Southern Africa',
                subtitle: 'Leaving with memories that will last a lifetime',
                text: 'Following breakfast, enjoy a final moment overlooking the beautiful Zambezi River before transferring to Victoria Falls Airport for our regional flight to Johannesburg. From here, guests continue their international journeys home, taking with them extraordinary memories of four remarkable countries, beautiful landscapes, unforgettable wildlife encounters and the warmth and spirit of Southern Africa.\n\nFor those wishing to extend their African adventure, our Peaks2Shores team will be delighted to assist with personalized travel arrangements.',
                meals: 'Breakfast',
              },
            ],
          },
        ],
      },
    ],
    hotels: [
      {
        place: 'Cape Town',
        name: 'Cape Grace, A Fairmont Managed Hotel',
        url: 'https://www.capegrace.com/',
      },
      {
        // The stay's place, as on the timeline and the map (paragraph 553).
        place: 'Greater Kruger',
        name: 'Kapama River Lodge',
        url: 'https://kapama.com/kapama-river-lodge/',
      },
      {
        place: 'Victoria Falls',
        name: 'Palm River Hotel',
        url: 'https://www.palmriverhotel.com/',
      },
    ],
    // Marc's revised disclaimer for this journey, "hotels and lodges" (paragraph 629), under the cards.
    hotelsNote:
      'Our featured hotels and lodges are subject to availability at the time of confirmation. Should an alternative be required, we will carefully select a property of comparable quality and character.',
    /* No opening line of its own: the stays open with the line every journey
       shares (staysOpening in data/homeHotels.ts), as the client's list of 12
       December 2026 asks: "The standard hotel introduction on every page,
       including Southern Africa". */
    // Marc's suggested call to action for extensions, word for word.
    invite: {
      text: 'Your African adventure doesn’t have to end here. Let us help you create a personalized extension to make your journey even more extraordinary.',
      cta: 'Personalize your extension',
      addOn: 'african-extension',
    },
    // Marc's six Journey Highlights, word for word (paragraphs 565-570).
    highlights: [
      'Experience four remarkable countries while enjoying the comfort and elegance of three exceptional retreats.',
      'Ascend iconic Table Mountain and admire Cape Town’s spectacular coastline aboard a sunset catamaran.',
      'Discover the dramatic beauty of the Cape Peninsula and savor the celebrated wines of the Cape Winelands.',
      'Immerse yourself in the Greater Kruger wilderness with thrilling morning and afternoon game drives at Kapama Private Game Reserve.',
      'Encounter elephants at Zambia’s remarkable Elephant Café and discover Botswana’s Chobe National Park by land and water.',
      'Witness the majesty of Victoria Falls, ‘The Smoke That Thunders,’ and celebrate your African adventure with a memorable farewell Boma dinner.',
    ],
    /* Four of Marc's twelve revised experiences (paragraphs 575-591), in his
       words: his 01, 06, 10 and 11, the four he confirmed on 5 December 2026
       (Table Mountain, the Kapama safari, Chobe by land and water, Victoria
       Falls; the client's list of 12 December: "Please replace the Zambia
       elephant encounter with Chobe"). The other eight (02-05, 07-09, 12)
       stay in the day-by-day itinerary. */
    signature: {
      intro:
        'Handpicked experiences that bring us closer to the landscapes, cultures, flavors and spirit of Southern Africa.',
      items: [
        {
          title: 'Cape Town from Above – The Iconic Table Mountain',
          text: 'Ascend Cape Town’s most iconic landmark with planned fast-track cableway access and take in sweeping views of the city, Atlantic coastline and surrounding mountains.',
          media: 'sa-table-mountain',
          pillar: 'discover',
        },
        {
          title: 'Into the Wild – A Greater Kruger Safari',
          text: 'Discover the untamed wilderness of Kapama Private Game Reserve with expert safari rangers. Morning and afternoon game drives reveal the beauty of Greater Kruger, with opportunities to encounter Africa’s legendary Big Five and abundant wildlife.',
          media: 'sa-safari',
          pillar: 'adventure',
        },
        {
          title: 'Botswana – Chobe by Land & Water',
          text: 'Discover the remarkable wildlife of Chobe National Park from two distinct perspectives, exploring its untamed landscapes by safari vehicle and its wildlife-rich riverbanks by boat.',
          // Marc's own photograph of elephants on the Chobe floodplain.
          media: 'sa-chobe',
          pillar: 'adventure',
        },
        {
          title: 'Victoria Falls – The Smoke That Thunders',
          text: 'Witness the breathtaking power of Victoria Falls, known locally as Mosi-\u2060oa-\u2060Tunya, where cascading waters and rising mist create one of nature’s most awe-inspiring spectacles.',
          media: 'sa-falls',
          pillar: 'adventure',
        },
      ],
    },
    /* Marc's six points (paragraphs 639-646): 01 to 03 are this journey's,
       "Seamlessly Connected" folded into the first; 04 to 06 carry the
       shared titles (journeyDifference.ts) and, since 17 December 2026, the
       wording every journey shares (the Swiss Elegance wording, his decision
       of 5 December: "our exceptional hotels", "the spirit of each
       destination"). The closing quote is the shared one. */
    difference: {
      intro: 'A more personal, thoughtfully paced and immersive way to experience Southern Africa.',
      items: [
        {
          title: 'Four Countries. Just Three Exceptional Retreats.',
          icon: 'globe',
          text: 'Discover four remarkable countries from three carefully selected retreats, with seamlessly coordinated regional flights and transfers. Less packing, more discovery and more time to enjoy each destination.',
        },
        {
          title: 'Two Distinctive Safari Experiences',
          icon: 'safari',
          text: 'Explore the wilderness of Greater Kruger at Kapama and discover Botswana’s legendary Chobe National Park from both land and water.',
        },
        {
          title: 'Much More Than a Safari',
          icon: 'horizon',
          text: 'From Cape Town’s spectacular coastline and celebrated wine estates to Victoria Falls and the mighty Zambezi, experience an inspiring blend of wildlife, culture, gastronomy and natural beauty.',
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
    /* Marc does not want scheduled extensions yet, but guests should know
       they can ask for one: a box to tick in the inquiry and booking forms,
       in his words ("Personalized African Journey Extensions"). */
    addOns: [
      {
        id: 'african-extension',
        label: 'A personalized African extension',
        detail:
          'Additional nights before or after the journey, an extended safari experience or other destinations in Africa',
      },
    ],
  },
};
