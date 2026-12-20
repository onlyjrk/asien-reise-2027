/* Zu dritt durch Asien 2027 – Live-Best-Deals & Buchungs-Konsole (Stand 20.12.2026)
 * Speichert ausschließlich lokal in localStorage – keine externen Anfragen.
 */
const ZD_STORAGE_KEY = 'asien_reise_2027_zudritt_v1';
const ZD_THEME_KEY = 'asien_reise_2027_theme_jurek';

const ZD_HOTELS = {
  // 1. Saigon Start (Eltern 2P/1Z, Basis 1N 17.–18.01.)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    rating: '4,2 / 5',
    verifiedNights: 1,
    parentsEur: 74,
    jurekEur: 0,
    image: 'assets/hotels/ibis_saigon.jpg',
    address: '2 Hong Ha St, Tan Binh, Saigon',
    highlight: '5 Min. zum Terminal · Rooftop-Pool · flexibel ~87 €',
    meals: 'Frühstück optional (~110 € flex + Frühstück)',
    dealTag: 'Live geprüft · ~2,06 Mio. VND',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-saigon-airport_2/hotel/ho-chi-minh-city-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Saigon+Airport+2+Hong+Ha'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    stars: '5★ IHG',
    rating: '4,5 / 5',
    verifiedNights: 1,
    parentsEur: 133,
    jurekEur: 0,
    image: null,
    placeholderIcon: '🏊',
    placeholderNote: '50m-Pool · ca. 5 Min. per Auto/Shuttle zum Terminal SGN',
    address: '18E Cong Hoa St, Tan Binh, Saigon',
    highlight: 'Große Zimmer (28 m²) & 50m-Pool · Steuern inkl.',
    meals: 'Frühstück optional',
    dealTag: 'Live geprüft · ~3,71 Mio. VND',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/holiday-inn-hotel-and-suites-saigon-airport/hotel/ho-chi-minh-city-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Suites+Saigon+Airport+18E+Cong+Hoa'
  },

  // 2. Da Nang (Eltern 2P/1Z, Basis 9N 18.–27.01., Jurek wohnt vor Ort = 0 €)
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel and Apartment',
    stars: '4★',
    rating: '9,2 / 10',
    verifiedNights: 9,
    parentsEur: 319,
    jurekEur: 0,
    image: null,
    placeholderIcon: '🐬',
    placeholderNote: 'Top-Wertung 9,2/10 · 40 m² Studio · Rooftop-Pool & Sauna',
    address: 'Nahe My Khe Beach, Da Nang',
    highlight: '40 m² Deluxe-Studio mit Küche · Rooftop-Pool · flexibel 352 €',
    meals: 'Gutes Frühstück inkl. + kostenlose Stornierung',
    dealTag: '🔥 Preis-Leistungs-Knaller (35 €/N)',
    bookingUrl: 'https://www.booking.com/hotel/vn/dolphin-and-apartment.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dolphin+Hotel+and+Apartment+Da+Nang'
  },
  zen_lotus: {
    id: 'zen_lotus',
    name: 'Zen Lotus Hotel & Apartment',
    stars: '4★',
    rating: '8,7 / 10',
    verifiedNights: 9,
    parentsEur: 330,
    jurekEur: 0,
    image: null,
    placeholderIcon: '🌿',
    placeholderNote: '150 m zum My Khe Beach · Rooftop-Pool · Spa & Sauna',
    address: 'An Thuong Central, 150 m My Khe Beach, Da Nang',
    highlight: 'Balkon-Zimmer ~349 € · 150 m zum Strand · Rooftop-Pool',
    meals: '„Außergewöhnliches Frühstück“ & Storno inkl.',
    dealTag: '⭐ Empfehlung Preis-Leistung (37 €/N)',
    bookingUrl: 'https://www.booking.com/hotel/vn/zen-lotus-amp-apartment-ngu-hanh-son.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zen+Lotus+Hotel+Apartment+An+Thuong+Da+Nang'
  },
  wink_riverside: {
    id: 'wink_riverside',
    name: 'Wink Danang Riverside (by Hyatt)',
    stars: '5★ Hyatt',
    rating: '8,7 / 10',
    verifiedNights: 9,
    parentsEur: 500,
    jurekEur: 0,
    image: null,
    placeholderIcon: '🌆',
    placeholderNote: 'Direkt am Han River · Rooftop-Pool & Bar · 24h-Stay',
    address: 'Han Riverfront, Zentrum Da Nang',
    highlight: 'Hochhaus direkt am Fluss · flexibel 530 € · River View 531 €',
    meals: '„Fabelhaftes Frühstücksbuffet“ inkl.',
    dealTag: '5★ Hyatt-Deal inkl. Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/vn/wink-danang-riverside.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wink+Danang+Riverside+Da+Nang'
  },
  sala_danang: {
    id: 'sala_danang',
    name: 'Sala Danang Beach Hotel',
    stars: '4★+',
    rating: '4,5 / 5',
    verifiedNights: 9,
    parentsEur: 560,
    jurekEur: 0,
    image: 'assets/hotels/sala.jpg',
    address: '36 Lam Hoanh St, Phuoc My, Da Nang',
    highlight: '25. Stock Rooftop-Pool (unbeheizt, Jan frisch) · 1 Min. zum Strand (Partner-Deal)',
    meals: 'Frühstück inkl. + Storno bis 04.01.2027',
    dealTag: 'Partner-Deal · ~15,58 Mio. VND',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/sala-danang-beach-hotel/hotel/da-nang-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sala+Danang+Beach+Hotel+36+Lam+Hoanh+Da+Nang'
  },
  wyndham_golden_bay: {
    id: 'wyndham_golden_bay',
    name: 'Wyndham Danang Golden Bay',
    stars: '5★',
    rating: '8,6 / 10',
    verifiedNights: 9,
    parentsEur: 599,
    jurekEur: 0,
    image: null,
    placeholderIcon: '✨',
    placeholderNote: '29. Stock 24k-Gold-Infinity-Pool · 37 m² Balkon · Beach-Shuttle',
    address: 'Han River Bay, Da Nang',
    highlight: 'Legendärer Gold-Pool im 29. Stock (unbeheizt, Jan frisch) · flexibel 665 €',
    meals: 'Frühstück + Afternoon Tea inkl.',
    dealTag: '5★ Hochhaus-Highlight',
    bookingUrl: 'https://www.booking.com/hotel/vn/wyndham-danang-golden-bay1.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wyndham+Danang+Golden+Bay'
  },
  melia_danang: {
    id: 'melia_danang',
    name: 'Meliá Vinpearl Danang Riverfront',
    stars: '5★',
    rating: '4,9 / 5',
    verifiedNights: 9,
    parentsEur: 732,
    jurekEur: 0,
    image: 'assets/hotels/melia.jpg',
    address: '341 Tran Hung Dao St, Han River, Da Nang',
    highlight: '36 Etagen · beheizter Indoor-Pool (super im Januar!)',
    meals: 'Frühstück inkl. (20,34 Mio. VND; ohne Fr. ~643 €)',
    dealTag: '🔥 Einziger beheizter Indoor-Pool (Jan!)',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/vinpearl-condotel-riverfront-da-nang/hotel/da-nang-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Melia+Vinpearl+Danang+Riverfront+341+Tran+Hung+Dao'
  },

  // 3. Singapur (2 getrennte Zimmer, Basis 5N 27.01.–01.02.)
  rest_bugis: {
    id: 'rest_bugis',
    name: 'Rest Bugis Hotel',
    stars: '4★',
    rating: '8,1 / 10',
    verifiedNights: 5,
    parentsEur: 542,
    jurekEur: 542,
    image: null,
    placeholderIcon: '🦁',
    placeholderNote: 'Bugis / Kampong Glam · Pool · nahe MRT · 2 getrennte Zimmer',
    address: 'Kampong Glam / Bugis, Singapur',
    highlight: '⚠️ Unbedingt Zimmer MIT Fenster wählen (Basis teils fensterlos!) · spart ~470 € ggü. Mercure',
    meals: 'Ohne Frühstück (optional zubuchbar)',
    dealTag: '⭐ Top Preis-Leistung Bugis',
    bookingUrl: 'https://www.booking.com/hotel/sg/santa-grand-bugis.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rest+Bugis+Hotel+Singapore'
  },
  aqueen_lavender: {
    id: 'aqueen_lavender',
    name: 'Aqueen Prestige Hotel Lavender',
    stars: '4★',
    rating: '8,3 / 10',
    verifiedNights: 5,
    parentsEur: 521,
    jurekEur: 541,
    image: null,
    placeholderIcon: '🏊',
    placeholderNote: 'Lavender / Jalan Besar · Rooftop-Pool · nahe MRT',
    address: 'Lavender / Jalan Besar, Singapur',
    highlight: 'Eltern-Zimmer mit Fenster 521 € · flexibel 2 Z. 1.263 €',
    meals: 'Ohne Frühstück (Frühstück + Flex optional)',
    dealTag: 'Günstigstes 4★-Rooftop-Pool-Hotel',
    bookingUrl: 'https://www.booking.com/hotel/sg/aqueen-prestige-lavender.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aqueen+Prestige+Hotel+Lavender+Singapore'
  },
  nostalgia_sg: {
    id: 'nostalgia_sg',
    name: 'Nostalgia Hotel',
    stars: '4★',
    rating: '8,3 / 10',
    verifiedNights: 5,
    parentsEur: 524,
    jurekEur: 524,
    image: null,
    placeholderIcon: '🌴',
    placeholderNote: 'Tiong Bahru · Pool · charmantes Boutique-4★',
    address: '77 Tiong Bahru Rd, Singapur',
    highlight: 'Nur 524 € pro Zimmer inkl. Steuern (2 Z. = 1.048 €)',
    meals: 'Ohne Frühstück',
    dealTag: '🔥 Günstigster Gesamtpreis SG',
    bookingUrl: 'https://www.booking.com/hotel/sg/nostalgia.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nostalgia+Hotel+Tiong+Bahru+Singapore'
  },
  v_bencoolen: {
    id: 'v_bencoolen',
    name: 'V Hotel Bencoolen',
    stars: '4★',
    rating: '8,3 / 10',
    verifiedNights: 5,
    parentsEur: 572,
    jurekEur: 572,
    image: null,
    placeholderIcon: '🚇',
    placeholderNote: 'Lage 9,5/10 direkt an der MRT · Pool · 1 km Zentrum',
    address: '48 Bencoolen St, Singapur',
    highlight: 'Top-Lage (9,5!) direkt an der U-Bahn · flexibel 683 €/Z.',
    meals: 'Ohne Frühstück (mit Buffet + Flex 801 €/Z.)',
    dealTag: 'Beste MRT-Lage (9,5/10)',
    bookingUrl: 'https://www.booking.com/hotel/sg/v-bencoolen.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=V+Hotel+Bencoolen+Singapore'
  },
  ibis_albert: {
    id: 'ibis_albert',
    name: 'ibis Styles Singapore Albert',
    stars: '3★+',
    rating: '4,0 / 5',
    verifiedNights: 5,
    parentsEur: 673,
    jurekEur: 673,
    image: 'assets/hotels/ibis_albert.jpg',
    address: '175 Albert Street, Bugis/Rochor, Singapur',
    highlight: '2 Min. Rochor MRT · Außenpool (4. Stock) · ~18,7 Mio. VND/Z.',
    meals: 'Frühstück buchbar',
    dealTag: 'Live geprüft · ~18,72 Mio. VND/Z.',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-styles-singapore-albert.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-styles-singapore-albert/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Styles+Singapore+Albert+175+Albert+Street'
  },
  mercure_bugis: {
    id: 'mercure_bugis',
    name: 'Mercure Singapore Bugis',
    stars: '4★ Komfort',
    rating: '4,2 / 5',
    verifiedNights: 5,
    parentsEur: 777,
    jurekEur: 777,
    image: 'assets/hotels/mercure_bugis.jpg',
    address: '122 Middle Road, Bugis, Singapur',
    highlight: '7. Stock Infinity-Pool · direkt am Albert Hawker',
    meals: 'Frühstück optional (~21,6 Mio. VND/Z. ohne Fr.)',
    dealTag: 'Komfort-Klassiker · ~21,60 Mio. VND/Z.',
    bookingUrl: 'https://www.booking.com/hotel/sg/mercure-singapore-bugis.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/mercure-singapore-bugis/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercure+Singapore+Bugis+122+Middle+Road'
  },

  // 4. Kuala Lumpur (Basis 9N 01.–10.02., skaliert auf 10N bei Do-11.02.-Trick!)
  vortex_klcc: {
    id: 'vortex_klcc',
    name: 'Vortex KLCC Heart of KL (3-Bed / 2-Bad)',
    stars: '4★ Suite',
    rating: '8,1 / 10',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 409,
    image: null,
    placeholderIcon: '🏙️',
    placeholderNote: '69 m² · 3 Schlafzimmer & 2 Bäder · Pool · 100 m KLCC',
    address: '12 Jalan Sultan Ismail, KLCC, Kuala Lumpur',
    highlight: '⚠️ Nur für Preis-Füchse: private Hosts (WhatsApp-Check-in, teils 200–300 MYR Kaution & volle Aufzüge zu CNY)',
    meals: 'Küche inkl. (Top-Cafés & Streetfood nebenan)',
    dealTag: '⚠️ Privat-Condo: Barkaution & Aufzug!',
    bookingUrl: 'https://www.booking.com/hotel/my/vortex-by-apartx.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vortex+KLCC+Suites+Kuala+Lumpur'
  },
  summer_suites_klcc: {
    id: 'summer_suites_klcc',
    name: 'Summer Suites KLCC (2-Bed Apartment)',
    stars: '4★ Suite',
    rating: '8,2 / 10',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 469,
    image: null,
    placeholderIcon: '🌆',
    placeholderNote: '65 m² · 2 Schlafzimmer (2 Queen-Betten) · Pool · KLCC',
    address: 'Jalan Cendana, KLCC, Kuala Lumpur',
    highlight: '2 separate Schlafzimmer, 1 Bad, Küche & Pool · 600 m Zentrum',
    meals: 'Küche inkl.',
    dealTag: 'Kostenlose Stornierung inkl.',
    bookingUrl: 'https://www.booking.com/hotel/my/summer-suites-klcc-by-apartx.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Summer+Suites+KLCC+Kuala+Lumpur'
  },
  ibis_klcc_2z: {
    id: 'ibis_klcc_2z',
    name: 'ibis Kuala Lumpur City Centre (2 Zimmer)',
    stars: '4★ Hotel',
    rating: '8,1 / 10',
    isSuite: false,
    verifiedNights: 9,
    parentsEur: 441,
    jurekEur: 440,
    image: null,
    placeholderIcon: '🏨',
    placeholderNote: '2 komplett separate Hotelzimmer · Rooftop-Infinity-Pool',
    address: '32 Jalan Yap Kwan Seng, KLCC, Kuala Lumpur',
    highlight: 'Echtes Hotel mit 2 getrennten Zimmern · flexibel 1.074 € (2 Z.)',
    meals: 'Frühstück optional (~8 €/N)',
    dealTag: 'Günstigste 2 Hotelzimmer KLCC',
    bookingUrl: 'https://www.booking.com/hotel/my/ibis-kuala-lumpur-city-centre.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Kuala+Lumpur+City+Centre'
  },
  sleeping_lion_2z: {
    id: 'sleeping_lion_2z',
    name: 'Sleeping Lion Suites (2 Zimmer)',
    stars: '4★ Hotel',
    rating: '4,2 / 5',
    isSuite: false,
    verifiedNights: 9,
    parentsEur: 474,
    jurekEur: 474,
    image: 'assets/hotels/sleeping_lion.jpg',
    address: '5 Jalan Walter Granier, Bukit Bintang, KL',
    highlight: '37. Stock Infinity-Pool · 5 Min. Jalan Alor · Hinweis: 900+ Zimmer (teils volle Aufzüge & kompakte Bäder)',
    meals: 'Ohne Frühstück (Cafés direkt vor der Tür)',
    dealTag: 'Live geprüft · ~13,18 Mio. VND/Z.',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/sleeping-lion-suites-bukit-bintang-h46950615/hotel/kuala-lumpur-my.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sleeping+Lion+Suites+5+Jalan+Walter+Granier+Kuala+Lumpur'
  },
  oasia_suites_klcc: {
    id: 'oasia_suites_klcc',
    name: 'Oasia Suites KLCC (2-Bed Junior Suite)',
    stars: '4★ Suite',
    rating: '8,2 / 10',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 921,
    image: null,
    placeholderIcon: '🌿',
    placeholderNote: '78 m² · 2 Schlafzimmer · Rooftop-Pool · Waschmaschine',
    address: '10 Lorong P Ramlee, KLCC, Kuala Lumpur',
    highlight: 'Hotel-Service + 2 getrennte Schlafzimmer · 300 m Zentrum',
    meals: 'Küche inkl. (Frühstück ~11 € optional)',
    dealTag: 'Hotel-Suite · Kostenlose Stornierung',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Oasia+Suites+Kuala+Lumpur'
  },
  platinum_klcc: {
    id: 'platinum_klcc',
    name: 'The Platinum KLCC (2-Bed Suite)',
    stars: '5★ Suite',
    rating: '8,6 / 10',
    isSuite: true,
    verifiedNights: 9,
    totalEur: 1014,
    image: null,
    placeholderIcon: '💎',
    placeholderNote: '100 m² 5★ · 2 Schlafzimmer · Rooftop-Infinity-Pool',
    address: '1020 Jalan Sultan Ismail, KLCC, Kuala Lumpur',
    highlight: 'Riesige 100 m² 5★-Suite mit Rooftop-Pool & City View',
    meals: 'Küche inkl.',
    dealTag: '5★ Komfort · Kostenlose Stornierung',
    bookingUrl: 'https://www.booking.com/hotel/my/platinum-suites-klcc-by-dream-suites.de.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Platinum+KLCC+Kuala+Lumpur'
  },

  // 5. Brunei (Basis 4N 10.–14.02., skaliert auf 3N 11.–14.02. bei Do-11.02.-Trick!)
  rizqun_agoda: {
    id: 'rizqun_agoda',
    name: 'The Rizqun International Hotel',
    stars: '4★+',
    rating: '4,3 / 5',
    isAgoda: true,
    verifiedNights: 4,
    totalEur: 535,
    image: null,
    placeholderIcon: '🏬',
    placeholderNote: 'Direkt an The Mall (Gadong) · Pool & Nachtmarkt vor der Tür',
    address: 'Abdul Razak Complex, Gadong, Bandar Seri Begawan',
    highlight: 'Agoda −47 % Insider-Deal (ca. 3,38 Mio. VND/N + Steuern)',
    meals: 'Frühstück & kostenlose Stornierung bis 09.02. inkl.!',
    dealTag: '🔥 −47 % Agoda Deal (Eltern)',
    agodaUrl: 'https://www.agoda.com/de-de/the-rizqun-international-hotel/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rizqun+International+Hotel+Gadong+Brunei'
  },
  radisson_booking: {
    id: 'radisson_booking',
    name: 'Radisson Hotel Brunei Darussalam',
    stars: '4★+',
    rating: '4,4 / 5',
    isAgoda: false,
    verifiedNights: 4,
    totalEur: 486,
    image: 'assets/hotels/radisson_brunei.jpg',
    address: 'Jalan Tasek, Bandar Seri Begawan',
    highlight: 'Zentrum · Pool & 5 Min. zur goldenen Moschee (~13,52 Mio. VND 4N)',
    meals: 'Ohne Frühstück (mit Fr. + Flex ca. 684 € / 4N)',
    dealTag: 'Live geprüft auf Booking.com',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/radisson-hotel-brunei/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Radisson+Hotel+Brunei+Darussalam+Jalan+Tasek'
  },
  badiah_agoda: {
    id: 'badiah_agoda',
    name: "Badi'ah Hotel",
    stars: '3★ Budget',
    rating: '4,1 / 5',
    isAgoda: true,
    verifiedNights: 4,
    totalEur: 175,
    image: null,
    placeholderIcon: '🕌',
    placeholderNote: 'Außenpool & Zentrumsnähe · unschlagbar günstig in Brunei',
    address: 'Mile 1 1/4, Jalan Tutong, Bandar Seri Begawan',
    highlight: 'Jurek Solo-Deal (~1,10 Mio. VND/N + Steuern) · Außenpool',
    meals: 'Frühstück inkl. (nicht stornierb. Deal)',
    dealTag: '🔥 Top Solo-Preis Brunei',
    agodaUrl: 'https://www.agoda.com/de-de/badiah-hotel/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Badiah+Hotel+Bandar+Seri+Begawan+Brunei'
  },
  radisson_agoda: {
    id: 'radisson_agoda',
    name: 'Radisson Hotel Brunei Darussalam',
    stars: '4★+ Komfort',
    rating: '4,4 / 5',
    isAgoda: true,
    verifiedNights: 4,
    totalEur: 491,
    image: 'assets/hotels/radisson_brunei.jpg',
    address: 'Jalan Tasek, Bandar Seri Begawan',
    highlight: 'Selbes Hotel wie die Eltern · Pool & Top-Lage',
    meals: 'Ohne Frühstück (mit Fr. + Flex höher)',
    dealTag: 'Live geprüft auf Agoda',
    agodaUrl: 'https://www.agoda.com/de-de/radisson-hotel-brunei/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Radisson+Hotel+Brunei+Darussalam+Jalan+Tasek'
  },

  // 6. Saigon Ende (2 getrennte Zimmer, Basis 1N 14.–15.02.)
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport (2 Zimmer)',
    stars: '4★',
    rating: '4,2 / 5',
    verifiedNights: 1,
    parentsEur: 68,
    jurekEur: 67,
    image: 'assets/hotels/ibis_saigon.jpg',
    address: '2 Hong Ha St, Tan Binh, Saigon',
    highlight: 'Nach BI 383 (Ankunft 19:45) in 5 Min. im Bett · flexibel ~159 € (2 Z.)',
    meals: 'Ohne Frühstück (mit Fr. ~169 € für beide Z.)',
    dealTag: 'Live geprüft · ~1,88 Mio. VND/Z.',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-saigon-airport_2/hotel/ho-chi-minh-city-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Saigon+Airport+2+Hong+Ha'
  }
};

const ZD_STAGE_OPTIONS = {
  sgn_start: ['ibis_saigon', 'holiday_inn_sgn'],
  danang: ['dolphin_danang', 'zen_lotus', 'wink_riverside', 'sala_danang', 'wyndham_golden_bay', 'melia_danang'],
  singapur: ['rest_bugis', 'aqueen_lavender', 'nostalgia_sg', 'v_bencoolen', 'ibis_albert', 'mercure_bugis'],
  kl: ['vortex_klcc', 'summer_suites_klcc', 'ibis_klcc_2z', 'sleeping_lion_2z', 'oasia_suites_klcc', 'platinum_klcc'],
  brunei_parents: ['rizqun_agoda', 'radisson_booking'],
  brunei_jurek: ['badiah_agoda', 'radisson_agoda'],
  sgn_end: ['ibis_saigon_end']
};

const ZD_PRESETS = {
  smart_deal: {
    label: '🔥 Smart Best-Deal (Empfehlung)',
    desc: 'Zen Lotus Da Nang, Rest Bugis SG (Fenster!), Oasia 2-Bed Hotel-Suite KL, Rizqun + Badi’ah BN & Do-11.02.-Trick!',
    hotels: {
      sgn_start: 'ibis_saigon',
      danang: 'zen_lotus',
      singapur: 'rest_bugis',
      kl: 'oasia_suites_klcc',
      brunei_parents: 'rizqun_agoda',
      brunei_jurek: 'badiah_agoda',
      sgn_end: 'ibis_saigon_end'
    }
  },
  two_rooms: {
    label: '🏨 Überall 2 getrennte Hotelzimmer',
    desc: 'Sala Da Nang, V Hotel Bencoolen SG (Lage 9,5), 2× ibis KLCC, Rizqun + Badi’ah BN.',
    hotels: {
      sgn_start: 'ibis_saigon',
      danang: 'sala_danang',
      singapur: 'v_bencoolen',
      kl: 'ibis_klcc_2z',
      brunei_parents: 'rizqun_agoda',
      brunei_jurek: 'badiah_agoda',
      sgn_end: 'ibis_saigon_end'
    }
  },
  comfort_5star: {
    label: '✨ 5★ Hochhaus & Suiten',
    desc: 'Holiday Inn SGN, Wyndham 29. Stock Gold-Pool, Mercure Bugis, Platinum 100 m² Suite & alle im Radisson BN!',
    hotels: {
      sgn_start: 'holiday_inn_sgn',
      danang: 'wyndham_golden_bay',
      singapur: 'mercure_bugis',
      kl: 'platinum_klcc',
      brunei_parents: 'radisson_booking',
      brunei_jurek: 'radisson_agoda',
      sgn_end: 'ibis_saigon_end'
    }
  }
};

const ZD_DEFAULT_STATE = {
  preset: 'smart_deal',
  thu11: true,
  sg4: false,
  direct17: false,
  backpackOnly: true,
  offsetVisaRun: true,
  offsetRent: false,
  hotels: { ...ZD_PRESETS.smart_deal.hotels },
  checked: {},
  prep: { passports: false, dkb: false, anchors: false },
  lastCompletedKey: null
};

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function formatEur(num) {
  return `${Math.round(num).toLocaleString('de-DE')} €`;
}

function formatDateDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const p = iso.split('-');
  return p.length === 3 ? `${p[2]}.${p[1]}.${p[0]}` : iso;
}

function formatDateShortDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const p = iso.split('-');
  return p.length === 3 ? `${p[2]}.${p[1]}.` : iso;
}

function buildBookingUrl(baseUrl, ci, co, adults, rooms) {
  return `${baseUrl}?checkin=${ci}&checkout=${co}&group_adults=${adults}&no_rooms=${rooms}&group_children=0`;
}

function buildAgodaUrl(baseUrl, ci, nights, adults) {
  return `${baseUrl}?checkIn=${ci}&los=${nights}&adults=${adults}&rooms=1`;
}

function buildFlightsUrl(from, to, dateIso, pax) {
  const params = new URLSearchParams({
    q: `Flights from ${from} to ${to} on ${dateIso} ${pax} ${pax === 1 ? 'adult' : 'adults'} one way`,
    hl: 'de',
    curr: 'EUR'
  });
  return `https://www.google.com/travel/flights?${params.toString()}`;
}

function sanitizeHotels(raw) {
  const clean = { ...ZD_PRESETS.smart_deal.hotels };
  if (!isPlainObject(raw)) return clean;
  Object.keys(ZD_STAGE_OPTIONS).forEach((key) => {
    const val = raw[key];
    if (typeof val === 'string' && ZD_STAGE_OPTIONS[key].includes(val) && ZD_HOTELS[val]) {
      clean[key] = val;
    }
  });
  return clean;
}

function sanitizePrep(raw) {
  const clean = { passports: false, dkb: false, anchors: false };
  if (!isPlainObject(raw)) return clean;
  clean.passports = Boolean(raw.passports);
  clean.dkb = Boolean(raw.dkb);
  clean.anchors = Boolean(raw.anchors);
  return clean;
}

function loadZdState() {
  const fallback = () => ({
    ...ZD_DEFAULT_STATE,
    hotels: { ...ZD_PRESETS.smart_deal.hotels },
    checked: {},
    prep: sanitizePrep(null),
    lastCompletedKey: null
  });
  try {
    const raw = localStorage.getItem(ZD_STORAGE_KEY);
    if (!raw) return fallback();
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return fallback();
    return {
      preset: typeof parsed.preset === 'string' ? parsed.preset : 'smart_deal',
      thu11: parsed.thu11 !== undefined ? Boolean(parsed.thu11) : true,
      sg4: Boolean(parsed.sg4),
      direct17: Boolean(parsed.direct17),
      backpackOnly: parsed.backpackOnly !== undefined ? Boolean(parsed.backpackOnly) : true,
      offsetVisaRun: parsed.offsetVisaRun !== undefined ? Boolean(parsed.offsetVisaRun) : true,
      offsetRent: Boolean(parsed.offsetRent),
      hotels: sanitizeHotels(parsed.hotels),
      checked: isPlainObject(parsed.checked) ? parsed.checked : {},
      prep: sanitizePrep(parsed.prep),
      lastCompletedKey: typeof parsed.lastCompletedKey === 'string' ? parsed.lastCompletedKey : null
    };
  } catch (e) {
    return fallback();
  }
}

let zdState = loadZdState();

function saveZdState() {
  try {
    localStorage.setItem(ZD_STORAGE_KEY, JSON.stringify(zdState));
  } catch (e) {
    // Ignore storage quota errors
  }
}

function getSchedule(st) {
  const sgnStartNights = st.direct17 ? 0 : 1;
  const dadCheckIn = st.direct17 ? '2027-01-17' : '2027-01-18';
  const dadCheckOut = st.sg4 ? '2027-01-28' : '2027-01-27';
  const dadNights = (st.direct17 ? 10 : 9) + (st.sg4 ? 1 : 0);

  const sinCheckIn = st.sg4 ? '2027-01-28' : '2027-01-27';
  const sinCheckOut = '2027-02-01';
  const sinNights = st.sg4 ? 4 : 5;

  const klCheckIn = '2027-02-01';
  const klCheckOut = st.thu11 ? '2027-02-11' : '2027-02-10';
  const klNights = st.thu11 ? 10 : 9;

  const bwnCheckIn = st.thu11 ? '2027-02-11' : '2027-02-10';
  const bwnCheckOut = '2027-02-14';
  const bwnNights = st.thu11 ? 3 : 4;

  const sgnEndCheckIn = '2027-02-14';
  const sgnEndCheckOut = '2027-02-15';
  const sgnEndNights = 1;

  return {
    sgnStartNights,
    dadCheckIn,
    dadCheckOut,
    dadNights,
    sinCheckIn,
    sinCheckOut,
    sinNights,
    klCheckIn,
    klCheckOut,
    klNights,
    bwnCheckIn,
    bwnCheckOut,
    bwnNights,
    sgnEndCheckIn,
    sgnEndCheckOut,
    sgnEndNights,
    parentsNights: sgnStartNights + dadNights + sinNights + klNights + bwnNights + sgnEndNights,
    jurekNights: sinNights + klNights + bwnNights + sgnEndNights
  };
}

function scaleHotelCost(baseEur, verifiedNights, activeNights) {
  if (activeNights <= 0) return 0;
  if (activeNights === verifiedNights) return baseEur;
  return Math.round((baseEur * activeNights) / verifiedNights);
}

function computeTransportLegs(st) {
  const sch = getSchedule(st);
  const sgnDadDate = st.direct17 ? '2027-01-17' : '2027-01-18';
  const dadSinBase = st.sg4 ? 184 : 183;
  const dadSinJurekBag = st.backpackOnly ? 0 : 28;
  const dadSinTotal = dadSinBase + 55 + dadSinJurekBag;
  const dadSinParents = Math.round((dadSinBase * 2) / 3) + 55;
  const dadSinJurek = dadSinTotal - dadSinParents;

  const kulBwnDate = st.thu11 ? '2027-02-11' : '2027-02-10';
  const kulBwnTotal = st.thu11 ? (216 + 48 + (st.backpackOnly ? 0 : 24)) : 761;
  const kulBwnParents = st.thu11 ? (144 + 48) : Math.round((761 * 2) / 3);
  const kulBwnJurek = kulBwnTotal - kulBwnParents;

  const sgnDadJurekBag = st.backpackOnly ? 0 : 18;
  const sgnDadJurekTotal = 23 + sgnDadJurekBag;

  return [
    {
      id: 'tr_sgn_dad',
      stopId: 'danang',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 1 (Eltern 2P): Saigon (SGN) → Da Nang (DAD)',
      dateIso: sgnDadDate,
      dateText: st.direct17 ? 'So 17.01.2027 (mind. 4–5 Std. Puffer!)' : 'Mo 18.01.2027 (entspannt)',
      meta: 'SGN Terminal 3 (T3)! Sun PhuQuoc ~81 € inkl. 23 kg Koffer · o. VNA/VietJet ~84–86 € + Koffer (~95 €)',
      totalEur: 95,
      parentsEur: 95,
      jurekEur: 0,
      currency: 'VND',
      ownerMode: 'pushtan',
      ownerBadge: '🤝 Eltern fliegen allein · kurz per pushTAN',
      ownerHint: 'Alle Inlandsflüge starten ab SGN Terminal 3 (ibis 5–10 Min. per Grab). Sun PhuQuoc inkl. 23 kg Koffer (Lite-Tarif kurz prüfen!); VNA/VietJet per pushTAN.',
      primaryLabel: '✈️ Google Flights (2P) öffnen ↗',
      primaryUrl: buildFlightsUrl('SGN', 'DAD', sgnDadDate, 2),
      secondaryLinks: [
        { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' },
        { label: 'VietJet ↗', url: 'https://www.vietjetair.com/en' }
      ]
    },
    {
      id: 'tr_dad_sin',
      stopId: 'singapur',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 2 (alle 3): Da Nang (DAD) → Singapur (SIN)',
      dateIso: sch.sinCheckIn,
      dateText: st.sg4 ? 'Do 28.01.2027 (Scoot 12:05 → 16:00)' : 'Mi 27.01.2027 (Scoot 12:05 → 16:00)',
      meta: `Scoot TR 521 nonstop (${dadSinBase} € Base) + 2 Eltern-Koffer (~55 €)${st.backpackOnly ? ' · Jurek 7 kg Rucksack' : ' + Jurek-Koffer (~28 €)'} · Alternative: VNA ~242–247 €`,
      totalEur: dadSinTotal,
      parentsEur: dadSinParents,
      jurekEur: dadSinJurek,
      currency: 'VND',
      ownerMode: 'jurek3',
      ownerBadge: '✅ 1 Buchung für alle 3 · Jurek zahlt mit eigener Karte',
      ownerHint: 'Du fliegst selbst mit → Sparkassen-Mastercard (1 %) o. Eltern-DKB (0 % falls Aktiv) direkt nutzbar!',
      primaryLabel: '✈️ Google Flights (3P) öffnen ↗',
      primaryUrl: buildFlightsUrl('DAD', 'SIN', sch.sinCheckIn, 3),
      secondaryLinks: [
        { label: 'Scoot ↗', url: 'https://www.flyscoot.com/en' },
        { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
      ]
    },
    {
      id: 'tr_sin_kul',
      stopId: 'kl',
      isTrain: true,
      icon: '🚆',
      title: 'Zug (alle 3): Singapur → Kuala Lumpur (KTMB)',
      dateIso: '2027-02-01',
      dateText: 'Mo 01.02.2027 · JETZT im Verkauf!',
      meta: 'Shuttle Tebrau (5 Min.) + direkter ETS JB→KL (4h10–4h40, kein Gemas-Umstieg!) · Mo 01.02. = Feiertag KL · 08:30–13:45 frei',
      totalEur: 80,
      parentsEur: 53,
      jurekEur: 27,
      currency: 'MYR',
      ownerMode: 'jurek3',
      ownerBadge: '✅ 1 Buchung für alle 3 · Jurek zahlt mit eigener Karte',
      ownerHint: 'Zuerst sichern! 60–90 Min. Umsteige-Puffer zwischen Shuttle & ETS einplanen (Passkontrolle SG+MY). Immer in MYR zahlen.',
      primaryLabel: '🚆 KTMB Shuttle (08:30–13:45) ↗',
      primaryUrl: 'https://shuttleonline.ktmb.com.my/Home/Shuttle',
      secondaryLinks: [
        { label: '🚆 KTMB ETS (JB → KL) ↗', url: 'https://online.ktmb.com.my/' },
        { label: '✈️ Flug-Backup AirAsia (199 €) ↗', url: buildFlightsUrl('SIN', 'KUL', '2027-02-01', 3) }
      ]
    },
    {
      id: 'tr_kul_bwn',
      stopId: 'brunei',
      isTrain: false,
      icon: '✈️',
      title: st.thu11
        ? 'Flug 3 (alle 3): Kuala Lumpur (KUL) → Brunei (BWN) · Do-Trick!'
        : 'Flug 3 (alle 3): Kuala Lumpur (KUL) → Brunei (BWN)',
      dateIso: kulBwnDate,
      dateText: st.thu11
        ? 'Do 11.02.2027 · AirAsia 13:35 → 16:05 nonstop'
        : 'Mi 10.02.2027 · Royal Brunei / MH 21:15 → 23:40',
      meta: st.thu11
        ? `AirAsia nonstop (216 € Base) + 2 Eltern-Koffer (~48 €)${st.backpackOnly ? ' · Jurek 7 kg' : ' + Jurek-Koffer (~24 €)'} — spart ~497 € ggü. Mi 10.02.!`
        : '⚠️ Mi 10.02. hat KEINEN AirAsia-Direktflug! Nur RB/MH spät abends für 761 € (Do-11.02.-Hebel spart ~497 € Flug + 1 Brunei-Nacht!).',
      totalEur: kulBwnTotal,
      parentsEur: kulBwnParents,
      jurekEur: kulBwnJurek,
      currency: 'MYR',
      ownerMode: 'jurek3',
      ownerBadge: '✅ 1 Buchung für alle 3 · Jurek zahlt mit eigener Karte',
      ownerHint: 'Direkt in MYR bei AirAsia (bzw. RB) buchen – spart Vermittler-Aufschläge.',
      primaryLabel: '✈️ Google Flights (3P) öffnen ↗',
      primaryUrl: buildFlightsUrl('KUL', 'BWN', kulBwnDate, 3),
      secondaryLinks: [
        { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
        { label: 'Di 09.02. (216 €) ↗', url: buildFlightsUrl('KUL', 'BWN', '2027-02-09', 3) }
      ]
    },
    {
      id: 'tr_bwn_sgn',
      stopId: 'sgn_end',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 4 (alle 3): Brunei (BWN) → Saigon (SGN) · BI 383',
      dateIso: '2027-02-14',
      dateText: 'So 14.02.2027 · 18:50 → 19:45 nonstop',
      meta: 'Royal Brunei BI 383 live bestätigt (816 BND direkt) · inkl. 3× Aufgabegepäck + Handgepäck! (Alle Nicht-Direkttage: 1.058–1.164 €)',
      totalEur: 586,
      parentsEur: 391,
      jurekEur: 195,
      currency: 'BND',
      ownerMode: 'jurek3',
      ownerBadge: '✅ 1 Buchung für alle 3 · Jurek zahlt mit eigener Karte',
      ownerHint: 'Zuerst sichern! Du fliegst selbst mit → keine Karten-Rückfrage beim Check-in. Direkt in BND zahlen (= 1:1 an SGD).',
      primaryLabel: '✈️ Google Flights (BI 383, 3P) ↗',
      primaryUrl: buildFlightsUrl('BWN', 'SGN', '2027-02-14', 3),
      secondaryLinks: [
        { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
      ]
    },
    {
      id: 'tr_sgn_dad_jurek',
      stopId: 'sgn_end',
      isTrain: false,
      icon: '✈️',
      title: 'Rückflug Jurek (1P): Saigon (SGN) → Da Nang (DAD)',
      dateIso: '2027-02-15',
      dateText: 'Mo 15.02.2027 (z. B. VN 146 19:50 → 21:10)',
      meta: st.backpackOnly
        ? 'Vietnam Airlines / VietJet nonstop · 7 kg Handgepäck (22–24 €)'
        : 'Vietnam Airlines / VietJet nonstop inkl. Aufgabegepäck (~41 €)',
      totalEur: sgnDadJurekTotal,
      parentsEur: 0,
      jurekEur: sgnDadJurekTotal,
      currency: 'VND',
      ownerMode: 'jurek1',
      ownerBadge: '🎒 Jurek allein · direkt in VND',
      ownerHint: 'In Vietnam ganz entspannt mit BIDV / VN-Karte oder Sparkassen-Mastercard (1 %) buchbar.',
      primaryLabel: '✈️ Google Flights (1P) öffnen ↗',
      primaryUrl: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1),
      secondaryLinks: [
        { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' },
        { label: 'VietJet ↗', url: 'https://www.vietjetair.com/en' }
      ]
    }
  ];
}

function computeHotelEntries(st) {
  const sch = getSchedule(st);
  const h = sanitizeHotels(st.hotels);
  const entries = [];

  // 1. Saigon Start (Eltern 2P)
  if (sch.sgnStartNights > 0) {
    const pHotel = ZD_HOTELS[h.sgn_start];
    const cost = scaleHotelCost(pHotel.parentsEur, pHotel.verifiedNights, sch.sgnStartNights);
    entries.push({
      id: 'ht_sgn_start',
      stopId: 'sgn_start',
      hotelKey: 'sgn_start',
      hotel: pHotel,
      title: `Saigon Start: ${pHotel.name} (Eltern 2P)`,
      checkIn: '2027-01-17',
      checkOut: '2027-01-18',
      nights: sch.sgnStartNights,
      currency: 'VND',
      totalEur: cost,
      parentsEur: cost,
      jurekEur: 0,
      ownerMode: 'jurek_parents',
      ownerBadge: '✅ 1 Zimmer (Eltern 2P) · in VND zahlen',
      primaryLabel: '🏨 Booking (2P) öffnen ↗',
      primaryUrl: buildBookingUrl(pHotel.bookingUrl, '2027-01-17', '2027-01-18', 2, 1),
      secondaryLinks: pHotel.agodaUrl
        ? [
          { label: 'Agoda (2P) ↗', url: buildAgodaUrl(pHotel.agodaUrl, '2027-01-17', 1, 2) },
          { label: '📍 Maps ↗', url: pHotel.mapsUrl }
        ]
        : [{ label: '📍 Maps ↗', url: pHotel.mapsUrl }]
    });
  }

  // 2. Da Nang (Eltern 2P, Jurek wohnt vor Ort = 0 €)
  {
    const dHotel = ZD_HOTELS[h.danang];
    const cost = scaleHotelCost(dHotel.parentsEur, dHotel.verifiedNights, sch.dadNights);
    entries.push({
      id: 'ht_danang',
      stopId: 'danang',
      hotelKey: 'danang',
      hotel: dHotel,
      title: `Da Nang: ${dHotel.name} (Eltern 2P · Jurek 0 €)`,
      checkIn: sch.dadCheckIn,
      checkOut: sch.dadCheckOut,
      nights: sch.dadNights,
      currency: 'VND',
      totalEur: cost,
      parentsEur: cost,
      jurekEur: 0,
      ownerMode: 'jurek_parents',
      ownerBadge: '✅ 1 Zimmer (Eltern 2P) · in VND zahlen',
      primaryLabel: '🏨 Booking (2P) öffnen ↗',
      primaryUrl: buildBookingUrl(dHotel.bookingUrl, sch.dadCheckIn, sch.dadCheckOut, 2, 1),
      secondaryLinks: dHotel.agodaUrl
        ? [
          { label: 'Agoda (2P) ↗', url: buildAgodaUrl(dHotel.agodaUrl, sch.dadCheckIn, sch.dadNights, 2) },
          { label: '📍 Maps ↗', url: dHotel.mapsUrl }
        ]
        : [{ label: '📍 Maps ↗', url: dHotel.mapsUrl }]
    });
  }

  // 3. Singapur (2 getrennte Zimmer!)
  {
    const sgHotel = ZD_HOTELS[h.singapur];
    const pCost = scaleHotelCost(sgHotel.parentsEur, sgHotel.verifiedNights, sch.sinNights);
    const jCost = scaleHotelCost(sgHotel.jurekEur, sgHotel.verifiedNights, sch.sinNights);
    entries.push({
      id: 'ht_singapur',
      stopId: 'singapur',
      hotelKey: 'singapur',
      hotel: sgHotel,
      title: `Singapur: ${sgHotel.name} (2 getrennte Zimmer)`,
      checkIn: sch.sinCheckIn,
      checkOut: sch.sinCheckOut,
      nights: sch.sinNights,
      currency: 'SGD',
      totalEur: pCost + jCost,
      parentsEur: pCost,
      jurekEur: jCost,
      ownerMode: 'two_rooms',
      ownerBadge: '🏨 2 getrennte Zimmer · 2 Links anklicken',
      primaryLabel: '🏨 Eltern-Zimmer (2P) ↗',
      primaryUrl: buildBookingUrl(sgHotel.bookingUrl, sch.sinCheckIn, sch.sinCheckOut, 2, 1),
      dualLabel: '🛏️ Jurek-Zimmer (1P) ↗',
      dualUrl: buildBookingUrl(sgHotel.bookingUrl, sch.sinCheckIn, sch.sinCheckOut, 1, 1),
      secondaryLinks: sgHotel.agodaUrl
        ? [
          { label: 'Agoda (2P) ↗', url: buildAgodaUrl(sgHotel.agodaUrl, sch.sinCheckIn, sch.sinNights, 2) },
          { label: '📍 Maps ↗', url: sgHotel.mapsUrl }
        ]
        : [{ label: '📍 Maps ↗', url: sgHotel.mapsUrl }]
    });
  }

  // 4. Kuala Lumpur (Suite 1 Buchung vs. 2 separate Hotelzimmer)
  {
    const klHotel = ZD_HOTELS[h.kl];
    if (klHotel.isSuite) {
      const total = scaleHotelCost(klHotel.totalEur, klHotel.verifiedNights, sch.klNights);
      const pCost = Math.round((total * 2) / 3);
      const jCost = total - pCost;
      entries.push({
        id: 'ht_kl',
        stopId: 'kl',
        hotelKey: 'kl',
        hotel: klHotel,
        title: `Kuala Lumpur: ${klHotel.name}`,
        checkIn: sch.klCheckIn,
        checkOut: sch.klCheckOut,
        nights: sch.klNights,
        currency: 'MYR',
        totalEur: total,
        parentsEur: pCost,
        jurekEur: jCost,
        ownerMode: 'suite',
        ownerBadge: '🔥 1 Suite-Buchung für alle 3 · eigene Schlafzimmer',
        primaryLabel: '🏨 Suite (3P / 2 Zimmer) buchen ↗',
        primaryUrl: buildBookingUrl(klHotel.bookingUrl, sch.klCheckIn, sch.klCheckOut, 3, 2),
        secondaryLinks: [{ label: '📍 Maps ↗', url: klHotel.mapsUrl }]
      });
    } else {
      const pCost = scaleHotelCost(klHotel.parentsEur, klHotel.verifiedNights, sch.klNights);
      const jCost = scaleHotelCost(klHotel.jurekEur, klHotel.verifiedNights, sch.klNights);
      entries.push({
        id: 'ht_kl',
        stopId: 'kl',
        hotelKey: 'kl',
        hotel: klHotel,
        title: `Kuala Lumpur: ${klHotel.name}`,
        checkIn: sch.klCheckIn,
        checkOut: sch.klCheckOut,
        nights: sch.klNights,
        currency: 'MYR',
        totalEur: pCost + jCost,
        parentsEur: pCost,
        jurekEur: jCost,
        ownerMode: 'two_rooms',
        ownerBadge: '🏨 2 getrennte Zimmer · 2 Links o. 3P/2Z',
        primaryLabel: '🏨 Beide Zimmer (3P/2Z) ↗',
        primaryUrl: buildBookingUrl(klHotel.bookingUrl, sch.klCheckIn, sch.klCheckOut, 3, 2),
        dualLabel: '🛏️ Jurek solo (1P) ↗',
        dualUrl: buildBookingUrl(klHotel.bookingUrl, sch.klCheckIn, sch.klCheckOut, 1, 1),
        secondaryLinks: klHotel.agodaUrl
          ? [
            { label: 'Agoda (2P) ↗', url: buildAgodaUrl(klHotel.agodaUrl, sch.klCheckIn, sch.klNights, 2) },
            { label: '📍 Maps ↗', url: klHotel.mapsUrl }
          ]
          : [{ label: '📍 Maps ↗', url: klHotel.mapsUrl }]
      });
    }
  }

  // 5. Brunei (getrennte Hotel-Auswahl für Eltern 2P & Jurek 1P!)
  {
    const bp = ZD_HOTELS[h.brunei_parents];
    const bj = ZD_HOTELS[h.brunei_jurek];
    const pCost = scaleHotelCost(bp.totalEur, bp.verifiedNights, sch.bwnNights);
    const jCost = scaleHotelCost(bj.totalEur, bj.verifiedNights, sch.bwnNights);
    const bpPrimaryUrl = bp.isAgoda
      ? buildAgodaUrl(bp.agodaUrl, sch.bwnCheckIn, sch.bwnNights, 2)
      : buildBookingUrl(bp.bookingUrl, sch.bwnCheckIn, sch.bwnCheckOut, 2, 1);
    const bjPrimaryUrl = buildAgodaUrl(bj.agodaUrl, sch.bwnCheckIn, sch.bwnNights, 1);
    entries.push({
      id: 'ht_brunei_parents',
      stopId: 'brunei',
      hotelKey: 'brunei_parents',
      hotel: bp,
      title: `Brunei (Eltern 2P): ${bp.name}`,
      checkIn: sch.bwnCheckIn,
      checkOut: sch.bwnCheckOut,
      nights: sch.bwnNights,
      currency: 'BND',
      totalEur: pCost,
      parentsEur: pCost,
      jurekEur: 0,
      ownerMode: 'jurek_parents',
      ownerBadge: bp.isAgoda ? '✅ Agoda −47 % Deal (Eltern 2P) · in BND' : '✅ Booking (Eltern 2P) · in BND',
      primaryLabel: bp.isAgoda ? '🏨 Agoda Eltern (2P) ↗' : '🏨 Booking Eltern (2P) ↗',
      primaryUrl: bpPrimaryUrl,
      secondaryLinks: [{ label: '📍 Maps ↗', url: bp.mapsUrl }]
    });
    entries.push({
      id: 'ht_brunei_jurek',
      stopId: 'brunei',
      hotelKey: 'brunei_jurek',
      hotel: bj,
      title: `Brunei (Jurek 1P): ${bj.name}`,
      checkIn: sch.bwnCheckIn,
      checkOut: sch.bwnCheckOut,
      nights: sch.bwnNights,
      currency: 'BND',
      totalEur: jCost,
      parentsEur: 0,
      jurekEur: jCost,
      ownerMode: 'jurek1',
      ownerBadge: '🎒 Agoda Solo (Jurek 1P) · in BND',
      primaryLabel: '🏨 Agoda Jurek (1P) ↗',
      primaryUrl: bjPrimaryUrl,
      secondaryLinks: [{ label: '📍 Maps ↗', url: bj.mapsUrl }]
    });
  }

  // 6. Saigon Ende (2 getrennte Zimmer)
  {
    const endHotel = ZD_HOTELS[h.sgn_end];
    entries.push({
      id: 'ht_sgn_end',
      stopId: 'sgn_end',
      hotelKey: 'sgn_end',
      hotel: endHotel,
      title: `Saigon Abschied: ${endHotel.name}`,
      checkIn: sch.sgnEndCheckIn,
      checkOut: sch.sgnEndCheckOut,
      nights: sch.sgnEndNights,
      currency: 'VND',
      totalEur: endHotel.parentsEur + endHotel.jurekEur,
      parentsEur: endHotel.parentsEur,
      jurekEur: endHotel.jurekEur,
      ownerMode: 'two_rooms',
      ownerBadge: '🏨 2 getrennte Zimmer · in VND zahlen',
      primaryLabel: '🏨 Eltern (2P) Booking ↗',
      primaryUrl: buildBookingUrl(endHotel.bookingUrl, sch.sgnEndCheckIn, sch.sgnEndCheckOut, 2, 1),
      dualLabel: '🛏️ Jurek (1P) Booking ↗',
      dualUrl: buildBookingUrl(endHotel.bookingUrl, sch.sgnEndCheckIn, sch.sgnEndCheckOut, 1, 1),
      secondaryLinks: [
        { label: 'Agoda (2P) ↗', url: buildAgodaUrl(endHotel.agodaUrl, sch.sgnEndCheckIn, 1, 2) },
        { label: '📍 Maps ↗', url: endHotel.mapsUrl }
      ]
    });
  }

  return entries;
}

function computeTotals(st) {
  const sch = getSchedule(st);
  const legs = computeTransportLegs(st);
  const hotels = computeHotelEntries(st);

  const transportTotal = legs.reduce((a, x) => a + x.totalEur, 0);
  const transportParents = legs.reduce((a, x) => a + x.parentsEur, 0);
  const transportJurek = legs.reduce((a, x) => a + x.jurekEur, 0);

  const hotelsTotal = hotels.reduce((a, x) => a + x.totalEur, 0);
  const hotelsParents = hotels.reduce((a, x) => a + x.parentsEur, 0);
  const hotelsJurek = hotels.reduce((a, x) => a + x.jurekEur, 0);

  const grandTotal = transportTotal + hotelsTotal;
  const parentsTotal = transportParents + hotelsParents;
  const jurekGross = transportJurek + hotelsJurek;
  const offset = (st.offsetVisaRun ? 200 : 0) + (st.offsetRent ? 500 : 0);
  const jurekNet = Math.max(0, jurekGross - offset);

  const allItems = [...legs, ...hotels];
  const bookedCount = allItems.filter((it) => Boolean(st.checked[it.id])).length;

  return {
    sch,
    legs,
    hotels,
    transportTotal,
    hotelsTotal,
    grandTotal,
    perPersonAvg: Math.round(grandTotal / 3),
    parentsTotal,
    jurekGross,
    jurekNet,
    offset,
    bookedCount,
    totalItems: allItems.length
  };
}

function computePresetTotal(presetKey, st) {
  const p = ZD_PRESETS[presetKey];
  if (!p) return 0;
  return computeTotals({ ...st, hotels: { ...p.hotels } }).grandTotal;
}

function detectActivePreset(st) {
  const h = sanitizeHotels(st.hotels);
  for (const [k, p] of Object.entries(ZD_PRESETS)) {
    const match = Object.keys(p.hotels).every((hk) => {
      if (hk === 'sgn_start' && st.direct17) return true;
      return h[hk] === p.hotels[hk];
    });
    if (match) return k;
  }
  return 'custom';
}

function buildBookingQueue(st) {
  const legs = computeTransportLegs(st);
  const hotels = computeHotelEntries(st);
  const ordered = [];
  const pushStop = (stopId) => {
    legs.filter((l) => l.stopId === stopId).forEach((l) => ordered.push({
      key: l.id,
      kind: l.isTrain ? 'train' : 'flight',
      title: `${l.icon} ${l.title}`,
      dateText: l.dateText,
      priceEur: l.totalEur,
      splitText: l.jurekEur > 0 ? `Eltern ${formatEur(l.parentsEur)} · Jurek ${formatEur(l.jurekEur)}` : `Nur Eltern (${formatEur(l.parentsEur)})`,
      currency: l.currency,
      ownerMode: l.ownerMode,
      ownerBadge: l.ownerBadge,
      hint: l.ownerHint || '',
      meta: l.meta,
      primaryLabel: l.primaryLabel,
      primaryUrl: l.primaryUrl,
      dualLabel: null,
      dualUrl: null,
      secondaryLinks: l.secondaryLinks,
      checked: Boolean(st.checked[l.id])
    }));
    hotels.filter((ht) => ht.stopId === stopId).forEach((ht) => ordered.push({
      key: ht.id,
      kind: 'hotel',
      title: `🏨 ${ht.title}`,
      dateText: `${formatDateDe(ht.checkIn)} → ${formatDateDe(ht.checkOut)} (${ht.nights === 1 ? '1 Nacht' : `${ht.nights} Nächte`})`,
      priceEur: ht.totalEur,
      splitText: ht.jurekEur > 0 && ht.parentsEur > 0
        ? `Eltern ${formatEur(ht.parentsEur)} · Jurek ${formatEur(ht.jurekEur)}`
        : (ht.parentsEur > 0 ? `Nur Eltern (${formatEur(ht.parentsEur)})` : `Nur Jurek (${formatEur(ht.jurekEur)})`),
      currency: ht.currency,
      ownerMode: ht.ownerMode,
      ownerBadge: ht.ownerBadge,
      hint: `${ht.hotel.meals} · In ${ht.currency} abrechnen (kein EUR-Checkout!).`,
      meta: ht.hotel.highlight,
      primaryLabel: ht.primaryLabel,
      primaryUrl: ht.primaryUrl,
      dualLabel: ht.dualLabel || null,
      dualUrl: ht.dualUrl || null,
      secondaryLinks: ht.secondaryLinks,
      checked: Boolean(st.checked[ht.id])
    }));
  };

  ['sgn_start', 'danang', 'singapur', 'kl', 'brunei', 'sgn_end'].forEach(pushStop);
  // Put Jurek's solo flight at the very end chronologically (it already shares sgn_end stopId, after ht_sgn_end? Move flights before hotels within sgn_end except sgn_dad_jurek!)
  const idx = ordered.findIndex((x) => x.key === 'tr_sgn_dad_jurek');
  if (idx >= 0) {
    const [soloLeg] = ordered.splice(idx, 1);
    ordered.push(soloLeg);
  }
  const totalSteps = ordered.length;
  return ordered.map((item, i) => ({ ...item, stepNum: i + 1, totalSteps }));
}

function ownerClass(mode) {
  if (mode === 'pushtan') return 'owner-badge-pushtan';
  if (mode === 'suite') return 'owner-badge-suite';
  if (mode === 'two_rooms') return 'owner-badge-two';
  return 'owner-badge-jurek';
}

function renderPresetsAndSummary() {
  const active = detectActivePreset(zdState);
  const presetsEl = document.getElementById('zd-presets');
  if (presetsEl) {
    presetsEl.innerHTML = Object.entries(ZD_PRESETS).map(([k, p]) => {
      const total = computePresetTotal(k, zdState);
      return `
        <button type="button" class="preset-btn ${active === k ? 'active' : ''}" data-zd-preset="${k}">
          <strong>${p.label}</strong>
          <span class="preset-price">${formatEur(total)} gesamt (alle 3)</span>
          <span class="preset-desc">${p.desc}</span>
        </button>
      `;
    }).join('');
  }

  const syncToggle = (id, wrapId, checked) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(checked);
    const wrap = document.getElementById(wrapId);
    if (wrap) wrap.classList.toggle('active', Boolean(checked));
  };
  syncToggle('zd-toggle-thu11', 'zd-wrap-thu11', zdState.thu11);
  syncToggle('zd-toggle-sg4', 'zd-wrap-sg4', zdState.sg4);
  syncToggle('zd-toggle-direct17', 'zd-wrap-direct17', zdState.direct17);
  syncToggle('zd-toggle-backpack', 'zd-wrap-backpack', zdState.backpackOnly);
  syncToggle('zd-toggle-visarun', 'zd-wrap-visarun', zdState.offsetVisaRun);
  syncToggle('zd-toggle-rent', 'zd-wrap-rent', zdState.offsetRent);

  const t = computeTotals(zdState);
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('zd-sum-transport', formatEur(t.transportTotal));
  setText('zd-sum-legs', `${t.legs.length - 1} Flüge + 1 Zug`);
  setText('zd-sum-hotels', formatEur(t.hotelsTotal));
  setText('zd-sum-nights', `${t.sch.parentsNights}N Eltern / ${t.sch.jurekNights}N Jurek`);
  setText('zd-sum-total', formatEur(t.grandTotal));
  setText('zd-progress-badge', `${t.bookedCount} / ${t.totalItems} gebucht`);
  setText('zd-sum-perperson', formatEur(t.perPersonAvg));
  setText('zd-sum-split-short', `Eltern ${formatEur(t.parentsTotal)} · Jurek ${formatEur(t.jurekGross)}`);
  setText('zd-sticky-total', `Vorab: ${formatEur(t.grandTotal)} (3 P.)`);
  setText('zd-sticky-progress', `${t.bookedCount} von ${t.totalItems} gebucht`);

  const banner = document.getElementById('zd-split-banner');
  if (banner) {
    const pills = [];
    if (zdState.thu11) {
      const wedTotal = computeTotals({ ...zdState, thu11: false }).grandTotal;
      pills.push(`🔥 Do-11.02.-Trick spart <strong>${formatEur(wedTotal - t.grandTotal)}</strong> ggü. Mi 10.02.!`);
    }
    if (zdState.sg4) {
      const sg5Total = computeTotals({ ...zdState, sg4: false }).grandTotal;
      pills.push(`🦁 4N statt 5N SG spart <strong>${formatEur(sg5Total - t.grandTotal)}</strong>!`);
    }
    const netText = t.offset > 0
      ? `→ <strong>${formatEur(t.jurekNet)} netto</strong> <small>(−${formatEur(t.offset)} Gegenrechnung)</small>`
      : `<small>(ohne Visa-Run-/Miet-Abzug)</small>`;
    banner.innerHTML = `
      <div class="zd-split-row">
        <div><strong>👨‍👩 Eltern (2 Pers., ${t.sch.parentsNights}N):</strong> ${formatEur(t.parentsTotal)} <small>(ca. ${formatEur(t.parentsTotal / 2)}/P.)</small></div>
        <div><strong>🎒 Jurek (1 Pers., ${t.sch.jurekNights}N):</strong> ${formatEur(t.jurekGross)} brutto ${netText}</div>
      </div>
      ${pills.length ? `<div class="zudritt-savings-pill">${pills.join(' · ')}</div>` : `<div class="zudritt-savings-pill is-warn-pill">💡 Tipp: Schalte oben den <strong>Do-11.02.-AirAsia-Trick</strong> an – spart sofort rund <strong>600 €</strong>!</div>`}
    `;
  }
}

function renderPrepBar() {
  const host = document.getElementById('zd-prep-bar');
  if (!host) return;
  const prep = sanitizePrep(zdState.prep);
  const items = [
    { key: 'passports', label: '📸 Passfotos aller 3 bereit (gültig ≥ Aug 2027)' },
    { key: 'dkb', label: '💳 Sparkasse (1 %) o. Eltern-DKB (0 % falls Aktiv) bereit' },
    { key: 'anchors', label: '🚆 KTMB-Zug 01.02. & BI 383 14.02. zuerst sichern' }
  ];
  const done = items.filter((i) => prep[i.key]).length;
  host.innerHTML = `
    <div class="prep-bar-head">
      <strong>Vorbereitung vor dem Durchbuchen (${done}/3)</strong>
      <small>Nur lokal in deinem Browser gespeichert</small>
    </div>
    <div class="prep-items-row">
      ${items.map((it) => `
        <label class="prep-chip ${prep[it.key] ? 'is-done' : ''}">
          <input type="checkbox" class="zd-prep-checkbox" data-zd-prep="${it.key}" ${prep[it.key] ? 'checked' : ''} />
          <span>${it.label}</span>
        </label>
      `).join('')}
    </div>
    <button type="button" id="zd-wa-prep-btn" class="btn-utility prep-wa-btn">📩 Passdaten &amp; kurzes Go von Mutti anfragen (WhatsApp)</button>
  `;
}

function renderAssistant() {
  const host = document.getElementById('zd-assistant-card');
  if (!host) return;
  const wasOpen = Boolean(host.querySelector('.assistant-steps-drawer[open]'));
  const queue = buildBookingQueue(zdState);
  const done = queue.filter((q) => q.checked).length;
  const total = queue.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const next = queue.find((q) => !q.checked);
  const canUndo = Boolean(zdState.lastCompletedKey && zdState.checked[zdState.lastCompletedKey]);

  const undoHtml = canUndo
    ? `<div class="assistant-undo-row"><button type="button" class="btn-text-subtle assistant-undo-btn" data-zd-undo="1">↶ Letzten Schritt rückgängig machen</button></div>`
    : '';
  const drawerHtml = `
    <details class="more-options-drawer assistant-steps-drawer" ${wasOpen ? 'open' : ''}>
      <summary>📋 Alle ${total} Schritte anzeigen / abhaken</summary>
      <div class="assistant-steps-list">
        ${queue.map((q) => `
          <label class="assistant-step-mini ${q.checked ? 'is-done' : ''}">
            <input type="checkbox" class="zd-check-input" data-zd-check="${q.key}" ${q.checked ? 'checked' : ''} />
            <span><strong>${q.stepNum}.</strong> ${q.title} <small>(${formatEur(q.priceEur)})</small></span>
          </label>
        `).join('')}
      </div>
    </details>
  `;

  if (!next) {
    host.innerHTML = `
      <div class="assistant-progress-head">
        <strong>🎉 Alle ${total} Bausteine für euch 3 gebucht!</strong>
        <span>${done} / ${total} erledigt (100 %)</span>
      </div>
      <div class="assistant-progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="assistant-progress-fill" style="width: 100%"></div></div>
      <div class="assistant-done-box">
        <p><strong>Stark!</strong> Jetzt nur noch ab 3 Tage vor jeder Einreise die 3 kostenlosen Karten (SGAC, MDAC, Brunei E-Arrival) für alle 3 ausfüllen &amp; Viettel <code>ASEAN15</code> per SMS an <strong>191</strong> aktivieren. ☀️</p>
      </div>
      ${undoHtml}
      ${drawerHtml}
    `;
    return;
  }

  const secLinksHtml = next.secondaryLinks && next.secondaryLinks.length
    ? `<div class="assistant-alt-row">${next.secondaryLinks.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="assistant-alt-link">${l.label}</a>`).join(' · ')}</div>`
    : '';

  host.innerHTML = `
    <div class="assistant-progress-head">
      <strong>Schritt ${next.stepNum} von ${total}</strong>
      <span>${done} von ${total} erledigt</span>
    </div>
    <div class="assistant-progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="assistant-progress-fill" style="width: ${pct}%"></div></div>
    <div class="assistant-spotlight">
      <div class="assistant-step-eyebrow">Jetzt als Nächstes dran:</div>
      <div class="assistant-owner-row">
        <span class="owner-badge ${ownerClass(next.ownerMode)}">${next.ownerBadge}</span>
      </div>
      <h3 class="assistant-title">${next.title}</h3>
      <div class="assistant-meta">
        <span>📅 ${next.dateText}</span>
        <strong>${formatEur(next.priceEur)} <small>(${next.splitText})</small></strong>
      </div>
      <div class="assistant-check-box">
        <strong>Info &amp; Zahlung:</strong> In <code>${next.currency}</code> zahlen (Sparkassen-Mastercard 1 % o. Eltern-DKB 0 % falls Aktiv – NIE EUR!).
        ${next.meta ? `<div class="assistant-extra-note">💡 ${next.meta}</div>` : ''}
        ${next.hint ? `<div class="assistant-extra-note">🤝 ${next.hint}</div>` : ''}
      </div>
      <div class="assistant-actions ${next.dualUrl ? 'zudritt-dual-actions' : ''}">
        <a href="${next.primaryUrl}" target="_blank" rel="noopener" class="btn btn-primary assistant-main-btn">${next.primaryLabel}</a>
        ${next.dualUrl ? `<a href="${next.dualUrl}" target="_blank" rel="noopener" class="btn btn-secondary assistant-main-btn">${next.dualLabel}</a>` : ''}
        <button type="button" class="btn assistant-done-btn" data-zd-complete="${next.key}">✓ Gebucht – weiter zum nächsten Schritt</button>
      </div>
      ${secLinksHtml}
      ${undoHtml}
      ${drawerHtml}
    </div>
  `;
}

function renderSwapPills(hotelKey, activeHotelId, activeNights) {
  const opts = ZD_STAGE_OPTIONS[hotelKey] || [];
  if (opts.length <= 1) return '';
  return `
    <div class="hotel-swap-wrap">
      <div class="hotel-swap-label">Live verfügbares Hotel tauschen:</div>
      <div class="hotel-swap-pills">
        ${opts.map((id) => {
          const h = ZD_HOTELS[id];
          const price = h.isSuite || h.totalEur !== undefined
            ? scaleHotelCost(h.totalEur, h.verifiedNights, activeNights)
            : scaleHotelCost((h.parentsEur || 0) + (h.jurekEur || 0), h.verifiedNights, activeNights);
          return `
            <button type="button" class="swap-pill ${id === activeHotelId ? 'active' : ''}" data-zd-swap-key="${hotelKey}" data-zd-swap-id="${id}">
              ${h.name.split(' (')[0]} <small>(${formatEur(price)})</small>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMedia(hotel, badgeText) {
  const inner = hotel.image
    ? `<img src="${hotel.image}" alt="${hotel.name}" class="hotel-photo" decoding="async" />`
    : `<div class="hotel-photo-placeholder"><span class="ph-icon">${hotel.placeholderIcon || '🏨'}</span><span class="ph-name">${hotel.name}</span><span class="ph-note">${hotel.placeholderNote || ''}</span></div>`;
  return `
    <div class="stop-card-media hotel-photo-wrap">
      ${inner}
      <span class="hotel-photo-badge">${badgeText}</span>
      <span class="hotel-photo-rating">⭐ ${hotel.rating}</span>
    </div>
  `;
}

function renderTransportCard(leg) {
  const checked = Boolean(zdState.checked[leg.id]);
  return `
    <div class="transport-leg-card ${leg.isTrain ? 'is-train-leg' : ''} ${checked ? 'is-booked-card' : ''}">
      <div class="transport-top">
        <span class="transport-title">${leg.icon} ${leg.title}</span>
        <span class="transport-price">${formatEur(leg.totalEur)} <small>(${leg.jurekEur > 0 ? `E ${formatEur(leg.parentsEur)} · J ${formatEur(leg.jurekEur)}` : 'nur Eltern'})</small></span>
      </div>
      <div class="transport-meta">📅 ${leg.dateText} · ${leg.meta}</div>
      <div class="pay-row">
        <span class="pay-badge-fx">💳 in ${leg.currency} zahlen</span>
        <span class="owner-badge ${ownerClass(leg.ownerMode)}">${leg.ownerBadge}</span>
      </div>
      ${leg.ownerHint ? `<div class="owner-hint-inline">💡 ${leg.ownerHint}</div>` : ''}
      <div class="primary-book-row">
        <a href="${leg.primaryUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${leg.primaryLabel}</a>
        <label class="booking-check-label">
          <input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${leg.id}" ${checked ? 'checked' : ''} />
          <span>${checked ? '✅ Gebucht' : 'Abhaken'}</span>
        </label>
      </div>
      ${leg.secondaryLinks && leg.secondaryLinks.length ? `
        <div class="booking-links-row" style="margin-top:8px;">
          ${leg.secondaryLinks.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">${l.label}</a>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function renderItinerary() {
  const container = document.getElementById('zd-itinerary-container');
  if (!container) return;
  const openDrawers = new Set();
  container.querySelectorAll('details[data-zd-drawer][open]').forEach((d) => openDrawers.add(d.dataset.zdDrawer));

  const sch = getSchedule(zdState);
  const legs = computeTransportLegs(zdState);
  const hotels = computeHotelEntries(zdState);
  const findLeg = (id) => legs.find((l) => l.id === id);
  const findHotel = (id) => hotels.find((h) => h.id === id);

  const renderStandardStop = (num, cityTitle, colorKey, badge, leg, ht) => {
    const legHtml = leg ? renderTransportCard(leg) : '';
    if (!ht) return legHtml;
    const checked = Boolean(zdState.checked[ht.id]);
    const drId = `dr_${ht.id}`;
    const scaledNote = ht.nights !== ht.hotel.verifiedNights
      ? `<div class="hotel-inline-note">ℹ️ Live-Preis für ${ht.hotel.verifiedNights}N geprüft – hier anteilig auf <strong>${ht.nights}N</strong> hoch-/runtergerechnet!</div>`
      : '';
    return `
      ${legHtml}
      <article class="itinerary-stop-card border-${colorKey} ${checked ? 'is-booked-card' : ''}">
        ${renderMedia(ht.hotel, `${ht.hotel.stars} · Etappe ${num}`)}
        <div class="stop-card-body">
          <div class="stop-header-row">
            <span class="priority-badge badge-teal">${badge}</span>
            ${ht.hotel.dealTag ? `<span class="zudritt-deal-tag">${ht.hotel.dealTag}</span>` : ''}
            <span class="nights-badge">${ht.nights === 1 ? '1 Nacht' : `${ht.nights} Nächte`}</span>
          </div>
          <h3>${cityTitle}</h3>
          <div class="stop-dates-line">📅 <strong>${formatDateDe(ht.checkIn)} → ${formatDateDe(ht.checkOut)}</strong></div>

          <div class="selected-hotel-box">
            <div class="selected-hotel-top">
              <strong>🏨 ${ht.hotel.name}</strong>
              <span class="selected-hotel-cost">${formatEur(ht.totalEur)} <small>(${ht.jurekEur > 0 ? `E ${formatEur(ht.parentsEur)} · J ${formatEur(ht.jurekEur)}` : 'Eltern 2P'})</small></span>
            </div>
            <div class="hotel-address-box">
              <div>📍 ${ht.hotel.address}</div>
              <div>✨ ${ht.hotel.highlight} · 🥐 ${ht.hotel.meals}</div>
            </div>
            ${scaledNote}
          </div>

          <div class="pay-row">
            <span class="pay-badge-fx">💳 in ${ht.currency} zahlen</span>
            <span class="owner-badge ${ownerClass(ht.ownerMode)}">${ht.ownerBadge}</span>
          </div>

          <div class="primary-book-row ${ht.dualUrl ? 'zudritt-dual-actions' : ''}">
            <a href="${ht.primaryUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${ht.primaryLabel}</a>
            ${ht.dualUrl ? `<a href="${ht.dualUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-wide">${ht.dualLabel}</a>` : ''}
            <label class="booking-check-label">
              <input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${ht.id}" ${checked ? 'checked' : ''} />
              <span>${checked ? '✅ Gebucht' : 'Abhaken'}</span>
            </label>
          </div>

          <details class="more-options-drawer no-print" data-zd-drawer="${drId}" ${openDrawers.has(drId) ? 'open' : ''}>
            <summary>🔄 Anderes Live-Hotel wählen / Agoda / Karte</summary>
            ${renderSwapPills(ht.hotelKey, ht.hotel.id, ht.nights)}
            <div class="booking-links-row">
              ${(ht.secondaryLinks || []).map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">${l.label}</a>`).join('')}
            </div>
          </details>
        </div>
      </article>
    `;
  };

  const parts = [];

  // Stop 1: Saigon Start
  const s1 = findHotel('ht_sgn_start');
  if (s1) {
    parts.push(renderStandardStop(1, 'Saigon Start (nur Eltern)', 'saigon', '🛬 Ankunft DE → SGN', null, s1));
  } else {
    parts.push(`
      <article class="itinerary-stop-card border-saigon is-skipped-stop">
        <div class="stop-header-row"><span class="priority-badge badge-neutral">Etappe 1 · Direkt weiter</span><span class="nights-badge">0 Nächte</span></div>
        <h3>Saigon (direkter Weiterflug am 17.01.)</h3>
        <p class="stop-skipped-note">✈️ Eltern fliegen am 17.01. direkt weiter nach Da Nang (mind. 4–5 Std. Puffer einplanen!) → +1 Nacht in Da Nang!</p>
      </article>
    `);
  }

  // Stop 2: Da Nang
  parts.push(renderStandardStop(2, 'Da Nang (Eltern Hotel · Jurek 0 €)', 'danang', '🏖️ Vietnam-Start zu dritt', findLeg('tr_sgn_dad'), findHotel('ht_danang')));

  // Stop 3: Singapur
  parts.push(renderStandardStop(3, 'Singapur (2 getrennte Zimmer)', 'singapur', '🦁 Alle 3 · vor CNY', findLeg('tr_dad_sin'), findHotel('ht_singapur')));

  // Stop 4: Kuala Lumpur
  parts.push(renderStandardStop(4, 'Kuala Lumpur (inkl. 🏮 Neujahr 6.2.)', 'kl', zdState.thu11 ? '🏙️ 10N · Do-Trick aktiv!' : '🏙️ 9N', findLeg('tr_sin_kul'), findHotel('ht_kl')));

  // Stop 5: Brunei (split hotel cards side-by-side / stacked)
  const bp = findHotel('ht_brunei_parents');
  const bj = findHotel('ht_brunei_jurek');
  const bCheckedAll = Boolean(zdState.checked[bp.id]) && Boolean(zdState.checked[bj.id]);
  const bDr = 'dr_brunei';
  const bScaledNote = bp.nights !== 4
    ? `<div class="hotel-inline-note">ℹ️ Live-Preise für 4N geprüft – hier anteilig auf <strong>${bp.nights}N (11.–14.02.)</strong> gerechnet!</div>`
    : '';
  parts.push(`
    ${renderTransportCard(findLeg('tr_kul_bwn'))}
    <article class="itinerary-stop-card border-brunei ${bCheckedAll ? 'is-booked-card' : ''}">
      ${renderMedia(bp.hotel, `Etappe 5 · ${bp.nights}N Brunei`)}
      <div class="stop-card-body">
        <div class="stop-header-row">
          <span class="priority-badge badge-teal">🕌 Alle 3 · Sultanat Borneo</span>
          <span class="zudritt-deal-tag">Getrennte Hotel-Wahl!</span>
          <span class="nights-badge">${bp.nights} Nächte</span>
        </div>
        <h3>Brunei (${formatDateShortDe(bp.checkIn)} – ${formatDateShortDe(bp.checkOut)}2027)</h3>
        ${bScaledNote}

        <div class="zudritt-brunei-grid">
          <div class="selected-hotel-box ${zdState.checked[bp.id] ? 'is-booked-sub' : ''}">
            <div class="selected-hotel-top">
              <strong>👨‍👩 Eltern: ${bp.hotel.name}</strong>
              <span class="selected-hotel-cost">${formatEur(bp.totalEur)}</span>
            </div>
            <div class="hotel-address-box"><div>${bp.hotel.meals} · ${bp.hotel.highlight}</div></div>
            <div class="primary-book-row" style="margin-top:8px;">
              <a href="${bp.primaryUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${bp.primaryLabel}</a>
              <label class="booking-check-label">
                <input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${bp.id}" ${zdState.checked[bp.id] ? 'checked' : ''} />
                <span>${zdState.checked[bp.id] ? '✅ OK' : 'Abhaken'}</span>
              </label>
            </div>
          </div>

          <div class="selected-hotel-box ${zdState.checked[bj.id] ? 'is-booked-sub' : ''}">
            <div class="selected-hotel-top">
              <strong>🎒 Jurek (1P): ${bj.hotel.name}</strong>
              <span class="selected-hotel-cost">${formatEur(bj.totalEur)}</span>
            </div>
            <div class="hotel-address-box"><div>${bj.hotel.meals} · ${bj.hotel.highlight}</div></div>
            <div class="primary-book-row" style="margin-top:8px;">
              <a href="${bj.primaryUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${bj.primaryLabel}</a>
              <label class="booking-check-label">
                <input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${bj.id}" ${zdState.checked[bj.id] ? 'checked' : ''} />
                <span>${zdState.checked[bj.id] ? '✅ OK' : 'Abhaken'}</span>
              </label>
            </div>
          </div>
        </div>

        <details class="more-options-drawer no-print" data-zd-drawer="${bDr}" ${openDrawers.has(bDr) ? 'open' : ''}>
          <summary>🔄 Hotels in Brunei tauschen (Eltern / Jurek)</summary>
          <div style="font-size:0.84rem;font-weight:700;margin-top:8px;">Eltern (2P):</div>
          ${renderSwapPills('brunei_parents', bp.hotel.id, bp.nights)}
          <div style="font-size:0.84rem;font-weight:700;margin-top:8px;">Jurek (1P):</div>
          ${renderSwapPills('brunei_jurek', bj.hotel.id, bj.nights)}
        </details>
      </div>
    </article>
  `);

  // Stop 6: Saigon End + Jurek solo return flight
  parts.push(renderStandardStop(6, 'Saigon Abschied (2 getrennte Zimmer)', 'saigon', '🛫 Heimflug Eltern 15.02.', findLeg('tr_bwn_sgn'), findHotel('ht_sgn_end')));
  parts.push(renderTransportCard(findLeg('tr_sgn_dad_jurek')));

  container.innerHTML = parts.join('');
}

function renderChecklist() {
  const tbody = document.getElementById('zd-checklist-tbody');
  const cardsHost = document.getElementById('zd-checklist-cards');
  const queue = buildBookingQueue(zdState);
  const t = computeTotals(zdState);

  if (tbody) {
    tbody.innerHTML = queue.map((q) => `
      <tr class="${q.checked ? 'row-booked' : ''}">
        <td>${q.dateText.split(' ·')[0]}</td>
        <td><strong>${q.title}</strong></td>
        <td><strong>${formatEur(q.priceEur)}</strong></td>
        <td><span class="pay-badge-fx">💳 ${q.currency}</span></td>
        <td><a href="${q.primaryUrl}" target="_blank" rel="noopener" class="table-book-link">Öffnen ↗</a></td>
        <td><input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${q.key}" ${q.checked ? 'checked' : ''} aria-label="${q.title} gebucht" /></td>
      </tr>
    `).join('') + `
      <tr class="table-sum-row">
        <td colspan="2"><strong>Gesamt Vorab (alle 3 zusammen)</strong></td>
        <td colspan="4"><strong>${formatEur(t.grandTotal)}</strong> <small>(Eltern ${formatEur(t.parentsTotal)} · Jurek ${formatEur(t.jurekGross)} brutto / ${formatEur(t.jurekNet)} netto)</small></td>
      </tr>
    `;
  }

  if (cardsHost) {
    cardsHost.innerHTML = queue.map((q) => `
      <div class="mc-card ${q.checked ? 'is-booked-card' : ''}">
        <div class="mc-card-top">
          <div class="mc-info">
            <div class="mc-date">📅 ${q.dateText}</div>
            <div class="mc-title">${q.title}</div>
          </div>
          <div class="mc-price">${formatEur(q.priceEur)}</div>
        </div>
        <div class="mc-card-bottom">
          <span class="pay-badge-fx">💳 in ${q.currency}</span>
          <div class="mc-actions">
            <a href="${q.primaryUrl}" target="_blank" rel="noopener" class="table-book-link">Öffnen ↗</a>
            <label class="mc-check-wrap">
              <input type="checkbox" class="booking-checkbox zd-check-input" data-zd-check="${q.key}" ${q.checked ? 'checked' : ''} />
              <span>${q.checked ? 'OK' : 'Abhaken'}</span>
            </label>
          </div>
        </div>
      </div>
    `).join('') + `
      <div class="mc-sum-card">
        <div><strong>Gesamt Vorab (alle 3)</strong></div>
        <div class="mc-sum-val">${formatEur(t.grandTotal)}</div>
        <small>Eltern ${formatEur(t.parentsTotal)} · Jurek ${formatEur(t.jurekGross)} brutto (${formatEur(t.jurekNet)} netto)</small>
      </div>
    `;
  }
}

function buildWhatsAppText() {
  const t = computeTotals(zdState);
  const h = sanitizeHotels(zdState.hotels);
  return [
    'Hallo Mutti & Papi! 👨‍👩‍👦✈️',
    'Ich habe die Live-Preise für uns zu dritt (ab Da Nang, jeder eigenes Zimmer / Schlafzimmer) geprüft:',
    '',
    zdState.thu11
      ? '🔥 Super-Trick: Wenn wir Do 11.02. statt Mi 10.02. nach Brunei fliegen (AirAsia 13:35), sparen wir ca. 600 € + haben 10N KL & 3N Brunei!'
      : 'Hinweis: Do 11.02. statt Mi 10.02. nach Brunei würde ca. 600 € sparen!',
    `• Da Nang (${t.sch.dadNights}N, Eltern): ${ZD_HOTELS[h.danang].name}`,
    `• Singapur (${t.sch.sinNights}N, 2 Z.): ${ZD_HOTELS[h.singapur].name}`,
    `• KL (${t.sch.klNights}N): ${ZD_HOTELS[h.kl].name}`,
    `• Brunei (${t.sch.bwnNights}N): Eltern ${ZD_HOTELS[h.brunei_parents].name} · Jurek ${ZD_HOTELS[h.brunei_jurek].name}`,
    `• Royal Brunei BI 383 am So 14.02. (18:50→19:45) live bestätigt: 586 € für alle 3 inkl. Gepäck!`,
    '',
    `Gesamt Flüge + Zug + Hotels (alle 3): ca. ${formatEur(t.grandTotal)}`,
    `(Eltern 2P: ca. ${formatEur(t.parentsTotal)} · Jurek 1P: ca. ${formatEur(t.jurekGross)})`,
    '',
    '✅ Sagt mir kurz, ob das so passt – dann buche ich alles direkt durch (Sparkasse 1 % o. eure DKB 0 % falls Aktiv, immer in Landeswährung)!'
  ].join('\n');
}

function buildPrepWhatsAppText() {
  return [
    'Hallo Mutti & Papi! ❤️',
    'Für unsere Zu-dritt-Buchung (KTMB-Zug 01.02. & Royal Brunei BI 383 sind schon live!) brauche ich nur kurz:',
    '1️⃣ Fotos der Datenseiten beider Reisepässe (mind. gültig bis Aug 2027).',
    '2️⃣ Kurzes Go zu den gewählten Hotels (besonders ob KL Suite oder 2 Hotelzimmer & Do 11.02. nach Brunei ok sind).',
    '',
    'Danach buche ich euch alles komplett durch! ✈️🌴'
  ].join('\n');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function copyFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

function renderAllZd() {
  renderPresetsAndSummary();
  renderPrepBar();
  renderAssistant();
  renderItinerary();
  renderChecklist();
}

function setupZdListeners() {
  document.addEventListener('click', (e) => {
    const presetBtn = e.target.closest('[data-zd-preset]');
    if (presetBtn) {
      const k = presetBtn.dataset.zdPreset;
      if (ZD_PRESETS[k]) {
        zdState.preset = k;
        zdState.hotels = { ...ZD_PRESETS[k].hotels };
        saveZdState();
        renderAllZd();
      }
      return;
    }

    const swapBtn = e.target.closest('[data-zd-swap-key]');
    if (swapBtn) {
      const key = swapBtn.dataset.zdSwapKey;
      const id = swapBtn.dataset.zdSwapId;
      if (ZD_STAGE_OPTIONS[key] && ZD_STAGE_OPTIONS[key].includes(id) && ZD_HOTELS[id]) {
        zdState.hotels[key] = id;
        zdState.preset = detectActivePreset(zdState);
        saveZdState();
        renderAllZd();
        showToast(`Gewechselt: ${ZD_HOTELS[id].name.split(' (')[0]}`);
      }
      return;
    }

    const doneBtn = e.target.closest('[data-zd-complete]');
    if (doneBtn) {
      const key = doneBtn.dataset.zdComplete;
      if (key) {
        zdState.checked[key] = true;
        zdState.lastCompletedKey = key;
        saveZdState();
        renderAllZd();
        showToast('Abgehakt! Weiter zum nächsten Schritt ✓');
      }
      return;
    }

    const undoBtn = e.target.closest('[data-zd-undo]');
    if (undoBtn && zdState.lastCompletedKey) {
      delete zdState.checked[zdState.lastCompletedKey];
      zdState.lastCompletedKey = null;
      saveZdState();
      renderAllZd();
      showToast('Letzten Schritt wieder geöffnet ↶');
      return;
    }

    if (e.target.closest('#zd-wa-prep-btn')) {
      window.open(`https://wa.me/?text=${encodeURIComponent(buildPrepWhatsAppText())}`, '_blank', 'noopener');
    }
  });

  document.addEventListener('change', (e) => {
    const prepCb = e.target.closest('[data-zd-prep]');
    if (prepCb) {
      const k = prepCb.dataset.zdPrep;
      if (k === 'passports' || k === 'dkb' || k === 'anchors') {
        if (!isPlainObject(zdState.prep)) zdState.prep = sanitizePrep(null);
        zdState.prep[k] = Boolean(prepCb.checked);
        saveZdState();
        renderPrepBar();
      }
      return;
    }

    const cb = e.target.closest('[data-zd-check]');
    if (cb) {
      const k = cb.dataset.zdCheck;
      if (cb.checked) {
        zdState.checked[k] = true;
        zdState.lastCompletedKey = k;
      } else {
        delete zdState.checked[k];
        if (zdState.lastCompletedKey === k) zdState.lastCompletedKey = null;
      }
      saveZdState();
      renderAllZd();
    }
  });

  const bindToggle = (id, stateKey) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', (e) => {
        zdState[stateKey] = Boolean(e.target.checked);
        saveZdState();
        renderAllZd();
      });
    }
  };
  bindToggle('zd-toggle-thu11', 'thu11');
  bindToggle('zd-toggle-sg4', 'sg4');
  bindToggle('zd-toggle-direct17', 'direct17');
  bindToggle('zd-toggle-backpack', 'backpackOnly');
  bindToggle('zd-toggle-visarun', 'offsetVisaRun');
  bindToggle('zd-toggle-rent', 'offsetRent');

  const waShareBtn = document.getElementById('zd-wa-share-btn');
  if (waShareBtn) {
    waShareBtn.addEventListener('click', () => {
      window.open(`https://wa.me/?text=${encodeURIComponent(buildWhatsAppText())}`, '_blank', 'noopener');
    });
  }

  const copyWaBtn = document.getElementById('zd-copy-wa-btn');
  if (copyWaBtn) {
    copyWaBtn.addEventListener('click', async () => {
      const text = buildWhatsAppText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showToast('WhatsApp-Text kopiert 📋');
          return;
        }
      } catch (e) { /* fallback */ }
      showToast(copyFallback(text) ? 'WhatsApp-Text kopiert 📋' : 'Bitte manuell kopieren.');
    });
  }

  const printBtn = document.getElementById('zd-print-btn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  const resetBtn = document.getElementById('zd-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (typeof window.confirm === 'function' && !window.confirm('Alle Häkchen löschen und auf „Smart Best-Deal“ zurücksetzen?')) return;
      zdState = {
        ...ZD_DEFAULT_STATE,
        hotels: { ...ZD_PRESETS.smart_deal.hotels },
        checked: {},
        prep: { passports: false, dkb: false, anchors: false },
        lastCompletedKey: null
      };
      saveZdState();
      renderAllZd();
      showToast('Zurückgesetzt auf „Smart Best-Deal“');
    });
  }
}

function initZdThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  const apply = (mode) => {
    const isDark = mode !== 'light';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    if (btn) {
      btn.textContent = isDark ? '☀️ Hell' : '🌙 Dark';
      btn.setAttribute('aria-pressed', String(isDark));
    }
  };
  let stored = null;
  try { stored = localStorage.getItem(ZD_THEME_KEY); } catch (e) { stored = null; }
  apply(stored === 'light' ? 'light' : 'dark');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(ZD_THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initZdThemeToggle();
  renderAllZd();
  setupZdListeners();
});
