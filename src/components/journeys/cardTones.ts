/**
 * Three blues taken in turn by a card's place in its list, so no two cards
 * side by side match: the 1st, 4th and 7th cobalt (#1660a2), the 2nd, 5th
 * and 8th the logo blue made deeper, the 3rd, 6th and 9th azure (#0d72ac);
 * the owner's shades of 30 November 2026, in card-tones.css.
 *
 * The journey cards no longer take them: since Marc's review of December
 * 2026 every journey card is on the one house navy (CollectionCard, and the
 * journey cards of the Destinations page). The hotel cards of the
 * Destinations page still take the three in turn.
 */
export const CARD_TONES = ['cobalt', 'blue', 'azure'] as const;

export type CardTone = (typeof CARD_TONES)[number];

/** The colour of the card at this place in the list (0 for the first). */
export const cardTone = (index: number): CardTone =>
  CARD_TONES[((index % CARD_TONES.length) + CARD_TONES.length) % CARD_TONES.length];
