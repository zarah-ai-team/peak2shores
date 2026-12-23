import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'hilton-sorrento-palace',
  name: 'Hilton Sorrento Palace',
  place: 'Sorrento',
  country: 'Italy',
  url: 'https://www.hiltonsorrentopalace.it/en/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Enjoying an elevated setting overlooking Sorrento and the Bay of Naples, the hotel offers panoramic Mediterranean views, inviting leisure facilities and a comfortable base from which to discover the extraordinary Amalfi Coast.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites in Mediterranean colors with large windows and furnished balconies, looking out to the sea, the hill or the citrus garden; Deluxe Sea View rooms face the coast, and Executive rooms add the Executive Lounge.',
    },
    {
      id: 'dining',
      text: 'Ristorante Sorrento looks out over the pools, with vegetables and herbs from the hotel’s own garden. Happyssimo is a sea-view terrace for drinks and dinner, J serves contemporary Japanese cooking, L’Agrumeto grills fish, meat and pizza, and the Sorrento Lounge pours cocktails with views of the Bay of Naples.',
    },
    {
      id: 'spa',
      text: 'Six outdoor pools among the gardens, open from April to October, and a grotto-style indoor pool among marble columns and frescoes, heated and open from November to March; a modern fitness room and two padel courts.',
    },
    {
      id: 'nearby',
      text: 'Sorrento’s historic center and its marina, with ferries to Capri and Naples, are close by, and Pompeii, Positano, Ravello and the Amalfi Coast are within easy reach. Naples Airport is about 50 km away.',
    },
  ],
  photos: [
    // The hotel’s own photographs, from the library the client sent on 13 December 2026
    // (Content Library: Italy > Amalfi Coast > Hilton Sorrento Palace), recorded under the
    // credit line her email gives; the pop-up prints "Photos © Hilton Sorrento Palace". The
    // library has no photograph of the surroundings, so Nearby keeps the photograph of
    // Sorrento below.
    ...shots('Hilton Sorrento Palace', 'https://www.hiltonsorrentopalace.it/en/', [
      {
        src: '/images/hotels/hilton-sorrento-palace/09-hotel-from-the-air.jpg',
        alt: 'Hilton Sorrento Palace from the air: curved white terraces with blue and green balconies above the pools, their loungers and green umbrellas, a wooded hillside behind',
        width: 2560,
        height: 1920,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/10-pools-and-bay-at-dusk.jpg',
        alt: 'The hotel’s lit pools from above at dusk, Sorrento, the Bay of Naples and Mount Vesuvius beyond',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/11-citrus-garden.jpg',
        alt: 'A guest in a sun hat walks a pergola path between citrus trees and white hydrangeas in the hotel’s garden',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/12-fireplace-lounge.jpg',
        alt: 'The fireplace lounge: curved yellow sofas around a round open fire beneath a large woven hood',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/13-executive-sea-view-room.jpg',
        alt: 'An Executive sea view room in white and gray, the balcony door open to the Bay of Naples and Mount Vesuvius',
        width: 2560,
        height: 1920,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/14-superior-sea-view-room.jpg',
        alt: 'A Superior sea view room with a turquoise headboard, its balcony with a table and two chairs looking over Sorrento to the sea',
        width: 2560,
        height: 1703,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/15-happyssimo-rooftop-bar.jpg',
        alt: 'Happyssimo, the rooftop bar: armchairs with green cushions around laid tables behind glass, Sorrento and the bay beyond in golden light',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/16-terrace-and-vesuvius.jpg',
        alt: 'Tables and woven armchairs on a terrace among flowering plants, Mount Vesuvius across the Bay of Naples',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/17-agrumeto-restaurant.jpg',
        alt: 'L’Agrumeto restaurant: tables and wicker armchairs set among trees and ferns',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/18-outdoor-pool.jpg',
        alt: 'An outdoor pool with loungers and green umbrellas along its edge, the Pagoda restaurant’s wooden canopy and the hotel behind',
        width: 2560,
        height: 1706,
        tab: 'spa',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/19-indoor-pool-frescoes.jpg',
        alt: 'The indoor Affresco pool, its walls painted with columns, arches and statues, blue loungers along the edge',
        width: 2560,
        height: 1920,
        tab: 'spa',
      },
    ]),
    {
      src: '/images/journeys/jy-dolce-sorrento.jpg',
      alt: 'Sorrento on its cliffs above the harbor and its fishing boats, the bay and the coast of the peninsula beyond',
      width: 2560,
      height: 1707,
      tab: 'nearby',
      // A stock picture: this says what it shows and names no one, so the
      // pop-up prints no line for it, as the client asks (free stock is never
      // credited; Ishika, 13 December 2026). Its author stays on /credits.
      credit: 'Photo of Sorrento',
      source:
        'https://unsplash.com/photos/aerial-view-of-city-buildings-near-body-of-water-during-daytime-a61Cp6eFkPg',
      place: true,
    },
  ],
};
