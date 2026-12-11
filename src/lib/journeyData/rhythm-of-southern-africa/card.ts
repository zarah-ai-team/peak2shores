import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * The Rhythm of Southern Africa.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

// Marc's review of 9 December 2026: the journey page's tagline (paragraph
// 551). He names no other line for the card, so the card, the menu and the
// Journey Book carry the page's (one tagline everywhere).
export const book: JourneyBook = {
  title: 'The Rhythm of Southern Africa',
  tagline: 'From the shores of Cape Town to the wild heart of Africa.',
};

// The route in order (Marc's review of December 2026: "make Cape Town the
// 1st picture so we keep things in the right order. Zambezi Sunset moves to
// 4th position"): Cape Town, the Winelands, Kapama in Greater Kruger, the
// Zambezi at sunset and Victoria Falls.
export const cardPhotos: CardPhoto[] = [
  // Cape Town (as in placePhotos.ts)
  {
    src: '/images/drive/south-africa-lions-head-table-mountain.jpg',
    alt: 'Lion’s Head and the Atlantic seaboard seen from the top of Table Mountain',
  },
  // Cape Winelands (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-africa-franschhoek-vineyard.jpg',
    alt: 'Rows of vines in a Franschhoek vineyard below the mountains of the Cape Winelands',
  },
  // Greater Kruger (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-africa-kapama-lion.jpg',
    alt: 'A male lion resting in the long grass below acacia trees on Kapama Private Game Reserve',
  },
  // The Zambezi at sunset, from Marc's Drive
  {
    src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
    alt: 'Boats on the Zambezi as the sun sets red over the river',
    pos: '55% 50%',
  },
  // Victoria Falls (as in placePhotos.ts)
  {
    src: '/images/home/hotel-palm-river-victoria-falls.jpg',
    alt: 'Victoria Falls and the Victoria Falls Bridge from the air, spray rising from the gorge',
  },
];
