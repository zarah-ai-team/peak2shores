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
      // Marc's description (his review of 26 December 2026), word for word.
      text: 'Discover the extraordinary landscapes of the Yangtze aboard the Victoria Isabella, combining contemporary comforts with the timeless appeal of river cruising. Our Executive Cabins feature private balconies, offering a wonderful opportunity to enjoy the ever-changing scenery from the privacy of your own accommodation.',
    },
    {
      id: 'rooms',
      /* The first sentence is the client's, with the ship by her name rather
         than as the newest of the fleet, which would not stay true. The
         second names the category our guests travel in. */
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
  /* The cruise line's own photographs of the ship. The card is a close view of
     her on the river, and The Rooms opens on a cabin with its balcony (Marc's
     review of 26 December 2026); both are cut from larger photographs. Their
     own names give the cabins no category, so the alt texts give none. None
     shows a massage or fitness room or the gorges, so Spa & Wellness and
     Nearby have no photograph and do not show. */
  photos: shots('Photo: © Victoria Isabella', 'https://www.victoriacruises.com/', [
    {
      src: '/images/hotels/victoria-isabella/06-ship-on-the-river.jpg',
      alt: 'The Victoria Isabella on the Yangtze, seen close from ahead: a dark blue bow with a yellow line, white decks lined with balconies and the windows of the bridge, hills in the haze behind',
      width: 2560,
      height: 1707,
      tab: 'hotel',
      card: true,
      // On a phone the frame is narrower: the cut keeps the bow.
      pos: '100% 50%',
    },
    {
      src: '/images/hotels/victoria-isabella/02-atrium-lobby.jpg',
      alt: 'The ship’s atrium lobby: a polished floor inlaid with a blue and white flower pattern, white columns and a seating area beneath rings of blue screens',
      width: 2560,
      height: 1709,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/victoria-isabella/07-cabin-with-balcony.jpg',
      alt: 'A cabin with its balcony: a glass door onto a chair outside and the river, white curtains, a teal sofa, a desk with flowers and two beds with blue runners',
      width: 2560,
      height: 1707,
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
