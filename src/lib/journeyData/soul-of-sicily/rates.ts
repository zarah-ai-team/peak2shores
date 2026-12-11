import type { JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Soul of Sicily: Marc's two departures for 2027, Saturday May 22 to
 * Saturday May 29 and Saturday October 16 to Saturday October 23 (his review
 * of 4 December 2026, in the round of 9 December, which adds the second).
 * These two are the journey's dates everywhere: its record, its cards and
 * La Dolce Vita's page read them from here (dates.ts), so a change of date
 * is made here only.
 * The selling prices and single supplements are to be provided separately,
 * so the table reads "On request". What's Included (his twelve lines: seven
 * breakfasts, five lunches and two dinners) and What's Not Included (his
 * six) are his, in his order, as are the lines of `details` and
 * `detailsAfter`; Pricing & Journey Details and Booking & Payment are
 * otherwise the texts every journey shares (journeyRateTypes.ts), and the
 * opening sentence is the shared one, which is his for this journey.
 */
export const rates: JourneyRates = {
  currency: 'USD',
  departures: [
    {
      start: '2027-05-22',
      end: '2027-05-29',
      confirmed: 0,
      notes: ['Arrive at Palermo Airport (PMO); depart from Catania Airport (CTA).'],
    },
    {
      start: '2027-10-16',
      end: '2027-10-23',
      confirmed: 0,
      notes: ['Arrive at Palermo Airport (PMO); depart from Catania Airport (CTA).'],
    },
  ],
  included: [
    {
      icon: 'hotel',
      text: 'Seven nights at three handpicked five-star hotels in Palermo, Agrigento and Taormina.',
    },
    {
      icon: 'guide',
      text: 'A dedicated Peaks2Shores Journey Leader throughout, complemented by expert local guides and specialists.',
    },
    { icon: 'car', text: 'Private transportation throughout the journey.' },
    {
      icon: 'meal',
      text: 'Daily breakfast, five lunches and two dinners, including welcome and farewell dinners.',
    },
    { icon: 'wine', text: 'Selected wines, beverages, refreshments and tastings.' },
    { icon: 'ticket', text: 'Private visit to Palermo’s magnificent Palazzo Gangi.' },
    {
      icon: 'ticket',
      text: 'Exclusive after-hours visit to Monreale Cathedral with a private organ performance.',
    },
    { icon: 'meal', text: 'Hands-on Sicilian cooking experience and limoncello masterclass.' },
    { icon: 'boat', text: 'Private coastal cruise along Taormina, including lunch on board.' },
    {
      icon: 'compass',
      text: 'Private Mount Etna 4x4 adventure, granita experience and wine-pairing lunch at a local winery.',
    },
    {
      icon: 'guide',
      text: 'Guided discoveries of Palermo, Cefalù, the Valley of the Temples and Taormina.',
    },
    { icon: 'ticket', text: 'All entrance fees for included sightseeing and experiences.' },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Palermo and from Catania.' },
    { icon: 'shield', text: 'Travel insurance, which we strongly recommend.' },
    { icon: 'glass', text: 'Meals and beverages not specifically listed as included.' },
    { icon: 'sparkle', text: 'Optional activities and experiences.' },
    { icon: 'passport', text: 'Passport and visa fees.' },
    { icon: 'gratuity', text: 'Gratuities not specifically included in the journey.' },
  ],
  details: [
    {
      icon: 'route',
      text: 'The journey begins in Palermo and concludes in Taormina, with departure transfers to Catania Airport.',
    },
  ],
  detailsAfter: [
    {
      icon: 'compass',
      text: 'This journey may be experienced independently or combined with our complementary Southern Italy journey and optional Rome extension.',
    },
  ],
};
