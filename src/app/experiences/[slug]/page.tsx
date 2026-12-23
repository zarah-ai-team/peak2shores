import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/components/home/home.css';
import '@/components/experiences/experiences.css';
import '@/components/experiences/hero.css';
import '@/components/experiences/way.css';
import '@/components/experiences/kit/kit.css';
import { WayHero } from '@/components/experiences/kit/WayHero';
import { WayLegacy } from '@/components/experiences/kit/WayLegacy';
import { WaySections } from '@/components/experiences/kit/WaySections';
import { pageMetadata } from '@/lib/content';
import { isKitPage, wayBySlug, wayPages } from '@/lib/data/ways';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
/* A page that lists journeys (the small group page, a way's signature
   journeys) is rebuilt hourly with them. */
export const revalidate = 3600;

export function generateStaticParams() {
  return wayPages.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const way = wayBySlug((await params).slug);
  if (!way) return { title: 'Page not found', robots: { index: false, follow: true } };
  return pageMetadata({
    title: way.meta?.title ?? way.title,
    description: way.meta?.description ?? way.hero.subtitle ?? way.line,
    path: `/experiences/${way.slug}`,
  });
}

/**
 * One way to travel, in the Experiences page's language: a full-bleed
 * photograph with the way's name, then the page's own sections, and the
 * site's footer.
 *
 * The template holds no wording and no order of its own. A page built from
 * the kit (src/lib/data/ways/<slug>.ts with `sections`: Private Travel
 * first, after the client's review of 9 Dec 2026) lists its sections in
 * data, each drawn by the component of its kind (components/experiences/kit).
 * A page still in the first template's shape is drawn as it was (WayLegacy).
 */
export default async function WayPage({ params }: Params) {
  const way = wayBySlug((await params).slug);
  if (!way) notFound();

  return (
    // `data-request-way`: a button to the private travel form on this page
    // opens the request pop-up with this way to travel already named (the
    // client's list of 21 December 2026, B1; components/request/RequestHost).
    // The Private Travel page is the private journey itself.
    <div className="hc xp wy" data-request-way={way.slug === 'private' ? undefined : way.title}>
      <WayHero way={way} />
      {isKitPage(way) ? <WaySections way={way} /> : <WayLegacy way={way} />}
    </div>
  );
}
