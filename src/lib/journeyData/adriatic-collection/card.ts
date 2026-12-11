import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * The Adriatic Collection.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

// The tagline of Marc's review of December 2026, in place of "From Venice
// to Dubrovnik".
export const book: JourneyBook = {
  title: 'The Adriatic Collection',
  tagline: 'Timeless cities, hidden coves and the magic of the Adriatic.',
};

// The route in order, Venice to Dubrovnik. Dubrovnik keeps its walls (its
// page points at the view from Mount Srđ).
export const cardPhotos: CardPhoto[] = [
  // Venice (as in placePhotos.ts)
  {
    src: '/images/ac-venice.jpg',
    alt: 'The Grand Canal in Venice, the domes of Santa Maria della Salute beyond',
  },
  // Rovinj (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-rovinj.jpg',
    alt: 'Rovinj’s old town on its peninsula, the bell tower of St Euphemia above the Adriatic',
  },
  // Split (as in placePhotos.ts)
  {
    src: '/images/drive/croatia-split-waterfront.jpg',
    alt: 'Split’s old town and harbor from above',
  },
  // Hvar (as in placePhotos.ts)
  {
    src: '/images/drive/croatia-hvar-harbour.jpg',
    alt: 'Hvar town harbor and the Pakleni Islands beyond',
  },
  {
    src: '/images/drive/croatia-dubrovnik-old-town-walls.jpg',
    alt: 'Dubrovnik’s walls and the Lovrijenac fortress above clear Adriatic water',
  },
];
