import type { JourneyRates } from '@/lib/data/journeyRateTypes';

/*
 * Italy Uncovered: one departure in 2027, set to begin in Bologna as Swiss
 * Elegance ends in Milan, whose date Marc has not published yet (his review
 * of 9 December 2026). So no departure is entered and the page invites an
 * inquiry in place of the table. Enter the date here, and in the journey's
 * record, when he gives it; a price for both journeys together goes in the
 * departure's `withExtension` once he sets one. His words, from Liberty
 * Italy's itinerary and costing of 30 November 2026 (paragraphs 1401-1466):
 * the opening sentence, What's Included in his four groups and in his
 * order, What's Not Included, the lines of `details`, and the Ferrari
 * driving requirements, which close Pricing & Journey Details rather than
 * the itinerary (paragraph 1453). Pricing & Journey Details and Booking &
 * Payment are otherwise the texts every journey shares (journeyRateTypes.ts).
 */
export const rates: JourneyRates = {
  currency: 'USD',
  intro:
    'Each departure is limited to 10–18 guests. Prices are per person in US dollars (USD), based on double occupancy. Single occupancy is available at a supplement.',
  departures: [],
  included: [
    {
      title: 'Accommodation & Hospitality',
      items: [
        {
          icon: 'hotel',
          text: 'Eight nights of luxury accommodation at our three handpicked five-star properties in Bologna, Lake Garda and Venice.',
        },
        { icon: 'meal', text: 'Daily breakfast following the arrival day.' },
        {
          icon: 'meal',
          text: 'Selected lunches and dinners as outlined in the day-by-day itinerary, including exceptional regional dining experiences.',
        },
        { icon: 'meal', text: 'Two dinners at Quellenhof Luxury Resort Lazise.' },
        {
          icon: 'wine',
          text: 'A memorable farewell dinner in Venice, featuring a four-course menu complemented by wines.',
        },
      ],
    },
    {
      title: 'Transportation & Journey Support',
      items: [
        { icon: 'car', text: 'Private transportation throughout the scheduled journey.' },
        { icon: 'boat', text: 'Private water taxi transfer to our Venetian hotel.' },
        // Marc's "water taci" set right.
        { icon: 'boat', text: 'Departure water taxi transfer to Venice Marco Polo Airport.' },
        {
          icon: 'guide',
          text: 'A dedicated English-speaking Peaks2Shores Journey Director throughout the journey, complemented by knowledgeable local guides and specialists.',
        },
      ],
    },
    {
      title: 'Experiences & Discoveries',
      items: [
        {
          icon: 'guide',
          text: 'Privately guided walking tour of Bologna, including admission to the historic Archiginnasio.',
        },
        { icon: 'ticket', text: 'Authentic leather workshop in Bologna.' },
        {
          icon: 'ticket',
          text: 'Ferrari Museum visit and panoramic Ferrari factory tour in Maranello.',
        },
        {
          icon: 'car',
          text: 'Ferrari driving experience, subject to applicable driving eligibility requirements.',
        },
        { icon: 'meal', text: 'Lunch at the legendary Cavallino restaurant in Maranello.' },
        { icon: 'ticket', text: 'Guided visit to the Pagani Museum.' },
        {
          icon: 'meal',
          text: 'Private Food Valley experience, including visits to Parmigiano Reggiano, Prosciutto di Parma and traditional balsamic vinegar producers.',
        },
        { icon: 'meal', text: 'Authentic lunch with a family-owned balsamic vinegar producer.' },
        {
          icon: 'boat',
          text: 'Privately guided visit of Sirmione, complemented by a scenic private boat experience.',
        },
        {
          icon: 'wine',
          text: 'Six-course Michelin-starred tasting menu with wine pairings at Tancredi.',
        },
        {
          icon: 'boat',
          text: 'Two-hour sunset sailing experience on Lake Garda, including Prosecco and Italian delicacies.',
        },
        {
          icon: 'wine',
          text: 'Guided wine estate experience at Masi and Serego Alighieri in Valpolicella, including wine tasting and lunch.',
        },
        { icon: 'guide', text: 'Privately guided walking tour of Verona.' },
        { icon: 'ticket', text: 'Private visit to a traditional Venetian gondola boatyard.' },
        { icon: 'boat', text: 'Traditional gondola ride and lunch in Venice.' },
        { icon: 'guide', text: 'Privately guided walking tour of Venice.' },
        { icon: 'glass', text: 'Traditional Venetian spritz and bacari experience.' },
        {
          icon: 'ticket',
          text: 'Entrance fees for all specifically included visits and experiences.',
        },
      ],
    },
    {
      title: 'Additional Inclusions for Guests Combining Both Journeys',
      items: [
        { icon: 'car', text: 'Private transportation from Milan to Bologna.' },
        { icon: 'meal', text: 'A three-course lunch with wine and water in Modena.' },
        { icon: 'compass', text: 'Time to independently explore the historic city of Modena.' },
      ],
    },
  ],
  excluded: [
    { icon: 'plane', text: 'International flights.' },
    { icon: 'shield', text: 'Travel and medical insurance, which we strongly recommend.' },
    { icon: 'glass', text: 'Meals and beverages not specifically listed as included.' },
    { icon: 'sparkle', text: 'Optional activities, spa treatments and personal expenses.' },
    { icon: 'passport', text: 'Passport and visa fees.' },
    {
      icon: 'gratuity',
      text: 'Gratuities for services not specifically included in the journey.',
    },
  ],
  details: [
    {
      icon: 'route',
      text: 'Italy Uncovered is a nine-day, eight-night journey beginning in Bologna and concluding in Venice.',
    },
    {
      icon: 'compass',
      text: 'Guests may also combine this journey with our Swiss Elegance, Italian Lakes & Milanese Flair journey for a 21-day, 20-night experience beginning in Lucerne and concluding in Venice.',
    },
    {
      icon: 'car',
      text: 'The combined journey includes the connection from Milan to Bologna, complemented by a stop and lunch in Modena.',
    },
  ],
  /* Ferrari Driving Experience – Eligibility (paragraphs 1452-1456): his
     heading, as the card's sub-heading, then his three requirements word for
     word. A no-break space before the dash, so the dash never starts a
     line (it did at 320px). */
  detailsAfterTitle: 'Ferrari Driving Experience\u00a0– Eligibility',
  detailsAfter: [
    { icon: 'info', text: 'Participants must be at least 21 years of age.' },
    {
      icon: 'document',
      text: 'Participants must hold a valid driving license and have at least three years of driving experience.',
    },
    {
      icon: 'document',
      text: 'Guests with non-EU driving licenses require an International Driving Permit or a sworn translation of their driving license issued by the relevant Consulate or Embassy.',
    },
  ],
};
