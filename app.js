const STORAGE_KEY = 'asien_reise_2027_v1';

const DESTINATIONS = [
  {
    id: 'danang',
    name: 'Da Nang & Hoi An',
    emoji: '🏖️',
    tag: 'Jureks Basis',
    desc: 'Strand, entspannte Tage mit Jurek, Ausflüge nach Hoi An & Hue, super Essen.'
  },
  {
    id: 'singapur',
    name: 'Singapur',
    emoji: '🦁',
    tag: 'Highlight',
    desc: 'Moderne Traumstadt: Gardens by the Bay, Marina Bay, tolles Streetfood, super sicher.'
  },
  {
    id: 'kl',
    name: 'Kuala Lumpur',
    emoji: '🏙️',
    tag: 'Günstig & Mix',
    desc: 'Petronas Towers, Batu Caves, Multi-Kulti-Küche & top Hotels zum kleinen Preis.'
  },
  {
    id: 'brunei',
    name: 'Brunei',
    emoji: '🕌',
    tag: 'Exotisch & ruhig',
    desc: 'Goldene Moscheen, Wasserdorf Kampong Ayer, Mangroven & sehr ruhige Atmosphäre (2–3 Nächte reichen).'
  },
  {
    id: 'saigon',
    name: 'Saigon (nur kurz)',
    emoji: '🛵',
    tag: 'Start & Ziel',
    desc: 'Eure An- und Abreise (17.1. & 15.2.) – wie gewünscht halten wir Saigon ganz kurz als Puffer.'
  }
];

const CITIES = {
  DAD: { code: 'DAD', name: 'Da Nang', x: 445, y: 128, isBase: true, sub: 'Bei Jurek' },
  SGN: { code: 'SGN', name: 'Saigon', x: 392, y: 245, isBase: false, sub: 'Start/Ziel' },
  PEN: { code: 'PEN', name: 'Penang', x: 215, y: 382, isBase: false, sub: 'Optional' },
  KUL: { code: 'KUL', name: 'Kuala Lumpur', x: 256, y: 425, isBase: false, sub: 'Malaysia' },
  SIN: { code: 'SIN', name: 'Singapur', x: 298, y: 472, isBase: false, sub: 'Stadtstaat' },
  BWN: { code: 'BWN', name: 'Brunei', x: 618, y: 348, isBase: false, sub: 'Borneo' }
};

const FLIGHT_LEGS = {
  'SGN-DAD': { duration: '1h 25m', airlines: 'Vietnam Airlines / VietJet', price: '45–85 €' },
  'DAD-SGN': { duration: '1h 25m', airlines: 'Vietnam Airlines / VietJet', price: '55–120 €' },
  'DAD-KUL': { duration: '2h 55m', airlines: 'AirAsia / Malaysia Airlines', price: '65–120 €' },
  'KUL-DAD': { duration: '2h 50m', airlines: 'AirAsia / Malaysia Airlines', price: '65–120 €' },
  'DAD-SIN': { duration: '2h 50m', airlines: 'Vietnam Airlines / Singapore Air / Scoot', price: '85–155 €' },
  'SIN-DAD': { duration: '2h 50m', airlines: 'Vietnam Airlines / Scoot', price: '85–155 €' },
  'KUL-BWN': { duration: '2h 20m', airlines: 'AirAsia / Royal Brunei', price: '55–110 €' },
  'BWN-KUL': { duration: '2h 20m', airlines: 'AirAsia / Royal Brunei', price: '55–110 €' },
  'BWN-SIN': { duration: '2h 10m', airlines: 'Royal Brunei / Singapore Air', price: '90–160 €' },
  'SIN-BWN': { duration: '2h 10m', airlines: 'Royal Brunei / Singapore Air', price: '90–160 €' },
  'SGN-BWN': { duration: '2h 05m', airlines: 'Royal Brunei (direkt)', price: '110–180 €' },
  'SGN-SIN': { duration: '2h 05m', airlines: 'Vietnam Airlines / Scoot / SQ', price: '70–135 €' },
  'SIN-SGN': { duration: '2h 05m', airlines: 'Vietnam Airlines / Scoot / SQ', price: '70–135 €' },
  'KUL-SIN': { duration: '1h 05m', airlines: 'AirAsia / Malaysia / Scoot (oder Bus)', price: '35–75 €' },
  'SIN-KUL': { duration: '1h 05m', airlines: 'AirAsia / Malaysia / Scoot (oder Bus)', price: '35–75 €' },
  'KUL-PEN': { duration: '1h 00m', airlines: 'AirAsia / Malaysia (oder Schnellzug 4h)', price: '30–60 €' },
  'PEN-SIN': { duration: '1h 25m', airlines: 'Scoot / AirAsia', price: '45–90 €' },
  'DAD-KUL/SIN': { duration: 'ca. 2h 50m', airlines: 'AirAsia / Vietnam Airlines', price: '70–140 €' },
  'KUL/SIN-DAD': { duration: 'ca. 2h 50m', airlines: 'AirAsia / Vietnam Airlines', price: '70–140 €' }
};

const VARIANTS = [
  {
    id: 'v1',
    rank: 1,
    badge: '⭐ Platz 1 · Am cleversten',
    badgeClass: 'badge-gold',
    title: 'Erst ankommen bei Jurek, dann die große Rundreise',
    tags: ['top', 'all4', 'brunei'],
    flightsCount: '6 kurze Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 11N', code: 'DAD', isBase: true },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Saigon 2N (+2N Puffer)', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-BWN', 'BWN-SIN', 'SIN-SGN'],
    pitch: 'Logistisch die klügste Route: Ihr startet nach dem Langstreckenflug ganz entspannt bei Jurek in Da Nang (noch vor Tết!) und verlasst Vietnam genau vor dem großen Feiertags-Trubel.',
    costTotal: 'ca. 3.400 – 4.400 € (für 2 Pers.)',
    costDetail: 'Inlands-/Asienflüge ca. 360–560 € p.P. + ca. 2.400–3.200 € für Hotels & Essen (ohne Langstrecke).',
    jurekOption: 'Perfekt flexibel: Jurek hat euch 11 Tage bei sich und kann spontan nach KL, Brunei oder Singapur mitfliegen.',
    pros: [
      'Nur Direktflüge – kein umständliches Umsteigen wegen Brunei',
      'Umgeht hohe Vietnam-Inlandsflugpreise rund um Tết (6.2.)',
      'Klima- und Jetlag-Start ganz ruhig am Strand bei Jurek'
    ],
    cons: [
      '6 einzelne Flüge (aber alle kurz: 1,5 bis 3 Std.)'
    ],
    timeline: [
      '17.–18. Jan: Ankunft Saigon (1 Nacht ausruhen)',
      '18.–29. Jan: 11 Nächte Da Nang / Hoi An / Hue mit Jurek',
      '29. Jan – 3. Feb: 5 Nächte Kuala Lumpur (direkt ab DAD)',
      '3.–6. Feb: 3 Nächte Brunei (Moscheen & Mangroven)',
      '6.–11. Feb: 5 Nächte Singapur (Chinesisches Neujahr live erleben)',
      '11.–15. Feb: 2–4 Nächte Puffer (Da Nang/Singapur) → Rückflug Saigon am 15.2.'
    ]
  },
  {
    id: 'v2',
    rank: 2,
    badge: '🥈 Platz 2 · Sofort gemeinsam starten',
    badgeClass: 'badge-teal',
    title: 'Jurek holt euch in Saigon ab → Erst Rundreise, Finale in Da Nang',
    tags: ['top', 'all4', 'brunei'],
    flightsCount: '6 Direktflüge',
    routeChips: [
      { label: 'Saigon 1–2N', code: 'SGN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Da Nang 13N', code: 'DAD', isBase: true },
      { label: 'Saigon 1–2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-SIN', 'SIN-BWN', 'BWN-KUL', 'KUL-DAD', 'DAD-SGN'],
    pitch: 'Jurek fliegt am 17.1. direkt nach Saigon. Ihr startet ab Tag 1 gemeinsam in die große Tour und verbringt die letzten 2 Wochen ganz ohne Kofferpacken in Da Nang.',
    costTotal: 'ca. 3.500 – 4.600 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 380–600 € p.P. + ca. 2.400–3.300 € für Hotels & Essen.',
    jurekOption: 'Ideal, wenn Jurek die komplette Rundreise mit euch macht – am Ende fliegt ihr zusammen nach Da Nang.',
    pros: [
      'Sofortiger gemeinsamer Start ab Saigon, wenn alle noch neugierig und fit sind',
      'Die letzten 13 Nächte am Stück entspannt in Da Nang ankommen & ausklingen lassen'
    ],
    cons: [
      'Der Rückflug Da Nang → Saigon (ca. 13./14.2.) liegt nach Tết und sollte früh gebucht werden',
      'Jurek muss extra von Da Nang nach Saigon anreisen'
    ],
    timeline: [
      '17.–19. Jan: Ankunft Saigon, Jurek stößt dazu (1–2 Nächte)',
      '19.–24. Jan: 5 Nächte Singapur (direkt ab Saigon)',
      '24.–27. Jan: 3 Nächte Brunei',
      '27. Jan – 1. Feb: 5 Nächte Kuala Lumpur',
      '1.–14. Feb: 13 Nächte Da Nang / Hoi An (inkl. Tết am 6.2. ruhig am Meer/Hoi An)',
      '14.–15. Feb: Letzte Nacht Saigon → Heimflug am 15.2.'
    ]
  },
  {
    id: 'v3',
    rank: 3,
    badge: '🥉 Platz 3 · Komfort-Trio (ohne Brunei)',
    badgeClass: 'badge-teal',
    title: 'Entspannt & nur 4 Flüge: Da Nang + Kuala Lumpur + Singapur',
    tags: ['top', 'relaxed'],
    flightsCount: 'Nur 4 Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 13N', code: 'DAD', isBase: true },
      { label: 'Kuala Lumpur 6N', code: 'KUL' },
      { label: 'Singapur 7N', code: 'SIN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-SIN', 'SIN-SGN'],
    pitch: 'Falls Brunei kein Muss ist, wird alles spürbar ruhiger: 2 Flüge weniger, längere Aufenthalte und trotzdem Weltstadt-Feeling in KL & Singapur.',
    costTotal: 'ca. 3.100 – 4.100 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 240–400 € p.P. + ca. 2.400–3.200 € für Hotels & Essen.',
    jurekOption: 'Jurek hat fast 2 Wochen in Da Nang mit euch und kann problemlos nach KL oder Singapur mitkommen.',
    pros: [
      'Deutlich weniger Flughafentage & Kofferpacken',
      'Günstigste Allround-Variante mit sehr viel Zeit pro Ort',
      'KL → Singapur dauert per Flug nur 1 Stunde (oder bequemer Luxusbus)'
    ],
    cons: [
      'Brunei fällt bei dieser Variante weg'
    ],
    timeline: [
      '17.–18. Jan: Ankunft Saigon (1 Nacht)',
      '18.–31. Jan: 13 Nächte Da Nang & Hoi An',
      '31. Jan – 6. Feb: 6 Nächte Kuala Lumpur',
      '6.–13. Feb: 7 Nächte Singapur (inkl. Neujahrs-Lichter & Feuerwerk)',
      '13.–15. Feb: 2 Nächte Saigon → Abflug am 15.2.'
    ]
  },
  {
    id: 'v4',
    rank: 4,
    badge: '4️⃣ Platz 4 · Direktflug-Geheimtipp',
    badgeClass: 'badge-neutral',
    title: 'Die Brunei-Direkt-Schleife ab Saigon',
    tags: ['all4', 'brunei'],
    flightsCount: '6 Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Brunei 3N (Direktflug!)', code: 'BWN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Da Nang 13N', code: 'DAD', isBase: true },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-BWN', 'BWN-SIN', 'SIN-KUL', 'KUL-DAD', 'DAD-SGN'],
    pitch: 'Royal Brunei fliegt ab Saigon direkt nach Brunei! So hakt ihr den speziellsten Stopp gleich zu Beginn in Ruhe ab und steigert euch über Singapur/KL bis zum langen Da-Nang-Finale.',
    costTotal: 'ca. 3.600 – 4.700 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 400–620 € p.P. + ca. 2.500–3.400 € für Hotels & Essen.',
    jurekOption: 'Ihr macht Brunei (+ ggf. Singapur) zu zweit, Jurek stößt ab KL oder wartet entspannt in Da Nang auf euch.',
    pros: [
      'Ruhiger Jetlag-Start in einem extrem friedlichen Land',
      'Spannender Spannungsbogen: Ruhe → Metropolen → Strand-Finale bei Jurek'
    ],
    cons: [
      'Royal Brunei Direktflug SGN→BWN fliegt nicht täglich (Flugtag prüfen)',
      'Inlandsflug DAD→SGN am Ende rechtzeitig buchen'
    ],
    timeline: [
      '17.–18. Jan: Ankunft Saigon (1 Nacht)',
      '18.–21. Jan: 3 Nächte Brunei (Royal Brunei Direktflug)',
      '21.–26. Jan: 5 Nächte Singapur',
      '26.–31. Jan: 5 Nächte Kuala Lumpur',
      '31. Jan – 13. Feb: 13 Nächte Da Nang / Hoi An mit Jurek',
      '13.–15. Feb: 2 Nächte Saigon → Heimflug'
    ]
  },
  {
    id: 'v5',
    rank: 5,
    badge: '5️⃣ Platz 5 · Maximal entspannt',
    badgeClass: 'badge-neutral',
    title: 'Da Nang & Singapur Spezial (ohne KL & Brunei)',
    tags: ['relaxed'],
    flightsCount: 'Nur 3 kurze Flüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang / Hoi An / Hue 19N', code: 'DAD', isBase: true },
      { label: 'Singapur 7N', code: 'SIN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-SIN', 'SIN-SGN'],
    pitch: 'Weniger ist mehr: Fast 3 Wochen echtes Ankommen in Zentralvietnam mit kleinen Ausflügen + eine volle Woche Singapur als glänzendes Highlight.',
    costTotal: 'ca. 2.800 – 3.700 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 200–350 € p.P. + ca. 2.200–3.000 € für Hotels & Essen.',
    jurekOption: 'Maximale gemeinsame Familienzeit in Da Nang, plus gemeinsamer Singapur-Trip möglich.',
    pros: [
      'Kein Reisestress, nur 3 Regionalflüge in 4 Wochen',
      'Günstigste Variante insgesamt',
      'Zeit für echte Ausflüge ab Da Nang (Hoi An, Ba Na Hills, Kaiserstadt Hue)'
    ],
    cons: [
      'Malaysia und Brunei werden diesmal ausgelassen'
    ],
    timeline: [
      '17.–18. Jan: Ankunft Saigon (1 Nacht)',
      '18. Jan – 6. Feb: 19 Nächte Da Nang (inkl. Ausflüge nach Hoi An & Hue)',
      '6.–13. Feb: 7 Nächte Singapur (Vietnam Airlines fliegt DAD→SIN direkt!)',
      '13.–15. Feb: 2 Nächte Saigon → Heimflug'
    ]
  },
  {
    id: 'v6',
    rank: 6,
    badge: '6️⃣ Platz 6 · Entdecker-Tour',
    badgeClass: 'badge-neutral',
    title: 'Alle 4 Ziele + Bonus-Insel (Penang oder Langkawi)',
    tags: ['all4', 'brunei'],
    flightsCount: '6–7 Strecken',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 9N', code: 'DAD', isBase: true },
      { label: 'Kuala Lumpur 4N', code: 'KUL' },
      { label: 'Penang 4N', code: 'PEN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Saigon 3N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-PEN', 'PEN-SIN', 'SIN-BWN', 'BWN-SGN'],
    pitch: 'Für maximale Abwechslung: Neben den 4 Wunschzielen kommt noch Malaysias Kultur- & Streetfood-Insel Penang (oder Strandinsel Langkawi) dazu.',
    costTotal: 'ca. 4.000 – 5.200 € (für 2 Pers.)',
    costDetail: 'Flüge/Zug ca. 440–660 € p.P. + ca. 2.900–3.800 € für Hotels & Essen.',
    jurekOption: 'Jurek begleitet euch 9 Tage in Da Nang und sucht sich 1–2 Lieblingsabschnitte (z. B. Penang & KL) aus.',
    pros: [
      'Unglaublich vielfältig – Kolonialflair, Großstadt, Strand & Sultanat',
      'KL → Penang geht auch super entspannt im modernen Zug (ca. 4 Std.)'
    ],
    cons: [
      'Straffes Programm – häufigeres Kofferpacken alle 3–5 Tage'
    ],
    timeline: [
      '17.–18. Jan: Saigon (1 Nacht)',
      '18.–27. Jan: 9 Nächte Da Nang & Hoi An',
      '27.–31. Jan: 4 Nächte Kuala Lumpur',
      '31. Jan – 4. Feb: 4 Nächte Penang (oder Langkawi)',
      '4.–9. Feb: 5 Nächte Singapur',
      '9.–12. Feb: 3 Nächte Brunei',
      '12.–15. Feb: 3 Nächte Saigon (inkl. Mekong-Tagesausflug) → Abflug'
    ]
  },
  {
    id: 'v7',
    rank: 7,
    badge: '7️⃣ Platz 7 · Da Nang als Basis (Handgepäck-Trick)',
    badgeClass: 'badge-neutral',
    title: 'Große Koffer bleiben bei Jurek – leicht weiterreisen!',
    tags: ['relaxed', 'brunei'],
    flightsCount: '5–6 kurze Flüge (nur Handgepäck)',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 8N', code: 'DAD', isBase: true },
      { label: 'KL + Singapur (+ ggf. Brunei) 11N', code: 'SIN' },
      { label: 'Da Nang 7N', code: 'DAD', isBase: true },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-SIN', 'SIN-DAD', 'DAD-SGN'],
    pitch: 'Der schlaue Komfort-Trick: Ihr lasst die großen Koffer bei Jurek in Da Nang, fliegt 11 Tage nur mit kleinem Rucksack/Handgepäck durch KL/Singapur (und/oder Brunei) und kehrt nochmal für eine Woche nach Da Nang zurück.',
    costTotal: 'ca. 3.300 – 4.300 € (für 2 Pers.)',
    costDetail: 'Günstigere Billigflieger-Tickets da ohne Aufgabegepäck! Flüge ca. 300–480 € p.P.',
    jurekOption: 'Maximale Freiheit: Jurek passt auf die Koffer auf und fliegt einfach auf den Teil mit, auf den er Lust hat.',
    pros: [
      'Kein schweres Kofferschleppen an Flughäfen & Taxis',
      'Spart Aufgabegepäck-Gebühren bei AirAsia & Scoot',
      'Zweimal Da Nang = einmal zum Ankommen, einmal zum Erholen vor dem Heimflug'
    ],
    cons: [
      'Rückflug Da Nang → Saigon ganz am Ende (nach Tết) wieder früh buchen'
    ],
    timeline: [
      '17.–18. Jan: Ankunft Saigon (1 Nacht)',
      '18.–26. Jan: 8 Nächte Da Nang (große Koffer auspacken!)',
      '26. Jan – 6. Feb: 11 Nächte nur mit Handgepäck durch KL & Singapur (oder + Brunei)',
      '6.–13. Feb: 7 Nächte Da Nang (Wäsche waschen & entspannen)',
      '13.–15. Feb: 2 Nächte Saigon → Heimflug am 15.2.'
    ]
  }
];

const CHEATSHEET_FLIGHTS = [
  { route: 'Saigon ↔ Da Nang', time: '1h 25m', airlines: 'Vietnam Airlines, VietJet', price: '45–95 € (Tết höher)' },
  { route: 'Da Nang ↔ Kuala Lumpur', time: '2h 55m', airlines: 'AirAsia, Malaysia Airlines', price: '65–120 €' },
  { route: 'Da Nang ↔ Singapur', time: '2h 50m', airlines: 'Vietnam Airlines, SQ, Scoot', price: '85–155 €' },
  { route: 'Kuala Lumpur ↔ Singapur', time: '1h 05m', airlines: 'AirAsia, Scoot (od. Bus)', price: '35–75 €' },
  { route: 'Kuala Lumpur ↔ Brunei', time: '2h 20m', airlines: 'AirAsia, Royal Brunei', price: '55–110 €' },
  { route: 'Singapur ↔ Brunei', time: '2h 10m', airlines: 'Royal Brunei, Singapore Air', price: '90–160 €' },
  { route: 'Saigon ↔ Brunei', time: '2h 05m', airlines: 'Royal Brunei (direkt)', price: '110–180 €' },
  { route: 'Singapur ↔ Saigon', time: '2h 05m', airlines: 'Vietnam Airlines, Scoot, SQ', price: '70–135 €' }
];

const CITY_COSTS = [
  { city: '🇻🇳 Da Nang & Hoi An', note: 'Gutes Strandhotel + tolles Essen', price: '80–130 € / Tag' },
  { city: '🇲🇾 Kuala Lumpur', note: 'Top 4★/5★ Hotels sehr bezahlbar', price: '100–160 € / Tag' },
  { city: '🇧🇳 Brunei', note: 'Ruhiges Hotel + Ausflüge (2–3N)', price: '120–170 € / Tag' },
  { city: '🇸🇬 Singapur', note: 'Deutlich teurer bei Hotels, Essen günstig im Hawker', price: '220–320 € / Tag' },
  { city: '🇻🇳 Saigon (Kurzstopp)', note: '1–2 Nächte nahe Zentrum/Flughafen', price: '90–140 € / Tag' }
];

// Application State
const defaultState = {
  wishes: {},       // { danang: 'must'|'like'|'skip', ... }
  votes: {},        // { v1: 'yes'|'maybe'|'no', ... }
  jurekPref: 'Da Nang + 1–2 Stopps',
  pacePref: 'Ausgewogen',
  comment: '',
  activeFilter: 'all',
  activeMapVariant: 'v1'
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch (e) {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore private browsing quota errors
  }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

// Render Destination Wish-Picker
function renderDestinations() {
  const grid = document.getElementById('destination-grid');
  grid.innerHTML = DESTINATIONS.map((dest) => {
    const current = state.wishes[dest.id] || '';
    return `
      <article class="dest-card">
        <div>
          <div class="dest-top">
            <span class="dest-title">${dest.emoji} ${dest.name}</span>
            <span class="dest-tag">${dest.tag}</span>
          </div>
          <p class="dest-desc">${dest.desc}</p>
        </div>
        <div class="dest-vote-row" role="group" aria-label="Wunsch für ${dest.name}">
          <button type="button" class="wish-btn ${current === 'must' ? 'active-must' : ''}" data-dest="${dest.id}" data-wish="must">💚 Muss rein</button>
          <button type="button" class="wish-btn ${current === 'like' ? 'active-like' : ''}" data-dest="${dest.id}" data-wish="like">👍 Gerne</button>
          <button type="button" class="wish-btn ${current === 'skip' ? 'active-skip' : ''}" data-dest="${dest.id}" data-wish="skip">✖️ Muss nicht</button>
        </div>
      </article>
    `;
  }).join('');
}

// Render SVG Route Map
function renderMap(variantId) {
  const variant = VARIANTS.find((v) => v.id === variantId) || VARIANTS[0];
  state.activeMapVariant = variant.id;

  const labelEl = document.getElementById('map-active-label');
  const chipsEl = document.getElementById('map-legs-chips');
  const arcsLayer = document.getElementById('map-arcs-layer');
  const citiesLayer = document.getElementById('map-cities-layer');

  labelEl.textContent = `Aktive Karte: Platz ${variant.rank} · ${variant.title}`;
  chipsEl.innerHTML = variant.mapLegs.map((leg) => {
    const info = FLIGHT_LEGS[leg];
    return `<span class="map-leg-chip">${leg.replace('-', ' → ')}${info ? ' (' + info.duration + ')' : ''}</span>`;
  }).join('');

  // Collect used cities in this variant
  const usedCities = new Set();
  variant.mapLegs.forEach((leg) => {
    const [from, to] = leg.split('-');
    usedCities.add(from);
    usedCities.add(to);
  });

  // Build curved SVG flight arcs
  let arcsHtml = '';
  variant.mapLegs.forEach((leg, idx) => {
    const [fromCode, toCode] = leg.split('-');
    const c1 = CITIES[fromCode];
    const c2 = CITIES[toCode];
    if (!c1 || !c2) return;

    const dx = c2.x - c1.x;
    const dy = c2.y - c1.y;
    const dist = Math.hypot(dx, dy) || 1;
    // Slight perpendicular curve offset so round-trips don't overlap identically
    const curveSign = idx % 2 === 0 ? 1 : -1;
    const offset = Math.min(48, dist * 0.22) * curveSign;
    const mx = (c1.x + c2.x) / 2 - (dy / dist) * offset;
    const my = (c1.y + c2.y) / 2 + (dx / dist) * offset;

    // Quadratic bezier midpoint at t=0.5 for label placement
    const lx = 0.25 * c1.x + 0.5 * mx + 0.25 * c2.x;
    const ly = 0.25 * c1.y + 0.5 * my + 0.25 * c2.y;
    const info = FLIGHT_LEGS[leg];

    arcsHtml += `
      <path d="M ${c1.x} ${c1.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${c2.x} ${c2.y}"
            fill="none"
            stroke="#E06D53"
            stroke-width="3"
            stroke-dasharray="7 5"
            stroke-linecap="round"
            marker-end="url(#arrowHead)" />
    `;
    if (info) {
      arcsHtml += `
        <g transform="translate(${lx.toFixed(1)}, ${ly.toFixed(1)})">
          <rect x="-25" y="-11" width="50" height="20" rx="10" class="map-duration-bg" />
          <text x="0" y="3" text-anchor="middle" class="map-duration-text">${info.duration}</text>
        </g>
      `;
    }
  });
  arcsLayer.innerHTML = arcsHtml;

  // Build City Pins
  let citiesHtml = '';
  Object.values(CITIES).forEach((city) => {
    const isActive = usedCities.has(city.code);
    const radius = city.isBase ? 11 : 9;
    const fill = city.isBase ? '#0F5C5C' : (isActive ? '#E06D53' : '#94A3B8');
    const opacity = isActive ? '1' : '0.45';

    // Label placement offsets to avoid overlap around Malay peninsula
    let labelDx = 14;
    let labelDy = -2;
    let anchor = 'start';
    if (city.code === 'PEN' || city.code === 'KUL') {
      labelDx = -14;
      anchor = 'end';
    } else if (city.code === 'SIN') {
      labelDx = 14;
      labelDy = 8;
    } else if (city.code === 'SGN') {
      labelDx = -14;
      labelDy = 4;
      anchor = 'end';
    }

    citiesHtml += `
      <g opacity="${opacity}">
        <circle cx="${city.x}" cy="${city.y}" r="${radius + 5}" fill="${fill}" opacity="0.18" />
        <circle cx="${city.x}" cy="${city.y}" r="${radius}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5" />
        <text x="${city.x + labelDx}" y="${city.y + labelDy}" text-anchor="${anchor}" class="map-city-label">${city.name} (${city.code})</text>
        <text x="${city.x + labelDx}" y="${city.y + labelDy + 14}" text-anchor="${anchor}" class="map-city-sub">${city.sub}</text>
      </g>
    `;
  });
  citiesLayer.innerHTML = citiesHtml;
}

// Render Variant Cards
function renderVariants() {
  const grid = document.getElementById('variants-grid');
  const filter = state.activeFilter || 'all';
  const filtered = VARIANTS.filter((v) => filter === 'all' || v.tags.includes(filter));

  grid.innerHTML = filtered.map((v) => {
    const vote = state.votes[v.id] || '';
    const cardVoteClass = vote === 'yes' ? 'voted-yes' : (vote === 'maybe' ? 'voted-maybe' : (vote === 'no' ? 'voted-no' : ''));
    const topClass = v.rank <= 3 ? 'is-top' : '';

    const routeHtml = v.routeChips.map((chip, idx) => {
      const arrow = idx < v.routeChips.length - 1 ? '<span class="route-arrow">→</span>' : '';
      return `<span class="route-chip ${chip.isBase ? 'is-danang' : ''}">${chip.label}</span>${arrow}`;
    }).join('');

    return `
      <article class="variant-card ${topClass} ${cardVoteClass}" id="card-${v.id}">
        <div class="variant-header">
          <span class="priority-badge ${v.badgeClass}">${v.badge}</span>
          <span class="flights-count-badge">✈️ ${v.flightsCount}</span>
        </div>

        <h3 class="variant-title">${v.title}</h3>

        <div class="route-flow" aria-label="Reiseroute">
          ${routeHtml}
        </div>

        <p class="variant-pitch">${v.pitch}</p>

        <div class="meta-boxes">
          <div class="cost-box">
            <strong class="cost-total">💶 Grobe Kosten: ${v.costTotal}</strong>
            <span class="cost-detail">${v.costDetail}</span>
          </div>
          <div class="jurek-box">
            <strong>👋 Wie Jurek mitkommen kann:</strong> ${v.jurekOption}
          </div>
        </div>

        <div class="pros-cons">
          <ul class="pros-list">
            ${v.pros.map((p) => `<li>${p}</li>`).join('')}
          </ul>
          <ul class="cons-list">
            ${v.cons.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>

        <div class="card-utility-row">
          <button type="button" class="btn-utility btn-show-map" data-variant="${v.id}">
            🗺️ Auf Karte zeigen
          </button>
          <button type="button" class="btn-utility btn-toggle-timeline" data-variant="${v.id}" aria-expanded="false">
            📅 Grober Zeitplan ↓
          </button>
        </div>

        <div class="timeline-drawer" id="timeline-${v.id}" hidden>
          <strong>Ungefährer Ablauf (17.01. – 15.02.2027):</strong>
          <ul class="timeline-list">
            ${v.timeline.map((step) => `<li>${step}</li>`).join('')}
          </ul>
        </div>

        <div class="vote-row" role="group" aria-label="Bewertung für ${v.title}">
          <button type="button" class="vote-btn ${vote === 'yes' ? 'active-yes' : ''}" data-variant="${v.id}" data-vote="yes">
            😍 Ja, cool!
          </button>
          <button type="button" class="vote-btn ${vote === 'maybe' ? 'active-maybe' : ''}" data-variant="${v.id}" data-vote="maybe">
            🤔 Vielleicht
          </button>
          <button type="button" class="vote-btn ${vote === 'no' ? 'active-no' : ''}" data-variant="${v.id}" data-vote="no">
            👎 Eher nicht
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// Render Cheat Sheet Tables
function renderCheatSheet() {
  const tbody = document.getElementById('flights-table-body');
  tbody.innerHTML = CHEATSHEET_FLIGHTS.map((f) => `
    <tr>
      <td><strong>${f.route}</strong></td>
      <td>${f.time}</td>
      <td>${f.airlines}</td>
      <td>${f.price}</td>
    </tr>
  `).join('');

  const costList = document.getElementById('city-costs-list');
  costList.innerHTML = CITY_COSTS.map((c) => `
    <div class="city-cost-item">
      <div>
        <div class="city-cost-name">${c.city}</div>
        <div class="city-cost-note">${c.note}</div>
      </div>
      <div class="city-cost-price">${c.price}</div>
    </div>
  `).join('');
}

// Render Preferences & Update Summary + Sticky Bar
function renderPreferencesAndSummary() {
  document.querySelectorAll('.pill-toggle[data-pref="jurek"]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.value === state.jurekPref);
  });
  document.querySelectorAll('.pill-toggle[data-pref="pace"]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.value === state.pacePref);
  });

  const commentEl = document.getElementById('parent-comment');
  if (commentEl.value !== state.comment) {
    commentEl.value = state.comment;
  }

  const votedCount = Object.keys(state.votes).length;
  const yesVariants = VARIANTS.filter((v) => state.votes[v.id] === 'yes');
  const maybeVariants = VARIANTS.filter((v) => state.votes[v.id] === 'maybe');
  const noVariants = VARIANTS.filter((v) => state.votes[v.id] === 'no');

  document.getElementById('vote-counter-inline').textContent = `${votedCount} von ${VARIANTS.length} Routen bewertet`;
  document.getElementById('sticky-count-text').textContent = `${votedCount} von ${VARIANTS.length} bewertet`;
  document.getElementById('sticky-likes-text').textContent = yesVariants.length > 0
    ? `Favoriten: ${yesVariants.map((v) => 'Platz ' + v.rank).join(', ')}`
    : 'Noch keine Favoriten gewählt';

  const summary = buildWhatsAppMessage(yesVariants, maybeVariants, noVariants);
  document.getElementById('whatsapp-preview-text').textContent = summary;
}

function buildWhatsAppMessage(yesVariants, maybeVariants, noVariants) {
  const wishMap = {
    must: '💚 Muss rein',
    like: '👍 Gerne',
    skip: '✖️ Muss nicht'
  };

  const lines = [
    '✈️ *Unsere grobe Richtung für Asien (17.01.–15.02.2027)*',
    ''
  ];

  // Destination wishes
  const pickedWishes = DESTINATIONS.filter((d) => state.wishes[d.id]);
  if (pickedWishes.length > 0) {
    lines.push('*Unsere Ziele:*');
    pickedWishes.forEach((d) => {
      lines.push(`• ${d.name}: ${wishMap[state.wishes[d.id]]}`);
    });
    lines.push('');
  }

  // Variant votes
  if (yesVariants.length > 0) {
    lines.push('*😍 Das finden wir richtig cool:*');
    yesVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  if (maybeVariants.length > 0) {
    lines.push('*🤔 Vielleicht / kommt drauf an:*');
    maybeVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  if (noVariants.length > 0) {
    lines.push('*👎 Eher nicht:*');
    noVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  if (yesVariants.length === 0 && maybeVariants.length === 0 && noVariants.length === 0) {
    lines.push('_(Noch keine Route direkt angeklickt – wir wollen erstmal kurz quatschen!)_');
    lines.push('');
  }

  lines.push(`*👋 Jurek soll mit:* ${state.jurekPref}`);
  lines.push(`*⚖️ Reisetempo:* ${state.pacePref}`);

  if (state.comment && state.comment.trim()) {
    lines.push('');
    lines.push(`*💬 Notiz:* ${state.comment.trim()}`);
  }

  return lines.join('\n');
}

// Event Listeners
function setupEventListeners() {
  // Destination wishes
  document.getElementById('destination-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('.wish-btn');
    if (!btn) return;
    const { dest, wish } = btn.dataset;
    state.wishes[dest] = state.wishes[dest] === wish ? '' : wish;
    if (!state.wishes[dest]) delete state.wishes[dest];
    saveState();
    renderDestinations();
    renderPreferencesAndSummary();
  });

  // Filter buttons
  document.querySelector('.filter-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    saveState();
    renderVariants();
  });

  // Variant card actions (vote, map preview, timeline toggle)
  document.getElementById('variants-grid').addEventListener('click', (e) => {
    const voteBtn = e.target.closest('.vote-btn');
    if (voteBtn) {
      const { variant, vote } = voteBtn.dataset;
      if (state.votes[variant] === vote) {
        delete state.votes[variant];
      } else {
        state.votes[variant] = vote;
      }
      saveState();
      renderVariants();
      renderPreferencesAndSummary();
      return;
    }

    const mapBtn = e.target.closest('.btn-show-map');
    if (mapBtn) {
      const variantId = mapBtn.dataset.variant;
      renderMap(variantId);
      saveState();
      document.getElementById('map-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Route auf der Karte aktualisiert 🗺️');
      return;
    }

    const timelineBtn = e.target.closest('.btn-toggle-timeline');
    if (timelineBtn) {
      const variantId = timelineBtn.dataset.variant;
      const drawer = document.getElementById(`timeline-${variantId}`);
      if (!drawer) return;
      const isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        timelineBtn.setAttribute('aria-expanded', 'true');
        timelineBtn.textContent = '📅 Zeitplan schließen ↑';
      } else {
        drawer.setAttribute('hidden', '');
        timelineBtn.setAttribute('aria-expanded', 'false');
        timelineBtn.textContent = '📅 Grober Zeitplan ↓';
      }
    }
  });

  // Preference pills
  document.getElementById('send-section').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill-toggle');
    if (!pill) return;
    const { pref, value } = pill.dataset;
    if (pref === 'jurek') state.jurekPref = value;
    if (pref === 'pace') state.pacePref = value;
    saveState();
    renderPreferencesAndSummary();
  });

  // Comment textarea
  document.getElementById('parent-comment').addEventListener('input', (e) => {
    state.comment = e.target.value;
    saveState();
    renderPreferencesAndSummary();
  });

  // WhatsApp Send CTA
  document.getElementById('send-whatsapp-btn').addEventListener('click', () => {
    const text = document.getElementById('whatsapp-preview-text').textContent;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener');
  });

  // Copy summary button
  document.getElementById('copy-summary-btn').addEventListener('click', async () => {
    const text = document.getElementById('whatsapp-preview-text').textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Text kopiert! Einfach in WhatsApp einfügen 📋');
    } catch (err) {
      // Fallback
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      showToast('Text kopiert! Einfach in WhatsApp einfügen 📋');
    }
  });

  // Reset button
  document.getElementById('reset-all-btn').addEventListener('click', () => {
    state = { ...defaultState, wishes: {}, votes: {} };
    saveState();
    renderDestinations();
    renderMap(state.activeMapVariant);
    renderVariants();
    renderPreferencesAndSummary();
    showToast('Auswahl zurückgesetzt ✨');
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  // Restore active filter button state
  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === state.activeFilter);
  });

  renderDestinations();
  renderMap(state.activeMapVariant || 'v1');
  renderVariants();
  renderCheatSheet();
  renderPreferencesAndSummary();
  setupEventListeners();
});
