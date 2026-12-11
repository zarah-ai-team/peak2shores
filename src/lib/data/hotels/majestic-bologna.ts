import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'majestic-bologna',
  name: 'Grand Hotel Majestic già Baglioni',
  place: 'Bologna',
  country: 'Italy',
  url: 'https://grandhotelmajestic.duetorrihotels.com/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026, paragraph 1353).
      text: 'Discover the timeless elegance of one of Bologna’s most distinguished grand hotels, where historic architecture, refined interiors and authentic Italian hospitality provide an exceptional setting from which to explore the cultural and culinary heart of Emilia-Romagna.',
    },
    {
      id: 'rooms',
      text: '106 rooms furnished in Venetian and 19th-century French style with antique pieces. Suites are named after artists such as Giambologna and Guido Reni, and the Giuseppe Verdi Royal Suite after the composer.',
    },
    {
      id: 'dining',
      text: 'I Carracci serves Emilian cooking beneath a 16th-century vaulted ceiling frescoed by the school of the Carracci brothers. Café Marinetti has a pianist, and the hotel keeps a historic wine cellar.',
    },
    {
      id: 'nearby',
      text: 'Bologna’s cathedral, museums, theaters and galleries are a short walk away.',
    },
  ],
  photos: shots(
    '© Grand Hotel Majestic già Baglioni',
    'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/rooms-suites',
    [
      {
        src: '/images/hotels/majestic-bologna/07-hall-fireplace.jpg',
        alt: 'A porter with a luggage trolley, a guest perched on it, beside a marble fireplace and painted wall panels in the hotel’s hall',
        width: 1440,
        height: 800,
        tab: 'hotel',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
      },
      {
        src: '/images/hotels/majestic-bologna/03-frescoed-ceiling.jpg',
        alt: 'A painted Renaissance ceiling with mythological figures in an ornate frame',
        width: 1440,
        height: 800,
        tab: 'hotel',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
      },
      // A suite's terrace, so it belongs with the rooms; it stays the hotel's card.
      {
        src: '/images/hotels/majestic-bologna/01-terrace-over-bologna.jpg',
        alt: 'A suite’s private terrace among plants, Bologna’s red rooftops and towers beyond',
        width: 1440,
        height: 800,
        tab: 'rooms',
        card: true,
      },
      {
        src: '/images/hotels/majestic-bologna/02-junior-suite.jpg',
        alt: 'A Junior Suite with a canopied bed, silk drapes and antique furniture',
        width: 1440,
        height: 800,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/majestic-bologna/08-suite.jpg',
        alt: 'A suite in gold damask: tulips and armchairs among white columns, the bed beneath a canopy beyond',
        width: 1440,
        height: 800,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/majestic-bologna/04-i-carracci.jpg',
        alt: 'The I Carracci restaurant, round tables laid beneath a frescoed vaulted ceiling',
        width: 1440,
        height: 800,
        tab: 'dining',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/i-carracci-restaurant',
      },
      {
        src: '/images/hotels/majestic-bologna/05-majestic-terraces.jpg',
        alt: 'Diners at candlelit tables on a garden terrace at night, chandeliers hanging among the greenery',
        width: 1440,
        height: 800,
        tab: 'dining',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/majestic-terraces',
      },
      {
        src: '/images/hotels/majestic-bologna/09-cafe-marinetti.jpg',
        alt: 'Café Marinetti beneath a stained-glass skylight, yellow velvet armchairs between marble columns',
        width: 1440,
        height: 800,
        tab: 'dining',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/cafe-marinetti',
      },
      {
        src: '/images/hotels/majestic-bologna/06-bologna-from-above.jpg',
        alt: 'Looking straight down from a tower onto Bologna’s streets and red-brick rooftops',
        width: 1440,
        height: 800,
        tab: 'nearby',
        source:
          'https://grandhotelmajestic.duetorrihotels.com/en/luxury-hotel-italy-5-stars-bologna/hotel',
      },
    ],
  ),
};
