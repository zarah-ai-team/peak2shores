import { notIncluded, type JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Soul of Sicily: Marc's two departures for 2027, Saturday May 22 to
 * Saturday May 29 and Saturday October 16 to Saturday October 23 (his review
 * of 4 December 2026, in the round of 9 December, which adds the second).
 * These two are the journey's dates everywhere: its record, its cards and
 * La Dolce Vita's page read them from here (dates.ts), so a change of date
 * is made here only.
 * The selling prices are to be provided separately, so the table reads "On
 * request"; a single supplement is never shown (journeyRateTypes.ts). The
 * journey begins in Palermo and ends in Catania, as the client's copy
 * document of 5 December 2026 has its table (the last night is in Taormina;
 * the departure transfers go to Catania Airport). What's Included (his
 * twelve lines: seven breakfasts, five lunches and two dinners) is in that
 * document's order, the same on every journey (accommodation, meals,
 * transport, experiences, people; his ruling of 7 December), with "Journey
 * Director" as on every page. What's Not Included is his flight line, then
 * the common lines every journey shares (the copy document's block S10), in
 * place of the five lines of his own wording. The lines of `details` and
 * `detailsAfter` are his; Pricing & Journey Details and Booking & Payment
 * are otherwise the texts every journey shares (journeyRateTypes.ts), and
 * the opening sentence is the shared one.
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Palermo',
  ends: 'Catania',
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
      icon: 'meal',
      text: 'Daily breakfast, five lunches and two dinners, including welcome and farewell dinners.',
    },
    { icon: 'car', text: 'Private transportation throughout the journey.' },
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
    { icon: 'wine', text: 'Selected wines, beverages, refreshments and tastings.' },
    { icon: 'ticket', text: 'All entrance fees for included sightseeing and experiences.' },
    {
      icon: 'guide',
      text: 'A dedicated Peaks2Shores Journey Director throughout, complemented by expert local guides and specialists.',
    },
  ],
  excluded: notIncluded([
    { icon: 'plane', text: 'International flights to Palermo and from Catania.' },
  ]),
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
