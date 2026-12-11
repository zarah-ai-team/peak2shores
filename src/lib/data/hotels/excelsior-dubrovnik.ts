import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'excelsior-dubrovnik',
  name: 'Hotel Excelsior Dubrovnik',
  place: 'Dubrovnik',
  country: 'Croatia',
  url: 'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 3 December 2026, paragraph 1760), word for word.
      text: 'An iconic Adriatic retreat with an extraordinary seafront location overlooking Dubrovnik’s magnificent medieval walls and the island of Lokrum. A wonderful combination of timeless elegance, contemporary luxury and spectacular Mediterranean surroundings.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites in the main building and in Villa Odak, many with sea-view balconies facing Lokrum Island; from the bathtubs of the Excelsior Signature Suites you see the walled city.',
    },
    {
      id: 'dining',
      text: 'Sensus serves contemporary cooking with Croatian wines from the hotel’s cellar, Prora is the beach restaurant from June to October, Salin serves breakfast on the terrace, and the Abakus Piano Bar has live music and sea views.',
    },
    {
      id: 'spa',
      text: 'A spa and fitness center with an indoor pool, and a beach on the hotel’s shore.',
    },
    {
      id: 'nearby',
      text: 'The Old Town is about 600 meters away, a five-minute walk to its walls, and Lokrum Island lies just offshore.',
    },
  ],
  // The hotel's own photographs, from its page on adriaticluxuryhotels.com
  // (the gallery's are 1170px wide, the largest the site offers); Nearby keeps
  // the licensed photograph of Dubrovnik already on the site (credits.json,
  // home-jr-adriatic).
  photos: [
    ...shots(
      '© Adriatic Luxury Hotels',
      'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/gallery/',
      [
        {
          src: '/images/hotels/excelsior-dubrovnik/01-hotel-and-old-town.jpg',
          alt: 'The hotel on the rocky shore from the air, Villa Odak beside its modern wing and Dubrovnik’s Old Town beyond',
          width: 1170,
          height: 587,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/02-facade.jpg',
          alt: 'The hotel’s white wings and long balconies rising against a blue sky',
          width: 1170,
          height: 878,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/03-room-with-old-town-view.jpg',
          alt: 'A guest room with blue armchairs and a corner window onto the sea and Dubrovnik’s Old Town',
          width: 2560,
          height: 1263,
          tab: 'rooms',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/04-villa-odak-balcony-room.jpg',
          alt: 'A Villa Odak room in soft gray, a writing desk and balcony doors open to the sea',
          width: 2560,
          height: 1627,
          tab: 'rooms',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/05-tower-suite.jpg',
          alt: 'A suite’s living room in the evening light, a tufted leather ottoman set with champagne and a palm by the window',
          width: 2560,
          height: 1920,
          tab: 'rooms',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/rooms-and-suites/',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/06-dinner-by-the-sea.jpg',
          alt: 'A table laid by candlelight at the water’s edge, the lit walls of the Old Town across the bay at dusk',
          width: 1920,
          height: 1080,
          tab: 'dining',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/restaurants-and-bars/',
        },
        {
          // The card (Marc's review of 3 December 2026, paragraph 1766: the
          // hotel and its view to the Old Town, which the aerial, 01, shows
          // only faintly against the light).
          src: '/images/hotels/excelsior-dubrovnik/07-terrace-at-dusk.jpg',
          alt: 'Round tables laid on a stone terrace among palms and olive trees, the Old Town on the shore beyond at dusk',
          width: 1170,
          height: 877,
          tab: 'dining',
          card: true,
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/08-restaurant.jpg',
          alt: 'A light dining room with tables laid in white, tall windows onto the sea and Lokrum Island',
          width: 2560,
          height: 1324,
          tab: 'dining',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/restaurants-and-bars/',
        },
        {
          src: '/images/hotels/excelsior-dubrovnik/09-indoor-pool.jpg',
          alt: 'The spa’s indoor pool between white pillars, loungers along its edge and a sculpted tree on the far wall',
          width: 1920,
          height: 1080,
          tab: 'spa',
          source:
            'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/wellness-and-spa/',
        },
      ],
    ),
    {
      src: '/images/home/jr-adriatic-dubrovnik-walls.jpg',
      alt: 'Dubrovnik’s defensive walls and old town above the Adriatic',
      width: 2400,
      height: 1602,
      tab: 'nearby',
      credit: 'Photo of Dubrovnik: Diego F. Parra, Pexels',
      source:
        'https://www.pexels.com/photo/defensive-walls-and-the-old-town-of-dubrovnik-16908309/',
      place: true,
    },
  ],
};
