import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'nh-collection-taormina',
  name: 'NH Collection Taormina',
  place: 'Taormina',
  country: 'Italy',
  url: 'https://www.nh-hotels.com/en/hotel/nh-collection-taormina',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 4 December 2026).
      text: 'Beautifully situated in the heart of Taormina, this elegant Mediterranean retreat combines contemporary comfort with wonderful views of the surrounding rooftops and Ionian Sea. Its inviting terraces, swimming pool and central location provide the perfect setting to embrace the relaxed elegance of Sicilian life.',
    },
    {
      id: 'rooms',
      text: '58 rooms and suites in colors drawn from the Sicilian landscape, with handmade ceramics and volcanic stone; some have a private balcony or terrace over the town, the mountains and the coast. The Presidential Suite adds a living area, a Jacuzzi and a large terrace.',
    },
    {
      id: 'dining',
      text: 'Zefiro cooks contemporary Sicilian food from island produce such as Mazara del Vallo red prawns, Avola almonds and Cinisara beef, and in summer moves up to the seventh-floor rooftop terrace, with views over Taormina and the coast to Etna. Lu Souli, by the pool, serves Sicilian street food, granita, ice cream and cocktails.',
    },
    {
      id: 'spa',
      text: 'The 260 m² Fusion Spa has a Turkish bath, a Finnish sauna, thalasso and a Jacuzzi, with massages, facials, yoga and meditation classes; the panoramic infinity pool has wide views over the town.',
    },
    {
      id: 'nearby',
      text: 'Corso Umberto, Taormina’s finest shopping street, is a few steps away, and the Teatro Antico and the medieval Palazzo Corvaja are a few minutes’ walk. Isola Bella, the nearest beach, is about 1.2 km away.',
    },
  ],
  // The group's media kit has no photographs of the Fusion Spa or of Lu Souli,
  // so Spa & Wellness shows the pool and Dining Zefiro only.
  photos: [
    ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/242047/', [
      {
        src: '/images/hotels/nh-collection-taormina/02-entrance.jpg',
        alt: 'The hotel’s glass-canopied entrance lit at dusk, a revolving door between potted topiary',
        width: 2560,
        height: 1709,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/nh-collection-taormina/05-lobby-lounge.jpg',
        alt: 'The lobby lounge: curved terracotta sofas, woven armchairs and arching floor lamps between tall curtains',
        width: 2560,
        height: 1709,
        tab: 'hotel',
      },
      // The Rooms open on the Junior Suite (Marc's review of 4 December 2026:
      // in the Presidential Suite's photograph the window is blocked).
      {
        src: '/images/hotels/nh-collection-taormina/07-junior-suite.jpg',
        alt: 'A Junior Suite: a padded blue headboard, a leaf-patterned throw and the bathroom beyond an open door',
        width: 2560,
        height: 1709,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/nh-collection-taormina/06-terrace-over-taormina.jpg',
        alt: 'The Presidential Suite’s terrace, daybeds and cobalt urns before Taormina’s rocky hillside and the sea',
        width: 2560,
        height: 1709,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/nh-collection-taormina/03-presidential-suite.jpg',
        alt: 'The Presidential Suite: a bed with a palm-patterned throw and glass doors onto a balcony above the rooftops and the sea',
        width: 2560,
        height: 1709,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/nh-collection-taormina/04-zefiro-restaurant.jpg',
        alt: 'Zefiro’s dining room under rattan pendant lights, mustard armchairs and ceramic prickly-pear branches on the walls',
        width: 2560,
        height: 1709,
        tab: 'dining',
      },
      // The pool over the rooftops stays the hotel's card. Marc's review of
      // 9 December 2026 asks that it look "sufficiently bright and vibrant":
      // a copy with a gentle lift in brightness, contrast and color (no
      // highlight clipped, same size), beside the original, which is kept.
      {
        src: '/images/hotels/nh-collection-taormina/01-infinity-pool-bright.jpg',
        alt: 'The infinity pool on a terrace above Taormina’s rooftops, the wooded hillside and the sea beyond',
        width: 2560,
        height: 1709,
        tab: 'spa',
        card: true,
      },
    ]),
    {
      src: '/images/journeys/jy-taormina-teatro-antico.jpg',
      alt: 'The Teatro Antico of Taormina in the low evening sun, the coast and Mount Etna beyond',
      width: 2560,
      height: 1440,
      tab: 'nearby',
      credit: 'Photo of Taormina: Radek Kucharski, Wikimedia Commons, CC BY 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Teatro_Antico_di_Taormina_(44895386195).jpg',
      place: true,
    },
  ],
};
