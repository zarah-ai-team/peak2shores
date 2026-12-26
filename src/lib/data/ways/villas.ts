/**
 * Private Villas (/experiences/villas), built from the kit's sections like
 * the other ways (the user's note of 26 December 2026: the page did not match
 * them). In ten parts: the opening; the introduction; the six features; the
 * house; four settings; the service; the region around the house; the three
 * steps; the other ways; the closing band.
 *
 * The words of the page's first version (23 Nov 2026) are kept as they were:
 * its opening line, its introduction, its three parts, and their seven
 * points, which are the six features now (the last two in one sentence). The
 * sentence that opens the introduction and the one that closes the page are
 * the client's too, from Private Travel. The other labels, headlines and
 * sentences came with the new sections.
 *
 * The photographs show houses first, then their gardens, their tables and
 * the places around them, each once, with `pos` keeping the subject in its
 * upright frame. A caption names a place only where the photograph's record
 * does.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const villas: WayPage = {
  slug: 'villas',
  title: 'Private Villas',
  short: 'Handpicked villas, privacy, personal service.',
  line: 'Handpicked villas in extraordinary settings — where privacy, personalized service and unforgettable moments come together.',
  hero: {
    // The homepage card's photograph, as for every way: Marc's choice of
    // 28 Nov 2026 (point 4), the large pool of a Serengeti lodge (home.ts).
    src: '/images/home/way-villas-serengeti-pool.jpg',
    alt: 'An infinity pool curving along a lodge terrace, wooded hills and the Serengeti beyond, Tanzania',
    // Upright, one whole chair beside the pool. On a wide screen the sky at
    // the top, for the words.
    pos: '30% 12%',
    label: HERO_LABEL,
    button: { label: 'Find a Villa', href: PRIVATE_TRAVEL_HREF },
    // The words at the top and the button at the foot, as on Safari and
    // Cruises: the pool stays clear between them.
    place: 'top',
    shade: 'pale',
  },
  sections: [
    {
      kind: 'intro',
      label: 'A house of your own',
      title: 'The luxury of feeling at home.',
      body: [
        'We believe where you stay is an integral part of how you experience a destination.',
        'Houses with a strong sense of place, for families and friends: chosen for their setting and their character, and looked after so the time is entirely yours.',
        'Breakfast when you wake, an afternoon in the garden, an evening on the terrace: in a villa, you set the hours.',
      ],
      photo: {
        src: '/images/ce-1.jpg',
        alt: 'A villa terrace with stone arches above Lake Como, a cypress and the mountains beyond',
        pos: '39% 50%',
      },
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Stay privately. Live beautifully.',
      items: [
        {
          icon: 'building',
          title: 'Exceptional Stays',
          text: 'Handpicked villas in extraordinary settings.',
        },
        {
          icon: 'clock',
          title: 'The Luxury of Time',
          text: 'Terraces, gardens and views worth staying home for.',
        },
        {
          icon: 'glass',
          title: 'Private Dining',
          text: 'Private chefs and in-villa dining on request.',
        },
        {
          icon: 'handshake',
          title: 'Personal Care',
          text: 'Personal service, arranged around your stay.',
        },
        {
          icon: 'route',
          title: 'Door to Door',
          text: 'Private transfers on arrival and departure.',
        },
        {
          icon: 'compass',
          title: 'Local Expertise',
          text: 'Local guides and specialists for tastings, boat days and excursions.',
        },
      ],
    },
    {
      kind: 'split',
      layout: 'between',
      label: 'The house',
      title: 'A strong sense of place.',
      body: [
        'Lakeside villas, coastal houses and hideaways in the hills, each chosen for its setting, its character and how it feels to live in, not only to stay in.',
        'Room for everyone at one table, and a quiet corner for each of you.',
      ],
      photos: [
        {
          src: '/images/cp-3.jpg',
          alt: 'A white gabled house at the end of a brick path, lawns and old trees on either side',
        },
        {
          src: '/images/d4.jpg',
          alt: 'An old house with arched windows above its lawn and flower beds in Ravello, an umbrella pine beside it',
          pos: '67% 50%',
        },
      ],
    },
    {
      kind: 'gallery',
      layout: 'four',
      tone: 'mist',
      label: 'Extraordinary settings',
      title: 'The setting makes the stay.',
      body: [
        'Where a house stands shapes every day you spend in it: the light in the morning, the walk to the water, the view at dinner.',
      ],
      // The kinds of house named in the part before, then the mountains. None
      // leads anywhere: /destinations has a part for two of the four places
      // only, so the button under them goes there.
      items: [
        {
          photo: {
            // The same photograph as /images/ce-list.jpg, whose record in
            // credits.json (`ce-list`) names the lake.
            src: '/images/home/way-villas-como.jpg',
            alt: 'A lakeside villa among the trees on Lake Como, mountains behind',
            pos: '50% 40%',
          },
          kicker: 'Lake Como',
          title: 'Lakeside Villas',
        },
        {
          photo: {
            src: '/images/drive/france-riviera-seaside-villa.jpg',
            alt: 'A villa with a pool and a lawn on a headland of the French Riviera, waves breaking below',
            pos: '48% 50%',
          },
          kicker: 'French Riviera',
          title: 'Coastal Houses',
        },
        {
          photo: {
            src: '/images/ma-6.jpg',
            alt: 'A long stone-edged pool beside an old stone house in Mallorca, a palm tree and wooded hills behind',
            pos: '18% 50%',
          },
          kicker: 'Mallorca',
          title: 'Hideaways in the Hills',
        },
        {
          photo: {
            src: '/images/drive/switzerland-zermatt-chalets.jpg',
            alt: 'An old larch chalet in Zermatt, flower boxes under its windows',
            pos: '10% 50%',
          },
          kicker: 'Zermatt',
          title: 'Alpine Chalets',
        },
      ],
      closing: 'A villa can be the whole journey, or a few quiet days at the end of one.',
      button: { label: 'Explore Our Destinations', href: '/destinations' },
    },
    {
      kind: 'split',
      label: 'Personalized service',
      title: 'Looked after, privately.',
      body: [
        'Service arranged around you, from a private chef to the help that keeps the house running, so the days are yours to spend as you like.',
        'Tell us how you like to live, from the first coffee of the day to a dinner for the whole family, and the house is made ready for it.',
      ],
      photos: [
        {
          src: '/images/jn-3.jpg',
          alt: 'A long table laid with glasses and flowers in the shade of a great tree, an ivy-covered house behind',
          pos: '79% 50%',
        },
        {
          src: '/images/g3.jpg',
          alt: 'Crystal glasses, porcelain and lemons on a white tablecloth in dappled light',
          pos: '31% 50%',
        },
      ],
    },
    {
      kind: 'split',
      flip: true,
      label: 'Beyond the gate',
      title: 'The region, at your door.',
      body: [
        'Days out planned around the house: a guide for the old town, a tasting in the hills, a boat for the day, and tables in the village worth the walk.',
        'And on the days you would rather stay in, the house is reason enough.',
      ],
      photos: [
        {
          src: '/images/drive/croatia-hvar-sailing.jpg',
          alt: 'A white sailing yacht with its sails up in a clear turquoise cove off Hvar',
        },
        {
          src: '/images/ex-3.jpg',
          alt: 'A quiet stone lane in an old Tuscan village, lined with potted plants',
          pos: '45% 50%',
        },
      ],
    },
    {
      kind: 'steps',
      tone: 'mist',
      label: 'Your villa, your way',
      title: 'The right house, found together.',
      steps: [
        {
          icon: 'chat',
          title: 'Let’s Get to Know You',
          text: 'We begin with a conversation: who is traveling, when, and how you like to spend your days.',
        },
        {
          icon: 'key',
          title: 'Finding Your Villa',
          text: 'We suggest the houses that suit you best and settle every detail with you.',
        },
        {
          icon: 'sun',
          title: 'Make Yourself at Home',
          text: 'Arrive to a house that is ready for you, and leave the rest to us.',
        },
      ],
      button: { label: 'Find a Villa', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you already have a place in mind or are simply dreaming of a house by the water, we would love to hear from you.',
        'Share your inspiration with us, and together, we’ll create something truly extraordinary.',
      ],
      button: { label: 'Find a Villa', href: PRIVATE_TRAVEL_HREF },
    },
  ],
};
