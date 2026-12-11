import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'kapama-river-lodge',
  name: 'Kapama River Lodge',
  // The stay as the journey lists it (Marc's review of 9 December 2026: "Greater Kruger").
  place: 'Greater Kruger',
  country: 'South Africa',
  url: 'https://kapama.com/kapama-river-lodge/',
  tabs: [
    {
      id: 'hotel',
      text: 'Contemporary safari luxury in the heart of the African wilderness. Set within the extraordinary landscapes of Kapama Private Game Reserve, River Lodge combines the magic of an authentic African safari with contemporary luxury, exceptional hospitality and beautiful natural surroundings. Here, the wilderness is not simply something we visit. It becomes part of our everyday experience.',
    },
    {
      id: 'rooms',
      text: 'Spacious, air-conditioned suites in a blend of rustic elegance and contemporary African design, each looking out over the reserve from a private patio or balcony, with a deep-soaking bath facing the bush.',
    },
    {
      id: 'dining',
      text: 'Modern African cuisine in several settings: Xitsumbeni for breakfast, lunch and dinner, with its fireplaces and open-air firepits under the stars; the open-sided Boma around a roaring fire; and Siyadla by its fireplace. The lodge’s cellar holds more than 600 South African wines.',
    },
    {
      id: 'spa',
      text: 'The River Lodge Spa & Wellness Centre, among Africa’s renowned safari spas, has treatment rooms set in the bushveld, a lap pool, a steam room, hydrotherapy baths and a gym. The main pool has its own cocktail bar, and the River Bar’s rim-flow pool looks toward a watering hole that elephants visit.',
    },
    {
      id: 'nearby',
      text: 'Kapama Private Game Reserve covers 15,000 hectares of bushveld in the Greater Kruger, home to the Big Five and some 350 bird species. Twice-daily game drives in open vehicles, with a guide and an assistant guide, set out from the lodge.',
    },
  ],
  /* Marc's review of 9 December 2026 (paragraph 622) replaces the entrance
     at dusk with "a more inviting photograph" on the card: the pop-up opens
     on the lodge's lounge too, and the entrance follows it. */
  photos: shots('© Kapama Private Game Reserve', 'https://kapama.com/kapama-river-lodge/', [
    {
      src: '/images/hotels/kapama-river-lodge/02-entrance-lounge.jpg',
      alt: 'A lounge under a high thatched roof, cream armchairs before lit niches and the stone walls of the lodge',
      width: 1600,
      height: 1080,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/kapama-river-lodge/01-entrance-at-dusk.jpg',
      alt: 'A thatched entrance pavilion at Kapama at dusk, the Kapama name on a stone wall and the bush around it',
      width: 2000,
      height: 1333,
      tab: 'hotel',
    },
    /* The card's photograph, the one he links, from his Drive ("Kapama River
       Lodge lounge area.jpg"). A small web copy (1100 px wide), so it comes
       last in the pop-up's gallery, after the larger photographs. */
    {
      src: '/images/drive/south-africa-kapama-river-lodge-lounge.jpg',
      alt: 'Thatched lounge with a chandelier and fireplace at Kapama River Lodge',
      width: 1100,
      height: 733,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/kapama-river-lodge/03-tamboti-superior-suite.jpg',
      alt: 'A suite at Kapama River Lodge: a wide bed and armchairs before glass doors onto a balcony over the bush',
      width: 2000,
      height: 1334,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/kapama-river-lodge/04-suite.jpg',
      alt: 'A suite under a beamed ceiling, the bed facing open glass doors and the bushveld beyond',
      width: 2560,
      height: 1690,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/kapama-river-lodge/05-boma.jpg',
      alt: 'The lodge’s open-air Boma at dusk, a fire burning in its pit before the lit dining pavilion',
      width: 1920,
      height: 850,
      tab: 'dining',
    },
    {
      src: '/images/hotels/kapama-river-lodge/06-siyadla.jpg',
      alt: 'Siyadla’s dining room, tables laid before a stone fireplace with a fire burning',
      width: 1600,
      height: 1080,
      tab: 'dining',
    },
    {
      src: '/images/hotels/kapama-river-lodge/07-main-pool-and-cocktail-bar.jpg',
      alt: 'The lodge’s main pool and cocktail bar from the air, loungers along the water and the bush around',
      width: 1519,
      height: 966,
      tab: 'spa',
    },
    {
      src: '/images/hotels/kapama-river-lodge/08-spa-pool.jpg',
      alt: 'The spa’s lap pool between thatched treatment rooms under a cloudy sky',
      width: 2560,
      height: 1707,
      tab: 'spa',
    },
    {
      src: '/images/hotels/kapama-river-lodge/09-elephant-on-the-reserve.jpg',
      alt: 'An elephant in tall golden grass on Kapama Private Game Reserve',
      width: 1600,
      height: 1080,
      tab: 'nearby',
      source: 'https://kapama.com/',
    },
    {
      src: '/images/hotels/kapama-river-lodge/10-rhinos-on-a-game-drive.jpg',
      alt: 'Two white rhinos crossing a track in front of guests in an open game-drive vehicle',
      width: 1980,
      height: 1080,
      tab: 'nearby',
      source: 'https://kapama.com/game-drives/',
    },
  ]),
};
