const STORAGE_KEY = 'asien_reise_2027_v3';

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
  'BWN-SGN': { duration: '2h 05m', airlines: 'Royal Brunei (direkt)', price: '110–180 €' },
  'SGN-SIN': { duration: '2h 05m', airlines: 'Vietnam Airlines / Scoot / SQ', price: '70–135 €' },
  'SIN-SGN': { duration: '2h 05m', airlines: 'Vietnam Airlines / Scoot / SQ', price: '70–135 €' },
  'KUL-SIN': { duration: '1h 05m', airlines: 'AirAsia / Malaysia / Scoot (oder Bus)', price: '35–75 €' },
  'SIN-KUL': { duration: '1h 05m', airlines: 'AirAsia / Malaysia / Scoot (oder Bus)', price: '35–75 €' },
  'KUL-PEN': { duration: '1h 00m', airlines: 'AirAsia / Malaysia (oder Schnellzug 4h)', price: '30–60 €' },
  'PEN-SIN': { duration: '1h 25m', airlines: 'Scoot / AirAsia', price: '45–90 €' }
};

const VARIANTS = [
  {
    id: 'v0',
    rank: 1,
    shortLabel: '1 Wo. Da Nang + 1 Wo. KL (mit Jurek!) → dann frei',
    flightsShort: '5 Flüge',
    badge: '🌟 Jureks Vorschlag · Platz 1',
    badgeClass: 'badge-gold',
    title: 'Jureks Idee: 1 Woche Da Nang + 1 Woche Kuala Lumpur zusammen – danach seid ihr frei!',
    tags: ['top', 'all4', 'brunei'],
    flightsCount: '5 kurze Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 8N', code: 'DAD', isBase: true },
      { label: 'Kuala Lumpur 7N (mit Jurek)', code: 'KUL' },
      { label: 'Brunei / frei 4N', code: 'BWN' },
      { label: 'Singapur 7N', code: 'SIN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-BWN', 'BWN-SIN', 'SIN-SGN'],
    pitch: 'Jureks persönlicher Lieblingsvorschlag: Erst eine entspannte Woche in Da Nang ankommen, dann fliegt Jurek eine volle Woche mit euch nach Kuala Lumpur. Danach fliegt Jurek wieder heim – und ihr habt fast 2 Wochen komplett freie Hand für Brunei, Singapur (oder eine Insel)!',
    costTotal: 'ca. 3.500 – 4.500 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 330–530 € p.P. + ca. 2.500–3.400 € für Hotels & Essen (KL ist sehr bezahlbar!).',
    jurekOption: 'Genau 2 gemeinsame Wochen: erst 8 Tage Da Nang, dann 7 Tage zusammen in Kuala Lumpur – danach fliegt Jurek am 2.2. entspannt nach Da Nang zurück (noch vor Tết!).',
    pros: [
      'Zwei volle gemeinsame Wochen (Da Nang + KL) ohne Stress',
      'Kuala Lumpur ist ideal zum gemeinsamen Entdecken & preislich top',
      'Danach 13 Tage maximale Freiheit für euch (z. B. Brunei + Singapur – Singapur ist zu zweit kinderleicht!)'
    ],
    cons: [
      'Für Brunei/Singapur am Ende seid ihr zu zweit unterwegs (aber Singapur & Brunei sind extrem sicher & einfach zu bereisen)'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, duschen & erste Nacht ausschlafen.' },
      { dates: '18. – 26. Jan', nights: 8, city: 'Da Nang & Hoi An (mit Jurek)', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Gute Woche ganz ruhig ankommen bei Jurek: Strand, Hoi An & Ausflüge – noch vor Tết!' },
      { dates: '26. Jan – 2. Feb', nights: 7, city: 'Kuala Lumpur (1 Woche mit Jurek!)', shortCity: 'KL (mit Jurek)', code: 'KUL', colorKey: 'kl', vibe: 'Gemeinsam 1 Woche KL genießen, essen & anschauen – danach fliegt Jurek am 2.2. zurück nach Da Nang.' },
      { dates: '2. – 6. Feb', nights: 4, city: 'Eure Wahl: z. B. Brunei (oder Penang)', shortCity: 'Brunei / frei', code: 'BWN', colorKey: 'brunei', vibe: 'Ab hier seid ihr komplett frei! Z. B. 3–4 Nächte ins ruhige Brunei oder auf eine Insel in Malaysia.' },
      { dates: '6. – 13. Feb', nights: 7, city: 'Singapur (zu zweit genießen)', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Moderne Traumstadt, überall Englisch & kinderleichte U-Bahn (alternativ 5N Singapur + 2N flexibel).' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Entspannter Puffer vor dem Rückflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v1',
    rank: 2,
    shortLabel: 'Länger Da Nang → KL → Brunei → Singapur',
    flightsShort: '5 Flüge',
    badge: '🥈 Platz 2 · Am cleversten (länger Da Nang)',
    badgeClass: 'badge-teal',
    title: 'Erst länger bei Jurek ankommen, dann die große Rundreise',
    tags: ['top', 'all4', 'brunei'],
    flightsCount: '5 kurze Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 12N', code: 'DAD', isBase: true },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Singapur 6N', code: 'SIN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-BWN', 'BWN-SIN', 'SIN-SGN'],
    pitch: 'Logistisch die klügste Route: Ihr startet nach dem Langstreckenflug ganz entspannt bei Jurek in Da Nang (noch vor Tết!) und verlasst Vietnam genau vor dem großen Feiertags-Trubel.',
    costTotal: 'ca. 3.400 – 4.400 € (für 2 Pers.)',
    costDetail: 'Inlands-/Asienflüge ca. 330–530 € p.P. + ca. 2.500–3.300 € für Hotels & Essen (ohne Langstrecke).',
    jurekOption: 'Perfekt flexibel: Jurek hat euch 12 Tage bei sich und kann spontan nach KL, Brunei oder Singapur mitfliegen.',
    pros: [
      'Nur 5 Direktflüge – kein umständliches Umsteigen wegen Brunei',
      'Umgeht hohe Vietnam-Inlandsflugpreise rund um Tết (6.2.)',
      'Klima- und Jetlag-Start ganz ruhig am Strand bei Jurek'
    ],
    cons: [
      'Insgesamt 4 Länderwechsel in 4 Wochen (aber alle Flüge unter 3 Std.)'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, kurz durchatmen & eine erste Nacht schlafen.' },
      { dates: '18. – 30. Jan', nights: 12, city: 'Da Nang & Hoi An', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Ankommen bei Jurek, Strand, Hoi An Lampions & entspannte Ausflüge – noch vor Tết!' },
      { dates: '30. Jan – 4. Feb', nights: 5, city: 'Kuala Lumpur', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Petronas Towers, Batu Caves, leckeres Essen & bezahlbares Top-Hotel.' },
      { dates: '4. – 7. Feb', nights: 3, city: 'Brunei', shortCity: 'Brunei', code: 'BWN', colorKey: 'brunei', tetLabel: '🏮 über Tết (ruhig!)', vibe: 'Entspannte Oase genau über Tết/CNY: goldene Moscheen, Wasserdorf & Mangroven.' },
      { dates: '7. – 13. Feb', nights: 6, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', vibe: 'Gardens by the Bay, Marina Bay & festliche Neujahrs-Lichter nach den Hauptfeiertagen.' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Entspannter Puffer vor dem Rückflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v2',
    rank: 3,
    shortLabel: 'Ab SGN: Singapur → Brunei → KL → Da Nang',
    flightsShort: '5 Flüge',
    badge: '🥉 Platz 3 · Sofort gemeinsam starten',
    badgeClass: 'badge-teal',
    title: 'Jurek holt euch in Saigon ab → Erst Rundreise, Finale in Da Nang',
    tags: ['top', 'all4', 'brunei'],
    flightsCount: '5 Direktflüge',
    routeChips: [
      { label: 'Saigon 2N', code: 'SGN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Da Nang 13N', code: 'DAD', isBase: true },
      { label: 'Saigon 1N', code: 'SGN' }
    ],
    mapLegs: ['SGN-SIN', 'SIN-BWN', 'BWN-KUL', 'KUL-DAD', 'DAD-SGN'],
    pitch: 'Jurek fliegt am 17.1. direkt nach Saigon. Ihr startet ab Tag 1 gemeinsam in die große Tour und verbringt die letzten 2 Wochen ganz ohne Kofferpacken in Da Nang.',
    costTotal: 'ca. 3.500 – 4.600 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 360–560 € p.P. + ca. 2.500–3.400 € für Hotels & Essen.',
    jurekOption: 'Ideal, wenn Jurek die komplette Rundreise mit euch macht – am Ende fliegt ihr zusammen nach Da Nang.',
    pros: [
      'Sofortiger gemeinsamer Start ab Saigon, wenn alle noch neugierig und fit sind',
      'Die letzten 13 Nächte am Stück entspannt in Da Nang ankommen & ausklingen lassen'
    ],
    cons: [
      'Direkt nach dem Langstreckenflug sofort weiter nach Singapur wäre zu stressig – daher braucht es 1–2 Ruhetage in Saigon',
      'Der Rückflug Da Nang → Saigon (14.2.) liegt genau nach Tết und ist deutlich teurer als vor Tết (anders als bei Platz 1)',
      'Jurek reist extra von Da Nang nach Saigon an'
    ],
    schedule: [
      { dates: '17. – 19. Jan', nights: 2, city: 'Saigon (Treffen mit Jurek)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Jurek holt euch in Saigon ab – gemeinsamer Start bei leckerem Pho.' },
      { dates: '19. – 24. Jan', nights: 5, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', vibe: 'Direkt zusammen in die Traumstadt: Marina Bay, Botanischer Garten & Hawker-Food.' },
      { dates: '24. – 27. Jan', nights: 3, city: 'Brunei', shortCity: 'Brunei', code: 'BWN', colorKey: 'brunei', vibe: 'Kurzer Sprung ins Sultanat: ruhige Bootsfahrt zu Nasenaffen & Prachtmoscheen.' },
      { dates: '27. Jan – 1. Feb', nights: 5, city: 'Kuala Lumpur', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Großstadt-Mix aus Wolkenkratzern, Tempeln und bunten Märkten.' },
      { dates: '1. – 14. Feb', nights: 13, city: 'Da Nang & Hoi An', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', tetLabel: '🏮 Tết in Hoi An', vibe: '2 volle Wochen ohne Kofferpacken bei Jurek – inkl. Tết-Stimmung (6.2.) in Hoi An!' },
      { dates: '14. – 15. Feb', nights: 1, city: 'Saigon (Abflug-Nacht)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Letzte Nacht direkt vor dem Heimflug am 15.2.' }
    ]
  },
  {
    id: 'v3',
    rank: 4,
    shortLabel: 'Ohne Brunei: Da Nang → KL → Singapur',
    flightsShort: '4 Flüge',
    badge: '4️⃣ Platz 4 · Komfort-Trio (ohne Brunei)',
    badgeClass: 'badge-neutral',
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
    pitch: 'Falls Brunei kein Muss ist, wird alles spürbar ruhiger: längere Aufenthalte ohne Hektik und trotzdem Weltstadt-Feeling in KL & Singapur.',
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
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Nach dem Langstreckenflug eine ruhige Nacht zum Ankommen.' },
      { dates: '18. – 31. Jan', nights: 13, city: 'Da Nang & Hoi An', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Fast 2 Wochen Familienzeit, Strandspaziergänge, Hoi An & Tagesausflug nach Hue.' },
      { dates: '31. Jan – 6. Feb', nights: 6, city: 'Kuala Lumpur', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Entspannte 6 Nächte für Stadt, Höhlen & vielleicht einen Ausflug nach Malakka.' },
      { dates: '6. – 13. Feb', nights: 7, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Eine volle Woche Weltstadt inkl. Neujahrs-Lichter & entspanntes Sightseeing ohne Hektik.' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Gemütlicher Ausklang vor dem Abflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v4',
    rank: 5,
    shortLabel: 'Brunei zuerst → Singapur → KL → Da Nang',
    flightsShort: '5 Flüge',
    badge: '5️⃣ Platz 5 · Direktflug-Geheimtipp',
    badgeClass: 'badge-neutral',
    title: 'Die Brunei-Direkt-Schleife ab Saigon',
    tags: ['all4', 'brunei'],
    flightsCount: '5 Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Brunei 3N', code: 'BWN' },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'Kuala Lumpur 5N', code: 'KUL' },
      { label: 'Da Nang 13N', code: 'DAD', isBase: true },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-BWN', 'BWN-SIN', 'SIN-KUL', 'KUL-DAD', 'DAD-SGN'],
    pitch: 'Royal Brunei fliegt ab Saigon direkt nach Brunei! So hakt ihr den speziellsten Stopp gleich zu Beginn in Ruhe ab und steigert euch über Singapur/KL bis zum langen Da-Nang-Finale.',
    costTotal: 'ca. 3.600 – 4.700 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 380–590 € p.P. + ca. 2.500–3.400 € für Hotels & Essen.',
    jurekOption: 'Ihr macht Brunei (+ ggf. Singapur) zu zweit, Jurek stößt ab KL oder wartet entspannt in Da Nang auf euch.',
    pros: [
      'Ruhiger Jetlag-Start in einem extrem friedlichen Land',
      'Spannender Spannungsbogen: Ruhe → Metropolen → Strand-Finale bei Jurek'
    ],
    cons: [
      'Royal Brunei Direktflug SGN→BWN fliegt nicht täglich (Flugtag prüfen)',
      'Inlandsflug DAD→SGN am Ende rechtzeitig buchen'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Kurze Übernachtung nach Ankunft am 17.1.' },
      { dates: '18. – 21. Jan', nights: 3, city: 'Brunei (Royal Brunei direkt)', shortCity: 'Brunei', code: 'BWN', colorKey: 'brunei', vibe: 'Sanfter Jetlag-Start im extrem ruhigen Sultanat – direkt ab Saigon erreichbar!' },
      { dates: '21. – 26. Jan', nights: 5, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', vibe: 'Kontrastprogramm pur: grüne Zukunftsgärten, Marina Bay & tolles Essen.' },
      { dates: '26. – 31. Jan', nights: 5, city: 'Kuala Lumpur', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Skyline, Chinatown & entspanntes Bummeln in Malaysia.' },
      { dates: '31. Jan – 13. Feb', nights: 13, city: 'Da Nang & Hoi An', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', tetLabel: '🏮 Tết vor Ort', vibe: 'Langes Strand- & Familien-Finale bei Jurek (inkl. Tết am 6.2. vor Ort).' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Sicherer Puffer vor dem Rückflug am 15.2.' }
    ]
  },
  {
    id: 'v5',
    rank: 6,
    shortLabel: 'Fast 3 Wochen Da Nang + 1 Woche Singapur',
    flightsShort: '3 Flüge',
    badge: '6️⃣ Platz 6 · Maximal entspannt',
    badgeClass: 'badge-neutral',
    title: 'Da Nang & Singapur Spezial (ohne KL & Brunei)',
    tags: ['relaxed'],
    flightsCount: 'Nur 3 Direktflüge',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang / Hoi An 19N', code: 'DAD', isBase: true },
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
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, duschen, ausschlafen.' },
      { dates: '18. Jan – 6. Feb', nights: 19, city: 'Da Nang / Hoi An / Hue', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Fast 3 Wochen echtes Daheim-Gefühl bei Jurek mit vielen kleinen Ausflügen ohne Kofferstress.' },
      { dates: '6. – 13. Feb', nights: 7, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Direktflug ab Da Nang in eine der spannendsten Städte der Welt – volle 7 Nächte.' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Entspannte letzte Tage vor dem Heimflug am 15.2.' }
    ]
  },
  {
    id: 'v6',
    rank: 7,
    shortLabel: 'Alle 4 Ziele + Insel Penang / Langkawi',
    flightsShort: '6 Strecken',
    badge: '7️⃣ Platz 7 · Entdecker-Tour',
    badgeClass: 'badge-neutral',
    title: 'Alle 4 Ziele + Bonus-Insel (Penang oder Langkawi)',
    tags: ['all4', 'brunei'],
    flightsCount: '6 Strecken (5 Flüge + Zug/Flug)',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 9N', code: 'DAD', isBase: true },
      { label: 'KL 4N', code: 'KUL' },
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
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Erste Nacht nach der Anreise.' },
      { dates: '18. – 27. Jan', nights: 9, city: 'Da Nang & Hoi An', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Schöne erste Woche am Strand & in der Altstadt von Hoi An mit Jurek.' },
      { dates: '27. – 31. Jan', nights: 4, city: 'Kuala Lumpur', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Moderne Skyline, Tempel & Streetfood-Entdeckungen.' },
      { dates: '31. Jan – 4. Feb', nights: 4, city: 'Penang / Langkawi (Bonus)', shortCity: 'Penang/Insel', code: 'PEN', colorKey: 'bonus', vibe: 'Koloniales George Town & berühmtes Essen (oder entspannte Trauminsel Langkawi).' },
      { dates: '4. – 9. Feb', nights: 5, city: 'Singapur', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Chinesisches Neujahr & Weltstadt-Flair in Marina Bay.' },
      { dates: '9. – 12. Feb', nights: 3, city: 'Brunei', shortCity: 'Brunei', code: 'BWN', colorKey: 'brunei', vibe: 'Goldene Kuppeln, Wasserdorf & Regenwald-Bootstour.' },
      { dates: '12. – 15. Feb', nights: 3, city: 'Saigon (Abschluss)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Royal Brunei direkt nach Saigon + Zeit für einen Mekong-Ausflug vor dem Heimflug.' }
    ]
  },
  {
    id: 'v7',
    rank: 8,
    shortLabel: 'Da Nang (Koffer) → Leicht-Trip → Da Nang',
    flightsShort: '5 Flüge (leicht)',
    badge: '8️⃣ Platz 8 · Da Nang als Basis (Handgepäck-Trick)',
    badgeClass: 'badge-neutral',
    title: 'Große Koffer bleiben bei Jurek – leicht weiterreisen!',
    tags: ['relaxed', 'brunei'],
    flightsCount: '5 Direktflüge (nur Handgepäck)',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 8N', code: 'DAD', isBase: true },
      { label: 'KL 5N', code: 'KUL' },
      { label: 'Singapur (+Brunei) 6N', code: 'SIN' },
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
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Kurze Erholung nach dem Langstreckenflug.' },
      { dates: '18. – 26. Jan', nights: 8, city: 'Da Nang (Basis 1)', shortCity: 'Da Nang (1)', code: 'DAD', colorKey: 'danang', vibe: 'Erstmal ankommen – und alle großen Koffer bleiben bequem bei Jurek!' },
      { dates: '26. – 31. Jan', nights: 5, city: 'Kuala Lumpur (nur Handgepäck)', shortCity: 'Kuala Lumpur', code: 'KUL', colorKey: 'kl', vibe: 'Federleicht fliegen ohne Gepäckband-Warten – Sightseeing & Shopping.' },
      { dates: '31. Jan – 6. Feb', nights: 6, city: 'Singapur (+ optional Brunei)', shortCity: 'Singapur (+Brunei)', code: 'SIN', colorKey: 'singapur', vibe: 'Entspannte 6 Nächte in Singapur (oder 3N Singapur + 3N Brunei).' },
      { dates: '6. – 13. Feb', nights: 7, city: 'Da Nang (Basis 2)', shortCity: 'Da Nang (2)', code: 'DAD', colorKey: 'danang', tetLabel: '🏮 Tết bei Jurek', vibe: 'Zurück zu den großen Koffern: Wäsche waschen, Tết erleben & Kraft tanken.' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ruhige letzte zwei Nächte vor dem Heimflug am 15.2.' }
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

const TOTAL_NIGHTS = 29;

// Application State (all preferences start empty so nothing is forced!)
const defaultState = {
  wishes: {},
  votes: {},
  style: {
    danangStay: '',
    accommodation: [],
    food: [],
    pace: '',
    packing: '',
    jurek: '',
    budget: ''
  },
  comment: '',
  activeFilter: 'all',
  activeMapVariant: 'v0'
};

let state = loadState();

function loadState() {
  try {
    const rawV3 = localStorage.getItem(STORAGE_KEY);
    if (rawV3) {
      const parsed = JSON.parse(rawV3);
      return {
        ...defaultState,
        ...parsed,
        style: { ...defaultState.style, ...(parsed.style || {}) }
      };
    }
    const rawLegacy = localStorage.getItem('asien_reise_2027_v2') || localStorage.getItem('asien_reise_2027_v1');
    if (rawLegacy) {
      const parsed = JSON.parse(rawLegacy);
      return {
        ...defaultState,
        wishes: parsed.wishes || {},
        votes: parsed.votes || {},
        comment: parsed.comment || '',
        activeFilter: parsed.activeFilter || 'all',
        activeMapVariant: parsed.activeMapVariant || 'v0'
      };
    }
    return { ...defaultState, style: { ...defaultState.style } };
  } catch (e) {
    return { ...defaultState, style: { ...defaultState.style } };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota issues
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

// Render 29-Day Timeline Overview Comparison
function renderTimelineOverview() {
  const listEl = document.getElementById('timeline-overview-list');
  if (!listEl) return;

  const voteIcons = { yes: '😍', maybe: '🤔', no: '👎' };

  listEl.innerHTML = VARIANTS.map((v) => {
    const vote = state.votes[v.id];
    const voteBadge = vote ? `<span class="overview-vote-pill">${voteIcons[vote]}</span>` : '';

    // Sleek bar: no cramped codes, only clean numbers on >=5N blocks
    const segmentsHtml = v.schedule.map((seg) => {
      const pct = ((seg.nights / TOTAL_NIGHTS) * 100).toFixed(2);
      const showLabel = seg.nights >= 5 ? `${seg.nights}N` : '';
      return `
        <div class="gantt-seg seg-${seg.colorKey}"
             style="width: ${pct}%;"
             title="${seg.dates}: ${seg.city} (${seg.nights} Nächte)">
          <span>${showLabel}</span>
        </div>
      `;
    }).join('');

    // Plain-German readable stop chips (main stops + combined Saigon start/end)
    const saigonNights = v.schedule.filter((s) => s.code === 'SGN').map((s) => `${s.nights}N`);
    const mainStopsHtml = v.schedule
      .filter((s) => s.code !== 'SGN')
      .map((s) => `
        <span class="overview-stop-chip">
          <span class="stop-dot seg-${s.colorKey}" aria-hidden="true"></span>
          ${s.shortCity} · <strong>${s.nights}N</strong>
        </span>
      `)
      .join('');
    const saigonChipHtml = saigonNights.length > 0
      ? `<span class="overview-stop-muted">+ Saigon (${saigonNights.join(' & ')})</span>`
      : '';

    return `
      <button type="button" class="overview-row ${v.rank <= 3 ? 'is-top-row' : ''}" data-jump-variant="${v.id}">
        <div class="overview-row-top">
          <span class="overview-rank">Platz ${v.rank}</span>
          <span class="overview-meta-right">
            <span class="overview-flights">${v.flightsShort}</span>
            ${voteBadge}
          </span>
        </div>
        <div class="overview-title">${v.shortLabel}</div>
        <div class="gantt-bar-wrap">
          <div class="gantt-bar">${segmentsHtml}</div>
          <span class="tet-marker-line" aria-hidden="true"></span>
        </div>
        <div class="overview-stops">
          ${mainStopsHtml}
          ${saigonChipHtml}
        </div>
      </button>
    `;
  }).join('');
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

  const usedCities = new Set();
  variant.mapLegs.forEach((leg) => {
    const [from, to] = leg.split('-');
    usedCities.add(from);
    usedCities.add(to);
  });

  let arcsHtml = '';
  variant.mapLegs.forEach((leg, idx) => {
    const [fromCode, toCode] = leg.split('-');
    const c1 = CITIES[fromCode];
    const c2 = CITIES[toCode];
    if (!c1 || !c2) return;

    const dx = c2.x - c1.x;
    const dy = c2.y - c1.y;
    const dist = Math.hypot(dx, dy) || 1;
    const curveSign = idx % 2 === 0 ? 1 : -1;
    const offset = Math.min(48, dist * 0.22) * curveSign;
    const mx = (c1.x + c2.x) / 2 - (dy / dist) * offset;
    const my = (c1.y + c2.y) / 2 + (dx / dist) * offset;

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

  let citiesHtml = '';
  Object.values(CITIES).forEach((city) => {
    const isActive = usedCities.has(city.code);
    const radius = city.isBase ? 11 : 9;
    const fill = city.isBase ? '#0F5C5C' : (isActive ? '#E06D53' : '#94A3B8');
    const opacity = isActive ? '1' : '0.45';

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

// Render Variant Cards (Timeline First!)
function renderVariants() {
  const grid = document.getElementById('variants-grid');
  const filter = state.activeFilter || 'all';
  const filtered = VARIANTS.filter((v) => {
    if (filter === 'all') return true;
    if (filter === 'favorites') {
      const vote = state.votes[v.id];
      return vote === 'yes' || vote === 'maybe';
    }
    return v.tags.includes(filter);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-filter-state">
        <p><strong>Noch keine Favoriten markiert!</strong></p>
        <p>Tippt bei den Routen einfach auf „😍 Ja, cool!“ oder „🤔 Vielleicht“, dann erscheinen sie hier gesammelt.</p>
        <button type="button" class="btn btn-primary" id="show-all-from-empty">Alle 8 Routen wieder anzeigen</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((v) => {
    const vote = state.votes[v.id] || '';
    const cardVoteClass = vote === 'yes' ? 'voted-yes' : (vote === 'maybe' ? 'voted-maybe' : (vote === 'no' ? 'voted-no' : ''));
    const topClass = v.rank <= 3 ? 'is-top' : '';

    const scheduleRowsHtml = v.schedule.map((step) => {
      const nightsLabel = step.nights === 1 ? '1 Nacht' : `${step.nights} Nächte`;
      const tetHtml = step.tetLabel ? `<span class="tet-inline-pill">${step.tetLabel}</span>` : '';
      return `
        <li class="schedule-row border-${step.colorKey}">
          <div class="schedule-row-top">
            <div class="schedule-row-left">
              <strong class="schedule-city">${step.city}</strong>
              ${tetHtml}
            </div>
            <span class="nights-badge">${nightsLabel}</span>
          </div>
          <div class="schedule-row-dates">📅 ${step.dates}</div>
          <p class="schedule-row-vibe">${step.vibe}</p>
        </li>
      `;
    }).join('');

    return `
      <article class="variant-card ${topClass} ${cardVoteClass}" id="card-${v.id}">
        <div class="variant-header">
          <span class="priority-badge ${v.badgeClass}">${v.badge}</span>
          <span class="flights-count-badge">✈️ ${v.flightsCount}</span>
        </div>

        <h3 class="variant-title">${v.title}</h3>

        <!-- Always-visible Structured Stop-by-Stop Schedule -->
        <div class="card-timeline">
          <div class="card-timeline-title">📅 Grober Zeitplan (17.01. – 15.02. · 29 Nächte)</div>
          <ol class="schedule-list">
            ${scheduleRowsHtml}
          </ol>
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

        <div class="card-utility-row">
          <button type="button" class="btn-utility btn-show-map" data-variant="${v.id}">
            🗺️ Auf Karte zeigen
          </button>
          <details class="details-drawer">
            <summary class="btn-utility details-summary">✅ Vorteile &amp; Hinweise</summary>
            <div class="details-content">
              <ul class="pros-list">
                ${v.pros.map((p) => `<li>${p}</li>`).join('')}
              </ul>
              <ul class="cons-list">
                ${v.cons.map((c) => `<li>${c}</li>`).join('')}
              </ul>
            </div>
          </details>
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
  // Sync optional style pills
  document.querySelectorAll('.style-pill-group').forEach((group) => {
    const key = group.dataset.styleKey;
    const isMulti = group.dataset.multi === 'true';
    const current = state.style[key];
    group.querySelectorAll('.style-pill').forEach((btn) => {
      const val = btn.dataset.value;
      const active = isMulti
        ? Array.isArray(current) && current.includes(val)
        : current === val;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  });

  const commentEl = document.getElementById('parent-comment');
  if (commentEl.value !== state.comment) {
    commentEl.value = state.comment;
  }

  const votedCount = Object.keys(state.votes).length;
  const wishCount = Object.keys(state.wishes).length;
  const styleCount = ['danangStay', 'accommodation', 'food', 'pace', 'packing', 'jurek', 'budget'].reduce((acc, key) => {
    const val = state.style[key];
    if (Array.isArray(val)) return acc + (val.length > 0 ? 1 : 0);
    return acc + (val ? 1 : 0);
  }, 0);
  const extraCount = wishCount + styleCount;

  const yesVariants = VARIANTS.filter((v) => state.votes[v.id] === 'yes');
  const maybeVariants = VARIANTS.filter((v) => state.votes[v.id] === 'maybe');
  const noVariants = VARIANTS.filter((v) => state.votes[v.id] === 'no');

  document.getElementById('vote-counter-inline').textContent =
    `${votedCount} von ${VARIANTS.length} Routen · ${extraCount} weitere Angaben`;

  const totalPicks = votedCount + extraCount + (state.comment && state.comment.trim() ? 1 : 0);
  document.getElementById('sticky-count-text').textContent = totalPicks > 0
    ? `${totalPicks} Angaben gewählt (alles freiwillig)`
    : 'Noch nichts angetippt · alles freiwillig';

  if (yesVariants.length > 0) {
    document.getElementById('sticky-likes-text').textContent =
      `Favoriten: ${yesVariants.map((v) => 'Platz ' + v.rank).join(', ')}`;
  } else if (totalPicks > 0) {
    document.getElementById('sticky-likes-text').textContent = 'Bereit zum Abschicken an Jurek';
  } else {
    document.getElementById('sticky-likes-text').textContent = 'Einfach spontan antippen, was passt';
  }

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

  let hasAnyContent = false;

  const pickedWishes = DESTINATIONS.filter((d) => state.wishes[d.id]);
  if (pickedWishes.length > 0) {
    hasAnyContent = true;
    lines.push('*Unsere Ziele:*');
    pickedWishes.forEach((d) => {
      lines.push(`• ${d.name}: ${wishMap[state.wishes[d.id]]}`);
    });
    lines.push('');
  }

  if (yesVariants.length > 0) {
    hasAnyContent = true;
    lines.push('*😍 Diese Zeitpläne finden wir richtig cool:*');
    yesVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  if (maybeVariants.length > 0) {
    hasAnyContent = true;
    lines.push('*🤔 Vielleicht / kommt drauf an:*');
    maybeVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  if (noVariants.length > 0) {
    hasAnyContent = true;
    lines.push('*👎 Eher nicht:*');
    noVariants.forEach((v) => lines.push(`• Platz ${v.rank}: ${v.title}`));
    lines.push('');
  }

  const styleLabels = [
    { key: 'danangStay', label: 'Da Nang (Wohnen & Essen)' },
    { key: 'accommodation', label: 'Unterkunft unterwegs' },
    { key: 'food', label: 'Essen' },
    { key: 'pace', label: 'Tempo' },
    { key: 'packing', label: 'Flüge & Koffer' },
    { key: 'jurek', label: 'Jurek dabei' },
    { key: 'budget', label: 'Budget-Gefühl' }
  ];

  const answeredStyles = [];
  styleLabels.forEach(({ key, label }) => {
    const val = state.style[key];
    if (Array.isArray(val) && val.length > 0) {
      answeredStyles.push(`• ${label}: ${val.join(', ')}`);
    } else if (typeof val === 'string' && val) {
      answeredStyles.push(`• ${label}: ${val}`);
    }
  });

  if (answeredStyles.length > 0) {
    hasAnyContent = true;
    lines.push('*✨ Unser Reisestil:*');
    answeredStyles.forEach((l) => lines.push(l));
    lines.push('');
  }

  if (state.comment && state.comment.trim()) {
    hasAnyContent = true;
    lines.push(`*💬 Notiz:* ${state.comment.trim()}`);
    lines.push('');
  }

  if (!hasAnyContent) {
    lines.push('_(Wir haben erstmal nur reingeschaut und quatschen am besten kurz zusammen!)_');
  }

  return lines.join('\n').trim();
}

function jumpToVariantCard(variantId) {
  if (state.activeFilter !== 'all') {
    state.activeFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === 'all');
    });
    renderVariants();
  }
  renderMap(variantId);
  saveState();

  const card = document.getElementById(`card-${variantId}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.remove('card-highlight-pulse');
    void card.offsetWidth;
    card.classList.add('card-highlight-pulse');
  }
}

// Event Listeners
function setupEventListeners() {
  // Timeline overview row clicks
  document.getElementById('timeline-overview-list').addEventListener('click', (e) => {
    const row = e.target.closest('.overview-row');
    if (!row) return;
    jumpToVariantCard(row.dataset.jumpVariant);
  });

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

  // Variant card actions (vote, map preview, empty state reset)
  document.getElementById('variants-grid').addEventListener('click', (e) => {
    if (e.target.id === 'show-all-from-empty') {
      state.activeFilter = 'all';
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      saveState();
      renderVariants();
      return;
    }

    const voteBtn = e.target.closest('.vote-btn');
    if (voteBtn) {
      const { variant, vote } = voteBtn.dataset;
      if (state.votes[variant] === vote) {
        delete state.votes[variant];
      } else {
        state.votes[variant] = vote;
      }
      saveState();
      renderTimelineOverview();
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
    }
  });

  // Optional Reisestil pills (multi-select & single-select toggleable)
  document.getElementById('style-section').addEventListener('click', (e) => {
    const pill = e.target.closest('.style-pill');
    if (!pill) return;
    const group = pill.closest('.style-pill-group');
    if (!group) return;
    const key = group.dataset.styleKey;
    const isMulti = group.dataset.multi === 'true';
    const val = pill.dataset.value;

    if (isMulti) {
      const list = Array.isArray(state.style[key]) ? [...state.style[key]] : [];
      const idx = list.indexOf(val);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(val);
      }
      state.style[key] = list;
    } else {
      state.style[key] = state.style[key] === val ? '' : val;
    }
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
    state = {
      ...defaultState,
      wishes: {},
      votes: {},
      style: { ...defaultState.style, accommodation: [], food: [] }
    };
    saveState();
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
    renderTimelineOverview();
    renderDestinations();
    renderMap(state.activeMapVariant);
    renderVariants();
    renderPreferencesAndSummary();
    showToast('Auswahl zurückgesetzt ✨');
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === state.activeFilter);
  });

  renderTimelineOverview();
  renderDestinations();
  renderMap(state.activeMapVariant || 'v0');
  renderVariants();
  renderCheatSheet();
  renderPreferencesAndSummary();
  setupEventListeners();
});
