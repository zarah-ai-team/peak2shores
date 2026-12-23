/* The Journal's books and letters (point C9, the client's list of 21 December
   2026: Marc's approved concept). The data is in books.ts. */

/** A photograph. `pos`, `zoom` and `origin` frame it as the concept did when the
    file is the site's own, larger copy of a crop; `blur` softens a backdrop. */
export type JImg = {
  src: string;
  alt: string;
  pos?: string;
  zoom?: number;
  origin?: string;
  blur?: boolean;
};

export type ScenicPage = {
  kind: 'scenic';
  img: JImg;
  place: string;
  headline: string;
  /** Where the caption sits on the photograph. */
  at: 'top' | 'bottom';
  credit?: string;
};

export type PostcardPage = {
  kind: 'postcard';
  bg: JImg;
  /** Marc's own photograph, as a print above the card. */
  marc?: JImg;
  note?: string;
  stamp: JImg;
  /** The place (and date) written at the foot of the card. */
  place?: string;
  credit?: string;
};

export type GuestsPage = {
  kind: 'guests';
  bg: JImg;
  place: string;
  photo?: JImg;
  stamp: JImg;
  words?: string;
  byline?: string;
  credit?: string;
};

export type FilmPage = {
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
  credit?: string;
};

export type TablePage = {
  kind: 'table';
  photo: JImg;
  name: string;
  where: string;
  /** "Why we go", "Marc orders", "Best time", "The table": only those written. */
  rows?: { label: string; text: string }[];
  side: JImg;
  grid: JImg[];
  /** "Restaurant · Johri Bazaar, Jaipur". */
  kindLine: string;
  credit?: string;
};

export type FactPage = {
  kind: 'fact';
  bg: JImg;
  place: string;
  text: string;
  credit?: string;
};

export type MomentCard = { img: JImg; title: string; where: string; date?: string };

export type MomentsPage = {
  kind: 'moments';
  bg: JImg;
  cards: MomentCard[];
  credit?: string;
};

export type ClosingPage = { kind: 'closing' };

export type JournalPage =
  | ScenicPage
  | PostcardPage
  | GuestsPage
  | FilmPage
  | TablePage
  | FactPage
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

/** The name of each page, as the book's controls show it. */
export const pageNames: Record<JournalPage['kind'], string> = {
  scenic: 'Scenic',
  postcard: 'Marc’s postcard',
  guests: 'Our guests',
  film: 'Film',
  table: 'At the table',
  fact: 'Fun fact',
  moments: 'Moments that stayed',
  closing: 'Until next time',
};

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
      ? Boolean(p.note || p.marc)
      : true;

/** "the Switzerland book", "the Adriatic book": for the controls' names. */
export const bookName = (title: string) => `the ${title.replace(/^The /, '')} book`;
