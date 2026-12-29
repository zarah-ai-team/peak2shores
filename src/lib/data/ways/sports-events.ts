/**
 * Sports & Events (/experiences/sports-events), after the client's review of
 * 21 December 2026: a curated collection rather than a directory. The
 * opening; the introduction; right after it, at the top of the page, the
 * featured events (his note of 29 December 2026; features.ts, the Grand Prix
 * linked with the Cruises page's own); the six features; three collections of
 * six (sport, celebrations, music and the arts); beyond the event; the three
 * steps; the other ways; the closing band.
 *
 * The words are the client's own. The three collections stay evergreen, with
 * no date and no price (his section 6): what has a date is a featured event.
 * A card takes `href` once its event has a page of its own.
 *
 * The photographs are the ones he linked, but for Wimbledon's (see there).
 * The events, clubs and artists are named as what a guest may travel for,
 * never as partners.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const sportsEvents: WayPage = {
  slug: 'sports-events',
  title: 'Sports & Events',
  short: 'Iconic sporting events and cultural celebrations.',
  // The homepage card's line, which stays (section 1); the opening has its own.
  line: 'Iconic sporting events, extraordinary cultural celebrations and exceptional travel experiences — thoughtfully brought together in one unforgettable journey.',
  hero: {
    src: '/images/drive/monaco-grand-prix-port-hercule.jpg',
    alt: 'Monaco’s harbor lined with yachts during the Grand Prix, the circuit and full grandstands in front, the Mediterranean behind',
    pos: '50% 40%',
    label: HERO_LABEL,
    subtitle:
      'Iconic events, extraordinary settings and unforgettable moments — discover the world through the experiences you are most passionate about.',
    // To the featured events, the first the page has to show.
    button: { label: 'Explore the Possibilities', href: '#featured-experiences' },
    place: 'top',
    shade: 'deep',
  },
  sections: [
    {
      kind: 'intro',
      label: 'Inspired by your passions',
      title: 'Experience the world’s most exhilarating moments.',
      body: [
        'There are moments in life that are simply too extraordinary to experience from afar. The roar of Formula 1 through the streets of Monaco, the anticipation of a championship match, the magic of a musical performance beneath the Tuscan sky or the vibrant energy of a centuries-old cultural celebration.',
        'At Peaks2Shores, we believe these moments can become the inspiration for truly exceptional journeys.',
        'Combining carefully selected event experiences with exceptional hospitality, authentic local discoveries and thoughtfully curated travel arrangements, we bring you closer to the experiences you have always dreamed of.',
      ],
    },
    {
      // The events themselves live in features.ts: one entry each, listed here
      // by id, so an event is added, replaced or removed there alone.
      kind: 'features',
      id: 'featured-experiences',
      tone: 'navy',
      layout: 'rows',
      label: 'Featured experiences',
      title: 'Extraordinary occasions. Unforgettable journeys.',
      body: [
        'Discover a selection of upcoming events and extraordinary occasions that we are particularly excited to share with you. Each offers a wonderful opportunity to create a truly memorable journey around something you love.',
      ],
      items: ['monaco-grand-prix-experiences', 'andrea-bocelli-tuscany', 'oktoberfest-munich'],
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Inspired by the event. Elevated by the journey.',
      items: [
        {
          icon: 'ticket',
          title: 'Exceptional Event Experiences',
          text: 'Carefully selected event access and premium hospitality opportunities that bring you closer to the moments that matter.',
        },
        {
          icon: 'compass',
          title: 'Global Reach. Local Expertise.',
          text: 'Trusted local relationships and destination knowledge that enrich every aspect of your journey.',
        },
        {
          icon: 'building',
          title: 'Exceptional Stays',
          text: 'Handpicked hotels, private villas and luxury cruise experiences that beautifully complement your chosen event.',
        },
        {
          icon: 'fingerprint',
          title: 'Uniquely Yours',
          text: 'Personalized journeys inspired by your passions, interests and preferred way of discovering the world.',
        },
        {
          icon: 'globe',
          title: 'Beyond the Event',
          text: 'Authentic cultural encounters, exceptional dining and extraordinary destination experiences that extend far beyond the main occasion.',
        },
        {
          icon: 'handshake',
          title: 'Personal Care',
          text: 'Thoughtful planning, seamless arrangements and dedicated support throughout your journey.',
        },
      ],
    },
    {
      kind: 'gallery',
      id: 'iconic-sporting-events',
      layout: 'grid',
      topic: 'Iconic Sporting Events',
      label: 'The world of sport',
      title: 'Where passion meets the extraordinary.',
      body: [
        'From the glamour of the world’s most celebrated racing circuits to the legendary arenas of international soccer and tennis, experience the excitement of sport in some of the world’s most iconic destinations.',
        'Whether you are a lifelong enthusiast or simply wish to share an extraordinary occasion with family and friends, we can create a personalized journey that brings together the thrill of the event and the very best of the destination.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/monaco-grand-prix-race-car.jpg',
            alt: 'A race car rounding a corner of the Monaco circuit during the Grand Prix',
          },
          title: 'Formula 1 – Monaco & Monza',
          subtitle: 'The glamour and exhilaration of motorsport.',
          text: 'From the legendary streets of Monaco to the historic racing circuit of Monza, experience the passion, prestige and excitement of Formula 1.',
        },
        {
          photo: {
            src: '/images/drive/spain-madrid-bernabeu-match.jpg',
            alt: 'A Real Madrid player beside the touchline of the full Santiago Bernabéu stadium in Madrid',
          },
          title: 'El Clásico – Spain',
          subtitle: 'One of sport’s greatest rivalries.',
          text: 'Experience the extraordinary atmosphere of Real Madrid versus FC Barcelona, complemented by the cultural and culinary treasures of Spain.',
        },
        {
          photo: {
            src: '/images/drive/england-london-emirates-stadium.jpg',
            alt: 'The facade of the Emirates Stadium in London under a blue sky',
          },
          title: 'English Premier League',
          subtitle: 'The passion of English soccer.',
          text: 'Discover the legendary stadiums, remarkable sporting traditions and unmistakable atmosphere of English soccer.',
        },
        {
          photo: {
            src: '/images/drive/germany-munich-champions-league-final.jpg',
            alt: 'The winning team lifting the trophy in falling confetti after the Champions League final in Munich',
          },
          title: 'UEFA Champions League Final',
          subtitle: 'European soccer on its greatest stage.',
          text: 'Experience one of the most anticipated occasions in international sport, surrounded by the excitement of its host destination.',
        },
        {
          photo: {
            // The picture he linked is the Championships’ own campaign artwork, with
            // their emblem and the players on it: a court at Wimbledon stands in for
            // it (Unsplash) until he has a photograph he may use.
            src: '/images/drive/england-wimbledon-court-spectators.jpg',
            alt: 'Spectators watching a match on a grass court at Wimbledon in evening sun',
            pos: '50% 40%',
          },
          title: 'Wimbledon – London',
          subtitle: 'A timeless sporting tradition.',
          text: 'Experience the elegance, heritage and extraordinary atmosphere of the world’s oldest tennis championship.',
        },
        {
          photo: {
            src: '/images/drive/france-paris-roland-garros-match.jpg',
            alt: 'A player striking a forehand on the clay of Roland-Garros, Paris',
          },
          title: 'Roland-Garros – Paris',
          subtitle: 'The artistry of tennis on clay.',
          text: 'Combine the excitement of the French Open with the timeless elegance, exceptional gastronomy and cultural treasures of Paris.',
        },
      ],
      button: { label: 'Design Your Sporting Experience', href: PRIVATE_TRAVEL_HREF },
    },
    {
      kind: 'gallery',
      id: 'cultural-celebrations',
      layout: 'grid',
      tone: 'mist',
      topic: 'Extraordinary Cultural Celebrations',
      label: 'Timeless traditions',
      title: 'Experience the extraordinary spirit of a destination.',
      body: [
        'Some of the world’s most extraordinary celebrations are deeply rooted in the history, traditions and identity of a destination.',
        'From the vibrant energy of Rio Carnival to the centuries-old traditions of Siena and Pamplona, discover remarkable occasions that bring communities together and offer a fascinating insight into the heart and soul of a place.',
        'Through thoughtfully curated experiences and trusted local relationships, we help you discover these celebrations from a more personal and authentic perspective.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/brazil-rio-carnival-parade.jpg',
            alt: 'A samba school’s float and dancers parading at night during the Rio Carnival',
          },
          title: 'Rio Carnival – Brazil',
          subtitle: 'The world’s most vibrant celebration.',
          text: 'Immerse yourself in the spectacular colors, rhythms and infectious energy of Rio de Janeiro during its legendary Carnival.',
        },
        {
          photo: {
            src: '/images/drive/italy-siena-palio-race.jpg',
            alt: 'Horses and riders racing past the packed Piazza del Campo in the Palio di Siena',
          },
          title: 'Palio di Siena – Italy',
          subtitle: 'Centuries of tradition, passion and pride.',
          text: 'Experience the extraordinary atmosphere of Siena’s historic horse race, set against the magnificent backdrop of Piazza del Campo.',
        },
        {
          photo: {
            src: '/images/drive/spain-pamplona-san-fermin-friends.jpg',
            alt: 'Friends in white with red scarves before Pamplona’s city hall during San Fermín',
          },
          title: 'San Fermín – Pamplona, Spain',
          subtitle: 'A celebration unlike any other.',
          text: 'Discover the energy, traditions and festive atmosphere of Pamplona’s legendary San Fermín festival, renowned for its Running of the Bulls.',
        },
        {
          photo: {
            src: '/images/drive/italy-venice-carnival-costumes.jpg',
            alt: 'Guests in red feathered costumes and masks on St. Mark’s Square during the Venice Carnival',
          },
          title: 'Venice Carnival – Italy',
          subtitle: 'The timeless allure of Venetian masquerade.',
          text: 'Step into a world of elaborate costumes, historic palaces, enchanting masquerade balls and centuries-old Venetian traditions.',
        },
        {
          photo: {
            src: '/images/drive/spain-seville-april-fair-carriage.jpg',
            alt: 'A horse-drawn carriage and women in flamenco dresses at the April Fair in Seville',
          },
          title: 'Feria de Abril – Seville, Spain',
          subtitle: 'The captivating spirit of Andalusia.',
          text: 'Experience the colorful traditions, flamenco, gastronomy and warm hospitality that define Seville’s celebrated spring festival.',
        },
        {
          photo: {
            src: '/images/drive/switzerland-gstaad-cattle-descent.jpg',
            alt: 'Cows with flower headdresses and large bells walking through Gstaad on their descent from the Alpine pastures',
          },
          title: 'Alpine Celebrations – Switzerland',
          subtitle: 'Traditions at the heart of the Alps.',
          text: 'Discover Switzerland’s cherished Alpine traditions, from beautifully decorated cattle descending from mountain pastures to authentic village celebrations.',
        },
      ],
      button: { label: 'Discover Cultural Experiences', href: PRIVATE_TRAVEL_HREF },
    },
    {
      kind: 'gallery',
      id: 'music-and-arts',
      layout: 'grid',
      topic: 'Music, Arts & Extraordinary Performances',
      label: 'The world as a stage',
      title: 'When extraordinary talent meets extraordinary places.',
      body: [
        'An unforgettable performance beneath the Tuscan sky. The unmistakable sounds of jazz along the shores of Lake Geneva. An evening of opera within a magnificent Roman amphitheater.',
        'Some experiences become even more extraordinary because of where they take place.',
        'Discover a carefully curated collection of remarkable musical and artistic occasions, beautifully complemented by exceptional stays, authentic local discoveries and the pleasure of exploring at your own pace.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/italy-teatro-del-silenzio-stage.jpg',
            alt: 'The orchestra and singers on the lit stage of Teatro del Silenzio, Tuscany, at night',
          },
          title: 'Andrea Bocelli – Teatro del Silenzio, Tuscany',
          subtitle: 'An extraordinary voice in an extraordinary setting.',
          text: 'Experience the magic of Andrea Bocelli performing in the rolling hills of his native Tuscany, where music, art and landscape come together in an unforgettable celebration.',
        },
        {
          photo: {
            src: '/images/drive/switzerland-montreux-lakeside-concert.jpg',
            alt: 'A large crowd before a lit lakeside stage in Montreux at dusk, Lake Geneva behind',
            pos: '30% 50%',
          },
          title: 'Montreux Jazz Festival – Switzerland',
          subtitle: 'World-class music on the shores of Lake Geneva.',
          text: 'Discover one of the world’s most celebrated music festivals against the spectacular backdrop of the Swiss Riviera.',
        },
        {
          photo: {
            src: '/images/drive/italy-verona-arena-opera-evening.jpg',
            alt: 'An evening at the opera in a Roman amphitheater in Verona, the sun setting behind the stage',
            pos: '50% 78%',
          },
          title: 'Arena di Verona Opera Festival – Italy',
          subtitle: 'Opera beneath the stars.',
          text: 'Experience the grandeur of world-class opera within Verona’s magnificent Roman amphitheater, where history and artistic brilliance meet.',
        },
        {
          photo: {
            src: '/images/drive/austria-salzburg-festival-evening.jpg',
            alt: 'A summer evening audience on a square in Salzburg below the lit Hohensalzburg Fortress',
          },
          title: 'Salzburg Festival – Austria',
          subtitle: 'A celebration of artistic excellence.',
          text: 'Discover extraordinary opera, classical music and theater in the elegant surroundings of Mozart’s birthplace.',
        },
        {
          photo: {
            src: '/images/drive/austria-vienna-new-years-concert.jpg',
            alt: 'The Golden Hall of the Musikverein in Vienna decorated with flowers for the New Year’s Concert',
          },
          title: 'Vienna New Year’s Concert – Austria',
          subtitle: 'An elegant beginning to a new year.',
          text: 'Celebrate the arrival of a new year in the magnificent surroundings of Vienna, immersed in its extraordinary musical heritage.',
        },
        {
          photo: {
            src: '/images/drive/austria-bregenz-lake-stage.jpg',
            alt: 'The lake stage of the Bregenz Festival at sunset, with a giant head and a balloon rising from the water',
            pos: '80% 50%',
          },
          title: 'Bregenz Festival – Austria',
          subtitle: 'A spectacular stage upon the water.',
          text: 'Discover extraordinary operatic performances on Lake Constance, where imaginative stage design meets a remarkable lakeside setting.',
        },
      ],
      button: { label: 'Discover Musical & Cultural Experiences', href: PRIVATE_TRAVEL_HREF },
    },
    {
      // In place of "Everything around the event" (section 10): how the whole
      // journey is raised, not a list of services. Titles alone under them.
      kind: 'gallery',
      layout: 'four',
      tone: 'navy',
      label: 'Beyond the event',
      title: 'The occasion is only the beginning.',
      body: [
        'Imagine combining a Wimbledon experience with a few leisurely days in the English countryside, extending your Monaco Grand Prix weekend along the Mediterranean shores or discovering the vineyards, historic towns and extraordinary culinary traditions of Tuscany following an unforgettable evening with Andrea Bocelli.',
        'We believe the most memorable event experiences extend far beyond the occasion itself.',
        'From exceptional hotels and private villas to authentic local discoveries, remarkable dining experiences and personalized travel arrangements, we thoughtfully bring every element together to create a journey as extraordinary as the event that inspired it.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/france-riviera-seaside-villa.jpg',
            alt: 'A villa with a pool and lawn on a headland of the French Riviera, waves breaking below',
            pos: '48% 50%',
          },
          title: 'Exceptional Stays',
        },
        {
          photo: {
            // His link here is the first card's again; his sketch shows guests
            // on a terrace over the circuit. The part of that photograph with
            // the terraces, until he sends the one he means.
            src: '/images/home/way-sports-monaco.jpg',
            alt: 'Hospitality terraces with white umbrellas above the Monaco circuit, a race car passing below',
            pos: '50% 30%',
          },
          title: 'Premium Event Hospitality',
        },
        {
          photo: {
            src: '/images/journeys/jx-hero-valpolicella-table.jpg',
            alt: 'Friends sharing dinner and red wine at a long table under a pergola among the Valpolicella vineyards at dusk',
          },
          title: 'Authentic Local Discoveries',
        },
        {
          photo: {
            src: '/images/drive/yacht-sailing-sicily-coast.jpg',
            alt: 'A luxury yacht sailing past Isola Bella on the Taormina coast of Sicily',
            pos: '50% 70%',
          },
          title: 'Extraordinary Journey Extensions',
        },
      ],
    },
    {
      kind: 'steps',
      tone: 'mist',
      label: 'Your passion, your journey',
      title: 'What have you always dreamed of experiencing?',
      body: [
        'Perhaps you have always dreamed of experiencing the Monaco Grand Prix, attending a Premier League match in one of Europe’s legendary stadiums or sharing an unforgettable musical evening in an extraordinary setting.',
        'Whether traveling as a couple, with family or with a small circle of friends who share your passion, we can create a personalized journey around the occasion that inspires you.',
        'Together, we bring your aspirations to life, combining exceptional event experiences with the destinations, discoveries and personal touches that make the journey uniquely yours.',
      ],
      steps: [
        {
          icon: 'chat',
          title: 'Share Your Passion',
          text: 'Tell us about the event you dream of experiencing and how you love to travel.',
        },
        {
          icon: 'map',
          title: 'Crafting Your Journey',
          text: 'We bring together carefully selected event experiences, exceptional stays and personalized discoveries.',
        },
        {
          icon: 'sparkle',
          title: 'Experience the Extraordinary',
          text: 'Immerse yourself in the occasion and enjoy every memorable moment of your journey.',
        },
      ],
      button: { label: 'Design Your Journey', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you have a lifelong dream of watching a game of your favorite club, a special cultural celebration or an extraordinary performance in mind, we would love to help you experience it in a truly memorable way.',
        'Share your passion with us, and together, we’ll create an exceptional journey around it.',
      ],
      button: { label: 'Design Your Journey', href: PRIVATE_TRAVEL_HREF },
    },
  ],
};
