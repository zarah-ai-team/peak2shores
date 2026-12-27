import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Chengdu (2 nights). The other tabs are our words from the
 * facts on the hotel's own pages at Marriott (read on the group's Chinese
 * site, marriott.com.cn, 17 December 2026). Its restaurants are described, not
 * named: those pages give their names in Chinese only.
 */
export const hotel: HotelRecord = {
  id: 'st-regis-chengdu',
  name: 'The St. Regis Chengdu',
  place: 'Chengdu',
  country: 'China',
  url: 'https://www.marriott.com/en-us/hotels/ctuxr-the-st-regis-chengdu/overview/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 26 December 2026), word for word.
      text: 'Timeless elegance meets the vibrant spirit of Sichuan at The St. Regis Chengdu. Beautifully appointed accommodations, sophisticated surroundings and the brand’s signature personalized hospitality offer an exceptional setting in which to unwind after discovering Chengdu’s cultural and culinary treasures.',
    },
    {
      id: 'rooms',
      // The first sentence is the client's (December 2026).
      text: 'Spacious rooms with butler service, a short walk from Taikoo Li and Chunxi Road. The Deluxe rooms measure at least 65 square meters, with ceilings 3.7 meters high, and the St. Regis butlers are on call around the clock.',
    },
    {
      id: 'dining',
      text: 'A Chinese restaurant serving Sichuan and Cantonese cuisine, an all-day restaurant with local and international dishes and a terrace, The St. Regis Bar and, from May to October, the rooftop bar Vantage XXVII on the 27th floor.',
    },
    {
      id: 'spa',
      text: 'A heated indoor pool and a fitness center with Technogym equipment.',
    },
    {
      id: 'nearby',
      text: 'IFS, Taikoo Li and Chunxi Road are close at hand; Kuanzhai Alley and Jinli Ancient Street are about 15 minutes away by car, and the Chengdu Research Base of Giant Panda Breeding about 30 minutes.',
    },
  ],
  /* The hotel's own photographs, none wider than 1500 px, shown at their own
     size. None shows the pool or the streets around the hotel, so Spa &
     Wellness and Nearby have no photograph and do not show. */
  photos: shots(
    'Photo: © The St. Regis Chengdu',
    'https://www.marriott.com/en-us/hotels/ctuxr-the-st-regis-chengdu/overview/',
    [
      {
        src: '/images/hotels/st-regis-chengdu/01-hotel-at-night.jpg',
        alt: 'The St. Regis Chengdu at night: the hotel’s glass tower with its lit sign at the top, a long avenue of lights and the city’s skyline beyond',
        width: 1034,
        height: 666,
        tab: 'hotel',
        card: true,
        // The sign at the top of the tower stays in a low window's wide frame.
        pos: '50% 36%',
      },
      {
        src: '/images/hotels/st-regis-chengdu/02-room-with-king-bed.jpg',
        alt: 'A guest room: a king bed with a curved bench at its foot, a sofa and an armchair by floor-to-ceiling windows, the city’s rooftops beyond',
        width: 1442,
        height: 1064,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/st-regis-chengdu/03-room-with-two-beds.jpg',
        alt: 'A guest room with two beds: red armchairs by the curtained window, a black cabinet and a floor lamp',
        width: 1448,
        height: 1069,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/st-regis-chengdu/04-breakfast-restaurant.jpg',
        alt: 'The hotel’s breakfast restaurant: marble-topped tables on a wooden floor, white-tiled buffet counters and clusters of copper globe lamps',
        width: 1000,
        height: 1000,
        tab: 'dining',
        // Square in a landscape frame: the cut keeps the counters and the tables.
        pos: '50% 62%',
      },
      {
        src: '/images/hotels/st-regis-chengdu/05-chinese-restaurant.jpg',
        alt: 'The hotel’s Chinese restaurant: round tables in white cloths, blue tufted chairs and banquettes, and a wall of faceted white marble',
        width: 1500,
        height: 1125,
        tab: 'dining',
      },
    ],
  ),
};
