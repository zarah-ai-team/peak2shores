/**
 * The destinations open for booking, in the order of Ishika's notes of 28
 * November 2026, each with the catalog countries it gathers: Southern Africa
 * takes in the four countries of its journey, however the catalog names them.
 * The Destinations page and the site menu both read this list, so a country
 * the catalog names on its own ('Zimbabwe') is shown under the one place
 * ('Southern Africa') in both. A country no group names stands on its own.
 * China follows them: the country of the seventh journey, China Reimagined
 * (the client's copy document of 5 December 2026), last as its journey is in
 * Marc's order.
 */
export const DESTINATION_GROUPS: readonly {
  slug: string;
  country: string;
  countries: string[];
  /** Its journeys' own order, by slug, where it is not that of the Journeys page. */
  journeys?: string[];
}[] = [
  { slug: 'switzerland', country: 'Switzerland', countries: ['Switzerland'] },
  {
    slug: 'italy',
    country: 'Italy',
    countries: ['Italy'],
    // The user's note of 29 December 2026.
    journeys: [
      'dolce-vita-southern-italy',
      'soul-of-sicily',
      'swiss-elegance',
      'italy-uncovered',
      'adriatic-collection',
    ],
  },
  { slug: 'croatia', country: 'Croatia', countries: ['Croatia'] },
  {
    slug: 'southern-africa',
    country: 'Southern Africa',
    countries: ['Southern Africa', 'South Africa', 'Zimbabwe', 'Botswana', 'Zambia'],
  },
  { slug: 'china', country: 'China', countries: ['China'] },
];

/** The group a catalog country belongs to, if any. */
export function destinationGroupOf(country: string) {
  return DESTINATION_GROUPS.find((g) => g.countries.includes(country));
}

/** A group's place in the order (groups first, then any other country). */
export function destinationRank(slug: string) {
  const i = DESTINATION_GROUPS.findIndex((g) => g.slug === slug);
  return i < 0 ? DESTINATION_GROUPS.length : i;
}

/** A journey's turn in its group's own order; every journey's is the same where the group sets none. */
export function journeyTurn(place: string, journey: string) {
  const order = DESTINATION_GROUPS.find((g) => g.slug === place)?.journeys ?? [];
  const i = order.indexOf(journey);
  return i < 0 ? order.length : i;
}

/**
 * A journey's countries as the menu and cards name them: each country by its
 * group, once ('South Africa & Zimbabwe & Botswana & Zambia' reads 'Southern
 * Africa'; 'Switzerland & Italy' stays as it is).
 */
export function placesLabel(country: string) {
  const names = country.split(/\s*&\s*/).map((c) => destinationGroupOf(c)?.country ?? c);
  return [...new Set(names)].join(' & ');
}
