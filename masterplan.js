/* Helium-Schwarm Masterplan 2027 (Route B-Master, 29 Nächte exakt)
 * Speichert ausschließlich lokal in localStorage – keine externen Anfragen.
 */
const MP_STORAGE_KEY = 'asien_reise_2027_master20_v1';
const MP_THEME_KEY = 'asien_reise_2027_theme_jurek';

const MP_HOTELS = {
  // 1. Saigon Start (1N: 17.–18.01., nur Eltern 2P/1Z)
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    stars: '4★',
    roomSize: '18 m² · Fenster',
    tag: 'Empfehlung · 5 Min. T1/T2',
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
    parentsEur: 133,
    jurekEur: 0,
    image: null,
    icon: '🏊',
    note: 'Große Zimmer, 50m-Pool, direkt an der Cong Hoa St nahe Terminal 3 (T3).',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/holiday-inn-hotel-and-suites-saigon-airport/hotel/ho-chi-minh-city-vn.html'
  },

  // 2. Da Nang (8N: 18.–26.01., Eltern 2P/1Z · Jurek eigene Wohnung = 0 €)
  melia_danang: {
    id: 'melia_danang',
    name: 'Meliá Vinpearl Danang Riverfront',
    stars: '5★',
    roomSize: '41 m² · Balkon',
    tag: '🔥 Beheizter Indoor-Pool (Jan!)',
    parentsEur: 650,
    jurekEur: 0,
    image: 'assets/hotels/melia.jpg',
    note: 'Einziger bestätigter wärmerer Indoor-Pool in Da Nang für graue Januar-Tage (~732 €/9N → ~650 €/8N inkl. Frühstück).',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html'
  },
  sala_danang: {
    id: 'sala_danang',
    name: 'Sala Danang Beach Hotel',
    stars: '4★+',
    roomSize: '25 m² · Strand',
    tag: '25. Stock Rooftop-Pool',
    parentsEur: 498,
    jurekEur: 0,
    image: 'assets/hotels/sala.jpg',
    note: 'Super Lage am My Khe Beach (Außenpool im Januar frisch). Inkl. Frühstück im Partner-Deal.',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html'
  },
  dolphin_danang: {
    id: 'dolphin_danang',
    name: 'Dolphin Hotel and Apartment',
    stars: '4★ · 9,2/10',
    roomSize: '40 m² Studio',
    tag: 'Top-Preis inkl. Sauna & Fr.',
    parentsEur: 284,
    jurekEur: 0,
    image: null,
    icon: '🐬',
    note: 'Preis-Leistungs-Sieger inkl. Frühstück, Sauna/Spa & kostenloser Stornierung.',
    bookingUrl: 'https://www.booking.com/hotel/vn/dolphin-and-apartment.de.html'
  },
  zen_lotus: {
    id: 'zen_lotus',
    name: 'Zen Lotus Hotel & Apartment',
    stars: '4★ · 8,7/10',
    roomSize: '23–27 m²',
    tag: '150 m Strand + Sauna',
    parentsEur: 293,
    jurekEur: 0,
    image: null,
    icon: '🌿',
    note: 'An Thuong Central (nah an Jurek!), Frühstück & Storno inkl., Rooftop-Pool + Sauna.',
    bookingUrl: 'https://www.booking.com/hotel/vn/zen-lotus-amp-apartment-ngu-hanh-son.de.html'
  },

  // 3. Singapur (5N: 26.–31.01., 2 getrennte Zimmer ≥ 27 m², ECHTE Fenster!)
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    stars: '4★+',
    roomSize: '27–32 m² · Fenster',
    tag: '🏆 #1 Rentner- & Pool-Sieger',
    parentsEur: 895,
    jurekEur: 895,
    image: 'assets/hotels/jen_orchard.jpg',
    note: 'Direkter Lift IN die Somerset MRT (kein Regen-/Hitze-Weg!), 2 Rooftop-Pools (25m + 22m), modern & leise. ca. 132–186 €/N/Z. + SG-Steuern.',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html'
  },
  village_bugis: {
    id: 'village_bugis',
    name: 'Village Hotel Bugis',
    stars: '4★',
    roomSize: '32 m² · Fenster',
    tag: 'Bester Platz pro Euro',
    parentsEur: 745,
    jurekEur: 745,
    image: null,
    icon: '🏛️',
    note: 'Riesige 32 m² Zimmer für 2 Koffer, 5 Min. Bugis MRT & Kampong Glam. Tipp: hohes Stockwerk abseits der Moschee-Seite anfragen!',
    bookingUrl: 'https://www.booking.com/hotel/sg/golden-landmark.de.html'
  },
  carlton_sg: {
    id: 'carlton_sg',
    name: 'Carlton Hotel Singapore (Premier Wing)',
    stars: '5★ Komfort',
    roomSize: '30–34 m² · Fenster',
    tag: 'Luxus-Upgrade für Papi',
    parentsEur: 1180,
    jurekEur: 1180,
    image: null,
    icon: '👑',
    note: 'Unbedingt „Premier Wing“ buchen (34 m², begehbare Regendusche statt Wanne + Daybed!). Nähe City Hall MRT.',
    bookingUrl: 'https://www.booking.com/hotel/sg/carlton.de.html'
  },

  // 4. Brunei (3N: 31.01.–03.02., 100 % VOR RAMADAN!)
  empire_brunei: {
    id: 'empire_brunei',
    name: 'The Empire Brunei',
    stars: '5★ Palast',
    roomSize: '60 m² · Balkon',
    tag: '✨ Einmaliges Palast-Highlight',
    parentsEur: 790,
    jurekEur: 790,
    image: null,
    icon: '🏰',
    note: '60 m² Traumzimmer, 4–5 leere Pools, eigener Sonnenuntergangs-Strand (~230–350 €/N/Z.). 20–30 Min. außerhalb von BSB (kein Pool-Daypass für Nicht-Gäste!).',
    bookingUrl: 'https://www.booking.com/hotel/bn/the-empire-country-club.de.html'
  },
  rizqun_brunei: {
    id: 'rizqun_brunei',
    name: 'The Rizqun International Hotel',
    stars: '4★+',
    roomSize: '36 m² · Mall',
    tag: 'Top Stadt- & Nachtmarkt-Lage',
    parentsEur: 401,
    jurekEur: 131,
    isSplitSolo: true,
    soloLabel: 'Jurek im Badi’ah Hotel (~131 € inkl. Fr.)',
    image: null,
    icon: '🏬',
    note: 'Eltern im Rizqun (Agoda-Deal inkl. Frühstück & direkt an The Mall Gadong!), Jurek auf Wunsch günstig im Badi’ah (~131 €/3N).',
    agodaUrl: 'https://www.agoda.com/de-de/the-rizqun-international-hotel/hotel/bandar-seri-begawan-bn.html',
    soloAgodaUrl: 'https://www.agoda.com/de-de/badiah-hotel/hotel/bandar-seri-begawan-bn.html'
  },
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam',
    stars: '4★+',
    roomSize: '32 m² · Zentrum',
    tag: '5 Min. zur Gold-Moschee',
    parentsEur: 365,
    jurekEur: 365,
    image: 'assets/hotels/radisson_brunei.jpg',
    note: 'Zentral, gepflegter Pool, ~365 € für 3N/Zimmer (ohne Frühstück). Auch gut kombinierbar mit Badi’ah für Jurek!',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html'
  },

  // 5. Kuala Lumpur (6N: 03.–09.02., inkl. CNY 06.–07.02.!)
  oasia_kl: {
    id: 'oasia_kl',
    name: 'Oasia Suites KLCC (78 m² 2-Bed Suite)',
    stars: '4★ Suite',
    roomSize: '78 m² · 2 Schlafz.',
    tag: '🏆 #1 KL-Sieger · Waschmaschine!',
    isSuite: true,
    totalEur: 615,
    image: null,
    icon: '🌿',
    note: 'Echte 24h-Rezeption (KEIN Airbnb!), 2 Schlafzimmer + Wohnzimmer + Waschmaschine/Trockner + Rooftop-Pool mit KL-Tower-Blick (~95–107 €/N gesamt für alle 3!).',
    bookingUrl: 'https://www.booking.com/hotel/my/oasia-suites-kuala-lumpur1.de.html'
  },
  pullman_klcc: {
    id: 'pullman_klcc',
    name: 'Pullman KLCC (97 m² 2-Bed Apt)',
    stars: '5★ Suite',
    roomSize: '97 m² · 2 Schlafz.',
    tag: '5★ Luxus bei Pavilion KL',
    isSuite: true,
    totalEur: 1220,
    image: null,
    icon: '💎',
    note: 'Riesiges 97 m² Apartment mit voller Küche & 5★-Frühstück direkt gegenüber Pavilion KL.',
    bookingUrl: 'https://www.booking.com/hotel/my/pullman-kuala-lumpur-city-centre-hotel-and-residences.de.html'
  },
  ibis_klcc: {
    id: 'ibis_klcc',
    name: 'ibis Kuala Lumpur City Centre (2 Z.)',
    stars: '4★ Hotel',
    roomSize: '2× 22–30 m²',
    tag: '2 getrennte Hotelzimmer',
    parentsEur: 310,
    jurekEur: 310,
    image: null,
    icon: '🏨',
    note: 'Sauberes modernes Hotel mit Rooftop-Infinity-Pool (2 getrennte Zimmer ≈ Preis der Oasia-Suite!).',
    bookingUrl: 'https://www.booking.com/hotel/my/ibis-kuala-lumpur-city-centre.de.html'
  },

  // 6a. Penang (5N: 09.–14.02., Variante 1 – SIEGER!)
  royale_penang: {
    id: 'royale_penang',
    name: 'Royale Chulan Penang',
    stars: '4★ Heritage',
    roomSize: '28–35 m² · Pool',
    tag: '🏆 #1 Heritage-Wert (nähe Fähre!)',
    parentsEur: 365,
    jurekEur: 365,
    image: null,
    icon: '🏮',
    note: 'Umgebautes 1892-Heritage-Gebäude nahe Fähre & Clan Jetties (Feuerwerk 13.02. zu Fuß!). 8,7/10, Pool, ca. 65–84 €/N/Z.',
    bookingUrl: 'https://www.booking.com/hotel/my/the-royale-bintang-penang.de.html'
  },
  jen_penang: {
    id: 'jen_penang',
    name: 'JEN Penang Georgetown (Shangri-La)',
    stars: '4★ Zentral',
    roomSize: '28–30 m² · Sauna',
    tag: 'Alles zu Fuß + 1st Ave Mall',
    parentsEur: 495,
    jurekEur: 495,
    image: null,
    icon: '🏙️',
    note: 'Direkt an KOMTAR & 1st Ave Mall, Pool + Sauna/Dampfbad, riesiges Frühstücksbuffet (~90–115 €/N/Z.).',
    bookingUrl: 'https://www.booking.com/hotel/my/jen-penang.de.html'
  },
  g_kelawai: {
    id: 'g_kelawai',
    name: 'G Hotel Kelawai',
    stars: '5★ Modern',
    roomSize: '35–36 m² · Pool',
    tag: '9,1/10 · 24. Stock Infinity-Pool',
    parentsEur: 555,
    jurekEur: 555,
    image: null,
    icon: '✨',
    note: '24. Stock Rooftop-Infinity-Pool, gratis Minibar täglich, direkt zwischen Gurney Plaza & Paragon!',
    bookingUrl: 'https://www.booking.com/hotel/my/g-kelawai.de.html'
  },

  // 6b. Langkawi (5N: 09.–14.02., Variante 2 – BADE-MEER!)
  langkawi_resort: {
    id: 'langkawi_resort',
    name: '4★/5★ Strand-Resort (Tanjung Rhu / Tengah)',
    stars: '4★–5★ Strand',
    roomSize: '2 getrennte Zimmer',
    tag: '🏖️ 32–34 °C · Spiegelglattes Meer',
    parentsEur: 560,
    jurekEur: 560,
    image: null,
    icon: '🏝️',
    note: 'Trockenzeit-Spitze (nur 3–4 Regentage im ganzen Feb!). Direkt zur gefilterten Booking-Auswahl (Pool & Bewertung ≥ 8,0).',
    customUrl: 'https://www.booking.com/searchresults.de.html?ss=Langkawi&checkin=2027-02-09&checkout=2027-02-14&group_adults=3&no_rooms=2&nflt=pool%3D1%3Breview_score%3D80'
  },

  // 7. Saigon Ende (1N: 14.–15.02., 2 getrennte Zimmer)
  ibis_saigon_end: {
    id: 'ibis_saigon_end',
    name: 'ibis Saigon Airport (2 Zimmer)',
    stars: '4★',
    roomSize: '2× 18 m² · Pool',
    tag: '5 Min. vor Heimflug Mo 15.02.',
    parentsEur: 68,
    jurekEur: 67,
    image: 'assets/hotels/ibis_saigon.jpg',
    note: 'Nach Mittag-Landung aus Penang (13:00!) super entspannter letzter Abend & kurzes Roll-out zum Terminal am 15.02.',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html'
  }
};

const MP_VARIANTS = {
  penang: {
    id: 'penang',
    label: '🏆 Variante 1 (Sieger): Penang-Finale',
    badge: '4 Flüge ab DAD + ETS-Zug',
    desc: 'UNESCO-Altstadt, Weltklasse-Food, 10.000 Kek-Lok-Si-Lichter, Sa 13.02. Feuerwerk & täglich nonstop PEN→SGN (AK 1502)!',
    transportEur: 1390,
    transportParents: 945,
    transportJurek: 445,
    legsText: '4 Flüge ab DAD + ETS-Inlandszug'
  },
  langkawi: {
    id: 'langkawi',
    label: '🏖️ Variante 2: Langkawi Strand-Finale',
    badge: '5 Flüge ab DAD · Baden',
    desc: 'Für reinen Bade-Urlaub: 32–34 °C, ruhiges klares Meer (Tanjung Rhu) & SkyCab. Kostet +1 Flug & ~+200 € (Penang-Meer hat Quallen!).',
    transportEur: 1610,
    transportParents: 1090,
    transportJurek: 520,
    legsText: '5 Flüge ab DAD (via KUL/SIN)'
  }
};

const MP_DEFAULT_STATE = {
  variant: 'penang',
  offsetVisaRun: true,
  offsetRent: false,
  hotels: {
    sgn_start: 'ibis_saigon',
    danang: 'melia_danang',
    singapur: 'jen_orchard',
    brunei: 'rizqun_brunei',
    kl: 'oasia_kl',
    finale: 'royale_penang',
    sgn_end: 'ibis_saigon_end'
  },
  urgentChecked: {}
};

const MP_STAGE_OPTIONS = {
  sgn_start: ['ibis_saigon', 'holiday_inn_sgn'],
  danang: ['melia_danang', 'sala_danang', 'dolphin_danang', 'zen_lotus'],
  singapur: ['jen_orchard', 'village_bugis', 'carlton_sg'],
  brunei: ['rizqun_brunei', 'radisson_brunei', 'empire_brunei'],
  kl: ['oasia_kl', 'pullman_klcc', 'ibis_klcc'],
  finale_penang: ['royale_penang', 'jen_penang', 'g_kelawai'],
  finale_langkawi: ['langkawi_resort'],
  sgn_end: ['ibis_saigon_end']
};

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function formatEur(n) {
  return `~${Math.round(n).toLocaleString('de-DE')} €`;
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

function sanitizeMpHotels(raw) {
  const clean = { ...MP_DEFAULT_STATE.hotels };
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

function loadMpState() {
  const fallback = () => ({
    ...MP_DEFAULT_STATE,
    hotels: { ...MP_DEFAULT_STATE.hotels },
    urgentChecked: {}
  });
  try {
    const raw = localStorage.getItem(MP_STORAGE_KEY);
    if (!raw) return fallback();
    const p = JSON.parse(raw);
    if (!isPlainObject(p)) return fallback();
    return {
      variant: p.variant === 'langkawi' ? 'langkawi' : 'penang',
      offsetVisaRun: p.offsetVisaRun !== undefined ? Boolean(p.offsetVisaRun) : true,
      offsetRent: Boolean(p.offsetRent),
      hotels: sanitizeMpHotels(p.hotels),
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
  const finaleIsLg = st.variant === 'langkawi';
  return [
    {
      id: 'sgn_start',
      num: 1,
      dates: 'So 17.01. – Mo 18.01.',
      ci: '2027-01-17',
      co: '2027-01-18',
      nights: 1,
      colorKey: 'saigon',
      city: 'Saigon Start (nur Eltern · Jetlag-Puffer)',
      weather: '☀️ 32 °C / 22 °C · Trockenzeit-Spitze (1–2 Regentage/Monat)',
      badge: '🛬 Ankunft DE → SGN',
      hotelKey: 'sgn_start',
      hotelOpts: MP_STAGE_OPTIONS.sgn_start,
      adults: 2,
      rooms: 1,
      transport: null,
      dayPlan: [
        '<strong>So 17.01.:</strong> Landung T2, in Ruhe einreisen & Grab/Taxi (~5–10 Min.) ins Hotel. Duschen, leichte Pho-Suppe & früh schlafen gegen Jetlag.',
        '<strong>Tipp:</strong> Kein gehetzter Direkt-Weiterflug nach T3 am selben Abend nötig – voller Erholungsvorteil!'
      ]
    },
    {
      id: 'danang',
      num: 2,
      dates: 'Mo 18.01. – Di 26.01.',
      ci: '2027-01-18',
      co: '2027-01-26',
      nights: 8,
      colorKey: 'danang',
      city: 'Da Nang & Hoi An (bei Jurek · Jurek 0 €)',
      weather: '⛅ 24–25 °C / 19–20 °C · Sightseeing top, Meer wellig (23–24 °C), leichte Jacke abends!',
      badge: '🏖️ Vietnam-Start zu dritt',
      hotelKey: 'danang',
      hotelOpts: MP_STAGE_OPTIONS.danang,
      adults: 2,
      rooms: 1,
      transport: {
        title: 'Flug (Eltern 2P): Saigon (SGN) → Da Nang (DAD) · Mo 18.01.',
        meta: 'Terminal beachten! Vietnam Airlines / Sun PhuQuoc (23 kg inkl.!) = neues T3 · VietJet = T1 (~70–130 € für 2P).',
        links: [
          { label: '🔎 Google Flights (2P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-01-18', 2) },
          { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' }
        ]
      },
      dayPlan: [
        '<strong>Mo 18.01.:</strong> Entspannt ankommen, Kaffee & Jureks Viertel zeigen, abends lockeres Dinner.',
        '<strong>Di–Fr (1-2-1-Takt):</strong> 1 Tag <strong>Hoi An Altstadt</strong> (morgens Lampions + abends Boot), 1 Tag <strong>Marmorberge & Lady Buddha</strong>, 1 Tag <strong>Hue-Ausflug</strong> (oder ruhiger Café-Tag).',
        '<strong>Ba Na Hills:</strong> Nur bei klarem Live-Wetter! Oben oft 10–18 °C & Nebel (nie mit Hue an einem Tag kombinieren!).',
        '<strong>Pool-Hinweis:</strong> Im Januar ist nur der <strong>Meliá-Innenpool</strong> spürbar wärmer; alle Outdoor-Dachpools sind frisch!'
      ]
    },
    {
      id: 'singapur',
      num: 3,
      dates: 'Di 26.01. – So 31.01.',
      ci: '2027-01-26',
      co: '2027-01-31',
      nights: 5,
      colorKey: 'singapur',
      city: 'Singapur (Papis #1 Prio · VOR CNY!)',
      weather: '🌦️ 31 °C / 24 °C · Schirme für kurze Nachmittagsschauer einpacken! (0 Wartungssperren!)',
      badge: '🦁 #1 Prio · Pre-CNY',
      hotelKey: 'singapur',
      hotelOpts: MP_STAGE_OPTIONS.singapur,
      adults: 2,
      rooms: 1,
      isTwoRooms: true,
      transport: {
        title: 'Flug 1 (alle 3): Da Nang (DAD) → Singapur (SIN) · Di 26.01.',
        meta: 'Singapore Airlines / Vietnam Airlines täglich nonstop (ca. 2h 50m, ~255–375 € für 3P inkl. Gepäck).',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('DAD', 'SIN', '2027-01-26', 3) },
          { label: 'Singapore Airlines ↗', url: 'https://www.singaporeair.com/' }
        ]
      },
      dayPlan: [
        '<strong>Tag 1 (Di 26.01.):</strong> Landung → <strong>Jewel Changi Rain Vortex</strong> (gratis!) → Grab ins Hotel → Pool → 18:30 Merlion Park & <strong>Lau Pa Sat Satay Street</strong>.',
        '<strong>Tag 2 (Mi 27.01. — Papis Super-Tag!):</strong> 09:00 <strong>Cloud Forest + Flower Dome</strong> (23 °C Klima!) → Pause/Pool → 17:30 <strong>MBS SkyPark</strong> (ab 2027 offen 09:00–23:00!) → 19:45 <strong>Garden Rhapsody</strong> (Supertrees) → 21:00 <strong>Spectra Light Show</strong>!',
        '<strong>Tag 3 (Do 28.01.):</strong> 08:30 <strong>National Orchid Garden</strong> → 11:30 Chinatown (<strong>Maxwell Food Centre</strong> + Buddha Tooth Temple + CNY-Lampions!) → Pool → 18:30 <strong>River Bumboat Cruise</strong>.',
        '<strong>Tag 4 (Fr 29.01.):</strong> 09:30 Kampong Glam & Little India → Old Airport Road Food Centre → Pool → abends <strong>Newton Food Centre</strong> oder Rooftop-Drink.',
        '<strong>Tag 5 (Sa 30.01.):</strong> Entspannter Puffer (Raffles Courtyard, Sentosa Seilbahn oder einfach Pool!).'
      ]
    },
    {
      id: 'brunei',
      num: 4,
      dates: 'So 31.01. – Mi 03.02.',
      ci: '2027-01-31',
      co: '2027-02-03',
      nights: 3,
      colorKey: 'brunei',
      city: 'Brunei (100 % VOR Ramadan & ohne Freitag!)',
      weather: '🌴 31 °C / 23 °C · 5 Tage vor Ramadan (08.02.), Cafés & Moscheen normal offen!',
      badge: '🕌 Ramadan-frei · Mo–Mi',
      hotelKey: 'brunei',
      hotelOpts: MP_STAGE_OPTIONS.brunei,
      adults: 2,
      rooms: 1,
      isBruneiSpecial: true,
      transport: {
        title: 'Flug 2 (alle 3): Singapur (SIN) → Brunei (BWN) · So 31.01.',
        meta: 'Royal Brunei (BI 422 12:10→14:20) / Singapore Airlines täglich nonstop (~2h 10m, ~300–480 € für 3P inkl. Gepäck).',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('SIN', 'BWN', '2027-01-31', 3) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
        ]
      },
      dayPlan: [
        '<strong>So 31.01.:</strong> Ankunft (Alkohol-Limit via <code>Customs.BN</code> deklarieren, 0 Vapes!), Check-in, 18:15 Sonnenuntergang & entspanntes Abendessen am <strong>Gadong Night Market</strong>.',
        '<strong>Mo 01.02. — Königliches BSB & Mangroven:</strong> 08:45 <strong>Jame’ Asr Moschee</strong> (offen!) → 10:30 <strong>Royal Regalia Museum</strong> (BND 5, Klima, flach!) → normales Mittagessen → 13:45 <strong>Omar Ali Saifuddien Moschee</strong> → 15:30 Boot durch <strong>Kampong Ayer + Nasenaffen-Sunset-Cruise</strong>!',
        '<strong>Di 02.02. — 30-km-Seebrücke nach Temburong:</strong> Privater Fahrer über die gigantische <strong>SOAS-Brücke</strong> (~25 Min. über die Bucht!) → flaches Städtchen Bangar → entspanntes <strong>Sumbiling Eco Village</strong> am Fluss (<em>ohne</em> die 1.000 steilen Canopy-Stufen!).',
        '<strong>Bonus:</strong> Mi 03.02. gemütliches Frühstück & Souvenirs – sauber raus <strong>vor Freitag-Shutdown, CNY & Ramadan!</strong>'
      ]
    },
    {
      id: 'kl',
      num: 5,
      dates: 'Mi 03.02. – Di 09.02.',
      ci: '2027-02-03',
      co: '2027-02-09',
      nights: 6,
      colorKey: 'kl',
      city: 'Kuala Lumpur (Jureks Wunsch + 🏮 CNY 06.–07.02.)',
      weather: '☀️ 33 °C / 23 °C · Im Feb deutlich trockener als Jan!',
      badge: '🏙️ 78 m² Suite + CNY',
      hotelKey: 'kl',
      hotelOpts: MP_STAGE_OPTIONS.kl,
      adults: 3,
      rooms: 2,
      isKlSpecial: true,
      transport: {
        title: 'Flug 3 (alle 3): Brunei (BWN) → Kuala Lumpur (KUL) · Mi 03.02.',
        meta: 'Royal Brunei BI 871 (08:50→11:20, entspannt morgens!) o. AirAsia AK 279 (16:30→18:55) (~270–435 € für 3P). Umgeht KL-Feiertag 01.02.!',
        links: [
          { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('BWN', 'KUL', '2027-02-03', 3) },
          { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' },
          { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' }
        ]
      },
      dayPlan: [
        '<strong>Mi 03.02.:</strong> Ankunft, Check-in in die <strong>78 m² Oasia Suite</strong> (endlich mal Wäsche waschen!). Abends Bukit Bintang / KLCC Fountain Show.',
        '<strong>Do–Fr (04.–05.02.):</strong> <strong>Jalan Alor Streetfood</strong> UNBEDINGT noch vor CNY besuchen! Petronas Twin Towers + KL Tower Sky Deck + Perdana Botanical Gardens.',
        '<strong>Sa–So (06.–07.02. — Chinesisch Neujahr!):</strong> <strong>Batu Caves</strong> (komplett offen, 2 Wochen nach Thaipusam!), <strong>Thean Hou Tempel</strong> (tausende rote Lampions!) & Löwentänze in Pavilion / Suria KLCC!',
        '<strong>Mo 08.02.:</strong> Optionaler Tagesausflug per privatem Auto nach <strong>Malakka</strong> (o. einfach Pool & Shopping – in KL bleibt auch ab Ramadan-Start für Nicht-Muslime fast alles offen!).'
      ]
    },
    finaleIsLg
      ? {
        id: 'finale',
        num: 6,
        dates: 'Di 09.02. – So 14.02.',
        ci: '2027-02-09',
        co: '2027-02-14',
        nights: 5,
        colorKey: 'danang',
        city: 'Langkawi (32–34 °C Strand & klares Meer!)',
        weather: '☀️ 32–34 °C / 23–24 °C · Beste Trockenzeit! Spiegelglattes Meer (Tanjung Rhu)',
        badge: '🏖️ Reines Bade-Finale',
        hotelKey: 'finale',
        hotelOpts: MP_STAGE_OPTIONS.finale_langkawi,
        adults: 3,
        rooms: 2,
        isCustomBooking: true,
        transport: {
          title: 'Flug 4 (alle 3): Kuala Lumpur (KUL) → Langkawi (LGK) · Di 09.02.',
          meta: 'AirAsia / Firefly / Malaysia Airlines ca. 1h 05m (~105–195 € für 3P). Rückflug am 14.02. meist via KUL oder SIN nach SGN.',
          links: [
            { label: '🔎 Google Flights KUL→LGK ↗', url: buildFlightsUrl('KUL', 'LGK', '2027-02-09', 3) },
            { label: '🔎 Google Flights LGK→SGN 14.02. ↗', url: buildFlightsUrl('LGK', 'SGN', '2027-02-14', 3) }
          ]
        },
        dayPlan: [
          '<strong>Di 09.02.:</strong> Kurzer 1h-Flug → direkt in den Pool & ans warme ruhige Meer.',
          '<strong>Mi–Sa (10.–13.02.):</strong> 1× morgens <strong>SkyCab Seilbahn & SkyBridge</strong>, 1× gemütliche <strong>Kilim Geoforest Mangroven-Bootstour</strong>, sonst pure Sonne, Duty-Free & Sonnenuntergänge am Strand!'
        ]
      }
      : {
        id: 'finale',
        num: 6,
        dates: 'Di 09.02. – So 14.02.',
        ci: '2027-02-09',
        co: '2027-02-14',
        nights: 5,
        colorKey: 'kl',
        city: 'Penang / George Town (UNESCO, Lichter & Feuerwerk!)',
        weather: '☀️ 31–32 °C / 23–24 °C · Trockenzeit-Sonne! (Meer trüb/Quallen → Pool nutzen!)',
        badge: '🎆 10.000 Lichter & Feuerwerk',
        hotelKey: 'finale',
        hotelOpts: MP_STAGE_OPTIONS.finale_penang,
        adults: 2,
        rooms: 1,
        isTwoRooms: true,
        transport: {
          title: '🚆 KTMB ETS-Schnellzug + Fähre: KL Sentral → Penang (Di 09.02.)',
          meta: 'Ohne Grenze, ~4 Std. modern + 15 Min. malerische Fähre direkt nach George Town (~30–60 € für alle 3 zusammen!).',
          links: [
            { label: '🚆 KTMB ETS buchen ↗', url: 'https://online.ktmb.com.my/' },
            { label: '✈️ Flug-Backup KUL→PEN ↗', url: buildFlightsUrl('KUL', 'PEN', '2027-02-09', 3) }
          ]
        },
        dayPlan: [
          '<strong>Di 09.02.:</strong> Entspannte Zugfahrt durch Malaysia + 15 Min. Fähre → Einchecken in George Town (die meisten Hawker machen nach CNY genau jetzt wieder auf!).',
          '<strong>Mi–Fr (10.–12.02.):</strong> UNESCO-Altstadt & Street Art morgens, <strong>Penang Hill Standseilbahn</strong>, Peranakan Mansion & abends <strong>Kek Lok Si Tempel</strong> (10.000+ Lichter, täglich 19:00–22:00 bis 20.02.!).',
          '<strong>Sa 13.02. — UNVERGESSLICHES FINALE:</strong> Nachts <strong>Jade Emperor’s Birthday (Pai Ti Kong)</strong> mit Riesen-Feuerwerk an den Clan Jetties (Chew Jetty) – direkt zu Fuß vom Royale Chulan!'
        ]
      },
    {
      id: 'sgn_end',
      num: 7,
      dates: 'So 14.02. – Mo 15.02.',
      ci: '2027-02-14',
      co: '2027-02-15',
      nights: 1,
      colorKey: 'saigon',
      city: 'Saigon Abschied (entspannt nach Tết!)',
      weather: '☀️ 32 °C / 22 °C · Tết ist seit 10.02. vorbei → alles offen & ruhig!',
      badge: '🛫 Heimflug Mo 15.02.',
      hotelKey: 'sgn_end',
      hotelOpts: MP_STAGE_OPTIONS.sgn_end,
      adults: 2,
      rooms: 1,
      isTwoRooms: true,
      transport: finaleIsLg
        ? {
          title: 'Flug 5 (alle 3): Langkawi (LGK) → Saigon (SGN) · So 14.02.',
          meta: 'Meist 1 Umstieg (KUL/SIN) – früh abfliegen, damit ihr abends entspannt in Saigon seid.',
          links: [
            { label: '🔎 Google Flights (3P) ↗', url: buildFlightsUrl('LGK', 'SGN', '2027-02-14', 3) },
            { label: '↩️ Jurek 15.02. SGN→DAD (1P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        }
        : {
          title: 'Flug 4 (alle 3): Penang (PEN) → Saigon (SGN) · AK 1502 (So 14.02.)',
          meta: 'Täglich nonstop 12:05 → 13:00 (1h 55m, ~240–330 € für 3P inkl. Gepäck!) – spart ~250–345 € ggü. BI 383!',
          links: [
            { label: '🔎 Google Flights PEN→SGN (3P) ↗', url: buildFlightsUrl('PEN', 'SGN', '2027-02-14', 3) },
            { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
            { label: '↩️ Jurek 15.02. SGN→DAD (1P) ↗', url: buildFlightsUrl('SGN', 'DAD', '2027-02-15', 1) }
          ]
        },
      dayPlan: [
        '<strong>So 14.02.:</strong> Mittags schon um 13:00 in Saigon! Letztes gemeinsames Abschieds-Dinner & früh schlafen.',
        '<strong>Mo 15.02.:</strong> Mutti & Papi fliegen heim ab T2 · Jurek fliegt gemütlich ab T3/T1 zurück nach Da Nang (~22–24 €).'
      ]
    }
  ];
}

function getUrgentItems(st) {
  const isLg = st.variant === 'langkawi';
  return [
    { group: 'red', key: 'u_sgn_dad', title: 'SGN → DAD (18.01., 2P)', note: 'Vietnam Airlines / Sun PhuQuoc (T3!) – spart Stress' },
    { group: 'red', key: 'u_dad_sin', title: 'DAD → SIN (26.01., 3P)', note: 'SQ / VN nonstop sichern' },
    { group: 'red', key: 'u_sin_bwn', title: 'SIN → BWN (31.01., 3P)', note: 'Royal Brunei BI 422 (12:10→14:20) / SQ' },
    { group: 'red', key: 'u_bwn_kul', title: 'BWN → KUL (03.02., 3P)', note: 'BI 871 (08:50!) o. AK 279 (16:30) – kurz vergleichen' },
    {
      group: 'red',
      key: 'u_finale_tr',
      title: isLg ? 'KUL → LGK (09.02.) & LGK → SGN (14.02.)' : 'KTMB ETS KL → Butterworth (09.02.) & AK 1502 PEN→SGN (14.02.)',
      note: isLg ? 'CNY-Rückreise-Woche früh buchen!' : 'Zug + tägl. Nonstop-Flug 12:05→13:00!'
    },
    { group: 'red', key: 'u_sg_ht', title: 'Singapur-Hotel (26.–31.01., 2 Z.)', note: 'JEN Orchardgateway / Village Bugis ziehen vor Januar an!' },
    {
      group: 'red',
      key: 'u_fin_ht',
      title: isLg ? 'Langkawi-Resort (09.–14.02., 2 Z.)' : 'Penang-Hotel (09.–14.02., 2 Z.)',
      note: isLg ? 'Peak-Trockenzeit + CNY-Woche' : 'Sa 13.02. Chew Jetty Feuerwerk füllt Altstadt schnell!'
    },
    { group: 'amber', key: 'u_sgn_ht', title: 'Saigon 17.–18.01. & 14.–15.02.', note: 'Mit kostenloser Stornierung parken' },
    { group: 'amber', key: 'u_dad_ht', title: 'Da Nang 18.–26.01. (Eltern 1 Z.)', note: 'Free-Cancellation parken (Meliá vs. Sala/Dolphin)' },
    { group: 'amber', key: 'u_bwn_ht', title: 'Brunei 31.01.–03.02. (3N)', note: 'Ruhige Saison – entspannt nach den Flügen fixen' },
    { group: 'amber', key: 'u_kl_ht', title: 'Kuala Lumpur 03.–09.02. (Oasia Suite)', note: 'Kostenlose Stornierung nutzen' },
    { group: 'amber', key: 'u_hsa', title: 'SG HSA Medikamente & Arztliste (14 Tage vorab!)', note: 'hsa.gov.sg checken + Versicherung prüfen' },
    { group: 'amber', key: 'u_cards', title: '3 Gratis-Einreisekarten (72h vorher) + Viettel ASEAN15', note: 'SGAC, MDAC, Brunei E-Arrival · SMS 191' }
  ];
}

function computeMpTotals(st) {
  const v = MP_VARIANTS[st.variant] || MP_VARIANTS.penang;
  const h = sanitizeMpHotels(st.hotels);
  const picked = [
    MP_HOTELS[h.sgn_start],
    MP_HOTELS[h.danang],
    MP_HOTELS[h.singapur],
    MP_HOTELS[h.brunei],
    MP_HOTELS[h.kl],
    st.variant === 'langkawi' ? MP_HOTELS.langkawi_resort : MP_HOTELS[h.finale],
    MP_HOTELS[h.sgn_end]
  ];

  let hotelsParents = 0;
  let hotelsJurek = 0;
  picked.forEach((ht) => {
    if (!ht) return;
    if (ht.isSuite) {
      const p = Math.round((ht.totalEur * 2) / 3);
      hotelsParents += p;
      hotelsJurek += ht.totalEur - p;
    } else {
      hotelsParents += ht.parentsEur || 0;
      hotelsJurek += ht.jurekEur || 0;
    }
  });

  const hotelsTotal = hotelsParents + hotelsJurek;
  const grandTotal = v.transportEur + hotelsTotal;
  const jurekGross = v.transportJurek + hotelsJurek;
  const offset = (st.offsetVisaRun ? 200 : 0) + (st.offsetRent ? 500 : 0);
  const jurekNet = Math.max(0, jurekGross - offset);

  const urgent = getUrgentItems(st);
  const doneUrgent = urgent.filter((u) => Boolean(st.urgentChecked[u.key])).length;

  return {
    variant: v,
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

function renderVariantAndTotals() {
  const sw = document.getElementById('mp-variant-switcher');
  if (sw) {
    sw.innerHTML = Object.values(MP_VARIANTS).map((v) => `
      <button type="button" class="preset-btn mp-variant-btn ${mpState.variant === v.id ? 'active' : ''}" data-mp-variant="${v.id}">
        <strong>${v.label}</strong>
        <span class="preset-price">${v.badge} · ${formatEur(v.transportEur)} Transport (3P)</span>
        <span class="preset-desc">${v.desc}</span>
      </button>
    `).join('');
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
  setText('mp-sum-nights', '29N Eltern / 20N Jurek');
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

  const stages = getStages(mpState);
  host.innerHTML = stages.map((st) => {
    const selId = st.id === 'finale' && mpState.variant === 'langkawi'
      ? 'langkawi_resort'
      : (mpState.hotels[st.hotelKey] || st.hotelOpts[0]);
    const h = MP_HOTELS[selId] || MP_HOTELS[st.hotelOpts[0]];
    const price = h.isSuite ? h.totalEur : ((h.parentsEur || 0) + (h.jurekEur || 0));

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
    if (h.customUrl) {
      actionBtns = `<a href="${h.customUrl}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Geprüfte Resorts auf Booking öffnen ↗</a>`;
    } else if (h.isSplitSolo) {
      actionBtns = `
        <div class="zudritt-dual-actions">
          <a href="${buildAgodaUrl(h.agodaUrl, st.ci, st.nights, 2)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Eltern Rizqun (Agoda 2P) ↗</a>
          <a href="${buildAgodaUrl(h.soloAgodaUrl, st.ci, st.nights, 1)}" target="_blank" rel="noopener" class="btn-utility btn-book-wide">🛏️ Jurek Badi’ah (Agoda 1P) ↗</a>
        </div>
      `;
    } else if (h.isSuite) {
      actionBtns = `<a href="${buildBookingUrl(h.bookingUrl, st.ci, st.co, 3, 2)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 2-Bed-Suite (3P / 2 Z.) auf Booking ↗</a>`;
    } else if (st.isTwoRooms || st.id === 'brunei') {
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
        <div class="hotel-swap-label">Hotel per 1 Klick wechseln:</div>
        <div class="hotel-swap-pills">
          ${st.hotelOpts.map((optId) => {
            const o = MP_HOTELS[optId];
            const op = o.isSuite ? o.totalEur : ((o.parentsEur || 0) + (o.jurekEur || 0));
            return `<button type="button" class="swap-pill ${optId === selId ? 'active' : ''}" data-mp-swap-key="${st.hotelKey}" data-mp-swap-id="${optId}">${o.name.split(' (')[0]} <small>(${formatEur(op)})</small></button>`;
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
              <span class="selected-hotel-cost">${formatEur(price)}</span>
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
  const fin = mpState.variant === 'langkawi'
    ? '09.–14.02. Langkawi (5N, 32–34 °C Strand & klares Meer!)'
    : '09.–14.02. Penang (5N, ETS-Zug + 10.000 Lichter Kek Lok Si + Feuerwerk Sa 13.02.!)';
  return [
    'Hallo Mutti & Papi! 🏆✈️🌴',
    'Ich habe unsere Route einmal komplett optimiert, damit wir 0 Ramadan-Stress, 0 Grenz-Kofferschleppen & überall perfektes Wetter haben:',
    '',
    '• 17.–18.01. Saigon (1N) → 18.–26.01. Da Nang/Hoi An (8N)',
    '• 26.–31.01. Singapur (5N, Papis #1 Prio! – VOR Neujahr & allen Massen)',
    '• 31.01.–03.02. Brunei (3N – 5 Tage VOR Ramadan, alles offen!)',
    '• 03.–09.02. Kuala Lumpur (6N – 78 m² Suite mit Waschmaschine + Chinesisch Neujahr!)',
    `• ${fin}`,
    '• 14.–15.02. Saigon (1N) → Heimflug Mo 15.02.',
    '',
    `Richtwert Flüge + Zug + komfortable Hotels (alle 3 zusammen): ${formatEur(t.grandTotal)}`,
    'Sagt mir kurz Bescheid, ob Penang oder Langkawi – dann buche ich diese Woche alles fest! ❤️'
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
      mpState.variant = vBtn.dataset.mpVariant === 'langkawi' ? 'langkawi' : 'penang';
      saveMpState();
      renderAllMp();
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
      hotels: { ...MP_DEFAULT_STATE.hotels },
      urgentChecked: {}
    };
    saveMpState();
    renderAllMp();
    showToast('Zurückgesetzt auf Helium-Sieger!');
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
