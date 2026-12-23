/* Unsere gemeinsame Asien-Reise 2027 – Mutti, Papi & Jurek (29 Nächte)
 * v26: 184 echte Booking.com Zimmer-, Pool- & Badfotos (8 echte Fotos pro Hotel!),
 * realistisch optimierter Anteil für Jurek (~1.520–1.540 € statt 2.352 €!),
 * Heller Modus Standard & 60fps Einzelkarten-Wechsel ohne Flackern.
 * Speichert ausschließlich lokal im Browser (localStorage) – keine externen Anfragen.
 */
const FAM_STORAGE_KEY = 'asien_reise_2027_family_v26';
const FAM_THEME_KEY = 'asien_reise_2027_theme_parents';
const PARENTS_POCKET_EUR = 1650;

const FAM_HOTELS = {
  // 1. Saigon Start (1N · Eltern 1 Zimmer)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Fair & nah · 5 Min. Terminal · Pool',
    roomNote: '1 Eltern-Zimmer · nach dem langen Flug sofort ins Bett',
    verifiedNights: 1,
    parentsEur: 74,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/ibis_saigon/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
    address: 'Direkt beim Flughafen Saigon (5 Min. Fahrt)',
    highlight: 'Perfekt zum Ankommen & Ausschlafen · Rooftop-Pool & gutes Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    stars: '5★',
    tag: '🏊 50m-Pool · große 28-m²-Zimmer',
    roomNote: '1 großes Eltern-Zimmer (28 m²) · viel Platz zum Ankommen',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/holiday_inn_sgn/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Ca. 5–10 Min. vom Flughafen Saigon',
    highlight: 'Große moderne Zimmer, 50m-Außenpool & starkes Frühstücksbuffet',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  },

  // 2. Da Nang (9N · Eltern 1 Zimmer · Jurek wohnt zu Hause = 0 €!)
  sala_danang: {
    id: 'sala_danang',
    name: 'Sala Danang Beach Hotel',
    stars: '4★+ Strand',
    tag: '🏖️ 1 Min. Strand · 25. Stock Pool',
    roomNote: '1 Eltern-Zimmer mit Frühstück · Jurek wohnt nebenan (0 €)',
    verifiedNights: 9,
    parentsEur: 560,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/sala_danang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sala_danang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sala_danang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sala_danang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sala_danang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sala_danang/6.webp", "cap": "🌇 Ausblick", "w": 629, "h": 768}, {"src": "assets/hotels/gallery/sala_danang/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 540}, {"src": "assets/hotels/gallery/sala_danang/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Direkt am My Khe Beach (1 Min. zum Sandstrand!)',
    highlight: 'Muttis Strand-Wunsch: Hochhaus am Meer, 25. Stock Rooftop-Pool & Frühstück inkl.',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html'
  },
  zen_lotus: {
    id: 'zen_lotus',
    name: 'Zen Lotus Hotel & Apartment',
    stars: '4★ · 8,7/10',
    tag: '💚 150 m Strand + Sauna · spart 230 €!',
    roomNote: '1 Eltern-Zimmer inkl. Frühstück · ganz nah an Jureks Wohnung',
    verifiedNights: 9,
    parentsEur: 330,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/zen_lotus/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/8.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}],
    address: 'An Thuong Strandviertel (2 Gehminuten zum Strand!)',
    highlight: 'Super günstig, nur 150 m zum Strand, Rooftop-Pool + Sauna & Frühstück inkl.',
    bookingUrl: 'https://www.booking.com/hotel/vn/zen-lotus-amp-apartment-ngu-hanh-son.de.html'
  },
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel & Apartment',
    stars: '4★ · 9,2/10',
    tag: '💚 Spar-Sieger · 40 m² + Sauna & Fr.',
    roomNote: 'Großes 40-m²-Studio für Eltern inkl. Frühstück · spart 241 €!',
    verifiedNights: 9,
    parentsEur: 319,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/dolphin_danang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/6.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/dolphin_danang/8.webp", "cap": "🏨 Hotelansicht", "w": 820, "h": 546}],
    address: 'Strandviertel Da Nang (wenige Minuten zum Meer)',
    highlight: 'Riesiges 40-m²-Zimmer, Frühstück & Sauna inkl. – Top-Bewertung (9,2/10)',
    bookingUrl: 'https://www.booking.com/hotel/vn/dolphin-and-apartment.de.html'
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
    photos: [{"src": "assets/hotels/gallery/melia_danang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/melia_danang/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Han River · weiter Blick über Da Nang & Drachenbrücke',
    highlight: 'Große 41-m²-Zimmer mit Balkon und überdachter Innenpool für kühle Januartage',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html'
  },
  sheraton_danang: {
    id: 'sheraton_danang',
    name: 'Four Points by Sheraton Danang',
    stars: '5★ Strand',
    tag: '🏖️ 36. Stock Rooftop-Pool · Strand',
    roomNote: '1 Eltern-Zimmer hoch oben mit Balkon · Jurek wohnt zu Hause',
    verifiedNights: 1,
    parentsEur: 95,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/sheraton_danang/1.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/2.webp", "cap": "🏊 Pool", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/sheraton_danang/3.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/4.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/5.webp", "cap": "✨ Lobby", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/7.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/sheraton_danang/8.webp", "cap": "🏊 Pool", "w": 820, "h": 546}],
    address: 'Vo Nguyen Giap Strandpromenade, My Khe Beach',
    highlight: 'Eines der höchsten Strandhotels in Da Nang (36. Stock Pool) – 5★ direkt am Meer',
    bookingUrl: 'https://www.booking.com/hotel/vn/four-points-by-sheraton-danang.de.html'
  },

  // 3. Singapur (5N · Eltern Wunsch-Hotel, Jurek faires eigenes Einzelzimmer ~542 €!)
  village_bugis: {
    id: 'village_bugis',
    name: 'Village Hotel Bugis',
    stars: '4★',
    tag: '⭐ Große 32-m²-Zimmer · Pool & MRT',
    roomNote: 'Großes 32-m²-Elternzimmer mit Fenster · Jurek günstiges Einzelzimmer nebenan',
    verifiedNights: 5,
    parentsEur: 745,
    jurekEur: 542,
    photos: [{"src": "assets/hotels/gallery/village_bugis/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 538}, {"src": "assets/hotels/gallery/village_bugis/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 519}, {"src": "assets/hotels/gallery/village_bugis/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/village_bugis/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/village_bugis/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/village_bugis/6.webp", "cap": "🏊 Pool", "w": 512, "h": 768}, {"src": "assets/hotels/gallery/village_bugis/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 538}, {"src": "assets/hotels/gallery/village_bugis/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Bugis / Kampong Glam · 5 Min. zur U-Bahn (MRT)',
    highlight: 'Riesige 32-m²-Zimmer (in Singapur sehr selten!), Außenpool und tolle zentrale Lage',
    bookingUrl: 'https://www.booking.com/hotel/sg/golden-landmark.de.html'
  },
  rest_bugis: {
    id: 'rest_bugis',
    name: 'Rest Bugis Hotel (Zimmer mit Fenster)',
    stars: '4★',
    tag: '💚 Spar-Tipp · Pool in Bugis (−203 €)',
    roomNote: '2 getrennte kompakte Zimmer (mit Fenster) · spart über 200 €!',
    verifiedNights: 5,
    parentsEur: 542,
    jurekEur: 542,
    photos: [{"src": "assets/hotels/gallery/rest_bugis/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/rest_bugis/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/rest_bugis/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 547}, {"src": "assets/hotels/gallery/rest_bugis/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/rest_bugis/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/rest_bugis/6.webp", "cap": "🛁 Badezimmer", "w": 512, "h": 768}, {"src": "assets/hotels/gallery/rest_bugis/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/rest_bugis/8.webp", "cap": "🌅 Balkon / Terrasse", "w": 549, "h": 768}],
    address: 'Bugis-Viertel · direkt bei Cafés & MRT',
    highlight: 'Schöner Pool & Top-Lage zum deutlich kleineren Preis (Zimmer sind kompakt)',
    bookingUrl: 'https://www.booking.com/hotel/sg/santa-grand-bugis.de.html'
  },
  ibis_albert: {
    id: 'ibis_albert',
    name: 'ibis Styles Singapore Albert',
    stars: '3★+',
    tag: '💚 Günstig · Pool & 2 Min. MRT',
    roomNote: 'Eltern-Zimmer nahe MRT · Jurek Einzelzimmer nebenan',
    verifiedNights: 5,
    parentsEur: 650,
    jurekEur: 542,
    photos: [{"src": "assets/hotels/gallery/ibis_albert/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/6.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_albert/8.webp", "cap": "🌅 Balkon / Terrasse", "w": 820, "h": 615}],
    address: 'Albert Street, Bugis/Rochor · 2 Min. zur Rochor MRT',
    highlight: 'Günstige, saubere Option mit Außenpool im 4. Stock und nur 2 Min. zur U-Bahn',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-styles-singapore-albert.de.html'
  },
  mercure_bugis: {
    id: 'mercure_bugis',
    name: 'Mercure Singapore Bugis',
    stars: '4★',
    tag: '🏊 7. Stock Infinity-Pool',
    roomNote: 'Modernes Eltern-Zimmer beim Hawker Center · Jurek Einzelzimmer nebenan',
    verifiedNights: 5,
    parentsEur: 875,
    jurekEur: 542,
    photos: [{"src": "assets/hotels/gallery/mercure_bugis/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/6.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/mercure_bugis/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
    address: '122 Middle Road, Bugis · 5 Min. zur MRT',
    highlight: 'Beliebtes 4★-Hotel mit schönem Infinity-Pool im 7. Stock und vielen Restaurants',
    bookingUrl: 'https://www.booking.com/hotel/sg/mercure-singapore-bugis.de.html'
  },
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    stars: '4★+ Komfort',
    tag: '✨ 47m-Infinity-Pool (19. Stock)',
    roomNote: 'Großes Eltern-Zimmer · Aufzug direkt in die U-Bahn!',
    verifiedNights: 5,
    parentsEur: 895,
    jurekEur: 542,
    photos: [{"src": "assets/hotels/gallery/jen_orchard/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/8.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 462}],
    address: 'Orchard Road · direkter Lift zur Somerset MRT',
    highlight: 'Spektakulärer 47m-Dachpool über Singapur & komplett regengeschützter MRT-Zugang',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html'
  },

  // 4A. Brunei (3N · 01.–04.02., 4 Tage VOR Ramadan! Jurek günstig nebenan ~131 €!)
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam',
    stars: '4★+',
    tag: '⭐ Zentrum · Pool · 5 Min. Moschee',
    roomNote: 'Eltern zentral im Radisson (32 m²) · Jurek günstig nebenan (131 €)',
    verifiedNights: 3,
    parentsEur: 365,
    jurekEur: 131,
    photos: [{"src": "assets/hotels/gallery/radisson_brunei/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/radisson_brunei/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Zentrum Bandar Seri Begawan · 5 Min. zur Goldenen Moschee',
    highlight: 'Sehr gepflegtes Haus mit schönem Garten-Pool, gutem Frühstück & bester Lage',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html'
  },
  rizqun_brunei: {
    id: 'rizqun_brunei',
    name: 'The Rizqun International Hotel',
    stars: '4★+',
    tag: '🏬 Große 36-m²-Zimmer · Pool & Mall',
    roomNote: 'Eltern im Rizqun (direkt an The Mall) · Jurek günstig nebenan (131 €)',
    verifiedNights: 3,
    parentsEur: 401,
    jurekEur: 131,
    photos: [{"src": "assets/hotels/gallery/rizqun_brunei/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/rizqun_brunei/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 566}, {"src": "assets/hotels/gallery/rizqun_brunei/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/rizqun_brunei/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/rizqun_brunei/5.webp", "cap": "🏊 Pool", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/rizqun_brunei/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/rizqun_brunei/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/rizqun_brunei/8.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}],
    address: 'Gadong · direkt verbunden mit The Mall & nah am Nachtmarkt',
    highlight: 'Große Zimmer, schöner Außenpool und trockenen Fußes zu Cafés & Restaurants',
    bookingUrl: 'https://www.booking.com/hotel/bn/po-the-rizqun-international-hotel.de.html'
  },
  empire_brunei: {
    id: 'empire_brunei',
    name: 'The Empire Brunei (Palast-Resort)',
    stars: '5★ Palast',
    tag: '👑 60-m²-Traumzimmer am Meer',
    roomNote: 'Eltern im 60-m²-Palastzimmer mit Balkon · Jurek günstig in BSB (131 €)',
    verifiedNights: 3,
    parentsEur: 783,
    jurekEur: 131,
    photos: [{"src": "assets/hotels/gallery/empire_brunei/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/empire_brunei/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 535}, {"src": "assets/hotels/gallery/empire_brunei/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/empire_brunei/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/empire_brunei/5.webp", "cap": "🏊 Pool", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/empire_brunei/6.webp", "cap": "🏊 Pool", "w": 503, "h": 768}, {"src": "assets/hotels/gallery/empire_brunei/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/empire_brunei/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 576, "h": 768}],
    address: 'Küste bei Bandar Seri Begawan (ca. 20 Min. ins Zentrum)',
    highlight: 'Ehemaliges Sultans-Gästehaus mit Marmor-Lobby, 4 Pools & eigenem Strand',
    bookingUrl: 'https://www.booking.com/hotel/bn/the-empire-country-club.de.html'
  },

  // 4B. Penang (4N · 01.–05.02., vor CNY & vor Ramadan!)
  royale_penang: {
    id: 'royale_penang',
    name: 'Royale Chulan Penang',
    stars: '4★ Heritage',
    tag: '⭐ Altstadt-Charme & Pool (8,7/10)',
    roomNote: '2 getrennte 28–35-m²-Zimmer · direkt an der UNESCO-Altstadt',
    verifiedNights: 5,
    parentsEur: 365,
    jurekEur: 365,
    photos: [{"src": "assets/hotels/gallery/royale_penang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 532}, {"src": "assets/hotels/gallery/royale_penang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/royale_penang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/royale_penang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 512}, {"src": "assets/hotels/gallery/royale_penang/6.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 490}, {"src": "assets/hotels/gallery/royale_penang/8.webp", "cap": "🌅 Balkon / Terrasse", "w": 820, "h": 543}],
    address: 'Weld Quay, George Town · direkt am Hafen & den Clan Jetties',
    highlight: 'Wunderschönes historisches Gebäude mit Pool – Altstadt & berühmtes Essen vor der Tür',
    bookingUrl: 'https://www.booking.com/hotel/my/the-royale-bintang-penang.de.html'
  },
  jen_penang: {
    id: 'jen_penang',
    name: 'JEN Penang Georgetown (Shangri-La)',
    stars: '4★ Zentral',
    tag: '🏙️ Pool + Sauna · alles zu Fuß',
    roomNote: '2 getrennte 28–30-m²-Zimmer · großes Frühstücksbuffet',
    verifiedNights: 5,
    parentsEur: 495,
    jurekEur: 365,
    photos: [{"src": "assets/hotels/gallery/jen_penang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 449}, {"src": "assets/hotels/gallery/jen_penang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 503}, {"src": "assets/hotels/gallery/jen_penang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 449}, {"src": "assets/hotels/gallery/jen_penang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 513}, {"src": "assets/hotels/gallery/jen_penang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/jen_penang/6.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_penang/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_penang/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 663, "h": 768}],
    address: 'Zentrum George Town · direkt an Shopping & Restaurants',
    highlight: 'Sehr bequeme Shangri-La-Qualität mit Pool, Sauna und kurzen Wegen überallhin',
    bookingUrl: 'https://www.booking.com/hotel/my/jen-penang.de.html'
  },
  g_kelawai: {
    id: 'g_kelawai',
    name: 'G Hotel Kelawai',
    stars: '5★ Modern',
    tag: '✨ 24. Stock Infinity-Pool (9,1/10)',
    roomNote: '2 getrennte 35-m²-Zimmer · schicker Dachpool',
    verifiedNights: 5,
    parentsEur: 555,
    jurekEur: 365,
    photos: [{"src": "assets/hotels/gallery/g_kelawai/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 431}, {"src": "assets/hotels/gallery/g_kelawai/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 547}, {"src": "assets/hotels/gallery/g_kelawai/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/g_kelawai/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 454}, {"src": "assets/hotels/gallery/g_kelawai/5.webp", "cap": "🏊 Pool", "w": 820, "h": 510}, {"src": "assets/hotels/gallery/g_kelawai/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/g_kelawai/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 614}, {"src": "assets/hotels/gallery/g_kelawai/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 771, "h": 768}],
    address: 'Gurney Drive, Penang · zwischen 2 großen Malls',
    highlight: 'Modernes 5★-Hotel mit tollem Infinity-Pool im 24. Stock und viel Ruhe',
    bookingUrl: 'https://www.booking.com/hotel/my/g-kelawai.de.html'
  },

  // 5. Kuala Lumpur (9N bei Brunei / 8N bei Penang · inkl. Chinesisch Neujahr!)
  oasia_kl: {
    id: 'oasia_kl',
    name: 'Oasia Suites KLCC (78 m² Suite · 2 Schlafz.)',
    stars: '4★ Hotel-Suite',
    tag: '⭐ 2 Schlafzimmer, 2 Bäder & Waschmaschine!',
    roomNote: '1 gemeinsame 78-m²-Hotel-Suite (2 getrennte Schlafzimmer, 2 Bäder · nur ~34 €/N für Jurek!)',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 921,
    photos: [{"src": "assets/hotels/gallery/oasia_kl/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 522}, {"src": "assets/hotels/gallery/oasia_kl/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/oasia_kl/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 594}, {"src": "assets/hotels/gallery/oasia_kl/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/oasia_kl/5.webp", "cap": "🏊 Pool", "w": 511, "h": 768}, {"src": "assets/hotels/gallery/oasia_kl/6.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/oasia_kl/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/oasia_kl/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 494}],
    address: 'Zentrum KLCC · ruhige grüne Lage nahe KL Tower & Petronas Towers',
    highlight: 'Unser Zuhause auf Zeit: 2 echte Schlafzimmer, 2 Bäder, Wohnzimmer, Waschmaschine & Dachpool!',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html'
  },
  ibis_klcc: {
    id: 'ibis_klcc',
    name: 'ibis Kuala Lumpur City Centre',
    stars: '4★ Hotel',
    tag: '💚 Günstig · Dach-Infinity-Pool',
    roomNote: '2 komplett getrennte Hotelzimmer (22–30 m²)',
    verifiedNights: 9,
    parentsEur: 441,
    jurekEur: 440,
    photos: [{"src": "assets/hotels/gallery/ibis_klcc/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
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
    photos: [{"src": "assets/hotels/gallery/sleeping_lion/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 576}, {"src": "assets/hotels/gallery/sleeping_lion/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/7.webp", "cap": "🛁 Badezimmer", "w": 513, "h": 768}, {"src": "assets/hotels/gallery/sleeping_lion/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Bukit Bintang · 5 Min. zur berühmten Jalan Alor Streetfood-Straße',
    highlight: 'Spektakulärer Infinity-Pool im 37. Stock, modern & super zentral',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html'
  },
  capri_kl: {
    id: 'capri_kl',
    name: 'Capri by Fraser, Bukit Bintang',
    stars: '4★+ Hochhaus',
    tag: '✨ 41. Stock Salzwasser-Infinity-Pool',
    roomNote: 'Moderne Hochhaus-Zimmer mit weitem Ausblick',
    verifiedNights: 1,
    parentsEur: 95,
    jurekEur: 65,
    photos: [{"src": "assets/hotels/gallery/capri_kl/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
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
    photos: [{"src": "assets/hotels/gallery/pullman_klcc/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/6.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/pullman_klcc/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
    address: 'Direkt gegenüber Pavilion KL (goldenes Dreieck)',
    highlight: 'Sehr großzügige 5★-Hotel-Suite mit großer Pool-Landschaft und Top-Lage',
    bookingUrl: 'https://www.booking.com/hotel/my/pullman-kuala-lumpur-city-centre-hotel-and-residences.de.html'
  },

  // 6. Saigon Abschluss (2N · 13.–15.02., entspannter Sicherheits-Puffer!)
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Fair & entspannt · Rooftop-Pool · 5 Min. T2',
    roomNote: '2 getrennte Zimmer · entspannter 2-Nächte-Abschluss vor dem Heimflug',
    verifiedNights: 1,
    parentsEur: 68,
    jurekEur: 67,
    photos: [{"src": "assets/hotels/gallery/ibis_saigon/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
    address: '5 Min. vom Flughafen Saigon (kurzer Weg am Abflugmorgen!)',
    highlight: 'Sauber, modern, Dachpool und null Stress vor dem Heimflug am 15. Februar',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },
  holiday_inn_sgn_end: {
    id: 'holiday_inn_sgn_end',
    name: 'Holiday Inn & Suites Saigon',
    stars: '5★ IHG',
    tag: '🏊 50m-Außenpool · 28-m²-Zimmer',
    roomNote: '2 getrennte große Zimmer · viel Komfort für die letzten 2 Nächte',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 133,
    photos: [{"src": "assets/hotels/gallery/holiday_inn_sgn/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Tan Binh · 5 Min. zum Flughafen, ca. 15 Min. ins Zentrum',
    highlight: 'Riesiger 50m-Pool zum Erholen, große Zimmer und kurzer Weg zum Heimflug',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  }
};

const STAGE_HOTEL_OPTIONS = {
  sgn_start: ['ibis_saigon', 'holiday_inn_sgn'],
  danang: ['sala_danang', 'zen_lotus', 'dolphin_danang', 'melia_danang', 'sheraton_danang'],
  singapur: ['village_bugis', 'rest_bugis', 'ibis_albert', 'mercure_bugis', 'jen_orchard'],
  brunei: ['radisson_brunei', 'rizqun_brunei', 'empire_brunei'],
  penang: ['royale_penang', 'jen_penang', 'g_kelawai'],
  kl: ['oasia_kl', 'ibis_klcc', 'sleeping_lion', 'capri_kl', 'pullman_klcc'],
  sgn_end: ['ibis_saigon_end', 'holiday_inn_sgn_end']
};

const FAM_MODES = {
  brunei: {
    id: 'brunei',
    title: '🕌 Option A: Mit Brunei',
    datesLine: '01.–04.02. Brunei (3N) · 04.–13.02. KL (9N)',
    desc: 'Goldene Moscheen, Wasserdorf & Nasenaffen-Bootstour. Sehr ruhig, kein Alkohol im Verkauf.',
    ramadanNote: '🗓️ In Brunei startet um den 8. Februar der Ramadan – deshalb fahren wir schon am <strong>1. Februar</strong> hin (4 Tage vorher, Di &amp; Mi alles normal offen!).',
    transportParents: 888,
    transportJurek: 428
  },
  penang: {
    id: 'penang',
    title: '🏮 Option B: Mit Penang',
    datesLine: '01.–05.02. Penang (4N) · 05.–13.02. KL (8N)',
    desc: 'Bunte Altstadt, Tempel, Bergbahn & berühmtes Essen. 4 Nächte an einem Ort, gebadet wird im Pool.',
    ramadanNote: '🗓️ Penang liegt genau vor dem chinesischen Neujahrsfest – alle Garküchen, Märkte und Tempel haben entspannt offen.',
    transportParents: 598,
    transportJurek: 283
  }
};

const FAM_DEFAULT_HOTELS = {
  sgn_start: 'ibis_saigon',
  danang: 'sala_danang',
  singapur: 'village_bugis',
  brunei: 'radisson_brunei',
  penang: 'royale_penang',
  kl: 'oasia_kl',
  sgn_end: 'ibis_saigon_end'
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
        'Direkt nach der Landung 5 Minuten ins Hotel – kein Weiterflug-Stress am selben Tag',
        'Gemütliche erste Pho-Suppe oder einfach früh schlafen gegen den Jetlag'
      ]
    },
    {
      id: 'danang',
      num: 2,
      city: 'Da Nang & Hoi An (bei Jurek)',
      dates: 'Mo 18.01. – Mi 27.01.',
      ci: '2027-01-18',
      co: '2027-01-27',
      nights: 9,
      colorKey: 'danang',
      badge: '🏖️ 9N Strand & Zeit mit Jurek',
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
      dates: 'Mi 27.01. – Mo 01.02.',
      ci: '2027-01-27',
      co: '2027-02-01',
      nights: 5,
      colorKey: 'singapur',
      badge: '🦁 5N · 4 volle Tage',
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
          dates: 'Mo 01.02. – Fr 05.02.',
          ci: '2027-02-01',
          co: '2027-02-05',
          nights: 4,
          colorKey: 'kl',
          badge: '🏮 Eure Wahl · 4 Nächte',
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
          dates: 'Mo 01.02. – Do 04.02.',
          ci: '2027-02-01',
          co: '2027-02-04',
          nights: 3,
          colorKey: 'brunei',
          badge: '🕌 Eure Wahl · 3 Nächte',
          hotelKey: 'brunei',
          ideas: [
            'Beide goldenen Moscheen (Di & Mi komplett offen!) & das klimatisierte Royal Regalia Museum',
            'Bootstour durch das Wasserdorf Kampong Ayer & Mangroven zu den Nasenaffen',
            'Gadong-Nachtmarkt abends & entspannter Vormittag am Pool'
          ]
        },
    {
      id: 'kl',
      num: 5,
      city: 'Kuala Lumpur (inkl. Chinesisch Neujahr)',
      dates: isPenang ? 'Fr 05.02. – Sa 13.02.' : 'Do 04.02. – Sa 13.02.',
      ci: isPenang ? '2027-02-05' : '2027-02-04',
      co: '2027-02-13',
      nights: isPenang ? 8 : 9,
      colorKey: 'kl',
      badge: isPenang ? '🏙️ 8N · Neujahr (06.02.)' : '🏙️ 9N · Neujahr (06.02.)',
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
      city: 'Saigon (2N entspannter Abschluss)',
      dates: 'Sa 13.02. – Mo 15.02.',
      ci: '2027-02-13',
      co: '2027-02-15',
      nights: 2,
      colorKey: 'saigon',
      badge: '🌴 2N sicherer Puffer',
      hotelKey: 'sgn_end',
      ideas: [
        'Kein Flug-Stress vor dem Heimflug – den ganzen Sonntag entspannt am Pool & im Café',
        'Schönes Familien-Abschiedsessen & Montagmorgen in 5 Min. am Flughafen'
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
  if (photos.length === 0) return '';

  const multi = photos.length > 1;
  const galId = `gal_${st.id}_${h.id}`;
  return `
    <div class="fam-gallery-shell" data-gal-shell="${galId}" data-hotel-id="${h.id}">
      <div class="fam-gallery-track" data-gal-track="${galId}" data-gal-hotel="${h.id}">
        ${photos.map((p, idx) => {
          const isTopPriority = st.num <= 2 && idx === 0;
          return `
            <div class="fam-gallery-slide" data-lb-hotel="${h.id}" data-lb-idx="${idx}">
              <img src="${p.src}" width="${p.w || 820}" height="${p.h || 546}" alt="${h.name} – ${p.cap}" loading="${isTopPriority ? 'eager' : 'lazy'}" ${isTopPriority ? 'fetchpriority="high"' : ''} decoding="async" />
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
      ` : ''}
    </div>
    ${multi ? `
      <div class="fam-gal-dots no-print" data-gal-dots="${galId}">
        ${photos.map((_, idx) => `<button type="button" class="fam-gal-dot ${idx === 0 ? 'active' : ''}" data-gal-goto="${idx}" data-gal-target="${galId}" aria-label="Foto ${idx + 1}"></button>`).join('')}
        <span class="fam-gal-hint">${photos.length} echte Fotos · wischen ↔</span>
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
          return `<button type="button" class="swap-pill ${optId === selId ? 'active' : ''}" data-fam-swap-stop="${st.id}" data-fam-swap-key="${st.hotelKey}" data-fam-swap-id="${optId}">${shortName} <small>(${formatEur(oc.parents)})</small></button>`;
        }).join('')}
      </div>
    </div>
  ` : '';

  const costLabel = c.jurek > 0
    ? `Eltern ca. ${formatEur(c.parents)} <small>(Jurek: ${formatEur(c.jurek)})</small>`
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
