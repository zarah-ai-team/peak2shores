import type { JournalBook } from '../types';

/* Italy: nine pages, with Marc's note of 28 December 2026 worked in (Rome and
   Capri are new, the restaurant leads its own page). */
export const italy: JournalBook = {
  slug: 'italy',
  title: 'Italy',
  line: 'From Venice & the Italian\u00a0Lakes to Rome & Capri',
  cover: {
    src: '/images/journal/covers/italy.jpg',
    alt: 'Illustrated cover: the domes of Santa Maria della Salute across the Grand Canal in Venice, gondolas and lemon pots on a balcony',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/italy/01-venice-grand-canal-salute.jpg',
        alt: 'Venice’s Grand Canal with the dome of Santa Maria della Salute',
      },
      place: 'Venice · Italy',
      headline: 'The Grand\u00a0Canal.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/drive/italy-sirmione-lake-garda-aerial.jpg',
        alt: 'Sirmione’s castle and harbor on a narrow peninsula in Lake Garda',
        pos: '49% 50%',
      },
      place: 'Sirmione · Lake\u00a0Garda',
      headline: 'A castle on the lake.',
      at: 'top',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/ex-3.jpg',
        alt: 'A quiet lane of old stone houses in a Tuscan town, terracotta pots along the wall',
      },
      marc: {
        img: {
          src: '/images/journal/italy/03-marc-fiat-500.jpg',
          alt: 'Marc at the wheel of a red Fiat 500 in the Tuscan hills',
        },
        shape: 'wide',
      },
      note: [
        'Exploring the Italian countryside in a classic Fiat\u00a0500, taking the scenic route and embracing life’s simple pleasures\u00a0— now that’s my kind of La\u00a0Dolce\u00a0Vita!',
      ],
      stamp: {
        src: '/images/drive/italy-siena-palio-race.jpg',
        alt: '',
        pos: '4% 50%',
        zoom: 1.9,
        origin: '4% 73%',
      },
      place: 'Tuscany, Italy',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/italy/06-tortellini-parmigiano-large.jpg',
        alt: 'A bowl of tortellini with Parmigiano Reggiano',
      },
      title: 'Cavallino',
      where: 'Maranello · Emilia-Romagna',
      intro:
        'Enzo Ferrari’s former company canteen, reimagined by Massimo\u00a0Bottura and his team as a celebration of Emilia-\u2060Romagna’s culinary heritage.',
      rows: [
        {
          label: 'Why we go',
          text: 'Lunch on our Motor\u00a0Valley day, across the road from the Ferrari factory',
        },
        {
          label: 'Marc orders',
          text: 'Tortellini, the Emilian way',
        },
        {
          label: 'Best time',
          text: 'Lunch, after the Ferrari Museum',
        },
        {
          label: 'The table',
          text: 'The garden, in summer',
        },
      ],
      side: {
        src: '/images/journal/italy/06-ferrari-works-gate.jpg',
        alt: 'The Ferrari works in Maranello, across the road from Cavallino',
        zoom: 1.9,
        origin: '51% 1%',
        phone: { pos: '50% 0%', zoom: 1.9, origin: '48% 39%' },
      },
      grid: [
        {
          src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
          alt: 'A red Ferrari on a sunlit street, ready for the drive',
          pos: '50% 70%',
        },
        {
          src: '/images/journal/italy/06-tortellini-fresh.jpg',
          alt: 'Freshly folded tortellini',
        },
        {
          src: '/images/home/italian-experience.jpg',
          alt: 'A board of Parma ham and cheese with an aperitivo',
          zoom: 2,
          origin: '40% 92%',
        },
      ],
      kindLine: 'Restaurant · Maranello, Emilia-Romagna',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/italy/07-bologna-porticoes-piazza-maggiore.jpg',
        alt: 'The arcades of Palazzo d’Accursio on Bologna’s Piazza Maggiore, seen from above',
      },
      place: 'Bologna · Emilia-Romagna',
      text: 'Bologna boasts an extraordinary 38\u00a0miles (62\u00a0km) of historic porticoes. In 2021, twelve representative sections were recognized as a UNESCO World\u00a0Heritage\u00a0Site.',
    },
    {
      kind: 'album',
      name: 'A personal experience',
      bg: {
        src: '/images/drive/italy-rome-st-peters-dome.jpg',
        alt: 'The dome of St. Peter’s above the rooftops of Rome',
      },
      place: 'Rome · Italy',
      headline: 'La\u00a0Dolce\u00a0Vita on two wheels.',
      note: [
        'Exploring the Eternal City on a Vespa with Ennie\u00a0— an unforgettable way to experience the charm, energy and timeless romance of Rome.',
      ],
      sign: '— Marc',
      prints: [
        {
          img: {
            src: '/images/journal/italy/06-rome-vespa.jpg',
            alt: 'Ennie at the handlebars of a red Vespa on a cobbled street in Rome',
          },
        },
      ],
      side: 'left',
    },
    {
      kind: 'story',
      name: 'Marc’s favorites',
      side: 'right',
      main: {
        img: {
          src: '/images/journal/italy/07-capri-faraglioni-boat.jpg',
          alt: 'Marc and Ennie on a boat off Capri, the Faraglioni rocks behind them',
        },
      },
      place: 'Capri · Campania',
      headline: 'A little piece of paradise.',
      note: [
        'There is something magical about Capri. Being out on the water beneath the iconic Faraglioni is one of my favorite ways to experience this extraordinary island.',
      ],
      sign: '— Marc',
      second: {
        img: {
          src: '/images/journeys/jy-dolce-capri-from-above.jpg',
          alt: 'The Faraglioni and white boats on a turquoise sea, seen from high above',
          pos: '50% 62%',
        },
      },
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/drive/italy-venice-spritz-grand-canal.jpg',
        alt: '',
        blur: true,
      },
      cards: [
        {
          img: {
            src: '/images/journal/italy/08-marc-fiat-500-hilltop.jpg',
            alt: 'Marc in a red Fiat 500 parked on a hilltop',
          },
          title: 'La\u00a0Dolce\u00a0Vita on four wheels',
          where: 'Tuscany, Italy',
        },
        {
          img: {
            src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
            alt: 'A red Ferrari convertible on a sunlit street',
          },
          title: 'In the heart of Motor\u00a0Valley',
          where: 'Emilia-\u2060Romagna, Italy',
        },
        {
          img: {
            src: '/images/drive/italy-parmigiano-reggiano-wheel-tapping.jpg',
            alt: 'A cheesemaker tapping a wheel of Parmigiano in the aging room',
            pos: '48% 50%',
          },
          title: 'The art of Parmigiano Reggiano',
          where: 'Parma, Italy',
        },
        {
          img: {
            src: '/images/journal/italy/08-gondola-workshop.jpg',
            alt: 'A craftsman shaping a wooden gondola',
          },
          title: 'The craftsmanship of Venice',
          where: 'Venice, Italy',
        },
      ],
      credit: 'Parmigiano photo © Parmigiano Reggiano Consortium',
    },
    {
      kind: 'closing',
      headline: 'Experience La\u00a0Dolce\u00a0Vita.',
      text: 'Discover Italy’s timeless beauty, extraordinary flavors and authentic encounters, personally curated by Peaks2Shores.',
      journeys: [
        { title: 'Italy Uncovered', href: '/journeys/italy-uncovered' },
        {
          title: 'Experience La\u00a0Dolce\u00a0Vita in Southern\u00a0Italy',
          href: '/journeys/dolce-vita-southern-italy',
        },
        { title: 'The Soul of Sicily', href: '/journeys/soul-of-sicily' },
      ],
    },
  ],
};
