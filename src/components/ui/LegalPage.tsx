import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/Editorial';
import { PrintButton } from '@/components/ui/PrintButton';
import { LEGAL, type LegalDocument, type LegalKey } from '@/lib/data/legal';
import type { LegalBlock, LegalText } from '@/lib/data/legal-texts/types';
import { enterAt } from '@/lib/motion';
import { site } from '@/lib/site';
import './legal-page.css';

/** The pages in this layout: the policies and the terms. The credits have their own. */
type Page = Exclude<LegalKey, 'credits'>;
const pages: Page[] = ['privacy', 'cookies', 'terms', 'bookingTerms'];

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** What a text can name, and where each name leads. */
const links = new Map<string, string>([
  ...Object.values(LEGAL).map(({ title, href }) => [title, href] as const),
  [site.email, `mailto:${site.email}`],
  [`www.${new URL(site.url).host}`, site.url],
]);
const names = new RegExp(
  `(${[...links.keys()].map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
);

/** A text with those names as links, but for the name of the page it stands on (`own`). */
const linked = (text: string, own: string): ReactNode =>
  text.split(names).map((part, i) => {
    const href = i % 2 ? links.get(part) : undefined;
    if (!href || href === own) return part;
    const Tag = href.startsWith('/') ? Link : 'a';
    return (
      <Tag key={i} href={href} className="prose-link">
        {part}
      </Tag>
    );
  });

/** One piece of a section: a paragraph, a list, names with their meanings, or an address. */
function Block({ block, own }: { block: LegalBlock; own: string }) {
  if (typeof block === 'string') return <p className="prose-body">{linked(block, own)}</p>;
  if ('list' in block) {
    return (
      <ul className="lgl-list prose-body">
        {block.list.map((point) => (
          <li key={point}>{linked(point, own)}</li>
        ))}
      </ul>
    );
  }
  if ('meanings' in block) {
    return (
      <dl className="lgl-means prose-body">
        {block.meanings.map(({ name, meaning }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{linked(meaning, own)}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <address className="lgl-address prose-body">
      {block.address.map((line) => (
        <span key={line}>{linked(line, own)}</span>
      ))}
    </address>
  );
}

/**
 * The shared shell for the legal pages: the title, its introduction, the date,
 * a contents list (sticky beside the text from 1024px, a folded "Contents"
 * above it below that) and numbered sections in reading measure; then the
 * other documents. The name, the address and the effective date come from
 * lib/data/legal, and a text that names another of the site's legal pages
 * links to it. "Print or save as PDF" prints the words alone (legal-page.css).
 */
export function LegalPage({
  page,
  intro,
  sections,
  updated,
  children,
}: LegalText & {
  page: Page;
  /** For a page without an effective date: when its wording last changed, "October 2026". */
  updated?: string;
  /** What follows the sections, in the text's column. */
  children?: ReactNode;
}) {
  const doc: LegalDocument = LEGAL[page];
  const items = sections.map((s, i) => ({ ...s, id: slug(s.heading) || `section-${i + 1}` }));
  /** The document gives its address itself, in its last section. */
  const hasContact = sections.some((s) =>
    s.body.some((block) => typeof block === 'object' && 'address' in block),
  );

  /** The numbered contents, one 44px row per section; `rule` draws the rows' hairlines. */
  const contents = (className: string, rule: string) => (
    <ol
      className={`lgl-toc m-0 list-none p-0 ${className}`}
      data-long={items.length > 12 ? '' : undefined}
    >
      {items.map((s, i) => (
        <li key={s.id} className={`${rule} border-line`}>
          <a
            href={`#${s.id}`}
            className="kicker-sm flex min-h-11 items-center py-2 text-body transition-colors duration-300 hover:text-brand"
          >
            {/* The number stands on the first line of a title that takes two.
                `min-w-0`: with doubled text on a small phone a long word breaks
                rather than widen the page. */}
            <span className="flex min-w-0 items-baseline gap-3">
              <span className="w-5 shrink-0 text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">{s.heading}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <section className="lgl container-site py-section-sm">
      <SectionLabel as="p" className="enter m-0 mb-6" style={enterAt(0)}>
        <span className="lgl-screen">Legal</span>
        <span className="lgl-paper">{site.legalName}</span>
      </SectionLabel>
      <div className="grid-site" data-no-settle>
        <h1 className="page-title enter col-span-full m-0" style={enterAt(0.1)}>
          {doc.title}
        </h1>

        {/* Read before the date and the contents; from 1024px it stands beside
            them, at the head of the text. */}
        <div
          className="lgl-intro measure enter col-span-full lg:col-span-7 lg:col-start-5"
          style={enterAt(0.24)}
        >
          {intro.map((paragraph) => (
            <p key={paragraph} className="prose-body">
              {linked(paragraph, doc.href)}
            </p>
          ))}
        </div>

        {/* The date stands outside the "On this page" landmark, which holds the
            contents alone. From 1024px the list stands open in its sticky
            column; narrower, it is folded under "Contents" (owner's decision
            of 19 Nov 2026), one tap from any section. */}
        <div className="lgl-side measure col-span-full lg:col-span-3 lg:max-w-none">
          <p className="lgl-date kicker-sm m-0">
            {doc.effective ? (
              <>
                Effective date: <time dateTime={doc.version}>{doc.effective}</time>
              </>
            ) : (
              <>Last updated {updated}</>
            )}
          </p>
          <PrintButton />
          <nav aria-label="On this page" className="lgl-screen">
            <details className="journey-day border-y border-line lg:hidden">
              {/* `data-fab-clear`: "Connect with our team" steps aside for the plus sign. */}
              <summary
                className="kicker-sm flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-body"
                data-fab-clear
              >
                Contents
                <span aria-hidden className="day-toggle relative block size-3 shrink-0" />
              </summary>
              {contents('', 'border-t')}
            </details>
            {contents('hidden border-t border-line lg:block', 'border-b')}
          </nav>
        </div>

        <div className="lgl-text measure col-span-full lg:col-span-7 lg:col-start-5">
          {/* Plain blocks: what stands directly in a <section> fades in as the
              page is scrolled (globals.css), and these words are for reading. */}
          {items.map((section, i) => (
            <div key={section.id} id={section.id} className="lgl-part border-t border-line py-9">
              <h2 className="h5 mb-4 flex gap-3">
                <span className="text-muted">{i + 1}.</span>{' '}
                <span className="min-w-0">{section.heading}</span>
              </h2>
              {section.body.map((block, n) => (
                <Block key={n} block={block} own={doc.href} />
              ))}
            </div>
          ))}
          {children}
          {!hasContact && (
            <p className="prose-body-sm m-0 border-t border-line py-9">
              Questions about this page: {linked(site.email, doc.href)}.
            </p>
          )}
          <nav aria-labelledby="related-documents" className="lgl-screen border-t border-line pt-9">
            <h2 id="related-documents" className="h5 mb-4">
              Related documents
            </h2>
            <ul className="m-0 list-none border-t border-line p-0">
              {pages
                .filter((other) => other !== page)
                .map((other) => (
                  <li key={other} className="border-b border-line">
                    <Link
                      href={LEGAL[other].href}
                      className="prose-body flex min-h-11 items-center justify-between gap-4 py-2 hover:text-brand"
                    >
                      {LEGAL[other].title}
                      <Arrow className="shrink-0" />
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
