import type { JournalBook } from '../types';

/* India: extended after Marc's note of 28 December 2026 with the photographs
   of his own journey, from Delhi by way of Agra to Jaipur. */
export const india: JournalBook = {
  slug: 'india',
  title: 'India',
  line: 'From the lanes of Old\u00a0Delhi and the Taj\u00a0Mahal in Agra to the palaces and bazaars of Jaipur',
  cover: {
    src: '/images/journal/covers/india.jpg',
    alt: 'Illustrated cover: the pink front of Hawa Mahal above a pool of lotus flowers',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/india/01-amber-fort-turban-group.jpg',
        alt: 'The group in bright turbans in front of the painted gate of Amber Fort',
      },
      place: 'Amber\u00a0Fort · Jaipur',
      headline: 'A dozen turbans in the courtyard.',
      at: 'bottom',
    },
    {
      kind: 'album',
      name: 'First impressions',
      bg: {
        src: '/images/journal/india/02-delhi-mansion-courtyard.jpg',
        alt: 'The lamplit courtyard of a traditional mansion in Delhi, seen from its upper gallery, tables laid for dinner',
      },
      place: 'Delhi · India',
      headline: 'Where every corner tells another story.',
      note: [
        'Spice merchants and rickshaws in the lanes of Old\u00a0Delhi, India\u00a0Gate on its grand avenue, and a table laid in a lamplit courtyard as the day comes to an end.',
      ],
      prints: [
        {
          img: {
            src: '/images/journal/india/02-old-delhi-market.jpg',
            alt: 'The group laughing in front of a brightly lit shop of nuts and spices in Old Delhi',
          },
        },
        {
          img: {
            src: '/images/journal/india/02-india-gate.jpg',
            alt: 'The group in front of India Gate in New Delhi',
          },
          shape: 'wide',
        },
      ],
      side: 'left',
    },
    {
      kind: 'story',
      name: 'Heritage',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/india/03-taj-mahal-archway.jpg',
          alt: 'The Taj Mahal in the morning haze, seen through the dark arch of its gateway',
          pos: '60% 50%',
        },
      },
      place: 'Taj\u00a0Mahal · Agra',
      headline: 'The first glimpse, through a dark archway.',
      text: 'Shah Jahan built it in white marble in memory of his wife, Mumtaz\u00a0Mahal. Almost four centuries later, the moment you step through the gateway is still one you never forget.',
      second: {
        img: {
          src: '/images/journal/india/03-taj-mahal-group.jpg',
          alt: 'The group in front of the Taj Mahal in soft light',
        },
      },
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/india/04-oberoi-amarvilas-dusk.jpg',
        alt: 'The terraced garden of The Oberoi Amarvilas at dusk, its domed pavilion and steps lit by dozens of lamps',
      },
      place: 'The Oberoi Amarvilas · Agra',
      headline: 'As evening falls, the lamps are lit.',
      text: 'Terraced gardens, still water, and the Taj\u00a0Mahal only 600\u00a0meters (about\u00a02,000\u00a0feet) away.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/india/05-city-palace.jpg',
        alt: 'The rose and yellow façades of the City Palace in Jaipur under a blue sky',
      },
      place: 'City\u00a0Palace · Jaipur',
      headline: 'The heart of the Pink City.',
      text: 'Jaipur has worn its famous color since 1876, when the city was painted to welcome the Prince of Wales.',
      at: 'bottom',
      print: {
        img: {
          src: '/images/journal/india/05-city-palace-musician.jpg',
          alt: 'A musician in a red turban playing a bowed string instrument in a courtyard of the City Palace',
        },
      },
    },
    // The bazaar on a double page of its own, no card or print on it (the
    // client's note of 30 December 2026); the postcard follows on the soft
    // sky of Marc's own photograph.
    {
      kind: 'scenic',
      name: 'In the bazaar',
      img: {
        src: '/images/journal/india/06-jaipur-bazaar.jpg',
        alt: 'A crowded bazaar street in Jaipur between shops of bright dresses',
      },
      place: 'Jaipur · Rajasthan',
      headline: 'Into the bazaars of the Pink\u00a0City.',
      at: 'bottom',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/journal/india/06-marc-hawa-mahal.jpg',
        alt: '',
        blur: true,
        pos: '50% 0%',
      },
      marc: {
        img: {
          src: '/images/journal/india/06-marc-hawa-mahal.jpg',
          alt: 'Marc on a rooftop terrace opposite Hawa Mahal',
        },
      },
      note: [
        'Jaipur is color, music and movement from the first moment to the last. Up here, opposite Hawa\u00a0Mahal and with the whole city at your feet, you simply want to stay a little longer.',
      ],
      stamp: {
        src: '/images/journal/india/06-stamp-marigolds.jpg',
        alt: '',
      },
      place: 'Jaipur, India',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/india/07-hawa-mahal-front.jpg',
        alt: 'The full pink front of Hawa Mahal with its hundreds of small latticed windows',
      },
      place: 'Hawa\u00a0Mahal · Jaipur',
      headline: 'The Palace of Winds.',
      text: 'Hawa\u00a0Mahal has 953\u00a0small windows. They let the royal women watch the street below without being seen.',
      credit: 'Photo: Dudva, Wikimedia Commons, CC0',
    },
    {
      kind: 'story',
      name: 'Royal Jaipur',
      side: 'right',
      main: {
        img: {
          src: '/images/journal/india/08-rambagh-parasol.jpg',
          alt: 'A doorman in a rose uniform and red turban welcoming guests to the Rambagh Palace beneath a fringed red parasol',
        },
      },
      place: 'Rambagh\u00a0Palace · Jaipur',
      headline: 'A welcome fit for a maharaja.',
      text: 'Once the residence of the Maharaja of Jaipur, the Rambagh\u00a0Palace still greets its guests beneath a parasol of red and gold. Dinner is served under painted ceilings and crystal chandeliers.',
      second: {
        img: {
          src: '/images/journal/india/08-rambagh-dining-room.jpg',
          alt: 'A dining room of the Rambagh Palace with a painted ceiling, crystal chandeliers and tables laid in white',
        },
      },
    },
    // The turbans open the book now; this page shows an evening of the same
    // journey in full (the client's note of 30 December 2026).
    {
      kind: 'scenic',
      name: 'Living traditions',
      img: {
        src: '/images/journal/india/09-painted-hall-evening.jpg',
        alt: 'Guests standing for a welcome in a banquet hall in Jaipur, its walls and arches painted with court scenes, peacocks and flowers, a long table laid for dinner',
      },
      place: 'Jaipur · Rajasthan',
      headline: 'An evening among painted walls.',
      at: 'bottom',
    },
    {
      kind: 'film',
      poster: {
        src: '/images/journal/india/05-marc-puppet-film.jpg',
        alt: 'Marc works a puppet bride on strings on a rooftop in Jaipur, a paisley tent behind',
      },
      video: '/video/journal/india-jaipur-puppet.mp4',
      videoLabel: 'Film: Marc dancing a string puppet on a rooftop in Jaipur',
      label: 'Jaipur · Rajasthan',
      title: 'Marc learns the puppet dance.',
      portrait: true,
      backdrop: {
        src: '/images/journal/india/05-film-backdrop-blurred.jpg',
        alt: '',
      },
      credit: 'Film © Peaks2Shores',
    },
    {
      kind: 'story',
      name: 'Beyond the familiar',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/india/11-flower-market.jpg',
          alt: 'The group and the merchants holding up one long garland above heaps of roses and marigolds at the flower market in Jaipur',
        },
      },
      place: 'Flower market · Jaipur',
      headline: 'Marigolds, roses and plenty of laughter.',
      text: 'The best moments are often the ones nobody planned: a garland long enough for everyone, and small glasses of chai shared among friends.',
      second: {
        img: {
          src: '/images/journal/india/11-chai-together.jpg',
          alt: 'Four friends with small glasses of chai in front of a painted façade in Jaipur',
        },
      },
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/india/06-johri-dining-room.jpg',
        alt: 'The Johri dining room: pink walls, two painted heron murals and a striped staircase between white-clothed tables',
      },
      title: 'The Johri',
      where: 'Johri\u00a0Bazaar · Jaipur',
      intro: 'Vegetarian Rajasthani cooking in the 19th-\u2060century Lal Haveli.',
      rows: [
        {
          label: 'Why we go',
          text: 'A restored haveli, right in Johri\u00a0Bazaar',
        },
        {
          label: 'Marc orders',
          text: 'The Rajasthani dishes, all vegetarian',
        },
        {
          label: 'Best time',
          text: 'Dinner, when the courtyard lanterns are lit',
        },
        {
          label: 'The table',
          text: 'Out in the courtyard',
        },
      ],
      side: {
        src: '/images/journal/india/06-johri-courtyard.jpg',
        alt: 'The Johri courtyard at dusk: lanterns, a frangipani tree and tables under carved pink screens',
        phone: { pos: '50% 62%' },
      },
      sideLeads: true,
      grid: [
        {
          src: '/images/journal/india/06-johri-dishes.jpg',
          alt: 'Dishes on the table',
          pos: '50% 62%',
          zoom: 1.02,
          origin: '0% 50%',
        },
        {
          src: '/images/journal/india/06-johri-bar.jpg',
          alt: 'The bar',
        },
        {
          src: '/images/journal/india/06-johri-table-lamp.jpg',
          alt: 'A table laid by lamplight',
        },
      ],
      kindLine: 'Restaurant · Johri\u00a0Bazaar, Jaipur',
      credit: 'Photos © The Johri',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/india/02-jal-mahal-water-palace.jpg',
        alt: 'Jal Mahal, the golden water palace, sits in Man Sagar Lake below green hills at sunset',
      },
      place: 'Jal Mahal · Jaipur',
      headline: 'The palace on the water.',
      at: 'top',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/india/08-moments-backdrop-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/journal/india/14-rickshaw-for-two.jpg',
            alt: 'Marc and a guest side by side in a cycle rickshaw',
          },
          title: 'A rickshaw ride for two',
          where: 'India',
        },
        {
          img: {
            src: '/images/journal/india/14-marc-puppeteer.jpg',
            alt: 'Marc in a red turban practicing with the puppeteer on a rooftop in Jaipur',
          },
          title: 'A lesson from the puppeteer',
          where: 'Jaipur, India',
        },
        {
          img: {
            src: '/images/journal/india/14-auto-rickshaw.jpg',
            alt: 'A yellow and black auto rickshaw in front of green doors in Jaipur',
          },
          title: 'Waiting for the next ride',
          where: 'Jaipur, India',
        },
        {
          img: {
            src: '/images/journal/india/08-block-printing.jpg',
            alt: 'A craftsman presses a carved wooden block onto cloth, printing small red flowers',
          },
          title: 'Printed by hand',
          where: 'Jaipur, India',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'India, where royal heritage comes beautifully to life.',
      text: 'Discover magnificent palaces, vibrant bazaars, centuries-\u2060old traditions and the extraordinary colors of Rajasthan.',
    },
  ],
};
