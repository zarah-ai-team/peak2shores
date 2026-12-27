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
  // Ishika's emails of 2 and 13 December 2026: the hotel's own photo library
  // (its Accor folders Rooms & Suites, Restaurants & Bars and Spa) now fills
  // The Rooms and Dining, gives the spa its indoor pool and adds the palace
  // above its outdoor pool. The library's Hotel and Destination folders could
  // not be opened on 17 December (their links had expired), so the aerial, the
  // hall, the fitness room and the boat on the lake stay as they were, from
  // the hotel's website. Her emails give no credit wording for this hotel
  // ("Credit the hotel"), so the credit is unchanged. The library's links are
  // a staff member's share links, and they expire: the source stays the
  // hotel's own pages.
  photos: shots(
    '© Fairmont Hotels & Resorts, part of Accor',
    'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace.html',
    [
      {
        // Marc asked for a photograph of the palace on the lake (28 Nov
        // 2026): the hotel's own aerial, its card in place of the facade.
        // The client's document of 5 Dec 2026 says "Keep photo" for this card.
        src: '/images/hotels/fairmont-montreux/07-palace-on-the-lake.jpg',
        alt: 'Fairmont Le Montreux Palace from the air, its yellow Belle Époque facade and gardens on the shore of Lake Geneva, Montreux on the hillside behind',
        width: 2560,
        height: 1918,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/fairmont-montreux/12-palace-above-the-outdoor-pool.jpg',
        alt: 'The long Belle Époque facade of Fairmont Le Montreux Palace, the Swiss flag on its roof, above the hotel’s outdoor pool, sun loungers and a glass pavilion with yellow awnings',
        width: 2560,
        height: 1707,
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
        src: '/images/hotels/fairmont-montreux/13-deluxe-lake-view-room.jpg',
        alt: 'A Deluxe Lake View Room in pale blue and cream, a painting of misty mountains above the bed, the balcony door open to Lake Geneva and the mountains',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/rooms.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/14-signature-lake-view-suite.jpg',
        alt: 'A Signature Lake View Suite: a sitting room with a blue sofa beneath a chandelier, the bedroom through a wide opening, balcony doors onto the lake',
        width: 2560,
        height: 1677,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/fairmont-montreux/15-balcony-over-the-lake.jpg',
        alt: 'A room’s balcony with a wrought-iron railing, a table and two chairs, above the hotel’s gardens, Lake Geneva and the Alps beyond',
        width: 2560,
        height: 1708,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/fairmont-montreux/16-la-palmeraie.jpg',
        alt: 'La Palmeraie, the breakfast restaurant: tables laid in white along a wall of glass, the dome of Le Petit Palais, the lake and the mountains outside',
        width: 2560,
        height: 1708,
        tab: 'dining',
      },
      {
        src: '/images/hotels/fairmont-montreux/17-la-terrasse-du-petit-palais.jpg',
        alt: 'La Terrasse du Petit Palais: tables laid in white on the terrace beside a wrought-iron railing, pine trees and a glimpse of the lake behind',
        width: 2560,
        height: 1780,
        tab: 'dining',
      },
      {
        src: '/images/hotels/fairmont-montreux/18-funky-claudes-bar.jpg',
        alt: 'Funky Claude’s Bar: a bartender mixing a drink behind the long wooden bar, leather stools along the counter, shelves of bottles behind him',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source:
          'https://www.fairmont.com/en/hotels/montreux/fairmont-le-montreux-palace/dining.html',
      },
      {
        src: '/images/hotels/fairmont-montreux/19-spa-indoor-pool.jpg',
        alt: 'The Fairmont Spa’s indoor pool behind a curved glass wall, loungers along its far side and the gardens through the windows',
        width: 2560,
        height: 1705,
        tab: 'spa',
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
        src: '/images/hotels/fairmont-montreux/11-boat-on-lake-geneva.jpg',
        alt: 'A classic wooden motorboat crossing Lake Geneva, the mountains on the far shore',
        width: 2560,
        height: 1708,
        tab: 'nearby',
        // The boat stays whole in a low window's wide frame.
        pos: '50% 95%',
      },
    ],
  ),
};
