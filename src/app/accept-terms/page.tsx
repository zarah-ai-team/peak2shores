import type { Metadata } from 'next';
import { AcceptTermsForm } from '@/components/request/AcceptTermsForm';
import { SectionLabel } from '@/components/ui/Editorial';
import { readAcceptanceLink } from '@/lib/acceptanceLink';
import { enterAt } from '@/lib/motion';
import { pageMetadata } from '@/lib/seo';

/**
 * Where a guest accepts the booking conditions, before the team sends the
 * secure payment link (Marc's review of 26 December 2026). The team sends each
 * guest the address, /accept-terms?ref=<booking reference>&doc=<name and
 * version of the Service-Specific Terms & Conditions>&sig=<signature>, with the
 * booking documents (docs/integrations/requests-setup.md, step 9), and the page
 * shows what the address says only when the signature is right. Nothing on the site
 * links here, and it is in neither the sitemap nor llms.txt. robots.txt leaves
 * it open, or a search engine could not read the noindex.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Accept your booking conditions',
    description: 'Read the conditions of your booking and confirm that you accept them.',
    path: '/accept-terms',
  }),
  robots: { index: false, follow: false },
  // The address names a guest's booking: the pages opened from here, and the
  // trackers on them, are told the site's name only.
  referrer: 'strict-origin',
};

export default async function AcceptTermsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key in 'ref' | 'doc' | 'sig']?: string | string[] }>;
}) {
  const { ref, doc, sig } = await searchParams;
  const one = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value) ?? '';
  const link = readAcceptanceLink({ ref: one(ref), doc: one(doc), sig: one(sig) });

  return (
    <section className="at-page" data-tone="stone">
      <div className="at-in container-site" data-no-settle>
        <div className="at-words">
          <SectionLabel as="p" tone="stone" className="at-label enter m-0 mb-6" style={enterAt(0)}>
            Your booking
          </SectionLabel>
          <h1 className="page-title enter m-0" style={enterAt(0.1)}>
            Accept your booking conditions
          </h1>
          <p className="at-ask prose-body measure enter m-0 mt-6" style={enterAt(0.2)}>
            Please read both documents, then check the box and confirm. Once your acceptance is
            recorded, we will send you the secure payment link.
          </p>
        </div>
        <AcceptTermsForm {...link} />
      </div>
    </section>
  );
}
