import type { JourneyRates } from '@/lib/data/journeyRateTypes';
import type { CardPhoto, Journey, JourneyBook } from '@/lib/journeyTypes';
import * as rhythmOfSouthernAfrica from './rhythm-of-southern-africa';
import * as swissElegance from './swiss-elegance';
import * as italyUncovered from './italy-uncovered';
import * as adriaticCollection from './adriatic-collection';
import * as dolceVitaSouthernItaly from './dolce-vita-southern-italy';
import * as soulOfSicily from './soul-of-sicily';
import * as chinaReimagined from './china-reimagined';

/**
 * Everything the site holds about one journey, a folder each: its record
 * (journey.ts), its Dates & Prices (rates.ts), and its flipbook headline and
 * card photographs (card.ts).
 */
export type JourneyModule = {
  journey: Journey;
  rates: JourneyRates;
  book: JourneyBook;
  cardPhotos: CardPhoto[];
};

/**
 * The journeys in catalog order (the order of "No. 01" to "No. 07"). Read
 * through the files that serve the site: journeys.ts (the catalog),
 * data/journeyRates.ts, data/flipbook.ts and journeyCards.ts. The files in
 * these folders import types and plain constants only (journeyTypes.ts,
 * data/journeyRateTypes.ts, availability.ts), never those four, so nothing
 * here runs in a circle.
 */
export const journeyModules: JourneyModule[] = [
  rhythmOfSouthernAfrica,
  swissElegance,
  italyUncovered,
  adriaticCollection,
  dolceVitaSouthernItaly,
  soulOfSicily,
  chinaReimagined,
];
