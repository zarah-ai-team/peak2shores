import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'schweizerhof-luzern',
  name: 'Hotel Schweizerhof Luzern',
  place: 'Lucerne',
  country: 'Switzerland',
  url: 'https://www.schweizerhof-luzern.ch/en',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
      text: 'Gracing the shores of Lake Lucerne since 1845, this legendary five-star hotel embodies timeless Swiss elegance and generations of family hospitality. Once a retreat for Mark Twain, Leo Tolstoy and Richard Wagner, it remains an enchanting landmark at the heart of Lucerne’s vibrant cultural scene.',
    },
    {
      id: 'rooms',
      text: '101 rooms and suites of 25 to 65 m², each telling the story of someone who stayed here. The Lucerne Luxury Suites look straight out over the lake to the mountains, some from a balcony.',
    },
    {
      id: 'dining',
      text: 'Brasserie VICO brings French brasserie classics and Swiss and international dishes to the hotel’s historic rooms, and the Schweizerhof Bar has piano music every day and a sun terrace in summer. VILLA Schweizerhof, the hotel’s restaurant in a lakeside park, holds 13 Gault&Millau points.',
    },
    {
      id: 'spa',
      text: 'A wellness area on the fifth floor with a Finnish sauna, a bio sauna and experience showers looking out over Lake Lucerne, massages by appointment and a Technogym fitness room.',
    },
    {
      id: 'nearby',
      text: 'The hotel stands on the Schweizerhofquai: the car-free Old Town, the Chapel Bridge, the KKL and the lake steamers toward Mount Rigi and Mount Pilatus are all a walk away.',
    },
  ],
  // The hotel's own media library, with the credit line as the client gives it
  // (Ishika's Content Library email of 13 Dec 2026).
  photos: shots(
    'Photo: Hotel Schweizerhof Luzern',
    'https://www.schweizerhof-luzern.ch/en/contact/media',
    [
      {
        // The card: the client's copy document of 5 Dec 2026 (page 27, the
        // hotel cards of Swiss Elegance) says "Keep photo" for Lucerne. The
        // hotel's own blue-hour photograph from its website, as before; the
        // media library's photographs follow.
        src: '/images/hotels/schweizerhof-luzern/01-hotel-at-blue-hour.jpg',
        alt: 'Hotel Schweizerhof Luzern lit up at dusk on the Schweizerhofquai, its facade and the Swiss flag reflected in Lake Lucerne',
        width: 2560,
        height: 1702,
        tab: 'hotel',
        card: true,
        source: 'https://www.schweizerhof-luzern.ch/en',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/12-hotel-from-the-lake.jpg',
        alt: 'Hotel Schweizerhof Luzern from Lake Lucerne on a clear day: its white facade and the Swiss flag above the tree-lined quay and a stone landing stage',
        width: 2560,
        height: 1867,
        tab: 'hotel',
        pos: '50% 10%',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/13-quay-lake-and-pilatus.jpg',
        alt: 'The view along the Schweizerhofquai: the hotel and its Swiss flag on the right, Lake Lucerne on the left, the old town and snow-capped Mount Pilatus beyond',
        width: 2560,
        height: 1522,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/14-lobby.jpg',
        alt: 'The lobby: pink marbled columns beneath a white stucco ceiling, a patterned tiled floor and the red-carpeted staircase',
        width: 2560,
        height: 2072,
        tab: 'hotel',
        pos: '50% 70%',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/15-deluxe-double-room.jpg',
        alt: 'A Deluxe Double Room: a bed with a purple throw, purple armchairs, a round mirror and two tall windows',
        width: 2560,
        height: 1706,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/16-lifestyle-junior-suite.jpg',
        alt: 'A Lifestyle Junior Suite: a bed with a blue bench at its foot, a handwritten line on the wall above it, a desk and armchairs by the window',
        width: 2560,
        height: 1706,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/17-lucerne-luxury-suite.jpg',
        alt: 'A Lucerne Luxury Suite: a crystal chandelier, a gilt-framed mirror, a chaise longue and a paddle steamer drawn on the wall above the bed',
        width: 2560,
        height: 1706,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/18-brasserie-vico.jpg',
        alt: 'Brasserie VICO: laid tables, blue banquettes and tan chairs beneath a stucco ceiling and crystal chandeliers',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/19-schweizerhof-bar.jpg',
        alt: 'The Schweizerhof Bar: stools around the bar on a parquet floor, chandeliers and a mirrored ceiling above',
        width: 2560,
        height: 1857,
        tab: 'dining',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/20-breakfast.jpg',
        alt: 'A breakfast table at the hotel: croissants and rolls, fruit, cheese and cold cuts, with orange juice, sparkling wine and coffee',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/21-sauna.jpg',
        alt: 'The sauna: pale wooden benches, small lights like stars in the ceiling and a window onto the lake',
        width: 2560,
        height: 1706,
        tab: 'spa',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/22-fitness-room.jpg',
        alt: 'The fitness room: an exercise bike and cross trainers in a bright white room, a woman exercising at the wall bars behind them',
        width: 2560,
        height: 1707,
        tab: 'spa',
      },
      {
        src: '/images/hotels/schweizerhof-luzern/23-lakefront-and-hofkirche.jpg',
        alt: 'Lucerne’s lakefront in sunshine: the Schweizerhofquai and a jetty, boats moored along the shore and the twin spires of the Hofkirche',
        width: 2560,
        height: 1707,
        tab: 'nearby',
      },
    ],
  ),
};
