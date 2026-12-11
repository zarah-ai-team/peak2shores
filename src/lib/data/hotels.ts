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
 * The photographs come from the hotel's official website or its group's
 * official image servers, saved under public/images/hotels/<id>/ at up to
 * 2400px wide (2560px for the three added on 25 Nov); each carries the credit
 * the hotel gives and the page it was taken from, and each is listed on
 * /credits.
 *
 * Marc's review of 23 Nov 2026: on Swiss Elegance, Hotel Schweizerhof Luzern
 * replaces the Mandarin Oriental Palace in Lucerne, The Omnia replaces the
 * Grand Hotel Zermatterhof in Zermatt, and Villa e Palazzo Aminta replaces
 * Hotel La Palma in Stresa. Their photographs are from their own websites
 * (the owner's approval of 25 Nov; the hotels' own approval is pending
 * through Ishika). Villa e Palazzo Aminta's site offers its photographs at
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
 * Hotel Excelsior Dubrovnik now shows its own photographs, from its page on
 * adriaticluxuryhotels.com. Where a hotel's site shows its town only in agency
 * photographs, Nearby shows a licensed photograph of the town instead
 * (`place: true`, with its own credit; Wikimedia Commons or the site's library).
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
     publishes. Photographs from each hotel's official website: Cape Grace's
     media centre (capegrace.com, its image server dq5r178u4t83b.cloudfront.net),
     kapama.com and palmriverhotel.com. Kapama River Lodge's suite photographs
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
     (egnazia-press.vercel.app, linked from its Media Hub), Patria Palace's and
     the Hilton Sorrento Palace's own sites (hiltonsorrentopalace.it; hilton.com
     refuses automated readers), and the Anantara's from the Minor Hotels
     newsroom media kit and anantara.com. Hotel Punta Tragara's site
     (manfredihotels.com) refuses automated readers, so its photographs are not
     saved yet: it shows licensed photographs of Capri (`place: true`) until
     the hotel or Liberty Italy supplies its own. */
  borgoEgnazia,
  patriaPalaceLecce,
  hiltonSorrentoPalace,
  puntaTragaraCapri,
  anantaraPalazzoNaiadiRome,
];

const normal = (name: string) => name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** The record for a hotel as a journey lists it, by its name. */
export const hotelByName = (name: string): HotelRecord | undefined =>
  hotels.find((hotel) => normal(hotel.name) === normal(name));
