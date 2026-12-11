/** Sports & Events (/experiences/sports-events): the page as written on 23 Nov 2026, in the first template's shape. */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import type { WayPage } from './types';

export const sportsEvents: WayPage = {
  slug: 'sports-events',
  title: 'Sports & Events',
  short: 'Iconic sporting events and cultural celebrations.',
  line: 'Iconic sporting events, extraordinary cultural celebrations and exceptional travel experiences — thoughtfully brought together in one unforgettable journey.',
  lead: 'The event, and everything around it, arranged with the same care: the moment you came for, the hotel you return to each evening, and the days either side.',
  hero: {
    src: '/images/home/way-sports-monaco.jpg',
    alt: 'A race car rounding the Monaco circuit beneath terraces of white umbrellas',
    pos: '50% 70%',
  },
  parts: [
    {
      label: 'The event',
      title: 'Be there for the moment.',
      body: 'From a Grand Prix weekend to the great races and tournaments of the season, we arrange tickets and hospitality around what you most want to see.',
      points: [
        'Tickets and hospitality, arranged for you',
        'Iconic sporting events around the world',
      ],
      photos: [
        {
          src: '/images/home/way-sports-monaco.jpg',
          alt: 'A race car on the Monaco circuit beneath terraces of white umbrellas',
          pos: '50% 72%',
        },
        {
          src: '/images/home/way-events.jpg',
          alt: 'A rider galloping across a green field as spectators look on',
        },
      ],
    },
    {
      label: 'Around it',
      title: 'Everything around the event.',
      body: 'A hotel worth coming back to each evening, private transfers on the busiest days, and dinners booked long before the crowds arrive.',
      points: [
        'Exceptional hotels near the action',
        'Private transfers on event days',
        'Dining and experiences either side of the event',
      ],
      photos: [
        {
          src: '/images/hotels/palazzo-cordusio-milan/04-rooftop-terrace.jpg',
          alt: 'A hotel rooftop terrace above the rooftops of Milan',
        },
        {
          src: '/images/hotels/grand-park-rovinj/03-restaurant-terrace.jpg',
          alt: 'A restaurant terrace above the harbor of Rovinj at sunset, the old town across the water',
        },
      ],
    },
    {
      label: 'Celebrations',
      title: 'Cultural celebrations, as a guest.',
      body: 'Festivals and celebrations rooted in a place and its traditions, joined as a guest rather than a spectator, with the people who keep them alive.',
      points: ['Extraordinary cultural celebrations', 'Authentic encounters with local hosts'],
      photos: [
        {
          src: '/images/drive/south-africa-guests-african-feast.jpg',
          alt: 'Guests in colorful shirts sharing a long dinner table at an African feast',
        },
        {
          src: '/images/drive/south-africa-guests-bo-kaap.jpg',
          alt: 'A group of guests before a pink wall painted with BO-KAAP in rainbow letters, Cape Town',
          pos: '50% 70%',
        },
      ],
    },
  ],
  // The Monaco Grand Prix voyage of the Cruises page, from the same entry in
  // features.ts (the client's review of 8 Dec 2026, para 87).
  featured: {
    label: 'Featured voyages',
    title: 'Voyages worth celebrating.',
    items: ['monaco-grand-prix'],
  },
  cta: { label: 'Plan around an event', href: PRIVATE_TRAVEL_HREF },
};
