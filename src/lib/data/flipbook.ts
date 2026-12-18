/*
 * Marc's journey flipbook (31 Oct): the order the journeys are shown in, each
 * one's headline and tagline, and the journeys still to come. Read by the
 * homepage slider and the Journeys page, so the two always agree.
 */

import { journeyModules } from '@/lib/journeyData';
import type { JourneyBook } from '@/lib/journeyTypes';

/**
 * The Rhythm of Southern Africa first (Marc's email of 28 November 2026: "a
 * particularly prominent position"), then Switzerland, Italy, the Adriatic,
 * Southern Italy, Sicily and China. A journey not listed follows.
 */
export const journeyOrder = [
  'rhythm-of-southern-africa',
  'swiss-elegance',
  'italy-uncovered',
  'adriatic-collection',
  'dolce-vita-southern-italy',
  'soul-of-sicily',
  // China Reimagined, the seventh journey (the client's copy document of 5 December 2026).
  'china-reimagined',
];

/** A journey's place in Marc's order; unplaced journeys after. */
export const journeyRank = (slug: string) => {
  const i = journeyOrder.indexOf(slug);
  return i < 0 ? journeyOrder.length : i;
};

/**
 * Each journey’s headline and tagline as in the flipbook, by its slug. Each
 * journey’s own is `book` in src/lib/journeyData/<slug>/card.ts.
 */
export const flipbook: Record<string, JourneyBook> = Object.fromEntries(
  journeyModules.map((m) => [m.journey.slug, m.book]),
);

/**
 * The deep colour a journey's card settles into below its photograph: alpine
 * lake for Swiss Elegance, Adriatic water for The Adriatic Collection and the
 * house navy (#0e2f42) for Italy Uncovered. No brown anywhere (the owner's
 * decision of 18 November 2026). Each holds every line on the card: white
 * from 8.1:1 and the water-blue "Itinerary" label from 4.6:1 (on the navy,
 * 14:1 and 7.9:1), and the navy stays apart from the other two side by side.
 * The coming journeys carry their own.
 */
export const journeyTint: Record<string, string> = {
  // The house navy-deep, the night over the bush (its tint as a journey to come).
  'rhythm-of-southern-africa': '#0a2232',
  'swiss-elegance': '#1d4a66',
  'adriatic-collection': '#0f5767',
  'italy-uncovered': '#0e2f42',
  // The Ionian Sea below Taormina, deeper than the Adriatic's.
  'soul-of-sicily': '#123f58',
  // The deep water off Capri (the tint it carried as a journey to come).
  'dolce-vita-southern-italy': '#16526a',
};

export type ComingJourney = {
  slug: string;
  title: string;
  /** The name on a small card. */
  short: string;
  /** The place words in the title, set in blue. */
  places: string[];
  region: string;
  tagline: string;
  tint: string;
  /** The destinations it counts under on the Journeys page. */
  dest: string[];
  inspire: string[];
  photo: { src: string; alt: string; tone: string };
  /** More photographs to browse on its card. */
  more?: { src: string; alt: string }[];
};

/**
 * The flipbook's journeys that have no page yet: shown as "coming soon", with
 * a way to register interest. Each with its photograph in the Journey Book
 * ("Journeys on the horizon", pages 21-25; Ishika's notes of 24 November
 * 2026), in place of the old draft photographs (the lemons, Amalfi): the
 * Journey Book's own files (public/journey-book/img), or the same photograph
 * at full size where the client's Drive has it (public/images/drive).
 */
export const comingSoon: ComingJourney[] = [
  // La Dolce Vita in Southern Italy has its page now (dolce-vita-southern-italy).
  // The Rhythm of Southern Africa has its page now (rhythm-of-southern-africa).
];
