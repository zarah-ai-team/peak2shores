/**
 * Private Travel (/experiences/private), after the client's review of 9 Dec
 * 2026: bespoke travel as an offering of its own, in ten parts. The opening;
 * the introduction; the six features; designed around you; the stays; the
 * people; four places as inspiration; the three steps; the other ways; the
 * closing band. The words are the client's own. The photographs are the ones
 * he linked (public/images/drive), but for the introduction's (he named
 * none), each cropped by `pos` to its upright frame.
 *
 * This page is the kit's reference: every section here is one of the kinds
 * in types.ts.
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import { HERO_LABEL } from './shared';
import type { WayPage } from './types';

export const privateTravel: WayPage = {
  slug: 'private',
  // The category's name, as on the homepage card and in the other ways'
  // lists; the opening shows the offering's full name (`hero.heading`).
  title: 'Private Travel',
  short: 'Bespoke destinations and stays, designed around you.',
  line: 'Bespoke destinations, exceptional stays and authentic experiences — exclusively designed around you and the way you love to travel.',
  hero: {
    // The homepage card's photograph, from its full-size Drive file (2560px
    // wide; the card's copy is 1400px, too small for the opening on a phone).
    src: '/images/drive/italy-venice-spritz-grand-canal.jpg',
    alt: 'Two spritzes on a terrace above the Grand Canal in Venice, the Salute dome beyond',
    pos: '84% 50%',
    label: HERO_LABEL,
    heading: 'Bespoke Private Travel',
  },
  sections: [
    {
      kind: 'intro',
      label: 'The luxury of traveling your way',
      title: 'No two travelers are alike. Neither should their journeys be.',
      body: [
        'Perhaps you dream of discovering the hidden treasures of Italy, embarking on an extraordinary African safari, exploring the cultural wonders of Asia or celebrating a special milestone with the people closest to you.',
        'Whatever inspires you, we believe the most memorable journeys are those that reflect who you are, what you love and how you wish to experience the world.',
        'Drawing on decades of travel expertise, personal discoveries and trusted relationships across the globe, we bring your aspirations to life through thoughtfully curated journeys that are entirely your own.',
      ],
      // Beside the words, as on Cruises and Safari; the review names no
      // photograph here. One of his own from Drive, shown nowhere else on
      // this page: to confirm with him.
      photo: {
        src: '/images/drive/switzerland-guests-grindelwald-bench.jpg',
        alt: 'Three travelers on a wooden bench near Grindelwald, turned toward the camera, snow-capped Alps behind them',
        pos: '60% 50%',
      },
    },
    {
      kind: 'difference',
      tone: 'mist',
      label: 'The Peaks2Shores difference',
      title: 'Travel beautifully. Travel personally.',
      items: [
        {
          icon: 'fingerprint',
          title: 'Uniquely Yours',
          text: 'Personally crafted journeys inspired by your interests, passions and preferred pace of travel.',
        },
        {
          icon: 'globe',
          title: 'Global Reach. Local Expertise.',
          text: 'Trusted destination specialists and personal relationships around the world.',
        },
        {
          icon: 'key',
          title: 'Beyond the Expected',
          text: 'Privileged access, authentic encounters and extraordinary experiences.',
        },
        {
          icon: 'building',
          title: 'Exceptional Stays',
          text: 'Handpicked hotels, lodges and private retreats with character and a genuine sense of place.',
        },
        {
          icon: 'clock',
          title: 'The Luxury of Time',
          text: 'The freedom to explore, linger and embrace each destination at your own pace.',
        },
        {
          icon: 'handshake',
          title: 'Personal Care',
          text: 'Thoughtful planning, seamless coordination and personalized support throughout your journey.',
        },
      ],
    },
    {
      kind: 'split',
      layout: 'between',
      label: 'Designed around you',
      title: 'Inspired by what you love.',
      body: [
        'From romantic escapes and multigenerational family adventures to culinary discoveries, cultural immersions and unforgettable celebrations, every journey begins with understanding what matters most to you.',
        'Together, we explore the possibilities, uncover experiences you may never have considered and create a journey that feels effortlessly personal.',
        'Because true luxury is not simply about where you travel, but how you experience it.',
      ],
      photos: [
        {
          src: '/images/drive/egypt-temple-columns-guest.jpg',
          alt: 'Traveler in a cream dress and sun hat among the giant carved columns of an Egyptian temple',
          pos: '56% 50%',
        },
        {
          src: '/images/home/hw-personal-zambia.jpg',
          alt: 'Marc Haeni with two local experts on safari in Zambia',
        },
      ],
    },
    {
      kind: 'gallery',
      layout: 'four',
      label: 'Exceptional stays',
      title: 'Extraordinary places to call home.',
      body: [
        'We believe where you stay is an integral part of how you experience a destination. Our properties are thoughtfully selected for their distinctive character, exceptional hospitality and authentic sense of place — always with your personal preferences in mind.',
      ],
      items: [
        {
          photo: {
            src: '/images/drive/morocco-marrakech-riad-courtyard.jpg',
            alt: 'Woman drinking mint tea in the tiled courtyard of a Marrakech riad',
            pos: '80% 50%',
          },
          title: 'Moroccan Riad',
        },
        {
          photo: {
            src: '/images/drive/kenya-coast-villa-pool-aerial.jpg',
            alt: 'Thatched white villa with a turquoise pool and pink bougainvillea on the Kenyan coast',
            pos: '52% 50%',
          },
          title: 'Indian Ocean Retreat',
        },
        {
          photo: {
            src: '/images/drive/switzerland-zermatt-hotel-winter-matterhorn.jpg',
            alt: 'A hotel in Zermatt lit up on a winter evening with the Matterhorn behind',
            pos: '65% 50%',
          },
          title: 'Alpine Retreats',
        },
        {
          photo: {
            src: '/images/drive/kenya-mara-villa-plunge-pool.jpg',
            alt: 'Couple relaxing at the plunge pool of a tented private villa in the Masai Mara',
            pos: '64% 50%',
          },
          title: 'Luxury Safari Lodge – Kenya',
        },
      ],
    },
    {
      kind: 'split',
      label: 'Authentic connections',
      title: 'Access comes from people, not passes.',
      body: [
        'The most treasured travel memories often begin with the people we meet along the way.',
        'Through our longstanding relationships with exceptional local guides, artisans, hosts and destination specialists, we bring you closer to the heart and soul of the places you visit.',
        'From stepping behind the doors of a private historic residence to sharing a meal with a local family, discovering the secrets of traditional craftsmanship or enjoying an extraordinary experience away from the crowds, these are the moments that transform a wonderful journey into an unforgettable one.',
      ],
      photos: [
        {
          src: '/images/drive/morocco-desert-host-welcome.jpg',
          alt: 'Host in an orange turban pouring sparkling wine beside a fire in the desert at dusk',
          pos: '52% 35%',
        },
        {
          src: '/images/drive/switzerland-alpabzug-cattle-descent.jpg',
          alt: 'Farmers fixing a flower headdress to a cow for the Alpabzug, the Alpine cattle descent in Switzerland',
          pos: '47% 50%',
        },
      ],
    },
    {
      kind: 'gallery',
      layout: 'four',
      tone: 'mist',
      label: 'Destination inspiration',
      title: 'A world of extraordinary possibilities.',
      body: [
        'From majestic Alpine peaks and sun-kissed Mediterranean shores to the wild landscapes of Africa and the cultural treasures of Asia, let our favorite destinations inspire your next extraordinary journey.',
      ],
      // Each place leads to its own part of /destinations (para 492). The
      // site has no Mallorca there, so that card leads nowhere.
      items: [
        {
          photo: {
            src: '/images/drive/switzerland-murren-village.jpg',
            alt: 'Mürren village on its cliff-top terrace beneath snow-covered Alpine peaks',
            pos: '64% 50%',
          },
          title: 'Mürren, Switzerland',
          href: '/destinations#switzerland',
        },
        {
          photo: {
            src: '/images/drive/spain-mallorca-cove-aerial.jpg',
            alt: 'Turquoise cove with anchored boats and a small beach on the coast of Mallorca',
            pos: '53% 50%',
          },
          title: 'Mallorca, Spain',
        },
        {
          photo: {
            src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
            alt: 'Guests on a wooden lodge deck in Tsavo watching elephants at a waterhole at sunset',
            pos: '70% 50%',
          },
          title: 'Tsavo West, Kenya',
          href: '/destinations#kenya-tanzania',
        },
        {
          photo: {
            src: '/images/drive/china-beijing-temple-of-heaven.jpg',
            alt: 'Woman with a painted parasol facing the Hall of Prayer for Good Harvests in Beijing',
            pos: '21% 50%',
          },
          title: 'Beijing, China',
          href: '/destinations#china',
        },
      ],
      closing:
        'Our signature journeys are just the beginning. Each can be reimagined as a private experience, or we can create something entirely new, exclusively for you.',
      button: { label: 'Explore Our Destinations', href: '/destinations' },
    },
    {
      kind: 'steps',
      label: 'From inspiration to reality',
      title: 'Your journey starts here.',
      // A drawing for each step, as on Cruises and Safari: the conversation,
      // the itinerary drawn between places, the extraordinary.
      steps: [
        {
          icon: 'chat',
          title: 'Let’s Get to Know You',
          text: 'We begin with a personal conversation to understand your aspirations, interests, preferences and travel style.',
        },
        {
          icon: 'route',
          title: 'Crafting Your Journey',
          text: 'Together with our trusted local specialists, we design and refine a personalized itinerary, thoughtfully considering every detail.',
        },
        {
          icon: 'sparkle',
          title: 'Experience the Extraordinary',
          text: 'With your arrangements carefully coordinated, you are free to immerse yourself in the experience and enjoy every moment.',
        },
      ],
      button: { label: 'Design Your Journey', href: PRIVATE_TRAVEL_HREF },
    },
    { kind: 'more' },
    {
      kind: 'cta',
      body: [
        'Whether you already have a destination in mind or are simply dreaming about your next adventure, we would love to hear from you.',
        'Share your inspiration with us, and together, we’ll create something truly extraordinary.',
      ],
      button: { label: 'Design Your Journey', href: PRIVATE_TRAVEL_HREF },
    },
  ],
};
