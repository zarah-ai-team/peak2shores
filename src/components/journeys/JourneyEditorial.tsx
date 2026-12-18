/*
 * A journey's page, after Ishika's notes of 3 November 2026 (Swiss Elegance
 * as the example): a full-bleed hero with the route and the facts along its
 * foot, the overview ("The journey") with Marc's note, the Journey
 * Highlights, the itinerary (RouteLive) ending on the extension row, the
 * extension banner, and dates & rates. Where you'll stay, with its hotel pop-ups, is Stays.tsx. Scoped to
 * `.jy`. Copy is Marc's own (the flyer and flipbook) or Ishika's wording from
 * the notes; nothing here adds facts.
 *
 * The page's forms open as pop-ups from `OpenJourneyForm` buttons, inside the
 * page's `JourneyFormsProvider`: the inquiry from the in-page menu, the group
 * and private booking requests from the dates and the rates box.
 *
 * The booking status follows Marc's review of 23 November 2026: the journey's
 * own (the best of its departures, journeyAvailabilityOf) in the hero's
 * facts, and each departure's beside its dates, with what it means and the
 * next step it offers, every one drawn by AvailabilityTag.
 *
 * Each part is its own file: the hero (JyHero.tsx), the overview
 * (JyIntro.tsx), the Journey Highlights (JyHighlights.tsx), the extension’s
 * row and banner (JyExtension.tsx), and dates &
 * prices with the additional information (JyDates.tsx); what two of them
 * share is in jyShared.ts. This file gathers them under their old names, so
 * the page imports them from here as before. Each part imports the
 * stylesheets it needs.
 */

/* JyDates.tsx comes first on purpose: it imports the three stylesheets in the
   order this file always did (card-tones, journey-editorial, journey-rates),
   so the page’s stylesheets keep the order they had before the split. */
export { departureOptions, JyDates } from './JyDates';
export { JyHero } from './JyHero';
export { JyIntro } from './JyIntro';
export { JyHighlights } from './JyHighlights';
export { JyExtension, JyExtensionRow } from './JyExtension';
