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
  /* The lodge's own photographs, from its library for travel agents (Ishika's
     emails of 2 and 13 December 2026; her credit line: "Photo: Kapama"). The
     pop-up opens on the restaurant and its fire pits at dusk.
     The suite our guests are given is still to be confirmed (her email of
     2 December), so the two room photographs are described as suites of the
     lodge and name no category; the library files the first under its Tamboti
     Superior suites and the second under its Marula suites. */
  photos: shots('Photo: Kapama', 'https://kapama.com/kapama-agent-section/', [
    {
      src: '/images/hotels/kapama-river-lodge/11-restaurant-and-fire-pits-at-dusk.jpg',
      alt: 'The restaurant building at Kapama River Lodge at dusk, lit behind its glass front, a sunken stone seating area with two fire pits before it and the bush beside it',
      width: 2000,
      height: 1334,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/kapama-river-lodge/12-check-in-lounge.jpg',
      alt: 'The lodge’s open-sided check-in lounge: sofas, armchairs and a wooden coffee table on a woven rug beside a stone wall, trees outside',
      width: 2560,
      height: 1710,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/kapama-river-lodge/13-arrival-pavilion-at-nightfall.jpg',
      alt: 'The lodge’s arrival pavilion at nightfall, its thatched gable roof lit from within above the entrance steps',
      width: 2560,
      height: 1707,
      tab: 'hotel',
    },
    /* The card's photograph stays the one Marc chose and links in his review
       of 9 December 2026 (paragraph 622, "a more inviting photograph" than the
       entrance), from his Drive ("Kapama River Lodge lounge area.jpg"). A
       small web copy (1100 px wide), so it comes last in the pop-up's
       gallery, after the larger photographs. */
    {
      src: '/images/drive/south-africa-kapama-river-lodge-lounge.jpg',
      alt: 'Thatched lounge with a chandelier and fireplace at Kapama River Lodge',
      width: 1100,
      height: 733,
      tab: 'hotel',
      card: true,
      source: 'https://kapama.com/kapama-river-lodge/',
    },
    {
      src: '/images/hotels/kapama-river-lodge/14-tamboti-superior-suite-bedroom.jpg',
      alt: 'A suite at Kapama River Lodge under a beamed ceiling: the bed, armchairs, a desk below a lit oval mirror and sliding glass doors to the bush',
      width: 2560,
      height: 1707,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/kapama-river-lodge/15-marula-suite-bedroom.jpg',
      alt: 'A suite at the lodge: a bed between two lamps under timber beams, a hide-covered chest at its foot and doors open to a deck over the bush',
      width: 2560,
      height: 1690,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/kapama-river-lodge/16-xitsumbeni-restaurant-and-deck.jpg',
      alt: 'Xitsumbeni restaurant: tables laid with lanterns on the covered wooden deck and in the open dining room under woven lampshades, the bush beyond',
      width: 2560,
      height: 1708,
      tab: 'dining',
    },
    {
      src: '/images/hotels/kapama-river-lodge/17-boma-dinner-tables-and-fire.jpg',
      alt: 'The Boma: dinner tables under a timber pergola hung with woven lanterns, a fire burning on the sand in front',
      width: 2560,
      height: 1708,
      tab: 'dining',
    },
    {
      src: '/images/hotels/kapama-river-lodge/18-spa-pool-pavilions-and-elephant.jpg',
      alt: 'The Spa & Wellness Centre: thatched pavilions with day beds over the pool, an elephant drinking at the pool’s edge',
      width: 2560,
      height: 1702,
      tab: 'spa',
    },
    {
      src: '/images/hotels/kapama-river-lodge/19-lodge-pool-at-dusk.jpg',
      alt: 'The lodge’s swimming pool at dusk from a covered terrace with loungers and lanterns, parasols and sunbeds along the far side',
      width: 2560,
      height: 1707,
      tab: 'spa',
    },
    /* On the reserve: from the library's Activities and Wildlife folders. */
    {
      src: '/images/hotels/kapama-river-lodge/20-leopard-on-a-game-drive.jpg',
      alt: 'A leopard walking along a sandy track on Kapama Private Game Reserve, guests in an open game-drive vehicle behind it',
      width: 2560,
      height: 1709,
      tab: 'nearby',
    },
    {
      src: '/images/hotels/kapama-river-lodge/21-elephant-family-at-a-waterhole.jpg',
      alt: 'Two elephants and two calves drinking at a waterhole on Kapama Private Game Reserve',
      width: 2560,
      height: 1707,
      tab: 'nearby',
    },
  ]),
};
