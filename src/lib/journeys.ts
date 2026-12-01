import {
  availabilityOf,
  groupSizeLabel,
  MAX_GUESTS,
  type DepartureAvailability,
} from './availability';
import { statusDepartures } from './data/journeyRates';
import type { MediaKey } from './media';
import { DESTINATION_GROUPS } from './destinationGroups';

/**
 * The journey catalog.
 *
 * The launch journeys, as Marc's flyers describe them (`flyer`). Nothing has
 * been invented: dates and rates Marc has not set yet read as "to be
 * announced". The older shapes (`detail`, a day-by-day write-up, and
 * `itinerary`, a working plan) still render for any journey that uses them.
 */

/** What a journey shows until Marc sets its departure dates. */
export const DATES_TBA = 'Dates to be announced';

/** What a journey shows until Marc sets its rate. */
export const RATES_TBA = 'Rates to be announced';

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
 * (The Rhythm of Southern Africa), as a dashed arc bowed higher than the rest.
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
 * separated by a blank line ("\n\n"). Shown as "Day N", the title, the
 * subtitle in italics, the paragraphs, then a small line "Overnight: … ·
 * Meals included: …" with whichever of the two is given.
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
};

/**
 * The four pillars of a Peaks2Shores journey (Marc's reply of 28 Nov 2026,
 * point 45), each drawn as its symbol beside a signature experience: Taste
 * (a wine glass), Connect (connecting hands), Discover (an arch) and
 * Adventure (mountain peaks).
 */
export type JourneyPillar = 'taste' | 'connect' | 'discover' | 'adventure';

/** One stay on a flyer itinerary, or a stop along the way (no nights). */
export type FlyerStay = {
  place: string;
  nights?: number;
  tagline: string;
  /** "What you'll do": three lines from the flyer. */
  doing: string[];
  /** "A Peaks2Shores moment", where the flyer has one. */
  moment?: string;
  media?: MediaKey;
  /**
   * The stay's days in Marc's words, where he has written them (The Soul of
   * Sicily, 27 Nov 2026): listed under the stay when it is opened, in place
   * of its "What you'll do" lines, which still serve the search engines.
   */
  days?: FlyerDay[];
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
   * Marc's introduction, paragraph by paragraph, at the start of the
   * overview, before its highlights: the first in the overview's italic, the
   * rest as body text. In place of the blurb on the page (the blurb still
   * serves the cards and search).
   */
  intro?: string[];
  /** Shown only once Marc has approved the wording. */
  marcNote?: { quote: string; approved: boolean };
  parts: { title?: string; subtitle?: string; stays: FlyerStay[] }[];
  /**
   * `unconfirmed`: Marc has still to confirm the hotel. A note for the team
   * only: the page no longer shows it (Ishika's note of 24 Nov 2026).
   */
  hotels: { place: string; name: string; url?: string; credit?: string; unconfirmed?: boolean }[];
  /**
   * This journey's own note on its hotels, shown under "Where you'll stay" in
   * place of the shared one (that the final hotels may vary by departure).
   */
  hotelsNote?: string;
  /** The stays section's opening line, in place of the shared one. */
  staysIntro?: string;
  /**
   * An invitation after the itinerary (Marc's call to action for a
   * personalized extension): its words and a button that opens the inquiry,
   * with `addOn` (one of `addOns`) already ticked.
   */
  invite?: { text: string; cta: string; addOn?: string };
  /** The overview's starred highlights, two columns (launch brief stay texts). */
  highlights?: string[];
  /**
   * The journey's signature experiences, each with its photograph, in a
   * section of their own after the overview (Marc's brief for The Soul of
   * Sicily, 27 Nov 2026): what sets it apart from a conventional tour. An
   * item's `pillar` draws that pillar's symbol beside it.
   */
  signature?: {
    intro?: string;
    items: { title: string; text: string; media: MediaKey; pillar?: JourneyPillar }[];
  };
  /**
   * "The Peaks2Shores Difference": what sets the journey apart, as short
   * titled points, in a section of its own with an in-page menu entry. The
   * title defaults to "The Peaks2Shores Difference", the menu's name for it
   * (`tab`) to "The Difference"; `closing` is a last line set apart under the
   * points.
   */
  difference?: {
    title?: string;
    tab?: string;
    intro?: string;
    items: { title: string; text: string }[];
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
    photos: { media: MediaKey; label: string }[];
    /**
     * Travelled before this journey, not after it (Swiss Elegance, before
     * Italy Uncovered): the itinerary shows it above the first stay.
     */
    before?: boolean;
  };
  /** A box pointing to the journey this one continues into, or follows. */
  link?: {
    kicker: string;
    slug: string;
    title: string;
    places: string;
    text: string;
    cta: string;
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
  /** The rate for this departure per person, e.g. '$12,400'. Absent: the journey's from-price. */
  price?: string;
  /**
   * The guests confirmed on this departure: reservations that meet the agreed
   * booking criteria, never inquiries or requested places. Its status follows
   * (Marc's review of 23 November 2026): 0-9 Booking Now, 10-17 Guaranteed,
   * 18 Sold Out. Absent: none yet.
   */
  confirmed?: number;
  /**
   * Limited Availability set by hand on a guaranteed departure: true shows
   * it, false never. Absent, it shows once no more than 4 places remain.
   */
  limited?: boolean;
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
  region: string;
  /** Where the journey sits on the globe: [longitude, latitude]. */
  coords: [number, number];
  /**
   * The places the journey visits, in order, for the route map on its page.
   * Without one the map shows a single pin at `coords`.
   */
  route?: RouteStop[];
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
   * Absent or empty until Marc confirms them: the table then shows a single
   * "Dates to be announced" row. Never enter a departure he has not confirmed.
   *
   * Each departure carries its confirmed guests (`confirmed`), which set its
   * status and, with the others, the journey's: the status on its card, on
   * the home slider and in its page's header (journeyAvailabilityOf). Without
   * departures a journey is Booking Now. A journey whose Dates & Prices rows
   * (data/journeyRates.ts) are Marc's rather than samples takes its status
   * from those rows instead, so its guest counts are kept there, in one place.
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
  /** e.g. '$12,400'. Absent until Marc sets the rate. */
  priceFrom?: string;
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
const experience = [
  'Intimate groups',
  'Private transfers',
  'Private guiding',
  'Exceptional hotels',
  'Authentic food & wine',
  'Curated experiences',
];

const combineFaq = {
  question: 'Can I combine Swiss Elegance with Italy Uncovered?',
  answer:
    'Yes. Italy Uncovered continues from Milan for 8 nights, or can be booked as a journey of its own.',
};

/*
 * The launch journeys, worded as in Marc's flyers (Oct 28) via the launch
 * brief. Departure dates and prices come from Marc and are not set yet: until
 * they are, the pages say "Dates to be announced" and "Rates to be announced"
 * rather than guess. No departure is marked "Hosted by Marc" until he confirms
 * which ones he hosts.
 */
const allJourneys: Journey[] = [
  /*
   * The Rhythm of Southern Africa, from Marc's email of 28 November 2026 ("THE
   * RHYTHM OF SOUTHERN AFRICA"), built like Swiss Elegance and given the first
   * place everywhere, as he asks: he expects it to be one of the bestsellers.
   * Its main message (Marc, 28 Nov): four countries, just three hotels. The
   * July 2027 departure is his primary one; May and June departures may follow
   * once the hotels and lodges are reconfirmed, so none is entered. The price
   * is to be announced, and no guest count is ever shown. The words are Marc's
   * own, his short paragraphs joined; "venturing into Botswana's on the next
   * day" in his introduction reads "venturing into Botswana the next day".
   */
  {
    slug: 'rhythm-of-southern-africa',
    n: 'No. 01',
    title: 'The Rhythm of Southern Africa',
    eyebrow: 'South Africa, Zimbabwe, Botswana & Zambia',
    lead: 'From Cape Town to Victoria Falls',
    blurb:
      'From the spectacular coastline and celebrated wine estates of Cape Town to the untamed wilderness of Greater Kruger, the mighty Victoria Falls and the extraordinary wildlife of Botswana’s Chobe National Park — discover Southern Africa through an intimate, thoughtfully curated luxury journey.',
    country: 'South Africa & Zimbabwe & Botswana & Zambia',
    mainCountry: 'South Africa',
    region: 'Cape Town to Victoria Falls',
    coords: [24.5, -25.5],
    /* Marc's journey map: the three hubs, with the Cape Peninsula and the
       Winelands as days out from Cape Town and Zambia (Livingstone) and
       Botswana (Chobe) as days out from Victoria Falls, so each returns to
       its hub; the flights as he gives them: Cape Town to the Greater Kruger,
       on to Victoria Falls, and the last to Johannesburg. */
    route: [
      { name: 'Cape Town', coords: [18.424, -33.925] },
      { name: 'Cape Peninsula', coords: [18.497, -34.357] },
      { name: 'Cape Town', coords: [18.424, -33.925] },
      { name: 'Cape Winelands', coords: [19.0, -33.92] },
      { name: 'Cape Town', coords: [18.424, -33.925] },
      { name: 'Kapama', coords: [31.05, -24.4], by: 'air' },
      { name: 'Victoria Falls', coords: [25.84, -17.93], by: 'air' },
      { name: 'Livingstone', coords: [25.86, -17.84] },
      { name: 'Victoria Falls', coords: [25.84, -17.93] },
      { name: 'Chobe', coords: [25.15, -17.82] },
      { name: 'Victoria Falls', coords: [25.84, -17.93] },
      { name: 'Johannesburg', coords: [28.05, -26.2], by: 'air' },
    ],
    days: 12,
    departure: 'July 2027',
    departureWindow: 'July 10 – 21, 2027',
    departureISO: '2027-07-10',
    departureMonths: ['2027-07'],
    departures: [{ start: '2027-07-10', end: '2027-07-21' }],
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Nature', 'Culture', 'Food & Wine'],
    tags: ['Nature', 'Culture'],
    listMedia: 'sa-list',
    cardMedia: 'sa-card',
    heroMedia: 'sa-hero',
    featured: true,
    seo: {
      title: 'The Rhythm of Southern Africa',
      description:
        '12 days through South Africa, Zimbabwe, Botswana and Zambia with just three hotels and no more than 18 guests: Cape Town and the Winelands, a Kapama safari, Victoria Falls, Chobe and the Elephant Café.',
    },
    flyer: {
      included: experience,
      tagline: 'Four Countries. Three Extraordinary Retreats. One Unforgettable African Adventure.',
      intro: [
        'There are places in the world that stay with you long after you return home. Southern Africa is undoubtedly one of them.',
        'It is a land of extraordinary contrasts — where mountains meet oceans, vineyards unfold beneath dramatic landscapes, wildlife roams freely across vast wilderness reserves, and mighty rivers sustain some of the most remarkable natural environments on Earth.',
        'Our journey begins in Cape Town, one of the world’s most beautifully situated cities, where the iconic silhouette of Table Mountain overlooks a vibrant coastal metropolis rich in culture, history and culinary creativity. From spectacular coastal drives and encounters with African penguins to the elegant wine estates of the Cape Winelands, we discover the many different rhythms of South African life.',
        'We then exchange the ocean for the wilderness as we journey into the heart of the Greater Kruger region, where our exceptional safari retreat at Kapama Private Game Reserve invites us to experience Africa in its most captivating and untamed form. Early morning game drives, intimate wildlife encounters, golden African sunsets and evenings surrounded by the sounds of the bush create memories that will remain with us forever.',
        'Our adventure continues to the banks of the mighty Zambezi River in Zimbabwe, where the extraordinary Victoria Falls provides the backdrop for our final chapter. From here, we cross into Zambia for an unforgettable elephant encounter and riverside dining experience before venturing into Botswana the next day, visiting the legendary Chobe National Park and discovering its remarkable wildlife both on land and from the water.',
        'Throughout our journey, three exceptional retreats become our home away from home, offering the comfort, warmth and freedom to truly enjoy each destination.',
        'Thoughtfully paced, personally curated and enriched by authentic encounters, extraordinary landscapes and exceptional hospitality, The Rhythm of Southern Africa invites us to discover not simply the beauty of Africa, but its remarkable spirit.',
        'Africa is not simply a place you visit. It is a place you feel.',
      ],
      parts: [
        {
          title: 'Chapter One',
          subtitle: 'Cape Town – Coastal Beauty, Culture & Wine',
          stays: [
            {
              place: 'Cape Town',
              nights: 5,
              tagline: 'Five nights at Cape Grace, in the heart of the Mother City.',
              doing: [
                'Ascend Table Mountain and see Cape Town from the sea aboard a luxury sunset catamaran.',
                'Discover the Cape Peninsula, from Chapman’s Peak Drive and Cape Point to the African penguins of Boulders Beach.',
                'Savor the Cape Winelands, then an evening of food, music and rhythm at GOLD Restaurant.',
              ],
              media: 'sa-cape-town',
              days: [
                {
                  n: 1,
                  title: 'Welcome to South Africa',
                  subtitle: 'Where our African adventure begins',
                  text: 'Welcome to Cape Town! Beautifully situated between the Atlantic Ocean and the dramatic backdrop of Table Mountain, Cape Town offers an extraordinary introduction to the diversity and beauty of Southern Africa.\n\nUpon arrival, enjoy a comfortable transfer to our beautiful waterfront retreat, Cape Grace. The remainder of the day is intentionally left at leisure, allowing you to settle in, unwind after your international journey and begin discovering your surroundings at your own pace.\n\nPerhaps take a leisurely stroll through the vibrant V&A Waterfront, enjoy a drink overlooking the marina or simply relax at our exceptional hotel. Our African adventure has only just begun.',
                  overnight: 'Cape Grace, Cape Town',
                  meals: 'None – arrival day at leisure',
                },
                {
                  n: 2,
                  title: 'Cape Town: From Mountain to Ocean',
                  subtitle: 'Discovering the extraordinary Mother City',
                  text: 'Today, we begin discovering one of the world’s most beautifully situated cities. Weather permitting, ascend iconic Table Mountain by cableway and take in spectacular panoramic views across Cape Town, the Atlantic Ocean and the surrounding mountain landscapes.\n\nOur exploration continues through the city’s fascinating neighborhoods and historic landmarks, including the colorful streets of Bo-Kaap, St. George’s Cathedral and the beautiful Company’s Garden. Enjoy a memorable lunch at The Bungalow, or a similarly selected coastal restaurant, where beautiful surroundings complement the flavors of Cape Town.\n\nLater, experience the city from the water aboard a luxury sunset catamaran cruise, enjoying a glass of bubbly as we admire Cape Town’s extraordinary coastline. This evening, we gather for dinner celebrating the beginning of our shared African adventure.',
                  overnight: 'Cape Grace, Cape Town',
                  meals: 'Breakfast, lunch and dinner',
                },
                {
                  n: 3,
                  title: 'The Cape Peninsula: Where Mountains Meet the Sea',
                  subtitle: 'Spectacular coastal landscapes and unforgettable wildlife encounters',
                  text: 'Few coastal journeys rival the extraordinary beauty of the Cape Peninsula. Today, we discover its dramatic landscapes, charming coastal communities and remarkable wildlife.\n\nOur journey takes us through beautiful Camps Bay and Hout Bay, where a boat excursion offers the opportunity to observe Cape fur seals in their natural surroundings, sea conditions permitting. Continue along the spectacular Chapman’s Peak Drive toward the legendary Cape of Good Hope and Cape Point, where rugged cliffs and endless ocean views create an extraordinary sense of place.\n\nEnjoy a leisurely lunch in the charming coastal community of Kalk Bay before continuing to Boulders Beach, home to its famous colony of African penguins. Our day concludes with further discoveries along the peninsula, including Cape Point Vineyards as planned, before returning to Cape Town. The evening is yours to enjoy independently.',
                  overnight: 'Cape Grace, Cape Town',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 4,
                  title: 'The Cape Winelands: A Celebration of Wine & Lifestyle',
                  subtitle: 'Beautiful landscapes, exceptional wines and timeless hospitality',
                  text: 'Today, we exchange the Atlantic coastline for the extraordinary landscapes of the Cape Winelands. Surrounded by dramatic mountains, rolling vineyards and elegant historic estates, this region is celebrated for its remarkable wines, culinary traditions and relaxed sophistication.\n\nOur carefully curated experience introduces us to some of South Africa’s most celebrated wine estates, with planned visits to properties such as La Motte, Waterford and Lanzerac. Enjoy guided wine tastings, a thoughtfully selected wine pairing and a fascinating cellar experience, discovering the passion and craftsmanship behind South Africa’s winemaking heritage.\n\nA beautiful lunch at one of the region’s renowned estates provides another opportunity to savor the flavors and hospitality of the Cape. We also enjoy time to explore the charming town of Franschhoek independently before returning to Cape Town.',
                  overnight: 'Cape Grace, Cape Town',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 5,
                  title: 'Cape Town: Your City, Your Way',
                  subtitle: 'The luxury of time and an evening celebrating Africa',
                  text: 'Today is intentionally left largely at leisure. Cape Town offers an extraordinary variety of experiences, and we want our guests to have the freedom to discover the city in their own way. Perhaps enjoy a leisurely morning at Cape Grace, explore the V&A Waterfront, discover local boutiques and galleries, indulge in a spa treatment or revisit one of your favorite corners of the city.\n\nFor those seeking additional adventure, our Peaks2Shores Journey Director can assist with a curated selection of optional experiences, including a scenic helicopter flight over Cape Town, a guided cultural experience, a vintage sidecar adventure, an Atlantic Dunes jeep and sandboarding experience, shark cage diving and abseiling on Table Mountain. Optional activities are subject to availability, weather conditions and additional charges.\n\nThis evening, we come together for a particularly memorable celebration at GOLD Restaurant. Through interactive drumming, traditional entertainment and a wonderful selection of African-inspired dishes, we experience the warmth, diversity and extraordinary energy of the continent. A fitting conclusion to our Cape Town chapter.',
                  overnight: 'Cape Grace, Cape Town',
                  meals: 'Breakfast and dinner',
                },
              ],
            },
          ],
        },
        {
          title: 'Chapter Two',
          subtitle: 'Kapama – Into the Heart of the African Wilderness',
          stays: [
            {
              place: 'Kapama Private Game Reserve',
              nights: 2,
              tagline: 'Two nights at Kapama River Lodge, in the heart of the African wilderness.',
              doing: [
                'Set out on morning and afternoon game drives with expert safari rangers.',
                'Enjoy the timeless African tradition of sundowners in the wilderness.',
                'Relax by the pool, or with an optional spa treatment, between safari experiences.',
              ],
              media: 'sa-kapama',
              days: [
                {
                  n: 6,
                  title: 'From the Cape to the African Wilderness',
                  subtitle: 'The beginning of our safari adventure',
                  text: 'Today, we leave the coastal landscapes of Cape Town behind and journey by air toward the Greater Kruger region, one of Africa’s most celebrated wildlife destinations. Upon arrival, we continue to Kapama Private Game Reserve, where our exceptional safari lodge welcomes us into an entirely different world. Settle into your beautiful lodge and begin experiencing the tranquility and natural beauty of the African bush.\n\nFollowing lunch and afternoon refreshments, our first safari adventure begins. Accompanied by experienced safari rangers, venture into the reserve in search of its remarkable wildlife, from majestic elephants and giraffes to the legendary Big Five. As the afternoon light transforms the landscape, enjoy the timeless African tradition of sundowners in the wilderness.\n\nReturn to our lodge for a wonderful dinner and our first evening surrounded by the sounds of the African bush.',
                  overnight: 'Kapama River Lodge',
                  meals: 'Breakfast, lunch and dinner, subject to arrival flight timing',
                },
                {
                  n: 7,
                  title: 'Kapama: The Extraordinary Rhythm of the Wild',
                  subtitle: 'From the first light of dawn to the golden African sunset',
                  text: 'There is something truly magical about waking up in the African wilderness. As the first light appears across the bush, we set out on an early morning game drive, when wildlife is often particularly active and the landscape comes alive with the sounds of nature. Our expert safari rangers help us discover the remarkable diversity of this extraordinary ecosystem, sharing their knowledge of the animals, their behavior and the delicate balance of life in the wilderness.\n\nEnjoy morning coffee in the bush before returning to our lodge for breakfast. The middle of the day is yours to enjoy the exceptional surroundings of Kapama. Perhaps relax by the pool, enjoy the comfort of your lodge, indulge in an optional spa treatment or simply appreciate the tranquility of this beautiful natural setting.\n\nFollowing afternoon refreshments, we venture out once again for another unforgettable safari experience, discovering the wilderness as the day gives way to evening. Our day concludes with sundowners and dinner at the lodge, sharing stories and memories of our remarkable wildlife encounters.',
                  overnight: 'Kapama River Lodge',
                  meals: 'Breakfast, lunch and dinner',
                },
              ],
            },
          ],
        },
        {
          title: 'Chapter Three',
          subtitle: 'Victoria Falls, Zimbabwe – The Wonders of the Zambezi & Beyond',
          stays: [
            {
              place: 'Victoria Falls',
              nights: 4,
              tagline: 'Four nights at Palm River Hotel, including Zambia and Botswana.',
              doing: [
                'Cruise the Zambezi at sunset from our riverside retreat.',
                'Cross into Zambia for the Elephant Café, and into Botswana for Chobe by land and water.',
                'Discover Victoria Falls, The Smoke That Thunders, before a farewell Boma dinner.',
              ],
              media: 'sa-victoria-falls',
              days: [
                {
                  n: 8,
                  title: 'From the African Bush to the Mighty Zambezi',
                  subtitle: 'A new chapter of our Southern African adventure',
                  text: 'Flight schedules permitting, enjoy one final early morning game drive before bidding farewell to Kapama and the extraordinary landscapes of the Greater Kruger region. Today, our journey takes us by air to Zimbabwe, where the mighty Zambezi River and legendary Victoria Falls await.\n\nUpon arrival, we transfer to our beautiful riverside retreat, Palm River Hotel. Settle into your room and begin enjoying the tranquility of this remarkable setting.\n\nSubject to our arrival timing, we experience the Zambezi River aboard a beautiful sunset cruise, discovering its extraordinary landscapes and wildlife while enjoying drinks and light refreshments. Watch as the golden African light transforms the river, creating a wonderful introduction to this final chapter of our adventure. This evening, enjoy a relaxed dinner at our hotel.',
                  overnight: 'Palm River Hotel, Victoria Falls',
                  meals: 'Breakfast and dinner',
                },
                {
                  n: 9,
                  title: 'Zambia: An Extraordinary Encounter on the Zambezi',
                  subtitle: 'Gentle giants, local culture and exceptional riverside dining',
                  text: 'Today, we cross into neighboring Zambia for one of the most anticipated experiences of our Southern African adventure. Discover the historic town of Livingstone, gaining insights into its character, heritage and connection to the mighty Zambezi.\n\nOur signature experience takes us by boat to the renowned Elephant Café, beautifully situated within a natural riverside environment. Here, we have the opportunity to experience a carefully managed encounter with elephants, gaining a deeper appreciation for these extraordinary animals and their remarkable presence. Our experience continues with a memorable lunch, complemented by beautiful surroundings and the distinctive flavors of the region.\n\nLater, discover local markets and Zambian craftsmanship before returning across the border to Zimbabwe. The evening is yours to relax at our riverside retreat or enjoy an optional dining experience.',
                  overnight: 'Palm River Hotel, Victoria Falls',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 10,
                  title: 'Botswana: The Extraordinary Wildlife of Chobe',
                  subtitle: 'An African safari from two remarkable perspectives',
                  text: 'Today, we cross into Botswana to discover one of Africa’s most extraordinary wildlife destinations — Chobe National Park. Renowned for its remarkable elephant populations and incredible diversity of wildlife, Chobe offers an entirely different safari experience from the landscapes we discovered at Kapama.\n\nOur adventure begins with a land-based safari, exploring the park’s natural landscapes and searching for its extraordinary wildlife. Following lunch, we take to the waters of the Chobe River for a remarkable river safari. From this unique perspective, observe the wildlife that gathers along the riverbanks, with opportunities to encounter elephants, hippos, crocodiles, buffalo and an extraordinary variety of birdlife.\n\nFew experiences demonstrate the richness and diversity of Southern Africa quite like discovering Chobe from both land and water. At the end of our adventure, we return to the comfort of our beautiful hotel in Zimbabwe, without the need to pack, change lodges or relocate to another destination.',
                  overnight: 'Palm River Hotel, Victoria Falls',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 11,
                  title: 'Victoria Falls: The Smoke That Thunders',
                  subtitle: 'One of nature’s greatest wonders and a farewell to remember',
                  text: 'Today, we discover one of the most extraordinary natural wonders on Earth. Accompanied by an expert local guide, experience Victoria Falls from the Zimbabwean side, where the mighty Zambezi plunges into a dramatic gorge, creating a breathtaking spectacle of cascading water, mist and extraordinary natural beauty. Known locally as Mosi-oa-Tunya, or The Smoke That Thunders, the falls are an unforgettable reminder of the remarkable power of nature.\n\nThe remainder of the day is intentionally left largely at leisure. Perhaps relax beside the Zambezi at our beautiful hotel, enjoy an optional spa treatment, explore Victoria Falls independently or experience the falls from above on an optional scenic helicopter flight, subject to scheduling and weather conditions.\n\nThis evening, we gather for our special Peaks2Shores farewell celebration at The Boma. Enjoy an atmospheric African dining experience, traditional entertainment and interactive drumming as we celebrate the extraordinary places, people and wildlife we have encountered throughout our journey. A wonderful finale to an unforgettable African adventure.',
                  overnight: 'Palm River Hotel, Victoria Falls',
                  meals: 'Breakfast and farewell dinner',
                },
                {
                  n: 12,
                  title: 'Farewell, Southern Africa',
                  subtitle: 'Leaving with memories that will last a lifetime',
                  text: 'Following breakfast, enjoy a final moment overlooking the beautiful Zambezi River before transferring to Victoria Falls Airport for our regional flight to Johannesburg. From here, guests continue their international journeys home, taking with them extraordinary memories of four remarkable countries, beautiful landscapes, unforgettable wildlife encounters and the warmth and spirit of Southern Africa.\n\nFor those wishing to extend their African adventure, our Peaks2Shores team will be delighted to assist with personalized travel arrangements.',
                  meals: 'Breakfast',
                },
              ],
            },
          ],
        },
      ],
      hotels: [
        {
          place: 'Cape Town',
          name: 'Cape Grace, A Fairmont Managed Hotel',
          url: 'https://www.capegrace.com/',
        },
        {
          place: 'Kapama',
          name: 'Kapama River Lodge',
          url: 'https://kapama.com/kapama-river-lodge/',
        },
        {
          place: 'Victoria Falls',
          name: 'Palm River Hotel',
          url: 'https://www.palmriverhotel.com/',
        },
      ],
      // Marc's standard accommodation disclaimer, word for word.
      hotelsNote:
        'Our featured hotels and lodges have been carefully selected to reflect the character, quality and philosophy of each Peaks2Shores journey. All accommodations are subject to availability at the time of confirmation and may be replaced with carefully selected alternatives of comparable quality and character.',
      // Marc's line for the hotel section (email of 28 Nov 2026).
      staysIntro:
        'Each hotel and lodge represents a different chapter of our African adventure, reflecting the character of its surroundings while providing an exceptional sanctuary where our guests can relax, reconnect and enjoy meaningful leisure time.',
      // Marc's suggested call to action for extensions, word for word.
      invite: {
        text: 'Your African adventure doesn’t have to end here. Let us help you create a personalized extension to make your journey even more extraordinary.',
        cta: 'Personalize your extension',
        addOn: 'african-extension',
      },
      // The main message first (Marc, 28 Nov 2026): four countries, just three hotels.
      highlights: [
        'Four countries, just three hotels: South Africa, Zimbabwe, Botswana and Zambia, without constantly changing hotels and lodges',
        'Ascend Table Mountain and see Cape Town from the sea aboard a sunset catamaran',
        'Discover the Cape Peninsula and the celebrated wine estates of the Cape Winelands',
        'Experience the Greater Kruger wilderness on morning and afternoon game drives at Kapama',
        'Cross into Zambia for the Elephant Café and into Botswana for Chobe by land and water',
        'Stand before Victoria Falls, The Smoke That Thunders, and celebrate at a farewell Boma dinner',
      ],
      signature: {
        intro:
          'The extraordinary experiences that distinguish this journey from a traditional group tour.',
        items: [
          {
            title: 'Cape Town from Above – The Iconic Table Mountain',
            text: 'Ascend one of Africa’s most recognizable natural landmarks and discover spectacular panoramic views across Cape Town, the Atlantic Ocean and the surrounding mountains. Our experience includes planned fast-track cableway access, allowing us to make the most of our time at this extraordinary natural wonder, weather permitting.',
            media: 'sa-table-mountain',
            pillar: 'discover',
          },
          {
            title: 'Cape Town from the Sea – A Sunset Catamaran Experience',
            text: 'Experience the extraordinary beauty of Cape Town from an entirely different perspective aboard a luxury catamaran. With a glass of bubbly in hand, admire the city’s dramatic mountain backdrop and Atlantic coastline as the sun begins to set. A beautiful introduction to our African adventure.',
            media: 'sa-catamaran',
            pillar: 'discover',
          },
          {
            title: 'The Spectacular Cape Peninsula',
            text: 'Discover one of the world’s most beautiful coastal regions, from the dramatic scenery of Chapman’s Peak Drive and the Cape of Good Hope to the charming fishing communities and remarkable natural landscapes of the peninsula. Along the way, encounter Cape fur seals and visit the famous African penguin colony at Boulders Beach.',
            media: 'sa-peninsula',
            pillar: 'discover',
          },
          {
            title: 'The Cape Winelands – Wine, Heritage & Exceptional Flavors',
            text: 'Explore the beautiful landscapes and celebrated wine estates of Stellenbosch and Franschhoek, discovering South Africa’s extraordinary winemaking heritage through curated tastings, wine pairings, a cellar experience and a memorable lunch.',
            media: 'sa-winelands',
            pillar: 'taste',
          },
          {
            title: 'The Spirit of Africa – An Evening of Food, Music & Rhythm',
            text: 'Experience the warmth, energy and cultural diversity of Africa during a memorable evening at GOLD Restaurant in Cape Town. A lively interactive drumming experience, African-inspired cuisine and traditional entertainment introduce us to the rhythms and flavors of the continent.',
            media: 'sa-gold',
            pillar: 'connect',
          },
          {
            title: 'Into the Wild – A Greater Kruger Safari',
            text: 'Experience the extraordinary wilderness of Kapama Private Game Reserve, where expert safari rangers introduce us to the remarkable wildlife and natural landscapes of the Greater Kruger region. Morning and afternoon game drives offer opportunities to encounter Africa’s legendary Big Five, alongside the countless other species that make this ecosystem so extraordinary.',
            media: 'sa-safari',
            pillar: 'adventure',
          },
          {
            title: 'Sundowners in the African Wilderness',
            text: 'Few experiences capture the magic of Africa quite like a sundowner in the bush. As the landscape transforms beneath the golden evening light, take a moment to appreciate the extraordinary beauty, tranquility and sounds of the African wilderness.',
            media: 'sa-sundowners',
            pillar: 'connect',
          },
          {
            title: 'Sunset on the Mighty Zambezi',
            text: 'Launching from the beautiful Palm River Hotel in Victoria Falls, Zimbabwe, experience the magic of the Zambezi River aboard a beautiful sunset cruise, enjoying drinks and light refreshments while discovering the wildlife and spectacular riverside scenery of this legendary African waterway.',
            media: 'sa-zambezi',
            pillar: 'discover',
          },
          {
            title: 'Zambia – An Extraordinary Elephant Encounter',
            text: 'Cross into Zambia for one of the most memorable experiences of our journey. Travel by boat to the renowned Elephant Café, where a remarkable elephant encounter is complemented by an exceptional dining experience in a beautiful natural setting overlooking the Zambezi.',
            media: 'sa-elephant-cafe',
            pillar: 'connect',
          },
          {
            title: 'Botswana – Chobe by Land & Water',
            text: 'Discover Botswana’s legendary Chobe National Park, renowned for its remarkable wildlife and large elephant populations. Experience the park both on a land-based safari and aboard a river safari, offering two completely different perspectives on one of Africa’s most celebrated wildlife destinations.',
            media: 'sa-chobe',
            pillar: 'adventure',
          },
          {
            title: 'Victoria Falls – The Smoke That Thunders',
            text: 'Visiting from the beautiful Palm River Hotel in Victoria Falls, Zimbabwe, stand before one of the world’s most extraordinary natural wonders. Known locally as Mosi-oa-Tunya, or The Smoke That Thunders, Victoria Falls offers an unforgettable encounter with the sheer power and beauty of nature.',
            media: 'sa-falls',
            pillar: 'adventure',
          },
          {
            title: 'A Farewell Celebration Beneath the African Sky',
            text: 'Celebrate our extraordinary Southern African adventure with a memorable Boma dinner and traditional drumming experience. Wonderful African flavors, music, entertainment and shared memories create a fitting finale to our journey.',
            media: 'sa-farewell',
            pillar: 'taste',
          },
        ],
      },
      difference: {
        intro:
          'Why our Southern Africa experience is different from many traditional African group tours.',
        items: [
          {
            title: 'Four Countries. Just Three Extraordinary Retreats.',
            text: 'Discover the extraordinary diversity of South Africa, Zimbabwe, Zambia and Botswana without constantly changing hotels and lodges. Our three carefully selected accommodation hubs allow guests to settle in, enjoy their surroundings and experience each region in greater depth.',
          },
          {
            title: 'Two Extraordinary Safari Perspectives',
            text: 'Experience the wilderness of South Africa’s Greater Kruger region at Kapama before discovering Botswana’s legendary Chobe National Park from both land and water. These complementary wildlife experiences reveal the extraordinary diversity of Southern Africa’s natural environments.',
          },
          {
            title: 'Much More Than a Safari',
            text: 'From Cape Town’s spectacular coastline and celebrated wine estates to Zambia’s remarkable elephant experience, Victoria Falls and the mighty Zambezi, this journey combines wildlife, culture, gastronomy, extraordinary landscapes and authentic African hospitality.',
          },
          {
            title: 'Thoughtfully Paced',
            text: 'We believe that meaningful leisure time is an essential part of luxury travel. Our journey balances extraordinary discoveries with opportunities to relax, enjoy our beautiful hotels and lodges, explore independently and experience each destination at your own pace.',
          },
          {
            title: 'Authentic Connections & Extraordinary Moments',
            text: 'From local guides and expert safari rangers to African culinary traditions, cultural celebrations and remarkable wildlife encounters, our experiences are designed to bring guests closer to the spirit and character of Southern Africa.',
          },
          {
            title: 'Small Groups & Personal Attention',
            text: 'With a maximum of 18 guests and a dedicated Peaks2Shores Journey Director accompanying the group throughout the journey, we create an intimate, welcoming environment with personal attention and exceptional support.',
          },
          {
            title: 'Seamlessly Connected',
            text: 'Our journey is designed around carefully coordinated regional flights (included), comfortable ground transportation and expert local support, allowing guests to focus on enjoying their African adventure rather than worrying about the logistics.',
          },
        ],
        closing:
          'We believe the most extraordinary journeys are not measured by the number of places visited, but by the moments that stay with us forever.',
      },
      /* Marc does not want scheduled extensions yet, but guests should know
         they can ask for one: a box to tick in the inquiry and booking forms,
         in his words ("Personalized African Journey Extensions"). */
      addOns: [
        {
          id: 'african-extension',
          label: 'A personalized African extension',
          detail:
            'Additional nights before or after the journey, an extended safari experience or other destinations in Africa',
        },
      ],
    },
  },
  {
    slug: 'swiss-elegance',
    n: 'No. 02',
    title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
    eyebrow: 'Switzerland & the Italian Lakes',
    lead: 'From Lucerne to Milan',
    blurb:
      'From storybook Swiss villages and the high Alps to the shimmering Italian Lakes, ending in stylish Milan. Fewer places, more time to truly be there.',
    country: 'Switzerland & Italy',
    mainCountry: 'Switzerland',
    region: 'Lucerne to Milan',
    coords: [8.31, 47.05],
    route: [
      { name: 'Lucerne', coords: [8.309, 47.05] },
      { name: 'Grindelwald', coords: [8.041, 46.624] },
      { name: 'Montreux', coords: [6.911, 46.431] },
      { name: 'Zermatt', coords: [7.749, 46.02] },
      { name: 'Stresa', coords: [8.538, 45.884] },
      { name: 'Milan', coords: [9.19, 45.464] },
    ],
    days: 13,
    departure: DATES_TBA,
    departureWindow: DATES_TBA,
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Mountains & Lakes', 'Culture', 'Food & Wine'],
    tags: ['Mountains & Lakes', 'Culture'],
    listMedia: 'se-list',
    cardMedia: 'se-card',
    heroMedia: 'se-hero',
    featured: true,
    seo: {
      title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
      description:
        '13 days from Lucerne to Milan for no more than 18 guests: Swiss lakes and Alps, Lake Maggiore and Milan, with an optional 8-night Italian extension.',
    },
    flyer: {
      included: experience,
      marcNote: {
        quote:
          'Switzerland is where my own journey began. Sharing its lakes and mountains, and then the effortless charm of the Italian Lakes and Milan, is one of my greatest joys.',
        approved: false,
      },
      parts: [
        {
          title: 'The magic of Switzerland',
          subtitle: 'Enchanting Lakes, Majestic Alpine Peaks',
          stays: [
            {
              place: 'Lucerne',
              nights: 3,
              tagline: 'Where lakeside elegance meets Alpine beauty.',
              doing: [
                'Wander Lucerne’s charming Old Town and cross its iconic Chapel Bridge.',
                'Cruise across Lake Lucerne, surrounded by sweeping mountain scenery.',
                'Discover the “Queen of the Mountains,” Mount Rigi, and experience Switzerland’s spectacular Alpine panoramas.',
              ],
              media: 'se-lucerne',
            },
            {
              place: 'Grindelwald',
              nights: 2,
              tagline: 'An Alpine retreat beneath the legendary Eiger.',
              doing: [
                'Discover Grindelwald’s picturesque mountain village and spectacular Alpine setting.',
                'Ascend into the Swiss Alps aboard legendary mountain railways and cable cars.',
                'Experience dramatic mountain scenery, scenic walks and unforgettable Alpine adventures.',
              ],
              media: 'se-grindelwald',
            },
            {
              place: 'Montreux',
              nights: 1,
              tagline: 'Timeless elegance along the Swiss Riviera.',
              doing: [
                'Stroll Montreux’s beautiful flower-lined promenade overlooking Lake Geneva.',
                'Discover the UNESCO-listed Lavaux vineyards and savor exceptional Swiss wines.',
                'Enjoy the relaxed charm and spectacular scenery of the Swiss Riviera.',
              ],
              media: 'se-montreux',
            },
            {
              place: 'Zermatt',
              nights: 2,
              tagline: 'Alpine luxury in the shadow of the Matterhorn.',
              doing: [
                'Discover Zermatt’s charming car-free village beneath Switzerland’s most iconic mountain.',
                'Journey into the high Alps for spectacular Matterhorn views and unforgettable panoramas.',
                'Savor exceptional Alpine dining and the timeless atmosphere of this legendary mountain resort.',
              ],
              media: 'se-zermatt',
            },
          ],
        },
        {
          title: 'The Italian Lakes & Milan',
          subtitle: 'La Dolce Vita & Stylish Milan Finale',
          stays: [
            {
              place: 'Stresa & Lake Maggiore',
              nights: 2,
              tagline: 'La dolce vita on the shores of Lake Maggiore.',
              doing: [
                'Cruise across Lake Maggiore to discover the magnificent Borromean Islands and their palace gardens.',
                'Explore charming lakeside villages, elegant villas and spectacular Alpine scenery.',
                'Embrace the Italian lakeside lifestyle, with leisurely lunches and time to unwind.',
              ],
              media: 'se-stresa',
            },
            {
              place: 'Milan',
              nights: 2,
              tagline: 'Where Italian elegance meets cosmopolitan flair.',
              doing: [
                'Discover Milan’s magnificent Duomo and the historic treasures of Italy’s fashion capital.',
                'Explore elegant boutiques, stylish neighborhoods and the city’s vibrant cultural scene.',
                'Celebrate the journey with a memorable farewell evening in the heart of Milan.',
              ],
              media: 'se-milan-flyer',
            },
          ],
        },
      ],
      // Marc's review of 23 Nov 2026: Hotel Schweizerhof Luzern, The Omnia and
      // Villa e Palazzo Aminta in place of the Mandarin Oriental Palace, the
      // Grand Hotel Zermatterhof and Hotel La Palma.
      hotels: [
        {
          place: 'Lucerne',
          name: 'Hotel Schweizerhof Luzern',
          url: 'https://www.schweizerhof-luzern.ch/en',
        },
        {
          place: 'Grindelwald',
          name: 'Hotel Bergwelt Grindelwald',
          // The hotel's own site (www.bergwelt.com answers 503 to every request).
          url: 'https://bergwelt-grindelwald.com/en/',
        },
        {
          place: 'Montreux',
          name: 'Fairmont Le Montreux Palace',
          url: 'https://www.fairmont.com/montreux/',
        },
        { place: 'Zermatt', name: 'The Omnia', url: 'https://the-omnia.com/en' },
        { place: 'Stresa', name: 'Villa e Palazzo Aminta', url: 'https://www.villa-aminta.it/' },
        {
          place: 'Milan',
          name: 'Palazzo Cordusio Gran Meliá',
          url: 'https://www.melia.com/en/hotels/italy/milan/palazzo-cordusio-gran-melia',
        },
      ],
      highlights: [
        'Cross Lucerne’s iconic Chapel Bridge and cruise Lake Lucerne, surrounded by sweeping mountain scenery',
        'Ride legendary mountain railways and cable cars into the Alps beneath the Eiger',
        'Savor exceptional Swiss wines among the UNESCO-listed Lavaux vineyards',
        'Take in the Matterhorn from Zermatt’s charming car-free village',
        'Cruise Lake Maggiore to the Borromean Islands and their palace gardens',
        'Celebrate the journey with a farewell evening in the heart of Milan',
      ],
      extension: {
        tab: 'Italian extension',
        kicker: 'Optional 8-night Italian extension',
        row: 'Continue from Milan with Italy Uncovered',
        tag: '+8 nights',
        title: 'Italy Uncovered',
        sub: 'Emilia-Romagna, Lake Garda & Venice',
        text: 'Continue from Milan into Bologna’s culinary traditions, Italy’s supercar heritage, Lake Garda and a Venetian finale. Also available as a journey on its own.',
        route: [
          { place: 'Bologna & Emilia-Romagna', nights: 3 },
          { place: 'Lake Garda', nights: 2 },
          { place: 'Venice', nights: 3 },
        ],
        adds: 'Adds 8 nights · 21 days in all',
        combo: 'Swiss Elegance + Italy Uncovered',
        slug: 'italy-uncovered',
        cta: 'Explore Italy Uncovered',
        photos: [
          { media: 'ie-bologna-flyer', label: 'Bologna' },
          { media: 'ie-garda', label: 'Lake Garda' },
          { media: 'ac-venice-flyer', label: 'Venice' },
        ],
      },
      link: {
        kicker: 'Optional 8-Night Italian Extension',
        slug: 'italy-uncovered',
        title: 'Italy Uncovered: Emilia-Romagna, Lake Garda & Venice',
        places: 'Bologna, Motor Valley, Lake Garda and Venice',
        text: 'Continue from Milan into Bologna’s culinary traditions, Italy’s supercar heritage, Lake Garda and a Venetian finale. Also available as a journey on its own.',
        cta: 'Explore Italy Uncovered',
      },
      ratesNote: 'Swiss Elegance + Italy Uncovered: rates to be announced.',
      faq: [combineFaq],
    },
  },
  {
    slug: 'italy-uncovered',
    n: 'No. 03',
    title: 'Italy Uncovered: Emilia-Romagna, Lake Garda & Venice',
    eyebrow: 'Optional 8‑Night Italian Extension · or a journey on its own',
    lead: 'From Bologna to Venice',
    blurb:
      'Bologna’s culinary traditions, Italy’s supercar heritage, the villages of Lake Garda and a Venetian finale. Join it after Swiss Elegance, or travel it as a journey of its own.',
    country: 'Italy',
    mainCountry: 'Italy',
    region: 'Bologna to Venice',
    coords: [11.34, 44.49],
    route: [
      { name: 'Bologna', coords: [11.343, 44.494] },
      { name: 'Motor Valley', coords: [10.866, 44.525] },
      { name: 'Lake Garda', coords: [10.735, 45.505] },
      { name: 'Verona', coords: [10.992, 45.438] },
      { name: 'Venice', coords: [12.316, 45.44] },
    ],
    days: 9,
    departure: DATES_TBA,
    departureWindow: DATES_TBA,
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Food & Wine', 'Culture', 'Art & Design'],
    tags: ['Food & Wine', 'Culture'],
    listMedia: 'ie-list',
    cardMedia: 'ie-card',
    heroMedia: 'ie-hero',
    featured: true,
    seo: {
      title: 'Italy Uncovered: Emilia-Romagna, Lake Garda & Venice',
      description:
        '9 days through Bologna, Motor Valley, Lake Garda and Venice for no more than 18 guests, on its own or after Swiss Elegance.',
    },
    flyer: {
      included: experience,
      parts: [
        {
          stays: [
            {
              place: 'Bologna & Emilia-Romagna',
              nights: 3,
              tagline: 'Where Italian craftsmanship meets extraordinary culinary traditions.',
              doing: [
                'Explore Bologna’s medieval streets and a private leather workshop.',
                'Savor Parmigiano Reggiano, Parma ham and Modena’s balsamic vinegar.',
                'Enjoy Ferrari driving thrills or exclusive Pagani discoveries.',
              ],
              media: 'ie-bologna-flyer',
            },
            {
              place: 'Lake Garda',
              nights: 2,
              tagline: 'Lakeside romance, timeless villages and la dolce vita.',
              doing: [
                'Discover romantic Sirmione on a guided walk and lake cruise.',
                'Explore Lake Garda’s picturesque villages and waterfronts.',
                'Unwind amid sweeping lake views and luxurious wellness.',
              ],
              media: 'ie-garda',
            },
            {
              place: 'Venice',
              nights: 3,
              tagline: 'Venetian romance, timeless traditions and unforgettable moments.',
              doing: [
                'Arrive by private water taxi at your 17th-century palazzo and its secret garden.',
                'Meet master gondola makers and enjoy an iconic gondola ride.',
                'Savor local wines and cicchetti on a traditional bacari tour.',
              ],
              media: 'ac-venice-flyer',
            },
          ],
        },
        {
          title: 'Along the way',
          stays: [
            {
              place: 'Motor Valley',
              tagline: 'Italy’s legendary automotive heritage, from Ferrari to Pagani.',
              doing: [
                'Discover the birthplace of Italy’s iconic supercars and the craftsmanship behind them.',
                'Explore Ferrari’s legendary heritage and racing excellence at its museum.',
                'Discover the artistry of Pagani, where innovation meets extraordinary design.',
              ],
              media: 'ie-motor-valley',
            },
            {
              place: 'Valpolicella & Verona',
              tagline: 'Fine wines, timeless romance and Italian charm.',
              doing: [
                'Taste celebrated Amarone wines at historic Valpolicella estates.',
                'Savor an exceptional wine-paired lunch overlooking the vineyards.',
                'Explore romantic Verona, from its Roman Arena to Juliet’s home.',
              ],
              media: 'ie-verona',
            },
          ],
        },
      ],
      hotels: [
        { place: 'Bologna', name: 'Grand Hotel Majestic già Baglioni' },
        { place: 'Lake Garda', name: 'Quellenhof Luxury Resort Lazise' },
        { place: 'Venice', name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi' },
      ],
      extension: {
        tab: 'Swiss Elegance',
        kicker: 'Travel it after Swiss Elegance',
        row: 'Begin in Lucerne with Swiss Elegance',
        before: true,
        tag: '+12 nights',
        title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
        sub: 'From Lucerne to Milan',
        text: 'From storybook Swiss villages and the high Alps to the shimmering Italian Lakes, ending in stylish Milan. Italy Uncovered continues from there.',
        route: [
          { place: 'Lucerne', nights: 3 },
          { place: 'Grindelwald', nights: 2 },
          { place: 'Montreux', nights: 1 },
          { place: 'Zermatt', nights: 2 },
          { place: 'Stresa', nights: 2 },
          { place: 'Milan', nights: 2 },
        ],
        adds: 'Adds 12 nights · 21 days in all',
        combo: 'Swiss Elegance + Italy Uncovered',
        slug: 'swiss-elegance',
        cta: 'Explore Swiss Elegance',
        photos: [
          { media: 'se-lucerne', label: 'Lucerne' },
          { media: 'se-grindelwald', label: 'Grindelwald' },
          { media: 'se-zermatt', label: 'Zermatt' },
          { media: 'se-stresa', label: 'Lake Maggiore' },
        ],
      },
      link: {
        kicker: 'Before this journey',
        slug: 'swiss-elegance',
        title: 'Swiss Elegance, Italian Lakes & Milanese Flair',
        places: 'Lucerne, Grindelwald, Montreux, Zermatt, Stresa and Milan',
        text: 'From storybook Swiss villages and the high Alps to the shimmering Italian Lakes, ending in stylish Milan.',
        cta: 'Begin with Swiss Elegance, Italian Lakes & Milanese Flair',
      },
      ratesNote: 'On its own, or added to Swiss Elegance: rates for both to be announced.',
      faq: [combineFaq],
    },
  },
  {
    slug: 'adriatic-collection',
    n: 'No. 04',
    title: 'The Adriatic Collection',
    eyebrow: 'Italy, Istria and the Dalmatian Coast',
    lead: 'Venice to Dubrovnik',
    blurb:
      'From Venice’s enchanting canals through Istria’s coastal charm and the sun-kissed Dalmatian Coast to the timeless beauty of Dubrovnik.',
    country: 'Italy & Croatia',
    mainCountry: 'Croatia',
    region: 'Venice to Dubrovnik',
    coords: [15.97, 43.51],
    route: [
      { name: 'Venice', coords: [12.316, 45.44] },
      { name: 'Rovinj', coords: [13.638, 45.081] },
      { name: 'Split', coords: [16.44, 43.508] },
      { name: 'Hvar', coords: [16.441, 43.172], by: 'boat' },
      { name: 'Split', coords: [16.44, 43.508], by: 'boat' },
      { name: 'Dubrovnik', coords: [18.094, 42.65] },
    ],
    days: 11,
    departure: DATES_TBA,
    departureWindow: DATES_TBA,
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Coast & Islands', 'Culture', 'Food & Wine'],
    tags: ['Coast & Islands', 'Culture'],
    listMedia: 'ac-list',
    cardMedia: 'ac-card',
    heroMedia: 'ac-hero',
    featured: true,
    seo: {
      title: 'The Adriatic Collection: Venice to Dubrovnik',
      description:
        'An 11-day small luxury group journey from Venice to Dubrovnik through Istria and the Dalmatian Coast, for no more than 18 guests.',
    },
    flyer: {
      included: experience,
      marcNote: {
        quote:
          'The Adriatic has a light and a rhythm unlike anywhere else. From Venice’s canals to Dubrovnik’s ancient walls, this journey is about slowing down and living the coast.',
        approved: false,
      },
      parts: [
        {
          title: 'Venice & Istria',
          subtitle: 'Venetian Romance, Istrian Coastal & Countryside Charm',
          stays: [
            {
              place: 'Venice',
              nights: 2,
              tagline: 'Discover Venice beyond the ordinary.',
              doing: [
                'Arrive in true Venetian style by private water taxi at your 17th-century palazzo in Cannaregio.',
                'Discover Venice’s iconic treasures and hidden corners with your private guide.',
                'Step inside a traditional gondola workshop and meet the artisans preserving this centuries-old craft.',
              ],
              media: 'ac-venice-flyer',
            },
            {
              place: 'Rovinj & Istria',
              nights: 2,
              tagline: 'Where Adriatic beauty meets Istrian charm.',
              doing: [
                'Wander Rovinj’s romantic cobblestone streets overlooking the Adriatic.',
                'Discover medieval Motovun, perched above Istria’s picturesque countryside.',
                'Savor exceptional Istrian wines during an intimate tasting at a local vineyard.',
              ],
              moment:
                'Join a local truffle hunter and his dog in search of Istria’s prized treasures, followed by a memorable countryside lunch.',
              media: 'ac-istria',
            },
          ],
        },
        {
          title: 'The Dalmatian Coast',
          subtitle: 'The Magic of the Dalmatian Coast',
          stays: [
            {
              place: 'Split & the Dalmatian Coast',
              nights: 3,
              tagline: 'Ancient history meets Adriatic island magic.',
              doing: [
                'Discover the spectacular waterfalls of Krka National Park on a memorable excursion from Split.',
                'Step back 1,700 years exploring Split’s remarkable Diocletian’s Palace.',
                'Set sail on a private speedboat adventure to glamorous Hvar and the stunning Pakleni Islands.',
              ],
              media: 'ac-split',
            },
            {
              place: 'Dubrovnik',
              nights: 3,
              tagline: 'The timeless jewel of the Adriatic.',
              doing: [
                'Wander Dubrovnik’s UNESCO-listed Old Town and walk its legendary medieval walls.',
                'Raise a glass atop Mount Srđ, with spectacular views over Dubrovnik and the Adriatic.',
                'Enjoy time to explore at your leisure before a memorable farewell dinner within Dubrovnik’s ancient walls.',
              ],
              media: 'ac-dubrovnik',
            },
          ],
        },
      ],
      hotels: [
        { place: 'Venice', name: 'NH Collection Venezia Grand Hotel Palazzo dei Dogi' },
        {
          place: 'Rovinj',
          name: 'Grand Park Hotel Rovinj',
          credit: 'Photo: Maistra Hospitality Group',
        },
        { place: 'Split', name: 'Hotel Ambasador Split' },
        { place: 'Dubrovnik', name: 'Hotel Excelsior Dubrovnik' },
      ],
    },
  },
  /*
   * La Dolce Vita in Southern Italy, from Marc's email of 27 November 2026
   * ("LA DOLCE VITA IN SOUTHERN ITALY"), built like Swiss Elegance and The
   * Soul of Sicily, with his decisions of 28 November (Ishika's change list,
   * item 7), which override the email: the hotels are named (Sorrento most
   * likely the Hilton Sorrento Palace, Capri Hotel Punta Tragara, under his
   * hotel disclaimer); the Vatican visit with the Sistine Chapel is included
   * and no after-hours visit is promised; Michelin-starred dining is one
   * general line in the highlights, with no restaurant or day named (so Day 6
   * and "An Evening of Culinary Excellence in Sorrento" no longer say
   * Michelin); and the Day 10 transfer from Naples port to Naples Airport is
   * included. Both 2027 departures are his; the price is to be announced, and
   * no guest count is ever shown. Every other word is Marc's own.
   */
  {
    slug: 'dolce-vita-southern-italy',
    n: 'No. 05',
    title: 'Experience La Dolce Vita in Southern Italy',
    eyebrow: 'Puglia, Basilicata, Sorrento, Amalfi Coast & Capri',
    lead: 'From Puglia to Capri',
    blurb:
      'From the enchanting trulli of Alberobello and the extraordinary stone-carved city of Matera to the elegant Baroque streets of Lecce, the Amalfi Coast and the legendary island of Capri. An invitation to live la dolce vita.',
    country: 'Italy',
    mainCountry: 'Italy',
    region: 'Puglia to Capri',
    coords: [16.2, 40.7],
    /* The stays in order, with Matera as a day out from Fasano (so the route
       returns there) and Monopoli and Polignano a Mare as a stop on the way
       to Lecce; then west across Southern Italy to Sorrento, and to Capri by
       private motorboat. Alberobello and Ostuni, also days out from Fasano,
       lie too close to it to be told apart on the map. */
    route: [
      { name: 'Fasano', coords: [17.358, 40.836] },
      { name: 'Matera', coords: [16.604, 40.666] },
      { name: 'Fasano', coords: [17.358, 40.836] },
      { name: 'Polignano a Mare', coords: [17.219, 40.995] },
      { name: 'Lecce', coords: [18.172, 40.352] },
      { name: 'Sorrento', coords: [14.375, 40.626] },
      { name: 'Capri', coords: [14.243, 40.551], by: 'boat' },
    ],
    days: 10,
    departure: 'May & October 2027',
    departureWindow: 'May 8 – 17 or October\u00a02 – 11, 2027',
    departureISO: '2027-05-08',
    departureMonths: ['2027-05', '2027-10'],
    departures: [
      { start: '2027-05-08', end: '2027-05-17' },
      { start: '2027-10-02', end: '2027-10-11' },
    ],
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Coast & Islands', 'Food & Wine', 'Culture'],
    tags: ['Coast & Islands', 'Food & Wine'],
    listMedia: 'dv-list',
    cardMedia: 'dv-card',
    heroMedia: 'dv-hero',
    featured: true,
    seo: {
      title: 'Experience La Dolce Vita in Southern Italy',
      description:
        '10 days from Puglia to Capri for no more than 18 guests: Alberobello, Matera, Lecce, the Amalfi Coast and Capri, with an optional three-night Rome extension.',
    },
    flyer: {
      included: experience,
      tagline: 'From Puglia to the Amalfi Coast and the Allure of Capri',
      intro: [
        'There is a certain magic to Southern Italy — a place where life unfolds a little more slowly, where centuries-old traditions remain part of everyday life, and where the simple pleasures of a beautiful meal, a conversation, or a moment overlooking the Mediterranean become extraordinary memories.',
        'Our journey begins among the ancient olive groves, whitewashed villages and sun-drenched landscapes of Puglia, where authentic Italian hospitality and timeless traditions invite us to embrace a different rhythm of life.',
        'From the enchanting trulli of Alberobello and the extraordinary stone-carved city of Matera to the elegant Baroque streets of Lecce, we discover a Southern Italy rich in character, craftsmanship and culinary heritage.',
        'We then journey west to the spectacular Sorrentine Peninsula and the Amalfi Coast, where colorful villages cling to dramatic cliffs, hidden cultural treasures await discovery, and unforgettable meals celebrate the flavors of the Mediterranean.',
        'Our journey culminates on the legendary island of Capri, where turquoise waters, iconic coastal landscapes, elegant boutiques and leisurely afternoons capture the very essence of la dolce vita.',
        'For those wishing to continue their Italian adventure, an optional three-night extension takes us through ancient Pompeii to the Eternal City of Rome. Alternatively, or in combination with Rome, guests may continue their discovery with our complementary journey, The Soul of Sicily.',
        'Thoughtfully paced, personally curated and enriched by exceptional hospitality, meaningful encounters and unforgettable experiences, this journey is an invitation to discover Southern Italy not simply as a destination, but as a way of life.',
      ],
      parts: [
        {
          title: 'Puglia & Basilicata',
          subtitle: 'Ancient Olive Groves, Whitewashed Villages & Baroque Lecce',
          stays: [
            {
              place: 'Fasano & the Valle d’Itria',
              nights: 3,
              tagline: 'Where la dolce vita begins.',
              doing: [
                'Discover the enchanting trulli of Alberobello and the whitewashed beauty of Ostuni, with a leisurely lunch at a traditional Puglian masseria.',
                'Explore Matera, a city carved in stone, with an expert local guide, followed by a memorable gourmet lunch.',
                'Unwind at Borgo Egnazia, surrounded by ancient olive groves, with time to relax by the pool.',
              ],
              days: [
                {
                  n: 1,
                  title: 'Welcome to Puglia',
                  subtitle: 'Where la dolce vita begins',
                  text: 'Welcome to Southern Italy!\n\nUpon arrival in Bari, enjoy a comfortable transfer through the beautiful Puglian countryside to our handpicked luxury retreat near Fasano.\n\nSurrounded by ancient olive groves and inspired by the region’s timeless architectural traditions, our hotel offers the perfect introduction to the relaxed elegance of Southern Italy.\n\nThe afternoon is yours to settle in, unwind and begin embracing the slower rhythm of Puglian life.\n\nThis evening, we come together for a special Peaks2Shores welcome dinner, celebrating the beginning of our journey with wonderful local cuisine, Italian wines and new friendships.',
                  overnight: 'Borgo Egnazia, Fasano',
                  meals: 'Welcome dinner',
                },
                {
                  n: 2,
                  title: 'Trulli, Whitewashed Villages & Puglian Traditions',
                  subtitle: 'Discovering the soul of the Valle d’Itria',
                  text: 'Today, we explore the enchanting landscapes and traditions of Puglia.\n\nDiscover Alberobello, renowned for its extraordinary collection of traditional conical-roofed trulli, before continuing to Ostuni, the beautiful White City overlooking the surrounding olive groves and Adriatic countryside.\n\nAlong the way, gain a deeper appreciation for the region’s architecture, traditions and authentic way of life.\n\nA leisurely lunch at a traditional masseria introduces us to the flavors and warm hospitality of rural Puglia.\n\nWe return to our hotel with time to enjoy its beautiful surroundings, relax by the pool or simply savor an afternoon at leisure.',
                  overnight: 'Borgo Egnazia, Fasano',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 3,
                  title: 'Matera: The City Carved in Stone',
                  subtitle: 'A journey through thousands of years of history',
                  text: 'Today takes us beyond Puglia into the neighboring region of Basilicata to discover extraordinary Matera.\n\nWith its ancient cave dwellings, stone-carved churches and dramatic ravine setting, Matera offers one of Italy’s most remarkable cultural landscapes.\n\nAccompanied by an expert local guide, we explore the fascinating Sassi districts and discover how generations of inhabitants have shaped this remarkable city.\n\nOur experience continues with a carefully selected gourmet lunch celebrating the culinary creativity and traditions of Southern Italy.\n\nReturn to our Puglian retreat for a relaxed evening at leisure.',
                  overnight: 'Borgo Egnazia, Fasano',
                  meals: 'Breakfast and lunch',
                },
              ],
              media: 'dv-fasano',
            },
            {
              place: 'Monopoli & Polignano a Mare',
              tagline: 'Coastal beauty and Mediterranean flavors.',
              doing: [
                'Experience the authentic charm of Monopoli, with its picturesque harbor and atmospheric historic streets.',
                'Discover Polignano a Mare, dramatically perched above the turquoise waters of the Adriatic.',
                'Enjoy a beautiful seafood lunch celebrating the region’s coastal culinary traditions.',
              ],
              media: 'dv-monopoli',
            },
            {
              place: 'Lecce',
              nights: 2,
              tagline: 'Baroque beauty and the art of living well.',
              doing: [
                'Discover Lecce’s magnificent Baroque heritage, from its churches and elegant streets to its atmospheric piazzas.',
                'Meet local artisans preserving the traditional craft of papier-mâché, and sample pasticciotto and Leccese coffee.',
                'Gather for a special dinner in an atmospheric historic setting.',
              ],
              days: [
                {
                  n: 4,
                  title: 'Along the Adriatic: Monopoli, Polignano & Lecce',
                  subtitle: 'Coastal beauty and Mediterranean flavors',
                  text: 'Leaving our countryside retreat behind, we discover two of Puglia’s most captivating coastal destinations.\n\nExperience the authentic charm of Monopoli, with its picturesque harbor and atmospheric historic streets, before continuing to Polignano a Mare, dramatically perched above the turquoise waters of the Adriatic.\n\nEnjoy a beautiful seafood lunch celebrating the region’s coastal culinary traditions before continuing south to Lecce.\n\nOften referred to as the Florence of the South, Lecce welcomes us with its elegant architecture, atmospheric piazzas and unmistakable Southern Italian character.\n\nThe evening is yours to discover the city independently.',
                  overnight: 'Patria Palace, Lecce',
                  meals: 'Breakfast and lunch',
                },
                {
                  n: 5,
                  title: 'Lecce: Baroque Beauty & the Art of Living Well',
                  subtitle: 'Craftsmanship, culture and time to wander',
                  text: 'This morning, we discover the architectural and cultural treasures of Lecce, a city celebrated for its extraordinary Baroque heritage.\n\nBeyond its magnificent churches and elegant streets, we connect with local traditions through a papier-mâché artisan experience and discover some of Lecce’s beloved culinary specialties, including traditional pasticciotto and Leccese coffee.\n\nThe afternoon is intentionally left at leisure, offering time to explore charming boutiques, enjoy a coffee in a historic piazza or simply relax at our beautiful hotel.\n\nThis evening, we gather for a special dining experience in an atmospheric historic palace or secret garden setting, celebrating the elegance and hospitality of Lecce.',
                  overnight: 'Patria Palace, Lecce',
                  meals: 'Breakfast and dinner',
                },
              ],
              media: 'dv-lecce',
            },
          ],
        },
        {
          title: 'Sorrento, the Amalfi Coast & Capri',
          subtitle: 'Colorful Villages, Dramatic Cliffs & the Allure of Capri',
          stays: [
            {
              place: 'Sorrento & the Amalfi Coast',
              nights: 2,
              tagline: 'Beyond the picture postcard.',
              doing: [
                'Discover Sorrento’s lively pedestrian streets, charming boutiques and inviting cafés.',
                'Journey through Amalfi, Positano and Ravello, combining iconic Mediterranean scenery with discoveries beyond the traditional sightseeing experience.',
                'Explore Amalfi’s centuries-old papermaking traditions and the remarkable Roman villa hidden beneath the streets of Positano.',
              ],
              days: [
                {
                  n: 6,
                  title: 'From Puglia to the Sorrentine Peninsula',
                  subtitle: 'A new chapter of our Southern Italian adventure',
                  text: 'Today, we leave the landscapes of Puglia behind and journey west across Southern Italy toward the beautiful Sorrentine Peninsula.\n\nUpon arrival in Sorrento, the afternoon is yours to enjoy at your own pace.\n\nDiscover its lively pedestrian streets, charming boutiques and inviting cafés, or simply relax at our hotel and take in the Mediterranean atmosphere.\n\nThis evening, we celebrate our arrival with a memorable dining experience, introducing us to the exceptional culinary traditions of Campania.',
                  overnight: 'Hilton Sorrento Palace, Sorrento',
                  meals: 'Breakfast and dinner',
                },
                {
                  n: 7,
                  title: 'The Amalfi Coast: Beyond the Picture Postcard',
                  subtitle: 'Dramatic landscapes and hidden cultural treasures',
                  text: 'Few coastlines capture the imagination quite like the Amalfi Coast.\n\nToday, we discover the spectacular landscapes, colorful villages and extraordinary cultural heritage that have made this stretch of Italy legendary.\n\nOur journey takes us through Amalfi, Positano and Ravello, combining iconic Mediterranean scenery with fascinating discoveries beyond the traditional sightseeing experience.\n\nExplore Amalfi’s centuries-old papermaking traditions and discover the remarkable Roman villa hidden beneath the streets of Positano.\n\nA carefully selected lunch celebrates the flavors of the region before we return to Sorrento for an evening at leisure.',
                  overnight: 'Hilton Sorrento Palace, Sorrento',
                  meals: 'Breakfast and lunch',
                },
              ],
              media: 'dv-amalfi-coast',
            },
            {
              place: 'Capri',
              nights: 2,
              tagline: 'The allure of an extraordinary island.',
              doing: [
                'Cross the Mediterranean by private motorboat, with thoughtfully coordinated transfers and luggage handling.',
                'Discover Capri from the sea aboard traditional private gozzo boats, around the iconic Faraglioni.',
                'Experience the island your way before a memorable farewell celebration.',
              ],
              days: [
                {
                  n: 8,
                  title: 'Capri: Arriving in Style',
                  subtitle: 'The allure of an extraordinary island',
                  text: 'Today, our journey takes us across the Mediterranean to the legendary island of Capri.\n\nTravel by private motorboat, with thoughtfully coordinated luggage handling and arrival arrangements, allowing us to begin our island experience in comfort and style.\n\nUpon arrival, settle into our handpicked Capri retreat and enjoy the remainder of the day entirely at your own pace.\n\nPerhaps explore the island’s elegant boutiques, discover the charming streets around the Piazzetta, enjoy a leisurely aperitivo or simply relax and take in the extraordinary Mediterranean surroundings.\n\nCapri is a destination to be savored, not rushed.',
                  overnight: 'Hotel Punta Tragara, Capri',
                  meals: 'Breakfast',
                },
                {
                  n: 9,
                  title: 'Capri: Your Island, Your Way',
                  subtitle: 'Turquoise waters, timeless glamour and a farewell to remember',
                  text: 'Experience Capri from the sea aboard traditional private gozzo boats, discovering its spectacular coastline, dramatic cliffs and iconic Faraglioni rock formations.\n\nThe remainder of the day is yours to experience the island in your own way.\n\nExplore Capri Town or Anacapri, browse elegant boutiques, enjoy a leisurely lunch, discover a beautiful walking trail or simply spend time relaxing at our hotel.\n\nOur Peaks2Shores Journey Director will be available to help personalize your experience.\n\nThis evening, we come together for a memorable farewell celebration, beginning with an aperitivo and continuing with wonderful Italian cuisine in a beautiful Capri setting.\n\nA fitting finale to our journey through Southern Italy and a celebration of everything that makes la dolce vita so special.',
                  overnight: 'Hotel Punta Tragara, Capri',
                  meals: 'Breakfast and farewell dinner',
                },
                {
                  n: 10,
                  title: 'Arrivederci, Southern Italy',
                  subtitle: 'Until we meet again',
                  text: 'Following breakfast, depart Capri by private motorboat for the port of Naples, where your transfer from the port to Naples Airport is included for guests concluding their Southern Italian journey.\n\nFor those wishing to continue their Italian adventure, our optional three-night Rome extension begins today with an extraordinary discovery of ancient Pompeii.\n\nGuests wishing to explore Sicily may also continue their adventure with our complementary Peaks2Shores journey, The Soul of Sicily.',
                  meals: 'Breakfast',
                },
              ],
              media: 'dv-capri',
            },
          ],
        },
      ],
      hotels: [
        { place: 'Fasano', name: 'Borgo Egnazia', url: 'https://www.borgoegnazia.com/' },
        { place: 'Lecce', name: 'Patria Palace', url: 'https://patriapalace.com/en/' },
        {
          place: 'Sorrento',
          name: 'Hilton Sorrento Palace',
          url: 'https://www.hiltonsorrentopalace.it/en/',
        },
        {
          place: 'Capri',
          name: 'Hotel Punta Tragara',
          url: 'https://www.manfredihotels.com/en/punta-tragara/',
        },
      ],
      // Marc's disclaimer, word for word ("As with Sicily, please include our
      // standard accommodation disclaimer").
      hotelsNote:
        'Our featured hotels have been carefully selected to reflect the character, quality and philosophy of each Peaks2Shores journey. All accommodations are subject to availability at the time of confirmation and may be replaced with carefully selected alternatives of comparable quality and character.',
      highlights: [
        'Discover the trulli of Alberobello and the White City of Ostuni, with lunch at a traditional Puglian masseria',
        'Explore Matera’s ancient Sassi, a city carved in stone, with an expert local guide',
        'Wander Lecce’s Baroque streets and meet the artisans who keep its papier-mâché tradition alive',
        'Discover Amalfi, Positano and Ravello, and treasures beyond the picture postcard',
        'Arrive on Capri by private motorboat and see the Faraglioni from a traditional gozzo boat',
        'Savor exceptional Southern Italian cuisine, including Michelin-starred dining, from a welcome dinner in Puglia to a farewell evening on Capri',
      ],
      signature: {
        intro:
          'This is not simply a journey through Southern Italy. It is an invitation to live la dolce vita.',
        items: [
          {
            title: 'The Timeless Charm of Puglia',
            text: 'Discover the enchanting trulli of Alberobello, the whitewashed beauty of Ostuni and the timeless landscapes of the Valle d’Itria, complemented by a leisurely lunch at a traditional Puglian masseria.',
            media: 'dv-sig-puglia',
            pillar: 'discover',
          },
          {
            title: 'Matera – A City Carved in Stone',
            text: 'Explore one of Italy’s most extraordinary destinations with an expert local guide, discovering ancient cave dwellings, remarkable architecture and centuries of history, followed by a memorable gourmet lunch.',
            media: 'dv-sig-matera',
            pillar: 'discover',
          },
          {
            title: 'Along the Adriatic',
            text: 'Experience the authentic coastal charm of Monopoli and the dramatic beauty of Polignano a Mare, where whitewashed buildings overlook turquoise waters and a leisurely seafood lunch celebrates the flavors of the Adriatic.',
            media: 'dv-sig-adriatic',
            pillar: 'taste',
          },
          {
            title: 'Lecce – The Art of Southern Italian Living',
            text: 'Discover Lecce’s magnificent Baroque architecture, meet local artisans preserving the traditional craft of papier-mâché, and sample beloved local specialties before enjoying a special dinner in an atmospheric historic setting.',
            media: 'dv-sig-lecce',
            pillar: 'connect',
          },
          {
            title: 'An Evening of Culinary Excellence in Sorrento',
            text: 'Celebrate our arrival on the Sorrentine Peninsula with an exceptional dining experience, showcasing the creativity, flavors and culinary heritage of Southern Italy.',
            media: 'dv-sig-sorrento',
            pillar: 'taste',
          },
          {
            title: 'Beyond the Icons of the Amalfi Coast',
            text: 'Discover the legendary beauty of Amalfi, Positano and Ravello while exploring some of the coast’s lesser-known cultural treasures, including Amalfi’s historic papermaking traditions and the remarkable ancient Roman villa hidden beneath Positano.',
            media: 'dv-sig-amalfi',
            pillar: 'discover',
          },
          {
            title: 'Arriving in Capri in Style',
            text: 'Cross the Mediterranean by private motorboat, with thoughtfully coordinated transfers and luggage handling, for an effortless arrival on one of the world’s most celebrated islands.',
            media: 'dv-sig-capri-arrival',
            pillar: 'adventure',
          },
          {
            title: 'Capri from the Sea',
            text: 'Discover Capri from an entirely different perspective aboard traditional private gozzo boats, exploring its dramatic coastline, hidden coves and iconic Faraglioni rock formations.',
            media: 'dv-sig-capri-sea',
            pillar: 'adventure',
          },
          {
            title: 'A Farewell to Remember',
            text: 'Celebrate our Southern Italian adventure with a beautiful Capri farewell evening, combining an aperitivo, exceptional Italian cuisine and the unmistakable atmosphere of this legendary Mediterranean island.',
            media: 'dv-sig-farewell',
            pillar: 'connect',
          },
        ],
      },
      difference: {
        items: [
          {
            title: 'Thoughtfully Paced',
            text: 'We believe that luxury is not measured by how much we can fit into a day, but by the quality of the moments we create. Our journey balances extraordinary discoveries with meaningful time to relax, explore independently and enjoy the beautiful hotels we have selected.',
          },
          {
            title: 'Authentic Connections',
            text: 'From local artisans and traditional masserie to the culinary heritage of Puglia and Campania, our experiences are designed to bring guests closer to the people, traditions and stories that define Southern Italy.',
          },
          {
            title: 'Exceptional Hotels as Part of the Journey',
            text: 'Our hotels are more than places to sleep. They are an essential part of the experience — beautiful sanctuaries where guests can unwind, reconnect and enjoy their surroundings.',
          },
          {
            title: 'Small Groups, Meaningful Experiences',
            text: 'With a maximum of 18 guests, our intimate group format allows for more personal encounters, greater flexibility and a relaxed, welcoming atmosphere.',
          },
          {
            title: 'The Freedom to Make It Your Own',
            text: 'Whether enjoying additional time in Capri, extending your journey to Rome, continuing to Sicily or arranging a personalized Italian adventure, our guests have the flexibility to experience Italy in a way that feels right for them.',
          },
        ],
        closing:
          'It’s not about seeing more of the world. It’s about the moments that bring a journey to life.',
      },
      // Marc: "guests should be able to indicate their interest in the Rome
      // extension and the Sicily journey directly from the Southern Italy
      // journey page"; the main journey stays the product booked.
      addOns: [
        {
          id: 'rome-extension',
          label: 'Optional Rome Extension (3 nights, with Pompeii)',
          detail: 'May 17 – 20 or October 11 – 14, 2027',
        },
        {
          id: 'soul-of-sicily',
          label: 'Continue to The Soul of Sicily',
          detail: 'May 22 – 29, 2027 (autumn dates to be announced)',
        },
      ],
      addOn: {
        id: 'rome-extension',
        tab: 'Rome extension',
        kicker: 'Optional Rome Extension',
        title: 'The Eternal City',
        sub: 'History, Elegance & La Dolce Vita',
        intro: [
          'Few cities bring together history, culture, art, architecture and the pleasures of everyday life quite like Rome.',
          'Our optional three-night extension invites guests to continue their Italian adventure from the shores of Capri through ancient Pompeii to the magnificent Eternal City.',
          'Combining expertly guided discoveries of Rome’s extraordinary heritage with meaningful time to explore independently, this extension offers the perfect opportunity to experience one of the world’s most captivating cities at a thoughtfully relaxed pace.',
        ],
        days: [
          {
            n: 10,
            title: 'From Capri to Rome via Ancient Pompeii',
            subtitle: 'From Mediterranean shores to the Eternal City',
            text: 'Depart Capri by private motorboat and continue to Pompeii, one of the world’s most extraordinary archaeological treasures.\n\nAccompanied by an expert local guide, discover the remarkably preserved remains of this ancient Roman city and gain fascinating insights into everyday life nearly two thousand years ago.\n\nFollowing lunch, continue to Rome and settle into our elegant hotel.\n\nThe remainder of the evening is yours to begin discovering the Eternal City.',
            overnight: 'Anantara Palazzo Naiadi Rome',
            meals: 'Breakfast and lunch',
          },
          {
            n: 11,
            title: 'Ancient Rome, Curated',
            subtitle: 'Discovering the extraordinary legacy of an empire',
            text: 'This morning, discover the magnificent heritage of ancient Rome with an expert local guide.\n\nExplore the iconic Colosseum and Roman Forum, bringing to life the remarkable stories, personalities and events that shaped one of history’s greatest civilizations.\n\nThe afternoon is intentionally left at leisure.\n\nDiscover Rome’s beautiful piazzas, elegant shopping streets, hidden cafés and atmospheric neighborhoods, or simply enjoy the comfort of our exceptional hotel.',
            overnight: 'Anantara Palazzo Naiadi Rome',
            meals: 'Breakfast',
          },
          {
            n: 12,
            title: 'The Vatican & Roman La Dolce Vita',
            subtitle: 'Extraordinary art and the freedom to explore',
            text: 'Enjoy a leisurely day discovering Rome at your own pace, from its beautiful fountains and historic streets to its wonderful culinary scene and elegant boutiques.\n\nOur Vatican experience, included in the extension, reveals some of the world’s most extraordinary artistic and cultural treasures, including the magnificent Sistine Chapel.',
            overnight: 'Anantara Palazzo Naiadi Rome',
            meals: 'Breakfast',
          },
          {
            n: 13,
            title: 'Arrivederci, Roma',
            text: 'Following breakfast, enjoy a comfortable transfer to Rome Airport for your onward journey.\n\nFor guests continuing to Sicily, our Peaks2Shores team can assist with personalized arrangements to seamlessly connect both journeys.',
            meals: 'Breakfast',
          },
        ],
        hotel: {
          name: 'Anantara Palazzo Naiadi Rome',
          place: 'Rome',
          nights: 3,
          hotelId: 'anantara-palazzo-naiadi-rome',
        },
        photos: [
          { media: 'dv-rome-pompeii', label: 'Pompeii' },
          { media: 'dv-rome-colosseum', label: 'The Colosseum' },
          { media: 'dv-rome-vatican', label: 'The Vatican' },
          { media: 'dv-rome-piazza', label: 'Piazza Navona' },
        ],
        adds: 'Adds 3 nights · 13 days in all',
        dates: ['May 17 – 20, 2027', 'October 11 – 14, 2027'],
        cta: 'Speak With Our Journey Specialists',
      },
      combinations: {
        title: 'Experience Southern Italy Your Way',
        intro:
          'Our two complementary signature Southern Italian journeys can be experienced independently or combined, with or without the optional Rome extension.',
        options: [
          {
            title: 'Experience La Dolce Vita in Southern Italy',
            length: '10 days / 9 nights',
            text: 'Puglia, Matera, Lecce, Sorrento, Amalfi Coast and Capri.',
          },
          {
            title: 'Southern Italy & Rome',
            length: '13 days / 12 nights',
            text: 'Our signature Southern Italy journey followed by three nights in the Eternal City, including Pompeii.',
            href: '#rome-extension',
            cta: 'Discover Our Rome Extension',
          },
          {
            title: 'Southern Italy & Sicily',
            length: '10 + 8 days',
            text: 'Combine our two signature journeys, experiencing the extraordinary diversity of Southern Italy and Sicily, with personalized arrangements between the journeys.',
            href: '/journeys/soul-of-sicily',
            cta: 'Explore The Soul of Sicily',
          },
          {
            title: 'The Ultimate Southern Italian Experience',
            length: '22 days',
            text: 'Combine Southern Italy, our three-night Rome extension and The Soul of Sicily into one extraordinary 22-day Italian adventure, including the transition between Rome and Sicily.',
            href: '/journeys/soul-of-sicily',
            cta: 'Explore The Soul of Sicily',
          },
        ],
        dates: [
          {
            season: 'Spring 2027',
            rows: [
              { dates: 'May 8 – 17', label: 'Experience La Dolce Vita in Southern Italy' },
              { dates: 'May 17 – 20', label: 'Optional Rome Extension', kind: 'optional' },
              {
                dates: 'May 20 – 22',
                label: 'Independent or personalized transition arrangements',
                kind: 'between',
              },
              { dates: 'May 22 – 29', label: 'The Soul of Sicily' },
            ],
          },
          {
            season: 'Autumn 2027',
            rows: [
              { dates: 'October 2 – 11', label: 'Experience La Dolce Vita in Southern Italy' },
              { dates: 'October 11 – 14', label: 'Optional Rome Extension', kind: 'optional' },
              // Sicily's autumn departure waits for Marc's approval.
              { dates: 'To be announced', label: 'The Soul of Sicily' },
            ],
          },
        ],
        closing:
          'Why let your Italian adventure end here? Experience either journey independently or combine them for an unforgettable Southern Italian adventure, with or without our optional Rome extension.',
      },
      link: {
        kicker: 'Continue your discovery',
        slug: 'soul-of-sicily',
        title: 'The Soul of Sicily',
        places: 'Palermo, Agrigento and Taormina',
        text: 'Continue your discovery of Southern Italy with The Soul of Sicily, our beautifully curated eight-day journey through Palermo, Agrigento and Taormina. From Sicily’s extraordinary cultural heritage and ancient temples to its remarkable culinary traditions, volcanic landscapes and Mediterranean coastline, this complementary journey offers an entirely different perspective on the Italian way of life.',
        cta: 'Explore The Soul of Sicily',
      },
      ratesNote: 'With the optional Rome extension: rates to be announced.',
      faq: [
        {
          question: 'Can I combine this journey with Rome or The Soul of Sicily?',
          answer:
            'Yes. Experience either journey independently or combine them, with or without our optional three-night Rome extension. For guests combining both journeys, our team can assist with the additional accommodation, transportation and personalized experiences required between them.',
        },
      ],
    },
  },
  /*
   * The Soul of Sicily, from Marc's brief of 27 November 2026 (his email, with
   * the Liberty Sicily itinerary of 22-29 May 2027). The first departure is
   * set; its rate and the second departure (2-9 October 2027) wait for Marc's
   * approval, so neither is shown. Its day-by-day is Marc's own wording.
   */
  {
    slug: 'soul-of-sicily',
    n: 'No. 06',
    title: 'The Soul of Sicily',
    eyebrow: 'Palermo, Cefalù, Agrigento & Taormina',
    lead: 'From Palermo to Taormina',
    blurb:
      'Palermo’s palaces and markets, the golden mosaics of Monreale, the Greek temples of Agrigento and Taormina above the sea, with Mount Etna beyond. Fewer places, more time to discover Sicily at your own pace.',
    country: 'Italy',
    mainCountry: 'Italy',
    region: 'Palermo to Taormina',
    coords: [14.2, 37.6],
    route: [
      { name: 'Palermo', coords: [13.361, 38.116] },
      { name: 'Cefalù', coords: [14.022, 38.039] },
      { name: 'Agrigento', coords: [13.585, 37.291] },
      { name: 'Taormina', coords: [15.287, 37.852] },
    ],
    days: 8,
    departure: 'May 2027',
    departureWindow: 'May 22 – 29, 2027',
    departureISO: '2027-05-22',
    departureMonths: ['2027-05'],
    departures: [{ start: '2027-05-22', end: '2027-05-29' }],
    group: groupSizeLabel,
    groupMax: MAX_GUESTS,
    hostedByMarc: false,
    who: [],
    inspire: ['Culture', 'Food & Wine', 'Coast & Islands'],
    tags: ['Culture', 'Food & Wine'],
    listMedia: 'sc-list',
    cardMedia: 'sc-card',
    heroMedia: 'sc-hero',
    featured: true,
    seo: {
      title: 'The Soul of Sicily',
      description:
        '8 days in Sicily for no more than 18 guests: Palermo, Monreale after hours, Cefalù, the Valley of the Temples at sunset, Taormina and Mount Etna.',
    },
    flyer: {
      included: experience,
      parts: [
        {
          stays: [
            {
              place: 'Palermo',
              nights: 2,
              tagline: 'Aristocratic palaces, golden mosaics and vibrant markets.',
              doing: [
                'Discover the Palatine Chapel, Palermo’s historic streets and its street-food markets.',
                'Step behind the doors of Palazzo Gangi for a private encounter with Sicilian nobility.',
                'See the golden mosaics of Monreale Cathedral on a specially arranged evening visit.',
              ],
              days: [
                {
                  n: 1,
                  title: 'Welcome to Sicily',
                  text: 'Arrive in Palermo, where a private transfer takes you to your elegant hotel in the heart of the city. Enjoy time to settle in, relax after your journey or take a first leisurely stroll through Palermo before coming together for a welcoming Sicilian dinner with your fellow travelers.',
                },
                {
                  n: 2,
                  title: 'Palermo’s Hidden Treasures & Monreale After Hours',
                  text: 'Discover the fascinating cultural heritage of Palermo, from its magnificent Palatine Chapel and historic streets to its vibrant markets, where traditional street-food specialties introduce you to the authentic flavors of the island. Step behind the doors of Palazzo Gangi for a private encounter with Palermo’s aristocratic heritage before concluding the day with a specially arranged evening visit to the magnificent Cathedral of Monreale.',
                },
              ],
              media: 'sc-palermo',
            },
            {
              place: 'Cefalù',
              tagline: 'A Mediterranean gem on Sicily’s northern coast.',
              doing: [
                'Explore Cefalù’s picturesque fishing harbor and medieval streets.',
                'Discover its magnificent Norman cathedral, a UNESCO World Heritage Site.',
                'Take time to wander at your own pace before a delightful lunch.',
              ],
              media: 'sc-cefalu',
            },
            {
              place: 'Agrigento',
              nights: 2,
              tagline: 'Sicilian traditions and ancient Greek wonders.',
              doing: [
                'Stay within the UNESCO-listed Valley of the Temples, near the Temple of Concordia.',
                'Cook in the Sicilian countryside and learn the art of homemade limoncello.',
                'Explore the Valley of the Temples as the afternoon light softens.',
              ],
              days: [
                {
                  n: 3,
                  title: 'Cefalù – A Mediterranean Gem',
                  text: 'Journey along Sicily’s northern coast to the enchanting seaside town of Cefalù. Discover its picturesque fishing harbor, medieval streets and magnificent Norman cathedral, with time to soak up the atmosphere and explore independently. Following a delightful lunch, continue to Agrigento and settle into your extraordinary hotel within the historic landscape of the Valley of the Temples.',
                },
                {
                  n: 4,
                  title: 'Sicilian Traditions & Ancient Wonders',
                  text: 'Immerse yourself in the culinary traditions of Sicily during a hands-on cooking experience in the countryside. Discover seasonal ingredients, prepare fresh pasta and traditional Sicilian dishes, and learn the art of making homemade limoncello. Later, as the afternoon light softens, explore the remarkable Valley of the Temples, where ancient Greek temples stand as timeless reminders of Sicily’s extraordinary past.',
                },
              ],
              media: 'sc-agrigento',
            },
            {
              place: 'Taormina',
              nights: 3,
              tagline: 'Timeless beauty between Mount Etna and the Ionian Sea.',
              doing: [
                'Arrive by the sea, after lunch aboard a private boat on the Ionian Sea.',
                'Explore Mount Etna by 4x4, make granita and lunch at an Etna winery.',
                'Discover the Teatro Antico, then an afternoon at leisure and a farewell dinner.',
              ],
              days: [
                {
                  n: 5,
                  title: 'Across Sicily – Arriving in Taormina by the Sea',
                  text: 'Travel across the island toward Sicily’s spectacular eastern coastline, where a private boat awaits for an unforgettable experience on the Ionian Sea. Enjoy a leisurely lunch on board, surrounded by beautiful coastal scenery, before continuing to your hotel in the heart of Taormina. The remainder of the day is yours to explore, relax and enjoy this enchanting destination.',
                },
                {
                  n: 6,
                  title: 'Mount Etna – Volcanoes, Vineyards & Local Flavors',
                  text: 'Discover the dramatic landscapes of Mount Etna during a private 4x4 adventure through its volcanic terrain. Learn about the island’s historic snow-collecting traditions and discover the art of preparing authentic Sicilian granita alongside a local master gelato maker. Continue to an exceptional Etna winery, where the island’s unique volcanic terroir comes to life through a vineyard and cellar visit, followed by a beautifully curated wine-pairing lunch.',
                },
                {
                  n: 7,
                  title: 'Taormina – Timeless Beauty & La Dolce Vita',
                  text: 'Explore the elegant streets and historic treasures of Taormina with your local guide, including the magnificent Teatro Antico, framed by spectacular views of Mount Etna and the Ionian Sea. The afternoon is intentionally left at leisure. Discover charming boutiques, enjoy a leisurely lunch, relax by the hotel pool or simply find a beautiful terrace and embrace the Sicilian way of life. Come together one final time for a memorable farewell dinner celebrating our wonderful journey through Sicily.',
                },
                {
                  n: 8,
                  title: 'Arrivederci, Sicilia',
                  text: 'Enjoy a leisurely breakfast before your transfer to Catania Airport, taking home wonderful memories, new friendships and a deeper connection to this extraordinary Mediterranean island.',
                },
              ],
              media: 'sc-taormina',
            },
          ],
        },
      ],
      hotels: [
        {
          place: 'Palermo',
          name: 'Grand Hotel et des Palmes',
          url: 'https://despalmes.mangias.com/en',
        },
        { place: 'Agrigento', name: 'Villa Athena', url: 'https://www.hotelvillaathena.it/en' },
        {
          place: 'Taormina',
          name: 'NH Collection Taormina',
          url: 'https://www.nh-hotels.com/en/hotel/nh-collection-taormina',
        },
      ],
      highlights: [
        'Stay in three carefully selected five-star hotels in Palermo, Agrigento and Taormina',
        'Discover Palermo’s Palatine Chapel, historic streets and street-food markets',
        'Wander Cefalù’s fishing harbor, medieval lanes and Norman cathedral',
        'Take in Taormina’s Teatro Antico, framed by Mount Etna and the Ionian Sea',
        'Come together for a welcome dinner in Palermo and a farewell dinner in Taormina',
        'Enjoy time at leisure by design, to discover Sicily at your own pace',
      ],
      signature: {
        intro:
          'This is not simply a journey through Sicily. It is an invitation to experience its soul.',
        items: [
          {
            title: 'Behind the Doors of Sicilian Aristocracy',
            text: 'Step inside Palermo’s magnificent Palazzo Gangi, discovering the fascinating heritage, refined interiors and enduring traditions of Sicilian nobility during an intimate private encounter.',
            media: 'sc-gangi',
            pillar: 'connect',
          },
          {
            title: 'Monreale After Hours',
            text: 'Experience the extraordinary golden mosaics of Monreale Cathedral during a specially arranged evening visit, away from the daytime crowds and in an atmosphere of remarkable tranquility.',
            media: 'sc-monreale',
            pillar: 'discover',
          },
          {
            title: 'From Garden to Table',
            text: 'Discover the authentic flavors of Sicily during a hands-on countryside cooking experience, preparing traditional dishes with seasonal ingredients and learning the secrets of homemade Sicilian limoncello.',
            media: 'sc-cooking',
            pillar: 'taste',
          },
          {
            title: 'Ancient Sicily in the Golden Light',
            text: 'Explore the magnificent Valley of the Temples in Agrigento as the setting sun casts its golden light across one of the Mediterranean’s most extraordinary archaeological landscapes.',
            media: 'sc-temples',
            pillar: 'discover',
          },
          {
            title: 'Sicily from the Sea',
            text: 'Set sail along the beautiful coastline of Taormina aboard a privately chartered boat, enjoying a memorable lunch on board surrounded by the sparkling waters of the Ionian Sea.',
            media: 'sc-boat',
            pillar: 'adventure',
          },
          {
            title: 'The Flavors & Landscapes of Mount Etna',
            text: 'Explore Europe’s highest active volcano by private 4x4 vehicles, discover the traditions behind Sicilian granita with a local master gelato maker, and enjoy a memorable wine-pairing lunch at an Etna winery.',
            media: 'sc-etna',
            pillar: 'adventure',
          },
        ],
      },
      // Marc's cross-promotion works both ways (his email of 27 Nov 2026 on La
      // Dolce Vita in Southern Italy): Sicily points back to Southern Italy.
      link: {
        kicker: 'Begin your Italian adventure in Southern Italy',
        slug: 'dolce-vita-southern-italy',
        title: 'Experience La Dolce Vita in Southern Italy',
        places: 'Puglia, Matera, Lecce, Sorrento, the Amalfi Coast and Capri',
        text: 'From Puglia to the Amalfi Coast and the allure of Capri: our complementary ten-day journey, with an optional three-night Rome extension. Experience either journey independently or combine them for an unforgettable Southern Italian adventure.',
        cta: 'Explore La Dolce Vita in Southern Italy',
      },
    },
  },
];

/** How long a newly released journey carries its "New" label. */
const NEW_FOR_DAYS = 30;

/** Released, or never scheduled. */
export function isLive(journey: Journey, now = new Date()) {
  return !journey.publishAt || new Date(journey.publishAt) <= now;
}

/**
 * Every journey visitors may see, as of now. A function rather than a list so
 * a page rebuilt after a journey's release time picks it up.
 */
export function liveJourneys(now = new Date()): Journey[] {
  return allJourneys.filter((journey) => isLive(journey, now));
}

export function featuredJourneys(now = new Date()): Journey[] {
  return liveJourneys(now).filter((journey) => journey.featured);
}

/** Released within the last NEW_FOR_DAYS days. */
export function isNew(journey: Journey, now = new Date()) {
  if (!journey.publishAt) return false;
  const age = now.getTime() - new Date(journey.publishAt).getTime();
  return age >= 0 && age < NEW_FOR_DAYS * 24 * 60 * 60 * 1000;
}

/**
 * A journey's booking status: the best of its departures (availabilityOf),
 * read from the departures that set it (statusDepartures): Booking Now while
 * none is confirmed yet. What its card, the home slider, its page's header and
 * the Plan page show.
 */
export function journeyAvailabilityOf(
  journey: Pick<Journey, 'slug' | 'departures'>,
): DepartureAvailability {
  return availabilityOf(statusDepartures(journey.slug, journey.departures));
}

/** The short label shown before a journey's place name, if it needs one. */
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

/**
 * What an index card or row needs — and nothing a detail page needs. The
 * journeys list is a client component (it filters), so this is the shape that
 * crosses to the browser; the itineraries, hotel notes and quotes stay on the
 * server.
 */
export type JourneySummary = Pick<
  Journey,
  | 'slug'
  | 'n'
  | 'title'
  | 'lead'
  | 'blurb'
  | 'country'
  | 'region'
  | 'coords'
  | 'days'
  | 'departure'
  | 'departureWindow'
  | 'departureISO'
  | 'group'
  | 'groupMax'
  | 'priceFrom'
  | 'season'
  | 'who'
  | 'inspire'
  | 'tags'
  | 'listMedia'
  | 'cardMedia'
  | 'promoMedia'
  | 'status'
> & {
  isNew: boolean;
  stays: JourneyStay[];
  /** Its booking status, the best of its departures' (availabilityOf). */
  availability: DepartureAvailability;
};

/** One stop of a journey: where we sleep, and for how long. */
export type JourneyStay = { name: string; nights: string };

/**
 * Where a journey sleeps, in order: the flyer's stays, or its hotels once the
 * write-up exists, else the stops of the working day by day (consecutive
 * nights in one place).
 */
export function journeyStays(journey: Journey): JourneyStay[] {
  if (journey.flyer)
    return journey.flyer.parts.flatMap((part) =>
      part.stays
        .filter((s) => s.nights)
        .map((s) => ({
          name: s.place,
          nights: `${s.nights} ${s.nights === 1 ? 'night' : 'nights'}`,
        })),
    );
  if (journey.detail)
    return journey.detail.hotels.map((h) => ({ name: h.name, nights: h.nights ?? '' }));
  const stops: { name: string; nights: number }[] = [];
  for (const day of journey.itinerary ?? []) {
    if (!day.stay || day.stay === '—') continue;
    const last = stops[stops.length - 1];
    if (last && last.name === day.stay) last.nights++;
    else stops.push({ name: day.stay, nights: 1 });
  }
  return stops.map((s) => ({
    name: s.name,
    nights: `${s.nights} ${s.nights === 1 ? 'night' : 'nights'}`,
  }));
}

export function toSummary(journey: Journey): JourneySummary {
  const {
    slug,
    n,
    title,
    lead,
    blurb,
    country,
    region,
    coords,
    days,
    departure,
    departureWindow,
    departureISO,
    group,
    groupMax,
    priceFrom,
    season,
    who,
    inspire,
    tags,
    listMedia,
    cardMedia,
    promoMedia,
    status,
  } = journey;
  return {
    slug,
    n,
    title,
    lead,
    blurb,
    country,
    region,
    coords,
    days,
    departure,
    departureWindow,
    departureISO,
    group,
    groupMax,
    priceFrom,
    season,
    who,
    inspire,
    tags,
    listMedia,
    cardMedia,
    promoMedia,
    status,
    isNew: isNew(journey),
    stays: journeyStays(journey),
    availability: journeyAvailabilityOf(journey),
  };
}

/** A live journey by its address; unreleased ones do not exist yet. */
export function getJourney(slug: string): Journey | undefined {
  const journey = allJourneys.find((j) => j.slug === slug);
  return journey && isLive(journey) ? journey : undefined;
}

/* -- Filters ------------------------------------------------------------- */

export type FilterKey = 'country' | 'season' | 'who' | 'inspire';

/*
 * With a handful of journeys, destination alone is enough (launch brief).
 * Add 'season' and 'who' groups back once there are more journeys to sort.
 */
/**
 * Whether a journey goes to a destination as the Destination filter names it:
 * a country ('Italy'), or a place gathering several ('Southern Africa', the
 * four countries of its journey; DESTINATION_GROUPS).
 */
export function goesTo(j: Pick<JourneySummary, 'country'>, destination: string) {
  const group = DESTINATION_GROUPS.find((g) => g.country === destination);
  return group
    ? group.countries.some((c) => j.country.includes(c))
    : j.country.includes(destination);
}

export const filterGroups: {
  key: FilterKey;
  label: string;
  options: string[];
  match: (j: JourneySummary, value: string) => boolean;
}[] = [
  {
    key: 'country',
    label: 'Destination',
    // Southern Africa first (Marc's bestseller), one choice for the four
    // countries of its journey, as on the Destinations page and in the menu.
    options: ['Southern Africa', 'Switzerland', 'Italy', 'Croatia'],
    match: (j, v) => goesTo(j, v),
  },
];

/* -- Content source ------------------------------------------------------ */

/**
 * The whole catalog, unfiltered — scheduled journeys included.
 *
 * Read only by the local content source (`src/lib/content/sources/local.ts`),
 * which hands it to the provider, where the publishing rules are applied in
 * one place. Pages never import this: they call `getJourneys()` and friends
 * from `@/lib/content`.
 */
export const journeyCatalog: readonly Journey[] = allJourneys;

/* -- Related journeys ---------------------------------------------------- */

/**
 * Up to `limit` journeys from `all` most like the one at `slug`: a shared
 * country counts most, then shared inspirations, then the same season. Ties
 * keep catalog order. Departed journeys are left out. Pure — the caller
 * decides which journeys are visible.
 */
export function rankRelated<T extends Journey>(all: readonly T[], slug: string, limit = 3): T[] {
  const self = all.find((j) => j.slug === slug);
  if (!self) return [];
  const countries = new Set(self.country.split(' & '));
  return all
    .filter((j) => j.slug !== slug && j.status !== 'past')
    .map((j, index) => {
      let score = 0;
      if (j.country.split(' & ').some((c) => countries.has(c))) score += 3;
      score += j.inspire.filter((i) => self.inspire.includes(i)).length;
      if (j.season === self.season) score += 1;
      return { j, score, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, Math.max(0, limit))
    .map(({ j }) => j);
}

/** Synchronous form for legacy callers. Prefer `getRelatedJourneys` from `@/lib/content`. */
export function relatedJourneys(slug: string, limit = 3, now = new Date()): JourneySummary[] {
  return rankRelated(liveJourneys(now), slug, limit).map(toSummary);
}
