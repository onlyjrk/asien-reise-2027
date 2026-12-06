const RAW_WHO = (typeof window !== 'undefined' && window.location ? new URLSearchParams(window.location.search).get('wer') : '') || '';
const PERSON_KEY = /^[a-z0-9_-]{1,20}$/i.test(RAW_WHO.trim()) ? RAW_WHO.trim().toLowerCase() : 'mutti';
const DB_ROOT_URL = 'https://project-59534210-07c5-48a0-938-default-rtdb.europe-west1.firebasedatabase.app/mutti_tracker_2027';
const STORAGE_KEY = PERSON_KEY === 'mutti' ? 'asien_reise_2027_v4' : `asien_reise_2027_v4_${PERSON_KEY}`;
const TRACKER_DB_URL = PERSON_KEY === 'mutti' ? DB_ROOT_URL : `${DB_ROOT_URL}/persons/${PERSON_KEY}`;
const IS_PREVIEW = typeof window !== 'undefined' && window.location && new URLSearchParams(window.location.search).get('preview') === '1';
const IS_BOT = (typeof navigator !== 'undefined' && Boolean(navigator.webdriver)) || (typeof window !== 'undefined' && window.innerHeight > 3000);
const SESSION_ID = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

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

const CITY_HOTELS = {
  danang: {
    styleKey: 'danangHotels',
    tabLabel: '🇻🇳 Da Nang',
    tip: '<strong>❄️ Januar-Tipp zum Pool in Da Nang:</strong> Im Januar hat Da Nang angenehme <strong>20–25&nbsp;°C</strong>. Die offenen Rooftop-Pools hoch oben bieten eine Traum-Aussicht (perfekt in der Mittagssonne), können bei Wind aber frisch sein – beim <strong>Meliá Vinpearl (36 Etagen)</strong> gibt es zusätzlich einen <strong>beheizten Indoor-Pool</strong>!',
    hotels: [
      {
        id: 'sala',
        name: 'Sala Danang Beach Hotel',
        stars: '4★+',
        rating: '4,5 / 5',
        badge: '⭐ Preis-Leistungs-Tipp am Strand',
        floors: '25 Etagen',
        pool: 'Rooftop-Infinity-Pool (25. Stock)',
        price: 'ca. 50–85 € / Nacht',
        stayEstimate: '≈ 450 – 765 € für 9 Nächte (2 Pers.)',
        meals: 'Frühstück inkl.',
        location: 'Direkt am My-Khe-Strand',
        address: '36 Lam Hoanh St, Phuoc My, Son Tra, Da Nang',
        nearby: '1 Min. zum My-Khe-Strand · viele Cafés & lokale Lokale direkt nebenan',
        desc: 'Sehr beliebtes Strand-Hochhaus direkt gegenüber vom Sand mit Rooftop-Pool auf der 25. Etage, schönem Meerblick aus den oberen Zimmern & starkem Frühstücksbuffet.',
        janNote: 'Offener Rooftop-Pool – im Januar am schönsten in der Mittagssonne.',
        image: 'assets/hotels/sala.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sala+Danang+Beach+Hotel+36+Lam+Hoanh+Da+Nang',
        photoUrl: 'https://www.google.com/search?q=Sala+Danang+Beach+Hotel+Rooftop+Pool',
        value: 'Sala Danang Beach Hotel (25 Etagen, Strand)'
      },
      {
        id: 'haian',
        name: 'HAIAN Beach Hotel & Spa',
        stars: '4★',
        rating: '4,4 / 5',
        badge: '💚 Besonders budgetfreundlich',
        floors: '22 Etagen',
        pool: 'Rooftop-Infinity-Pool (22. Stock)',
        price: 'ca. 45–80 € / Nacht',
        stayEstimate: '≈ 405 – 720 € für 9 Nächte (2 Pers.)',
        meals: 'Frühstück inkl.',
        location: 'Direkt am My-Khe-Strand',
        address: '278 Vo Nguyen Giap St, My Khe Beach, Da Nang',
        nearby: 'Direkt an der Strandpromenade · 5 Min. Grab zu Jureks Viertel & Nachtmärkten',
        desc: 'Passt super zu eurem Budget-Ziel unter 3.000 €: Hochhaus direkt am Meer mit Infinity-Pool & Skybar auf dem Dach und großem Frühstück.',
        janNote: 'Top Preis-Leistung für 8–9 Nächte im Hochhaus direkt am Meer.',
        image: 'assets/hotels/haian.webp',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=HAIAN+Beach+Hotel+Spa+278+Vo+Nguyen+Giap+Da+Nang',
        photoUrl: 'https://www.google.com/search?q=HAIAN+Beach+Hotel+Spa+Da+Nang+Rooftop+Pool',
        value: 'HAIAN Beach Hotel & Spa (22 Etagen, Budget-Tipp)'
      },
      {
        id: 'melia',
        name: 'Meliá Vinpearl Danang Riverfront',
        stars: '5★',
        rating: '4,9 / 5',
        badge: '🌡️ Januar-Tipp: Beheizter Pool!',
        floors: '36 Etagen',
        pool: 'Beheizter Indoor-Pool + Außenpool',
        price: 'ca. 55–95 € / Nacht',
        stayEstimate: '≈ 495 – 855 € für 9 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Han-Fluss (Drachenbrücke)',
        address: '341 Tran Hung Dao St, Han River, Da Nang',
        nearby: 'Direkt an der Drachenbrücke & Fluss-Promenade · ca. 8 Min. per Grab zum Strand',
        desc: 'Eines der höchsten Hotels der Stadt (36 Stockwerke): aus den oberen Etagen hat man einen riesigen Blick über Fluss, Brücken & Meer.',
        janNote: 'Riesen-Plus im Januar: garantiert warm schwimmen im beheizten Indoor-Pool (ca. 5–10 Min. per Grab zum Strand).',
        image: 'assets/hotels/melia.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Melia+Vinpearl+Danang+Riverfront+341+Tran+Hung+Dao',
        photoUrl: 'https://www.google.com/search?q=Melia+Vinpearl+Danang+Riverfront+Pool',
        value: 'Meliá Vinpearl Riverfront (36 Etagen, beheizter Pool)'
      },
      {
        id: 'peninsula',
        name: 'Peninsula Hotel Danang',
        stars: '5★',
        rating: '4,6 / 5',
        badge: '✨ Modernes 5★-Strandhochhaus',
        floors: '27–28 Etagen',
        pool: 'Rooftop-Infinity-Pool (27. Stock)',
        price: 'ca. 65–110 € / Nacht',
        stayEstimate: '≈ 585 – 990 € für 9 Nächte (2 Pers.)',
        meals: 'Frühstück inkl.',
        location: 'My-Khe-Strand / Son-Tra-Blick',
        address: '84 Vo Nguyen Giap St, Son Tra, Da Nang',
        nearby: 'Direkt am Strand · ruhiger Blick auf Son-Tra-Halbinsel & Lady Buddha',
        desc: 'Schickes 5-Sterne-Hochhaus direkt am Strand mit Blick bis zur grünen Halbinsel Son Tra & großer Lady-Buddha-Statue, geräumige obere Zimmer.',
        janNote: 'Etwas ruhigere Strandlage, tolle Aussicht aus den oberen Stockwerken.',
        image: 'assets/hotels/peninsula.webp',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Peninsula+Hotel+Danang+84+Vo+Nguyen+Giap',
        photoUrl: 'https://www.google.com/search?q=Peninsula+Hotel+Danang+Rooftop+Pool',
        value: 'Peninsula Hotel Danang (27 Etagen, 5★ Strand)'
      },
      {
        id: 'sheraton',
        name: 'Four Points by Sheraton Danang',
        stars: '5★ Marriott',
        rating: '4,5 / 5',
        badge: '🏙️ Höchstes Strand-Hochhaus (36. Stock!)',
        floors: '36 Etagen',
        pool: 'Rooftop-Pool (36. Stock) + Spa/Whirlpool',
        price: 'ca. 85–135 € / Nacht',
        stayEstimate: '≈ 765 – 1.215 € für 9 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Direkt am My-Khe-Strand',
        address: '118–120 Vo Nguyen Giap St, Phuoc My, Da Nang',
        nearby: 'Direkt am Strand · 10 Min. Grab in die Innenstadt & zu Restaurants',
        desc: 'Das höchste internationale Strandhotel in Da Nang (Marriott, 36 Stockwerke) für maximale Höhe, Balkon-Meerblick und Panorama-Bar ganz oben.',
        janNote: 'Etwas teurer; neben dem spektakulären 36.-Stock-Pool gibt es drinnen Whirlpool & Sauna.',
        image: 'assets/hotels/sheraton.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Four+Points+by+Sheraton+Danang+118+Vo+Nguyen+Giap',
        photoUrl: 'https://www.google.com/search?q=Four+Points+by+Sheraton+Danang+Rooftop+Pool',
        value: 'Four Points by Sheraton (36 Etagen, höchstes Strandhotel)'
      }
    ]
  },
  kl: {
    styleKey: 'klHotels',
    tabLabel: '🇲🇾 Kuala Lumpur',
    tip: '<strong>🔥 KL-Tipp (Hochhaus-Paradies &amp; Streetfood):</strong> In Kuala Lumpur herrschen <strong>28–32&nbsp;°C</strong> – perfekt zum Nachmittags-Chillen am Rooftop-Pool hoch über den Wolkenkratzern! Abends ist das beste Streetfood (z.&nbsp;B. Jalan Alor) direkt um die Ecke.',
    hotels: [
      {
        id: 'sleeping_lion',
        name: 'Sleeping Lion Suites',
        stars: '4★',
        rating: '4,2 / 5',
        badge: '💚 Preis-Leistungs-Knaller',
        floors: '37+ Etagen',
        pool: 'Infinity-Pool im 37. Stock',
        price: 'ca. 45–80 € / Nacht',
        stayEstimate: '≈ 315 – 560 € für 7 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Bukit Bintang (nah an Jalan Alor Streetfood)',
        address: '5 Jalan Walter Granier, Bukit Bintang, 55100 KL',
        nearby: '5 Min. zu Fuß zur Streetfood-Meile Jalan Alor & Pavilion Mall',
        desc: 'Modernes Hochhaus mitten in Bukit Bintang mit riesigem Skyline-Pool auf der 37. Etage – nur wenige Gehminuten zur berühmten Streetfood-Meile Jalan Alor.',
        janNote: 'Ganzjährig warm am Rooftop-Pool – ideal zum Nachmittags-Chillen nach dem Sightseeing!',
        image: 'assets/hotels/sleeping_lion.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sleeping+Lion+Suites+5+Jalan+Walter+Granier+Kuala+Lumpur',
        photoUrl: 'https://www.google.com/search?q=Sleeping+Lion+Suites+Kuala+Lumpur+Infinity+Pool',
        value: 'Sleeping Lion Suites KL (37. Stock Pool, Budget-Hit)'
      },
      {
        id: 'capri_kl',
        name: 'Capri by Fraser, Bukit Bintang',
        stars: '4★+',
        rating: '4,4 / 5',
        badge: '🏙️ 41. Stock Skyline-Pool',
        floors: '41+ Etagen',
        pool: 'Salzwasser-Infinity-Pool (41. Stock)',
        price: 'ca. 80–120 € / Nacht',
        stayEstimate: '≈ 560 – 840 € für 7 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Bukit Bintang (Zentrum)',
        address: '160 Jalan Imbi, Bukit Bintang, 55100 KL',
        nearby: 'Mitten in Bukit Bintang · 5–8 Min. zu Fuß zu Malls, MRT & Streetfood',
        desc: 'Elegantes Hochhaus mit schön geräumigen Zimmern/Studios, sehr gutem Frühstücksbuffet und weitem Skyline-Blick vom 41. Stock.',
        janNote: 'Super bequem für eine ganze Woche in KL – viel Komfort & zentral gelegen.',
        image: 'assets/hotels/capri_kl.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Capri+by+Fraser+Bukit+Bintang+160+Jalan+Imbi+Kuala+Lumpur',
        photoUrl: 'https://www.google.com/search?q=Capri+by+Fraser+Bukit+Bintang+Rooftop+Pool',
        value: 'Capri by Fraser KL (41. Stock Pool, Bukit Bintang)'
      },
      {
        id: 'face_suites',
        name: 'The Face Suites / Platinum (KLCC)',
        stars: '5★',
        rating: '4,4 / 5',
        badge: '🌟 51. Stock Petronas-Blick!',
        floors: '51 Etagen',
        pool: '38m Infinity-Pool (51. Stock, Petronas-Blick!)',
        price: 'ca. 60–100 € / Nacht',
        stayEstimate: '≈ 420 – 700 € für 7 Nächte (2 Pers.)',
        meals: 'Frühstück optional / Cafés nebenan',
        location: 'KLCC (nah an den Petronas Towers)',
        address: '1020 Jalan Sultan Ismail, KLCC, 50250 KL',
        nearby: 'ca. 10 Min. zu Fuß / 5 Min. Grab zu den Petronas Towers & KLCC Park',
        desc: 'Einer der berühmtesten Wolkenkratzer-Pools der Welt im 51. Stock – beim Schwimmen schaut man direkt auf die Petronas Towers & den KL Tower.',
        janNote: 'Bei der Buchung auf „mit Frühstück“ achten (oder ganz entspannt nebenan frühstücken).',
        image: 'assets/hotels/face_suites.webp',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Face+Suites+1020+Jalan+Sultan+Ismail+Kuala+Lumpur',
        photoUrl: 'https://www.google.com/search?q=The+Face+Suites+Kuala+Lumpur+51+Floor+Pool',
        value: 'The Face Suites KL (51. Stock, Petronas-Blick)'
      }
    ]
  },
  singapur: {
    styleKey: 'singapurHotels',
    tabLabel: '🇸🇬 Singapur',
    tip: '<strong>🍜 Singapur-Tipp (Pool + Hawker-Streetfood):</strong> Hotels kosten in Singapur etwas mehr, dafür gibt es direkt vor der Tür berühmte <strong>Hawker Center</strong> mit super Streetfood für nur 4–8&nbsp;€ pro Portion – perfekt passend zu eurem Wunsch!',
    hotels: [
      {
        id: 'mercure_bugis',
        name: 'Mercure Singapore Bugis',
        stars: '4★',
        rating: '4,2 / 5',
        badge: '⭐ Preis-Leistungs-Tipp + Hawker-Food',
        floors: 'Hochhaus / Sky Deck',
        pool: 'Rooftop-Infinity-Pool (7. Stock)',
        price: 'ca. 150–210 € / Nacht',
        stayEstimate: '≈ 600 – 1.050 € für 4–5 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Bugis (3 U-Bahn-Stationen & Albert Hawker)',
        address: '122 Middle Road, Bugis, Singapur 188973',
        nearby: '3–5 Min. zu 3 U-Bahn-Linien & direkt beim Albert Centre Hawker-Streetfood',
        desc: 'Schickes 4★-Hotel im lebendigen Bugis-Viertel, nur 3–5 Gehminuten zu 3 U-Bahn-Linien und direkt beim bekannten Albert Centre Hawker Streetfood.',
        janNote: 'Perfekt für euren Mix: morgens per U-Bahn los, nachmittags an den Dachpool, abends Streetfood!',
        image: 'assets/hotels/mercure_bugis.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mercure+Singapore+Bugis+122+Middle+Road+Singapore',
        photoUrl: 'https://www.google.com/search?q=Mercure+Singapore+Bugis+Rooftop+Pool',
        value: 'Mercure Singapore Bugis (Rooftop-Pool, Hawker-Nähe)'
      },
      {
        id: 'ibis_albert',
        name: 'ibis Styles Singapore Albert',
        stars: '3★+',
        rating: '4,0 / 5',
        badge: '💚 Budget-Retter für Singapur',
        floors: 'Stadthotel (Pool 4. Stock)',
        pool: 'Außenpool (4. Stock)',
        price: 'ca. 110–160 € / Nacht',
        stayEstimate: '≈ 440 – 800 € für 4–5 Nächte (2 Pers.)',
        meals: 'Frühstück buchbar',
        location: 'Rochor MRT / Bugis & Little India',
        address: '175 Albert Street, Bugis/Rochor, Singapur 189970',
        nearby: '2 Min. zur Rochor MRT · Bugis Street & Little India direkt vor der Tür',
        desc: 'Freundliches Mittelklasse-Hotel direkt an der U-Bahn Rochor – hält Singapur super im Budget-Rahmen mit tollem Streetfood direkt vor der Tür.',
        janNote: 'Zimmer sind Singapur-typisch kompakt, dafür unschlagbarer Preis inkl. Pool & Lage!',
        image: 'assets/hotels/ibis_albert.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ibis+Styles+Singapore+Albert+175+Albert+Street+Singapore',
        photoUrl: 'https://www.google.com/search?q=ibis+Styles+Singapore+Albert+Rooftop+Pool',
        value: 'ibis Styles Albert SG (Budget-Retter, Dachpool)'
      },
      {
        id: 'jen_orchard',
        name: 'JEN Singapore Orchardgateway (Shangri-La)',
        stars: '4★+',
        rating: '4,4 / 5',
        badge: '🏙️ 47m Traum-Skyline-Pool!',
        floors: '20 Etagen (Orchard Road)',
        pool: '47m Rooftop-Infinity-Pool (19. Stock)',
        price: 'ca. 200–260 € / Nacht',
        stayEstimate: '≈ 800 – 1.300 € für 4–5 Nächte (2 Pers.)',
        meals: 'Top-Frühstücksbuffet buchbar',
        location: 'Orchard Road (direkter U-Bahn-Zugang)',
        address: '277 Orchard Road, Somerset, Singapur 238858',
        nearby: 'Direkter Indoor-Zugang zur Somerset MRT · 1 Stopp zum Newton Hawker Center',
        desc: 'Modernes Shangri-La-Hotel auf der 20. Etage mit einem spektakulären 47-Meter-Infinity-Pool über ganz Singapur und direktem Zugang zur U-Bahn Somerset.',
        janNote: 'Etwas teurer, aber für 4–5 Nächte ein echtes Urlaubs-Highlight zum Nachmittags-Chillen!',
        image: 'assets/hotels/jen_orchard.jpg',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=JEN+Singapore+Orchardgateway+277+Orchard+Road+Singapore',
        photoUrl: 'https://www.google.com/search?q=JEN+Singapore+Orchardgateway+Rooftop+Pool',
        value: 'JEN Orchardgateway SG (47m Skyline-Pool, Shangri-La)'
      }
    ]
  }
};
const DANANG_HOTELS = CITY_HOTELS.danang.hotels;

const CITIES = {
  DAD: { code: 'DAD', name: 'Da Nang', x: 445, y: 128, isBase: true, sub: 'Bei Jurek' },
  SGN: { code: 'SGN', name: 'Saigon', x: 392, y: 245, isBase: false, sub: 'Start/Ziel' },
  PEN: { code: 'PEN', name: 'Penang', x: 215, y: 382, isBase: false, sub: 'Malaysia (Insel)' },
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
  'SIN-KUL-TRAIN': { duration: '~5h Zug', mapDuration: '🚆 ~5h', airlines: '5-Min.-Grenzshuttle + ETS-Schnellzug', price: '18–25 €', isTrain: true },
  'KUL-PEN': { duration: '1h / 🚆 4h', airlines: 'AirAsia / Malaysia (oder ETS-Zug 4h)', price: '15–60 €' },
  'PEN-SIN': { duration: '1h 25m', airlines: 'Scoot / AirAsia', price: '45–90 €' }
};

const VARIANTS = [
  {
    id: 'v0',
    rank: 1,
    shortLabel: 'Start 9N Vietnam + 1 Wo. KL (mit Jurek!) → dann frei',
    flightsShort: '5 Flüge',
    badge: '🌟 Jureks Vorschlag · Platz 1',
    badgeClass: 'badge-gold',
    title: 'Jureks Idee: 9 Nächte Vietnam zum Start + 1 Woche KL zusammen – danach seid ihr frei!',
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
    pitch: 'Passt direkt zu eurem Wunsch (erste Woche bis 10 Tage in Vietnam): Erst 1 Nacht Saigon + 8 Nächte entspannt bei Jurek in Da Nang ankommen, dann fliegt Jurek eine volle Woche mit euch nach Kuala Lumpur. Danach fliegt Jurek wieder heim – und ihr habt fast 2 Wochen komplett freie Hand für Brunei, Singapur (oder eine Insel)!',
    costTotal: 'ca. 3.300 – 4.300 € (für 2 Pers.)',
    costDetail: 'Asienflüge ca. 330–530 € p.P. + ca. 2.350–3.200 € für schöne Hochhaus-Hotels mit Frühstück & leckeres Streetfood (KL/Da Nang nachmittags perfekt am Pool!).',
    jurekOption: 'Genau 2 gemeinsame Wochen: erst 8 Tage Da Nang, dann 7 Tage zusammen in Kuala Lumpur – danach fliegt Jurek am 2.2. entspannt nach Da Nang zurück (noch vor Tết!).',
    pros: [
      'Genau 9 Nächte Vietnam zum Start (17.–26. Jan), danach 1 volle Woche KL mit Jurek',
      'Kuala Lumpur ist ideal zum gemeinsamen Entdecken & preislich top',
      'Danach 13 Tage maximale Freiheit für euch (z. B. Brunei + Singapur – Singapur ist zu zweit kinderleicht!)'
    ],
    cons: [
      'Für Brunei/Singapur am Ende seid ihr zu zweit unterwegs (aber Singapur & Brunei sind extrem sicher & einfach zu bereisen)'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, duschen & ausschlafen — oder bei Mittags-Landung direkt weiter nach Da Nang (+1 Nacht am Meer, siehe Info-Box oben!).' },
      { dates: '18. – 26. Jan', nights: 8, city: 'Da Nang & Hoi An (mit Jurek)', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Gute Woche ganz ruhig ankommen bei Jurek: Strand, Hoi An & Ausflüge – noch vor Tết!' },
      { dates: '26. Jan – 2. Feb', nights: 7, city: 'Kuala Lumpur (1 Woche mit Jurek!)', shortCity: 'KL (mit Jurek)', code: 'KUL', colorKey: 'kl', vibe: 'Gemeinsam 1 Woche KL genießen, essen & anschauen – danach fliegt Jurek am 2.2. zurück nach Da Nang.' },
      { dates: '2. – 6. Feb', nights: 4, city: 'Eure Wahl: z. B. Brunei (oder Penang)', shortCity: 'Brunei / frei', code: 'BWN', colorKey: 'brunei', vibe: 'Ab hier seid ihr komplett frei! Z. B. 3–4 Nächte ins ruhige Brunei oder auf eine Insel in Malaysia.' },
      { dates: '6. – 13. Feb', nights: 7, city: 'Singapur (zu zweit genießen)', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Moderne Traumstadt, überall Englisch & kinderleichte U-Bahn (alternativ 5N Singapur + 2N flexibel).' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Entspannter Puffer vor dem Rückflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v_budget',
    rank: 2,
    shortLabel: '💚 Unter 3.000 €: 10N Vietnam → 1 Wo. KL (mit Jurek) → Penang → Singapur kompakt',
    flightsShort: '4 Flüge + Zug',
    badge: '💚 Platz 2 · Budget-Sieger unter 3.000 €',
    badgeClass: 'badge-teal',
    title: 'Unter 3.000 €: 10 Nächte Vietnam zum Start + 1 Woche KL mit Jurek + Penang & Singapur kompakt!',
    tags: ['top', 'relaxed'],
    flightsCount: '4 Direktflüge + Zug/Kurzhop',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 9N', code: 'DAD', isBase: true },
      { label: 'KL 7N (mit Jurek)', code: 'KUL' },
      { label: 'Penang / Insel 6N', code: 'PEN' },
      { label: 'Singapur 4N', code: 'SIN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-KUL', 'KUL-PEN', 'PEN-SIN', 'SIN-SGN'],
    pitch: 'Verbindet alle drei Wünsche auf einmal: genau 10 Nächte Vietnam zum Start (17.–27. Jan), schöne Hotels mit Frühstück und realistisch unter 3.000 € für euch beide! Nach der gemeinsamen Woche in KL fahrt ihr günstig per Schnellzug (oder 1h-Flug) nach Penang/Langkawi und erlebt danach 4 knackige Tage alle Singapur-Highlights.',
    costTotal: 'ca. 2.550 – 2.950 € (für 2 Pers.)',
    costDetail: '4 günstige Flüge + Zug KL→Penang ca. 230–370 € p.P. + ca. 2.050–2.300 € für schöne Hotels (nur Frühstück + günstiges Streetfood & Hawker Centers).',
    jurekOption: 'Perfekt eingeteilt: Erst 9 Nächte bei Jurek in Da Nang + 7 Nächte zusammen in Kuala Lumpur – am 3.2. fliegt Jurek entspannt vor Tết heim, und ihr genießt Penang & Singapur zu zweit.',
    pros: [
      'Genau 10 Nächte Vietnam zum Start (17.–27. Jan) & danach 1 volle Woche KL mit Jurek',
      'Bleibt realistisch unter 3.000 € für 2 Personen (inkl. schöne Hotels mit Frühstück!)',
      'Penang / Langkawi ist über Neujahr super bezahlbar und entspannt per Schnellzug (4 Std.) ab KL erreichbar'
    ],
    cons: [
      'Brunei fällt für das Budget-Ziel weg; Singapur ist kompakt (4 Nächte reichen aber super für alle Highlights und sparen ~700–900 €!)'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, duschen & ausschlafen — oder bei Mittags-Landung direkt weiter nach Da Nang (+1 Nacht am Meer, siehe Info-Box oben!).' },
      { dates: '18. – 27. Jan', nights: 9, city: 'Da Nang & Hoi An (Hotel mit Frühstück)', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Mit Saigon zusammen genau 10 Nächte Vietnam zum Start – schönes Strandhotel mit Frühstück bei Jurek!' },
      { dates: '27. Jan – 3. Feb', nights: 7, city: 'Kuala Lumpur (1 Woche mit Jurek!)', shortCity: 'KL (mit Jurek)', code: 'KUL', colorKey: 'kl', vibe: 'Top 4★ Hotel mit Frühstück & Pool zum kleinen Preis – gemeinsam 1 Woche KL genießen, dann fliegt Jurek am 3.2. vor Tết heim.' },
      { dates: '3. – 9. Feb', nights: 6, city: 'Penang oder Strandinsel Langkawi', shortCity: 'Penang/Insel', code: 'PEN', colorKey: 'bonus', tetLabel: '🏮 Neujahr (CNY)', vibe: 'Bequem per modernem ETS-Zug (4 Std.) oder Kurzhop ab KL: koloniales George Town, Streetfood & günstige Top-Hotels über Neujahr!' },
      { dates: '9. – 13. Feb', nights: 4, city: 'Singapur kompakt (alle Highlights)', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', vibe: '4 knackige Nächte für Marina Bay, Gardens by the Bay & Chinatown – spart ~800 € gegenüber 7 Nächten!' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Entspannter Puffer vor dem Rückflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v1',
    rank: 3,
    shortLabel: '🚆 Zug-Kombi: 10N Vietnam → Singapur → Zug nach KL → Brunei',
    flightsShort: '4 Flüge + Zug',
    badge: '🚆 Platz 3 · Mit Zug Singapur → KL + Brunei',
    badgeClass: 'badge-teal',
    title: '10 Nächte Vietnam → Singapur → mit dem Zug rüber nach KL → und dann Brunei!',
    tags: ['top', 'all4', 'brunei', 'relaxed'],
    flightsCount: 'Nur 4 Direktflüge + 1 Zugfahrt',
    routeChips: [
      { label: 'Saigon 1N', code: 'SGN' },
      { label: 'Da Nang 9N', code: 'DAD', isBase: true },
      { label: 'Singapur 5N', code: 'SIN' },
      { label: 'KL 8N per Zug', code: 'KUL' },
      { label: 'Brunei 4N', code: 'BWN' },
      { label: 'Saigon 2N', code: 'SGN' }
    ],
    mapLegs: ['SGN-DAD', 'DAD-SIN', 'SIN-KUL-TRAIN', 'KUL-BWN', 'BWN-SGN'],
    pitch: 'Trifft exakt eure goldene Mitte zwischen Sparen (<3.000 €) und Mittelklasse (3.000–4.500 €) mit nur 4 Flügen: Erst 10 Nächte in Vietnam starten (17.–27. Jan), dann noch VOR Neujahr nach Singapur! Weiter per Zug nach KL (~18–25 € p.P.) und direkt ins ruhige Brunei – überall morgens gucken, nachmittags an den Hotelpool & abends Streetfood!',
    costTotal: 'ca. 3.050 – 3.850 € (für 2 Pers.)',
    costDetail: 'Nur 4 Flüge + Zug (~20 € p.P.) ca. 320–500 € p.P. + ca. 2.200–2.850 € für schöne Hotels mit Frühstück & Streetfood/Hawker (Singapur vor Neujahr günstiger!).',
    jurekOption: 'Erst 9 Nächte zusammen in Da Nang, und danach kann Jurek einfach für eure Woche in Kuala Lumpur dazustoßen (oder ihr genießt Singapur, KL & Brunei ganz entspannt zu zweit).',
    pros: [
      'Genau 10 Nächte Vietnam zum Start (17.–27. Jan) & alle 4 Wunschziele mit nur 4 Flügen!',
      'Singapur noch vor Chinesisch Neujahr (günstigere Hotels!), dann entspannt mit modernem ETS-Zug + 5-Min.-Grenzshuttle nach KL',
      'Günstiger Direktflug KL → Brunei (~55–100 €) und Royal Brunei Direktflug Brunei → Saigon'
    ],
    cons: [
      'Zug Singapur → KL besteht aus 5-Min.-Grenzshuttle nach Johor Bahru (ab Feb 2027 evtl. schon der neue RTS Link!) + direktem ETS-Schnellzug (gesamt ca. 4,5–5 Std., früh buchen)',
      'Royal Brunei Direktflug Brunei → Saigon fliegt nicht jeden Tag – Flugtag vorab kurz abstimmen'
    ],
    schedule: [
      { dates: '17. – 18. Jan', nights: 1, city: 'Saigon (Kurzstopp)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Ankommen, duschen & ausschlafen — oder bei Mittags-Landung direkt weiter nach Da Nang (+1 Nacht am Meer, siehe Info-Box oben!).' },
      { dates: '18. – 27. Jan', nights: 9, city: 'Da Nang & Hoi An (bei Jurek)', shortCity: 'Da Nang', code: 'DAD', colorKey: 'danang', vibe: 'Zusammen mit Saigon genau 10 Nächte Vietnam zum Start: Strand, Hoi An Lampions & Ausflüge – noch vor Tết!' },
      { dates: '27. Jan – 1. Feb', nights: 5, city: 'Singapur (noch vor Neujahr!)', shortCity: 'Singapur', code: 'SIN', colorKey: 'singapur', vibe: 'Direktflug ab Da Nang (2h 50m): Marina Bay, Gardens by the Bay & Streetfood – vor den teuren CNY-Tagen!' },
      { dates: '1. – 9. Feb', nights: 8, city: 'Kuala Lumpur (🚆 mit dem Zug ab Singapur!)', shortCity: 'KL (🚆 Zug)', code: 'KUL', colorKey: 'kl', tetLabel: '🏮 Neujahr (CNY)', vibe: '5-Min.-Grenzshuttle + moderner ETS-Schnellzug direkt ins Zentrum (~20 € p.P.)! 1 Woche mit Jurek + Ausflug Malakka & Neujahrs-Lichter.' },
      { dates: '9. – 13. Feb', nights: 4, city: 'Brunei (ruhiges Finale)', shortCity: 'Brunei', code: 'BWN', colorKey: 'brunei', vibe: 'Günstiger Direktflug ab KL (2h 20m): goldene Moscheen, Wasserdorf Kampong Ayer & entspannte Mangroven-Tour.' },
      { dates: '13. – 15. Feb', nights: 2, city: 'Saigon (Puffer)', shortCity: 'Saigon', code: 'SGN', colorKey: 'saigon', vibe: 'Royal Brunei Direktflug ab Brunei (2h 05m) – sicherer Puffer vor dem Rückflug nach Deutschland am 15.2.' }
    ]
  },
  {
    id: 'v2',
    rank: 4,
    shortLabel: 'Ab SGN: Singapur → Brunei → KL → Da Nang',
    flightsShort: '5 Flüge',
    badge: '4️⃣ Platz 4 · Sofort gemeinsam starten',
    badgeClass: 'badge-neutral',
    title: 'Jurek holt euch in Saigon ab → Erst Rundreise, Finale in Da Nang',
    tags: ['all4', 'brunei'],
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
    rank: 5,
    shortLabel: 'Ohne Brunei: Da Nang → KL → Singapur',
    flightsShort: '4 Flüge',
    badge: '5️⃣ Platz 5 · Komfort-Trio (ohne Brunei)',
    badgeClass: 'badge-neutral',
    title: 'Entspannt & nur 4 Flüge: Da Nang + Kuala Lumpur + Singapur',
    tags: ['relaxed'],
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
    rank: 6,
    shortLabel: 'Brunei zuerst → Singapur → KL → Da Nang',
    flightsShort: '5 Flüge',
    badge: '6️⃣ Platz 6 · Direktflug-Geheimtipp',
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
    rank: 7,
    shortLabel: 'Fast 3 Wochen Da Nang + 1 Woche Singapur',
    flightsShort: '3 Flüge',
    badge: '7️⃣ Platz 7 · Maximal entspannt',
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
    rank: 8,
    shortLabel: 'Alle 4 Ziele + Insel Penang / Langkawi',
    flightsShort: '6 Strecken',
    badge: '8️⃣ Platz 8 · Entdecker-Tour',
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
    rank: 9,
    shortLabel: 'Da Nang (Koffer) → Leicht-Trip → Da Nang',
    flightsShort: '5 Flüge (leicht)',
    badge: '9️⃣ Platz 9 · Da Nang als Basis (Handgepäck-Trick)',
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
  { route: 'Singapur ↔ Kuala Lumpur (🚆 Zug)', time: '~4,5–5 Std.', airlines: '5-Min.-Shuttle + ETS-Zug', price: '18–25 €' },
  { route: 'Kuala Lumpur ↔ Singapur (Flug)', time: '1h 05m', airlines: 'AirAsia, Scoot (od. Bus)', price: '35–75 €' },
  { route: 'Kuala Lumpur ↔ Penang', time: '1h (Zug 4h)', airlines: 'AirAsia, ETS-Schnellzug', price: '15–60 €' },
  { route: 'Penang ↔ Singapur', time: '1h 25m', airlines: 'Scoot, AirAsia', price: '45–90 €' },
  { route: 'Kuala Lumpur ↔ Brunei', time: '2h 20m', airlines: 'AirAsia, Royal Brunei', price: '55–110 €' },
  { route: 'Singapur ↔ Brunei', time: '2h 10m', airlines: 'Royal Brunei, Singapore Air', price: '90–160 €' },
  { route: 'Saigon ↔ Brunei', time: '2h 05m', airlines: 'Royal Brunei (direkt)', price: '110–180 €' },
  { route: 'Singapur ↔ Saigon', time: '2h 05m', airlines: 'Vietnam Airlines, Scoot, SQ', price: '70–135 €' }
];

const CITY_COSTS = [
  { city: '🇻🇳 Da Nang & Hoi An', note: 'Gutes Strandhotel + tolles Essen', price: '80–130 € / Tag' },
  { city: '🇲🇾 Kuala Lumpur', note: 'Top 4★/5★ Hotels sehr bezahlbar', price: '100–160 € / Tag' },
  { city: '🇲🇾 Penang / Langkawi', note: 'Günstige Top-Hotels + bestes Streetfood', price: '70–115 € / Tag' },
  { city: '🇧🇳 Brunei', note: 'Ruhiges Hotel + Ausflüge (2–3N)', price: '120–170 € / Tag' },
  { city: '🇸🇬 Singapur', note: 'Deutlich teurer bei Hotels, Essen günstig im Hawker', price: '220–320 € / Tag' },
  { city: '🇻🇳 Saigon (Kurzstopp)', note: '1–2 Nächte nahe Zentrum/Flughafen', price: '90–140 € / Tag' }
];

const TOTAL_NIGHTS = 29;
const STYLE_KEYS = [
  'arrivalTransfer',
  'bruneiVsIsland',
  'sinKulTransport',
  'singaporeDays',
  'hotelPriority',
  'danangTrips',
  'danangHotels',
  'klHotels',
  'singapurHotels',
  'danangStay',
  'hotelMeals',
  'accommodation',
  'food',
  'pace',
  'packing',
  'jurek',
  'budget'
];

// Application State (all preferences start empty so nothing is forced!)
const defaultState = {
  wishes: {},
  votes: {},
  style: {
    arrivalTransfer: '',
    bruneiVsIsland: '',
    sinKulTransport: '',
    singaporeDays: '',
    hotelPriority: [],
    danangTrips: [],
    danangHotels: [],
    klHotels: [],
    singapurHotels: [],
    danangStay: '',
    hotelMeals: '',
    accommodation: [],
    food: [],
    pace: '',
    packing: '',
    jurek: '',
    budget: ''
  },
  comment: '',
  confirmedAt: '',
  resetEpochSeen: 0,
  activeFilter: 'top',
  activeMapVariant: 'v0',
  activeHotelCity: 'danang'
};

function createEmptyStyle() {
  return {
    ...defaultState.style,
    hotelPriority: [],
    danangTrips: [],
    danangHotels: [],
    klHotels: [],
    singapurHotels: [],
    accommodation: [],
    food: []
  };
}

let state = loadState();
let lastTrackedComment = state.comment || '';
let commentDebounceTimer = null;
let syncStatusLabel = '☁️ Automatisch gespeichert';

function detectDevice() {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') return 'Unknown';
  const ua = navigator.userAgent || '';
  let kind = 'Desktop';
  if (/iPhone/i.test(ua)) kind = 'iPhone';
  else if (/iPad/i.test(ua)) kind = 'iPad';
  else if (/Android/i.test(ua)) kind = 'Android';
  return `${kind} (${window.innerWidth}×${window.innerHeight})`;
}

function loadState() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      return {
        ...defaultState,
        ...parsed,
        style: { ...createEmptyStyle(), ...(parsed.style || {}) }
      };
    }
    return {
      ...defaultState,
      style: createEmptyStyle()
    };
  } catch (e) {
    return {
      ...defaultState,
      style: createEmptyStyle()
    };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage quota issues
  }
}

function setSyncStatus(label) {
  syncStatusLabel = label;
  const stickyCount = document.getElementById('sticky-count-text');
  if (stickyCount) {
    const totalPicks = countTotalPicks();
    stickyCount.textContent = totalPicks > 0
      ? `${label} · ${totalPicks} Angaben`
      : `${label} · alles freiwillig`;
  }
}

async function trackEvent(type, payload = {}) {
  if (IS_PREVIEW || IS_BOT || typeof fetch !== 'function') return;
  try {
    const body = {
      type,
      person: PERSON_KEY,
      ts: new Date().toISOString(),
      sessionId: SESSION_ID,
      device: detectDevice(),
      ...payload
    };
    await fetch(`${TRACKER_DB_URL}/events.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true
    });
  } catch (e) {
    // Best-effort tracking; never block Mutti's UI
  }
}

async function patchCloud(subpath, payload) {
  if (IS_PREVIEW || IS_BOT || typeof fetch !== 'function') return;
  setSyncStatus('Speichere…');
  try {
    const path = subpath ? `/current/${subpath}.json` : '/current.json';
    const meta = {
      lastSessionId: SESSION_ID,
      lastDevice: detectDevice(),
      updatedAt: new Date().toISOString()
    };
    const requests = [
      fetch(`${TRACKER_DB_URL}${path}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subpath ? payload : { ...payload, ...meta }),
        keepalive: true
      })
    ];
    if (subpath) {
      requests.push(
        fetch(`${TRACKER_DB_URL}/current.json`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(meta),
          keepalive: true
        })
      );
    }
    const results = await Promise.all(requests);
    if (results.every((r) => r.ok)) {
      setSyncStatus('✓ Live gespeichert');
      clearTimeout(window.__syncDoneTimer);
      window.__syncDoneTimer = setTimeout(() => setSyncStatus('☁️ Automatisch gespeichert'), 2000);
    } else {
      setSyncStatus('💾 Lokal gespeichert');
    }
  } catch (e) {
    setSyncStatus('💾 Lokal gespeichert');
  }
}

async function replaceCloudOnReset() {
  if (IS_PREVIEW || IS_BOT || typeof fetch !== 'function') return;
  setSyncStatus('Speichere…');
  try {
    const snapshot = {
      wishes: {},
      votes: {},
      style: createEmptyStyle(),
      comment: '',
      confirmedAt: '',
      activeMapVariant: state.activeMapVariant || 'v0',
      lastSessionId: SESSION_ID,
      lastDevice: detectDevice(),
      updatedAt: new Date().toISOString()
    };
    const res = await fetch(`${TRACKER_DB_URL}/current.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snapshot),
      keepalive: true
    });
    if (res.ok) {
      setSyncStatus('✓ Zurückgesetzt');
      clearTimeout(window.__syncDoneTimer);
      window.__syncDoneTimer = setTimeout(() => setSyncStatus('☁️ Automatisch gespeichert'), 2000);
    }
  } catch (e) {
    setSyncStatus('💾 Lokal gespeichert');
  }
}

async function hydrateFromCloudAndTrackOpen() {
  if (IS_PREVIEW || IS_BOT) return;
  try {
    const [metaRes, curRes] = await Promise.all([
      fetch(`${TRACKER_DB_URL}/meta.json`),
      fetch(`${TRACKER_DB_URL}/current.json`)
    ]);
    const meta = metaRes.ok ? await metaRes.json() : null;
    const cloudCurrent = curRes.ok ? await curRes.json() : null;

    if (meta && typeof meta.resetEpoch === 'number' && meta.resetEpoch > (state.resetEpochSeen || 0)) {
      state = {
        ...defaultState,
        wishes: {},
        votes: {},
        style: createEmptyStyle(),
        resetEpochSeen: meta.resetEpoch
      };
      lastTrackedComment = '';
      saveState();
    } else if (cloudCurrent && typeof cloudCurrent === 'object') {
      const hasCloudData =
        Object.keys(cloudCurrent.votes || {}).length > 0 ||
        Object.keys(cloudCurrent.wishes || {}).length > 0 ||
        Boolean(cloudCurrent.comment) ||
        Boolean(cloudCurrent.confirmedAt) ||
        Object.values(cloudCurrent.style || {}).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));

      if (hasCloudData) {
        state = {
          ...state,
          wishes: cloudCurrent.wishes || {},
          votes: cloudCurrent.votes || {},
          style: { ...createEmptyStyle(), ...(cloudCurrent.style || {}) },
          comment: cloudCurrent.comment || '',
          confirmedAt: cloudCurrent.confirmedAt || '',
          activeMapVariant: cloudCurrent.activeMapVariant || state.activeMapVariant
        };
        lastTrackedComment = state.comment;
        saveState();
      }
    }

    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === state.activeFilter);
    });
    renderTimelineOverview();
    renderDestinations();
    renderDanangHotels();
    renderMap(state.activeMapVariant || 'v0');
    renderVariants();
    renderPreferencesAndSummary();

    await trackEvent('page_open', {
      url: window.location.pathname,
      referrer: document.referrer || ''
    });
    // Patch only session/device metadata without touching existing answers
    await patchCloud('', {
      lastOpenedAt: new Date().toISOString()
    });
  } catch (e) {
    // Fail silently if offline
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
          <span class="overview-tap-hint">Antippen →</span>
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

function updateHotelTabBadges() {
  document.querySelectorAll('.hotel-city-tab').forEach((tab) => {
    const cKey = tab.dataset.hotelCity;
    const cfg = CITY_HOTELS[cKey];
    if (!cfg) return;
    const active = cKey === (CITY_HOTELS[state.activeHotelCity] ? state.activeHotelCity : 'danang');
    const pickedCount = Array.isArray(state.style[cfg.styleKey]) ? state.style[cfg.styleKey].length : 0;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
    tab.textContent = pickedCount > 0
      ? `${cfg.tabLabel} (${cfg.hotels.length} · ❤️${pickedCount})`
      : `${cfg.tabLabel} (${cfg.hotels.length})`;
  });
}

// Render Curated High-Rise Hotels (Da Nang, Kuala Lumpur & Singapur tabs)
function renderDanangHotels() {
  const cityKey = CITY_HOTELS[state.activeHotelCity] ? state.activeHotelCity : 'danang';
  const cfg = CITY_HOTELS[cityKey];
  updateHotelTabBadges();

  const tipEl = document.getElementById('hotel-city-tip');
  if (tipEl) {
    tipEl.innerHTML = cfg.tip;
  }

  const grid = document.getElementById('danang-hotels-grid');
  if (!grid) return;
  grid.dataset.styleKey = cfg.styleKey;
  grid.dataset.multi = 'true';

  const pickedList = Array.isArray(state.style[cfg.styleKey]) ? state.style[cfg.styleKey] : [];
  const noteHeading = cityKey === 'danang' ? '❄️ Januar-Hinweis:' : '💡 Hinweis:';

  grid.innerHTML = cfg.hotels.map((h) => {
    const picked = pickedList.includes(h.value);
    return `
      <article class="hotel-card ${picked ? 'hotel-card-picked' : ''}">
        <div class="hotel-photo-wrap">
          <img src="${h.image}" alt="${h.name} – ${h.pool}" class="hotel-photo" decoding="async" />
          <span class="hotel-photo-badge">${h.stars}</span>
          <span class="hotel-photo-rating">⭐ ${h.rating}</span>
        </div>
        <div class="hotel-card-body">
          <div class="hotel-card-top">
            <span class="priority-badge badge-teal">${h.badge}</span>
          </div>
          <h3>${h.name}</h3>
          <div class="hotel-address-box">
            <div>📍 <strong>Wo:</strong> ${h.address}</div>
            <div>🚶 ${h.nearby}</div>
          </div>
          <div class="hotel-price-box">
            <div>💶 ${h.price} · ${h.meals}</div>
            <strong>${h.stayEstimate}</strong>
          </div>
          <div class="hotel-specs">
            <span class="hotel-spec-chip">🏢 ${h.floors}</span>
            <span class="hotel-spec-chip">🏊 ${h.pool}</span>
          </div>
          <p class="hotel-desc">${h.desc}</p>
          <div class="hotel-jan-note"><strong>${noteHeading}</strong> ${h.janNote}</div>
          <div class="hotel-actions">
            <button type="button" class="style-pill hotel-pick-btn ${picked ? 'active' : ''}" data-value="${h.value}" aria-pressed="${picked ? 'true' : 'false'}">
              ${picked ? '❤️ Als Favorit gemerkt' : '🤍 Gefällt mir!'}
            </button>
            <div class="hotel-secondary-links">
              <a href="${h.mapsUrl}" target="_blank" rel="noopener" class="btn-utility hotel-map-link" data-hotel-id="${h.id}" data-hotel-name="${h.name}">
                📍 Karte ↗
              </a>
              <a href="${h.photoUrl}" target="_blank" rel="noopener" class="btn-utility hotel-photo-link" data-hotel-id="${h.id}" data-hotel-name="${h.name}">
                📷 Mehr Fotos ↗
              </a>
            </div>
          </div>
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
    const [fromCode, toCode] = leg.split('-');
    const info = FLIGHT_LEGS[leg];
    const prefix = info && info.isTrain ? '🚆 ' : '';
    return `<span class="map-leg-chip">${prefix}${fromCode} → ${toCode}${info ? ' (' + info.duration + ')' : ''}</span>`;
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
    const isTrain = Boolean(info && info.isTrain);

    arcsHtml += `
      <path d="M ${c1.x} ${c1.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${c2.x} ${c2.y}"
            fill="none"
            stroke="${isTrain ? '#0F5C5C' : '#E06D53'}"
            stroke-width="${isTrain ? '3.2' : '3'}"
            ${isTrain ? '' : 'stroke-dasharray="7 5"'}
            stroke-linecap="round"
            marker-end="url(#${isTrain ? 'arrowHeadTrain' : 'arrowHead'})" />
    `;
    if (info) {
      if (isTrain) {
        arcsHtml += `
          <g transform="translate(${lx.toFixed(1)}, ${ly.toFixed(1)})">
            <rect x="-28" y="-11" width="56" height="20" rx="10" class="map-duration-bg-train" />
            <text x="0" y="3" text-anchor="middle" class="map-duration-text-train">${info.mapDuration || info.duration}</text>
          </g>
        `;
      } else {
        arcsHtml += `
          <g transform="translate(${lx.toFixed(1)}, ${ly.toFixed(1)})">
            <rect x="-25" y="-11" width="50" height="20" rx="10" class="map-duration-bg" />
            <text x="0" y="3" text-anchor="middle" class="map-duration-text">${info.duration}</text>
          </g>
        `;
      }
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
  const filter = state.activeFilter || 'top';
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
        <button type="button" class="btn btn-primary" id="show-all-from-empty">Alle 9 Routen wieder anzeigen</button>
      </div>
    `;
    return;
  }

  const cardsHtml = filtered.map((v) => {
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

        <div class="vote-prompt">👆 Gefällt euch diese Route? Einfach antippen:</div>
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

  const showMoreHtml = filter === 'top'
    ? `<div class="show-more-wrap"><button type="button" class="btn btn-outline btn-show-all-variants" id="btn-show-all-variants">➕ Alle 6 weiteren Routen-Ideen anzeigen (Platz 4–9)</button></div>`
    : '';
  grid.innerHTML = cardsHtml + showMoreHtml;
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

function countStylePicks() {
  return STYLE_KEYS.reduce((acc, key) => {
    const val = state.style[key];
    if (Array.isArray(val)) return acc + (val.length > 0 ? 1 : 0);
    return acc + (val ? 1 : 0);
  }, 0);
}

function countTotalPicks() {
  const votedCount = Object.keys(state.votes).length;
  const wishCount = Object.keys(state.wishes).length;
  return votedCount + wishCount + countStylePicks() + (state.comment && state.comment.trim() ? 1 : 0);
}

// Render Preferences & Update Summary + Sticky Bar
function renderPreferencesAndSummary() {
  // Sync optional style pills & hotel favorites across the page
  document.querySelectorAll('[data-style-key]').forEach((group) => {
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
      if (btn.classList.contains('hotel-pick-btn')) {
        btn.textContent = active ? '❤️ Als Favorit gemerkt' : '🤍 Gefällt mir!';
        const card = btn.closest('.hotel-card');
        if (card) card.classList.toggle('hotel-card-picked', active);
      }
    });
  });
  updateHotelTabBadges();

  const commentEl = document.getElementById('parent-comment');
  if (commentEl && commentEl.value !== state.comment) {
    commentEl.value = state.comment;
  }

  const votedCount = Object.keys(state.votes).length;
  const wishCount = Object.keys(state.wishes).length;
  const extraCount = wishCount + countStylePicks();

  const yesVariants = VARIANTS.filter((v) => state.votes[v.id] === 'yes');
  const maybeVariants = VARIANTS.filter((v) => state.votes[v.id] === 'maybe');
  const noVariants = VARIANTS.filter((v) => state.votes[v.id] === 'no');

  const inlineEl = document.getElementById('vote-counter-inline');
  if (inlineEl) {
    inlineEl.textContent = `${votedCount} von ${VARIANTS.length} Routen · ${extraCount} weitere Angaben`;
  }

  const totalPicks = countTotalPicks();
  const stickyCount = document.getElementById('sticky-count-text');
  if (stickyCount) {
    stickyCount.textContent = totalPicks > 0
      ? `${syncStatusLabel} · ${totalPicks} Angaben`
      : `${syncStatusLabel} · alles freiwillig`;
  }

  const stickyLikes = document.getElementById('sticky-likes-text');
  if (stickyLikes) {
    if (state.confirmedAt) {
      stickyLikes.textContent = '✅ Auswahl bestätigt & bei Jurek';
    } else if (yesVariants.length > 0) {
      stickyLikes.textContent = `Favoriten: ${yesVariants.map((v) => 'Platz ' + v.rank).join(', ')}`;
    } else if (totalPicks > 0) {
      stickyLikes.textContent = 'Jurek sieht deine Auswahl direkt';
    } else {
      stickyLikes.textContent = 'Einfach spontan antippen, was passt';
    }
  }

  const summaryEl = document.getElementById('clean-summary-list');
  if (summaryEl) {
    summaryEl.innerHTML = buildCleanSummaryHtml(yesVariants, maybeVariants, noVariants);
  }

  const confirmBanner = document.getElementById('confirm-banner');
  const confirmBtn = document.getElementById('confirm-btn');
  if (confirmBanner && confirmBtn) {
    if (state.confirmedAt) {
      confirmBanner.removeAttribute('hidden');
      confirmBtn.textContent = '✅ Auswahl bestätigt (jederzeit weiter änderbar)';
    } else {
      confirmBanner.setAttribute('hidden', '');
      confirmBtn.textContent = '✅ Fertig! Meine Auswahl bestätigen';
    }
  }
}

function buildCleanSummaryHtml(yesVariants, maybeVariants, noVariants) {
  const blocks = [];

  if (yesVariants.length > 0) {
    blocks.push(`<div class="summary-group"><strong>😍 Gefällt uns richtig gut:</strong><ul>${yesVariants.map((v) => `<li>Platz ${v.rank}: ${v.title}</li>`).join('')}</ul></div>`);
  }
  if (maybeVariants.length > 0) {
    blocks.push(`<div class="summary-group"><strong>🤔 Vielleicht:</strong><ul>${maybeVariants.map((v) => `<li>Platz ${v.rank}: ${v.title}</li>`).join('')}</ul></div>`);
  }
  if (noVariants.length > 0) {
    blocks.push(`<div class="summary-group"><strong>👎 Eher nicht:</strong><ul>${noVariants.map((v) => `<li>Platz ${v.rank}: ${v.title}</li>`).join('')}</ul></div>`);
  }

  const wishMap = {
    must: '💚 Muss rein',
    like: '👍 Gerne',
    skip: '✖️ Muss nicht'
  };
  const pickedWishes = DESTINATIONS.filter((d) => state.wishes[d.id]);
  if (pickedWishes.length > 0) {
    blocks.push(`<div class="summary-group"><strong>🌍 Städte-Wünsche:</strong><ul>${pickedWishes.map((d) => `<li>${d.name}: ${wishMap[state.wishes[d.id]]}</li>`).join('')}</ul></div>`);
  }

  const styleLabels = [
    { key: 'arrivalTransfer', label: 'Ankunft 17.1. (Weiterflug)' },
    { key: 'bruneiVsIsland', label: 'Weiche: Brunei vs. Insel' },
    { key: 'sinKulTransport', label: 'Singapur ↔ KL (Zug vs. Flug)' },
    { key: 'singaporeDays', label: 'Nächte in Singapur' },
    { key: 'hotelPriority', label: 'Hotel-Prioritäten (Hochhaus & Pool)' },
    { key: 'danangTrips', label: 'Ausflüge in Da Nang' },
    { key: 'danangHotels', label: 'Da Nang Hotel-Favoriten' },
    { key: 'klHotels', label: 'Kuala Lumpur Hotel-Favoriten' },
    { key: 'singapurHotels', label: 'Singapur Hotel-Favoriten' },
    { key: 'danangStay', label: 'Da Nang (Wohnen & Essen)' },
    { key: 'hotelMeals', label: 'Hotel-Verpflegung' },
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
      answeredStyles.push(`<li><strong>${label}:</strong> ${val.join(', ')}</li>`);
    } else if (typeof val === 'string' && val) {
      answeredStyles.push(`<li><strong>${label}:</strong> ${val}</li>`);
    }
  });
  if (answeredStyles.length > 0) {
    blocks.push(`<div class="summary-group"><strong>✨ Euer Reisestil:</strong><ul>${answeredStyles.join('')}</ul></div>`);
  }

  if (state.comment && state.comment.trim()) {
    const safeText = state.comment.trim().replace(/[&<>]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    blocks.push(`<div class="summary-group"><strong>💬 Eure Notiz:</strong><p class="summary-note-text">${safeText}</p></div>`);
  }

  if (blocks.length === 0) {
    return '<p class="summary-empty-hint">Noch nichts angeklickt – tippt oben einfach spontan ein paar Sachen an, alles wird automatisch gespeichert!</p>';
  }

  return blocks.join('');
}

function jumpToVariantCard(variantId) {
  const variant = VARIANTS.find((v) => v.id === variantId);
  if (state.activeFilter !== 'all') {
    state.activeFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === 'all');
    });
    renderVariants();
  }
  renderMap(variantId);
  saveState();
  trackEvent('overview_jump', {
    variantId,
    rank: variant ? variant.rank : null,
    title: variant ? variant.shortLabel : variantId
  });
  patchCloud('', { activeMapVariant: variantId });

  const card = document.getElementById(`card-${variantId}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.remove('card-highlight-pulse');
    void card.offsetWidth;
    card.classList.add('card-highlight-pulse');
  }
}

function flushCommentTracking() {
  const trimmed = (state.comment || '').trim();
  if (trimmed === lastTrackedComment) return;
  lastTrackedComment = trimmed;
  trackEvent('comment_edit', { text: trimmed, length: trimmed.length });
  patchCloud('', { comment: state.comment });
}

function setupSectionObservers() {
  if (IS_PREVIEW || IS_BOT || typeof IntersectionObserver === 'undefined') return;
  const seen = new Set();
  const sections = [
    { selector: '.hero', name: 'Hero (Start)' },
    { selector: '.info-banner', name: 'Wichtige Infos (Tết/Saigon/Wetter)' },
    { selector: '#arrival-transfer-card', name: 'Ankunft 17.1.: Direkt weiterfliegen?' },
    { selector: '#timeline-overview-section', name: 'Schritt 1: Zeitplan-Vergleich' },
    { selector: '#variants-section', name: 'Schritt 2: 9 Routen-Karten' },
    { selector: '#map-section', name: 'Flugkarte' },
    { selector: '#danang-hotels-section', name: 'Hochhaus-Hotels (Da Nang, KL, SG)' },
    { selector: '#wishlist-section', name: 'Schritt 3: Städte-Wünsche' },
    { selector: '#next-decisions-section', name: 'Neu: 5 konkrete Detail-Fragen' },
    { selector: '#style-section', name: 'Reisestil & Da Nang Wohnen' },
    { selector: '#cheatsheet-section', name: 'Flug- & Kosten-Übersicht' },
    { selector: '#send-section', name: 'Schritt 4: Abschluss & Bestätigung' }
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const name = entry.target.dataset.trackSection;
      if (!name || seen.has(name)) return;
      seen.add(name);
      trackEvent('section_view', { section: name });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.28 });

  sections.forEach(({ selector, name }) => {
    const el = document.querySelector(selector);
    if (el) {
      el.dataset.trackSection = name;
      observer.observe(el);
    }
  });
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
    const prev = state.wishes[dest] || '';
    const next = prev === wish ? '' : wish;
    if (!next) {
      delete state.wishes[dest];
    } else {
      state.wishes[dest] = next;
    }
    const destObj = DESTINATIONS.find((d) => d.id === dest);
    saveState();
    renderDestinations();
    renderPreferencesAndSummary();
    trackEvent('city_wish', {
      destId: dest,
      destName: destObj ? destObj.name : dest,
      from: prev,
      to: next
    });
    patchCloud('wishes', { [dest]: next || null });
  });

  // Filter buttons
  document.querySelector('.filter-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    const prevFilter = state.activeFilter;
    state.activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    saveState();
    renderVariants();
    if (prevFilter !== state.activeFilter) {
      trackEvent('filter_change', { filter: state.activeFilter });
    }
  });

  // Variant card actions (vote, map preview, empty state reset, details toggle)
  const variantsGrid = document.getElementById('variants-grid');
  variantsGrid.addEventListener('click', (e) => {
    if (e.target.id === 'show-all-from-empty' || e.target.id === 'btn-show-all-variants') {
      state.activeFilter = 'all';
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      saveState();
      renderVariants();
      trackEvent('filter_change', { filter: 'all' });
      return;
    }

    const voteBtn = e.target.closest('.vote-btn');
    if (voteBtn) {
      const { variant, vote } = voteBtn.dataset;
      const prev = state.votes[variant] || '';
      const next = prev === vote ? '' : vote;
      if (!next) {
        delete state.votes[variant];
      } else {
        state.votes[variant] = next;
      }
      const vObj = VARIANTS.find((v) => v.id === variant);
      saveState();
      renderTimelineOverview();
      renderVariants();
      renderPreferencesAndSummary();
      trackEvent('variant_vote', {
        variantId: variant,
        rank: vObj ? vObj.rank : null,
        title: vObj ? vObj.title : variant,
        from: prev,
        to: next
      });
      patchCloud('votes', { [variant]: next || null });
      return;
    }

    const mapBtn = e.target.closest('.btn-show-map');
    if (mapBtn) {
      const variantId = mapBtn.dataset.variant;
      const vObj = VARIANTS.find((v) => v.id === variantId);
      renderMap(variantId);
      saveState();
      document.getElementById('map-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Route auf der Karte aktualisiert 🗺️');
      trackEvent('map_view', {
        variantId,
        rank: vObj ? vObj.rank : null,
        title: vObj ? vObj.shortLabel : variantId
      });
      patchCloud('', { activeMapVariant: variantId });
    }
  });

  // Track <details> drawer open/close (toggle event does not bubble, use capture)
  variantsGrid.addEventListener('toggle', (e) => {
    const detailsEl = e.target;
    if (!detailsEl || !detailsEl.classList || !detailsEl.classList.contains('details-drawer')) return;
    const card = detailsEl.closest('.variant-card');
    if (!card) return;
    const variantId = card.id.replace('card-', '');
    const vObj = VARIANTS.find((v) => v.id === variantId);
    trackEvent('details_toggle', {
      variantId,
      rank: vObj ? vObj.rank : null,
      open: detailsEl.open
    });
  }, true);

  // Optional pills (arrival transfer, concrete details, hotel favorites & Reisestil) + hotel tabs + photo clicks
  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.hotel-city-tab');
    if (tabBtn) {
      const nextCity = tabBtn.dataset.hotelCity;
      if (nextCity && CITY_HOTELS[nextCity] && nextCity !== state.activeHotelCity) {
        state.activeHotelCity = nextCity;
        saveState();
        renderDanangHotels();
        renderPreferencesAndSummary();
        trackEvent('hotel_tab_switch', { city: nextCity });
      }
      return;
    }

    const mapLink = e.target.closest('.hotel-map-link');
    if (mapLink) {
      trackEvent('hotel_map_click', {
        hotelId: mapLink.dataset.hotelId || '',
        hotelName: mapLink.dataset.hotelName || ''
      });
      return;
    }

    const photoLink = e.target.closest('.hotel-photo-link');
    if (photoLink) {
      trackEvent('hotel_photo_click', {
        hotelId: photoLink.dataset.hotelId || '',
        hotelName: photoLink.dataset.hotelName || ''
      });
      return;
    }

    const pill = e.target.closest('.style-pill');
    if (!pill) return;
    const group = pill.closest('[data-style-key]');
    if (!group) return;
    const key = group.dataset.styleKey;
    const isMulti = group.dataset.multi === 'true';
    const val = pill.dataset.value;
    let action = 'selected';

    if (isMulti) {
      const list = Array.isArray(state.style[key]) ? [...state.style[key]] : [];
      const idx = list.indexOf(val);
      if (idx >= 0) {
        list.splice(idx, 1);
        action = 'removed';
      } else {
        list.push(val);
        action = 'selected';
      }
      state.style[key] = list;
    } else {
      const prev = state.style[key] || '';
      if (prev === val) {
        state.style[key] = '';
        action = 'removed';
      } else {
        state.style[key] = val;
        action = prev ? 'changed' : 'selected';
      }
    }
    saveState();
    renderPreferencesAndSummary();
    trackEvent('style_toggle', {
      category: key,
      action,
      value: val,
      current: state.style[key]
    });
    patchCloud('style', { [key]: state.style[key] });
  });

  // Comment textarea (debounced + blur/pagehide flush)
  const commentInput = document.getElementById('parent-comment');
  commentInput.addEventListener('input', (e) => {
    state.comment = e.target.value;
    saveState();
    renderPreferencesAndSummary();
    clearTimeout(commentDebounceTimer);
    commentDebounceTimer = setTimeout(flushCommentTracking, 800);
  });
  commentInput.addEventListener('blur', () => {
    clearTimeout(commentDebounceTimer);
    flushCommentTracking();
  });
  window.addEventListener('pagehide', () => {
    clearTimeout(commentDebounceTimer);
    flushCommentTracking();
  });

  // Confirm button
  document.getElementById('confirm-btn').addEventListener('click', () => {
    clearTimeout(commentDebounceTimer);
    flushCommentTracking();
    state.confirmedAt = new Date().toISOString();
    saveState();
    renderPreferencesAndSummary();
    trackEvent('confirm_submit', {
      votesCount: Object.keys(state.votes).length,
      wishesCount: Object.keys(state.wishes).length,
      totalPicks: countTotalPicks()
    });
    patchCloud('', { confirmedAt: state.confirmedAt });
    showToast('Auswahl gespeichert & bestätigt! 🎉');
  });

  // Reset button
  document.getElementById('reset-all-btn').addEventListener('click', async () => {
    await trackEvent('user_reset', {
      previousTotalPicks: countTotalPicks()
    });
    state = {
      ...defaultState,
      wishes: {},
      votes: {},
      style: createEmptyStyle(),
      confirmedAt: '',
      resetEpochSeen: state.resetEpochSeen || 0
    };
    lastTrackedComment = '';
    saveState();
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
    renderTimelineOverview();
    renderDestinations();
    renderDanangHotels();
    renderMap(state.activeMapVariant);
    renderVariants();
    renderPreferencesAndSummary();
    await replaceCloudOnReset();
    showToast('Auswahl zurückgesetzt ✨');
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  if (IS_PREVIEW) {
    const ribbon = document.getElementById('preview-ribbon');
    if (ribbon) ribbon.removeAttribute('hidden');
    syncStatusLabel = '👀 Vorschau (kein Tracking)';
  }

  if (PERSON_KEY === 'papi') {
    const badge = document.querySelector('.hero-badge');
    if (badge) badge.textContent = 'Für Papi · Erster Zeitplan- & Ideen-Check';
    const confirmBanner = document.getElementById('confirm-banner');
    if (confirmBanner) {
      confirmBanner.innerHTML = '🎉 <strong>Danke Papi!</strong> Deine Auswahl ist gespeichert – Jurek sieht alles sofort und meldet sich bald bei dir!';
    }
  } else if (RAW_WHO.trim().toLowerCase() === 'mutti') {
    const badge = document.querySelector('.hero-badge');
    if (badge) badge.textContent = 'Für Mutti · Erster Zeitplan- & Ideen-Check';
  }

  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === state.activeFilter);
  });

  renderTimelineOverview();
  renderDestinations();
  renderDanangHotels();
  renderMap(state.activeMapVariant || 'v0');
  renderVariants();
  renderCheatSheet();
  renderPreferencesAndSummary();
  setupEventListeners();
  setupSectionObservers();
  hydrateFromCloudAndTrackOpen();
});
