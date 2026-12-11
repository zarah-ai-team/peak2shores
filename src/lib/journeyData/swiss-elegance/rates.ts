import type { JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * Swiss Elegance, Italian Lakes & Milanese Flair: one departure in 2027,
 * whose date Marc has not published yet (his review of 9 December 2026), so
 * no departure is entered and the page invites an inquiry in place of the
 * table. Enter the date here, and in the journey's record, when he gives it:
 * it must meet Italy Uncovered's, which begins as this journey ends in Milan.
 * The opening sentence, What's Included (his 18 lines, in his order: hotels,
 * meals, transport, experiences, personal support), What's Not Included and
 * the lines of `details` are his; Pricing & Journey Details and Booking &
 * Payment are otherwise the texts every journey shares (journeyRateTypes.ts).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  intro:
    'Designed for an intimate group of just 10–18 guests, this journey offers a more personal and enriching travel experience. Prices are per person in US dollars, based on double occupancy. Single occupancy is available at a supplement.',
  departures: [],
  included: [
    { icon: 'hotel', text: '12 nights at six handpicked luxury hotels.' },
    { icon: 'meal', text: 'Daily breakfast, beginning on Day 2.' },
    { icon: 'meal', text: 'Selected lunches and dinners as outlined in the itinerary.' },
    { icon: 'car', text: 'Comfortable ground transportation and scheduled airport transfers.' },
    {
      icon: 'train',
      text: 'First-class scenic Swiss rail journeys, including the GoldenPass railway.',
    },
    {
      icon: 'train',
      text: 'Mountain railways, funiculars, cable cars and gondolas as outlined in the itinerary.',
    },
    { icon: 'boat', text: 'Scenic lake cruises on Lake Lucerne and Lake Geneva.' },
    { icon: 'ticket', text: 'Bürgenstock Resort experience, including lunch.' },
    { icon: 'ticket', text: 'Mount Pilatus Golden Round Trip and Alpine lunch.' },
    { icon: 'ticket', text: 'Jungfraujoch – Top of Europe excursion.' },
    { icon: 'guide', text: 'Guided discoveries of historic Lucerne and Bern.' },
    // Marc's line reads "Curated wine tasting at in Lavaux / Lake Geneva.":
    // the stray "at" is left out (Day 7 names Domaine du Daley).
    { icon: 'wine', text: 'Curated wine tasting in Lavaux / Lake Geneva.' },
    { icon: 'guide', text: 'Guided visit to Chillon Castle.' },
    { icon: 'guide', text: 'Guided Alpine experience in Furi and Gorner Gorge.' },
    { icon: 'route', text: 'Scenic crossing of the Simplon Pass into Italy.' },
    {
      icon: 'ticket',
      text: 'Guided experiences and applicable entrance fees as outlined in the itinerary.',
    },
    { icon: 'guide', text: 'Expert local guides and destination specialists.' },
    {
      icon: 'guide',
      text: 'Dedicated Peaks2Shores Journey Director accompanying the group throughout.',
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Zurich and from Milan.' },
    { icon: 'sparkle', text: 'Optional experiences and activities during leisure time.' },
    { icon: 'glass', text: 'Meals and beverages not specified in the itinerary.' },
    { icon: 'sparkle', text: 'Personal expenses and spa treatments.' },
    { icon: 'shield', text: 'Travel and medical insurance.' },
    { icon: 'passport', text: 'Applicable visa and entry fees.' },
    { icon: 'gratuity', text: 'Gratuities not specifically included.' },
  ],
  details: [
    { icon: 'route', text: 'The journey begins in Lucerne and concludes in Milan.' },
    {
      icon: 'compass',
      text: 'An optional eight-night extension to Emilia-Romagna, Lake Garda and Venice is available.',
    },
  ],
};
