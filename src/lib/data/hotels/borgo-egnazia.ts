import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'borgo-egnazia',
  name: 'Borgo Egnazia',
  place: 'Fasano',
  country: 'Italy',
  url: 'https://www.borgoegnazia.com/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Inspired by the timeless architecture of traditional Puglian villages, Borgo Egnazia offers an extraordinary sense of place, combining authentic regional character, exceptional hospitality and the relaxed elegance of Mediterranean living.',
    },
    {
      id: 'rooms',
      text: 'Three ways to stay: La Corte, rooms and suites in the spirit of a Puglian masseria; Il Borgo, rooms and casette among the lanes and squares of a village; and Le Case, private villas with gardens and their own pools.',
    },
    {
      id: 'dining',
      text: 'The cooking starts in the Borgo’s own gardens and with local producers: Puglian family recipes at La Frasca, the grill at Il Cannucciato, wood-fired pizza at A Pizzerì and fresh fish at Cala Masciola, the beach club, with cocktails of Puglian ingredients at the Bar del Portico.',
    },
    {
      id: 'spa',
      text: 'Vair, the spa, takes its name from the Puglian word for “true”, with treatments inspired by traditional Puglian practices. Four outdoor pools among stone and Mediterranean gardens, an indoor heated pool with a sauna and steam bath, and an open-air Technogym gym.',
    },
    {
      id: 'nearby',
      text: 'Cala Masciola, the Borgo’s private beach, is on the Adriatic, and the 18 holes of San Domenico Golf run between the countryside and the sea, past ancient olive groves and the ancient city of Egnathia. Alberobello, Ostuni and the Valle d’Itria lie inland.',
    },
  ],
  photos: [
    // Marc: "make the second picture the front picture", so La Corte from
    // above leads, on the card and in the pop-up.
    ...shots('© Borgo Egnazia', 'https://egnazia-press.vercel.app/en/gallery', [
      {
        src: '/images/hotels/borgo-egnazia/02-la-corte-from-above.jpg',
        alt: 'La Corte and its pools from above in the evening light, olive groves around it and the Adriatic beyond',
        width: 2560,
        height: 1438,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/borgo-egnazia/01-il-borgo-at-sunset.jpg',
        alt: 'Il Borgo’s pale tufo houses, outside stairways and chimneys under a pink evening sky, bougainvillea on the walls',
        width: 2560,
        height: 1438,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/borgo-egnazia/03-la-corte-room.jpg',
        alt: 'A La Corte room: a white bed beneath a draped canopy, tufo walls and shuttered doors open onto a terrace',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://www.borgoegnazia.com/rooms/la-corte/',
      },
      {
        src: '/images/hotels/borgo-egnazia/04-casetta-magnifica.jpg',
        alt: 'The living room of a casetta in Il Borgo: white sofas, a dining table and shuttered windows',
        width: 2500,
        height: 1667,
        tab: 'rooms',
        source: 'https://www.borgoegnazia.com/rooms/il-borgo/',
      },
      {
        src: '/images/hotels/borgo-egnazia/05-bar-and-lounge.jpg',
        alt: 'A bar beneath tufo arches, white sofas and cushions before the counter and its stools',
        width: 1700,
        height: 1133,
        tab: 'dining',
        source: 'https://www.borgoegnazia.com/food-and-drink/',
      },
      {
        src: '/images/hotels/borgo-egnazia/07-vair-spa-pool.jpg',
        alt: 'A guest in the turquoise indoor pool of Vair Spa, candles along the tufo walls',
        width: 1428,
        height: 948,
        tab: 'spa',
        source: 'https://www.borgoegnazia.com/?section=time-for-you&t=sport&rn=vair-spa',
      },
      {
        src: '/images/hotels/borgo-egnazia/08-among-the-olive-groves.jpg',
        alt: 'Borgo Egnazia from the air at sunset among olive groves and fields, the Adriatic coast beyond',
        width: 2560,
        height: 1438,
        tab: 'nearby',
      },
      {
        src: '/images/hotels/borgo-egnazia/09-puglian-countryside.jpg',
        alt: 'Olive groves and fields of the Puglian countryside in the low evening sun',
        width: 1700,
        height: 956,
        tab: 'nearby',
        source: 'https://www.borgoegnazia.com/altri-servizi/',
      },
    ]),
  ],
};
