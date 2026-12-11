import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'cape-grace-cape-town',
  name: 'Cape Grace, A Fairmont Managed Hotel',
  place: 'Cape Town',
  country: 'South Africa',
  url: 'https://www.capegrace.com/',
  tabs: [
    {
      id: 'hotel',
      text: 'Waterfront elegance in the heart of the Mother City. Beautifully situated within Cape Town’s iconic V&A Waterfront, Cape Grace offers an extraordinary combination of refined hospitality, contemporary elegance and authentic South African character. With its beautiful marina setting, elegant interiors and views toward Table Mountain, the hotel provides an exceptional base from which to discover Cape Town and its surrounding regions.',
    },
    {
      id: 'rooms',
      text: '113 rooms and suites in a calm, contemporary style, looking out over the working harbor, the yacht marina or Table Mountain; some open onto a step-out balcony.',
    },
    {
      id: 'dining',
      text: 'Heirloom Restaurant serves modern South African cuisine, inspired by heritage recipes and seasonal produce, overlooking the marina toward Table Mountain, with sommelier-led wine tastings. Bascule Bar, on the edge of the hotel’s private marina, holds more than 500 whiskies from around the world, and the Library Lounge serves coffee and cocktails.',
    },
    {
      id: 'spa',
      text: 'Fairmont Spa draws on the Cape’s coastal elements and indigenous botanicals, with a halotherapy salt room, a sauna, a steam room, a sensation shower and a couples’ suite. The heated outdoor pool on the hotel’s quay is open all year, and the Fairmont Fit gym completes it.',
    },
    {
      id: 'nearby',
      text: 'Cape Grace stands on a private quay in the V&A Waterfront, among its restaurants, cafés and boutiques, with Table Mountain rising beyond the marina. The concierge arranges reservations and tours across the city and the Cape.',
    },
  ],
  photos: shots('© Cape Grace, A Fairmont Managed Hotel', 'https://www.capegrace.com/', [
    {
      src: '/images/hotels/cape-grace-cape-town/01-hotel-on-the-marina.jpg',
      alt: 'Cape Grace on its quay in the V&A Waterfront, a motor yacht moored before the hotel’s terracotta facade',
      width: 2560,
      height: 1832,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/cape-grace-cape-town/02-lobby-lounge.jpg',
      alt: 'The lobby lounge: cream armchairs and green velvet stools around a round table beneath arched mirrors',
      width: 2200,
      height: 1200,
      tab: 'hotel',
      source: 'https://www.capegrace.com/media-centre/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/03-room-with-table-mountain-view.jpg',
      alt: 'A guest room with French doors open to a balcony over the marina, Table Mountain beyond',
      width: 2560,
      height: 1707,
      tab: 'rooms',
      source: 'https://www.capegrace.com/media-centre/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/04-fairmont-harbour-view-room.jpg',
      alt: 'A Fairmont Harbour View room: a king bed, an ottoman and armchairs on a patterned rug by the window',
      width: 2200,
      height: 1200,
      tab: 'rooms',
      source: 'https://www.capegrace.com/rooms/fairmont-harbour-view/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/05-heirloom-restaurant.jpg',
      alt: 'Heirloom Restaurant beneath woven pendant lights, a bar dressed with flowers among the laid tables',
      width: 2200,
      height: 1200,
      tab: 'dining',
      source: 'https://www.capegrace.com/restaurant/heirloom-restaurant/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/06-bascule-bar.jpg',
      alt: 'A corner of Bascule Bar: green bar stools at a counter set with bottles, wood-paneled cabinets behind',
      width: 2200,
      height: 1200,
      tab: 'dining',
      source: 'https://www.capegrace.com/media-centre/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/07-pool.jpg',
      alt: 'The heated outdoor pool and its loungers before the hotel, Table Mountain behind',
      width: 2200,
      height: 1200,
      tab: 'spa',
      source: 'https://www.capegrace.com/hotel-facilities/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/08-fairmont-spa.jpg',
      alt: 'Two heated loungers beside a glowing salt wall in the Fairmont Spa',
      width: 2200,
      height: 1200,
      tab: 'spa',
      source: 'https://www.capegrace.com/media-centre/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/09-waterfront-and-table-mountain.jpg',
      alt: 'The V&A Waterfront at dusk, the hotel by the water and Table Mountain lit pink above the city',
      width: 2200,
      height: 1238,
      tab: 'nearby',
    },
  ]),
};
