import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/Editorial';
import type { FaqItem } from '@/lib/data/faq';
import { jsonLd } from '@/lib/seo';

/**
 * Short questions and answers as an open/close list — each a native
 * <details>, so it works without JavaScript and by keyboard — with the
 * FAQPage schema built from the same items, so the markup never says more
 * than the page shows. Styled as the itinerary's days. `aside` sits under the
 * heading. No page uses it now: the Journeys page put "Connect with our team"
 * there, removed after the chat notes of 9 November 2026 because it repeated
 * the floating button.
 */
export function Faq({
  items,
  id = 'faq',
  label = 'Questions',
  title = 'Frequently asked questions',
  aside,
  className = '',
}: {
  items: FaqItem[];
  id?: string;
  label?: string;
  title?: string;
  aside?: ReactNode;
  className?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`container-site pb-section-sm ${className}`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <div className="grid-site gap-y-block">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel className="mb-stack">{label}</SectionLabel>
          <h2 id={`${id}-title`} className="h2 max-w-[16ch]">
            {title}
          </h2>
          {aside && <div className="mt-block">{aside}</div>}
        </div>
        <div className="relative col-span-4 md:col-span-8 lg:col-span-8">
          {/* `data-fab-clear`: on a phone or an upright tablet "Connect with our
            team" would sit on the questions' plus signs, so it steps aside
            while they pass (ConnectButton). */}
          <span
            className="pointer-events-none absolute inset-0 lg:hidden"
            data-fab-clear
            aria-hidden
          />
          <ul className="m-0 list-none border-t border-ink p-0">
            {items.map((item) => (
              <li key={item.question} className="border-b border-line">
                <details className="journey-day group/day">
                  <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-baseline gap-x-4 py-6 lg:py-[clamp(1rem,1.27vw,1.5rem)]">
                    <h3 className="h5 m-0 transition-colors duration-300 group-hover/day:text-acqua-text">
                      {item.question}
                    </h3>
                    <span
                      aria-hidden
                      className="day-toggle relative block size-4 self-center justify-self-end"
                    />
                  </summary>
                  <p className="prose-body measure pb-8 lg:pb-[clamp(1.25rem,1.695vw,2rem)]">
                    {item.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
