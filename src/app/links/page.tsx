import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import { CountryLine } from '@/components/journeys/CountryLine';
import { Frame } from '@/components/ui/Frame';
import { Arrow } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/Editorial';
import { StatusTag } from '@/components/ui/StatusTag';
import { journeyBookingTag } from '@/components/pages/journeyStatus';
import {
  getFeaturedJourneys,
  getJourneySummaries,
  getSiteSettings,
  pageMetadata,
} from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { placesLabel } from '@/lib/destinationGroups';

export const revalidate = 3600;

/**
 * The Instagram profile link, on our own site instead of Linktree — so the
 * visit, and where it came from, stays with us.
 *
 * As the bio link it carries the tags of docs/integrations/instagram-links.md
 * (`utm_medium=bio`, the season as `utm_campaign`), so inquiries are credited to
 * Instagram; copy the whole link from there:
 *   /links?utm_source=instagram&utm_medium=bio&utm_campaign=winter-2026
 *
 * Kept out of search: it duplicates pages that rank on their own.
 */
export const metadata = pageMetadata({
  title: 'Links',
  description: 'Peaks2Shores journeys, the journal and how to plan a trip — from Instagram.',
  path: '/links',
  noindex: true,
});

export default async function LinksPage() {
  const [journeys, featured, site] = await Promise.all([
    getJourneySummaries(),
    getFeaturedJourneys(),
    getSiteSettings(),
  ]);
  const lead = featured[0] ?? journeys[0];

  const links = [
    ...journeys.map((journey) => ({
      href: `/journeys/${journey.slug}`,
      title: journey.title,
      meta: [placesLabel(journey.country), `${journey.days} days`, journey.departure],
      tag: journeyBookingTag(journey.status, journey.availability),
    })),
    { href: '/plan', title: 'Plan your journey', meta: ['Inquire, or design a private trip'] },
    { href: '/journeys', title: 'All journeys', meta: ['Small groups, personally curated'] },
    { href: '/journal', title: 'The journal', meta: ['Marc’s travel books and letters'] },
    { href: '/our-story', title: 'Our story', meta: [site.founder.name] },
  ];

  return (
    <section className="container-site pb-section-sm pt-block">
      {/* No logo of its own: the site header above already carries it, and
          links home (owner's decision of 19 Nov 2026). */}
      <div className="mx-auto w-full max-w-[32.5rem]">
        <SectionLabel as="p" className="m-0 mb-4">
          From Instagram
        </SectionLabel>
        {/* On a phone held upright, one sentence to a line, set a step
            smaller so the longest fits the column whole (at 320px too) rather
            than leave single words on lines of their own. */}
        <h1 className="page-title mb-4 max-[560px]:text-[clamp(1.5rem,7.6vw,2.125rem)]">
          <span className="max-[560px]:block">Iconic places.</span>{' '}
          <span className="max-[560px]:block">Extraordinary experiences.</span>{' '}
          <span className="max-[560px]:block">Lifelong connections.</span>
        </h1>
        <p className="prose-body mb-block">
          Small luxury group journeys for an intimate circle of travelers, personally curated by{' '}
          {site.founder.name}.
        </p>

        {lead && (
          <Link href={`/journeys/${lead.slug}`} className="group mb-block block">
            {/* A landscape photograph in an upright frame is drawn about 1.9
                times the frame's width, and `sizes` asks for that; a phone
                with three dots to a pixel takes the file for two, a third of
                the weight and as sharp to the eye. On a phone held sideways the upright frame would fill two screens, so
                there it is cropped 2:1 and drawn at the frame's width. */}
            <Frame
              media={lead.promoMedia ?? lead.cardMedia}
              ratio="4/5"
              hover
              priority
              sizes="(orientation: landscape) and (max-height: 500px) 520px, (min-width: 560px) 975px, (min-resolution: 2.5dppx) 100vw, 170vw"
              className="mb-5 [@media(orientation:landscape)_and_(max-height:500px)]:!aspect-[2/1]"
            />
            {/* The journey's countries as its page's hero sets them out, a
                round bullet between them ("South Africa ● Zimbabwe ●
                Botswana ● Zambia"), then its days and its departure. */}
            <span className="kicker-sm mb-2 block">
              <Facts
                facts={[
                  <CountryLine key="c" country={lead.country} caps />,
                  `${lead.days} days`,
                  lead.departure,
                ]}
              />
            </span>
            <span className="h4 block transition-colors duration-300 group-hover:text-brand">
              {lead.title}
            </span>
            {/* The journey's tagline, the line its card, the homepage slider
                and the other journeys' partner sections show under its name
                (one title and one tagline everywhere, Marc's review of Dec
                2026); its route line ("From Cape Town to Victoria Falls") is
                not a tagline. */}
            <span className="lead mt-1 block">{flipbook[lead.slug]?.tagline ?? lead.lead}</span>
            {(() => {
              const tag = journeyBookingTag(lead.status, lead.availability);
              return (
                <span className="mt-3 flex">
                  <StatusTag status={tag.status} limited={tag.limited} />
                </span>
              );
            })()}
          </Link>
        )}

        <ul className="m-0 list-none border-t border-line p-0">
          {links.map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                className="group flex min-h-16 items-center justify-between gap-6 py-4"
              >
                <span className="min-w-0">
                  <span className="h5 block transition-colors duration-300 group-hover:text-brand">
                    {link.title}
                  </span>
                  <span className="kicker-sm mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Facts facts={link.meta} />
                  </span>
                  {/* A journey's booking status, as the Journeys page's cards
                      show it, on a line of its own under the facts, so it
                      stands in the same place on every row. */}
                  {'tag' in link && (
                    <span className="mt-2 flex">
                      <StatusTag status={link.tag.status} limited={link.tag.limited} />
                    </span>
                  )}
                </span>
                <Arrow className="shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * A caps line of facts, "Switzerland & Italy · 13 days · 2027". A line breaks
 * between facts, not inside one (but a fact too long for a line of its own,
 * where it wraps between its countries), and a fact that begins a line drops
 * its dot: the dot sits in the fact's own left padding, and the facts start
 * that much to the left inside a clipping box. A single fact is plain words,
 * balanced when they wrap so no word is left alone.
 */
function Facts({ facts }: { facts: ReactNode[] }) {
  if (facts.length < 2) return <span className="text-balance">{facts[0]}</span>;
  return (
    <span className="block min-w-0 overflow-hidden">
      {/* 1em is the room " · " took in the caps (a space either side of the
          dot, each with the letter-spacing), so the line spacing is unchanged. */}
      <span className="-ml-[1em] flex flex-wrap">
        {facts.map((fact, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="relative pl-[1em] text-balance">
              <span aria-hidden className="absolute left-0 top-0 w-[1em] text-center">
                ·
              </span>
              {fact}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
