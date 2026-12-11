import type { Journey } from '@/lib/content';

/*
 * What more than one part of a journey’s page reads (JyHero.tsx, JyIntro.tsx,
 * JyExtension.tsx, JyDates.tsx; see JourneyEditorial.tsx).
 */

/** Nights on the journey, from its stays, else one fewer than its days. */
export const nightsOf = (j: Journey) =>
  (j.flyer?.parts.flatMap((p) => p.stays).reduce((t, s) => t + (s.nights ?? 0), 0) ?? 0) ||
  j.days - 1;
