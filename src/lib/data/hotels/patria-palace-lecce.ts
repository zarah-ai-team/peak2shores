import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'patria-palace-lecce',
  name: 'Patria Palace',
  place: 'Lecce',
  country: 'Italy',
  url: 'https://patriapalace.com/en/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Located in the heart of Lecce’s magnificent historic center, this elegant palazzo beautifully combines Baroque heritage, refined contemporary comforts and the authentic atmosphere of one of Southern Italy’s most captivating cities.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites beneath the palace’s high vaults, in Art Deco, Baroque and contemporary styles with marble bathrooms; some look onto the lanes of the old town, others onto the Basilica of Santa Croce, and one suite has a terrace of over 100 m² with a private pool facing it.',
    },
    {
      id: 'dining',
      text: 'Atenze, the gourmet restaurant of chef Cristiano Stamerra, maps the flavors of Salento and moves out to its terrace facing Santa Croce on summer evenings. Sira, the rooftop bar, serves aperitivo with the basilica so close it almost feels within reach.',
    },
    {
      id: 'spa',
      text: 'Idume, the spa, takes its name from the legendary hidden river that flows beneath Lecce. A fitness room with Technogym equipment is open 24 hours a day.',
    },
    {
      id: 'nearby',
      text: 'The Basilica of Santa Croce, the finest expression of Lecce’s Baroque, stands across the street, and the old town’s piazzas, churches and boutiques are on the doorstep.',
    },
  ],
  photos: shots('© Patria Palace', 'https://patriapalace.com/en/gallery', [
    /* Marc's front picture for the hotel (his review of 9 December 2026; his
       file "Lecce Patricia Palace", taken to be the hotel's own, so credited
       to it). It leads, on the card and in the pop-up, which opens on it, as
       Borgo Egnazia's and Hotel Punta Tragara's open on theirs. */
    {
      src: '/images/drive/italy-lecce-rooftop-bar.jpg',
      alt: 'The rooftop bar at sunset, its lit stone counter beneath an awning and the Baroque facade of Santa Croce beyond',
      width: 1000,
      height: 1500,
      tab: 'hotel',
      card: true,
      // Upright in a landscape frame: the cut keeps the whole facade, from its cross down.
      pos: '50% 35%',
    },
    {
      src: '/images/hotels/patria-palace-lecce/01-facade.jpg',
      alt: 'The 18th-century facade of Patria Palace in golden Lecce stone, wrought-iron balconies above its entrance',
      width: 1920,
      height: 1080,
      tab: 'hotel',
      source: 'https://patriapalace.com/en/hotel-lecce',
    },
    {
      src: '/images/hotels/patria-palace-lecce/02-entrance-hall.jpg',
      alt: 'The vaulted entrance hall, a carved stone arch and palms on either side of the steps to the bar',
      width: 1500,
      height: 1000,
      tab: 'hotel',
    },
    {
      src: '/images/hotels/patria-palace-lecce/03-room-with-frieze.jpg',
      alt: 'A room with a peacock frieze above the bed, a checkered marble floor and a writing desk',
      width: 1500,
      height: 1000,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/patria-palace-lecce/04-room-facing-santa-croce.jpg',
      alt: 'A room with a green velvet headboard and herringbone floor, the Basilica of Santa Croce beyond the balcony door',
      width: 1500,
      height: 1000,
      tab: 'rooms',
    },
    {
      src: '/images/hotels/patria-palace-lecce/05-atenze-restaurant.jpg',
      alt: 'Atenze restaurant: tables laid in white beneath a Baroque arch onto a garden of palms',
      width: 1500,
      height: 1000,
      tab: 'dining',
      source: 'https://patriapalace.com/en/restaurant',
    },
    {
      src: '/images/hotels/patria-palace-lecce/06-rooftop-at-dusk.jpg',
      alt: 'Two glasses of rosé on a candlelit rooftop table at dusk, the facade of Santa Croce beyond',
      width: 1000,
      height: 1500,
      tab: 'dining',
      // An upright photograph: the frame keeps the glasses and the candle.
      pos: '50% 60%',
      source: 'https://patriapalace.com/en/restaurant',
    },
    {
      src: '/images/hotels/patria-palace-lecce/07-idume-spa.jpg',
      alt: 'The Idume spa beneath stone vaults, water pouring from a spout into a softly lit pool',
      width: 1200,
      height: 800,
      tab: 'spa',
      source: 'https://patriapalace.com/en/spa/idume',
    },
    {
      src: '/images/hotels/patria-palace-lecce/08-basilica-di-santa-croce.jpg',
      alt: 'The Baroque facade of the Basilica of Santa Croce across the street, its rose window in the sun',
      width: 1000,
      height: 1500,
      tab: 'nearby',
      // An upright photograph: the frame keeps the rose window.
      pos: '50% 36%',
    },
  ]),
};
