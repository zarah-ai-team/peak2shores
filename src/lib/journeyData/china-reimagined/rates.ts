import type { JourneyRates } from '@/lib/data/journeyRateTypes';
import { chinaDepartures } from './dates';

/*
 * China Reimagined: four departures in 2027, each of 15 days, from the day
 * of arrival in Beijing to the day of departure from Shanghai (dates.ts; the
 * client's list of 12 December 2026): April 11–25, May 16–30, September
 * 12–26 and October 17–31. None has confirmed guests yet, so each is Booking
 * Now. The selling price is to follow, so the table reads "On request"; a
 * single supplement is never shown (journeyRateTypes.ts).
 *
 * What's Included is the client's ten lines (the copy document of 5 December
 * 2026, pages 88-89), already in the order every journey keeps:
 * accommodation, meals, transport, experiences, people. What's Not Included
 * is the standard list every journey shares (that document's S10), with this
 * journey's own flight line (Marc's ruling of 7 December: "the same wording
 * as the other journeys"); the document's own draft list is not used. The
 * opening sentence, Pricing & Journey Details and Booking & Payment are the
 * texts every journey shares (journeyRateTypes.ts); the one line of
 * `details` is the journey's own.
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Beijing',
  ends: 'Shanghai',
  departures: chinaDepartures.map((d) => ({ ...d, confirmed: 0 })),
  included: [
    {
      icon: 'hotel',
      text: '14 nights: 11 nights in five handpicked hotels and 3 nights aboard the Victoria Isabella, with daily breakfast.',
    },
    {
      icon: 'meal',
      text: 'The dinners outlined in the itinerary, including welcome and farewell dinners, and all meals during the cruise.',
    },
    { icon: 'plane', text: 'Personal arrival assistance at Beijing airport.' },
    {
      icon: 'train',
      text: 'First-class bullet trains from Beijing to Xi’an, Chengdu and Chongqing, with station lounges.',
    },
    { icon: 'plane', text: 'The flight from Yichang to Shanghai, with airport lounge access.' },
    {
      icon: 'luggage',
      text: 'Luggage carried separately, with porter service, on every travel day.',
    },
    {
      icon: 'boat',
      text: 'Three included shore excursions: Shuanggui Mountain, the Goddess Stream and the Three Gorges Dam.',
    },
    {
      icon: 'ticket',
      text: 'All experiences in the itinerary, including the calligraphy class, the Sichuan cooking class, Sichuan opera and a private Huangpu River cruise, with entrance fees.',
    },
    { icon: 'gratuity', text: 'Gratuities for guides, drivers and the tour leader.' },
    {
      icon: 'guide',
      text: 'A dedicated Peaks2Shores Journey Director throughout, complemented by expert local guides in each city.',
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Beijing and from Shanghai.' },
    { icon: 'sparkle', text: 'Optional experiences and activities during leisure time.' },
    { icon: 'glass', text: 'Meals and beverages not specified in the itinerary.' },
    { icon: 'sparkle', text: 'Personal expenses and spa treatments.' },
    { icon: 'shield', text: 'Travel and medical insurance, which we strongly recommend.' },
    { icon: 'passport', text: 'Applicable passport, visa and entry fees.' },
    { icon: 'gratuity', text: 'Gratuities not specifically included.' },
  ],
  details: [{ icon: 'route', text: 'The journey begins in Beijing and concludes in Shanghai.' }],
};
