import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * Italy Uncovered.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

// The tagline Marc approved on 8 December 2026 (the client's list of 21
// December 2026): the same line on the journey card and, through
// `flyer.tagline` in journey.ts, under the title in the page's hero.
export const book: JourneyBook = {
  title: 'Italy Uncovered',
  tagline: 'Discovering Italy Through Its Flavors, Craftsmanship & Timeless Beauty',
};

// The route in order. The first photograph was Sirmione's castle on Lake
// Garda, not Emilia-Romagna: the flyer's Bologna photograph opens the card
// instead, with the traveler's face kept in the crop. The second, Motor
// Valley, is the photograph Marc linked in his review of December 2026 "to
// be consistent with flyer and other content/material", cropped toward the
// foot of the picture so the whole car sits above the card's fade.
export const cardPhotos: CardPhoto[] = [
  {
    src: '/images/home/italian-experience.jpg',
    alt: 'A smiling traveler holding a board of prosciutto and an aperitivo in an Italian salumeria',
    pos: '50% 20%',
  },
  // Motor Valley, from Marc's Drive
  {
    src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
    alt: 'A red Ferrari parked on a square in front of pastel Italian houses with green shutters',
    pos: '55% 80%',
  },
  // Lake Garda: the card keeps the photograph it had. Marc's review of
  // December 2026 keeps all five of the card's pictures but the second
  // (paragraphs 1069 and 1080); his panorama of Sirmione leads Lake Garda
  // on the journey's own page and on Destinations instead (paragraph 1121).
  {
    src: '/images/ie-garda.jpg',
    alt: 'The Sirmione peninsula reaching into turquoise water on Lake Garda, seen from above',
  },
  // Verona (as in placePhotos.ts)
  {
    src: '/images/home/jr-italy-verona-arena.jpg',
    alt: 'The Roman Arena on Piazza Bra in Verona at dawn, the pastel houses of the square beside it',
  },
  // Venice (as in placePhotos.ts)
  {
    src: '/images/ac-venice.jpg',
    alt: 'The Grand Canal in Venice, the domes of Santa Maria della Salute beyond',
  },
];
