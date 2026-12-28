import { shots, type HotelRecord } from '../hotelTypes';

export const hotel: HotelRecord = {
  id: 'anantara-palazzo-naiadi-rome',
  name: 'Anantara Palazzo Naiadi Rome',
  place: 'Rome',
  country: 'Italy',
  url: 'https://www.anantara.com/en/palazzo-naiadi-rome',
  tabs: [
    {
      id: 'hotel',
      // Marc's description (his review of 9 December 2026), word for word.
      text: 'Set within a magnificent historic palazzo overlooking Piazza della Repubblica, Anantara Palazzo Naiadi Rome combines the grandeur of classical Roman architecture with contemporary luxury, exceptional hospitality and an elegant rooftop setting overlooking the Eternal City.',
    },
    {
      id: 'rooms',
      text: '232 rooms and suites in a Neoclassical style, in greens and golds with marble bathrooms; some look over the Baths of Diocletian, and suites add a balcony, an oversized Jacuzzi or a separate living room.',
    },
    {
      id: 'dining',
      text: 'INEO serves an innovative menu by chef Heros de Agostinis; SEEN by Olivier, on the roof, pairs Olivier Da Costa’s signature dishes with cocktails and views over Piazza della Repubblica.',
    },
    {
      id: 'spa',
      text: 'The Anantara Spa, a 24-hour fitness center and a rooftop pool with views over the city, open from May to September.',
    },
    {
      id: 'nearby',
      text: 'The hotel faces the Baths of Diocletian across Piazza della Repubblica, with the metro outside; the Spanish Steps, the Trevi Fountain and the Colosseum are close by, and the Monti district within walking distance.',
    },
  ],
  photos: [
    ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
      {
        src: '/images/hotels/anantara-palazzo-naiadi-rome/01-facade-at-dusk.jpg',
        alt: 'The crescent facade of Anantara Palazzo Naiadi lit at dusk behind the Fountain of the Naiads on Piazza della Repubblica',
        width: 2560,
        height: 2098,
        tab: 'hotel',
        card: true,
      },
      {
        src: '/images/hotels/anantara-palazzo-naiadi-rome/02-facade-and-fountain.jpg',
        alt: 'The palazzo’s colonnaded crescent in the morning light, the Fountain of the Naiads before it',
        width: 2560,
        height: 1652,
        tab: 'hotel',
        source: 'https://media.minorhotels.com/en-GLO/assets/234821/',
      },
      {
        src: '/images/hotels/anantara-palazzo-naiadi-rome/03-junior-suite.jpg',
        alt: 'A Junior Suite with striped walls, a wide bed and an armchair by the tall window',
        width: 2560,
        height: 1707,
        tab: 'rooms',
      },
    ]),
    ...shots(
      '© Anantara Hotels & Resorts',
      'https://www.anantara.com/en/palazzo-naiadi-rome/gallery',
      [
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/04-junior-suite-piazza-view.jpg',
          alt: 'A Junior Suite with a gilded mirror above the bed and a balcony door onto the piazza',
          width: 1920,
          height: 1037,
          tab: 'rooms',
        },
      ],
    ),
    ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
      {
        src: '/images/hotels/anantara-palazzo-naiadi-rome/05-lobby-bar.jpg',
        alt: 'The Lobby Bar beneath a curved, coffered wall, orange stools along the lit bar',
        width: 2560,
        height: 1720,
        tab: 'dining',
      },
    ]),
    ...shots(
      '© Anantara Hotels & Resorts',
      'https://www.anantara.com/en/palazzo-naiadi-rome/gallery',
      [
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/06-seen-rooftop-bar.jpg',
          alt: 'The rooftop bar of SEEN by Olivier at night, its gold-lit counter beneath a canopy of flowers',
          width: 1920,
          height: 1037,
          tab: 'dining',
        },
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/07-rooftop-pool.jpg',
          alt: 'The rooftop pool beside the palazzo’s sculpted pediment, Rome’s rooftops beyond',
          width: 1920,
          height: 1037,
          tab: 'spa',
        },
        {
          src: '/images/hotels/anantara-palazzo-naiadi-rome/08-anantara-spa.jpg',
          alt: 'A treatment room of the Anantara Spa, two massage beds between soft curtains and wood panels',
          width: 1920,
          height: 1037,
          tab: 'spa',
        },
      ],
    ),
    ...shots('© Minor Hotels', 'https://media.minorhotels.com/en-GLO/assets/232279/', [
      {
        src: '/images/hotels/anantara-palazzo-naiadi-rome/09-rome-by-vespa.jpg',
        alt: 'Guests riding Vespas, one with a sidecar, along a tree-lined street in Rome',
        width: 2560,
        height: 1707,
        pos: '50% 25%',
        tab: 'nearby',
      },
    ]),
  ],
};
