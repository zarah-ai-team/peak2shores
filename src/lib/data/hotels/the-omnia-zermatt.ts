import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'the-omnia-zermatt',
  name: 'The Omnia',
  place: 'Zermatt',
  country: 'Switzerland',
  url: 'https://the-omnia.com/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
      text: 'Perched high above the charming, car-free village of Zermatt, THE OMNIA is an exceptional mountain retreat where contemporary alpine elegance meets warm, intuitive hospitality. Recognized as Switzerland’s Leading Boutique Hotel for ten consecutive years.',
    },
    {
      id: 'rooms',
      text: 'Light-filled rooms and suites, each with a balcony facing the village, the Matterhorn or the rock, furnished with 20th-century design classics and pieces made in the Valais. Some have an open fireplace, a cedar tub, a bay-window bath or a private sauna.',
    },
    {
      id: 'dining',
      text: 'Dinner in the restaurant feels like an evening at a friend’s home, with seasonal Alpine cooking by chef Markian Barmettler (three forks from Falstaff). The sun terrace has the Matterhorn for a neighbor, and the lounge has art books and an open fire.',
    },
    {
      id: 'spa',
      text: 'A spa kept for hotel guests: an indoor-outdoor pool, saunas, floral and herbal steam rooms and an outdoor whirlpool facing the village and the Matterhorn, with treatments using Aesop and Farfalla products.',
    },
    {
      id: 'nearby',
      text: 'The lodge stands on its rock high above Zermatt’s rooftops, and its own taxi brings guests up from the railway station, the taxi terminal or the heliport.',
    },
  ],
  photos: shots('Photo: The Omnia, Zermatt', 'https://the-omnia.com/en/gallery', [
    {
      // Marc asked for a brighter photograph of the outside (28 Nov 2026):
      // the hotel's own, from its contact page, cut to a landscape frame
      // from its upright original. The card in place of 01.
      src: '/images/hotels/the-omnia-zermatt/07-lodge-and-matterhorn.jpg',
      alt: 'The Omnia’s timber-clad lodge and glass tower beneath the snow-capped Matterhorn on a clear day',
      width: 2221,
      height: 1665,
      tab: 'hotel',
      card: true,
      source: 'https://the-omnia.com/en/contact',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/01-lodge-above-zermatt.jpg',
      alt: 'The Omnia on its rock above the old timber chalets of Zermatt, a sheer cliff and larch forest behind',
      width: 2560,
      height: 1807,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/03-suite-living-room.jpg',
      alt: 'A suite’s living room, a curved sofa in the sunlight and tall windows onto the snowy roofs of Zermatt',
      width: 2560,
      height: 1715,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/08-design-double-room.jpg',
      alt: 'A Design Double Room: a wide bed with a dark throw, pale wood floors and white curtains across tall windows',
      width: 2560,
      height: 1707,
      tab: 'rooms',
      source: 'https://the-omnia.com/en/stay',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/04-restaurant.jpg',
      alt: 'The restaurant’s wooden tables beneath a timber ceiling, a fire burning in a stone wall',
      width: 2560,
      height: 1707,
      tab: 'dining',
      source: 'https://the-omnia.com/en/dine',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/09-lounge.jpg',
      alt: 'The lounge: leather armchairs around an open fire in a stone chimney, bookshelves behind',
      width: 2560,
      height: 1707,
      tab: 'dining',
      source: 'https://the-omnia.com/en/dine',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/02-whirlpool-and-matterhorn.jpg',
      alt: 'A guest in the lodge’s outdoor whirlpool, looking across Zermatt to the Matterhorn',
      width: 2560,
      height: 1707,
      tab: 'spa',
      // The water stays in a low window's wide frame.
      pos: '50% 65%',
      source: 'https://the-omnia.com/en/relax',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/05-indoor-pool.jpg',
      alt: 'The indoor pool lit turquoise at night, glass walls looking out to the lights of the village',
      width: 2560,
      height: 1707,
      tab: 'spa',
      source: 'https://the-omnia.com/en/relax',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/06-zermatt-at-night.jpg',
      alt: 'Zermatt at night under falling snow, its lit church and snowy chalet roofs seen from above',
      width: 2560,
      height: 1715,
      tab: 'nearby',
    },
    {
      src: '/images/hotels/the-omnia-zermatt/10-matterhorn.jpg',
      alt: 'The Matterhorn wrapped in cloud above snowy slopes and larch forest',
      width: 2560,
      height: 1440,
      tab: 'nearby',
      source: 'https://the-omnia.com/en',
    },
  ]),
};
