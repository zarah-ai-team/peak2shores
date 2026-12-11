import type { CardPhoto, JourneyBook } from '@/lib/journeyTypes';

/*
 * Swiss Elegance, Italian Lakes & Milanese Flair.
 * Its headline and tagline as in Marc’s flipbook (`book`, read through
 * data/flipbook.ts) and the photographs on its card (`cardPhotos`, read
 * through journeyCards.ts), the lead one first.
 */

export const book: JourneyBook = {
  title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
  tagline: 'Where Storybook Villages Meet Italy’s Stunning Contrasts',
};

// The same five photographs, in the order of the journey (Marc's review of
// December 2026: Lucerne stays first, and the 2nd and 3rd change places "so
// that the imagery follows the chronological progression of the journey"):
// Lucerne, the Jungfrau region's train at Grindelwald, Montreux, Zermatt's
// lake and the Matterhorn, and Isola Bella off Stresa. Montreux is the
// Chillon / Lake Geneva photograph Marc chose from his Drive (Ishika's notes
// of 28 November 2026), cropped to keep the whole castle on a 5:4 card.
export const cardPhotos: CardPhoto[] = [
  // Lucerne (as in placePhotos.ts)
  {
    src: '/images/drive/switzerland-lucerne-water-tower.jpg',
    alt: 'The Water Tower and Chapel Bridge on the Reuss in Lucerne, the old town behind',
  },
  // Grindelwald (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-grindelwald-train.jpg',
    alt: 'A red mountain train climbing through wildflower meadows below the snowy peaks and glaciers of the Jungfrau region',
    pos: '70% 50%',
  },
  // Montreux
  {
    src: '/images/drive/switzerland-montreux-chillon-castle.jpg',
    alt: 'Chillon Castle on the shore of Lake Geneva near Montreux, a swan on the clear blue water',
    pos: '78% 50%',
  },
  // Zermatt
  {
    src: '/images/journeys/jy-zermatt-matterhorn-lake.jpg',
    alt: 'The Matterhorn mirrored in a still alpine lake above Zermatt',
  },
  // Stresa (as in placePhotos.ts)
  {
    src: '/images/journeys/jy-stresa-isola-bella-aerial.jpg',
    alt: 'Isola Bella from the air, the Borromeo palace and its terraced gardens on Lake Maggiore, the Stresa shore and the Alps beyond',
  },
];
