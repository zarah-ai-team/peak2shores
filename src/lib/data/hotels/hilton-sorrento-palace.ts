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
    ...shots('© Hilton Sorrento Palace', 'https://www.hiltonsorrentopalace.it/en/gallery/', [
      {
        src: '/images/hotels/hilton-sorrento-palace/01-hotel-at-dusk.jpg',
        alt: 'The hotel and its lit pools from the air at dusk, Sorrento and the Bay of Naples beyond',
        width: 2560,
        height: 2352,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/02-hotel-and-pools.jpg',
        alt: 'The hotel’s white terraced buildings above its gardens and turquoise pools',
        width: 2560,
        height: 1920,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/03-deluxe-room.jpg',
        alt: 'A Deluxe room in white and blue, the bed facing a balcony with a view of the sea',
        width: 2560,
        height: 1920,
        tab: 'rooms',
        source: 'https://www.hiltonsorrentopalace.it/en/stay/',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/04-garden-suite.jpg',
        alt: 'A suite with a deep-blue wall behind the bed and turquoise cushions, a sitting room beyond',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://www.hiltonsorrentopalace.it/en/stay/',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/05-ristorante-sorrento.jpg',
        alt: 'Ristorante Sorrento: tables by a tall window onto Sorrento, the bay and Mount Vesuvius',
        width: 2560,
        height: 1710,
        tab: 'dining',
        source: 'https://www.hiltonsorrentopalace.it/en/dine/',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/06-terrace.jpg',
        alt: 'A terrace of wicker armchairs among flowers, the Bay of Naples and Mount Vesuvius beyond',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://www.hiltonsorrentopalace.it/en/dine/',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/07-indoor-pool.jpg',
        alt: 'The indoor pool beneath painted frescoes and columns, loungers along its edge',
        width: 2560,
        height: 1920,
        tab: 'spa',
        source: 'https://www.hiltonsorrentopalace.it/en/about/',
      },
      {
        src: '/images/hotels/hilton-sorrento-palace/08-rooftop-pool.jpg',
        alt: 'A long pool on a terrace above Sorrento, loungers beside it and the sea beyond',
        width: 2560,
        height: 1707,
        tab: 'spa',
        source: 'https://www.hiltonsorrentopalace.it/en/about/',
      },
    ]),
    {
      src: '/images/journeys/jy-dolce-sorrento.jpg',
      alt: 'Sorrento on its cliffs above the harbor and its fishing boats, the bay and the coast of the peninsula beyond',
      width: 2560,
      height: 1707,
      tab: 'nearby',
      credit: 'Photo of Sorrento: Nick Fewings, Unsplash',
      source:
        'https://unsplash.com/photos/aerial-view-of-city-buildings-near-body-of-water-during-daytime-a61Cp6eFkPg',
      place: true,
    },
  ],
};
