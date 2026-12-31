import type { JourneyRates } from '@/lib/data/journeyRateTypes';
import { chinaDepartures } from './dates';

/*
 * China Reimagined: four departures in 2027, each of 15 days, from the day
 * of arrival in Beijing to the day of departure from Shanghai (dates.ts; the
 * client's list of 31 December 2026): April 10–24, May 15–29, September
 * 11–25 and October 16–30. None has confirmed guests yet, so each is Booking
 * Now. All four carry the one selling price he set, per person and based on
 * double occupancy. No single supplement and no guest count is ever shown.
 *
 * What's Included (ten lines, in the order every journey keeps:
 * accommodation, meals, transport, experiences, people) and What's Not
 * Included are Marc's lists for this journey, word for word (his review of
 * 26 December 2026). He gives the second one whole, so the common lines of
 * the other journeys are not added to it. The opening sentence, Pricing &
 * Journey Details and Booking & Payment are the texts every journey shares
 * (journeyRateTypes.ts); the one line of `details` is the journey's own.
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Beijing',
  ends: 'Shanghai',
  // One price for all four departures. The flyer prints it too (lib/flyerLinks.ts).
  departures: chinaDepartures.map((d) => ({ ...d, price: '10,495', confirmed: 0 })),
  included: [
    {
      icon: 'hotel',
      text: '14 nights of carefully selected accommodation, including 11 nights in five handpicked hotels and three nights aboard the Victoria Isabella in an Executive Cabin with a private balcony.',
    },
    {
      icon: 'meal',
      text: 'Daily breakfast, selected meals as outlined in the itinerary, including welcome and farewell dinners, and all meals during the Yangtze River cruise.',
    },
    { icon: 'plane', text: 'Personalized arrival assistance at Beijing airport.' },
    {
      icon: 'train',
      text: 'First-class high-speed rail travel between Beijing, Xi’an, Chengdu and Chongqing, including designated station lounge access.',
    },
    {
      icon: 'plane',
      text: 'Domestic flight from Yichang to Shanghai, including airport lounge access.',
    },
    {
      icon: 'car',
      text: 'Private group transportation, airport and railway station transfers, dedicated luggage arrangements and porterage as specified in the itinerary.',
    },
    {
      icon: 'boat',
      text: 'Included Yangtze River shore excursions to Shuanggui Mountain, Goddess Stream and the Three Gorges Dam.',
    },
    {
      icon: 'ticket',
      text: 'All scheduled sightseeing, entrance fees and included signature experiences, including Chinese calligraphy, Sichuan cooking, Sichuan opera and a private Huangpu River cruise.',
    },
    { icon: 'gratuity', text: 'Gratuities for guides, drivers and the Journey Director.' },
    {
      icon: 'guide',
      text: 'A dedicated English-\u2060speaking Peaks2Shores Journey Director accompanying the group throughout, complemented by expert local guides in each destination.',
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Beijing and from Shanghai.' },
    { icon: 'sparkle', text: 'Optional excursions and activities during leisure time.' },
    { icon: 'glass', text: 'Meals and beverages not specified in the itinerary.' },
    { icon: 'sparkle', text: 'Personal expenses, spa treatments and other incidental charges.' },
    {
      icon: 'shield',
      text: 'Personal travel, trip cancellation and medical insurance, which we strongly recommend.',
    },
    { icon: 'passport', text: 'Applicable passport, visa and entry fees.' },
    { icon: 'gratuity', text: 'Gratuities not specifically included in the journey.' },
  ],
  details: [{ icon: 'route', text: 'The journey begins in Beijing and concludes in Shanghai.' }],
};
