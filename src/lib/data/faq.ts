import { availability, booking, BOOKING_DEPOSIT, STATUSES, statusGuide } from '@/lib/availability';
import { site } from '@/lib/site';

/** A question and its answer: one text, or a paragraph for each. */
export type FaqItem = { question: string; answer: string | readonly string[] };

/** The questions on one matter, under its name. */
export type FaqGroup = { title: string; items: readonly FaqItem[] };

/** Marc's answer on group size (his review of 23 November 2026), word for word. */
const GROUPS =
  'Our journeys are designed for a minimum of 10 and a maximum of 18 guests. Small enough to feel personal, yet large enough to create a wonderful sense of shared discovery and connection.';

/**
 * What each status means, a line each, as the table above the questions has
 * it: "Booking Now: Reservations are open …"
 */
const STATUS_MEANINGS = STATUSES.map(
  (status) => `${availability[status].label}: ${statusGuide[status].means}`,
);

/*
 * The questions of three pages. Whatever an answer says of the group, the
 * statuses and the booking deposit is also said in lib/availability.ts and on
 * the journeys' own pages (data/journeyRateTypes.ts): a change there belongs
 * here too.
 */

/**
 * For a journey's own page, worded as in the launch brief (28 October 2026).
 * No page shows them now.
 */
export const journeyFaq: FaqItem[] = [
  {
    question: 'How large is the group?',
    answer: GROUPS,
  },
  {
    question: 'Are international flights included?',
    answer:
      'No. International flights are not included; we’re happy to advise on the best connections.',
  },
  {
    question: 'Is Marc on every journey?',
    answer:
      'Marc personally curates every journey and hosts selected departures, marked “Hosted by Marc”.',
  },
  {
    question: 'Can I travel on my own dates?',
    answer:
      'Yes. Any journey can become a Private Journey for your family or friends, with the same hotels and the same people on the ground.',
  },
  {
    question: 'Do I need travel insurance?',
    answer:
      'We strongly recommend comprehensive travel insurance. Details are in our Booking Terms & Conditions.',
  },
  {
    question: 'How do I request a place?',
    answer: `Choose Request your place on the journey’s page, or write to ${site.email}. A booking deposit secures your place; see the Booking Terms & Conditions for more.`,
  },
];

/** At the end of the Plan Your Journey page. */
export const planFaq: FaqItem[] = [
  {
    question: 'How does planning a Private Journey work?',
    answer:
      'Tell us a little about who’s traveling and when. Our team will be in touch, and we design the journey around you.',
  },
  {
    question: 'Can you arrange cruises, villas and sporting events?',
    answer:
      'Yes. Tell us what you have in mind in the form, and we’ll shape it around the way you like to travel.',
  },
  {
    question: 'Does sending an inquiry commit me to anything?',
    answer: 'No. Inquiring holds nothing and commits you to nothing.',
  },
];

/**
 * "Good to know" on the Journeys page: Marc's four groups, in his order and
 * his words (his review of 26 December 2026). Six questions were there before
 * and keep his earlier answers under their new wording, but for the one on
 * when a journey is guaranteed, which answers with the table's own sentences.
 * The question on traveling alone is back (the client's note of 30 December
 * 2026): its last sentence names no figure.
 */
export const journeysFaq: FaqGroup[] = [
  {
    title: 'The Peaks2Shores Experience',
    items: [
      {
        question: 'How many guests travel on each small luxury group journey?',
        answer: GROUPS,
      },
      {
        question: 'Can I travel on my own?',
        answer:
          'Absolutely! Our Small Luxury Group Journeys offer a wonderful opportunity for solo travelers to discover extraordinary destinations alongside like-minded guests while enjoying the comfort and privacy of their own accommodation. A single supplement is available upon request.',
      },
      {
        question: 'What is the pace of a Peaks2Shores journey?',
        answer:
          'Thoughtfully balanced. Each journey blends enriching discoveries and memorable experiences with time to slow down, explore independently and simply enjoy being there.',
      },
      {
        question: 'Who will accompany us throughout the journey?',
        answer:
          'Our journeys are accompanied by a dedicated, experienced English-speaking Journey Director, complemented by carefully selected local guides and destination specialists who bring each destination’s history, culture and traditions to life.',
      },
      {
        question: 'What type of hotels and accommodations can I expect?',
        answer: [
          'We believe where you stay is an integral part of how you experience a destination. Our hotels, lodges and other accommodations are thoughtfully selected for their distinctive character, authentic sense of place, exceptional hospitality and comfort.',
          'Featured properties are subject to availability and final confirmation. Should an alternative be required, we will carefully select a property of comparable quality and character.',
        ],
      },
      {
        question: 'Will I have time to explore independently?',
        answer:
          'Absolutely. We believe the luxury of time is one of the most important elements of an extraordinary journey. Our itineraries thoughtfully balance curated experiences with opportunities to relax, enjoy your surroundings and explore at your own pace.',
      },
    ],
  },
  {
    title: 'Reservations, Payments & Availability',
    items: [
      {
        question: 'How do I reserve my place on a journey?',
        answer: `Simply select your preferred journey and departure date and submit a booking request without obligation. Our team will personally connect with you to discuss the details and guide you through the booking process. A booking deposit of ${BOOKING_DEPOSIT} per person secures your place once your reservation is confirmed.`,
      },
      {
        question: 'When is my journey guaranteed to depart?',
        answer: [
          booking.guaranteed,
          `Each scheduled departure displays one of three availability statuses. Only “${availability.guaranteed.label}” means that your departure is officially confirmed.`,
          ...STATUS_MEANINGS,
        ],
      },
      {
        question: 'What happens if my journey does not reach the minimum group size?',
        answer:
          'Should Peaks2Shores not proceed with a scheduled departure, your booking deposit will be fully refunded or, at your preference, applied as a credit toward a personalized Private Journey.',
      },
      {
        question: 'What is included in the journey price?',
        answer:
          'Every detail is thoughtfully considered. Depending on the journey, inclusions may feature exceptional accommodations, private transfers, expert local guides, distinctive culinary experiences and carefully curated activities. Full details are outlined on each journey page.',
      },
      {
        question: 'How do I make payments, and what are the cancellation policies?',
        answer:
          'Payments can be arranged by credit card or bank transfer. The applicable payment schedules, cancellation policies and other booking conditions are outlined in our journey-specific Terms & Conditions, which will be provided during the booking process.',
      },
    ],
  },
  {
    title: 'Preparing for Your Journey',
    items: [
      {
        question: 'When should I arrange my international flights?',
        answer:
          'International airfare is not included in our journey prices. We recommend waiting until your departure has been officially guaranteed before purchasing non-refundable airline tickets, or booking a fully refundable ticket. Our team will be happy to provide guidance regarding arrival and departure airports and recommended flight timings.',
      },
      {
        question: 'How physically demanding are your journeys?',
        answer:
          'Each journey is different. While our itineraries are thoughtfully paced, certain experiences may involve extended walking, uneven terrain, stairs, higher altitudes or other physical considerations. We encourage you to discuss any specific requirements with our team before booking so we can help you select the journey best suited to you.',
      },
      {
        question: 'Can you accommodate dietary preferences and special requirements?',
        answer:
          'We understand that every traveler is different. Please share any dietary preferences, allergies, mobility considerations or other special requirements with us during the booking process. We will work closely with our local partners to accommodate your needs wherever possible.',
      },
      {
        question: 'Do I need travel insurance?',
        answer:
          'We strongly recommend comprehensive travel insurance, including coverage for trip cancellation, interruption, overseas medical expenses and emergency evacuation. Our team can provide guidance on important considerations when preparing for your journey.',
      },
      {
        question: 'What about passports, visas and entry requirements?',
        answer: [
          'Passport, visa, health and other entry requirements vary depending on your nationality, personal circumstances and the destinations included in your journey. We encourage all guests to consult the relevant embassies, consulates and other official authorities well in advance of travel for the most up-to-date information.',
          'Each traveler is responsible for obtaining the necessary travel documents and ensuring compliance with all applicable entry, transit and health requirements throughout their journey.',
        ],
      },
      {
        question: 'What support will I receive before and during my journey?',
        answer:
          'Personal care is at the heart of the Peaks2Shores experience. From your initial inquiry through your travel preparations and throughout your journey, our team and trusted local partners are there to provide guidance, assistance and personalized support.',
      },
    ],
  },
  {
    title: 'Personalizing Your Experience',
    items: [
      {
        question: 'Can I extend my journey before or after the scheduled departure?',
        answer:
          'Absolutely! Whether you wish to arrive a few days earlier, extend your stay in a favorite destination, combine two of our signature journeys or discover an entirely new region, our team would be delighted to create a personalized extension exclusively for you.',
      },
      {
        question: 'Can I experience a journey privately or have one designed exclusively for me?',
        answer:
          'Absolutely. Beyond our published journeys, we create beautifully tailored travel experiences shaped around your interests, aspirations and preferred dates. Whether you’re traveling with family, friends or as a private group, we’ll work with you to design a journey that is uniquely yours.',
      },
      {
        question: 'Will additional journeys and departure dates be announced?',
        answer:
          'Absolutely. We’re continually developing new journeys and releasing additional departure dates. Join The Circle to be among the first to discover what’s coming next and receive our latest journey announcements and updates.',
      },
    ],
  },
];
