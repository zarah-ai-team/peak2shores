import type { JournalBook } from '../types';

/* Colombia: a new book of ten pages, after Marc's note of 28 December 2026,
   from the photographs of his own two trips. */
export const colombia: JournalBook = {
  slug: 'colombia',
  title: 'Colombia',
  line: 'From Medellín and the lush mountains of Antioquia to Cartagena and the enchanting Caribbean shores',
  cover: {
    src: '/images/journal/covers/colombia.jpg',
    alt: 'Illustrated cover: a corner house with flowering balconies in Cartagena, the cathedral tower, palms and green mountains behind',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/colombia/01-guatape-hills-and-lake.jpg',
        alt: 'An arm of the Guatapé lake between green hills, the rock of El Peñol on the horizon',
      },
      place: 'Guatapé · Antioquia',
      headline: 'Where mountains embrace the water.',
      at: 'top',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/journal/colombia/02-comuna-13-rooftops.jpg',
        alt: 'The brick houses of Comuna 13 on the hillside, Medellín and its mountains behind',
      },
      marc: {
        img: {
          src: '/images/journal/colombia/02-marc-comuna-13.jpg',
          alt: 'Marc sitting on a painted staircase in Comuna 13',
        },
      },
      note: [
        'The colors, creativity and incredible spirit of Comuna 13 left a lasting impression on me. Sometimes the most inspiring travel experiences are found in the stories of the people we meet along the way.',
      ],
      stamp: {
        src: '/images/journal/colombia/02-stamp-el-penol.jpg',
        alt: '',
      },
      place: 'Medellín, Colombia',
    },
    {
      kind: 'album',
      name: 'Marc’s adventures',
      bg: {
        src: '/images/journal/colombia/03-atv-forest-track.jpg',
        alt: 'Two riders on an ATV splashing along a muddy forest track near Sopetrán',
      },
      place: 'Sopetrán · Antioquia',
      headline: 'A little adventure off the beaten path.',
      note: [
        'Exploring the Colombian countryside on an ATV, surrounded by beautiful landscapes and sharing memorable moments along the way\u00a0— this is the adventurous side of Colombia I love.',
      ],
      sign: '— Marc',
      prints: [
        {
          img: {
            src: '/images/journal/colombia/03-atv-group.jpg',
            alt: 'The group in helmets at the start of the ATV excursion',
          },
        },
        {
          img: {
            src: '/images/journal/colombia/03-lunch-santa-fe.jpg',
            alt: 'Friends around a table in a colorful house',
          },
          shape: 'wide',
          caption: 'Lunch in Santa\u00a0Fe de\u00a0Antioquia',
        },
      ],
      side: 'left',
    },
    {
      kind: 'story',
      name: 'Local encounters',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/colombia/04-santa-fe-local-encounters.jpg',
          alt: 'Three men in hats on a bench in front of the white cathedral of Santa Fe de Antioquia',
          pos: '30% 50%',
        },
      },
      place: 'Santa\u00a0Fe de\u00a0Antioquia · Colombia',
      headline: 'The charm of a slower pace.',
      text: 'Cobblestone streets, whitewashed colonial houses and warm local hospitality reveal a more traditional side of Colombia, far removed from the rhythm of its larger cities.',
      second: {
        img: {
          src: '/images/journal/colombia/04-santa-fe-street.jpg',
          alt: 'A street of whitewashed colonial houses and a bell tower in Santa Fe de Antioquia',
        },
      },
    },
    {
      kind: 'table',
      // The entrance has the left page to itself (the client's note of
      // 30 December 2026); the bar and the cable bikes stand above the words.
      photoPage: true,
      photo: {
        src: '/images/journal/colombia/05-la-enterradora-front.jpg',
        alt: 'The entrance of La Enterradora: its lit sign under a roof of bamboo, the dining hall behind the glass front and a bull statue on the steps',
      },
      title: 'La Enterradora Restaurante Bar',
      where: 'Medellín region · Colombia',
      intro:
        'Rustic Colombian flavors, smoky aromas and generous sharing platters bring people together in a relaxed and authentic setting.',
      rows: [
        {
          label: 'Why we go',
          text: 'Authentic Colombian flavors and a lively local atmosphere',
        },
        {
          label: 'Marc orders',
          text: 'Picada\u00a0— a generous sharing platter of smoked and grilled meats',
        },
        {
          label: 'Best time',
          text: 'A leisurely meal with friends',
        },
        {
          label: 'The table',
          text: 'Gathered together, sharing great food and even better company',
        },
      ],
      side: {
        src: '/images/journal/colombia/05-la-enterradora-bar-wide.jpg',
        alt: 'The long wooden bar of La Enterradora under open rafters and lamps',
      },
      print: {
        img: {
          src: '/images/journal/colombia/05-la-enterradora-cable-bikes.jpg',
          alt: 'Two riders on the cable bikes above the meadow at La Enterradora',
        },
        shape: 'wide',
      },
      cardName: 'La Enterradora',
      kindLine: 'Restaurant & bar · Medellín region',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/colombia/06-cartagena-cathedral-street.jpg',
        alt: 'Colonial balconies on both sides of a street in Cartagena, the cathedral’s tower at its end',
      },
      place: 'Cartagena de Indias · Colombia',
      headline: 'Where colonial elegance meets Caribbean soul.',
      text: 'Colorful balconies, hidden courtyards, atmospheric plazas and the irresistible rhythm of Caribbean life make Cartagena one of Colombia’s most captivating destinations.',
      at: 'top',
      print: {
        img: {
          src: '/images/journal/colombia/06-cartagena-group.jpg',
          alt: 'Our group with two women in bright traditional dresses under the balconies of Cartagena',
        },
        shape: 'wide',
      },
      // The group in a larger format, clear of the cathedral's tower.
      printLarge: true,
      printLeft: true,
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/colombia/07-santa-clara-courtyard.jpg',
        alt: 'The green courtyard of the Sofitel Legend Santa Clara, white arcades behind the palms',
        phone: { zoom: 1.43, origin: '100% 70%' },
      },
      place: 'Sofitel\u00a0Legend Santa\u00a0Clara · Cartagena',
      headline: 'Four centuries of history and elegance.',
      text: 'Cartagena’s iconic Sofitel\u00a0Legend Santa\u00a0Clara was originally built as a convent in 1621. After serving several different purposes throughout its history, it was transformed into a luxury hotel in 1995.',
      print: {
        img: {
          src: '/images/journal/colombia/07-santa-clara-facade.jpg',
          alt: 'The hotel’s red façade with its name and lantern',
        },
      },
    },
    {
      kind: 'album',
      name: 'A day on the water',
      bg: {
        src: '/images/journal/colombia/08-kayak-rosario-islands.jpg',
        alt: 'A vendor paddling a yellow kayak of fruit and coconuts across green water off the Rosario Islands',
      },
      place: 'Islas del Rosario · Colombian Caribbean',
      headline: 'A Caribbean escape.',
      note: [
        'Leaving Cartagena behind for a day on the turquoise waters of the Rosario\u00a0Islands is a wonderful reminder of just how diverse Colombia truly is.',
      ],
      sign: '— Marc',
      prints: [
        {
          img: {
            src: '/images/journal/colombia/08-marc-boat-trip.jpg',
            alt: 'Marc in a Peaks2Shores T-shirt with a friend on the boat',
          },
        },
      ],
      side: 'right',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/colombia/09-balconies-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/journal/colombia/09-guatape-three-wheeler.jpg',
            alt: 'A painted three-wheeler on a cobbled street in Guatapé',
          },
          title: 'Exploring the colorful streets',
          where: 'Guatapé',
        },
        {
          img: {
            src: '/images/journal/colombia/09-horseback-group-medellin.jpg',
            alt: 'Marc and five friends in riding hats, back from their ride, in a barn hung with garlands',
          },
          title: 'Horseback riding with friends',
          where: 'Medellín',
        },
        {
          img: {
            src: '/images/journal/colombia/09-comuna-13-guide.jpg',
            alt: 'A local guide telling the story of Comuna 13 on its steps',
          },
          title: 'Discovering the stories behind the colors',
          where: 'Medellín',
        },
        {
          img: {
            src: '/images/journal/colombia/09-casa-pura-rooftop.jpg',
            alt: 'The group on a rooftop terrace in Cartagena, the skyline behind',
          },
          title: 'Good company under Caribbean\u00a0skies',
          where: 'Cartagena',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'Colombia, a country of extraordinary contrasts.',
      text: 'From lush mountain landscapes and vibrant local traditions to colorful colonial cities and turquoise Caribbean waters, discover the warmth, beauty and soul of Colombia.',
    },
  ],
};
