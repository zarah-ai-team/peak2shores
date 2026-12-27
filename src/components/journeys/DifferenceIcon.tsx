import type { DifferenceIconName } from '@/lib/journeyTypes';

/*
 * The drawings beside the points of "The Peaks2Shores Difference" (the
 * user's note of 10 December 2026: "add some icons"). One line drawing each
 * on the 24px grid, in the four pillars' stroke and the text's own colour
 * (components/ui/PillarSymbol.tsx), so the section's drawings and the
 * pillars' read as one family; the wine glass, the joined hands and the
 * peaks are the pillars' own.
 *
 * Some are Lucide's (lucide.dev, ISC License; Copyright (c) Lucide
 * Contributors 2022, portions Copyright (c) Cole Bemis 2013-2022 as part of
 * Feather, MIT): the compass, the globe, the bed, the building, the train,
 * the binoculars, the hourglass, the two people and the rosette. A drawing is
 * never the only thing that names its point: it is hidden from assistive
 * technology and always set beside the point's title.
 */
const DRAWINGS: Record<DifferenceIconName, string[]> = {
  // A compass: the ring and the needle.
  compass: [
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    'm16.24 7.76-1.8 5.41a2 2 0 0 1-1.27 1.27L7.76 16.24l1.8-5.41a2 2 0 0 1 1.27-1.27Z',
  ],
  // A globe: the outline, a meridian and the equator.
  globe: [
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20',
    'M2 12h20',
  ],
  // The pillars' wine glass (Taste).
  taste: [
    'M7.75 3.25h8.5c.55 4.9-.85 8.15-4.25 8.15S7.2 8.15 7.75 3.25Z',
    'M7.95 6.4h8.1',
    'M12 11.4v8.85',
    'M8.5 20.25h7',
  ],
  // A rosette: the seal of a maker's work.
  craft: [
    'M18 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
    'm15.48 12.89 1.51 8.53a.5.5 0 0 1-.81.47l-3.58-2.69a1 1 0 0 0-1.2 0l-3.59 2.69a.5.5 0 0 1-.81-.47l1.51-8.53',
  ],
  // The pillars' mountain peaks (Adventure).
  peaks: [
    'M2.5 19.75 9 8l5.25 9.25',
    'M12.25 13.75 15.5 9l6 10.75H2.5',
    'M6.9 11.8l1.2.95.9-1.15.95 1.15 1.05-.75',
  ],
  // A double bed: the headboard, the pillows and the frame.
  stay: [
    'M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8',
    'M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4',
    'M12 4v6',
    'M2 18h20',
  ],
  // A grand building between its two lower wings.
  building: [
    'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z',
    'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2',
    'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2',
    'M10 6h4',
    'M10 10h4',
    'M10 14h4',
    'M10 18h4',
  ],
  // A train seen from the front.
  rail: [
    'M8 3.1V7a4 4 0 0 0 8 0V3.1',
    'm9 15-1-1',
    'm15 15 1-1',
    'M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z',
    'm8 19-2 3',
    'm16 19 2 3',
  ],
  // Binoculars.
  safari: [
    'M10 10h4',
    'M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3',
    'M20 21a2 2 0 0 0 2-2v-3.85c0-1.39-2-2.96-2-4.83V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2Z',
    'M22 16H2',
    'M4 21a2 2 0 0 1-2-2v-3.85c0-1.39 2-2.96 2-4.83V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2Z',
    'M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3',
  ],
  // The sun on the horizon, its light on the water.
  horizon: [
    'M2.5 17.5h19',
    'M7 17.5a5 5 0 0 1 10 0',
    'M12 7v2',
    'm5.64 10.14 1.42 1.42',
    'm18.36 10.14-1.42 1.42',
    'M8.5 20.75h7',
  ],
  // An hourglass.
  time: [
    'M5 22h14',
    'M5 2h14',
    'M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41a2 2 0 0 0-.59 1.42V22',
    'M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2',
  ],
  // The pillars' joined hands (Connect).
  connect: [
    'm11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
    'm21 3 1 11h-2',
    'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
    'M3 4h8',
  ],
  // Two people, one a step behind the other.
  group: [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
};

export function DifferenceIcon({
  name,
  weight = 1.25,
  className,
}: {
  name: DifferenceIconName;
  weight?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {DRAWINGS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
