import type { JournalBook } from '../types';

/* Puerto Rico, told again from Marc's own places (his note of
   28 December 2026): nine pages. */
export const puertoRico: JournalBook = {
  slug: 'puerto-rico',
  title: 'Puerto Rico',
  line: 'From Old\u00a0San\u00a0Juan to El\u00a0Yunque & the Islands of Culebra',
  cover: {
    src: '/images/journal/covers/puerto-rico.jpg',
    alt: 'Illustrated cover: a blue cobblestone street of colorful houses and palms in Old San Juan',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/puerto-rico/01-old-san-juan-panorama.jpg',
        alt: 'Old San Juan from the bay: La Fortaleza and the pastel houses above the old city wall and Paseo de la Princesa',
      },
      place: 'Old\u00a0San\u00a0Juan · Puerto\u00a0Rico',
      headline: 'Where history meets the Caribbean.',
      at: 'top',
    },
    {
      kind: 'scenic',
      name: 'Heritage',
      img: {
        src: '/images/journal/puerto-rico/02-el-morro-from-the-sea.jpg',
        alt: 'Castillo San Felipe del Morro on its headland above the Atlantic, seen from the water',
      },
      place: 'El\u00a0Morro · Old\u00a0San\u00a0Juan',
      headline: 'Centuries of history above the sea.',
      text: 'Overlooking the Atlantic, El\u00a0Morro forms part of San\u00a0Juan’s historic fortifications, recognized as a UNESCO World\u00a0Heritage\u00a0Site in 1983.',
      at: 'top',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/puerto-rico/03-raices-mofongo.jpg',
        alt: 'Mofongo crowned with shrimp beside grilled steak at Raíces, the restaurant’s sign and the flag of Puerto Rico on the wall behind',
      },
      title: 'Raíces',
      where: 'Old\u00a0San\u00a0Juan · Puerto\u00a0Rico',
      intro:
        'A celebration of traditional Puerto\u00a0Rican cooking, colorful culture and genuine island hospitality.',
      rows: [
        {
          label: 'Why we go',
          text: 'Authentic Puerto\u00a0Rican flavors in a lively, traditional setting',
        },
        {
          label: 'Marc orders',
          text: 'Mofongo Relleno de Churrasco y Camarones',
        },
        {
          label: 'Best time',
          text: 'Dinner, after a stroll through Old\u00a0San\u00a0Juan',
        },
        {
          label: 'The table',
          text: 'Among the locals',
        },
      ],
      side: {
        src: '/images/journal/puerto-rico/03-old-san-juan-street.jpg',
        alt: 'A cobbled street in Old San Juan between houses in coral, terracotta and green, the bay at its end',
        pos: '46% 50%',
      },
      // As much of the street as the page holds: the card stands above it.
      cardAbove: true,
      kindLine: 'Restaurant · Old\u00a0San\u00a0Juan',
    },
    {
      kind: 'story',
      name: 'Did you know?',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/puerto-rico/04-el-yunque-waterfall-pool.jpg',
          alt: 'A waterfall falling past mossy rock into a pool in El Yunque rainforest',
        },
      },
      place: 'El Yunque · Puerto\u00a0Rico',
      headline: 'The green heart of Puerto\u00a0Rico.',
      fact: 'El Yunque is the only tropical rainforest in the United\u00a0States National\u00a0Forest\u00a0System.',
      second: {
        img: {
          src: '/images/journal/puerto-rico/04-yokahu-tower-path.jpg',
          alt: 'Yokahú Tower, a tall stone lookout tower above the rainforest of El Yunque',
          pos: '73% 34%',
        },
      },
    },
    {
      kind: 'album',
      name: 'Marc’s insider discoveries',
      bg: {
        src: '/images/journal/puerto-rico/05-rio-mameyes.jpg',
        alt: 'Boulders in the Río Mameyes on the Angelito Trail, rainforest on both banks',
      },
      place: 'Río\u00a0Mameyes & Luquillo · Puerto\u00a0Rico',
      headline: 'A little off the beaten path.',
      note: [
        'One of my favorite ways to spend a day in Puerto\u00a0Rico is exploring the rainforest along the Angelito Trail, visiting the natural pools of Río\u00a0Mameyes and then heading to the famous Luquillo\u00a0Kioskos for fresh fish at “La Parrilla”.',
      ],
      sign: '— Marc',
      prints: [
        {
          img: {
            src: '/images/journal/puerto-rico/05-marc-rio-mameyes.jpg',
            alt: 'Marc bathing in a natural pool of the Río Mameyes',
          },
        },
      ],
      side: 'left',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/journal/puerto-rico/06-culebrita-bay.jpg',
        alt: 'A clear turquoise bay with palms and a white beach on Culebrita',
      },
      marc: {
        img: {
          src: '/images/journal/puerto-rico/06-marc-boat-culebrita-tshirt.jpg',
          alt: 'Marc in his Peaks2Shores T-shirt on the boat to Culebrita',
        },
      },
      note: [
        'Turquoise waters, secluded beaches and the feeling of being a world away. A little escape to Culebrita is my idea of pure Caribbean bliss.',
      ],
      stamp: {
        src: '/images/journal/puerto-rico/08-carolina-beach.jpg',
        alt: '',
        pos: '50% 45%',
      },
      place: 'Culebrita, Puerto\u00a0Rico',
    },
    {
      kind: 'story',
      name: 'Marc’s favorite beaches',
      side: 'right',
      main: {
        img: {
          src: '/images/journal/puerto-rico/07-marc-playa-flamenco.jpg',
          alt: 'Marc on the white sand of Playa Flamenco, green hills and a turquoise bay behind',
        },
      },
      place: 'Playa Flamenco · Culebra',
      headline: 'My kind of paradise.',
      note: [
        'Powder-white sand, impossibly turquoise waters and the laid-back rhythm of island life. Flamenco Beach is without a doubt one of my favorite beaches in the world.',
      ],
      sign: '— Marc',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/puerto-rico/08-moments-backdrop-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/journal/puerto-rico/08-calle-de-la-fortaleza.jpg',
            alt: 'The pastel houses and balconies of Calle de la Fortaleza, La Fortaleza at the end of the street',
          },
          title: 'The colorful streets of Old\u00a0San\u00a0Juan',
          where: 'Old\u00a0San\u00a0Juan',
        },
        {
          img: {
            src: '/images/journal/puerto-rico/08-yokahu-tower-el-yunque.jpg',
            alt: 'Yokahú Tower above the green hills of El Yunque',
          },
          title: 'Above the rainforest canopy',
          where: 'El Yunque',
        },
        {
          img: {
            src: '/images/journal/puerto-rico/08-marc-culebrita.jpg',
            alt: 'Marc in the clear water off Culebrita, a white yacht behind',
            pos: '50% 12%',
          },
          title: 'Pure Caribbean bliss',
          where: 'Culebrita',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'Discover the island of enchantment.',
      text: 'From colorful colonial streets and lush rainforest trails to authentic island flavors and extraordinary Caribbean shores, discover Puerto\u00a0Rico through a more personal lens.',
    },
  ],
};
