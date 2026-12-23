/* Marc’s travel books and letters, taken from the approved Journal concept (point C9, the
   client’s list of 21 December 2026). Bracketed placeholders in the concept are left out; a
   page type with nothing to show is left out. */
import type { JournalBook, JournalLetter } from './types';

export const journalBooks: JournalBook[] = [
  {
    slug: 'india',
    title: 'India',
    line: 'Jaipur, Rajasthan',
    cover: {
      src: '/images/journal/covers/india.jpg',
      alt: 'Illustrated cover: the pink front of Hawa Mahal above a pool of lotus flowers',
    },
    pages: [
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/india/01-jaipur-hill-fort.jpg',
          alt: 'The ramparts and domed towers of a hill fort above Jaipur, green hills under a stormy sky',
        },
        place: 'Jaipur · Rajasthan',
        headline: 'The forts on the hills.',
        at: 'bottom',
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
        kind: 'postcard',
        bg: {
          src: '/images/journal/india/03-hawa-mahal-windows.jpg',
          alt: 'Looking up at the latticed windows of Hawa Mahal, opposite the rooftop where Marc learned the puppets',
        },
        marc: {
          src: '/images/journal/india/03-marc-puppet-rooftop.jpg',
          alt: 'Marc in a red turban working a Rajasthani string puppet on a Jaipur rooftop, the puppeteer and a drummer beside him',
        },
        stamp: {
          src: '/images/journal/india/03-stamp-jaipur.jpg',
          alt: '',
        },
        place: 'Jaipur, March 2026',
        credit: 'Background: Adityaoberai, Wikimedia Commons, CC BY 4.0',
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/journal/india/04-amber-fort-maota-lake.jpg',
          alt: 'Amber Fort and its palace walls above Maota Lake, fishermen in the shallows',
        },
        place: 'Jaipur',
        stamp: {
          src: '/images/journal/india/03-stamp-jaipur.jpg',
          alt: '',
        },
        credit: 'Background: Arian Zwegers, Wikimedia Commons, CC BY 2.0',
      },
      {
        kind: 'film',
        poster: {
          src: '/images/journal/india/05-marc-puppet-film.jpg',
          alt: 'Marc works a puppet bride on strings on a rooftop in Jaipur, a paisley tent behind',
        },
        video: '/video/journal/india-jaipur-puppet.mp4',
        videoLabel: 'Film: Marc dancing a string puppet on a rooftop in Jaipur',
        label: 'Film · Jaipur',
        title: 'Marc learns the puppet dance.',
        portrait: true,
        backdrop: {
          src: '/images/journal/india/05-film-backdrop-blurred.jpg',
          alt: '',
        },
        credit: 'Film © Peaks2Shores',
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/india/06-johri-dining-room.jpg',
          alt: 'The Johri dining room: pink walls, two painted heron murals and a striped staircase between white-clothed tables',
        },
        name: 'The Johri',
        where: 'Vegetarian Rajasthani cooking in the 19th-century Lal Haveli, Johri Bazaar, Jaipur',
        rows: [
          {
            label: 'Why we go',
            text: 'Vegetarian Rajasthani cooking in a restored haveli, right in Johri Bazaar',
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
        },
        grid: [
          {
            src: '/images/journal/india/06-johri-staircase.jpg',
            alt: 'The dining room and its staircase',
          },
          {
            src: '/images/journal/india/06-johri-heron-mural.jpg',
            alt: 'A painted heron mural',
          },
          {
            src: '/images/journal/india/06-johri-dishes.jpg',
            alt: 'Dishes on the table',
          },
          {
            src: '/images/journal/india/06-johri-kachori.jpg',
            alt: 'A plate of stuffed kachori',
          },
          {
            src: '/images/journal/india/06-johri-table-by-mural.jpg',
            alt: 'A table under the heron mural',
          },
          {
            src: '/images/journal/india/06-johri-bar.jpg',
            alt: 'The bar',
          },
          {
            src: '/images/journal/india/06-johri-lanterns.jpg',
            alt: 'Lanterns in the courtyard',
          },
          {
            src: '/images/journal/india/06-johri-tiled-floor.jpg',
            alt: 'Tables on the tiled floor',
          },
          {
            src: '/images/journal/india/06-johri-table-lamp.jpg',
            alt: 'A table lamp at dinner',
          },
        ],
        kindLine: 'Restaurant · Johri Bazaar, Jaipur',
        credit: 'Photos © The Johri',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/india/07-hawa-mahal-front.jpg',
          alt: 'The full pink front of Hawa Mahal with its hundreds of small latticed windows',
        },
        place: 'Hawa Mahal · Jaipur',
        text: 'Hawa Mahal has 953 small windows. They let the royal women watch the street below without being seen.',
        credit: 'Photo: Dudva, Wikimedia Commons, CC0',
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
              src: '/images/journal/india/08-marc-puppet-show.jpg',
              alt: 'Marc in a red turban dancing a puppet beside the puppeteer and drummer',
            },
            title: 'The puppet show',
            where: 'Jaipur, India',
            date: 'March 2026',
          },
          {
            img: {
              src: '/images/journal/india/08-amber-fort-elephant.jpg',
              alt: 'A painted elephant walks through the great gate of Amber Fort',
            },
            title: 'Through the gate at Amber',
            where: 'Amber Fort, Jaipur',
          },
          {
            img: {
              src: '/images/journal/india/08-rajasthani-musician.jpg',
              alt: 'A Rajasthani musician in a bright turban plays a bowed folk instrument',
            },
            title: 'A song by the old doors',
            where: 'Rajasthan, India',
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
      },
    ],
  },
  {
    slug: 'italy',
    title: 'Italy',
    line: 'Venice, Lake Garda and Emilia-Romagna',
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
        headline: 'The Grand Canal.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/drive/italy-sirmione-lake-garda-aerial.jpg',
          alt: 'Sirmione’s castle and harbor on a narrow peninsula in Lake Garda',
          pos: '49% 50%',
        },
        place: 'Sirmione · Lake Garda',
        headline: 'A castle on the lake.',
        at: 'top',
      },
      {
        kind: 'postcard',
        bg: {
          src: '/images/journal/italy/03-valpolicella-vineyards.jpg',
          alt: 'Vineyards and cypress trees around a villa estate in the Valpolicella hills',
        },
        marc: {
          src: '/images/journal/italy/03-marc-fiat-500.jpg',
          alt: 'Marc at the wheel of a red Fiat 500 in the Italian hills',
        },
        stamp: {
          src: '/images/home/jr-italy-verona-arena.jpg',
          alt: '',
          pos: '80% 50%',
        },
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/home/jr-italy-verona-arena.jpg',
          alt: 'The arches of Verona’s Roman Arena on Piazza Bra at dusk',
        },
        place: 'Verona',
        stamp: {
          src: '/images/home/jr-italy-verona-arena.jpg',
          alt: '',
          pos: '72% 50%',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/italy/06-ferrari-showroom.jpg',
          alt: 'A red Ferrari in a dim showroom in Maranello',
        },
        name: 'Cavallino',
        where: 'Enzo Ferrari’s old works canteen, now cooking by Massimo Bottura’s team, Maranello',
        rows: [
          {
            label: 'Why we go',
            text: 'Lunch on our Motor Valley day, across the road from the Ferrari factory',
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
          alt: 'The Ferrari works gate in Maranello, across the road from Cavallino',
        },
        grid: [
          {
            src: '/images/journal/italy/06-tortellini-fresh.jpg',
            alt: 'Fresh tortellini',
          },
          {
            src: '/images/journal/italy/06-tortellini-parmigiano.jpg',
            alt: 'Tortellini with Parmigiano',
          },
          {
            src: '/images/journal/italy/06-ferrari-prancing-horse.jpg',
            alt: 'The prancing horse at the Ferrari gate',
          },
          {
            src: '/images/drive/italy-parmigiano-reggiano-wheel-tapping.jpg',
            alt: 'A wheel of Parmigiano',
            pos: '80% 50%',
          },
          {
            src: '/images/journal/italy/06-tortellini-tomato.jpg',
            alt: 'Tortellini in a tomato sauce',
          },
          {
            src: '/images/home/italian-experience.jpg',
            alt: 'Parma ham',
          },
          {
            src: '/images/journal/italy/06-ferrari-maranello.jpg',
            alt: 'A red Ferrari in Maranello',
          },
          {
            src: '/images/journal/italy/06-handmade-pasta.jpg',
            alt: 'Hand-made pasta',
          },
          {
            src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
            alt: 'A Ferrari on the road',
          },
        ],
        kindLine: 'Restaurant · Maranello, Emilia-Romagna',
        credit: 'Parmigiano photo © Parmigiano Reggiano Consortium',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/italy/07-bologna-porticoes-night.jpg',
          alt: 'The lit arcades of a Bologna street at night',
        },
        place: 'Bologna · Emilia-Romagna',
        text: 'Bologna’s porticoes run for 62 km. In 2021 UNESCO added them to the World Heritage List.',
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
            title: 'A Fiat 500 in the hills',
            where: 'Italy',
          },
          {
            img: {
              src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
              alt: 'A red Ferrari convertible on a sunlit street',
            },
            title: 'The red Ferrari',
            where: 'Emilia-Romagna, Italy',
          },
          {
            img: {
              src: '/images/drive/italy-parmigiano-reggiano-wheel-tapping.jpg',
              alt: 'A cheesemaker tapping a wheel of Parmigiano in the aging room',
              pos: '61% 50%',
            },
            title: 'A wheel of Parmigiano',
            where: 'Parma, Italy',
          },
          {
            img: {
              src: '/images/journal/italy/08-gondola-workshop.jpg',
              alt: 'A craftsman shaping a wooden gondola',
            },
            title: 'Where gondolas are made',
            where: 'Venice, Italy',
          },
        ],
        credit: 'Parmigiano photo © Parmigiano Reggiano Consortium',
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
    slug: 'adriatic',
    title: 'The Adriatic',
    line: 'Hvar, Split, Rovinj and Dubrovnik',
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
        headline: 'The Pakleni Islands.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/drive/croatia-split-old-town-aerial.jpg',
          alt: 'Split’s cathedral bell tower rising over the old town and the harbor',
          pos: '16% 50%',
        },
        place: 'Split · Croatia',
        headline: 'A palace by the sea.',
        at: 'top',
      },
      {
        kind: 'postcard',
        bg: {
          src: '/images/home/hotel-grand-park-rovinj-aerial.jpg',
          alt: 'Rovinj old town and the bell tower of St Euphemia on its peninsula',
          pos: '0% 50%',
          zoom: 1.61,
          origin: '31% 50%',
        },
        stamp: {
          src: '/images/journal/adriatic/03-stamp-dubrovnik.jpg',
          alt: '',
        },
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/journal/adriatic/04-krka-waterfalls.jpg',
          alt: 'The cascading waterfalls of Krka National Park from above',
        },
        place: 'Krka',
        stamp: {
          src: '/images/journal/adriatic/03-stamp-dubrovnik.jpg',
          alt: '',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
          alt: 'Terrace tables at Panorama Restaurant, Dubrovnik old town and the sea far below',
        },
        name: 'Panorama Restaurant & Bar',
        where: 'On top of Mount Srđ, looking down on the old town of Dubrovnik',
        rows: [
          {
            label: 'Why we go',
            text: 'The whole old town and its walls below, a cable-car ride up',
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
            text: 'Out on the terrace, facing the old town',
          },
        ],
        side: {
          src: '/images/journeys/jy-dubrovnik-mount-srd.jpg',
          alt: 'The terrace on Mount Srđ looking down on Dubrovnik',
          pos: '70% 50%',
        },
        grid: [
          {
            src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
            alt: 'Tables on the terrace',
            pos: '7% 50%',
          },
          {
            src: '/images/journeys/jy-dubrovnik-mount-srd.jpg',
            alt: 'The old town below',
            pos: '100% 50%',
          },
          {
            src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
            alt: 'Flowers along the rail',
            pos: '61% 50%',
          },
          {
            src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
            alt: 'Umbrellas on the terrace',
            pos: '6% 50%',
          },
          {
            src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
            alt: 'Dubrovnik from Mount Srđ',
            pos: '93% 50%',
          },
          {
            src: '/images/journal/adriatic/06-dubrovnik-city-walls.jpg',
            alt: 'The city walls',
          },
          {
            src: '/images/hotels/excelsior-dubrovnik/11-hotel-from-the-air.jpg',
            alt: 'The coast at sunset',
            pos: '10% 50%',
          },
          {
            src: '/images/drive/croatia-dubrovnik-panorama-restaurant.jpg',
            alt: 'Lunch in the shade',
            pos: '0% 50%',
          },
          {
            src: '/images/journal/adriatic/06-dubrovnik-harbor.jpg',
            alt: 'The harbor',
          },
        ],
        kindLine: 'Restaurant · Mount Srđ, Dubrovnik',
        credit: 'Photos © Nautika d.o.o, Panorama Restaurant & Bar, and Adriatic Luxury Hotels',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/adriatic/07-dubrovnik-walls-bokar.jpg',
          alt: 'Dubrovnik’s old town walls and Bokar Fortress above the sea',
        },
        place: 'Dubrovnik · Croatia',
        text: 'Dubrovnik’s city walls run unbroken for about 1,940 meters around the old town and rise up to 25 meters high.',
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
            title: 'Out on the boat',
            where: 'Dubrovnik coast, Croatia',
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
              src: '/images/journal/adriatic/08-venice-grand-canal.jpg',
              alt: 'Venice’s Grand Canal with the Salute dome',
            },
            title: 'Where the journey starts',
            where: 'Venice, Italy',
          },
        ],
        credit: 'Rovinj terrace photo © Maistra Hospitality Group',
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
    slug: 'switzerland',
    title: 'Switzerland',
    line: 'Lucerne, Grindelwald and Zermatt',
    cover: {
      src: '/images/journal/covers/switzerland.jpg',
      alt: 'Illustrated cover: the Matterhorn above a green meadow with a red mountain train',
    },
    pages: [
      {
        kind: 'scenic',
        img: {
          src: '/images/journeys/jy-grindelwald-train.jpg',
          alt: 'A red mountain train climbs a flower meadow below the snowy Jungfrau massif near Grindelwald, Switzerland',
          pos: '53% 50%',
        },
        place: 'Grindelwald · Bernese Oberland',
        headline: 'The train to the top.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/switzerland/02-burgenstock-above-the-clouds.jpg',
          alt: 'Autumn forest on the Hammetschwand ridge above a sea of cloud over Lake Lucerne at sunrise',
        },
        place: 'Bürgenstock · Lake Lucerne',
        headline: 'Above the clouds.',
        at: 'top',
        credit: 'Photo © Bürgenstock Hotels AG',
      },
      {
        kind: 'postcard',
        bg: {
          src: '/images/story-hero.jpg',
          alt: 'The trail to Bachalpsee above Grindelwald, snowy peaks and a green alpine lake',
        },
        marc: {
          src: '/images/journal/switzerland/03-marc-first-cliff-walk.jpg',
          alt: 'Marc Haeni on the First Cliff Walk above Grindelwald, snowy peaks behind him',
          pos: '60% 45%',
        },
        stamp: {
          src: '/images/journeys/jy-grindelwald-train.jpg',
          alt: '',
        },
        place: 'Grindelwald',
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/journal/switzerland/04-burgenstock-autumn-rigi.jpg',
          alt: 'Bürgenstock above Lake Lucerne in autumn, Mount Rigi across the water',
        },
        place: 'Lucerne',
        photo: {
          src: '/images/journal/switzerland/04-marc-guests-lucerne-bridge.jpg',
          alt: 'Marc with Peaks2Shores guests on a bridge in Lucerne, the Chapel Bridge tower behind',
        },
        stamp: {
          src: '/images/journal/switzerland/02-burgenstock-above-the-clouds.jpg',
          alt: '',
        },
        credit: 'Background photo © Bürgenstock Hotels AG',
      },
      {
        kind: 'film',
        poster: {
          src: '/images/journal/switzerland/05-eiger-express-station.jpg',
          alt: 'The Eiger Express gondola station in Grindelwald, snowy peaks behind',
        },
        video: '/video/journal/switzerland-eiger-express.mp4',
        videoLabel: 'Film: the Eiger Express from Grindelwald up toward Jungfraujoch',
        label: 'Film · Grindelwald to Jungfraujoch',
        title: 'Up to the top of Europe.',
        credit: 'Film © Jungfrau Railways',
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/switzerland/06-spices-dining-room.jpg',
          alt: 'Spices Kitchen dining room at dusk, tables by tall windows over Lake Lucerne',
        },
        name: 'Spices Kitchen & Terrace',
        where: 'Bürgenstock Resort, above Lake Lucerne',
        side: {
          src: '/images/journal/switzerland/06-spices-terrace-fire-bowl.jpg',
          alt: 'The Spices terrace with a fire bowl at sunset, Lake Lucerne below',
        },
        grid: [
          {
            src: '/images/journal/switzerland/06-spices-window-tables.jpg',
            alt: 'Tables by the window at dusk',
          },
          {
            src: '/images/journal/switzerland/06-spices-ring-lights.jpg',
            alt: 'Ring lights over the dining room',
          },
          {
            src: '/images/journal/switzerland/06-spices-table-set.jpg',
            alt: 'A table set for dinner',
          },
          {
            src: '/images/journal/switzerland/06-spices-glass-dining-room.jpg',
            alt: 'The glass dining room over the valley',
          },
          {
            src: '/images/journal/switzerland/06-spices-sunset-hills.jpg',
            alt: 'Sunset over the hills',
          },
          {
            src: '/images/journal/switzerland/06-spices-fire-bowl.jpg',
            alt: 'The fire bowl on the terrace',
          },
          {
            src: '/images/journal/switzerland/06-spices-lake-sunset.jpg',
            alt: 'Sunset over Lake Lucerne from the terrace',
          },
          {
            src: '/images/journal/switzerland/06-spices-lake-view.jpg',
            alt: 'The dining room with a lake view',
          },
          {
            src: '/images/journal/switzerland/06-spices-terrace-seating.jpg',
            alt: 'Terrace seating by the lake',
          },
        ],
        kindLine: 'Restaurant · Bürgenstock, Lake Lucerne',
        credit: 'Photos © Bürgenstock Hotels AG',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/drive/switzerland-guests-jungfraujoch.jpg',
          alt: 'Marc and two travelers in the snow at Jungfraujoch beside a Swiss flag, the Jungfrau peak behind',
          pos: '50% 42%',
        },
        place: 'Jungfraujoch',
        text: 'Jungfraujoch has the highest railway station in Europe, 3,454 meters (11,332 feet) above the sea.',
      },
      {
        kind: 'moments',
        bg: {
          src: '/images/journal/switzerland/02-burgenstock-above-the-clouds.jpg',
          alt: '',
          blur: true,
        },
        cards: [
          {
            img: {
              src: '/images/drive/switzerland-zermatt-guests-matterhorn-flag.jpg',
              alt: 'Marc with a traveler on a terrace in Zermatt, the Matterhorn behind',
              pos: '50% 35%',
            },
            title: 'Beneath the Matterhorn',
            where: 'Zermatt, Switzerland',
          },
          {
            img: {
              src: '/images/drive/switzerland-guests-matterhorn-selfie.jpg',
              alt: 'Marc and three travelers smiling in the sun above Zermatt',
              pos: '55% 50%',
            },
            title: 'Friends, high up',
            where: 'Zermatt, Switzerland',
          },
          {
            img: {
              src: '/images/marc-eiger.jpg',
              alt: 'Marc in the Eiger Express lounge in Grindelwald, a gondola outside the window',
              pos: '60% 50%',
            },
            title: 'The Eiger Express lounge',
            where: 'Grindelwald, Switzerland',
          },
          {
            img: {
              src: '/images/journal/switzerland/04-marc-guests-lucerne-bridge.jpg',
              alt: 'Marc with travelers by the river in Lucerne',
            },
            title: 'By the Chapel Bridge',
            where: 'Lucerne, Switzerland',
          },
        ],
        credit: 'Background photo © Bürgenstock Hotels AG',
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
    slug: 'southern-africa',
    title: 'Southern Africa',
    line: 'Cape Town to Victoria Falls',
    cover: {
      src: '/images/journal/covers/southern-africa.jpg',
      alt: 'Illustrated cover: a giraffe and an acacia tree on golden grass, Table Mountain behind',
    },
    pages: [
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/southern-africa/01-table-mountain-twelve-apostles.jpg',
          alt: 'Table Mountain and the Twelve Apostles above Cape Town and the sea',
        },
        place: 'Cape Town · South Africa',
        headline: 'Table Mountain.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/home/hotel-palm-river-victoria-falls.jpg',
          alt: 'Victoria Falls and the Zambezi gorge from the air',
        },
        place: 'Victoria Falls · Zimbabwe',
        headline: 'The smoke that thunders.',
        at: 'top',
      },
      {
        kind: 'postcard',
        bg: {
          src: '/images/drive/south-africa-lions-head-table-mountain.jpg',
          alt: 'Lion’s Head and Cape Town from above, the Atlantic beyond',
          pos: '50% 66%',
          zoom: 1.14,
        },
        marc: {
          src: '/images/journal/southern-africa/03-marc-boat-cape-coast.jpg',
          alt: 'Marc on a boat off the Cape coast',
        },
        stamp: {
          src: '/images/drive/south-africa-boulders-beach-penguins.jpg',
          alt: '',
          pos: '51% 50%',
        },
        place: 'Cape Town',
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
          alt: 'A sunset cruise boat on the Zambezi River',
          pos: '50% 51%',
        },
        place: 'Zambezi',
        photo: {
          src: '/images/journal/southern-africa/04-marc-guests-zambezi-boat.jpg',
          alt: 'Marc and Peaks2Shores guests together on a Zambezi boat',
        },
        stamp: {
          src: '/images/drive/south-africa-boulders-beach-penguins.jpg',
          alt: '',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/southern-africa/06-boma-dancers.jpg',
          alt: 'Dancers leaping during the evening drum show at The Boma',
        },
        name: 'The Boma',
        where: 'Dinner and drum show at Victoria Falls, Zimbabwe',
        rows: [
          {
            label: 'Why we go',
            text: 'Our farewell night at Victoria Falls, with drums, dancing and dinner under the thatch',
          },
          {
            label: 'Marc orders',
            text: 'Game from the grill',
          },
          {
            label: 'Best time',
            text: 'Our last night',
          },
          {
            label: 'The table',
            text: 'Close to the drummers',
          },
        ],
        side: {
          src: '/images/journal/southern-africa/06-boma-thatched-roof.jpg',
          alt: 'Boma dancers performing under the thatched roof',
        },
        grid: [
          {
            src: '/images/journal/southern-africa/06-boma-dancer-leap.jpg',
            alt: 'A dancer mid-leap',
          },
          {
            src: '/images/journal/southern-africa/06-boma-drummers.jpg',
            alt: 'Drummers and dancers',
          },
          {
            src: '/images/journal/southern-africa/06-boma-night.jpg',
            alt: 'The Boma at night',
          },
          {
            src: '/images/journal/southern-africa/06-boma-costumes.jpg',
            alt: 'Dancers in costume',
          },
          {
            src: '/images/journal/southern-africa/06-boma-group-with-dancers.jpg',
            alt: 'Our group with the dancers',
          },
          {
            src: '/images/journal/southern-africa/06-boma-drinks.jpg',
            alt: 'Drinks before dinner',
          },
          {
            src: '/images/journal/southern-africa/06-boma-garden.jpg',
            alt: 'Dancers in the garden',
          },
          {
            src: '/images/journal/southern-africa/06-boma-thatch.jpg',
            alt: 'The thatched roof',
          },
          {
            src: '/images/journal/southern-africa/06-boma-firelight.jpg',
            alt: 'Firelight and spears',
          },
        ],
        kindLine: 'Restaurant · Victoria Falls, Zimbabwe',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/southern-africa/07-marc-guests-ponchos-falls.jpg',
          alt: 'Marc and Peaks2Shores guests in rain ponchos at Victoria Falls',
        },
        place: 'Victoria Falls · Zimbabwe',
        text: 'Victoria Falls is 1,708 meters wide and 108 meters high, the largest sheet of falling water in the world.',
      },
      {
        kind: 'moments',
        bg: {
          src: '/images/journal/southern-africa/08-moments-backdrop-blurred.jpg',
          alt: '',
        },
        cards: [
          {
            img: {
              src: '/images/drive/south-africa-guests-cape-of-good-hope.jpg',
              alt: 'Marc and the group cheering at the Cape of Good Hope sign',
            },
            title: 'At the Cape of Good Hope',
            where: 'Cape Point, South Africa',
          },
          {
            img: {
              src: '/images/journal/southern-africa/08-marc-guests-chobe-game-drive.jpg',
              alt: 'Marc and guests smiling on a game drive vehicle in Chobe',
            },
            title: 'Out on a game drive',
            where: 'Chobe, Botswana',
          },
          {
            img: {
              src: '/images/journal/southern-africa/08-qwabi-sundowners.jpg',
              alt: 'The group at sunset beside the game drive vehicle at Qwabi',
            },
            title: 'Sundowners in the bush',
            where: 'Qwabi, South Africa',
          },
          {
            img: {
              src: '/images/journal/southern-africa/08-marc-guests-victoria-falls-edge.jpg',
              alt: 'Marc and two guests at the edge of Victoria Falls',
            },
            title: 'At the edge of the falls',
            where: 'Victoria Falls, Zimbabwe',
          },
        ],
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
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
        place: 'The Great Wall · Beijing',
        headline: 'Along the wall.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/drive/china-yangtze-gorge-green-river-boats.jpg',
          alt: 'A cruise boat on the green river between the cliffs of the Three Gorges',
        },
        place: 'The Yangtze · Three Gorges',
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
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/drive/china-shanghai-lujiazui-skyline-dusk.jpg',
          alt: 'The Pudong skyline in Shanghai at dusk',
        },
        place: 'Shanghai',
        stamp: {
          src: '/images/drive/china-beijing-temple-of-heaven.jpg',
          alt: '',
          pos: '86% 50%',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/china/06-kathleens-dining-room.jpg',
          alt: 'The dining room at dusk, its windows on the Huangpu River',
        },
        name: 'Kathleen’s Waitan',
        where: 'Our rooftop farewell dinner, facing the Pudong skyline across the Huangpu',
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
          src: '/images/drive/china-shanghai-rooftop-terrace-dinner.jpg',
          alt: 'The rooftop terrace at night with Shanghai Tower and the Pudong skyline',
          pos: '100% 50%',
        },
        grid: [
          {
            src: '/images/drive/china-shanghai-rooftop-terrace-dinner.jpg',
            alt: 'Tables set on the roof terrace',
            pos: '0% 50%',
            zoom: 2.63,
            origin: '35% 50%',
          },
          {
            src: '/images/drive/china-shanghai-rooftop-terrace-dinner.jpg',
            alt: 'Shanghai Tower lit up across the river',
            pos: '100% 50%',
            zoom: 3.13,
            origin: '81% 50%',
          },
          {
            src: '/images/journal/china/06-kathleens-portrait.jpg',
            alt: 'The portrait on the dining-room wall',
          },
          {
            src: '/images/journal/china/06-huangpu-boats-night.jpg',
            alt: 'Boats on the Huangpu at night',
          },
          {
            src: '/images/journal/china/06-kathleens-white-roses.jpg',
            alt: 'White roses on a long table',
          },
          {
            src: '/images/journal/china/06-kathleens-copper-lamps.jpg',
            alt: 'Copper lamps over the tables',
          },
          {
            src: '/images/journal/china/06-oriental-pearl-tower.jpg',
            alt: 'The Oriental Pearl Tower from the roof',
          },
          {
            src: '/images/journal/china/06-kathleens-bar.jpg',
            alt: 'The bar at the back of the room',
          },
          {
            src: '/images/journal/china/06-huangpu-from-window.jpg',
            alt: 'The river from the window',
          },
        ],
        kindLine: 'Rooftop restaurant · South Bund, Shanghai',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/china/07-terracotta-warriors.jpg',
          alt: 'Ranks of life-sized Terracotta Warriors in their pit near Xi’an',
        },
        place: 'Xi’an · Shaanxi',
        text: 'In March 1974, farmers digging a well near Xi’an found the first of the Terracotta Warriors. No two faces are alike.',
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
            title: 'The Tang Dynasty show',
            where: 'Xi’an, China',
          },
          {
            img: {
              src: '/images/journal/china/08-yangtze-cruise-ship.jpg',
              alt: 'A Yangtze river cruise ship reflected in still water',
            },
            title: 'Cruising the Yangtze',
            where: 'Yangtze River, China',
          },
        ],
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
    slug: 'puerto-rico',
    title: 'Puerto Rico',
    line: 'San Juan and El Yunque',
    cover: {
      src: '/images/journal/covers/puerto-rico.jpg',
      alt: 'Illustrated cover: a blue cobblestone street of colorful houses and palms in Old San Juan',
    },
    pages: [
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/puerto-rico/01-el-morro.jpg',
          alt: 'Castillo San Felipe del Morro on its headland above the Atlantic, the old cemetery below',
        },
        place: 'El Morro · Old San Juan',
        headline: 'The fort above the sea.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/puerto-rico/02-rincon-lighthouse.jpg',
          alt: 'The Rincón lighthouse on a green point above a beach on the west coast',
        },
        place: 'Rincón · West coast',
        headline: 'The lighthouse on the point.',
        at: 'top',
      },
      {
        kind: 'postcard',
        bg: {
          src: '/images/journal/puerto-rico/03-old-san-juan-cobblestones.jpg',
          alt: 'The blue cobblestones of a narrow street in Old San Juan',
        },
        stamp: {
          src: '/images/journal/puerto-rico/03-stamp-san-juan.jpg',
          alt: '',
        },
        place: 'San Juan',
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/journal/puerto-rico/04-san-juan-beach-sunrise.jpg',
          alt: 'Palm trees against the sunrise on a San Juan beach',
        },
        place: 'San Juan',
        stamp: {
          src: '/images/journal/puerto-rico/03-stamp-san-juan.jpg',
          alt: '',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/puerto-rico/06-marmalade-dishes.jpg',
          alt: 'Plated dishes and wine on a restaurant table',
        },
        name: 'Marmalade',
        where: 'Chef Peter Schintler’s tasting menus on Calle Fortaleza, Old San Juan',
        rows: [
          {
            label: 'Why we go',
            text: 'A tasting menu in the heart of Old San Juan',
          },
          {
            label: 'Marc orders',
            text: 'The tasting menu, starting with the white bean soup',
          },
          {
            label: 'Best time',
            text: 'Dinner, after a walk through the old town',
          },
          {
            label: 'The table',
            text: 'The main dining room',
          },
        ],
        side: {
          src: '/images/journal/puerto-rico/06-old-san-juan-balconies.jpg',
          alt: 'A colonial building with balconies in Old San Juan',
        },
        grid: [
          {
            src: '/images/journal/puerto-rico/06-marmalade-first-course.jpg',
            alt: 'A small first course',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-seafood.jpg',
            alt: 'A plated seafood course',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-fish.jpg',
            alt: 'A fish course',
          },
          {
            src: '/images/journal/puerto-rico/06-old-san-juan-blue-cobblestones.jpg',
            alt: 'The blue cobblestones outside',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-shrimp.jpg',
            alt: 'Shrimp with vegetables',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-dessert.jpg',
            alt: 'A dessert course',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-main.jpg',
            alt: 'A main course',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-served.jpg',
            alt: 'A course served by hand',
          },
          {
            src: '/images/journal/puerto-rico/06-marmalade-finished-at-table.jpg',
            alt: 'A course being finished at the table',
          },
        ],
        kindLine: 'Restaurant & wine bar · Old San Juan',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/puerto-rico/07-el-yunque-rainforest.jpg',
          alt: 'Green mountains of El Yunque rainforest under low cloud',
        },
        place: 'El Yunque · Puerto Rico',
        text: 'El Yunque is the only tropical rainforest in the US National Forest System.',
      },
      {
        kind: 'moments',
        bg: {
          src: '/images/journal/puerto-rico/08-moments-backdrop-blurred.jpg',
          alt: '',
        },
        cards: [
          {
            img: {
              src: '/images/journal/puerto-rico/08-vejigante-parade.jpg',
              alt: 'A vejigante in a horned mask and red, white and blue costume dancing in a street parade',
            },
            title: 'The vejigantes',
            where: 'Puerto Rico',
          },
          {
            img: {
              src: '/images/journal/puerto-rico/08-yokahu-tower.jpg',
              alt: 'Yokahú Tower, a stone lookout tower among palms in El Yunque',
            },
            title: 'Up Yokahú Tower',
            where: 'El Yunque, Puerto Rico',
          },
          {
            img: {
              src: '/images/journal/puerto-rico/08-el-yunque-waterfall.jpg',
              alt: 'A waterfall over mossy rocks in the rainforest',
            },
            title: 'A waterfall in the rainforest',
            where: 'El Yunque, Puerto Rico',
          },
          {
            img: {
              src: '/images/journal/puerto-rico/08-carolina-beach.jpg',
              alt: 'Palm fronds over a quiet beach and blue sea in Carolina',
            },
            title: 'A beach day',
            where: 'Carolina, Puerto Rico',
          },
        ],
      },
      {
        kind: 'closing',
      },
    ],
  },
  {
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
        place: 'The Strip · Las Vegas',
        headline: 'The lights come on.',
        at: 'bottom',
      },
      {
        kind: 'scenic',
        img: {
          src: '/images/journal/las-vegas/02-valley-of-fire-road.jpg',
          alt: 'A road curving through red sandstone in the Valley of Fire',
        },
        place: 'Valley of Fire · Nevada',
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
        place: 'Las Vegas',
      },
      {
        kind: 'guests',
        bg: {
          src: '/images/journal/las-vegas/04-welcome-to-las-vegas-sign.jpg',
          alt: 'The Welcome to Fabulous Las Vegas sign lit up at night',
        },
        place: 'Las Vegas',
        stamp: {
          src: '/images/journal/las-vegas/03-stamp-las-vegas.jpg',
          alt: '',
        },
      },
      {
        kind: 'table',
        photo: {
          src: '/images/journal/las-vegas/06-bellagio-fountains-dusk.jpg',
          alt: 'The Bellagio fountains at dusk',
        },
        name: 'Eiffel Tower Restaurant',
        where: 'French dinner eleven floors up, looking over the Bellagio fountains',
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
        },
        grid: [
          {
            src: '/images/journal/las-vegas/06-eiffel-steak.jpg',
            alt: 'A steak course',
          },
          {
            src: '/images/journal/las-vegas/06-bellagio-fountains-night.jpg',
            alt: 'The fountains at night',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-main-course.jpg',
            alt: 'A plated main course',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-wine.jpg',
            alt: 'Wine poured at the table',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-tower-on-the-strip.jpg',
            alt: 'The Eiffel Tower on the Strip',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-meat-course.jpg',
            alt: 'A meat course with potatoes',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-fish.jpg',
            alt: 'A fish course',
          },
          {
            src: '/images/journal/las-vegas/06-strip-from-above.jpg',
            alt: 'The Strip from above',
          },
          {
            src: '/images/journal/las-vegas/06-eiffel-beef.jpg',
            alt: 'A small beef course',
          },
        ],
        kindLine: 'Restaurant · Paris Las Vegas, The Strip',
      },
      {
        kind: 'fact',
        bg: {
          src: '/images/journal/las-vegas/07-bellagio-caesars-night.jpg',
          alt: 'Bellagio and Caesars Palace lit up across the Bellagio lake at night',
        },
        place: 'The Strip · Paradise, Nevada',
        text: 'Most of the Las Vegas Strip is not in the city of Las Vegas. It sits in the towns of Paradise and Winchester.',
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
            where: 'Las Vegas, Nevada',
          },
          {
            img: {
              src: '/images/journal/las-vegas/08-eiffel-tower-night.jpg',
              alt: 'The Paris hotel Eiffel Tower lit up over the Strip at night',
            },
            title: 'The Strip at night',
            where: 'Las Vegas, Nevada',
          },
          {
            img: {
              src: '/images/journal/las-vegas/08-vegas-vic-neon.jpg',
              alt: 'The neon cowboy Vegas Vic waving over Fremont Street',
            },
            title: 'Old Vegas neon',
            where: 'Downtown Las Vegas',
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
      },
    ],
  },
];

export const journalLetters: JournalLetter[] = [
  {
    n: 'No. 01',
    title: 'An evening walk in Lucerne.',
    place: 'Lucerne, Switzerland',
    img: {
      src: '/images/drive/switzerland-lucerne-water-tower.jpg',
      alt: 'The Water Tower and Chapel Bridge in Lucerne',
    },
  },
  {
    n: 'No. 02',
    title: 'Zermatt after dark.',
    place: 'Zermatt, Switzerland',
    img: {
      src: '/images/journal/letters/02-zermatt-night.jpg',
      alt: 'Zermatt lit up at night below the Matterhorn',
    },
  },
  {
    n: 'No. 03',
    title: 'Lunch among the Lavaux vines.',
    place: 'Lake Geneva, Switzerland',
    img: {
      src: '/images/journal/letters/03-lavaux-vineyards.jpg',
      alt: 'Lavaux vineyards above Lake Geneva',
    },
  },
  {
    n: 'No. 04',
    title: 'The island garden on Lake Maggiore.',
    place: 'Stresa, Italy',
    img: {
      src: '/images/journal/letters/04-isola-bella.jpg',
      alt: 'Isola Bella palace and gardens from the air',
    },
  },
  {
    n: 'No. 05',
    title: 'Why Positano is worth the stairs.',
    place: 'Positano, Italy',
    img: {
      src: '/images/journal/letters/05-positano.jpg',
      alt: 'Positano village above the sea',
    },
  },
  {
    n: 'No. 06',
    title: 'A boat around Capri.',
    place: 'Capri, Italy',
    img: {
      src: '/images/journeys/jy-dolce-capri-faraglioni-from-above-tragara.jpg',
      alt: 'The Faraglioni rocks off Capri',
    },
  },
  {
    n: 'No. 07',
    title: 'The theater above the sea.',
    place: 'Taormina, Sicily',
    img: {
      src: '/images/drive/italy-taormina-teatro-antico.jpg',
      alt: 'The Greek theater in Taormina above the coast',
    },
  },
  {
    n: 'No. 08',
    title: 'Matera, as the lights come on.',
    place: 'Matera, Italy',
    img: {
      src: '/images/journal/letters/08-matera-dusk.jpg',
      alt: 'The Sassi of Matera at dusk',
    },
  },
];
