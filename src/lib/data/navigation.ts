import type { NavItem } from '../site';
import { LEGAL } from './legal';

/**
 * The footer's legal row, in the order and under the names of `legal.ts`. The
 * primary, CTA and footer column links live in `src/lib/site.ts` (primaryNav,
 * ctaNav, footerNav); the content provider serves them all (`getNavigation`).
 */
export const legalNav: NavItem[] = Object.values(LEGAL).map(({ title, href }) => ({
  label: title,
  href,
}));
