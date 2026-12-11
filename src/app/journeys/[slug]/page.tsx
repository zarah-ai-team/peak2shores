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
import { departureRuns } from '@/components/journeys/JyDates';
import { JySignature } from '@/components/journeys/JourneySignature';
import { JyAddOn, JyAddOnRow } from '@/components/journeys/JourneyAddOn';
import { COMBINATIONS_TAB, JyCombinations } from '@/components/journeys/JourneyCombinations';
import { JyDifference } from '@/components/journeys/JourneyDifference';
import { JyLink, PAIRED_ID } from '@/components/journeys/JourneyLink';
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
import { availability, groupSizeLabel } from '@/lib/availability';
import { ratesOf } from '@/lib/data/journeyRates';
import { DIFFERENCE_TAB, differencePoints } from '@/lib/journeyDifference';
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
    `${journey.lead} ${journey.days} days, ${journey.region}, ${journey.departureWindow}, for ${groupSizeLabel}.`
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
  /** A price as a figure, "14950", from '$14,950', '14,950' or 'USD 14,950'; none if it is no figure. */
  const figureOf = (written?: string) => {
    const figure = written
      ?.trim()
      .replace(/^(?:USD|US\$|\$)\s*/i, '')
      .replace(/,/g, '');
    return figure && Number.isFinite(Number(figure)) ? figure : undefined;
  };
  const price = figureOf(journey.priceFrom);
  /** A price per person, as an Offer states it: "14950", in US dollars. */
  const perPerson = (amount: string) => ({
    priceCurrency: 'USD',
    price: amount,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: Number(amount),
      priceCurrency: 'USD',
      unitText: 'per person',
    },
  });
  /* Every departure still to come, as the Dates & Prices table lists it
     (none once the journey has run), each an Offer of the trip on its own
     dates: the trip offered (`itemOffered`) leaves and returns on them
     (`departureTime`, `arrivalTime`, the properties schema.org gives a Trip
     for its dates), with the departure's status and, once Marc sets it, its
     price. An Offer needs no price in schema.org; the search engines' product
     results, which ask for one, do not read a TouristTrip. A journey without
     a published date has an Offer only once it has a from-price, as before. */
  const runs = journey.status === 'past' ? [] : departureRuns(journey);
  const offers = runs.length
    ? runs.map((d) => {
        const amount = figureOf(d.price);
        return {
          '@type': 'Offer',
          url: `${url}#dates`,
          availability:
            d.status === 'sold-out' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
          ...(amount ? perPerson(amount) : {}),
          offeredBy: { '@id': `${site.url}/#organization` },
          itemOffered: {
            '@type': 'TouristTrip',
            name: `${journey.title}, ${d.dates}`,
            departureTime: d.start,
            arrivalTime: d.end,
          },
        };
      })
    : price
      ? [
          {
            '@type': 'Offer',
            url,
            ...perPerson(price),
            availability:
              journey.status === 'past'
                ? 'https://schema.org/Discontinued'
                : status.status === 'sold-out'
                  ? 'https://schema.org/SoldOut'
                  : 'https://schema.org/InStock',
            ...(journey.departureISO ? { validThrough: journey.departureISO } : {}),
          },
        ]
      : [];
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
    ...(offers.length ? { offers: offers.length === 1 ? offers[0] : offers } : {}),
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
     extension) │ (the paired journey, where its box is given a name) │ Stays │
     (The Difference) │ (Combinations) │ Dates & Prices │ (Additional
     information) │ Essential information: a tab for each section the page
     has, in the page's order. A tab whose section has nothing to show yet is
     left out rather than linking nowhere. The bar's booking block carries the
     journey's days, group size and from-price, and the button its status
     names, "Request your place" while booking now (Ishika's notes of 9
     November 2026, item 17a; Marc's review of 23 November 2026). */
  const hasStays = flyer
    ? flyer.hotels.length > 0
    : !!detail || !!journey.itinerary?.some((d) => d.stay && d.stay !== '—');
  /* The paired journey's box shows only while that journey is published. It
     stands where its journey places it (`link.after`): after the itinerary
     with the other partner sections unless it says otherwise, after the
     stays on The Soul of Sicily (his review, 2.7 and 2.8, and the live
     site), after the ways to combine the journeys on La Dolce Vita in
     Southern Italy (the live site's place); its menu entry goes with it. */
  const paired = flyer?.link && !flyer.extension ? await getJourneyBySlug(flyer.link.slug) : null;
  const linkAfter = flyer?.link?.after ?? 'itinerary';
  const pairedTab = (after: typeof linkAfter): JourneyTab[] =>
    paired && flyer?.link?.tab && linkAfter === after
      ? [{ id: PAIRED_ID, label: flyer.link.tab }]
      : [];
  const allTabs: JourneyTab[] = [
    { id: 'overview', label: 'Overview' },
    ...(days.length || flyer ? [{ id: 'itinerary', label: 'Itinerary' }] : []),
    ...(flyer?.extension ? [{ id: 'extension', label: flyer.extension.tab }] : []),
    ...(flyer?.addOn ? [{ id: flyer.addOn.id, label: flyer.addOn.tab }] : []),
    ...pairedTab('itinerary'),
    ...(hasStays ? [{ id: 'stays', label: 'Stays' }] : []),
    ...pairedTab('stays'),
    ...(flyer?.difference && differencePoints(flyer.difference).length
      ? [{ id: 'difference', label: flyer.difference.tab ?? DIFFERENCE_TAB }]
      : []),
    ...(flyer?.combinations
      ? [{ id: 'combinations', label: flyer.combinations.tab ?? COMBINATIONS_TAB }]
      : []),
    ...pairedTab('combinations'),
    { id: 'dates', label: 'Dates & Prices' },
    ...(ratesOf(journey.slug) ? [{ id: 'information', label: 'Additional information' }] : []),
    { id: 'essentials', label: 'Essential information' },
  ];
  /* A menu of seven or more takes the short names, so every tab fits beside
     the booking block on a laptop (1280px): with The Difference on every
     journey that is each of them, seven at the least, eight with a partner
     section and nine on La Dolce Vita in Southern Italy, so the menu reads
     the same from journey to journey. From eight the tabs also sit closer
     (JourneyTabs, `data-many`). */
  const SHORT: Record<string, string> = {
    'Additional information': 'Information',
    'Essential information': 'Essentials',
    'The Difference': 'Difference',
    'Rome extension': 'Rome',
  };
  const tabs =
    allTabs.length > 6 ? allTabs.map((t) => ({ ...t, label: SHORT[t.label] ?? t.label })) : allTabs;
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
  const pairedBox = flyer?.link && !flyer.extension ? <JyLink link={flyer.link} /> : null;

  /* The page in the order of the client's review of December 2026: hero,
     menu, overview, signature experiences, itinerary, the sections that
     present a partner journey or an extension (the extension banner, the
     journey's own extension `addOn`, the paired journey's box `link` unless
     its journey places it later, the invitation), stays, The Peaks2Shores
     Difference, the ways to combine it, dates and prices, additional
     information, essential information, more journeys to discover, footer.
     The provider holds the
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
        statusNote: bookable ? availability[status.status].wording : undefined,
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
          <JyExtension journey={journey} />
          {flyer.addOn && <JyAddOn addOn={flyer.addOn} />}
          {/* The paired journey, for one without an extension banner of its own,
              where its journey places it (`link.after`, above). */}
          {linkAfter === 'itinerary' && pairedBox}
          {flyer.invite && <JyInvite invite={flyer.invite} />}
          {/* The journey's own accommodation disclaimer, where it has one, in place of the shared one. */}
          <HotelStays journey={journey} note={flyer.hotelsNote} />
          {linkAfter === 'stays' && pairedBox}
          {flyer.difference && (
            <JyDifference difference={flyer.difference} media={journey.cardMedia} />
          )}
          {flyer.combinations && (
            <JyCombinations combinations={flyer.combinations} current={journey.title} />
          )}
          {linkAfter === 'combinations' && pairedBox}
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
