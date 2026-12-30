import type { JournalBook } from '../types';

/* The Adriatic: seven pages, with Marc's note of 28 December 2026 worked in
   (his postcard, the restaurant's own photographs, the order of the moments). */
export const adriatic: JournalBook = {
  slug: 'adriatic',
  title: 'The Adriatic',
  line: 'Venice, Rovinj / Istria, Split, Hvar and Dubrovnik',
  cover: {
    src: '/images/journal/covers/adriatic.jpg',
    alt: 'Illustrated cover: the walls and orange roofs of Dubrovnik above a turquoise sea, a white sailboat',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/drive/croatia-hvar-harbour.jpg',
        alt: 'Hvar’s harbor and the Pakleni Islands seen from above',
      },
      place: 'Hvar · Croatia',
      headline: 'Hvar & the Pakleni\u00a0Islands.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/drive/croatia-split-old-town-aerial.jpg',
        alt: 'Split’s cathedral bell tower rising over the Old Town and the harbor',
        pos: '16% 50%',
      },
      place: 'Split · Croatia',
      headline: 'A palace by the sea.',
      at: 'top',
    },
    // The sailboat on a double page of its own, no card or print on it (the
    // client's note of 30 December 2026); the postcard follows on its echo.
    {
      kind: 'scenic',
      name: 'Under sail',
      img: {
        src: '/images/drive/croatia-hvar-sailing.jpg',
        alt: 'A white sailboat in a turquoise cove off Hvar',
      },
      place: 'Pakleni\u00a0Islands · Croatia',
      headline: 'Under sail off Hvar.',
      at: 'bottom',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/drive/croatia-hvar-sailing.jpg',
        alt: '',
        blur: true,
      },
      marc: {
        img: {
          src: '/images/journal/adriatic/03-marc-sailing-hvar.jpg',
          alt: 'Marc and a fellow traveler on the deck of a sailboat, the open sea behind them',
        },
      },
      note: [
        'Sailing through the Pakleni\u00a0Islands off Hvar, with secluded coves, crystal-clear waters and a gentle Mediterranean breeze, is one of my favorite ways to experience the magic of the Adriatic.',
      ],
      stamp: {
        src: '/images/journal/adriatic/03-stamp-dubrovnik.jpg',
        alt: '',
      },
      place: 'Pakleni\u00a0Islands, Croatia',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
        alt: 'Terrace tables at Panorama Restaurant, Dubrovnik’s Old Town and the sea far below',
        pos: '78% 50%',
      },
      title: 'Panorama Restaurant & Bar',
      where: 'Mount\u00a0Srđ · Dubrovnik',
      intro: 'On top of Mount\u00a0Srđ, looking down on the Old\u00a0Town of Dubrovnik.',
      rows: [
        {
          label: 'Why we go',
          text: 'The whole Old\u00a0Town and its walls below, a cable-car ride up',
        },
        {
          label: 'Marc orders',
          text: 'Fresh Adriatic fish and a glass of Croatian white',
        },
        {
          label: 'Best time',
          text: 'Sunset',
        },
        {
          label: 'The table',
          text: 'Out on the terrace, facing the Old\u00a0Town',
        },
      ],
      side: {
        src: '/images/journal/adriatic/05-panorama-terrace-at-dusk.jpg',
        alt: 'The restaurant’s terrace at dusk, Dubrovnik’s Old Town and the island of Lokrum below',
        phone: { pos: '50% 90%' },
      },
      grid: [
        {
          src: '/images/journal/adriatic/05-panorama-lunch-over-dubrovnik.jpg',
          alt: 'A plate with edible flowers and a glass of wine, the Old Town far below',
        },
        {
          src: '/images/journal/adriatic/05-panorama-table-at-sunset.jpg',
          alt: 'A table on the terrace at sunset, its lamps lit',
        },
        {
          src: '/images/journal/adriatic/05-panorama-sun-over-the-sea.jpg',
          alt: 'The sun going down over the terraces and the sea',
        },
      ],
      kindLine: 'Restaurant · Mount\u00a0Srđ, Dubrovnik',
      credit: 'Photos © Nautika d.o.o., Panorama Restaurant & Bar',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/adriatic/07-dubrovnik-walls-bokar.jpg',
        alt: 'Dubrovnik’s Old Town walls and Bokar Fortress above the sea',
      },
      place: 'Dubrovnik · Croatia',
      text: 'Dubrovnik’s historic city walls stretch approximately 1.2\u00a0miles (1,940\u00a0meters) around the Old\u00a0Town and rise up to 82\u00a0feet (25\u00a0meters) in height.',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/home/hotel-grand-park-rovinj-aerial.jpg',
        alt: '',
        blur: true,
      },
      cards: [
        {
          img: {
            src: '/images/journal/adriatic/08-venice-grand-canal-lighter.jpg',
            alt: 'Venice’s Grand Canal with the Salute dome',
          },
          title: 'Where the journey begins',
          where: 'Venice, Italy',
        },
        {
          img: {
            src: '/images/drive/croatia-rovinj-grand-park-pool.jpg',
            alt: 'A couple on a terrace facing Rovinj at sunset',
            pos: '81% 50%',
          },
          title: 'Evening over Rovinj',
          where: 'Rovinj, Croatia',
        },
        {
          img: {
            src: '/images/drive/croatia-istria-truffle-hunter.jpg',
            alt: 'A truffle hunter greeting his dog in the woods',
            pos: '61% 50%',
          },
          title: 'Hunting for truffles',
          where: 'Istria, Croatia',
        },
        {
          img: {
            src: '/images/journal/adriatic/08-elafiti-boats.jpg',
            alt: 'Boats anchored below wooded cliffs on the Adriatic',
          },
          title: 'Exploring the Elaphiti\u00a0Islands',
          where: 'Dubrovnik\u00a0coast, Croatia',
        },
      ],
      credit: 'Rovinj terrace photo © Maistra Hospitality Group',
    },
    {
      kind: 'closing',
      headline: 'The Adriatic awaits.',
      text: 'Discover the timeless beauty of Venice and Croatia, personally curated by Peaks2Shores.',
      journeys: [
        {
          title: 'The Adriatic Collection',
          href: '/journeys/adriatic-collection',
        },
      ],
    },
  ],
};
