import type { Metadata } from 'next';
import '@/components/journeys/journey.css';
import { notFound } from 'next/navigation';
import { Itinerary } from '@/components/journeys/Itinerary';
import { JourneyMap } from '@/components/journeys/JourneyMap';
import { JyItinerary } from '@/components/journeys/JourneyItinerary';
import { JourneyTabs, type JourneyTab } from '@/components/journeys/JourneyTabs';
import { JourneyFormsProvider } from '@/components/journeys/forms/JourneyForms';
import {
  FromMarc,
  Gallery,
  Guests,
  InPreparation,
  OnPacing,
  Overview,
  Stays,
  WhyThisJourney,
} from '@/components/journeys/JourneySections';
import {
  departureOptions,
  JyDates,
  JyExtension,
  JyExtensionRow,
  JyHero,
  JyIntro,
} from '@/components/journeys/JourneyEditorial';
import { JySignature } from '@/components/journeys/JourneySignature';
import { JyAddOn, JyAddOnRow } from '@/components/journeys/JourneyAddOn';
import { COMBINATIONS_TAB, JyCombinations } from '@/components/journeys/JourneyCombinations';
import { JyDifference } from '@/components/journeys/JourneyDifference';
import { JyLink } from '@/components/journeys/JourneyLink';
import { JyInvite } from '@/components/journeys/JourneyInvite';
import { preloadJourneyFonts } from './fontPreloads';
import { JyEssentials } from '@/components/journeys/JourneyEssentials';
import { MoreToDiscover } from '@/components/journeys/MoreToDiscover';
import { Stays as HotelStays } from '@/components/journeys/Stays';
import {
  getJourneyBySlug,
  getJourneys,
  getMedia,
  getSiteSettings,
  jsonLd,
  pageMetadata,
  type Journey,
} from '@/lib/content';
import { availability, limitedAvailability } from '@/lib/availability';
import { ratesOf } from '@/lib/data/journeyRates';
import { fromPriceLabel } from '@/lib/journeyPrice';
import { journeyAvailabilityOf } from '@/lib/journeys';

type Params = { params: Promise<{ slug: string }> };

/*
 * Rebuilt hourly. Every journey's address is built ahead, scheduled ones
 * included, and no other (dynamicParams false): an address that names no
 * journey answers at once with the site's own 404 page, rendered in full on
 * the server like /nope, with its header and its words, instead of an empty
 * page drawn only once the JavaScript has run. A scheduled journey's page is
 * built as a 404 (getJourneyBySlug returns null until its publishAt); the
 * hourly rebuild shows it within the hour of its release, as before. A
 * journey added after the build needs a new build to have a page.
 */
export const revalidate = 3600;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getJourneys({ includeDrafts: true })).map((j) => ({ slug: j.slug }));
}

function describe(journey: Journey) {
  return (
    journey.seo?.description ??
    `${journey.lead} ${journey.days} days, ${journey.region}, ${journey.departureWindow}, for no more than 18 guests.`
  );
}

/* A journey address that leads nowhere shows the 404 page: it takes that
   page's title and stays out of search, as not-found.tsx does, rather than
   falling back to the homepage's title. */
const notFoundMetadata: Metadata = {
  title: 'Something went off course',
  robots: { index: false, follow: false },
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const journey = await getJourneyBySlug(slug);
  if (!journey) return notFoundMetadata;

  const base = pageMetadata({
    title: journey.seo?.title ?? journey.title,
    description: describe(journey),
    path: `/journeys/${journey.slug}`,
  });
  // Shared in a message or on social, the journey shows its own photograph.
  const hero = getMedia(journey.detail?.heroMedia ?? journey.heroMedia ?? journey.listMedia);
  if (!hero.src) return base;
  const images = [{ url: hero.src, alt: hero.alt ?? journey.title }];
  return {
    ...base,
    openGraph: { ...base.openGraph, images },
    twitter: { ...base.twitter, images },
  };
}

export default async function JourneyPage({ params }: Params) {
  const { slug } = await params;
  const journey = await getJourneyBySlug(slug);
  if (!journey) notFound();
  // The opening words' fonts, fetched first on a journey page (fontPreloads.ts).
  preloadJourneyFonts();

  const site = await getSiteSettings();

  const url = `${site.url}/journeys/${journey.slug}`;
  /* Where it stands for booking: the best of its departures (Marc's review of
     23 November 2026), for its header, its menu bar's button, its inquiry
     pop-up and its structured data. */
  const status = journeyAvailabilityOf(journey);
  const days = journey.detail?.days ?? journey.itinerary ?? [];
  const heroMedia = getMedia(journey.detail?.heroMedia ?? journey.heroMedia ?? journey.listMedia);
  const price = journey.priceFrom?.replace(/[$,]/g, '');
  /* Itinerary steps for structured data: the day by day, or the flyer's stays. */
  const steps = days.length
    ? days.map((day) => ({ position: day.n, name: day.title, description: day.body }))
    : (journey.flyer?.parts.flatMap((p) => p.stays) ?? []).map((stay, i) => ({
        position: i + 1,
        name: stay.place,
        description: `${stay.tagline} ${stay.doing.join(' ')}`,
      }));

  const trip = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    url,
    name: journey.title,
    description: journey.blurb,
    ...(heroMedia.src ? { image: `${site.url}${heroMedia.src}` } : {}),
    ...(journey.who.length ? { touristType: journey.who } : {}),
    ...(journey.departureISO ? { temporalCoverage: journey.departureISO } : {}),
    provider: { '@id': `${site.url}/#organization` },
    ...(steps.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: steps.length,
            itemListElement: steps.map((step) => ({
              '@type': 'ListItem',
              position: step.position,
              item: {
                '@type': 'TouristAttraction',
                name: step.name,
                description: step.description,
              },
            })),
          },
        }
      : {}),
    // No offer until Marc sets a rate: a priceless Offer is invalid markup.
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            url,
            priceCurrency: 'USD',
            price,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: Number(price),
              priceCurrency: 'USD',
              unitText: 'per person',
            },
            availability:
              journey.status === 'past'
                ? 'https://schema.org/Discontinued'
                : status.status === 'sold-out'
                  ? 'https://schema.org/SoldOut'
                  : 'https://schema.org/LimitedAvailability',
            ...(journey.departureISO ? { validThrough: journey.departureISO } : {}),
          },
        }
      : {}),
  };

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Journeys', item: `${site.url}/journeys` },
      { '@type': 'ListItem', position: 3, name: journey.title, item: url },
    ],
  };

  const detail = journey.detail;
  const flyer = journey.flyer;

  /* The A&K menu: Overview │ Itinerary │ (extension) │ (the journey's own
     extension) │ Stays │ (The Difference) │ (Combinations) │ Dates & Rates │
     Essential information. A tab whose section has nothing to show yet is
     left out rather than linking nowhere. The bar's booking block carries the
     journey's days, group size and from-price, and the button its status
     names, "Request your place" while booking now (Ishika's notes of 9
     November 2026, item 17a; Marc's review of 23 November 2026). */
  const hasStays = flyer
    ? flyer.hotels.length > 0
    : !!detail || !!journey.itinerary?.some((d) => d.stay && d.stay !== '—');
  const allTabs: JourneyTab[] = [
    { id: 'overview', label: 'Overview' },
    ...(days.length || flyer ? [{ id: 'itinerary', label: 'Itinerary' }] : []),
    ...(flyer?.extension ? [{ id: 'extension', label: flyer.extension.tab }] : []),
    ...(flyer?.addOn ? [{ id: flyer.addOn.id, label: flyer.addOn.tab }] : []),
    ...(hasStays ? [{ id: 'stays', label: 'Stays' }] : []),
    ...(flyer?.difference?.items.length
      ? [{ id: 'difference', label: flyer.difference.tab ?? 'The Difference' }]
      : []),
    ...(flyer?.combinations
      ? [{ id: 'combinations', label: flyer.combinations.tab ?? COMBINATIONS_TAB }]
      : []),
    { id: 'dates', label: 'Dates & Prices' },
    ...(ratesOf(journey.slug) ? [{ id: 'information', label: 'Additional information' }] : []),
    { id: 'essentials', label: 'Essential information' },
  ];
  /* A menu of more than eight (La Dolce Vita in Southern Italy has nine)
     takes the short names, so every tab fits beside the booking block on a
     laptop. */
  const SHORT: Record<string, string> = {
    'Additional information': 'Information',
    'Essential information': 'Essentials',
    'The Difference': 'Difference',
    'Rome extension': 'Rome',
  };
  const tabs =
    allTabs.length > 8 ? allTabs.map((t) => ({ ...t, label: SHORT[t.label] ?? t.label })) : allTabs;
  // A journey that has run offers no booking: its button leads to the others.
  const past = journey.status === 'past';
  const bookable = !past && status.status !== 'sold-out';
  const glance = {
    days: `${journey.days} days`,
    group: site.groupSize,
    price: fromPriceLabel(journey),
    status: past ? ('sold-out' as const) : status.status,
  };
  const departures = departureOptions(journey);

  /* The page in the order of Ishika's notes of 9 November 2026: hero, menu,
     overview, itinerary, extension (if any), stays, dates and rates,
     essential information, more to discover, footer. A journey written from
     Marc's PDFs of 28 November 2026 may add its signature experiences after
     the overview, its own extension after the itinerary (`addOn`), and "The
     Peaks2Shores Difference" and the ways to combine it after its stays,
     before the dates. The provider holds the
     page's pop-up forms: the inquiry (titled with the status's call to
     action, as the menu bar's button that opens it), and the group and
     private booking requests, each already knowing the journey. A journey written before the
     flyers (`detail` or a working day by day) keeps its own sections up to
     its stays; guests' words, where a journey has them, follow the stays. */
  return (
    <JourneyFormsProvider
      journey={{
        slug: journey.slug,
        title: journey.title,
        departures: departures.length ? departures : undefined,
        // Once sold out the button leads elsewhere and the pop-up keeps its own title.
        cta: bookable ? availability[status.status].cta : undefined,
        // What the status means (Booking Now: confirmed once 10 guests have
        // booked; Marc's review of 23 November 2026, para 73), at the top of
        // the pop-up the bar's button opens.
        statusNote: bookable
          ? `${availability[status.status].wording}${status.limited ? ` ${limitedAvailability.wording}` : ''}`
          : undefined,
        // Its add-ons, ticked in any of its forms and sent with it.
        addOns: flyer?.addOns?.length ? flyer.addOns : undefined,
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(trip) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs) }}
      />

      <JyHero journey={journey} />
      <JourneyTabs tabs={tabs} glance={glance} />

      {flyer ? (
        <>
          <JyIntro journey={journey} flyer={flyer} />
          {flyer.signature && <JySignature signature={flyer.signature} />}
          <JyItinerary
            journey={journey}
            flyer={flyer}
            before={flyer.extension?.before && <JyExtensionRow flyer={flyer} />}
            after={
              <>
                {!flyer.extension?.before && <JyExtensionRow flyer={flyer} />}
                {flyer.addOn && <JyAddOnRow addOn={flyer.addOn} />}
              </>
            }
          />
          <JyExtension flyer={flyer} slug={journey.slug} />
          {flyer.addOn && <JyAddOn addOn={flyer.addOn} />}
          {flyer.invite && <JyInvite invite={flyer.invite} />}
          {/* The journey's own hotel note, where it has one, in place of the shared one. */}
          <HotelStays journey={journey} note={flyer.hotelsNote} />
          {flyer.difference && <JyDifference difference={flyer.difference} />}
          {flyer.combinations && (
            <JyCombinations combinations={flyer.combinations} current={journey.title} />
          )}
          {/* The paired journey, for one without an extension banner of its own. */}
          {flyer.link && !flyer.extension && <JyLink link={flyer.link} />}
        </>
      ) : (
        <div id="overview">
          {detail ? (
            <>
              <Overview detail={detail} />
              <WhyThisJourney detail={detail} />
              <JourneyMap journey={journey} />
              <OnPacing detail={detail} />
              <FromMarc detail={detail} />
              <Gallery journey={journey} detail={detail} />
            </>
          ) : (
            <>
              <InPreparation journey={journey} />
              <JourneyMap journey={journey} />
            </>
          )}
        </div>
      )}

      {flyer ? null : detail ? (
        <Itinerary days={detail.days} headline={detail.itineraryHeadline} />
      ) : (
        journey.itinerary &&
        journey.itinerary.length > 0 && (
          <Itinerary
            variant="compact"
            kicker="Itinerary · working plan"
            days={journey.itinerary}
            headline={journey.itineraryHeadline ?? 'Day by day.'}
          />
        )
      )}
      {!flyer && <Stays journey={journey} />}
      {detail && detail.quotes.length > 0 && <Guests detail={detail} />}
      <JyDates journey={journey} />
      <JyEssentials />
      <MoreToDiscover current={journey} />
    </JourneyFormsProvider>
  );
}
