import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'fairmont-montreux',
  name: 'Fairmont Le Montreux Palace',
  place: 'Montreux',
  country: 'Switzerland',
  url: 'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
      text: 'An enchanting Belle Époque palace gracing the shores of Lake Geneva since 1906, where timeless grandeur meets spectacular Alpine views and refined Swiss hospitality.',
    },
    {
      id: 'rooms',
      text: '236 rooms and suites, many with a balcony over the lake and the Alps. Renovated rooms borrow their soft colors from the lake, and the bathrooms carry Le Labo products.',
    },
    {
      id: 'dining',
      text: 'The Montreux Jazz Café takes its spirit from the festival, Funky Claude’s Bar has live music from Thursday to Saturday, and in summer La Terrasse du Petit Palais serves Mediterranean dishes above the lake. Breakfast is at La Palmeraie, looking over the water.',
    },
    {
      id: 'spa',
      text: 'A 2,000 m² Fairmont Spa with indoor and outdoor pools and treatments by Swiss Perfection.',
    },
    {
      id: 'nearby',
      text: 'The hotel looks over Lake Geneva from the heart of Montreux; Chillon Castle and the Lavaux vineyard terraces are a short trip along the shore.',
    },
  ],
  photos: shots(
    '© Fairmont Hotels & Resorts, part of Accor',
    'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
    [
      {
        // Marc asked for a photograph of the palace on the lake (28 Nov
        // 2026): the hotel's own aerial, its card in place of the facade.
        src: '/images/hotels/fairmont-montreux/07-palace-on-the-lake.jpg',
        alt: 'Fairmont Le Montreux Palace from the air, its yellow Belle Époque facade and gardens on the shore of Lake Geneva, Montreux on the hillside behind',
        width: 2560,
        height: 1918,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/fairmont-montreux/01-belle-epoque-facade.jpg',
        alt: 'The Belle Époque facade of Fairmont Le Montreux Palace, the Swiss flag on its roof',
        width: 2400,
        height: 1601,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/fairmont-montreux/02-grand-hall.jpg',
        alt: 'A high Belle Époque hall with chandeliers, arched windows and a grand piano',
        width: 2400,
        height: 1601,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/fairmont-montreux/03-lake-view-room.jpg',
        alt: 'A light guest room in soft blues, a balcony door open to Lake Geneva',
        width: 2400,
        height: 1601,
        tab: 'rooms',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/rooms.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/08-suite-living-room.jpg',
        alt: 'A suite’s living room in blues beneath a crystal chandelier, a tall window between long curtains',
        width: 2560,
        height: 1921,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/fairmont-montreux/04-glass-roofed-restaurant.jpg',
        alt: 'A restaurant under a glass roof, tables laid beside tall windows on the lake',
        width: 2400,
        height: 1601,
        tab: 'dining',
      },
      {
        src: '/images/hotels/fairmont-montreux/09-funky-claudes-bar.jpg',
        alt: 'Funky Claude’s Bar: a bartender behind the long wooden bar, leather stools along the counter',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/dining.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/05-indoor-pool.jpg',
        alt: 'The indoor pool, guests in the water and daylight through the windows',
        width: 2400,
        height: 1601,
        tab: 'spa',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/wellness.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/10-fitness-lake-view.jpg',
        alt: 'The fitness room, a row of treadmills facing tall windows onto the gardens',
        width: 2560,
        height: 1707,
        tab: 'spa',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/wellness.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/06-balcony-lake-view.jpg',
        alt: 'A wrought-iron balcony above the gardens, Lake Geneva and the Alps beyond',
        width: 2400,
        height: 1601,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/fairmont-montreux/11-boat-on-lake-geneva.jpg',
        alt: 'A classic wooden motorboat crossing Lake Geneva, the mountains on the far shore',
        width: 2560,
        height: 1708,
        tab: 'nearby',
      },
    ],
  ),
};
