/**
 * The three colours the journey cards take in turn (Ishika's notes of 28
 * November 2026, item 4, with the owner's shades of 30 November 2026):
 * cobalt (#1660a2, in place of the midnight navy), the logo blue made deeper,
 * and azure (#0d72ac, in place of the soft stone). A card's colour comes from
 * its place in the list on show, after any filter, so no two cards side by
 * side ever match: the 1st, 4th and 7th cobalt, the 2nd, 5th and 8th blue,
 * the 3rd, 6th and 9th azure. The shades themselves are in card-tones.css.
 * Used by The Collection on the Journeys page, "More journeys to discover"
 * under a journey's page and the cards of the Destinations page.
 */
export const CARD_TONES = ['cobalt', 'blue', 'azure'] as const;

export type CardTone = (typeof CARD_TONES)[number];

/** The colour of the card at this place in the list (0 for the first). */
export const cardTone = (index: number): CardTone =>
  CARD_TONES[((index % CARD_TONES.length) + CARD_TONES.length) % CARD_TONES.length];
