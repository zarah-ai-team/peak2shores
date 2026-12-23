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
  /* Marc's picture of the hotel leads, on the card and in the pop-up (his
     review of 9 December 2026: the picture linked under its description;
     taken to be the hotel's own, so its line reads "Photos © Hotel Punta
     Tragara"). Free stock photographs of Capri already on the site follow
     (Unsplash; credits.json, jy-dolce-*): their `credit` says what they show
     and names no one, so the pop-up prints no line for them (free stock is
     never credited; Ishika, 13 December 2026; brought in line with the
     client's list of 21 December 2026, A10). Their authors stay on
     /credits. */
  photos: [
    {
      src: '/images/drive/italy-capri-punta-tragara-aerial.jpg',
      alt: 'Hotel Punta Tragara from above, its terracotta terraces and pools on the cliff before the Faraglioni and the deep-blue sea',
      width: 1600,
      height: 1199,
      tab: 'hotel',
      card: true,
      credit: '© Hotel Punta Tragara',
      source: 'https://www.manfredihotels.com/en/punta-tragara/',
    },
    {
      src: '/images/journeys/jy-dolce-capri-faraglioni-from-above-tragara.jpg',
      alt: 'The Faraglioni rising from the blue sea off Capri, seen from the pine-clad cliffs, boats around them',
      width: 2560,
      height: 1711,
      tab: 'hotel',
      credit: 'Photo of Capri',
      source:
        'https://unsplash.com/photos/a-rocky-coast-line-with-faraglioni-in-the-background-bcZLfIGvMe8',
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
