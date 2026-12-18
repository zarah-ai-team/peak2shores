/**
 * A real photograph of each place on the launch journeys' routes, for the
 * journey page's hero (pointing at a place on the route shows it) and the
 * Journeys page's cards (journeyCards.ts). The client's own photographs where
 * they show the place: the journey flyers' and the Journey Book's (Ishika's
 * notes of 24 November 2026; web copies in public/images/journeys) and Marc's
 * Drive (public/images/drive). Otherwise licensed frames already in the
 * registry, or Wikimedia Commons photographs in public/images/journeys
 * (author and licence in public/images/credits.json, shown on /credits). The
 * hero shows these full screen, so a flyer photograph printed too small for
 * that (Milan, Split) is shown only in its stay on the itinerary (media.ts).
 */
export const placePhotos: Record<string, { src: string; alt: string; pos?: string }> = {
  // The Rhythm of Southern Africa: Marc's Drive (his journey with Liberty
  // Southern Africa), the Palm River Hotel's aerial of Victoria Falls (supplied
  // by Marc), and Wikimedia Commons where the Drive has no photograph of the
  // place (the Winelands, Greater Kruger, Johannesburg).
  'Cape Town': {
    src: '/images/drive/south-africa-lions-head-table-mountain.jpg',
    alt: 'Lion’s Head and the Atlantic seaboard seen from the top of Table Mountain',
  },
  'Cape Peninsula': {
    src: '/images/drive/south-africa-cape-point-cliffs.jpg',
    alt: 'The cliffs of the Cape Peninsula near Cape Point above a turquoise bay',
  },
  'Cape Winelands': {
    src: '/images/journeys/jy-africa-franschhoek-vineyard.jpg',
    alt: 'Rows of vines in a Franschhoek vineyard below the mountains of the Cape Winelands',
  },
  'Greater Kruger': {
    src: '/images/journeys/jy-africa-kapama-lion.jpg',
    alt: 'A male lion resting in the long grass below acacia trees on Kapama Private Game Reserve',
  },
  'Victoria Falls': {
    src: '/images/home/hotel-palm-river-victoria-falls.jpg',
    alt: 'Victoria Falls and the Victoria Falls Bridge from the air, spray rising from the gorge',
  },
  Livingstone: {
    src: '/images/drive/zambia-livingstone-elephants.jpg',
    alt: 'Elephants in the shade of tall trees near Livingstone, Zambia',
  },
  'Chobe National Park': {
    src: '/images/drive/botswana-chobe-wild-dogs.jpg',
    alt: 'A pack of wild dogs on a sandy track in Chobe National Park, Botswana',
  },
  Johannesburg: {
    src: '/images/journeys/jy-africa-johannesburg.jpg',
    alt: 'The towers of central Johannesburg from above, the city stretching to the horizon',
  },
  // The Soul of Sicily: Marc's Drive (Shutterstock photographs he licensed).
  Palermo: {
    src: '/images/drive/italy-palermo-cathedral.jpg',
    alt: 'Palermo Cathedral and its domes behind the palms of its square, under a summer sky',
  },
  Cefalù: {
    src: '/images/drive/italy-cefalu-aerial.jpg',
    alt: 'Cefalù on its headland below the cliffs of La Rocca, the turquoise sea around it',
  },
  Agrigento: {
    src: '/images/drive/italy-agrigento-valley-of-the-temples.jpg',
    alt: 'The Temple of Concordia among olive and almond trees in the Valley of the Temples, Agrigento',
    pos: '22% 50%',
  },
  Taormina: {
    src: '/images/drive/italy-taormina-piazza-ix-aprile.jpg',
    alt: 'Piazza IX Aprile in Taormina, the clock tower and the church of San Giuseppe below the hill',
  },
  // La Dolce Vita in Southern Italy: licensed photographs (Unsplash; Lecce
  // from Wikimedia Commons) until Liberty Italy's arrive. Fasano shows the
  // Valle d'Itria countryside around the stay.
  Fasano: {
    src: '/images/journeys/jy-dolce-valle-ditria-trulli.jpg',
    alt: 'Trulli among olive groves and dry-stone walls in the Valle d’Itria countryside near Locorotondo',
    pos: '50% 55%',
  },
  Matera: {
    src: '/images/journeys/jy-dolce-matera-sassi.jpg',
    alt: 'The Sassi of Matera on the edge of its ravine, the cathedral bell tower above, under a blue sky',
  },
  'Polignano a Mare': {
    src: '/images/journeys/jy-dolce-polignano.jpg',
    alt: 'Polignano a Mare’s white houses on the cliffs above the turquoise water of the Lama Monachile cove',
  },
  Lecce: {
    src: '/images/journeys/jy-dolce-lecce-duomo.jpg',
    alt: 'The bell tower and Baroque facades of Lecce’s Piazza del Duomo under a deep blue sky',
    pos: '30% 50%',
  },
  Sorrento: {
    src: '/images/journeys/jy-dolce-sorrento.jpg',
    alt: 'Sorrento on its cliffs above the harbor and its fishing boats, the bay and the coast of the peninsula beyond',
  },
  Capri: {
    src: '/images/journeys/jy-dolce-capri-faraglioni-from-above-tragara.jpg',
    alt: 'The Faraglioni rising from the blue sea off Capri, seen from the pine-clad cliffs, boats around them',
  },
  Lucerne: {
    src: '/images/drive/switzerland-lucerne-water-tower.jpg',
    alt: 'The Water Tower and Chapel Bridge on the Reuss in Lucerne, the old town behind',
  },
  // The Swiss Elegance flyer's Grindelwald photograph (the Journey Book's
  // f_train.jpg). `pos` (CSS object-position) keeps the train, right of the
  // middle, in a narrow crop: the hero on a phone or an upright tablet.
  Grindelwald: {
    src: '/images/journeys/jy-grindelwald-train.jpg',
    alt: 'A red mountain train climbing through wildflower meadows below the snowy peaks and glaciers of the Jungfrau region',
    pos: '70% 50%',
  },
  Montreux: {
    src: '/images/journeys/jy-montreux-chillon.jpg',
    alt: 'Chillon Castle on the shore of Lake Geneva near Montreux, the Alps beyond',
  },
  Zermatt: {
    src: '/images/drive/switzerland-gornergrat-matterhorn.jpg',
    alt: 'The Matterhorn and the glaciers above Zermatt, seen from the Gornergrat',
  },
  // The flyer's Stresa & Lake Maggiore photograph, in place of the palace seen
  // from Isola Bella's own landing stage ("is this Stresa?", Marc's review).
  Stresa: {
    src: '/images/journeys/jy-stresa-isola-bella-aerial.jpg',
    alt: 'Isola Bella from the air, the Borromeo palace and its terraced gardens on Lake Maggiore, the Stresa shore and the Alps beyond',
  },
  Milan: {
    src: '/images/se-milan.jpg',
    alt: 'The marble facade of Milan’s Duomo on the cathedral square',
  },
  // The places along the way on the Swiss Elegance hero's timeline (the
  // client's copy document of 5 December 2026: Bern, Gstaad, Lavaux and Lake
  // Orta), from Marc's Drive, so that pointing at them shows them as it does
  // the stays. Gstaad is the meadows above the village: the photograph of
  // its promenade's chalets is full of shop signs. Lake Orta has no
  // photograph in the library yet, so pointing at it changes nothing.
  // `pos` keeps Bern's clock face and Gstaad's mountains in the hero's wide
  // crop (both photographs are upright).
  Bern: {
    src: '/images/drive/switzerland-bern-zytglogge.jpg',
    alt: 'The Zytglogge clock tower and its astronomical clock in Bern’s old town at dusk',
    pos: '50% 47%',
  },
  Gstaad: {
    src: '/images/drive/switzerland-gstaad-meadow.jpg',
    alt: 'A footpath across green Alpine meadows above Gstaad, a wooden barn and a railway line below the mountains',
    pos: '50% 58%',
  },
  Lavaux: {
    src: '/images/drive/switzerland-lavaux-vineyard-terraces.jpg',
    alt: 'The terraced vineyards of Lavaux sloping down to Lake Geneva, the Alps across the water',
  },
  // Italy Uncovered (Marc's review of 9 December 2026): Bologna is his Chapter
  // One photograph (paragraph 1225), Motor Valley the Ferrari he asks for
  // everywhere (paragraph 1080), Food Valley his Parmigiano Reggiano
  // (paragraph 1192), and Lake Garda his panorama of Sirmione, the picture
  // for everything to do with the lake (paragraph 1121).
  Bologna: {
    src: '/images/drive/italy-bologna-rooftops-aerial.jpg',
    alt: 'Rooftops and Piazza Maggiore in Bologna seen from above in warm light',
  },
  'Motor Valley': {
    src: '/images/drive/italy-motor-valley-ferrari-drive.jpg',
    alt: 'A red Ferrari parked on a square in front of pastel Italian houses with green shutters',
    pos: '55% 62%',
  },
  'Food Valley': {
    src: '/images/drive/italy-parma-parmigiano-cheesemaker.jpg',
    alt: 'A cheesemaker lifting a wheel of Parmigiano Reggiano in an ageing warehouse in Parma',
  },
  'Lake Garda': {
    src: '/images/drive/italy-sirmione-lake-garda-aerial.jpg',
    alt: 'Aerial view of Sirmione and the Scaliger Castle on its peninsula in Lake Garda',
    pos: '60% 48%',
  },
  // The flyer's Valpolicella & Verona photograph (Marc's Drive, 25 Oct).
  Verona: {
    src: '/images/home/jr-italy-verona-arena.jpg',
    alt: 'The Roman Arena on Piazza Bra in Verona at dawn, the pastel houses of the square beside it',
  },
  // The flyers' Venice photograph (two spritzes above the Grand Canal) is
  // only 1400px wide: too small to fill a hero, so it stands in the Venice
  // stays and the extension's collage (media 'ac-venice-flyer'), and the
  // hero and the cards keep this one.
  Venice: {
    src: '/images/ac-venice.jpg',
    alt: 'The Grand Canal in Venice, the domes of Santa Maria della Salute beyond',
  },
  Rovinj: {
    src: '/images/journeys/jy-rovinj.jpg',
    alt: 'Rovinj’s old town on its peninsula, the bell tower of St Euphemia above the Adriatic',
  },
  Split: {
    src: '/images/drive/croatia-split-waterfront.jpg',
    alt: 'Split’s old town and harbor from above',
  },
  Hvar: {
    src: '/images/drive/croatia-hvar-harbour.jpg',
    alt: 'Hvar town harbor and the Pakleni Islands beyond',
  },
  // The Adriatic flyer's Mount Srđ photograph (the Journey Book's
  // f_dubrovnik_hd.jpg). The page's own hero is the walls, so pointing at
  // Dubrovnik now shows something new.
  Dubrovnik: {
    src: '/images/journeys/jy-dubrovnik-mount-srd.jpg',
    alt: 'Tables set on the terrace of the Panorama Restaurant on Mount Srđ, Dubrovnik’s old town and harbor far below',
  },
};
