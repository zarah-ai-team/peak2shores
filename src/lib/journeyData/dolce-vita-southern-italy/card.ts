import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * La Dolce Vita in Southern Italy.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

// The title of Marc's email of 27 November 2026; the tagline of his review
// of December 2026, in place of "From Puglia to the Amalfi Coast and the
// Allure of Capri".
export const book: JourneyBook = {
  title: 'Experience La Dolce Vita in Southern Italy',
  short: 'La Dolce Vita in Southern Italy',
  tagline: 'A celebration of Italian heritage, coastal beauty and the art of living well.',
};

// The five photographs as Marc sets them out in his review of December
// 2026, each link as he gives it: the photograph he links for the 1st
// (Polignano a Mare from the air), the one he links for the 2nd
// (Alberobello's trulli), then Matera, moved from 2nd to 3rd, Positano and
// the Faraglioni.
export const cardPhotos: CardPhoto[] = [
  // Polignano a Mare, from Marc's Drive
  {
    src: '/images/drive/italy-polignano-a-mare-aerial.jpg',
    alt: 'Polignano a Mare’s white old town on cliffs above the cove of Lama Monachile, seen from the air',
    pos: '38% 48%',
  },
  // Alberobello, from Marc's Drive
  {
    src: '/images/drive/italy-alberobello-trulli-street.jpg',
    alt: 'Trulli with conical stone roofs lining a street in Alberobello, Puglia',
    pos: '58% 38%',
  },
  // Matera (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-dolce-matera-sassi.jpg',
    alt: 'The Sassi of Matera on the edge of its ravine, the cathedral bell tower above, under a blue sky',
  },
  {
    src: '/images/journeys/jy-dolce-positano.jpg',
    alt: 'Positano’s colorful houses climbing the cliff above its beach, boats on the blue sea',
  },
  // Capri (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-dolce-capri-faraglioni-from-above-tragara.jpg',
    alt: 'The Faraglioni rising from the blue sea off Capri, seen from the pine-clad cliffs, boats around them',
  },
];
