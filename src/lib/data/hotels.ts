/*
 * The hotels of the three launch journeys, for the stay cards and the hotel
 * pop-ups on the journey pages (Ishika's notes of 9 Nov 2026, item 23, and the
 * owner's decision of 18 Nov 2026).
 *
 * Each record holds the hotel's own website, short write-ups for the tabs its
 * official information supports, and its photographs. The write-ups are our
 * own words, written from the facts the hotel publishes on its official site
 * (for the NH Collection hotels, whose pages refuse automated readers, from
 * the group's own newsroom and website, Minor Hotels); nothing in them comes
 * from anywhere else.
 * The photographs are each hotel's own. Where the client has sent the hotel's
 * media library (Ishika's emails of 2 and 13 Dec 2026) they come from it,
 * since 17 Dec 2026: Hotel Schweizerhof Luzern, Bergwelt Grindelwald, Fairmont
 * Le Montreux Palace, Grand Hotel Majestic, Hotel Excelsior Dubrovnik, Cape
 * Grace, Kapama River Lodge, Palm River Hotel, Hilton Sorrento Palace and five
 * of the China hotels (some keep a photograph from the hotel's website beside
 * them). The others' come from the hotel's official website or its group's
 * official image servers. They are saved under public/images/hotels/<id>/ at
 * up to 2560px wide (the first ones, of 18 Nov, at up to 2400px). Each carries
 * its credit (the client's line for the hotel where she gave one, else as the
 * hotel gives it) and a public page of the hotel (its media page or its
 * website, never a library's private share link), and each is listed on
 * /credits. The credit is the record of who supplied the photograph: the
 * pop-up prints one line for a hotel's own photographs, "Photos © [Hotel
 * name]", the same for every hotel (the client's list of 21 Dec 2026, A10).
 *
 * Marc's review of 23 Nov 2026: on Swiss Elegance, Hotel Schweizerhof Luzern
 * replaces the Mandarin Oriental Palace in Lucerne, The Omnia replaces the
 * Grand Hotel Zermatterhof in Zermatt, and Villa e Palazzo Aminta replaces
 * Hotel La Palma in Stresa. Their photographs were taken from their own
 * websites (the owner's approval of 25 Nov; the hotels' own approval is
 * pending through Ishika); Hotel Schweizerhof Luzern's are from its media
 * page since 17 Dec 2026, its card still the one from its website.
 * Villa e Palazzo Aminta's site offers its photographs at
 * 1024px (its view of the villa at 1600px), so they are shown at that size
 * until the hotel sends larger ones.
 *
 * Ishika's change list of 28 Nov 2026 (item 8) and Marc's voice note: every
 * photograph carries its tab, each tab of the pop-up shows only its own, and a
 * tab without photographs is not shown; a hotel's card is the photograph
 * marked `card` (`hotelCardPhoto`). The Swiss Elegance hotels' "The Hotel"
 * tabs open with Marc's own descriptions (point 14 of his reply).
 *
 * For the hotels of Italy Uncovered, The Adriatic Collection and The Soul of
 * Sicily, the empty tabs were filled from the same official sources, and the
 * Hotel Excelsior Dubrovnik shows its own photographs (from Adriatic Luxury
 * Hotels' media library since 17 Dec 2026, each linked to the hotel's page on
 * adriaticluxuryhotels.com). Where a hotel's site shows its town only in agency
 * photographs, Nearby shows a licensed photograph of the town instead
 * (`place: true`, with its own credit; Wikimedia Commons or the site's library).
 * The pop-up prints that credit only when it names someone.
 *
 * Each hotel is its own file, src/lib/data/hotels/<id>.ts, gathered below in
 * their order; the types and the `shots` helper are in hotelTypes.ts,
 * re-exported here.
 */

import type { HotelPhoto, HotelRecord, HotelTabId } from './hotelTypes';
import { hotel as capeGraceCapeTown } from './hotels/cape-grace-cape-town';
import { hotel as kapamaRiverLodge } from './hotels/kapama-river-lodge';
import { hotel as palmRiverHotelVictoriaFalls } from './hotels/palm-river-hotel-victoria-falls';
import { hotel as schweizerhofLuzern } from './hotels/schweizerhof-luzern';
import { hotel as bergweltGrindelwald } from './hotels/bergwelt-grindelwald';
import { hotel as fairmontMontreux } from './hotels/fairmont-montreux';
import { hotel as theOmniaZermatt } from './hotels/the-omnia-zermatt';
import { hotel as villaAmintaStresa } from './hotels/villa-aminta-stresa';
import { hotel as palazzoCordusioMilan } from './hotels/palazzo-cordusio-milan';
import { hotel as majesticBologna } from './hotels/majestic-bologna';
import { hotel as quellenhofLazise } from './hotels/quellenhof-lazise';
import { hotel as nhCollectionVeneziaPalazzoDeiDogi } from './hotels/nh-collection-venezia-palazzo-dei-dogi';
import { hotel as grandParkRovinj } from './hotels/grand-park-rovinj';
import { hotel as ambasadorSplit } from './hotels/ambasador-split';
import { hotel as excelsiorDubrovnik } from './hotels/excelsior-dubrovnik';
import { hotel as grandHotelDesPalmesPalermo } from './hotels/grand-hotel-des-palmes-palermo';
import { hotel as villaAthenaAgrigento } from './hotels/villa-athena-agrigento';
import { hotel as nhCollectionTaormina } from './hotels/nh-collection-taormina';
import { hotel as borgoEgnazia } from './hotels/borgo-egnazia';
import { hotel as patriaPalaceLecce } from './hotels/patria-palace-lecce';
import { hotel as hiltonSorrentoPalace } from './hotels/hilton-sorrento-palace';
import { hotel as puntaTragaraCapri } from './hotels/punta-tragara-capri';
import { hotel as anantaraPalazzoNaiadiRome } from './hotels/anantara-palazzo-naiadi-rome';
import { hotel as ritzCarltonBeijingFinancialStreet } from './hotels/ritz-carlton-beijing-financial-street';
import { hotel as ritzCarltonXian } from './hotels/ritz-carlton-xian';
import { hotel as stRegisChengdu } from './hotels/st-regis-chengdu';
import { hotel as victoriaIsabella } from './hotels/victoria-isabella';
import { hotel as wyndhamGrandYichang } from './hotels/wyndham-grand-yichang';
import { hotel as waldorfAstoriaShanghai } from './hotels/waldorf-astoria-shanghai';

export * from './hotelTypes';

/** Each tab's label in the pop-up. */
export const hotelTabLabels: Record<HotelTabId, string> = {
  hotel: 'The Hotel',
  rooms: 'The Rooms',
  dining: 'Dining',
  spa: 'Spa & Wellness',
  nearby: 'Nearby',
};

/** The photographs of one of a hotel's tabs, in their order. */
export const hotelTabPhotos = (hotel: HotelRecord, tab: HotelTabId): HotelPhoto[] =>
  hotel.photos.filter((photo) => photo.tab === tab);

/**
 * The tabs a hotel's pop-up shows: those of its `tabs` that have at least one
 * photograph, in their order. A tab without photographs is left out rather
 * than shown with a placeholder (Ishika's change list of 28 Nov 2026, item 8).
 */
export const hotelShownTabs = (hotel: HotelRecord): HotelRecord['tabs'] =>
  hotel.tabs.filter((tab) => hotel.photos.some((photo) => photo.tab === tab.id));

/**
 * The photograph for a hotel's card, on the journey pages and elsewhere: the
 * one marked `card`, else its first 'hotel' photograph, else its first.
 */
export const hotelCardPhoto = (hotel: HotelRecord): HotelPhoto | undefined =>
  hotel.photos.find((photo) => photo.card) ??
  hotel.photos.find((photo) => photo.tab === 'hotel') ??
  hotel.photos[0];

export const hotels: HotelRecord[] = [
  /* -- The Rhythm of Southern Africa ------------------------------------------------
     Marc's email of 28 Nov 2026. Each hotel's "The Hotel" tab opens with Marc's
     own description of it; the other tabs are our words from the facts the hotel
     publishes. Photographs from each hotel's media library, as the client sent
     them (Ishika's emails of 2 and 13 Dec 2026): Cape Grace's media centre
     (capegrace.com), Kapama's agent gallery (kapama.com) and the Palm River
     Hotel's own library. The cards of Cape Grace and the Palm River Hotel are
     the earlier photographs from their websites, kept at Marc's word of 8 Dec;
     Kapama River Lodge's card is the photograph of its lounge from Marc's
     Drive. Kapama River Lodge's suite photographs
     show the lodge's suites in general: Marc asks for the suite category
     offered to our guests, still to be confirmed with Liberty Southern Africa. */
  capeGraceCapeTown,
  kapamaRiverLodge,
  palmRiverHotelVictoriaFalls,

  /* -- Swiss Elegance, Italian Lakes & Milanese Flair --------------------------- */
  schweizerhofLuzern,
  bergweltGrindelwald,
  fairmontMontreux,
  theOmniaZermatt,
  villaAmintaStresa,
  palazzoCordusioMilan,

  /* -- Italy Uncovered ------------------------------------------------------------ */
  majesticBologna,
  quellenhofLazise,

  /* -- Italy Uncovered and The Adriatic Collection --------------------------------- */
  nhCollectionVeneziaPalazzoDeiDogi,

  /* -- The Adriatic Collection ------------------------------------------------------ */
  grandParkRovinj,
  ambasadorSplit,
  excelsiorDubrovnik,

  /* -- The Soul of Sicily (Marc’s brief of 27 Nov 2026) ----------------------------
     Photographs from each hotel’s official website; NH Collection Taormina’s from
     the official media kit of its group, Minor Hotels (nh-hotels.com refuses
     automated downloads). */
  grandHotelDesPalmesPalermo,
  villaAthenaAgrigento,
  nhCollectionTaormina,

  /* -- La Dolce Vita in Southern Italy --------------------------------------------
     Marc's email of 27 Nov 2026, with his decisions of 28 Nov (Ishika's change
     list, item 7): Sorrento will most likely be the Hilton Sorrento Palace, and
     Capri stays Hotel Punta Tragara. Each "The Hotel" tab opens with Marc's own
     description where he wrote one. Photographs from each hotel's official
     website or press room: Borgo Egnazia's site and its press room
     (egnazia-press.vercel.app, linked from its Media Hub), Patria Palace's own
     site, and the Anantara's from the Minor Hotels newsroom media kit and
     anantara.com. The Hilton Sorrento Palace's are from the library the client
     sent on 13 Dec 2026, each linked to the hotel's own site
     (hiltonsorrentopalace.it). Hotel Punta Tragara's site
     (manfredihotels.com) refuses automated readers, so its photographs are not
     saved yet: it shows licensed photographs of Capri (`place: true`) until
     the hotel or Liberty Italy supplies its own. */
  borgoEgnazia,
  patriaPalaceLecce,
  hiltonSorrentoPalace,
  puntaTragaraCapri,
  anantaraPalazzoNaiadiRome,

  /* -- China Reimagined ------------------------------------------------------------
     The client's copy document of 5 December 2026 and Marc's brief of 1 December
     (The St. Regis Chengdu: his ruling of 7 December). Each "The Hotel" tab is
     Marc's own description; the other tabs are our words from the facts on each
     hotel's, and the cruise line's, official website. The Victoria Isabella, the
     ship of the three nights on the Yangtze, is held as a hotel so that it has
     its card and pop-up. Five show their own photographs, from the library the
     client gave for each in December 2026, each linked to the hotel's (the
     cruise line's) official website. The Ritz-Carlton Beijing, Financial
     Street has none of its own yet (requested from the China office on
     5 December 2026): it shows Marc's photograph of the Temple of Heaven, as a
     photograph of a place (`place: true`), until they arrive. */
  ritzCarltonBeijingFinancialStreet,
  ritzCarltonXian,
  stRegisChengdu,
  victoriaIsabella,
  wyndhamGrandYichang,
  waldorfAstoriaShanghai,
];

const normal = (name: string) => name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** The record for a hotel as a journey lists it, by its name. */
export const hotelByName = (name: string): HotelRecord | undefined =>
  hotels.find((hotel) => normal(hotel.name) === normal(name));
