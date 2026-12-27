import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { AvailabilityTag } from '@/components/ui/AvailabilityTag';
import { Tied } from '@/components/ui/Tied';
import { availabilityText } from '@/lib/availability';
import type { Journey } from '@/lib/content';
import { flipbook } from '@/lib/data/flipbook';
import { scheduledDepartures } from '@/lib/data/journeyRates';
import { flyerFileName, flyerLinks } from '@/lib/flyerLinks';
import { fromPriceLabel } from '@/lib/journeyPrice';
import { journeyAvailabilityOf } from '@/lib/journeys';
import type { RouteStop } from '@/lib/journeyTypes';
import { getMedia } from '@/lib/media';
import { site } from '@/lib/site';
import { CountryLine, countryListOf } from './CountryLine';
import { HeroStage, type HeroPlace } from './HeroStage';
import { placePhotos } from './placePhotos';
import './journey-editorial.css';
import './jy-top.css';

/* The hero of a journey’s page (see JourneyEditorial.tsx for the page as a whole). */

const titleOf = (j: { slug: string; title: string }) => flipbook[j.slug]?.title ?? j.title;

/**
 * A date range whose dash stays with the date before it, and each month with
 * its day, so a range too wide for its column (a phone of 360px or less)
 * breaks after its dash, "October 16 –" over "23, 2027", and no line starts
 * with a dash. Only the spaces change: the words are the journey's own.
 */
const tied = (range: string) =>
  range.replace(/([A-Za-z]+) (\d)/g, '$1\u00a0$2').replace(/ ([–—-]) /g, '\u00a0$1 ');

/**
 * The departure with each date range kept whole while the line allows it, so
 * two departures break at "&": "May 22 – 29 &" over "October 16 – 23, 2027",
 * never after the second range's dash. A range too wide for its column on its
 * own still wraps inside itself, after its dash (`tied`; jy-top.css). After a
 * list of dates ("April 11, May 16, September 12") the "&" may leave the last
 * one, so nothing is cut off where a reader's text is much larger. ("&" in
 * place of "or" since Marc's review of 26 December 2026.)
 */
function DepartureWindow({ text }: { text: string }) {
  const ranges = text.split(/\s+&\s+/).map(tied);
  if (ranges.length < 2) return ranges[0];
  return ranges.map((range, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="dw">
        {i < ranges.length - 1 ? `${range}${range.includes('–') ? '\u00a0' : ' '}&` : range}
      </span>
    </Fragment>
  ));
}

/** Does a stay ("Stresa & Lake Maggiore") name a stop on the route ("Stresa")? */
const names = (a: string, b: string) => {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()];
  return x.includes(y) || y.includes(x);
};

/** A place's photograph: under its own name, or under a name it holds ("Greater Kruger & Kapama"). */
const photoOf = (name: string) =>
  placePhotos[name] ??
  Object.entries(placePhotos).find(([k]) => names(k, name) && k.length > 3)?.[1];

/** "3 nights", "1 night". */
const nightsWord = (n: number) => `${n} ${n === 1 ? 'night' : 'nights'}`;

/**
 * What the timeline says under a stop with no night of its own, from where
 * it stands on the route (`route`: the places, shape points left out). A
 * place the route leaves and returns to the same place around (Cape Town,
 * the Cape Peninsula, Cape Town) is a day trip; one at either end of the
 * route is where the journey begins or ends (Johannesburg, for the onward
 * flights home); any other is along the way.
 */
function visitAt(route: readonly RouteStop[], i: number) {
  if (i > 0 && route[i - 1].name === route[i + 1]?.name) return 'Day trip';
  if (i === route.length - 1) return 'Journey ends';
  if (i === 0) return 'Journey begins';
  return 'Along the way';
}

/**
 * The places on the hero's timeline, each with its line ("3 nights", "Day
 * trip") and its photograph. A place with nights (a stay names it) is a main
 * entry, any other a secondary one.
 *
 * Where the client sets the timeline out himself (`flyer.heroTimeline`; his
 * review of 9 December 2026, paragraphs 1134-1139 and 1978), it is his
 * places, in his order and his words. Each stands for one stop of the route
 * (`stop`, else the stop of its own name), which gives its nights, its
 * weight, its photograph and, where he gives no line of his own (`note`),
 * the line worked out for that stop; `photo` gives one where the stop has
 * none. The route itself still draws the map.
 *
 * Otherwise the timeline is worked out from the route: each place on it
 * once, in order. The route's shape points (`via`) are no places: they never
 * appear here. A stop marked `timeline: false` is left off the timeline, and
 * so off the places a visitor can point at (paragraph 1582: the hero's
 * timeline shows "the actual overnight destinations"); it stays on the map,
 * in the itinerary and on the globe. What the others say under their names
 * is still worked out from the whole route, so a place keeps its "Day trip"
 * or "Journey begins" however many stops around it are left off. Where a
 * name repeats, the place stands at its first stop that is not left off.
 *
 * On a phone a timeline of six places or more lists the main entries
 * alone, the overnight stays: the secondary ones are in the page but not
 * shown there (jy-top.css, 1b), so the hero keeps to the first screen.
 * Nothing here changes for it.
 */
function placesOf(j: Journey): HeroPlace[] {
  const stays = j.flyer?.parts.flatMap((p) => p.stays) ?? [];
  const route = (j.route ?? []).filter((s) => !s.via);
  /* The nights of every stay that names a place, added up. */
  const nightsAt = (name: string) =>
    stays.filter((s) => names(s.place, name)).reduce((t, s) => t + (s.nights ?? 0), 0);
  const place = (
    name: string,
    nights: number,
    line: string,
    photo?: { src?: string; alt?: string; pos?: string; posNarrow?: string },
  ): HeroPlace => ({
    name,
    stay: line,
    kind: nights ? 'stay' : 'pass',
    img: photo?.src,
    alt: photo?.alt ?? name,
    pos: photo?.pos,
    posNarrow: photo?.posNarrow,
  });

  const own = j.flyer?.heroTimeline;
  if (own?.length) {
    return own.map((p) => {
      const stop = p.stop ?? p.place;
      const n = nightsAt(stop);
      const i = route.findIndex((s) => s.name === stop);
      if (i < 0 && process.env.NODE_ENV !== 'production')
        console.error(
          `[peaks2shores] heroTimeline: "${stop}" is no stop on the ${j.slug} route; give the entry its \`stop\`.`,
        );
      const photo = p.photo ? getMedia(p.photo) : undefined;
      return place(
        p.place,
        n,
        p.note ?? (n ? nightsWord(n) : i >= 0 ? visitAt(route, i) : 'Along the way'),
        photo?.src ? photo : (photoOf(stop) ?? photoOf(p.place)),
      );
    });
  }

  const seen = new Set<string>();
  return route.flatMap((stop, i) => {
    if (stop.timeline === false || seen.has(stop.name)) return [];
    seen.add(stop.name);
    const n = nightsAt(stop.name);
    return [place(stop.name, n, n ? nightsWord(n) : visitAt(route, i), photoOf(stop.name))];
  });
}

/**
 * "Download the flyer", at the foot of the hero (the user's request of 26
 * December 2026): the PDF comes down at once, under the journey's own name.
 */
function FlyerButton({ href, title }: { href: string; title: string }) {
  return (
    <a className="btn jy-fly" href={href} download={flyerFileName(title)}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M12 4v11.5M6.75 10.5 12 15.75l5.25-5.25M5 20h14" />
      </svg>
      <span>
        Download the flyer<span className="sr-only"> for {title}</span>
      </span>
      <small>PDF</small>
    </a>
  );
}

/** The longest line a timeline worked out from the route says under a place. */
const LONGEST_WORKED_OUT_LINE = 'Journey begins'.length;

/* -- 1. Hero ----------------------------------------------------------------- */

export function JyHero({ journey }: { journey: Journey }) {
  const media = getMedia(journey.detail?.heroMedia ?? journey.heroMedia ?? journey.listMedia);
  /* A timeline with a line longer than any the route works out (the client's
     "Along the way to Venice") is `data-long`: its places take more room
     (jy-top.css). */
  const places = placesOf(journey);
  const long = places.some((p) => p.stay.length > LONGEST_WORKED_OUT_LINE);

  // The status: the best of the journey's departures, as on its card; a
  // journey that has run keeps its page, marked as departed.
  const status = journeyAvailabilityOf(journey);
  const past = journey.status === 'past';
  // A journey whose flyer is not in place yet has no button for it.
  const flyer = flyerLinks[journey.slug];
  /* Length in days alone, no nights; the countries with a round bullet
     between them, as in the label above (the client's review of 9 December
     2026). The labels follow their facts, as the overview's figures do:
     "Departures" where the dates table lists more than one departure (those
     still to come, scheduledDepartures), "Country" for a journey in one
     (paragraphs 1128, 1965 and 1971). */
  const departures = scheduledDepartures(journey.slug, journey.departures).length;
  const countries = countryListOf(journey.country).length;
  const facts: { k: string; v: ReactNode; live?: boolean }[] = [
    { k: 'Length', v: `${journey.days} ${journey.days === 1 ? 'day' : 'days'}` },
    {
      k: departures > 1 ? 'Departures' : 'Departure',
      v: <DepartureWindow text={journey.departureWindow} />,
    },
    { k: 'Group', v: site.groupSize },
    { k: 'Price', v: fromPriceLabel(journey) },
    {
      k: countries === 1 ? 'Country' : 'Countries',
      v: <CountryLine country={journey.country} />,
    },
    past
      ? { k: 'Status', v: 'Departed' }
      : { k: 'Status', v: availabilityText(status), live: true },
  ];

  /* `data-header="solid-on-scroll"`: the site header turns to its solid bar as
     soon as the page moves, so it never lies over the hero's words (Ishika's
     notes of 9 November 2026, item 16). */
  return (
    <section
      className="jy hero"
      data-hero
      data-header="solid-on-scroll"
      data-long={long || undefined}
      aria-labelledby="jy-h1"
    >
      <HeroStage
        media={media}
        places={places}
        action={flyer && <FlyerButton href={flyer} title={titleOf(journey)} />}
      >
        {/* "Journeys", a slash, then the countries only, never a region or
            a town, as the client sets them out: "South Africa ● Zimbabwe ●
            Botswana ● Zambia" (his review of 9 December 2026). The slash
            took the place of a short rule on 10 December 2026 (the user:
            no dashes leading to a heading). */}
        <p className="crumb lab">
          <Link href="/journeys">Journeys</Link>
          <i aria-hidden>/</i>
          <CountryLine country={journey.country} caps />
        </p>
        <h1 id="jy-h1">
          <Tied>{titleOf(journey)}</Tied>
        </h1>
        {/* The journey's tagline, only where Marc gives one: never the route
            in words ("From Bologna to Venice"), which the timeline below
            already shows. */}
        {journey.flyer?.tagline && <p className="tag">{journey.flyer.tagline}</p>}
      </HeroStage>
      <dl className="facts" data-fab-clear>
        {facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd className={f.live ? 'live' : undefined}>
              {f.live ? (
                <AvailabilityTag
                  status={status.status}
                  limited={status.limited}
                  tone="dark"
                  className="jy-avl"
                />
              ) : (
                f.v
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
