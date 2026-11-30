import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/journeys/card-tones.css';
import '@/components/destinations/destinations.css';
import { PlaceStory } from '@/components/destinations/PlaceStory';
import {
  SCENES,
  SOON_SCENES,
  type StoryPhoto,
  type StoryPlace,
  type StoryScene,
} from '@/components/destinations/story';
import { placePhotos } from '@/components/journeys/placePhotos';
import { journeyBookingTag } from '@/components/pages/journeyStatus';
import {
  getDestinations,
  getJourneys,
  pageMetadata,
  type Destination,
  type Journey,
} from '@/lib/content';
import { horizon, type HorizonJourney } from '@/lib/data/copy';
import { journeyRank } from '@/lib/data/flipbook';
import { destinationGroupOf, destinationRank } from '@/lib/destinationGroups';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { getMedia, type MediaKey } from '@/lib/media';
import { journeyAvailabilityOf, RATES_TBA } from '@/lib/journeys';

export const metadata = pageMetadata({
  title: 'Destinations',
  description:
    'Where mountains meet water: the Alps, alpine lakes, the Mediterranean and the Atlantic. The places Peaks2Shores returns to, and the journeys that go there.',
  path: '/destinations',
  image: 'destinations-hero',
});

/* Lists journeys, so it is rebuilt hourly with them. */
export const revalidate = 3600;

/**
 * Destinations, in the homepage's language, after Ishika's notes of 28
 * November 2026 (item 2): every destination full screen, its photograph with
 * its name standing in it (PlaceStory), in two groups.
 *
 * 1. Open for booking now: the countries the journeys go to, starting with
 *    the first country on the first screen (the owner's note of 18 Nov 2026).
 *    "See details" opens each one's journeys and the places they stay.
 * 2. More to come: a short heading with one line under it, then the
 *    destinations of the journeys in the making, the same way, each with
 *    "Coming soon" above its name and "Hear first", to The Circle's sign-up,
 *    in place of "See details".
 *
 * Then a closing invitation over a photograph. Every fact is derived from the
 * catalog or the Journey Book: a destination opens for booking as soon as a
 * journey of the catalog goes there (Southern Africa with The Rhythm of
 * Southern Africa), and its place among those to come is given up then.
 */
export default async function DestinationsPage() {
  const [places, journeys] = await Promise.all([getDestinations(), getJourneys()]);
  const open = openPlaces(places).map((place) => storyPlace(place, journeys));
  const live = new Set(journeys.map((journey) => journey.slug));
  const opened = new Set(open.map((place) => place.slug));
  const coming = horizon
    .filter((place) => !(place.journey && live.has(place.journey)) && !opened.has(place.slug))
    .map(soonPlace);
  const closing = getMedia('dest-private');

  return (
    <div className="hc dz">
      {/* The page's name, for search and screen readers: the first thing seen
          is the first country itself (owner's note of 18 Nov 2026). */}
      <h1 className="sr-only">Destinations: where mountains meet water</h1>

      {/* Open for booking now: the countries as one story, opening the page
          on the first of them. Each photograph slides up with the last, the
          country's name rising from behind its land; then its journeys and
          the places they stay. */}
      <h2 className="sr-only">Open for booking now</h2>
      <PlaceStory places={open} lead />

      {coming.length > 0 && (
        <>
          {/* More to come: the heading the second group opens with, a pause
              on paper between the two stories. */}
          <section className="dz-next" aria-labelledby="dz-next-title">
            <div className="dz-next-in">
              <h2 id="dz-next-title">More to come</h2>
              <p>The places our next journeys will take you. Each one is coming soon.</p>
            </div>
          </section>
          <PlaceStory places={coming} soon />
        </>
      )}

      {/* The closing invitation, over a photograph. Up to 700px wide the band
          is narrower than the photograph's shape, so the photograph is drawn
          by the band's height, about 52rem across: its file is chosen for
          four-fifths of that, as the countries' photographs are (two-thirds
          of it again on a screen of three device pixels to the CSS pixel). */}
      <section className="hc-circle dz-close" aria-labelledby="dz-close-title" data-fab-away>
        <div className="bg" aria-hidden>
          {closing.src && (
            <Image
              src={closing.src}
              alt={closing.alt ?? ''}
              fill
              sizes="(max-width: 700px) and (min-resolution: 2.5dppx) 28rem, (max-width: 700px) 42rem, 100vw"
              className="fill"
            />
          )}
        </div>
        <div className="in">
          <div className="lab">Bespoke Private Travel</div>
          <h2 id="dz-close-title">Or a journey with only your names on the list.</h2>
          <p>
            Families, friends, a milestone. The same hotels, the same people on the ground, on your
            dates. Start with a conversation, not a form.
          </p>
          <div className="ctarow">
            <Link className="btn btn-light" href={PRIVATE_TRAVEL_HREF}>
              Bespoke Private Travel
            </Link>
            <Link className="tlink light" href="/plan#contact">
              Connect with our team →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* The destinations open for booking and the countries each gathers:
   DESTINATION_GROUPS (src/lib/destinationGroups.ts), shared with the site menu. */

/** A destination of the page: one or more of the catalog's countries, and its journeys. */
type OpenPlace = Destination & {
  /** The catalog's countries it gathers. */
  countries: string[];
  /** Their own addresses, other than the place's (the site menu links to them). */
  aliases: string[];
};

/** The catalog's countries gathered into the page's destinations, in the page's order. */
function openPlaces(catalog: Destination[]): OpenPlace[] {
  const places = new Map<string, OpenPlace>();
  for (const dest of catalog) {
    const group = destinationGroupOf(dest.country) ?? {
      slug: dest.slug,
      country: dest.country,
      countries: [dest.country],
    };
    const place = places.get(group.slug) ?? {
      ...dest,
      slug: group.slug,
      country: group.country,
      countries: group.countries,
      regions: [],
      journeys: [],
      aliases: [],
    };
    for (const journey of dest.journeys)
      if (!place.journeys.some((j) => j.slug === journey.slug)) place.journeys.push(journey);
    place.regions = [...new Set([...place.regions, ...dest.regions])];
    if (dest.slug !== group.slug) place.aliases.push(dest.slug);
    places.set(group.slug, place);
  }
  const rank = destinationRank;
  return [...places.values()]
    .filter((place) => place.journeys.length > 0)
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((place) => ({
      ...place,
      // Each country's journeys in Marc's order, as on the Journeys page.
      journeys: [...place.journeys].sort((a, b) => journeyRank(a.slug) - journeyRank(b.slug)),
    }));
}

/** A line under each country's name, in the journeys' own voice. */
const TAGLINE: Record<string, string> = {
  italy: 'Lakes, kitchens, the lagoon, the Amalfi Coast and Sicily’s temples, unhurried.',
  switzerland: 'Marc’s home country, shown to a friend.',
  spain: 'The island after the season leaves.',
  croatia: 'The Adriatic, from Venice down to Dubrovnik.',
  // Marc's main message for the journey (his email of 28 November 2026).
  'southern-africa': 'Four countries, just three hotels.',
};

/**
 * Which country each stop of a journey that crosses a border lies in. A
 * journey whose countries all lie in one destination (Italy Uncovered; The
 * Rhythm of Southern Africa) needs no entry: all its stops are there. This
 * only decides under which country a place is shown; its name, nights and
 * photograph come from the catalog.
 */
const STOP_COUNTRY: Record<string, string> = {
  Lucerne: 'Switzerland',
  Grindelwald: 'Switzerland',
  Montreux: 'Switzerland',
  Zermatt: 'Switzerland',
  Stresa: 'Italy',
  Milan: 'Italy',
  Venice: 'Italy',
  Rovinj: 'Croatia',
  Split: 'Croatia',
  Hvar: 'Croatia',
  Dubrovnik: 'Croatia',
};

/** A journey's short name, as in the site menu: its title up to the first comma or colon. */
const shortName = (title: string) => title.split(/[,:]/)[0].trim();

/** A registry photograph that has a file. */
function photoOf(key: MediaKey | undefined): StoryPhoto | null {
  if (!key) return null;
  const slot = getMedia(key);
  return slot.src ? { src: slot.src, alt: slot.alt ?? slot.label } : null;
}

/** A country with no scene of its own: its photograph, no cut-out. */
function sceneFor(place: Destination): StoryScene {
  return (
    SCENES[place.slug] ?? {
      src: getMedia(place.media).src ?? '',
      cutout: null,
      width: 3,
      height: 2,
      x: 0.5,
      xNarrow: 0.5,
      y: 0.5,
      skyline: 0.55,
      sink: 0,
    }
  );
}

/**
 * One destination for the story, from the catalog: the journeys that go
 * there, and the places they sleep in that lie there (in route order, with
 * their nights and the stay's own photograph, or the route's photograph of
 * the place), each photograph shown once in the country's view.
 */
function storyPlace(place: OpenPlace, catalog: Journey[]): StoryPlace {
  const scene = sceneFor(place);
  const used = new Set([scene.src]);
  const fresh = (...photos: (StoryPhoto | null | undefined)[]) => {
    const photo = photos.find((p): p is StoryPhoto => Boolean(p && !used.has(p.src))) ?? null;
    if (photo) used.add(photo.src);
    return photo;
  };

  const stays: StoryPlace['stays'] = [];
  const seen = new Set<string>();
  for (const summary of place.journeys) {
    const journey = catalog.find((j) => j.slug === summary.slug);
    if (!journey) continue;
    // Every stop counts where all the journey's countries lie here.
    const within = journey.country
      .split(/\s*&\s*/)
      .every((country) => place.countries.includes(country));
    for (const stay of (journey.flyer?.parts ?? []).flatMap((part) => part.stays)) {
      if (!stay.nights) continue;
      const stop = journey.route?.find(
        (s) => stay.place === s.name || stay.place.startsWith(`${s.name} `),
      )?.name;
      const country = within ? place.country : stop ? STOP_COUNTRY[stop] : undefined;
      const key = stop ?? stay.place;
      if (!country || !place.countries.includes(country) || seen.has(key)) continue;
      const photo = fresh(photoOf(stay.media), stop ? placePhotos[stop] : undefined);
      if (!photo) continue;
      seen.add(key);
      stays.push({
        name: stay.place,
        nights: `${stay.nights} ${stay.nights === 1 ? 'night' : 'nights'}`,
        journey: shortName(journey.title),
        tagline: stay.tagline,
        photo,
      });
    }
  }

  const journeys = place.journeys.map((journey) => ({
    slug: journey.slug,
    title: journey.title,
    short: shortName(journey.title),
    region: journey.region,
    days: journey.days,
    departureWindow: journey.departureWindow,
    price: journey.priceFrom ? `From ${journey.priceFrom}` : RATES_TBA,
    tag: journeyBookingTag(journey.status, journeyAvailabilityOf(journey)),
    photo: fresh(
      photoOf(journey.cardMedia),
      photoOf(journey.listMedia),
      photoOf(journey.promoMedia),
    ),
  }));

  return {
    slug: place.slug,
    country: place.country,
    tagline: TAGLINE[place.slug],
    scene,
    stays,
    journeys,
    ...(place.aliases.length ? { aliases: place.aliases } : {}),
  };
}

/**
 * A destination still to come, from the Journey Book: its name, its
 * journey's name and line, and its photograph (SOON_SCENES, or the Journey
 * Book's photograph as it is).
 */
function soonPlace(place: HorizonJourney): StoryPlace {
  return {
    slug: place.slug,
    country: place.place,
    scene: SOON_SCENES[place.slug] ?? {
      src: place.photo.src,
      cutout: null,
      width: 3,
      height: 2,
      x: 0.5,
      xNarrow: 0.5,
      y: 0.5,
      skyline: 0.6,
      sink: 0,
      shade: 0.3,
    },
    stays: [],
    journeys: [],
    soon: { journey: place.title, line: place.line },
  };
}
