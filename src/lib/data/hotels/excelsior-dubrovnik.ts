import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'excelsior-dubrovnik',
  name: 'Hotel Excelsior Dubrovnik',
  place: 'Dubrovnik',
  country: 'Croatia',
  url: 'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 3 December 2026, paragraph 1760), word for word.
      text: 'An iconic Adriatic retreat with an extraordinary seafront location overlooking Dubrovnik’s magnificent medieval walls and the island of Lokrum. A wonderful combination of timeless elegance, contemporary luxury and spectacular Mediterranean surroundings.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites in the main building and in Villa Odak, many with sea-view balconies facing Lokrum Island; from the bathtubs of the Excelsior Signature Suites you see the walled city.',
    },
    {
      id: 'dining',
      text: 'Sensus serves contemporary cooking with Croatian wines from the hotel’s cellar, Prora is the beach restaurant from June to October, Salin serves breakfast on the terrace, and the Abakus Piano Bar has live music and sea views.',
    },
    {
      id: 'spa',
      text: 'A spa and fitness center with an indoor pool, and a beach on the hotel’s shore.',
    },
    {
      id: 'nearby',
      text: 'The Old Town is about 600 meters away, a five-minute walk to its walls, and Lokrum Island lies just offshore.',
    },
  ],
  // The hotel's own photographs from its official media library (Adriatic
  // Luxury Hotels' shared folder, sent by Ishika on 2 and 13 December 2026),
  // under the credit line her email of 2 December gives. Every tab is from the
  // library, Nearby too: the Old Town as it is seen from the Palm Terrace.
  // The library is a folder shared with us, not a public page, so the source
  // named here is the hotel's website (a record is sent to the browser).
  photos: shots(
    'Photo credit: Adriatic Luxury Hotels',
    'https://www.adriaticluxuryhotels.com/hotel-excelsior-dubrovnik/',
    [
      {
        // The card: the hotel's building in daylight and its view to the Old
        // Town (Marc's review of 3 December 2026, paragraph 1766).
        src: '/images/hotels/excelsior-dubrovnik/10-facade-and-old-town.jpg',
        alt: 'The hotel’s stone facade with shuttered windows and small balconies above its seafront terraces, the walled Old Town of Dubrovnik across the bay',
        width: 1772,
        height: 1181,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/11-hotel-from-the-air.jpg',
        alt: 'The hotel on the rocky shore from the air, its glass-fronted tower beside the red-roofed stone wing, the houses of Dubrovnik on the hillside behind and the Old Town in the low sun along the coast',
        width: 2560,
        height: 1538,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/12-bathing-deck.jpg',
        alt: 'Sunbeds with rolled blue towels and drinks on the hotel’s stone bathing deck at the water’s edge, the Old Town out of focus across the bay',
        width: 2560,
        height: 1319,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/13-deluxe-room-tower.jpg',
        alt: 'A Deluxe Room in the tower wing: a double bed with a pink throw against a wood-paneled wall, a blue armchair by the window onto the sea',
        width: 2560,
        height: 1920,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/14-deluxe-suite-living-room.jpg',
        alt: 'The living room of a Deluxe Suite in the tower wing: sofas around a tufted leather ottoman, palms by the window and doors open to a balcony above the sea',
        width: 2560,
        height: 1708,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/15-villa-odak-room-terrace.jpg',
        alt: 'The terrace of a Villa Odak Deluxe Room: two white chairs and a small table behind a glass balustrade, the sea and Dubrovnik’s Old Town beyond',
        width: 2560,
        height: 1920,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/16-sensus-restaurant.jpg',
        alt: 'Sensus restaurant: round tables laid with white cloths and glassware beside floor-to-ceiling windows at dusk, the sea outside',
        width: 2560,
        height: 1920,
        tab: 'dining',
      },
      {
        // A very wide photograph: the frame keeps its left, the tables by the
        // water and the Old Town's walls.
        src: '/images/hotels/excelsior-dubrovnik/17-prora-beach-restaurant.jpg',
        alt: 'Prora, the beach restaurant: tables laid in white and wrought-iron chairs beneath old stone arches at the water’s edge, the Old Town’s walls faint in the haze',
        width: 2560,
        height: 988,
        tab: 'dining',
        pos: '25% 50%',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/18-abakus-piano-bar-terrace.jpg',
        alt: 'The terrace of the Abakus Piano Bar: outdoor sofas and low tables under white parasols, the sea, Lokrum Island and the Old Town beyond',
        width: 2560,
        height: 1602,
        tab: 'dining',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/19-indoor-pool.jpg',
        alt: 'The spa’s indoor pool between white pillars, loungers along its edge and a lit relief of a tree on the far wall reflected in the water',
        width: 2560,
        height: 1683,
        tab: 'spa',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/20-pool-loungers.jpg',
        alt: 'Three rattan loungers with rolled towels beside the indoor pool, beneath tall windows with white curtains',
        width: 2560,
        height: 1421,
        tab: 'spa',
      },
      {
        src: '/images/hotels/excelsior-dubrovnik/21-old-town-from-palm-terrace.jpg',
        alt: 'Dubrovnik’s Old Town and Banje Beach across turquoise water, seen between the trees of the hotel’s Palm Terrace',
        width: 2362,
        height: 1772,
        tab: 'nearby',
      },
    ],
  ),
};
