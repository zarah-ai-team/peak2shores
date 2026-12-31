/**
 * Private Villas (/experiences/villas), built from the kit's sections and told
 * as one story, like the other ways (the meeting of 28 December 2026): a villa
 * of your own; what Peaks2Shores brings to it; where it may stand, region by
 * region, Italy first; a day in it, from breakfast to the candles; who
 * looks after it; what lies around it; how it is found; the other ways; and
 * the closing band, under a villa at dusk.
 *
 * The page speaks of villas, never of houses (the same meeting). Its opening
 * line is kept from the first version (23 Nov 2026). The introduction, the six
 * features, the words above the settings, the day, the two sections after it
 * and the three steps are worded as in the client's review of 30 December
 * 2026; the regions' titles and lines came with the sections.
 *
 * Each photograph stands once. The page opens on the balcony of a chalet in
 * the snow, a photograph for the season that may change with it; after it
 * the introduction and the regions show villas and the views around them,
 * their pools, terraces and rooms, never a hotel (the client's notes of
 * 30 December 2026).
 * The introduction has one wide photograph of a modern villa under its words.
 * The regions' photographs are wide too, in larger cards: a region opens with
 * a villa seen from outside and goes on to its pool, its terrace, its rooms
 * or the view around it (the Amalfi Coast opens on a terrace above the sea),
 * modern villas where the region has them. Two photographs to a region as a
 * rule, the best it has, rather than more. A place is named only where the photograph's own record
 * names it.
 */
import { VILLA_INQUIRY_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const villas: WayPage = {
  slug: 'villas',
  title: 'Private Villas',
  short: 'Handpicked villas, privacy, personal service.',
  line: 'Handpicked villas in extraordinary settings — where privacy, personalized service and unforgettable moments come together.',
  hero: {
    // A chalet in the French Alps on a winter evening, the client's choice
    // (his review of 30 December 2026). The homepage's card keeps its own
    // photograph (home.ts).
    src: '/images/drive/france-alps-chalet-balcony-snow-dusk.jpg',
    alt: 'The snow-covered balcony of a timber chalet in the French Alps at dusk, deck chairs and champagne on ice before its lit living room, a mountain across the valley',
    // Upright, the deck chairs and the fir between the mountain and the windows.
    pos: '45% 50%',
    label: HERO_LABEL,
    // Every "Find a Villa" button leads to the villa inquiry form.
    button: { label: 'Find a Villa', href: VILLA_INQUIRY_HREF },
    // The words at the top and the button at the foot, as on Safari and
    // Cruises: the balcony stays clear between them.
    place: 'top',
    shade: 'deep',
  },
  sections: [
    {
      kind: 'intro',
      label: 'A villa of your own',
      title: 'The luxury of feeling at home.',
      body: [
        'We believe where you stay is an integral part of how you experience a destination.',
        'Our handpicked villas are chosen for their exceptional settings, distinctive character and the freedom they offer families and friends to spend meaningful time together.',
        'No fixed schedules. Just beautiful surroundings, personalized service and the luxury of time entirely your own.',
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
          text: 'Handpicked villas and chalets in extraordinary settings.',
        },
        {
          icon: 'clock',
          title: 'The Luxury of Time',
          text: 'Beautiful surroundings and the freedom to enjoy them at your own pace.',
        },
        {
          icon: 'glass',
          title: 'Private Dining',
          text: 'Private chefs, local flavors and memorable in-villa dining experiences on request.',
        },
        {
          icon: 'handshake',
          title: 'Personalized Service',
          text: 'Thoughtful arrangements and personal assistance tailored to your stay.',
        },
        {
          icon: 'route',
          title: 'Seamless Arrivals',
          text: 'Private transfers and arrival arrangements, tailored to your needs.',
        },
        {
          icon: 'compass',
          title: 'Local Expertise',
          text: 'Trusted local specialists for authentic discoveries, private excursions and exceptional experiences.',
        },
      ],
    },
    {
      // The regions in the order the client gave them: Italy first, from its
      // lakes to Sicily, then the French Riviera, the islands and the Alps, and
      // across the Atlantic the Bahamas and the Caribbean.
      // Wide photographs in larger cards, two to the page (`large`).
      kind: 'gallery',
      layout: 'rail',
      shape: 'landscape',
      large: true,
      label: 'Extraordinary settings',
      title: 'The setting makes the stay.',
      body: [
        'Where a villa stands shapes every day you spend in it: the light in the morning, the walk to the water, the view at dinner.',
        'From Italy’s enchanting lakes, rolling countryside and Mediterranean shores to the French Riviera, the Balearic Islands and the majestic Alps — and across the Atlantic to the turquoise waters of the Bahamas and Caribbean — our villa collection celebrates extraordinary settings and the luxury of experiencing them entirely at your own pace.',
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
              src: '/images/villas/tuscany-villa-olive-groves-aerial.jpg',
              alt: 'A Tuscan villa and its farm buildings from the air, a formal garden before it, cypresses and olive groves all around',
            },
            {
              src: '/images/villas/tuscany-farmhouse-pool-evening.jpg',
              alt: 'A stone farmhouse with a vine-covered pergola, sun loungers on the lawn beside its pool, bare rolling hills in the evening light',
            },
          ],
          kicker: 'Tuscany & Umbria',
          title: 'Stone villas among the vines.',
          text: 'Restored farmhouses on their own hilltops, with cypress-lined drives, long tables outdoors and wine villages all around.',
        },
        {
          photo: {
            src: '/images/villas/amalfi-terrace-rattan-sea.jpg',
            alt: 'Rattan armchairs around a small table on a terrace in Positano, wisteria in flower beside them, the open sea beyond the railing',
          },
          more: [
            {
              src: '/images/villas/amalfi-terrace-railing-boats.jpg',
              alt: 'The white iron railing of a terrace and a tree in pink flower, small boats crossing the blue sea far below',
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
              src: '/images/villas/ibiza-es-vedra-sea.jpg',
              alt: 'The rock of Es Vedrà and its smaller neighbor off the coast of Ibiza, the sea turquoise below the cliffs',
            },
          ],
          kicker: 'Ibiza',
          title: 'White walls, still water.',
          text: 'Modern white villas away from the crowds, with shaded terraces, long pools and the sun going down over the sea.',
        },
        {
          photo: {
            src: '/images/villas/alps-modern-chalet-snow.jpg',
            alt: 'A modern chalet of timber and glass among snow-covered firs, its tall gable windows looking down the slope',
          },
          more: [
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
        {
          photo: {
            src: '/images/villas/caribbean-white-villa-palms.jpg',
            alt: 'A white villa with stepped roofs among palms on a sandy shore, its raised pool before the terraces, under a deep blue sky',
          },
          more: [
            {
              src: '/images/villas/caribbean-infinity-pool-ocean.jpg',
              alt: 'An infinity pool mirroring the clouds and running out to a turquoise sea, a white pavilion at one side and a palm at the other',
            },
          ],
          kicker: 'Bahamas & Caribbean',
          title: 'Turquoise water, island ease.',
          text: 'Hillside and beachfront villas among lush tropical gardens, with spectacular ocean views and the relaxed elegance of the islands.',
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
        'Breakfast on the terrace overlooking the water. A leisurely lunch beneath the olive trees. An afternoon by your private pool. An intimate dinner under the stars.',
        'Every day unfolds at your own pace, with the people who matter most.',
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
            src: '/images/villas/day-afternoon-pool-palms.jpg',
            alt: 'A villa’s long pool in the late afternoon, a row of tall coconut palms mirrored in the water',
          },
        },
        {
          photo: {
            src: '/images/villas/day-evening-table-candles.jpg',
            alt: 'A small table laid for dinner at dusk on a terrace above the coast: white flowers, candles and wine glasses',
          },
        },
      ],
    },
    {
      kind: 'split',
      label: 'Personalized service',
      title: 'Every detail, thoughtfully arranged.',
      body: [
        'From private chefs and personalized dining experiences to housekeeping, transfers and thoughtful arrangements for special occasions, we help tailor your villa stay around the way you love to travel.',
        'Every detail can be considered, leaving you free to simply enjoy your time together.',
      ],
      photos: [
        {
          src: '/images/villas/service-chef-plating.jpg',
          alt: 'A chef in a dark apron finishing a plate with tweezers on a wooden board',
        },
        {
          src: '/images/villas/service-table-garden-flowers.jpg',
          alt: 'A long table laid in a garden: blue-and-white plates on woven mats, linen napkins, lemons and low vases of flowers',
        },
      ],
    },
    {
      kind: 'split',
      flip: true,
      label: 'Beyond the villa',
      title: 'Discover what lies beyond.',
      body: [
        'Beyond the privacy of your villa, a world of extraordinary experiences awaits.',
        'From private boat excursions and exclusive vineyard visits to authentic culinary discoveries, cultural encounters and personalized explorations, our trusted local experts can bring your destination to life.',
        'Discover as much or as little as you wish. The choice is always yours.',
      ],
      photos: [
        {
          src: '/images/villas/beyond-boat-faraglioni.jpg',
          alt: 'The bow of a wooden motorboat heading for the Faraglioni rocks off Capri, white clouds over the blue sea',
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
          text: 'Tell us who is traveling, where you dream of going and how you envision your perfect villa escape.',
        },
        {
          icon: 'key',
          title: 'Finding Your Perfect Villa',
          text: 'Together with our trusted villa specialists, we identify exceptional properties and tailor the experience to your preferences.',
        },
        {
          icon: 'sun',
          title: 'Make Yourself at Home',
          text: 'Arrive, unwind and enjoy your private retreat, with personalized arrangements and local support as agreed.',
        },
      ],
      button: { label: 'Find a Villa', href: VILLA_INQUIRY_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you already have a place in mind or are simply dreaming of a villa by the water, we would love to hear from you.',
        'Share your inspiration with us, and together, we’ll create something truly extraordinary.',
      ],
      button: { label: 'Find a Villa', href: VILLA_INQUIRY_HREF },
      // The day of the page ends here: the sun is down, the lights are on.
      photo: {
        src: '/images/villas/sunset-modern-villa-pool.jpg',
        alt: 'A modern villa just after sunset, its windows lit, two loungers in a long pool that reaches out to the hills and the sea',
        pos: '72% 34%',
      },
    },
  ],
};
