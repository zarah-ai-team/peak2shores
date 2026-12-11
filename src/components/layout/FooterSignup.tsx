'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { circle } from '@/lib/data/copy';

/**
 * Whether the page already carries the journal sign-up in its own body (the
 * homepage's Circle, the journal page). The footer must not ask twice.
 *
 * Read from the route the root layout is showing, not from the address: no
 * segment on the homepage, `journal` on the journal and any page under it. A
 * missing page is its own route (`/_not-found`), so it keeps the sign-up
 * whatever its address. The address can differ between the server and the
 * browser: Vercel renders the hourly rebuild of the homepage under "/index",
 * so usePathname() read "/index" on the server and "/" in the browser. The
 * cached homepage carried the sign-up, the browser swapped it for the brand
 * line, and React threw error #418 (found 19 Nov 2026). The route is the same
 * on both sides.
 */
function hasOwnSignup(segment: string | null) {
  return segment === null || segment === 'journal';
}

/**
 * The footer's opening band: The Circle, as the homepage presents it (Marc's
 * review of 29 Oct, which every later review asks to apply across the site):
 * its name, its line "A World of Inspiration, Delivered.", his invitation,
 * and the sign-up with its white-edged field and blue "Join The Circle"
 * button. Set compactly, the words at the left and the field at the right on
 * a laptop, one under the other on a phone, above the footer's own columns.
 * On a route that has just offered it, the brand line and a quiet way on to
 * planning instead.
 */
export function FooterSignup() {
  const own = hasOwnSignup(useSelectedLayoutSegment());

  if (own) {
    return (
      <>
        <Reveal variant="mask" className="col-span-full lg:col-span-7">
          <p className="h2 m-0">Iconic places. Extraordinary experiences. Lifelong connections.</p>
        </Reveal>
        <Reveal
          delay={0.1}
          className="col-span-full md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end"
        >
          {/* Straight to the Plan Your Journey form (Marc's review of 23 Nov). */}
          <ButtonLink href="/plan#contact" variant="outline-dark" arrow>
            Plan Your Journey
          </ButtonLink>
        </Reveal>
      </>
    );
  }

  return (
    <>
      <Reveal className="col-span-full lg:col-span-7">
        <h2 className="h2 m-0">The Circle</h2>
        <p className="h4 m-0 mt-2 italic text-on-dark">{circle.headline}</p>
        {/* The band's own name is never broken across two lines. */}
        <p className="prose-body measure m-0 mt-5 text-on-dark-body">
          {circle.body.replace('The Circle', 'The\u00a0Circle')}
        </p>
      </Reveal>
      <Reveal
        delay={0.1}
        className="col-span-full md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end"
      >
        <NewsletterForm variant="dark" />
      </Reveal>
    </>
  );
}
