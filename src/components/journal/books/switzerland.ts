import type { JournalBook } from '../types';

/* Switzerland: twelve pages, in the order of Marc's note of 28 December 2026.
   The guests' postcard from Lucerne stands among the moments, and the fact
   about Jungfraujoch beside its film. */
export const switzerland: JournalBook = {
  slug: 'switzerland',
  title: 'Switzerland',
  line: 'My homeland. Timeless beauty, cherished traditions and endless discoveries.',
  cover: {
    src: '/images/journal/covers/switzerland.jpg',
    alt: 'Illustrated cover: the Matterhorn above a green meadow with a red mountain train',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journeys/jy-grindelwald-train.jpg',
        alt: 'A red mountain train climbs a flower meadow below the snowy Jungfrau massif near Grindelwald, Switzerland',
        pos: '53% 50%',
      },
      place: 'Bernese Oberland · Jungfrau Region',
      headline: 'Through the heart of the Swiss Alps.',
      at: 'bottom',
    },
    {
      kind: 'story',
      name: 'Marc’s roots',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/switzerland/02-solothurn-market-square.jpg',
          alt: 'Market day in Solothurn’s Old Town: flower stalls below the medieval clock tower and a yellow Baroque house',
          pos: '30% 50%',
        },
      },
      place: 'Solothurn · Switzerland',
      headline: 'Where my story began.',
      text: 'Beyond its celebrated Alpine landscapes, Switzerland is home to beautiful historic small towns like Solothurn. With its elegant Baroque architecture, charming Old\u00a0Town and picturesque Aare\u00a0River, my birthplace will always hold a special place in my heart.',
    },
    {
      kind: 'postcard',
      bg: {
        src: '/images/story-hero.jpg',
        alt: 'The trail to Bachalpsee above Grindelwald, snowy peaks and a green alpine lake',
      },
      marc: {
        img: {
          src: '/images/journal/switzerland/03-marc-first-cliff-walk.jpg',
          alt: 'Marc Haeni on the First Cliff Walk above Grindelwald, snowy peaks behind him',
          pos: '75% 50%',
        },
      },
      note: [
        'No matter where my travels take me, Switzerland will always be home. Its majestic peaks, beautiful lakes, charming villages and cherished traditions have shaped my love for travel and inspired the very essence of Peaks2Shores.',
        'It is a homeland I never tire of rediscovering and one I love sharing with others.',
      ],
      sign: ['Warm wishes,', 'Marc'],
      stamp: { src: '/images/journeys/jy-grindelwald-train.jpg', alt: '' },
      place: 'Grindelwald, Switzerland',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/switzerland/02-burgenstock-above-the-clouds.jpg',
        alt: 'Autumn forest on the Hammetschwand ridge above a sea of cloud over Lake Lucerne at sunrise',
      },
      place: 'Bürgenstock · Lake\u00a0Lucerne',
      headline: 'Above the clouds.',
      at: 'top',
      credit: 'Photo © Bürgenstock Hotels AG',
    },
    {
      kind: 'story',
      name: 'A place close to my heart',
      side: 'right',
      main: {
        img: {
          src: '/images/journal/switzerland/05-gstaad-promenade-winter.jpg',
          alt: 'Two horses draw a carriage along Gstaad’s snow-covered promenade, between wooden chalets',
          pos: '50% 60%',
        },
        caption: 'The timeless charm of Gstaad in winter.',
      },
      place: 'Gstaad · Saanenland',
      headline: 'Alpine elegance with an authentic soul.',
      text: 'Renowned for its understated elegance, traditional wooden chalets and beautiful mountain landscapes, Gstaad is also a place of personal significance to me. With my godmother living in the region, Saanenland holds a particularly special place in my heart.',
      second: {
        img: {
          src: '/images/journal/switzerland/05-arnensee-summer.jpg',
          alt: 'Arnensee, a long mountain lake among wooded slopes and summer pastures, seen from above',
        },
        caption: 'Summer tranquility at Arnensee.',
      },
    },
    {
      kind: 'story',
      name: 'Authentic traditions',
      side: 'left',
      main: {
        img: {
          src: '/images/journal/switzerland/06-alpine-cheesemaking.jpg',
          alt: 'A cheesemaker lifts the fresh curd out of a copper kettle in a cloth',
          pos: '50% 40%',
        },
        caption: 'The centuries-old art of Alpine cheesemaking.',
      },
      place: 'Swiss heritage',
      headline: 'Traditions that never grow old.',
      text: 'From Alpine cheese making to sharing a traditional fondue surrounded by mountain pastures, some of Switzerland’s most memorable experiences are also its simplest.',
      second: {
        img: {
          src: '/images/journal/switzerland/06-fondue-pot-with-a-view.jpg',
          alt: 'Friends share a meal inside a giant wooden fondue pot on a mountain pasture, two cows beside them',
          pos: '50% 100%',
        },
        caption: 'Fondue with a rather extraordinary view.',
      },
    },
    {
      kind: 'film',
      poster: {
        src: '/images/journal/switzerland/05-eiger-express-station.jpg',
        alt: 'The Eiger Express gondola station in Grindelwald, snowy peaks behind',
      },
      video: '/video/journal/switzerland-eiger-express.mp4',
      videoLabel: 'Film: the Eiger Express from Grindelwald up toward Jungfraujoch',
      label: 'Jungfrau Region · Switzerland',
      title: 'Journey to the Top of Europe.',
      fact: 'At 3,454\u00a0meters (11,332\u00a0feet) above sea level, Jungfraujoch is home to Europe’s highest railway station.',
      credit: 'Film © Jungfrau Railways',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/switzerland/06-spices-dining-room.jpg',
        alt: 'Spices Kitchen dining room at dusk, tables by tall windows over Lake Lucerne',
      },
      title: 'Spices Kitchen & Terrace',
      where: 'Bürgenstock Resort · Lake\u00a0Lucerne',
      intro: 'Exceptional Asian cuisine meets breathtaking Alpine panoramas.',
      side: {
        src: '/images/journal/switzerland/06-spices-terrace-fire-bowl.jpg',
        alt: 'The Spices terrace with a fire bowl at sunset, Lake Lucerne below',
        phone: { pos: '50% 70%' },
      },
      sideLeads: true,
      grid: [
        {
          src: '/images/journal/switzerland/06-spices-glass-dining-room.jpg',
          alt: 'The glass dining room over the valley at dusk',
          pos: '50% 46%',
        },
      ],
      kindLine: 'Restaurant · Bürgenstock, Lake\u00a0Lucerne',
      credit: 'Photos © Bürgenstock Hotels AG',
    },
    {
      kind: 'scenic',
      name: 'Beyond the familiar',
      img: {
        src: '/images/journal/switzerland/09-caumasee-from-the-air.jpg',
        alt: 'Turquoise Caumasee and its small island among dark green firs, seen from the air',
      },
      place: 'Caumasee · Flims · Graubünden',
      headline: 'Switzerland’s unexpected shades of blue.',
      text: 'Nestled amid the forests of Graubünden, the turquoise waters of Caumasee reveal a different side of Switzerland\u00a0— a place of natural beauty, tranquility and unexpected discoveries.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/switzerland/10-matterhorn-stellisee.jpg',
        alt: 'The Matterhorn under a deep blue sky, mirrored in the Stellisee above Zermatt',
      },
      place: 'Zermatt · Valais',
      headline: 'In the presence of an icon.',
      at: 'top',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/drive/switzerland-lucerne-old-town-river.jpg',
        alt: '',
        blur: true,
      },
      headline: 'The joy of sharing Switzerland.',
      cards: [
        {
          img: {
            src: '/images/drive/switzerland-zermatt-guests-matterhorn-flag.jpg',
            alt: 'Marc with a traveler on a terrace in Zermatt, the Matterhorn behind',
            pos: '50% 35%',
          },
          title: 'Beneath the Matterhorn',
          where: 'Zermatt, Switzerland',
        },
        {
          img: {
            src: '/images/drive/switzerland-guests-matterhorn-selfie.jpg',
            alt: 'Marc and three travelers smiling in the sun above Zermatt',
            pos: '55% 50%',
          },
          title: 'Friends, high up',
          where: 'Zermatt, Switzerland',
        },
        {
          img: {
            src: '/images/marc-eiger.jpg',
            alt: 'Marc in the Eiger Express lounge in Grindelwald, a gondola outside the window',
            pos: '60% 50%',
          },
          title: 'The Eiger Express lounge',
          where: 'Grindelwald, Switzerland',
        },
      ],
      postcard: {
        place: 'Lucerne',
        photo: {
          src: '/images/journal/switzerland/04-marc-guests-lucerne-bridge.jpg',
          alt: 'Marc with Peaks2Shores guests on a bridge in Lucerne, the Chapel Bridge tower behind',
          pos: '50% 78%',
        },
        stamp: { src: '/images/drive/switzerland-lucerne-water-tower.jpg', alt: '' },
      },
    },
    {
      kind: 'closing',
      headline: 'Until we meet in Switzerland.',
      text: 'From its iconic peaks and pristine lakes to its hidden treasures and cherished traditions, Switzerland is a country I never tire of rediscovering. I would love to share its magic with you.',
      journeys: [
        {
          title: 'Swiss Elegance, Italian\u00a0Lakes & Milanese Flair',
          href: '/journeys/swiss-elegance',
        },
      ],
    },
  ],
};
