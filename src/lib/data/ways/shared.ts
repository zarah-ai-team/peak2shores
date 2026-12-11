/**
 * The words every way-to-travel page shares, written once: the label over
 * each opening, the section of the other ways, the signature journeys' label
 * and button, and the closing band's label and headline (the client's review
 * of 9 Dec 2026: the same on every experience page).
 */
import { PRIVATE_TRAVEL_HREF } from '../../links';
import type { WayLink } from './types';

/** The small label over the name in a kit page's opening. */
export const HERO_LABEL = 'The Art of Travel';

/** The other ways to travel, on every page. */
export const MORE_WAYS = {
  label: 'The Art of Travel',
  title: 'More ways to discover the world.',
};

/** The signature journeys of a way. */
export const SIGNATURE_JOURNEYS = {
  label: 'Our Signature Journeys',
  button: { label: 'Explore Our Signature Journeys', href: '/journeys' } satisfies WayLink,
  /** On a journey in the making. */
  soonTag: 'Coming Soon',
  soonButton: { label: 'Register Your Interest', href: PRIVATE_TRAVEL_HREF } satisfies WayLink,
  /** On a journey of the catalog. */
  explore: 'Explore the Journey',
};

/** The closing band. */
export const CLOSING = {
  label: 'Let’s create something extraordinary',
  title: 'Every journey begins with a conversation.',
  /** The line over the telephone number and the email address, a link to the team. */
  connect: { label: 'Connect with Our Team', href: '/plan#contact' } satisfies WayLink,
};
