/**
 * Private Villas (/experiences/villas), built from the kit's sections and told
 * as one story, like the other ways (the meeting of 28 December 2026): a villa
 * of your own; what Peaks2Shores brings to it; where it may stand, region by
 * region, Italy first; a day in it, from breakfast to the candles; who
 * looks after it; what lies around it; how it is found; the other ways; and
 * the closing band, under a villa at dusk.
 *
 * The page speaks of villas, never of houses (the same meeting). Kept from its
 * first version (23 Nov 2026) are the opening line, the introduction's second
 * sentence and the points that are the six features now; the introduction's
 * first sentence and the one that closes the page are the client's too, from
 * Private Travel. The other labels, headlines and sentences came with the
 * sections.
 *
 * Each photograph stands once. The page opens with the homepage card's
 * photograph, as every way does; after it the introduction and the regions
 * show villas only, their pools, terraces and rooms, never a hotel (the
 * client's note of 30 December 2026).
 * The introduction has one wide photograph of a modern villa under its words.
 * The regions' photographs are wide too, in larger cards: a region opens with
 * a villa seen from outside and goes on to its pool, its terrace or its rooms
 * (the Amalfi Coast opens on a terrace above the sea), modern villas where the
 * region has them. A place is named only where the photograph's own record
 * names it.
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
      // Wide, under the words: the villa is seen whole.
      wide: true,
      photo: {
        src: '/images/villas/modern-villa-pool-lawn.jpg',
        alt: 'A modern white villa on two floors, its living room and terraces open to a turquoise pool and a lawn',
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
      // Wide photographs in larger cards, two to the page (`large`).
      kind: 'gallery',
      layout: 'rail',
      shape: 'landscape',
      large: true,
      label: 'Extraordinary settings',
      title: 'The setting makes the stay.',
      body: [
        'Where a villa stands shapes every day you spend in it: the light in the morning, the walk to the water, the view at dinner.',
        'We begin in Italy, on its lakes, in its hills and along its southern coasts, and go on to the French Riviera, Mallorca and Ibiza, and the Alps.',
      ],
      items: [
        {
          photo: {
            src: '/images/villas/como-ossuccio-villa-lakefront.jpg',
            alt: 'A pale villa with blue shutters at the edge of Lake Como, clipped hedges above its stone wall on the water, wooded mountains behind',
          },
          more: [
            {
              src: '/images/villas/como-wooden-boats-village.jpg',
              alt: 'Two wooden motorboats moored on Lake Como, a village at the foot of the mountain across the water',
            },
          ],
          kicker: 'Lake Como',
          title: 'Lakeside grandeur.',
          text: 'Villas at the water’s edge, terraced gardens and a boat from the jetty to Bellagio or Varenna.',
        },
        {
          photo: {
            src: '/images/villas/villa-cypress-garden-pool.jpg',
            alt: 'A stone villa with green shutters among cypresses and umbrella pines, its pool and sun loungers on the lawn below, hills beyond',
          },
          more: [
            {
              src: '/images/villas/tuscany-farmhouse-pool-loungers.jpg',
              alt: 'A stone farmhouse with a vine-covered pergola, sun loungers on the lawn beside its pool, bare rolling hills in the evening light',
            },
            {
              src: '/images/villas/tuscany-villa-olive-groves-aerial.jpg',
              alt: 'A Tuscan villa and its farm buildings from the air, a formal garden before it, cypresses and olive groves all around',
            },
          ],
          kicker: 'Tuscany & Umbria',
          title: 'Stone villas among the vines.',
          text: 'Restored farmhouses on their own hilltops, with cypress-lined drives, long tables outdoors and wine villages all around.',
        },
        {
          photo: {
            src: '/images/villas/amalfi-positano-terrace-above-sea.jpg',
            alt: 'The terracotta terrace of a white villa in Positano, a painted table and white chairs high above the turquoise sea',
          },
          more: [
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
            src: '/images/villas/villa-pink-terraces-pine.jpg',
            alt: 'A rose-colored villa with tiled roofs and arched terraces above its garden, a pine bough against the blue sky',
          },
          more: [
            {
              src: '/images/villas/villa-pergola-table-garden.jpg',
              alt: 'A long table with a bowl of lemons in the shade of a vine-covered pergola, the garden and a strip of sea beyond',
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
          },
          more: [
            {
              src: '/images/villas/riviera-var-villa-pool.jpg',
              alt: 'A modern white villa in the south of France, its glass walls open to a pool and white daybeds, seen past a cactus',
            },
            {
              src: '/images/villas/riviera-cap-dail-villas-sea.jpg',
              alt: 'Villas with terracotta roofs among palms at Cap-d’Ail, a yacht on the blue sea beyond',
            },
          ],
          kicker: 'French Riviera',
          title: 'Elegance by the water.',
          text: 'Sea-facing villas on the headlands, quiet gardens in the hills above Nice, and the markets and marinas of the coast close by.',
        },
        {
          photo: {
            src: '/images/villas/mallorca-modern-villa-cliffs.jpg',
            alt: 'A modern villa of stone and glass among pines and palms above the ocher cliffs of Mallorca, the sea at its foot',
          },
          more: [
            {
              src: '/images/ma-6.jpg',
              alt: 'A long stone-edged pool beside an old stone finca in Mallorca, a palm tree and wooded hills behind',
            },
            {
              src: '/images/villas/mallorca-pool-above-sea.jpg',
              alt: 'A curved pool on a tiled terrace high above the deep blue sea in Mallorca, pines on the slope below',
            },
          ],
          kicker: 'Mallorca',
          title: 'Mountains, coves and golden light.',
          text: 'Stone fincas in the hills of the Tramuntana and modern villas above quiet coves, with olive groves and fishing harbors between them.',
        },
        {
          photo: {
            src: '/images/villas/ibiza-white-villa-gateway-pool.jpg',
            alt: 'A modern white villa in Ibiza, its gateway between palms mirrored in a raised pool on a white terrace',
          },
          more: [
            {
              src: '/images/villas/ibiza-white-villa-sofa-pool.jpg',
              alt: 'A long white sofa built into the wall beside the pool of a villa in Ibiza, mirrored in the still water',
            },
            {
              src: '/images/villas/ibiza-white-villa-loungers.jpg',
              alt: 'Two daybeds with rolled towels under a parasol against a white wall in Ibiza, the edge of the pool before them',
            },
          ],
          kicker: 'Ibiza',
          title: 'White walls, still water.',
          text: 'Modern white villas away from the crowds, with shaded terraces, long pools and the sun going down over the sea.',
        },
        {
          photo: {
            src: '/images/villas/alps-courchevel-chalet-gondola.jpg',
            alt: 'A timber chalet in Courchevel, snow along its carved balconies, a gondola passing above the slopes',
          },
          more: [
            {
              src: '/images/villas/alps-modern-chalet-snow.jpg',
              alt: 'A modern chalet of timber and glass among snow-covered firs, its tall gable windows looking down the slope',
            },
            {
              src: '/images/villas/alps-chalet-living-fireplace.jpg',
              alt: 'The living and dining room of a timber chalet, a table laid by tall windows to the trees, sofas beyond the fireplace',
            },
            {
              src: '/images/villas/alps-chalet-dining-panorama.jpg',
              alt: 'A kitchen and dining room in pale timber, wide windows along two walls open to meadows and snow-covered mountains',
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
        pos: '72% 34%',
      },
    },
  ],
};
