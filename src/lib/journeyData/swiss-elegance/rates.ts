import {
  notIncluded,
  SINGLE_SUPPLEMENT_NOTE,
  type JourneyRates,
} from '@/lib/data/journeyRateTypes';

/*
 * Swiss Elegance, Italian Lakes & Milanese Flair: one departure in 2027,
 * Monday June 7 to Saturday June 19 (13 days). Marc gave the day it begins,
 * June 7 (his reply of 7 December 2026, in Ishika's list of 12 December);
 * the day it ends is Day 13 of the client's day-by-day table (June 19), the
 * day Italy Uncovered begins, so a guest can continue from Milan. It begins
 * in Lucerne and ends in Milan (the client's copy document of 5 December).
 * The selling price is to follow, so the table reads "On request"; a single
 * supplement is never shown (journeyRateTypes.ts).
 * The opening sentence is this journey's own, as its tab of the copy
 * document gives it (section 9), its last sentence on single occupancy
 * replaced by the note on the single supplement (his ruling of 7 December).
 * What's Included (his 18 lines, in his order: hotels, meals, transport,
 * experiences, personal support), What's Not Included (his flight line,
 * then the common lines every journey shares, the document's block S10) and
 * the lines of `details` are his; Pricing & Journey Details and Booking &
 * Payment are otherwise the texts every journey shares (journeyRateTypes.ts).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  intro: `Designed for an intimate group of just 10–18 guests, this journey offers a more personal and enriching travel experience. Prices are per person in US dollars, based on double occupancy. ${SINGLE_SUPPLEMENT_NOTE}`,
  begins: 'Lucerne',
  ends: 'Milan',
  departures: [{ start: '2027-06-07', end: '2027-06-19', confirmed: 0 }],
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
  excluded: notIncluded([
    { icon: 'plane', text: 'International flights to Zurich and from Milan.' },
  ]),
  details: [
    { icon: 'route', text: 'The journey begins in Lucerne and concludes in Milan.' },
    {
      icon: 'compass',
      text: 'An optional eight-night extension to Emilia-Romagna, Lake Garda and Venice is available.',
    },
  ],
};
