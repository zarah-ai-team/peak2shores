import { LegalPage } from '@/components/ui/LegalPage';
import { LEGAL } from '@/lib/data/legal';
import { termsOfUse } from '@/lib/data/legal-texts/terms';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: LEGAL.terms.title,
  description: `These ${LEGAL.terms.title} govern your access to and use of the ${site.name} website.`,
  path: LEGAL.terms.href,
});

export default function TermsPage() {
  return <LegalPage page="terms" {...termsOfUse} />;
}
