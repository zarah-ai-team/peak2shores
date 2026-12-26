import credits from '../../public/images/credits.json';

/** What this file reads of a row of the manifest (the credits page lists the rest). */
type Row = { source?: string; file?: string; author?: string };

/**
 * The owner of each photograph that belongs to a place or an experience on a
 * journey (a museum, a restaurant, a consortium: `source: 'venue'` in the
 * manifest) or to a hotel (`'hotel'`), by the address the photograph is
 * served from.
 */
const OWNERS = new Map<string, string>(
  (Object.values(credits) as Row[]).flatMap(({ source, file, author }) =>
    (source === 'venue' || source === 'hotel') && file && author
      ? [[`/images/${file}`, author] as const]
      : [],
  ),
);

/**
 * Whom a page names in its one line of credits for these photographs, each
 * once, in the order they are shown (the client's rule of 13 December 2026:
 * credits go in one line on the page, never on a photograph). Free stock is
 * not credited, so most photographs add nobody. For server components: the
 * manifest is large and must not reach the browser.
 */
export function photoOwners(srcs: readonly string[]): string[] {
  return [...new Set(srcs.flatMap((src) => OWNERS.get(src) ?? []))];
}
