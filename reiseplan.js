/* Unsere gemeinsame Asien-Reise 2027 – Mutti, Papi & Jurek (29 Nächte)
 * v25: Schlanker Start direkt bei den Hotels, 88 schnelle WebP-Zimmerfotos,
 * punktgenaue Einzelkarten-Updates ohne Flackern & Touch-Swipe in der Vollbild-Ansicht.
 * Speichert ausschließlich lokal im Browser (localStorage) – keine externen Anfragen.
 */
const FAM_STORAGE_KEY = 'asien_reise_2027_family_v25';
const FAM_THEME_KEY = 'asien_reise_2027_theme_parents';
const PARENTS_POCKET_EUR = 1650;

const FAM_HOTELS = {
  // 1. Saigon Start (1N · Eltern 1 Zimmer)
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    stars: '5★',
    tag: '🏊 50m-Pool · große 28-m²-Zimmer',
    roomNote: '1 großes Eltern-Zimmer (28 m²) · entspannt ankommen',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 0,
    photos: [
      { src: 'assets/hotels/gallery/holiday_inn_sgn/1.webp', cap: '🏊 Großer 50m-Außenpool', w: 820, h: 460 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/2.webp', cap: '🛏️ Modernes 28-m²-Zimmer', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/3.webp', cap: '✨ Zimmer & Lifestyle', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/4.webp', cap: '🛋️ Lobby Lounge', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/5.webp', cap: '🏨 Hotel-Außenansicht', w: 820, h: 461 }
    ],
    address: 'Ca. 5–10 Min. vom Flughafen Saigon',
    highlight: 'Große moderne Zimmer, 50m-Außenpool & starkes Frühstücksbuffet',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  },
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Günstig · 5 Min. vom Terminal',
    roomNote: '1 Eltern-Zimmer · spart ca. 59 € für die erste Nacht',
    verifiedNights: 1,
    parentsEur: 74,
    jurekEur: 0,
    photos: [
      { src: 'assets/hotels/gallery/ibis_saigon/1.webp', cap: '🏨 ibis Saigon Airport (Dachpool & Zimmer)', w: 820, h: 615 }
    ],
    address: 'Direkt beim Flughafen Saigon (5 Min. Fahrt)',
    highlight: 'Perfekt zum kurzen Ankommen & Ausschlafen · Rooftop-Pool & gutes Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },

  // 2. Da Nang (8N · Eltern 1 Zimmer · Jurek wohnt zu Hause = 0 €!)
  sala_danang: {
    id: 'sala_danang',
    name: 'Sala Danang Beach Hotel',
    stars: '4★+ Strand',
    tag: '🏖️ 1 Min. Strand · 25. Stock Pool',
    roomNote: '1 Eltern-Zimmer mit Frühstück · Jurek wohnt nebenan (0 €)',
    verifiedNights: 9,
    parentsEur: 560,
    jurekEur: 0,
    photos: [
      { src: 'assets/hotels/gallery/sala_danang/1.webp', cap: '🛏️ Deluxe-Zimmer mit vollem Meerblick', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/2.webp', cap: '🏊 25. Stock Rooftop-Infinity-Pool', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/3.webp', cap: '🏖️ Hotel direkt am My Khe Strand', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/4.webp', cap: '🛏️ Familien- & Balkonzimmer', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/5.webp', cap: '🛏️ Kyoto-Suite / Zimmer', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/6.webp', cap: '🌅 Blick & Pool-Deck', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/sala_danang/7.webp', cap: '✨ Strand-Atmosphäre', w: 800, h: 600 }
    ],
    address: 'Direkt am My Khe Beach (1 Min. zum Sandstrand!)',
    highlight: 'Muttis Strand-Wunsch: Hochhaus am Meer, 25. Stock Rooftop-Pool & Frühstück inkl.',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html'
  },
  sheraton_danang: {
    id: 'sheraton_danang',
    name: 'Four Points by Sheraton Danang',
    stars: '5★ Strand',
    tag: '🏖️ 36. Stock Rooftop-Pool · Strand',
    roomNote: '1 Eltern-Zimmer hoch oben mit eigenem Balkon · Jurek wohnt zu Hause',
    verifiedNights: 1,
    parentsEur: 95,
    jurekEur: 0,
    photos: [
      { src: 'assets/hotels/gallery/sheraton_danang/1.webp', cap: '🛏️ Deluxe-Zimmer mit Balkon', w: 800, h: 533 },
      { src: 'assets/hotels/gallery/sheraton_danang/2.webp', cap: '🏊 36. Stock Rooftop-Infinity-Pool', w: 820, h: 328 },
      { src: 'assets/hotels/gallery/sheraton_danang/3.webp', cap: '🛏️ Deluxe-Zimmer Ausblick', w: 800, h: 533 },
      { src: 'assets/hotels/gallery/sheraton_danang/4.webp', cap: '🛁 Zimmer & Bad-Detail', w: 800, h: 534 },
      { src: 'assets/hotels/gallery/sheraton_danang/5.webp', cap: '🛏️ Superior-Zimmer', w: 800, h: 533 },
      { src: 'assets/hotels/gallery/sheraton_danang/6.webp', cap: '🛏️ Superior-Zimmer Ansicht 2', w: 800, h: 533 },
      { src: 'assets/hotels/gallery/sheraton_danang/7.webp', cap: '🏖️ 36-Etagen-Strandhotel Panorama', w: 820, h: 546 }
    ],
    address: 'Vo Nguyen Giap Strandpromenade, My Khe Beach',
    highlight: 'Eines der höchsten Strandhotels in Da Nang (36. Stock Pool) – 5★-Luxus direkt am Meer',
    bookingUrl: 'https://www.booking.com/hotel/vn/four-points-by-sheraton-danang.de.html'
  },
  melia_danang: {
    id: 'melia_danang',
    name: 'Meliá Vinpearl Danang Riverfront',
    stars: '5★ Hochhaus',
    tag: '🏊 36 Etagen + Indoor-Pool',
    roomNote: '41 m² mit Balkon am Fluss · überdachter Innenpool im Januar',
    verifiedNights: 9,
    parentsEur: 732,
    jurekEur: 0,
    photos: [
      { src: 'assets/hotels/gallery/melia_danang/1.webp', cap: '🏨 36-Etagen-Hochhaus & Indoor-Pool', w: 820, h: 545 }
    ],
    address: 'Han River · weiter Blick über Da Nang & Drachenbrücke',
    highlight: 'Große 41-m²-Zimmer mit Balkon und überdachter Innenpool für kühle Januartage',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html'
  },
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel & Apartment',
    stars: '4★ · 9,2/10',
    tag: '💚 Spar-Tipp · 40 m² + Sauna & Fr.',
    roomNote: 'Großes 40-m²-Studio für Eltern inkl. Frühstück · spart über 200 €!',
    verifiedNights: 9,
    parentsEur: 319,
    jurekEur: 0,
    photos: [],
    icon: '🐬',
    address: 'Strandviertel Da Nang (wenige Minuten zum Meer)',
    highlight: 'Riesiges 40-m²-Zimmer, Frühstück & Sauna inkl. – sehr günstig im kühleren Januar (Fotos über Booking.com)',
    bookingUrl: 'https://www.booking.com/hotel/vn/dolphin-and-apartment.de.html'
  },

  // 3. Singapur (5N · 2 getrennte Zimmer)
  village_bugis: {
    id: 'village_bugis',
    name: 'Village Hotel Bugis',
    stars: '4★',
    tag: '⭐ Große 32-m²-Zimmer · Pool & MRT',
    roomNote: '2 getrennte 32-m²-Zimmer mit großem Fenster (viel Platz für Koffer!)',
    verifiedNights: 5,
    parentsEur: 745,
    jurekEur: 745,
    photos: [
      { src: 'assets/hotels/gallery/village_bugis/1.webp', cap: '🛏️ Großes 32-m²-Deluxe-Zimmer', w: 820, h: 331 },
      { src: 'assets/hotels/gallery/village_bugis/2.webp', cap: '🏨 Hotel & Lage Bugis', w: 820, h: 482 },
      { src: 'assets/hotels/gallery/village_bugis/3.webp', cap: '🛏️ Zimmer mit Sitzbereich & Fenster', w: 820, h: 331 },
      { src: 'assets/hotels/gallery/village_bugis/4.webp', cap: '🛁 Bad & Raumgefühl', w: 820, h: 331 },
      { src: 'assets/hotels/gallery/village_bugis/5.webp', cap: '🏊 Pool & Hotel-Bereich', w: 820, h: 482 },
      { src: 'assets/hotels/gallery/village_bugis/6.webp', cap: '🛏️ Familienzimmer-Ansicht', w: 820, h: 331 },
      { src: 'assets/hotels/gallery/village_bugis/7.webp', cap: '✨ Umgebung & Lobby', w: 820, h: 482 }
    ],
    address: 'Bugis / Kampong Glam · 5 Min. zur U-Bahn (MRT)',
    highlight: 'Riesige 32-m²-Zimmer (in Singapur sehr selten!), Außenpool und tolle zentrale Lage',
    bookingUrl: 'https://www.booking.com/hotel/sg/golden-landmark.de.html'
  },
  mercure_bugis: {
    id: 'mercure_bugis',
    name: 'Mercure Singapore Bugis',
    stars: '4★',
    tag: '🏊 7. Stock Infinity-Pool',
    roomNote: '2 getrennte moderne Zimmer · direkt beim Hawker Center',
    verifiedNights: 5,
    parentsEur: 875,
    jurekEur: 875,
    photos: [
      { src: 'assets/hotels/gallery/mercure_bugis/1.webp', cap: '🛏️ Modernes Queen-Zimmer', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/mercure_bugis/2.webp', cap: '🏊 Infinity-Pool (7. Stock)', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/mercure_bugis/3.webp', cap: '🛏️ Signature Loft-Zimmer', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/mercure_bugis/4.webp', cap: '🛏️ Executive Loft-Zimmer', w: 820, h: 547 }
    ],
    address: '122 Middle Road, Bugis · 5 Min. zur MRT',
    highlight: 'Beliebtes 4★-Hotel mit schönem Infinity-Pool im 7. Stock und vielen Restaurants vor der Tür',
    bookingUrl: 'https://www.booking.com/hotel/sg/mercure-singapore-bugis.de.html'
  },
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    stars: '4★+ Komfort',
    tag: '✨ 47m-Infinity-Pool (19. Stock)',
    roomNote: '2 getrennte 27–32-m²-Zimmer · Aufzug direkt in die U-Bahn!',
    verifiedNights: 5,
    parentsEur: 895,
    jurekEur: 895,
    photos: [
      { src: 'assets/hotels/gallery/jen_orchard/1.webp', cap: '🏊 47m-Dachpool (19. Stock) & MRT-Lift', w: 820, h: 546 }
    ],
    address: 'Orchard Road · direkter Lift zur Somerset MRT',
    highlight: 'Spektakulärer 47m-Dachpool über Singapur und komplett regengeschützter Zugang zur U-Bahn',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html'
  },
  ibis_albert: {
    id: 'ibis_albert',
    name: 'ibis Styles Singapore Albert',
    stars: '3★+',
    tag: '💚 Spar-Tipp · Pool & 2 Min. MRT',
    roomNote: '2 getrennte kompakte Zimmer · spart ca. 95 € pro Zimmer',
    verifiedNights: 5,
    parentsEur: 650,
    jurekEur: 650,
    photos: [
      { src: 'assets/hotels/gallery/ibis_albert/1.webp', cap: '🏨 ibis Styles Albert (Außenpool & MRT)', w: 820, h: 563 }
    ],
    address: 'Albert Street, Bugis/Rochor · 2 Min. zur Rochor MRT',
    highlight: 'Günstige, saubere Option mit Außenpool im 4. Stock und nur 2 Min. zur U-Bahn',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-styles-singapore-albert.de.html'
  },

  // 4A. Brunei (3N · 31.01.–03.02., vor Ramadan!)
  rizqun_brunei: {
    id: 'rizqun_brunei',
    name: 'The Rizqun International Hotel',
    stars: '4★+',
    tag: '🏬 Große 36-m²-Zimmer · Pool & Mall',
    roomNote: '2 getrennte große Zimmer · viele Restaurants direkt im Haus',
    verifiedNights: 3,
    parentsEur: 401,
    jurekEur: 401,
    photos: [
      { src: 'assets/hotels/gallery/rizqun_brunei/1.webp', cap: '🛏️ Großzügiges Zimmer & Sitzbereich', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/rizqun_brunei/2.webp', cap: '🏨 Hotel & Mall-Anbindung', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/rizqun_brunei/3.webp', cap: '🛏️ Deluxe-Zimmer Ansicht 2', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/rizqun_brunei/4.webp', cap: '🛋️ Suite & Wohnbereich', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/rizqun_brunei/5.webp', cap: '🛏️ Zimmer-Detail', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/rizqun_brunei/6.webp', cap: '✨ Lobby & Restaurant', w: 820, h: 1229 },
      { src: 'assets/hotels/gallery/rizqun_brunei/7.webp', cap: '🏊 Außenbereich', w: 820, h: 1229 }
    ],
    address: 'Gadong · direkt verbunden mit The Mall & nah am Nachtmarkt',
    highlight: 'Große Zimmer, schöner Außenpool und trockenen Fußes zu Cafés & Restaurants',
    bookingUrl: 'https://www.booking.com/hotel/bn/po-the-rizqun-international-hotel.de.html'
  },
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam',
    stars: '4★+',
    tag: '⭐ Zentrum · Pool · 5 Min. Moschee',
    roomNote: '2 getrennte 32-m²-Zimmer im selben Hotel',
    verifiedNights: 3,
    parentsEur: 365,
    jurekEur: 365,
    photos: [
      { src: 'assets/hotels/gallery/radisson_brunei/1.webp', cap: '🏊 Garten-Pool & Zentrum (5 Min. Moschee)', w: 820, h: 563 }
    ],
    address: 'Zentrum Bandar Seri Begawan · 5 Min. zur Goldenen Moschee',
    highlight: 'Sehr gepflegtes Haus mit schönem Garten-Pool, gutem Frühstück & bester Lage',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html'
  },
  empire_brunei: {
    id: 'empire_brunei',
    name: 'The Empire Brunei (Palast-Resort)',
    stars: '5★ Palast',
    tag: '👑 60-m²-Traumzimmer am Meer',
    roomNote: '2 getrennte 60-m²-Zimmer mit Balkon · einmaliges Palast-Erlebnis',
    verifiedNights: 3,
    parentsEur: 783,
    jurekEur: 783,
    photos: [
      { src: 'assets/hotels/gallery/empire_brunei/1.webp', cap: '🏰 Palast-Anlage & Pools', w: 820, h: 427 },
      { src: 'assets/hotels/gallery/empire_brunei/2.webp', cap: '🛏️ 60-m²-Meerblick-Zimmer', w: 700, h: 450 },
      { src: 'assets/hotels/gallery/empire_brunei/3.webp', cap: '🛏️ Deluxe-Zimmer mit Balkon', w: 700, h: 450 },
      { src: 'assets/hotels/gallery/empire_brunei/4.webp', cap: '🛏️ Superior-Zimmer', w: 700, h: 450 },
      { src: 'assets/hotels/gallery/empire_brunei/5.webp', cap: '🛋️ Executive-Suite', w: 700, h: 450 },
      { src: 'assets/hotels/gallery/empire_brunei/6.webp', cap: '🌅 Strand & Sonnenuntergang', w: 820, h: 427 },
      { src: 'assets/hotels/gallery/empire_brunei/7.webp', cap: '🏊 Pool-Landschaft', w: 820, h: 427 }
    ],
    address: 'Küste bei Bandar Seri Begawan (ca. 20 Min. ins Zentrum)',
    highlight: 'Ehemaliges Sultans-Gästehaus mit Marmor-Lobby, 4 Pools & eigenem Strand',
    bookingUrl: 'https://www.booking.com/hotel/bn/the-empire-country-club.de.html'
  },

  // 4B. Penang (5N · 31.01.–05.02.)
  royale_penang: {
    id: 'royale_penang',
    name: 'Royale Chulan Penang',
    stars: '4★ Heritage',
    tag: '⭐ Altstadt-Charme & Pool (8,7/10)',
    roomNote: '2 getrennte 28–35-m²-Zimmer · direkt an der UNESCO-Altstadt',
    verifiedNights: 5,
    parentsEur: 365,
    jurekEur: 365,
    photos: [
      { src: 'assets/hotels/gallery/royale_penang/1.webp', cap: '🛏️ Heritage Deluxe-Zimmer', w: 820, h: 1025 },
      { src: 'assets/hotels/gallery/royale_penang/2.webp', cap: '🏨 Historisches Hotel am Hafen', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/royale_penang/3.webp', cap: '🛏️ Familien-Suite', w: 820, h: 1025 },
      { src: 'assets/hotels/gallery/royale_penang/4.webp', cap: '🛏️ Corner-Suite', w: 820, h: 1025 },
      { src: 'assets/hotels/gallery/royale_penang/5.webp', cap: '🛏️ Boustead-Suite', w: 820, h: 543 },
      { src: 'assets/hotels/gallery/royale_penang/6.webp', cap: '☕ Heritage Lounge', w: 820, h: 546 }
    ],
    address: 'Weld Quay, George Town · direkt am Hafen & den Clan Jetties',
    highlight: 'Wunderschönes historisches Gebäude mit Pool – Altstadt & berühmtes Essen direkt vor der Tür',
    bookingUrl: 'https://www.booking.com/hotel/my/the-royale-bintang-penang.de.html'
  },
  g_kelawai: {
    id: 'g_kelawai',
    name: 'G Hotel Kelawai',
    stars: '5★ Modern',
    tag: '✨ 24. Stock Infinity-Pool (9,1/10)',
    roomNote: '2 getrennte 35-m²-Zimmer · schicker Dachpool',
    verifiedNights: 5,
    parentsEur: 555,
    jurekEur: 555,
    photos: [
      { src: 'assets/hotels/gallery/g_kelawai/1.webp', cap: '🏨 5★-Hochhaus am Gurney Drive', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/g_kelawai/2.webp', cap: '✨ Designer-Lobby', w: 820, h: 733 },
      { src: 'assets/hotels/gallery/g_kelawai/3.webp', cap: '🛋️ Executive Lounge', w: 820, h: 529 },
      { src: 'assets/hotels/gallery/g_kelawai/4.webp', cap: '🍸 Bar & Abend-Atmosphäre', w: 820, h: 532 }
    ],
    address: 'Gurney Drive, Penang · zwischen 2 großen Malls',
    highlight: 'Modernes 5★-Hotel mit tollem Infinity-Pool im 24. Stock und viel Ruhe',
    bookingUrl: 'https://www.booking.com/hotel/my/g-kelawai.de.html'
  },

  // 5. Kuala Lumpur (8N bei Brunei / 6N bei Penang)
  oasia_kl: {
    id: 'oasia_kl',
    name: 'Oasia Suites KLCC (78 m² Suite · 2 Schlafz.)',
    stars: '4★ Hotel-Suite',
    tag: '⭐ 2 Schlafzimmer, 2 Bäder & Waschmaschine!',
    roomNote: '1 gemeinsame 78-m²-Hotel-Suite (echte Rezeption, 2 getrennte Schlafzimmer & 2 Bäder)',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 921,
    photos: [
      { src: 'assets/hotels/gallery/oasia_kl/1.webp', cap: '🛏️ Schlafzimmer 1 (78-m²-Suite)', w: 820, h: 341 },
      { src: 'assets/hotels/gallery/oasia_kl/2.webp', cap: '🏊 Dachpool mit KL-Tower-Blick', w: 820, h: 571 },
      { src: 'assets/hotels/gallery/oasia_kl/3.webp', cap: '🛏️ 2. Schlafzimmer & Wohnbereich', w: 820, h: 341 },
      { src: 'assets/hotels/gallery/oasia_kl/4.webp', cap: '🛁 2 eigene Bäder & Waschmaschine', w: 820, h: 341 },
      { src: 'assets/hotels/gallery/oasia_kl/5.webp', cap: '🌃 Dachpool bei Nacht', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/oasia_kl/6.webp', cap: '🛋️ Residents Lounge', w: 820, h: 571 },
      { src: 'assets/hotels/gallery/oasia_kl/7.webp', cap: '🛏️ Premier Suite Ansicht', w: 820, h: 341 }
    ],
    address: 'Zentrum KLCC · ruhige grüne Lage nahe KL Tower & Petronas Towers',
    highlight: 'Unser Zuhause auf Zeit: 2 echte Schlafzimmer, 2 Bäder, Wohnzimmer, Waschmaschine/Trockner & Dachpool!',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html'
  },
  ibis_klcc: {
    id: 'ibis_klcc',
    name: 'ibis Kuala Lumpur City Centre',
    stars: '4★ Hotel',
    tag: '🏊 Dach-Infinity-Pool · 2 Zimmer',
    roomNote: '2 komplett getrennte Hotelzimmer (22–30 m²)',
    verifiedNights: 9,
    parentsEur: 441,
    jurekEur: 440,
    photos: [
      { src: 'assets/hotels/gallery/ibis_klcc/1.webp', cap: '🛏️ Modernes Deluxe-Zimmer', w: 820, h: 615 },
      { src: 'assets/hotels/gallery/ibis_klcc/2.webp', cap: '🏊 Rooftop-Infinity-Pool', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/ibis_klcc/3.webp', cap: '🛏️ Verbindungszimmer', w: 820, h: 546 },
      { src: 'assets/hotels/gallery/ibis_klcc/4.webp', cap: '🏨 Außenansicht KLCC', w: 820, h: 1041 },
      { src: 'assets/hotels/gallery/ibis_klcc/5.webp', cap: '✨ Moderne Lobby', w: 820, h: 615 }
    ],
    address: 'KLCC · ca. 10 Min. zu den Petronas Towers',
    highlight: 'Modernes Hotel mit schönem Infinity-Pool auf dem Dach und gutem Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/my/ibis-kuala-lumpur-city-centre.de.html'
  },
  sleeping_lion: {
    id: 'sleeping_lion',
    name: 'Sleeping Lion Suites',
    stars: '4★ Hochhaus',
    tag: '🏊 37. Stock Infinity-Pool · Bukit Bintang',
    roomNote: '2 getrennte moderne Zimmer mitten im Geschehen',
    verifiedNights: 1,
    parentsEur: 65,
    jurekEur: 65,
    photos: [
      { src: 'assets/hotels/gallery/sleeping_lion/1.webp', cap: '🏊 37. Stock Infinity-Pool', w: 736, h: 650 },
      { src: 'assets/hotels/gallery/sleeping_lion/2.webp', cap: '🛏️ Modernes Zimmer', w: 633, h: 633 },
      { src: 'assets/hotels/gallery/sleeping_lion/3.webp', cap: '🛏️ Zimmer-Ansicht 2', w: 633, h: 633 },
      { src: 'assets/hotels/gallery/sleeping_lion/4.webp', cap: '🛏️ Zimmer-Ansicht 3', w: 633, h: 633 },
      { src: 'assets/hotels/gallery/sleeping_lion/5.webp', cap: '✨ Hotel-Bereich', w: 633, h: 633 },
      { src: 'assets/hotels/gallery/sleeping_lion/6.webp', cap: '🏨 Bukit Bintang Ansicht', w: 820, h: 364 }
    ],
    address: 'Bukit Bintang · 5 Min. zur berühmten Jalan Alor Streetfood-Straße',
    highlight: 'Spektakulärer Infinity-Pool im 37. Stock, modern & super zentral',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html'
  },
  capri_kl: {
    id: 'capri_kl',
    name: 'Capri by Fraser, Bukit Bintang',
    stars: '4★+ Hochhaus',
    tag: '✨ 41. Stock Salzwasser-Infinity-Pool',
    roomNote: '2 getrennte moderne Hochhaus-Zimmer mit weitem Ausblick',
    verifiedNights: 1,
    parentsEur: 95,
    jurekEur: 95,
    photos: [
      { src: 'assets/hotels/gallery/capri_kl/1.webp', cap: '🏊 41. Stock Salzwasser-Infinity-Pool', w: 820, h: 546 }
    ],
    address: 'Bukit Bintang · mittendrin bei Restaurants & Malls',
    highlight: 'Traumhafter Salzwasser-Infinity-Pool im 41. Stock und großes Frühstücksbuffet',
    bookingUrl: 'https://www.booking.com/hotel/my/capri-by-fraser-bukit-bintang.de.html'
  },
  pullman_klcc: {
    id: 'pullman_klcc',
    name: 'Pullman KLCC (97 m² 5★-Suite · 2 Schlafz.)',
    stars: '5★ Suite',
    tag: '💎 97 m² Luxus-Suite bei Pavilion KL',
    roomNote: '1 gemeinsame 97-m²-Suite (2 Schlafzimmer, Küche & 5★-Pool)',
    isSuite: true,
    verifiedNights: 6,
    totalEur: 1220,
    photos: [
      { src: 'assets/hotels/gallery/pullman_klcc/1.webp', cap: '🛋️ 5★-Suite Wohnbereich', w: 820, h: 564 },
      { src: 'assets/hotels/gallery/pullman_klcc/2.webp', cap: '🏨 5★-Lobby bei Pavilion KL', w: 820, h: 297 },
      { src: 'assets/hotels/gallery/pullman_klcc/3.webp', cap: '🍽️ Restaurant & Lounge', w: 700, h: 675 },
      { src: 'assets/hotels/gallery/pullman_klcc/4.webp', cap: '✨ Lounge-Bereich', w: 700, h: 700 }
    ],
    address: 'Direkt gegenüber Pavilion KL (goldenes Dreieck)',
    highlight: 'Sehr großzügige 5★-Hotel-Suite mit großer Pool-Landschaft und Top-Lage',
    bookingUrl: 'https://www.booking.com/hotel/my/pullman-kuala-lumpur-city-centre-hotel-and-residences.de.html'
  },

  // 6. Saigon Finale mit Mekong-Delta (4N · 11.–15.02.)
  liberty_saigon: {
    id: 'liberty_saigon',
    name: 'Liberty Central Saigon Riverside',
    stars: '4★+ Zentrum',
    tag: '⭐ Flussblick & Dachpool (District 1)',
    roomNote: '2 getrennte Zimmer direkt am Saigon-Fluss im Zentrum',
    verifiedNights: 4,
    parentsEur: 380,
    jurekEur: 380,
    photos: [
      { src: 'assets/hotels/gallery/liberty_saigon/1.webp', cap: '🛏️ Zimmer mit Saigon-Flussblick', w: 600, h: 400 },
      { src: 'assets/hotels/gallery/liberty_saigon/2.webp', cap: '🏊 Hotel & Dachpool im Zentrum', w: 820, h: 547 },
      { src: 'assets/hotels/gallery/liberty_saigon/3.webp', cap: '🛏️ Helles modernes Zimmer', w: 600, h: 400 },
      { src: 'assets/hotels/gallery/liberty_saigon/4.webp', cap: '✨ Restaurant & Innenbereich', w: 600, h: 400 },
      { src: 'assets/hotels/gallery/liberty_saigon/5.webp', cap: '🛏️ Zimmer-Detail', w: 600, h: 400 },
      { src: 'assets/hotels/gallery/liberty_saigon/6.webp', cap: '🌃 Blick über Saigon', w: 820, h: 478 }
    ],
    address: 'Ton Duc Thang, District 1 · direkt an der Flusspromenade',
    highlight: 'Wunderschöner Abschluss mit Dachpool, Flussblick, tollen Restaurants & entspanntem Mekong-Delta-Ausflug',
    bookingUrl: 'https://www.booking.com/hotel/vn/liberty-central-saigon-riverside-hotel.de.html'
  },
  holiday_inn_sgn_end: {
    id: 'holiday_inn_sgn_end',
    name: 'Holiday Inn & Suites Saigon',
    stars: '5★ IHG',
    tag: '🏊 50m-Außenpool · 28-m²-Zimmer',
    roomNote: '2 getrennte große Zimmer · nah am Flughafen für den 15.02.',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 133,
    photos: [
      { src: 'assets/hotels/gallery/holiday_inn_sgn/1.webp', cap: '🏊 Großer 50m-Außenpool', w: 820, h: 460 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/2.webp', cap: '🛏️ Modernes 28-m²-Zimmer', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/3.webp', cap: '✨ Zimmer & Lifestyle', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/4.webp', cap: '🛋️ Lobby Lounge', w: 820, h: 461 },
      { src: 'assets/hotels/gallery/holiday_inn_sgn/5.webp', cap: '🏨 Hotel-Außenansicht', w: 820, h: 461 }
    ],
    address: 'Tan Binh · ca. 15–20 Min. ins Zentrum, 5 Min. zum Flughafen',
    highlight: 'Riesiger 50m-Pool zum Erholen, große Zimmer und kurzer Weg zum Heimflug',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  },
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Günstig · 5 Min. zum Terminal',
    roomNote: '2 getrennte Zimmer · spart ca. 110 € pro Zimmer',
    verifiedNights: 1,
    parentsEur: 68,
    jurekEur: 67,
    photos: [
      { src: 'assets/hotels/gallery/ibis_saigon/1.webp', cap: '🏨 ibis Saigon Airport (Dachpool & Zimmer)', w: 820, h: 615 }
    ],
    address: 'Direkt beim Flughafen Saigon (5 Min. Fahrt)',
    highlight: 'Einfache, saubere Lösung mit Rooftop-Pool und null Stress am Abflugmorgen',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  }
};

const STAGE_HOTEL_OPTIONS = {
  sgn_start: ['holiday_inn_sgn', 'ibis_saigon'],
  danang: ['sala_danang', 'sheraton_danang', 'melia_danang', 'dolphin_danang'],
  singapur: ['village_bugis', 'mercure_bugis', 'jen_orchard', 'ibis_albert'],
  brunei: ['rizqun_brunei', 'radisson_brunei', 'empire_brunei'],
  penang: ['royale_penang', 'g_kelawai'],
  kl: ['oasia_kl', 'ibis_klcc', 'sleeping_lion', 'capri_kl', 'pullman_klcc'],
  sgn_end: ['liberty_saigon', 'holiday_inn_sgn_end', 'ibis_saigon_end']
};

const FAM_MODES = {
  brunei: {
    id: 'brunei',
    title: '🕌 Option A: Mit Brunei',
    datesLine: '31.01.–03.02. Brunei (3N) · 03.–11.02. KL (8N)',
    desc: 'Goldene Moscheen, Wasserdorf & Nasenaffen-Bootstour. Sehr ruhig, kein Alkohol im Verkauf.',
    ramadanNote: '🗓️ In Brunei startet um den 8. Februar der Ramadan – deshalb fahren wir schon am <strong>31. Januar</strong> hin, da ist alles ganz normal offen.',
    transportParents: 888,
    transportJurek: 553
  },
  penang: {
    id: 'penang',
    title: '🏮 Option B: Mit Penang',
    datesLine: '31.01.–05.02. Penang (5N) · 05.–11.02. KL (6N)',
    desc: 'Bunte Altstadt, Tempel, Bergbahn & berühmtes Essen. 5 Nächte an einem Ort, gebadet wird im Pool.',
    ramadanNote: '🗓️ Penang liegt genau vor dem chinesischen Neujahrsfest – alle Garküchen, Märkte und Tempel haben entspannt offen.',
    transportParents: 638,
    transportJurek: 428
  }
};

const FAM_DEFAULT_HOTELS = {
  sgn_start: 'holiday_inn_sgn',
  danang: 'sala_danang',
  singapur: 'village_bugis',
  brunei: 'rizqun_brunei',
  penang: 'royale_penang',
  kl: 'oasia_kl',
  sgn_end: 'liberty_saigon'
};

const preloadedSrcs = new Set();
function preloadPhotos(photos, fromIdx, count) {
  if (!Array.isArray(photos)) return;
  for (let i = 0; i < count; i++) {
    const p = photos[fromIdx + i];
    if (p && p.src && !preloadedSrcs.has(p.src)) {
      preloadedSrcs.add(p.src);
      const im = new Image();
      im.decoding = 'async';
      im.src = p.src;
    }
  }
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function formatEur(n) {
  return `${Math.round(n).toLocaleString('de-DE')} €`;
}

function scaleCost(baseEur, verifiedNights, activeNights) {
  if (!baseEur || activeNights <= 0) return 0;
  if (!verifiedNights || verifiedNights === activeNights) return baseEur;
  return Math.round((baseEur * activeNights) / verifiedNights);
}

function buildBookingUrl(base, ci, co, adults, rooms) {
  return `${base}?checkin=${ci}&checkout=${co}&group_adults=${adults}&no_rooms=${rooms}&group_children=0`;
}

function sanitizeHotels(raw) {
  const clean = { ...FAM_DEFAULT_HOTELS };
  if (!isPlainObject(raw)) return clean;
  Object.keys(STAGE_HOTEL_OPTIONS).forEach((k) => {
    if (typeof raw[k] === 'string' && STAGE_HOTEL_OPTIONS[k].includes(raw[k]) && FAM_HOTELS[raw[k]]) {
      clean[k] = raw[k];
    }
  });
  return clean;
}

function loadFamState() {
  const fallback = () => ({ mode: 'brunei', hotels: { ...FAM_DEFAULT_HOTELS } });
  try {
    const raw = localStorage.getItem(FAM_STORAGE_KEY);
    if (!raw) return fallback();
    const p = JSON.parse(raw);
    if (!isPlainObject(p)) return fallback();
    return {
      mode: p.mode === 'penang' ? 'penang' : 'brunei',
      hotels: sanitizeHotels(p.hotels)
    };
  } catch (e) {
    return fallback();
  }
}

let famState = loadFamState();

function saveFamState() {
  try {
    localStorage.setItem(FAM_STORAGE_KEY, JSON.stringify(famState));
  } catch (e) { /* ignore */ }
}

function getStops(mode) {
  const isPenang = mode === 'penang';
  return [
    {
      id: 'sgn_start',
      num: 1,
      city: 'Saigon (Ankommen)',
      dates: 'So 17.01. – Mo 18.01.',
      ci: '2027-01-17',
      co: '2027-01-18',
      nights: 1,
      colorKey: 'saigon',
      badge: '🛬 Ankunft',
      hotelKey: 'sgn_start',
      ideas: [
        'Direkt nach der Landung 5–10 Minuten ins Hotel – kein Weiterflug-Stress am selben Tag',
        'Gemütliche erste Pho-Suppe oder einfach früh schlafen gegen den Jetlag'
      ]
    },
    {
      id: 'danang',
      num: 2,
      city: 'Da Nang & Hoi An (bei Jurek)',
      dates: 'Mo 18.01. – Di 26.01.',
      ci: '2027-01-18',
      co: '2027-01-26',
      nights: 8,
      colorKey: 'danang',
      badge: '🏖️ Strand & Zeit mit Jurek',
      hotelKey: 'danang',
      ideas: [
        'Bunte Lampion-Altstadt Hoi An & entspannte Bootsfahrt',
        'Marmorberge, Lady Buddha & Strandspaziergänge direkt vor dem Hotel',
        'Ein ganz normaler Alltagstag bei mir: Frühstücksladen, Markt & Da Nang erleben'
      ]
    },
    {
      id: 'singapur',
      num: 3,
      city: 'Singapur (Papis Highlight)',
      dates: 'Di 26.01. – So 31.01.',
      ci: '2027-01-26',
      co: '2027-01-31',
      nights: 5,
      colorKey: 'singapur',
      badge: '🦁 4 volle Tage Weltstadt',
      hotelKey: 'singapur',
      ideas: [
        'Gardens by the Bay (Cloud Forest & Flower Dome mit Neujahrsblumen) + Lichtershow',
        'Aussicht über Marina Bay, Bootsfahrt auf dem River & Chinatown mit Lampions',
        'Orchideengarten & entspannt durch die berühmten Hawker Center probieren'
      ]
    },
    isPenang
      ? {
          id: 'middle',
          num: 4,
          city: 'Penang / George Town',
          dates: 'So 31.01. – Fr 05.02.',
          ci: '2027-01-31',
          co: '2027-02-05',
          nights: 5,
          colorKey: 'kl',
          badge: '🏮 Eure Wahl · 5 Nächte',
          hotelKey: 'penang',
          ideas: [
            'Historische Altstadt George Town, Street Art & Clan Jetties',
            'Standseilbahn hoch auf den Penang Hill & großer Kek-Lok-Si-Tempel',
            'Nachmittags entspannt am Hotel-Pool (das Meer dort ist nicht zum Baden geeignet)'
          ]
        }
      : {
          id: 'middle',
          num: 4,
          city: 'Brunei (Bandar Seri Begawan)',
          dates: 'So 31.01. – Mi 03.02.',
          ci: '2027-01-31',
          co: '2027-02-03',
          nights: 3,
          colorKey: 'brunei',
          badge: '🕌 Eure Wahl · 3 Nächte',
          hotelKey: 'brunei',
          ideas: [
            'Beide goldenen Moscheen & das klimatisierte Royal Regalia Museum',
            'Bootstour durch das Wasserdorf Kampong Ayer & Mangroven zu den Nasenaffen',
            'Gadong-Nachtmarkt abends & entspannter Vormittag am Pool'
          ]
        },
    {
      id: 'kl',
      num: 5,
      city: 'Kuala Lumpur (inkl. Chinesisch Neujahr)',
      dates: isPenang ? 'Fr 05.02. – Do 11.02.' : 'Mi 03.02. – Do 11.02.',
      ci: isPenang ? '2027-02-05' : '2027-02-03',
      co: '2027-02-11',
      nights: isPenang ? 6 : 8,
      colorKey: 'kl',
      badge: isPenang ? '🏙️ 6N · Neujahr (06.02.)' : '🏙️ 8N · Neujahr (06.02.)',
      hotelKey: 'kl',
      ideas: [
        'Petronas Twin Towers, KL Tower & Löwentänze zum Chinesischen Neujahr (06./07.02.)',
        'Batu Caves, Thean-Hou-Tempel & Tagesausflug ins historische Malakka',
        'Wäsche waschen in der Suite, Dachpool & viel Luft zum Durchatmen'
      ]
    },
    {
      id: 'sgn_end',
      num: 6,
      city: 'Saigon & Mekong-Delta (Ausklang)',
      dates: 'Do 11.02. – Mo 15.02.',
      ci: '2027-02-11',
      co: '2027-02-15',
      nights: 4,
      colorKey: 'saigon',
      badge: '🌴 4N Abschluss',
      hotelKey: 'sgn_end',
      ideas: [
        'Gemütlicher Tagesausflug ins grüne Mekong-Delta mit Bootstour & Früchten',
        'Cafés, Massage, Dachpool & ganz ohne Hektik Souvenirs holen',
        'Schönes Familien-Abschiedsessen vor dem Heimflug am 15. Februar'
      ]
    }
  ];
}

function getHotelCost(h, nights) {
  if (!h) return { total: 0, parents: 0, jurek: 0 };
  if (h.isSuite) {
    const total = scaleCost(h.totalEur, h.verifiedNights, nights);
    const parents = Math.round((total * 2) / 3);
    return { total, parents, jurek: total - parents };
  }
  const parents = scaleCost(h.parentsEur || 0, h.verifiedNights, nights);
  const jurek = scaleCost(h.jurekEur || 0, h.verifiedNights, nights);
  return { total: parents + jurek, parents, jurek };
}

function computeTotalsFor(mode, hotelsMap) {
  const m = FAM_MODES[mode] || FAM_MODES.brunei;
  const stops = getStops(m.id);
  let hotelsParents = 0;
  let hotelsJurek = 0;
  let nightsTotal = 0;

  stops.forEach((st) => {
    nightsTotal += st.nights;
    const hId = hotelsMap[st.hotelKey] || STAGE_HOTEL_OPTIONS[st.hotelKey][0];
    const c = getHotelCost(FAM_HOTELS[hId], st.nights);
    hotelsParents += c.parents;
    hotelsJurek += c.jurek;
  });

  const parentsPre = hotelsParents + m.transportParents;
  const jurekPre = hotelsJurek + m.transportJurek;
  return {
    mode: m,
    nightsTotal,
    hotelsParents,
    hotelsJurek,
    parentsPre,
    parentsWithPocket: parentsPre + PARENTS_POCKET_EUR,
    jurekPre,
    totalPre: parentsPre + jurekPre
  };
}

function renderSwitch() {
  const host = document.getElementById('fam-switch-grid');
  const noteEl = document.getElementById('fam-ramadan-note');
  if (!host) return;

  const brTotals = computeTotalsFor('brunei', famState.hotels);
  const peTotals = computeTotalsFor('penang', famState.hotels);
  const diffParents = brTotals.parentsPre - peTotals.parentsPre;

  const cards = [
    { m: FAM_MODES.brunei, pricePill: `Eltern ca. ${formatEur(brTotals.parentsPre)}` },
    {
      m: FAM_MODES.penang,
      pricePill: diffParents > 0
        ? `Eltern ca. ${formatEur(peTotals.parentsPre)} (−${formatEur(diffParents)})`
        : `Eltern ca. ${formatEur(peTotals.parentsPre)}`
    }
  ];

  host.innerHTML = cards.map(({ m, pricePill }) => `
    <button type="button" class="fam-switch-btn ${famState.mode === m.id ? 'active' : ''}" data-fam-mode="${m.id}">
      <div class="fam-sw-head">
        <strong>${m.title}</strong>
        <span class="fam-sw-price">${pricePill}</span>
      </div>
      <div class="fam-sw-dates">📅 ${m.datesLine}</div>
      <div class="fam-sw-body">${m.desc}</div>
    </button>
  `).join('');

  if (noteEl) {
    noteEl.innerHTML = (FAM_MODES[famState.mode] || FAM_MODES.brunei).ramadanNote;
  }
}

function renderGalleryHtml(h, st) {
  const photos = Array.isArray(h.photos) ? h.photos : [];
  if (photos.length === 0) {
    return `
      <div class="stop-card-media hotel-photo-wrap">
        <div class="hotel-photo-placeholder">
          <span class="ph-icon">${h.icon || '🏨'}</span>
          <span class="ph-name">${h.name}</span>
          <span class="ph-note">${h.address}</span>
        </div>
        <span class="hotel-photo-badge">${h.stars} · Station ${st.num}</span>
        <span class="hotel-photo-rating">${st.nights === 1 ? '1 Nacht' : `${st.nights} Nächte`}</span>
      </div>
    `;
  }

  const multi = photos.length > 1;
  const galId = `gal_${st.id}_${h.id}`;
  return `
    <div class="fam-gallery-shell" data-gal-shell="${galId}" data-hotel-id="${h.id}">
      <div class="fam-gallery-track" data-gal-track="${galId}" data-gal-hotel="${h.id}">
        ${photos.map((p, idx) => {
          const isTopPriority = st.num <= 2 && idx === 0;
          return `
            <div class="fam-gallery-slide" data-lb-hotel="${h.id}" data-lb-idx="${idx}">
              <img src="${p.src}" width="${p.w || 820}" height="${p.h || 540}" alt="${h.name} – ${p.cap}" loading="${isTopPriority ? 'eager' : 'lazy'}" ${isTopPriority ? 'fetchpriority="high"' : ''} decoding="async" />
              <span class="fam-slide-caption">${p.cap}</span>
            </div>
          `;
        }).join('')}
      </div>
      <span class="hotel-photo-badge">${h.stars} · Station ${st.num}</span>
      <span class="hotel-photo-rating">${st.nights === 1 ? '1 Nacht' : `${st.nights} Nächte`}</span>
      ${multi ? `
        <button type="button" class="fam-gal-nav fam-gal-prev no-print" data-gal-step="-1" data-gal-target="${galId}" aria-label="Vorheriges Foto">‹</button>
        <button type="button" class="fam-gal-nav fam-gal-next no-print" data-gal-step="1" data-gal-target="${galId}" aria-label="Nächstes Foto">›</button>
        <span class="fam-gallery-counter" data-gal-counter="${galId}">1 / ${photos.length}</span>
      ` : '<span class="fam-gallery-counter">Antippen zum Vergrößern</span>'}
    </div>
    ${multi ? `
      <div class="fam-gal-dots no-print" data-gal-dots="${galId}">
        ${photos.map((_, idx) => `<button type="button" class="fam-gal-dot ${idx === 0 ? 'active' : ''}" data-gal-goto="${idx}" data-gal-target="${galId}" aria-label="Foto ${idx + 1}"></button>`).join('')}
        <span class="fam-gal-hint">${photos.length} Fotos · wischen ↔</span>
      </div>
    ` : ''}
  `;
}

function buildStopCardInnerHtml(st, isDrawerOpen) {
  const opts = STAGE_HOTEL_OPTIONS[st.hotelKey] || [];
  const selId = famState.hotels[st.hotelKey] || opts[0];
  const h = FAM_HOTELS[selId] || FAM_HOTELS[opts[0]];
  const c = getHotelCost(h, st.nights);

  const bookUrl = h.isSuite
    ? buildBookingUrl(h.bookingUrl, st.ci, st.co, 3, 2)
    : buildBookingUrl(h.bookingUrl, st.ci, st.co, 2, 1);

  const swapHtml = opts.length > 1 ? `
    <div class="hotel-swap-wrap" style="margin-top:10px;">
      <div class="hotel-swap-label">Anderes Hotel &amp; Zimmer ansehen (${st.nights === 1 ? '1 Nacht' : `${st.nights} Nächte`}, Eltern-Preis):</div>
      <div class="hotel-swap-pills">
        ${opts.map((optId) => {
          const o = FAM_HOTELS[optId];
          const oc = getHotelCost(o, st.nights);
          const shortName = o.name.split(' (')[0];
          const pCount = o.photos ? o.photos.length : 0;
          return `<button type="button" class="swap-pill ${optId === selId ? 'active' : ''}" data-fam-swap-stop="${st.id}" data-fam-swap-key="${st.hotelKey}" data-fam-swap-id="${optId}">${shortName} <small>(${formatEur(oc.parents)}${pCount > 1 ? ` · ${pCount} Fotos` : ''})</small></button>`;
        }).join('')}
      </div>
    </div>
  ` : '';

  const costLabel = c.jurek > 0
    ? `Eltern ca. ${formatEur(c.parents)} <small>(alle 3: ${formatEur(c.total)})</small>`
    : `Eltern ca. ${formatEur(c.parents)} <small>(Jurek: 0 €)</small>`;

  const drId = `fam_ideas_${st.id}`;
  return `
    ${renderGalleryHtml(h, st)}
    <div class="stop-card-body">
      <div class="stop-header-row">
        <span class="priority-badge badge-teal">${st.badge}</span>
        <span class="zudritt-deal-tag">${h.tag}</span>
        <span class="nights-badge">${st.dates}</span>
      </div>
      <h3>${st.city}</h3>

      <div class="selected-hotel-box">
        <div class="selected-hotel-top">
          <strong>🏨 ${h.name}</strong>
          <span class="selected-hotel-cost">${costLabel}</span>
        </div>
        <div class="hotel-address-box">
          <div><strong>Lage:</strong> ${h.address}</div>
          <div>${h.highlight}</div>
        </div>
        <div class="fam-hotel-sub">
          <span>🛏️ ${h.roomNote}</span>
        </div>
      </div>

      ${swapHtml}

      <div style="margin-top:8px;">
        <a href="${bookUrl}" target="_blank" rel="noopener" class="fam-booking-subtle">Auf Booking.com ansehen ↗</a>
      </div>

      <details class="fam-ideas-drawer" data-fam-drawer="${drId}" ${isDrawerOpen ? 'open' : ''}>
        <summary>✨ Ideen für hier (aufklappen)</summary>
        <ul>
          ${st.ideas.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <div class="fam-ideas-foot">Nichts davon ist Pflicht – ganz entspannt.</div>
      </details>
    </div>
  `;
}

function bindTrackScroll(rootEl) {
  rootEl.querySelectorAll('[data-gal-track]').forEach((track) => {
    const id = track.dataset.galTrack;
    const h = FAM_HOTELS[track.dataset.galHotel];
    let raf = null;
    track.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const w = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / w);
        const total = track.children.length;
        const counter = rootEl.querySelector(`[data-gal-counter="${id}"]`);
        if (counter) counter.textContent = `${Math.min(idx + 1, total)} / ${total}`;
        const dotsWrap = rootEl.querySelector(`[data-gal-dots="${id}"]`);
        if (dotsWrap) {
          dotsWrap.querySelectorAll('.fam-gal-dot').forEach((d, di) => {
            d.classList.toggle('active', di === idx);
          });
        }
        if (h && h.photos) preloadPhotos(h.photos, idx + 1, 2);
      });
    }, { passive: true });
  });
}

function renderAllStops() {
  const host = document.getElementById('fam-stops-container');
  if (!host) return;
  const openDrawers = new Set();
  host.querySelectorAll('details[data-fam-drawer][open]').forEach((d) => openDrawers.add(d.dataset.famDrawer));

  const stops = getStops(famState.mode);
  host.innerHTML = stops.map((st) => `
    <article id="stop-${st.id}" class="itinerary-stop-card fam-stop-card border-${st.colorKey}">
      ${buildStopCardInnerHtml(st, openDrawers.has(`fam_ideas_${st.id}`))}
    </article>
  `).join('');

  bindTrackScroll(host);
  // Preload slide 2 of top 2 cards for instant first swipe
  stops.slice(0, 2).forEach((st) => {
    const h = FAM_HOTELS[famState.hotels[st.hotelKey]];
    if (h && h.photos) preloadPhotos(h.photos, 1, 2);
  });
}

function updateSingleStopCard(stopId) {
  const card = document.getElementById(`stop-${stopId}`);
  const st = getStops(famState.mode).find((x) => x.id === stopId);
  if (!card || !st) {
    renderAllStops();
    return;
  }
  const drawer = card.querySelector('details[data-fam-drawer]');
  const wasOpen = Boolean(drawer && drawer.open);
  card.innerHTML = buildStopCardInnerHtml(st, wasOpen);
  bindTrackScroll(card);
  const h = FAM_HOTELS[famState.hotels[st.hotelKey]];
  if (h && h.photos) preloadPhotos(h.photos, 0, 3);
}

function renderCosts() {
  const t = computeTotalsFor(famState.mode, famState.hotels);
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('cost-parents-pre', formatEur(t.parentsPre));
  setText('cost-parents-sub', `Hotels (${formatEur(t.hotelsParents)}) + Flüge (${formatEur(t.mode.transportParents)})`);
  setText('cost-parents-all', formatEur(t.parentsWithPocket));
  setText('cost-jurek-pre', formatEur(t.jurekPre));
  setText('cost-total-pre', formatEur(t.totalPre));
  setText('cost-total-sub', `${t.nightsTotal} Nächte · alle 3 zusammen`);
  setText('sticky-parents-text', `Eltern vorab: ${formatEur(t.parentsPre)}`);
  setText('sticky-mode-text', `${famState.mode === 'penang' ? 'Mit Penang' : 'Mit Brunei'} · ${t.nightsTotal} Nächte`);
}

function buildShareWhatsAppText() {
  const t = computeTotalsFor(famState.mode, famState.hotels);
  const stops = getStops(famState.mode);
  const lines = stops.map((st) => {
    const h = FAM_HOTELS[famState.hotels[st.hotelKey]];
    return `• ${st.city} (${st.nights}N): ${h ? h.name.split(' (')[0] : ''}`;
  });
  return [
    'Hallo Jurek! Unsere Hotel-Auswahl gerade 😊',
    `Route: ${famState.mode === 'penang' ? 'Option B (Mit Penang)' : 'Option A (Mit Brunei)'}`,
    '',
    ...lines,
    '',
    `Eltern vorab ca. ${formatEur(t.parentsPre)} (alle 3 ca. ${formatEur(t.totalPre)})`
  ].join('\n');
}

// Lightbox State + Touch-Swipe
const lbState = { hotelId: null, idx: 0, touchX: null };

function renderLightbox() {
  const modal = document.getElementById('fam-lightbox');
  const h = FAM_HOTELS[lbState.hotelId];
  if (!modal || !h || !h.photos || !h.photos.length) return;
  const total = h.photos.length;
  const idx = ((lbState.idx % total) + total) % total;
  lbState.idx = idx;
  const p = h.photos[idx];
  document.getElementById('fam-lb-title').textContent = `${h.name.split(' (')[0]} (${idx + 1} / ${total})`;
  const img = document.getElementById('fam-lb-img');
  img.src = p.src;
  img.alt = `${h.name} – ${p.cap}`;
  document.getElementById('fam-lb-cap').textContent = p.cap;
  document.getElementById('fam-lb-prev').style.display = total > 1 ? 'inline-flex' : 'none';
  document.getElementById('fam-lb-next').style.display = total > 1 ? 'inline-flex' : 'none';
  preloadPhotos(h.photos, (idx + 1) % total, 2);
  modal.classList.add('open');
}

function closeLightbox() {
  const modal = document.getElementById('fam-lightbox');
  if (modal) modal.classList.remove('open');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function renderAllFam() {
  renderSwitch();
  renderAllStops();
  renderCosts();
}

function setupListeners() {
  document.addEventListener('click', (e) => {
    const modeBtn = e.target.closest('[data-fam-mode]');
    if (modeBtn) {
      const next = modeBtn.dataset.famMode === 'penang' ? 'penang' : 'brunei';
      if (famState.mode !== next) {
        famState.mode = next;
        saveFamState();
        renderAllFam();
        showToast(next === 'penang' ? 'Mit Penang' : 'Mit Brunei');
      }
      return;
    }

    const swapBtn = e.target.closest('[data-fam-swap-key]');
    if (swapBtn) {
      const stopId = swapBtn.dataset.famSwapStop;
      const k = swapBtn.dataset.famSwapKey;
      const id = swapBtn.dataset.famSwapId;
      if (STAGE_HOTEL_OPTIONS[k] && STAGE_HOTEL_OPTIONS[k].includes(id)) {
        famState.hotels[k] = id;
        saveFamState();
        updateSingleStopCard(stopId);
        renderSwitch();
        renderCosts();
        showToast(`${FAM_HOTELS[id].name.split(' (')[0]}`);
      }
      return;
    }

    const navBtn = e.target.closest('[data-gal-step]');
    if (navBtn) {
      const track = document.querySelector(`[data-gal-track="${navBtn.dataset.galTarget}"]`);
      if (track) {
        const w = track.clientWidth || 1;
        const cur = Math.round(track.scrollLeft / w);
        const total = track.children.length;
        const next = (cur + Number(navBtn.dataset.galStep) + total) % total;
        track.scrollTo({ left: next * w, behavior: 'smooth' });
      }
      return;
    }

    const dotBtn = e.target.closest('[data-gal-goto]');
    if (dotBtn) {
      const track = document.querySelector(`[data-gal-track="${dotBtn.dataset.galTarget}"]`);
      if (track) {
        const w = track.clientWidth || 1;
        track.scrollTo({ left: Number(dotBtn.dataset.galGoto) * w, behavior: 'smooth' });
      }
      return;
    }

    const slide = e.target.closest('[data-lb-hotel]');
    if (slide) {
      lbState.hotelId = slide.dataset.lbHotel;
      lbState.idx = Number(slide.dataset.lbIdx) || 0;
      renderLightbox();
    }
  });

  const lb = document.getElementById('fam-lightbox');
  document.getElementById('fam-lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('fam-lb-prev')?.addEventListener('click', () => {
    lbState.idx -= 1;
    renderLightbox();
  });
  document.getElementById('fam-lb-next')?.addEventListener('click', () => {
    lbState.idx += 1;
    renderLightbox();
  });
  lb?.addEventListener('click', (e) => {
    if (e.target.id === 'fam-lightbox') closeLightbox();
  });
  lb?.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length === 1) lbState.touchX = e.touches[0].clientX;
  }, { passive: true });
  lb?.addEventListener('touchend', (e) => {
    if (lbState.touchX === null || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - lbState.touchX;
    lbState.touchX = null;
    if (Math.abs(dx) > 40) {
      lbState.idx += dx < 0 ? 1 : -1;
      renderLightbox();
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbState.idx -= 1; renderLightbox(); }
    if (e.key === 'ArrowRight') { lbState.idx += 1; renderLightbox(); }
  });

  document.getElementById('wa-share-btn')?.addEventListener('click', () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(buildShareWhatsAppText())}`, '_blank', 'noopener');
  });

  document.getElementById('reset-fam-btn')?.addEventListener('click', () => {
    famState = { mode: 'brunei', hotels: { ...FAM_DEFAULT_HOTELS } };
    saveFamState();
    renderAllFam();
    showToast('Auswahl zurückgesetzt');
  });
}

function initTheme() {
  const btn = document.getElementById('theme-toggle-btn');
  const apply = (mode) => {
    const dark = mode === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (btn) {
      btn.textContent = dark ? '☀️ Hell' : '🌙 Dark';
      btn.setAttribute('aria-pressed', String(dark));
    }
  };
  let stored = null;
  try { stored = localStorage.getItem(FAM_THEME_KEY); } catch (e) { stored = null; }
  apply(stored === 'dark' ? 'dark' : 'light');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(FAM_THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderAllFam();
  setupListeners();
});
