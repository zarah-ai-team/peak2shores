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
  photos: shots('© Bergwelt Grindelwald', 'https://bergwelt-grindelwald.com/en/', [
    {
      src: '/images/hotels/bergwelt-grindelwald/01-chalets-and-pool.jpg',
      alt: 'Bergwelt Grindelwald’s timber chalet buildings above a steaming outdoor pool, snowy peaks behind',
      width: 2400,
      height: 2355,
      tab: 'hotel',
      card: true,
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/02-lounge.jpg',
      alt: 'The lounge: orange armchairs and a long sofa beneath a timber ceiling and globe lights',
      width: 2400,
      height: 1601,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/07-room-with-mountain-view.jpg',
      alt: 'A guest room with a wide bed and orange armchairs, floor-to-ceiling windows onto snowy slopes and forest',
      width: 2560,
      height: 1708,
      tab: 'rooms',
      source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/08-suite-with-fireplace.jpg',
      alt: 'A suite beneath timber beams, a hanging fireplace between the bed and a red sofa',
      width: 2560,
      height: 1708,
      tab: 'rooms',
      source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/09-residence-living-room.jpg',
      alt: 'A residence’s living room with deep sofas and sheepskins, its balcony looking out to the mountains',
      width: 2560,
      height: 1708,
      tab: 'rooms',
      source: 'https://bergwelt-grindelwald.com/en/rooms-suites/',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/03-grill-restaurant.jpg',
      alt: 'A restaurant table laid with glasses and folded napkins, red banquettes and checked chairs around it',
      width: 2400,
      height: 1600,
      tab: 'dining',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/04-pinte.jpg',
      alt: 'A wood-paneled dining corner, a table for four laid beside the window',
      width: 2400,
      height: 1601,
      tab: 'dining',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/11-bar.jpg',
      alt: 'The bar: leather stools along a lit counter, bottles and wine shelves behind',
      width: 2560,
      height: 1707,
      tab: 'dining',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/05-spa-fireplace.jpg',
      alt: 'A spa rest room lined in pale wood, a round hanging fireplace in the middle',
      width: 2400,
      height: 1601,
      tab: 'spa',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/10-spa-pool.jpg',
      alt: 'The spa’s indoor pool in low light, two loungers beside the water and tall windows behind',
      width: 2560,
      height: 1707,
      tab: 'spa',
      source: 'https://bergwelt-grindelwald.com/en/fire-ice-spa/',
    },
    {
      src: '/images/hotels/bergwelt-grindelwald/06-eiger-view.jpg',
      alt: 'The Eiger framed by a window, chalet roofs in the foreground',
      width: 2400,
      height: 1601,
      tab: 'nearby',
    },
  ]),
};
