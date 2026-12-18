import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * China Reimagined.
 * Its headline and tagline (`book`, read through data/flipbook.ts) and the
 * photographs on its card (`cardPhotos`, read through journeyCards.ts), the
 * lead one first.
 */

// The one tagline, the same on the card, the page's hero and the Journey
// Book (the client's copy document of 5 December 2026, page 82).
export const book: JourneyBook = {
  title: 'China Reimagined',
  tagline: 'Where Ancient Wonders Meet Modern Marvels',
};

/* The client asks for five on the card, in the order of the route: the Great
   Wall, the Terracotta Warriors, the giant pandas, the Three Gorges and the
   Bund at night (page 82). All five are from the client's library of 17
   December 2026. It has no Terracotta Warriors: Xi'an's Tang Paradise at
   night stands second (PICTURE WANTED). The fourth, Marc's picture of a
   gorge, is 1200 pixels wide: enough for a card, never for its lead. No file
   twice: the card's pictures are told apart by their file. */
export const cardPhotos: CardPhoto[] = [
  {
    src: '/images/drive/china-great-wall-watchtower-sunset.jpg',
    alt: 'The Great Wall of China climbing over green hills to a watchtower as the sun sets behind the mountains',
  },
  // Xi'an, in place of the Terracotta Warriors
  {
    src: '/images/drive/china-xian-tang-paradise-night.jpg',
    alt: 'A pavilion in Tang Paradise park, Xi’an, lit in gold against the night sky',
  },
  // Chengdu
  {
    src: '/images/drive/china-chengdu-giant-pandas-resting.jpg',
    alt: 'Two giant pandas resting side by side on a platform of logs in Chengdu',
  },
  // The Yangtze
  {
    src: '/images/drive/china-yangtze-gorge-green-river-boats.jpg',
    alt: 'Small boats on a green river winding between steep, forest-covered cliffs in the gorges of the Yangtze',
  },
  // Shanghai at night, across the Huangpu from the Bund
  {
    src: '/images/drive/china-shanghai-huangpu-night-skyline.jpg',
    alt: 'The lit towers of Lujiazui in Shanghai at night, seen across the Huangpu River, with an illuminated cruise boat on the water',
    pos: '12% 50%',
  },
];
