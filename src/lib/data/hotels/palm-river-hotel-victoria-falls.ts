import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'palm-river-hotel-victoria-falls',
  name: 'Palm River Hotel',
  place: 'Victoria Falls',
  country: 'Zimbabwe',
  url: 'https://www.palmriverhotel.com/',
  tabs: [
    {
      id: 'hotel',
      text: 'Contemporary riverside elegance on the banks of the Zambezi. Beautifully situated along the banks of the mighty Zambezi River, Palm River Hotel offers a contemporary luxury retreat surrounded by the extraordinary natural beauty of Zimbabwe. Its elegant architecture, spacious outdoor areas and tranquil riverside setting provide the perfect environment in which to relax following our adventures in Zimbabwe, Zambia and Botswana.',
    },
    {
      id: 'rooms',
      text: '73 rooms and suites, designed to bring the outside in with natural tones, locally sourced materials and artwork from the region. Every Deluxe Room has a private balcony over the riverside gardens and the Zambezi, and a contemporary bathroom with an open shower and a double vanity.',
    },
    {
      id: 'dining',
      text: 'The grand dining hall, with its tall ceilings, parquet floor and sliding doors onto the river, serves breakfast, lunch and dinner from fresh, local ingredients, and flows onto a veranda and an al fresco terrace under the trees. The Zambezi River Deck hosts African barbecue-style dinners by the water, and the outdoor bar is open from 10 am to 10 pm.',
    },
    {
      id: 'spa',
      text: 'A 34 m infinity pool runs parallel to the Zambezi, with a 24 m lap pool and a shallow splash pool, lit at night. The spa looks out over the river, with aromatherapy treatments, massages, manicures and pedicures, and the gym stands by the hotel’s walking and running track.',
    },
    {
      id: 'nearby',
      text: 'Victoria Falls is only 4 km away: on a clear, quiet day its thunder and spray reach the hotel. Ra-Ikane river cruises, at sunset among others, leave from the jetty in front of the hotel, and a complimentary shuttle runs to Victoria Falls town and the falls’ rainforest.',
    },
  ],
  // The hotel’s own photographs, from its image library (“Signature Images &
  // Videos”, the link in the client’s list of 13 Dec 2026). The credit is the
  // client’s: “credit Palm River Hotel” (her copy document of 5 Dec 2026,
  // page 17, “Photos and permissions”).
  photos: shots('Palm River Hotel', 'https://www.palmriverhotel.com/', [
    {
      // The card: the client asked to keep it (“Keep” in her copy document,
      // page 14; Marc’s review of 8 Dec 2026: “Retain the Cape Grace and Palm
      // River Hotel images”). The hotel’s aerial at dusk from its website, as
      // before; the library’s photographs follow.
      src: '/images/hotels/palm-river-hotel-victoria-falls/01-hotel-on-the-zambezi.jpg',
      alt: 'Palm River Hotel from the air at dusk, its lit buildings among the trees on the bank of the Zambezi',
      width: 2560,
      height: 1707,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/10-hotel-and-pool-at-dusk.jpg',
      alt: 'Palm River Hotel at dusk: its lit buildings and balconies behind bare-branched trees and a lawn, the pool lit blue in the foreground',
      width: 2560,
      height: 1708,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/11-hotel-and-zambezi-from-the-air.jpg',
      alt: 'Palm River Hotel from the air: its grey roofs among the trees on the bank of the Zambezi, a wooded island in the river',
      width: 2560,
      height: 1705,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/12-reception-lounge.jpg',
      alt: 'The reception lounge: sofas and armchairs around a low table with flowers, white lattice columns and a palm mural on the wall',
      width: 2560,
      height: 1706,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/13-deluxe-room-and-balcony.jpg',
      alt: 'A Deluxe Room: the bed, a writing desk and glass doors open onto a balcony among the trees',
      width: 2560,
      height: 1710,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/14-deluxe-room-king-bed.jpg',
      alt: 'A Deluxe Room’s king bed with white linen, against a headboard wall of dark wood and woven cane, a lamp on each side',
      width: 2560,
      height: 1710,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/15-zambezi-river-deck.jpg',
      alt: 'The Zambezi River Deck: laid tables and canvas chairs on a wooden deck under tall palms, the river behind',
      width: 2560,
      height: 1706,
      tab: 'dining',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/16-restaurant-dining-hall.jpg',
      alt: 'The restaurant’s dining hall: a high white room with a gallery, wooden tables set for breakfast and blue chairs on a parquet floor',
      width: 2560,
      height: 1710,
      tab: 'dining',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/17-pool-beside-the-zambezi.jpg',
      alt: 'The pool and its wooden deck, trees and palms reflected in the water, sun loungers on the lawn and the Zambezi beyond',
      width: 2560,
      height: 1706,
      tab: 'spa',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/18-spa-treatment-room.jpg',
      alt: 'A spa treatment room: two massage beds with rolled towels and flowers, white shutters, a botanical mural and glass doors onto a balcony in the trees',
      width: 2500,
      height: 1667,
      tab: 'spa',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/19-victoria-falls.jpg',
      alt: 'Victoria Falls seen across the gorge in low sun, a long curtain of water with spray rising',
      width: 2560,
      height: 1707,
      tab: 'nearby',
    },
  ]),
};
