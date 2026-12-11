import type { JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Adriatic Collection: Marc's one departure for 2027, Thursday May 27 to
 * Monday June 7 (12 days; his review of 3 December 2026, in the round of
 * 9 December). The selling price and single supplement are to be
 * communicated separately, so the table reads "On request". The opening
 * sentence, What's Included, What's Not Included and the line of `details`
 * are his; Pricing & Journey Details and Booking & Payment are otherwise the
 * texts every journey shares (journeyRateTypes.ts).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  intro:
    'Each departure welcomes a minimum of 10 and a maximum of 18 guests. Prices are per person in US dollars, based on double or twin occupancy.',
  begins: 'Venice, Italy',
  ends: 'Dubrovnik, Croatia',
  departures: [{ start: '2027-05-27', end: '2027-06-07', confirmed: 0 }],
  // His ten lines (paragraphs 1828-1837) and his seven (1840-1846), in his order.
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
      icon: 'guide',
      text: 'A dedicated English-speaking Peaks2Shores Journey Director, complemented by knowledgeable local guides and destination specialists.',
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
      text: 'All guided experiences, activities and entrance fees as outlined in the day-by-day itinerary.',
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Venice and from Dubrovnik.' },
    { icon: 'shield', text: 'Travel insurance, which we strongly recommend.' },
    { icon: 'glass', text: 'Meals and beverages not specifically listed as included.' },
    { icon: 'sparkle', text: 'Optional experiences and excursions.' },
    { icon: 'card', text: 'Spa treatments and personal expenses.' },
    { icon: 'passport', text: 'Passport and visa fees, where applicable.' },
    { icon: 'gratuity', text: 'Gratuities not specifically listed as included.' },
  ],
  details: [
    {
      icon: 'route',
      text: 'This journey begins in Venice, Italy, and concludes in Dubrovnik, Croatia.',
    },
  ],
};
