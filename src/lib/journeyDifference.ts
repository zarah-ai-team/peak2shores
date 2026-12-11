import type { DifferenceIconName, JourneyFlyer } from './journeyTypes';

/*
 * "The Peaks2Shores Difference": what every journey's section shares, held
 * once (the client's review of December 2026). Each journey has six points:
 * the first three are its own (`difference.items`), the last three carry the
 * same titles on every journey, with the journey's own words under each
 * (`difference.shared`), and one closing quote ends the section everywhere.
 * A journey's data types neither the three titles nor the quote. Constants
 * and one helper only, so any file may import from here.
 */

/** The section's headline, the same on every journey. */
export const DIFFERENCE_TITLE = 'The Peaks2Shores Difference';

/** The in-page menu's name for the section. */
export const DIFFERENCE_TAB = 'The Difference';

/** Points 04 to 06: the same three titles on every journey, in this order. */
export const DIFFERENCE_SHARED = [
  { key: 'time', title: 'The Luxury of Time', icon: 'time' },
  { key: 'connections', title: 'Authentic Connections & Signature Moments', icon: 'connect' },
  { key: 'groups', title: 'Small Groups. Personal Attention.', icon: 'group' },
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
 * the shared three with this journey's words, where it gives them.
 */
export function differencePoints(difference: Difference): DifferencePoint[] {
  const shared = difference.shared;
  return [
    ...difference.items.map((item, i) => ({
      title: item.title,
      text: item.text,
      icon: item.icon ?? OWN_ICONS[i % OWN_ICONS.length],
    })),
    ...(shared
      ? DIFFERENCE_SHARED.map(({ key, title, icon }) => ({ title, text: shared[key], icon }))
      : []),
  ];
}
