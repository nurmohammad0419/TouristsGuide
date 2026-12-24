/*
 * United Arab Emirates — Tour Planner data
 * ---------------------------------------------------------------
 * Used by js/planner.js. The fields are explained in data/turkey/plan.js.
 * There is no `faith` block, so the planner never asks about religion here.
 * Rules and prices change often — keep the "reviewed" date current.
 */
TG.registerPlanner('uae', {
  reviewed: 'December 2026',

  country: 'AE',
  currency: 'AED',
  defaultAirport: 'DXB',
  bus: { label: 'Intercity bus', url: 'https://www.rta.ae' },
  rideHailing: 'Careem / Uber / official taxis',
  passportNote: 'Passport valid for at least 6 months from the day you arrive',
  insuranceNote: 'Travel insurance that covers the UAE under your government\'s current travel advice',
  localIdNote: 'Emirates ID or passport',
  // Spots too demanding for a family plan (steep climbs, long hikes, extreme activities)
  strenuous: ['dhayah-fort', 'shimal-shebas-palace', 'wadi-bih', 'deep-dive-dubai'],
  railBookings: [
    { match: 'Etihad Rail', label: 'Etihad Rail passenger tickets (app, website or station machines)', url: 'https://www.etihadrail.ae' }
  ],
  modeTips: {
    family: 'Distances are short, malls have play areas and nursing rooms, and most big attractions are indoors. Plan outdoor sights for the morning or after sunset from May to October, and check height limits before buying theme park tickets.',
    rentCar: 'Driving is on the right and roads are excellent, but fast. Dubai has Salik electronic tolls and Abu Dhabi has Darb tolls, which the hire company adds to your bill. Speed cameras are everywhere, and there is zero tolerance for alcohol. Never drive into a wadi when rain is forecast.',
    taxi: 'Official taxis are metered, clean and easy to find, and the Careem and Uber apps work in the main cities. For the desert, mountains and east coast, agree a return trip or book a tour, because taxis are hard to find there.',
    noCar: 'The Dubai Metro and tram cover most city sights with a Nol card. Etihad Rail links Abu Dhabi, Dubai, Al Dhaid and Fujairah, and intercity buses connect all the emirates. Desert and mountain places need a tour or taxi.'
  },
  transportSub: {
    taxi: 'Metered taxis, Careem and Uber in the cities',
    train: 'Etihad Rail, Dubai Metro and intercity buses',
    car: 'Best for Al Ain, Liwa, Hatta and the east coast'
  },
  budgetNote: 'Rough planning estimates in AED. Hotel prices rise sharply from November to March and around big events, and hotels add taxes and a nightly tourism fee. Excludes international flights, visa fees, shopping and tips.',
  tips: [
    'Read your own government\'s travel advice before you book and again before you fly. Several governments changed their warnings for the UAE during 2026.',
    'Tickets for the Burj Khalifa, the Louvre Abu Dhabi, theme parks and Jebel Jais are best booked online: prices are often lower and time slots sell out.',
    'Entry to Sheikh Zayed Grand Mosque is free but must be booked on the official website. Beware of sites that charge for it.',
    'Dress modestly in mosques, souks and government buildings. Sharjah is stricter than the other emirates, and no alcohol is sold there.',
    'From June to September daytime heat is dangerous. Plan indoor sights for the middle of the day and carry water.'
  ],

  // ---------------------------------------------------------------------
  // Entry rules for ORDINARY passports, as read in December 2026:
  //  - visa-free list: UAE Ministry of Foreign Affairs (90 nationalities)
  //  - conditional visa for seven nationalities: MoFA and ICP, 25 June 2026
  //  - foreign residents of GCC states: ICP and u.ae
  // Rules are checked in order; the first nationality match wins, and '*' is
  // the catch-all. The length of stay differs by nationality and MoFA's list
  // does not give it, so no number of days is stated for visa-free travellers.
  // ---------------------------------------------------------------------
  visa: {
    portal: 'https://www.mofa.gov.ae/en/visa-exemptions-for-non-citizen',
    source: 'from the UAE MoFA list and ICP rules',
    embassyFinder: 'https://icp.gov.ae/en/',
    evisaBooking: 'UAE entry visa — check the conditions with ICP before you fly',
    visaBooking: 'UAE tourist or visit visa — through ICP, your airline, hotel or a licensed travel agent',
    qualifyingDocs: {
      label: 'a valid residence permit from the USA, UK, an EU country, Australia, Canada, Japan, New Zealand, Singapore or South Korea',
      viaResidence: 'your country of residence',
      viaVisa: 'the permit you ticked above',
      countries: ['US', 'GB', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'AU', 'CA', 'JP', 'NZ', 'SG', 'KR']
    },
    rules: [
      { match: ['AE'], kind: 'exempt', title: 'No visa needed',
        text: 'Emirati citizens enter freely.' },

      { match: ['BH', 'KW', 'OM', 'QA', 'SA'], kind: 'exempt', title: 'No visa needed — GCC citizen',
        text: 'Citizens of Bahrain, Kuwait, Oman, Qatar and Saudi Arabia do not need a visa and may enter with a passport or national ID card. This covers citizens only: foreign residents of these countries must apply online before they travel.' },

      { match: ['AD', 'AL', 'AM', 'AR', 'AT', 'AU', 'AZ', 'BA', 'BB', 'BE', 'BG', 'BN', 'BR', 'BS', 'BY', 'CA', 'CH', 'CL', 'CN', 'CO', 'CR', 'CY', 'CZ', 'DE', 'DK', 'EC', 'EE', 'ES', 'FI', 'FJ', 'FR', 'GB', 'GE', 'GR', 'GY', 'HK', 'HN', 'HR', 'HU', 'IE', 'IL', 'IS', 'IT', 'JP', 'KI', 'KR', 'KZ', 'LI', 'LT', 'LU', 'LV', 'MC', 'ME', 'MN', 'MT', 'MU', 'MV', 'MX', 'MY', 'NL', 'NO', 'NR', 'NZ', 'PE', 'PL', 'PT', 'PY', 'RO', 'RS', 'RU', 'SB', 'SC', 'SE', 'SG', 'SI', 'SK', 'SM', 'SV', 'UA', 'US', 'UY', 'UZ', 'VA', 'VC', 'XK'], kind: 'exempt', title: 'No visa needed before you travel',
        text: 'The UAE Ministry of Foreign Affairs lists your nationality as visa free: you receive your entry permission at the border. The number of days allowed depends on your passport, so confirm it with your airline or the official site. Your passport must be valid for at least 6 months from the day you arrive.' },

      { match: ['ID', 'IN', 'KE', 'PH', 'TH', 'VN', 'ZA'], kind: 'cond',
        titleOk: 'You may qualify for the 14-day or 60-day entry visa',
        textOk: 'Your nationality normally needs a visa in advance, but {how} opens a special 14-day or 60-day visa. The Ministry of Foreign Affairs calls it a visa on arrival, while ICP also handles it online, so check with ICP or your airline before you fly. Carry the permit and a passport valid for at least 6 months. ICP also accepts some valid US, UK and EU visas.',
        titleNo: 'Visa required before you travel',
        textNo: 'Your nationality needs a visa in advance unless you hold {doc}; ICP also accepts some valid US, UK and EU visas. Otherwise apply for a tourist or visit visa through ICP, an airline, a hotel or a licensed agent. If you live in another GCC country, you can apply online for the 30-day GCC residents visa when your residence is valid for at least one year and your profession is accepted.' },

      { match: '*', kind: 'embassy', level: 'warn', title: 'Visa required before you travel',
        text: 'Your nationality is not on the UAE visa-free list, so you need a tourist or visit visa before you fly. Apply through ICP, an airline, a hotel or a licensed travel agent. If you live in another GCC country, you can apply online for the 30-day GCC residents visa when your residence is valid for at least one year and your profession is accepted. Extra temporary restrictions can apply to some nationalities, so confirm before paying for flights.',
        link: 'https://icp.gov.ae/en/' }
    ]
  },

  // Routing for trips that start outside the country
  tour: {
    coreNote: 'Your arrival city is already in the plan.',
    core: {
      '*': [['dubai_modern', 'dubai'], ['dubai_old', 'dubai']],
      AUH: [['abudhabi', 'abu-dhabi']],
      AAN: [['alain', 'abu-dhabi']],
      SHJ: [['sharjah', 'sharjah']],
      RKT: [['rak', 'ras-al-khaimah']],
      FJR: [['fujairah', 'fujairah']]
    },
    extras: [
      { id: 'dubai', label: 'Dubai — Burj Khalifa, the Creek & the old town', clusters: [['dubai_modern', 'dubai'], ['dubai_old', 'dubai']], minDays: 3 },
      { id: 'abudhabi', label: 'Abu Dhabi — Grand Mosque & Saadiyat museums', clusters: [['abudhabi', 'abu-dhabi']], minDays: 4 },
      { id: 'shopping', label: 'Dubai shopping — malls & souks', clusters: [['dubai_shopping', 'dubai']], minDays: 4 },
      { id: 'dubai_parks', label: 'Dubai with children — parks & gardens', clusters: [['dubai_family', 'dubai']], minDays: 5 },
      { id: 'yas', label: 'Yas Island theme parks', clusters: [['yas', 'abu-dhabi']], minDays: 5 },
      { id: 'sharjah', label: 'Sharjah — museums, souks & mosques', clusters: [['sharjah', 'sharjah']], minDays: 5 },
      { id: 'alain', label: 'Al Ain — oases & UNESCO sites', clusters: [['alain', 'abu-dhabi']], minDays: 6 },
      { id: 'mleiha', label: 'Mleiha & the Sharjah desert (UNESCO)', clusters: [['mleiha', 'sharjah']], minDays: 6 },
      { id: 'hatta', label: 'Hatta — mountains & lake', clusters: [['hatta', 'dubai']], minDays: 6 },
      { id: 'desert', label: 'Dubai desert & lakes', clusters: [['dubai_desert', 'dubai']], minDays: 6 },
      { id: 'ajman', label: 'Ajman & Umm Al Quwain', clusters: [['ajman', 'ajman'], ['uaq', 'umm-al-quwain']], minDays: 7 },
      { id: 'rak', label: 'Ras Al Khaimah & Jebel Jais', clusters: [['rak', 'ras-al-khaimah']], minDays: 7 },
      { id: 'eastcoast', label: 'East coast — Khor Fakkan, Kalba & Fujairah', clusters: [['khorfakkan', 'sharjah'], ['fujairah', 'fujairah']], minDays: 8 },
      { id: 'liwa', label: 'Liwa & the Empty Quarter dunes', clusters: [['liwa', 'abu-dhabi']], minDays: 9 }
    ]
  },

  arrival: {
    DXB: { car: 'Collect your rental car — Downtown Dubai is about 15–20 minutes away outside rush hour.', public: 'The Metro Red Line runs from Terminals 1 and 3 into the city; buy a Nol card at the station. Official taxis wait outside every terminal.' },
    DWC: { car: 'Collect your rental car — Dubai Marina is about 30 minutes away, Downtown about 45.', public: 'Take a taxi or an airport bus; this airport is far from the centre.' },
    AUH: { car: 'Collect your rental car — central Abu Dhabi is about 30–35 minutes away, Yas Island about 15.', public: 'Airport buses and official taxis run to the city (about 35 minutes).' },
    AAN: { car: 'Collect your rental car — central Al Ain is about 20 minutes away.', public: 'Take a taxi into Al Ain (about 20 minutes).' },
    SHJ: { car: 'Collect your rental car — central Sharjah is about 20 minutes away and Dubai 30–60, depending on traffic.', public: 'Take a taxi or public bus into Sharjah (about 20–30 minutes).' },
    RKT: { car: 'Collect your rental car — Ras Al Khaimah city is about 20 minutes away.', public: 'Take a taxi to the city or your resort; some hotels send a shuttle.' },
    FJR: { car: 'Collect your rental car — Fujairah city is about 10 minutes away.', public: 'Take a taxi into Fujairah (about 10 minutes).' }
  },

  countries: [
    ['AF', 'Afghanistan'], ['AL', 'Albania'], ['DZ', 'Algeria'], ['AD', 'Andorra'], ['AR', 'Argentina'], ['AM', 'Armenia'], ['AU', 'Australia'], ['AT', 'Austria'], ['AZ', 'Azerbaijan'], ['BS', 'Bahamas'], ['BH', 'Bahrain'], ['BD', 'Bangladesh'], ['BB', 'Barbados'], ['BY', 'Belarus'], ['BE', 'Belgium'], ['BA', 'Bosnia & Herzegovina'], ['BR', 'Brazil'], ['BN', 'Brunei'], ['BG', 'Bulgaria'], ['KH', 'Cambodia'],
    ['CM', 'Cameroon'], ['CA', 'Canada'], ['CL', 'Chile'], ['CN', 'China'], ['CO', 'Colombia'], ['CR', 'Costa Rica'], ['HR', 'Croatia'], ['CY', 'Cyprus'], ['CZ', 'Czechia'], ['DK', 'Denmark'], ['EC', 'Ecuador'], ['EG', 'Egypt'], ['SV', 'El Salvador'], ['EE', 'Estonia'], ['ET', 'Ethiopia'], ['FJ', 'Fiji'], ['FI', 'Finland'], ['FR', 'France'], ['GE', 'Georgia'], ['DE', 'Germany'],
    ['GH', 'Ghana'], ['GR', 'Greece'], ['GY', 'Guyana'], ['HN', 'Honduras'], ['HK', 'Hong Kong'], ['HU', 'Hungary'], ['IS', 'Iceland'], ['IN', 'India'], ['ID', 'Indonesia'], ['IR', 'Iran'], ['IQ', 'Iraq'], ['IE', 'Ireland'], ['IL', 'Israel'], ['IT', 'Italy'], ['JP', 'Japan'], ['JO', 'Jordan'], ['KZ', 'Kazakhstan'], ['KE', 'Kenya'], ['KI', 'Kiribati'], ['XK', 'Kosovo'],
    ['KW', 'Kuwait'], ['KG', 'Kyrgyzstan'], ['LV', 'Latvia'], ['LB', 'Lebanon'], ['LY', 'Libya'], ['LI', 'Liechtenstein'], ['LT', 'Lithuania'], ['LU', 'Luxembourg'], ['MO', 'Macau'], ['MY', 'Malaysia'], ['MV', 'Maldives'], ['MT', 'Malta'], ['MU', 'Mauritius'], ['MX', 'Mexico'], ['MD', 'Moldova'], ['MC', 'Monaco'], ['MN', 'Mongolia'], ['ME', 'Montenegro'], ['MA', 'Morocco'], ['NR', 'Nauru'],
    ['NP', 'Nepal'], ['NL', 'Netherlands'], ['NZ', 'New Zealand'], ['NG', 'Nigeria'], ['MK', 'North Macedonia'], ['NO', 'Norway'], ['OM', 'Oman'], ['PK', 'Pakistan'], ['PA', 'Panama'], ['PY', 'Paraguay'], ['PE', 'Peru'], ['PH', 'Philippines'], ['PL', 'Poland'], ['PT', 'Portugal'], ['QA', 'Qatar'], ['RO', 'Romania'], ['RU', 'Russia'], ['VC', 'Saint Vincent & the Grenadines'], ['SM', 'San Marino'], ['SA', 'Saudi Arabia'],
    ['SN', 'Senegal'], ['RS', 'Serbia'], ['SC', 'Seychelles'], ['SG', 'Singapore'], ['SK', 'Slovakia'], ['SI', 'Slovenia'], ['SB', 'Solomon Islands'], ['SO', 'Somalia'], ['ZA', 'South Africa'], ['KR', 'South Korea'], ['ES', 'Spain'], ['LK', 'Sri Lanka'], ['SD', 'Sudan'], ['SE', 'Sweden'], ['CH', 'Switzerland'], ['SY', 'Syria'], ['TW', 'Taiwan'], ['TJ', 'Tajikistan'], ['TZ', 'Tanzania'], ['TH', 'Thailand'],
    ['TN', 'Tunisia'], ['TM', 'Turkmenistan'], ['TR', 'Türkiye'], ['UG', 'Uganda'], ['UA', 'Ukraine'], ['AE', 'United Arab Emirates'], ['GB', 'United Kingdom'], ['US', 'United States'], ['UY', 'Uruguay'], ['UZ', 'Uzbekistan'], ['VA', 'Vatican City'], ['VN', 'Vietnam'], ['YE', 'Yemen']
  ],

  // One base city per emirate, with coordinates for distance estimates
  hubs: {
    'abu-dhabi': { city: 'Abu Dhabi', coords: [24.4539, 54.3773], airport: 'AUH' },
    dubai: { city: 'Dubai', coords: [25.2048, 55.2708], airport: 'DXB' },
    sharjah: { city: 'Sharjah', coords: [25.3463, 55.4209], airport: 'SHJ' },
    ajman: { city: 'Ajman', coords: [25.4052, 55.5136], airport: 'SHJ' },
    'umm-al-quwain': { city: 'Umm Al Quwain', coords: [25.5647, 55.5552], airport: 'SHJ' },
    'ras-al-khaimah': { city: 'Ras Al Khaimah', coords: [25.7895, 55.9432], airport: 'RKT' },
    fujairah: { city: 'Fujairah', coords: [25.1288, 56.3265], airport: 'FJR' }
  },

  airports: {
    DXB: { name: 'Dubai International Airport', intl: true, serves: ['dubai'] },
    AUH: { name: 'Zayed International Airport', intl: true, serves: ['abu-dhabi'] },
    SHJ: { name: 'Sharjah International Airport', intl: true, serves: ['sharjah', 'ajman', 'umm-al-quwain'] },
    DWC: { name: 'Al Maktoum International Airport', intl: true, serves: ['dubai'] },
    RKT: { name: 'Ras Al Khaimah International Airport', intl: true, serves: ['ras-al-khaimah'] },
    AAN: { name: 'Al Ain International Airport', intl: true, serves: ['abu-dhabi'] },
    FJR: { name: 'Fujairah International Airport', intl: false, serves: ['fujairah'] }
  },

  // Links between emirates (both directions); the rest are estimated by distance
  corridors: [
    { between: ['abu-dhabi', 'dubai'], modes: [{ type: 'train', label: 'Etihad Rail passenger train Abu Dhabi – Dubai (check the live timetable)', url: 'https://www.etihadrail.ae' }, { type: 'drive', hours: 1.5 }] },
    { between: ['abu-dhabi', 'fujairah'], modes: [{ type: 'train', label: 'Etihad Rail passenger train Abu Dhabi – Fujairah (about 1 h 45 min)', url: 'https://www.etihadrail.ae' }, { type: 'drive', hours: 3 }] },
    { between: ['dubai', 'fujairah'], modes: [{ type: 'train', label: 'Etihad Rail passenger train Dubai – Fujairah (check the live timetable)', url: 'https://www.etihadrail.ae' }, { type: 'drive', hours: 1.5 }] },
    { between: ['dubai', 'sharjah'], modes: [{ type: 'drive', hours: 0.5, label: 'Drive Dubai – Sharjah (30 minutes, over an hour in rush hour)' }] },
    { between: ['dubai', 'ajman'], modes: [{ type: 'drive', hours: 0.75 }] },
    { between: ['dubai', 'ras-al-khaimah'], modes: [{ type: 'drive', hours: 1 }] },
    { between: ['sharjah', 'ajman'], modes: [{ type: 'drive', hours: 0.5 }] }
  ],

  // Itinerary building blocks: ordered spot ids per area
  clusters: {
    dubai_modern: { title: 'Modern Dubai', city: 'Dubai', minSpots: 2, spots: ['burj-khalifa', 'dubai-fountain', 'dubai-mall', 'dubai-frame', 'palm-jumeirah-the-view', 'dubai-marina', 'jumeirah-mosque', 'etihad-museum', 'kite-beach', 'sky-views-dubai'] },
    dubai_old: { title: 'Old Dubai & the Creek', city: 'Dubai', minSpots: 2, spots: ['al-fahidi-historical-neighbourhood', 'al-shindagha-museum', 'dubai-creek-abra', 'gold-souk-dubai', 'spice-souk-dubai', 'al-fahidi-fort-museum', 'al-seef-dubai', 'textile-souk-dubai', 'coffee-museum-dubai'] },
    dubai_shopping: { title: 'Dubai shopping', city: 'Dubai', spots: ['mall-of-the-emirates', 'souk-madinat-jumeirah', 'global-village-dubai', 'dubai-hills-mall', 'dragon-mart', 'outlet-village-dubai', 'ibn-battuta-mall', 'dubai-festival-city-mall'] },
    dubai_family: { title: 'Dubai parks & gardens', city: 'Dubai', spots: ['atlantis-aquaventure', 'dubai-miracle-garden', 'dubai-safari-park', 'ski-dubai', 'dubai-aquarium-underwater-zoo', 'legoland-dubai', 'motiongate-dubai', 'dubai-butterfly-garden'] },
    dubai_desert: { title: 'Dubai desert & lakes', city: 'Dubai', spots: ['al-qudra-lakes', 'dubai-desert-conservation-reserve', 'al-marmoom-reserve'] },
    hatta: { dayTrip: true, title: 'Hatta & the mountains', city: 'Hatta', spots: ['hatta-dam', 'hatta-heritage-village', 'hatta-wadi-hub'] },
    abudhabi: { title: 'Abu Dhabi city & Saadiyat', city: 'Abu Dhabi', minSpots: 2, spots: ['sheikh-zayed-grand-mosque', 'louvre-abu-dhabi', 'zayed-national-museum', 'qasr-al-watan', 'qasr-al-hosn', 'abu-dhabi-corniche', 'jubail-mangrove-park', 'guggenheim-abu-dhabi', 'natural-history-museum-abu-dhabi', 'wahat-al-karama', 'heritage-village-abu-dhabi', 'abrahamic-family-house'] },
    yas: { title: 'Yas Island', city: 'Abu Dhabi', spots: ['ferrari-world-abu-dhabi', 'warner-bros-world-abu-dhabi', 'seaworld-abu-dhabi', 'yas-waterworld', 'yas-marina-circuit'] },
    alain: { title: 'Al Ain — the garden city', city: 'Al Ain', minSpots: 2, spots: ['al-ain-oasis', 'al-jahili-fort', 'al-ain-museum', 'hili-archaeological-park', 'jebel-hafit', 'jebel-hafit-desert-park', 'al-ain-zoo', 'al-ain-camel-market', 'qasr-al-muwaiji'] },
    liwa: { title: 'Liwa & the great dunes', city: 'Liwa', spots: ['liwa-oasis', 'tal-moreeb', 'liwa-forts', 'emirates-national-auto-museum'] },
    sharjah: { title: 'Sharjah city', city: 'Sharjah', minSpots: 2, spots: ['sharjah-museum-islamic-civilization', 'heart-of-sharjah', 'al-hisn-sharjah-fort', 'souq-al-arsah', 'blue-souk-sharjah', 'al-noor-island', 'rain-room-sharjah', 'sharjah-aquarium-maritime-museum', 'al-noor-mosque-sharjah', 'sharjah-art-museum', 'sharjah-archaeology-museum'] },
    mleiha: { title: 'Mleiha & the Sharjah desert', city: 'Sharjah', minSpots: 1, spots: ['mleiha-faya', 'sharjah-desert-park', 'sharjah-safari', 'buhais-geology-park', 'sharjah-mosque', 'al-dhaid-fort-oasis', 'fili-fort-heritage'] },
    khorfakkan: { title: 'Khor Fakkan & Kalba', city: 'Khor Fakkan', spots: ['al-rafisah-dam', 'khorfakkan-beach-corniche', 'khorfakkan-amphitheatre-waterfall', 'khorfakkan-fort-resistance-monument', 'al-suhub-rest-house', 'khor-kalba-mangrove', 'hanging-gardens-kalba', 'shees-park', 'wadi-al-helo'] },
    ajman: { dayTrip: true, title: 'Ajman', city: 'Ajman', spots: ['ajman-museum', 'al-zorah-nature-reserve', 'ajman-corniche-beach', 'saleh-souq', 'ajman-dhow-yard', 'ajman-fish-market'] },
    masfout: { dayTrip: true, title: 'Masfout', city: 'Masfout', minSpots: 1, spots: ['masfout-museum-castle'] },
    uaq: { dayTrip: true, title: 'Umm Al Quwain', city: 'Umm Al Quwain', spots: ['umm-al-quwain-museum', 'khor-al-beidah', 'al-sinniyah-island', 'umm-al-quwain-corniche', 'dreamland-aqua-park', 'falaj-al-mualla-fort'] },
    rak: { title: 'Ras Al Khaimah & Jebel Jais', city: 'Ras Al Khaimah', minSpots: 2, spots: ['jebel-jais', 'national-museum-ras-al-khaimah', 'dhayah-fort', 'al-jazirah-al-hamra', 'suwaidi-pearl-farm', 'al-qawasim-corniche', 'wadi-shawka', 'flamingo-beach-rak', 'shimal-shebas-palace'] },
    fujairah: { title: 'Fujairah & the east coast', city: 'Fujairah', minSpots: 2, spots: ['fujairah-fort', 'al-bidya-mosque', 'snoopy-island', 'sheikh-zayed-mosque-fujairah', 'fujairah-museum', 'al-aqah-beach', 'al-bithnah-fort', 'friday-market-masafi', 'wadi-wurayah', 'ain-al-madhab-heritage-village', 'al-hayl-castle'] }
  },

  // Rough planning costs in AED (estimates only — check live prices before booking)
  costs: {
    usd: 3.67,
    // per room per night: [economy, comfort, luxury] each as [low, high]
    lodging: {
      Dubai: [[180, 350], [400, 800], [1000, 3000]],
      'Abu Dhabi': [[180, 330], [350, 700], [900, 2500]],
      Sharjah: [[140, 260], [280, 500], [600, 1300]],
      'Ras Al Khaimah': [[160, 300], [350, 700], [900, 2200]],
      Liwa: [[250, 400], [450, 800], [1100, 2800]],
      default: [[150, 300], [300, 600], [700, 1800]]
    },
    food: [[50, 100], [120, 250], [300, 700]],         // per person per day
    taxiPerDay: [60, 200],                              // per vehicle (up to 4 people)
    rentalPerDay: [[80, 140], [140, 260], [350, 900]],  // car hire per day by tier (excl. fuel)
    legs: { train: [39, 120], flight: [200, 500], bus: [15, 40] }, // per person per leg
    fuelPerKm: [0.2, 0.35],
    tickets: { required: [20, 200], partial: [0, 60] }  // per person per spot
  },

  // Where to stay: general area advice per city (no individual hotels are endorsed)
  stay: {
    Dubai: 'Downtown is best for the Burj Khalifa and Dubai Mall; Deira and Bur Dubai are cheaper, close to the souks and on the Metro; Dubai Marina and JBR suit a beach holiday. Staying near a Metro station saves time and money.',
    'Abu Dhabi': 'The Corniche and city centre are handy for Qasr Al Hosn and the beach; Saadiyat for museums and quiet beaches; Yas Island for theme parks. The Grand Mosque area has good-value hotels.',
    'Al Ain': 'Stay in the centre near Al Ain Oasis and Al Jahili Fort, or up on Jebel Hafit for the view. One or two nights are enough.',
    Liwa: 'Choose between simple hotels around Mezaira\'a and the desert resorts among the dunes. Book ahead during the winter festivals.',
    Hatta: 'Hatta has lodges, caravans and a small hotel that sell out at winter weekends. A day trip from Dubai also works.',
    Sharjah: 'Al Majaz and the Corniche are close to the lagoon, souks and museums. Hotels cost less than in Dubai, but allow for heavy traffic if you travel between the two.',
    'Khor Fakkan': 'Hotels are few; many visitors stay at Al Aqah or in Fujairah city, 20–40 minutes away.',
    Ajman: 'The Corniche has beach hotels at every price. Al Zorah is quieter and more upmarket.',
    'Umm Al Quwain': 'There are only a few small resorts. Most visitors come for the day from Dubai, Sharjah or Ras Al Khaimah.',
    'Ras Al Khaimah': 'Al Marjan Island and Al Hamra for beach resorts; the city itself for lower prices and a shorter drive to the museum, Dhayah Fort and Jebel Jais.',
    Fujairah: 'Fujairah city for forts and museums; Al Aqah, 45 minutes north, for the beach, diving and Snoopy Island.',
    default: 'Pick a hotel near the sights you will visit most, check the free-cancellation terms, and compare the final price including taxes and the tourism fee.'
  },

  // Which clusters belong to which emirate (for domestic planning)
  provinceClusters: {
    'abu-dhabi': ['abudhabi', 'yas', 'alain', 'liwa'],
    dubai: ['dubai_modern', 'dubai_old', 'dubai_shopping', 'dubai_family', 'dubai_desert', 'hatta'],
    sharjah: ['sharjah', 'mleiha', 'khorfakkan'],
    ajman: ['ajman', 'masfout'],
    'umm-al-quwain': ['uaq'],
    'ras-al-khaimah': ['rak'],
    fujairah: ['fujairah']
  }
});
