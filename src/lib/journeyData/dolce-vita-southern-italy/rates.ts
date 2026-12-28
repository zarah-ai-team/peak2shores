import { notIncluded, type JourneyRates } from '@/lib/data/journeyRateTypes';
import { rangeWithYear, sicilyDepartures } from '../soul-of-sicily/dates';

/*
 * La Dolce Vita in Southern Italy: Marc's two departures (his email of 27
 * November 2026), each beginning in Bari and ending in Naples (the client's
 * copy document of 5 December 2026). Pricing is to be finalized after the
 * hotel selection and costing review with Liberty Italy, so the table reads
 * "On request"; no single supplement and no guest count is ever shown.
 * What's included follows his day-by-day (meals, transfers, experiences)
 * and his decisions of 28 November (Ishika's change list, item 7): the
 * transfer from Naples port to Naples Airport on Day 10 is included; the
 * Journey Director's line closes the list (his ruling of 7 December:
 * accommodation, meals, transport, experiences, people, as the copy
 * document reorders it). The dates of the Rome extension and of The Soul of
 * Sicily in the notes are his coordinated dates (his review of 9 December
 * 2026); The Soul of Sicily's are read from its own Dates & Prices, spring
 * with spring and autumn with autumn.
 * What's Not Included: the flight line, then this journey's own line on the
 * Rome extension and The Soul of Sicily, then the common lines every
 * journey shares (the copy document's block S10), in place of four lines
 * worded otherwise, and with the line on gratuities the page lacked.
 * Pricing & Journey Details and Booking & Payment are the texts every
 * journey shares (journeyRateTypes.ts); he supplied no line of this
 * journey's own for the first, so `details` keeps the site's.
 */
export const rates: JourneyRates = {
  currency: 'USD',
  begins: 'Bari',
  ends: 'Naples',
  departures: [
    {
      start: '2027-05-08',
      end: '2027-05-17',
      confirmed: 0,
      notes: [
        'Arrive in Bari; depart from Naples Airport.',
        'Optional Rome extension: May 17 – 20, 2027.',
        `Optional continuation to The Soul of Sicily: ${rangeWithYear(sicilyDepartures[0])}.`,
      ],
    },
    {
      start: '2027-10-02',
      end: '2027-10-11',
      confirmed: 0,
      notes: [
        'Arrive in Bari; depart from Naples Airport.',
        'Optional Rome extension: October 11 – 14, 2027.',
        `Optional continuation to The Soul of Sicily: ${rangeWithYear(sicilyDepartures[1])}.`,
      ],
    },
  ],
  included: [
    {
      icon: 'hotel',
      text: '9 nights at our featured hotels: Borgo Egnazia, Patria Palace, Hilton Sorrento Palace and Hotel Punta Tragara',
    },
    {
      icon: 'meal',
      text: 'Breakfast daily from Day\u00a02, 4 lunches and 4 dinners, including a welcome dinner in Puglia and a farewell dinner on Capri',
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
      icon: 'ticket',
      text: 'Alberobello, Ostuni and the Valle d’Itria, and Matera’s Sassi with an expert local guide',
    },
    {
      icon: 'meal',
      text: 'Lunch at a traditional masseria, a gourmet lunch in Matera and a seafood lunch on the Adriatic',
    },
    {
      icon: 'sparkle',
      text: 'A papier-\u2060mâché artisan experience in Lecce, with pasticciotto and Leccese coffee',
    },
    {
      icon: 'ticket',
      text: 'Amalfi, Positano and Ravello, with Amalfi’s papermaking traditions and the Roman villa beneath Positano',
    },
    { icon: 'boat', text: 'Capri from the sea aboard traditional private gozzo boats' },
    { icon: 'glass', text: 'A farewell aperitivo and dinner on Capri' },
    {
      icon: 'guide',
      text: 'A dedicated Peaks2Shores Journey Director throughout, supported by expert local guides and specialists',
    },
  ],
  excluded: notIncluded([
    { icon: 'plane', text: 'International flights to Bari and from Naples' },
    {
      icon: 'route',
      text: 'The optional Rome extension and The Soul of Sicily, each available as an addition',
    },
  ]),
  details: [
    {
      icon: 'route',
      text: 'The journey is one way, from Bari to Naples. Guests joining the Rome extension depart from Rome.',
    },
  ],
};
