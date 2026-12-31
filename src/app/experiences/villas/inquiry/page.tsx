import Image from 'next/image';
import Link from 'next/link';
import { VillaInquiryForm } from '@/components/request/VillaInquiryForm';
import { SectionLabel } from '@/components/ui/Editorial';
import { enterAt } from '@/lib/motion';
import { villaRegions } from '@/lib/requestInput';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

/**
 * The villa inquiry form, a page of its own: every "Find a Villa" button of
 * Private Villas leads here (the client's review of 30 December 2026). The
 * words stand beside a white card that holds the form, on the pale blue ground
 * of /plan; the first sentence is the first of the page's three steps. The
 * regions to choose from are the page's own, in its order.
 */
export const metadata = pageMetadata({
  title: 'Find your villa',
  description:
    'Tell us who is traveling, where you dream of going and how you envision your villa stay. We reply personally with handpicked private villas.',
  path: '/experiences/villas/inquiry',
});

export default function VillaInquiryPage() {
  return (
    <section className="vi-page" data-tone="stone">
      <div className="vi-in container-site" data-no-settle>
        <div className="vi-words">
          <SectionLabel as="p" tone="stone" className="vi-label enter m-0 mb-6" style={enterAt(0)}>
            <Link href="/experiences/villas">Private Villas</Link>
          </SectionLabel>
          <h1 className="page-title enter m-0" style={enterAt(0.1)}>
            Find your villa
          </h1>
          <p className="prose-body measure enter m-0 mt-6" style={enterAt(0.2)}>
            Tell us who is traveling, where you dream of going and how you envision your perfect
            villa escape. Share as much or as little as you like: only your name and email are
            needed.
          </p>
          <p className="vi-reach enter" style={enterAt(0.3)}>
            <span>Prefer to speak with us?</span>
            {site.phone && site.phoneHref && <a href={`tel:${site.phoneHref}`}>{site.phone}</a>}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <div className="vi-photo enter" style={enterAt(0.4)}>
            <Image
              src="/images/villas/sunset-modern-villa-pool.jpg"
              alt="A modern villa just after sunset, its windows lit, two loungers in a long pool that reaches out to the hills and the sea"
              fill
              sizes="(min-width: 64rem) 36vw, 1px"
              className="photo-grade"
            />
          </div>
        </div>
        <VillaInquiryForm regions={villaRegions()} />
      </div>
    </section>
  );
}
