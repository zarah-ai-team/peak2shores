import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Xi'an (2 nights). The other tabs are our words from the
 * facts on the hotel's own pages at ritzcarlton.com (read 17 December 2026).
 * No Nearby tab: its pages place the hotel in the city's central business
 * district and name nothing around it.
 */
export const hotel: HotelRecord = {
  id: 'ritz-carlton-xian',
  name: 'The Ritz-Carlton, Xi’an',
  place: 'Xi’an',
  country: 'China',
  url: 'https://www.ritzcarlton.com/en/hotels/xiyrz-the-ritz-carlton-xian/overview/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his brief of 1 December 2026), word for word.
      text: 'A contemporary luxury hotel that offers a refined contrast to Xi’an’s extraordinary imperial heritage. Elegant interiors and elevated hospitality provide a relaxing retreat after discovering the treasures of China’s ancient Silk Road capital.',
    },
    {
      id: 'rooms',
      text: '283 guest rooms and suites with views across Xi’an, in clean lines and a soothing color palette, with details inspired by the city’s architecture and history.',
    },
    {
      id: 'dining',
      text: 'Xian Kitchen serves local and international dishes through the day, Jing Xuan Cantonese cuisine and Tasuro teppanyaki. Flair, the rooftop bar, offers cocktails, a sushi counter and Southeast Asian tapas, and the Lobby Lounge afternoon tea.',
    },
    {
      id: 'spa',
      text: 'A spa that takes a whole floor, with a zen garden, couples’ suites and a pool; the hotel also has an indoor pool and a fitness center.',
    },
  ],
  /* The hotel's own photographs, from the client's Content Library (Ishika's
     email of 13 December 2026: its folders Hotel and exterior, Rooms, Dining,
     Spa pool and fitness), with the credit line as she gives it. They replace
     the photograph of Beijing that stood in until they arrived. */
  photos: shots(
    'Photo: © The Ritz-Carlton, Xi’an',
    'https://www.ritzcarlton.com/en/hotels/xiyrz-the-ritz-carlton-xian/overview/',
    [
      {
        src: '/images/hotels/ritz-carlton-xian/01-hotel-at-dusk.jpg',
        alt: 'The Ritz-Carlton, Xi’an at dusk: the hotel’s tower of dark glass and pale stone with its lit sign at the top, apartment towers of the city around it',
        width: 2560,
        height: 1920,
        tab: 'hotel',
        card: true,
        // Taller than the card and the gallery: the cut keeps the sign and the roof.
        pos: '50% 12%',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/02-entrance-and-sculpture.jpg',
        alt: 'The hotel’s entrance: a mirror-polished sculpture dotted with gold, reflected in a dark pool before the glass doors',
        width: 2560,
        height: 1706,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/03-lobby-staircase.jpg',
        alt: 'The lobby staircase: lit steps rising beside tall lattice screens, a tree sculpture and armchairs before windows onto greenery',
        width: 2560,
        height: 1672,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/04-lobby.jpg',
        alt: 'The lobby: sofas and armchairs around a long open fire, dark columns and lattice screens high above',
        width: 2560,
        height: 1800,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/05-deluxe-room.jpg',
        alt: 'A Deluxe Room: a bed with a gray throw and a bench at its foot, a sofa and a round table by the window, the city’s towers beyond',
        width: 2560,
        height: 1331,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/06-twin-room.jpg',
        alt: 'A twin room: two beds with gray throws and benches at their feet, an armchair and a table by the window, the city beyond',
        width: 2560,
        height: 1712,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/07-deluxe-room-bathroom.jpg',
        alt: 'The bathroom of a Deluxe Room: a bathtub below a wall of patterned mosaic and a long white vanity with two basins',
        width: 2560,
        height: 1346,
        tab: 'rooms',
        // Wider than the gallery: the cut keeps the bathtub and its mosaic wall.
        pos: '30% 50%',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/08-breakfast-restaurant.jpg',
        alt: 'The hotel’s breakfast restaurant: round tables and wooden chairs before open kitchen counters, glass lamps hanging from a coffered ceiling and windows onto the city',
        width: 2560,
        height: 1306,
        tab: 'dining',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/09-chinese-restaurant-private-room.jpg',
        alt: 'The hotel’s Chinese restaurant: a private room with a large round table set for dinner, yellow flowers at its center, beneath a ring-shaped lamp',
        width: 2560,
        height: 1359,
        tab: 'dining',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/10-lobby-lounge.jpg',
        alt: 'The Lobby Lounge: sofas and leather armchairs around a marble fireplace, tall open shelves and chandeliers above',
        width: 2560,
        height: 1393,
        tab: 'dining',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/11-swimming-pool.jpg',
        alt: 'The indoor swimming pool: blue mosaic water beside a wooden deck and a seating alcove, loungers with rolled towels in the foreground',
        width: 2560,
        height: 1440,
        tab: 'spa',
      },
      {
        src: '/images/hotels/ritz-carlton-xian/12-spa-couples-room.jpg',
        alt: 'A couples’ treatment room in the spa: two treatment beds, a small pool and a glass-walled sauna, a hedge beyond the glass',
        width: 2560,
        height: 1440,
        tab: 'spa',
      },
    ],
  ),
};
