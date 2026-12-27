import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'villa-athena-agrigento',
  // Its name and description as in Marc's review of 4 December 2026.
  name: 'Villa Athena Resort',
  place: 'Agrigento',
  country: 'Italy',
  url: 'https://www.hotelvillaathena.it/en',
  tabs: [
    {
      id: 'hotel',
      text: 'An extraordinary historic residence nestled within the remarkable landscape of the Valley of the Temples. Surrounded by Mediterranean gardens and ancient Greek treasures, Villa Athena offers a truly exceptional sense of place, combining intimate luxury with one of Sicily’s most remarkable historical settings.',
    },
    {
      id: 'rooms',
      text: 'Rooms keep the villa’s original 18th-century majolica floors, and the Temple View Rooms face the Temple of Concordia from both bedroom and bathroom. The 60 m² Villa Suite adds a living room with a bar, a private Jacuzzi and a panoramic terrace over the whole archaeological site.',
    },
    {
      id: 'dining',
      text: 'The Terrazza degli Dei, the signature restaurant, serves Sicilian fine dining by chef Massimiliano Ballarò to live piano, with the Temples of Concordia and Juno beyond the terrace. From June to October, Federico II serves an à la carte breakfast, lunch and sunset drinks on its terrace facing the temples and by the pool.',
    },
    {
      id: 'spa',
      text: 'Villa Athena SPA, set in an old storeroom around an ancient Greek cistern, is booked privately for up to two guests: a Jacuzzi, a sensory shower and a steam bath among 18th-century majolica. The outdoor pool is for resort guests only, and the gym is in a former barn.',
    },
    {
      id: 'nearby',
      text: 'Guests enter the Valley of the Temples through their own private entrance, and a ten-minute walk leads to the foot of the Temple of Concordia; the hotel arranges private guides. Agrigento’s medieval old town is five minutes from the hotel, and private boat trips run along the coast toward the Scala dei Turchi.',
    },
  ],
  photos: shots(
    '© Villa Athena Resort',
    'https://www.hotelvillaathena.it/en/location-in-agrigento',
    [
      {
        src: '/images/hotels/villa-athena-agrigento/01-villa-and-temple-of-concordia.jpg',
        alt: 'Villa Athena’s honey-colored facade among palms and pines, the Temple of Concordia on the ridge behind',
        width: 1920,
        height: 1080,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/07-villa-among-palms.jpg',
        alt: 'Villa Athena from above among palms and pines, the hills of the Valley of the Temples beyond',
        width: 1920,
        height: 1280,
        tab: 'hotel',
        source: 'https://www.hotelvillaathena.it/en',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/02-villa-suite.jpg',
        alt: 'The Villa Suite: a blue-and-white majolica floor, a four-poster bed and glass doors onto a balustraded terrace facing the Temple of Concordia',
        width: 1920,
        height: 1280,
        tab: 'rooms',
        source: 'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/villa-suite',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/08-temple-view-room.jpg',
        alt: 'A Temple View Room: a white padded headboard, and the Temple of Concordia framed in the window',
        width: 1920,
        height: 1280,
        tab: 'rooms',
        source:
          'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/temple-view-room',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/09-temple-view-window.jpg',
        alt: 'White curtains drawn back from a balcony door, the Temple of Concordia on the ridge beyond the olive trees',
        width: 1920,
        height: 1280,
        tab: 'rooms',
        // The temple stays whole in a low window's wide frame.
        pos: '50% 15%',
        source:
          'https://www.hotelvillaathena.it/en/rooms-suites-temple-view-agrigento/temple-view-room',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/03-terrazza-degli-dei.jpg',
        alt: 'A table laid on the Terrazza degli Dei, a palm and the Temple of Concordia in the evening sun beyond the olive trees',
        width: 1920,
        height: 1080,
        tab: 'dining',
        source: 'https://www.hotelvillaathena.it/en/terrazza-degli-dei-restaurant-agrigento',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/10-terrazza-at-night.jpg',
        alt: 'A candlelit table on the Terrazza degli Dei at night, the Temple of Concordia lit up on the ridge beyond',
        width: 1920,
        height: 1080,
        tab: 'dining',
        source: 'https://www.hotelvillaathena.it/en/terrazza-degli-dei-restaurant-agrigento',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/11-federico-ii.jpg',
        alt: 'Federico II’s garden terrace: tables and white parasols beneath a spreading tree, the Temple of Concordia beyond',
        width: 1920,
        height: 1080,
        tab: 'dining',
        source: 'https://www.hotelvillaathena.it/en/federico-ii-restaurant-temples-terrace',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/05-spa.jpg',
        alt: 'The spa’s Jacuzzi beneath a waterfall spout, a glass sensory shower and blue-and-white majolica tiles',
        width: 1920,
        height: 1280,
        tab: 'spa',
        source: 'https://www.hotelvillaathena.it/en/private-spa-agrigento-valley-of-temples',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/04-pool.jpg',
        alt: 'The pool lined with loungers and white parasols in the garden, the villa’s balustraded terrace and tall palms above',
        width: 1920,
        height: 1280,
        tab: 'spa',
        source: 'https://www.hotelvillaathena.it/en',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/06-temple-of-concordia.jpg',
        alt: 'The Temple of Concordia from the front, its Doric columns and pediment against a clear sky',
        width: 1920,
        height: 1280,
        tab: 'nearby',
        source: 'https://www.hotelvillaathena.it/en/private-access-valley-of-temples-agrigento',
      },
      {
        src: '/images/hotels/villa-athena-agrigento/12-private-entrance.jpg',
        alt: 'A member of staff opens the hotel’s private gate into the Valley of the Temples for two guests under parasols',
        width: 1920,
        height: 1280,
        tab: 'nearby',
        source: 'https://www.hotelvillaathena.it/en/private-access-valley-of-temples-agrigento',
      },
    ],
  ),
};
