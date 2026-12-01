/**
 * The four pillars of every Peaks2Shores journey and their symbols (Marc's
 * point 45, Ishika's change list of 28 Nov 2026): Taste, a wine glass;
 * Connect, two hands joined; Discover, a classical arch; Adventure, mountain
 * peaks. One line drawing each on a 24px grid, in one stroke weight and the
 * text's own color, so they read as one family wherever they appear — the
 * Experiences page, the homepage's four words and a journey's signature
 * experiences.
 *
 * A symbol is never the only thing that names its pillar: it is hidden from
 * assistive technology and always set beside its visible name.
 */

export type PillarId = 'taste' | 'connect' | 'discover' | 'adventure';

/** The pillars in Marc's order, with their names as the site shows them. */
export const PILLARS: readonly { id: PillarId; name: string }[] = [
  { id: 'taste', name: 'Taste' },
  { id: 'connect', name: 'Connect' },
  { id: 'discover', name: 'Discover' },
  { id: 'adventure', name: 'Adventure' },
];

export const isPillar = (value: unknown): value is PillarId => PILLARS.some((p) => p.id === value);

export const pillarName = (id: PillarId) => PILLARS.find((p) => p.id === id)?.name ?? id;

/* Each drawing on the 24px grid, its foot on the same line (y 20.25) where it
   has one. */
const DRAWINGS: Record<PillarId, string[]> = {
  // A wine glass: the bowl with the wine's level in it, the stem, the foot.
  taste: [
    'M7.75 3.25h8.5c.55 4.9-.85 8.15-4.25 8.15S7.2 8.15 7.75 3.25Z',
    'M7.95 6.4h8.1',
    'M12 11.4v8.85',
    'M8.5 20.25h7',
  ],
  // Two hands joined: the cuffs at either side, one hand closing over the
  // other. The drawing is Lucide's "handshake" (lucide.dev, ISC License;
  // Copyright (c) Lucide Contributors 2022, portions Copyright (c) Cole
  // Bemis 2013-2022 as part of Feather, MIT). It replaced the site's own
  // drawing on 30 Nov 2026 (the owner: "looks distorted"), whose eight short
  // strokes ran together at the 22px it is shown at.
  connect: [
    'm11 17 2 2a1 1 0 1 0 3-3',
    'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
    'm21 3 1 11h-2',
    'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3',
    'M3 4h8',
  ],
  // A classical arch: the attic, the cornice, the piers and the vault on
  // its ground line.
  discover: [
    'M3.75 20.25h16.5',
    'M5.5 20.25V8.75',
    'M18.5 20.25V8.75',
    'M4.5 8.75h15',
    'M6 8.75V5.25h12v3.5',
    'M9 20.25V14a3 3 0 0 1 6 0v6.25',
  ],
  // Mountain peaks: two summits, snow on the first.
  adventure: [
    'M2.5 19.75 9 8l5.25 9.25',
    'M12.25 13.75 15.5 9l6 10.75H2.5',
    'M6.9 11.8l1.2.95.9-1.15.95 1.15 1.05-.75',
  ],
};

/**
 * One pillar's symbol. `size` sets the box (CSS length or px); `weight` the
 * stroke on the 24px grid — 1.25 by default, lighter where the symbol is
 * drawn large, so its line stays as fine as the type beside it.
 */
export function PillarSymbol({
  pillar,
  size = 24,
  weight = 1.25,
  className,
}: {
  pillar: PillarId;
  size?: number | string;
  weight?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {DRAWINGS[pillar].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
