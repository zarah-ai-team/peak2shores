/**
 * The shape of a way-to-travel page (/experiences/<slug>).
 *
 * A page is its opening photograph and a list of sections, in the order they
 * are shown. Every section is one of a fixed set of kinds, each drawn by one
 * component (src/components/experiences/kit): the wording, the photographs
 * and the order live in the page's data file, never in the template.
 *
 * One page written before the kit, the small group journeys', keeps the first
 * template's shape, `WayLegacyPage`, and is drawn as it was.
 */

export type WayPhoto = {
  src: string;
  alt: string;
  /** Where the frame crops the photograph (CSS object-position). */
  pos?: string;
  /**
   * First template only: an upright or square photograph in a wide frame,
   * shown whole instead of cropped, over a soft, blurred fill of itself.
   */
  whole?: boolean;
};

/** A button or a link set as words: its label and where it leads. */
export type WayLink = { label: string; href: string };

/** The line drawings of the kit (WayIcon.tsx draws each one). */
export type WayIconName =
  | 'anchor'
  | 'bed'
  | 'binoculars'
  | 'building'
  | 'calendar'
  | 'camera'
  | 'chat'
  | 'clock'
  | 'compass'
  | 'fingerprint'
  | 'glass'
  | 'globe'
  | 'handshake'
  | 'heart'
  | 'key'
  | 'leaf'
  | 'map'
  | 'mountain'
  | 'palm'
  | 'paw'
  | 'route'
  | 'ship'
  | 'sparkle'
  | 'sun'
  | 'tent'
  | 'ticket'
  | 'wave';

/**
 * The ground a section stands on: the page's paper (the default), a pale
 * blue, or the navy with white words.
 */
export type WayTone = 'paper' | 'mist' | 'navy';

/** The opening: the photograph across the screen, with the page's name over it. */
export type WayHero = WayPhoto & {
  /** The small label over the name. Without one: "Ways to travel". */
  label?: string;
  /** The name as the opening shows it, where it differs from the page's `title`. */
  heading?: string;
  /** The line under the name. Without one: the page's `line`. */
  subtitle?: string;
  /** One button under the line. */
  button?: WayLink;
  /**
   * Where the words stand on the photograph. `top`: under the header, over
   * the sky, with the button at the foot of the opening, so the subject in
   * the middle of the photograph stays clear. Without it: in the middle.
   */
  place?: 'top';
  /**
   * With `place: 'top'`, a darker sky behind the words: `deep` where the
   * photograph is busy there, `pale` where its sky is almost white.
   */
  shade?: 'deep' | 'pale';
};

type SectionBase = {
  /** An anchor for the section (#id), where another page links to it. */
  id?: string;
  tone?: WayTone;
};

/** The words that open the page: label, headline, paragraphs, with or without a photograph. */
export type WayIntroSection = SectionBase & {
  kind: 'intro';
  label: string;
  title: string;
  body: string[];
  /** Upright, beside the words. Without one the headline and the paragraphs share the width. */
  photo?: WayPhoto;
  /** With a photograph: the photograph on the left, the words on the right. */
  flip?: boolean;
  /**
   * With a photograph: wide and as wide as the page, under the words, instead
   * of upright beside them. The headline and the paragraphs share the width
   * above it, as they do without a photograph.
   */
  wide?: boolean;
};

/** "The Peaks2Shores Difference": features, each a line drawing, a title and a line. */
export type WayDifferenceSection = SectionBase & {
  kind: 'difference';
  label: string;
  title: string;
  body?: string[];
  /** Three to a row (the default) or two, for longer lines. */
  columns?: 2 | 3;
  items: { icon: WayIconName; title: string; text: string }[];
};

export type WayGalleryItem = {
  photo: WayPhoto;
  /**
   * More photographs of the same subject, shown in the same frame one at a
   * time, with dots to change them.
   */
  more?: WayPhoto[];
  /** A small caps line over the title: a place, a theme. */
  kicker?: string;
  title?: string;
  /** A line under the title, set in the serif as a feature card's subtitle is. */
  subtitle?: string;
  /** One paragraph, or several. */
  text?: string | string[];
  link?: WayLink;
  /**
   * Where the whole card leads, its photograph and its title as one link
   * named by the title (a card with a `title` and no `link` only).
   */
  href?: string;
};

/** Photographs side by side, each with or without a caption. */
export type WayGallerySection = SectionBase & {
  kind: 'gallery';
  label: string;
  title: string;
  body?: string[];
  /**
   * `two`: two to a row (2 x 2 with four). `three`, `four`: one row of three
   * or four. `grid`: a collection, three to a row and as many rows as it
   * takes (3 x 2 with six), two to a row on a tablet, a row that scrolls
   * sideways on a phone. `rail`: a row that scrolls sideways, for five or more.
   */
  layout: 'two' | 'three' | 'four' | 'grid' | 'rail';
  /**
   * The frame of every photograph. Without one: upright, or landscape for
   * `two` and `grid`.
   */
  shape?: 'upright' | 'landscape' | 'square';
  /**
   * A `rail` with larger cards, two to the page's width, for wide photographs
   * that are to be seen large. Without it a rail has four to the page.
   */
  large?: boolean;
  /**
   * Four squares keep one size on a phone too, two to a row. Without it they
   * stand one across the page, two side by side, one across.
   */
  even?: boolean;
  items: WayGalleryItem[];
  /** A line under the photographs. */
  closing?: string;
  button?: WayLink;
  /**
   * What the section's button asks about ("Iconic Sporting Events"): the
   * request pop-up opens with it, beside the way to travel. Without it, the
   * way alone.
   */
  topic?: string;
};

/** Words beside photographs. */
export type WaySplitSection = SectionBase & {
  kind: 'split';
  label: string;
  title: string;
  body: string[];
  points?: string[];
  /**
   * `beside` (the default): one or two upright photographs next to the
   * words. `between`: the words in the middle, the first photograph on the
   * left and the next one or two on the right.
   */
  layout?: 'beside' | 'between';
  photos: WayPhoto[];
  /** `beside` only: the photographs on the left, the words on the right. */
  flip?: boolean;
  button?: WayLink;
};

/** A featured item, kept once in features.ts and shown wherever a section lists its id. */
export type WayFeature = {
  /** A small caps line over the title: a date, a season. */
  kicker?: string;
  title: string;
  subtitle?: string;
  body: string[];
  photo: WayPhoto;
  button?: WayLink;
  /** A link in words under the button: to the same occasion on another way's page. */
  link?: WayLink;
};

/** Larger cards, each a featured item from features.ts. */
export type WayFeaturesSection = SectionBase & {
  kind: 'features';
  label: string;
  title: string;
  body?: string[];
  /**
   * `cards` (the default): one to three side by side. `rows`: each across
   * the page, its words beside a large photograph, the photograph's side
   * alternating; any number of them, so one is added or taken away without
   * the others changing size.
   */
  layout?: 'cards' | 'rows';
  /** The ids of the featured items, in the order shown. */
  items: string[];
};

/** A journey in the making: no page yet, so it is announced and not linked. */
export type WaySoonJourney = {
  /**
   * Its key. Where `horizon` (src/lib/data/copy.ts) has a journey of this
   * key, the place, title, line and photograph come from there unless given
   * here. Change them there rather than here, so the card says what every
   * other page says of that journey (the client's note, Safari review para 366).
   */
  slug: string;
  /** The place it goes to, the card's heading; without one its title is. */
  place?: string;
  title?: string;
  line?: string;
  photo?: WayPhoto;
  /**
   * The slug of the journey's page once it has one: as soon as the catalog
   * holds that journey, its card comes from there and this entry is skipped.
   */
  journey?: string;
  /** "Register Your Interest", to the private travel form, unless given. */
  button?: WayLink;
};

/** "Our Signature Journeys": the catalog's journeys of this way and those in the making. */
export type WayJourneysSection = SectionBase & {
  kind: 'journeys';
  /** "Our Signature Journeys" unless given. */
  label?: string;
  title: string;
  body?: string[];
  /** Slugs of journeys in the catalog, in the order shown. Never typed again here. */
  journeys?: string[];
  soon?: WaySoonJourney[];
  /** A line under the cards. */
  closing?: string;
  /** "Explore Our Signature Journeys", to /journeys, unless given. */
  button?: WayLink;
};

/** How it works: numbered steps and one button. */
export type WayStepsSection = SectionBase & {
  kind: 'steps';
  label: string;
  title: string;
  body?: string[];
  steps: { icon?: WayIconName; title: string; text: string }[];
  button?: WayLink;
};

/** The other ways to travel, from the homepage's cards. */
export type WayMoreSection = {
  kind: 'more';
  label?: string;
  title?: string;
};

/** The closing band on navy, under a photograph where the page has one for it. */
export type WayCtaSection = {
  kind: 'cta';
  /** "Let’s create something extraordinary" unless given. */
  label?: string;
  /** "Every journey begins with a conversation." unless given. */
  title?: string;
  body: string[];
  button: WayLink;
  /**
   * From edge to edge above the words and clear of them: two to one on a
   * laptop, about three to two on a tablet and a phone. Its foot goes over
   * into the band's navy, so an evening photograph serves it best.
   */
  photo?: WayPhoto;
};

export type WaySection =
  | WayIntroSection
  | WayDifferenceSection
  | WayGallerySection
  | WaySplitSection
  | WayFeaturesSection
  | WayJourneysSection
  | WayStepsSection
  | WayMoreSection
  | WayCtaSection;

type WayBase = {
  slug: string;
  /** As on the homepage's list of ways. */
  title: string;
  /** The few words the Experiences page shows under the title. */
  short: string;
  /** The opening line, as on the homepage. */
  line: string;
  hero: WayHero;
  /** The page's title and description for search engines, where they differ from `title` and the opening's line. */
  meta?: { title?: string; description?: string };
};

/** A page built from the kit's sections. */
export type WayKitPage = WayBase & { sections: WaySection[] };

/** One part of a first-template page: words beside two or three photographs. */
export type WayPart = {
  label: string;
  title: string;
  body: string;
  points: string[];
  photos: WayPhoto[];
};

/** A page in the first template's shape. */
export type WayLegacyPage = WayBase & {
  /** The paragraph that opens the page. */
  lead: string;
  parts: WayPart[];
  /**
   * The journeys in the making this way, listed as coming soon: the
   * section's label and heading, and the journeys by their key in `horizon`
   * (copy.ts, after the Journey Book).
   */
  soon?: { label: string; title: string; journeys: string[] };
  /**
   * The journeys of the catalog booking now this way, by their slug: shown
   * first in the same section as those in the making, each leading straight
   * to its page.
   */
  booking?: string[];
  /** Where the page's call to action goes. */
  cta: WayLink;
};

export type WayPage = WayKitPage | WayLegacyPage;

export const isKitPage = (way: WayPage): way is WayKitPage => 'sections' in way;
