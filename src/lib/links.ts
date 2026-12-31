/**
 * The Private Travel form: the Plan Your Journey form with "design a private
 * journey" chosen. Every private-travel link on the site leads here (Bespoke
 * Private Travel, Plan a Safari, Plan a Voyage, Start a private journey and
 * the rest), in place of the old intake section at /plan#private (Marc's
 * review of 23 November 2026). The form reads `travel=private` and opens on
 * that choice.
 *
 * Since the client's list of 21 December 2026 (B1), a click on any link to
 * this address opens the site's request pop-up in its place, on the page
 * itself (components/request/RequestHost); the address is where the link
 * still leads without the script, and on /plan.
 */
export const PRIVATE_TRAVEL_HREF = '/plan?travel=private#contact';

/**
 * The villa inquiry form, a page of its own: every "Find a Villa" button of
 * Private Villas leads here (the client's review of 30 December 2026).
 */
export const VILLA_INQUIRY_HREF = '/experiences/villas/inquiry';
