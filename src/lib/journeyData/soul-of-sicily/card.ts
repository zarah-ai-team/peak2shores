import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * The Soul of Sicily.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

// The title of Marc's brief of 27 November 2026; the subtitle of his review
// of December 2026, in place of "Ancient Wonders, Timeless Traditions &
// Mediterranean Beauty".
export const book: JourneyBook = {
  title: 'The Soul of Sicily',
  tagline: 'A Timeless Mediterranean Love Affair',
};

// The route in order, from Marc's Drive: Palermo, Monreale (part of the
// Palermo stay), Cefalù, the Valley of the Temples and Taormina's theatre.
// The fourth is the Agrigento photograph Marc linked in his review of
// December 2026.
export const cardPhotos: CardPhoto[] = [
  {
    src: '/images/drive/italy-palermo-maiolica-dome.jpg',
    alt: 'A maiolica-tiled dome above the rooftops and churches of Palermo, the mountains beyond',
    pos: '70% 50%',
  },
  {
    src: '/images/drive/italy-monreale-cloister.jpg',
    alt: 'Carved columns and arches in the cloister of Monreale Cathedral, the bell tower beyond',
  },
  // Cefalù (as in placePhotos.ts)
  {
    src: '/images/drive/italy-cefalu-aerial.jpg',
    alt: 'Cefalù on its headland below the cliffs of La Rocca, the turquoise sea around it',
  },
  // Agrigento, from Marc's Drive
  {
    src: '/images/drive/italy-agrigento-temple-of-concordia-aerial.jpg',
    alt: 'The Temple of Concordia in the Valley of the Temples, Agrigento, seen from the air',
  },
  {
    src: '/images/drive/italy-taormina-teatro-antico.jpg',
    alt: 'The Teatro Antico of Taormina on its hilltop above the coast and Isola Bella',
  },
];
