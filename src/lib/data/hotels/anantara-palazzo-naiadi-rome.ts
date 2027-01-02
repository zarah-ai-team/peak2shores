import type { HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'anantara-palazzo-naiadi-rome',
  name: 'Anantara Palazzo Naiadi Rome',
  place: 'Rome',
  country: 'Italy',
  url: 'https://www.anantara.com/en/palazzo-naiadi-rome',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Set within a magnificent historic palazzo overlooking Piazza della Repubblica, Anantara Palazzo Naiadi Rome combines the grandeur of classical Roman architecture with contemporary luxury, exceptional hospitality and an elegant rooftop setting overlooking the Eternal City.',
    },
    {
      id: 'rooms',
      text: '232 rooms and suites in a Neoclassical style, in greens and golds with marble bathrooms; some look over the Baths of Diocletian, and suites add a balcony, an oversized Jacuzzi or a separate living room.',
    },
    {
      id: 'dining',
      text: 'INEO serves an innovative menu by chef Heros de Agostinis; SEEN by Olivier, on the roof, pairs Olivier Da Costa’s signature dishes with cocktails and views over Piazza della Repubblica.',
    },
    {
      id: 'spa',
      text: 'The Anantara Spa, a 24-hour fitness center and a rooftop pool with views over the city, open from May to September.',
    },
    {
      id: 'nearby',
      text: 'The hotel faces the Baths of Diocletian across Piazza della Repubblica, with the metro outside; the Spanish Steps, the Trevi Fountain and the Colosseum are close by, and the Monti district within walking distance.',
    },
  ],
  /* Photographs of Rome, not of the hotel (`place: true`): free stock
     photographs already on the site (Unsplash; credits.json, jy-dolce-rome-*).
     Their `credit` says what they show and names no one, so the pop-up prints
     no credit line (free stock is never credited on a page); their authors
     stay on /credits. St. Peter's leads, on the card and in the pop-up; the
     Colosseum, close by, stands under Nearby. A tab shows once a photograph
     is filed under it. */
  photos: [
    {
      src: '/images/journeys/jy-dolce-rome-st-peters.jpg',
      alt: 'St. Peter’s Basilica and the obelisk of St. Peter’s Square under a clear blue sky',
      width: 2560,
      height: 1710,
      tab: 'hotel',
      card: true,
      credit: 'Photo of Rome',
      source: 'https://unsplash.com/photos/st-peters-basilica-in-vatican-city-61rBB5NXuUw',
      place: true,
    },
    {
      src: '/images/journeys/jy-dolce-rome-colosseum.jpg',
      alt: 'The Colosseum in Rome in the blue hour before dawn, its arches lit from within under a cloudy sky',
      width: 2560,
      height: 1866,
      tab: 'nearby',
      credit: 'Photo of Rome',
      source: 'https://unsplash.com/photos/colosseum-arena-photography-VFRTXGw1VjU',
      place: true,
    },
  ],
};
