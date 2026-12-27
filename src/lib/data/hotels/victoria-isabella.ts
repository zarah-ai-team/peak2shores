import { shots, type HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, the Yangtze River (3 nights on board): the cruise ship,
 * held as a hotel so that it has its card and its pop-up under "Where you'll
 * stay". The other tabs are our words from the cruise line's own website
 * (victoriacruises.com, which leads to victoriacruiselines.com; read 17
 * December 2026). Its Dining and Spa pages describe every ship of the fleet
 * alike and were written before this ship sailed, so those two tabs speak of
 * Victoria's ships, not of this one alone.
 */
export const hotel: HotelRecord = {
  id: 'victoria-isabella',
  name: 'Victoria Isabella',
  place: 'Yangtze River',
  country: 'China',
  url: 'https://www.victoriacruises.com/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his brief of 1 December 2026), word for word.
      text: 'Experience one of China’s most spectacular natural landscapes aboard the Victoria Isabella, a premium river cruise ship offering comfortable accommodations, panoramic river views and a relaxed atmosphere. Our three-night downstream journey through the legendary Three Gorges offers a wonderful contrast to the energy of China’s cities, with opportunities to discover dramatic landscapes, riverside communities and the fascinating history of the Yangtze.',
    },
    {
      id: 'rooms',
      /* The first sentence is the client's (the copy document of 5 December
         2026, page 87), with the ship by her name rather than as the newest
         of the fleet, which would not stay true (Marc's review of 26 December
         2026). The second is Marc's category (his brief: "Victoria Isabella |
         Executive Cabin", to be "specifically highlighted"). */
      text: 'Every cabin on the Victoria Isabella has its own private balcony overlooking the river. Our guests travel in an Executive Cabin. Cabins have a private bathroom with bathtub and shower.',
    },
    {
      id: 'dining',
      text: 'Victoria’s ships serve breakfast, lunch and dinner in the Dynasty Dining Room, with Chinese and Western dishes; the last evening on board brings the Captain’s Farewell Banquet.',
    },
    {
      id: 'spa',
      text: 'Each Victoria ship has a massage room for body and foot massages and a fitness room.',
    },
    {
      id: 'nearby',
      text: 'The ship sails downstream from Chongqing through the Qutang, Wu and Xiling Gorges to the Three Gorges Dam, with excursions ashore along the way.',
    },
  ],
  /* The cruise line's own photographs of the ship, from the client's China
     library (Ishika's email of 13 December 2026), in place of the stand-in.
     She has given no credit line for them yet ("Liberty China will confirm
     the credit lines for the Waldorf Astoria and the Victoria Isabella"), so
     they carry the ship's name until she does. The library names the two
     cabins "Cabin" and "Cabin with twin beds", not by category, so neither is
     called an Executive Cabin here. It holds no photograph of a massage or
     fitness room and none of the Three Gorges, so Spa & Wellness and Nearby
     have no photograph and do not show. Its sixth photograph, a lounge
     corner, is left out: the screen on its wall lists two excursions with
     what they cost. */
  photos: shots('© Victoria Isabella', 'https://www.victoriacruises.com/', [
    {
      src: '/images/hotels/victoria-isabella/01-ship-on-the-yangtze.jpg',
      alt: 'The Victoria Isabella on the Yangtze: a river cruise ship with a dark blue hull and white decks, seen from the water under a pale blue sky, hills in the haze behind',
      width: 2560,
      height: 1631,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/victoria-isabella/02-atrium-lobby.jpg',
      alt: 'The ship’s atrium lobby: a polished floor inlaid with a blue and white flower pattern, white columns and a seating area beneath rings of blue screens',
      width: 2560,
      height: 1709,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/victoria-isabella/03-cabin-with-twin-beds.jpg',
      alt: 'A cabin with twin beds: blue bed runners, a sofa, a desk and a glass door to a balcony with a chair, the river beyond',
      width: 2560,
      height: 1703,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/victoria-isabella/04-cabin.jpg',
      alt: 'A cabin seen from the window end: two beds with blue runners, a wall-mounted television, a tea and coffee corner and a window into the bathroom',
      width: 2560,
      height: 1703,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/victoria-isabella/05-dining-room.jpg',
      alt: 'The dining room: laid tables, green banquettes with red cushions and pale chairs before a blue wall decorated with white flowers',
      width: 2560,
      height: 1450,
      tab: 'dining',
    },
  ]),
};
