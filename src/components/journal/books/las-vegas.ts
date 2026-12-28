import type { JournalBook } from '../types';

/* Las Vegas: the Strip and the desert around it. */
export const lasVegas: JournalBook = {
  slug: 'las-vegas',
  title: 'Las Vegas',
  line: 'The Strip and the desert',
  cover: {
    src: '/images/journal/covers/las-vegas.jpg',
    alt: 'Illustrated cover: desert mesas at dusk with cactus and a glowing neon star',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/las-vegas/01-strip-sunset-aerial.jpg',
        alt: 'The Las Vegas Strip from above at sunset, the Bellagio lake and Caesars Palace',
      },
      place: 'The Strip · Las\u00a0Vegas',
      headline: 'The lights come on.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/las-vegas/02-valley-of-fire-road.jpg',
        alt: 'A road curving through red sandstone in the Valley of Fire',
      },
      place: 'Valley\u00a0of\u00a0Fire · Nevada',
      headline: 'Red rock, an hour away.',
      at: 'top',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/journal/las-vegas/03-welcome-to-nevada-sign.jpg',
        alt: 'A desert highway at dawn with the Welcome to Nevada sign',
      },
      stamp: {
        src: '/images/journal/las-vegas/03-stamp-las-vegas.jpg',
        alt: '',
      },
      place: 'Las\u00a0Vegas, Nevada',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/las-vegas/06-bellagio-fountains-dusk.jpg',
        alt: 'The Bellagio fountains at dusk',
      },
      title: 'Eiffel Tower Restaurant',
      where: 'Paris Las\u00a0Vegas · The Strip',
      intro: 'French dinner eleven floors up, looking over the Bellagio fountains.',
      rows: [
        {
          label: 'Why we go',
          text: 'Window tables look straight down on the Bellagio fountains',
        },
        {
          label: 'Marc orders',
          text: 'Beef Wellington',
        },
        {
          label: 'Best time',
          text: 'Dinner, as the fountain shows start',
        },
        {
          label: 'The table',
          text: 'A window table facing the fountains',
        },
      ],
      side: {
        src: '/images/journal/las-vegas/06-paris-eiffel-tower.jpg',
        alt: 'The Paris hotel Eiffel Tower lit up over the Strip',
        phone: { pos: '50% 0%' },
      },
      sideLeads: true,
      grid: [
        {
          src: '/images/journal/las-vegas/06-eiffel-beef.jpg',
          alt: 'A small beef course',
          pos: '50% 38%',
        },
        {
          src: '/images/journal/las-vegas/06-eiffel-wine.jpg',
          alt: 'Wine poured at the table',
        },
        {
          src: '/images/journal/las-vegas/06-eiffel-meat-course.jpg',
          alt: 'A meat course with potatoes',
        },
      ],
      kindLine: 'Restaurant · Paris Las\u00a0Vegas, The Strip',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/las-vegas/07-bellagio-caesars-night.jpg',
        alt: 'Bellagio and Caesars Palace lit up across the Bellagio lake at night',
      },
      place: 'The Strip · Paradise, Nevada',
      headline: 'A street with a surprising address.',
      text: 'Most of the Las\u00a0Vegas Strip is not in the city of Las\u00a0Vegas. It sits in the towns of Paradise and Winchester.',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/las-vegas/08-moments-backdrop-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/journal/las-vegas/08-roulette-wheel.jpg',
            alt: 'A roulette wheel and stacks of chips on a green casino table',
          },
          title: 'A turn at the wheel',
          where: 'Las\u00a0Vegas, Nevada',
        },
        {
          img: {
            src: '/images/journal/las-vegas/08-eiffel-tower-night.jpg',
            alt: 'The Paris hotel Eiffel Tower lit up over the Strip at night',
          },
          title: 'The Strip at night',
          where: 'Las\u00a0Vegas, Nevada',
        },
        {
          img: {
            src: '/images/journal/las-vegas/08-vegas-vic-neon.jpg',
            alt: 'The neon cowboy Vegas Vic waving over Fremont Street',
          },
          title: 'Old Vegas neon',
          where: 'Downtown Las\u00a0Vegas',
        },
        {
          img: {
            src: '/images/journal/las-vegas/08-hoover-dam.jpg',
            alt: 'Hoover Dam and its intake towers in the canyon',
          },
          title: 'A day out to the dam',
          where: 'Nevada and Arizona',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'Las\u00a0Vegas, where bright lights meet the open desert.',
      text: 'From the fountains and neon of the Strip to the red rocks of the Valley\u00a0of\u00a0Fire, discover a city and a landscape that could hardly be more different.',
    },
  ],
};
