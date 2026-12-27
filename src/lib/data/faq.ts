import { availability, limitedAvailability, STATUSES } from '@/lib/availability';
import { site } from '@/lib/site';

export type FaqItem = { question: string; answer: string };

/**
 * The three statuses with the meanings Marc gives them in the legend (his
 * review of 9 December 2026), read from availability.ts so that the answer
 * never differs from a journey's page: "Booking Now: reservations open;
 * departure not yet guaranteed. Guaranteed: …"
 */
const STATUS_MEANINGS = STATUSES.map((status) => {
  const { label, meaning } = availability[status];
  return `${label}: ${meaning.charAt(0).toLowerCase()}${meaning.slice(1)}`;
}).join(' ');

/** Marc's answer on group size (his review of 23 November 2026), word for word. */
const GROUPS =
  'Our journeys are designed for a minimum of 10 and a maximum of 18 guests. Small enough to feel personal, yet large enough to create a wonderful sense of shared discovery and connection.';

/*
 * The FAQ, worded as in the launch brief (28 Oct), but for the deposit: it
 * secures a place from "Booking Now" on, as Marc's statuses have said since 9
 * December (lib/availability.ts). Questions whose answer is
 * still a [placeholder] for Marc are left out until he supplies it, never
 * published half-written:
 *   journeys — "What is included?" (meals and other inclusions per journey),
 *              "How active is the journey?" (pace and walking per journey);
 *   plan     — "How far ahead should I plan?" (lead time).
 * "Can I combine Swiss Elegance with Italy Uncovered?" belongs on
 * those two journey pages only, and goes in when they are on the site.
 */

/** On every journey page, under Dates & Rates. */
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
      'Yes. Any journey can become a private journey for your family or friends, with the same hotels and the same people on the ground.',
  },
  {
    question: 'Do I need travel insurance?',
    answer: 'Yes. Comprehensive travel insurance is required. Details are in our Booking Terms.',
  },
  {
    question: 'How do I request a place?',
    answer: `Choose Request your place on the journey’s page, or write to ${site.email}. A booking deposit secures your place; see the Booking Terms for the payment schedule.`,
  },
];

/** At the end of the Plan Your Journey page. */
export const planFaq: FaqItem[] = [
  {
    question: 'How does planning a private journey work?',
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
 * "Good to know" on the Journeys page: the questions Ishika drafted (3 Nov)
 * that already have an answer, with Marc's own answers and his question on
 * the availability statuses (his review of 23 November 2026, sections 3D and
 * 4). The rest of her list waits for Marc's picks and his answers to the
 * [bracketed] parts.
 *
 * Three more, on more general matters, since Marc's review of 24 December
 * 2026: asking for a place, flights, and insurance and documents. They follow
 * what the journeys' own pages say (journeyRateTypes.ts, availability.ts, and
 * every journey's What's Included): a change there belongs here too. The list
 * keeps to the journeys themselves: no question on a guest's own situation,
 * such as traveling alone (the user's note of 27 December 2026).
 */
export const journeysFaq: FaqItem[] = [
  {
    question: 'How large are the groups?',
    answer: GROUPS,
  },
  {
    question: 'What do the different journey availability statuses mean?',
    // The Limited Availability sentence: the client's list of 21 December 2026.
    answer: `Each departure shows one of three statuses. ${STATUS_MEANINGS} When only a few places remain, a guaranteed departure also shows ${limitedAvailability.label}. Each journey’s page shows the status of every departure beside its dates; the journey itself shows Guaranteed as soon as one of them is guaranteed, and Sold Out only once every one is full.`,
  },
  {
    question: 'How do I request my place?',
    answer: `Choose your departure on the journey’s page and send us your request, or write to ${site.email}. It commits you to nothing: our team will be in touch to answer your questions and guide you through the next steps. Your place is then secured with a booking deposit.`,
  },
  {
    question: 'What is the pace like?',
    answer:
      'Thoughtfully balanced. Each journey blends enriching discoveries and memorable experiences with time to slow down, explore independently and simply enjoy being there.',
  },
  {
    question: 'What’s included?',
    answer:
      'Every detail is thoughtfully considered. Depending on the journey, inclusions may feature exceptional accommodations, private transfers, expert local guides, distinctive culinary experiences and carefully curated activities. Full details are outlined on each journey page.',
  },
  {
    question: 'Are international flights included?',
    answer:
      'No. International flights are not included; we’re happy to advise on the best connections. Any flight that is part of the journey itself is listed under What’s Included on its page.',
  },
  {
    question: 'What should I know about insurance, passports and visas?',
    answer:
      'We strongly recommend travel and medical insurance for every guest. Passport, visa and entry requirements depend on your nationality and on the countries you visit, so please check the official sources for your own situation well before you travel. Insurance and any passport, visa and entry fees are not included in the price of a journey.',
  },
  {
    question: 'Can you arrange a private or customized journey?',
    answer:
      'Absolutely. Beyond our published journeys, we create beautifully tailored travel experiences shaped around your interests, aspirations and preferred dates. Whether you’re traveling with family, friends or as a private group, we’ll work with you to design a journey that is uniquely yours.',
  },
  {
    question: 'Will more journeys and departure dates be announced?',
    answer:
      'Absolutely. We’re continually developing new journeys and releasing additional departure dates. Join The Circle to be among the first to discover what’s coming next and receive our latest journey announcements and updates.',
  },
];
