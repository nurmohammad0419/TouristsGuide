/*
 * Egypt — Tour Planner data
 * ---------------------------------------------------------------
 * Used by js/planner.js. The fields are explained in data/turkey/plan.js.
 * There is no `faith` block, so the planner never asks about religion here.
 * Rules and prices change often — keep the "reviewed" date current.
 */
TG.registerPlanner('egypt', {
  reviewed: 'January 2027',

  country: 'EG',
  currency: 'EGP',
  defaultAirport: 'CAI',
  bus: { label: 'Intercity coach (Go Bus)', url: 'https://go-bus.com' },
  rideHailing: 'Uber / Careem / inDrive / taxis',
  passportNote: 'Passport valid for at least 6 months from the day you arrive',
  insuranceNote: 'Travel insurance that covers every area you will visit under your government\'s current travel advice, and diving or ballooning if you plan them',
  localIdNote: 'National ID card or residence permit',
  // Spots too demanding for a family plan (steep climbs, long hikes, extreme activities)
  strenuous: ['mount-sinai', 'colored-canyon', 'luxor-hot-air-balloon', 'blue-hole-dahab', 'ras-abu-galum-blue-lagoon'],
  railBookings: [
    { match: 'Egyptian National Railways', label: 'Egyptian National Railways — check times online; foreign visitors usually buy at the station or through an agent', url: 'https://enr.gov.eg' }
  ],
  modeTips: {
    family: 'Do one big sight in the morning, rest in the heat of the day and go out again after sunset. Ride-hailing cars rarely have child seats, so bring your own if you need one.',
    rentCar: 'Few visitors drive themselves: city traffic is hard and night driving is risky. A car with a driver costs little more and is far easier. If you drive, carry your passport, licence and international permit for checkpoints.',
    taxi: 'Uber, Careem and inDrive show the price first and work in Cairo, Alexandria and some resorts. In Luxor and Aswan agree the full price, waiting time included, before you get in. For a day of temples, hire one driver for the whole day.',
    noCar: 'Trains link Alexandria, Cairo, Luxor and Aswan, and coaches reach the Red Sea and Sinai. The Cairo metro is cheap and avoids the traffic. Domestic flights save a full day on the way to Luxor, Aswan or Sharm El Sheikh.'
  },
  transportSub: {
    taxi: 'Ride-hailing in Cairo, drivers by the day elsewhere',
    train: 'Trains along the Nile, coaches to the sea',
    car: 'A car with a driver is the easier choice'
  },
  budgetNote: 'Rough planning estimates in EGP. The pound moves quickly, and many hotels and tours set prices in US dollars or euros. Excludes international flights, visa fees, shopping and tips.',
  tips: [
    'Read your own government\'s travel advice before you book and again before you fly. North Sinai, the Libyan border and parts of the Western Desert are closed or advised against.',
    'Most big sites take bank cards only. Carry a card that works abroad and a spare, and keep small notes for tips.',
    'Tickets for the Grand Egyptian Museum are sold online only, for a fixed time. Book several days ahead in winter.',
    'Start at opening time, above all in Luxor and Aswan, where summer days pass 40 °C.',
    'Agree the price of every boat, camel, carriage or taxi before you start, and pay at the end.',
    'Do not bring a drone. Never photograph soldiers, police, checkpoints or the Suez Canal.'
  ],

  // ---------------------------------------------------------------------
  // Entry rules for ORDINARY passports, as read in December 2026 and
  // January 2027. Egypt publishes no single English list, so this follows the
  // nationalities shown on the e-Visa portal and published summaries of it:
  //  - e-Visa: 30 US dollars single, 65 multiple in 2026; a government levy rose
  //    by 3 dollars on 1 January 2027, so no price is promised here
  //  - sources disagree about India, so it is sent to the portal to check
  // Rules are checked in order; the first nationality match wins, and '*' is
  // the catch-all.
  // ---------------------------------------------------------------------
  visa: {
    portal: 'https://visa2egypt.gov.eg',
    source: 'from the Egyptian e-Visa portal and published summaries',
    embassyFinder: 'https://www.mfa.gov.eg/en',
    evisaBooking: 'Egypt e-Visa — apply at least 7 days before you fly',
    visaBooking: 'Egypt visa — through an Egyptian embassy or consulate',
    rules: [
      { match: ['EG'], kind: 'exempt', title: 'No visa needed',
        text: 'Egyptian citizens enter freely.' },

      { match: ['BH', 'KW', 'OM', 'SA', 'AE'], kind: 'exempt', title: 'No visa before you travel — GCC citizen',
        text: 'Citizens of Bahrain, Kuwait, Oman, Saudi Arabia and the United Arab Emirates normally receive their entry permission on arrival and may stay longer than other visitors. This covers citizens only: foreign residents of these countries follow the rules for their own passport. Confirm with your airline before you fly.' },

      { match: ['IN'], kind: 'embassy', level: 'warn', title: 'Check the e-Visa portal first',
        text: 'Sources disagree about Indian passports: some list them for the e-Visa, others say a visa from an embassy is needed unless you hold a valid and used visa for the USA, the UK or the Schengen area. Start an application on the official portal to see whether your passport is accepted, or ask the Egyptian embassy before paying for flights.',
        link: 'https://visa2egypt.gov.eg' },

      { match: ['AL', 'AM', 'AR', 'AT', 'AU', 'AZ', 'BA', 'BE', 'BG', 'BO', 'BR', 'BY', 'CA', 'CH', 'CL', 'CN', 'CO', 'CY', 'CZ', 'DE', 'DK', 'EC', 'EE', 'ES', 'FI', 'FR', 'GB', 'GE', 'GR', 'HK', 'HR', 'HU', 'IE', 'IQ', 'IS', 'IT', 'JP', 'KR', 'LT', 'LU', 'LV', 'MC', 'MD', 'ME', 'MK', 'MT', 'MX', 'MY', 'NL', 'NO', 'NZ', 'PE', 'PL', 'PT', 'PY', 'QA', 'RO', 'RS', 'RU', 'SE', 'SG', 'SI', 'SK', 'SM', 'TW', 'UA', 'US', 'UY', 'VA', 'VE', 'VN', 'XK', 'ZA'], kind: 'evisa', title: 'Apply online for the e-Visa',
        text: 'Your nationality is on published lists for the Egyptian e-Visa. Apply on the official portal at least 7 days before you fly. Many nationalities, among them citizens of the UK, the USA, the EU, Canada, Australia and Japan, can also buy a 30-day visa on arrival, in US dollars in cash. Some travellers who stay only in Sharm El Sheikh, Dahab, Nuweiba or Taba for up to 15 days can enter on a free stamp. Your passport must be valid for at least 6 months.' },

      { match: '*', kind: 'embassy', level: 'warn', title: 'Visa required before you travel',
        text: 'Your nationality is not on the e-Visa lists we could read, so plan on a visa from an Egyptian embassy or consulate. Some travellers can get a visa on arrival if they hold a valid and already used visa or a residence permit for the USA, the UK, the Schengen area or a few other countries. People who live in a GCC country hear different answers about this, so ask the Egyptian embassy and your airline before paying for flights.',
        link: 'https://www.mfa.gov.eg/en' }
    ]
  },

  // Routing for trips that start outside the country
  tour: {
    coreNote: 'Your arrival city is already in the plan.',
    core: {
      '*': [['giza', 'giza'], ['cairo_museums', 'cairo'], ['cairo_islamic', 'cairo']],
      LXR: [['luxor_east', 'luxor'], ['luxor_west', 'luxor']],
      ASW: [['aswan', 'aswan']],
      HRG: [['hurghada', 'red-sea']],
      RMF: [['marsa_alam', 'red-sea']],
      SSH: [['sharm', 'south-sinai']],
      HBE: [['alexandria', 'alexandria']]
    },
    extras: [
      { id: 'pyramids', label: 'Cairo & the pyramids', clusters: [['giza', 'giza'], ['cairo_museums', 'cairo']], minDays: 3 },
      { id: 'cairo_old', label: 'Old Cairo — mosques, churches & bazaars', clusters: [['cairo_islamic', 'cairo'], ['cairo_coptic', 'cairo']], minDays: 4 },
      { id: 'luxor', label: 'Luxor — Karnak & the Valley of the Kings', clusters: [['luxor_east', 'luxor'], ['luxor_west', 'luxor']], minDays: 5 },
      { id: 'aswan', label: 'Aswan, Philae & Abu Simbel', clusters: [['aswan', 'aswan'], ['abu_simbel', 'aswan']], minDays: 7 },
      { id: 'nile_temples', label: 'Nile temples between Luxor and Aswan', clusters: [['nile_temples', 'aswan']], minDays: 8 },
      { id: 'dendera', label: 'Dendera & Abydos', clusters: [['dendera_abydos', 'luxor']], minDays: 7 },
      { id: 'alexandria', label: 'Alexandria & the Mediterranean', clusters: [['alexandria', 'alexandria']], minDays: 5 },
      { id: 'saqqara', label: 'Saqqara, Dahshur & Memphis', clusters: [['saqqara', 'giza']], minDays: 4 },
      { id: 'hurghada', label: 'Hurghada & the Red Sea islands', clusters: [['hurghada', 'red-sea']], minDays: 6 },
      { id: 'marsa_alam', label: 'Marsa Alam — turtles & dolphins', clusters: [['marsa_alam', 'red-sea']], minDays: 7 },
      { id: 'sharm', label: 'Sharm El Sheikh & Ras Mohammed', clusters: [['sharm', 'south-sinai']], minDays: 6 },
      { id: 'sinai', label: 'Dahab, Mount Sinai & Saint Catherine', clusters: [['dahab', 'south-sinai'], ['saint_catherine', 'south-sinai']], minDays: 8 },
      { id: 'fayoum', label: 'Fayoum — Whale Valley & lakes', clusters: [['fayoum', 'middle-egypt']], minDays: 7 },
      { id: 'siwa', label: 'Siwa Oasis (long road trip)', clusters: [['siwa', 'western-desert']], minDays: 9 }
    ]
  },

  arrival: {
    CAI: { car: 'Collect your rental car or meet your driver — central Cairo is about 45 minutes away, Giza an hour or more in traffic.', public: 'Use Uber, Careem or a hotel transfer and check the price first; central Cairo is about 45 minutes away.' },
    SPX: { car: 'Collect your rental car or meet your driver — the pyramids are about 40 minutes away.', public: 'Book a hotel transfer or a ride-hailing car; the pyramids are about 40 minutes away.' },
    HBE: { car: 'Collect your rental car — central Alexandria is about an hour away.', public: 'Take a taxi or a booked transfer into Alexandria, about an hour.' },
    LXR: { car: 'Collect your rental car — central Luxor is about 15–20 minutes away.', public: 'Agree a taxi price before you leave the airport, or ask your hotel to collect you (about 20 minutes).' },
    ASW: { car: 'Collect your rental car — central Aswan is about 30 minutes away.', public: 'Agree a taxi price first, or ask your hotel to collect you (about 30 minutes).' },
    HRG: { car: 'Collect your rental car — central Hurghada is about 15 minutes away.', public: 'Most hotels offer a transfer; taxis are easy to find, but agree the price first.' },
    RMF: { car: 'Collect your rental car — Marsa Alam town is about an hour to the south.', public: 'Book a hotel transfer before you fly; there are few taxis.' },
    SSH: { car: 'Collect your rental car — Naama Bay is about 15 minutes away.', public: 'Take a hotel transfer or agree a taxi price first; Naama Bay is about 15 minutes away.' }
  },

  countries: [
    ['AF', 'Afghanistan'], ['AL', 'Albania'], ['DZ', 'Algeria'], ['AD', 'Andorra'], ['AR', 'Argentina'], ['AM', 'Armenia'], ['AU', 'Australia'], ['AT', 'Austria'], ['AZ', 'Azerbaijan'], ['BS', 'Bahamas'], ['BH', 'Bahrain'], ['BD', 'Bangladesh'], ['BB', 'Barbados'], ['BY', 'Belarus'], ['BE', 'Belgium'], ['BO', 'Bolivia'], ['BA', 'Bosnia & Herzegovina'], ['BR', 'Brazil'], ['BN', 'Brunei'], ['BG', 'Bulgaria'], ['KH', 'Cambodia'],
    ['CM', 'Cameroon'], ['CA', 'Canada'], ['CL', 'Chile'], ['CN', 'China'], ['CO', 'Colombia'], ['CR', 'Costa Rica'], ['HR', 'Croatia'], ['CY', 'Cyprus'], ['CZ', 'Czechia'], ['DK', 'Denmark'], ['EC', 'Ecuador'], ['EG', 'Egypt'], ['SV', 'El Salvador'], ['EE', 'Estonia'], ['ET', 'Ethiopia'], ['FJ', 'Fiji'], ['FI', 'Finland'], ['FR', 'France'], ['GE', 'Georgia'], ['DE', 'Germany'],
    ['GH', 'Ghana'], ['GR', 'Greece'], ['GY', 'Guyana'], ['HN', 'Honduras'], ['HK', 'Hong Kong'], ['HU', 'Hungary'], ['IS', 'Iceland'], ['IN', 'India'], ['ID', 'Indonesia'], ['IR', 'Iran'], ['IQ', 'Iraq'], ['IE', 'Ireland'], ['IL', 'Israel'], ['IT', 'Italy'], ['JP', 'Japan'], ['JO', 'Jordan'], ['KZ', 'Kazakhstan'], ['KE', 'Kenya'], ['KI', 'Kiribati'], ['XK', 'Kosovo'],
    ['KW', 'Kuwait'], ['KG', 'Kyrgyzstan'], ['LV', 'Latvia'], ['LB', 'Lebanon'], ['LY', 'Libya'], ['LI', 'Liechtenstein'], ['LT', 'Lithuania'], ['LU', 'Luxembourg'], ['MO', 'Macau'], ['MY', 'Malaysia'], ['MV', 'Maldives'], ['MT', 'Malta'], ['MU', 'Mauritius'], ['MX', 'Mexico'], ['MD', 'Moldova'], ['MC', 'Monaco'], ['MN', 'Mongolia'], ['ME', 'Montenegro'], ['MA', 'Morocco'], ['NR', 'Nauru'],
    ['NP', 'Nepal'], ['NL', 'Netherlands'], ['NZ', 'New Zealand'], ['NG', 'Nigeria'], ['MK', 'North Macedonia'], ['NO', 'Norway'], ['OM', 'Oman'], ['PK', 'Pakistan'], ['PA', 'Panama'], ['PY', 'Paraguay'], ['PE', 'Peru'], ['PH', 'Philippines'], ['PL', 'Poland'], ['PT', 'Portugal'], ['QA', 'Qatar'], ['RO', 'Romania'], ['RU', 'Russia'], ['VC', 'Saint Vincent & the Grenadines'], ['SM', 'San Marino'], ['SA', 'Saudi Arabia'],
    ['SN', 'Senegal'], ['RS', 'Serbia'], ['SC', 'Seychelles'], ['SG', 'Singapore'], ['SK', 'Slovakia'], ['SI', 'Slovenia'], ['SB', 'Solomon Islands'], ['SO', 'Somalia'], ['ZA', 'South Africa'], ['KR', 'South Korea'], ['ES', 'Spain'], ['LK', 'Sri Lanka'], ['SD', 'Sudan'], ['SE', 'Sweden'], ['CH', 'Switzerland'], ['SY', 'Syria'], ['TW', 'Taiwan'], ['TJ', 'Tajikistan'], ['TZ', 'Tanzania'], ['TH', 'Thailand'],
    ['TN', 'Tunisia'], ['TM', 'Turkmenistan'], ['TR', 'Türkiye'], ['UG', 'Uganda'], ['UA', 'Ukraine'], ['AE', 'United Arab Emirates'], ['GB', 'United Kingdom'], ['US', 'United States'], ['UY', 'Uruguay'], ['UZ', 'Uzbekistan'], ['VA', 'Vatican City'], ['VE', 'Venezuela'], ['VN', 'Vietnam'], ['YE', 'Yemen']
  ],

  // One base city per region, with coordinates for distance estimates
  hubs: {
    cairo: { city: 'Cairo', coords: [30.0444, 31.2357], airport: 'CAI' },
    giza: { city: 'Giza', coords: [29.9870, 31.2118], airport: 'CAI' },
    alexandria: { city: 'Alexandria', coords: [31.2001, 29.9187], airport: 'HBE' },
    'delta-canal': { city: 'Tanta', coords: [30.7865, 31.0004], airport: 'CAI' },
    'middle-egypt': { city: 'Fayoum', coords: [29.3084, 30.8428], airport: 'CAI' },
    luxor: { city: 'Luxor', coords: [25.6872, 32.6396], airport: 'LXR' },
    aswan: { city: 'Aswan', coords: [24.0889, 32.8998], airport: 'ASW' },
    'red-sea': { city: 'Hurghada', coords: [27.2579, 33.8116], airport: 'HRG' },
    'south-sinai': { city: 'Sharm El Sheikh', coords: [27.9158, 34.3300], airport: 'SSH' },
    'western-desert': { city: 'Siwa', coords: [29.2032, 25.5195], airport: 'CAI' }
  },

  airports: {
    CAI: { name: 'Cairo International Airport', intl: true, serves: ['cairo', 'giza', 'delta-canal', 'middle-egypt', 'western-desert'] },
    SPX: { name: 'Sphinx International Airport, Giza', intl: true, serves: ['giza', 'cairo'] },
    HBE: { name: 'Borg El Arab Airport, Alexandria', intl: true, serves: ['alexandria'] },
    LXR: { name: 'Luxor International Airport', intl: true, serves: ['luxor'] },
    ASW: { name: 'Aswan International Airport', intl: true, serves: ['aswan'] },
    HRG: { name: 'Hurghada International Airport', intl: true, serves: ['red-sea'] },
    RMF: { name: 'Marsa Alam International Airport', intl: true, serves: ['red-sea'] },
    SSH: { name: 'Sharm El Sheikh International Airport', intl: true, serves: ['south-sinai'] }
  },

  // Links between regions (both directions); the rest are estimated by distance
  corridors: [
    { between: ['cairo', 'giza'], modes: [{ type: 'train', label: 'Cairo Metro line 2, or Uber or Careem (about 30–60 minutes)' }, { type: 'drive', hours: 1 }] },
    { between: ['cairo', 'alexandria'], modes: [{ type: 'train', label: 'Egyptian National Railways train Cairo – Alexandria (about 2.5–3 hours)', url: 'https://enr.gov.eg' }, { type: 'drive', hours: 3 }] },
    { between: ['giza', 'alexandria'], modes: [{ type: 'train', label: 'Egyptian National Railways train from Cairo to Alexandria (about 2.5–3 hours)', url: 'https://enr.gov.eg' }, { type: 'drive', hours: 2.75 }] },
    { between: ['cairo', 'luxor'], modes: [{ type: 'train', label: 'Egyptian National Railways train Cairo – Luxor (about 10 hours by day, or the sleeper)', url: 'https://enr.gov.eg' }, { type: 'flight', hours: 1 }] },
    { between: ['giza', 'luxor'], modes: [{ type: 'train', label: 'Egyptian National Railways train Giza – Luxor (about 10 hours by day, or the sleeper)', url: 'https://enr.gov.eg' }, { type: 'flight', hours: 1 }] },
    { between: ['cairo', 'aswan'], modes: [{ type: 'flight', hours: 1.5 }] },
    { between: ['giza', 'aswan'], modes: [{ type: 'flight', hours: 1.5 }] },
    { between: ['luxor', 'aswan'], modes: [{ type: 'train', label: 'Egyptian National Railways train Luxor – Aswan (about 3–3.5 hours)', url: 'https://enr.gov.eg' }, { type: 'drive', hours: 3.5 }] },
    { between: ['luxor', 'red-sea'], modes: [{ type: 'drive', hours: 4 }] },
    { between: ['cairo', 'red-sea'], modes: [{ type: 'flight', hours: 1 }, { type: 'drive', hours: 5.5 }] },
    { between: ['cairo', 'south-sinai'], modes: [{ type: 'flight', hours: 1 }, { type: 'drive', hours: 7 }] },
    { between: ['cairo', 'middle-egypt'], modes: [{ type: 'drive', hours: 2 }] },
    { between: ['giza', 'middle-egypt'], modes: [{ type: 'drive', hours: 1.75 }] },
    { between: ['cairo', 'western-desert'], modes: [{ type: 'drive', hours: 11, label: 'Coach or car Cairo – Siwa through Marsa Matruh (10–12 hours)' }] },
    { between: ['alexandria', 'western-desert'], modes: [{ type: 'drive', hours: 8, label: 'Coach or car Alexandria – Siwa through Marsa Matruh (about 8 hours)' }] }
  ],

  // Itinerary building blocks: ordered spot ids per area
  clusters: {
    giza: { title: 'The pyramids & the Grand Egyptian Museum', city: 'Giza', minSpots: 2, spots: ['giza-pyramids', 'great-sphinx', 'grand-egyptian-museum'] },
    saqqara: { dayTrip: true, title: 'Saqqara, Dahshur & Memphis', city: 'Giza', minSpots: 2, spots: ['saqqara', 'dahshur', 'memphis-mit-rahina'] },
    cairo_museums: { title: 'Cairo — museums & the Nile', city: 'Cairo', minSpots: 2, spots: ['egyptian-museum-cairo', 'national-museum-egyptian-civilization', 'cairo-tower', 'manial-palace', 'abdeen-palace', 'baron-empain-palace'] },
    cairo_islamic: { title: 'Historic Cairo', city: 'Cairo', minSpots: 2, spots: ['cairo-citadel', 'sultan-hassan-mosque', 'al-rifai-mosque', 'al-muizz-street', 'khan-el-khalili', 'al-azhar-mosque', 'ibn-tulun-mosque', 'al-azhar-park', 'bab-zuwayla', 'bayt-al-suhaymi', 'museum-of-islamic-art-cairo', 'gayer-anderson-museum'] },
    cairo_coptic: { title: 'Old Cairo — the Coptic quarter', city: 'Cairo', spots: ['hanging-church', 'coptic-museum', 'abu-serga-church', 'ben-ezra-synagogue', 'amr-ibn-al-as-mosque', 'nilometer-roda', 'cave-church-mokattam'] },
    alexandria: { title: 'Alexandria', city: 'Alexandria', minSpots: 2, spots: ['bibliotheca-alexandrina', 'qaitbay-citadel', 'catacombs-kom-el-shoqafa', 'pompeys-pillar', 'graeco-roman-museum', 'kom-el-dikka', 'stanley-bridge-corniche', 'montaza-gardens', 'abu-al-abbas-al-mursi-mosque', 'royal-jewelry-museum', 'alexandria-national-museum'] },
    north_coast: { dayTrip: true, title: 'El Alamein', city: 'Alexandria', minSpots: 1, spots: ['el-alamein', 'abu-mena'] },
    rosetta: { dayTrip: true, title: 'Rosetta', city: 'Rosetta', minSpots: 1, spots: ['rosetta-rashid'] },
    natrun: { dayTrip: true, title: 'Monasteries of Wadi El Natrun', city: 'Wadi El Natrun', minSpots: 1, spots: ['wadi-el-natrun-monasteries'] },
    canal: { title: 'The Suez Canal cities', city: 'Ismailia', minSpots: 1, spots: ['ismailia-suez-canal-museum', 'port-said'] },
    fayoum: { title: 'Fayoum — lakes & Whale Valley', city: 'Fayoum', minSpots: 2, spots: ['wadi-al-hitan', 'wadi-el-rayan', 'tunis-village-lake-qarun', 'meidum-pyramid'] },
    minya: { title: 'Minya — rock tombs & Amarna', city: 'Minya', minSpots: 2, spots: ['beni-hasan', 'tell-el-amarna', 'tuna-el-gebel'] },
    luxor_east: { title: 'Luxor — east bank', city: 'Luxor', minSpots: 2, spots: ['karnak-temple', 'luxor-temple', 'luxor-museum', 'avenue-of-sphinxes', 'mummification-museum'] },
    luxor_west: { title: 'Luxor — west bank', city: 'Luxor', minSpots: 2, spots: ['valley-of-the-kings', 'hatshepsut-temple', 'medinet-habu', 'colossi-of-memnon', 'tutankhamun-tomb', 'deir-el-medina', 'ramesseum', 'valley-of-the-queens', 'tombs-of-the-nobles-luxor', 'howard-carter-house', 'luxor-hot-air-balloon'] },
    dendera_abydos: { dayTrip: true, title: 'Dendera & Abydos', city: 'Luxor', spots: ['abydos-temple', 'dendera-temple'] },
    aswan: { title: 'Aswan & the islands', city: 'Aswan', minSpots: 2, spots: ['philae-temple', 'nubian-museum', 'elephantine-island', 'aswan-botanical-garden', 'unfinished-obelisk', 'nubian-village-gharb-soheil', 'aswan-high-dam', 'tombs-of-nobles-aswan', 'sharia-el-souk-aswan', 'kalabsha-temple', 'monastery-saint-simeon'] },
    abu_simbel: { dayTrip: true, title: 'Abu Simbel', city: 'Aswan', minSpots: 1, spots: ['abu-simbel'] },
    nile_temples: { dayTrip: true, title: 'Nile temples — Edfu & Kom Ombo', city: 'Aswan', spots: ['edfu-temple', 'kom-ombo-temple', 'esna-temple', 'el-kab', 'gebel-el-silsila'] },
    hurghada: { title: 'Hurghada & the islands', city: 'Hurghada', minSpots: 2, spots: ['giftun-islands', 'hurghada-old-town-marina', 'el-gouna', 'hurghada-museum', 'hurghada-grand-aquarium', 'safaga'] },
    marsa_alam: { title: 'Marsa Alam', city: 'Marsa Alam', minSpots: 2, spots: ['abu-dabbab', 'samadai-dolphin-house', 'wadi-el-gemal', 'el-quseir'] },
    monasteries_red_sea: { title: 'Desert monasteries of the Red Sea', city: 'Zafarana', spots: ['monastery-saint-anthony', 'monastery-saint-paul'] },
    sharm: { title: 'Sharm El Sheikh', city: 'Sharm El Sheikh', minSpots: 2, spots: ['ras-mohammed', 'naama-bay', 'al-sahaba-mosque-sharm', 'tiran-island-reefs', 'sharm-el-sheikh-museum'] },
    dahab: { title: 'Dahab', city: 'Dahab', minSpots: 2, spots: ['dahab', 'blue-hole-dahab', 'ras-abu-galum-blue-lagoon'] },
    saint_catherine: { title: 'Saint Catherine & Mount Sinai', city: 'Saint Catherine', minSpots: 1, spots: ['saint-catherine-monastery', 'mount-sinai'] },
    nuweiba_taba: { title: 'Nuweiba & Taba', city: 'Nuweiba', spots: ['nuweiba', 'colored-canyon', 'pharaohs-island-taba'] },
    siwa: { title: 'Siwa Oasis', city: 'Siwa', minSpots: 2, spots: ['shali-fortress-siwa', 'temple-of-the-oracle-siwa', 'siwa-salt-lakes', 'cleopatra-spring-siwa', 'great-sand-sea-siwa', 'gebel-al-mawta', 'fatnas-island-siwa'] },
    kharga: { title: 'Kharga & Dakhla', city: 'Kharga', spots: ['hibis-temple-kharga', 'bagawat-necropolis', 'al-qasr-dakhla'] }
  },

  // Rough planning costs in EGP (estimates only — check live prices before booking)
  costs: {
    usd: 54.3,
    // per room per night: [economy, comfort, luxury] each as [low, high]
    lodging: {
      Cairo: [[1000, 2200], [3000, 6500], [9000, 25000]],
      Giza: [[1200, 2500], [3000, 7000], [10000, 30000]],
      Luxor: [[800, 1800], [2200, 5000], [8000, 25000]],
      Aswan: [[900, 2000], [2500, 5500], [8000, 30000]],
      'Sharm El Sheikh': [[1200, 2500], [3500, 7500], [10000, 28000]],
      Hurghada: [[1200, 2500], [3500, 7500], [9000, 25000]],
      default: [[900, 2000], [2500, 5500], [7500, 20000]]
    },
    food: [[300, 600], [800, 1600], [2000, 5000]],         // per person per day
    taxiPerDay: [700, 2200],                               // per vehicle (up to 4 people)
    rentalPerDay: [[1500, 2500], [2500, 4500], [6000, 14000]], // car hire per day by tier (excl. fuel)
    legs: { train: [1000, 4500], flight: [3500, 8000], bus: [250, 900] }, // per person per leg
    fuelPerKm: [1.5, 2.5],
    tickets: { required: [200, 750], partial: [0, 300] }   // per person per spot
  },

  // Where to stay: general area advice per city (no individual hotels are endorsed)
  stay: {
    Cairo: 'Downtown is close to the Egyptian Museum and the metro and has many cheaper hotels. Zamalek and Garden City are greener and quieter, beside the Nile. Hotels near the airport suit short stops only.',
    Giza: 'Hotels in Nazlet el-Samman face the Sphinx and many have roof terraces. The larger resorts are along the desert roads, close to the Grand Egyptian Museum. Central Cairo is an hour away in traffic.',
    Alexandria: 'Stay on or near the Corniche around Raml Station for the old centre, the library and the sea.',
    Luxor: 'The east bank is handy for Luxor Temple, restaurants and the station. The west bank has quiet guesthouses among the fields and is closest to the royal tombs.',
    Aswan: 'The Corniche is the easiest base. Elephantine and the west bank have Nubian guesthouses that you reach by boat.',
    'Abu Simbel': 'There are only a few hotels and Nubian guesthouses. Book ahead for the sun festival in February and October.',
    Hurghada: 'Sakkala and the Marina suit people who like to walk out in the evening. Large beach resorts line the coast to the south, and El Gouna is quieter and smarter.',
    'Marsa Alam': 'Resorts are far apart along the coast, so choose one with a good house reef.',
    'Sharm El Sheikh': 'Naama Bay has the night life, Hadaba and Sharm El Maya are near the Old Market, and Nabq is quiet but windy.',
    Dahab: 'Masbat and the Lighthouse area are in the middle of everything; Laguna is best for wind sports.',
    'Saint Catherine': 'Simple guesthouses, Bedouin camps and the monastery guesthouse. Nights are cold from November to March.',
    Siwa: 'Stay in town near Shali for restaurants and bicycles, or in an eco-lodge among the palms for silence.',
    Fayoum: 'Tunis village has small guesthouses with gardens and lake views.',
    Minya: 'Choose a hotel on the Nile Corniche. Tell it your plans, because police may want to go with visitors.',
    default: 'Pick a hotel near the sights you will visit most, check the free-cancellation terms, and compare the final price including taxes and service.'
  },

  // Which clusters belong to which region (for domestic planning)
  provinceClusters: {
    cairo: ['cairo_museums', 'cairo_islamic', 'cairo_coptic'],
    giza: ['giza', 'saqqara'],
    alexandria: ['alexandria', 'north_coast'],
    'delta-canal': ['rosetta', 'natrun', 'canal'],
    'middle-egypt': ['fayoum', 'minya'],
    luxor: ['luxor_east', 'luxor_west', 'dendera_abydos'],
    aswan: ['aswan', 'abu_simbel', 'nile_temples'],
    'red-sea': ['hurghada', 'marsa_alam', 'monasteries_red_sea'],
    'south-sinai': ['sharm', 'dahab', 'saint_catherine', 'nuweiba_taba'],
    'western-desert': ['siwa', 'kharga']
  }
});
