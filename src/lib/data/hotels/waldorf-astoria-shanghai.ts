import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Shanghai (3 nights). The other tabs are our words from
 * the facts on the hotel's own pages at Hilton (read on the group's Chinese
 * site, hilton.com.cn, 17 December 2026). Of its restaurants and lounges only
 * the Long Bar and Wei Jing Ge are named: those pages give the other names in
 * Chinese only.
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
      // Marc's description (his review of 26 December 2026), word for word.
      text: 'An iconic address on Shanghai’s historic Bund, where the grandeur of a bygone era meets contemporary luxury. Housed across a magnificent heritage building and a modern tower, the Waldorf Astoria embodies Shanghai’s captivating contrasts and provides an exceptional finale to our journey through China.',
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
  /* The hotel's own photographs, most of them 1,400 pixels high. The card is
     the hotel itself, its historic building with its tower behind, cut from a
     wider view along the Bund; the lobby follows (Marc's note of 29 December
     2026).
     Their own names say only "Chinese restaurant" and "breakfast restaurant",
     so the alt texts do too. None shows the Long Bar, the pool or the streets
     around the hotel, so Nearby has no photograph and does not show. */
  photos: shots(
    'Photo: © Waldorf Astoria Shanghai on the Bund',
    'https://www.hilton.com/en/hotels/shawawa-waldorf-astoria-shanghai-on-the-bund/',
    [
      {
        src: '/images/hotels/waldorf-astoria-shanghai/10-historic-building-and-tower.jpg',
        alt: 'Waldorf Astoria Shanghai on the Bund at dusk, from above: the hotel’s white stone building with its columns, lit windows and two small domed turrets, its tower with the lit sign behind at the left, and the Bund curving away to the clock tower of the Custom House',
        width: 1760,
        height: 1100,
        tab: 'hotel',
        card: true,
        // On a phone the frame is narrower: the cut keeps the hotel's side.
        pos: '0% 50%',
      },
      {
        // An upright photograph: `pos` keeps the glass vault and both
        // chandeliers in the pop-up's frame.
        src: '/images/hotels/waldorf-astoria-shanghai/02-columned-lobby.jpg',
        alt: 'The hotel’s columned lobby: white columns and curved balconies with iron railings beneath a vaulted glass ceiling, and two crystal chandeliers one behind the other',
        width: 1272,
        height: 1400,
        tab: 'hotel',
        pos: '50% 24%',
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
