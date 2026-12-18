import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'grand-park-rovinj',
  name: 'Grand Park Hotel Rovinj',
  place: 'Rovinj',
  country: 'Croatia',
  url: 'https://www.maistra.com/properties/grand-park-hotel-rovinj/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 3 December 2026, paragraph 1754), word for word.
      text: 'An exceptional contemporary luxury retreat overlooking Rovinj’s picturesque Old Town, marina and the Adriatic Sea. Its striking architectural design, beautiful terraces and exceptional wellness facilities perfectly complement the relaxed elegance of the Istrian coastline.',
    },
    {
      id: 'rooms',
      text: '209 rooms and suites in earth tones and natural materials, with Mediterranean plants on the balconies; many look across the sea to the old town or down to the marina.',
    },
    {
      id: 'dining',
      text: 'Seven restaurants and bars, two of them with Michelin stars: Cap Aureo, with Istrian cooking by chef Jeffrey Vella, and Agli Amici Rovinj by Emanuele Scarello. Primi Terreni grills over wood charcoal and has an Istrian deli.',
    },
    {
      id: 'spa',
      text: 'The Albaro Wellness & Spa spreads over two floors, indoors and out, with pools that look toward the old town and the open sea.',
    },
    {
      id: 'nearby',
      text: 'The Lungomare promenade runs along the ground floor of the hotel, and the old town is about 800 meters away around the harbor.',
    },
  ],
  photos: shots(
    'Photo: Maistra Hospitality Group',
    'https://www.maistra.com/properties/grand-park-hotel-rovinj/',
    [
      {
        src: '/images/hotels/grand-park-rovinj/01-terraces-and-marina.jpg',
        alt: 'The hotel’s planted terraces stepping down to the marina at sunset, Rovinj’s old town across the water',
        width: 2400,
        height: 1348,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/grand-park-rovinj/06-rovinj-bay.jpg',
        alt: 'The bay and marina below the hotel from the air at sunset, wooded islands offshore',
        width: 2400,
        height: 1797,
        tab: 'nearby',
      },
      {
        src: '/images/hotels/grand-park-rovinj/02-sea-view-room.jpg',
        alt: 'A guest room with a wide bed and floor-to-ceiling glass onto a balcony and the sea',
        width: 2400,
        height: 1600,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/grand-park-rovinj/08-suite-balcony.jpg',
        alt: 'A guest on a suite’s planted balcony at sunset, a sofa behind her and the bell tower of Rovinj across the water',
        width: 2560,
        height: 1579,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/grand-park-rovinj/03-restaurant-terrace.jpg',
        alt: 'A restaurant terrace at dusk, the lit harbor and the bell tower of Rovinj beyond',
        width: 1800,
        height: 1200,
        tab: 'dining',
      },
      {
        src: '/images/hotels/grand-park-rovinj/09-restaurant-view.jpg',
        alt: 'A restaurant beneath a dark wooden ceiling, its glass walls looking across the bay to Rovinj’s old town',
        width: 2560,
        height: 1479,
        tab: 'dining',
      },
      {
        src: '/images/hotels/grand-park-rovinj/10-marina-terrace.jpg',
        alt: 'Tables laid on a shaded restaurant terrace above the marina, Rovinj’s old town and its bell tower across the water',
        width: 2379,
        height: 1540,
        tab: 'dining',
      },
      {
        src: '/images/hotels/grand-park-rovinj/04-indoor-pool.jpg',
        alt: 'An indoor pool with loungers, glass walls looking out to the old town',
        width: 2400,
        height: 1535,
        tab: 'spa',
      },
      {
        src: '/images/hotels/grand-park-rovinj/05-infinity-pool.jpg',
        alt: 'An infinity pool and sun loungers facing the open sea and the low sun',
        width: 2400,
        height: 1332,
        tab: 'spa',
      },
      {
        // The card (Marc's review of 3 December 2026, paragraph 1764: the
        // hotel's terraces as before, in a brighter picture of its waterfront
        // and the view to the Old Town).
        src: '/images/hotels/grand-park-rovinj/11-lungomare.jpg',
        alt: 'The Lungomare promenade below the hotel’s terraces in the evening sun, the marina and the old town beyond',
        width: 2400,
        height: 1346,
        tab: 'nearby',
        card: true,
      },
      {
        src: '/images/hotels/grand-park-rovinj/12-rovinj-old-town.jpg',
        alt: 'Rovinj’s old town between pine branches, its colored houses climbing to the church of St Euphemia and its bell tower',
        width: 2560,
        height: 1668,
        tab: 'nearby',
      },
    ],
  ),
};
