/* The Journal's books and letters (point C9, the client's list of 21 December
   2026: Marc's approved concept; the page types were extended with his note of
   28 December 2026). The data is in books/, one file for each book. */

/** How a photograph is framed: `pos`, `zoom` and `origin` show the concept's
    crop when the file is the site's own, larger copy of it. */
type JFrame = { pos?: string; zoom?: number; origin?: string };

/** A photograph. `blur` softens a backdrop; `phone` frames it for a phone's page
    (a fact's ground, the ground behind a place card) where that differs, or
    gives the wider cut of it that fills a phone's frame. */
export type JImg = JFrame & {
  src: string;
  alt: string;
  blur?: boolean;
  phone?: JFrame & { src?: string };
};

/** A photograph with the line set under it, or on its foot. */
export type JFigure = { img: JImg; caption?: string };

/** A straight print with a white border: upright (3:4) unless it says otherwise.
    A caption stands on the border's foot. */
export type JPrint = { img: JImg; shape?: 'tall' | 'wide'; caption?: string };

/** What every page may carry: its own name in the book's controls, where the
    name of its kind (`pageNames`) says too little ("Marc’s roots"), and the
    credit its photographs ask for. */
type PageBase = { name?: string; credit?: string };

export type ScenicPage = PageBase & {
  kind: 'scenic';
  img: JImg;
  place: string;
  headline: string;
  /** A few sentences under the headline. */
  text?: string;
  /** Where the caption sits on the photograph. */
  at: 'top' | 'bottom';
  /** Marc's own photograph of the place, as a print on the page. */
  print?: JPrint;
  /** The print in a larger format: a group that should be seen. */
  printLarge?: boolean;
  /** The print at the left foot, where what the photograph shows stands on
      the right. */
  printLeft?: boolean;
};

export type PostcardPage = PageBase & {
  kind: 'postcard';
  /** What lies under the card. Where the photograph has a double page of its
      own just before, this is its soft echo (`blur`), and a phone's page
      shows the card without it. */
  bg: JImg;
  /** Marc's own photograph, as a print beside the card. */
  marc?: JPrint;
  /** His message, a paragraph each. */
  note?: string[];
  /** How he signs it, a line each. */
  sign?: string[];
  stamp: JImg;
  /** The place (and date) written at the foot of the card. */
  place?: string;
  /** On a double page the card lies near the foot, so that what the photograph
      shows (a sail) stands clear above it. */
  low?: boolean;
};

/** The guests' postcard: on a page of its own, or among the moments. */
export type GuestsCardData = {
  place: string;
  photo?: JImg;
  stamp: JImg;
  words?: string;
  byline?: string;
};

export type GuestsPage = PageBase & GuestsCardData & { kind: 'guests'; bg: JImg };

export type FilmPage = PageBase & {
  kind: 'film';
  poster: JImg;
  video: string;
  /** The film's accessible name. */
  videoLabel: string;
  /** An upright (9:16) film, shown over a soft backdrop. */
  portrait?: boolean;
  backdrop?: JImg;
  label: string;
  title: string;
  /** "Did you know?", on a note beside the film. */
  fact?: string;
};

export type TablePage = PageBase & {
  kind: 'table';
  photo: JImg;
  /** The restaurant, or what the page is about ("The flavors of Osaka"). */
  title: string;
  where: string;
  intro: string;
  /** "Why we go", "Marc orders", "Best time", "The table": only those written. */
  rows?: { label: string; text: string }[];
  /** Behind the place card. On a phone nothing lies behind it: there this one
      joins the card's own photographs, unless the card has two wide ones. */
  side: JImg;
  /** On the place card: one wide photograph, alone, over a second wide one,
      or over two square ones. */
  grid?: [JImg] | [JImg, JImg] | [JImg, JImg, JImg];
  /** On a phone's card `side` is the large photograph, not one of the small. */
  sideLeads?: boolean;
  /** A print of our own days there, under the card. */
  print?: JPrint;
  /** On a double page `photo` has the left page to itself and the words stand
      on the right, under `side` and the print, side by side. The place card
      then keeps to a phone's page, which shows `photo` upright. Such a page
      takes no `credit`, and the print's caption shows on a phone only. */
  photoPage?: boolean;
  /** The place card stands on the page's paper above its photograph, not on
      it, so that nothing covers what the photograph shows. */
  cardAbove?: boolean;
  /** The name on the place card, where it is not the title. */
  cardName?: string;
  /** "Restaurant · Johri Bazaar, Jaipur". */
  kindLine: string;
};

export type FactPage = PageBase & {
  kind: 'fact';
  bg: JImg;
  place: string;
  headline?: string;
  text: string;
  /** The side the note is clipped to; the left, unless the photograph's faces
      stand there. */
  noteAt?: 'left' | 'right';
  /** A second photograph, as a print beside the note. */
  print?: JPrint;
};

/** An editorial double page: one photograph fills a page, the words stand on
    the other, with a second photograph under them where there is one. */
export type StoryPage = PageBase & {
  kind: 'story';
  main: JFigure;
  /** The side of the book the photograph fills. */
  side: 'left' | 'right';
  place: string;
  headline: string;
  text?: string;
  /** Marc's own words, a paragraph each, in his hand (italic) and signed. */
  note?: string[];
  sign?: string;
  /** A "Did you know?" note, clipped beside the second photograph. */
  fact?: string;
  second?: JFigure;
};

/** A page of a travel album: the photograph across the double page, Marc's
    note on a card and one or two prints. */
export type AlbumPage = PageBase & {
  kind: 'album';
  bg: JImg;
  place: string;
  headline: string;
  note: string[];
  sign?: string;
  prints: JPrint[];
  /** The side of the book the note stands on. */
  side: 'left' | 'right';
};

export type MomentCard = { img: JImg; title: string; where: string };

export type MomentsPage = PageBase & {
  kind: 'moments';
  bg: JImg;
  /** "Moments that stay with us." unless the book has its own. */
  headline?: string;
  cards: MomentCard[];
  /** The guests' postcard, beside the prints. */
  postcard?: GuestsCardData;
};

export type ClosingPage = PageBase & {
  kind: 'closing';
  headline: string;
  text: string;
  /** Our group journeys there, by their names. */
  journeys?: { title: string; href: string }[];
};

export type JournalPage =
  | ScenicPage
  | PostcardPage
  | GuestsPage
  | FilmPage
  | TablePage
  | FactPage
  | StoryPage
  | AlbumPage
  | MomentsPage
  | ClosingPage;

export type JournalBook = {
  slug: string;
  title: string;
  /** The public line under the title on the shelf. */
  line: string;
  cover: JImg;
  pages: JournalPage[];
};

export type JournalLetter = {
  n: string;
  title: string;
  place: string;
  img: JImg;
};

/** The name of each kind of page, as the book's controls show it. */
const pageNames: Record<JournalPage['kind'], string> = {
  scenic: 'Scenic',
  postcard: 'Marc’s postcard',
  guests: 'Our guests',
  film: 'Film',
  table: 'At the table',
  fact: 'Did you know?',
  story: 'A closer look',
  album: 'From Marc’s album',
  moments: 'Moments that stay with us',
  closing: 'Until next time',
};

/** The name of a page: its own, or that of its kind. */
export const pageName = (p: JournalPage) => p.name ?? pageNames[p.kind];

/**
 * Whether a page has anything of its own to show. A page with nothing written
 * or photographed for it is left out of the book, never shown as an empty
 * card (the placeholder rule): "Our guests" needs the guests' words or their
 * photograph, and "Marc's postcard" his note or his photograph. The page
 * names and the "n of N" count follow the pages that are left.
 */
export const hasContent = (p: JournalPage) =>
  p.kind === 'guests'
    ? Boolean(p.words || p.photo)
    : p.kind === 'postcard'
      ? Boolean(p.note?.length || p.marc)
      : true;

/** "the Switzerland book", "the Adriatic book": for the controls' names. */
export const bookName = (title: string) => `the ${title.replace(/^The /, '')} book`;
