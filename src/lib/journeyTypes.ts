import type { MediaKey } from './media';

/**
 * The types of the journey catalog and the constants its records share.
 *
 * Each journey is a folder, src/lib/journeyData/<slug>/: its record
 * (journey.ts), its Dates & Prices (rates.ts) and its card (card.ts). This
 * file holds no journey and imports no data, so those files, and anything
 * else, can import from it without a circle. src/lib/journeys.ts re-exports
 * everything here: the rest of the site imports from there, as before.
 */

/**
 * A price slot that must stay while Marc has not supplied the price (the
 * journey hero's information bar, the sticky bar, a cell of the departures
 * table): "On request". Elsewhere a missing price is simply left out; see
 * journeyPrice.ts. No page says a rate is "to be announced" (his review of 9
 * December 2026).
 */
export const PRICE_ON_REQUEST = 'On request';

/**
 * Under "On request" in a cell of the departures table: what follows a
 * request, so that a guest knows the next step while the price is still to
 * come (the client's note of 2 January 2027). The other slots that read "On
 * request" stand beside a button that says the same.
 */
export const PRICE_ON_REQUEST_NEXT =
  'Request your place, and we will reply personally within two days.';

/**
 * The Journeys page's Month filter names the journeys without a published
 * month so. A journey's own `departure` is never this: without a date it
 * reads its year, "2027".
 */
export const DATE_ON_REQUEST = 'Date on request';

export type Season = 'Summer' | 'Autumn' | 'Winter';
export type Party = 'Couples' | 'Friends' | 'Families' | 'Solo';
export type Inspiration =
  | 'Culture'
  | 'Food & Wine'
  | 'Nature'
  | 'Wellness'
  | 'Art & Design'
  | 'Coast & Islands'
  | 'Mountains & Lakes';

export type ItineraryDay = {
  n: number;
  where: string;
  title: string;
  body: string;
  stay: string;
  free: string;
  media: MediaKey;
};

export type Hotel = {
  name: string;
  place: string;
  nights?: string;
  why: string;
  detail: string;
  nearby?: string;
  media: MediaKey;
};

/**
 * How a leg of the route is traveled, which sets how its line is drawn: road
 * solid, rail long-dashed, boat dotted, and 'air', a flight between regions
 * (The Rhythm of Southern Africa, China Reimagined), as one fine, unbroken arc
 * bowed higher than the rest, with a small aircraft on it.
 */
export type RouteMode = 'road' | 'rail' | 'boat' | 'air';

/**
 * One place on a journey's route map, in the order the journey reaches it.
 * A stop that repeats an earlier name (the return to the arrival city) draws
 * its leg but adds no second marker.
 */
export type RouteStop = {
  name: string;
  /** [longitude, latitude]. */
  coords: [number, number];
  /** How the leg into this stop is traveled. Defaults to road. */
  by?: RouteMode;
  /**
   * Text that finds this stop's days in the itinerary's `where` lines, when
   * the name alone does not (e.g. 'Peninsula' for Cape Point). Defaults to
   * the name.
   */
  match?: string;
  /** A shape point for the route line only: no marker, no label, not a place. */
  via?: boolean;
  /**
   * `false` keeps a visited place on the map and in the itinerary but leaves
   * it off the hero's timeline, for a journey whose timeline lists only the
   * places the client names there (its overnight destinations).
   */
  timeline?: false;
  /**
   * `'next'`: a place visited on the day the journey travels on to its next
   * stay (Bern, on the way from Lucerne to Grindelwald), drawn on the
   * itinerary map with that stay's step, not with the stay before. A day
   * out from a stay (the Cape Peninsula from Cape Town) leaves it unset.
   */
  step?: 'next';
  /**
   * The place's name on the itinerary map's marker, where the client's map
   * list words it otherwise ("Lazise / Lake Garda" for Lake Garda). Only the
   * marker reads it: the hero's timeline, the stays and the map's pill keep
   * `name`. Defaults to the name.
   */
  mapLabel?: string;
  /**
   * A point of an arrival only some guests travel, before the journey's
   * first place (Milan, then Modena, for guests continuing from Swiss
   * Elegance): the itinerary map draws it as a quiet dashed line into the
   * first place and names its places, but it is no part of the journey's
   * stays, nights, places or progression, nor of the globe. The text is the
   * map key's line for that dashed line; give every point of one arrival the
   * same text. Such points come first in the route, with `timeline: false`.
   */
  arrival?: string;
  /**
   * A boat's way too short to see at the map's scale (the water taxi from
   * Piazzale Roma to a hotel in Venice, the boat between the Borromean
   * Islands): the itinerary map marks it with a small boat beside this
   * point, clear of the places and their names, lit with its leg.
   */
  mark?: true;
};

export type JourneyDetail = {
  heroMedia: MediaKey;
  overviewHeadline: string;
  overview: string[];
  why: {
    headline: string;
    media: MediaKey;
    highlights: { n: string; title: string; body: string }[];
  };
  itineraryHeadline: string;
  days: ItineraryDay[];
  hotelsHeadline: string;
  hotels: Hotel[];
  pacing: {
    media: MediaKey;
    headline: string;
    body: string;
    stats: { value: string; label: string }[];
  };
  included: { label: string; value: string }[];
  notIncluded: string;
  marc: { quote: string; note: string; role: string };
  gallery: { media: MediaKey; span: 'wide' | 'single'; height: 'tall' | 'short' }[];
  /**
   * Guest words. Shown only when `verified: true` — a real guest, quoted with
   * permission. None is verified yet, so the provider returns none and the
   * Guests section does not render. Default (absent) is unverified.
   */
  quotes: { text: string; who: string; verified?: boolean }[];
  spotsLeft: number;
};

/**
 * One day of a journey in Marc's words. `text` may hold several paragraphs,
 * separated by a blank line ("\n\n"). Shown as "Day N | title", the
 * subtitle in italics, the day's highlight where it has one, the first lines
 * of the day and the rest under "Read more", then up to three labelled
 * lines, "Overnight", "Meals" and "Included", for whichever is given, and
 * "Optional" set apart under them (JourneyDays).
 */
export type FlyerDay = {
  n: number;
  title: string;
  /** A line under the title, set in italics. */
  subtitle?: string;
  text: string;
  /** Where the night is spent, as Marc names it: the hotel or the place. */
  overnight?: string;
  /** The meals included that day, as Marc lists them: "Breakfast, Dinner". */
  meals?: string;
  /**
   * What else the day includes, where Marc closes the day with it, under
   * "Meals": "Departure transfer to Venice Marco Polo Airport".
   */
  included?: string;
  /** What is optional that day, set apart from what the day includes. */
  optional?: string;
  /**
   * A highlight of the day that Marc asks to stand out, in his words: "The
   * leather tortellino workshop in Bologna" (his review of 9 December 2026,
   * paragraph 1201: "particular prominence within the day-by-day
   * itinerary"). Shown before the day's text, so it is seen without "Read
   * more".
   */
  highlight?: string;
};

/**
 * The four pillars of a Peaks2Shores journey (Marc's reply of 28 Nov 2026,
 * point 45), each drawn as its symbol beside a signature experience: Taste
 * (a wine glass), Connect (connecting hands), Discover (an arch) and
 * Adventure (mountain peaks).
 */
export type JourneyPillar = 'taste' | 'connect' | 'discover' | 'adventure';

/**
 * The drawings beside the points of "The Peaks2Shores Difference"
 * (components/journeys/DifferenceIcon.tsx): what each point is about, in
 * the pillars' line style.
 */
export type DifferenceIconName =
  | 'compass'
  | 'globe'
  | 'taste'
  | 'craft'
  | 'peaks'
  | 'stay'
  | 'building'
  | 'rail'
  | 'safari'
  | 'horizon'
  | 'time'
  | 'connect'
  | 'group';

/** One stay on a flyer itinerary, or a stop along the way (no nights). */
export type FlyerStay = {
  place: string;
  nights?: number;
  tagline: string;
  /** The stay's own introduction, before its days. */
  intro?: string;
  /** "What you'll do": three lines from the flyer. */
  doing: string[];
  /** "A Peaks2Shores moment", where the flyer has one. */
  moment?: string;
  media?: MediaKey;
  /**
   * Show `media` beside the stay's row even where the stay is its chapter's
   * only one. By default such a stay shows none, since its chapter opens
   * with a large photograph of its own (JourneyItinerary).
   */
  showMedia?: boolean;
  /**
   * The stay's days in Marc's words, where he has written them (The Soul of
   * Sicily, 27 Nov 2026): listed under the stay when it is opened, in place
   * of its "What you'll do" lines, which still serve the search engines.
   */
  days?: FlyerDay[];
};

/**
 * One place on the hero's timeline of a journey whose timeline Marc sets out
 * himself (`JourneyFlyer.heroTimeline`).
 */
export type HeroTimelinePlace = {
  /** The name on the timeline, as Marc writes it: "Bologna / Emilia-Romagna". */
  place: string;
  /**
   * The route stop it stands for (that stop's `name`), where `place` is not
   * that name: "Bologna" for "Bologna / Emilia-Romagna". The place's weight
   * (a place the journey sleeps in, or one visited) and its nights come from
   * the stays that name that stop, as on a timeline worked out from the
   * route, and so does its line where `note` is left out; its photograph is
   * that stop's (placePhotos.ts). Left out: the stop named `place`.
   */
  stop?: string;
  /**
   * The line under the name, where Marc gives one, in the timeline's
   * sentence case ("Regional experiences"; the page sets it in capitals).
   * Left out: worked out from the stop ("3 nights", "Day trip", "Along the
   * way").
   */
  note?: string;
  /** A photograph from the registry, where the stop has none in placePhotos.ts. */
  photo?: MediaKey;
};

/**
 * A journey as Marc's flyer describes it: the stays grouped into parts, the
 * hotels, and what every journey includes. Copy is Marc's own wording.
 */
export type JourneyFlyer = {
  included: string[];
  /**
   * A line under the title in the journey's hero, in place of the lead
   * ("From Lucerne to Milan"), which the overview's label still carries.
   */
  tagline?: string;
  /**
   * The hero's timeline as Marc sets it out, in his order, in place of the
   * one worked out from `route` (his review of 9 December 2026: Italy
   * Uncovered, paragraphs 1134-1139; La Dolce Vita, paragraph 1978). The
   * places he sleeps in stay the main entries, the others secondary.
   * `route` is untouched: it still draws the map and finds the stays. Left
   * out: the timeline is worked out from `route`.
   */
  heroTimeline?: HeroTimelinePlace[];
  /**
   * Marc's introduction, paragraph by paragraph, at the start of the
   * overview, before its highlights: the first in the overview's italic, the
   * rest as body text. In place of the blurb on the page (the blurb still
   * serves the cards and search).
   */
  intro?: string[];
  /**
   * A short line of Marc's set apart under the introduction, outside its
   * fold, in a quieter style (his review of 9 December 2026: the way to
   * combine Italy Uncovered with Swiss Elegance, paragraph 1156; La Dolce
   * Vita's Rome extension and Sicily, paragraph 1993). `link` makes the words
   * `words`, exactly as they stand in `text`, a link to `href`: an in-page
   * section ("#extension") or another page.
   */
  introNote?: { text: string; link?: { words: string; href: string } };
  /** A headline above the introduction, in the overview. */
  introTitle?: string;
  /** The overview's own photographs, a small group beside the introduction. */
  introPhotos?: MediaKey[];
  /**
   * The founder's note, in the overview: one paragraph as a string, or one
   * string per paragraph. The page shows it on every journey that has one;
   * `approved` is no longer read.
   */
  marcNote?: { quote: string | string[]; approved?: boolean };
  parts: {
    title?: string;
    subtitle?: string;
    /** The part's own introduction, under its title. */
    intro?: string;
    /** The part's own photographs. */
    photos?: MediaKey[];
    stays: FlyerStay[];
  }[];
  /**
   * `unconfirmed`: Marc has still to confirm the hotel. A note for the team
   * only: the page no longer shows it (Ishika's note of 24 Nov 2026).
   *
   * `place` finds the hotel's stay (it is contained in the stay's `place`),
   * and with it the nights. `label` is the place as the hotel's card and its
   * pop-up print it, where the client writes it otherwise: "Rovinj, Croatia"
   * ("Rovinj, Croatia · 2 nights"). Left out: `place`.
   */
  hotels: {
    place: string;
    name: string;
    url?: string;
    credit?: string;
    unconfirmed?: boolean;
    label?: string;
  }[];
  /**
   * This journey's own accommodation disclaimer, in small type below the
   * hotel cards of "Where you'll stay", in place of the standard one
   * (`staysDisclaimer` in data/homeHotels.ts, the client's standard text S2):
   * Southern Africa's says "hotels and lodges", China's names its ship.
   */
  hotelsNote?: string;
  /**
   * This journey's own opening sentence of "Where you'll stay", in place of
   * the standard one (`staysOpening` in data/homeHotels.ts), only where Marc
   * writes one: China Reimagined's, which speaks of its cruise too (his
   * review of 26 December 2026). Left out: the standard sentence, the same on
   * every other journey (his ruling of 7 December 2026).
   */
  staysIntro?: string;
  /**
   * An invitation after the itinerary (Marc's call to action for a
   * personalized extension): its words and a button that opens the inquiry,
   * with `addOn` (one of `addOns`) already ticked.
   */
  invite?: { text: string; cta: string; addOn?: string };
  /**
   * The Journey Highlights, six on every journey: a section of their own
   * after "The journey", three across on a laptop, and the in-page menu's
   * first entry (JyHighlights; the client's wireframe of December 2026).
   */
  highlights?: string[];
  /**
   * The journey's signature experiences, each with its photograph, in a
   * section of their own after the overview (Marc's brief for The Soul of
   * Sicily, 27 Nov 2026): what sets it apart from a conventional tour. An
   * item's `pillar` draws that pillar's symbol beside it. `note` is one small
   * line under the cards, about their pictures: "Illustrative imagery", where
   * they are illustrations and not photographs. `square`: the pictures are
   * square ones with people up to their edges, and are shown whole wherever
   * the others would stand upright.
   */
  signature?: {
    intro?: string;
    items: { title: string; text: string; media: MediaKey; pillar?: JourneyPillar }[];
    note?: string;
    square?: boolean;
  };
  /**
   * "The Peaks2Shores Difference": what sets the journey apart, as short
   * titled points, in a section of its own with an in-page menu entry. The
   * title defaults to "The Peaks2Shores Difference", the menu's name for it
   * (`tab`) to "The Difference". The journey's own: `intro` and points 01
   * to 03 (`items`). Points 04 to 06 are the same on every journey and held
   * once, in lib/journeyDifference.ts (Marc's ruling of 7 December 2026),
   * unless a journey gives all six points itself: it then shows its own six
   * and no other (China Reimagined, his review of 26 December 2026). The
   * closing quote is the same on every journey; `shared` and `closing` here
   * are no longer read.
   */
  difference?: {
    title?: string;
    tab?: string;
    intro?: string;
    /**
     * Points 01 to 03, or all six (above). `icon` is the small drawing beside
     * the point (components/journeys/DifferenceIcon.tsx); left out, the first
     * three take a compass, a wine glass and a bed, in that order.
     */
    items: { title: string; text: string; icon?: DifferenceIconName }[];
    /**
     * No longer read: the standard points 04 to 06 have one wording, titles
     * and words (DIFFERENCE_SHARED in lib/journeyDifference.ts, the client's
     * standard text S3). Kept so that data which still sets it passes the
     * type check.
     */
    shared?: { time: string; connections: string; groups: string };
    /** No longer read: every journey closes on the one quote (DIFFERENCE_CLOSING, standard text S4). */
    closing?: string;
  };
  /**
   * Choices a guest can tick in this journey's inquiry and booking forms
   * (e.g. the Rome extension, a pre-night), sent with the form as `addOns`,
   * the ids of those ticked. `detail` is a short line beside the label.
   */
  addOns?: { id: string; label: string; detail?: string }[];
  /**
   * An optional extension that is part of this journey's own page (the Rome
   * extension of La Dolce Vita in Southern Italy): a section of its own after
   * the itinerary, set apart on a lighter blue band, with its days in the
   * itinerary's style, its hotel, its photographs, what it adds and its dates.
   * `tab` is its name in the in-page menu; `cta`, where given, is a button
   * that opens the inquiry. Unlike `extension`, it leads to no other journey.
   */
  addOn?: {
    id: string;
    tab: string;
    kicker: string;
    title: string;
    sub?: string;
    intro: string[];
    days: FlyerDay[];
    /**
     * Its hotel. `hotelId` is the hotel's record in data/hotels.ts, where it
     * has one: its card photograph and website are then shown with it.
     */
    hotel?: { name: string; place: string; nights: number; hotelId?: string };
    photos: { media: MediaKey; label: string }[];
    /** "Adds 3 days · 2 nights" */
    adds: string;
    /** Its dates, one line each: "May 30 – Jun 1, 2027". */
    dates?: string[];
    /**
     * Its facts as a short table, in place of the "Adds" and "Dates" rows:
     * "Extension" / "3 nights".
     */
    facts?: { label: string; value: string }[];
    /** The link on its itinerary row. Left out: "Explore the Extension". */
    rowCta?: string;
    cta?: string;
  };
  /**
   * "Your journey, your way": the ways this journey combines with others,
   * each a numbered card (`href` links it to that journey's page), and the
   * combined departures as a small table per season. A section of its own,
   * with an in-page menu entry, named `tab` ("Combinations" by default).
   */
  combinations?: {
    title: string;
    tab?: string;
    intro?: string;
    options: { title: string; length: string; text: string; href?: string; cta?: string }[];
    /**
     * The combined departures, per season. A row's `kind` marks an optional
     * stretch (the Rome extension) or the days between two journeys.
     */
    dates?: {
      season: string;
      rows: { dates: string; label: string; kind?: 'optional' | 'between' }[];
    }[];
    closing?: string;
  };
  /**
   * The journey this one pairs with, as the slim last row of the itinerary
   * and a full-width banner after it ("Italian extension" in the menu).
   */
  extension?: {
    /** The in-page menu's name for the banner. */
    tab: string;
    kicker: string;
    /** The row: "Continue from Milan with Italy Uncovered". */
    row: string;
    /** "+8 nights" */
    tag: string;
    title: string;
    sub: string;
    text: string;
    route: { place: string; nights: number }[];
    /**
     * "Adds 8 nights · 21 days in all": the nights it adds, and the two
     * journeys' days together, the day one ends being the day the other
     * begins (as La Dolce Vita's Rome extension counts them).
     */
    adds: string;
    /** "Swiss Elegance + Italy Uncovered" */
    combo: string;
    slug: string;
    cta: string;
    /**
     * Its pictures, two to four in one row of equal frames across the band
     * (the client's wireframe of December 2026); one alone stands in a
     * single frame beside the words. `pos` (a CSS object-position,
     * "62% 50%") moves a picture's subject into its frame here, where the
     * picture's own position in the media library does not suit.
     */
    photos: { media: MediaKey; label: string; pos?: string }[];
    /**
     * How the banner sets its pictures. 'carousel': one picture at a time
     * in one frame beside the words. Left out ('composition'), or 'tiles':
     * the row of equal frames; the two no longer differ (PartnerBanner).
     */
    photosLayout?: 'composition' | 'tiles' | 'carousel';
    /**
     * Travelled before this journey, not after it (Swiss Elegance, before
     * Italy Uncovered): the itinerary shows it above the first stay.
     */
    before?: boolean;
    /** The link on its itinerary row. Left out: "Explore the Combined Journey". */
    rowCta?: string;
    /** Its facts, in place of "Combined journey duration": a label and a value each. */
    facts?: { label: string; value: string }[];
    /** Small tables under the banner: a title, the column heads, the rows' cells. */
    tables?: { title: string; head: string[]; rows: string[][] }[];
    /** Lines under the tables. */
    notes?: string[];
  };
  /** A box pointing to the journey this one continues into, or follows. */
  link?: {
    kicker: string;
    slug: string;
    title: string;
    places: string;
    text: string;
    cta: string;
    /** Its name in the in-page menu. Left out: the box has no menu entry. */
    tab?: string;
    /** Its pictures, two to four (`pos` as on `extension.photos`). Left out: the paired journey's lead picture. */
    photos?: { media: MediaKey; label: string; pos?: string }[];
    /** How its pictures are set, as `extension.photosLayout`: the row of equal frames unless 'carousel'. */
    photosLayout?: 'composition' | 'tiles' | 'carousel';
    /** Its route. Left out: the paired journey's own stays and nights; `[]` shows none. */
    route?: { place: string; nights: number }[];
    /** Facts under the route, in place of the paired journey's days; `[]` shows none. */
    facts?: { label: string; value: string }[];
    /** Small tables under the banner: a title, the column heads, the rows' cells. */
    tables?: { title: string; head: string[]; rows: string[][] }[];
    /** Lines under the tables. */
    notes?: string[];
    /**
     * No longer read: on every journey the box stands with the other sections that combine or
     * extend the journey, after the itinerary and before the ways to combine it, and its menu
     * entry with it (the client's wireframe of December 2026, section 6; the journey's page).
     * Kept so that data which still sets it passes the type check.
     */
    after?: 'itinerary' | 'stays' | 'combinations';
  };
  /** A line under the rate, e.g. the price with the extension. */
  ratesNote?: string;
  /** Questions for this journey only, after the shared FAQ. */
  faq?: { question: string; answer: string }[];
};

/**
 * Whether a journey has departed ('past'). A journey is never deleted: once it
 * has departed it keeps its page, marked, so links and search rankings
 * survive. Its booking status (Booking Now, Guaranteed, Sold Out) is not set
 * here: it follows its departures' confirmed guests (availabilityOf in
 * lib/availability.ts). 'waitlist' and 'sold-out' are the old labels, no
 * longer set on any journey.
 */
export type JourneyStatus = 'open' | 'waitlist' | 'sold-out' | 'past';

/**
 * One dated departure of a journey, a row of the Dates and rates table on its
 * page. The table shows the month in each date ("Jun 19 – Jul 1, 2027") and
 * filters the rows by year, or by month when every departure starts in the
 * same year.
 */
export type JourneyDeparture = {
  /** The first day, 'YYYY-MM-DD'. */
  start: string;
  /** The last day, 'YYYY-MM-DD'. */
  end: string;
  /** The price of this departure per person, e.g. '12,400'. Absent until Marc sets it. */
  price?: string;
  /**
   * The guests confirmed on this departure: reservations that meet the agreed
   * booking criteria, never inquiries or requested places. Its status follows
   * (Marc's review of 23 November 2026): 0-9 Booking Now, 10-17 Guaranteed,
   * 18 Sold Out. Absent: none yet.
   */
  confirmed?: number;
};

export type Journey = {
  slug: string;
  /**
   * When the journey is released (ISO 8601 with offset, e.g.
   * '2026-11-01T09:00:00-05:00'). Until then it exists nowhere on the site —
   * not in lists, navigation, the sitemap or llms.txt, and its address is a
   * 404. Pages rebuild hourly, so it appears within the hour of this time.
   * Omit for a journey that is already live.
   */
  publishAt?: string;
  /** 'past' once it has departed. Its booking status comes from its `departures`. */
  status?: JourneyStatus;
  n: string;
  title: string;
  /** The line above the title on the journey page. Falls back to region · country. */
  eyebrow?: string;
  lead: string;
  blurb: string;
  /** The countries it visits, joined by '&': 'Switzerland & Italy'. */
  country: string;
  /**
   * The journey's own country, the one "More to discover in …" names under
   * its page (the owner's decision of 19 November 2026): 'Croatia' for The
   * Adriatic Collection, though it sets out from Venice. Falls back to the
   * first of `country`.
   */
  mainCountry?: string;
  /**
   * The journeys shown under this one in "More journeys to discover", by slug
   * and in this order, where the client's copy document names them (17 Dec
   * 2026). A slug that is not published, has departed or is this journey's
   * own is skipped; where fewer than three remain the row is filled by its
   * own rule, and without the field that rule picks all three: the journeys
   * sharing a country first, then the rest, in Marc's order (MoreToDiscover).
   */
  moreJourneys?: string[];
  /**
   * The credit lines of the places whose own photographs this page shows
   * outside the hotel pop-ups (a museum, a restaurant, a railway), each exactly
   * as the client gave it. Shown as one small line at the foot of the page and
   * never on a photograph (the client's credit rule of 13 Dec 2026), after
   * Essential information: "Photographs: A · B." (JyCredits, which leaves
   * out a label an entry brings with it, "Photo:" or "Photo credit:", and
   * prints each credit once). Hotels are credited in their pop-ups and free
   * stock is never credited: neither belongs here. An entry of
   * `illustrations` names where the page shows illustrations rather than
   * photographs, and the line says so after the credits: "Illustrative
   * imagery: Signature Experiences and Yichang." No entries, no line.
   */
  photoCredits?: (string | { illustrations: string })[];
  region: string;
  /** Where the journey sits on the globe: [longitude, latitude]. */
  coords: [number, number];
  /**
   * The places the journey visits, in order, for the route map on its page.
   * Without one the map shows a single pin at `coords`.
   */
  route?: RouteStop[];
  /** The card's own itinerary lines; a line's `lead` is a country shown before its stops. */
  cardRoute?: { lead?: string; stops: string[] }[];
  /**
   * The same places by country, as the card lists them on a phone. Only for a
   * journey through several countries whose `cardRoute` does not name them;
   * the others are read from it (journeyCards.ts).
   */
  cardCountries?: { country: string; places: string[] }[];
  /** A short line on the card: the partner journey's title, a link, between `before` and `after`. */
  cardCombine?: { before: string; slug: string; after?: string };
  days: number;
  /** Short form used in list metadata. */
  departure: string;
  /** Long form used on the detail page and in structured data. */
  departureWindow: string;
  /** First departure date. Absent until Marc sets the dates. */
  departureISO?: string;
  /**
   * The months it departs in, 'YYYY-MM' (['2027-06', '2027-09']), for the
   * Departure filter on the Journeys page. Absent until Marc sets them; never
   * enter a month he has not confirmed.
   */
  departureMonths?: string[];
  /**
   * The dated departures, for the Dates and rates table on the journey's page
   * (listed there by date) and the date choice of its group booking form.
   * Absent or empty until Marc confirms them: unless the journey's own Dates
   * & Prices (journeyData/<slug>/rates.ts) list departures, that section then
   * gives the year and a line inviting an inquiry in place of the table
   * (JyDates); no page says the dates are still to come. Never enter a
   * departure he has not confirmed.
   *
   * Each departure carries its confirmed guests (`confirmed`), which set its
   * status and, with the others, the journey's: the status on its card, on
   * the home slider and in its page's header (journeyAvailabilityOf). Without
   * departures a journey is Booking Now. A journey whose Dates & Prices rows
   * (journeyData/<slug>/rates.ts, read through data/journeyRates.ts) are
   * Marc's rather than samples takes its status from those rows instead, so
   * its guest counts are kept there, in one place.
   *
   * The table, the booking form, the Journeys page's Month filter and the
   * status read this list: when departures are entered, update `departure`,
   * `departureWindow` and `departureISO` with them too, since the hero's
   * Departure fact and the cards' facts read those.
   */
  departures?: JourneyDeparture[];
  /** How the size of its group is shown: "10–18 guests" (groupSizeLabel). */
  group: string;
  groupMax: number;
  hostedByMarc: boolean;
  season?: Season;
  who: Party[];
  inspire: Inspiration[];
  tags: string[];
  listMedia: MediaKey;
  cardMedia: MediaKey;
  /**
   * The detail page's opening photograph, when the journey has no full
   * write-up. Kept apart from `listMedia` so the page does not open on the
   * photograph the reader just clicked. Falls back to `listMedia`.
   */
  heroMedia?: MediaKey;
  /** The photograph on one-off promotions (the Instagram links page). Falls back to `cardMedia`. */
  promoMedia?: MediaKey;
  featured: boolean;
  /** Search title and description, when the page should not derive its own. */
  seo?: { title: string; description: string };
  flyer?: JourneyFlyer;
  detail?: JourneyDetail;
  /**
   * The working day-by-day for a journey whose full write-up (hotels, pacing,
   * inclusions) is still being confirmed. Rendered above the inquiry form on
   * the in-preparation page.
   */
  itineraryHeadline?: string;
  itinerary?: ItineraryDay[];
};

/** The Peaks2Shores Experience: what every journey includes (launch brief). */
export const experience = [
  'Intimate groups',
  'Private transfers',
  'Private guiding',
  'Exceptional hotels',
  'Authentic food & wine',
  'Curated experiences',
];

export const combineFaq = {
  question: 'Can I combine Swiss Elegance with Italy Uncovered?',
  answer:
    'Yes. Italy Uncovered continues from Milan for 8 nights, or can be booked as a journey of its own.',
};

/**
 * A card's photograph. `pos` is where its crop centres (CSS object-position),
 * for a photograph whose subject is not in its middle.
 */
export type CardPhoto = { src: string; alt: string; pos?: string };

/**
 * A journey’s headline and tagline as in Marc’s flipbook (data/flipbook.ts),
 * with a shorter title (`short`) where the full one runs long.
 */
export type JourneyBook = { title: string; short?: string; tagline: string };

/**
 * The short label shown before a journey's place name, if it needs one.
 * Kept here, not in journeys.ts: StatusTag runs in the browser, and importing it
 * from there would send every journey's rates and confirmed guest counts with it.
 */
export function journeyLabel(journey: Pick<Journey, 'status'> & { isNew?: boolean }) {
  switch (journey.status) {
    case 'sold-out':
      return 'Sold out';
    case 'waitlist':
      return 'Waitlist';
    case 'past':
      return 'Departed';
    default:
      return journey.isNew ? 'New' : null;
  }
}
