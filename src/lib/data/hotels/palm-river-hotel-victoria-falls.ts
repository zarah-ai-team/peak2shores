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
  photos: shots('© The Palm River Hotel', 'https://www.palmriverhotel.com/', [
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/01-hotel-on-the-zambezi.jpg',
      alt: 'Palm River Hotel from the air at dusk, its lit buildings among the trees on the bank of the Zambezi',
      width: 2560,
      height: 1707,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/02-entrance.jpg',
      alt: 'A white timber building with verandas at the hotel, a path winding through planted gardens',
      width: 2000,
      height: 1333,
      tab: 'hotel',
      source: 'https://www.palmriverhotel.com/gallery/',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/03-deluxe-room.jpg',
      alt: 'A Deluxe Room: the bed, a writing desk and glass doors onto a balcony over the river',
      width: 2048,
      height: 1365,
      tab: 'rooms',
      source: 'https://www.palmriverhotel.com/deluxe-rooms/',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/04-deluxe-room-balcony.jpg',
      alt: 'A Deluxe Room’s balcony with an armchair, looking over the trees to the Zambezi',
      width: 2048,
      height: 1365,
      tab: 'rooms',
      source: 'https://www.palmriverhotel.com/deluxe-rooms/',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/05-riverside-dining-deck.jpg',
      alt: 'Tables laid on the riverside dining deck at dusk, lanterns lit beside the Zambezi',
      width: 2560,
      height: 1707,
      tab: 'dining',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/06-restaurant-veranda.jpg',
      alt: 'A table laid on the restaurant’s veranda, the gardens and the river beyond',
      width: 2560,
      height: 1707,
      tab: 'dining',
      source: 'https://www.palmriverhotel.com/dining/',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/07-pool.jpg',
      alt: 'The pool among palms and tall trees, the Zambezi beyond the lawn',
      width: 2560,
      height: 1707,
      tab: 'spa',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/08-spa.jpg',
      alt: 'A spa treatment room with two massage beds by tall windows onto the trees',
      width: 1900,
      height: 1300,
      tab: 'spa',
      source: 'https://www.palmriverhotel.com/facilities/',
    },
    {
      src: '/images/hotels/palm-river-hotel-victoria-falls/09-sunset-cruise.jpg',
      alt: 'A Ra-Ikane cruise boat on the Zambezi at sunset',
      width: 2048,
      height: 1365,
      tab: 'nearby',
      source: 'https://www.palmriverhotel.com/experiences/',
    },
  ]),
};
