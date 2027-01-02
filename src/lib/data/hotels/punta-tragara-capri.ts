import type { HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'punta-tragara-capri',
  name: 'Hotel Punta Tragara',
  place: 'Capri',
  country: 'Italy',
  url: 'https://www.manfredihotels.com/en/punta-tragara/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Perched above Capri’s spectacular coastline overlooking the iconic Faraglioni, Punta Tragara captures the timeless glamour of the island through its distinctive architecture, intimate atmosphere and extraordinary Mediterranean setting.',
    },
    {
      id: 'rooms',
      text: 'Suites with private terraces looking out to the sea and the Faraglioni; the largest, the Pegaso Suite, has a panoramic terrace on the rooftop.',
    },
    {
      id: 'dining',
      text: 'Le Monzù restaurant, The Grill by the pool and the Tragara Club cocktail bar.',
    },
    {
      id: 'spa',
      text: 'Two freshwater pools, one of them heated with massage jets, and a fitness area by the garden.',
    },
    {
      id: 'nearby',
      text: 'Capri’s Piazzetta is a few minutes away, and the Faraglioni rise from the sea before the hotel.',
    },
  ],
  /* Photographs of Capri, not of the hotel (`place: true`): free stock
     photographs already on the site (Unsplash; credits.json, jy-dolce-*).
     Their `credit` says what they show and names no one, so the pop-up prints
     no credit line (free stock is never credited on a page; Ishika,
     13 December 2026; the client's list of 21 December 2026, A10). Their
     authors stay on /credits. The Faraglioni lead, on the card and in the
     pop-up, in a picture the journey's page shows nowhere else. */
  photos: [
    {
      src: '/images/journeys/jy-dolce-capri-faraglioni-arch-boat.jpg',
      alt: 'A small yellow boat passing beneath the arch of one of Capri’s Faraglioni, the island’s cliffs beyond',
      width: 2560,
      height: 1765,
      tab: 'hotel',
      card: true,
      credit: 'Photo of Capri',
      source: 'https://unsplash.com/photos/boat-near-island-swJhB7hq2XA',
      place: true,
    },
    {
      src: '/images/journeys/jy-dolce-capri-marina-dusk.jpg',
      alt: 'Capri’s Marina Grande at dusk, the waterfront lit beneath the island’s cliffs and boats moored in the harbor',
      width: 2560,
      height: 1440,
      tab: 'nearby',
      credit: 'Photo of Capri',
      source:
        'https://unsplash.com/photos/boats-in-a-harbor-with-a-coastal-town-at-dusk-bfprcSYG85o',
      place: true,
    },
  ],
};
