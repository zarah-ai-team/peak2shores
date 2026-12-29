import type { JourneyBookingTag } from '@/components/pages/journeyStatus';

/**
 * The destination story's data (PlaceStory): what the Destinations page
 * derives from the catalog for each country, as plain data the browser can
 * take, and the photograph each country is drawn with.
 */

export type StoryPhoto = { src: string; alt: string };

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
  /**
   * The cut-out, which lies over the name, so that the name stands behind the
   * land. Every country of SCENES has one; null only for a country that the
   * catalog gains before its own is made: its name then simply rises in front.
   */
  cutout: string | null;
  width: number;
  height: number;
  /** object-position, as fractions: across on a landscape screen, across on a portrait one, and down. */
  x: number;
  xNarrow: number;
  y: number;
  /**
   * The part of the photograph a wide screen keeps to, from its top and to its
   * foot (fractions of its height), where it reaches further up and down for
   * the sake of upright screens; `y` is then a place in that part. Absent: all
   * of it.
   */
  frame?: [number, number];
  /** The height in the photograph (a fraction of it) the name's foot is set against: the skyline under it. */
  skyline: number;
  /** How much of the name's height the foreground covers at that line. */
  sink: number;
  /**
   * A veil of the night blue over the photograph, 0 to 1, where a white name
   * would not hold against a pale sky or a white cloud. The cut-out lies over
   * the veil, so it carries the same shade along its skyline, or its land
   * would glow against the darker sky: change one, and the cut-out has to be
   * made again (`veil` in the script). Absent: none.
   */
  shade?: number;
};

export type StoryPlace = {
  slug: string;
  country: string;
  tagline?: string;
  scene: StoryScene;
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
 * from the land below it, so that the land can stand in front of the name. All
 * five have a cut-out (the user's note of 26 December 2026, after the slide of
 * Croatia; until then the names of Southern Africa and China stood in front):
 *
 * - Switzerland: the meadow above Gstaad (Marc's own photograph), the name
 *   behind the mountain line, low across a deep blue sky.
 * - Italy: the Grand Canal from the Accademia bridge, the lantern of the
 *   Salute rising in front of the name.
 * - Croatia: Rovinj from the air (the client's photograph): the name stands
 *   out at sea, behind the wooded island's tree line.
 * - Southern Africa: Cape Town from the air, the name behind the flat top of
 *   Table Mountain.
 * - China: the Great Wall at sunset (one of the pictures Marc chose for
 *   China), the name behind the far ridge and its towers.
 *
 * The land may take the feet of the letters, but every name has to read at a
 * glance: no letter gives up more than about a quarter of its height, nor what
 * it is known by (the foot of the L in Italy, the lowest bar of the E in
 * Southern). The numbers were set by measuring that share for each letter, on
 * screens from 320 to 1920 pixels wide, so measure again after changing one.
 *
 * `width` and `height` are the photograph's own; `skyline` is read from the
 * skyline the cut-out script prints for it (where its land first rises, across
 * the frame), set where the name's foot should meet the land. If a photograph
 * is replaced, run the script again and set these afresh.
 */
export const SCENES: Record<string, StoryScene> = {
  switzerland: {
    src: '/images/drive/switzerland-gstaad-meadow.jpg',
    cutout: '/images/destinations/switzerland-land.webp',
    width: 2880,
    height: 3840,
    x: 0.5,
    // On a phone the peak at the right stands beside the D, not before it.
    xNarrow: 0.3,
    y: 0.39,
    // The mountain line runs from 0.49 (left) through 0.44 to 0.40 (the
    // peak on the right). The name stands on its middle height, so that it
    // touches the ridge under its middle letters and only the last two, before
    // the higher peaks, are cut by them.
    skyline: 0.44,
    sink: 0,
    // For the white clouds behind the last letters.
    shade: 0.12,
  },
  italy: {
    src: '/images/ac-venice.jpg',
    cutout: '/images/destinations/italy-land.webp',
    width: 3840,
    height: 2560,
    x: 0.5,
    // The dome in the middle of a phone, its lantern between the legs of the A.
    xNarrow: 0.67,
    // From near the top of the photograph, for the name's room in the sky: set
    // lower, the dome hid the foot of the L, and the name read "ITAIY". Now
    // only the lantern rises in front of it.
    y: 0.15,
    skyline: 0.318,
    sink: 0.1,
    shade: 0.24,
  },
  croatia: {
    src: '/images/home/hotel-grand-park-rovinj-aerial.jpg',
    cutout: '/images/destinations/croatia-land.webp',
    width: 2400,
    height: 1594,
    x: 0.5,
    xNarrow: 0.42,
    y: 0.45,
    skyline: 0.463,
    sink: 0.27,
    shade: 0.1,
  },
  // Cape Town, in place of a game drive at sunset (the user's note of 26
  // December 2026). The mountain's top is flat and lies under most of
  // "Southern", so the name is sunk only a little: any deeper, and the E would
  // be an F. The photograph with more sky above it and more sea below, so that
  // an upright screen, which it fills by its height, shows nearly half its
  // width and not a third (Marc's note of 29 December 2026): Table Mountain,
  // Signal Hill and Lion's Head together, the stadium in the middle
  // (`xNarrow`). A laptop keeps to the photograph as it was taken (`frame`).
  'southern-africa': {
    src: '/images/drive/south-africa-cape-town-table-mountain-tall.jpg',
    cutout: '/images/destinations/southern-africa-tall-land.webp',
    width: 3840,
    height: 3086,
    x: 0.5,
    xNarrow: 0.48,
    y: 0.3,
    frame: [0.175, 0.8743],
    skyline: 0.394,
    sink: 0.07,
    shade: 0.08,
  },
  // The Great Wall at sunset, from the pictures Marc chose for China (17
  // December 2026): the name behind the far ridge, the watchtower whole in
  // front of both. On a laptop the picture is shown from nearer its top (`y`),
  // which leaves air between the header and the name on a short screen; on a
  // phone the watchtower is brought to the middle (`xNarrow`). The veil holds
  // the white name against the bright sky beside the sun.
  china: {
    src: '/images/drive/china-great-wall-watchtower-sunset.jpg',
    cutout: '/images/destinations/china-land.webp',
    width: 2560,
    height: 1707,
    x: 0.5,
    xNarrow: 0.4,
    y: 0.4,
    skyline: 0.37,
    sink: 0.22,
    shade: 0.24,
  },
};
