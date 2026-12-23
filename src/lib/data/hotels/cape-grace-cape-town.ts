import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'cape-grace-cape-town',
  name: 'Cape Grace, A Fairmont Managed Hotel',
  // The pop-up's credit line, "Photos © Cape Grace" (the client's list of 21
  // December 2026, A10): the hotel's own name, without the title's descriptor,
  // as Ishika's credit line and the hotel's media centre give it.
  creditName: 'Cape Grace',
  place: 'Cape Town',
  country: 'South Africa',
  url: 'https://www.capegrace.com/',
  tabs: [
    {
      id: 'hotel',
      text: 'Waterfront elegance in the heart of the Mother City. Beautifully situated within Cape Town’s iconic V&A Waterfront, Cape Grace offers an extraordinary combination of refined hospitality, contemporary elegance and authentic South African character. With its beautiful marina setting, elegant interiors and views toward Table Mountain, the hotel provides an exceptional base from which to discover Cape Town and its surrounding regions.',
    },
    {
      id: 'rooms',
      text: '113 rooms and suites in a calm, contemporary style, looking out over the working harbor, the yacht marina or Table Mountain; some open onto a step-out balcony.',
    },
    {
      id: 'dining',
      text: 'Heirloom Restaurant serves modern South African cuisine, inspired by heritage recipes and seasonal produce, overlooking the marina toward Table Mountain, with sommelier-led wine tastings. Bascule Bar, on the edge of the hotel’s private marina, holds more than 500 whiskies from around the world, and the Library Lounge serves coffee and cocktails.',
    },
    {
      id: 'spa',
      text: 'Fairmont Spa draws on the Cape’s coastal elements and indigenous botanicals, with a halotherapy salt room, a sauna, a steam room, a sensation shower and a couples’ suite. The heated outdoor pool on the hotel’s quay is open all year, and the Fairmont Fit gym completes it.',
    },
    {
      id: 'nearby',
      text: 'Cape Grace stands on a private quay in the V&A Waterfront, among its restaurants, cafés and boutiques, with Table Mountain rising beyond the marina. The concierge arranges reservations and tours across the city and the Cape.',
    },
  ],
  // The hotel's media kit, linked from its media centre (Ishika's emails of 2 and
  // 13 Dec 2026; her credit line: "Cape Grace"). The card stays the hotel on the
  // marina, from the hotel's home page (Marc's review of 8 Dec: "Retain the Cape
  // Grace and Palm River Hotel images"); the lobby lounge is the media centre
  // page's own version, kept from before.
  photos: shots('Cape Grace', 'https://www.capegrace.com/media-centre/', [
    {
      src: '/images/hotels/cape-grace-cape-town/01-hotel-on-the-marina.jpg',
      alt: 'Cape Grace on its quay in the V&A Waterfront, a motor yacht moored before the hotel’s terracotta facade',
      width: 2560,
      height: 1832,
      tab: 'hotel',
      card: true,
      source: 'https://www.capegrace.com/',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/10-hotel-and-table-mountain-from-the-air.jpg',
      alt: 'Cape Grace from the air: the hotel on its quay in the V&A Waterfront, palms along its forecourt, Table Mountain behind',
      width: 2560,
      height: 1440,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/12-hotel-across-the-marina-at-sunset.jpg',
      alt: 'Cape Grace across the yacht marina at sunset, its lit facade and the moored boats reflected in the water',
      width: 2048,
      height: 1365,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/02-lobby-lounge.jpg',
      alt: 'The lobby lounge: a cream sofa, armchairs and green velvet stools around a round table, arched doorways to the next room behind',
      width: 2200,
      height: 1200,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/13-fairmont-harbour-view-room.jpg',
      alt: 'A Fairmont Harbour View room: the bed and an oval ottoman on an orange-patterned rug, two armchairs at the open balcony doors',
      width: 2560,
      height: 1920,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/14-harbour-view-room-balcony-doors.jpg',
      alt: 'A Fairmont Harbour View room seen from the bed: French doors open to a balcony above the harbor',
      width: 2560,
      height: 1708,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/15-heirloom-restaurant.jpg',
      alt: 'Heirloom Restaurant: laid tables and teal chairs around a bar topped with flowers, tiered pendant lights above, the marina through arched windows',
      width: 2560,
      height: 1708,
      tab: 'dining',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/16-bascule-bar-terrace.jpg',
      alt: 'The terrace of Bascule Bar on the marina: cushioned wooden seats under a canopy, yachts alongside, Table Mountain under cloud behind',
      width: 2560,
      height: 1708,
      tab: 'dining',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/17-library-lounge-bar.jpg',
      alt: 'The Library Lounge: a marble-topped bar with five stools set in dark wood paneling, orange leather sofas in front',
      width: 2560,
      height: 1708,
      tab: 'dining',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/18-outdoor-pool.jpg',
      alt: 'The outdoor pool: sun loungers with orange headrests beside the water, a timber-roofed pool bar and two palms behind',
      width: 2560,
      height: 1708,
      tab: 'spa',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/19-fairmont-spa-treatment-room.jpg',
      alt: 'A Fairmont Spa treatment room for two: two massage beds made up in white, a basin set in wood paneling behind',
      width: 2560,
      height: 1919,
      tab: 'spa',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/11-waterfront-and-table-mountain-at-sunset.jpg',
      alt: 'The V&A Waterfront at sunset: Cape Grace beside the quay and Table Mountain glowing orange behind, mirrored in the harbor',
      width: 2200,
      height: 1238,
      tab: 'nearby',
    },
    {
      src: '/images/hotels/cape-grace-cape-town/20-marina-and-table-mountain.jpg',
      alt: 'The V&A Waterfront yacht marina on a clear day: moored yachts and catamarans, waterfront apartments, Table Mountain and Signal Hill behind',
      width: 2560,
      height: 1708,
      tab: 'nearby',
    },
  ]),
};
