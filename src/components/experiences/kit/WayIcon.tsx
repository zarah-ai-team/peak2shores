import type { WayIconName } from '@/lib/data/ways/types';

/**
 * The kit's line drawings: one family for every way-to-travel page (the six
 * features of "The Peaks2Shores Difference", the three steps). Each is drawn
 * on a 24px grid in one stroke weight with round ends, in the text's own
 * colour, so they read alike wherever they stand and at whatever size.
 *
 * A drawing never stands alone: it is hidden from assistive technology and
 * always set beside the title it illustrates.
 *
 * The same title takes the same drawing on every page: Uniquely Yours the
 * fingerprint, The Luxury of Time the clock, Firsthand Expertise the compass.
 */
const DRAWINGS: Record<WayIconName, string[]> = {
  // A stockless anchor: ring, shank, stock, and the arms with their flukes.
  anchor: [
    'M12 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    'M12 7.5V21',
    'M8.5 11h7',
    'M4.5 14c0 4 3.2 7 7.5 7s7.5-3 7.5-7',
    'M3 15.5 4.5 14 6 15.5',
    'M18 15.5 19.5 14 21 15.5',
  ],
  // A bed from the side: headboard, pillow, the cover over the mattress.
  bed: [
    'M3.5 6v13',
    'M3.5 16h17v3',
    'M20.5 16v-2.5a3 3 0 0 0-3-3H11V16',
    'M7.2 13.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z',
  ],
  // Binoculars: the two barrels widening to their lenses, bridged.
  binoculars: [
    'M7 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
    'M17 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
    'M3.6 15.6 5.8 6.2a1.5 1.5 0 0 1 1.45-1.2H8.5A1.5 1.5 0 0 1 10 6.5v7.6',
    'M20.4 15.6 18.2 6.2a1.5 1.5 0 0 0-1.45-1.2H15.5A1.5 1.5 0 0 0 14 6.5v7.6',
    'M10 9.5h4',
    'M10 12.5h4',
  ],
  // A hotel: the main house with its rows of windows, a lower wing, the ground.
  building: [
    'M5 21V4.5h10V21',
    'M15 10h4.5v11',
    'M3 21h18',
    'M8.25 8h3.5',
    'M8.25 11.5h3.5',
    'M8.25 15h3.5',
  ],
  // A calendar page: its rings and the line under the month.
  calendar: [
    'M5 6h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 5 6Z',
    'M3.5 10.5h17',
    'M8 3.5v4',
    'M16 3.5v4',
  ],
  // A camera: the body with its prism and the lens.
  camera: [
    'M4.5 7.5h3L9 5h6l1.5 2.5h3A1.5 1.5 0 0 1 21 9v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V9a1.5 1.5 0 0 1 1.5-1.5Z',
    'M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  ],
  // Two speech bubbles: a conversation.
  chat: [
    'M4 5h11a1.5 1.5 0 0 1 1.5 1.5V13a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H4A1.5 1.5 0 0 1 2.5 13V6.5A1.5 1.5 0 0 1 4 5Z',
    'M19 9h1a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 20 18h-1v2.5L16 18h-4',
  ],
  // A clock face and its two hands.
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7v5l3.5 2'],
  // A compass: the dial and its needle.
  compass: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M15.5 8.5l-2 5-5 2 2-5 5-2Z'],
  // A fingerprint: three ridges, one inside the other, each broken once.
  fingerprint: [
    'M4.5 16v-4a7.5 7.5 0 0 1 15 0v2',
    'M19.5 16.75v1.5',
    'M7.5 18.5V12a4.5 4.5 0 0 1 9 0v5',
    'M16.5 19.75v1',
    'M10.5 20.75V12a1.5 1.5 0 0 1 3 0v7.5',
  ],
  // A wine glass: bowl, stem, foot.
  glass: ['M7.5 3.5h9c0 5-1.5 8-4.5 8s-4.5-3-4.5-8Z', 'M12 11.5V20.5', 'M8.5 20.5h7'],
  // The globe: its outline, the equator and one meridian.
  globe: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
    'M3 12h18',
    'M12 3c2.5 2.6 3.75 5.6 3.75 9s-1.25 6.4-3.75 9c-2.5-2.6-3.75-5.6-3.75-9S9.5 5.6 12 3Z',
  ],
  // Two hands joined. The drawing is Lucide's "handshake" (lucide.dev, ISC
  // License; Copyright (c) Lucide Contributors 2022, portions Copyright (c)
  // Cole Bemis 2013-2022 as part of Feather, MIT), as on the Experiences
  // page's Connect pillar (ui/PillarSymbol.tsx).
  handshake: [
    'm11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
    'm21 3 1 11h-2',
    'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
    'M3 4h8',
  ],
  // A heart.
  heart: [
    'M12 20.5C6.5 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3 6.9-8.5 10.9Z',
  ],
  // A key, held up: the bow, the shank and two bits.
  key: [
    'M7.5 20.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    'M10.3 13.7 20 4',
    'M17 7l2 2',
    'M14.5 9.5 16 11',
  ],
  // A leaf and its midrib.
  leaf: ['M6.5 17.5C4.5 11 9 5 19.5 4.5 20 14 14.5 19.5 6.5 17.5Z', 'M4 20c3-5.5 7-9.5 11.5-12'],
  // A folded map.
  map: ['M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20V6.5Z', 'M9 4v13.5', 'M15 6.5V20'],
  // Two peaks, snow on the first, the sun beside them.
  mountain: [
    'M2.5 19.5 9 7l4 7.5 2.5-4 6 9H2.5Z',
    'M6.9 11l2.1 1.7 2.1-1.7',
    'M18 6.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z',
  ],
  // A palm on the shore.
  palm: [
    'M12.5 21c0-4.5.5-8 2-11.5',
    'M14.5 9.5c-2.5-2.5-5.5-3-8.5-1.5',
    'M14.5 9.5c-.5-3-2.5-5-6-5.5',
    'M14.5 9.5c1-2.8 3-4.2 6-4',
    'M14.5 9.5c2.8-.6 5 .4 6.5 3',
    'M5 21h14',
  ],
  // A paw print.
  paw: [
    'M12 20.5c-3 0-5-1.3-5-3.4 0-2.4 2.6-4.6 5-4.6s5 2.2 5 4.6c0 2.1-2 3.4-5 3.4Z',
    'M5.5 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
    'M9.3 8.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
    'M14.7 8.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
    'M18.5 12a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
  ],
  // A route between two places.
  route: [
    'M6 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    'M18 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    'M8 17.5h6.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H16',
  ],
  // A cruise ship on the water: hull, two decks, the funnel.
  ship: [
    'M2.5 14h19c-.4 2.2-1.3 3.9-2.6 5H5.1c-1.3-1.1-2.2-2.8-2.6-5Z',
    'M6 14v-3.5h10.5l2 3.5',
    'M8.5 10.5v-3H14l1.5 3',
    'M10.5 7.5V5h2v2.5',
    'M2.5 22c1.6 0 1.6-1 3.2-1s1.6 1 3.2 1 1.6-1 3.1-1 1.6 1 3.2 1 1.6-1 3.2-1 1.6 1 3.1 1',
  ],
  // A four-pointed star.
  sparkle: [
    'M12 3.5c.6 4.4 3.6 7.4 8 8.5-4.4 1.1-7.4 4.1-8 8.5-.6-4.4-3.6-7.4-8-8.5 4.4-1.1 7.4-4.1 8-8.5Z',
  ],
  // The sun and its rays.
  sun: [
    'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
    'M12 2.5V5',
    'M12 19v2.5',
    'M2.5 12H5',
    'M19 12h2.5',
    'M5.3 5.3l1.75 1.75',
    'M16.95 16.95l1.75 1.75',
    'M5.3 18.7l1.75-1.75',
    'M16.95 7.05l1.75-1.75',
  ],
  // A safari tent: the ridge poles crossed, the door flaps drawn back.
  tent: [
    'M3 20h18',
    'M12 5.5 4 20',
    'M12 5.5 20 20',
    'M10.8 3.4 12 5.5l1.2-2.1',
    'M12 12.5 9 20',
    'M12 12.5 15 20',
  ],
  // An event ticket: notched at each end, the tear line across it.
  ticket: [
    'M3 9V7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V9a3 3 0 0 0 0 6v1.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V15a3 3 0 0 0 0-6Z',
    'M14 6v2',
    'M14 11v2',
    'M14 16v2',
  ],
  // Three waves.
  wave: [
    'M2.5 8.5c2.4 0 2.4-2 4.75-2s2.35 2 4.75 2 2.4-2 4.75-2 2.35 2 4.75 2',
    'M2.5 13.5c2.4 0 2.4-2 4.75-2s2.35 2 4.75 2 2.4-2 4.75-2 2.35 2 4.75 2',
    'M2.5 18.5c2.4 0 2.4-2 4.75-2s2.35 2 4.75 2 2.4-2 4.75-2 2.35 2 4.75 2',
  ],
};

/** Every drawing's name, for a page's data to choose from. */
export const WAY_ICONS = Object.keys(DRAWINGS) as WayIconName[];

/**
 * One drawing. `size` sets its box (a CSS length; a number is px); `weight`
 * the stroke on the 24px grid: 1.25 by default, the weight of the site's
 * other line drawings.
 */
export function WayIcon({
  name,
  size = '2.25rem',
  weight = 1.25,
  className,
}: {
  name: WayIconName;
  size?: number | string;
  weight?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={className}
      style={{ width: size, height: size, flex: 'none' }}
    >
      {DRAWINGS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
