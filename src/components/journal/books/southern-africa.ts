import type { JournalBook } from '../types';

/* Southern Africa, in the order of Marc's note of 28 December 2026, with his
   own photograph of an elephant as a page to itself. */
export const southernAfrica: JournalBook = {
  slug: 'southern-africa',
  title: 'Southern Africa',
  line: 'From Cape’s shores to the wild heart of Africa.',
  cover: {
    src: '/images/journal/covers/southern-africa.jpg',
    alt: 'Illustrated cover: a giraffe and an acacia tree on golden grass, Table Mountain behind',
  },
  pages: [
    {
      kind: 'scenic',
      img: {
        src: '/images/journal/southern-africa/01-table-mountain-twelve-apostles.jpg',
        alt: 'Table Mountain and the Twelve Apostles above Cape Town and the sea',
      },
      place: 'Cape\u00a0Town · South\u00a0Africa',
      headline: 'Beneath the iconic Table\u00a0Mountain.',
      at: 'bottom',
    },
    {
      kind: 'scenic',
      img: {
        src: '/images/home/hotel-palm-river-victoria-falls.jpg',
        alt: 'Victoria Falls and the Zambezi gorge from the air',
      },
      place: 'Victoria\u00a0Falls · Zimbabwe & Zambia',
      headline: 'The smoke that thunders.',
      at: 'top',
    },
    {
      kind: 'postcard',
      // Cape Point, not Cape Town a second time (the client's note of
      // 30 December 2026): the cape stands clear above the card.
      bg: {
        src: '/images/drive/south-africa-cape-point-cliffs.jpg',
        alt: 'Cape Point: the headland and Dias Beach above a turquoise sea',
        pos: '50% 43%',
      },
      low: true,
      marc: {
        img: {
          src: '/images/journal/southern-africa/03-marc-ennie-cape-point.jpg',
          alt: 'Marc and Ennie at Cape Point, Dias Beach and the headland below them',
        },
      },
      note: [
        'Southern\u00a0Africa has a very special place in my heart. From Cape\u00a0Town’s spectacular coastline and extraordinary wildlife encounters to the magic of the Zambezi, it is the warmth of its people and the memories we shared that make this part of the world so unforgettable.',
        'I cannot wait to share these extraordinary places with you.',
      ],
      sign: ['Marc'],
      stamp: {
        src: '/images/drive/south-africa-boulders-beach-penguins.jpg',
        alt: '',
        pos: '51% 50%',
      },
      place: 'Cape\u00a0Point, South\u00a0Africa',
    },
    {
      kind: 'scenic',
      name: 'Around Hout Bay',
      img: {
        src: '/images/journal/southern-africa/04-hout-bay-boat-group.jpg',
        alt: 'Our group on the deck of a boat in Hout Bay, a steep rocky peak rising from the sea behind them',
      },
      place: 'Hout\u00a0Bay · South\u00a0Africa',
      headline: 'Our private boat tour around the bay.',
      at: 'top',
    },
    {
      kind: 'guests',
      name: 'Postcard from the Zambezi',
      bg: {
        src: '/images/drive/zimbabwe-zambezi-sunset-cruise.jpg',
        alt: 'A sunset cruise boat on the Zambezi River',
        pos: '50% 51%',
      },
      place: 'the Zambezi',
      photo: {
        src: '/images/journal/southern-africa/04-marc-guests-zambezi-boat.jpg',
        alt: 'Marc and Peaks2Shores guests together on a Zambezi boat',
      },
      stamp: {
        src: '/images/drive/south-africa-boulders-beach-penguins.jpg',
        alt: '',
      },
    },
    {
      kind: 'scenic',
      name: 'The African wilderness',
      img: {
        src: '/images/journal/southern-africa/05-elephant-river.jpg',
        alt: 'An elephant drinks in the shallows of a wide river, its trunk curled to its mouth',
      },
      place: 'Southern\u00a0Africa · The Wild',
      headline: 'In the wild, where every moment is extraordinary.',
      at: 'bottom',
    },
    {
      kind: 'table',
      photo: {
        src: '/images/journal/southern-africa/06-boma-dancers.jpg',
        alt: 'Dancers leaping during the evening drum show at The Boma',
      },
      title: 'The Boma – Dinner & Drum Show',
      where: 'Victoria\u00a0Falls · Zimbabwe',
      intro:
        'A vibrant celebration of Zimbabwean hospitality, traditional African flavors, spirited dancing and the captivating rhythm of African drums.',
      side: {
        src: '/images/journal/southern-africa/06-boma-thatched-roof.jpg',
        alt: 'Boma dancers performing under the thatched roof',
        phone: { pos: '50% 15%' },
      },
      grid: [
        {
          src: '/images/journal/southern-africa/06-boma-dinner-by-the-fire.jpg',
          alt: 'Grilled meats, salad and red wine on a table by the fire',
        },
        {
          src: '/images/journal/southern-africa/06-boma-drummers-laughing.jpg',
          alt: 'A laughing drummer, two more behind him',
        },
        {
          src: '/images/journal/southern-africa/06-boma-guest-drumming.jpg',
          alt: 'A guest playing a drum along with the show',
        },
      ],
      cardName: 'The Boma',
      kindLine: 'Restaurant · Victoria\u00a0Falls, Zimbabwe',
      credit: 'Photos © Victoria Falls Safari Collection',
    },
    {
      kind: 'fact',
      bg: {
        src: '/images/journal/southern-africa/07-marc-guests-ponchos-falls.jpg',
        alt: 'Marc and Peaks2Shores guests in rain ponchos at Victoria Falls',
      },
      place: 'Victoria\u00a0Falls · Zimbabwe & Zambia',
      noteAt: 'right',
      text: 'Spanning 1,708\u00a0meters (5,604\u00a0feet) and reaching heights of up to 108\u00a0meters (354\u00a0feet), Victoria\u00a0Falls forms the world’s largest curtain of falling water.',
    },
    {
      kind: 'moments',
      bg: {
        src: '/images/journal/southern-africa/08-moments-backdrop-blurred.jpg',
        alt: '',
      },
      cards: [
        {
          img: {
            src: '/images/drive/south-africa-guests-cape-of-good-hope.jpg',
            alt: 'Marc and the group cheering at the Cape of Good Hope sign',
          },
          title: 'At the Cape of Good Hope',
          where: 'Cape\u00a0Point, South\u00a0Africa',
        },
        {
          img: {
            src: '/images/journal/southern-africa/08-marc-guests-chobe-game-drive.jpg',
            alt: 'Marc and guests smiling on a game drive vehicle in Chobe',
          },
          title: 'Out on a game drive',
          where: 'Chobe, Botswana',
        },
        {
          img: {
            src: '/images/journal/southern-africa/08-qwabi-sundowners.jpg',
            alt: 'The group at sunset beside the game drive vehicle at Qwabi',
            zoom: 1.09,
            origin: '0% 40%',
          },
          title: 'Sundowners in the bush',
          where: 'Qwabi, South\u00a0Africa',
        },
        {
          img: {
            src: '/images/journal/southern-africa/08-marc-guests-victoria-falls-edge.jpg',
            alt: 'Marc and two guests at the edge of Victoria Falls',
          },
          title: 'At the edge of the falls',
          where: 'Victoria\u00a0Falls, Zimbabwe',
        },
      ],
    },
    {
      kind: 'closing',
      headline: 'Africa is calling.',
      text: 'Extraordinary landscapes, unforgettable wildlife encounters and the warmth of its people\u00a0— Southern\u00a0Africa is a place I would love to share with you.',
      journeys: [
        {
          title: 'The Rhythm of Southern\u00a0Africa',
          href: '/journeys/rhythm-of-southern-africa',
        },
      ],
    },
  ],
};
