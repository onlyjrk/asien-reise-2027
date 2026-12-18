/* Asien-Reise 2027 – Komplett-Reiseplan (buchungsfertig)
 * Wichtig: nutzt ausschließlich lokales localStorage und schreibt NICHT in Firebase!
 */
const MASTER_STORAGE_KEY = 'asien_reise_2027_masterplan_v1';
const DAILY_POCKET_MONEY_EUR = 890; // Grob für 2 Pers., 29 Tage: Streetfood, Grab, Eintritte

const HOTEL_CATALOG = {
  ibis_saigon: {
    id: 'ibis_saigon',
    name: 'ibis Saigon Airport',
    city: 'Ho Chi Minh City',
    stars: '4★',
    rating: '4,2 / 5',
    rateEur: 75,
    image: 'assets/hotels/ibis_saigon.jpg',
    address: '2 Hong Ha St, Tan Binh, Saigon',
    highlight: '5 Min. zum Terminal · Rooftop-Pool & gutes Frühstück',
    meals: 'Frühstück inkl./buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Saigon+Airport+2+Hong+Ha',
    bookingUrl: 'https://www.booking.com/hotel/vn/ibis-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-saigon-airport_2/hotel/ho-chi-minh-city-vn.html',
    officialUrl: 'https://all.accor.com/hotel/9468/index.de.shtml'
  },
  holiday_inn_sgn: {
    id: 'holiday_inn_sgn',
    name: 'Holiday Inn & Suites Saigon Airport',
    city: 'Ho Chi Minh City',
    stars: '5★',
    rating: '4,5 / 5',
    rateEur: 105,
    image: null,
    placeholderIcon: '🏊',
    placeholderNote: '50m-Pool · ca. 5 Min. per Auto/Shuttle zum Flughafen SGN',
    address: '18E Cong Hoa St, Tan Binh, Saigon',
    highlight: '50m-Pool, große moderne Zimmer & Top-Frühstück',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Holiday+Inn+Suites+Saigon+Airport+18E+Cong+Hoa',
    bookingUrl: 'https://www.booking.com/hotel/vn/holiday-inn-suites-saigon-airport.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/holiday-inn-hotel-and-suites-saigon-airport/hotel/ho-chi-minh-city-vn.html',
    officialUrl: 'https://www.ihg.com/holidayinn/hotels/de/de/ho-chi-minh-city/sgnhi/hoteldetail'
  },
  haian: {
    id: 'haian',
    name: 'HAIAN Beach Hotel & Spa',
    city: 'Da Nang',
    stars: '4★',
    rating: '4,4 / 5',
    rateEur: 57,
    image: 'assets/hotels/haian.webp',
    address: '278 Vo Nguyen Giap St, My Khe Beach, Da Nang',
    highlight: '22. Stock Rooftop-Infinity-Pool direkt am Meer',
    meals: 'Frühstück inkl.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=HAIAN+Beach+Hotel+Spa+278+Vo+Nguyen+Giap+Da+Nang',
    bookingUrl: 'https://www.booking.com/hotel/vn/hai-an-beach-amp-spa.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/haian-beach-hotel-spa/hotel/da-nang-vn.html',
    officialUrl: 'https://haianbeachhotelspa.com/'
  },
  sala: {
    id: 'sala',
    name: 'Sala Danang Beach Hotel',
    city: 'Da Nang',
    stars: '4★+',
    rating: '4,5 / 5',
    rateEur: 68,
    image: 'assets/hotels/sala.jpg',
    address: '36 Lam Hoanh St, Phuoc My, Son Tra, Da Nang',
    highlight: '25. Stock Rooftop-Pool · 1 Min. zum Strand',
    meals: 'Frühstück inkl.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sala+Danang+Beach+Hotel+36+Lam+Hoanh+Da+Nang',
    bookingUrl: 'https://www.booking.com/hotel/vn/sala-danang-beach.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/sala-danang-beach-hotel/hotel/da-nang-vn.html',
    officialUrl: 'https://saladanangbeachhotel.com/'
  },
  melia: {
    id: 'melia',
    name: 'Meliá Vinpearl Danang Riverfront',
    city: 'Da Nang',
    stars: '5★',
    rating: '4,9 / 5',
    rateEur: 75,
    image: 'assets/hotels/melia.jpg',
    address: '341 Tran Hung Dao St, Han River, Da Nang',
    highlight: '36 Etagen · beheizter Indoor-Pool (super im Januar!)',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Melia+Vinpearl+Danang+Riverfront+341+Tran+Hung+Dao',
    bookingUrl: 'https://www.booking.com/hotel/vn/melia-vinpearl-danang-riverfont.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/vinpearl-condotel-riverfront-da-nang/hotel/da-nang-vn.html',
    officialUrl: 'https://www.melia.com/en/hotels/vietnam/da-nang/melia-vinpearl-danang-riverfront'
  },
  sheraton: {
    id: 'sheraton',
    name: 'Four Points by Sheraton Danang',
    city: 'Da Nang',
    stars: '5★ Marriott',
    rating: '4,5 / 5',
    rateEur: 95,
    image: 'assets/hotels/sheraton.jpg',
    address: '118–120 Vo Nguyen Giap St, Phuoc My, Da Nang',
    highlight: '36. Stock Rooftop-Pool · höchstes Strandhotel',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Four+Points+by+Sheraton+Danang+118+Vo+Nguyen+Giap',
    bookingUrl: 'https://www.booking.com/hotel/vn/four-points-by-sheraton-danang.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/four-points-by-sheraton-danang/hotel/da-nang-vn.html',
    officialUrl: 'https://www.marriott.com/en-hotels/dadfp-four-points-danang/overview/'
  },
  ibis_albert: {
    id: 'ibis_albert',
    name: 'ibis Styles Singapore Albert',
    city: 'Singapore',
    stars: '3★+',
    rating: '4,0 / 5',
    rateEur: 130,
    image: 'assets/hotels/ibis_albert.jpg',
    address: '175 Albert Street, Bugis/Rochor, Singapur 189970',
    highlight: '2 Min. zur Rochor MRT · Außenpool (4. Stock)',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Styles+Singapore+Albert+175+Albert+Street+Singapore',
    bookingUrl: 'https://www.booking.com/hotel/sg/ibis-styles-singapore-albert.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/ibis-styles-singapore-albert/hotel/singapore-sg.html',
    officialUrl: 'https://all.accor.com/'
  },
  mercure_bugis: {
    id: 'mercure_bugis',
    name: 'Mercure Singapore Bugis',
    city: 'Singapore',
    stars: '4★',
    rating: '4,2 / 5',
    rateEur: 175,
    image: 'assets/hotels/mercure_bugis.jpg',
    address: '122 Middle Road, Bugis, Singapur 188973',
    highlight: '7. Stock Infinity-Pool · direkt beim Albert Hawker',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercure+Singapore+Bugis+122+Middle+Road+Singapore',
    bookingUrl: 'https://www.booking.com/hotel/sg/mercure-singapore-bugis.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/mercure-singapore-bugis/hotel/singapore-sg.html',
    officialUrl: 'https://www.mercure-singapore-bugis.com/'
  },
  jen_orchard: {
    id: 'jen_orchard',
    name: 'JEN Singapore Orchardgateway (Shangri-La)',
    city: 'Singapore',
    stars: '4★+',
    rating: '4,4 / 5',
    rateEur: 220,
    image: 'assets/hotels/jen_orchard.jpg',
    address: '277 Orchard Road, Somerset, Singapur 238858',
    highlight: '47m Rooftop-Infinity-Pool (19. Stock) · Somerset MRT',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=JEN+Singapore+Orchardgateway+277+Orchard+Road+Singapore',
    bookingUrl: 'https://www.booking.com/hotel/sg/jen-orchardgateway-singapore.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/hotel-jen-orchardgateway-singapore-h28027311/hotel/singapore-sg.html',
    officialUrl: 'https://www.shangri-la.com/en/singapore/jenorchardgateway/'
  },
  sleeping_lion: {
    id: 'sleeping_lion',
    name: 'Sleeping Lion Suites',
    city: 'Kuala Lumpur',
    stars: '4★',
    rating: '4,2 / 5',
    rateEur: 65,
    image: 'assets/hotels/sleeping_lion.jpg',
    address: '5 Jalan Walter Granier, Bukit Bintang, 55100 KL',
    highlight: '37. Stock Infinity-Pool · 5 Min. Jalan Alor Streetfood',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sleeping+Lion+Suites+5+Jalan+Walter+Granier+Kuala+Lumpur',
    bookingUrl: 'https://www.booking.com/hotel/my/sleeping-lion-suites-hotel-kuala-lumpur.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/sleeping-lion-suites-bukit-bintang-h46950615/hotel/kuala-lumpur-my.html',
    officialUrl: 'https://www.sleepinglionsuites.com/'
  },
  face_suites: {
    id: 'face_suites',
    name: 'The Face Suites / Platinum (KLCC)',
    city: 'Kuala Lumpur',
    stars: '5★',
    rating: '4,4 / 5',
    rateEur: 80,
    image: 'assets/hotels/face_suites.webp',
    address: '1020 Jalan Sultan Ismail, KLCC, 50250 KL',
    highlight: '51. Stock 38m-Pool mit direktem Petronas-Blick!',
    meals: 'Frühstück optional / Cafés nebenan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Face+Suites+1020+Jalan+Sultan+Ismail+Kuala+Lumpur',
    bookingUrl: 'https://www.booking.com/hotel/my/the-face-suites.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/the-face-suites-kuala-lumpur/hotel/kuala-lumpur-my.html',
    officialUrl: 'https://www.thefacehospitality.com/'
  },
  capri_kl: {
    id: 'capri_kl',
    name: 'Capri by Fraser, Bukit Bintang',
    city: 'Kuala Lumpur',
    stars: '4★+',
    rating: '4,4 / 5',
    rateEur: 95,
    image: 'assets/hotels/capri_kl.jpg',
    address: '160 Jalan Imbi, Bukit Bintang, 55100 KL',
    highlight: '41. Stock Salzwasser-Infinity-Pool · großes Frühstück',
    meals: 'Frühstück buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Capri+by+Fraser+Bukit+Bintang+160+Jalan+Imbi+Kuala+Lumpur',
    bookingUrl: 'https://www.booking.com/hotel/my/capri-by-fraser-bukit-bintang.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/capri-by-fraser-bukit-bintang/hotel/kuala-lumpur-my.html',
    officialUrl: 'https://www.frasershospitality.com/en/malaysia/kuala-lumpur/capri-by-fraser-bukit-bintang/'
  },
  rizqun: {
    id: 'rizqun',
    name: 'The Rizqun International Hotel',
    city: 'Bandar Seri Begawan',
    stars: '4★+',
    rating: '4,3 / 5',
    rateEur: 85,
    image: null,
    placeholderIcon: '🕌',
    placeholderNote: 'Direkt an The Mall (Gadong) · Außenpool & großes Frühstück',
    address: 'Abdul Razak Complex, Gadong, Bandar Seri Begawan',
    highlight: 'Außenpool, Sauna & viele Restaurants direkt im Haus',
    meals: 'Frühstück inkl.',
    note: 'Falls Booking.com für 10.–14.02.2027 voll anzeigt: auf Agoda ausweichen oder unten in Etappe 5 aufs Radisson wechseln.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rizqun+International+Hotel+Gadong+Brunei',
    bookingUrl: 'https://www.booking.com/hotel/bn/po-the-rizqun-international-hotel.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/the-rizqun-international-hotel-h98899575/hotel/bandar-seri-begawan-bn.html',
    officialUrl: 'https://www.rizquninternational.com/'
  },
  radisson_brunei: {
    id: 'radisson_brunei',
    name: 'Radisson Hotel Brunei Darussalam',
    city: 'Bandar Seri Begawan',
    stars: '4★+',
    rating: '4,4 / 5',
    rateEur: 98,
    image: 'assets/hotels/radisson_brunei.jpg',
    address: 'Jalan Tasek, Bandar Seri Begawan BS8211',
    highlight: 'Zentrum · Pool, Top-Frühstück & 5 Min. zur goldenen Moschee',
    meals: 'Frühstück inkl./buchbar',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Radisson+Hotel+Brunei+Darussalam+Jalan+Tasek',
    bookingUrl: 'https://www.booking.com/hotel/bn/radisson-brunei-darussalam.de.html',
    agodaUrl: 'https://www.agoda.com/de-de/radisson-hotel-brunei/hotel/bandar-seri-begawan-bn.html',
    officialUrl: 'https://www.radissonhotels.com/'
  }
};

const PRESETS = {
  budget: {
    label: '💚 Spar-Paket',
    desc: 'Alle 4 Ziele, schöne Hotels mit Pool & Frühstück zum kleinsten Preis',
    hotels: {
      sgn_start: 'ibis_saigon',
      danang: 'haian',
      singapur: 'ibis_albert',
      kl: 'sleeping_lion',
      brunei: 'rizqun',
      sgn_end: 'ibis_saigon'
    }
  },
  balanced: {
    label: '⭐ Goldene Mitte (Empfehlung)',
    desc: 'Muttis & Papis Kompromiss: Top-Lage, starke Pools & bestes Preis-Leistung',
    hotels: {
      sgn_start: 'ibis_saigon',
      danang: 'sala',
      singapur: 'mercure_bugis',
      kl: 'sleeping_lion',
      brunei: 'radisson_brunei',
      sgn_end: 'ibis_saigon'
    }
  },
  comfort: {
    label: '✨ Komfort-Paket',
    desc: 'Maximale Höhe (36./41. Stock), 47m-Infinity-Pool in Singapur & 5★-Feeling',
    hotels: {
      sgn_start: 'holiday_inn_sgn',
      danang: 'sheraton',
      singapur: 'jen_orchard',
      kl: 'capri_kl',
      brunei: 'radisson_brunei',
      sgn_end: 'holiday_inn_sgn'
    }
  }
};

const STOPS = [
  {
    id: 'sgn_start',
    num: 1,
    cityLabel: 'Saigon (Kurzstopp zum Ausschlafen)',
    colorKey: 'saigon',
    badge: '🛬 Ankunft Langstrecke',
    dateLabel: (direct) => (direct ? 'So 17.01. (keine Übernachtung)' : 'So 17.01. – Mo 18.01.'),
    checkIn: '2027-01-17',
    checkOut: '2027-01-18',
    nights: (direct) => (direct ? 0 : 1),
    hotelOptions: ['ibis_saigon', 'holiday_inn_sgn'],
    payMethod: 'fx',
    payCurrency: 'VND',
    payBadge: '💳 Direkt buchbar · in VND zahlen',
    payHint: 'An der Kasse in VND abrechnen lassen (kein EUR-Checkout!).',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Nach dem Langstreckenflug sofort duschen & ausschlafen (nur 5 Min. vom Terminal)',
      'Abends lockere Pho-Suppe oder einfach früh schlafen gegen den Jetlag'
    ],
    transportBefore: null
  },
  {
    id: 'danang',
    num: 2,
    cityLabel: 'Da Nang & Hoi An (bei Jurek)',
    colorKey: 'danang',
    badge: '🏖️ Start: Vietnam mit Jurek',
    dateLabel: (direct) => (direct ? 'So 17.01. – Mi 27.01.' : 'Mo 18.01. – Mi 27.01.'),
    checkIn: (direct) => (direct ? '2027-01-17' : '2027-01-18'),
    checkOut: '2027-01-27',
    nights: (direct) => (direct ? 10 : 9),
    hotelOptions: ['haian', 'sala', 'melia', 'sheraton'],
    payMethod: 'fx',
    payCurrency: 'VND',
    payBadge: '💳 Direkt buchbar · in VND zahlen',
    payHint: 'In VND abrechnen lassen (kein EUR-Checkout!). Tipp im Januar: Meliá hat beheizten Indoor-Pool.',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Zusammen mit Saigon genau 10 Nächte Vietnam zum Start – noch entspannt vor Tết!',
      'Morgens: Altstadt Hoi An (Lampions & Boot), Marmorberge & Lady Buddha, ggf. Goldene Brücke',
      'Nachmittags: Strandspaziergang oder Rooftop-Pool · Abends: Streetfood & gemütliche Cafés mit Jurek'
    ],
    transportBefore: {
      id: 'flight_sgn_dad',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 1: Saigon (SGN) → Da Nang (DAD)',
      dateLabel: (direct) => (direct ? 'So 17.01.2027 (mind. 4–5 Std. Puffer!)' : 'Mo 18.01.2027 (entspannt mittags)'),
      dateIso: (direct) => (direct ? '2027-01-17' : '2027-01-18'),
      meta: 'ca. 1h 25m direkt · Vietnam Airlines / VietJet · inkl. 20 kg Gepäck',
      priceEur2: 130,
      payMethod: 'fx',
      payCurrency: 'VND',
      payBadge: '💳 Direkt buchbar · in VND zahlen',
      payHint: 'In VND buchen – Tipp: Vietnam Airlines verlangt 0 € Kartengebühr (auch mit deutscher Karte).',
      ownerMode: 'pushtan',
      ownerBadge: '🤝 Jurek füllt aus · Eltern-Karte / pushTAN empfohlen',
      ownerHint: 'Vietnam Airlines prüft gelegentlich die zahlende Karte beim Check-in. Am saubersten: Jurek füllt alles aus, ihr gebt im kurzen Call per pushTAN auf eurer 0-%-Karte frei.',
      links: (direct) => {
        const d = direct ? '2027-01-17' : '2027-01-18';
        return [
          { label: '🔎 Google Flights', url: buildFlightsUrl('SGN', 'DAD', d) },
          { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' },
          { label: 'VietJet ↗', url: 'https://www.vietjetair.com/en' }
        ];
      }
    }
  },
  {
    id: 'singapur',
    num: 3,
    cityLabel: 'Singapur (noch vor Chinesisch Neujahr!)',
    colorKey: 'singapur',
    badge: '🦁 Weltstadt & Hawker-Food',
    dateLabel: () => 'Mi 27.01. – Mo 01.02.',
    checkIn: '2027-01-27',
    checkOut: '2027-02-01',
    nights: () => 5,
    hotelOptions: ['ibis_albert', 'mercure_bugis', 'jen_orchard'],
    payMethod: 'fx',
    payCurrency: 'SGD',
    payBadge: '💳 Direkt buchbar · in SGD zahlen',
    payHint: 'In SGD abrechnen lassen – niemals „in EUR bezahlen“ wählen!',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Günstigeres Timing: 5 Nächte genau VOR den teuren Chinesisch-Neujahr-Feiertagen (6.2.)',
      'Morgens: Gardens by the Bay, Marina Bay, Botanischer Garten & Chinatown per U-Bahn (MRT)',
      'Nachmittags: Dachpool · Abends: berühmte Hawker Center (4–8 € pro Portion!)'
    ],
    transportBefore: {
      id: 'flight_dad_sin',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 2: Da Nang (DAD) → Singapur (SIN)',
      dateLabel: () => 'Mi 27.01.2027',
      dateIso: () => '2027-01-27',
      meta: 'ca. 2h 50m direkt · Vietnam Airlines / Singapore Air / Scoot · inkl. Gepäck',
      priceEur2: 230,
      payMethod: 'fx',
      payCurrency: 'VND',
      payBadge: '💳 Direkt buchbar · in VND zahlen',
      payHint: 'In VND abrechnen lassen (kein EUR-Checkout!) – Direktflug spart viel Zeit.',
      ownerMode: 'pushtan',
      ownerBadge: '🤝 Jurek füllt aus · Eltern-Karte / pushTAN empfohlen',
      ownerHint: 'Bei Vietnam Airlines / Singapore Airlines am besten im Call per Eltern-Karte (pushTAN) zahlen – vermeidet seltene Kartenprüfungen beim Check-in.',
      links: () => [
        { label: '🔎 Google Flights', url: buildFlightsUrl('DAD', 'SIN', '2027-01-27') },
        { label: 'Vietnam Airlines ↗', url: 'https://www.vietnamairlines.com/vn/en/home' },
        { label: 'Scoot ↗', url: 'https://www.flyscoot.com/en' }
      ]
    }
  },
  {
    id: 'kl',
    num: 4,
    cityLabel: 'Kuala Lumpur (1 Woche mit Jurek + 🏮 Neujahr)',
    colorKey: 'kl',
    badge: '🏙️ Hochhaus-Pools & Streetfood',
    tetBadge: '🏮 Chinesisch Neujahr (6.2.)',
    dateLabel: () => 'Mo 01.02. – Mi 10.02.',
    checkIn: '2027-02-01',
    checkOut: '2027-02-10',
    nights: () => 9,
    hotelOptions: ['sleeping_lion', 'face_suites', 'capri_kl'],
    payMethod: 'fx',
    payCurrency: 'MYR',
    payBadge: '💳 Direkt buchbar · in MYR zahlen',
    payHint: 'In MYR abrechnen lassen – kein EUR-Checkout.',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Volle gemeinsame Zeit mit Jurek in KL – günstige 4★/5★ Wolkenkratzer-Hotels & top Essen',
      'Morgens: Petronas Towers, Batu Caves & Tagesausflug ins historische Malakka',
      'Samstag 06.02.: Chinesisch Neujahr mit Lichtern & Drachentänzen · Abends Jalan Alor Streetfood'
    ],
    transportBefore: {
      id: 'train_sin_kul',
      isTrain: true,
      icon: '🚆',
      title: 'Zugfahrt: Singapur → Kuala Lumpur (KL Sentral)',
      dateLabel: () => 'Mo 01.02.2027 (2 separate Tickets buchen)',
      dateIso: () => '2027-02-01',
      meta: '5-Min.-Grenzzug (Shuttle Tebrau – bzw. neue Direktbahn RTS Link, falls ab Feb 2027 geöffnet) + moderner Schnellzug (ETS, ca. 4,5–5 Std. gesamt)',
      priceEur2: 45,
      payMethod: 'fx',
      payCurrency: 'MYR',
      payBadge: '💳 Direkt buchbar · in MYR zahlen',
      payHint: 'Im offiziellen Bahn-Portal (KTMB) direkt in MYR zahlen. Früh buchen – vor Chinesisch Neujahr schnell voll.',
      ownerMode: 'jurek',
      ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
      links: () => [
        { label: '🚆 Zugtickets öffnen (KTMB) ↗', url: 'https://online.ktmb.com.my/' },
        { label: '✈️ Flug-Backup (1h)', url: buildFlightsUrl('SIN', 'KUL', '2027-02-01') }
      ]
    }
  },
  {
    id: 'brunei',
    num: 5,
    cityLabel: 'Brunei (Bandar Seri Begawan)',
    colorKey: 'brunei',
    badge: '🕌 Ruhiges Sultanat & Borneo',
    dateLabel: () => 'Mi 10.02. – So 14.02.',
    checkIn: '2027-02-10',
    checkOut: '2027-02-14',
    nights: () => 4,
    hotelOptions: ['rizqun', 'radisson_brunei'],
    payMethod: 'fx',
    payCurrency: 'BND',
    payBadge: '💳 Direkt buchbar · in BND zahlen',
    payHint: 'In BND (1:1 an SGD gekoppelt) abrechnen lassen – kein EUR-Checkout.',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Perfektes ruhiges Gegenprogramm nach den Metropolen – sicher, sauber & entspannt',
      'Goldene Omar-Ali-Saifuddien-Moschee, Jame’ Asr Hassanil Bolkiah & Wasserdorf Kampong Ayer',
      'Bootsfahrt durch die Mangroven zu Nasenaffen · abends leckerer Gadong-Nachtmarkt'
    ],
    transportBefore: {
      id: 'flight_kul_bwn',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 3: Kuala Lumpur (KUL) → Brunei (BWN)',
      dateLabel: () => 'Mi 10.02.2027',
      dateIso: () => '2027-02-10',
      meta: 'ca. 2h 20m direkt · AirAsia / Royal Brunei · inkl. Gepäck',
      priceEur2: 160,
      payMethod: 'fx',
      payCurrency: 'MYR',
      payBadge: '💳 Direkt buchbar · in MYR zahlen',
      payHint: 'In MYR direkt bei der Airline buchen – spart Vermittler-Gebühren.',
      ownerMode: 'jurek',
      ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
      links: () => [
        { label: '🔎 Google Flights', url: buildFlightsUrl('KUL', 'BWN', '2027-02-10') },
        { label: 'AirAsia ↗', url: 'https://www.airasia.com/en/gb' },
        { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
      ]
    }
  },
  {
    id: 'sgn_end',
    num: 6,
    cityLabel: 'Saigon (sicherer Puffer vor Rückflug)',
    colorKey: 'saigon',
    badge: '🛫 Heimflug Mo 15.02.',
    dateLabel: () => 'So 14.02. – Mo 15.02.',
    checkIn: '2027-02-14',
    checkOut: '2027-02-15',
    nights: () => 1,
    hotelOptions: ['ibis_saigon', 'holiday_inn_sgn'],
    payMethod: 'fx',
    payCurrency: 'VND',
    payBadge: '💳 Direkt buchbar · in VND zahlen',
    payHint: 'Letzte Nacht in Flughafennähe – in VND buchen & am 15.02. stressfrei heimfliegen.',
    ownerMode: 'jurek',
    ownerBadge: '✅ Jurek bucht komplett auf Eltern-Namen',
    highlights: [
      'Dank Sonntags-Direktflug aus Brunei Ankunft ca. 19:45 in Saigon (null Umsteige-Stress!)',
      '5 Min. vom Terminal ausschlafen, morgens letztes Frühstück & dann entspannt ab nach Deutschland'
    ],
    transportBefore: {
      id: 'flight_bwn_sgn',
      isTrain: false,
      icon: '✈️',
      title: 'Flug 4: Brunei (BWN) → Saigon (SGN) · Direktflug am Sonntag',
      dateLabel: () => 'So 14.02.2027 · 18:50 → 19:45 (Sonntag = Direktflugtag)',
      dateIso: () => '2027-02-14',
      meta: 'ca. 1h 55m direkt · Royal Brunei · inkl. Gepäck',
      priceEur2: 270,
      payMethod: 'fx',
      payCurrency: 'BND',
      payBadge: '💳 Direkt buchbar · in BND zahlen',
      payHint: 'In BND zahlen. Royal Brunei fliegt BWN→SGN regulär Do (BI 381) & So (BI 383) direkt – Sonntag 14.02.2027 passt! Flugplan vor Buchung kurz bestätigen.',
      ownerMode: 'pushtan',
      ownerBadge: '🤝 Jurek füllt aus · Eltern-Karte / pushTAN empfohlen',
      ownerHint: 'Royal Brunei verlangt teils die Kreditkarte bei Vorlage am Schalter. Am besten im kurzen Call gemeinsam per Eltern-Karte (pushTAN) freigeben.',
      links: () => [
        { label: '🔎 Google Flights', url: buildFlightsUrl('BWN', 'SGN', '2027-02-14') },
        { label: 'Royal Brunei ↗', url: 'https://www.flyroyalbrunei.com/' }
      ]
    }
  }
];

function buildFlightsUrl(from, to, dateIso) {
  const params = new URLSearchParams({
    q: `Flights from ${from} to ${to} on ${dateIso} 2 adults one way`,
    hl: 'de'
  });
  return `https://www.google.com/travel/flights?${params.toString()}`;
}

function buildBookingUrl(hotel, checkIn, checkOut) {
  return `${hotel.bookingUrl}?checkin=${checkIn}&checkout=${checkOut}&group_adults=2&no_rooms=1&group_children=0`;
}

function buildAgodaUrl(hotel, checkIn, nights) {
  return `${hotel.agodaUrl}?checkIn=${checkIn}&los=${nights}&adults=2&rooms=1`;
}

function formatEur(num) {
  return `${Math.round(num).toLocaleString('de-DE')} €`;
}

function formatDateDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function formatDateShortDe(iso) {
  if (!iso || typeof iso !== 'string') return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.`;
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

function buildActiveBookingQueue(st) {
  const items = [];
  STOPS.forEach((stop) => {
    if (stop.transportBefore) {
      const tr = stop.transportBefore;
      const trLinks = tr.links(st.directOnward);
      const primary = trLinks[0];
      items.push({
        key: tr.id,
        kind: tr.isTrain ? 'train' : 'flight',
        stopId: stop.id,
        title: `${tr.icon} ${tr.title}`,
        dateText: tr.dateLabel(st.directOnward),
        priceEur: tr.priceEur2,
        currency: tr.payCurrency,
        ownerMode: tr.ownerMode || 'jurek',
        ownerBadge: tr.ownerBadge || '✅ Jurek bucht komplett auf Eltern-Namen',
        ownerHint: tr.ownerHint || '',
        checkHint: tr.isTrain
          ? `2 Erwachsene · 2 separate Tickets (Grenzzug + Schnellzug) · in ${tr.payCurrency} zahlen (NIE in EUR abrechnen lassen!)`
          : `2 Erwachsene · inkl. 20 kg Gepäck · in ${tr.payCurrency} zahlen (NIE in EUR abrechnen lassen!)`,
        extraNote: tr.payHint || '',
        primaryLabel: tr.isTrain ? '🚆 Zugtickets öffnen (KTMB) ↗' : '✈️ Flug auf Google Flights öffnen ↗',
        primaryUrl: primary.url,
        secondaryUrl: trLinks[1] ? trLinks[1].url : null,
        secondaryLabel: trLinks[1] ? trLinks[1].label : null,
        checked: Boolean(st.checked[tr.id])
      });
    }

    const nights = stop.nights(st.directOnward);
    if (nights > 0) {
      const ci = typeof stop.checkIn === 'function' ? stop.checkIn(st.directOnward) : stop.checkIn;
      const co = stop.checkOut;
      const hotelId = stop.hotelOptions.includes(st.selectedHotels[stop.id]) ? st.selectedHotels[stop.id] : stop.hotelOptions[0];
      const hotel = HOTEL_CATALOG[hotelId] || HOTEL_CATALOG[stop.hotelOptions[0]];
      const key = `hotel_${stop.id}`;
      items.push({
        key,
        kind: 'hotel',
        stopId: stop.id,
        hotelId: hotel.id,
        title: `🏨 ${hotel.name}`,
        dateText: `${formatDateDe(ci)} → ${formatDateDe(co)} (${nights === 1 ? '1 Nacht' : `${nights} Nächte`})`,
        priceEur: hotel.rateEur * nights,
        currency: stop.payCurrency,
        ownerMode: stop.ownerMode || 'jurek',
        ownerBadge: stop.ownerBadge || '✅ Jurek bucht komplett auf Eltern-Namen',
        ownerHint: stop.ownerHint || '',
        checkHint: `2 Erwachsene · 1 Zimmer · Frühstück im gewählten Tarif prüfen · in ${stop.payCurrency} zahlen (NIE in EUR abrechnen lassen!)`,
        extraNote: hotel.note || '',
        primaryLabel: '🏨 Direkt auf Booking.com buchen ↗',
        primaryUrl: buildBookingUrl(hotel, ci, co),
        secondaryUrl: buildAgodaUrl(hotel, ci, nights),
        secondaryLabel: 'Agoda als Alternative ↗',
        checked: Boolean(st.checked[key])
      });
    }
  });

  const totalSteps = items.length;
  return items.map((item, idx) => ({ ...item, stepNum: idx + 1, totalSteps }));
}

const DEFAULT_MASTER_STATE = {
  preset: 'balanced',
  directOnward: false,
  selectedHotels: { ...PRESETS.balanced.hotels },
  checked: {},
  prep: { passports: false, bi383: false, cardLimit: false },
  lastCompletedKey: null
};

function sanitizePrep(rawPrep) {
  const clean = { passports: false, bi383: false, cardLimit: false };
  if (!isPlainObject(rawPrep)) return clean;
  clean.passports = Boolean(rawPrep.passports);
  clean.bi383 = Boolean(rawPrep.bi383);
  clean.cardLimit = Boolean(rawPrep.cardLimit);
  return clean;
}

function sanitizeSelectedHotels(rawHotels) {
  const clean = { ...PRESETS.balanced.hotels };
  if (!isPlainObject(rawHotels)) return clean;
  STOPS.forEach((stop) => {
    const candidate = rawHotels[stop.id];
    if (typeof candidate === 'string' && stop.hotelOptions.includes(candidate) && HOTEL_CATALOG[candidate]) {
      clean[stop.id] = candidate;
    }
  });
  return clean;
}

function loadMasterState() {
  try {
    const raw = localStorage.getItem(MASTER_STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_MASTER_STATE,
        selectedHotels: { ...PRESETS.balanced.hotels },
        checked: {},
        prep: sanitizePrep(null),
        lastCompletedKey: null
      };
    }
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) {
      return {
        ...DEFAULT_MASTER_STATE,
        selectedHotels: { ...PRESETS.balanced.hotels },
        checked: {},
        prep: sanitizePrep(null),
        lastCompletedKey: null
      };
    }
    return {
      ...DEFAULT_MASTER_STATE,
      preset: typeof parsed.preset === 'string' ? parsed.preset : 'balanced',
      directOnward: Boolean(parsed.directOnward),
      selectedHotels: sanitizeSelectedHotels(parsed.selectedHotels),
      checked: isPlainObject(parsed.checked) ? parsed.checked : {},
      prep: sanitizePrep(parsed.prep),
      lastCompletedKey: typeof parsed.lastCompletedKey === 'string' ? parsed.lastCompletedKey : null
    };
  } catch (e) {
    return {
      ...DEFAULT_MASTER_STATE,
      selectedHotels: { ...PRESETS.balanced.hotels },
      checked: {},
      prep: sanitizePrep(null),
      lastCompletedKey: null
    };
  }
}

let masterState = loadMasterState();

function saveMasterState() {
  try {
    localStorage.setItem(MASTER_STORAGE_KEY, JSON.stringify(masterState));
  } catch (e) {
    // Ignore storage quota issues
  }
}

function computeTotals(st) {
  let nightsTotal = 0;
  let hotelsTotal = 0;
  let transportTotal = 0;
  let vnTotal = 0;
  let fxTotal = 0;
  let bookedCount = 0;
  let activeItemsCount = 0;

  STOPS.forEach((stop) => {
    const nights = stop.nights(st.directOnward);
    nightsTotal += nights;

    if (stop.transportBefore) {
      const tr = stop.transportBefore;
      transportTotal += tr.priceEur2;
      if (tr.payMethod === 'vn') vnTotal += tr.priceEur2;
      else fxTotal += tr.priceEur2;
      activeItemsCount++;
      if (st.checked[tr.id]) bookedCount++;
    }

    if (nights > 0) {
      const hotelId = st.selectedHotels[stop.id] || stop.hotelOptions[0];
      const hotel = HOTEL_CATALOG[hotelId] || HOTEL_CATALOG[stop.hotelOptions[0]];
      const cost = hotel.rateEur * nights;
      hotelsTotal += cost;
      if (stop.payMethod === 'vn') vnTotal += cost;
      else fxTotal += cost;
      activeItemsCount++;
      if (st.checked[`hotel_${stop.id}`]) bookedCount++;
    }
  });

  const prebookTotal = transportTotal + hotelsTotal;
  const grandTotal = prebookTotal + DAILY_POCKET_MONEY_EUR;
  const estSavings = Math.round(prebookTotal * 0.048);

  return {
    nightsTotal,
    hotelsTotal,
    transportTotal,
    prebookTotal,
    grandTotal,
    vnTotal,
    fxTotal,
    estSavings,
    bookedCount,
    activeItemsCount
  };
}

function computePresetPrebook(presetKey, directOnward) {
  const p = PRESETS[presetKey];
  if (!p) return 0;
  return computeTotals({ preset: presetKey, directOnward, selectedHotels: p.hotels, checked: {} }).prebookTotal;
}

function detectActivePreset() {
  for (const [k, p] of Object.entries(PRESETS)) {
    const allMatch = STOPS
      .filter((s) => s.nights(masterState.directOnward) > 0)
      .every((s) => {
        const cur = s.hotelOptions.includes(masterState.selectedHotels[s.id]) ? masterState.selectedHotels[s.id] : s.hotelOptions[0];
        return cur === p.hotels[s.id];
      });
    if (allMatch) return k;
  }
  return 'custom';
}

function renderPresetsAndSummary() {
  const activePreset = detectActivePreset();
  const presetsEl = document.getElementById('master-presets');
  if (presetsEl) {
    presetsEl.innerHTML = Object.entries(PRESETS).map(([key, p]) => {
      const pre = computePresetPrebook(key, masterState.directOnward);
      return `
        <button type="button" class="preset-btn ${activePreset === key ? 'active' : ''}" data-preset="${key}">
          <strong>${p.label}</strong>
          <span class="preset-price">${formatEur(pre)} Flüge+Hotels</span>
          <span class="preset-desc">${p.desc}</span>
        </button>
      `;
    }).join('');
  }

  const toggleEl = document.getElementById('direct-onward-toggle');
  if (toggleEl) {
    toggleEl.checked = Boolean(masterState.directOnward);
  }

  const totals = computeTotals(masterState);
  const setText = (id, txt) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  };

  setText('sum-transport', formatEur(totals.transportTotal));
  setText('sum-hotels', formatEur(totals.hotelsTotal));
  setText('sum-nights-label', `${totals.nightsTotal} Nächte (2 Pers.)`);
  setText('sum-prebook', formatEur(totals.prebookTotal));
  setText('sum-grand', formatEur(totals.grandTotal));
  setText('sum-pocket', `+ ${formatEur(DAILY_POCKET_MONEY_EUR)} vor Ort`);
  setText('pay-savings-amount', `ca. ${formatEur(Math.max(100, totals.estSavings - 20))} – ${formatEur(totals.estSavings + 35)}`);
  setText('progress-badge', `${totals.bookedCount} / ${totals.activeItemsCount} gebucht`);
  setText('sticky-total-text', `Vorab: ${formatEur(totals.prebookTotal)} (${totals.nightsTotal}N)`);
  setText('sticky-progress-text', `${totals.bookedCount} von ${totals.activeItemsCount} Bausteinen gebucht`);
}

function renderBookingPrepBar() {
  const host = document.getElementById('booking-prep-bar');
  if (!host) return;
  const prep = sanitizePrep(masterState.prep);
  const items = [
    { key: 'passports', label: '📸 Passfotos (gültig ≥ Aug 2027) liegen vor' },
    { key: 'bi383', label: '✈️ BI 383 (So 14.02.2027) live verfügbar' },
    { key: 'cardLimit', label: '💳 Kartenlimit & 30-Min.-Call bereit' }
  ];
  const doneCount = items.filter((item) => prep[item.key]).length;
  host.innerHTML = `
    <div class="prep-bar-head">
      <strong>Vorbereitung vor Buchungsstart (${doneCount}/3)</strong>
      <small>Nur lokal in Jureks Browser gespeichert</small>
    </div>
    <div class="prep-items-row">
      ${items.map((item) => `
        <label class="prep-chip ${prep[item.key] ? 'is-done' : ''}">
          <input type="checkbox" class="prep-checkbox" data-prep-key="${item.key}" ${prep[item.key] ? 'checked' : ''} />
          <span>${item.label}</span>
        </label>
      `).join('')}
    </div>
    <button type="button" id="wa-prep-btn" class="btn-utility prep-wa-btn">📩 Passdaten &amp; Anruf von Mutti anfragen (WhatsApp)</button>
  `;
}

function buildPrepWhatsAppText() {
  return [
    'Hallo Mutti & Papi! ❤️',
    'Ich buche euch den kompletten Asien-Urlaub 2027 jetzt gern komplett durch (alle Hotels, Zugtickets, Flüge & die 3 Einreisekarten).',
    '',
    'Dafür brauche ich von euch nur 2 kurze Sachen:',
    '1️⃣ Ein Foto der Datenseite von beiden Reisepässen (kurz checken: gültig bis mind. August 2027).',
    '2️⃣ Ein kurzes Telefonat (~30 Min.), in dem ich Vietnam Airlines & Royal Brunei fertig ausfülle und ihr einfach per pushTAN mit eurer 0-%-Karte freigebt.',
    '',
    'Wann passt es euch diese Woche für einen kurzen Anruf? ☎️✈️'
  ].join('\n');
}

function renderBookingAssistant() {
  const host = document.getElementById('booking-assistant-card');
  if (!host) return;
  const wasStepsOpen = Boolean(host.querySelector('.assistant-steps-drawer[open]'));
  const queue = buildActiveBookingQueue(masterState);
  const doneCount = queue.filter((q) => q.checked).length;
  const total = queue.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const next = queue.find((q) => !q.checked);
  const canUndo = Boolean(masterState.lastCompletedKey && masterState.checked[masterState.lastCompletedKey]);

  const undoHtml = canUndo
    ? `<div class="assistant-undo-row"><button type="button" class="btn-text-subtle assistant-undo-btn" data-undo-last="1">↶ Letzten Schritt rückgängig machen</button></div>`
    : '';

  const overviewDrawerHtml = `
    <details class="more-options-drawer assistant-steps-drawer" ${wasStepsOpen ? 'open' : ''}>
      <summary>📋 Alle ${total} Schritte anzeigen / korrigieren</summary>
      <div class="assistant-steps-list">
        ${queue.map((q) => `
          <label class="assistant-step-mini ${q.checked ? 'is-done' : ''}">
            <input type="checkbox" class="booking-checkbox" data-check-key="${q.key}" ${q.checked ? 'checked' : ''} />
            <span><strong>${q.stepNum}.</strong> ${q.title} <small>(${formatEur(q.priceEur)})</small></span>
          </label>
        `).join('')}
      </div>
    </details>
  `;

  if (!next) {
    host.innerHTML = `
      <div class="assistant-progress-head">
        <strong>🎉 Alles fertig gebucht!</strong>
        <span>${doneCount} / ${total} erledigt (100 %)</span>
      </div>
      <div class="assistant-progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="assistant-progress-fill" style="width: 100%"></div></div>
      <div class="assistant-done-box">
        <p><strong>Super gemacht!</strong> Alle ${total} Bausteine sind abgehakt. Jetzt nur noch 3 Tage vor den jeweiligen Einreisen die kostenlosen Online-Karten (Singapur, Malaysia, Brunei) ausfüllen – und dann ab in die Sonne! ☀️🌴</p>
      </div>
      ${undoHtml}
      ${overviewDrawerHtml}
    `;
    return;
  }

  const swapRizqunBtn = next.hotelId === 'rizqun'
    ? `<button type="button" class="swap-pill assistant-swap-radisson" data-stop-id="brunei" data-hotel-id="radisson_brunei">→ Direkt auf Radisson wechseln (98 €/N)</button>`
    : '';

  const ownerCls = next.ownerMode === 'pushtan' ? 'owner-badge-pushtan' : 'owner-badge-jurek';

  host.innerHTML = `
    <div class="assistant-progress-head">
      <strong>Schritt ${next.stepNum} von ${total}</strong>
      <span>${doneCount} von ${total} erledigt</span>
    </div>
    <div class="assistant-progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="assistant-progress-fill" style="width: ${pct}%"></div></div>
    <div class="assistant-spotlight">
      <div class="assistant-step-eyebrow">Jurek · Jetzt als Nächstes dran:</div>
      <div class="assistant-owner-row">
        <span class="owner-badge ${ownerCls}">${next.ownerBadge}</span>
      </div>
      <h3 class="assistant-title">${next.title}</h3>
      <div class="assistant-meta">
        <span>📅 ${next.dateText}</span>
        <strong>${formatEur(next.priceEur)} <small>(2 Pers.)</small></strong>
      </div>
      <div class="assistant-check-box">
        <strong>Kurz prüfen beim Buchen:</strong> ${next.checkHint}
        ${next.ownerHint ? `<div class="assistant-extra-note">🤝 ${next.ownerHint}</div>` : ''}
        ${next.extraNote ? `<div class="assistant-extra-note">💡 ${next.extraNote}</div>` : ''}
      </div>
      <div class="assistant-actions">
        <a href="${next.primaryUrl}" target="_blank" rel="noopener" class="btn btn-primary assistant-main-btn">${next.primaryLabel}</a>
        <button type="button" class="btn assistant-done-btn" data-complete-key="${next.key}">✓ Schon gebucht – weiter zum nächsten Schritt</button>
      </div>
      ${swapRizqunBtn ? `<div class="assistant-alt-row">${swapRizqunBtn}</div>` : ''}
      ${next.secondaryUrl ? `<div class="assistant-alt-row"><a href="${next.secondaryUrl}" target="_blank" rel="noopener" class="assistant-alt-link">${next.secondaryLabel}</a></div>` : ''}
      ${undoHtml}
      ${overviewDrawerHtml}
    </div>
  `;
}

function renderItinerary() {
  const container = document.getElementById('itinerary-container');
  if (!container) return;

  const openDrawerIds = new Set();
  container.querySelectorAll('details[data-drawer-id][open]').forEach((d) => {
    openDrawerIds.add(d.dataset.drawerId);
  });

  container.innerHTML = STOPS.map((stop) => {
    const nights = stop.nights(masterState.directOnward);
    const isSkipped = nights === 0;
    const ci = typeof stop.checkIn === 'function' ? stop.checkIn(masterState.directOnward) : stop.checkIn;
    const co = stop.checkOut;
    const hotelId = stop.hotelOptions.includes(masterState.selectedHotels[stop.id]) ? masterState.selectedHotels[stop.id] : stop.hotelOptions[0];
    const hotel = HOTEL_CATALOG[hotelId] || HOTEL_CATALOG[stop.hotelOptions[0]];
    const hotelTotal = hotel.rateEur * nights;
    const hotelChecked = Boolean(masterState.checked[`hotel_${stop.id}`]);

    let transportHtml = '';
    if (stop.transportBefore) {
      const tr = stop.transportBefore;
      const trChecked = Boolean(masterState.checked[tr.id]);
      const trLinks = tr.links(masterState.directOnward);
      const primaryLink = trLinks[0];
      const secondaryLinks = trLinks.slice(1);
      const primaryLabel = tr.isTrain ? '🚆 Zugtickets öffnen (KTMB) ↗' : '✈️ Flüge auf Google Flights öffnen ↗';
      const secondaryHtml = secondaryLinks.map((l) => `
        <a href="${l.url}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">${l.label}</a>
      `).join('');
      const trDrawerId = `tr_${tr.id}`;
      const trOwnerCls = tr.ownerMode === 'pushtan' ? 'owner-badge-pushtan' : 'owner-badge-jurek';

      transportHtml = `
        <div class="transport-leg-card ${tr.isTrain ? 'is-train-leg' : ''} ${trChecked ? 'is-booked-card' : ''}">
          <div class="transport-top">
            <span class="transport-title">${tr.icon} ${tr.title}</span>
            <span class="transport-price">${formatEur(tr.priceEur2)} <small>(2 Pers.)</small></span>
          </div>
          <div class="transport-meta">📅 ${tr.dateLabel(masterState.directOnward)} · ${tr.meta}</div>
          <div class="pay-row">
            <span class="pay-badge-fx">${tr.payBadge}</span>
            <span class="owner-badge ${trOwnerCls}">${tr.ownerBadge || '✅ Jurek bucht komplett auf Eltern-Namen'}</span>
            <span class="pay-hint-inline">${tr.payHint}</span>
          </div>
          ${tr.ownerHint ? `<div class="owner-hint-inline">🤝 ${tr.ownerHint}</div>` : ''}
          <div class="primary-book-row">
            <a href="${primaryLink.url}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">${primaryLabel}</a>
            <label class="booking-check-label">
              <input type="checkbox" class="booking-checkbox" data-check-key="${tr.id}" ${trChecked ? 'checked' : ''} />
              <span>${trChecked ? '✅ Schon gebucht' : 'Als gebucht abhaken'}</span>
            </label>
          </div>
          ${secondaryLinks.length > 0 ? `
            <details class="more-options-drawer no-print" data-drawer-id="${trDrawerId}" ${openDrawerIds.has(trDrawerId) ? 'open' : ''}>
              <summary>${tr.isTrain ? '✈️ Flug-Backup anzeigen' : '🔗 Direkt-Links zu den Airlines'}</summary>
              <div class="booking-links-row">${secondaryHtml}</div>
            </details>
          ` : ''}
        </div>
      `;
    }

    if (isSkipped) {
      return `
        ${transportHtml}
        <article class="itinerary-stop-card border-${stop.colorKey} is-skipped-stop">
          <div class="stop-header-row">
            <span class="priority-badge badge-neutral">Etappe ${stop.num} · Übersprungen</span>
            <span class="nights-badge">0 Nächte</span>
          </div>
          <h3>${stop.cityLabel}</h3>
          <p class="stop-skipped-note">
            ✈️ <strong>Direkt-Weiterflug am 17.01.2027 ist aktiv:</strong> Ihr fliegt nach der Landung direkt weiter nach Da Nang (mind. <strong>4–5 Std. Puffer</strong> einplanen wegen Einreise, Koffer holen, Terminal-Wechsel Ausland → Inland &amp; neu einchecken!). Dadurch habt ihr <strong>+1 Nacht mehr in Da Nang (10 Nächte!)</strong>.
          </p>
        </article>
      `;
    }

    const mediaHtml = hotel.image
      ? `<img src="${hotel.image}" alt="${hotel.name}" class="hotel-photo" decoding="async" />`
      : `<div class="hotel-photo-placeholder"><span class="ph-icon">${hotel.placeholderIcon || '🏨'}</span><span class="ph-name">${hotel.name}</span><span class="ph-note">${hotel.placeholderNote || ''}</span></div>`;

    const swapButtonsHtml = stop.hotelOptions.map((optId) => {
      const opt = HOTEL_CATALOG[optId];
      if (!opt) return '';
      const active = optId === hotel.id;
      return `
        <button type="button" class="swap-pill ${active ? 'active' : ''}" data-stop-id="${stop.id}" data-hotel-id="${optId}">
          ${opt.name.split(' (')[0]} <small>(${opt.rateEur} €/N)</small>
        </button>
      `;
    }).join('');

    const tetHtml = stop.tetBadge ? `<span class="tet-inline-pill">${stop.tetBadge}</span>` : '';
    const hotelDrawerId = `hotel_${stop.id}`;

    return `
      ${transportHtml}
      <article class="itinerary-stop-card border-${stop.colorKey} ${hotelChecked ? 'is-booked-card' : ''}">
        <div class="stop-card-media hotel-photo-wrap">
          ${mediaHtml}
          <span class="hotel-photo-badge">${hotel.stars} · Etappe ${stop.num}</span>
          <span class="hotel-photo-rating">⭐ ${hotel.rating}</span>
        </div>
        <div class="stop-card-body">
          <div class="stop-header-row">
            <span class="priority-badge badge-teal">${stop.badge}</span>
            ${tetHtml}
            <span class="nights-badge">${nights === 1 ? '1 Nacht' : `${nights} Nächte`}</span>
          </div>
          <h3>${stop.cityLabel}</h3>
          <div class="stop-dates-line">📅 <strong>${stop.dateLabel(masterState.directOnward)}</strong> (Check-in ${formatDateDe(ci)} → Check-out ${formatDateDe(co)})</div>

          <div class="selected-hotel-box">
            <div class="selected-hotel-top">
              <strong>🏨 ${hotel.name}</strong>
              <span class="selected-hotel-cost">${formatEur(hotelTotal)} <small>(${hotel.rateEur} €/N × ${nights}N)</small></span>
            </div>
            <div class="hotel-address-box">
              <div>📍 ${hotel.address}</div>
              <div>✨ ${hotel.highlight} · 🥐 ${hotel.meals}</div>
            </div>
            ${hotel.note ? `<div class="hotel-inline-note">💡 ${hotel.note}</div>` : ''}
          </div>

          <div class="pay-row">
            <span class="pay-badge-fx">${stop.payBadge}</span>
            <span class="owner-badge ${stop.ownerMode === 'pushtan' ? 'owner-badge-pushtan' : 'owner-badge-jurek'}">${stop.ownerBadge || '✅ Jurek bucht komplett auf Eltern-Namen'}</span>
            <span class="pay-hint-inline">${stop.payHint}</span>
          </div>

          <ul class="stop-highlights-list">
            ${stop.highlights.map((item) => `<li>${item}</li>`).join('')}
          </ul>

          <div class="primary-book-row">
            <a href="${buildBookingUrl(hotel, ci, co)}" target="_blank" rel="noopener" class="btn-utility btn-book-primary btn-book-wide">🏨 Direkt auf Booking.com buchen ↗</a>
            <label class="booking-check-label">
              <input type="checkbox" class="booking-checkbox" data-check-key="hotel_${stop.id}" ${hotelChecked ? 'checked' : ''} />
              <span>${hotelChecked ? '✅ Schon gebucht' : 'Als gebucht abhaken'}</span>
            </label>
          </div>

          <details class="more-options-drawer no-print" data-drawer-id="${hotelDrawerId}" ${openDrawerIds.has(hotelDrawerId) ? 'open' : ''}>
            <summary>🔄 Anderes Hotel wählen oder Agoda / Karte öffnen</summary>
            ${stop.hotelOptions.length > 1 ? `
              <div class="hotel-swap-wrap">
                <div class="hotel-swap-label">Hotel per 1 Klick tauschen:</div>
                <div class="hotel-swap-pills">${swapButtonsHtml}</div>
              </div>
            ` : ''}
            <div class="booking-links-row">
              <a href="${buildAgodaUrl(hotel, ci, nights)}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">Agoda ↗</a>
              <a href="${hotel.officialUrl}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">Hotel-Seite ↗</a>
              <a href="${hotel.mapsUrl}" target="_blank" rel="noopener" class="btn-utility booking-link-btn">📍 Google Maps ↗</a>
            </div>
          </details>
        </div>
      </article>
    `;
  }).join('');
}

function renderChecklistTable() {
  const tbody = document.getElementById('master-checklist-tbody');
  const cardsHost = document.getElementById('master-checklist-cards');
  const rows = [];
  const cards = [];

  STOPS.forEach((stop) => {
    if (stop.transportBefore) {
      const tr = stop.transportBefore;
      const trChecked = Boolean(masterState.checked[tr.id]);
      const mainLink = tr.links(masterState.directOnward)[0];
      const dateShort = formatDateShortDe(tr.dateIso(masterState.directOnward));
      const shortTitle = `${tr.icon} ${tr.title}`;
      const extraMeta = tr.isTrain
        ? ' · 2 separate Tickets'
        : (tr.id === 'flight_bwn_sgn' ? ' · 18:50 → 19:45' : '');
      rows.push(`
        <tr class="${trChecked ? 'row-booked' : ''}">
          <td>${dateShort}</td>
          <td><strong>${shortTitle}</strong></td>
          <td><strong>${formatEur(tr.priceEur2)}</strong></td>
          <td><span class="pay-badge-fx">💳 in ${tr.payCurrency}</span></td>
          <td><a href="${mainLink.url}" target="_blank" rel="noopener" class="table-book-link">Buchen ↗</a></td>
          <td><input type="checkbox" class="booking-checkbox" data-check-key="${tr.id}" ${trChecked ? 'checked' : ''} aria-label="${tr.title} gebucht" /></td>
        </tr>
      `);
      cards.push(`
        <div class="mc-card ${trChecked ? 'is-booked-card' : ''}">
          <div class="mc-card-top">
            <div class="mc-info">
              <div class="mc-date">📅 ${dateShort}2027${extraMeta}</div>
              <div class="mc-title">${shortTitle}</div>
            </div>
            <div class="mc-price">${formatEur(tr.priceEur2)}</div>
          </div>
          <div class="mc-card-bottom">
            <span class="pay-badge-fx">💳 in ${tr.payCurrency} zahlen</span>
            <div class="mc-actions">
              <a href="${mainLink.url}" target="_blank" rel="noopener" class="table-book-link">Buchen ↗</a>
              <label class="mc-check-wrap">
                <input type="checkbox" class="booking-checkbox" data-check-key="${tr.id}" ${trChecked ? 'checked' : ''} aria-label="${tr.title} gebucht" />
                <span>${trChecked ? 'OK' : 'Abhaken'}</span>
              </label>
            </div>
          </div>
        </div>
      `);
    }

    const nights = stop.nights(masterState.directOnward);
    if (nights > 0) {
      const ci = typeof stop.checkIn === 'function' ? stop.checkIn(masterState.directOnward) : stop.checkIn;
      const co = stop.checkOut;
      const hotelId = stop.hotelOptions.includes(masterState.selectedHotels[stop.id]) ? masterState.selectedHotels[stop.id] : stop.hotelOptions[0];
      const hotel = HOTEL_CATALOG[hotelId] || HOTEL_CATALOG[stop.hotelOptions[0]];
      const checked = Boolean(masterState.checked[`hotel_${stop.id}`]);
      const dateShort = `${formatDateShortDe(ci)} (${nights}N)`;
      const price = formatEur(hotel.rateEur * nights);
      const bookUrl = buildBookingUrl(hotel, ci, co);
      rows.push(`
        <tr class="${checked ? 'row-booked' : ''}">
          <td>${dateShort}</td>
          <td><strong>🏨 ${hotel.name}</strong></td>
          <td><strong>${price}</strong></td>
          <td><span class="pay-badge-fx">💳 in ${stop.payCurrency}</span></td>
          <td><a href="${bookUrl}" target="_blank" rel="noopener" class="table-book-link">Booking ↗</a></td>
          <td><input type="checkbox" class="booking-checkbox" data-check-key="hotel_${stop.id}" ${checked ? 'checked' : ''} aria-label="${hotel.name} gebucht" /></td>
        </tr>
      `);
      cards.push(`
        <div class="mc-card ${checked ? 'is-booked-card' : ''}">
          <div class="mc-card-top">
            <div class="mc-info">
              <div class="mc-date">📅 ${formatDateDe(ci)} → ${formatDateDe(co)} · ${nights === 1 ? '1 Nacht' : `${nights} Nächte`}</div>
              <div class="mc-title">🏨 ${hotel.name}</div>
            </div>
            <div class="mc-price">${price}</div>
          </div>
          <div class="mc-card-bottom">
            <span class="pay-badge-fx">💳 in ${stop.payCurrency} zahlen</span>
            <div class="mc-actions">
              <a href="${bookUrl}" target="_blank" rel="noopener" class="table-book-link">Booking ↗</a>
              <label class="mc-check-wrap">
                <input type="checkbox" class="booking-checkbox" data-check-key="hotel_${stop.id}" ${checked ? 'checked' : ''} aria-label="${hotel.name} gebucht" />
                <span>${checked ? 'OK' : 'Abhaken'}</span>
              </label>
            </div>
          </div>
        </div>
      `);
    }
  });

  const totals = computeTotals(masterState);
  rows.push(`
    <tr class="table-sum-row">
      <td colspan="2"><strong>Summe Vorab-Buchungen (${totals.nightsTotal} Nächte, 2 Pers.)</strong></td>
      <td colspan="4"><strong>${formatEur(totals.prebookTotal)}</strong> <small>(+${formatEur(DAILY_POCKET_MONEY_EUR)} vor Ort ≈ ${formatEur(totals.grandTotal)})</small></td>
    </tr>
  `);
  cards.push(`
    <div class="mc-sum-card">
      <div><strong>Summe Vorab-Buchungen (${totals.nightsTotal} Nächte, 2 Pers.)</strong></div>
      <div class="mc-sum-val">${formatEur(totals.prebookTotal)}</div>
      <small>+ ${formatEur(DAILY_POCKET_MONEY_EUR)} vor Ort ≈ ${formatEur(totals.grandTotal)}</small>
    </div>
  `);

  if (tbody) tbody.innerHTML = rows.join('');
  if (cardsHost) cardsHost.innerHTML = cards.join('');
}

let toastTimer = null;
function showMasterToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show');
  }, 2800);
}

function buildWhatsAppShareText() {
  const activePreset = detectActivePreset();
  const presetLabel = activePreset === 'custom' ? 'Eigene Auswahl' : PRESETS[activePreset].label;
  const totals = computeTotals(masterState);
  const directNote = masterState.directOnward ? ' (Direkt-Weiterflug am 17.01. aktiv!)' : '';

  const stopLines = STOPS.map((stop) => {
    const nights = stop.nights(masterState.directOnward);
    if (nights === 0) return `• ${stop.dateLabel(masterState.directOnward)}: Saigon übersprungen (direkt weiter nach Da Nang)`;
    const hotelId = masterState.selectedHotels[stop.id] || stop.hotelOptions[0];
    const hotel = HOTEL_CATALOG[hotelId] || HOTEL_CATALOG[stop.hotelOptions[0]];
    const shortHotel = hotel.name.split(' (')[0];
    return `• ${stop.dateLabel(masterState.directOnward)} (${nights}N): ${stop.cityLabel.split(' (')[0]} – ${shortHotel}`;
  }).join('\n');

  return [
    'Hallo Mama & Papa! ❤️✈️🌴',
    `Hier ist mein fertiger Vorschlag für eure 29 Nächte Asien (17.01.–15.02.2027)${directNote}:`,
    '',
    `Paket: ${presetLabel}`,
    stopLines,
    '',
    `Richtwert Flüge + Zug + Hotels (2 Pers.): ca. ${formatEur(totals.prebookTotal)}`,
    `(+ ca. ${formatEur(DAILY_POCKET_MONEY_EUR)} vor Ort für Essen, Grab & Eintritte)`,
    '',
    '✅ Wenn euch der Plan so passt, buche ich euch alle Hotels, Flüge, Zugtickets & Einreisekarten komplett durch – ihr müsst nur kurz eure Passfotos schicken!',
    '',
    'Alle Fotos, Hotels & direkten Buchungslinks auf einen Blick:',
    'https://onlyjrk.github.io/asien-reise-2027/reiseplan.html'
  ].join('\n');
}

function copyTextFallback(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function renderAllMaster() {
  renderPresetsAndSummary();
  renderBookingPrepBar();
  renderBookingAssistant();
  renderItinerary();
  renderChecklistTable();
}

function setupMasterListeners() {
  document.addEventListener('click', (e) => {
    const waPrepBtn = e.target.closest('#wa-prep-btn');
    if (waPrepBtn) {
      const text = buildPrepWhatsAppText();
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      return;
    }

    const undoBtn = e.target.closest('[data-undo-last]');
    if (undoBtn) {
      if (masterState.lastCompletedKey) {
        delete masterState.checked[masterState.lastCompletedKey];
        masterState.lastCompletedKey = null;
        saveMasterState();
        renderAllMaster();
        showMasterToast('Letzten Schritt wieder geöffnet ↶');
      }
      return;
    }

    const completeBtn = e.target.closest('[data-complete-key]');
    if (completeBtn) {
      const key = completeBtn.dataset.completeKey;
      if (key) {
        masterState.checked[key] = true;
        masterState.lastCompletedKey = key;
        saveMasterState();
        renderAllMaster();
        showMasterToast('Abgehakt! Weiter zum nächsten Schritt ✓');
      }
      return;
    }

    const presetBtn = e.target.closest('.preset-btn');
    if (presetBtn) {
      const key = presetBtn.dataset.preset;
      if (PRESETS[key]) {
        masterState.preset = key;
        masterState.selectedHotels = { ...PRESETS[key].hotels };
        saveMasterState();
        renderAllMaster();
      }
      return;
    }

    const swapBtn = e.target.closest('.swap-pill');
    if (swapBtn) {
      const { stopId, hotelId } = swapBtn.dataset;
      const stop = STOPS.find((s) => s.id === stopId);
      if (stop && stop.hotelOptions.includes(hotelId) && HOTEL_CATALOG[hotelId]) {
        masterState.selectedHotels[stopId] = hotelId;
        masterState.preset = detectActivePreset();
        saveMasterState();
        renderAllMaster();
        showMasterToast(`Hotel gewechselt: ${HOTEL_CATALOG[hotelId].name.split(' (')[0]}`);
      }
      return;
    }
  });

  const toggleEl = document.getElementById('direct-onward-toggle');
  if (toggleEl) {
    toggleEl.addEventListener('change', (e) => {
      masterState.directOnward = Boolean(e.target.checked);
      saveMasterState();
      renderAllMaster();
    });
  }

  document.addEventListener('change', (e) => {
    const prepCb = e.target.closest('.prep-checkbox');
    if (prepCb) {
      const key = prepCb.dataset.prepKey;
      if (key === 'passports' || key === 'bi383' || key === 'cardLimit') {
        if (!isPlainObject(masterState.prep)) {
          masterState.prep = sanitizePrep(null);
        }
        masterState.prep[key] = Boolean(prepCb.checked);
        saveMasterState();
        renderBookingPrepBar();
      }
      return;
    }

    const cb = e.target.closest('.booking-checkbox');
    if (!cb) return;
    const key = cb.dataset.checkKey;
    if (!key) return;
    if (cb.checked) {
      masterState.checked[key] = true;
      masterState.lastCompletedKey = key;
    } else {
      delete masterState.checked[key];
      if (masterState.lastCompletedKey === key) masterState.lastCompletedKey = null;
    }
    saveMasterState();
    renderAllMaster();
  });

  const waShareBtn = document.getElementById('wa-share-btn');
  if (waShareBtn) {
    waShareBtn.addEventListener('click', () => {
      const text = buildWhatsAppShareText();
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  }

  const copyWaBtn = document.getElementById('copy-wa-btn');
  if (copyWaBtn) {
    copyWaBtn.addEventListener('click', async () => {
      const text = buildWhatsAppShareText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          showMasterToast('WhatsApp-Text kopiert 📋');
          return;
        }
      } catch (e) {
        // Fallback below
      }
      if (copyTextFallback(text)) {
        showMasterToast('WhatsApp-Text kopiert 📋');
      } else {
        showMasterToast('Bitte Text manuell kopieren.');
      }
    });
  }

  const printBtn = document.getElementById('print-plan-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const resetBtn = document.getElementById('reset-master-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (typeof window.confirm === 'function' && !window.confirm('Wirklich alle Häkchen löschen und auf „Goldene Mitte“ zurücksetzen?')) {
        return;
      }
      masterState = {
        preset: 'balanced',
        directOnward: false,
        selectedHotels: { ...PRESETS.balanced.hotels },
        checked: {},
        prep: { passports: false, bi383: false, cardLimit: false },
        lastCompletedKey: null
      };
      saveMasterState();
      renderAllMaster();
      showMasterToast('Zurückgesetzt auf „Goldene Mitte“');
    });
  }
}

const PARENTS_THEME_KEY = 'asien_reise_2027_theme_parents';

function initParentsThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  const apply = (mode) => {
    const isDark = mode === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    if (btn) {
      btn.textContent = isDark ? '☀️ Hell' : '🌙 Dark';
      btn.setAttribute('aria-pressed', String(isDark));
    }
  };
  let stored = null;
  try {
    stored = localStorage.getItem(PARENTS_THEME_KEY);
  } catch (e) {
    stored = null;
  }
  apply(stored === 'dark' ? 'dark' : 'light');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try {
        localStorage.setItem(PARENTS_THEME_KEY, next);
      } catch (e) {
        // Ignore storage errors
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initParentsThemeToggle();
  renderAllMaster();
  setupMasterListeners();
});
