import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'bergwelt-grindelwald',
  // As Marc names it throughout his review of December 2026.
  name: 'Bergwelt Grindelwald',
  place: 'Grindelwald',
  country: 'Switzerland',
  url: 'https://bergwelt-grindelwald.com/en/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (Ishika's change list of 28 Nov 2026, point 14).
      text: 'Nestled in the heart of Grindelwald, this sophisticated alpine retreat blends natural Swiss craftsmanship with contemporary design, framed by breathtaking views of the Eiger, Mönch and Jungfrau. A distinguished member of The Living Circle.',
    },
    {
      id: 'rooms',
      text: '90 rooms, suites and residences, each with a private balcony facing the mountains. The Eiger View rooms and suites look straight at the Eiger.',
    },
    {
      id: 'dining',
      text: 'BG’s Grill cooks over a wood fire, Almer’s serves fondue in honor of the mountain guide Christian Almer, and the Seven Spirits Bar mixes its own signature cocktails. The Other Club is a fireside lounge for cigars.',
    },
    {
      id: 'spa',
      text: 'The Fire & Ice Spa is for adults (16 and over): four saunas, a steam bath, indoor and outdoor pools, an ice fountain and a rest room with mountain views. Guests reserve a 90-minute visit on arrival.',
    },
    {
      id: 'nearby',
      text: 'Grindelwald lies at the foot of the Eiger, with mountain railways and cable cars climbing from the village into the Jungfrau region.',
    },
  ],
  // The hotel's own press kit (Brandfolder, The Living Circle): the library Ishika sent on
  // 2 Dec 2026. The card is its summer view of the hotel, as she asked on 12 Dec. Her emails
  // say to credit the hotel and give no wording, so the credit stays as it was.
  photos: shots(
    '© Bergwelt Grindelwald',
    'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press',
    [
      {
        src: '/images/hotels/bergwelt-grindelwald/12-hotel-in-summer.jpg',
        alt: 'Bergwelt Grindelwald in summer, seen from above: dark timber chalet buildings around a terrace courtyard, green meadows and forest below a steep rock face',
        width: 2560,
        height: 2156,
        tab: 'hotel',
        card: true,
        // Nearly square: the card and the gallery keep the buildings and the courtyard.
        pos: '50% 80%',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/t8tkfh5rpfkzgh284fxb89vw',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/13-facade-and-balconies.jpg',
        alt: 'The hotel’s timber facade: three floors of balconies with chairs and small tables, the mountains reflected in the windows',
        width: 2560,
        height: 1708,
        tab: 'hotel',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/f68pts7hx27k7kx4qxc6g',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/14-lobby-and-reception.jpg',
        alt: 'The lobby: the reception desk beneath a ceiling of hanging glass-ball lights, a sofa with checked cushions in front',
        width: 2560,
        height: 1708,
        tab: 'hotel',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/t9653jjxp2z27sq8nc3bj',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/15-luxury-junior-suite.jpg',
        alt: 'A Luxury Junior Suite: a bed with a green checked headboard under timber beams, a blue bench at its foot and a wooden desk',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/smncvhgvkqp9sv4cm95xphc3',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/16-bedroom-with-mountain-view.jpg',
        alt: 'A bedroom with a red checked headboard and a corner sofa, floor-to-ceiling windows onto a balcony and snowy slopes',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/2s4v95fcc9xb8ztxbbhvgn',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/17-balcony-with-mountain-view.jpg',
        alt: 'A room’s balcony with two chairs and a small table, looking over chalet roofs to snow-capped peaks',
        width: 2560,
        height: 1708,
        tab: 'rooms',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/gxnj3r8vvk4wx33p3x6z73xq',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/18-restaurant.jpg',
        alt: 'The restaurant: laid tables with wine glasses, checked armchairs, copper pendant lamps and a wall of glass wine cabinets',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/9srgr4bkwnwr2h29hvps8zfn',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/19-bar-counter.jpg',
        alt: 'The bar: high-backed stools along a lit counter, bottles and wine shelves behind',
        width: 2560,
        height: 1707,
        tab: 'dining',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/2txcm347h5p4kvk9nhbz8r',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/20-terrace-in-summer.jpg',
        alt: 'The terrace in summer: laid tables and woven chairs under sunshades, trees and a wooden planter behind',
        width: 2560,
        height: 1708,
        tab: 'dining',
        // The laid table stays in a low window's wide frame.
        pos: '50% 100%',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/snkjbt3ftzpnmkpk94x5g29',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/21-outdoor-pool-in-summer.jpg',
        alt: 'The outdoor pool in summer: sun loungers under a white parasol beside the water, a meadow and a mountainside behind',
        width: 1707,
        height: 2560,
        tab: 'spa',
        // An upright photograph: the frame keeps the parasol, the loungers and the water.
        pos: '50% 72%',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/c8fzskg3pnxfvksr9c36n',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/22-spa-rest-room.jpg',
        alt: 'A spa rest room lined in pale wood: a curved bench with cushions and a round hanging fireplace',
        width: 2560,
        height: 1708,
        tab: 'spa',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/8857bz2b82cjzmkfc45p33m',
      },
      {
        src: '/images/hotels/bergwelt-grindelwald/23-eiger-above-the-roof.jpg',
        // The press kit files this photograph under "Eiger".
        alt: 'A rock face of the Eiger in warm, low sunlight, rising above the hotel’s timber gable',
        width: 1707,
        height: 2560,
        tab: 'nearby',
        // An upright photograph: the frame keeps the rock face and the gable, in a
        // low window's wide frame too.
        pos: '50% 50%',
        source:
          'https://brandfolder.com/thelivingcircle/bergwelt-grindelwald-press/#!asset/ktqq99bfgmnmwphvkvkbf26',
      },
    ],
  ),
};
