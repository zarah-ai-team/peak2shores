import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'quellenhof-lazise',
  name: 'Quellenhof Luxury Resort Lazise',
  place: 'Lake Garda',
  country: 'Italy',
  url: 'https://www.quellenhof-lazise.it/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026, paragraph 1355).
      text: 'Embrace the art of relaxation at this sophisticated luxury retreat near Lake Garda. Contemporary design, spacious suites, exceptional wellness facilities, beautiful pools and refined hospitality provide the perfect setting to unwind and enjoy the slower rhythm of Italian lakeside living.',
    },
    {
      id: 'rooms',
      text: 'Suites and villas with views of Lake Garda, among them pool villas, and suites whose terraces step straight into the resort’s natural bathing lake.',
    },
    {
      id: 'dining',
      text: 'Gourmet half board with Mediterranean cooking and an international touch, served in the glass-walled Panorama Restaurant. Bistro La Piazza is the casual alternative.',
    },
    {
      id: 'spa',
      text: 'Four pools (one for children, one for adults only, a sports pool and a natural bathing lake), several saunas with daily infusions in a Finnish event sauna, and treatments at the Onda Spa.',
    },
    {
      id: 'nearby',
      text: 'Lazise’s old town, with its Scaliger castle, medieval walls and small harbor, sits on the lake, and the waterfront promenade and boat trips start there.',
    },
  ],
  photos: [
    ...shots(
      '© Quellenhof Luxury Resort Lazise',
      'https://www.quellenhof-lazise.it/en/quellenhof-lazise/impressions',
      [
        {
          src: '/images/hotels/quellenhof-lazise/07-arrival.jpg',
          alt: 'The resort’s driveway at dusk, a stone wall with the Quellenhof sign and its fountain, olive trees and the suites beyond',
          width: 2560,
          height: 1657,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/quellenhof-lazise/08-reception.jpg',
          alt: 'The reception hall: a polished stone floor, low sofas, a lit marble wall and a gallery above',
          width: 2560,
          height: 1585,
          tab: 'hotel',
        },
        {
          src: '/images/hotels/quellenhof-lazise/02-suite-oliva.jpg',
          alt: 'A suite in gray and olive tones, a sofa, armchairs and the bed beyond',
          width: 2400,
          height: 1501,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/quellenhof-lazise/03-suite-terrace-bathing-lake.jpg',
          alt: 'A suite terrace with a whirlpool, stepping straight down to the resort’s bathing lake',
          width: 2400,
          height: 1394,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/quellenhof-lazise/09-penthouse-pool-villa.jpg',
          alt: 'The terrace of a Penthouse Pool Villa at sunset, a dining table, a sofa and the lake on the horizon',
          width: 2560,
          height: 1639,
          tab: 'rooms',
        },
        {
          src: '/images/hotels/quellenhof-lazise/04-panorama-restaurant.jpg',
          alt: 'The glass-walled Panorama Restaurant, white-laid tables and the evening sky outside',
          width: 2400,
          height: 1493,
          tab: 'dining',
        },
        {
          src: '/images/hotels/quellenhof-lazise/10-bistro-la-piazza.jpg',
          alt: 'Bistro La Piazza lit up at night, tables beneath a pergola and in the glass-fronted rooms above, palms in front',
          width: 2560,
          height: 1707,
          tab: 'dining',
        },
        // The resort's pool: the Spa & Wellness tab, and still the hotel's card.
        {
          src: '/images/hotels/quellenhof-lazise/01-resort-pool.jpg',
          alt: 'A long outdoor pool reflecting the sky at sunset, the resort’s glass pavilion beside it',
          width: 2400,
          height: 1549,
          tab: 'spa',
          card: true,
        },
        {
          src: '/images/hotels/quellenhof-lazise/05-onda-spa.jpg',
          alt: 'A dim rest room in the Onda Spa, deep loungers either side of a lit walkway',
          width: 2400,
          height: 1545,
          tab: 'spa',
        },
        {
          src: '/images/hotels/quellenhof-lazise/06-bathing-lake.jpg',
          alt: 'The natural bathing lake with a sandy shore and day beds, the resort’s suites behind',
          width: 2400,
          height: 2237,
          tab: 'spa',
        },
      ],
    ),
    // The hotel's own site shows Lazise only in agency photographs, so a
    // licensed photograph from Wikimedia Commons stands for the town.
    {
      src: '/images/journeys/jy-lazise-harbor.jpg',
      alt: 'Lazise’s harbor on Lake Garda, its pastel houses and café awnings along the quay',
      width: 2560,
      height: 1709,
      tab: 'nearby',
      credit: 'Photo of Lazise: Marie-Lan Nguyen, Wikimedia Commons, CC BY 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Harbour_Lazise_2015-09-06_n2.jpg',
      place: true,
    },
  ],
};
