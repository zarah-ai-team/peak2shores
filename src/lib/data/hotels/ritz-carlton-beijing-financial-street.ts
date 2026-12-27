import type { HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Beijing (3 nights). The other tabs are our words from the
 * facts on the hotel's own pages at ritzcarlton.com (read 17 December 2026).
 * The Ritz-Carlton has two hotels in Beijing: only photographs of this one,
 * on Financial Street, belong here.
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
      // Marc's description (his review of 26 December 2026), word for word.
      text: 'An elegant retreat in the heart of Beijing, combining refined contemporary luxury with subtle Chinese influences. Sophisticated interiors, gracious hospitality and beautifully appointed accommodations provide a welcoming sanctuary after exploring the capital’s extraordinary imperial heritage.',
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
  /* A photograph of the city, not of the hotel (`place: true`): the Temple of
     Heaven. Its `credit` says what it shows and names no one, so the pop-up
     prints no credit line. A tab shows once a photograph is filed under it. */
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
      source: 'Supplied by the client, December 2026',
      place: true,
    },
  ],
};
