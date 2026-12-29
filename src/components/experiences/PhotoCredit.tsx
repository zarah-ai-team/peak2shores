import Link from 'next/link';
import { LEGAL } from '@/lib/data/legal';
import './photo-credit.css';

/**
 * The owners of the photographs lent to a page, in one small line under its
 * last section, on the footer's own ground (the client's rule of 13 December
 * 2026: credits go in one line on the page, never on a photograph). Where the
 * page shows illustrations, the same line says which. Free stock is never
 * credited, so most pages have no line.
 */
export function PhotoCredit({
  owners,
  illustrated = [],
}: {
  owners: readonly string[];
  illustrated?: readonly string[];
}) {
  if (owners.length + illustrated.length === 0) return null;
  return (
    <p className="photo-credit">
      {owners.length > 0 && `Photographs: ${owners.join(' · ')}. `}
      {illustrated.length > 0 && `Illustrative imagery: ${illustrated.join(' · ')}. `}
      <Link href={LEGAL.credits.href}>{LEGAL.credits.title}</Link>
    </p>
  );
}
