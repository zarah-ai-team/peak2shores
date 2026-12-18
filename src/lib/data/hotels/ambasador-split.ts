import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'ambasador-split',
  name: 'Hotel Ambasador Split',
  place: 'Split',
  country: 'Croatia',
  url: 'https://ambasadorsplit.com/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 3 December 2026, paragraph 1757), word for word.
      text: 'A stylish contemporary waterfront hotel overlooking Split’s beautiful harbor, combining sophisticated design, exceptional Adriatic views and a privileged location within easy reach of the city’s historic heart.',
    },
    {
      id: 'rooms',
      text: 'Rooms from 25 m² with king-size or twin beds; on the first to third floors many have a balcony over the marina or the city. A 110 m² suite looks out to the islands and the Adriatic.',
    },
    {
      id: 'dining',
      text: 'Restaurant Méditerranée gives Dalmatian cooking a modern touch, Bar Split opens onto the promenade, and the rooftop terrace serves dinner above the Riva and Diocletian’s Palace when the weather allows.',
    },
    {
      id: 'spa',
      text: 'The Hacelia Spa has a Finnish sauna, a steam sauna, cold showers and treatments, with a fitness center open from 7 am to 9 pm.',
    },
    {
      id: 'nearby',
      text: 'Diocletian’s Palace and the old town are a walk along the Riva.',
    },
  ],
  // 07 and 10 are the same photographs as 01 and 04, in the larger copies
  // the hotel's site now serves; 01 and 04 are no longer shown.
  photos: shots(
    'All photographs are property of Hotel Ambasador',
    'https://ambasadorsplit.com/en',
    [
      {
        // The card, in place of the aerial (Marc's review of 3 December 2026,
        // paragraph 1765: the waterfront terrace, the pool and the harbor view).
        src: '/images/hotels/ambasador-split/07-pool-terrace.jpg',
        alt: 'The hotel’s pool terrace and parasols, Split’s old town and the mountains across the harbor',
        width: 1920,
        height: 1278,
        tab: 'spa',
        card: true,
      },
      {
        src: '/images/hotels/ambasador-split/08-hotel-on-the-harbor.jpg',
        alt: 'Split from the air above the hotel: the West Coast waterfront, the harbor and the city stretching to the mountains',
        width: 1920,
        height: 1080,
        tab: 'hotel',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
      {
        src: '/images/hotels/ambasador-split/02-sea-view-suite.jpg',
        alt: 'A suite’s sitting room with a corner of windows onto the harbor and the old town',
        width: 1500,
        height: 998,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/03-room-at-dusk.jpg',
        alt: 'A guest room at dusk, a wide window onto the lights of the harbor',
        width: 1500,
        height: 998,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/09-sea-view-room.jpg',
        alt: 'A guest room with a wide bed and a corner of windows onto the turquoise harbor',
        width: 1500,
        height: 1000,
        tab: 'rooms',
        source: 'https://ambasadorsplit.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/ambasador-split/10-waterfront-dining.jpg',
        alt: 'A table laid on the waterfront among red flowers, Split’s cathedral tower beyond',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/dining',
      },
      {
        src: '/images/hotels/ambasador-split/11-terrace-restaurant.jpg',
        alt: 'Tables laid among tall plants on a terrace of the hotel, the evening sun low over the harbor',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/experiences',
      },
      {
        src: '/images/hotels/ambasador-split/12-bar.jpg',
        alt: 'The hotel bar in the evening, guests at a glowing counter before a lit wall of bottles',
        width: 1920,
        height: 1280,
        tab: 'dining',
        source: 'https://ambasadorsplit.com/en/dining',
      },
      {
        src: '/images/hotels/ambasador-split/05-hacelia-spa.jpg',
        alt: 'The Hacelia Spa’s sauna and showers, lit in pink and blue',
        width: 1920,
        height: 1278,
        tab: 'spa',
        source: 'https://ambasadorsplit.com/en/hacelia-spa',
      },
      {
        src: '/images/hotels/ambasador-split/13-salt-wall-lounge.jpg',
        alt: 'Curved loungers beside a glowing wall of salt bricks in the Hacelia Spa',
        width: 1920,
        height: 1278,
        tab: 'spa',
        source: 'https://ambasadorsplit.com/en/hacelia-spa',
      },
      {
        src: '/images/hotels/ambasador-split/06-split-from-above.jpg',
        alt: 'Split from above: the harbor, the old town’s rooftops and the wooded Marjan hill',
        width: 1920,
        height: 1011,
        tab: 'nearby',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
      {
        src: '/images/hotels/ambasador-split/14-diocletians-palace-from-above.jpg',
        alt: 'Diocletian’s Palace and the cathedral bell tower from the air, the old town’s rooftops and the harbor beyond',
        width: 1920,
        height: 1080,
        tab: 'nearby',
        source: 'https://ambasadorsplit.com/en/our-story',
      },
    ],
  ),
};
