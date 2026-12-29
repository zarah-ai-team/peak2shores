/** Small Luxury Group Journeys (/experiences/small-group): the page as written on 23 Nov 2026, in the first template's shape. */
import type { WayPage } from './types';

export const smallGroup: WayPage = {
  slug: 'small-group',
  title: 'Small Luxury Group Journeys',
  short: 'A small circle of travelers, exceptional places, discovery shared.',
  line: 'Intimate journeys shared with a small circle of fellow travelers, bringing together exceptional places, meaningful experiences and the joy of discovering the world together.',
  lead: 'Our signature journeys, traveled with a small circle of like-minded guests: personally curated by Marc, thoughtfully paced, and looked after from the first evening to the last.',
  hero: {
    src: '/images/home/way-group-lucerne-tower.jpg',
    alt: 'The Water Tower and Chapel Bridge on the clear Reuss, Lucerne',
  },
  parts: [
    {
      label: 'The journeys',
      title: 'Curated, not catalogued.',
      body: 'Every journey is shaped by Marc’s own experience and recommendations: the hotels he would choose, the people he would want you to meet, the afternoons he would leave free.',
      points: [
        'Handpicked luxury hotels, an integral part of the journey',
        'Expert local guides who bring each destination to life',
        'Private transfers, carefully coordinated throughout',
      ],
      // The group in Lucerne stands second, in a wide frame: the first is
      // upright and would cut off the guests at both ends.
      photos: [
        {
          src: '/images/drive/switzerland-guests-matterhorn-selfie.jpg',
          alt: 'Four guests smiling in front of the Matterhorn above Zermatt',
          pos: '50% 40%',
        },
        {
          src: '/images/drive/switzerland-guests-lucerne-chapel-bridge.jpg',
          alt: 'A group of guests by the Chapel Bridge and Water Tower in Lucerne',
        },
        {
          src: '/images/home/xp-taste.jpg',
          alt: 'Friends dining by candlelight on a lakeside terrace at dusk',
        },
      ],
    },
    {
      label: 'Shared moments',
      title: 'A small circle, and a long table.',
      body: 'Small by design, so the journey feels personal: meals worth lingering over, conversations that carry on into the evening, and the joy of discovering a place together.',
      points: [
        'Culinary discoveries, from regional specialties to celebrated wines',
        'Authentic encounters with the people who bring each place to life',
        'Time together, and time of your own',
      ],
      photos: [
        {
          src: '/images/home/rh-pause-valpolicella.jpg',
          alt: 'Guests at a long candlelit table under a pergola over the Valpolicella vineyards',
          whole: true,
        },
        {
          src: '/images/hotels/majestic-bologna/05-majestic-terraces.jpg',
          alt: 'Candlelit tables under chandeliers on a garden terrace in Bologna at night',
        },
      ],
    },
    {
      label: 'Thoughtfully paced',
      title: 'The luxury of time.',
      body: 'Thoughtfully balanced itineraries combine extraordinary discoveries, memorable experiences, and time to truly enjoy each destination. A free afternoon isn’t a gap in the plan; it is the plan.',
      points: [
        'Meaningful free time, built in on purpose',
        'Trusted local support throughout the experience',
      ],
      photos: [
        {
          src: '/images/drive/switzerland-guests-grindelwald-bench.jpg',
          alt: 'Guests resting on a bench facing the peaks above Grindelwald',
        },
        {
          src: '/images/drive/switzerland-guests-lavaux-vineyards.jpg',
          alt: 'Two guests with glasses of wine above the Lavaux vineyards and Lake Geneva',
        },
      ],
    },
  ],
  cta: { label: 'See the journeys', href: '/journeys' },
};
