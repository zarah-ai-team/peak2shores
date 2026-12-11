import { shots, type HotelRecord } from '../hotelTypes';

/*
 * Marc's confirmation (Ishika's change list of 28 Nov 2026, item 6): both
 * journeys stay at the NH Collection Venezia Grand Hotel Palazzo dei Dogi,
 * in place of the JW Marriott Venice Resort & Spa (whose photographs stay in
 * public/images/hotels/jw-marriott-venice/, used nowhere). nh-collection.com
 * refuses automated readers, so the facts are from the hotel's media kit in
 * the Minor Hotels newsroom and its page on minorhotels.com, and the
 * photographs from that media kit (the pier photograph cropped to a
 * landscape frame). The hotel has no spa, so it has no Spa tab; its Nearby
 * photograph is the canal it stands on, from Wikimedia Commons.
 */
export const hotel: HotelRecord = {
  id: 'nh-collection-venezia-palazzo-dei-dogi',
  name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi',
  place: 'Venice',
  country: 'Italy',
  url: 'https://www.nh-collection.com/en/hotel/nh-collection-venezia-grand-hotel-palazzo-dei-dogi',
  tabs: [
    {
      id: 'hotel',
      // Marc's description for Italy Uncovered (his review of 9 December
      // 2026, paragraph 1357). The hotel is shared with The Adriatic
      // Collection, whose review describes it in other words (paragraph
      // 1751); one description serves both journeys until he chooses.
      text: 'Experience the timeless romance of Venice from the elegant surroundings of a historic Venetian palazzo. Its distinctive architecture, tranquil garden and authentic neighborhood setting offer a wonderful retreat from the city’s vibrant streets and waterways.',
    },
    {
      id: 'rooms',
      text: '64 rooms and suites, all renovated in 2023, with original coffered ceilings, Murano glass chandeliers, handcrafted details and marble bathrooms, looking out over the canals, the garden or, from some, the lagoon. The Presidential Suite opens directly onto the garden.',
    },
    {
      id: 'dining',
      text: 'Da Lorenzo – Al Giardino Segreto, the restaurant of Michelin-starred chef Paulo Airaudo and listed in the Michelin Guide, seats just 18 for modern Italian tasting menus built on seasonal, local ingredients. The bar, in a historic rowing school, mixes cocktails inspired by the garden, and from late morning to early evening an all-day menu can be served on request in the garden or on the pier overlooking the lagoon.',
    },
    {
      id: 'nearby',
      text: 'Cannaregio’s artisan workshops and boutiques are a few steps from the door, and the Madonna dell’Orto boat stop is a two-minute walk away. From the hotel’s private pier, boat trips cross the lagoon to St. Mark’s Square and Murano, and guests can reserve seats on the hotel’s shuttle to St. Mark’s.',
    },
  ],
  photos: [
    ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/242051/', [
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/01-palazzo-on-the-canal.jpg',
        alt: 'The hotel’s white palazzo on a Cannaregio canal, a burgundy awning over its door and striped mooring poles at the water’s edge',
        width: 2560,
        height: 1707,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/02-private-pier.jpg',
        alt: 'A wooden water taxi drawing up at the hotel’s pier, between striped mooring poles below the burgundy awning',
        width: 2560,
        height: 1704,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/03-secret-garden.jpg',
        alt: 'The Secret Garden: a lawn with loungers and parasols, palms and tall trees around a white villa',
        width: 2560,
        height: 1707,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/04-sala-nobile.jpg',
        alt: 'A salon of the palazzo under a beamed ceiling, glass chandeliers, gilded furniture and portraits in stucco frames',
        width: 2560,
        height: 2488,
        tab: 'hotel',
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/05-presidential-suite-salon.jpg',
        alt: 'The Presidential Suite’s salon: a sofa and striped armchairs before tall windows onto the lagoon, a glass chandelier above',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/06-presidential-suite-bedroom.jpg',
        alt: 'The Presidential Suite’s bedroom under painted beams, a round window and a wrought-iron balustrade beside the bed',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
      {
        src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/07-bar.jpg',
        alt: 'The hotel bar under wooden beams: a curved counter with yellow stools, armchairs and blue banquettes',
        width: 2560,
        height: 1707,
        tab: 'dining',
      },
    ]),
    {
      src: '/images/hotels/nh-collection-venezia-palazzo-dei-dogi/10-rio-madonna-dell-orto.jpg',
      alt: 'The Rio Madonna dell’Orto in Cannaregio, boats moored along a quiet canal between old houses',
      width: 2560,
      height: 1709,
      tab: 'nearby',
      credit: 'Photo of Cannaregio: Didier Descouens, Wikimedia Commons, CC BY-SA 4.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Rio_Madonna_dell%27Orto_(Venice)_East_exposure.jpg',
      place: true,
    },
  ],
};
