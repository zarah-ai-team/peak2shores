import { preload } from 'react-dom';

/*
 * The fonts of a page's first words, fetched ahead of the rest where the page
 * shows best with them (page-speed pass of 27 Nov 2026). The root layout does
 * not preload its fonts, which helps the pages whose largest paint is a
 * photograph (home, Journeys). They are the layout's own files (next/font,
 * the Latin subset). A second next/font call here would not do: next/font
 * names a preloaded font's files apart (".p"), so the page would fetch each
 * font twice.
 *
 * The names are the files' content hashes, as the build writes them to
 * /_next/static/media. Should the fonts ever change (a new version from
 * Google Fonts), the names change with them: these preloads then go unused,
 * nothing breaks, and the names here need updating from the built CSS.
 */
const SANS = '/_next/static/media/42c0d1ff9eba2829-s.woff2'; // Instrument Sans, roman
const SERIF = '/_next/static/media/84adbee2f2a7cb50-s.woff2'; // Newsreader, roman
const SERIF_ITALIC = '/_next/static/media/8edf6d3506a17285-s.woff2'; // Newsreader, italic

function fetchFirst(...fonts: string[]) {
  for (const href of fonts) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: '' });
}

/** A journey page: its largest paint is its opening words, which wait for these. */
export function preloadJourneyFonts() {
  fetchFirst(SANS, SERIF, SERIF_ITALIC);
}

/**
 * Destinations: a country's name is as wide as the screen in the condensed cut
 * of Instrument Sans. Any stand-in is half as wide again, so until the font
 * came the name was cut at both ends.
 */
export function preloadNameFont() {
  fetchFirst(SANS);
}
