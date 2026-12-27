/**
 * The wording of a legal page, as plain data. `ui/LegalPage` numbers the
 * sections in their order and turns the names of the site's other legal pages,
 * an email address and the site's own address into links, so the text here is
 * exactly what is read, with nothing marked in it.
 */
export type LegalText = {
  /** The introductory paragraphs, beside the title. */
  intro: string[];
  sections: LegalSection[];
};

export type LegalSection = {
  heading: string;
  body: LegalBlock[];
};

export type LegalBlock =
  /** A paragraph. */
  | string
  /** Points, one under the other. */
  | { list: string[] }
  /** Names, and what each of them means. */
  | { meanings: { name: string; meaning: string }[] }
  /** An address, line by line. */
  | { address: string[] };
