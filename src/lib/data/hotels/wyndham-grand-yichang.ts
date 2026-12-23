import type { HotelRecord } from '../hotelTypes';

/*
 * China Reimagined, Yichang (1 night, after the cruise). The other tabs are
 * our words from the facts on the hotel's own page at wyndhamhotels.com
 * (read 17 December 2026).
 */
export const hotel: HotelRecord = {
  id: 'wyndham-grand-yichang',
  name: 'Wyndham Grand Yichang Riverside',
  place: 'Yichang',
  country: 'China',
  url: 'https://www.wyndhamhotels.com/wyndham-grand/yichang-china/wyndham-grand-yichang-riverside/overview',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his brief of 1 December 2026), word for word.
      text: 'A contemporary riverside retreat offering a comfortable overnight stay following our Yangtze River cruise, with views of the river and an opportunity to unwind before continuing to Shanghai.',
    },
    {
      id: 'rooms',
      // The first sentence is the client's (the copy document of 5 December 2026, page 87).
      text: 'River-view rooms for a restful night beside the Yangtze. The hotel has 266 rooms and suites, looking out to the Yangtze or over the city.',
    },
    {
      id: 'dining',
      text: 'Yun, the all-day restaurant, serves international cuisine, and Yuying Cantonese specialties and the local dishes of Hubei. The Lobby Lounge and DuoFang Restaurant & Bar serve drinks.',
    },
    {
      id: 'spa',
      text: 'A heated indoor pool, a fitness center, a sauna and a steam room.',
    },
    {
      id: 'nearby',
      text: 'The hotel stands beside the Yangtze in Wujiagang, the city’s main urban district; Binjiang Park, Yichang Wharf and Wanda Plaza are a short distance away.',
    },
  ],
  /* A STAND-IN, not the hotel: a photograph of the Yangtze's gorges above
     Yichang from Marc's China imagery, shown as a photograph of the place
     (`place: true`), as the Beijing record does. The client's Content Library
     holds a folder of this hotel's own photographs, but her email of 13
     December 2026 releases only the Xi'an, Chengdu, Shanghai and cruise
     libraries ("Please use only the photos above for now"; "Liberty China is
     gathering the other hotels"), so they wait, with the record that used
     them, outside the site until she confirms them and their credit line
     (18 December 2026). Its `credit` says what the photograph shows and names
     no one, so the pop-up prints no credit line: it is a stock picture, and
     the client's rule is that stock is never credited. Only 1200px wide, so a
     little soft. */
  photos: [
    {
      src: '/images/drive/china-yangtze-gorge-green-river-boats.jpg',
      alt: 'Small boats on a green river winding between steep, forest-covered cliffs in the gorges of the Yangtze',
      width: 1200,
      height: 1067,
      tab: 'hotel',
      card: true,
      credit: 'Photo of the Yangtze',
      source: 'Marc’s China destination imagery (the client’s Drive), 17 Dec 2026',
      place: true,
    },
  ],
};
