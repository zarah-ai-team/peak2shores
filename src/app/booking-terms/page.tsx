import { LegalPage } from '@/components/ui/LegalPage';
import { LEGAL } from '@/lib/data/legal';
import { bookingTerms } from '@/lib/data/legal-texts/booking-terms';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: LEGAL.bookingTerms.title,
  description: `These ${LEGAL.bookingTerms.title} establish the general framework applicable to travel arrangements booked through ${site.legalName}`,
  path: LEGAL.bookingTerms.href,
});

export default function BookingTermsPage() {
  return <LegalPage page="bookingTerms" {...bookingTerms} />;
}
