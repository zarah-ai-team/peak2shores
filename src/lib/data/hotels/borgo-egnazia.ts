import type { HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'borgo-egnazia',
  name: 'Borgo Egnazia',
  place: 'Fasano',
  country: 'Italy',
  url: 'https://www.borgoegnazia.com/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Inspired by the timeless architecture of traditional Puglian villages, Borgo Egnazia offers an extraordinary sense of place, combining authentic regional character, exceptional hospitality and the relaxed elegance of Mediterranean living.',
    },
    {
      id: 'rooms',
      text: 'Three ways to stay: La Corte, rooms and suites in the spirit of a Puglian masseria; Il Borgo, rooms and casette among the lanes and squares of a village; and Le Case, private villas with gardens and their own pools.',
    },
    {
      id: 'dining',
      text: 'The cooking starts in the Borgo’s own gardens and with local producers: Puglian family recipes at La Frasca, the grill at Il Cannucciato, wood-fired pizza at A Pizzerì and fresh fish at Cala Masciola, the beach club, with cocktails of Puglian ingredients at the Bar del Portico.',
    },
    {
      id: 'spa',
      text: 'Vair, the spa, takes its name from the Puglian word for “true”, with treatments inspired by traditional Puglian practices. Four outdoor pools among stone and Mediterranean gardens, an indoor heated pool with a sauna and steam bath, and an open-air Technogym gym.',
    },
    {
      id: 'nearby',
      text: 'Cala Masciola, the Borgo’s private beach, is on the Adriatic, and the 18 holes of San Domenico Golf run between the countryside and the sea, past ancient olive groves and the ancient city of Egnathia. Alberobello, Ostuni and the Valle d’Itria lie inland.',
    },
  ],
  /* A photograph of the countryside around the stay, not of the hotel
     (`place: true`): trulli among the olive groves of the Valle d'Itria, a
     free stock photograph already on the site (Unsplash; credits.json,
     jy-dolce-valle-ditria-trulli). Its `credit` says what it shows and names
     no one, so the pop-up prints no credit line (free stock is never credited
     on a page); its author stays on /credits. It is upright, so `pos` keeps
     both groups of trulli in the card's and the pop-up's wide frames. A tab
     shows once a photograph is filed under it. */
  photos: [
    {
      src: '/images/journeys/jy-dolce-valle-ditria-trulli.jpg',
      alt: 'Trulli among olive groves and dry-stone walls in the Valle d’Itria countryside near Locorotondo',
      width: 2560,
      height: 3183,
      tab: 'hotel',
      card: true,
      pos: '50% 62%',
      credit: 'Photo of the Valle d’Itria',
      source:
        'https://unsplash.com/photos/traditional-conical-roof-houses-in-a-rural-landscape-ep_AoZTfy_M',
      place: true,
    },
  ],
};
