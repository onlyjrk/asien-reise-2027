/* Masterplan 2027 – 6 komplette 29-Nächte-Varianten (Helium-Schwarm + ChatGPT 6.3 Meta-Audit)
 * Speichert ausschließlich lokal in localStorage – keine externen Anfragen.
 */
const MP_STORAGE_KEY = 'asien_reise_2027_master22_v1';
const MP_THEME_KEY = 'asien_reise_2027_theme_jurek';

const MP_HOTELS = {
  // 1. Saigon Start (Basis 1N)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    roomSize: '18 m² · Fenster',
    tag: 'Empfehlung · 5 Min. T1/T2',
    verifiedNights: 1,
    parentsEur: 74,
    jurekEur: 0,
    image: 'assets/hotels/ibis_saigon.jpg',
    note: 'Nach Langstrecke schnell ins Bett! Für Inlandsflug ab T3 am 18.01.: 5–10 Min. per Grab.',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-saigon-airport_2/hotel/ho-chi-minh-city-vn.html'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    stars: '5★ IHG',
    roomSize: '28 m² · 50m-Pool',
    tag: 'Komfort · näher an T3',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 0,
    image: null,
    icon: '🏊',
    note: 'Große Zimmer, 50m-Pool, direkt an der Cong Hoa St nahe Terminal 3 (T3).',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/holiday-inn-hotel-and-suites-saigon-airport/hotel/ho-chi-minh-city-vn.html'
  },

  // 2. Da Nang (Basis 9N, skaliert sauber auf 8N/9N/10N · Jurek eigene Wohnung = 0 €)
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel and Apartment',
    stars: '4★ · 9,2/10',
    roomSize: '40 m² Studio',
    tag: '🔥 Top-Preis inkl. Sauna & Fr.',
    verifiedNights: 9,
    parentsEur: 319,
    jurekEur: 0,
    image: null,
    icon: '🐬',
    note: 'Preis-Leistungs-Sieger (319 €/9N) inkl. Frühstück, Sauna/Spa & kostenloser Stornierung. Außenpool im Januar kühl.',
    bookingUrl: 'https://www.booking.com/hotel/vn/dolphin-and-apartment.de.html'
  },
  zen_lotus: {
    id: 'zen_lotus',
    name: 'Zen Lotus Hotel & Apartment',
    stars: '4★ · 8,7/10',
    roomSize: '23–27 m²',
    tag: '150 m Strand + Sauna',
    verifiedNights: 9,
    parentsEur: 330,
    jurekEur: 0,
    image: null,
    icon: '🌿',
    note: 'An Thuong Central (nah an Jurek!), Frühstück & Storno inkl., Rooftop-Pool + Sauna.',
    bookingUrl: 'https://www.booking.com/hotel/vn/zen-lotus-amp-apartment-ngu-hanh-son.de.html'
  },
  sala_danang: {
    id: 'sala_danang',
    name: 'Sala Danang Beach Hotel',
    stars: '4★+',
    roomSize: '25 m² · Strand',
    tag: '25. Stock Rooftop-Pool',
    verifiedNights: 9,
    parentsEur: 560,
    jurekEur: 0,
    image: 'assets/hotels/sala.jpg',
    note: 'Super Lage am My Khe Beach (Außenpool im Januar frisch). Inkl. Frühstück im Partner-Deal.',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html'
  },
  melia_danang: {
    id: 'melia_danang',
    name: 'Meliá Vinpearl Danang Riverfront',
    stars: '5★',
    roomSize: '41 m² · Balkon',
    tag: '🔥 Beheizter Indoor-Pool (Jan!)',
    verifiedNights: 9,
    parentsEur: 732,
    jurekEur: 0,
    image: 'assets/hotels/melia.jpg',
    note: 'Einziger bestätigter wärmerer Indoor-Pool in Da Nang für graue Januar-Tage (732 €/9N inkl. Frühstück).',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html'
  },

  // 3. Singapur (Basis 5N, skaliert sauber auf 4N/5N · 2 getrennte Zimmer!)
  aqueen_lavender: {
    id: 'aqueen_lavender',
    name: 'Aqueen Prestige Hotel Lavender',
    stars: '4★ · 8,3/10',
    roomSize: '15–18 m² · Pool',
    tag: 'Günstigstes 4★-Pool-Hotel SG',
    verifiedNights: 5,
    parentsEur: 521,
    jurekEur: 541,
    image: null,
    icon: '🏊',
    note: 'Rooftop-Pool nahe MRT! Sehr kompakt (Eltern-Zimmer mit Fenster ~417 €/4N, Jurek ~433 €/4N).',
    bookingUrl: 'https://www.booking.com/hotel/sg/aqueen-prestige-lavender.de.html'
  },
  rest_bugis: {
    id: 'rest_bugis',
    name: 'Rest Bugis Hotel',
    stars: '4★ · 8,1/10',
    roomSize: '14–16 m² · Pool',
    tag: '⚠️ Klein – Zimmer MIT Fenster wählen!',
    verifiedNights: 5,
    parentsEur: 542,
    jurekEur: 542,
    image: null,
    icon: '🦁',
    note: 'Top Bugis-Lage & Pool (~434 €/Z. für 4N), aber eng für 2 Koffer – unbedingt Zimmer MIT Fenster buchen!',
    bookingUrl: 'https://www.booking.com/hotel/sg/santa-grand-bugis.de.html'
  },
  village_bugis: {
    id: 'village_bugis',
    name: 'Village Hotel Bugis',
    stars: '4★',
    roomSize: '32 m² · Fenster',
    tag: 'Bester Platz pro Euro (32 m²)',
    verifiedNights: 5,
    parentsEur: 745,
    jurekEur: 745,
    image: null,
    icon: '🏛️',
    note: 'Riesige 32 m² Zimmer für 2 Koffer, 5 Min. Bugis MRT & Kampong Glam. Tipp: hohes Stockwerk abseits der Moschee-Seite anfragen!',
    bookingUrl: 'https://www.booking.com/hotel/sg/golden-landmark.de.html'
  },
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    stars: '4★+',
    roomSize: '27–32 m² · Fenster',
    tag: '🏆 #1 Rentner- & Pool-Sieger',
    verifiedNights: 5,
    parentsEur: 895,
    jurekEur: 895,
    image: 'assets/hotels/jen_orchard.jpg',
    note: 'Direkter Lift IN die Somerset MRT (kein Regen-/Hitze-Weg!), 2 Rooftop-Pools (25m + 22m), modern & leise.',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html'
  },
  carlton_sg: {
    id: 'carlton_sg',
    name: 'Carlton Hotel Singapore (Premier Wing)',
    stars: '5★ Komfort',
    roomSize: '30–34 m² · Fenster',
    tag: 'Luxus-Upgrade für Papi',
    verifiedNights: 5,
    parentsEur: 1180,
    jurekEur: 1180,
    image: null,
    icon: '👑',
    note: 'Unbedingt „Premier Wing“ buchen (34 m², begehbare Regendusche statt Wanne + Daybed!). Nähe City Hall MRT.',
    bookingUrl: 'https://www.booking.com/hotel/sg/carlton.de.html'
  },

  // 4. Brunei (Basis 3N)
  radisson_badiah_brunei: {
    id: 'radisson_badiah_brunei',
    name: 'Radisson (Eltern) + Badi’ah (Jurek)',
    stars: '4★+ / 3★',
    roomSize: '2 getrennte Hotels',
    tag: '💚 Günstigste Brunei-Kombi',
    verifiedNights: 3,
    parentsEur: 365,
    jurekEur: 131,
    isSplitRadisson: true,
    image: 'assets/hotels/radisson_brunei.jpg',
    note: 'Eltern zentral im Radisson (~365 €/3N auf Booking, ohne Fr.), Jurek günstig im Badi’ah (~131 €/3N auf Agoda inkl. Fr.).',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html',
    soloAgodaUrl: 'https://www.agoda.com/de-de/badiah-hotel/hotel/bandar-seri-begawan-bn.html'
  },
  rizqun_brunei: {
    id: 'rizqun_brunei',
    name: 'The Rizqun (Eltern) + Badi’ah (Jurek)',
    stars: '4★+ / 3★',
    roomSize: '36 m² + Solo',
    tag: 'Top Stadt- & Nachtmarkt-Lage',
    verifiedNights: 3,
    parentsEur: 401,
    jurekEur: 131,
    isSplitSolo: true,
    image: null,
    icon: '🏬',
    note: 'Eltern im Rizqun (Agoda −47 %-Deal inkl. Frühstück & direkt an The Mall Gadong!), Jurek günstig im Badi’ah (~131 €/3N inkl. Fr.).',
    agodaUrl: 'https://www.agoda.com/de-de/the-rizqun-international-hotel/hotel/bandar-seri-begawan-bn.html',
    soloAgodaUrl: 'https://www.agoda.com/de-de/badiah-hotel/hotel/bandar-seri-begawan-bn.html'
  },
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam (beide)',
    stars: '4★+',
    roomSize: '2× 32 m² · Zentrum',
    tag: 'Alle im selben Hotel · 5 Min. Moschee',
    verifiedNights: 3,
    parentsEur: 365,
    jurekEur: 365,
    image: 'assets/hotels/radisson_brunei.jpg',
    note: 'Zentral, gepflegter Pool, ~365 € pro Zimmer für 3N (ohne Frühstück).',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html'
  },
  empire_brunei: {
    id: 'empire_brunei',
    name: 'The Empire Brunei',
    stars: '5★ Palast',
    roomSize: '2× 60 m² · Balkon',
    tag: '✨ Einmaliges Palast-Highlight',
    verifiedNights: 3,
    parentsEur: 790,
    jurekEur: 790,
    image: null,
    icon: '🏰',
    note: '60 m² Traumzimmer, 4–5 leere Pools, eigener Sonnenuntergangs-Strand. 20–30 Min. außerhalb von BSB (kein Pool-Daypass für Nicht-Gäste!).',
    bookingUrl: 'https://www.booking.com/hotel/bn/the-empire-country-club.de.html'
  },

  // 5. Kuala Lumpur (skaliert sauber auf 6N / 10N / 11N!)
  vortex_kl: {
    id: 'vortex_kl',
    name: 'Vortex KLCC (3-Bed Privat-Condo)',
    stars: '4★ Condo',
    roomSize: '69 m² · 3 Schlafz.',
    tag: '🚨 Privat-Condo: Kaution & Aufzug!',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 409,
    image: null,
    icon: '⚠️',
    note: 'Extrem billig (~45 €/N gesamt!), ABER private Hosts ohne Rezeption, 200–300 MYR Barkaution & lange Aufzug-Staus zu CNY!',
    bookingUrl: 'https://www.booking.com/hotel/my/vortex-by-apartx.de.html'
  },
  summer_suites_kl: {
    id: 'summer_suites_kl',
    name: 'Summer Suites KLCC (2-Bed Apartment)',
    stars: '4★ Condo',
    roomSize: '65 m² · 2 Schlafz.',
    tag: '⚠️ Privat-Apt · 1 Bad · Storno inkl.',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 469,
    image: null,
    icon: '🌆',
    note: 'Günstige 2-Schlafzimmer-Wohnung (~52 €/N gesamt, kostenlose Stornierung), aber nur 1 Bad für 3 Personen & Host-Check-in!',
    bookingUrl: 'https://www.booking.com/hotel/my/summer-suites-klcc-by-apartx.de.html'
  },
  oasia_kl: {
    id: 'oasia_kl',
    name: 'Oasia Suites KLCC (78 m² 2-Bed Junior Suite)',
    stars: '4★ Hotel-Suite',
    roomSize: '78 m² · 2 Schlafz. · 2 Bäder',
    tag: '🏆 #1 KL-Sieger · 2 Bäder & 24h-Rez.!',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 921,
    image: null,
    icon: '🌿',
    note: 'Offiziell bestätigt: Schon die 2-Bedroom Junior Suite hat 78 m², 2 echte Schlafzimmer, 2 Bäder, Wohnzimmer, Waschmaschine & Trockner, 24h-Rezeption & Rooftop-Pool!',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html'
  },
  ibis_klcc: {
    id: 'ibis_klcc',
    name: 'ibis Kuala Lumpur City Centre (2 Z.)',
    stars: '4★ Hotel',
    roomSize: '2× 22–30 m²',
    tag: '2 getrennte Hotelzimmer',
    verifiedNights: 9,
    parentsEur: 441,
    jurekEur: 440,
    image: null,
    icon: '🏨',
    note: 'Sauberes modernes Hotel mit Rooftop-Infinity-Pool & 24h-Rezeption (2 komplett getrennte Zimmer).',
    bookingUrl: 'https://www.booking.com/hotel/my/ibis-kuala-lumpur-city-centre.de.html'
  },
  pullman_klcc: {
    id: 'pullman_klcc',
    name: 'Pullman KLCC (97 m² 2-Bed Apt)',
    stars: '5★ Suite',
    roomSize: '97 m² · 2 Schlafz.',
    tag: '5★ Luxus bei Pavilion KL',
    isSuite: true,
    verifiedNights: 6,
    totalEur: 1220,
    image: null,
    icon: '💎',
    note: 'Riesiges 97 m² Apartment mit voller Küche & 5★-Frühstück direkt gegenüber Pavilion KL.',
    bookingUrl: 'https://www.booking.com/hotel/my/pullman-kuala-lumpur-city-centre-hotel-and-residences.de.html'
  },

  // 6a. Penang (Basis 5N)
  royale_penang: {
    id: 'royale_penang',
    name: 'Royale Chulan Penang',
    stars: '4★ Heritage',
    roomSize: '28–35 m² · Pool',
    tag: '🏆 #1 Heritage-Wert (nähe Fähre!)',
    verifiedNights: 5,
    parentsEur: 365,
    jurekEur: 365,
    image: null,
    icon: '🏮',
    note: 'Umgebautes 1892-Heritage-Gebäude direkt an der Fähre & UNESCO-Altstadt (Clan Jetties zu Fuß!). 8,7/10, Pool.',
    bookingUrl: 'https://www.booking.com/hotel/my/the-royale-bintang-penang.de.html'
  },
  jen_penang: {
    id: 'jen_penang',
    name: 'JEN Penang Georgetown (Shangri-La)',
    stars: '4★ Zentral',
    roomSize: '28–30 m² · Sauna',
    tag: 'Alles zu Fuß + 1st Ave Mall',
    verifiedNights: 5,
    parentsEur: 495,
    jurekEur: 495,
    image: null,
    icon: '🏙️',
    note: 'Direkt an KOMTAR & 1st Ave Mall, Pool + Sauna/Dampfbad, riesiges Frühstücksbuffet.',
    bookingUrl: 'https://www.booking.com/hotel/my/jen-penang.de.html'
  },
  g_kelawai: {
    id: 'g_kelawai',
    name: 'G Hotel Kelawai',
    stars: '5★ Modern',
    roomSize: '35–36 m² · Pool',
    tag: '9,1/10 · 24. Stock Infinity-Pool',
    verifiedNights: 5,
    parentsEur: 555,
    jurekEur: 555,
    image: null,
    icon: '✨',
    note: '24. Stock Rooftop-Infinity-Pool, gratis Minibar täglich, direkt zwischen Gurney Plaza & Paragon!',
    bookingUrl: 'https://www.booking.com/hotel/my/g-kelawai.de.html'
  },

  // 6b. Langkawi (Basis 5N)
  langkawi_resort: {
    id: 'langkawi_resort',
    name: '4★/5★ Strand-Resort (Tanjung Rhu / Tengah)',
    stars: '4★–5★ Strand',
    roomSize: '2 getrennte Zimmer',
    tag: '🏖️ 32–34 °C · Spiegelglattes Meer',
    verifiedNights: 5,
    parentsEur: 560,
    jurekEur: 560,
    image: null,
    icon: '🏝️',
    note: 'Trockenzeit-Spitze (nur 3–4 Regentage im ganzen Feb!). Direkt zur gefilterten Booking-Auswahl (Pool & Bewertung ≥ 8,0).',
    customUrl: 'https://www.booking.com/searchresults.de.html?ss=Langkawi&checkin=2027-02-09&checkout=2027-02-14&group_adults=3&no_rooms=2&nflt=pool%3D1%3Breview_score%3D80'
  },

  // 7. Saigon Ende (skaliert sauber auf 1N oder 2N!)
  saigon_city_pool: {
    id: 'saigon_city_pool',
    name: '4★ Stadthotel mit Pool (District 1, 2 Zimmer)',
    stars: '4★+ City',
    roomSize: '2 getrennte Zimmer · Pool',
    tag: '✨ Entspannter 2N-Ausklang (V6)',
    verifiedNights: 2,
    parentsEur: 200,
    jurekEur: 200,
    image: null,
    icon: '🌆',
    note: 'Für den 2-Nächte-Abschluss (13.–15.02.): Schönes Stadthotel mit Rooftop-Pool, Massage & Abschieds-Dinner – ganz ohne Flug-Nervenkitzel!',
    searchCity: 'Ho-Chi-Minh-Stadt'
  },
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport (2 Zimmer)',
    stars: '4★',
    roomSize: '2× 18 m² · Pool',
    tag: '5 Min. vor Heimflug Mo 15.02.',
    verifiedNights: 1,
    parentsEur: 68,
    jurekEur: 67,
    image: 'assets/hotels/ibis_saigon.jpg',
    note: 'Praktisch nahe T2 (kurzes Roll-out zum Heimflug am 15.02. morgens, Pool & 24h-Rezeption).',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  },
  holiday_inn_sgn_end: {
    id: 'holiday_inn_sgn_end',
    name: 'Holiday Inn & Suites Saigon Airport (2 Zimmer)',
    stars: '5★ IHG',
    roomSize: '2× 28 m² · 50m-Pool',
    tag: 'Komfort-Pool nahe Airport',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 133,
    image: null,
    icon: '🏊',
    note: 'Große 28-m²-Zimmer & 50m-Außenpool nahe Airport – entspannter Komfort für 1 oder 2 Abschlussnächte.',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html'
  }
};

const MP_STAGE_OPTIONS = {
  sgn_start: ['ibis_saigon', 'holiday_inn_sgn'],
  danang: ['dolphin_danang', 'zen_lotus', 'sala_danang', 'melia_danang'],
  singapur: ['aqueen_lavender', 'rest_bugis', 'village_bugis', 'jen_orchard', 'carlton_sg'],
  brunei: ['radisson_badiah_brunei', 'rizqun_brunei', 'radisson_brunei', 'empire_brunei'],
  kl: ['vortex_kl', 'summer_suites_kl', 'oasia_kl', 'ibis_klcc', 'pullman_klcc'],
  finale_penang: ['royale_penang', 'jen_penang', 'g_kelawai'],
  finale_langkawi: ['langkawi_resort'],
  sgn_end: ['saigon_city_pool', 'ibis_saigon_end', 'holiday_inn_sgn_end']
};

const MP_VARIANTS = {
  meta_v6: {
    id: 'meta_v6',
    label: '👑 6. ChatGPT-6.3-Favorit (5N SG + 2N Saigon-Puffer)',
    badge: 'NEU · 1+8+5+3+6+4+2 = 29N',
    tagline: 'Papis #1 Wunsch bekommt 5N (+33 % Tage), Oasia 2 Bäder, ETS EP9124 & 2 sichere Abschlussnächte!',
    transportEur: 1390,
    transportParents: 945,
    transportJurek: 445,
    legsText: '4 Flüge ab DAD + ETS Platinum EP9124',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'dolphin_danang',
      singapur: 'rest_bugis',
      brunei: 'rizqun_brunei',
      kl: 'oasia_kl',
      finale: 'royale_penang',
      sgn_end: 'saigon_city_pool'
    },
    pros: [
      '<strong>Papis #1 Traum Singapur bekommt 5 Nächte (26.–31.01.):</strong> 4 statt 3 volle Tage (<strong>+33 % nutzbare Zeit</strong>!) inkl. <em>Spring Blossoms</em> im Flower Dome (offiziell ab 15.01.!).',
      '<strong>2 sichere Abschlussnächte Saigon (13.–15.02.):</strong> Rückflug <code>AK 1502 PEN→SGN</code> schon am Sa 13.02. – eliminiert das Risiko des einzigen täglichen Direktflugs vor dem DE-Heimflug!',
      '<strong>Null falsche Upgrades & maximale Wohnqualität:</strong> <code>Oasia 2-Bed Junior Suite</code> (<strong>78 m², 2 Bäder, Waschmaschine/Trockner</strong>!), während Meliá (+413 €) & JEN (+564 €) gespart bleiben.',
      '<strong>Brunei 100 % vor Ramadan (31.01.–03.02.)</strong> + <strong>ETS Platinum EP9124</strong> (<code>09:35→13:40</code>) nach Penang + 22 volle Tage ohne Ortswechsel!'
    ],
    cons: [
      '<strong>Zielbudget ~4.700–5.000 € Vorab</strong> (~+1.245 € ggü. Spar-Variante 1; mit <code>ibis Airport</code> am Ende ca. 130 € günstiger).',
      '<strong>Rest Bugis (SG) unbedingt MIT Fenster buchen!</strong> Basis-Zimmer sind eng & teils fensterlos (oder 1 Klick auf <code>Village Bugis 32 m²</code> für +406 €).',
      '<strong>🚨 Dein Vietnam-E-Visum (Tết 04.–10.02.):</strong> Direkt nach Ausreise am <strong>26.01.</strong> online beantragen, damit die Wiedereinreise am 13.02. sicher sitzt!'
    ],
    verdict: '<strong>Der rundeste Gesamtsieger aus Helium-Schwarm + ChatGPT 6.3:</strong> Beste Balance aus Papis Singapur-Traum, Sicherheit vor dem Heimflug, 2 Bädern in KL und echtem Familienurlaub!'
  },
  spar_ramadanfrei: {
    id: 'spar_ramadanfrei',
    label: '🔥 1. ~3.720 € Spar-Knaller (Ramadan-frei!)',
    badge: '4N SG · 11N KL · 0 Ramadan',
    tagline: 'Unter 3.800 € für ALLE 3 – und trotzdem Brunei 5 Tage VOR Ramadan!',
    transportEur: 1270,
    transportParents: 865,
    transportJurek: 405,
    legsText: '4 Flüge ab DAD (kein Zug)',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'dolphin_danang',
      singapur: 'aqueen_lavender',
      brunei: 'radisson_badiah_brunei',
      kl: 'summer_suites_kl',
      finale: 'royale_penang',
      sgn_end: 'ibis_saigon_end'
    },
    pros: [
      '<strong>Unter 3.800 € für alle 3 zusammen</strong> (~1.240 €/P.) – quasi exakt derselbe Tiefstpreis wie der alte Plan!',
      '<strong>Brunei (31.01.–03.02.) 100 % VOR Ramadan</strong> & ohne Do/Fr-Moschee-Sperren.',
      '<strong>Weniger Kofferpacken:</strong> nur 6 statt 7 Stopps (nach Brunei 11 entspannte Nächte Basis in KL mit Tagesausflügen).',
      '<strong>4N Singapur</strong> spart 1 teure Nacht (~215 €) und reicht locker für alle Highlights!'
    ],
    cons: [
      '<strong>Warum nicht meine #1:</strong> <code>Summer Suites KLCC</code> ist ein <strong>privates Condo-Apartment</strong> (Host-Check-in ohne 24h-Rezeption, nur <strong>1 Bad für 3 Personen</strong>!). <em>(Upgrade auf echte Oasia-Hotel-Suite: +550 €)</em>',
      '<strong>Singapur-Zimmer sehr kompakt (~15–18 m²):</strong> bei 2 großen Koffern eng (Fenster-Kategorie beim Buchen prüfen!).',
      '<strong>Kein Zug & kein Penang/Strand:</strong> 11 Nächte nur in KL können sich am Ende ziehen; Da Nang im Januar hat keinen warmen Pool.'
    ],
    verdict: 'Perfekt, wenn euer hartes Budget-Ziel <strong>unter 3.800 €</strong> liegt – schlägt den alten Plan um Welten, weil Brunei komplett Ramadan-frei bleibt!'
  },
  smart_penang: {
    id: 'smart_penang',
    label: '⭐ 2. Preis-Leistungs-Sieger (4N SG + Penang)',
    badge: 'Empfehlung · echte 24h-Hotels',
    tagline: '4N Singapur + Brunei VOR Ramadan + echte 78-m²-Suite KL + ETS-Zug + Penang!',
    transportEur: 1390,
    transportParents: 945,
    transportJurek: 445,
    legsText: '4 Flüge ab DAD + ETS-Inlandszug',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'dolphin_danang',
      singapur: 'rest_bugis',
      brunei: 'rizqun_brunei',
      kl: 'oasia_kl',
      finale: 'royale_penang',
      sgn_end: 'ibis_saigon_end'
    },
    pros: [
      '<strong>Null Fallen & echte 24h-Hotels überall:</strong> keine Airbnb-Barkaution, 78 m² Oasia Suite mit 2 Bädern & Waschmaschine in KL.',
      '<strong>Brunei 5 Tage VOR Ramadan</strong> (Mo–Mi alle Moscheen & Cafés offen!) + <strong>4N Singapur</strong> spart ~220 €.',
      '<strong>Entspannter KTMB-ETS-Zug ohne Grenze</strong> (`KL → Penang`, EP9124) + UNESCO-Altstadt & Streetfood in George Town.',
      '<strong>Täglicher Mittags-Direktflug `AK 1502 PEN→SGN`</strong> (12:05→13:00) statt teurer Sonntags-only `BI 383`!'
    ],
    cons: [
      '<strong>Warum Variante 6 noch besser ist:</strong> Nur <strong>1 Puffernacht in Saigon</strong> (<code>AK 1502</code> ist der einzige tägliche Direktflug!), nur 3 volle Tage Singapur für Papi – und am Chew Jetty gibt es seit Jahren <strong>kein offizielles Feuerwerk</strong> mehr.',
      '<strong>Singapur-Zimmer im Rest Bugis (~14–16 m²) sind eng:</strong> unbedingt Zimmer <strong>MIT Fenster</strong> buchen – oder 1 Klick auf <code>Village Bugis (32 m²)</code> (+324 €)!',
      '<strong>Penang-Meer nicht zum Baden</strong> (trüb & Quallen-Warnung → Hotel-Pool nutzen!).'
    ],
    verdict: '<strong>Starke Basis (~4.660 €):</strong> Wenn du lieber 9N Da Nang + 5N Penang willst – aber für rund +300 € ist <strong>Variante 6</strong> (5N SG + 2N Saigon-Puffer) spürbar runder!'
  },
  komfort_penang: {
    id: 'komfort_penang',
    label: '🏆 3. Rentner-Komfort (Indoor-Pool + MRT-Lift)',
    badge: '4N SG · ≥ 27 m² Zimmer',
    tagline: 'Meliá beheizter Indoor-Pool + JEN direkt an der SG-MRT + Oasia + Penang!',
    transportEur: 1390,
    transportParents: 945,
    transportJurek: 445,
    legsText: '4 Flüge ab DAD + ETS-Inlandszug',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'melia_danang',
      singapur: 'jen_orchard',
      brunei: 'rizqun_brunei',
      kl: 'oasia_kl',
      finale: 'royale_penang',
      sgn_end: 'ibis_saigon_end'
    },
    pros: [
      '<strong>Maximaler Komfort für Mutti & Papi:</strong> überall große ≥ 27–78 m² Zimmer, 24h-Rezeption, null Kompromisse.',
      '<strong>Einziger warmer Indoor-Pool in Da Nang</strong> (Meliá) für kühle 20-°C-Januartage.',
      '<strong>JEN Orchardgateway (SG):</strong> direkter Aufzug IN die Somerset MRT (kein Regen-/Hitze-Weg!) + 2 Rooftop-Pools.',
      '<strong>4N statt 5N Singapur</strong> spart selbst hier sofort <strong>~358 €</strong> gegenüber 5N!'
    ],
    cons: [
      '<strong>Warum teuer (~5.640 €):</strong> kostet rund <strong>+980 €</strong> mehr als Variante 2 – rein durch die beiden Top-Hotels (Meliá Da Nang +413 € & JEN Singapur +564 €).',
      '<strong>Kein klares Bade-Meer in Penang</strong> (trotz Komfort-Preis nur Hotel-Pools).'
    ],
    verdict: 'Nimm das, wenn Geld zweitrangig ist und Mutti & Papi den <strong>beheizten Pool + direkten MRT-Lift</strong> lieben werden.'
  },
  langkawi_strand: {
    id: 'langkawi_strand',
    label: '🏖️ 4. 32 °C Bade-Meer (Langkawi statt Penang)',
    badge: '4N SG · Strand & Meer',
    tagline: 'Einzige Variante mit garantiertem 32–34 °C klarem Bade-Meer am Ende!',
    transportEur: 1610,
    transportParents: 1090,
    transportJurek: 520,
    legsText: '5 Flüge ab DAD (kein Zug)',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'dolphin_danang',
      singapur: 'rest_bugis',
      brunei: 'rizqun_brunei',
      kl: 'oasia_kl',
      finale: 'langkawi_resort',
      sgn_end: 'ibis_saigon_end'
    },
    pros: [
      '<strong>Garantiertes Traum-Badewetter (32–34 °C, fast regenfrei!):</strong> spiegelglattes, klares Meer (Tanjung Rhu) nach dem kühlen Jan-Da-Nang.',
      '<strong>Brunei trotzdem 100 % VOR Ramadan</strong> + 78 m² Oasia Suite in KL + SkyCab-Seilbahn & Duty-Free auf Langkawi.'
    ],
    cons: [
      '<strong>Warum nicht meine #1:</strong> <strong>Kein Zug</strong> + <strong>1 Flug mehr (5 statt 4)</strong> – und der Rückflug <code>LGK → SGN</code> am 14.02. braucht meist <strong>1 Umstieg in KUL/SIN</strong> (anstrengender Rückreisetag!).',
      '<strong>~610 € teurer</strong> als Variante 2 (Flüge +220 €, Strand-Resort +390 €) und ohne das Kek-Lok-Si-Lichterfest / Feuerwerk.'
    ],
    verdict: 'Nur wählen, wenn Mutti & Papi ausdrücklich sagen: <em>„Wir wollen am Ende 5 Tage im warmen Meer schwimmen!“</em>'
  },
  ultra_budget_alt: {
    id: 'ultra_budget_alt',
    label: '⚡ 5. Alter Plan Ultra-Spar (~3.704 € · Risiken!)',
    badge: '⚠️ Ramadan + Grenzzug + Condo',
    tagline: 'Der allerbilligste live geprüfte Preis – mit allen 3 aufgedeckten Fallen!',
    transportEur: 1287,
    transportParents: 874,
    transportJurek: 413,
    legsText: '3 Flüge ab DAD + Grenzzug SIN→KL',
    defaultHotels: {
      sgn_start: 'ibis_saigon',
      danang: 'dolphin_danang',
      singapur: 'rest_bugis',
      brunei: 'rizqun_brunei',
      kl: 'vortex_kl',
      finale: 'royale_penang',
      sgn_end: 'ibis_saigon_end'
    },
    pros: [
      '<strong>Absoluter Tiefstpreis (~3.704 € für alle 3!)</strong> mit 100 % live verifizierten Einzelpreisen (Scoot 184 €, AirAsia Do 11.02. 216 €, BI 383 586 €, KTMB 80 €).',
      '<strong>Jurek-Anteil brutal günstig:</strong> nur ~1.020 € netto (−200 €) bzw. ~520 € mit Wohnung.'
    ],
    cons: [
      '<strong>🚨 Hauptgrund gegen diese Route:</strong> <strong>Brunei (11.–14.02.) liegt mitten im Ramadan!</strong> Tagsüber gesetzliches Ess- & <strong>Wasser-Verbot draußen</strong> (Bußgeld bis 4.000 BND), Do/Fr Moscheen zu & Freitag 12–14 Uhr alles dicht!',
      '<strong>🚨 KTMB-Grenzzug SIN→KL (01.02., Feiertag KL!):</strong> 7–8 Std. Tür-zu-Tür mit 20-kg-Koffern ohne Gepäckaufgabe/Porter.',
      '<strong>🚨 Vortex KLCC:</strong> privates Condo ohne Rezeption, 200–300 MYR Barkaution & Aufzug-Staus zu CNY!',
      '<strong>👉 Der Witz:</strong> Variante 1 kostet nur <strong>~13 € mehr</strong> und eliminiert Ramadan & Grenzzug komplett!'
    ],
    verdict: '<strong>Klare Warnung:</strong> Nicht nehmen – für praktisch denselben Preis (~+13 €!) ist <strong>Variante 1</strong> haushoch überlegen!'
  }
};

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function formatEur(n) {
  return `~${Math.round(n).toLocaleString('de-DE')} €`;
}

function scaleCost(baseEur, verifiedNights, activeNights) {
  if (!baseEur || activeNights <= 0) return 0;
  if (!verifiedNights || verifiedNights === activeNights) return baseEur;
  return Math.round((baseEur * activeNights) / verifiedNights);
}

function buildBookingUrl(base, ci, co, adults, rooms) {
  return `${base}?checkin=${ci}&checkout=${co}&group_adults=${adults}&no_rooms=${rooms}&group_children=0`;
}

function buildAgodaUrl(base, ci, nights, adults) {
  return `${base}?checkIn=${ci}&los=${nights}&adults=${adults}&rooms=1`;
}

function buildFlightsUrl(from, to, dateIso, pax) {
  const params = new URLSearchParams({
    q: `Flights from ${from} to ${to} on ${dateIso} ${pax} ${pax === 1 ? 'adult' : 'adults'} one way`,
    hl: 'de',
    curr: 'EUR'
  });
  return `https://www.google.com/travel/flights?${params.toString()}`;
}

function normalizeVariantId(v) {
  if (v === 'penang') return 'smart_penang';
  if (v === 'langkawi') return 'langkawi_strand';
  return MP_VARIANTS[v] ? v : 'meta_v6';
}

function sanitizeMpHotels(raw, variantId) {
  const def = (MP_VARIANTS[variantId] || MP_VARIANTS.meta_v6).defaultHotels;
  const clean = { ...def };
  if (!isPlainObject(raw)) return clean;
  ['sgn_start', 'danang', 'singapur', 'brunei', 'kl', 'sgn_end'].forEach((k) => {
    if (typeof raw[k] === 'string' && MP_STAGE_OPTIONS[k].includes(raw[k]) && MP_HOTELS[raw[k]]) {
      clean[k] = raw[k];
    }
  });
  if (typeof raw.finale === 'string' && MP_STAGE_OPTIONS.finale_penang.includes(raw.finale)) {
    clean.finale = raw.finale;
  }
  return clean;
}

const MP_DEFAULT_STATE = {
  variant: 'meta_v6',
  offsetVisaRun: true,
  offsetRent: false,
  hotels: { ...MP_VARIANTS.meta_v6.defaultHotels },
  urgentChecked: {}
};

function loadMpState() {
  const fallback = () => ({
    ...MP_DEFAULT_STATE,
    hotels: { ...MP_VARIANTS.meta_v6.defaultHotels },
    urgentChecked: {}
  });
  try {
    const raw = localStorage.getItem(MP_STORAGE_KEY);
    if (!raw) return fallback();
    const p = JSON.parse(raw);
    if (!isPlainObject(p)) return fallback();
    const vId = normalizeVariantId(p.variant);
    return {
      variant: vId,
      offsetVisaRun: p.offsetVisaRun !== undefined ? Boolean(p.offsetVisaRun) : true,
      offsetRent: Boolean(p.offsetRent),
      hotels: sanitizeMpHotels(p.hotels, vId),
      urgentChecked: isPlainObject(p.urgentChecked) ? p.urgentChecked : {}
    };
  } catch (e) {
    return fallback();
  }
}

let mpState = loadMpState();

function saveMpState() {
  try {
    localStorage.setItem(MP_STORAGE_KEY, JSON.stringify(mpState));
  } catch (e) { /* ignore quota */ }
}

function getStages(st) {
  const v = normalizeVariantId(st.variant);
  const isV6 = v === 'meta_v6';
  const isAlt = v === 'ultra_budget_alt';
  const isSparNoPenang = v === 'spar_ramadanfrei';
  const isLangkawi = v === 'langkawi_strand';

  if (isV6) {
    // Variante 6 (ChatGPT 6.3 Meta-Audit): 1 + 8 + 5 + 3 + 6 + 4 + 2 = 29N exakt!
    return [
      {
        id: 'sgn_start', num: 1, dates: 'So 17.01. – Mo 18.01.', ci: '2027-01-17', co: '2027-01-18', nights: 1,
        colorKey: 'saigon', city: 'Saigon Start (nur Eltern · Jetlag-Puffer)', weather: '☀️ 32 °C / 22 °C · Trockenzeit-Spitze',
        badge: '🛬 Ankunft DE → SGN', hotelKey: 'sgn_start', hotelOpts: MP_STAGE_OPTIONS.sgn_start, transport: null,
        dayPlan: [
          '<strong>So 17.01.:</strong> Landung T2 → Grab (~5–10 Min.) ins Flughafenhotel, duschen, Pho-Suppe & ausschlafen (kein gehetzter T2→T3-Transfer!).',
          '<strong>Jurek-Check:</strong> Klären, ob du Eltern schon in Saigon abholst (<code>DAD→SGN 17.01.</code>) oder am 18.01. entspannt am Flughafen Da Nang empfängst.'
        ]
      },
      {
        id: 'danang', num: 2, dates: 'Mo 18.01. – Di 26.01.', ci: '2027-01-18', co: '2027-01-26', nights: 8,
        colorKey: 'danang', city: 'Da Nang & Hoi An (8N bei Jurek · Jurek 0 €)', weather: '⛅ 24–25 °C / 19–20 °C · Sightseeing top, leichte Jacke abends',
        badge: '🏖️ 8N inkl. Alltagstag', hotelKey: 'danang', hotelOpts: MP_STAGE_OPTIONS.danang,
        transport: {
          title: 'Flug (Eltern 2P): Saigon (SGN) → Da Nang (DAD) · Mo 18.01.',
          meta: 'Terminal beachten! Vietnam Airlines / Sun PhuQuoc (~81 € inkl. 23 kg) = neues T3 · VietJet = T1.',
          links: [
            { label: '🔎 Google Flights (2P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-01-18', 2) },
            { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
          ]
        },
        dayPlan: [
          '<strong>⭐ 1 ganz normaler Alltagstag (Pflicht-Tipp!):</strong> Zeig Mutti & Papi, wo du frühstückst, einkaufst, spazierst & lebst – oft wertvoller als jede Sehenswürdigkeit!',
          '<strong>1-2-1-Takt:</strong> Hoi An Altstadt & Lampions, Marmorberge & Lady Buddha, optional Hue. <strong>Jeden 3. Tag kein Pflichtprogramm!</strong>',
          '<strong>Wetter-/Pool-Backup:</strong> Bevor du +413 € fürs Meliá zahlst, schau dir den Indoor-Pool persönlich in Da Nang an – für Regentage gibt’s zudem den beheizten <strong>Mikazuki Indoor-Wasserpark</strong>!'
        ]
      },
      {
        id: 'singapur', num: 3, dates: 'Di 26.01. – So 31.01.', ci: '2027-01-26', co: '2027-01-31', nights: 5,
        colorKey: 'singapur', city: 'Singapur (5N = 4 volle Tage · Papis #1 Traum!)', weather: '🌦️ 31 °C / 24 °C · Schirm einpacken · Spring Blossoms läuft!',
        badge: '🦁 5N · +33 % volle Tage!', hotelKey: 'singapur', hotelOpts: MP_STAGE_OPTIONS.singapur, isTwoRooms: true,
        transport: {
          title: 'Flug 1 (alle 3): Da Nang (DAD) → Singapur (SIN) · Di 26.01.',
          meta: 'Scoot / VNA / Singapore Airlines nonstop! 🚨 Direkt nach Ausreise am 26.01. Jureks neues Vietnam-E-Visum beantragen (vor Tết 04.–10.02.)!',
          links: [
            { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('DAD', 'SIN', '2027-01-26', 3) },
            { label: 'Singapore Airlines ↗', url: 'https://www.singaporeair.com/' },
            { label: '🛂 VN E-Visum (26.01.) ↗', url: 'https://evisa.gov.vn/' }
          ]
        },
        dayPlan: [
          '<strong>Di 26.01. (Anreise + Visum):</strong> Landung → <strong>Jewel Changi Rain Vortex</strong> → Einchecken (<strong>Rest Bugis ausdrücklich MIT Fenster!</strong>) → <strong>sofort VN-E-Visum für 13.02. beantragen</strong> → Abends Lau Pa Sat.',
          '<strong>Mi 27.01. (Papis Super-Tag!):</strong> 09:00 <strong>Cloud Forest + Flower Dome (<em>Spring Blossoms</em>, 15.01.–28.02.2027!)</strong> → Pool-Pause → 17:30 <strong>MBS SkyPark</strong> → 19:45 <strong>Garden Rhapsody</strong> → 21:00 <strong>Spectra</strong>!',
          '<strong>Do 28.01.:</strong> 08:30 <strong>National Orchid Garden</strong> → Chinatown (<strong>Maxwell</strong> + CNY-Lampions!) → Pool → 18:30 <strong>River Bumboat Cruise</strong>.',
          '<strong>Fr 29.01. (Puffer-/Freitag!):</strong> Bewusst kein Pflichtprogramm! Pool, Café, Kampong Glam oder Muttis Wunsch-Highlight.',
          '<strong>Sa 30.01.:</strong> Little India, Merlion / Arab Street & entspanntes Abschluss-Dinner in Singapur.'
        ]
      },
      {
        id: 'brunei', num: 4, dates: 'So 31.01. – Mi 03.02.', ci: '2027-01-31', co: '2027-02-03', nights: 3,
        colorKey: 'brunei', city: 'Brunei (3N · 100 % VOR Ramadan & ohne Freitag!)', weather: '🌴 31 °C / 23 °C · 5 Tage vor Ramadan (08.02.), alles normal offen!',
        badge: '🕌 Ramadan-frei · Mo–Mi', hotelKey: 'brunei', hotelOpts: MP_STAGE_OPTIONS.brunei, isBruneiSpecial: true,
        transport: {
          title: 'Flug 2 (alle 3): Singapur (SIN) → Brunei (BWN) · BI 422 (So 31.01.)',
          meta: 'Royal Brunei BI 422 (12:10 → 14:20, bestätigt im RB-Flugplan!) – auch als Royal Brunei Multi-City (SIN→BWN→KUL) gegenrechnen!',
          links: [
            { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('SIN', 'BWN', '2027-01-31', 3) },
            { label: '✈️ RB Multi-City prüfen ↗', url: 'https://www.flyroyalbrunei.com/singapore/en/book-manage/book-flight/' }
          ]
        },
        dayPlan: [
          '<strong>So 31.01.:</strong> Ankunft 14:20 (<code>Customs.BN</code> falls Alkohol, 0 Vapes!), Hotel & abends <strong>Gadong Night Market</strong>.',
          '<strong>Mo 01.02.:</strong> 08:45 <strong>Jame’ Asr Moschee</strong> → <strong>Royal Regalia Museum</strong> (Klima, flach) → Mittagessen → 13:45 <strong>SOAS Moschee</strong>.',
          '<strong>Di 02.02.:</strong> Wasserdorf <strong>Kampong Ayer + Nasenaffen-Mangroven-Bootstour</strong> (oder 30-km-SOAS-Brücke).',
          '<strong>Mi 03.02.:</strong> Ausschlafen, Pool & entspannter Vormittag – Abflug <strong>BI 873 erst 17:55 Uhr!</strong>'
        ]
      },
      {
        id: 'kl', num: 5, dates: 'Mi 03.02. – Di 09.02.', ci: '2027-02-03', co: '2027-02-09', nights: 6,
        colorKey: 'kl', city: 'Kuala Lumpur (6N · Oasia 2 Bäder + 🏮 CNY)', weather: '☀️ 33 °C / 23 °C',
        badge: '🏙️ 78 m² · 2 Bäder + CNY', hotelKey: 'kl', hotelOpts: MP_STAGE_OPTIONS.kl, isKlSpecial: true,
        transport: {
          title: 'Flug 3 (alle 3): Brunei (BWN) → Kuala Lumpur (KUL) · BI 873 (Mi 03.02.)',
          meta: 'Royal Brunei BI 873 (17:55 → 20:25, bestätigt!) für entspannten Brunei-Vormittag – alternativ AirAsia AK 279 (16:30) / Multi-City prüfen!',
          links: [
            { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('BWN', 'KUL', '2027-02-03', 3) },
            { label: '✈️ RB Multi-City ↗', url: 'https://www.flyroyalbrunei.com/singapore/en/book-manage/book-flight/' },
            { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
          ]
        },
        dayPlan: [
          '<strong>Zuhause auf Zeit (Oasia 2-Bed Junior Suite):</strong> 78 m², <strong>2 geschlossene Schlafzimmer, 2 Bäder, Waschmaschine & Trockner</strong>, Pool & 24h-Rezeption!',
          '<strong>04.–05.02.:</strong> Jalan Alor vor CNY, Petronas Twin Towers, KL Tower, große Wäsche-Runde.',
          '<strong>06.–07.02. (CNY!):</strong> Batu Caves (offen!), Thean Hou Tempel (Lampions!) & Löwentänze in Pavilion / Suria KLCC.',
          '<strong>Mo 08.02. (Puffer-/Solo-Tag):</strong> Eltern genießen Pool/Mall, du ziehst entspannt allein durch KL!'
        ]
      },
      {
        id: 'finale', num: 6, dates: 'Di 09.02. – Sa 13.02.', ci: '2027-02-09', co: '2027-02-13', nights: 4,
        colorKey: 'kl', city: 'Penang / George Town (4N · Altstadt & Streetfood)', weather: '☀️ 31–32 °C · Trockenzeit-Sonne! (Meer trüb/Quallen → Pool nutzen!)',
        badge: '🚆 ETS EP9124 + 4N Penang', hotelKey: 'finale', hotelOpts: MP_STAGE_OPTIONS.finale_penang, isTwoRooms: true,
        transport: {
          title: '🚆 KTMB ETS Platinum EP9124 + Fähre: KL → Penang (Di 09.02.)',
          meta: 'Offizieller Fahrplan 2027: 09:35 KL Sentral → 13:40 Butterworth + 15 Min. Fähre! ⚠️ Verkauf läuft seit 02.11.2026 – sofort buchen (Backup: Privat-Transfer / Flug)!',
          links: [
            { label: '🚆 KTMB EP9124 jetzt prüfen ↗', url: 'https://online.ktmb.com.my/' },
            { label: '📄 Fahrplan 2027 (PDF) ↗', url: 'https://www.ktmb.com.my/wp-content/uploads/2026/11/Jadual-Tren-ETS-1-Jan-2027-Northbound.pdf' },
            { label: '✈️ Flug-Backup KUL→PEN ↗', url: buildFlightsUrl('KUL', 'PEN', '2027-02-09', 3) }
          ]
        },
        dayPlan: [
          '<strong>Di 09.02.:</strong> 09:35 ETS Platinum → 13:40 Butterworth → 15 Min. Fähre → Einchecken im Royale Chulan (direkt am Hafen!).',
          '<strong>Mi 10.02.:</strong> UNESCO-Altstadt George Town, Street Art, Clan Jetties & legendäres Penang Streetfood.',
          '<strong>Do 11.02.:</strong> Morgens <strong>Penang Hill Standseilbahn</strong> → Pool-Pause → abends <strong>Kek Lok Si Tempel</strong> (2027-Lichterzeiten vor Ort prüfen).',
          '<strong>Fr 12.02. (Entspannter Tag):</strong> Kein Zwang – Pool, Café, kleine Souvenir-Runde, früh packen für Sa-Mittag-Flug! <em>(Info: Am Chew Jetty gibt es seit Jahren kein offizielles Feuerwerk mehr → kein Grund, bis 14.02. zu bleiben!)</em>'
        ]
      },
      {
        id: 'sgn_end', num: 7, dates: 'Sa 13.02. – Mo 15.02.', ci: '2027-02-13', co: '2027-02-15', nights: 2,
        colorKey: 'saigon', city: 'Saigon Finale (2N Sicherheits-Puffer & Ausklang!)', weather: '☀️ 32 °C · alles nach Tết wieder offen',
        badge: '🛡️ 2N Puffer vor Heimflug', hotelKey: 'sgn_end', hotelOpts: MP_STAGE_OPTIONS.sgn_end, isTwoRooms: true,
        transport: {
          title: 'Flug 4 (alle 3): Penang (PEN) → Saigon (SGN) · AK 1502 (Sa 13.02.)',
          meta: 'Einziger täglicher Direktflug (12:05 → 13:00, ~240–330 € für 3P inkl. Gepäck)! Abflug schon am 13.02. = voller Sicherheits-Puffer vor dem DE-Heimflug am 15.02.!',
          links: [
            { label: '🔎 Google Flights PEN→SGN 13.02. ↗', url: buildFlightsUrl('PEN', 'SGN', '2027-02-13', 3) },
            { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
            { label: '↩️ Jurek SGN→DAD 15.02. ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        },
        dayPlan: [
          '<strong>Sa 13.02.:</strong> Landung schon 13:00 Uhr in Saigon → entspannt ins Stadthotel mit Pool, Füße hochlegen!',
          '<strong>So 14.02. (Traum-Abschlusstag!):</strong> Kein Koffer-Stress! Massage, Rooftop-Pool, letztes richtig schönes Familien-Abschiedsessen in Saigon.',
          '<strong>Mo 15.02.:</strong> Ausgeschlafen & stressfrei zum Flughafen (Eltern → Deutschland, Jurek → Da Nang).'
        ]
      }
    ];
  }

  if (isAlt) {
    // Alter Plan (1+10+4+10+3+1 = 29N exakt)
    return [
      {
        id: 'sgn_start', num: 1, dates: 'So 17.01. – Mo 18.01.', ci: '2027-01-17', co: '2027-01-18', nights: 1,
        colorKey: 'saigon', city: 'Saigon Start (nur Eltern)', weather: '☀️ 32 °C / 22 °C · Trockenzeit',
        badge: '🛬 Ankunft DE → SGN', hotelKey: 'sgn_start', hotelOpts: MP_STAGE_OPTIONS.sgn_start, transport: null,
        dayPlan: ['<strong>So 17.01.:</strong> Landung T2 → Grab ins ibis (~5–10 Min.), ausschlafen gegen Jetlag.']
      },
      {
        id: 'danang', num: 2, dates: 'Mo 18.01. – Do 28.01.', ci: '2027-01-18', co: '2027-01-28', nights: 10,
        colorKey: 'danang', city: 'Da Nang & Hoi An (10N · Jurek 0 €)', weather: '⛅ 24–25 °C / 19–20 °C · Sightseeing, Jacke abends',
        badge: '🏖️ 10N Vietnam-Start', hotelKey: 'danang', hotelOpts: MP_STAGE_OPTIONS.danang,
        transport: {
          title: 'Flug (Eltern 2P): SGN → DAD · Mo 18.01.',
          meta: 'SGN T3 (VNA / Sun PhuQuoc 81 € inkl. 23 kg) · VietJet = T1.',
          links: [{ label: '🔎 Google Flights (2P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-01-18', 2) }]
        },
        dayPlan: ['Hoi An Altstadt, Marmorberge, Lady Buddha, Hue-Tagesausflug & viel Zeit bei Jurek.']
      },
      {
        id: 'singapur', num: 3, dates: 'Do 28.01. – Mo 01.02.', ci: '2027-01-28', co: '2027-02-01', nights: 4,
        colorKey: 'singapur', city: 'Singapur (4N · Papis #1 Prio!)', weather: '🌦️ 31 °C / 24 °C · Schirm einpacken',
        badge: '🦁 4N · spart 1 teure Nacht', hotelKey: 'singapur', hotelOpts: MP_STAGE_OPTIONS.singapur, isTwoRooms: true,
        transport: {
          title: 'Flug 1 (alle 3): DAD → SIN · Do 28.01.',
          meta: 'Scoot TR 521 nonstop 184 € Base (+ ~55 € für 2 Eltern-Koffer) · VNA ~247 €.',
          links: [{ label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('DAD', 'SIN', '2027-01-28', 3) }]
        },
        dayPlan: [
          '<strong>Tag 1:</strong> Jewel Changi → Lau Pa Sat Satay Street.',
          '<strong>Tag 2:</strong> Cloud Forest + Flower Dome → 17:30 MBS SkyPark → 19:45 Garden Rhapsody → 21:00 Spectra!',
          '<strong>Tag 3:</strong> Orchid Garden → Chinatown CNY-Lampions & Maxwell → 18:30 Bumboat Cruise.',
          '<strong>Tag 4:</strong> Kampong Glam, Little India & Newton Food Centre.'
        ]
      },
      {
        id: 'kl', num: 4, dates: 'Mo 01.02. – Do 11.02.', ci: '2027-02-01', co: '2027-02-11', nights: 10,
        colorKey: 'kl', city: 'Kuala Lumpur (10N · inkl. CNY 06.–07.02.)', weather: '☀️ 33 °C / 23 °C',
        badge: '🏙️ 10N · Do-11.02.-Trick!', hotelKey: 'kl', hotelOpts: MP_STAGE_OPTIONS.kl, isKlSpecial: true,
        transport: {
          title: '🚆 KTMB-Grenzzug SIN → KL (Mo 01.02. · ⚠️ Feiertag KL!)',
          meta: 'Shuttle Tebrau + ETS (~80 € für 3P), ABER 7–8h Tür-zu-Tür, 20-kg-Koffer 4× selbst schleppen & 60–90 Min. Puffer!',
          links: [
            { label: '🚆 KTMB Shuttle ↗', url: 'https://shuttleonline.ktmb.com.my/Home/Shuttle' },
            { label: '🚆 KTMB ETS ↗', url: 'https://online.ktmb.com.my/' }
          ]
        },
        dayPlan: ['Jalan Alor vor CNY (01.–04.02.), Batu Caves & Thean Hou Tempel am 06.–07.02., Tagesausflug Malakka.']
      },
      {
        id: 'brunei', num: 5, dates: 'Do 11.02. – So 14.02.', ci: '2027-02-11', co: '2027-02-14', nights: 3,
        colorKey: 'brunei', city: 'Brunei (3N · ⚠️ MITTEN IM RAMADAN!)', weather: '⚠️ 31 °C · Tages-Wasser-/Essverbot draußen + Do/Fr Moscheen zu!',
        badge: '🚨 Ramadan-Risiko!', hotelKey: 'brunei', hotelOpts: MP_STAGE_OPTIONS.brunei, isBruneiSpecial: true,
        transport: {
          title: 'Flug 2 (alle 3): KUL → BWN · Do 11.02. (AirAsia-Trick!)',
          meta: 'AirAsia nonstop 13:35→16:05 für 216 € Base (+ ~48 € für 2 Eltern-Koffer) – spart ~497 € ggü. Mi 10.02.!',
          links: [{ label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('KUL', 'BWN', '2027-02-11', 3) }]
        },
        dayPlan: [
          '<strong>Achtung Ramadan:</strong> Tagsüber im Hotelzimmer trinken/essen (Rizqun/Radisson Room-Service), ab 18:15 Ramadan-Basar am National Stadium!',
          '<strong>Moscheen:</strong> Do/Fr gesperrt – nur Sa 13.02. vormittags kurz prüfen!'
        ]
      },
      {
        id: 'sgn_end', num: 6, dates: 'So 14.02. – Mo 15.02.', ci: '2027-02-14', co: '2027-02-15', nights: 1,
        colorKey: 'saigon', city: 'Saigon Abschied (nach BI 383)', weather: '☀️ 32 °C · ruhig nach Tết',
        badge: '🛫 Heimflug Mo 15.02.', hotelKey: 'sgn_end', hotelOpts: MP_STAGE_OPTIONS.sgn_end, isTwoRooms: true,
        transport: {
          title: 'Flug 3 (alle 3): BWN → SGN · BI 383 (So 14.02., 18:50→19:45)',
          meta: 'Royal Brunei nonstop 586 € (816 BND direkt) inkl. 3× Gepäck! Jurek Mo 15.02. SGN→DAD ~23 €.',
          links: [
            { label: '🔎 Google Flights BI 383 ↗', url: buildFlightsUrl('BWN', 'SGN', '2027-02-14', 3) },
            { label: '↩️ Jurek SGN→DAD 15.02. ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        },
        dayPlan: ['Ankunft 19:45, kurze Nacht im ibis, Mo 15.02. Heimflug Eltern & Jurek nach Da Nang.']
      }
    ];
  }

  // Alle 4 Ramadan-freien Master-Varianten teilen den sauberen 4N-SG + Pre-Ramadan-Brunei-Kern!
  // 1N SGN + 9N Da Nang + 4N Singapur (27.–31.01.) + 3N Brunei (31.01.–03.02., 5 Tage VOR Ramadan!)
  const commonStart = [
    {
      id: 'sgn_start', num: 1, dates: 'So 17.01. – Mo 18.01.', ci: '2027-01-17', co: '2027-01-18', nights: 1,
      colorKey: 'saigon', city: 'Saigon Start (nur Eltern · Jetlag-Puffer)', weather: '☀️ 32 °C / 22 °C · Trockenzeit-Spitze',
      badge: '🛬 Ankunft DE → SGN', hotelKey: 'sgn_start', hotelOpts: MP_STAGE_OPTIONS.sgn_start, transport: null,
      dayPlan: ['<strong>So 17.01.:</strong> Landung T2 → Grab (~5–10 Min.) ins Hotel. Duschen, Pho-Suppe & früh schlafen (kein gehetzter T2→T3-Transfer!).']
    },
    {
      id: 'danang', num: 2, dates: 'Mo 18.01. – Mi 27.01.', ci: '2027-01-18', co: '2027-01-27', nights: 9,
      colorKey: 'danang', city: 'Da Nang & Hoi An (9N bei Jurek · Jurek 0 €)', weather: '⛅ 24–25 °C / 19–20 °C · Sightseeing top, leichte Jacke abends!',
      badge: '🏖️ 9N Vietnam-Start', hotelKey: 'danang', hotelOpts: MP_STAGE_OPTIONS.danang,
      transport: {
        title: 'Flug (Eltern 2P): Saigon (SGN) → Da Nang (DAD) · Mo 18.01.',
        meta: 'Terminal beachten! Vietnam Airlines / Sun PhuQuoc (81 € inkl. 23 kg!) = neues T3 · VietJet = T1.',
        links: [
          { label: '🔎 Google Flights (2P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-01-18', 2) },
          { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
        ]
      },
      dayPlan: [
        '<strong>1-2-1-Takt:</strong> Hoi An Altstadt & Lampions, Marmorberge & Lady Buddha, 1× Hue-Ausflug & gemütliche Tage bei Jurek.',
        '<strong>Ba Na Hills:</strong> Nur bei klarem Live-Wetter (oben 10–18 °C & Nebel; nie mit Hue kombinieren!).',
        '<strong>Pool-Hinweis:</strong> Wärmer im Januar = nur <strong>Meliá Indoor-Pool</strong>; Dolphin/Zen Lotus haben Sauna!'
      ]
    },
    {
      id: 'singapur', num: 3, dates: 'Mi 27.01. – So 31.01.', ci: '2027-01-27', co: '2027-01-31', nights: 4,
      colorKey: 'singapur', city: 'Singapur (4N · Papis #1 Prio · VOR CNY!)', weather: '🌦️ 31 °C / 24 °C · Schirme für kurze Schauer! (0 Wartungssperren)',
      badge: '🦁 4N · spart 1 teure Nacht', hotelKey: 'singapur', hotelOpts: MP_STAGE_OPTIONS.singapur, isTwoRooms: true,
      transport: {
        title: 'Flug 1 (alle 3): Da Nang (DAD) → Singapur (SIN) · Mi 27.01.',
        meta: 'Scoot TR 521 live ab 183 € Base (+ ~55 € 2 Eltern-Koffer) · VNA ~242 € · Singapore Airlines täglich nonstop!',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('DAD', 'SIN', '2027-01-27', 3) },
          { label: 'Singapore Airlines ↗', url: 'https://www.singaporeair.com/' }
        ]
      },
      dayPlan: [
        '<strong>Tag 1 (Mi 27.01.):</strong> Landung → <strong>Jewel Changi Rain Vortex</strong> (gratis!) → Grab ins Hotel → 18:30 Merlion Park & <strong>Lau Pa Sat Satay Street</strong>.',
        '<strong>Tag 2 (Do 28.01. — Papis Super-Tag!):</strong> 09:00 <strong>Cloud Forest + Flower Dome</strong> → Pool-Pause → 17:30 <strong>MBS SkyPark</strong> → 19:45 <strong>Garden Rhapsody</strong> → 21:00 <strong>Spectra Light Show</strong>!',
        '<strong>Tag 3 (Fr 29.01.):</strong> 08:30 <strong>National Orchid Garden</strong> → Chinatown (<strong>Maxwell</strong> + CNY-Lampions!) → Pool → 18:30 <strong>River Bumboat Cruise</strong>.',
        '<strong>Tag 4 (Sa 30.01.):</strong> Kampong Glam & Little India → Old Airport Road / Newton Food Centre!'
      ]
    },
    {
      id: 'brunei', num: 4, dates: 'So 31.01. – Mi 03.02.', ci: '2027-01-31', co: '2027-02-03', nights: 3,
      colorKey: 'brunei', city: 'Brunei (3N · 100 % VOR Ramadan & ohne Freitag!)', weather: '🌴 31 °C / 23 °C · 5 Tage vor Ramadan (08.02.), alles normal offen!',
      badge: '🕌 Ramadan-frei · Mo–Mi', hotelKey: 'brunei', hotelOpts: MP_STAGE_OPTIONS.brunei, isBruneiSpecial: true,
      transport: {
        title: 'Flug 2 (alle 3): Singapur (SIN) → Brunei (BWN) · So 31.01.',
        meta: 'Royal Brunei (BI 422 12:10→14:20) / Singapore Airlines täglich nonstop (~2h 10m, ~300–480 € für 3P inkl. Gepäck).',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('SIN', 'BWN', '2027-01-31', 3) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
        ]
      },
      dayPlan: [
        '<strong>So 31.01.:</strong> Ankunft (<code>Customs.BN</code> falls Alkohol, 0 Vapes!), 18:15 Sonnenuntergang & <strong>Gadong Night Market</strong>.',
        '<strong>Mo 01.02.:</strong> 08:45 <strong>Jame’ Asr Moschee</strong> → 10:30 <strong>Royal Regalia Museum</strong> (flach, Klima) → Mittagessen → 13:45 <strong>SOAS Moschee</strong> → 15:30 <strong>Kampong Ayer + Nasenaffen-Sunset-Cruise</strong>!',
        '<strong>Di 02.02.:</strong> 30-km-<strong>SOAS-Seebrücke</strong> nach Bangar & entspanntes <strong>Sumbiling Eco Village</strong> (<em>ohne</em> 1.000 Canopy-Stufen!).'
      ]
    }
  ];

  if (isSparNoPenang) {
    // 1 + 9 + 4 + 3 + 11 + 1 = 29N exakt!
    return [
      ...commonStart,
      {
        id: 'kl', num: 5, dates: 'Mi 03.02. – So 14.02.', ci: '2027-02-03', co: '2027-02-14', nights: 11,
        colorKey: 'kl', city: 'Kuala Lumpur Basis (11N · CNY + Tagesausflüge)', weather: '☀️ 33 °C / 23 °C · Im Feb deutlich trockener!',
        badge: '🏙️ 11N Basis · 0 Umzüge', hotelKey: 'kl', hotelOpts: MP_STAGE_OPTIONS.kl, isKlSpecial: true,
        transport: {
          title: 'Flug 3 (alle 3): Brunei (BWN) → Kuala Lumpur (KUL) · Mi 03.02.',
          meta: 'Royal Brunei BI 871 (08:50→11:20) o. AirAsia AK 279 (16:30→18:55) (~270–435 € für 3P).',
          links: [
            { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('BWN', 'KUL', '2027-02-03', 3) },
            { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
          ]
        },
        dayPlan: [
          '<strong>04.–05.02.:</strong> Jalan Alor vor CNY, Petronas Twin Towers, KL Tower, Perdana Gardens.',
          '<strong>06.–07.02. (CNY!):</strong> Batu Caves (offen!), Thean Hou Tempel (Lampions!) & Pavilion Löwentänze.',
          '<strong>08.–13.02.:</strong> Tagesausflüge per Privat-Auto nach <strong>Malakka</strong> & <strong>Cameron Highlands / Genting</strong> + entspannte Pool- & Ramadan-Basar-Abende in KL!'
        ]
      },
      {
        id: 'sgn_end', num: 6, dates: 'So 14.02. – Mo 15.02.', ci: '2027-02-14', co: '2027-02-15', nights: 1,
        colorKey: 'saigon', city: 'Saigon Abschied (entspannt nach Tết!)', weather: '☀️ 32 °C · alles wieder offen',
        badge: '🛫 Heimflug Mo 15.02.', hotelKey: 'sgn_end', hotelOpts: MP_STAGE_OPTIONS.sgn_end, isTwoRooms: true,
        transport: {
          title: 'Flug 4 (alle 3): Kuala Lumpur (KUL) → Saigon (SGN) · So 14.02.',
          meta: '10+ tägliche Direktflüge (AirAsia / VNA / MH ~235–330 € für 3P!) · Jurek Mo 15.02. SGN→DAD ~23 €.',
          links: [
            { label: '🔎 Google Flights KUL→SGN ↗', url: buildFlightsUrl('KUL', 'SGN', '2027-02-14', 3) },
            { label: '↩️ Jurek SGN→DAD 15.02. ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        },
        dayPlan: ['Entspannter Direktflug aus KL, Abschieds-Dinner in Saigon, Mo 15.02. Heimflug Eltern & Jurek heim nach Da Nang.']
      }
    ];
  }

  // smart_penang, komfort_penang, langkawi_strand: 1 + 9 + 4 + 3 + 6 + 5 + 1 = 29N exakt!
  return [
    ...commonStart,
    {
      id: 'kl', num: 5, dates: 'Mi 03.02. – Di 09.02.', ci: '2027-02-03', co: '2027-02-09', nights: 6,
      colorKey: 'kl', city: 'Kuala Lumpur (6N · Jureks Wunsch + 🏮 CNY)', weather: '☀️ 33 °C / 23 °C',
      badge: '🏙️ 78 m² Suite + CNY', hotelKey: 'kl', hotelOpts: MP_STAGE_OPTIONS.kl, isKlSpecial: true,
      transport: {
        title: 'Flug 3 (alle 3): Brunei (BWN) → Kuala Lumpur (KUL) · Mi 03.02.',
        meta: 'Royal Brunei BI 871 (08:50→11:20) o. AirAsia AK 279 (16:30→18:55) (~270–435 € für 3P). Umgeht KL-Feiertag 01.02.!',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('BWN', 'KUL', '2027-02-03', 3) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' },
          { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
        ]
      },
      dayPlan: [
        '<strong>04.–05.02.:</strong> Jalan Alor vor CNY, Petronas Twin Towers, KL Tower & Wäsche waschen in der Oasia Suite!',
        '<strong>06.–07.02. (CNY!):</strong> Batu Caves (offen!), Thean Hou Tempel (Lampions!) & Löwentänze in Pavilion / Suria KLCC.',
        '<strong>Mo 08.02.:</strong> Optionaler Malakka-Tagesausflug oder entspannter Pool-Tag.'
      ]
    },
    isLangkawi
      ? {
        id: 'finale', num: 6, dates: 'Di 09.02. – So 14.02.', ci: '2027-02-09', co: '2027-02-14', nights: 5,
        colorKey: 'danang', city: 'Langkawi (5N · 32–34 °C Strand & klares Meer!)', weather: '☀️ 32–34 °C · Beste Trockenzeit! Spiegelglattes Meer (Tanjung Rhu)',
        badge: '🏖️ Reines Bade-Finale', hotelKey: 'finale', hotelOpts: MP_STAGE_OPTIONS.finale_langkawi,
        transport: {
          title: 'Flug 4 (alle 3): Kuala Lumpur (KUL) → Langkawi (LGK) · Di 09.02.',
          meta: 'AirAsia / Firefly / MH ca. 1h 05m (~105–195 € für 3P). Rückflug 14.02. meist via KUL/SIN.',
          links: [
            { label: '🔎 Google Flights KUL→LGK ↗', url: buildFlightsUrl('KUL', 'LGK', '2027-02-09', 3) },
            { label: '🔎 Google Flights LGK→SGN 14.02. ↗', url: buildFlightsUrl('LGK', 'SGN', '2027-02-14', 3) }
          ]
        },
        dayPlan: ['1× morgens <strong>SkyCab Seilbahn & SkyBridge</strong>, 1× Kilim Mangroven-Bootstour, sonst pure 32-°C-Sonne & klares Bade-Meer!']
      }
      : {
        id: 'finale', num: 6, dates: 'Di 09.02. – So 14.02.', ci: '2027-02-09', co: '2027-02-14', nights: 5,
        colorKey: 'kl', city: 'Penang / George Town (5N · Lichter & Feuerwerk!)', weather: '☀️ 31–32 °C · Trockenzeit-Sonne! (Meer trüb/Quallen → Pool nutzen!)',
        badge: '🎆 10.000 Lichter & Feuerwerk', hotelKey: 'finale', hotelOpts: MP_STAGE_OPTIONS.finale_penang, isTwoRooms: true,
        transport: {
          title: '🚆 KTMB ETS-Schnellzug + Fähre: KL Sentral → Penang (Di 09.02.)',
          meta: 'Ohne Grenze, ~4 Std. modern + 15 Min. malerische Fähre direkt nach George Town (~30–60 € für alle 3!).',
          links: [
            { label: '🚆 KTMB ETS buchen ↗', url: 'https://online.ktmb.com.my/' },
            { label: '✈️ Flug-Backup KUL→PEN ↗', url: buildFlightsUrl('KUL', 'PEN', '2027-02-09', 3) }
          ]
        },
        dayPlan: [
          '<strong>Di 09.02.:</strong> Zugfahrt (ETS EP9124, 09:35→13:40) + 15 Min. Fähre → Einchecken in George Town (Streetfood-Stände öffnen nach CNY wieder!).',
          '<strong>Mi–Fr (10.–12.02.):</strong> UNESCO-Altstadt, Penang Hill Standseilbahn & abends <strong>Kek Lok Si Tempel</strong> (2027er Lichter-Daten vor Ort prüfen!).',
          '<strong>Sa 13.02.:</strong> Hokkien-Neujahrsabend rund um die Clan Jetties <em>(Hinweis: seit Jahren aus Sicherheitsgründen kein offizielles Feuerwerk mehr!)</em>.'
        ]
      },
    {
      id: 'sgn_end', num: 7, dates: 'So 14.02. – Mo 15.02.', ci: '2027-02-14', co: '2027-02-15', nights: 1,
      colorKey: 'saigon', city: 'Saigon Abschied (entspannt nach Tết!)', weather: '☀️ 32 °C · alles wieder offen',
      badge: '🛫 Heimflug Mo 15.02.', hotelKey: 'sgn_end', hotelOpts: MP_STAGE_OPTIONS.sgn_end, isTwoRooms: true,
      transport: isLangkawi
        ? {
          title: 'Flug 5 (alle 3): Langkawi (LGK) → Saigon (SGN) · So 14.02.',
          meta: 'Meist 1 Umstieg (KUL/SIN) – früh starten! Jurek Mo 15.02. SGN→DAD ~23 €.',
          links: [
            { label: '🔎 Google Flights LGK→SGN ↗', url: buildFlightsUrl('LGK', 'SGN', '2027-02-14', 3) },
            { label: '↩️ Jurek SGN→DAD 15.02. ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        }
        : {
          title: 'Flug 4 (alle 3): Penang (PEN) → Saigon (SGN) · AK 1502 (So 14.02.)',
          meta: 'Täglich nonstop 12:05 → 13:00 (1h 55m, ~240–330 € für 3P inkl. Gepäck!) – spart ~250–345 € ggü. BI 383!',
          links: [
            { label: '🔎 Google Flights PEN→SGN ↗', url: buildFlightsUrl('PEN', 'SGN', '2027-02-14', 3) },
            { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
            { label: '↩️ Jurek SGN→DAD 15.02. ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        },
      dayPlan: ['Mittags schon in Saigon! Letztes Abschieds-Dinner, Mo 15.02. Heimflug Eltern & Jurek nach Da Nang.']
    }
  ];
}

function getStageHotelCost(ht, nights) {
  if (!ht) return { total: 0, parents: 0, jurek: 0 };
  if (ht.isSuite) {
    const total = scaleCost(ht.totalEur, ht.verifiedNights, nights);
    const parents = Math.round((total * 2) / 3);
    return { total, parents, jurek: total - parents };
  }
  const parents = scaleCost(ht.parentsEur || 0, ht.verifiedNights, nights);
  const jurek = scaleCost(ht.jurekEur || 0, ht.verifiedNights, nights);
  return { total: parents + jurek, parents, jurek };
}

function getUrgentItems(st) {
  const v = normalizeVariantId(st.variant);
  if (v === 'meta_v6') {
    return [
      { group: 'red', key: 'v6_ets', title: '1. SOFORT: KTMB ETS Platinum EP9124 (Di 09.02., 09:35→13:40)', note: 'Verkauf läuft seit 02.11.2026! (online.ktmb.com.my · Backup: Privat-Transfer/Flug)' },
      { group: 'red', key: 'v6_sin_bwn', title: '2. Flug SIN → BWN (So 31.01., BI 422 · 12:10→14:20)', note: 'Auch als Royal Brunei Multi-City (SIN→BWN→KUL) gegenrechnen!' },
      { group: 'red', key: 'v6_bwn_kul', title: '3. Flug BWN → KUL (Mi 03.02., BI 873 · 17:55→20:25)', note: 'Lässt euch einen entspannten Mittwochvormittag in Brunei' },
      { group: 'red', key: 'v6_pen_sgn', title: '4. Flug PEN → SGN (Sa 13.02., AK 1502 · 12:05→13:00)', note: 'Einziger täglicher Direktflug – 2N Puffer vor Heimflug 15.02.!' },
      { group: 'red', key: 'v6_dad_sin', title: '5. Flug DAD → SIN (Di 26.01., 3P) & SGN → DAD (Mo 18.01., 2P)', note: 'Inkl. Aufgabegepäck vergleichen + Jureks Zubringer DAD↔SGN (17.01. / 15.02.) prüfen!' },
      { group: 'red', key: 'v6_evisa', title: '6. 🚨 Jureks Vietnam-E-Visum klären (Tết 04.–10.02.!)', note: 'Falls Single-Entry: direkt am 26.01. nach Ausreise auf evisa.gov.vn beantragen!' },
      { group: 'red', key: 'v6_sg_ht', title: '7. Singapur-Hotel 26.–31.01. (5N, 2 Z.) – MIT Fenster!', note: 'Rest Bugis ausdrücklich mit Fenster buchen (o. Village Bugis 32 m²)' },
      { group: 'amber', key: 'v6_oasia', title: 'Oasia Suites KL (03.–09.02., 6N · 2-Bed Junior Suite)', note: '78 m², 2 Bäder, 2 geschlossene Schlafzimmer, Waschmaschine/Trockner!' },
      { group: 'amber', key: 'v6_pen_ht', title: 'Penang Royale Chulan (09.–13.02., 4N, 2 Z.)', note: 'Mit kostenloser Stornierung sichern – direkt an der Fähre!' },
      { group: 'amber', key: 'v6_sgn_end', title: 'Saigon Stadthotel mit Pool (13.–15.02., 2N) & Start (17.–18.01.)', note: '2 entspannte Abschlussnächte mit Pool & kostenloser Stornierung' },
      { group: 'amber', key: 'v6_dad_bwn', title: 'Da Nang (18.–26.01., 8N) & Brunei (31.01.–03.02., 3N)', note: 'Dolphin (Meliá-Pool ggf. vor Ort testen!) + Brunei Free-Cancel parken' },
      { group: 'amber', key: 'v6_wishes', title: 'Mutti & Papi nach ihrem persönlichen #1 Herzenswunsch fragen', note: 'Am 23.12. ist harter Planungsschluss für die Route!' },
      { group: 'amber', key: 'v6_hsa', title: 'SG HSA Medikamente (14 Tage vorab!) + Auslandskrankenversicherung', note: 'hsa.gov.sg checken · separate Jahrespolice für Eltern (nicht nur KK!)' },
      { group: 'amber', key: 'v6_cards', title: '4 Gratis-Einreisekarten im Kalender vormerken (72h vorher)', note: 'SGAC, MDAC, Brunei E-Arrival, VN Pre-Arrival + Viettel ASEAN15' }
    ];
  }
  if (v === 'ultra_budget_alt') {
    return [
      { group: 'red', key: 'u_sgn_dad', title: 'SGN → DAD (18.01., 2P)', note: 'Sun PhuQuoc 81 € (T3) / VNA' },
      { group: 'red', key: 'u_dad_sin', title: 'DAD → SIN (28.01., 3P)', note: 'Scoot 184 € Base sichern' },
      { group: 'red', key: 'u_ktmb', title: 'KTMB Grenzzug SIN→KL (01.02., 3P)', note: 'Feiertag KL – 08:30–13:45 jetzt buchen!' },
      { group: 'red', key: 'u_kul_bwn', title: 'KUL → BWN (Do 11.02., 3P)', note: 'AirAsia 216 € Base (Do-Trick!)' },
      { group: 'red', key: 'u_bi383', title: 'BWN → SGN BI 383 (So 14.02., 3P)', note: '586 € direkt – fliegt nur sonntags!' },
      { group: 'amber', key: 'u_hotels', title: 'Hotels mit kostenloser Stornierung parken', note: '⚠️ Brunei 11.–14.02. liegt im Ramadan!' },
      { group: 'amber', key: 'u_hsa', title: 'SG HSA Medikamente (14 Tage vorab!) + 3 Einreisekarten', note: 'hsa.gov.sg + SGAC / MDAC / E-Arrival' }
    ];
  }
  const isLg = v === 'langkawi_strand';
  const isSpar = v === 'spar_ramadanfrei';
  return [
    { group: 'red', key: 'u_sgn_dad', title: 'SGN → DAD (18.01., 2P)', note: 'Vietnam Airlines / Sun PhuQuoc (T3!)' },
    { group: 'red', key: 'u_dad_sin', title: 'DAD → SIN (27.01., 3P)', note: 'Scoot (~183 €) / VNA / SQ nonstop sichern' },
    { group: 'red', key: 'u_sin_bwn', title: 'SIN → BWN (31.01., 3P)', note: 'Royal Brunei BI 422 (12:10→14:20) / SQ' },
    { group: 'red', key: 'u_bwn_kul', title: 'BWN → KUL (03.02., 3P)', note: 'BI 871 (08:50!) o. AK 279 (16:30)' },
    {
      group: 'red',
      key: 'u_finale_tr',
      title: isSpar ? 'KUL → SGN (14.02., 3P)' : (isLg ? 'KUL → LGK (09.02.) & LGK → SGN (14.02.)' : 'KTMB ETS KL → Butterworth (09.02.) & AK 1502 PEN→SGN (14.02.)'),
      note: isSpar ? '10+ tägliche Direktflüge' : (isLg ? 'CNY-Rückreise-Woche früh buchen!' : 'Zug + tägl. Nonstop-Flug 12:05→13:00!')
    },
    { group: 'red', key: 'u_sg_ht', title: 'Singapur-Hotel (27.–31.01., 4N, 2 Z.)', note: 'Preise ziehen vor Januar an!' },
    ...(isSpar ? [] : [{
      group: 'red',
      key: 'u_fin_ht',
      title: isLg ? 'Langkawi-Resort (09.–14.02., 2 Z.)' : 'Penang-Hotel (09.–14.02., 2 Z.)',
      note: isLg ? 'Peak-Trockenzeit + CNY-Woche' : 'Sa 13.02. Chew Jetty Feuerwerk füllt Altstadt schnell!'
    }]),
    { group: 'amber', key: 'u_sgn_ht', title: 'Saigon 17.–18.01. & 14.–15.02.', note: 'Mit kostenloser Stornierung parken' },
    { group: 'amber', key: 'u_dad_ht', title: 'Da Nang 18.–27.01. (Eltern 1 Z.)', note: 'Free-Cancellation parken (Dolphin vs. Meliá)' },
    { group: 'amber', key: 'u_bwn_ht', title: 'Brunei 31.01.–03.02. (3N VOR Ramadan)', note: 'Ruhige Saison – nach den Flügen fixen' },
    { group: 'amber', key: 'u_kl_ht', title: isSpar ? 'Kuala Lumpur 03.–14.02. (11N)' : 'Kuala Lumpur 03.–09.02. (6N)', note: 'Kostenlose Stornierung nutzen' },
    { group: 'amber', key: 'u_hsa', title: 'SG HSA Medikamente & Arztliste (14 Tage vorab!)', note: 'hsa.gov.sg checken + Auslandskrankenversicherung' },
    { group: 'amber', key: 'u_cards', title: '3 Gratis-Einreisekarten (72h vorher) + Viettel ASEAN15', note: 'SGAC, MDAC, Brunei E-Arrival · SMS 191' }
  ];
}

function computeMpTotals(st) {
  const vId = normalizeVariantId(st.variant);
  const v = MP_VARIANTS[vId];
  const stages = getStages({ ...st, variant: vId });
  const hMap = sanitizeMpHotels(st.hotels, vId);

  let hotelsParents = 0;
  let hotelsJurek = 0;
  let parentsNights = 0;
  let jurekNights = 0;

  stages.forEach((sg) => {
    parentsNights += sg.nights;
    if (sg.id !== 'sgn_start' && sg.id !== 'danang') jurekNights += sg.nights;
    const selId = sg.id === 'finale' && vId === 'langkawi_strand'
      ? 'langkawi_resort'
      : (hMap[sg.hotelKey] || sg.hotelOpts[0]);
    const c = getStageHotelCost(MP_HOTELS[selId] || MP_HOTELS[sg.hotelOpts[0]], sg.nights);
    hotelsParents += c.parents;
    hotelsJurek += c.jurek;
  });

  const hotelsTotal = hotelsParents + hotelsJurek;
  const grandTotal = v.transportEur + hotelsTotal;
  const jurekGross = v.transportJurek + hotelsJurek;
  const offset = (st.offsetVisaRun ? 200 : 0) + (st.offsetRent ? 500 : 0);
  const jurekNet = Math.max(0, jurekGross - offset);

  const urgent = getUrgentItems({ ...st, variant: vId });
  const doneUrgent = urgent.filter((u) => Boolean(st.urgentChecked[u.key])).length;

  return {
    variant: v,
    parentsNights,
    jurekNights,
    transportTotal: v.transportEur,
    hotelsTotal,
    grandTotal,
    avgPerPerson: Math.round(grandTotal / 3),
    parentsTotal: v.transportParents + hotelsParents,
    jurekGross,
    jurekNet,
    offset,
    doneUrgent,
    totalUrgent: urgent.length
  };
}

function computeVariantDefaultTotal(variantId) {
  const v = MP_VARIANTS[variantId];
  return computeMpTotals({
    variant: variantId,
    offsetVisaRun: true,
    offsetRent: false,
    hotels: { ...v.defaultHotels },
    urgentChecked: {}
  }).grandTotal;
}

function renderVariantAndTotals() {
  const sw = document.getElementById('mp-variant-switcher');
  if (sw) {
    sw.innerHTML = Object.values(MP_VARIANTS).map((v) => {
      const defTotal = computeVariantDefaultTotal(v.id);
      const isActive = mpState.variant === v.id;
      return `
        <button type="button" class="preset-btn mp-variant-btn ${isActive ? 'active' : ''}" data-mp-variant="${v.id}">
          <strong>${v.label}</strong>
          <span class="preset-price">${formatEur(defTotal)} gesamt · ${v.badge}</span>
          <span class="preset-desc">${v.tagline}</span>
        </button>
      `;
    }).join('');
  }

  const pcBox = document.getElementById('mp-pros-cons-box');
  const activeV = MP_VARIANTS[normalizeVariantId(mpState.variant)];
  if (pcBox && activeV) {
    pcBox.innerHTML = `
      <div class="mp-pc-head">
        <strong>Ehrliche Bewertung: ${activeV.label}</strong>
      </div>
      <div class="mp-pc-grid">
        <div class="mp-pc-col mp-pc-pro">
          <div class="mp-pc-title">✅ Warum diese Variante stark ist</div>
          <ul>${activeV.pros.map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="mp-pc-col mp-pc-con">
          <div class="mp-pc-title">⚠️ Ehrliche Nachteile (warum (nicht) #1)</div>
          <ul>${activeV.cons.map((x) => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="mp-pc-verdict">🎯 <strong>Kurzfazit:</strong> ${activeV.verdict}</div>
    `;
  }

  const vrEl = document.getElementById('mp-offset-visarun');
  const reEl = document.getElementById('mp-offset-rent');
  if (vrEl) vrEl.checked = Boolean(mpState.offsetVisaRun);
  if (reEl) reEl.checked = Boolean(mpState.offsetRent);
  document.getElementById('mp-wrap-visarun')?.classList.toggle('active', Boolean(mpState.offsetVisaRun));
  document.getElementById('mp-wrap-rent')?.classList.toggle('active', Boolean(mpState.offsetRent));

  const t = computeMpTotals(mpState);
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('mp-sum-transport', formatEur(t.transportTotal));
  setText('mp-sum-legs', t.variant.legsText);
  setText('mp-sum-hotels', formatEur(t.hotelsTotal));
  setText('mp-sum-nights', `${t.parentsNights}N Eltern / ${t.jurekNights}N Jurek`);
  setText('mp-sum-total', formatEur(t.grandTotal));
  setText('mp-sum-avg', `ca. ${formatEur(t.avgPerPerson)} / Person`);
  setText('mp-sum-jurek-net', formatEur(t.jurekNet));
  setText('mp-sum-jurek-gross', t.offset > 0 ? `brutto ${formatEur(t.jurekGross)} (−${t.offset} €)` : `brutto ${formatEur(t.jurekGross)}`);
  setText('mp-sticky-total', `Vorab: ${formatEur(t.grandTotal)} (3 P.)`);
  setText('mp-sticky-progress', `${t.doneUrgent} von ${t.totalUrgent} erledigt`);
}

function renderStages() {
  const host = document.getElementById('mp-stages-container');
  if (!host) return;
  const openDrawers = new Set();
  host.querySelectorAll('details[data-mp-drawer][open]').forEach((d) => openDrawers.add(d.dataset.mpDrawer));

  const vId = normalizeVariantId(mpState.variant);
  const stages = getStages(mpState);
  const hMap = sanitizeMpHotels(mpState.hotels, vId);

  host.innerHTML = stages.map((st) => {
    const selId = st.id === 'finale' && vId === 'langkawi_strand'
      ? 'langkawi_resort'
      : (hMap[st.hotelKey] || st.hotelOpts[0]);
    const h = MP_HOTELS[selId] || MP_HOTELS[st.hotelOpts[0]];
    const c = getStageHotelCost(h, st.nights);

    const trHtml = st.transport ? `
      <div class="transport-leg-card ${st.transport.title.startsWith('🚆') ? 'is-train-leg' : ''}">
        <div class="transport-top">
          <span class="transport-title">${st.transport.title}</span>
        </div>
        <div class="transport-meta">${st.transport.meta}</div>
        <div class="booking-links-row" style="margin-top:8px;">
          ${st.transport.links.map((l, idx) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn-utility ${idx === 0 ? 'btn-book-primary' : 'booking-link-btn'}">${l.label}</a>`).join('')}
        </div>
      </div>
    ` : '';

    const mediaInner = h.image
      ? `<img src="${h.image}" alt="${h.name}" class="hotel-photo" decoding="async" />`
      : `<div class="hotel-photo-placeholder"><span class="ph-icon">${h.icon || '🏨'}</span><span class="ph-name">${h.name}</span><span class="ph-note">${h.roomSize}</span></div>`;

    let actionBtns = '';
    if (h.searchCity) {
      const sUrl = `https://www.booking.com/searchresults.de.html?ss=${encodeURIComponent(h.searchCity)}&checkin=${st.ci}&checkout=${st.co}&group_adults=3&no_rooms=2&nflt=pool%3D1%3Breview_score%3D80`;
      actionBtns = `<a href="${sUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Geprüfte Pool-Hotels (3P / 2 Z.) auf Booking ↗</a>`;
    } else if (h.customUrl) {
      actionBtns = `<a href="${h.customUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Geprüfte Resorts auf Booking öffnen ↗</a>`;
    } else if (h.isSplitRadisson) {
      actionBtns = `
        <div class="zudritt-dual-actions">
          <a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 2, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Eltern Radisson (Booking 2P) ↗</a>
          <a href="${buildAgodaUrl(h.soloAgodaUrl, st.ci, st.nights, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-wide">🛏️ Jurek Badi’ah (Agoda 1P) ↗</a>
        </div>
      `;
    } else if (h.isSplitSolo) {
      actionBtns = `
        <div class="zudritt-dual-actions">
          <a href="${buildAgodaUrl(h.agodaUrl, st.ci, st.nights, 2)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Eltern Rizqun (Agoda 2P) ↗</a>
          <a href="${buildAgodaUrl(h.soloAgodaUrl, st.ci, st.nights, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-wide">🛏️ Jurek Badi’ah (Agoda 1P) ↗</a>
        </div>
      `;
    } else if (h.isSuite) {
      actionBtns = `<a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 3, 2)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Suite / Apt (3P / 2 Z.) auf Booking ↗</a>`;
    } else if (st.isTwoRooms || st.id === 'brunei' || st.isKlSpecial) {
      actionBtns = `
        <div class="zudritt-dual-actions">
          <a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 2, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Eltern-Zimmer (2P) ↗</a>
          <a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 1, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-wide">🛏️ Jurek-Zimmer (1P) ↗</a>
        </div>
      `;
    } else {
      actionBtns = `<a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 2, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Auf Booking.com (2P) öffnen ↗</a>`;
    }

    const swapHtml = st.hotelOpts.length > 1 ? `
      <div class="hotel-swap-wrap" style="margin-top:10px;">
        <div class="hotel-swap-label">Hotel per 1 Klick wechseln (${st.nights}N):</div>
        <div class="hotel-swap-pills">
          ${st.hotelOpts.map((optId) => {
            const o = MP_HOTELS[optId];
            const oc = getStageHotelCost(o, st.nights);
            return `<button type="button" class="swap-pill ${optId === selId ? 'active' : ''}" data-mp-swap-key="${st.hotelKey}" data-mp-swap-id="${optId}">${o.name.split(' (')[0]} <small>(${formatEur(oc.total)})</small></button>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    const drId = `mp_plan_${st.id}`;
    return `
      ${trHtml}
      <article class="itinerary-stop-card border-${st.colorKey}">
        <div class="stop-card-media hotel-photo-wrap">
          ${mediaInner}
          <span class="hotel-photo-badge">${h.stars} · Etappe ${st.num}</span>
          <span class="hotel-photo-rating">${h.roomSize}</span>
        </div>
        <div class="stop-card-body">
          <div class="stop-header-row">
            <span class="priority-badge badge-teal">${st.badge}</span>
            <span class="zudritt-deal-tag">${h.tag}</span>
            <span class="nights-badge">${st.nights === 1 ? '1 Nacht' : `${st.nights} Nächte`}</span>
          </div>
          <h3>${st.city}</h3>
          <div class="stop-dates-line">📅 <strong>${st.dates}</strong> · ${st.weather}</div>

          <div class="selected-hotel-box">
            <div class="selected-hotel-top">
              <strong>🏨 ${h.name}</strong>
              <span class="selected-hotel-cost">${formatEur(c.total)}</span>
            </div>
            <div class="hotel-address-box"><div>${h.note}</div></div>
          </div>

          <div style="margin-top:10px;">${actionBtns}</div>
          ${swapHtml}

          <details class="more-options-drawer" data-mp-drawer="${drId}" ${openDrawers.has(drId) ? 'open' : ''}>
            <summary>🧭 Reiseführer-Tagesprogramm öffnen (${st.nights}N)</summary>
            <ul class="mp-dayplan-list">
              ${st.dayPlan.map((d) => `<li>${d}</li>`).join('')}
            </ul>
          </details>
        </div>
      </article>
    `;
  }).join('');
}

function renderUrgentChecklist() {
  const host = document.getElementById('mp-urgent-list');
  if (!host) return;
  const items = getUrgentItems(mpState);
  const red = items.filter((i) => i.group === 'red');
  const amber = items.filter((i) => i.group === 'amber');

  const renderGroup = (cls, title, list) => `
    <div class="audit-card ${cls}">
      <h3>${title}</h3>
      <div class="mp-urgent-items">
        ${list.map((it) => {
          const chk = Boolean(mpState.urgentChecked[it.key]);
          return `
            <label class="mp-urgent-item ${chk ? 'is-done' : ''}">
              <input type="checkbox" data-mp-urgent="${it.key}" ${chk ? 'checked' : ''} />
              <span><strong>${it.title}</strong><small>${it.note}</small></span>
            </label>
          `;
        }).join('')}
      </div>
    </div>
  `;

  host.innerHTML =
    renderGroup('audit-sev-red', '🔴 SOFORT diese Woche fest buchen (Preis-/Ausverkaufs-Risiko!)', red) +
    renderGroup('audit-sev-amber', '🟡 Mit kostenloser Stornierung parken & Vorab-Checks', amber);
}

function buildMasterWhatsAppText() {
  const t = computeMpTotals(mpState);
  const stages = getStages(mpState);
  const lines = stages.map((sg) => `• ${sg.dates} (${sg.nights}N): ${sg.city}`);
  return [
    'Hallo Mutti & Papi! 🏆✈️🌴',
    `Hier ist meine gewählte Variante (${t.variant.label}):`,
    '',
    ...lines,
    '',
    `Richtwert Flüge + Zug + Hotels (alle 3 zusammen): ${formatEur(t.grandTotal)} (Eltern ${formatEur(t.parentsTotal)} · Jurek ${formatEur(t.jurekGross)})`,
    'Sagt kurz Bescheid, dann buche ich diese Woche alles fest! ❤️'
  ].join('\n');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function renderAllMp() {
  renderVariantAndTotals();
  renderStages();
  renderUrgentChecklist();
}

function setupMpListeners() {
  document.addEventListener('click', (e) => {
    const vBtn = e.target.closest('[data-mp-variant]');
    if (vBtn) {
      const nextId = normalizeVariantId(vBtn.dataset.mpVariant);
      mpState.variant = nextId;
      mpState.hotels = { ...MP_VARIANTS[nextId].defaultHotels };
      saveMpState();
      renderAllMp();
      showToast(`Variante gewählt: ${MP_VARIANTS[nextId].label.replace(/^[^\s]+\s/, '')}`);
      return;
    }

    const sw = e.target.closest('[data-mp-swap-key]');
    if (sw) {
      const k = sw.dataset.mpSwapKey;
      const id = sw.dataset.mpSwapId;
      if (MP_HOTELS[id]) {
        mpState.hotels[k] = id;
        saveMpState();
        renderAllMp();
        showToast(`Hotel gewechselt: ${MP_HOTELS[id].name.split(' (')[0]}`);
      }
    }
  });

  document.addEventListener('change', (e) => {
    const cb = e.target.closest('[data-mp-urgent]');
    if (cb) {
      const k = cb.dataset.mpUrgent;
      if (cb.checked) mpState.urgentChecked[k] = true;
      else delete mpState.urgentChecked[k];
      saveMpState();
      renderUrgentChecklist();
      renderVariantAndTotals();
    }
  });

  const vr = document.getElementById('mp-offset-visarun');
  if (vr) vr.addEventListener('change', (e) => {
    mpState.offsetVisaRun = Boolean(e.target.checked);
    saveMpState();
    renderVariantAndTotals();
  });

  const re = document.getElementById('mp-offset-rent');
  if (re) re.addEventListener('change', (e) => {
    mpState.offsetRent = Boolean(e.target.checked);
    saveMpState();
    renderVariantAndTotals();
  });

  const wa = document.getElementById('mp-wa-btn');
  if (wa) wa.addEventListener('click', () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(buildMasterWhatsAppText())}`, '_blank', 'noopener');
  });

  const pr = document.getElementById('mp-print-btn');
  if (pr) pr.addEventListener('click', () => window.print());

  const rst = document.getElementById('mp-reset-btn');
  if (rst) rst.addEventListener('click', () => {
    if (typeof window.confirm === 'function' && !window.confirm('Alle Häkchen und Hotel-Auswahlen zurücksetzen?')) return;
    mpState = {
      ...MP_DEFAULT_STATE,
      hotels: { ...MP_VARIANTS.meta_v6.defaultHotels },
      urgentChecked: {}
    };
    saveMpState();
    renderAllMp();
    showToast('Zurückgesetzt auf Variante 6 (ChatGPT-6.3-Favorit)!');
  });
}

function initMpTheme() {
  const btn = document.getElementById('theme-toggle-btn');
  const apply = (mode) => {
    const dark = mode !== 'light';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    if (btn) {
      btn.textContent = dark ? '☀️ Hell' : '🌙 Dark';
      btn.setAttribute('aria-pressed', String(dark));
    }
  };
  let stored = null;
  try { stored = localStorage.getItem(MP_THEME_KEY); } catch (e) { stored = null; }
  apply(stored === 'light' ? 'light' : 'dark');
  if (btn) btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(MP_THEME_KEY, next); } catch (e) { /* ignore */ }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMpTheme();
  renderAllMp();
  setupMpListeners();
});
