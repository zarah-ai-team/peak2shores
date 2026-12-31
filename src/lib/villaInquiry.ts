/**
 * The villa inquiry form (/experiences/villas/inquiry): its choices, its
 * limits and its newsletter line, in the words the visitor reads. The form
 * shows them and /api/enquiry keeps an answer only when it is one of them, so
 * the two cannot drift apart. The regions to choose from are the Private
 * Villas page's own (`villaRegions` in lib/requestInput).
 */

/** The `form` value the villa inquiry is sent and recorded under. */
export const VILLA_FORM = 'villa';

/** The last of the destinations to choose from, after the page's regions. */
export const VILLA_UNDECIDED = 'Not sure yet';

/** How far the dates can move. */
export const villaFlexibility = [
  'My dates are fixed',
  'Flexible by a few days',
  'Flexible by a week or more',
  'Completely flexible',
] as const;

/** Bedrooms needed. */
export const villaBedrooms = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10 or more'] as const;

/**
 * What a guest may wish for in a villa and around it. Each is arranged on
 * request: asking for one here promises none of them.
 */
export const villaWishes = [
  'Private pool',
  'Sea or lake view',
  'Beach or water access',
  'Gardens and terraces',
  'Gym or spa',
  'Private chef',
  'Daily housekeeping',
  'Airport transfers',
  'Car and driver',
  'Boat charter',
  'Private excursions',
  'Childcare',
] as const;

/** The most adults and children a villa inquiry can name. */
export const villaParty = { adults: 30, children: 20 } as const;

/** The longest value each of the form's own fields may hold. */
export const villaLimits = { dates: 120, budget: 120 } as const;

/**
 * The newsletter tick box: separate from the Privacy Policy's, optional and
 * never ticked in advance (the client's review of 30 December 2026). Its
 * sentence is sent on with the inquiry as the record of that consent, and
 * only a guest who ticked it is put on the newsletter's list.
 */
export const villaNewsletter =
  'I’d also like to receive The Circle, the Peaks2Shores newsletter. Unsubscribe at any time.';
