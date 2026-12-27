import Link from 'next/link';
import { LEGAL } from '@/lib/data/legal';
import type { Journey } from '@/lib/journeys';
import './journey-editorial.css';
import './journey-rates.css';

/**
 * A credit as the line prints it: the client's own words for it, less a label
 * of its own ("Photo:", "Photo credit:"), which the line's "Photographs:"
 * already says, and less a closing full stop.
 */
const nameOf = (credit: string) =>
  credit
    .trim()
    .replace(/^photo(?:graph)?s?(?:\s+credits?)?\s*:\s*/i, '')
    .replace(/\.$/, '');

/**
 * The photographs' credits: one small line at the foot of a journey's page,
 * after Essential information and before "More journeys to discover" (the
 * client's rule of 13 December 2026: "credits go in one credits line on the
 * page, never on the photo itself, and nothing should suggest a sponsorship
 * or partnership"). It names the places whose own photographs the page shows
 * outside the hotel pop-ups (a museum, a restaurant, a railway; the journey's
 * `photoCredits`, each as the client gave it), each once, in the journey's
 * order. A hotel's photographs are credited in its pop-up, and free stock is
 * never credited. Where the page shows illustrations rather than photographs,
 * the same line says which (an entry's `illustrations`: China Reimagined).
 * The link leads to the site's page of photography credits. The line is the
 * page's own small print (journey-editorial.css, 5a). Nothing renders for a
 * journey without entries.
 */
export function JyCredits({ credits = [] }: { credits?: Journey['photoCredits'] }) {
  const names = credits.flatMap((c) => (typeof c === 'string' ? nameOf(c) || [] : []));
  const drawn = credits.flatMap((c) => (typeof c === 'string' ? [] : c.illustrations));
  if (names.length + drawn.length === 0) return null;
  return (
    <div className="jy jcr">
      <p className="dp-foot">
        {names.length > 0 && `Photographs: ${[...new Set(names)].join(' · ')}. `}
        {drawn.length > 0 && `Illustrative imagery: ${drawn.join(' · ')}. `}
        <Link href={LEGAL.credits.href}>{LEGAL.credits.title}</Link>
      </p>
    </div>
  );
}
