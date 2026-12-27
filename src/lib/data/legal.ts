/** One of the site's legal pages: what it is called and where it stands. */
export type LegalDocument = {
  /** Its name, the same everywhere: the page's title, the footer, a mention in a text. */
  title: string;
  /** From the site root. */
  href: string;
  /** The day it takes effect, as the page shows it ("January 1, 2027"). */
  effective?: string;
  /**
   * That day as a date (ISO): the version of the wording, for the record of
   * what a guest has accepted. Both change with every change of the wording.
   */
  version?: string;
};

/**
 * The legal pages, each named once (Marc's review of 26 December 2026), in the
 * footer's order. The footer, the links between the pages and every mention on
 * the site read the names and the addresses here. The wording of the two
 * documents with an effective date is in `legal-texts/`.
 */
export const LEGAL = {
  privacy: { title: 'Privacy Policy', href: '/privacy' },
  cookies: { title: 'Cookie Policy', href: '/cookies' },
  terms: {
    title: 'Terms of Use',
    href: '/terms',
    effective: 'January 1, 2027',
    version: '2027-01-01',
  },
  bookingTerms: {
    title: 'Booking Terms & Conditions',
    href: '/booking-terms',
    effective: 'January 1, 2027',
    version: '2027-01-01',
  },
  credits: { title: 'Photography Credits', href: '/credits' },
} as const satisfies Record<string, LegalDocument>;

export type LegalKey = keyof typeof LEGAL;
