import type { JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Rhythm of Southern Africa: Marc's primary departure (his email of 28
 * November 2026). The selling price and single supplement are to be provided
 * separately, so the table reads "On request"; further departures in May and
 * June may be added once the hotels and lodges are reconfirmed. No guest
 * count is ever shown. Pricing & Journey Details and Booking & Payment are
 * the texts every journey shares (journeyRateTypes.ts); `details` holds only
 * this journey's own line, in Marc's words (his review of 9 December 2026).
 * What's Included and What's Not Included are his revised lists of that
 * review, word for word and in his order (paragraphs 660-674 and 685-691).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  departures: [
    {
      start: '2027-07-10',
      end: '2027-07-21',
      confirmed: 0,
      notes: [
        'July 10–15: Cape Town.',
        'July 15–17: Kapama Private Game Reserve.',
        'July 17–21: Victoria Falls, including Botswana and Zambia.',
        'Arrive in Cape Town; depart from Victoria Falls via Johannesburg.',
      ],
    },
  ],
  included: [
    {
      icon: 'hotel',
      text: '11 nights at three handpicked luxury hotels and safari lodges: Cape Grace, Kapama River Lodge and Palm River Hotel',
    },
    { icon: 'meal', text: 'Daily breakfast, beginning on Day 2' },
    { icon: 'meal', text: 'Selected lunches and dinners as outlined in the itinerary' },
    {
      icon: 'compass',
      text: 'All-inclusive safari stay at Kapama River Lodge, including scheduled game drives with expert safari rangers',
    },
    {
      icon: 'plane',
      text: 'Regional flights throughout the journey, including the final flight to Johannesburg',
    },
    { icon: 'car', text: 'Comfortable ground transportation and scheduled airport transfers' },
    {
      icon: 'ticket',
      text: 'Guided experiences and applicable entrance fees as outlined in the itinerary',
    },
    { icon: 'wine', text: 'Curated wine tastings and culinary experiences' },
    { icon: 'boat', text: 'Sunset cruises in Cape Town and on the Zambezi River' },
    {
      icon: 'ticket',
      text: 'Zambia excursion, including the signature Elephant Café dining experience',
    },
    {
      icon: 'boat',
      text: 'Botswana excursion, including Chobe National Park safaris by land and water',
    },
    { icon: 'guide', text: 'Guided Victoria Falls experience' },
    { icon: 'meal', text: 'Signature dining experiences at GOLD Restaurant and The Boma' },
    { icon: 'guide', text: 'Expert local guides and destination specialists' },
    {
      icon: 'group',
      text: 'Dedicated Peaks2Shores Journey Director accompanying the group throughout',
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights to Cape Town and from Johannesburg' },
    { icon: 'sparkle', text: 'Optional experiences and activities during leisure time' },
    { icon: 'glass', text: 'Meals and beverages not specified in the itinerary' },
    { icon: 'sparkle', text: 'Personal expenses and spa treatments' },
    { icon: 'shield', text: 'Travel and medical insurance' },
    { icon: 'passport', text: 'Applicable visa and entry fees' },
    { icon: 'gratuity', text: 'Gratuities not specifically included' },
  ],
  details: [
    {
      icon: 'route',
      text: 'The journey begins in Cape Town and concludes in Johannesburg, with the final regional flight included.',
    },
  ],
};
