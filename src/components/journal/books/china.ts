import type { JournalBook } from '../types';

/* China. Its closing words are the client's own for China Reimagined. */
export const china: JournalBook = {
  slug: 'china',
  title: 'China',
  line: 'Beijing, Xi’an, the Yangtze and Shanghai',
  cover: {
    src: '/images/journal/covers/china.jpg',
    alt: 'Illustrated cover: the Great Wall winding over green hills, plum blossom in front',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/drive/china-great-wall-watchtower-green-hills.jpg',
        alt: 'The Great Wall of China and a watchtower winding over green hills',
        pos: '50% 0%',
      },
      place: 'The Great\u00a0Wall · Beijing',
      headline: 'Along the wall.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/drive/china-yangtze-gorge-green-river-boats.jpg',
        alt: 'A cruise boat on the green river between the cliffs of the Three Gorges',
      },
      place: 'The Yangtze · Three\u00a0Gorges',
      headline: 'Through the gorges.',
      at: 'top',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/drive/china-shanghai-yuyuan-bazaar-dusk.jpg',
        alt: 'The illuminated pavilions of the Yuyuan Garden bazaar in Shanghai at dusk',
        pos: '50% 0%',
      },
      stamp: {
        src: '/images/drive/china-beijing-temple-of-heaven.jpg',
        alt: '',
        pos: '100% 50%',
      },
      place: 'Shanghai, China',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/china/06-kathleens-dining-room.jpg',
        alt: 'The dining room at dusk, its windows on the Huangpu River',
      },
      title: 'Kathleen’s Waitan',
      where: 'South\u00a0Bund · Shanghai',
      intro: 'Our rooftop farewell dinner, facing the Pudong skyline across the Huangpu.',
      rows: [
        {
          label: 'Why we go',
          text: 'Our farewell dinner on the last night, high above the Huangpu',
        },
        {
          label: 'Marc orders',
          text: 'The farewell set menu',
        },
        {
          label: 'Best time',
          text: 'After dark, when the skyline lights up',
        },
        {
          label: 'The table',
          text: 'Out on the roof terrace',
        },
      ],
      side: {
        src: '/images/journal/china/06-kathleens-terrace-skyline.jpg',
        alt: 'The rooftop terrace at night with Shanghai Tower and the Pudong skyline',
        phone: {
          src: '/images/drive/china-shanghai-rooftop-terrace-dinner.jpg',
          pos: '50% 100%',
        },
      },
      sideLeads: true,
      grid: [
        {
          src: '/images/journal/china/06-huangpu-boats-night.jpg',
          alt: 'A table by the window, boats on the Huangpu at night',
        },
        {
          src: '/images/journal/china/06-kathleens-copper-lamps.jpg',
          alt: 'Copper lamps over the tables',
        },
        {
          src: '/images/journal/china/06-kathleens-white-roses.jpg',
          alt: 'White roses on a long table',
        },
      ],
      kindLine: 'Rooftop restaurant · South\u00a0Bund, Shanghai',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/china/07-terracotta-warriors.jpg',
        alt: 'Ranks of life-sized Terracotta Warriors in their pit near Xi’an',
      },
      place: 'Xi’an · Shaanxi',
      headline: 'An army beneath the fields.',
      text: 'In March 1974, farmers digging a well near Xi’an found the first of the Terracotta\u00a0Warriors. No two faces are alike.',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/drive/china-xian-tang-paradise-night.jpg',
        alt: '',
        blur: true,
      },
      cards: [
        {
          img: {
            src: '/images/drive/china-chengdu-giant-pandas-resting.jpg',
            alt: 'Two young giant pandas resting on wooden logs',
            pos: '72% 50%',
          },
          title: 'Breakfast with the pandas',
          where: 'Chengdu, China',
        },
        {
          img: {
            src: '/images/journal/china/08-calligraphy-lesson.jpg',
            alt: 'A hand writing Chinese characters with a brush',
          },
          title: 'A lesson in calligraphy',
          where: 'Xi’an, China',
        },
        {
          img: {
            src: '/images/journal/china/08-tang-dynasty-show.jpg',
            alt: 'Dancers in flowing Tang Dynasty robes on stage',
          },
          title: 'The Tang Dynasty\u00a0show',
          where: 'Xi’an, China',
        },
        {
          img: {
            src: '/images/journal/china/08-yangtze-cruise-ship.jpg',
            alt: 'A Yangtze river cruise ship reflected in still water',
          },
          title: 'Cruising the Yangtze',
          where: 'Yangtze\u00a0River, China',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'China, where ancient wonders meet modern marvels.',
      text: 'From the Great\u00a0Wall and the Forbidden\u00a0City to the Terracotta\u00a0Warriors, the giant pandas of Chengdu, the dramatic gorges of the Yangtze and the glittering skyline of Shanghai, discover China’s great icons at a more personal and thoughtful pace.',
      journeys: [{ title: 'China Reimagined', href: '/journeys/china-reimagined' }],
    },
  ],
};
