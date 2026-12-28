import type { JournalBook } from '../types';

/* Japan: a new book of nine pages, after Marc's note of 28 December 2026. */
export const japan: JournalBook = {
  slug: 'japan',
  title: 'Japan',
  line: 'Tokyo, Kyoto and Osaka',
  cover: {
    src: '/images/journal/covers/japan.jpg',
    alt: 'Illustrated cover: a red pagoda among cherry blossoms by a lake, Mount Fuji in the distance',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/japan/01-tokyo-tower-mount-fuji.jpg',
        alt: 'Tokyo at sunset: Tokyo Tower above a sea of buildings, Mount Fuji on the horizon',
      },
      place: 'Tokyo · Japan',
      headline: 'A city unlike any other.',
      at: 'top',
    },
    {
      kind: 'scenic',
      name: 'Heritage',
      img: {
        src: '/images/journal/japan/02-senso-ji-dusk.jpg',
        alt: 'The red Hōzōmon gate and the pagoda of Sensō-ji Temple in Asakusa at dusk',
      },
      place: 'Asakusa · Tokyo',
      headline: 'Ancient traditions, modern rhythms.',
      at: 'bottom',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/journal/japan/03-shibuya-crossing.jpg',
        alt: 'Shibuya Crossing in the evening, streaks of light between the towers',
      },
      marc: {
        img: {
          src: '/images/journal/japan/03-marc-tokyo-park.jpg',
          alt: 'Marc in a Peaks2Shores hoodie under a blossoming tree in a Tokyo park',
        },
      },
      note: [
        'What fascinates me about Tokyo is the extraordinary harmony between its vibrant energy, ancient traditions and unexpected moments of tranquility. There is always something new to discover.',
      ],
      stamp: {
        src: '/images/journal/japan/03-stamp-tokyo-tower.jpg',
        alt: '',
      },
      place: 'Tokyo, Japan',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/japan/04-kiyomizu-pagoda-evening.jpg',
        alt: 'The red pagoda of Kiyomizu-dera Temple in Kyoto among autumn maples at sunset',
      },
      place: 'Higashiyama · Kyoto',
      headline: 'The timeless soul of Japan.',
      at: 'top',
    },
    {
      kind: 'scenic',
      name: 'Nature',
      img: {
        src: '/images/journal/japan/05-arashiyama-bamboo.jpg',
        alt: 'A path between tall bamboo in Arashiyama, a visitor in a pink kimono with a red umbrella',
      },
      place: 'Arashiyama · Kyoto',
      headline: 'A moment of tranquility.',
      text: 'Surrounded by towering bamboo and the gentle whispers of nature, discover a quieter, more contemplative side of Japan.',
      at: 'bottom',
      print: {
        img: {
          src: '/images/journal/japan/05-arashiyama-friends.jpg',
          alt: 'Marc and friends on the path through the bamboo grove',
        },
      },
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/japan/06-takoyaki.jpg',
        alt: 'Takoyaki, hot from the griddle, topped with sauce and bonito flakes',
        pos: '50% 60%',
      },
      title: 'The Flavors of Osaka',
      where: 'Osaka · Japan',
      intro:
        'Lantern-lit alleys, intimate eateries and irresistible local specialties\u00a0— Osaka is a destination best discovered one delicious bite at a time.',
      rows: [
        {
          label: 'Why we go',
          text: 'Authentic Japanese flavors and a vibrant local dining culture',
        },
        {
          label: 'What to try',
          text: 'Takoyaki, okonomiyaki and traditional Japanese izakaya dishes',
        },
        {
          label: 'Best time',
          text: 'Dinner, when the streets come alive',
        },
        {
          label: 'The table',
          text: 'At the counter, among the locals',
        },
      ],
      side: {
        src: '/images/journal/japan/06-osaka-evening-lights.jpg',
        alt: 'The bright signs of a covered shopping street in Osaka in the evening',
        pos: '50% 78%',
      },
      print: {
        img: {
          src: '/images/journal/japan/06-osaka-friends-from-behind.jpg',
          alt: 'Three friends out in Osaka, seen from behind, “Born to travel” on their Peaks2Shores hoodies',
        },
        shape: 'wide',
      },
      kindLine: 'Street food & izakayas · Osaka, Japan',
    },
    {
      kind: 'story',
      name: 'Did you know?',
      side: 'right',
      main: {
        img: {
          src: '/images/journal/japan/07-osaka-castle.jpg',
          alt: 'The white and green tiers of Osaka Castle’s main tower, a pine in front',
        },
      },
      place: 'Osaka\u00a0Castle · Japan',
      headline: 'Echoes of the samurai era.',
      fact: 'Osaka\u00a0Castle dates back to 1583, but its iconic main tower was rebuilt in 1931 with financial contributions from the citizens of Osaka.',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/japan/08-lantern-alley-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/journal/japan/08-rickshaw.jpg',
            alt: 'A rickshaw runner pulling a guest through the streets of Tokyo',
          },
          title: 'Experiencing Tokyo like a local',
          where: 'Tokyo',
        },
        {
          img: {
            src: '/images/journal/japan/08-kyoto-after-dark.jpg',
            alt: 'The lit Yasaka Pagoda above a quiet old street in Kyoto at night',
          },
          title: 'Kyoto after dark',
          where: 'Kyoto',
        },
        {
          img: {
            src: '/images/journal/japan/08-nishiki-market.jpg',
            alt: 'Visitors at a food stall under paper lanterns in Kyoto’s Nishiki Market',
          },
          title: 'A taste of Kyoto’s culinary soul',
          where: 'Kyoto',
        },
        {
          img: {
            src: '/images/journal/japan/08-osaka-friends.jpg',
            alt: 'Three friends in Peaks2Shores hoodies at a crossing in Osaka',
          },
          title: 'The vibrant streets of Osaka',
          where: 'Osaka',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'Discover the extraordinary contrasts of Japan.',
      text: 'From ancient temples and tranquil bamboo forests to vibrant cities and remarkable culinary traditions, experience Japan through a more personal lens.',
    },
  ],
};
