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
      text: 'Discover the timeless elegance of one of Bologna’s most distinguished grand hotels, where historic architecture, refined interiors and authentic Italian hospitality provide an exceptional setting from which to explore the cultural and culinary heart of Emilia-\u2060Romagna.',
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
  // The hotel’s own photographs, from the library the client sent on 13 December
  // 2026. Her list gives no credit line for this hotel, so the earlier one stays.
  // The library is a folder shared with us, not a public page, so the source
  // named here is the hotel’s website (a record is sent to the browser).
  photos: shots(
    '© Grand Hotel Majestic già Baglioni',
    'https://grandhotelmajestic.duetorrihotels.com/en',
    [
      {
        // The card: the hotel itself, its hall with the chandelier and the
        // staircase, which every guest walks through. The library has no
        // photograph of the building from the street.
        src: '/images/hotels/majestic-bologna/10-hall.jpg',
        alt: 'The hotel’s hall: a glass chandelier over a marble floor and a gilded table, the reception desk and a red-carpeted staircase behind white columns',
        width: 2304,
        height: 1536,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/majestic-bologna/11-galleria.jpg',
        alt: 'The Galleria, the hotel’s long gallery: a marble floor between gilded mirrors and tall curtained windows, palms at the far end',
        width: 1988,
        height: 1326,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/majestic-bologna/12-winter-garden.jpg',
        alt: 'The Winter Garden: glass-topped tables and black wicker chairs, set with coffee, juice and fruit, a garden scene painted on the walls',
        width: 2048,
        height: 1366,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/majestic-bologna/13-lobby-trolley.jpg',
        alt: 'A porter with a luggage trolley, a guest perched on it, beside a marble fireplace and painted wall panels in the hotel’s hall',
        width: 2560,
        height: 2048,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/majestic-bologna/14-grand-deluxe-room.jpg',
        alt: 'A Grand Deluxe room: a bed with a padded headboard, silver-gray patterned curtains, a glass chandelier and an inlaid chest of drawers',
        width: 1728,
        height: 1152,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/majestic-bologna/15-presidential-suite-giambologna.jpg',
        alt: 'The Giambologna Presidential Suite: a canopied bed beside a white column, gold patterned walls and tulips in the foreground, a second room through the open doors',
        width: 2048,
        height: 1366,
        tab: 'rooms',
      },
      // A suite’s terrace, so it belongs with the rooms (it was the card until
      // 17 December 2026; a card shows the hotel, not one suite’s terrace).
      {
        src: '/images/hotels/majestic-bologna/16-art-deco-terrace.jpg',
        alt: 'The Art Deco Terrace, a suite’s private terrace: cushioned iron seats and a table set with two glasses of wine, Bologna’s rooftops and brick towers beyond',
        width: 2560,
        height: 1708,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/majestic-bologna/17-i-carracci.jpg',
        alt: 'The I Carracci restaurant: round tables in white cloths beneath a frescoed vaulted ceiling, a palm at the center of the room',
        width: 2560,
        height: 1863,
        tab: 'dining',
      },
      {
        src: '/images/hotels/majestic-bologna/18-cafe-marinetti.jpg',
        alt: 'Café Marinetti: the bar and its yellow armchairs on a marble floor, tall columns beneath a stained-glass skylight beyond',
        width: 2048,
        height: 1366,
        tab: 'dining',
      },
      {
        src: '/images/hotels/majestic-bologna/19-wine-cellar.jpg',
        alt: 'The hotel’s wine cellar, the Enoteca Morandi: a long table laid with candelabra beneath a brick vault, bottles on wooden shelves along both walls',
        width: 2023,
        height: 1349,
        tab: 'dining',
      },
      // The library has no photograph of the town, so Nearby keeps the one from the hotel’s website.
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
