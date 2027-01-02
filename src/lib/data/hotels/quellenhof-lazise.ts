import type { HotelRecord } from '../hotelTypes';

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
  /* A photograph of the town, not of the hotel (`place: true`): Lazise's
     harbor on Lake Garda, a licensed photograph from Wikimedia Commons. Its
     license asks for its author's name, so the pop-up prints its line. A tab
     shows once a photograph is filed under it. */
  photos: [
    {
      src: '/images/journeys/jy-lazise-harbor.jpg',
      alt: 'Lazise’s harbor on Lake Garda, its pastel houses and café awnings along the quay',
      width: 2560,
      height: 1709,
      tab: 'hotel',
      card: true,
      credit: 'Photo of Lazise: Marie-Lan Nguyen, Wikimedia Commons, CC BY 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Harbour_Lazise_2015-09-06_n2.jpg',
      place: true,
    },
  ],
};
