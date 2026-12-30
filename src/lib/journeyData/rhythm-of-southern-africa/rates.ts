import { notIncluded, type JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * The Rhythm of Southern Africa: Marc's primary departure (his email of 28
 * November 2026), Saturday July 10 to Wednesday July 21, 2027, beginning in
 * Cape Town and ending in Johannesburg (the client's copy document of 5
 * December 2026), at the selling price he set, per person and based on
 * double occupancy; further departures in May and June may be added once the
 * hotels and lodges are reconfirmed. No single supplement and no guest count
 * is ever shown. Pricing & Journey Details and Booking &
 * Payment are the texts every journey shares (journeyRateTypes.ts);
 * `details` holds only this journey's own line, in Marc's words (his review
 * of 9 December 2026).
 * What's Included is his revised list of that review, word for word and in
 * his order (paragraphs 660-674). What's Not Included is his flight line,
 * then the common lines every journey shares (the copy document's block
 * S10): the same lines as his list (paragraphs 685-691), two of them now in
 * the standard wording ("Travel and medical insurance, which we strongly
 * recommend", "Applicable passport, visa and entry fees").
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Cape Town',
  ends: 'Johannesburg',
  departures: [
    {
      start: '2027-07-10',
      end: '2027-07-21',
      // The flyer prints it too (lib/flyerLinks.ts).
      price: '13,995',
      confirmed: 0,
      notes: [
        'July 10–15: Cape Town.',
        // The reserve with its region (the client's list of 21 December 2026).
        'July 15–17: Kapama Private Game Reserve, Greater Kruger.',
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
  excluded: notIncluded([
    { icon: 'plane', text: 'International flights to Cape Town and from Johannesburg' },
  ]),
  details: [
    {
      icon: 'route',
      text: 'The journey begins in Cape Town and concludes in Johannesburg, with the final regional flight included.',
    },
  ],
};
