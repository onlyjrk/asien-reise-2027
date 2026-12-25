/* Unsere gemeinsame Asien-Reise 2027 – Mutti, Papi & Jurek (29 Nächte)
 * v34: Finaler Opus-5.6-Max-gepruefter Buchungsstand (6/6 Wunsch-Hotels eingeloggt,
 * 1+9+5+5+7+2 = 29N, 3x 20 kg gemeinsame Flugbuchungen, 100 % inkl. Steuern & 12 echte Fotos je Hotel).
 * Speichert ausschließlich lokal im Browser (localStorage) – keine externen Anfragen.
 */
const FAM_STORAGE_KEY = 'asien_reise_2027_family_v34';
const FAM_PREV_STORAGE_KEY = 'asien_reise_2027_family_v33';
const FAM_THEME_KEY = 'asien_reise_2027_theme_parents';
const PARENTS_POCKET_EUR = 1650;
const LOCKED_STAGES = new Set(['sgn_start', 'danang', 'singapur', 'penang', 'kl', 'sgn_end']);

const FAM_HOTELS = {
  // 1. Saigon Start (1N: 17.–18.01. · ✅ EINGELOGGT · live Checkout geprüft 25.12.)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Direkt am Flughafen · Rooftop-Pool · gratis Shuttle',
    roomNote: '1 Eltern-Zimmer · nach dem langen Flug sofort ins Bett (inkl. gratis Shuttle)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 15.01. inklusive (88 € inkl. Steuern, keine Vorauszahlung · Festpreis wäre 74 €)',
    verifiedNights: 1,
    parentsEur: 88,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/ibis_saigon/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/ibis_saigon/12.webp", "cap": "📸 Echtes Gästefoto", "w": 820, "h": 461}],
    address: 'Direkt beim Flughafen Saigon (5 Min. Fahrt)',
    highlight: 'Perfekt zum Ankommen & Ausschlafen · Rooftop-Pool über der Startbahn & kostenloser Shuttle',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    stars: '5★',
    tag: '🏊 50m-Pool · große 28-m²-Zimmer',
    roomNote: '1 großes Eltern-Zimmer (28 m²) · viel Platz zum Ankommen',
    stornoTone: 'good',
    stornoNote: '🛡️ Storno: 133 € fest · Gratis-Storno bis 17.01. (18 Uhr) nur +13 € (146 €, keine Vorauszahlung)',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/holiday_inn_sgn/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/11.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/12.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 507, "h": 900}],
    address: 'Ca. 5–10 Min. vom Flughafen Saigon',
    highlight: 'Große moderne Zimmer, 50m-Außenpool & starkes Frühstücksbuffet',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  },

  // 2. Da Nang (9N: 18.–27.01. · ✅ EINGELOGGT · Premier Double Balcony & Ocean View 36 m² · live 25.12.!)
  diamond_sea: {
    id: 'diamond_sea',
    name: 'Diamond Sea Hotel (Premier Meerblick + Balkon)',
    stars: '4★ Strand · 8,9/10',
    tag: '🏖️ 36 m² Obere Etage · Balkon, Meerblick, Badewanne & Fr.!',
    roomNote: 'Premier Double with Balcony & Ocean View (36 m², Obere Etage, Badewanne) inkl. Frühstück · Jurek nebenan (0 €)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 11.01.2027 & Frühstück INKLUSIVE! (839 € inkl. aller Steuern · 🔴 nur noch 1 Zimmer frei!)',
    verifiedNights: 9,
    parentsEur: 839,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/diamond_sea/3.webp", "cap": "🛏️ Meerblick-Zimmer mit Balkon", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/5.webp", "cap": "🏊 Rooftop-Pool über dem Meer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/9.webp", "cap": "🛋️ Lounge / Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/10.webp", "cap": "🏨 Hotel von außen", "w": 512, "h": 768}, {"src": "assets/hotels/gallery/diamond_sea/2.webp", "cap": "🌅 Blick auf Meer & Lady Buddha", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/6.webp", "cap": "🌅 Balkon / Terrasse", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/1.webp", "cap": "🛁 Spa & Whirlpool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/diamond_sea/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 506, "h": 900}, {"src": "assets/hotels/gallery/diamond_sea/12.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 615}],
    address: 'Direkt am My Khe Strand (1 Min. zum Meer!)',
    highlight: '941 Bewertungen (8,9/10): 36 m² hoch oben mit eigenem Meerblick-Balkon, Badewanne, Rooftop-Pool & Frühstück!',
    bookingUrl: 'https://www.booking.com/hotel/vn/diamond-sea.de.html'
  },
  zen_lotus: {
    id: 'zen_lotus',
    name: 'Zen Lotus Hotel & Apartment',
    stars: '4★ · 8,7/10',
    tag: '💚 150 m Strand + Sauna · Fr. inkl.',
    roomNote: '1 Eltern-Zimmer inkl. Frühstück · ganz nah bei Jurek',
    verifiedNights: 9,
    parentsEur: 329,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/zen_lotus/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/zen_lotus/8.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}],
    address: 'An Thuong Strandviertel (150 m zum My Khe Beach!)',
    highlight: '2 Min. zum Strand, Rooftop-Pool, Sauna & Frühstück inkl.',
    bookingUrl: 'https://www.booking.com/hotel/vn/zen-lotus-amp-apartment-ngu-hanh-son.de.html'
  },
  hadana_danang: {
    id: 'hadana_danang',
    name: 'Hadana Boutique Hotel Danang',
    stars: '4★ · 9,1/10',
    tag: '⭐ 9,1 Top-Bewertung · Pool & Frühstück',
    roomNote: '1 Eltern-Zimmer inkl. Frühstück · 1.099 Bewertungen!',
    verifiedNights: 9,
    parentsEur: 375,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/hadana_danang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 563}, {"src": "assets/hotels/gallery/hadana_danang/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/hadana_danang/8.webp", "cap": "✨ Lobby", "w": 820, "h": 546}],
    address: 'Strandnahes Viertel Da Nang (ruhig & sehr gepflegt)',
    highlight: 'Eine der besten Bewertungen in Da Nang (9,1/10) mit Pool & Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/vn/hadana-boutique.de.html'
  },
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel & Apartment',
    stars: '4★ · 9,2/10',
    tag: '💚 40 m² Studio + Sauna & Frühstück',
    roomNote: 'Großes 40-m²-Studio für Eltern inkl. Frühstück',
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
    name: 'Four Points by Sheraton Danang (5★ · High Floor)',
    stars: '5★ · 8,5/10',
    tag: '🏙️ 36 Etagen · High Floor Meerblick-Balkon · 5★-Frühstück inkl.',
    roomNote: 'Panoramic King Ocean View High Floor & Balkon (35 m², hohe Etage garantiert, ruhiger Nordstrand, 5★-Frühstück inkl.) · Jurek wohnt ~12 Min. zu Fuß entfernt!',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno vor 15.01.2027 & 5★-Frühstück INKLUSIVE! (1.024 € + 159 € Steuern = 1.183 € · 0 € Vorauszahlung heute, Zahlung erst vor Ort!)',
    verifiedNights: 9,
    parentsEur: 1183,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/sheraton_danang/1.webp", "cap": "🛏️ Panoramic King Meerblick & Balkon (35 m²)", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/2.webp", "cap": "✨ 5★ Designer-Lobby & Empfang", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/3.webp", "cap": "🏊 36. Stock Rooftop-Pool über dem Meer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sheraton_danang/4.webp", "cap": "🏨 36-Etagen-Turm direkt am Nordstrand", "w": 820, "h": 549}, {"src": "assets/hotels/gallery/sheraton_danang/5.webp", "cap": "🥐 5★-Frühstücksbuffet (inklusive!)", "w": 820, "h": 483}, {"src": "assets/hotels/gallery/sheraton_danang/6.webp", "cap": "🍳 5★-Frühstück (Live-Cooking-Station)", "w": 820, "h": 495}, {"src": "assets/hotels/gallery/sheraton_danang/7.webp", "cap": "🛋️ Ruhige Lounge & Sitzbereich", "w": 820, "h": 547}, {"src": "assets/hotels/gallery/sheraton_danang/8.webp", "cap": "🌇 Sonnenuntergang am 36.-Stock-Dachpool", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/sheraton_danang/9.webp", "cap": "🏊 Rooftop-Pool aus der Vogelperspektive", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/sheraton_danang/10.webp", "cap": "🏋️ Fitnessstudio mit Meerblick", "w": 820, "h": 546}],
    address: '118–120 Võ Nguyên Giáp · ruhiger Nordstrand, nur ~12 Min. zu Fuß von Jurek!',
    highlight: '36-Etagen-5★-Hotel von Marriott mit garantiert hoher Meerblick-Etage (weg vom Straßenlärm!), riesigem 5★-Frühstücksbuffet & spektakulärem 36.-Stock-Dachpool!',
    bookingUrl: 'https://www.booking.com/hotel/vn/four-points-by-sheraton-danang.de.html'
  },

  // 3. Singapur (5N: 25.–30.01. · live geprüft 24.12.)
  v_bencoolen: {
    id: 'v_bencoolen',
    name: 'V Hotel Bencoolen',
    stars: '4★ · 8,4/10',
    tag: '⭐ Live-Sieger · Lage 9,5 · Pool & MRT',
    roomNote: '1 Eltern-Zimmer direkt im Zentrum (Jurek Solo nebenan ~517 €)',
    stornoTone: 'skip',
    stornoNote: '🛡️ Storno: 574 € Partnerangebot · Flex bis 21.01. kostet +122 € (696 €) — Aufpreis zu hoch (für Flex lieber Citadines inkl. Frühstück!)',
    verifiedNights: 5,
    parentsEur: 574,
    jurekEur: 517,
    photos: [{"src": "assets/hotels/gallery/v_bencoolen/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 642}, {"src": "assets/hotels/gallery/v_bencoolen/2.webp", "cap": "🌅 Balkon / Terrasse", "w": 820, "h": 518}, {"src": "assets/hotels/gallery/v_bencoolen/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/v_bencoolen/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/v_bencoolen/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 538}, {"src": "assets/hotels/gallery/v_bencoolen/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/v_bencoolen/5.webp", "cap": "🏊 Pool", "w": 820, "h": 507}, {"src": "assets/hotels/gallery/v_bencoolen/6.webp", "cap": "🏊 Pool", "w": 820, "h": 530}, {"src": "assets/hotels/gallery/v_bencoolen/7.webp", "cap": "🛁 Badezimmer", "w": 549, "h": 768}, {"src": "assets/hotels/gallery/v_bencoolen/8.webp", "cap": "🏨 Hotelansicht", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/v_bencoolen/11.webp", "cap": "📸 Echtes Gästefoto (Hotel)", "w": 675, "h": 900}, {"src": "assets/hotels/gallery/v_bencoolen/12.webp", "cap": "📸 Echtes Gästefoto (Zimmer)", "w": 675, "h": 900}],
    address: 'Bencoolen · nur 1 km ins Zentrum, direkt an der U-Bahn (MRT)',
    highlight: '6.052 Bewertungen (Lage 9,5!): Außenpool, super zentral & 574 € live inkl. Steuern!',
    bookingUrl: 'https://www.booking.com/hotel/sg/v-bencoolen.de.html'
  },
  aqueen_lavender: {
    id: 'aqueen_lavender',
    name: 'Aqueen Prestige Hotel Lavender',
    stars: '4★ · 8,3/10',
    tag: '💚 Spar-Sieger · Rooftop-Pool nahe MRT',
    roomNote: '2 getrennte moderne Zimmer mit Dachpool · live inkl. Steuern!',
    stornoTone: 'skip',
    stornoNote: '🛡️ Storno: 517 € fest · Flex bis 21.01. kostet +147 € (664 € ohne Fr.) — auf Booking Aufpreis zu hoch!',
    verifiedNights: 5,
    parentsEur: 517,
    jurekEur: 517,
    photos: [{"src": "assets/hotels/gallery/aqueen_lavender/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/aqueen_lavender/5.webp", "cap": "🏊 Pool", "w": 820, "h": 462}, {"src": "assets/hotels/gallery/aqueen_lavender/6.webp", "cap": "🏊 Pool", "w": 820, "h": 581}, {"src": "assets/hotels/gallery/aqueen_lavender/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/8.webp", "cap": "🏨 Hotelansicht", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/aqueen_lavender/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 506, "h": 900}, {"src": "assets/hotels/gallery/aqueen_lavender/12.webp", "cap": "📸 Echtes Gästefoto (Zimmer)", "w": 675, "h": 900}],
    address: 'Lavender / Jalan Besar · wenige Minuten zur U-Bahn',
    highlight: 'Günstigstes Top-4★-Hotel mit Rooftop-Pool in Singapur (8,3/10, live 517 € inkl. Steuern)',
    bookingUrl: 'https://www.booking.com/hotel/sg/aqueen-prestige-lavender.de.html'
  },
  citadines_rochor: {
    id: 'citadines_rochor',
    name: 'Citadines Rochor (Executive Studio Queensize)',
    stars: '4★ · 8,4/10',
    tag: '🛡️ 20 m² Doppelbett · Gartenblick · Frühstück & Storno inkl.',
    roomNote: 'Eltern: Executive Studio Queensize (20 m², Doppelbett, Küchenzeile, 737 €) · Jurek: Studio (699 €) — inkl. Frühstück!',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 26.01.2027 & Frühstück INKLUSIVE! (Eltern 737 € / Jurek 699 € inkl. aller SG-Steuern · keine Vorauszahlung!)',
    verifiedNights: 5,
    parentsEur: 737,
    jurekEur: 699,
    photos: [{"src": "assets/hotels/gallery/citadines_rochor/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 721, "h": 768}, {"src": "assets/hotels/gallery/citadines_rochor/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_rochor/9.webp", "cap": "🛏️ Loft-Zimmer", "w": 785, "h": 768}, {"src": "assets/hotels/gallery/citadines_rochor/10.webp", "cap": "🏨 Hotel von außen", "w": 510, "h": 768}, {"src": "assets/hotels/gallery/citadines_rochor/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_rochor/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 798, "h": 768}, {"src": "assets/hotels/gallery/citadines_rochor/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_rochor/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_rochor/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 582}, {"src": "assets/hotels/gallery/citadines_rochor/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_rochor/11.webp", "cap": "📸 Echtes Gästefoto (Zimmer)", "w": 506, "h": 900}, {"src": "assets/hotels/gallery/citadines_rochor/12.webp", "cap": "📸 Echtes Gästefoto", "w": 506, "h": 900}],
    address: 'Rochor / Bugis · 1,6 km ins Zentrum, direkt an der U-Bahn (MRT)',
    highlight: '6.253 Bewertungen (8,4/10): schallgedämmtes 20-m²-Studio mit Doppelbett, Außenpool, Frühstück & voller Flexibilität!',
    bookingUrl: 'https://www.booking.com/hotel/sg/citadines-rochor.de.html'
  },
  quincy_sg: {
    id: 'quincy_sg',
    name: 'Quincy Hotel Singapore (Far East)',
    stars: '4★+ · 8,8/10',
    tag: '🏆 8,8 Top-Boutique · Orchard & Pool',
    roomNote: '26-m²-Deluxe-Zimmer an der Orchard Road (Jurek Solo ~517 €)',
    stornoTone: 'mid',
    stornoNote: '🛡️ Storno: 761 € fest · Flex bis 17.01. kostet +95 € (856 €), bis 25.01. +190 € (951 €) — eher teuer',
    verifiedNights: 5,
    parentsEur: 761,
    jurekEur: 517,
    photos: [{"src": "assets/hotels/gallery/quincy_sg/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/quincy_sg/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/quincy_sg/3.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/quincy_sg/4.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/quincy_sg/5.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/quincy_sg/6.webp", "cap": "🏨 Hotelansicht", "w": 512, "h": 768}, {"src": "assets/hotels/gallery/quincy_sg/7.webp", "cap": "🏨 Hotelansicht", "w": 614, "h": 768}, {"src": "assets/hotels/gallery/quincy_sg/8.webp", "cap": "🏨 Hotel-Foto", "w": 820, "h": 546}],
    address: 'Orchard-Viertel · stilvoll, ruhig & zentral',
    highlight: 'Traum-Bewertung 8,8/10 (1.359 Bew.), toller Stadtblick-Pool & 26 m² Zimmer',
    bookingUrl: 'https://www.booking.com/hotel/sg/quincy.de.html'
  },
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    stars: '4★+ Komfort',
    tag: '✨ 47m-Infinity-Pool · sehr teuer im Jan.',
    roomNote: 'Großes 27-m²-Zimmer · Aufzug direkt in die U-Bahn (nur noch Flex-Tarif!)',
    stornoTone: 'good',
    stornoNote: '🛡️ Nur Gratis-Storno bis 23.01. (1.536 € · keine Vorauszahlung) — Preis aber extrem hoch!',
    verifiedNights: 5,
    parentsEur: 1536,
    jurekEur: 517,
    photos: [{"src": "assets/hotels/gallery/jen_orchard/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/jen_orchard/8.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 462}],
    address: 'Orchard Road · direkter Lift zur Somerset MRT',
    highlight: 'Spektakulärer 47m-Dachpool über Singapur, aber für 25.–30.01. leider stark verteuert (1.536 €)',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html'
  },

  // 4A. Brunei (Backup-Daten)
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

  // 4B. Penang / George Town (5N: 30.01.–04.02. · live geprüft 24.12.)
  cititel_penang: {
    id: 'cititel_penang',
    name: 'Cititel Penang',
    stars: '4★ · 8,7/10',
    tag: '💚 Spar-Knaller 225 € · Lage 9,3 · Pool',
    roomNote: '2 getrennte Zimmer mitten in George Town (+ ca. 13 € lokale Kurtaxe vor Ort)',
    stornoTone: 'mid',
    stornoNote: '🛡️ Storno: 225 € Semi-Flex (umbuchbar) · Flex bis 27.01. kostet +56 € (281 €) — nur bei offenen Flugdaten nehmen',
    verifiedNights: 5,
    parentsEur: 225,
    jurekEur: 225,
    photos: [{"src": "assets/hotels/gallery/cititel_penang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/9.webp", "cap": "✨ Lobby & Empfang", "w": 511, "h": 768}, {"src": "assets/hotels/gallery/cititel_penang/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 642}, {"src": "assets/hotels/gallery/cititel_penang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 642}, {"src": "assets/hotels/gallery/cititel_penang/6.webp", "cap": "🏊 Pool", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/8.webp", "cap": "🏨 Hotel-Foto", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/cititel_penang/11.webp", "cap": "📸 Echtes Gästefoto (Hotel)", "w": 675, "h": 900}, {"src": "assets/hotels/gallery/cititel_penang/12.webp", "cap": "📸 Echtes Gästefoto", "w": 675, "h": 900}],
    address: '600 m ins Zentrum George Town (Lage-Note 9,3!)',
    highlight: '1.541 Bewertungen (8,7/10): Indoor-Pool, Top-Lage zu Fuß & live nur 225 € für 5 Nächte!',
    bookingUrl: 'https://www.booking.com/hotel/my/cititel-penang.de.html'
  },
  royale_penang: {
    id: 'royale_penang',
    name: 'Royale Chulan Penang',
    stars: '4★ · 8,7/10',
    tag: '⭐ Live 349 € · Pool & Frühstück inkl.!',
    roomNote: '2 getrennte 28–35-m²-Zimmer inkl. Frühstück · direkt an der Altstadt',
    stornoTone: 'good',
    stornoNote: '🛡️ Storno: 349 € Semi-Flex (Fr. inkl.) · Flex bis 26.01. nur +39 € (388 €, Zahlung erst ab 25.01.) — faires Flex-Paket!',
    verifiedNights: 5,
    parentsEur: 349,
    jurekEur: 349,
    photos: [{"src": "assets/hotels/gallery/royale_penang/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 532}, {"src": "assets/hotels/gallery/royale_penang/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 533}, {"src": "assets/hotels/gallery/royale_penang/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/royale_penang/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/royale_penang/5.webp", "cap": "🏊 Pool", "w": 820, "h": 512}, {"src": "assets/hotels/gallery/royale_penang/6.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/7.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 490}, {"src": "assets/hotels/gallery/royale_penang/8.webp", "cap": "🌅 Balkon / Terrasse", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/royale_penang/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 820, "h": 378}, {"src": "assets/hotels/gallery/royale_penang/12.webp", "cap": "📸 Echtes Gästefoto", "w": 820, "h": 369}],
    address: 'Weld Quay, George Town · direkt am Hafen & den Clan Jetties',
    highlight: '3.645 Bewertungen (8,7/10): historisches Haus mit Salzwasser-Pool & Frühstück inkl.!',
    bookingUrl: 'https://www.booking.com/hotel/my/the-royale-bintang-penang.de.html'
  },
  citadines_bertam: {
    id: 'citadines_bertam',
    name: 'Citadines Connect Bertam Georgetown',
    stars: '4★ · 9,0/10',
    tag: '🏆 9,0 Top-Hotel · Rooftop-Pool & Gratis-Storno',
    roomNote: '2 getrennte moderne Studios inkl. kostenloser Stornierung (Zahlung erst ab 25.01.)',
    stornoTone: 'good',
    stornoNote: '🛡️ Nur Gratis-Storno bis 26.01. (419 € · Zahlung erst ab 25.01.) — Storno schon im Preis drin!',
    verifiedNights: 5,
    parentsEur: 419,
    jurekEur: 419,
    photos: [{"src": "assets/hotels/gallery/citadines_bertam/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/6.webp", "cap": "🏊 Pool", "w": 820, "h": 675}, {"src": "assets/hotels/gallery/citadines_bertam/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/citadines_bertam/8.webp", "cap": "🏨 Hotelansicht", "w": 820, "h": 546}],
    address: '200 m ins Herz der Altstadt George Town',
    highlight: 'Herausragende 9,0/10 Bewertung, schöner Rooftop-Pool & Gratis-Storno direkt inklusive!',
    bookingUrl: 'https://www.booking.com/hotel/my/citadines-connect-bertam-georgetown-penang.de.html'
  },
  g_kelawai: {
    id: 'g_kelawai',
    name: 'G Hotel Kelawai (Premier 45 m² + Badewanne)',
    stars: '5★ Modern · 9,1/10',
    tag: '✨ 45 m² Premier + Badewanne · 24. Stock Pool · 5★ Fr.!',
    roomNote: 'Eltern: Premier Zimmer (45 m², Doppelbett, Badewanne & 5★-Frühstück, ~952 € inkl. Steuern) · Jurek: Deluxe 35 m² (656 €)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 28.01.2027 & 5★-Frühstück INKLUSIVE! (Eltern 865 € + ~87 € MY-Steuern ≈ 952 € · Zahlung erst ab 27.01., vor Ort ~3,40 € Kurtaxe)',
    verifiedNights: 5,
    parentsEur: 952,
    jurekEur: 656,
    photos: [{"src": "assets/hotels/gallery/g_kelawai/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 431}, {"src": "assets/hotels/gallery/g_kelawai/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 547}, {"src": "assets/hotels/gallery/g_kelawai/9.webp", "cap": "✨ Lobby & Empfang", "w": 771, "h": 768}, {"src": "assets/hotels/gallery/g_kelawai/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/g_kelawai/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/g_kelawai/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 454}, {"src": "assets/hotels/gallery/g_kelawai/5.webp", "cap": "🏊 Pool", "w": 820, "h": 510}, {"src": "assets/hotels/gallery/g_kelawai/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 543}, {"src": "assets/hotels/gallery/g_kelawai/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 614}, {"src": "assets/hotels/gallery/g_kelawai/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 771, "h": 768}, {"src": "assets/hotels/gallery/g_kelawai/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/g_kelawai/12.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 461}],
    address: 'Gurney Drive, Penang · ruhig & schick zwischen 2 großen Malls',
    highlight: 'Modernes 5★-Hotel (9,1/10) mit großem 45-m²-Premier-Zimmer, Badewanne, 24.-Stock-Infinity-Pool & top Frühstück!',
    bookingUrl: 'https://www.booking.com/hotel/my/g-kelawai.de.html'
  },

  // 5. Kuala Lumpur (7N: 06.–13.02. · ✅ EINGELOGGT · live Checkout geprüft 25.12.!)
  oasia_kl: {
    id: 'oasia_kl',
    name: 'Oasia Suites KLCC (78 m² · 2 Schlafzimmer)',
    stars: '4★ · 8,2/10',
    tag: '🏠 78-m²-Suite · 2 getrennte Schlafzimmer & Waschmaschine!',
    roomNote: 'Junior Suite mit 2 getrennten Schlafzimmern (78 m²: 1× Doppelbett + 1× Einzelbett, Küche & Waschmaschine · auf Booking.com 1 Zeile unter dem Dreibettzimmer · 800 € inkl. Steuern!)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 30.01.2027 INKLUSIVE! (800 € gesamt inkl. 8 % MwSt & Tourismusabgabe · Zahlung erst Ende Januar!)',
    isSuite: true,
    verifiedNights: 7,
    totalEur: 800,
    photos: [{"src": "assets/hotels/gallery/oasia_kl/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 522}, {"src": "assets/hotels/gallery/oasia_kl/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/oasia_kl/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 434}, {"src": "assets/hotels/gallery/oasia_kl/10.webp", "cap": "🏨 Hotel von außen", "w": 515, "h": 768}, {"src": "assets/hotels/gallery/oasia_kl/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 594}, {"src": "assets/hotels/gallery/oasia_kl/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 545}, {"src": "assets/hotels/gallery/oasia_kl/5.webp", "cap": "🏊 Pool", "w": 511, "h": 768}, {"src": "assets/hotels/gallery/oasia_kl/6.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/oasia_kl/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/oasia_kl/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 494}, {"src": "assets/hotels/gallery/oasia_kl/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 675, "h": 900}, {"src": "assets/hotels/gallery/oasia_kl/12.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 675, "h": 900}],
    address: '300 m ins Zentrum KLCC · ruhige grüne Lage direkt neben dem KL Tower',
    highlight: 'Unser Zuhause auf Zeit: 2 echte getrennte Schlafzimmer, Wohnbereich, eigene Küche, Waschmaschine & Dachpool vor dem KL Tower!',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html'
  },
  ac_marriott_kl: {
    id: 'ac_marriott_kl',
    name: 'AC Hotel by Marriott Kuala Lumpur',
    stars: '4★ · 8,8/10',
    tag: '🛡️ 8,8 Marriott · Gratis-Storno 50 € günstiger!',
    roomNote: '2 getrennte Marriott-Zimmer (24h-Rezeption, keine Vorauszahlung · 134 € günstiger als Suite!)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 31.01. INKLUSIVE! (404 € Flex ist sogar 50 € GÜNSTIGER als unflexibel · keine Vorauszahlung!) — 100 % nehmen!',
    verifiedNights: 9,
    parentsEur: 404,
    jurekEur: 404,
    photos: [{"src": "assets/hotels/gallery/ac_marriott_kl/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/ac_marriott_kl/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 562}, {"src": "assets/hotels/gallery/ac_marriott_kl/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/ac_marriott_kl/10.webp", "cap": "🏨 Hotel von außen", "w": 512, "h": 768}, {"src": "assets/hotels/gallery/ac_marriott_kl/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 510}, {"src": "assets/hotels/gallery/ac_marriott_kl/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 612}, {"src": "assets/hotels/gallery/ac_marriott_kl/5.webp", "cap": "🏊 Pool", "w": 820, "h": 558}, {"src": "assets/hotels/gallery/ac_marriott_kl/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/ac_marriott_kl/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/ac_marriott_kl/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/ac_marriott_kl/11.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/ac_marriott_kl/12.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 461}],
    address: 'Kuala Lumpur · 2,4 km Zentrum, direkte Bahn-Anbindung',
    highlight: '2.531 Bewertungen (8,8/10!): echte Marriott-Qualität, Skyline-Pool & Gratis-Storno ohne Vorauszahlung!',
    bookingUrl: 'https://www.booking.com/hotel/my/ac-hotel-kuala-lumpur.de.html'
  },
  sleeping_lion: {
    id: 'sleeping_lion',
    name: 'Sleeping Lion Suites',
    stars: '4★ Hochhaus',
    tag: '🏊 37. Stock Infinity-Pool · live 433 €!',
    roomNote: '2 getrennte moderne Zimmer mitten in Bukit Bintang',
    stornoTone: 'skip',
    stornoNote: '🛡️ Storno: 433 € Semi-Flex · Flex bis 01.02. kostet +105 € (538 €) — Aufpreis zu hoch (Oasia & Marriott haben Gratis-Storno schon drin!)',
    verifiedNights: 9,
    parentsEur: 433,
    jurekEur: 433,
    photos: [{"src": "assets/hotels/gallery/sleeping_lion/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 576}, {"src": "assets/hotels/gallery/sleeping_lion/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/sleeping_lion/7.webp", "cap": "🛁 Badezimmer", "w": 513, "h": 768}, {"src": "assets/hotels/gallery/sleeping_lion/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Bukit Bintang · 5 Min. zur berühmten Jalan Alor Streetfood-Straße',
    highlight: 'Spektakulärer Infinity-Pool im 37. Stock, modern & super zentral (433 € live für 9 Nächte!)',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html'
  },
  ibis_klcc: {
    id: 'ibis_klcc',
    name: 'ibis Kuala Lumpur City Centre',
    stars: '4★ Hotel',
    tag: '🏊 Dach-Infinity-Pool · 2 Zimmer',
    roomNote: '2 komplett getrennte Hotelzimmer (22–30 m²)',
    stornoTone: 'skip',
    stornoNote: '🛡️ Storno: 443 € fest · Flex bis 02.02. kostet +106 € (549 €, keine Vorauszahlung) — Aufpreis zu hoch!',
    verifiedNights: 9,
    parentsEur: 443,
    jurekEur: 443,
    photos: [{"src": "assets/hotels/gallery/ibis_klcc/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_klcc/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}],
    address: 'KLCC · ca. 10 Min. zu den Petronas Towers',
    highlight: 'Modernes Hotel mit schönem Infinity-Pool auf dem Dach und gutem Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/my/ibis-kuala-lumpur-city-centre.de.html'
  },
  capri_kl: {
    id: 'capri_kl',
    name: 'Capri by Fraser, Bukit Bintang',
    stars: '4★+ Hochhaus',
    tag: '✨ 41. Stock Pool · sehr teuer zu CNY',
    roomNote: 'Moderne Hochhaus-Zimmer (für 9N inkl. Neujahr stark verteuert)',
    stornoTone: 'skip',
    stornoNote: '🛡️ Storno: 1.025 € Semi-Flex · Flex bis 02.02. kostet +114 € (1.139 €) — insgesamt viel teurer als Oasia/Marriott',
    verifiedNights: 9,
    parentsEur: 1025,
    jurekEur: 1025,
    photos: [{"src": "assets/hotels/gallery/capri_kl/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/5.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/capri_kl/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}],
    address: 'Bukit Bintang · mittendrin bei Restaurants & Malls',
    highlight: 'Toller 41.-Stock-Pool, aber für 9 Nächte über Chinesisch Neujahr extrem teuer (1.025 € pro Zimmer)',
    bookingUrl: 'https://www.booking.com/hotel/my/capri-by-fraser-bukit-bintang.de.html'
  },

  // 6. Saigon Abschluss (2N: 13.–15.02. · ✅ EINGELOGGT · nur 1 Eltern-Zimmer, da Jurek am 13.02. direkt KUL→DAD fliegt!)
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport',
    stars: '4★',
    tag: '💚 Entspannter Abschluss · Rooftop-Pool · 5 Min. T2',
    roomNote: '1 Eltern-Zimmer · entspannter 2-Nächte-Abschluss vor dem Heimflug (Jurek fliegt am 13.02. direkt ab KL nach Da Nang!)',
    stornoTone: 'good',
    stornoNote: '🛡️ Gratis-Storno bis 11.02.2027 INKLUSIVE! (158 € inkl. Steuern · 0 € heute · entfällt komplett bei Gabelflug direkt ab KL!)',
    verifiedNights: 2,
    parentsEur: 158,
    jurekEur: 0,
    photos: [{"src": "assets/hotels/gallery/ibis_saigon/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/5.webp", "cap": "🏊 Pool", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/6.webp", "cap": "🌇 Ausblick", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/ibis_saigon/11.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 820, "h": 461}, {"src": "assets/hotels/gallery/ibis_saigon/12.webp", "cap": "📸 Echtes Gästefoto", "w": 820, "h": 461}],
    address: '5 Min. vom Flughafen Saigon (kurzer Weg am Abflugmorgen!)',
    highlight: 'Sauber, modern, Dachpool, gratis Shuttle und null Stress vor dem Heimflug am 15. Februar',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },
  holiday_inn_sgn_end: {
    id: 'holiday_inn_sgn_end',
    name: 'Holiday Inn & Suites Saigon',
    stars: '5★ IHG',
    tag: '🏊 50m-Pool · nur Flex-Tarif (227 €!)',
    roomNote: '2 getrennte große 28-m²-Zimmer inkl. Gratis-Storno & kostenlosem Transfer',
    stornoTone: 'good',
    stornoNote: '🛡️ Nur Gratis-Storno bis 13.01. (227 €, bis 13.02. = 266 € · keine Vorauszahlung) — Storno direkt inklusive!',
    verifiedNights: 2,
    parentsEur: 227,
    jurekEur: 227,
    photos: [{"src": "assets/hotels/gallery/holiday_inn_sgn/1.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/2.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/9.webp", "cap": "✨ Lobby & Empfang", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/10.webp", "cap": "🏨 Hotel von außen", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/3.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/4.webp", "cap": "🛏️ Zimmer & Bett", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/5.webp", "cap": "🌇 Ausblick", "w": 820, "h": 460}, {"src": "assets/hotels/gallery/holiday_inn_sgn/6.webp", "cap": "🏊 Pool", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/7.webp", "cap": "🛁 Badezimmer", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/8.webp", "cap": "🛋️ Wohn- & Sitzbereich", "w": 820, "h": 546}, {"src": "assets/hotels/gallery/holiday_inn_sgn/11.webp", "cap": "📸 Echtes Gästefoto (Ausblick)", "w": 820, "h": 615}, {"src": "assets/hotels/gallery/holiday_inn_sgn/12.webp", "cap": "📸 Echtes Gästefoto (Pool)", "w": 507, "h": 900}],
    address: 'Tan Binh · 5 Min. zum Flughafen, ca. 15 Min. ins Zentrum',
    highlight: 'Riesiger 50m-Pool zum Erholen, große Zimmer und Gratis-Storno schon im 227-€-Preis drin!',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  }
};

const STAGE_HOTEL_OPTIONS = {
  sgn_start: ['ibis_saigon'],
  danang: ['sheraton_danang'],
  singapur: ['citadines_rochor'],
  brunei: ['radisson_brunei', 'rizqun_brunei', 'empire_brunei'],
  penang: ['g_kelawai'],
  kl: ['oasia_kl'],
  sgn_end: ['ibis_saigon_end']
};

const FAM_MODES = {
  brunei: {
    id: 'brunei',
    title: '🕌 Option A: Mit Brunei',
    datesLine: '01.–04.02. Brunei (3N) · 04.–13.02. KL (9N)',
    desc: 'Backup-Route.',
    ramadanNote: '',
    transportParents: 1250,
    transportJurek: 610
  },
  penang: {
    id: 'penang',
    title: '🏮 Penang & George Town',
    datesLine: '01.–06.02. Penang (5N) · 06.–13.02. KL (7N)',
    desc: 'Alle 6 Wunsch-Hotels stehen fest – inkl. aller Steuern & kostenloser Stornierung!',
    ramadanNote: '✅ <strong>Alle 6 Wunsch-Hotels stehen fest (1+9+5+5+7+2 = 29 Nächte):</strong> 9 Nächte bei Jurek in Da Nang (5★ Four Points by Sheraton High Floor), 5 Nächte Singapur (Citadines inkl. Frühstück), 5 Nächte 5★ Penang (G Hotel Kelawai), 7 Nächte Kuala Lumpur (78-m²-Suite) &amp; entspannte ibis-Puffer in Saigon. Von Penang nach KL fahren wir gemütlich im klimatisierten <strong>ETS-Schnellzug (~4 Std.)</strong>!',
    transportParents: 857,  // Live Checkout 25.12.: SGN-DAD 134 (VN122 23kg) + DAD-SIN 172 (VN691 23kg) + SIN-PEN 270 (AK1722 20kg) + ETS-Zug 53 + KUL-SGN 228 (VJ826 20kg)
    transportJurek: 332     // Live Checkout 25.12.: DAD-SIN 86 + SIN-PEN 134 (AK 20kg) + ETS-Zug 27 + KUL-DAD Nonstop 85 (AirAsia 13.02. direkt heim!)
  }
};

const FAM_DEFAULT_HOTELS = {
  sgn_start: 'ibis_saigon',
  danang: 'sheraton_danang',
  singapur: 'citadines_rochor',
  brunei: 'radisson_brunei',
  penang: 'g_kelawai',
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
  return `${base}?checkin=${ci}&checkout=${co}&group_adults=${adults}&no_rooms=${rooms}&group_children=0&selected_currency=EUR`;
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
  const fallback = () => ({ mode: 'penang', hotels: { ...FAM_DEFAULT_HOTELS } });
  try {
    const raw = localStorage.getItem(FAM_STORAGE_KEY) || localStorage.getItem(FAM_PREV_STORAGE_KEY);
    if (!raw) return fallback();
    const p = JSON.parse(raw);
    if (!isPlainObject(p)) return fallback();
    return {
      mode: 'penang',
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
          dates: 'Mo 01.02. – Sa 06.02.',
          ci: '2027-02-01',
          co: '2027-02-06',
          nights: 5,
          colorKey: 'kl',
          badge: '🏮 Penang & George Town · 5 Nächte',
          hotelKey: 'penang',
          ideas: [
            'Historische UNESCO-Altstadt George Town, berühmte Street Art & Clan Jetties am Wasser',
            'Standseilbahn hoch auf den Penang Hill & abends der beleuchtete Kek-Lok-Si-Tempel vor Neujahr!',
            'Nachmittags entspannt am 24.-Stock-Infinity-Pool des G Hotel Kelawai',
            'Weiter nach Kuala Lumpur am Sa 06.02.: gemütlich im klimatisierten ETS-Schnellzug (~4 Std., ab 13:00 Uhr!)'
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
          badge: '🕌 Brunei · 3 Nächte',
          hotelKey: 'brunei',
          ideas: [
            'Beide goldenen Moscheen & das klimatisierte Royal Regalia Museum'
          ]
        },
    {
      id: 'kl',
      num: 5,
      city: 'Kuala Lumpur (inkl. Chinesisch Neujahr)',
      dates: isPenang ? 'Sa 06.02. – Sa 13.02.' : 'Do 04.02. – Sa 13.02.',
      ci: isPenang ? '2027-02-06' : '2027-02-04',
      co: '2027-02-13',
      nights: isPenang ? 7 : 9,
      colorKey: 'kl',
      badge: isPenang ? '🏙️ 7N · Neujahr (06.02.)' : '🏙️ 9N · Neujahr (06.02.)',
      hotelKey: 'kl',
      ideas: [
        'Petronas Twin Towers (Wasser- & Lichtershow), KL Tower & Thean-Hou-Lampiontempel zu Neujahr (06./07.02.)',
        'Batu Caves, Chinatown & entspannter Tagesausflug mit Bootsfahrt nach Malakka',
        'Wäsche waschen in der 78-m²-Suite, Dachpool & optional Seilbahn in die kühlen Genting Highlands'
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
        'Kein Flug-Stress vor dem Heimflug – den ganzen Sonntag entspannt am Pool & im Café (Jurek fliegt am 13.02. ab KL direkt nach Da Nang)',
        'Montagmorgen in 5 Min. per kostenlosem Shuttle am Flughafen'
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
  const m = FAM_MODES[mode] || FAM_MODES.penang;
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

function renderRouteBar() {
  const host = document.getElementById('fam-route-pills');
  const noteEl = document.getElementById('fam-ramadan-note');
  const stops = getStops(famState.mode);
  if (host) {
    host.innerHTML = stops.map((st) => {
      const shortCity = st.city.split(' (')[0];
      const isLocked = LOCKED_STAGES.has(st.hotelKey);
      const cls = isLocked ? ' is-locked' : (st.id === 'middle' ? ' is-highlight' : '');
      const prefix = isLocked ? '✅ ' : '';
      return `<a href="#stop-${st.id}" class="fam-route-pill${cls}"><strong>${prefix}${st.num}. ${shortCity}</strong> <span>${st.nights}N</span></a>`;
    }).join('<span class="fam-route-arrow" aria-hidden="true">→</span>');
  }
  if (noteEl) {
    noteEl.innerHTML = (FAM_MODES[famState.mode] || FAM_MODES.penang).ramadanNote;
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
    ? buildBookingUrl(h.bookingUrl, st.ci, st.co, 3, 1)
    : buildBookingUrl(h.bookingUrl, st.ci, st.co, 2, 1);

  const swapHtml = opts.length > 1 ? `
    <div class="hotel-swap-wrap" style="margin-top:0; margin-bottom:6px;">
      <div class="hotel-swap-label">Nach Preis-Leistung sortiert (1. = beste Empfehlung · ${st.nights === 1 ? '1 Nacht' : `${st.nights} Nächte`}, Eltern-Preis):</div>
      <div class="hotel-swap-pills">
        ${opts.map((optId, idx) => {
          const o = FAM_HOTELS[optId];
          const oc = getHotelCost(o, st.nights);
          const shortName = o.name.split(' (')[0];
          return `<button type="button" class="swap-pill ${optId === selId ? 'active' : ''}" data-fam-swap-stop="${st.id}" data-fam-swap-key="${st.hotelKey}" data-fam-swap-id="${optId}">${idx + 1}. ${shortName} <small>(${formatEur(oc.parents)})</small></button>`;
        }).join('')}
      </div>
    </div>
  ` : '';

  const isLocked = LOCKED_STAGES.has(st.hotelKey);
  const rankNum = Math.max(1, opts.indexOf(selId) + 1);
  const rankBadge = isLocked
    ? '✅ Eingeloggt'
    : (rankNum === 1 ? '🏆 #1 Preis-Leistung' : `Platz ${rankNum} Preis-Leistung`);
  const rankBadgeClass = isLocked ? 'priority-badge fam-badge-locked' : 'priority-badge badge-teal';

  const costLabel = c.jurek > 0
    ? `Eltern ca. ${formatEur(c.parents)} <small>(Jurek: ${formatEur(c.jurek)})</small>`
    : `Eltern ca. ${formatEur(c.parents)} <small>(Jurek: 0 €)</small>`;

  const drId = `fam_ideas_${st.id}`;
  return `
    ${renderGalleryHtml(h, st)}
    <div class="stop-card-body">
      ${swapHtml}

      <div class="stop-header-row">
        <span class="${rankBadgeClass}">${rankBadge}</span>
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
        ${h.stornoNote ? `<div class="fam-storno-box tone-${h.stornoTone || 'mid'}">${h.stornoNote}</div>` : ''}
      </div>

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
  setText('cost-parents-sub', `Hotels (${formatEur(t.hotelsParents)}) + Live-Flüge (${formatEur(t.mode.transportParents)})`);
  setText('cost-parents-all', formatEur(t.parentsWithPocket));
  setText('cost-jurek-pre', formatEur(t.jurekPre));
  setText('cost-total-pre', formatEur(t.totalPre));
  setText('cost-total-sub', `${t.nightsTotal} Nächte · alle 3 zusammen`);
  setText('sticky-parents-text', `Eltern vorab: ${formatEur(t.parentsPre)}`);
  setText('sticky-mode-text', `6/6 eingeloggt · ${t.nightsTotal} Nächte`);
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
    'Route: Saigon → Da Nang → Singapur → Penang (George Town) → Kuala Lumpur → Saigon (29 Nächte)',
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
  renderRouteBar();
  renderAllStops();
  renderCosts();
}

function setupListeners() {
  document.addEventListener('click', (e) => {
    const swapBtn = e.target.closest('[data-fam-swap-key]');
    if (swapBtn) {
      const stopId = swapBtn.dataset.famSwapStop;
      const k = swapBtn.dataset.famSwapKey;
      const id = swapBtn.dataset.famSwapId;
      if (STAGE_HOTEL_OPTIONS[k] && STAGE_HOTEL_OPTIONS[k].includes(id)) {
        famState.hotels[k] = id;
        saveFamState();
        updateSingleStopCard(stopId);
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
    famState = { mode: 'penang', hotels: { ...FAM_DEFAULT_HOTELS } };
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
