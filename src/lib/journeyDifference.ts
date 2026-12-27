import type { DifferenceIconName, JourneyFlyer } from './journeyTypes';

/*
 * "The Peaks2Shores Difference": what every journey's section shares, held
 * once (the client's review of December 2026). Each journey has six points:
 * the first three are its own (`difference.items`); the last three are the
 * same on every journey, titles and words alike (Marc's ruling of 7 December
 * 2026: the Swiss Elegance wording everywhere, the client's standard text
 * S3), and one closing quote ends the section everywhere (S4). Both are held
 * here and nowhere else: whatever a journey's data gives for them
 * (`difference.shared`, `difference.closing`) is not read, so no journey can
 * drift from them. One exception, for the points alone: a journey for which
 * Marc writes all six himself shows his six and none of the standard ones
 * (China Reimagined, his review of 26 December 2026). Constants and one
 * helper only, so any file may import from here.
 */

/** The section's headline, the same on every journey. */
export const DIFFERENCE_TITLE = 'The Peaks2Shores Difference';

/** The in-page menu's name for the section. */
export const DIFFERENCE_TAB = 'The Difference';

/** Every journey shows this many points. */
const POINTS = 6;

/** Points 04 to 06: the same three on every journey, word for word, in this order. */
export const DIFFERENCE_SHARED = [
  {
    key: 'time',
    title: 'The Luxury of Time',
    icon: 'time',
    text: 'Thoughtfully paced days balance inspiring discoveries with meaningful leisure time, allowing you to enjoy our exceptional hotels and explore independently.',
  },
  {
    key: 'connections',
    title: 'Authentic Connections & Signature Moments',
    icon: 'connect',
    text: 'Meaningful local encounters, expert guides, distinctive culinary experiences and carefully curated moments bring you closer to the spirit of each destination.',
  },
  {
    key: 'groups',
    title: 'Small Groups. Personal Attention.',
    icon: 'group',
    text: 'With just 10–18 guests and a dedicated Peaks2Shores Journey Director accompanying the group throughout, enjoy a more intimate, personal and enriching travel experience.',
  },
] as const;

/** The drawings of points 01 to 03 where a journey names none. */
const OWN_ICONS: readonly DifferenceIconName[] = ['compass', 'taste', 'stay'];

/** The closing quote, the same on every journey. */
export const DIFFERENCE_CLOSING =
  'We believe the most extraordinary journeys are not measured by the number of places visited, but by the moments that stay with us forever.';

type Difference = NonNullable<JourneyFlyer['difference']>;

/** One point of the section: its title, its words and its drawing. */
export type DifferencePoint = { title: string; text: string; icon: DifferenceIconName };

/**
 * A journey's points in the order they are numbered: its own (01 to 03), then
 * the three every journey shares (04 to 06), in the standard words. A journey
 * that gives all six itself shows only those.
 */
export function differencePoints(difference: Difference): DifferencePoint[] {
  const own = difference.items.map((item, i) => ({
    title: item.title,
    text: item.text,
    icon: item.icon ?? OWN_ICONS[i % OWN_ICONS.length],
  }));
  if (own.length >= POINTS) return own;
  return [...own, ...DIFFERENCE_SHARED.map(({ title, text, icon }) => ({ title, text, icon }))];
}
