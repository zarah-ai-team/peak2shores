/**
 * Cruises (/experiences/cruises), after the client's review of 8 Dec 2026:
 * cruising as an offering of its own, in the order his review numbers it.
 * The opening; the introduction; the six features; the four kinds of cruise;
 * the featured voyages (features.ts, the Grand Prix shared with Sports &
 * Events); life onboard; discoveries ashore; the stays before and after; the
 * signature journeys with a cruise (Egypt & the Nile, coming soon); the three
 * steps; the other ways; the closing band.
 *
 * The words are the client's own. The photographs are the ones he linked,
 * but for the introduction's (he named none) and the retained Hvar yacht;
 * `pos` keeps each subject in its frame. No cruise line, ship or yacht is
 * named anywhere on the page (his para 68: brands are for inspiration only
 * at this stage), and the word "boat" is not used (para 44).
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const cruises: WayPage = {
  slug: 'cruises',
  title: 'Cruises',
  short: 'Luxury yachts, intimate cruises, river voyages.',
  // The homepage card's line, which stays (para 4); the opening has its own.
  line: 'Discover extraordinary destinations aboard handpicked luxury yachts, intimate cruises and elegant river voyages, with exceptional experiences both onboard and ashore.',
  hero: {
    // A destination rather than the homepage card's aerial view (para 25).
    src: '/images/drive/cruise-ship-mediterranean-coast.jpg',
    alt: 'A cruise ship on a turquoise Mediterranean sea below a cliff coast, framed by pine trees',
    // The ship beside the button on a wide screen, not under the words.
    pos: '24% 15%',
    label: HERO_LABEL,
    subtitle:
      'Extraordinary voyages, exceptional ships and authentic discoveries — thoughtfully curated to enrich every moment, both onboard and ashore.',
    button: { label: 'Design Your Voyage', href: PRIVATE_TRAVEL_HREF },
    // The words at the top, the button at the foot: the ship stays clear.
    place: 'top',
  },
  sections: [
    {
      kind: 'intro',
      label: 'A different perspective',
      title: 'The world looks different from the water.',
      body: [
        'There is something extraordinary about discovering the world from the water. Waking up to a new horizon, sailing into a picturesque Mediterranean harbor, drifting past timeless villages along Europe’s rivers or witnessing the ancient wonders of Egypt unfold along the Nile.',
        'We believe the most memorable voyages are those that beautifully balance the pleasures of life onboard with meaningful discoveries ashore.',
        'Drawing on decades of cruise and destination expertise, firsthand discoveries and trusted relationships, we bring together exceptional ships, extraordinary destinations and thoughtfully curated experiences to create voyages that are as individual as you are.',
      ],
      // The review asks for photography here and names none (para 37): Marc's
      // own photograph from this page's earlier version.
      photo: {
        src: '/images/drive/marc-river-cruise-deck.jpg',
        alt: 'Marc Haeni on the deck of a river cruise ship, a wooded riverbank behind',
        pos: '50% 55%',
      },
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Experience cruising differently.',
      items: [
        {
          icon: 'ship',
          title: 'Exceptional Ships & Yachts',
          text: 'Carefully selected premium and luxury ocean and river cruise ships, as well as elegant yachts, chosen for their distinctive character, exceptional hospitality and intimate atmosphere.',
        },
        {
          icon: 'compass',
          title: 'Firsthand Expertise',
          text: 'Decades of cruise industry experience, personal discoveries and destination knowledge to help you find the voyage that is right for you.',
        },
        {
          icon: 'anchor',
          title: 'Beyond the Port',
          text: 'Authentic, thoughtfully curated shoreside experiences that take you beyond conventional cruise excursions and closer to the heart of each destination.',
        },
        {
          icon: 'fingerprint',
          title: 'Uniquely Yours',
          text: 'Personalized cruise journeys inspired by your interests, aspirations and preferred way of discovering the world.',
        },
        {
          icon: 'globe',
          title: 'Seamlessly Connecting Land & Sea',
          text: 'Exceptional pre- and post-cruise experiences, thoughtfully integrated to complement your time on the water.',
        },
        {
          icon: 'clock',
          title: 'The Luxury of Time',
          text: 'Carefully selected voyages and personalized experiences that allow you to slow down, explore more deeply and savor the moments that matter.',
        },
      ],
    },
    {
      // The four kinds of cruise, two by two, each in one frame of the same
      // size; where he linked several pictures they share the frame (dots),
      // so no kind is given more room than another (paras 46, 64-65).
      kind: 'gallery',
      layout: 'two',
      label: 'Our curated cruise collection',
      title: 'A world of extraordinary voyages.',
      body: [
        'From elegant yachts exploring secluded Mediterranean coves to intimate river cruises navigating the cultural heart of Europe and expedition ships venturing into the world’s most remote landscapes, discover our carefully curated collection of exceptional ways to experience the world by water.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/yacht-sailing-sicily-coast.jpg',
            alt: 'A luxury yacht sailing past Isola Bella on the Taormina coast of Sicily',
            pos: '50% 70%',
          },
          more: [
            {
              src: '/images/drive/yacht-suite-private-deck-night.jpg',
              alt: 'The private deck of a yacht suite at night, with a plunge pool and lounge seating under a starry sky',
              pos: '85% 50%',
            },
          ],
          title: 'Premium & Luxury Ocean Cruises',
          subtitle: 'Discover the world from an extraordinary perspective.',
          text: [
            'Discover remarkable coastal destinations aboard handpicked premium and luxury ships and elegant yachts, combining exceptional hospitality, refined onboard experiences and authentic discoveries ashore.',
          ],
        },
        {
          photo: {
            src: '/images/drive/antarctica-expedition-ship-penguin.jpg',
            alt: 'A gentoo penguin on its rocky nest, an expedition ship and snow-covered peaks behind, Antarctica',
            pos: '66% 50%',
          },
          title: 'Luxury Expedition Cruises',
          subtitle: 'Extraordinary discoveries beyond the familiar.',
          text: [
            'Venture into some of the world’s most extraordinary and remote destinations, where remarkable wildlife encounters, immersive discoveries and breathtaking natural landscapes meet exceptional comfort and hospitality.',
          ],
        },
        {
          // His first link here, "European River Cruise", opens a picture of
          // an expedition ship in Antarctica: left out until he says which
          // picture he meant (para 59).
          photo: {
            src: '/images/drive/hungary-budapest-chain-bridge-dusk.jpg',
            alt: 'The Chain Bridge and the Hungarian Parliament lit up at dusk on the Danube in Budapest',
            pos: '30% 50%',
          },
          more: [
            {
              src: '/images/drive/egypt-nile-cruise-ship.jpg',
              alt: 'A river cruise ship on the Nile, passing green fields, palm groves and desert cliffs',
              pos: '42% 50%',
            },
            {
              src: '/images/drive/egypt-aswan-nile-terrace.jpg',
              alt: 'White-sailed feluccas on the Nile at Aswan, seen from a terrace garden',
            },
          ],
          title: 'Premium & Luxury River Cruises',
          subtitle: 'Into the cultural heart of a destination.',
          text: [
            // "riverboats" in his text: "river cruise ships", by his own rule (para 44).
            'From Europe’s storied waterways to the timeless wonders of Egypt and the Nile, discover remarkable cultures, historic treasures and picturesque landscapes aboard beautifully appointed river cruise ships.',
          ],
        },
        {
          photo: {
            src: '/images/drive/yacht-stern-aerial-mediterranean.jpg',
            alt: 'A white motor yacht seen from above, leaving a wake across the deep blue Mediterranean',
            pos: '75% 50%',
          },
          more: [
            {
              src: '/images/drive/cruise-ship-restaurant-guests.jpg',
              alt: 'Guests sharing lunch and white wine at a table by a large round window looking out to sea',
            },
            {
              // The page's earlier yacht picture, retained (para 67).
              src: '/images/drive/croatia-hvar-sailing.jpg',
              alt: 'A white sailing yacht with its sails up in a clear turquoise cove off Hvar',
            },
          ],
          title: 'Private Charters',
          subtitle: 'An extraordinary voyage, exclusively yours.',
          text: [
            'Imagine exploring the sun-kissed shores of the Mediterranean aboard your own private yacht, anchoring in secluded coves and picturesque harbors. Or chartering an elegant river cruise ship exclusively for your family and friends, with Europe’s most captivating cities, historic towns and cultural treasures just steps away. Perhaps your dream is to sail along the legendary Nile aboard a privately chartered luxury cruise ship, discovering the timeless wonders of ancient Egypt.',
            'Whether celebrating a special milestone, bringing generations of family together or simply sharing the joy of discovery with your closest friends, we bring together exceptional vessels, personalized hospitality and thoughtfully curated experiences to create an unforgettable voyage that is entirely yours.',
          ],
        },
      ],
    },
    {
      // The voyages themselves live in features.ts: one entry each, listed
      // here by id, so a voyage is added, replaced or removed there alone.
      kind: 'features',
      id: 'featured-voyages',
      tone: 'navy',
      label: 'Featured voyages',
      title: 'Voyages worth celebrating.',
      body: [
        'Some moments in the calendar deserve an extraordinary setting. From the glamour and excitement of the Monaco Grand Prix to the enchanting Christmas markets of Europe, discover our handpicked selection of exceptional voyages inspired by iconic events, timeless traditions and extraordinary celebrations.',
      ],
      items: ['monaco-grand-prix', 'christmas-markets'],
    },
    {
      // His three pictures carry brand names as their only captions
      // (para 114): shown without captions.
      kind: 'gallery',
      layout: 'three',
      shape: 'landscape',
      label: 'The art of life onboard',
      title: 'Extraordinary places to call home. At sea.',
      body: [
        'A beautifully appointed suite opening onto the ocean. An intimate dinner beneath the stars. A quiet morning on your private terrace as a new destination appears on the horizon.',
        'We believe that where you stay — even when traveling by water — is an integral part of the journey. Distinctive design, exceptional dining, personalized hospitality and an intimate atmosphere define our approach to selecting the ships and yachts we recommend.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/cruise-ship-lobby-bar.jpg',
            alt: 'The lobby bar of a luxury cruise ship, with a backlit display wall, sofas and a chandelier',
          },
        },
        {
          photo: {
            src: '/images/drive/yacht-suite-living-room.jpg',
            alt: 'A two-story yacht suite living room with a glass wall onto its terrace and the sea, and a spiral staircase',
            pos: '45% 50%',
          },
        },
        {
          photo: {
            src: '/images/drive/cruise-ship-pool-deck-sunset.jpg',
            alt: 'The pool deck of a luxury cruise ship at sunset, with sun loungers, cabanas and a bar open to the sea',
          },
        },
      ],
    },
    {
      kind: 'gallery',
      layout: 'four',
      tone: 'mist',
      label: 'Authentic discoveries',
      title: 'Where discovery becomes personal.',
      body: [
        'A voyage is about so much more than the destinations listed on an itinerary. It is about the people you meet, the places you discover and the extraordinary moments that stay with you long after your return.',
        'Through our trusted relationships with exceptional local guides, artisans, hosts and destination specialists, we bring you closer to the heart and soul of the places you visit.',
        'From private cultural encounters and exclusive culinary experiences to hidden coastal treasures and extraordinary wildlife discoveries, we thoughtfully curate your time ashore to complement the exceptional hospitality you enjoy onboard.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/austria-melk-abbey-hall-guests.jpg',
            alt: 'Guests with glasses of wine listening to a host in a baroque hall of Melk Abbey, Austria',
            pos: '38% 50%',
          },
          title: 'Authentic Human Connections',
        },
        {
          photo: {
            src: '/images/drive/antarctica-zodiac-landing.jpg',
            alt: 'Travelers in an expedition tender watching two humpback whales surface in front of a glacier, Antarctica',
            // Clear of the name printed on the tender's bow.
            pos: '64% 50%',
          },
          title: 'Remarkable Wildlife Encounters',
        },
        {
          photo: {
            src: '/images/journeys/jx-hero-valpolicella-table.jpg',
            alt: 'Friends sharing dinner and red wine at a long table under a pergola among the Valpolicella vineyards at dusk',
          },
          title: 'Extraordinary Culinary Discoveries',
        },
        {
          photo: {
            src: '/images/drive/italy-venice-gondola-craftsman.jpg',
            alt: 'A craftsman planing the hull of a gondola in a Venetian workshop',
            pos: '40% 50%',
          },
          title: 'Authentic Local Tradition',
        },
      ],
    },
    {
      // Examples to inspire, not packages (para 139): no length, price or link of their own.
      kind: 'gallery',
      layout: 'three',
      shape: 'landscape',
      label: 'Beyond the voyage',
      title: 'The voyage is only part of the story.',
      body: [
        'Perhaps you dream of discovering the treasures of Italy before embarking on a Mediterranean voyage, exploring Switzerland’s majestic Alpine landscapes before sailing along the Rhine, or extending your Nile journey with a relaxing retreat along the shores of the Red Sea.',
        'We believe the experiences before and after your voyage can be every bit as memorable as the voyage itself.',
        'Drawing on our global destination expertise and trusted local relationships, we seamlessly bring together exceptional stays, authentic discoveries and personalized arrangements to create one beautifully connected journey.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/switzerland-lucerne-water-tower.jpg',
            alt: 'The Chapel Bridge and the Water Tower on the River Reuss in Lucerne',
            pos: '50% 30%',
          },
          title: 'Lucerne, Switzerland & the Rhine',
        },
        {
          photo: {
            src: '/images/drive/italy-venice-spritz-grand-canal.jpg',
            alt: 'Two glasses of spritz on a ledge above the Grand Canal in Venice at sunset',
          },
          title: 'Venice, Italy & the Mediterranean',
        },
        {
          photo: {
            src: '/images/drive/egypt-hurghada-mosque.jpg',
            alt: 'El Mina Mosque and its minarets beside Hurghada harbor in golden light',
          },
          title: 'Hurghada, Egypt & the Nile',
        },
      ],
      button: { label: 'Design Your Land & Sea Journey', href: PRIVATE_TRAVEL_HREF },
    },
    {
      // Label "Our Signature Journeys" and the button "Explore Our Signature
      // Journeys" come from shared.ts. The Egypt journey's name is the one it
      // has among the upcoming journeys (copy.ts); its place, line and
      // photograph are this page's own. Once that list names its page
      // (`journey`), the catalog's own card takes its place here as well, so
      // the two never differ (para 157).
      kind: 'journeys',
      title: 'Extraordinary voyages, beautifully shared.',
      body: [
        'For those who enjoy discovering the world in the company of like-minded travelers, selected signature small luxury group journeys combine extraordinary land-based discoveries with intimate voyages along some of the world’s most remarkable waterways.',
      ],
      soon: [
        {
          slug: 'egypt',
          place: 'Egypt & the Nile',
          line: 'Discover the extraordinary legacy of ancient Egypt, combining iconic cultural treasures, authentic encounters and exceptional hospitality with an elegant voyage along the legendary Nile.',
          photo: {
            src: '/images/drive/egypt-temple-columns-guest.jpg',
            alt: 'A traveler in a cream dress and sun hat among the giant carved columns of an Egyptian temple',
            pos: '53% 75%',
          },
        },
      ],
      closing:
        'Inspired by one of our signature journeys but prefer to travel privately? Each can be thoughtfully reimagined around your own dates, interests and personal preferences.',
    },
    {
      // His text names no button here, but the section is to be built as on
      // Private Travel and Safari (para 159), whose steps end in "Design Your
      // …": the same button, to the same inquiry.
      kind: 'steps',
      label: 'Your voyage, your way',
      title: 'No two voyages need to be alike.',
      body: [
        'Whether you are dreaming of a romantic Mediterranean escape, an extraordinary family adventure, a celebration with your closest friends or a once-in-a-lifetime expedition, every voyage begins with understanding what matters most to you.',
        'From selecting the right ship, suite and itinerary to curating your experiences ashore and arranging exceptional stays before and after your cruise, we bring together the expertise, relationships and thoughtful planning that make your journey truly personal.',
        'Together, we create a voyage that reflects your aspirations, interests and the way you love to travel.',
      ],
      steps: [
        {
          icon: 'chat',
          title: 'Let’s Get to Know You',
          text: 'Understanding your interests, inspirations and personal travel style.',
        },
        {
          icon: 'compass',
          title: 'Crafting Your Voyage',
          text: 'Selecting exceptional ships, destinations and personalized experiences, both onboard and ashore.',
        },
        {
          icon: 'ship',
          title: 'Experience the Extraordinary',
          text: 'Enjoying a beautifully connected journey, thoughtfully curated around you.',
        },
      ],
      button: { label: 'Design Your Voyage', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you already have a particular voyage in mind or are simply dreaming of discovering the world from a different perspective, we would love to hear from you.',
        'Share your inspiration with us, and together, we’ll create something truly extraordinary — both onboard and ashore.',
      ],
      button: { label: 'Design Your Voyage', href: PRIVATE_TRAVEL_HREF },
    },
  ],
};
