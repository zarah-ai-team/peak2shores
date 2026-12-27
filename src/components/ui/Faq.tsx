import { SectionLabel } from '@/components/ui/Editorial';
import type { FaqGroup, FaqItem } from '@/lib/data/faq';
import { jsonLd } from '@/lib/seo';
import './faq.css';

/** An answer's paragraphs. */
const paragraphs = ({ answer }: FaqItem) => (typeof answer === 'string' ? [answer] : answer);

/**
 * Short questions and answers as an open/close list — each a native
 * <details>, so it works without JavaScript and by keyboard — with the
 * FAQPage schema built from the same items, so the markup never says more
 * than the page shows. Styled as the itinerary's days.
 *
 * A few questions are one list (`items`: the Plan Your Journey page). Many
 * stand in groups (`groups`: the Journeys page, Marc's review of 26 December
 * 2026), each a <details> of its own under its name, open when the page
 * arrives; `intro` is a line on them all, under the heading (faq.css).
 */
export function Faq({
  items,
  groups,
  id = 'faq',
  label = 'Questions',
  title = 'Frequently asked questions',
  intro,
  className = '',
}: {
  id?: string;
  label?: string;
  title?: string;
  intro?: string;
  className?: string;
} & (
  | { items: readonly FaqItem[]; groups?: undefined }
  | { groups: readonly FaqGroup[]; items?: undefined }
)) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (groups ? groups.flatMap((group) => group.items) : items).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: paragraphs(item).join('\n\n') },
    })),
  };

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`container-site pb-section-sm ${className}`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <div className={`grid-site gap-y-block${groups ? ' faq-grouped' : ''}`}>
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel className="mb-stack">{label}</SectionLabel>
          <h2 id={`${id}-title`} className="h2 max-w-[16ch]">
            {title}
          </h2>
          {intro && <p className="faq-intro">{intro}</p>}
        </div>
        <div className="relative col-span-4 md:col-span-8 lg:col-span-8">
          {/* `data-fab-clear`: on a phone or an upright tablet "Connect with our
            team" would sit on the questions' plus signs, so it steps aside
            while they pass (ConnectButton); beside the groups, which are
            taller than the screen, on a laptop too. */}
          <span
            className={`pointer-events-none absolute inset-0${groups ? '' : ' lg:hidden'}`}
            data-fab-clear
            aria-hidden
          />
          {groups ? (
            groups.map((group) => (
              <details key={group.title} className="faq-group" open>
                <summary>
                  <h3 className="h4">{group.title}</h3>
                  <span aria-hidden className="faq-sign" />
                </summary>
                <Questions items={group.items} heading="h4" />
              </details>
            ))
          ) : (
            <Questions items={items} heading="h3" />
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * The list itself: each question folded, on its own line, all of them under a
 * line, which in a group is its name's (faq.css).
 */
function Questions({
  items,
  heading: Heading,
}: {
  items: readonly FaqItem[];
  heading: 'h3' | 'h4';
}) {
  return (
    <ul className={`m-0 list-none p-0${Heading === 'h3' ? ' border-t border-ink' : ''}`}>
      {items.map((item) => (
        <li key={item.question} className="border-b border-line">
          <details className="journey-day group/day">
            <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.5rem] items-baseline gap-x-4 py-6 lg:py-[clamp(1rem,1.27vw,1.5rem)]">
              <Heading className="h5 m-0 transition-colors duration-300 group-hover/day:text-acqua-text">
                {item.question}
              </Heading>
              <span
                aria-hidden
                className="day-toggle relative block size-4 self-center justify-self-end"
              />
            </summary>
            {paragraphs(item).map((text, i, all) => (
              <p
                key={text}
                className={`prose-body measure ${i < all.length - 1 ? 'pb-4' : 'pb-8 lg:pb-[clamp(1.25rem,1.695vw,2rem)]'}`}
              >
                {text}
              </p>
            ))}
          </details>
        </li>
      ))}
    </ul>
  );
}
