/* Jureks privater Solo-Mitreise-Plan 2027 (ab Da Nang / DAD)
 * Speichert ausschließlich lokal in localStorage – KEINE Firebase-Aufrufe!
 */
const JUREK_STORAGE_KEY = 'asien_reise_2027_jurek_v1';

const JUREK_HOTELS = {
  // Singapur (27.01. – 01.02., 5N)
  st_signature_bugis: {
    id: 'st_signature_bugis',
    name: 'ST Signature Bugis Middle',
    city: 'Singapore',
    stars: '3★ Co-Living',
    rating: '4,2 / 5',
    rateEur: 72,
    isBudget: true,
    image: null,
    placeholderIcon: '🛏️',
    placeholderNote: 'Smart-Kabine / Co-Living · nur 1 Min. zu Mercure Bugis',
    address: '21 Middle Road, Bugis, Singapur 188931',
    highlight: 'Super günstig für Singapur · 1 Min. zum Eltern-Hotel Mercure Bugis',
    meals: 'Ohne Frühstück (Albert Hawker nebenan)',
    bookingUrl: 'https://www.booking.com/hotel/sg/st-signature-bugis-middle-singapore.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/st-signature-bugis-middle/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ST+Signature+Bugis+Middle+21+Middle+Road+Singapore'
  },
  ibis_budget_bugis: {
    id: 'ibis_budget_bugis',
    name: 'ibis budget Singapore Bugis',
    city: 'Singapore',
    stars: '2★ Budget',
    rating: '3,9 / 5',
    rateEur: 82,
    isBudget: true,
    image: null,
    placeholderIcon: '🏨',
    placeholderNote: 'Klassisches kleines Privatzimmer · 2 Min. zu Mercure Bugis',
    address: '33 Middle Road, Bugis, Singapur 188942',
    highlight: 'Eigenes Bad, super Lage direkt auf der Middle Road',
    meals: 'Ohne Frühstück',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-budget-singapore-bugis.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-budget-singapore-bugis/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+budget+Singapore+Bugis+33+Middle+Road+Singapore'
  },
  ibis_albert: {
    id: 'ibis_albert',
    name: 'ibis Styles Singapore Albert',
    city: 'Singapore',
    stars: '3★+ (Eltern-Spar)',
    rating: '4,0 / 5',
    rateEur: 125,
    isBudget: false,
    image: 'assets/hotels/ibis_albert.jpg',
    address: '175 Albert Street, Bugis/Rochor, Singapur 189970',
    highlight: '2 Min. Rochor MRT · Außenpool (4. Stock)',
    meals: 'Frühstück buchbar',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-styles-singapore-albert.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-styles-singapore-albert/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Styles+Singapore+Albert+175+Albert+Street+Singapore'
  },
  mercure_bugis: {
    id: 'mercure_bugis',
    name: 'Mercure Singapore Bugis',
    city: 'Singapore',
    stars: '4★ (Eltern-Hotel)',
    rating: '4,2 / 5',
    rateEur: 165,
    isBudget: false,
    image: 'assets/hotels/mercure_bugis.jpg',
    address: '122 Middle Road, Bugis, Singapur 188973',
    highlight: '7. Stock Infinity-Pool · exakt das Eltern-Hotel',
    meals: 'Frühstück buchbar',
    bookingUrl: 'https://www.booking.com/hotel/sg/mercure-singapore-bugis.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/mercure-singapore-bugis/hotel/singapore-sg.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercure+Singapore+Bugis+122+Middle+Road+Singapore'
  },

  // Kuala Lumpur (01.02. – 10.02., 9N)
  ceylonz_kl: {
    id: 'ceylonz_kl',
    name: 'Ceylonz Suites Bukit Bintang',
    city: 'Kuala Lumpur',
    stars: 'Studio-Apartment',
    rating: '4,2 / 5',
    rateEur: 36,
    isBudget: true,
    image: null,
    placeholderIcon: '🏙️',
    placeholderNote: 'Rooftop-Infinity-Pool, Coworking-Lounge & Küche · Bukit Bintang',
    address: '3 Persiaran Raja Chulan, Bukit Bintang, 50200 KL',
    highlight: 'Top für Solo + Laptop: Pool, Sky-Gym, Küche & 8 Min. zum Jalan Alor (falls Living Signature auf Booking voll zeigt, dort direkt anderen Ceylonz-Anbieter oder Agoda wählen)',
    meals: 'Selbstversorger / Streetfood',
    bookingUrl: 'https://www.booking.com/hotel/my/ceylonz-suites-by-living-signature.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ceylonz-lifestyle-suites/hotel/kuala-lumpur-my.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ceylonz+Suites+Persiaran+Raja+Chulan+Kuala+Lumpur'
  },
  sleeping_lion: {
    id: 'sleeping_lion',
    name: 'Sleeping Lion Suites',
    city: 'Kuala Lumpur',
    stars: '4★ (Eltern-Hotel)',
    rating: '4,2 / 5',
    rateEur: 58,
    isBudget: false,
    image: 'assets/hotels/sleeping_lion.jpg',
    address: '5 Jalan Walter Granier, Bukit Bintang, 55100 KL',
    highlight: '37. Stock Infinity-Pool · direkt im Eltern-Hotel',
    meals: 'Frühstück buchbar',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/sleeping-lion-suites-bukit-bintang-h46950615/hotel/kuala-lumpur-my.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sleeping+Lion+Suites+5+Jalan+Walter+Granier+Kuala+Lumpur'
  },
  face_suites: {
    id: 'face_suites',
    name: 'The Face Suites / Platinum (KLCC)',
    city: 'Kuala Lumpur',
    stars: '5★ KLCC',
    rating: '4,4 / 5',
    rateEur: 75,
    isBudget: false,
    image: 'assets/hotels/face_suites.webp',
    address: '1020 Jalan Sultan Ismail, KLCC, 50250 KL',
    highlight: '51. Stock 38m-Pool mit direktem Petronas-Blick',
    meals: 'Optional / Cafés nebenan',
    bookingUrl: 'https://www.booking.com/hotel/my/the-face-suites.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/the-face-suites-kuala-lumpur/hotel/kuala-lumpur-my.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Face+Suites+1020+Jalan+Sultan+Ismail+Kuala+Lumpur'
  },

  // Brunei (10.02. – 14.02., 4N)
  badiah_brunei: {
    id: 'badiah_brunei',
    name: "Badi'ah Hotel",
    city: 'Bandar Seri Begawan',
    stars: '3★ Solo-Budget',
    rating: '4,1 / 5',
    rateEur: 48,
    isBudget: true,
    image: null,
    placeholderIcon: '🕌',
    placeholderNote: 'Außenpool & Zentrumsnähe · günstigstes solides Brunei-Hotel',
    address: 'Mile 1 1/4, Jalan Tutong, Bandar Seri Begawan',
    highlight: 'Außenpool, sauber & fair gepreist für Brunei-Verhältnisse',
    meals: 'Frühstück buchbar',
    bookingUrl: 'https://www.booking.com/hotel/bn/badi-ah.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/badiah-hotel/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Badiah+Hotel+Bandar+Seri+Begawan+Brunei'
  },
  rizqun: {
    id: 'rizqun',
    name: 'The Rizqun International Hotel',
    city: 'Bandar Seri Begawan',
    stars: '4★+ (Eltern-Spar)',
    rating: '4,3 / 5',
    rateEur: 82,
    isBudget: false,
    image: null,
    placeholderIcon: '🏬',
    placeholderNote: 'Direkt an The Mall (Gadong) · Außenpool & großes Frühstück',
    address: 'Abdul Razak Complex, Gadong, Bandar Seri Begawan',
    highlight: 'Direkt an Mall & Nachtmarkt – Hinweis: falls Booking voll zeigt, Agoda prüfen',
    meals: 'Frühstück inkl.',
    bookingUrl: 'https://www.booking.com/hotel/bn/po-the-rizqun-international-hotel.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/the-rizqun-international-hotel-h98899575/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rizqun+International+Hotel+Gadong+Brunei'
  },
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam',
    city: 'Bandar Seri Begawan',
    stars: '4★+ (Eltern-Hotel)',
    rating: '4,4 / 5',
    rateEur: 92,
    isBudget: false,
    image: 'assets/hotels/radisson_brunei.jpg',
    address: 'Jalan Tasek, Bandar Seri Begawan BS8211',
    highlight: 'Exakt das Eltern-Hotel · Pool & 5 Min. zur goldenen Moschee',
    meals: 'Frühstück inkl./buchbar',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/radisson-hotel-brunei/hotel/bandar-seri-begawan-bn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Radisson+Hotel+Brunei+Darussalam+Jalan+Tasek'
  },

  // Saigon Abschied (14.02. – 15.02., 1N)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    city: 'Ho Chi Minh City',
    stars: '4★ (Eltern-Hotel)',
    rating: '4,2 / 5',
    rateEur: 68,
    isBudget: true,
    image: 'assets/hotels/ibis_saigon.jpg',
    address: '2 Hong Ha St, Tan Binh, Saigon',
    highlight: '5 Min. zum Terminal · Rooftop-Pool & direkt bei Mutti & Papi',
    meals: 'Frühstück inkl./buchbar',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-saigon-airport_2/hotel/ho-chi-minh-city-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Saigon+Airport+2+Hong+Ha'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    city: 'Ho Chi Minh City',
    stars: '5★ Komfort',
    rating: '4,5 / 5',
    rateEur: 98,
    isBudget: false,
    image: null,
    placeholderIcon: '🏊',
    placeholderNote: '50m-Pool · ca. 5 Min. zum Terminal SGN',
    address: '18E Cong Hoa St, Tan Binh, Saigon',
    highlight: 'Große Zimmer & 50m-Pool',
    meals: 'Frühstück buchbar',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/holiday-inn-hotel-and-suites-saigon-airport/hotel/ho-chi-minh-city-vn.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Suites+Saigon+Airport+18E+Cong+Hoa'
  }
};

const JUREK_STAGES = [
  {
    id: 'sin',
    airport: 'SIN',
    shortLabel: '🦁 Singapur',
    cityLabel: 'Singapur',
    startDate: '2027-01-27',
    endDate: '2027-02-01',
    nights: 5,
    pocketPerDay: 35,
    currency: 'SGD',
    colorKey: 'singapur',
    budgetHotel: 'st_signature_bugis',
    parentHotel: 'mercure_bugis',
    hotelOptions: ['st_signature_bugis', 'ibis_budget_bugis', 'ibis_albert', 'mercure_bugis'],
    cardTip: 'In SGD zahlen (Sparkasse 1 % / TF Bank 0 %), nie BIDV & nie EUR!'
  },
  {
    id: 'kul',
    airport: 'KUL',
    shortLabel: '🏙️ Kuala Lumpur',
    cityLabel: 'Kuala Lumpur (inkl. 🏮 CNY 6.2.)',
    startDate: '2027-02-01',
    endDate: '2027-02-10',
    nights: 9,
    pocketPerDay: 25,
    currency: 'MYR',
    colorKey: 'kl',
    budgetHotel: 'ceylonz_kl',
    parentHotel: 'sleeping_lion',
    hotelOptions: ['ceylonz_kl', 'sleeping_lion', 'face_suites'],
    cardTip: 'In MYR zahlen (Sparkasse 1 % / TF Bank 0 %). Grab läuft weiter!'
  },
  {
    id: 'bwn',
    airport: 'BWN',
    shortLabel: '🕌 Brunei',
    cityLabel: 'Brunei (Bandar Seri Begawan)',
    startDate: '2027-02-10',
    endDate: '2027-02-14',
    nights: 4,
    pocketPerDay: 25,
    currency: 'BND',
    colorKey: 'brunei',
    budgetHotel: 'badiah_brunei',
    parentHotel: 'radisson_brunei',
    hotelOptions: ['badiah_brunei', 'rizqun', 'radisson_brunei'],
    cardTip: 'In BND zahlen (= SGD 1:1). Vor Ort Taxi-App Dart nutzen!'
  },
  {
    id: 'sgn',
    airport: 'SGN',
    shortLabel: '👋 Saigon Abschied',
    cityLabel: 'Saigon (letzte Nacht + Abschied)',
    startDate: '2027-02-14',
    endDate: '2027-02-15',
    nights: 1,
    pocketPerDay: 20,
    currency: 'VND',
    colorKey: 'saigon',
    budgetHotel: 'ibis_saigon',
    parentHotel: 'ibis_saigon',
    hotelOptions: ['ibis_saigon', 'holiday_inn_sgn'],
    cardTip: 'In Vietnam wieder einfach BIDV / VietQR (0 €) nutzen!'
  }
];

const JUREK_PRESETS = {
  kl_only: {
    label: '🔥 Nur KL-Woche · Budget-Favorit',
    desc: '01.–10.02. (9N): günstigstes Solo-Setup mit Studio-Apartment & 1 Woche KL + Neujahr!',
    stages: { sin: false, kul: true, bwn: false, sgn: false },
    hotels: { sin: 'st_signature_bugis', kul: 'ceylonz_kl', bwn: 'badiah_brunei', sgn: 'ibis_saigon' }
  },
  kl_brunei: {
    label: '🌴 KL + Brunei + SGN-Abschied',
    desc: 'Ohne teures Singapur, aber inkl. Brunei, Sonntags-Direktflug BI 383 & Abschied in Saigon!',
    stages: { sin: false, kul: true, bwn: true, sgn: true },
    hotels: { sin: 'st_signature_bugis', kul: 'ceylonz_kl', bwn: 'badiah_brunei', sgn: 'ibis_saigon' }
  },
  all_budget: {
    label: '🚀 Alle 4 Länder · Solo-Budget',
    desc: '27.01.–15.02. (19N): überall dabei, aber mit günstigen Solo-Hotels/Apartments!',
    stages: { sin: true, kul: true, bwn: true, sgn: true },
    hotels: { sin: 'st_signature_bugis', kul: 'ceylonz_kl', bwn: 'badiah_brunei', sgn: 'ibis_saigon' }
  },
  all_parents: {
    label: '🏨 Alle 4 Länder · Eltern-Hotels',
    desc: '27.01.–15.02. (19N): 1:1 dieselben Hotels wie Mutti & Papi (eigenes Zimmer).',
    stages: { sin: true, kul: true, bwn: true, sgn: true },
    hotels: { sin: 'mercure_bugis', kul: 'sleeping_lion', bwn: 'radisson_brunei', sgn: 'ibis_saigon' }
  }
};

function formatEur(num) {
  return `${Math.round(num).toLocaleString('de-DE')} €`;
}

function formatDateDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const parts = iso.split('-');
  return parts.length === 3 ? `${parts[2]}.${parts[1]}.${parts[0]}` : iso;
}

function formatDateShortDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const parts = iso.split('-');
  return parts.length === 3 ? `${parts[2]}.${parts[1]}.` : iso;
}

function buildSoloFlightsUrl(from, to, dateIso) {
  const params = new URLSearchParams({
    q: `Flights from ${from} to ${to} on ${dateIso} 1 adult one way`,
    hl: 'de'
  });
  return `https://www.google.com/travel/flights?${params.toString()}`;
}

function buildSoloBookingUrl(hotel, checkIn, checkOut) {
  return `${hotel.bookingUrl}?checkin=${checkIn}&checkout=${checkOut}&group_adults=1&no_rooms=1&group_children=0`;
}

function buildSoloAgodaUrl(hotel, checkIn, nights) {
  return `${hotel.agodaUrl}?checkIn=${checkIn}&los=${nights}&adults=1&rooms=1`;
}

function makeLeg(id, from, to, dateIso, opts) {
  const bp = Boolean(opts.backpackOnly);
  const price = opts.flatPrice != null
    ? opts.flatPrice
    : (bp ? opts.priceBackpack : opts.priceChecked);
  return {
    id,
    from,
    to,
    isTrain: Boolean(opts.isTrain),
    icon: opts.isTrain ? '🚆' : '✈️',
    title: opts.title,
    dateIso,
    dateText: formatDateDe(dateIso) + (opts.dateExtra ? ` · ${opts.dateExtra}` : ''),
    meta: opts.meta,
    priceEur: price,
    currency: opts.currency,
    tetWarning: opts.tetWarning || '',
    tip: opts.tip || '',
    links: opts.links || [{ label: '🔎 Google Flights', url: buildSoloFlightsUrl(from, to, dateIso) }]
  };
}

function buildLegPair(from, to, dateIso, backpackOnly) {
  const key = `${from}_${to}`;
  switch (key) {
    case 'DAD_SIN':
      return makeLeg('j_dad_sin', 'DAD', 'SIN', dateIso, {
        backpackOnly,
        priceBackpack: 85,
        priceChecked: 110,
        title: 'Flug: Da Nang (DAD) → Singapur (SIN)',
        meta: 'ca. 2h 50m direkt · VietJet / Scoot / Singapore Air / VNA',
        currency: 'VND',
        tip: backpackOnly ? 'Handgepäck-Tarif (7 kg) – spart ca. 25 €.' : 'Inkl. ca. 20 kg Aufgabegepäck.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('DAD', 'SIN', dateIso) },
          { label: 'Scoot ↗', url: 'https://www.flyscoot.com/en' },
          { label: 'VietJet ↗', url: 'https://www.vietjetair.com/en' }
        ]
      });
    case 'SIN_DAD':
      return makeLeg('j_sin_dad', 'SIN', 'DAD', dateIso, {
        backpackOnly,
        priceBackpack: 80,
        priceChecked: 105,
        title: 'Rückflug: Singapur (SIN) → Da Nang (DAD)',
        meta: 'ca. 2h 45m direkt · Scoot / VietJet / Singapore Air',
        currency: 'SGD',
        tip: backpackOnly ? 'Handgepäck-Tarif (7 kg) – spart ca. 25 €.' : 'Inkl. ca. 20 kg Aufgabegepäck.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('SIN', 'DAD', dateIso) },
          { label: 'Scoot ↗', url: 'https://www.flyscoot.com/en' }
        ]
      });
    case 'DAD_KUL':
      return makeLeg('j_dad_kul', 'DAD', 'KUL', dateIso, {
        backpackOnly,
        priceBackpack: 70,
        priceChecked: 95,
        title: 'Flug: Da Nang (DAD) → Kuala Lumpur (KUL)',
        meta: 'ca. 2h 55m direkt · AirAsia (3× täglich) / Batik Air / Malaysia Airlines',
        currency: 'VND',
        tip: backpackOnly ? 'AirAsia nur mit 7 kg Rucksack = günstigste Option!' : 'Inkl. 20 kg Aufgabegepäck.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('DAD', 'KUL', dateIso) },
          { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
        ]
      });
    case 'KUL_DAD':
      return makeLeg('j_kul_dad', 'KUL', 'DAD', dateIso, {
        backpackOnly,
        priceBackpack: 85,
        priceChecked: 110,
        title: 'Rückflug: Kuala Lumpur (KUL) → Da Nang (DAD)',
        meta: 'ca. 2h 50m direkt · AirAsia / Batik Air / Malaysia Airlines',
        currency: 'MYR',
        tetWarning: '🏮 Post-Tết (10.02.2027): Früh buchen!',
        tip: backpackOnly ? 'Handgepäck-Tarif (7 kg) – spart ca. 25 €. In MYR zahlen (Sparkasse 1 % / TF Bank 0 %).' : 'Inkl. ca. 20 kg Gepäck. In MYR zahlen (Sparkasse 1 % / TF Bank 0 %).',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('KUL', 'DAD', dateIso) },
          { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
        ]
      });
    case 'DAD_BWN':
      return makeLeg('j_dad_bwn', 'DAD', 'BWN', dateIso, {
        backpackOnly,
        priceBackpack: 130,
        priceChecked: 165,
        title: 'Flug: Da Nang (DAD) → Brunei (BWN, via KUL)',
        meta: '1 Umstieg in Kuala Lumpur (ca. 6–8 Std.) · AirAsia / Royal Brunei',
        currency: 'VND',
        tip: 'Tipp: Mit der KL-Woche davor teilst du die Strecke entspannt auf!',
        links: [{ label: '🔎 Google Flights', url: buildSoloFlightsUrl('DAD', 'BWN', dateIso) }]
      });
    case 'BWN_DAD':
      return makeLeg('j_bwn_dad', 'BWN', 'DAD', dateIso, {
        backpackOnly,
        priceBackpack: 155,
        priceChecked: 185,
        title: 'Rückflug: Brunei (BWN) → Da Nang (DAD, via KUL/SGN)',
        meta: '1 Umstieg · Tipp: „Saigon Abschied“ aktivieren für Sonntags-Direktflug BI 383!',
        currency: 'BND',
        tetWarning: '🏮 Rückflug kurz nach Tết – früh buchen!',
        tip: backpackOnly ? 'Handgepäck-Tarif (7 kg) – spart ca. 30 €.' : 'Inkl. Aufgabegepäck.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('BWN', 'DAD', dateIso) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
        ]
      });
    case 'DAD_SGN':
      return makeLeg('j_dad_sgn', 'DAD', 'SGN', dateIso, {
        backpackOnly,
        priceBackpack: 45,
        priceChecked: 65,
        title: 'Inlandsflug: Da Nang (DAD) → Saigon (SGN)',
        meta: 'ca. 1h 25m direkt · Vietnam Airlines / VietJet',
        currency: 'VND',
        tip: backpackOnly ? 'Inland (7 kg) per BIDV / VietQR (0 €) buchen!' : 'Inland inkl. Gepäck per BIDV / VietQR (0 €) buchen!',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('DAD', 'SGN', dateIso) },
          { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
        ]
      });
    case 'SGN_DAD':
      return makeLeg('j_sgn_dad', 'SGN', 'DAD', dateIso, {
        backpackOnly,
        priceBackpack: 55,
        priceChecked: 75,
        title: 'Inlandsflug zurück: Saigon (SGN) → Da Nang (DAD)',
        meta: 'ca. 1h 25m direkt · Vietnam Airlines / VietJet',
        currency: 'VND',
        tetWarning: '🏮 Post-Tết-Woche (15.02.2027) – früh buchen!',
        tip: 'Per BIDV / VietQR (0 €) buchen; VNA verlangt 0 € Kartengebühr.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('SGN', 'DAD', dateIso) },
          { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
        ]
      });
    case 'SIN_KUL':
      return makeLeg('j_sin_kul_train', 'SIN', 'KUL', dateIso, {
        isTrain: true,
        backpackOnly,
        flatPrice: 23,
        title: 'Zug: Singapur → Kuala Lumpur (KL Sentral)',
        dateExtra: '2 separate Tickets buchen',
        meta: 'Grenzshuttle + ETS-Zug (ca. 4,5–5 Std. gesamt) – inkl. Gepäck!',
        currency: 'MYR',
        tip: 'Mit Mutti & Papi zusammen im selben Zug sitzen!',
        links: [
          { label: '🚆 KTMB Tickets ↗', url: 'https://online.ktmb.com.my/' },
          { label: '✈️ Flug-Backup', url: buildSoloFlightsUrl('SIN', 'KUL', dateIso) }
        ]
      });
    case 'KUL_BWN':
      return makeLeg('j_kul_bwn', 'KUL', 'BWN', dateIso, {
        backpackOnly,
        priceBackpack: 60,
        priceChecked: 80,
        title: 'Flug: Kuala Lumpur (KUL) → Brunei (BWN)',
        meta: 'ca. 2h 20m direkt · AirAsia / Royal Brunei',
        currency: 'MYR',
        tip: backpackOnly ? 'Handgepäck-Tarif (7 kg) – spart ca. 20 €. In MYR direkt bei AirAsia buchen.' : 'Inkl. Gepäck. In MYR direkt bei AirAsia buchen.',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('KUL', 'BWN', dateIso) },
          { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
        ]
      });
    case 'BWN_SGN':
      return makeLeg('j_bwn_sgn', 'BWN', 'SGN', dateIso, {
        backpackOnly,
        flatPrice: 135,
        title: 'Flug: Brunei (BWN) → Saigon (SGN) · BI 383 DIREKT!',
        dateExtra: '18:50 → 19:45 (Sonntags-Direktflug)',
        meta: 'ca. 1h 55m direkt · Royal Brunei A320neo (Full-Service inkl. Gepäck)',
        currency: 'BND',
        tip: 'Exakt derselbe Sonntag-Direktflug wie Mutti & Papi!',
        links: [
          { label: '🔎 Google Flights', url: buildSoloFlightsUrl('BWN', 'SGN', dateIso) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
        ]
      });
    default:
      return makeLeg(`j_${from}_${to}`, from, to, dateIso, {
        backpackOnly,
        priceBackpack: 100,
        priceChecked: 125,
        title: `Flug: ${from} → ${to}`,
        meta: 'Direkt-/Umsteigeverbindung prüfen',
        currency: 'EUR'
      });
  }
}

function buildJurekTransportLegs(state) {
  const active = JUREK_STAGES.filter((s) => Boolean(state.stages[s.id]));
  if (active.length === 0) return [];

  const legs = [];
  const bp = Boolean(state.backpackOnly);

  // Outbound from Da Nang to first active stage
  legs.push(buildLegPair('DAD', active[0].airport, active[0].startDate, bp));

  // Transitions between consecutive active stages
  for (let i = 0; i < active.length - 1; i++) {
    const prev = active[i];
    const next = active[i + 1];
    if (prev.endDate === next.startDate) {
      legs.push(buildLegPair(prev.airport, next.airport, next.startDate, bp));
    } else {
      // Gap between active stages: fly back home to Da Nang, then out again!
      legs.push(buildLegPair(prev.airport, 'DAD', prev.endDate, bp));
      legs.push(buildLegPair('DAD', next.airport, next.startDate, bp));
    }
  }

  // Final return back to Da Nang
  const last = active[active.length - 1];
  legs.push(buildLegPair(last.airport, 'DAD', last.endDate, bp));

  return legs;
}

const DEFAULT_JUREK_STATE = {
  stages: { ...JUREK_PRESETS.kl_only.stages },
  hotels: { ...JUREK_PRESETS.kl_only.hotels },
  backpackOnly: true,
  offsetVisaRun: true,
  offsetRent: false,
  checked: {}
};

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function sanitizeJurekHotels(rawHotels) {
  const clean = { ...DEFAULT_JUREK_STATE.hotels };
  if (!isPlainObject(rawHotels)) return clean;
  JUREK_STAGES.forEach((stage) => {
    const candidate = rawHotels[stage.id];
    if (typeof candidate === 'string' && stage.hotelOptions.includes(candidate) && JUREK_HOTELS[candidate]) {
      clean[stage.id] = candidate;
    }
  });
  return clean;
}

function loadJurekState() {
  try {
    const raw = localStorage.getItem(JUREK_STORAGE_KEY);
    if (!raw) {
      return {
        stages: { ...DEFAULT_JUREK_STATE.stages },
        hotels: { ...DEFAULT_JUREK_STATE.hotels },
        backpackOnly: true,
        offsetVisaRun: true,
        offsetRent: false,
        checked: {}
      };
    }
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) {
      return {
        stages: { ...DEFAULT_JUREK_STATE.stages },
        hotels: { ...DEFAULT_JUREK_STATE.hotels },
        backpackOnly: true,
        offsetVisaRun: true,
        offsetRent: false,
        checked: {}
      };
    }
    const cleanStages = { ...DEFAULT_JUREK_STATE.stages };
    if (isPlainObject(parsed.stages)) {
      JUREK_STAGES.forEach((stage) => {
        if (stage.id in parsed.stages) cleanStages[stage.id] = Boolean(parsed.stages[stage.id]);
      });
    }
    return {
      stages: cleanStages,
      hotels: sanitizeJurekHotels(parsed.hotels),
      backpackOnly: parsed.backpackOnly !== undefined ? Boolean(parsed.backpackOnly) : true,
      offsetVisaRun: parsed.offsetVisaRun !== undefined ? Boolean(parsed.offsetVisaRun) : true,
      offsetRent: parsed.offsetRent !== undefined ? Boolean(parsed.offsetRent) : false,
      checked: isPlainObject(parsed.checked) ? parsed.checked : {}
    };
  } catch (e) {
    return {
      stages: { ...DEFAULT_JUREK_STATE.stages },
      hotels: { ...DEFAULT_JUREK_STATE.hotels },
      backpackOnly: true,
      offsetVisaRun: true,
      offsetRent: false,
      checked: {}
    };
  }
}

let jurekState = loadJurekState();

function saveJurekState() {
  try {
    localStorage.setItem(JUREK_STORAGE_KEY, JSON.stringify(jurekState));
  } catch (e) {
    // Ignore storage quota issues
  }
}

function computeJurekTotals(st) {
  const activeStages = JUREK_STAGES.filter((s) => Boolean(st.stages[s.id]));
  const legs = buildJurekTransportLegs(st);

  let transportTotal = 0;
  let hotelsTotal = 0;
  let nightsTotal = 0;
  let pocketTotal = 0;
  let activeItemsCount = 0;
  let bookedCount = 0;

  legs.forEach((leg) => {
    transportTotal += leg.priceEur;
    activeItemsCount++;
    if (st.checked[leg.id]) bookedCount++;
  });

  activeStages.forEach((stage) => {
    const h = JUREK_HOTELS[st.hotels[stage.id]] || JUREK_HOTELS[stage.budgetHotel];
    hotelsTotal += h.rateEur * stage.nights;
    nightsTotal += stage.nights;
    pocketTotal += stage.pocketPerDay * stage.nights;
    activeItemsCount++;
    if (st.checked[`hotel_${stage.id}`]) bookedCount++;
  });

  const prebookTotal = transportTotal + hotelsTotal;
  const grandTotal = prebookTotal + pocketTotal;
  const hasAbroad = activeStages.some((s) => s.id !== 'sgn');
  const offsetVisa = hasAbroad && st.offsetVisaRun ? 200 : 0;
  const offsetRent = activeStages.length > 0 && st.offsetRent ? 500 : 0;
  const offsetTotal = offsetVisa + offsetRent;
  const netPrebook = Math.max(0, prebookTotal - offsetTotal);
  const netGrand = Math.max(0, grandTotal - offsetTotal);

  return {
    legs,
    legsCount: legs.length,
    activeStages,
    nightsTotal,
    transportTotal,
    hotelsTotal,
    pocketTotal,
    prebookTotal,
    grandTotal,
    offsetVisa,
    offsetRent,
    offsetTotal,
    netPrebook,
    netGrand,
    activeItemsCount,
    bookedCount
  };
}

function detectJurekPreset() {
  for (const [k, p] of Object.entries(JUREK_PRESETS)) {
    const stagesMatch = JUREK_STAGES.every((s) => Boolean(jurekState.stages[s.id]) === Boolean(p.stages[s.id]));
    if (!stagesMatch) continue;
    const activeMatch = JUREK_STAGES.filter((s) => p.stages[s.id]).every((s) => {
      const cur = s.hotelOptions.includes(jurekState.hotels[s.id]) ? jurekState.hotels[s.id] : s.budgetHotel;
      return cur === p.hotels[s.id];
    });
    if (activeMatch) return k;
  }
  return 'custom';
}

function buildJurekQueue(st) {
  const activeStages = JUREK_STAGES.filter((s) => Boolean(st.stages[s.id]));
  const legs = buildJurekTransportLegs(st);
  const items = [];

  // Interleave legs chronologically with stage hotels
  const sortedEvents = [];
  legs.forEach((leg, idx) => {
    sortedEvents.push({ sortDate: leg.dateIso, order: idx === legs.length - 1 ? 3 : 1, type: 'leg', data: leg });
  });
  activeStages.forEach((stage) => {
    sortedEvents.push({ sortDate: stage.startDate, order: 2, type: 'stage', data: stage });
  });
  sortedEvents.sort((a, b) => a.sortDate.localeCompare(b.sortDate) || a.order - b.order);

  sortedEvents.forEach((ev) => {
    if (ev.type === 'leg') {
      const leg = ev.data;
      items.push({
        key: leg.id,
        title: `${leg.icon} ${leg.title}`,
        dateText: leg.dateText,
        priceEur: leg.priceEur,
        currency: leg.currency,
        checkHint: leg.isTrain
          ? `1 Person · 2 separate Tickets · in ${leg.currency} zahlen`
          : `1 Person · ${st.backpackOnly && leg.id !== 'j_bwn_sgn' ? '7 kg Handgepäck' : 'inkl. Gepäck'} · in ${leg.currency} zahlen`,
        primaryLabel: leg.isTrain ? '🚆 KTMB Zugtickets öffnen ↗' : '✈️ Flug auf Google Flights öffnen ↗',
        primaryUrl: leg.links[0].url,
        secondaryUrl: leg.links[1] ? leg.links[1].url : null,
        secondaryLabel: leg.links[1] ? leg.links[1].label : null,
        checked: Boolean(st.checked[leg.id])
      });
    } else {
      const stage = ev.data;
      const h = JUREK_HOTELS[st.hotels[stage.id]] || JUREK_HOTELS[stage.budgetHotel];
      const key = `hotel_${stage.id}`;
      items.push({
        key,
        title: `🏨 ${h.name}`,
        dateText: `${formatDateDe(stage.startDate)} → ${formatDateDe(stage.endDate)} (${stage.nights === 1 ? '1 Nacht' : `${stage.nights} Nächte`})`,
        priceEur: h.rateEur * stage.nights,
        currency: stage.currency,
        checkHint: `1 Erwachsener · 1 Zimmer · in ${stage.currency} zahlen`,
        primaryLabel: '🏨 Direkt auf Booking.com (1 P.) ↗',
        primaryUrl: buildSoloBookingUrl(h, stage.startDate, stage.endDate),
        secondaryUrl: buildSoloAgodaUrl(h, stage.startDate, stage.nights),
        secondaryLabel: 'Agoda (1 P.) als Alternative ↗',
        checked: Boolean(st.checked[key])
      });
    }
  });

  const totalSteps = items.length;
  return items.map((item, idx) => ({ ...item, stepNum: idx + 1, totalSteps }));
}

function renderJurekControls() {
  const activePreset = detectJurekPreset();
  const presetsEl = document.getElementById('jurek-presets');
  if (presetsEl) {
    presetsEl.innerHTML = Object.entries(JUREK_PRESETS).map(([key, p]) => {
      const t = computeJurekTotals({
        stages: p.stages,
        hotels: p.hotels,
        backpackOnly: jurekState.backpackOnly,
        checked: {}
      });
      return `
        <button type="button" class="preset-btn ${activePreset === key ? 'active' : ''}" data-jurek-preset="${key}">
          <strong>${p.label}</strong>
          <span class="preset-price">${formatEur(t.prebookTotal)} <small>(+${formatEur(t.pocketTotal)} vor Ort)</small></span>
          <span class="preset-desc">${p.desc}</span>
        </button>
      `;
    }).join('');
  }

  const togglesEl = document.getElementById('jurek-stage-toggles');
  if (togglesEl) {
    togglesEl.innerHTML = JUREK_STAGES.map((stage) => {
      const on = Boolean(jurekState.stages[stage.id]);
      return `
        <label class="jurek-stage-chip ${on ? 'active' : ''}">
          <input type="checkbox" data-stage-toggle="${stage.id}" ${on ? 'checked' : ''} />
          <span>
            <strong>${stage.shortLabel}</strong>
            <small>${formatDateShortDe(stage.startDate)}–${formatDateShortDe(stage.endDate)} · ${stage.nights}N</small>
          </span>
        </label>
      `;
    }).join('');
  }

  const bpEl = document.getElementById('jurek-backpack-toggle');
  if (bpEl) bpEl.checked = Boolean(jurekState.backpackOnly);

  const visaOffEl = document.getElementById('jurek-offset-visarun');
  if (visaOffEl) {
    visaOffEl.checked = Boolean(jurekState.offsetVisaRun);
    const chip = visaOffEl.closest('.jurek-offset-chip');
    if (chip) chip.classList.toggle('active', Boolean(jurekState.offsetVisaRun));
  }
  const rentOffEl = document.getElementById('jurek-offset-rent');
  if (rentOffEl) {
    rentOffEl.checked = Boolean(jurekState.offsetRent);
    const chip = rentOffEl.closest('.jurek-offset-chip');
    if (chip) chip.classList.toggle('active', Boolean(jurekState.offsetRent));
  }

  const totals = computeJurekTotals(jurekState);
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };
  setText('jurek-sum-transport', formatEur(totals.transportTotal));
  setText('jurek-sum-legs', totals.legsCount === 1 ? '1 Strecke' : `${totals.legsCount} Strecken`);
  setText('jurek-sum-hotels', formatEur(totals.hotelsTotal));
  setText('jurek-sum-nights', totals.nightsTotal === 1 ? '1 Nacht außerhalb DAD' : `${totals.nightsTotal} Nächte außerhalb DAD`);
  setText('jurek-sum-prebook', formatEur(totals.prebookTotal));
  setText('jurek-progress-badge', `${totals.bookedCount} / ${totals.activeItemsCount} gebucht`);
  setText('jurek-sum-grand', formatEur(totals.grandTotal));
  setText('jurek-sum-pocket', `+ ${formatEur(totals.pocketTotal)} vor Ort`);

  const netBanner = document.getElementById('jurek-net-banner');
  if (netBanner) {
    if (totals.offsetTotal > 0) {
      netBanner.innerHTML = `💰 <strong>Deine echten Netto-Mehrkosten</strong> (nach <strong>−${formatEur(totals.offsetTotal)}</strong> Gegenrechnung): <strong>${formatEur(totals.netPrebook)} Vorab</strong> · <strong>${formatEur(totals.netGrand)} inkl. Taschengeld!</strong>`;
    } else {
      netBanner.innerHTML = `💡 Aktiviere oben „Visa-Run gespart (−200 €)“ oder „Wohnung pausiert (−500 €)“, um deine echten Netto-Mehrkosten zu sehen.`;
    }
  }

  setText(
    'jurek-sticky-total',
    totals.offsetTotal > 0
      ? `Netto: ${formatEur(totals.netGrand)} (Vorab ${formatEur(totals.prebookTotal)})`
      : `Vorab: ${formatEur(totals.prebookTotal)} (${totals.nightsTotal}N)`
  );
  setText('jurek-sticky-progress', `${totals.bookedCount} von ${totals.activeItemsCount} gebucht`);
}

function renderJurekAssistant() {
  const host = document.getElementById('jurek-assistant-card');
  if (!host) return;
  const queue = buildJurekQueue(jurekState);
  if (queue.length === 0) {
    host.innerHTML = `
      <div class="assistant-done-box">
        <p><strong>Nur Da Nang Basis (17.–27.01.) aktiv:</strong> <strong>0 €</strong> Flüge &amp; <strong>0 €</strong> Hotels! Schalte oben einfach eine Etappe dazu, wenn du mitfliegen willst.</p>
      </div>
    `;
    return;
  }

  const doneCount = queue.filter((q) => q.checked).length;
  const total = queue.length;
  const pct = Math.round((doneCount / total) * 100);
  const next = queue.find((q) => !q.checked);

  if (!next) {
    const leavesVietnam = Boolean(jurekState.stages.sin || jurekState.stages.kul || jurekState.stages.bwn);
    const doneNote = leavesVietnam
      ? 'Denk 3 Tage vor Ankunft nur noch an die kostenlosen Pflicht-Einreisekarten (SGAC / MDAC / Brunei E-Arrival)!'
      : 'Da du nur innerhalb Vietnams reist (Saigon Abschied), brauchst du kein neues Visum – nur noch entspannt fliegen!';
    host.innerHTML = `
      <div class="assistant-progress-head">
        <strong>🎉 Alle ${total} Solo-Bausteine gebucht!</strong>
        <span>${doneCount} / ${total} (100 %)</span>
      </div>
      <div class="assistant-progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="assistant-progress-fill" style="width: 100%"></div></div>
      <div class="assistant-done-box">
        <p><strong>Ready for takeoff!</strong> ${doneNote}</p>
      </div>
    `;
    return;
  }

  host.innerHTML = `
    <div class="assistant-progress-head">
      <strong>Schritt ${next.stepNum} von ${total}</strong>
      <span>${doneCount} von ${total} erledigt</span>
    </div>
    <div class="assistant-progress-bar"><div class="assistant-progress-fill" style="width: ${pct}%"></div></div>
    <div class="assistant-spotlight">
      <div class="assistant-step-eyebrow">Als Nächstes buchen:</div>
      <h3 class="assistant-title">${next.title}</h3>
      <div class="assistant-meta">
        <span>📅 ${next.dateText}</span>
        <strong>${formatEur(next.priceEur)} <small>(1 Pers.)</small></strong>
      </div>
      <div class="assistant-check-box">
        <strong>Kurz prüfen:</strong> ${next.checkHint}
      </div>
      <div class="assistant-actions">
        <a href="${next.primaryUrl}" target="_blank" rel="noopener" class="btn btn-primary assistant-main-btn">${next.primaryLabel}</a>
        <button type="button" class="btn assistant-done-btn" data-jurek-complete="${next.key}">✅ Erledigt &amp; weiter →</button>
      </div>
      ${next.secondaryUrl ? `<div class="assistant-alt-row"><a href="${next.secondaryUrl}" target="_blank" rel="noopener" class="assistant-alt-link">${next.secondaryLabel}</a></div>` : ''}
    </div>
  `;
}

function renderJurekItinerary() {
  const container = document.getElementById('jurek-itinerary-container');
  if (!container) return;

  const activeStages = JUREK_STAGES.filter((s) => Boolean(jurekState.stages[s.id]));
  const baseCard = `
    <article class="itinerary-stop-card border-danang">
      <div class="stop-card-body">
        <div class="stop-header-row">
          <span class="priority-badge badge-teal">🏠 Heim-Basis</span>
          <span class="nights-badge">0 € Extra</span>
        </div>
        <h3>Da Nang &amp; Hoi An (17.01. – 27.01.2027)</h3>
        <div class="stop-dates-line">Du bist schon vor Ort – <strong>0 € Flug &amp; 0 € Hotel</strong> für die erste Woche mit Mutti &amp; Papi!</div>
      </div>
    </article>
  `;

  if (activeStages.length === 0) {
    container.innerHTML = baseCard;
    return;
  }

  const openDrawerIds = new Set();
  container.querySelectorAll('details[data-drawer-id][open]').forEach((d) => openDrawerIds.add(d.dataset.drawerId));

  const legs = buildJurekTransportLegs(jurekState);
  const events = [];
  legs.forEach((leg, idx) => {
    events.push({ sortDate: leg.dateIso, order: idx === legs.length - 1 ? 3 : 1, type: 'leg', data: leg });
  });
  activeStages.forEach((stage) => {
    events.push({ sortDate: stage.startDate, order: 2, type: 'stage', data: stage });
  });
  // Insert Da Nang gap separator cards when returning home between non-adjacent stages
  for (let i = 0; i < activeStages.length - 1; i++) {
    const prev = activeStages[i];
    const next = activeStages[i + 1];
    if (prev.endDate !== next.startDate) {
      events.push({
        sortDate: prev.endDate,
        order: 4,
        type: 'gap',
        data: { fromDate: prev.endDate, toDate: next.startDate }
      });
    }
  }
  events.sort((a, b) => a.sortDate.localeCompare(b.sortDate) || a.order - b.order);

  const cardsHtml = events.map((ev) => {
    if (ev.type === 'gap') {
      return `
        <article class="itinerary-stop-card border-danang gap-stop-card">
          <div class="stop-card-body">
            <div class="stop-header-row">
              <span class="priority-badge badge-neutral">🏠 Zwischenstopp Da Nang</span>
              <span class="nights-badge">0 € Extra</span>
            </div>
            <div class="stop-dates-line">📅 <strong>${formatDateDe(ev.data.fromDate)} → ${formatDateDe(ev.data.toDate)}</strong> · Du bist zwischendurch wieder daheim in Da Nang (kein Hotel nötig).</div>
          </div>
        </article>
      `;
    }
    if (ev.type === 'leg') {
      const leg = ev.data;
      const checked = Boolean(jurekState.checked[leg.id]);
      const primary = leg.links[0];
      const secondary = leg.links.slice(1);
      const legDrawerId = `jleg_${leg.id}`;
      return `
        <div class="transport-leg-card ${leg.isTrain ? 'is-train-leg' : ''} ${checked ? 'is-booked-card' : ''}">
          <div class="transport-top">
            <span class="transport-title">${leg.icon} ${leg.title}</span>
            <span class="transport-price">${formatEur(leg.priceEur)} <small>(1 Pers.)</small></span>
          </div>
          <div class="transport-meta">📅 ${leg.dateText} · ${leg.meta}</div>
          ${leg.tetWarning ? `<div class="hotel-inline-note">${leg.tetWarning}</div>` : ''}
          <div class="pay-row">
            <span class="pay-badge-fx">💳 in ${leg.currency}</span>
            <span class="pay-hint-inline">${leg.tip}</span>
          </div>
          <div class="primary-book-row">
            <a href="${primary.url}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${leg.isTrain ? '🚆 KTMB Zugtickets öffnen ↗' : '✈️ Google Flights (1 Pers.) ↗'}</a>
            <label class="booking-check-label">
              <input type="checkbox" class="booking-checkbox" data-jurek-check="${leg.id}" ${checked ? 'checked' : ''} />
              <span>${checked ? '✅ Gebucht' : 'Abhaken'}</span>
            </label>
          </div>
          ${secondary.length > 0 ? `
            <details class="more-options-drawer no-print" data-drawer-id="${legDrawerId}" ${openDrawerIds.has(legDrawerId) ? 'open' : ''}>
              <summary>🔗 Weitere Direkt-Links</summary>
              <div class="booking-links-row">
                ${secondary.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">${l.label}</a>`).join('')}
              </div>
            </details>
          ` : ''}
        </div>
      `;
    }

    const stage = ev.data;
    const hId = stage.hotelOptions.includes(jurekState.hotels[stage.id]) ? jurekState.hotels[stage.id] : stage.budgetHotel;
    const h = JUREK_HOTELS[hId] || JUREK_HOTELS[stage.budgetHotel];
    const total = h.rateEur * stage.nights;
    const checked = Boolean(jurekState.checked[`hotel_${stage.id}`]);
    const stDrawerId = `jhotel_${stage.id}`;
    const mediaHtml = h.image
      ? `<img src="${h.image}" alt="${h.name}" class="hotel-photo" decoding="async" />`
      : `<div class="hotel-photo-placeholder"><span class="ph-icon">${h.placeholderIcon || '🏨'}</span><span class="ph-name">${h.name}</span><span class="ph-note">${h.placeholderNote || ''}</span></div>`;
    const swapPills = stage.hotelOptions.map((optId) => {
      const opt = JUREK_HOTELS[optId];
      if (!opt) return '';
      return `
        <button type="button" class="swap-pill ${optId === h.id ? 'active' : ''}" data-jurek-stage="${stage.id}" data-jurek-hotel="${optId}">
          ${opt.name.split(' (')[0]} <small>(${opt.rateEur} €/N)</small>
        </button>
      `;
    }).join('');

    return `
      <article class="itinerary-stop-card border-${stage.colorKey} ${checked ? 'is-booked-card' : ''}">
        <div class="stop-card-media hotel-photo-wrap">
          ${mediaHtml}
          <span class="hotel-photo-badge">${h.stars}</span>
          <span class="hotel-photo-rating">⭐ ${h.rating}</span>
        </div>
        <div class="stop-card-body">
          <div class="stop-header-row">
            <span class="priority-badge badge-teal">${stage.shortLabel}</span>
            <span class="nights-badge">${stage.nights === 1 ? '1 Nacht' : `${stage.nights} Nächte`}</span>
          </div>
          <h3>${stage.cityLabel}</h3>
          <div class="stop-dates-line">📅 <strong>${formatDateDe(stage.startDate)} → ${formatDateDe(stage.endDate)}</strong> (1 Pers. allein)</div>
          <div class="selected-hotel-box">
            <div class="selected-hotel-top">
              <strong>🏨 ${h.name}</strong>
              <span class="selected-hotel-cost">${formatEur(total)} <small>(${h.rateEur} €/N × ${stage.nights}N)</small></span>
            </div>
            <div class="hotel-address-box">
              <div>📍 ${h.address}</div>
              <div>✨ ${h.highlight} · 🥐 ${h.meals}</div>
            </div>
          </div>
          <div class="pay-row">
            <span class="pay-badge-fx">💳 in ${stage.currency}</span>
            <span class="pay-hint-inline">${stage.cardTip}</span>
          </div>
          <div class="primary-book-row">
            <a href="${buildSoloBookingUrl(h, stage.startDate, stage.endDate)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Booking.com (1 P.) ↗</a>
            <label class="booking-check-label">
              <input type="checkbox" class="booking-checkbox" data-jurek-check="hotel_${stage.id}" ${checked ? 'checked' : ''} />
              <span>${checked ? '✅ Gebucht' : 'Abhaken'}</span>
            </label>
          </div>
          <details class="more-options-drawer no-print" data-drawer-id="${stDrawerId}" ${openDrawerIds.has(stDrawerId) ? 'open' : ''}>
            <summary>🔄 Unterkunft wechseln oder Agoda / Karte öffnen</summary>
            <div class="hotel-swap-wrap">
              <div class="hotel-swap-label">Unterkunft per 1 Klick tauschen:</div>
              <div class="hotel-swap-pills">${swapPills}</div>
            </div>
            <div class="booking-links-row">
              <a href="${buildSoloAgodaUrl(h, stage.startDate, stage.nights)}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">Agoda (1 P.) ↗</a>
              <a href="${h.mapsUrl}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">📍 Google Maps ↗</a>
            </div>
          </details>
        </div>
      </article>
    `;
  }).join('');

  container.innerHTML = baseCard + cardsHtml;
}

function renderJurekChecklist() {
  const tbody = document.getElementById('jurek-checklist-tbody');
  const cardsHost = document.getElementById('jurek-checklist-cards');
  const queue = buildJurekQueue(jurekState);
  const totals = computeJurekTotals(jurekState);

  if (queue.length === 0) {
    if (tbody) tbody.innerHTML = '<tr class="table-sum-row"><td colspan="6"><strong>Nur Da Nang Basis aktiv – 0 € Extrakosten!</strong></td></tr>';
    if (cardsHost) cardsHost.innerHTML = '<div class="mc-sum-card"><strong>Nur Da Nang Basis aktiv – 0 € Extrakosten!</strong></div>';
    return;
  }

  const rows = queue.map((item) => `
    <tr class="${item.checked ? 'row-booked' : ''}">
      <td>${item.dateText.split(' · ')[0]}</td>
      <td><strong>${item.title}</strong></td>
      <td><strong>${formatEur(item.priceEur)}</strong></td>
      <td><span class="pay-badge-fx">💳 ${item.currency}</span></td>
      <td><a href="${item.primaryUrl}" target="_blank" rel="noopener" class="table-book-link">Öffnen ↗</a></td>
      <td><input type="checkbox" class="booking-checkbox" data-jurek-check="${item.key}" ${item.checked ? 'checked' : ''} aria-label="${item.title} gebucht" /></td>
    </tr>
  `);
  rows.push(`
    <tr class="table-sum-row">
      <td colspan="2"><strong>Summe Vorab (${totals.nightsTotal}N, 1 Pers.)</strong></td>
      <td colspan="4"><strong>${formatEur(totals.prebookTotal)}</strong> <small>(+${formatEur(totals.pocketTotal)} vor Ort ≈ ${formatEur(totals.grandTotal)})</small></td>
    </tr>
  `);

  const cards = queue.map((item) => `
    <div class="mc-card ${item.checked ? 'is-booked-card' : ''}">
      <div class="mc-card-top">
        <div>
          <div class="mc-date">📅 ${item.dateText}</div>
          <div class="mc-title">${item.title}</div>
        </div>
        <div class="mc-price">${formatEur(item.priceEur)}</div>
      </div>
      <div class="mc-card-bottom">
        <span class="pay-badge-fx">💳 ${item.currency}</span>
        <div class="mc-actions">
          <a href="${item.primaryUrl}" target="_blank" rel="noopener" class="table-book-link">Öffnen ↗</a>
          <label class="mc-check-wrap">
            <input type="checkbox" class="booking-checkbox" data-jurek-check="${item.key}" ${item.checked ? 'checked' : ''} aria-label="${item.title} gebucht" />
            <span>${item.checked ? 'OK' : 'Abhaken'}</span>
          </label>
        </div>
      </div>
    </div>
  `);
  cards.push(`
    <div class="mc-sum-card">
      <div><strong>Summe Vorab (${totals.nightsTotal}N, 1 Pers.)</strong></div>
      <div class="mc-sum-val">${formatEur(totals.prebookTotal)}</div>
      <small>+ ${formatEur(totals.pocketTotal)} vor Ort ≈ ${formatEur(totals.grandTotal)}</small>
    </div>
  `);

  if (tbody) tbody.innerHTML = rows.join('');
  if (cardsHost) cardsHost.innerHTML = cards.join('');
}

let jurekToastTimer = null;
function showJurekToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (jurekToastTimer) clearTimeout(jurekToastTimer);
  jurekToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function renderAllJurek() {
  renderJurekControls();
  renderJurekAssistant();
  renderJurekItinerary();
  renderJurekChecklist();
}

function setupJurekListeners() {
  document.addEventListener('click', (e) => {
    const presetBtn = e.target.closest('[data-jurek-preset]');
    if (presetBtn) {
      const p = JUREK_PRESETS[presetBtn.dataset.jurekPreset];
      if (p) {
        jurekState.stages = { ...p.stages };
        jurekState.hotels = { ...p.hotels };
        saveJurekState();
        renderAllJurek();
      }
      return;
    }

    const swapBtn = e.target.closest('[data-jurek-hotel]');
    if (swapBtn) {
      const stageId = swapBtn.dataset.jurekStage;
      const hotelId = swapBtn.dataset.jurekHotel;
      const stage = JUREK_STAGES.find((s) => s.id === stageId);
      if (stage && stage.hotelOptions.includes(hotelId) && JUREK_HOTELS[hotelId]) {
        jurekState.hotels[stageId] = hotelId;
        saveJurekState();
        renderAllJurek();
      }
      return;
    }

    const doneBtn = e.target.closest('[data-jurek-complete]');
    if (doneBtn) {
      const key = doneBtn.dataset.jurekComplete;
      if (key) {
        jurekState.checked[key] = true;
        saveJurekState();
        renderAllJurek();
        showJurekToast('Abgehakt! Weiter geht’s ✅');
      }
      return;
    }
  });

  document.addEventListener('change', (e) => {
    const stToggle = e.target.closest('[data-stage-toggle]');
    if (stToggle) {
      jurekState.stages[stToggle.dataset.stageToggle] = Boolean(stToggle.checked);
      saveJurekState();
      renderAllJurek();
      return;
    }

    const cb = e.target.closest('[data-jurek-check]');
    if (cb) {
      const key = cb.dataset.jurekCheck;
      if (cb.checked) jurekState.checked[key] = true;
      else delete jurekState.checked[key];
      saveJurekState();
      renderAllJurek();
    }
  });

  const bpEl = document.getElementById('jurek-backpack-toggle');
  if (bpEl) {
    bpEl.addEventListener('change', (e) => {
      jurekState.backpackOnly = Boolean(e.target.checked);
      saveJurekState();
      renderAllJurek();
    });
  }

  const visaOffEl = document.getElementById('jurek-offset-visarun');
  if (visaOffEl) {
    visaOffEl.addEventListener('change', (e) => {
      jurekState.offsetVisaRun = Boolean(e.target.checked);
      saveJurekState();
      renderAllJurek();
    });
  }

  const rentOffEl = document.getElementById('jurek-offset-rent');
  if (rentOffEl) {
    rentOffEl.addEventListener('change', (e) => {
      jurekState.offsetRent = Boolean(e.target.checked);
      saveJurekState();
      renderAllJurek();
    });
  }

  const allBudgetBtn = document.getElementById('jurek-all-budget-btn');
  if (allBudgetBtn) {
    allBudgetBtn.addEventListener('click', () => {
      JUREK_STAGES.forEach((s) => { jurekState.hotels[s.id] = s.budgetHotel; });
      saveJurekState();
      renderAllJurek();
      showJurekToast('Alle auf Solo-Budget gesetzt 🏠');
    });
  }

  const allParentsBtn = document.getElementById('jurek-all-parents-btn');
  if (allParentsBtn) {
    allParentsBtn.addEventListener('click', () => {
      JUREK_STAGES.forEach((s) => { jurekState.hotels[s.id] = s.parentHotel; });
      saveJurekState();
      renderAllJurek();
      showJurekToast('Alle auf Eltern-Hotels gesetzt 🏨');
    });
  }

  const printBtn = document.getElementById('jurek-print-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const resetBtn = document.getElementById('jurek-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      jurekState = {
        stages: { ...JUREK_PRESETS.kl_only.stages },
        hotels: { ...JUREK_PRESETS.kl_only.hotels },
        backpackOnly: true,
        offsetVisaRun: true,
        offsetRent: false,
        checked: {}
      };
      saveJurekState();
      renderAllJurek();
      showJurekToast('Zurückgesetzt auf „Nur KL-Woche“');
    });
  }
}

const JUREK_THEME_KEY = 'asien_reise_2027_theme_jurek';

function initJurekThemeToggle() {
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
  try {
    stored = localStorage.getItem(JUREK_THEME_KEY);
  } catch (e) {
    stored = null;
  }
  apply(stored === 'light' ? 'light' : 'dark');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try {
        localStorage.setItem(JUREK_THEME_KEY, next);
      } catch (e) {
        // Ignore storage errors
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initJurekThemeToggle();
  renderAllJurek();
  setupJurekListeners();
});
