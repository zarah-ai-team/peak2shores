import type { JourneyBookingTag } from '@/components/pages/journeyStatus';

/**
 * The destination story's data (PlaceStory): what the Destinations page
 * derives from the catalog for each country, as plain data the browser can
 * take, and the photograph each country is drawn with.
 */

export type StoryPhoto = { src: string; alt: string };

/** A place the journeys sleep in, in this country, as the flyers name it. */
export type StoryStay = {
  /** 'Stresa & Lake Maggiore' */
  name: string;
  /** '2 nights' */
  nights: string;
  /** The journey's short name: 'Swiss Elegance'. */
  journey: string;
  /** The flyer's line for the stay: 'Where lakeside elegance meets Alpine beauty.' */
  tagline: string;
  photo: StoryPhoto;
};

export type StoryJourney = {
  slug: string;
  title: string;
  /** Its short name, as in the site menu: 'Swiss Elegance'. */
  short: string;
  /** 'Lucerne to Milan' */
  region: string;
  days: number;
  departureWindow: string;
  /** 'From USD 12,400 per person', once Marc has set a rate; absent until then. */
  price?: string;
  /** Its booking status, as the Journeys page's cards show it (journeyBookingTag). */
  tag: JourneyBookingTag;
  photo: StoryPhoto | null;
};

/**
 * The photograph a country is drawn with, the cut-out of its foreground (the
 * same picture with the sky made transparent, `scripts/destination-cutouts.py`)
 * and where the country's name stands in it.
 */
export type StoryScene = {
  src: string;
  /** Null for a country without a cut-out: its name then simply rises in front. */
  cutout: string | null;
  width: number;
  height: number;
  /** object-position, as fractions: across on a landscape screen, across on a portrait one, and down. */
  x: number;
  xNarrow: number;
  y: number;
  /** The height in the photograph (a fraction of it) the name's foot is set against: the skyline under it. */
  skyline: number;
  /** How much of the name's height the foreground covers at that line. */
  sink: number;
  /**
   * A veil of the night blue over the whole photograph, 0 to 1, for a bright
   * one that a white name would not hold against (the Journey Book's
   * photographs of the places still to come). Absent: none.
   */
  shade?: number;
};

export type StoryPlace = {
  slug: string;
  country: string;
  tagline?: string;
  scene: StoryScene;
  stays: StoryStay[];
  journeys: StoryJourney[];
  /**
   * Other addresses that land on this place: the catalog's own countries
   * gathered under it ('south-africa' and the rest under Southern Africa),
   * so a link to any of them (the site menu's) arrives here.
   */
  aliases?: string[];
  /**
   * A destination still to come (More to come, Ishika's notes of 28 November
   * 2026): its journey's name in the Journey Book, shown under its own name
   * with "Coming soon" above it. It has no details; its pill is "Hear first".
   */
  soon?: { journey: string; line: string };
};

/*
 * The photographs, chosen from the library for a sky that separates cleanly
 * from the land below it, so the land can stand in front of the name:
 *
 * - Switzerland: the meadow above Gstaad (Marc's own photograph), the
 *   mountain line low across a deep blue sky.
 * - Italy: the Grand Canal from the Accademia bridge, the domes of the Salute
 *   rising into the name.
 * - Croatia: Rovinj from the air (the client's photograph): the name stands
 *   out at sea, behind the wooded island's tree line.
 * - Southern Africa: a game drive at sunset (the client's photograph), the
 *   name in the warm sky, in front of the land (no cut-out yet).
 * - China: the Great Wall at sunset (one of the pictures Marc chose for
 *   China), the name in the evening sky over the watchtower (no cut-out yet).
 *
 * `width` and `height` are the photograph's own; `skyline` is read from the
 * skyline the cut-out script prints for it (where its land first rises, across
 * the frame), set where the name's foot should meet the land. If a photograph
 * is replaced, run the script again and set these afresh.
 */
export const SCENES: Record<string, StoryScene> = {
  switzerland: {
    src: '/images/drive/switzerland-gstaad-meadow.jpg',
    cutout: '/images/destinations/switzerland-fg.webp',
    width: 2880,
    height: 3840,
    x: 0.5,
    xNarrow: 0.5,
    y: 0.39,
    // The mountain line runs from 0.49 (left) through 0.44 to 0.40 (the
    // peak on the right); the name is set against the higher, right-hand
    // part so the peaks cut into it without hiding its end.
    skyline: 0.425,
    sink: 0.3,
  },
  italy: {
    src: '/images/ac-venice.jpg',
    cutout: '/images/destinations/italy-fg.webp',
    width: 3840,
    height: 2560,
    x: 0.5,
    xNarrow: 0.46,
    y: 0.42,
    skyline: 0.4,
    sink: 0.28,
  },
  croatia: {
    src: '/images/home/hotel-grand-park-rovinj-aerial.jpg',
    cutout: '/images/destinations/croatia-fg.webp',
    width: 2400,
    height: 1594,
    x: 0.5,
    xNarrow: 0.42,
    y: 0.45,
    skyline: 0.473,
    sink: 0.28,
  },
  // A game drive at sunset under an acacia (the client's own photograph,
  // the Journey Book's "Rhythm of Southern Africa"): the name in the warm
  // sky above the bush. No cut-out yet: the name stands in front.
  'southern-africa': {
    src: '/images/drive/south-africa-safari-game-drive-sunset.jpg',
    cutout: null,
    width: 3021,
    height: 2748,
    x: 0.5,
    xNarrow: 0.42,
    y: 0.42,
    skyline: 0.4,
    sink: 0,
    shade: 0.14,
  },
  // The Great Wall at sunset, from the pictures Marc chose for China (17
  // December 2026): the name in the evening sky, its foot along the far
  // ridge, so the watchtower stands whole beneath it. No cut-out yet: the
  // name stands in front. On a laptop the picture is shown from nearer its
  // top (`y`), which leaves air between the header and the name on a short
  // screen; on a phone the watchtower is brought to the middle (`xNarrow`).
  // The veil holds the white name against the bright sky beside the sun.
  china: {
    src: '/images/drive/china-great-wall-watchtower-sunset.jpg',
    cutout: null,
    width: 2560,
    height: 1707,
    x: 0.5,
    xNarrow: 0.4,
    y: 0.4,
    skyline: 0.4,
    sink: 0,
    shade: 0.24,
  },
};

/*
 * The places still to come (More to come), each with its photograph in the
 * Journey Book (public/journey-book/img), as their cards had it: the name in
 * front of the photograph, which a veil (`shade`) keeps from outshining it.
 * Southern Italy and Southern Africa are here for as long as their journeys
 * have no page; once they do, they stand among the countries open for booking.
 */
export const SOON_SCENES: Record<string, StoryScene> = {
  'southern-italy': {
    src: '/journey-book/img/positano.jpg',
    cutout: null,
    width: 1400,
    height: 933,
    x: 0.5,
    xNarrow: 0.62,
    y: 0.5,
    skyline: 0.62,
    sink: 0,
    shade: 0.3,
  },
  'andalusia-morocco': {
    src: '/journey-book/img/andalusia.jpg',
    cutout: null,
    width: 1600,
    height: 1346,
    x: 0.5,
    xNarrow: 0.4,
    // The dancer's face below the name, not behind it.
    y: 0.1,
    skyline: 0.42,
    sink: 0,
    shade: 0.38,
  },
  'southern-africa': {
    src: '/images/drive/south-africa-safari-game-drive-sunset.jpg',
    cutout: null,
    width: 3021,
    height: 2748,
    x: 0.5,
    xNarrow: 0.42,
    y: 0.42,
    skyline: 0.4,
    sink: 0,
    shade: 0.14,
  },
  // The photograph this journey's coming-soon card has everywhere else (the
  // `horizon` entry in src/lib/data/copy.ts): one picture for one journey, as
  // the client's review of 9 December 2026 asks (para 366). Its horizon is
  // high (0.39), and the name's two lines stand on it: on a laptop the
  // picture is shown from nearer its top (`y`), so the horizon lies lower on
  // the screen and "Coming soon" has room above the name, with the herd still
  // whole at the foot. (On a phone the picture fills the height: no change.)
  'kenya-tanzania': {
    src: '/images/drive/kenya-tsavo-lodge-deck-elephants.jpg',
    cutout: null,
    width: 2560,
    height: 1920,
    x: 0.5,
    xNarrow: 0.62,
    y: 0.2,
    skyline: 0.39,
    sink: 0,
    shade: 0.3,
  },
  china: {
    src: '/journey-book/img/china.jpg',
    cutout: null,
    width: 1600,
    height: 1066,
    x: 0.5,
    xNarrow: 0.6,
    y: 0.5,
    skyline: 0.6,
    sink: 0,
    shade: 0.32,
  },
  australia: {
    src: '/journey-book/img/sydney.jpg',
    cutout: null,
    width: 1600,
    height: 948,
    x: 0.5,
    xNarrow: 0.22,
    y: 0.5,
    skyline: 0.6,
    sink: 0,
    shade: 0.28,
  },
};
