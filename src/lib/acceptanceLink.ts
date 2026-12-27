/**
 * What the team's link to /accept-terms says: the guest's booking reference,
 * and the name and version of the Service-Specific Terms & Conditions.
 *
 * SERVER ONLY. The page shows both beside our own words, just before the guest
 * is sent a payment link, and anyone can write an address. So the tab
 * "Acceptance links" signs every link it makes with WEBHOOK_SECRET
 * (docs/integrations/requests-setup.md, step 9), and what a link says is shown
 * only when its signature is right. Any other address opens the page empty: the
 * guest types the reference from our email.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { webhookSecret } from './delivery';
import { bookingReference, serviceTermsName } from './forms';

/** The Apps Script makes the same sum (`signatureOf`): change both together. */
function signatureOf(reference: string, serviceTerms: string, secret: string) {
  return createHmac('sha256', secret)
    .update(['accept-terms', reference, serviceTerms].join('\n'))
    .digest('hex')
    .slice(0, 32);
}

/** The reference and the document of a link the team made, or two empty texts. */
export function readAcceptanceLink(link: { ref: string; doc: string; sig: string }) {
  const secret = webhookSecret();
  const reference = bookingReference(link.ref);
  const serviceTerms = serviceTermsName(link.doc);
  if (secret && reference && serviceTerms) {
    const right = Buffer.from(signatureOf(reference, serviceTerms, secret));
    const given = Buffer.from(link.sig);
    if (given.length === right.length && timingSafeEqual(given, right)) {
      return { reference, serviceTerms };
    }
  }
  return { reference: '', serviceTerms: '' };
}
