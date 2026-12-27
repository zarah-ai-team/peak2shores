import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Yichang (1 night, after the cruise). The other tabs are
 * our words from the facts on the hotel's own page at wyndhamhotels.com
 * (read 17 December 2026).
 */
export const hotel: HotelRecord = {
  id: 'wyndham-grand-yichang',
  name: 'Wyndham Grand Yichang Riverside',
  place: 'Yichang',
  country: 'China',
  url: 'https://www.wyndhamhotels.com/wyndham-grand/yichang-china/wyndham-grand-yichang-riverside/overview',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 26 December 2026), word for word.
      text: 'A contemporary riverside retreat in Yichang, providing a relaxing transition between our memorable Yangtze River cruise and the cosmopolitan energy of Shanghai. Enjoy the tranquil riverfront setting and welcoming surroundings.',
    },
    {
      id: 'rooms',
      // The first sentence is the client's (December 2026).
      text: 'River-view rooms for a restful night beside the Yangtze. The hotel has 266 rooms and suites, looking out to the Yangtze or over the city.',
    },
    {
      id: 'dining',
      text: 'Yun, the all-day restaurant, serves international cuisine, and Yuying Cantonese specialties and the local dishes of Hubei. The Lobby Lounge and DuoFang Restaurant & Bar serve drinks.',
    },
    {
      id: 'spa',
      text: 'A heated indoor pool, a fitness center, a sauna and a steam room.',
    },
    {
      id: 'nearby',
      text: 'The hotel stands beside the Yangtze in Wujiagang, the city’s main urban district; Binjiang Park, Yichang Wharf and Wanda Plaza are a short distance away.',
    },
  ],
  /* The hotel's own photographs: the card is its tower above the river, and
     The Rooms opens on a room over the Yangtze (Marc's review of 26 December
     2026). Their own names say only "Chinese restaurant", "breakfast
     restaurant" and "bar", so the alt texts do not use the names in the Dining
     text. None shows the streets around the hotel, so Nearby has no photograph
     and does not show. */
  photos: shots(
    'Photo: © Wyndham Grand Yichang Riverside',
    'https://www.wyndhamhotels.com/wyndham-grand/yichang-china/wyndham-grand-yichang-riverside/overview',
    [
      {
        src: '/images/hotels/wyndham-grand-yichang/01-hotel-tower-above-the-yangtze.jpg',
        alt: 'Wyndham Grand Yichang Riverside at sunset: the hotel’s glass tower above the Yangtze, boats moored along the bank below and the city and hills beyond',
        width: 2500,
        height: 1667,
        tab: 'hotel',
        card: true,
        // The top of the tower stays in a low window's wide frame.
        pos: '50% 36%',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/02-lobby-reception.jpg',
        alt: 'The lobby: reception desks of white marble beneath tall panels painted with clouds, a patterned black-and-white floor and a spiral staircase at the far end',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/03-lobby-lounge-at-dusk.jpg',
        alt: 'The lobby’s lounge at dusk: sofas and armchairs on a polished stone floor beneath a hanging sculpture of dark rods, with windows from floor to ceiling onto the hills',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/04-room-with-river-view.jpg',
        alt: 'A guest room with a large bed, an armchair and a desk by floor-to-ceiling windows, the Yangtze, a bridge and the city far below',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/05-twin-room-with-city-view.jpg',
        alt: 'A guest room with two beds, an armchair and a desk by a floor-to-ceiling window looking over the city to the hills',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/06-chinese-restaurant-river-view.jpg',
        alt: 'The Chinese restaurant: a large round table laid for a banquet beneath a cluster of hanging lamps, with windows onto the Yangtze and green hills',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/07-breakfast-restaurant.jpg',
        alt: 'The breakfast restaurant: a teal banquette and laid tables on a stone floor beneath a large hanging lamp of amber panels, with more tables toward the windows',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/08-bar.jpg',
        alt: 'The bar: leather sofas and armchairs beneath a ceiling ringed with amber light, and a curved wall of windows onto the Yangtze and the city',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/09-indoor-pool.jpg',
        alt: 'The indoor pool: a long pool beside windows onto the river, with loungers and rolled towels in the foreground',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
      {
        src: '/images/hotels/wyndham-grand-yichang/10-indoor-pool-at-sunset.jpg',
        alt: 'The indoor pool at sunset: loungers and two wicker pods beside the water, the river and a bridge through the windows',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
    ],
  ),
};
