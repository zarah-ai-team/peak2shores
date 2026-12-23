/*
 * The shape of a hotel’s record, and the helper its photographs are listed
 * with. Each hotel is its own file, src/lib/data/hotels/<id>.ts; hotels.ts
 * gathers them, re-exports everything here and holds the look-ups. The hotel
 * files import from this file, never from hotels.ts, so nothing runs in a
 * circle.
 */

/** The tabs a hotel pop-up can have, in the order they appear. */
export type HotelTabId = 'hotel' | 'rooms' | 'dining' | 'spa' | 'nearby';

export type HotelPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * The tab the photograph belongs with: each tab of the pop-up shows its own
   * photographs only (Ishika's change list of 28 Nov 2026, item 8, and Marc's
   * voice note: "Rooms shows rooms, Dining shows the restaurants and Spa shows
   * the spa"). 'hotel': the outside, the lobby and the setting; 'rooms': rooms
   * and suites only; 'dining': restaurants and bars only; 'spa': the spa, a
   * pool or the gym only; 'nearby': the area around the hotel.
   */
  tab: HotelTabId;
  /**
   * The photograph for the hotel's card on the journey pages and elsewhere
   * (see `hotelCardPhoto`); without one, the first 'hotel' photograph.
   */
  card?: boolean;
  /**
   * Where the photograph's subject sits, as a CSS object-position ("50% 35%"),
   * for one whose frame would otherwise cut it: the hotel's card on a journey
   * page and the pop-up's gallery both crop to it. Left out: the middle.
   */
  pos?: string;
  /**
   * Who supplied the photograph, as the hotel (or the library) gives it: the
   * record; /credits lists the same supplier, from public/images/credits.json.
   * The pop-up does not print it for the hotel's own photographs: they share
   * one line, "Photos © [Hotel name]" (`HotelRecord.creditName`, else its
   * `name`; the client's list of 21 December 2026, A10). It prints a town's
   * (`place`) only when it names someone ("Photo of Palermo: Bengt Nyman,
   * Wikimedia Commons, CC BY 2.0"). A stock picture's says what it shows and
   * no more ("Photo of Capri"), so it is not printed. See creditLine and
   * namesSomeone in Stays.tsx.
   */
  credit: string;
  /** The page the photograph was taken from. */
  source: string;
  /**
   * A licensed photograph of the town from the site's own library, with its
   * own credit: a Nearby photograph, or one shown until the hotel's own
   * photographs are supplied.
   */
  place?: boolean;
};

export type HotelRecord = {
  id: string;
  /** The name as the journey lists it. */
  name: string;
  /**
   * The name the pop-up's credit line gives, "Photos © [creditName]": the
   * "Credit line" column of the client's Hotel Gallery Tracker where it
   * differs from `name` (the client's list of 21 December 2026, A10). Left
   * out: `name`.
   */
  creditName?: string;
  /** The stay it belongs to, as the journey lists it ("Lucerne"). */
  place: string;
  country: string;
  /** The hotel's official website. */
  url: string;
  /**
   * The tabs the hotel's official information supports, each one to three
   * sentences. List only what the hotel has (no Spa tab for a hotel without
   * a spa); a tab none of the photographs carries is not shown either.
   */
  tabs: { id: HotelTabId; text: string }[];
  /** Each carries its tab; one may be marked as the hotel's card (`card`). */
  photos: HotelPhoto[];
};

export type Shot = Omit<HotelPhoto, 'credit' | 'source'> & { source?: string };

/** A hotel's photographs, all under one credit and, unless a photograph says otherwise, from one page. */
export const shots = (credit: string, source: string, list: Shot[]): HotelPhoto[] =>
  list.map((shot) => ({ ...shot, credit, source: shot.source ?? source }));
