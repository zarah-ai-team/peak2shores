import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Shanghai (3 nights). The other tabs are our words from
 * the facts on the hotel's own pages at Hilton (hilton.com refuses automated
 * readers, so from the group's Chinese site, hilton.com.cn, read 17 December
 * 2026). Of its restaurants and lounges only the Long Bar and Wei Jing Ge
 * are named: those pages give the other names in Chinese only.
 */
export const hotel: HotelRecord = {
  id: 'waldorf-astoria-shanghai',
  name: 'Waldorf Astoria Shanghai on the Bund',
  place: 'Shanghai',
  country: 'China',
  url: 'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his brief of 1 December 2026), word for word.
      text: 'One of Shanghai’s most distinguished luxury addresses, combining the historic elegance of the former Shanghai Club with contemporary sophistication. Its exceptional location on the iconic Bund provides a memorable setting for the final chapter of our journey.',
    },
    {
      id: 'rooms',
      text: 'The hotel has two buildings: the Shanghai Club on the Bund, completed in 1911, with its Bund Club suites and river-view suites, and the New Wing on Sichuan Middle Road.',
    },
    {
      id: 'dining',
      text: 'The Long Bar, known for its 34-meter counter, serves cocktails, with live jazz on some evenings. Wei Jing Ge offers Cantonese cuisine with Shanghai influences, and the hotel’s lounges serve afternoon tea.',
    },
    {
      id: 'spa',
      text: 'A Waldorf Astoria spa, an indoor swimming pool and a fitness center.',
    },
    {
      id: 'nearby',
      text: 'The hotel stands on the Bund beside the Huangpu River; the Nanjing Road pedestrian street is 1.5 kilometers away and the Shanghai Museum 1.8 kilometers.',
    },
  ],
  /* The hotel's own photographs, from the client's China library (Ishika's
     email of 13 December 2026), in place of the stand-in: all eight it holds,
     at the size it holds them (1,400 pixels high). She has given no credit
     line for them yet ("Liberty China will confirm the credit lines for the
     Waldorf Astoria and the Victoria Isabella"), so they carry the hotel's
     name until she does. The library names the restaurants "Chinese
     restaurant" and "breakfast restaurant" only, so the photographs are
     described that way. It has no photograph of the Long Bar or the pool, and
     none of the surroundings other than the card's view along the Bund, so
     Nearby has no photograph and does not show. */
  photos: shots(
    '© Waldorf Astoria Shanghai on the Bund',
    'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/',
    [
      {
        // The card: the hotel stands at the left of this wide view, so both
        // the card and the pop-up keep that side (`pos`).
        src: '/images/hotels/waldorf-astoria-shanghai/01-hotel-on-the-bund-at-dusk.jpg',
        alt: 'Waldorf Astoria Shanghai on the Bund at dusk, from above: the hotel’s stone building with two small domed turrets in the foreground, its tower behind, and the Bund’s promenade curving along the Huangpu River',
        width: 2560,
        height: 1366,
        tab: 'hotel',
        card: true,
        pos: '0% 50%',
      },
      {
        // An upright photograph: `pos` keeps the chandeliers and the flowers
        // in the pop-up's 3:2 frame.
        src: '/images/hotels/waldorf-astoria-shanghai/02-columned-lobby.jpg',
        alt: 'The hotel’s columned lobby: white columns and curved balconies with iron railings beneath a vaulted glass ceiling, two crystal chandeliers, and a table of blue and white flowers on a black-and-white marble floor',
        width: 1272,
        height: 1400,
        tab: 'hotel',
        pos: '50% 40%',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/03-lobby.jpg',
        alt: 'A lobby with a polished marble floor and fluted columns: a round table of flowers on a rug, a wooden desk with lamps on the left and a long crystal chandelier above a staircase',
        width: 2235,
        height: 1400,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/04-room-with-pudong-view.jpg',
        alt: 'A guest room with a large bed, a crystal chandelier and a blue floral carpet, a writing desk at the window and the towers of Pudong beyond',
        width: 2002,
        height: 1400,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/05-two-bed-room-with-pudong-view.jpg',
        alt: 'A guest room with two beds, a crystal chandelier and a blue floral carpet, a desk and an armchair at the window, the Oriental Pearl Tower and the skyline of Pudong beyond',
        width: 2009,
        height: 1400,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/06-chinese-restaurant.jpg',
        alt: 'The Chinese restaurant: tables with white cloths and blue chairs on a yellow carpet patterned with flowers, beneath dark timber beams and hanging lanterns',
        width: 2100,
        height: 1400,
        tab: 'dining',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/07-breakfast-restaurant.jpg',
        alt: 'The breakfast restaurant from above: tables and cream chairs along curved leather banquettes, tall columns and two-story windows onto a planted courtyard',
        width: 1974,
        height: 1400,
        tab: 'dining',
      },
      {
        src: '/images/hotels/waldorf-astoria-shanghai/08-spa-treatment-room.jpg',
        alt: 'A spa treatment room: two massage beds with silk covers, a round mirror above a washbasin and curtains, in warm light',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
    ],
  ),
};
