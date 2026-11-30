/**
 * Dates & Prices for a journey's page, laid out after A&K's "Dates & Prices"
 * (each departure a row that opens on its rates, availability and notes) with
 * the additional information beneath: price notes, what is included and not,
 * and the deposit and payment terms.
 *
 * Each departure's status follows its confirmed guests (`confirmed`; Marc's
 * review of 23 November 2026): 0-9 Booking Now, 10-17 Guaranteed, 18 Sold
 * Out, and Limited Availability beside Guaranteed once no more than 4 places
 * remain (or where `limited` sets it by hand). Only confirmed reservations
 * count, never inquiries or requested places.
 *
 * SAMPLE VALUES. Marc has not confirmed any dates or prices yet. The entries
 * below are invented so the layout can be reviewed with real-looking rows,
 * and `sample: true` makes the page say so above the table. They are read by
 * the Dates & Prices section only: the journey's hero, status, cards,
 * filters, structured data and booking forms still read `departures` and
 * `priceFrom` in journeys.ts, which stay "to be announced". Replace every
 * value with Marc's and set `sample: false` (or remove it) before launch:
 * from then on these rows, with their confirmed guests, also set the
 * journey's status everywhere (statusDepartures); copy the confirmed dates
 * into the journey's `departures` in journeys.ts too, for its booking form.
 */

import type { RateIconName } from '@/components/journeys/RateIcon';
import { isUpcoming, type GuestCount } from '@/lib/availability';

/** A line of the additional information, with its icon. */
export type RateItem = { icon: RateIconName; text: string };

export type RateDeparture = {
  /** The first day, 'YYYY-MM-DD'. */
  start: string;
  /** The last day, 'YYYY-MM-DD'. */
  end: string;
  /** Per person, sharing a double room: '$14,950'. */
  price: string;
  /** The supplement for a room of one's own: '$4,650'. */
  single: string;
  /** With the journey's extension, per person sharing, where it runs on this departure. */
  withExtension?: string;
  /** The guests confirmed on it, which set its status: 0-9 Booking Now, 10-17 Guaranteed, 18 Sold Out. */
  confirmed: number;
  /** Limited Availability set by hand on a guaranteed departure (true shows it, false never). */
  limited?: boolean;
  /** Notes for this departure alone: a different hotel, a festival, a host. */
  notes?: string[];
};

export type JourneyRates = {
  /** True while the values are invented for review: the page says so. */
  sample?: boolean;
  currency: 'USD';
  departures: RateDeparture[];
  /** How to read the prices. */
  priceNotes: RateItem[];
  included: RateItem[];
  excluded: RateItem[];
  /** Deposit, balance and cancellation, in brief; the full terms are on /booking-terms. */
  payment: RateItem[];
};

export const journeyRates: Record<string, JourneyRates> = {
  /*
   * The Rhythm of Southern Africa: Marc's primary departure (his email of 28
   * November 2026), not a sample. The selling price and single supplement are
   * to be provided separately; further departures in May and June may be
   * added once the hotels and lodges are reconfirmed. No guest count is ever
   * shown. What's included and not, and the booking terms, are his lists.
   */
  'rhythm-of-southern-africa': {
    currency: 'USD',
    departures: [
      {
        start: '2027-07-10',
        end: '2027-07-21',
        price: 'To be announced',
        single: 'To be announced',
        confirmed: 0,
        notes: [
          'July 10–15: Cape Town · July 15–17: Kapama Private Game Reserve · July 17–21: Victoria Falls, including Botswana and Zambia.',
          'Arrive in Cape Town; depart from Victoria Falls via Johannesburg.',
        ],
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'The final selling price and single supplement are to be announced.' },
      {
        icon: 'single',
        text: 'Prices will be per person in US dollars, sharing a double or twin room, with a supplement for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The journey arrives in Cape Town and ends with a regional flight from Victoria Falls to Johannesburg for your onward connections.',
      },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Booking Now: the journey is open for reservations but is not yet guaranteed to operate. Once the minimum of 10 paying guests has been reached and the supplier arrangements are confirmed, the departure is guaranteed.',
      },
    ],
    included: [
      {
        icon: 'hotel',
        text: 'Eleven nights at our three handpicked luxury hotels and safari lodge: Cape Grace, Kapama River Lodge and Palm River Hotel',
      },
      { icon: 'meal', text: 'Daily breakfast, beginning on Day 2' },
      { icon: 'meal', text: 'Selected lunches and dinners as featured in the itinerary' },
      {
        icon: 'hotel',
        text: 'All-inclusive safari accommodation and lodge activities at Kapama, according to the final lodge package',
      },
      { icon: 'compass', text: 'Scheduled safari game drives with expert rangers' },
      {
        icon: 'plane',
        text: 'Planned regional flights within the journey, including the final flight to Johannesburg',
      },
      { icon: 'car', text: 'Comfortable ground transportation and scheduled airport transfers' },
      { icon: 'ticket', text: 'Scheduled guided experiences and applicable entrance fees' },
      { icon: 'wine', text: 'Wine tastings and selected culinary experiences' },
      { icon: 'boat', text: 'Cape Town and Zambezi sunset cruises' },
      { icon: 'ticket', text: 'Zambia excursion, including the Elephant Café experience' },
      { icon: 'boat', text: 'Botswana excursion, including Chobe land and river safaris' },
      { icon: 'guide', text: 'Guided Victoria Falls experience' },
      { icon: 'meal', text: 'GOLD Restaurant and Boma dining experiences' },
      { icon: 'guide', text: 'Dedicated Peaks2Shores Journey Director throughout the journey' },
      { icon: 'guide', text: 'Expert local guides and destination specialists' },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Cape Town and from Johannesburg' },
      { icon: 'sparkle', text: 'Optional activities during leisure time' },
      { icon: 'glass', text: 'Meals and beverages not specified in the itinerary' },
      { icon: 'sparkle', text: 'Personal expenses and spa treatments' },
      { icon: 'shield', text: 'Travel and medical insurance' },
      {
        icon: 'passport',
        text: 'Applicable visa and entry fees, subject to final inclusion review',
      },
      { icon: 'gratuity', text: 'Gratuities not specifically included' },
    ],
    payment: [
      { icon: 'card', text: 'Secure your place with a USD 500 per person booking deposit.' },
      {
        icon: 'check',
        text: 'Should the journey not move forward, you may receive a full refund of your booking deposit or choose to apply it as a credit toward a personalized private journey.',
      },
      {
        icon: 'calendar',
        text: 'Our proposed decision deadline is 120 days before departure, subject to the final supplier and booking conditions.',
      },
      {
        icon: 'info',
        text: 'Final selling prices, single supplements, exact flight arrangements, visa-related costs, gratuities and detailed payment and cancellation conditions will be communicated separately once finalized.',
      },
    ],
  },

  'swiss-elegance': {
    sample: true,
    currency: 'USD',
    departures: [
      {
        start: '2027-05-16',
        end: '2027-05-28',
        price: '$14,950',
        single: '$4,650',
        withExtension: '$25,400',
        confirmed: 12,
        notes: ['Spring departure: wildflowers in the Alpine meadows, quieter lakes.'],
      },
      {
        start: '2027-06-13',
        end: '2027-06-25',
        price: '$15,450',
        single: '$4,850',
        withExtension: '$26,200',
        confirmed: 14,
        notes: ['Midsummer: the longest days for walks in the high Alps.'],
      },
      {
        start: '2027-07-11',
        end: '2027-07-23',
        price: '$15,950',
        single: '$4,950',
        confirmed: 18,
        notes: ['The Italian extension does not run on this departure.'],
      },
      {
        start: '2027-09-05',
        end: '2027-09-17',
        price: '$15,450',
        single: '$4,850',
        withExtension: '$26,200',
        confirmed: 6,
        notes: ['Grape harvest in the Lavaux vineyards.'],
      },
      {
        start: '2027-09-26',
        end: '2027-10-08',
        price: '$14,950',
        single: '$4,650',
        withExtension: '$25,400',
        confirmed: 18,
        notes: ['Days 7–8 at Mont Cervin Palace, Zermatt, in place of The Omnia.'],
      },
      {
        start: '2028-05-21',
        end: '2028-06-02',
        price: '$15,450',
        single: '$4,850',
        withExtension: '$26,400',
        confirmed: 2,
      },
      {
        start: '2028-06-18',
        end: '2028-06-30',
        price: '$15,950',
        single: '$4,950',
        withExtension: '$26,900',
        confirmed: 0,
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'Prices are per person in US dollars, sharing a double or twin room.' },
      {
        icon: 'single',
        text: 'The single supplement is added to the price for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The price with the Italian extension covers Swiss Elegance and Italy Uncovered together, from Lucerne to Venice.',
      },
      { icon: 'info', text: 'Prices are confirmed when you book and may change until then.' },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Places can be requested while the group comes together; once 10 guests have confirmed, the departure is guaranteed to go ahead.',
      },
    ],
    included: [
      { icon: 'hotel', text: '12 nights in the hotels named in the itinerary' },
      {
        icon: 'meal',
        text: 'Daily breakfast, 6 lunches and 7 dinners, including a welcome and a farewell dinner',
      },
      {
        icon: 'car',
        text: 'Private transfers throughout, including arrival and departure on the journey’s dates',
      },
      {
        icon: 'train',
        text: 'First-class Swiss rail, mountain railways and cable cars on the itinerary',
      },
      { icon: 'guide', text: 'Private guiding and a Peaks2Shores journey director throughout' },
      { icon: 'boat', text: 'Lake cruises on Lake Lucerne and Lake Maggiore' },
      { icon: 'wine', text: 'Wine tasting in the Lavaux vineyards' },
      { icon: 'ticket', text: 'Entrance fees for every visit on the itinerary' },
      {
        icon: 'gratuity',
        text: 'Gratuities for guides, drivers and hotel staff on included services',
      },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Zurich and from Milan' },
      { icon: 'shield', text: 'Travel insurance, which we strongly recommend' },
      { icon: 'glass', text: 'Meals and drinks not listed as included' },
      { icon: 'sparkle', text: 'Optional activities and personal expenses' },
      { icon: 'passport', text: 'Passport and visa fees' },
    ],
    payment: [
      { icon: 'card', text: 'A deposit of $2,500 per person holds your place.' },
      { icon: 'clock', text: 'The balance is due 120 days before departure.' },
      {
        icon: 'calendar',
        text: 'Booked within 120 days of departure, the full price is due when you book.',
      },
      {
        icon: 'cancel',
        text: 'Cancellation charges rise as the departure nears; see the Booking Terms.',
      },
    ],
  },

  /*
   * Italy Uncovered runs on from Swiss Elegance: each departure that joins
   * one of Swiss Elegance's starts in Bologna on the day Swiss Elegance ends
   * in Milan, and the price for both together is the same on both pages.
   * The April departure is Italy Uncovered on its own.
   */
  'italy-uncovered': {
    sample: true,
    currency: 'USD',
    departures: [
      {
        start: '2027-04-18',
        end: '2027-04-26',
        price: '$11,250',
        single: '$3,250',
        confirmed: 4,
        notes: [
          'Italy Uncovered on its own; Swiss Elegance does not run before this departure.',
          'Spring in Emilia-Romagna, before the summer crowds in Venice.',
        ],
      },
      {
        start: '2027-05-28',
        end: '2027-06-05',
        price: '$11,250',
        single: '$3,250',
        withExtension: '$25,400',
        confirmed: 11,
        notes: ['Continues from the Swiss Elegance departure of May 16, 2027.'],
      },
      {
        start: '2027-06-25',
        end: '2027-07-03',
        price: '$11,650',
        single: '$3,450',
        withExtension: '$26,200',
        confirmed: 15,
        notes: ['Continues from the Swiss Elegance departure of June 13, 2027.'],
      },
      {
        start: '2027-09-17',
        end: '2027-09-25',
        price: '$11,650',
        single: '$3,450',
        withExtension: '$26,200',
        confirmed: 7,
        notes: [
          'Continues from the Swiss Elegance departure of September 5, 2027.',
          'Harvest time in the Valpolicella vineyards.',
        ],
      },
      {
        start: '2027-10-08',
        end: '2027-10-16',
        price: '$11,250',
        single: '$3,250',
        withExtension: '$25,400',
        confirmed: 5,
        notes: [
          'Continues from the Swiss Elegance departure of September 26, 2027, which is sold out; Italy Uncovered alone has places.',
        ],
      },
      {
        start: '2028-06-02',
        end: '2028-06-10',
        price: '$11,650',
        single: '$3,450',
        withExtension: '$26,400',
        confirmed: 0,
        notes: ['Continues from the Swiss Elegance departure of May 21, 2028.'],
      },
      {
        start: '2028-06-30',
        end: '2028-07-08',
        price: '$11,950',
        single: '$3,550',
        withExtension: '$26,900',
        confirmed: 0,
        notes: ['Continues from the Swiss Elegance departure of June 18, 2028.'],
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'Prices are per person in US dollars, sharing a double or twin room.' },
      {
        icon: 'single',
        text: 'The single supplement is added to the price for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The price with Swiss Elegance covers both journeys together, from Lucerne to Venice, with a private transfer from Milan to Bologna between them.',
      },
      { icon: 'info', text: 'Prices are confirmed when you book and may change until then.' },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Places can be requested while the group comes together; once 10 guests have confirmed, the departure is guaranteed to go ahead.',
      },
    ],
    included: [
      {
        icon: 'hotel',
        text: '8 nights at Grand Hotel Majestic già Baglioni, Quellenhof Luxury Resort Lazise and NH Collection Venezia Grand Hotel Palazzo dei Dogi',
      },
      {
        icon: 'meal',
        text: 'Daily breakfast, 4 lunches and 5 dinners, including a welcome and a farewell dinner',
      },
      { icon: 'car', text: 'Private transfers throughout, including arrival and departure' },
      { icon: 'boat', text: 'Private water taxi to your palazzo hotel in Venice' },
      { icon: 'guide', text: 'Private guiding and a Peaks2Shores journey director throughout' },
      {
        icon: 'meal',
        text: 'Tastings of Parmigiano Reggiano, Parma ham and Modena’s balsamic vinegar',
      },
      { icon: 'ticket', text: 'A private leather workshop visit in Bologna' },
      { icon: 'car', text: 'The Ferrari Museum and a Motor Valley visit' },
      { icon: 'boat', text: 'A guided walk and lake cruise in Sirmione' },
      {
        icon: 'wine',
        text: 'Amarone tasting and a wine-paired lunch in Valpolicella',
      },
      {
        icon: 'guide',
        text: 'A gondola workshop visit, a gondola ride and a bacari tour in Venice',
      },
      {
        icon: 'gratuity',
        text: 'Entrance fees, and gratuities for guides, drivers and hotel staff on included services',
      },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Bologna and from Venice' },
      { icon: 'shield', text: 'Travel insurance, which we strongly recommend' },
      { icon: 'car', text: 'The optional Ferrari driving experience' },
      { icon: 'glass', text: 'Meals and drinks not listed as included' },
      { icon: 'sparkle', text: 'Spa treatments, optional activities and personal expenses' },
      { icon: 'passport', text: 'Passport and visa fees' },
    ],
    payment: [
      {
        icon: 'card',
        text: 'A deposit of $1,500 per person holds your place, or $2,500 with Swiss Elegance.',
      },
      { icon: 'clock', text: 'The balance is due 120 days before departure.' },
      {
        icon: 'calendar',
        text: 'Booked within 120 days of departure, the full price is due when you book.',
      },
      {
        icon: 'cancel',
        text: 'Cancellation charges rise as the departure nears; see the Booking Terms.',
      },
    ],
  },

  'adriatic-collection': {
    sample: true,
    currency: 'USD',
    departures: [
      {
        start: '2027-05-09',
        end: '2027-05-19',
        price: '$12,950',
        single: '$3,950',
        confirmed: 10,
        notes: ['Early season: quiet Old Towns, and the islands before the summer.'],
      },
      {
        start: '2027-06-06',
        end: '2027-06-16',
        price: '$13,750',
        single: '$4,250',
        confirmed: 16,
        notes: ['Early summer: the speedboat day to Hvar in the long June light.'],
      },
      {
        start: '2027-09-12',
        end: '2027-09-22',
        price: '$13,750',
        single: '$4,250',
        confirmed: 18,
        notes: ['Late summer: the warmest sea of the year, and the Istrian grape harvest.'],
      },
      {
        start: '2027-10-03',
        end: '2027-10-13',
        price: '$12,950',
        single: '$3,950',
        confirmed: 8,
        notes: [
          'White truffle season in Istria.',
          'Days 5–7 at Le Méridien Grand Hotel Lav, near Split, in place of Hotel Ambasador.',
        ],
      },
      {
        start: '2028-05-14',
        end: '2028-05-24',
        price: '$13,250',
        single: '$3,950',
        confirmed: 0,
      },
      {
        start: '2028-09-17',
        end: '2028-09-27',
        price: '$13,950',
        single: '$4,350',
        confirmed: 0,
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'Prices are per person in US dollars, sharing a double or twin room.' },
      {
        icon: 'single',
        text: 'The single supplement is added to the price for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The journey is one way, from Venice to Dubrovnik; we can arrange your flights home from Dubrovnik.',
      },
      { icon: 'info', text: 'Prices are confirmed when you book and may change until then.' },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Places can be requested while the group comes together; once 10 guests have confirmed, the departure is guaranteed to go ahead.',
      },
    ],
    included: [
      {
        icon: 'hotel',
        text: '10 nights at NH Collection Venezia Grand Hotel Palazzo dei Dogi, Grand Park Hotel Rovinj, Hotel Ambasador Split and Hotel Excelsior Dubrovnik',
      },
      {
        icon: 'meal',
        text: 'Daily breakfast, 5 lunches and 6 dinners, including a farewell dinner within Dubrovnik’s walls',
      },
      {
        icon: 'car',
        text: 'Private transfers throughout, including the coastal drive from Istria to Split',
      },
      { icon: 'boat', text: 'Private water taxi to your palazzo hotel in Venice' },
      { icon: 'guide', text: 'Private guiding and a Peaks2Shores journey director throughout' },
      { icon: 'guide', text: 'A gondola workshop visit with Venice’s master craftsmen' },
      {
        icon: 'meal',
        text: 'A truffle hunt with a local hunter and his dog, and a countryside lunch in Istria',
      },
      { icon: 'wine', text: 'A private wine tasting at an Istrian vineyard' },
      { icon: 'ticket', text: 'An excursion to the waterfalls of Krka National Park' },
      {
        icon: 'boat',
        text: 'A private speedboat day to Hvar and the Pakleni Islands',
      },
      {
        icon: 'wine',
        text: 'A toast atop Mount Srđ, overlooking Dubrovnik and the Adriatic',
      },
      {
        icon: 'gratuity',
        text: 'Entrance fees, including Diocletian’s Palace and Dubrovnik’s walls, and gratuities on included services',
      },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Venice and from Dubrovnik' },
      { icon: 'shield', text: 'Travel insurance, which we strongly recommend' },
      { icon: 'glass', text: 'Meals and drinks not listed as included' },
      { icon: 'sparkle', text: 'Optional activities and personal expenses' },
      { icon: 'passport', text: 'Passport and visa fees' },
    ],
    payment: [
      { icon: 'card', text: 'A deposit of $2,000 per person holds your place.' },
      { icon: 'clock', text: 'The balance is due 120 days before departure.' },
      {
        icon: 'calendar',
        text: 'Booked within 120 days of departure, the full price is due when you book.',
      },
      {
        icon: 'cancel',
        text: 'Cancellation charges rise as the departure nears; see the Booking Terms.',
      },
    ],
  },

  /*
   * La Dolce Vita in Southern Italy: Marc's two departures (his email of 27
   * November 2026), not samples. Pricing is to be finalized after the hotel
   * selection and costing review with Liberty Italy, so no rate is shown, and
   * no guest count ever is. What's included follows his day-by-day (meals,
   * transfers, experiences) and his decisions of 28 November (Ishika's change
   * list, item 7): the transfer from Naples port to Naples Airport on Day 10
   * is included. The booking terms are his section 9.
   */
  'dolce-vita-southern-italy': {
    currency: 'USD',
    departures: [
      {
        start: '2027-05-08',
        end: '2027-05-17',
        price: 'To be announced',
        single: 'To be announced',
        confirmed: 0,
        notes: [
          'Arrive in Bari; depart from Naples Airport.',
          'Optional Rome extension: May 17 – 20, 2027. Optional continuation to The Soul of Sicily: May 22 – 29, 2027.',
        ],
      },
      {
        start: '2027-10-02',
        end: '2027-10-11',
        price: 'To be announced',
        single: 'To be announced',
        confirmed: 0,
        notes: [
          'Arrive in Bari; depart from Naples Airport.',
          'Optional Rome extension: October 11 – 14, 2027. Optional continuation to The Soul of Sicily: dates to be announced.',
        ],
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'Rates for both departures are to be announced.' },
      {
        icon: 'single',
        text: 'Prices will be per person in US dollars, sharing a double or twin room, with a supplement for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The journey is one way, from Bari to Naples. Guests joining the Rome extension depart from Rome.',
      },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Booking Now: the journey is open for reservations but is not yet guaranteed to operate. Once the minimum of 10 paying guests has been reached and the supplier arrangements are confirmed, the departure is guaranteed.',
      },
    ],
    included: [
      {
        icon: 'hotel',
        text: '9 nights at our featured hotels: Borgo Egnazia, Patria Palace, Hilton Sorrento Palace and Hotel Punta Tragara',
      },
      {
        icon: 'meal',
        text: 'Breakfast daily from Day 2, 4 lunches and 4 dinners, including a welcome dinner in Puglia and a farewell dinner on Capri',
      },
      {
        icon: 'car',
        text: 'Transfers throughout, from Bari on arrival to Naples Airport on departure, including the transfer from Naples port to the airport',
      },
      {
        icon: 'boat',
        text: 'Private motorboat crossings to and from Capri, with luggage handling',
      },
      {
        icon: 'guide',
        text: 'A dedicated Peaks2Shores Journey Director throughout, supported by expert local guides and specialists',
      },
      {
        icon: 'ticket',
        text: 'Alberobello, Ostuni and the Valle d’Itria, and Matera’s Sassi with an expert local guide',
      },
      {
        icon: 'meal',
        text: 'Lunch at a traditional masseria, a gourmet lunch in Matera and a seafood lunch on the Adriatic',
      },
      {
        icon: 'sparkle',
        text: 'A papier-mâché artisan experience in Lecce, with pasticciotto and Leccese coffee',
      },
      {
        icon: 'ticket',
        text: 'Amalfi, Positano and Ravello, with Amalfi’s papermaking traditions and the Roman villa beneath Positano',
      },
      { icon: 'boat', text: 'Capri from the sea aboard traditional private gozzo boats' },
      { icon: 'glass', text: 'A farewell aperitivo and dinner on Capri' },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Bari and from Naples' },
      {
        icon: 'route',
        text: 'The optional Rome extension and The Soul of Sicily, each available as an addition',
      },
      { icon: 'shield', text: 'Travel insurance, which we strongly recommend' },
      { icon: 'glass', text: 'Meals and drinks not listed as included' },
      { icon: 'sparkle', text: 'Optional activities and personal expenses' },
      { icon: 'passport', text: 'Passport and visa fees' },
    ],
    payment: [
      { icon: 'card', text: 'Secure your place with a USD 500 per person booking deposit.' },
      {
        icon: 'check',
        text: 'Should the journey not move forward, you may receive a full refund of your booking deposit or choose to apply it as a credit toward a personalized private journey.',
      },
      {
        icon: 'info',
        text: 'Final selling prices, payment schedules and cancellation conditions will be communicated once finalized.',
      },
    ],
  },

  /*
   * The Soul of Sicily: Marc's first departure (his brief of 27 November 2026),
   * not a sample. Its rate is still to be set by Marc, and his possible second
   * departure (2-9 October 2027) waits for his approval: neither is shown.
   * What's included follows the Liberty Sicily itinerary of 22-29 May 2027.
   */
  'soul-of-sicily': {
    currency: 'USD',
    departures: [
      {
        start: '2027-05-22',
        end: '2027-05-29',
        price: 'To be announced',
        single: 'To be announced',
        confirmed: 0,
        notes: ['Arrive at Palermo Airport (PMO); depart from Catania Airport (CTA).'],
      },
    ],
    priceNotes: [
      { icon: 'tag', text: 'Rates for this departure are to be announced.' },
      {
        icon: 'single',
        text: 'Prices will be per person in US dollars, sharing a double or twin room, with a supplement for a room of one’s own.',
      },
      {
        icon: 'route',
        text: 'The journey is one way, from Palermo to Catania; we can arrange your flights.',
      },
      {
        icon: 'group',
        text: 'Each departure travels with a minimum of 10 and a maximum of 18 guests.',
      },
      {
        icon: 'check',
        text: 'Places can be requested while the group comes together; once 10 paying guests have confirmed and the services are reconfirmed, the departure is guaranteed.',
      },
    ],
    included: [
      {
        icon: 'hotel',
        text: '7 nights at our intended five-star hotels: Grand Hotel et des Palmes, Villa Athena and NH Collection Taormina',
      },
      {
        icon: 'meal',
        text: 'Daily breakfast, 3 lunches and 2 dinners, including a welcome dinner in Palermo and a farewell dinner in Taormina',
      },
      {
        icon: 'car',
        text: 'Private transfers throughout, from Palermo Airport on arrival to Catania Airport on departure',
      },
      {
        icon: 'guide',
        text: 'A Peaks2Shores Journey Leader throughout, with expert local guides and specialists',
      },
      { icon: 'meal', text: 'A guided walk through Palermo with its street-food specialties' },
      {
        icon: 'ticket',
        text: 'A private encounter at Palazzo Gangi and an evening visit to Monreale Cathedral',
      },
      { icon: 'meal', text: 'A countryside cooking class and a limoncello masterclass' },
      { icon: 'ticket', text: 'The Valley of the Temples in the late-afternoon light' },
      { icon: 'boat', text: 'A private boat along Taormina’s coastline, with lunch on board' },
      {
        icon: 'wine',
        text: 'Mount Etna by private 4x4, granita making and a wine-pairing lunch at an Etna winery',
      },
      {
        icon: 'ticket',
        text: 'Entrance fees as in the itinerary, including the Palatine Chapel and the Teatro Antico',
      },
    ],
    excluded: [
      { icon: 'plane', text: 'International flights to Palermo and from Catania' },
      { icon: 'shield', text: 'Travel insurance, which we strongly recommend' },
      { icon: 'glass', text: 'Meals and drinks not listed as included' },
      { icon: 'sparkle', text: 'Optional activities and personal expenses' },
      { icon: 'passport', text: 'Passport and visa fees' },
    ],
    payment: [
      { icon: 'card', text: 'The deposit and payment terms will be confirmed with the rate.' },
      {
        icon: 'cancel',
        text: 'Cancellation charges rise as the departure nears; see the Booking Terms.',
      },
    ],
  },
};

export function ratesOf(slug: string): JourneyRates | undefined {
  return journeyRates[slug];
}

/**
 * The departures whose confirmed guests set a journey's status (its card, the
 * home slider, its page's header): its Dates & Prices rows once they are
 * Marc's (no longer `sample`), else its own `departures` from journeys.ts.
 * Sample rows never set a status outside their table, and a departure that
 * has already run never sets one.
 */
export function statusDepartures(
  slug: string,
  departures?: readonly (GuestCount & { start: string })[],
): readonly GuestCount[] {
  const rates = journeyRates[slug];
  const from = rates && !rates.sample ? rates.departures : (departures ?? []);
  return from.filter((d) => isUpcoming(d));
}
