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
  // Two hands joined: the wrists, one hand over the other, the fingers
  // closing beneath.
  connect: [
    'M2.5 10.5 6 8.25',
    'M21.5 10.5 18 8.25',
    'M6 8.25c1.75-.75 3.5-.75 5.25.25',
    'M18 8.25c-2.25-1-4.5-.8-6.6.65l-2.15 1.5a1.15 1.15 0 0 0 1.25 1.9l2.4-1.3 4.6 4',
    'M6.25 9.5 4 13.25l5.4 4.35a1.05 1.05 0 0 0 1.4-1.55',
    'M8.6 14.9l3.1 2.6a1.05 1.05 0 0 0 1.4-1.55l-.75-.65',
    'M11.25 14.15l2.6 2.15a1.05 1.05 0 0 0 1.4-1.55l-1-.85',
    'M17.75 9.5 20 13.25l-2.5 2',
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
