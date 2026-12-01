/*
 * The itinerary's small symbols: a bed for where the night is spent, a fork
 * and knife for the meals included, a pin for a stay's place (the owner's
 * brief of 30 November 2026, after the A&K day block he sent). The drawings
 * are Lucide's "bed-double", "utensils" and "map-pin" (lucide.dev, ISC
 * License; Copyright (c) Lucide Contributors 2022, portions Copyright (c)
 * Cole Bemis 2013-2022 as part of Feather, MIT): the family of the site's
 * handshake (PillarSymbol), on the same 24px grid. Drawn in the text's colour
 * (`currentColor`); the line's weight is set in the CSS that places them.
 * Decorative: the words beside each say what it is.
 */

const DRAWINGS = {
  bed: [
    'M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8',
    'M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4',
    'M12 4v6',
    'M2 18h20',
  ],
  meals: [
    'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2',
    'M7 2v20',
    'M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  ],
  pin: [
    'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
    'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  ],
} as const;

export type TravelIconName = keyof typeof DRAWINGS;

export function TravelIcon({ name, className }: { name: TravelIconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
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
