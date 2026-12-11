import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'villa-aminta-stresa',
  name: 'Villa e Palazzo Aminta',
  place: 'Stresa',
  country: 'Italy',
  url: 'https://www.villa-aminta.it/',
  tabs: [
    {
      id: 'hotel',
      text: 'A five-star member of The Leading Hotels of the World on the shore of Lake Maggiore, looking across the Gulf of the Borromean Islands. Beatrice, Roberto and Daniela Zanetta welcome guests to the villa and its park of palms, azaleas, camellias and rhododendrons.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites look out over the centuries-old park or, from a balcony or a terrace, over the lake to the Borromean Islands. The Liz Taylor Suites remember the actress, a guest of the villa in the 1960s.',
    },
    {
      id: 'dining',
      text: 'Two restaurants cook the regional dishes of Lake Maggiore: I Mori, an Italian bistro of tradition and invention, and the gourmet Le Isole, for breakfast and dinner, with a terrace over the lake.',
    },
    {
      id: 'spa',
      text: 'A pool above the lake with a sun terrace facing the Borromean Islands, and the Grotta Aminta spa, with a steam bath, sensory showers, a whirlpool, massages and beauty treatments.',
    },
    {
      id: 'nearby',
      text: 'Private boat trips to the Borromean Islands leave from the hotel’s own pier, and the concierge books Palazzo Borromeo on Isola Bella and Isola Madre and the gardens of Villa Taranto. Mount Mottarone and the Val Grande National Park are close by for walks.',
    },
  ],
  photos: shots(
    '© Villa e Palazzo Aminta',
    'https://www.villa-aminta.it/en/gallery-lake-maggiore-luxury-resorts',
    [
      {
        src: '/images/hotels/villa-aminta-stresa/01-villa-and-isola-bella.jpg',
        alt: 'Villa e Palazzo Aminta above Lake Maggiore, Isola Bella and the mountains across the water',
        width: 1600,
        height: 824,
        tab: 'hotel',
        card: true,
        source: 'https://www.villa-aminta.it/',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/07-villa-from-the-lake.jpg',
        alt: 'Villa e Palazzo Aminta seen from Lake Maggiore, its cream facades and gardens beneath wooded hills',
        width: 1024,
        height: 768,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/03-veranda.jpg',
        alt: 'A salon beneath a crystal chandelier, pink velvet sofas and floral curtains framing the lake',
        width: 1023,
        height: 768,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/02-junior-suite-lake-view.jpg',
        alt: 'A Junior Suite with painted walls, a balcony door open to the lake and the islands',
        width: 1024,
        height: 768,
        tab: 'rooms',
        source:
          'https://www.villa-aminta.it/en/luxury-hotel-rooms-lake-maggiore-view/junior-suite-lake-view',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/09-liz-taylor-suite.jpg',
        alt: 'A Liz Taylor Suite’s salon: gilded armchairs, red sofas and striped columns, the lake through the windows',
        width: 1024,
        height: 683,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/08-borromea-suite.jpg',
        alt: 'The Borromea Suite’s bedroom, a tall padded headboard and red-and-white striped columns',
        width: 1024,
        height: 683,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/04-i-mori-restaurant.jpg',
        alt: 'The I Mori restaurant, its tables laid inside a wrought-iron glass veranda above the lake',
        width: 1024,
        height: 682,
        tab: 'dining',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/10-le-isole-terrace.jpg',
        alt: 'Tables laid on Le Isole’s terrace above Lake Maggiore, the Borromean Islands and the mountains beyond',
        width: 1024,
        height: 768,
        tab: 'dining',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/05-pool.jpg',
        alt: 'The pool among palms and flowering terraces below the villa’s balconies',
        width: 1024,
        height: 768,
        tab: 'spa',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/11-grotta-aminta-spa.jpg',
        alt: 'The Grotta Aminta spa: a whirlpool lit violet in a rock grotto, loungers beside it',
        width: 1024,
        height: 768,
        tab: 'spa',
      },
      {
        src: '/images/hotels/villa-aminta-stresa/06-isola-bella-at-night.jpg',
        alt: 'Isola Bella and the Borromeo palace lit up at dusk on Lake Maggiore',
        width: 1024,
        height: 768,
        tab: 'nearby',
        source: 'https://www.villa-aminta.it/',
      },
    ],
  ),
};
