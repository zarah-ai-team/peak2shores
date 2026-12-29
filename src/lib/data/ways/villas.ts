/**
 * Private Villas (/experiences/villas), built from the kit's sections and told
 * as one story, like the other ways (the meeting of 28 December 2026): a villa
 * of your own; what Peaks2Shores brings to it; where it may stand, region by
 * region, Italy first; a day in it, from breakfast to the candles; who
 * looks after it; what lies around it; how it is found; the other ways; and
 * the closing band, over a villa at dusk.
 *
 * The page speaks of villas, never of houses (the same meeting). Kept from its
 * first version (23 Nov 2026) are the opening line, the introduction's second
 * sentence and the points that are the six features now; the introduction's
 * first sentence and the one that closes the page are the client's too, from
 * Private Travel. The other labels, headlines and sentences came with the
 * sections.
 *
 * Each photograph stands once, with `pos` keeping the subject in its frame:
 * in Italy the villas are traditional ones, on the islands white, modern or of
 * old stone, in the closing band modern. The introduction has a wide view, and
 * the last photographs of Sicily and Ibiza show the villa itself, from outside
 * (the user's note of 29 December 2026); the first two of these three are the
 * hotels' own, so the page's line of credits names them. A place is named only
 * where the photograph's own record names it.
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
      label: 'A villa of your own',
      title: 'The luxury of feeling at home.',
      body: [
        'We believe where you stay is an integral part of how you experience a destination.',
        'Villas with a strong sense of place, for families and friends: chosen for their setting and their character, and looked after so the time is entirely yours.',
        'No timetable: only the view, your own table and the people you came with.',
      ],
      photo: {
        src: '/images/villas/lake-maggiore-villa-aminta.jpg',
        alt: 'Villa e Palazzo Aminta on Lake Maggiore, palms and a sailing boat below, Isola Bella and the mountains beyond',
      },
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Stay privately. Live beautifully.',
      items: [
        {
          icon: 'bed',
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
      // The regions in the order the client gave them: Italy first, from its
      // lakes to Sicily, then the French Riviera, the islands and the Alps.
      kind: 'gallery',
      layout: 'rail',
      label: 'Extraordinary settings',
      title: 'The setting makes the stay.',
      body: [
        'Where a villa stands shapes every day you spend in it: the light in the morning, the walk to the water, the view at dinner.',
        'We begin in Italy, on its lakes, in its hills and along its southern coasts, and go on to the French Riviera, Mallorca and Ibiza, and the Alps.',
      ],
      items: [
        {
          photo: {
            src: '/images/villas/como-ossuccio-villa.jpg',
            alt: 'A pale villa with blue shutters at the edge of Lake Como, its garden wall rising from the water, wooded mountains behind',
          },
          more: [
            {
              src: '/images/villas/como-boathouse.jpg',
              alt: 'A stone boathouse on Lake Como under ivy and red autumn leaves, its iron gate at the water and cypresses behind',
            },
            {
              src: '/images/villas/como-wooden-boats.jpg',
              alt: 'Two wooden motorboats moored below pink flowers on Lake Como, a village and steep green slopes across the water',
            },
          ],
          kicker: 'Lake Como',
          title: 'Lakeside grandeur.',
          text: 'Villas at the water’s edge, terraced gardens and a boat from the jetty to Bellagio or Varenna.',
        },
        {
          photo: {
            src: '/images/villas/tuscany-castelfalfi-farmhouse.jpg',
            alt: 'A stone farmhouse with green shutters among cypresses and an umbrella pine, the Tuscan hills behind it',
          },
          more: [
            {
              src: '/images/villas/tuscany-pienza-pool.jpg',
              alt: 'A garden pool edged with dahlias and a terracotta urn, vineyards and fields rising behind it near Pienza',
            },
            {
              src: '/images/villas/umbria-assisi-window-pool.jpg',
              alt: 'A pool and a tall cypress in the Umbrian countryside, seen through an open window near Assisi',
            },
          ],
          kicker: 'Tuscany & Umbria',
          title: 'Stone villas among the vines.',
          text: 'Restored farmhouses on their own hilltops, with cypress-lined drives, long tables outdoors and wine villages all around.',
        },
        {
          photo: {
            src: '/images/villas/amalfi-positano-terrace.jpg',
            alt: 'A terracotta terrace with a painted table high above a beach and the turquoise sea in Positano',
          },
          more: [
            {
              src: '/images/villas/amalfi-positano-villa-terrace.jpg',
              alt: 'The terraces of a villa in Positano from above, with a shaded daybed, blue sun loungers and a round table beside the sea',
            },
            {
              src: '/images/am-h1.jpg',
              alt: 'A sunny tiled terrace with a painted table and chairs, Positano climbing the hillside behind it',
            },
          ],
          kicker: 'Amalfi Coast',
          title: 'Terraces above the sea.',
          text: 'Bright villas on the cliffs between Positano and Ravello, with tiled terraces, lemon trees and the sea far below.',
        },
        {
          photo: {
            src: '/images/villas/sicily-lemon-tree-pool.jpg',
            alt: 'Two sun loungers under a lemon tree heavy with fruit, beside a pool in Sicily',
          },
          more: [
            {
              src: '/images/villas/sicily-lemon-courtyard.jpg',
              alt: 'A courtyard with ocher walls in Sicily, a lemon tree full of fruit and a hanging chair in its shade',
            },
            {
              src: '/images/villas/sicily-villa-athena-temple.jpg',
              alt: 'Villa Athena near Agrigento, palms beside its front door and the Temple of Concordia on the ridge above its roof',
            },
          ],
          kicker: 'Sicily',
          title: 'Lemon groves and long summers.',
          text: 'Country estates and seaside villas with walled gardens and pools, near Baroque towns, vineyards and the slopes of Etna.',
        },
        {
          photo: {
            src: '/images/drive/france-riviera-seaside-villa.jpg',
            alt: 'A villa with a pool and a lawn on a headland of the French Riviera, waves breaking below',
            pos: '48% 50%',
          },
          more: [
            {
              src: '/images/villas/riviera-saint-paul-garden.jpg',
              alt: 'A garden with an olive tree, a lawn and a pool at Saint-Paul-de-Vence, the hills under a pink evening sky',
            },
          ],
          kicker: 'French Riviera',
          title: 'Elegance by the water.',
          text: 'Sea-facing villas on the headlands, quiet gardens in the hills above Nice, and the markets and marinas of the coast close by.',
        },
        {
          photo: {
            src: '/images/villas/mallorca-cliff-villa.jpg',
            alt: 'A modern villa of stone and glass above the cliffs of a rocky coast, the sea at its foot',
          },
          more: [
            {
              src: '/images/villas/mallorca-golden-hour-pool.jpg',
              alt: 'A villa’s pool and terrace at sunset, golden light over the fields and hills of Mallorca',
            },
            {
              src: '/images/ma-6.jpg',
              alt: 'A long stone-edged pool beside an old stone finca in Mallorca, a palm tree and wooded hills behind',
              pos: '18% 50%',
            },
          ],
          kicker: 'Mallorca',
          title: 'Mountains, coves and golden light.',
          text: 'Stone fincas in the hills of the Tramuntana and modern villas above quiet coves, with olive groves and fishing harbors between them.',
        },
        {
          photo: {
            src: '/images/villas/ibiza-white-villa-pool.jpg',
            alt: 'A white villa in Ibiza, sunbeds under a parasol beside its pool, palms on the terrace above',
          },
          more: [
            {
              src: '/images/villas/ibiza-white-courtyard.jpg',
              alt: 'A white gateway between two palms, mirrored in a raised pool with a stone edge in Ibiza',
            },
            {
              src: '/images/villas/ibiza-villa-pine-hill.jpg',
              alt: 'A white villa in Ibiza with arched green shutters beneath tall pines, in low golden sunlight',
            },
          ],
          kicker: 'Ibiza',
          title: 'White walls, still water.',
          text: 'Modern white villas away from the crowds, with shaded terraces, long pools and the sun going down over the sea.',
        },
        {
          photo: {
            src: '/images/villas/alps-courchevel-chalet.jpg',
            alt: 'A timber chalet in Courchevel, snow along its carved balconies, a gondola passing above the slopes',
          },
          more: [
            {
              src: '/images/villas/alps-chalet-interior.jpg',
              alt: 'The dining room of a modern timber chalet, a table laid beside the fireplace, tall windows to the trees',
            },
            {
              src: '/images/drive/switzerland-zermatt-chalets.jpg',
              alt: 'An old larch chalet in Zermatt, flower boxes under its windows',
              pos: '10% 50%',
            },
          ],
          kicker: 'Swiss & French Alps',
          title: 'Chalets for every season.',
          text: 'Timber chalets with open fires and wide mountain views, from Zermatt to Courchevel: snow at the door in winter, meadows and trails in summer.',
        },
      ],
      closing: 'A villa can be the whole journey, or a few quiet days at the end of one.',
      button: { label: 'Explore Our Destinations', href: '/destinations' },
    },
    {
      kind: 'gallery',
      layout: 'four',
      shape: 'square',
      even: true,
      tone: 'navy',
      label: 'A day at the villa',
      title: 'You set the hours.',
      body: [
        'Breakfast on the terrace, before anyone else is up. A long lunch in the shade of the olive trees. An afternoon that belongs to the pool, and candles on the table when the light goes.',
      ],
      // The four hours of the day, in the order the words name them.
      items: [
        {
          photo: {
            src: '/images/villas/day-coffee-terrace.jpg',
            alt: 'A moka pot, two cups and fresh rolls on a small terrace table above the water',
          },
        },
        {
          photo: {
            src: '/images/villas/day-lunch-olive-trees.jpg',
            alt: 'A long wooden table set out on the grass in the shade of old olive trees',
          },
        },
        {
          photo: {
            src: '/images/villas/day-afternoon-long-pool.jpg',
            alt: 'A swimmer leaning on the edge of a long pool, golden fields and blue hills beyond',
          },
        },
        {
          photo: {
            src: '/images/villas/day-evening-candle.jpg',
            alt: 'A candle, a glass of champagne and small ceramic bowls on a table outdoors in the evening',
          },
        },
      ],
    },
    {
      kind: 'split',
      label: 'Personalized service',
      title: 'Looked after, privately.',
      body: [
        'Service arranged around you, from a private chef to the help that keeps the villa running, so the days are yours to spend as you like.',
        'Tell us how you like to live, from the first coffee of the day to a dinner for the whole family, and the villa is made ready for it.',
      ],
      photos: [
        {
          src: '/images/drive/italy-sicily-limoncello-cook.jpg',
          alt: 'A cook’s hands pouring homemade limoncello from a jar into a wide pan',
        },
        {
          src: '/images/drive/italy-sicily-fresh-pasta-plate.jpg',
          alt: 'A plate of fresh pasta with zucchini, a last spoonful being added',
        },
      ],
    },
    {
      kind: 'split',
      flip: true,
      label: 'Beyond the gate',
      title: 'The region, at your door.',
      body: [
        'Days out planned around the villa: a guide for the old town, a tasting in the hills, a boat for the day, and tables in the village worth the walk.',
        'And on the days you would rather stay in, the villa is reason enough.',
      ],
      photos: [
        {
          src: '/images/drive/italy-ionian-sea-wooden-boat.jpg',
          alt: 'A small wooden boat on the calm blue Ionian Sea, seen from a stone terrace',
        },
        {
          src: '/images/drive/italy-taormina-piazza-ix-aprile.jpg',
          alt: 'Piazza IX Aprile in Taormina, the church of San Giuseppe and its bell tower above the checkered square',
          pos: '76% 50%',
        },
      ],
    },
    {
      kind: 'steps',
      tone: 'mist',
      label: 'Your villa, your way',
      title: 'The right villa, found together.',
      steps: [
        {
          icon: 'chat',
          title: 'Let’s Get to Know You',
          text: 'We begin with a conversation: who is traveling, when, and how you like to spend your days.',
        },
        {
          icon: 'key',
          title: 'Finding Your Villa',
          text: 'We suggest the villas that suit you best and settle every detail with you.',
        },
        {
          icon: 'sun',
          title: 'Make Yourself at Home',
          text: 'Arrive to a villa that is ready for you, and leave the rest to us.',
        },
      ],
      button: { label: 'Find a Villa', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you already have a place in mind or are simply dreaming of a villa by the water, we would love to hear from you.',
        'Share your inspiration with us, and together, we’ll create something truly extraordinary.',
      ],
      button: { label: 'Find a Villa', href: PRIVATE_TRAVEL_HREF },
      // The day of the page ends here: the sun is down, the lights are on.
      photo: {
        src: '/images/villas/sunset-modern-villa-pool.jpg',
        alt: 'A modern villa just after sunset, its windows lit, two loungers in a long pool that reaches out to the hills and the sea',
        pos: '72% 60%',
      },
    },
  ],
};
