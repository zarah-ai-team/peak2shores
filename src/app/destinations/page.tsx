import Image from 'next/image';
import Link from 'next/link';
import '@/components/home/home.css';
import '@/components/journeys/card-tones.css';
import '@/components/destinations/destinations.css';
import { PlaceStory } from '@/components/destinations/PlaceStory';
import { SoonCards, type SoonCard } from '@/components/destinations/SoonCards';
import { coverSizes, type FrameStep } from '@/components/experiences/kit/sizes';
import {
  SCENES,
  type StoryPhoto,
  type StoryPlace,
  type StoryScene,
} from '@/components/destinations/story';
import { placePhotos } from '@/components/journeys/placePhotos';
import { journeyBookingTag } from '@/components/pages/journeyStatus';
import { placesToCome } from '@/lib/comingPlaces';
import {
  getDestinations,
  getJourneys,
  pageMetadata,
  type Destination,
  type Journey,
} from '@/lib/content';
import type { HorizonJourney } from '@/lib/data/copy';
import { journeyRank } from '@/lib/data/flipbook';
import { destinationGroupOf, destinationRank } from '@/lib/destinationGroups';
import { preloadNameFont } from '@/lib/fontPreloads';
import { toCollectionCard } from '@/lib/journeyCards';
import { PRIVATE_TRAVEL_HREF } from '@/lib/links';
import { getMedia, type MediaKey } from '@/lib/media';
import { fromPriceLine } from '@/lib/journeyPrice';
import { journeyAvailabilityOf } from '@/lib/journeys';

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
 *    destinations of the journeys in the making as a row of cards (the
 *    user's note of 10 December 2026: the story for the destinations open
 *    now, cards with movement for those to come), each with "Coming soon"
 *    on its photograph and "Notify me", a small pop-up that asks for an
 *    email (SoonCards).
 *
 * Then a closing invitation over a photograph. Every fact comes from the
 * catalog or from `horizon` (lib/data/copy.ts): a destination opens for
 * booking as soon as a journey of the catalog goes there (Southern Africa with
 * The Rhythm of Southern Africa), and its place among those to come is given
 * up then.
 */
export default async function DestinationsPage() {
  // The first country's name shows in its own letters from the start.
  preloadNameFont();
  const [places, journeys] = await Promise.all([getDestinations(), getJourneys()]);
  const open = openPlaces(places).map((place) => storyPlace(place, journeys));
  const coming = placesToCome(journeys, places).map(soonCard);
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
          {/* More to come: the heading, then the places still to come as
              cards, on paper after the story of those open now. */}
          <section className="dz-next" aria-labelledby="dz-next-title">
            <div className="dz-next-in">
              <h2 id="dz-next-title">More to come</h2>
              <p>The places our next journeys will take you. Each one is coming soon.</p>
            </div>
            <SoonCards places={coming} />
          </section>
        </>
      )}

      {/* The closing invitation, over a photograph. Up to 700px wide the band
          is narrower than the photograph's shape, so the photograph is drawn
          by the band's height, about 52rem across: its file is chosen for
          four-fifths of that, as the countries' photographs are (two-thirds
          of it again on a screen of three device pixels to the CSS pixel). */}
      <section
        className="hc-circle dz-close"
        aria-labelledby="dz-close-title"
        data-fab-away
        data-ends-dark
      >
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
  // Marc's main message for the journey (his email of 28 November 2026), in
  // the words of his review of 9 December 2026, shortened ("Experience four
  // remarkable countries while enjoying the comfort and elegance of three
  // exceptional retreats").
  'southern-africa': 'Four countries, three exceptional retreats.',
  // The client's own sentence about the country, word for word: the first of
  // the journey's introduction in the copy document of 5 December 2026 (page
  // 83). A draft, like all of China's text, until Marc signs it off.
  china: 'Few destinations hold such a sweep of history, culture and ambition as China.',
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

/**
 * A place whose photograph Marc has named for everything to do with it, shown
 * ahead of its stay's own: Lake Garda takes his panorama of Sirmione (his
 * review of December 2026, paragraph 1121: "the hero picture for all Lake
 * Garda related campaigns"). Keyed by the route's name for the place.
 * Lecce keeps its own Piazza del Duomo: its stay's photograph is Polignano a
 * Mare, a town on the way there, which would mislabel the card.
 */
const LEAD_PHOTO: Record<string, MediaKey> = {
  'Lake Garda': 'dr-italy-sirmione-lake-garda-aerial',
  Lecce: 'dv-lecce',
  'Greater Kruger': 'sa-kapama',
};

/**
 * Journeys whose place cards carry Marc's line for the chapter (the part's
 * `subtitle`) rather than the stay's own line. The Adriatic Collection's stay
 * lines became "3 nights at <hotel>" when its chapter heads were set as the
 * other journeys' are, which only repeats the nights printed above the place's
 * name; its four places each have a chapter to themselves, so the chapter's
 * line is the place's, as the cards read before.
 */
const CHAPTER_LINE = new Set(['adriatic-collection']);

/** A journey's short name, as in the site menu: its title up to the first comma or colon. */
const shortName = (title: string) => title.split(/[,:]/)[0].trim();

/** A registry photograph that has a file. */
function photoOf(key: MediaKey | undefined): StoryPhoto | null {
  if (!key) return null;
  const slot = getMedia(key);
  return slot.src ? { src: slot.src, alt: slot.alt ?? slot.label } : null;
}

/** The photographs on a journey's card on the Journeys page, the lead one first. */
function cardPhotosOf(journey: Journey | undefined): StoryPhoto[] {
  return journey ? toCollectionCard(journey).imgs.map(({ src, alt }) => ({ src, alt })) : [];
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
      const photo = fresh(
        photoOf(LEAD_PHOTO[key]),
        photoOf(stay.media),
        stop ? placePhotos[stop] : undefined,
      );
      if (!photo) continue;
      seen.add(key);
      // The chapter's line, where the stay is the whole of its chapter.
      const chapter = CHAPTER_LINE.has(journey.slug)
        ? journey.flyer?.parts.find((part) => part.stays.length === 1 && part.stays[0] === stay)
        : undefined;
      stays.push({
        name: stay.place,
        nights: `${stay.nights} ${stay.nights === 1 ? 'night' : 'nights'}`,
        journey: shortName(journey.title),
        tagline: chapter?.subtitle ?? stay.tagline,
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
    // Only a rate Marc has set: a journey without one has no price here.
    price: fromPriceLine(journey),
    tag: journeyBookingTag(journey.status, journeyAvailabilityOf(journey)),
    photo: fresh(
      photoOf(journey.cardMedia),
      photoOf(journey.listMedia),
      photoOf(journey.promoMedia),
      // Where the country's own photograph is the journey's frame (China:
      // the Great Wall at sunset), the next of the photographs on its card
      // on the Journeys page, so its card here is not left without one.
      ...cardPhotosOf(catalog.find((j) => j.slug === journey.slug)),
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
 * A card's frame at each screen width (destinations.css, `.dz-sc`): a
 * quarter of the row on a laptop (380px once the row reaches its 100rem
 * measure), half a tablet's, about three-quarters of a phone's, where the
 * row is swiped sideways. Upright: 3:4 on a laptop, 4:5 below; on a phone a
 * square above the words.
 */
const SOON_FRAME: FrameStep[] = [
  ['(min-width: 1700px)', '380px', 3 / 4],
  ['(min-width: 1100px)', '22.4vw', 3 / 4],
  ['(min-width: 641px)', '46vw', 4 / 5],
  [null, '76vw', 1],
];

/** The dancer in Seville: on a laptop or a tablet the name would lie across her face. */
const RAISED = new Set(['andalusia-morocco']);

/** A destination still to come (`horizon`): its name, its journey's name once it has one, its line and its photograph. */
function soonCard(place: HorizonJourney): SoonCard {
  return {
    slug: place.slug,
    place: place.place,
    title: place.title,
    line: place.line,
    photo: { src: place.photo.src, alt: place.photo.alt, pos: place.photo.pos },
    raised: RAISED.has(place.slug),
    sizes: coverSizes(place.photo.src, SOON_FRAME),
  };
}
