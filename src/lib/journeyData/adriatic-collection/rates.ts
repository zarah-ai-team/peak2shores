import { notIncluded, type JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Adriatic Collection: Marc's one departure for 2027, Thursday May 27 to
 * Monday June 7 (12 days; his review of 3 December 2026, in the round of
 * 9 December). The selling price is to be communicated separately, so the
 * table reads "On request"; a single supplement is never shown
 * (journeyRateTypes.ts). The opening sentence is the shared one, which is
 * his for this journey word for word. What's Included and the line of
 * `details` are his; in What's Included the Journey Director's line now
 * closes the list (his ruling of 7 December: the same order on every
 * journey, accommodation, meals, transport, experiences, people). What's
 * Not Included is his flight line, then the common lines every journey
 * shares (the copy document's block S10), in place of the six lines of his
 * own wording. Pricing & Journey Details and Booking & Payment are
 * otherwise the texts every journey shares (journeyRateTypes.ts).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Venice, Italy',
  ends: 'Dubrovnik, Croatia',
  departures: [{ start: '2027-05-27', end: '2027-06-07', confirmed: 0 }],
  // His ten lines (paragraphs 1828-1837), the Journey Director's last.
  included: [
    {
      icon: 'hotel',
      text: '11 nights of luxury accommodation at our four handpicked hotels in Venice, Rovinj, Split and Dubrovnik.',
    },
    {
      icon: 'meal',
      text: 'Daily breakfast, 7 lunches and 4 dinners, including our welcome and farewell dinners.',
    },
    {
      icon: 'wine',
      text: 'Selected wine tastings, aperitifs and exceptional regional culinary experiences.',
    },
    {
      icon: 'car',
      text: 'Private transportation throughout the journey, including arrival and departure transfers and private water taxis in Venice.',
    },
    {
      icon: 'boat',
      text: 'Authentic Venetian experiences, including a private gondola boatyard visit, gondola ride and traditional bacari experience.',
    },
    {
      icon: 'compass',
      text: 'Istrian countryside discoveries, including truffle hunting, medieval villages and local wine tastings.',
    },
    { icon: 'boat', text: 'Private speedboat excursion to Šolta, the Pakleni Islands and Hvar.' },
    {
      icon: 'compass',
      text: 'Exceptional cultural and natural discoveries, including Krka National Park, Diocletian’s Palace, Ston and Dubrovnik’s historic Old Town.',
    },
    {
      icon: 'ticket',
      text: 'All guided experiences, activities and entrance fees as outlined in the day-\u2060by-\u2060day itinerary.',
    },
    {
      icon: 'guide',
      text: 'A dedicated English-\u2060speaking Peaks2Shores Journey Director, complemented by expert local guides and destination specialists.',
    },
  ],
  excluded: notIncluded([
    { icon: 'plane', text: 'International flights to Venice and from Dubrovnik.' },
  ]),
  details: [
    {
      icon: 'route',
      text: 'This journey begins in Venice, Italy, and concludes in Dubrovnik, Croatia.',
    },
  ],
};
