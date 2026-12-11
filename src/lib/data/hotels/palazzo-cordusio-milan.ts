import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'palazzo-cordusio-milan',
  name: 'Palazzo Cordusio Gran Meliá',
  place: 'Milan',
  country: 'Italy',
  url: 'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (Ishika's change list of 28 Nov 2026, point 14),
      // and a fact from the hotel's own page.
      text: 'Milan’s first Gran Meliá brings timeless Italian elegance to a magnificent 19th-century palazzo on Piazza Cordusio, designed by Luca Beltrami. Two spectacular rooftop terraces offer enchanting views toward the iconic Duomo.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites furnished with Rubelli fabrics, the suites also with Molteni pieces. Some suites look onto the Castello Sforzesco or have a balcony facing the Duomo.',
    },
    {
      id: 'dining',
      text: 'Giardino Cordusio is a cocktail bar and restaurant styled as a garden beneath chandeliers, Sachi serves Japanese cuisine and Café Kitsuné specialty coffee and matcha. Isola, on the roof, is the place for an aperitif with a view.',
    },
    {
      id: 'spa',
      text: 'An adults-only spa (18 and over) with a large indoor pool, a water circuit, a sauna, a steam room and a gym.',
    },
    {
      id: 'nearby',
      text: 'The Duomo and the Galleria Vittorio Emanuele II are a few minutes away on foot, with La Scala, the Castello Sforzesco and the fashion district close by.',
    },
  ],
  photos: shots(
    '© Meliá Hotels International',
    'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
    [
      {
        src: '/images/hotels/palazzo-cordusio-milan/01-palazzo-facade.jpg',
        alt: 'The ornate stone facade of the Palazzo Cordusio, its mosaic and clock tower above the street',
        width: 2400,
        height: 1600,
        tab: 'hotel',
      },
      {
        // Cut to a landscape frame from the hotel's upright original.
        src: '/images/hotels/palazzo-cordusio-milan/07-lobby-mosaic.jpg',
        alt: 'The lobby: a classical mosaic of a laurel-crowned woman above the reception, flowers on the desk',
        width: 2560,
        height: 1706,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/02-junior-suite.jpg',
        alt: 'A Junior Suite with a king bed, a chaise longue and a small dining table by the window',
        width: 2400,
        height: 1600,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/08-duomo-view-suite.jpg',
        alt: 'The Duomo View Suite’s bedroom, a white bed against wood paneling beneath floral wall art, the lounge beyond',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/09-cordusio-suite.jpg',
        alt: 'The Cordusio Suite’s living room beneath a ring chandelier, wood paneling and the bedroom beyond',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        // The card (Marc, 28 Nov 2026: "use the 3rd photo (lobby / lounge)
        // instead of the exterior").
        src: '/images/hotels/palazzo-cordusio-milan/03-giardino-cordusio.jpg',
        alt: 'The Giardino Cordusio restaurant beneath crystal chandeliers, palms and plants between the tables',
        width: 2400,
        height: 1681,
        tab: 'dining',
        card: true,
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/04-rooftop-terrace.jpg',
        alt: 'Isola’s rooftop terrace with armchairs and parasols, Milan’s rooftops and towers beyond',
        width: 2400,
        height: 1602,
        tab: 'dining',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/10-isola-bar.jpg',
        alt: 'The Isola Bar: green stools along a marble counter beneath a sloping wooden ceiling',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/05-spa-pool.jpg',
        alt: 'The spa’s indoor pool with a waterfall spout and lounge chairs beneath chandeliers',
        width: 2400,
        height: 1600,
        tab: 'spa',
      },
      {
        src: '/images/hotels/palazzo-cordusio-milan/06-piazza-cordusio.jpg',
        alt: 'Piazza Cordusio and the center of Milan from above, the spires of the Duomo on the skyline',
        width: 2400,
        height: 1350,
        tab: 'nearby',
      },
    ],
  ),
};
