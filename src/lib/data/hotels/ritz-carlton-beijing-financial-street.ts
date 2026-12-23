import type { HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Beijing (3 nights). The name is Marc's (his brief of 1
 * December 2026). The other tabs are our words from the facts on the hotel's
 * own pages at ritzcarlton.com (read 17 December 2026).
 */
export const hotel: HotelRecord = {
  id: 'ritz-carlton-beijing-financial-street',
  name: 'The Ritz-Carlton Beijing, Financial Street',
  place: 'Beijing',
  country: 'China',
  url: 'https://www.ritzcarlton.com/en/hotels/bjsfs-the-ritz-carlton-beijing-financial-street/overview/',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his brief of 1 December 2026), word for word.
      text: 'An elegant urban retreat in the heart of Beijing’s Financial Street district, combining contemporary luxury with understated Chinese influences. A sophisticated and comfortable introduction to China’s fascinating capital.',
    },
    {
      id: 'rooms',
      text: 'Rooms and suites look out over the city. The suites have modern décor in warm wood tones, marble bathrooms and featherbeds with the hotel’s signature linens.',
    },
    {
      id: 'dining',
      text: 'Qi serves Cantonese cuisine, and Greenfish breakfast, a lunch buffet of Chinese and Western dishes and Chinese dishes à la carte. The Crystal Lounge & Bar offers afternoon tea, and XuanLang Bar & Lounge Asian-inspired dishes and drinks.',
    },
    {
      id: 'spa',
      text: 'A health club of 1,500 square meters, with a heated indoor lap pool, steam rooms and saunas.',
    },
    {
      id: 'nearby',
      text: 'The hotel stands in Beijing’s Financial Street district, with shopping, culture and entertainment around it; Taipingqiao station on subway Line 19 is about a nine-minute walk away.',
    },
  ],
  /* A STAND-IN, not the hotel: the photograph of the Temple of Heaven in
     Beijing from Marc's Drive, shown as a photograph of the place (`place:
     true`) until the hotel's own arrive (requested from the China office on
     5 December 2026, sorted by tab). Wanted: the hotel from outside or its
     lobby for the card and "The Hotel"; a guest room; a restaurant; the
     pool; the Financial Street district. A tab shows once a photograph is
     filed under it. The client's Content Library of 13 December 2026 has no
     folder for this hotel yet, so the stand-in stays. Its `credit` says what
     the photograph shows and names no one, so the pop-up prints no credit
     line: it is a stock picture Marc sourced, and the client's rule is that
     stock is never credited (Ishika's email of 13 December 2026). */
  photos: [
    {
      src: '/images/drive/china-beijing-temple-of-heaven.jpg',
      alt: 'A woman with a painted parasol before the Hall of Prayer for Good Harvests at the Temple of Heaven in Beijing',
      width: 2560,
      height: 1707,
      tab: 'hotel',
      card: true,
      pos: '42% 60%',
      credit: 'Photo of Beijing',
      source: 'Marc’s Drive, 9 Dec 2026 round (R010)',
      place: true,
    },
  ],
};
