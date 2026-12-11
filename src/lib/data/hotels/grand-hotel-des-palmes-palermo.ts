import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'grand-hotel-des-palmes-palermo',
  name: 'Grand Hotel et des Palmes',
  place: 'Palermo',
  country: 'Italy',
  url: 'https://despalmes.mangias.com/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 4 December 2026).
      text: 'An elegant historic grand hotel in the heart of Palermo, where beautifully restored interiors, refined hospitality and timeless Sicilian sophistication reflect the city’s rich aristocratic heritage.',
    },
    {
      id: 'rooms',
      text: '100 rooms and suites in the spirit of the Belle Époque, with velvet, inlaid wood and marble, some with a private terrace above the old streets. The 156 m² Richard Wagner Suite has stucco and gold leaf, a crystal chandelier and a grand piano that once belonged to the composer.',
    },
    {
      id: 'dining',
      text: 'In winter the Des Palmes Neobistrot and the Sensus Mixology Bar bring Sicilian cooking and signature cocktails to the Salone degli Specchi, the Ingham family’s old ballroom. The Ouverture Terrace above Palermo’s rooftops, where chef Giuseppe Sole cooks with the seasons and the bar moves in summer, opens for summer 2027.',
    },
    {
      id: 'nearby',
      text: 'The hotel is a starting point for Palermo’s historic center: the Cathedral, the gold mosaics of the Palatine Chapel, Teatro Massimo, the Quattro Canti and the Ballarò, Vucciria and Capo markets. The concierge arranges private transfers, guided tours and tailor-made itineraries.',
    },
  ],
  photos: [
    ...shots('© Grand Hotel et Des Palmes', 'https://despalmes.mangias.com/en', [
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/01-marble-hall.jpg',
        alt: 'The hotel’s entrance hall: stone columns, curving marble steps, a small fountain and a white marble statue before a gilded mirror',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/07-grand-hall.jpg',
        alt: 'The hotel’s columned hall: a long patterned carpet, marble steps and an arched doorway into a further salon',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/05-piano-salon.jpg',
        alt: 'A long salon beneath a coffered wooden ceiling, a grand piano among plum velvet armchairs and tall windows onto green plants',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      // The Rooms open on a bedroom (Marc's review of 4 December 2026: the
      // Richard Wagner Suite's salon is "not a sleeping room").
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/03-junior-suite.jpg',
        alt: 'A Junior Suite in soft gray, a velvet sofa and black-and-gold furniture beside the king-size bed',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://despalmes.mangias.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/02-richard-wagner-suite.jpg',
        alt: 'The Richard Wagner Suite beneath a crystal chandelier and gilded stucco, a grand piano by the windows and the bed beyond the sitting area',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://despalmes.mangias.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/08-deluxe-room-terrace.jpg',
        alt: 'A Deluxe Room’s doors open onto its private terrace, a table and chairs above Palermo’s rooftops',
        width: 2560,
        height: 1707,
        tab: 'rooms',
        source: 'https://despalmes.mangias.com/en/rooms-and-suites',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/04-salone-degli-specchi-bar.jpg',
        alt: 'The bar of the Salone degli Specchi framed by drawn curtains and gilded mirror panels, bottles lit on glass shelves',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://despalmes.mangias.com/en/restaurants',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/06-ouverture-terrace.jpg',
        alt: 'The Ouverture Terrace laid under an awning, Palermo’s rooftops, domes and bell towers and the mountains beyond',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source: 'https://despalmes.mangias.com/en/restaurants',
      },
      {
        src: '/images/hotels/grand-hotel-des-palmes-palermo/09-ouverture-terrace-lounge.jpg',
        alt: 'Sofas with mustard and blue cushions among potted shrubs on the Ouverture Terrace, the mountains above Palermo beyond',
        width: 2560,
        height: 1709,
        tab: 'dining',
        source: 'https://despalmes.mangias.com/en/restaurants',
      },
    ]),
    // The hotel's site shows Palermo only in stock photographs, so a licensed
    // photograph from Wikimedia Commons stands for the town.
    {
      src: '/images/journeys/jy-palermo-quattro-canti.jpg',
      alt: 'The Quattro Canti in Palermo, its baroque corner facades with fountains and statues, Via Maqueda beyond',
      width: 2560,
      height: 1674,
      tab: 'nearby',
      credit: 'Photo of Palermo: Bengt Nyman, Wikimedia Commons, CC BY 2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Palermo_0613_2013.jpg',
      place: true,
    },
  ],
};
