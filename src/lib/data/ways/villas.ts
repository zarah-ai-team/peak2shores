/** Private Villas (/experiences/villas): the page as written on 23 Nov 2026, in the first template's shape. */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import type { WayPage } from './types';

export const villas: WayPage = {
  slug: 'villas',
  title: 'Private Villas',
  short: 'Handpicked villas, privacy, personal service.',
  line: 'Handpicked villas in extraordinary settings — where privacy, personalized service and unforgettable moments come together.',
  lead: 'Houses with a strong sense of place, for families and friends: chosen for their setting and their character, and looked after so the time is entirely yours.',
  // The homepage card's photograph, as for every way: Marc's choice of
  // 28 Nov 2026 (point 4), the large pool of a Serengeti lodge (home.ts).
  hero: {
    src: '/images/home/way-villas-serengeti-pool.jpg',
    alt: 'An infinity pool curving along a lodge terrace, wooded hills and the Serengeti beyond, Tanzania',
    pos: '40% 60%',
  },
  parts: [
    {
      label: 'The house',
      title: 'A strong sense of place.',
      body: 'Lakeside villas, coastal houses and hideaways in the hills, each chosen for its setting, its character and how it feels to live in, not only to stay in.',
      points: [
        'Handpicked villas in extraordinary settings',
        'Terraces, gardens and views worth staying home for',
      ],
      photos: [
        {
          src: '/images/home/way-villas-como.jpg',
          alt: 'A lakeside villa among the trees on Lake Como, mountains behind',
        },
        {
          src: '/images/home/way-villas-sunset-pool.jpg',
          alt: 'Loungers beside a private infinity pool above the sea at sunset',
        },
        {
          src: '/images/home/way-villas-pool.jpg',
          alt: 'A modern beach villa behind a long pool, palms and the sea beside it',
        },
      ],
    },
    {
      label: 'Personalized service',
      title: 'Looked after, privately.',
      body: 'Service arranged around you, from a private chef to the help that keeps the house running, so the days are yours to spend as you like.',
      points: [
        'Private chefs and in-villa dining on request',
        'Personal service, arranged around your stay',
        'Private transfers on arrival and departure',
      ],
      photos: [
        {
          src: '/images/home/hotel-cardamom-pool-aerial.jpg',
          alt: 'A garden pool beneath bougainvillea and a thatched house, seen from above',
        },
        {
          src: '/images/home/xp-taste.jpg',
          alt: 'Friends dining by candlelight on a lakeside terrace at dusk',
        },
      ],
    },
    {
      label: 'Beyond the gate',
      title: 'The region, at your door.',
      body: 'Days out planned around the house: a guide for the old town, a tasting in the hills, a boat for the day, and tables in the village worth the walk.',
      points: ['Local guides and specialists', 'Tastings, boat days and excursions'],
      photos: [
        {
          src: '/images/home/rh-pause-valpolicella.jpg',
          alt: 'Guests at a long candlelit table under a pergola over the Valpolicella vineyards',
          whole: true,
        },
        {
          src: '/images/drive/croatia-hvar-sailing.jpg',
          alt: 'A sailing yacht anchored in a clear turquoise cove off Hvar',
        },
      ],
    },
  ],
  cta: { label: 'Find a villa', href: PRIVATE_TRAVEL_HREF },
};
