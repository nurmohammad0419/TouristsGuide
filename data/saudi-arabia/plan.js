/*
 * Saudi Arabia — Tour Planner data
 * ---------------------------------------------------------------
 * Used by js/planner.js. Everything here is editable:
 *   visa      : entry rules by nationality / residence
 *   airports  : international gateways and the provinces they serve
 *   hubs      : one base city per province (for distances & routing)
 *   corridors : intercity rail / flight links between hubs
 *   templates : ordered spot lists the planner draws from
 * Rules change often — keep the "reviewed" date current.
 */
TG.registerPlanner('saudi-arabia', {
  reviewed: 'November 2026',
  // Extra trip guide (weather, prayer times, events, packing, driving, food, SIM...) in plan-guide.js
  guide: true,

  // Travel partner: flight search + hotel booking.
  // TURNED OFF until the partner site fully supports ticket and hotel booking.
  // To switch it back on, set enabled: true — nothing else needs changing.
  partner: {
    enabled: false,
    name: 'FeniTravels',
    home: 'https://fenitravels.com',
    flights: 'https://fenitravels.com/search/results?origin={from}&destination={to}&departureDate={depart}&returnDate={return}&cabinClass=economy&adults={adults}&children=0&infants=0',
    hotels: 'https://fenitravels.com/search/hotels?city={citycode}&checkIn={checkin}&checkOut={checkout}&rooms={rooms}&adults={adults}&children=0',
    // Planner city name -> FeniTravels city code
    cityCodes: {"Makkah": "MAK", "Madinah": "MED", "Riyadh": "RUH", "Jeddah": "JED", "Dammam": "DMM", "Khobar": "DMM", "Dhahran": "DMM", "Abha": "AHB", "AlUla": "ULH", "Taif": "TIF", "Tabuk": "TUU", "Hail": "HAS", "Jazan": "GIZ", "Najran": "EAM", "Buraidah": "ELQ", "Unaizah": "ELQ", "Sakaka": "AJF", "Hofuf": "HOF", "Yanbu": "YNB", "Umluj": "ULH"},
    // Airports FeniTravels can search: [code, city, ISO country]
    airports: [["RUH","Riyadh","SA"],["JED","Jeddah","SA"],["DMM","Dammam","SA"],["MED","Madinah","SA"],["AHB","Abha","SA"],["TUU","Tabuk","SA"],["TIF","Taif","SA"],["ELQ","Qassim","SA"],["GIZ","Jazan","SA"],["HAS","Hail","SA"],["ULH","AlUla","SA"],["YNB","Yanbu","SA"],["HOF","Al-Ahsa","SA"],["EAM","Najran","SA"],["AJF","Al Jouf","SA"],["NUM","NEOM","SA"],["DXB","Dubai","AE"],["AUH","Abu Dhabi","AE"],["SHJ","Sharjah","AE"],["DOH","Doha","QA"],["BAH","Manama","BH"],["KWI","Kuwait City","KW"],["MCT","Muscat","OM"],["SLL","Salalah","OM"],["AMM","Amman","JO"],["BEY","Beirut","LB"],["DAM","Damascus","SY"],["BGW","Baghdad","IQ"],["BSR","Basra","IQ"],["EBL","Erbil","IQ"],["ADE","Aden","YE"],["SAH","Sana'a","YE"],["CAI","Cairo","EG"],["HBE","Alexandria","EG"],["SSH","Sharm El Sheikh","EG"],["HRG","Hurghada","EG"],["LXR","Luxor","EG"],["KRT","Khartoum","SD"],["PZU","Port Sudan","SD"],["ADD","Addis Ababa","ET"],["NBO","Nairobi","KE"],["DAR","Dar es Salaam","TZ"],["MGQ","Mogadishu","SO"],["JIB","Djibouti","DJ"],["CMN","Casablanca","MA"],["RAK","Marrakesh","MA"],["TUN","Tunis","TN"],["ALG","Algiers","DZ"],["LOS","Lagos","NG"],["JNB","Johannesburg","ZA"],["IST","Istanbul","TR"],["SAW","Istanbul","TR"],["AYT","Antalya","TR"],["ESB","Ankara","TR"],["TZX","Trabzon","TR"],["GYD","Baku","AZ"],["TBS","Tbilisi","GE"],["IKA","Tehran","IR"],["KHI","Karachi","PK"],["LHE","Lahore","PK"],["ISB","Islamabad","PK"],["PEW","Peshawar","PK"],["MUX","Multan","PK"],["SKT","Sialkot","PK"],["LYP","Faisalabad","PK"],["KBL","Kabul","AF"],["DEL","Delhi","IN"],["BOM","Mumbai","IN"],["HYD","Hyderabad","IN"],["COK","Kochi","IN"],["CCJ","Kozhikode","IN"],["TRV","Thiruvananthapuram","IN"],["MAA","Chennai","IN"],["BLR","Bengaluru","IN"],["LKO","Lucknow","IN"],["AMD","Ahmedabad","IN"],["CCU","Kolkata","IN"],["DAC","Dhaka","BD"],["CGP","Chattogram","BD"],["ZYL","Sylhet","BD"],["KTM","Kathmandu","NP"],["CMB","Colombo","LK"],["MLE","Mal\\xe9","MV"],["MNL","Manila","PH"],["CEB","Cebu","PH"],["CGK","Jakarta","ID"],["SUB","Surabaya","ID"],["DPS","Bali","ID"],["KUL","Kuala Lumpur","MY"],["PEN","Penang","MY"],["SIN","Singapore","SG"],["BKK","Bangkok","TH"],["HKT","Phuket","TH"],["SGN","Ho Chi Minh City","VN"],["HAN","Hanoi","VN"],["HKG","Hong Kong","HK"],["PEK","Beijing","CN"],["PVG","Shanghai","CN"],["CAN","Guangzhou","CN"],["NRT","Tokyo","JP"],["ICN","Seoul","KR"],["TAS","Tashkent","UZ"],["ALA","Almaty","KZ"],["LHR","London","GB"],["MAN","Manchester","GB"],["CDG","Paris","FR"],["FRA","Frankfurt","DE"],["MUC","Munich","DE"],["AMS","Amsterdam","NL"],["BRU","Brussels","BE"],["MAD","Madrid","ES"],["BCN","Barcelona","ES"],["FCO","Rome","IT"],["MXP","Milan","IT"],["VIE","Vienna","AT"],["ZRH","Zurich","CH"],["GVA","Geneva","CH"],["ATH","Athens","GR"],["CPH","Copenhagen","DK"],["ARN","Stockholm","SE"],["SJJ","Sarajevo","BA"],["SVO","Moscow","RU"],["JFK","New York","US"],["IAD","Washington","US"],["ORD","Chicago","US"],["IAH","Houston","US"],["LAX","Los Angeles","US"],["YYZ","Toronto","CA"],["SYD","Sydney","AU"],["MEL","Melbourne","AU"]]
  },

  country: 'SA',
  currency: 'SAR',
  defaultAirport: 'RUH',
  bus: { label: 'SAPTCO intercity bus', url: 'https://www.saptco.com.sa' },
  rideHailing: 'Uber / Careem / taxis',
  passportNote: 'Passport valid for at least 6 months',
  insuranceNote: 'Travel insurance (included with the eVisa fee)',
  localIdNote: 'National ID / Iqama',
  cityFlightHint: { AlUla: 'flights to AlUla (ULH) also available' },
  // Spots too demanding for a family plan (long climbs, caves, off-road desert)
  strenuous: ['jabal-al-nour', 'jabal-thawr', 'edge-of-the-world', 'umm-jarsan', 'dahl-heet', 'wadi-lajab',
    'habala', 'jabal-aja', 'uruq-bani-maarid', 'al-faw', 'hisma-desert', 'jabal-al-lawz'],
  railBookings: [
    { match: 'Haramain', label: 'Haramain High Speed Railway tickets (book ahead on busy days)', url: 'https://sar.hhr.sa' },
    { match: 'SAR ', label: 'SAR train tickets', url: 'https://www.sar.com.sa' }
  ],
  tips: ['plan.tip.prayer', 'plan.tip.weather'],
  modeTips: { family: 'plan.tip.family', rentCar: 'plan.tip.rentCar', taxi: 'plan.tip.taxi', noCar: 'plan.tip.noCar' },
  transportSub: {
    taxi: 'Uber / Careem everywhere; no licence needed',
    train: 'Haramain & SAR trains between cities',
    car: 'Freedom for desert & mountain spots'
  },
  budgetNote: 'Rough planning estimates in SAR. Prices swing with Ramadan, Hajj, school holidays and events. Excludes international flights, visa and insurance fees, shopping and tips.',

  // ---------------------------------------------------------------------
  // Entry rules for ORDINARY (tourist) passports, checked in order; '*' is
  // the catch-all. Reviewed November 2026.
  //
  // SOURCE NOTE: the official portal (visa.visitsaudi.com) blocks automated
  // reading and ksavisa.sa is a JavaScript shell, so this list was built from
  // the Wikipedia "Visa policy of Saudi Arabia" article rather than from the
  // portal itself. Treat it as indicative and send travellers to the portal,
  // which every verdict links to.
  // ---------------------------------------------------------------------
  visa: {
    portal: 'https://visa.visitsaudi.com',
    source: 'compiled from secondary sources — the official portal blocks automated checks',
    embassyFinder: 'https://www.mofa.gov.sa',
    evisaBooking: 'Tourist eVisa (apply online before departure)',
    visaBooking: 'Visit visa via the Saudi embassy or an authorised agent',
    // Residence permits that open the online eVisa to other nationalities
    qualifyingDocs: {
      label: 'residence in a GCC country, or a valid US, UK or Schengen visa that has already been used once',
      viaResidence: 'your GCC residence',
      viaVisa: 'the US, UK or Schengen visa you ticked above',
      countries: ['AE', 'BH', 'KW', 'OM', 'QA']
    },
    visaHolder: { of: 'a valid US, UK or Schengen visa that has been used at least once' },
    rules: [
      { match: ['SA'], kind: 'exempt', title: 'No visa needed',
        text: 'Saudi citizens enter freely.' },

      { match: ['AE', 'BH', 'KW', 'OM', 'QA'], kind: 'exempt', title: 'No visa needed — GCC citizen',
        text: 'Citizens of Bahrain, Kuwait, Oman, Qatar and the UAE have freedom of movement in Saudi Arabia and may enter with a national ID card.' },

      { match: ['AD', 'AL', 'AT', 'AU', 'AZ', 'BA', 'BB', 'BE', 'BG', 'BN', 'BS', 'CA', 'CH', 'CN', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GB', 'GD', 'GE', 'GR', 'GY', 'HK', 'HR', 'HU', 'IE', 'IS', 'IT', 'JP', 'KG', 'KN', 'KR', 'KZ', 'LI', 'LT', 'LU', 'LV', 'MC', 'ME', 'MK', 'MO', 'MT', 'MU', 'MV', 'MX', 'MY', 'NL', 'NO', 'NZ', 'PA', 'PL', 'PT', 'RO', 'RS', 'RU', 'SC', 'SE', 'SG', 'SI', 'SK', 'SM', 'TH', 'TJ', 'TR', 'TW', 'UA', 'US', 'UZ', 'XK', 'ZA'], kind: 'evisa', title: 'Eligible for the tourist eVisa',
        text: 'Apply online before you fly, or get the eVisa on arrival at a major airport — applying online first is safer and usually cheaper. The tourist visa is valid for one year, multiple entry, with up to 90 days per stay, and the fee includes compulsory health insurance. It also allows Umrah outside the Hajj season. Your passport must be valid for at least 6 months.' },

      { match: ['BD', 'EG', 'ID', 'IN', 'JO', 'PK'], kind: 'cond',
        titleOk: 'eVisa through your residence or visa — or through a tour package',
        textOk: 'Your nationality cannot apply for the Saudi eVisa on nationality alone, but {how} qualifies you to apply online. Carry that document with you. A US, UK or Schengen visa only counts if you have already used it to enter that country, and that route is normally offered only when you fly with a Saudi-based airline such as Saudia, flynas or flyadeal. Your nationality can also get an eVisa by buying a qualifying package from an approved Saudi tourism provider.',
        titleNo: 'eVisa only through a tour package, a GCC residence or a used US/UK/Schengen visa',
        textNo: 'Your nationality cannot apply for the Saudi eVisa on nationality alone. Three routes are open to you: buy a qualifying package from an approved Saudi tourism provider (the package eVisa, introduced in 2026); hold residence in a GCC country and apply online; or hold a valid US, UK or Schengen visa that you have already used at least once, which is normally only accepted when flying with a Saudi-based airline such as Saudia, flynas or flyadeal. Otherwise apply for a visit visa at the Saudi embassy or through an authorised agent. For Umrah, use the Nusuk platform or a licensed Umrah agent instead.' },

      { match: '*', kind: 'cond',
        titleOk: 'Eligible for the tourist eVisa through your residence or visa',
        textOk: 'Your nationality is not on the direct eVisa list, but {how} qualifies you to apply online. Carry that document with you, plus a passport valid for at least 6 months. A US, UK or Schengen visa only counts if you have already used it to enter that country, and that route is normally offered only when you fly with a Saudi-based airline such as Saudia, flynas or flyadeal.',
        titleNo: 'Visa required in advance',
        textNo: 'Your nationality is not on the direct eVisa list. You would qualify to apply online if you held {doc} — set your country of residence above, or tick the box, if that applies to you. Otherwise apply for a visit visa at the Saudi embassy or through an authorised agent before travelling. For Umrah, use the Nusuk platform or a licensed Umrah agent instead.' }
    ]
  },

  // Pilgrimage routing. Remove this whole block and the planner stops asking about religion.
  faith: {
    permitUrl: 'https://www.nusuk.sa',
    visaBooking: 'Umrah visa via the Nusuk platform or a licensed Umrah agent',
    ritualCluster: 'makkah_umrah',
    ritualSpot: 'masjid-al-haram',
    recommendAirport: 'JED',
    altAirport: 'MED',
    altAirportNote: 'Start in Madinah instead',
    permitLabel: 'Umrah visa (Nusuk)',
    muslimSub: 'Umrah first, then Makkah & Madinah ziyarat',
    nonMuslimSub: 'Makkah is closed to non-Muslims; the rest of the country is open',
    ihramFromProv: 'madinah',
    ihramNote: 'If you are performing Umrah, many pilgrims bathe and put on ihram at their Madinah hotel, then make the intention (niyyah) at or before the miqat of Dhul Hulayfah (Abyar Ali) — ask your Umrah agent or check the Nusuk app for the exact steps.',
    extrasCoreNote: 'Makkah and Madinah are already in your plan.',
    tipRitual: 'plan.tip.umrahFirst',
    tipOther: 'plan.tip.nonMuslim',
    permits: [
      { spot: 'masjid-al-haram', label: 'Free Umrah permit — book a time slot in the Nusuk app' },
      { spot: 'masjid-an-nabawi', label: 'Al-Rawdah visit permit (only if you want to pray in the Rawdah) — Nusuk app' }
    ],
    docs: [
      { when: 'ritual', text: 'Nusuk app installed and account created (for the Umrah permit)' },
      { when: 'notRitual', spot: 'masjid-an-nabawi', text: 'Nusuk app (only if you want a Rawdah visit permit)' },
      { when: 'ritual', text: 'Ihram clothing for Umrah (men: two unstitched white cloths) / loose modest clothing (women)' }
    ],
    // The two holy cities lead the trip; arriving at MED flips the order.
    route: {
      a: [['makkah_umrah', 'makkah'], ['makkah_ziyarat', 'makkah']],
      b: [['madinah_core', 'madinah'], ['madinah_ziyarat', 'madinah']],
      startWhenAirport: ['MED'],
      insert: [{ id: 'jeddah', cluster: ['jeddah', 'makkah'], at: 2 }]
    }
  },

  // Routing for trips that start outside the country
  tour: {
    coreNote: 'Your arrival city is already in the plan.',
    core: {
      '*': [['jeddah', 'makkah']],
      RUH: [['riyadh', 'riyadh']],
      DMM: [['eastern_metro', 'eastern']],
      AHB: [['asir', 'asir']]
    },
    extras: [
      { id: 'jeddah', label: 'Jeddah (Al-Balad, Red Sea)', clusters: [['jeddah', 'makkah']], minDays: 9, minDaysFaith: 7 },
      { id: 'riyadh', label: 'Riyadh & Diriyah', clusters: [['riyadh', 'riyadh']], minDays: 9, minDaysFaith: 12 },
      { id: 'riyadh_day', label: 'Day trips from Riyadh', clusters: [['riyadh_day', 'riyadh']], minDays: 4, airports: ['RUH'] },
      { id: 'taif', label: 'Taif mountains & roses', clusters: [['taif', 'makkah']], minDays: 4, minDaysFaith: 10 },
      { id: 'alula', label: 'AlUla & Hegra', clusters: [['alula', 'madinah']], minDays: 6, minDaysFaith: 9 },
      { id: 'eastern', label: 'Eastern Province (Al-Ahsa, Khobar)', clusters: [['eastern_metro', 'eastern'], ['alahsa', 'eastern']], minDays: 10 },
      { id: 'asir', label: 'Asir mountains (Abha)', clusters: [['asir', 'asir']], minDays: 10 }
    ]
  },

  // What to do on landing, per arrival airport
  arrival: {
    JED: {
      car: 'Collect your rental car — Jeddah city centre is about 30 minutes away.',
      public: 'Taxi or ride-hailing to Jeddah city centre (about 30 minutes).',
      pilgrim: 'Take the Haramain High Speed Railway from the airport station straight to Makkah (about 1 h) or a taxi / ride-hailing (about 1 h 15 min). If you are performing Umrah, enter ihram at the airport or on the plane before passing the miqat.',
      pilgrimCar: 'Collect your rental car and drive to Makkah (about 1 h 15 min via Highway 40); non-residents must park at the edge of the city and use the Haram buses.'
    },
    MED: {
      car: 'Collect your rental car — central Madinah is about 20 minutes away.',
      public: 'Taxi or ride-hailing to the Prophet\'s Mosque area (about 20 minutes).',
      pilgrim: 'Taxi or ride-hailing to the Prophet\'s Mosque area (about 20 minutes). You will enter ihram later, at the Dhul Hulayfah (Abyar Ali) miqat, when you travel on to Makkah.',
      pilgrimCar: 'Collect your rental car — central Madinah is about 20 minutes away. You will enter ihram later, at the Dhul Hulayfah (Abyar Ali) miqat, when you travel on to Makkah.'
    },
    RUH: { car: 'Collect your rental car — central Riyadh is about 35 minutes away.', public: 'Riyadh Metro (airport line) or taxi / ride-hailing to the city (about 35 minutes).' },
    DMM: { car: 'Collect your rental car — Dammam is about 40 minutes, Khobar about 50 minutes.', public: 'Taxi or ride-hailing to Dammam / Khobar (40–50 minutes).' },
    AHB: { car: 'Collect your rental car — Abha city is about 20 minutes away.', public: 'Taxi to Abha city (about 20 minutes).' },
    GIZ: { car: 'Taxi to Jazan city (about 15 minutes).', public: 'Taxi to Jazan city (about 15 minutes).' }
  },


  countries: [
    ['AF', 'Afghanistan'], ['AL', 'Albania'], ['DZ', 'Algeria'], ['AD', 'Andorra'], ['AR', 'Argentina'], ['AU', 'Australia'], ['AT', 'Austria'], ['AZ', 'Azerbaijan'], ['BH', 'Bahrain'], ['BD', 'Bangladesh'], ['BE', 'Belgium'], ['BA', 'Bosnia & Herzegovina'], ['BR', 'Brazil'], ['BN', 'Brunei'], ['BG', 'Bulgaria'], ['KH', 'Cambodia'], ['CM', 'Cameroon'], ['CA', 'Canada'], ['CL', 'Chile'], ['CN', 'China'], ['CO', 'Colombia'], ['HR', 'Croatia'], ['CY', 'Cyprus'], ['CZ', 'Czechia'], ['DK', 'Denmark'], ['EG', 'Egypt'], ['EE', 'Estonia'], ['ET', 'Ethiopia'], ['FI', 'Finland'], ['FR', 'France'], ['GE', 'Georgia'], ['DE', 'Germany'], ['GH', 'Ghana'], ['GR', 'Greece'], ['HK', 'Hong Kong'], ['HU', 'Hungary'], ['IS', 'Iceland'], ['IN', 'India'], ['ID', 'Indonesia'], ['IR', 'Iran'], ['IQ', 'Iraq'], ['IE', 'Ireland'], ['IT', 'Italy'], ['JP', 'Japan'], ['JO', 'Jordan'], ['KZ', 'Kazakhstan'], ['KE', 'Kenya'], ['KW', 'Kuwait'], ['KG', 'Kyrgyzstan'], ['LV', 'Latvia'], ['LB', 'Lebanon'], ['LY', 'Libya'], ['LI', 'Liechtenstein'], ['LT', 'Lithuania'], ['LU', 'Luxembourg'], ['MO', 'Macau'], ['MY', 'Malaysia'], ['MV', 'Maldives'], ['MT', 'Malta'], ['MU', 'Mauritius'], ['MX', 'Mexico'], ['MD', 'Moldova'], ['MC', 'Monaco'], ['ME', 'Montenegro'], ['MA', 'Morocco'], ['NP', 'Nepal'], ['NL', 'Netherlands'], ['NZ', 'New Zealand'], ['NG', 'Nigeria'], ['MK', 'North Macedonia'], ['NO', 'Norway'], ['OM', 'Oman'], ['PK', 'Pakistan'], ['PA', 'Panama'], ['PH', 'Philippines'], ['PL', 'Poland'], ['PT', 'Portugal'], ['QA', 'Qatar'], ['RO', 'Romania'], ['RU', 'Russia'], ['SM', 'San Marino'], ['SA', 'Saudi Arabia'], ['SN', 'Senegal'], ['RS', 'Serbia'], ['SC', 'Seychelles'], ['SG', 'Singapore'], ['SK', 'Slovakia'], ['SI', 'Slovenia'], ['SO', 'Somalia'], ['ZA', 'South Africa'], ['KR', 'South Korea'], ['ES', 'Spain'], ['LK', 'Sri Lanka'], ['SD', 'Sudan'], ['SE', 'Sweden'], ['CH', 'Switzerland'], ['SY', 'Syria'], ['TW', 'Taiwan'], ['TJ', 'Tajikistan'], ['TZ', 'Tanzania'], ['TH', 'Thailand'], ['TN', 'Tunisia'], ['TR', 'Türkiye'], ['TM', 'Turkmenistan'], ['UG', 'Uganda'], ['UA', 'Ukraine'], ['AE', 'United Arab Emirates'], ['GB', 'United Kingdom'], ['US', 'United States'], ['UZ', 'Uzbekistan'], ['VA', 'Vatican City'], ['VN', 'Vietnam'], ['YE', 'Yemen']
  ],

  // One base city per province, with coordinates for distance estimates
  hubs: {
    makkah: { city: 'Jeddah', coords: [21.5433, 39.1728], airport: 'JED' },
    madinah: { city: 'Madinah', coords: [24.4672, 39.6111], airport: 'MED' },
    riyadh: { city: 'Riyadh', coords: [24.7136, 46.6753], airport: 'RUH' },
    eastern: { city: 'Dammam', coords: [26.4207, 50.0888], airport: 'DMM' },
    asir: { city: 'Abha', coords: [18.2164, 42.5053], airport: 'AHB' },
    qassim: { city: 'Buraidah', coords: [26.3260, 43.9750], airport: 'ELQ' },
    tabuk: { city: 'Tabuk', coords: [28.3838, 36.5550], airport: 'TUU' },
    hail: { city: 'Hail', coords: [27.5219, 41.6907], airport: 'HAS' },
    jazan: { city: 'Jazan', coords: [16.8892, 42.5511], airport: 'GIZ' },
    najran: { city: 'Najran', coords: [17.4924, 44.1277], airport: 'EAM' },
    bahah: { city: 'Al-Bahah', coords: [20.0129, 41.4677], airport: 'ABT' },
    'northern-borders': { city: 'Arar', coords: [30.9753, 41.0381], airport: 'RAE' },
    jawf: { city: 'Sakaka', coords: [29.9697, 40.2064], airport: 'AJF' }
  },

  airports: {
    JED: { name: 'King Abdulaziz International Airport, Jeddah', intl: true, serves: ['makkah'] },
    MED: { name: 'Prince Mohammad bin Abdulaziz International Airport, Madinah', intl: true, serves: ['madinah'] },
    RUH: { name: 'King Khalid International Airport, Riyadh', intl: true, serves: ['riyadh', 'qassim'] },
    DMM: { name: 'King Fahd International Airport, Dammam', intl: true, serves: ['eastern'] },
    AHB: { name: 'Abha International Airport', intl: true, serves: ['asir', 'bahah'] },
    ULH: { name: 'AlUla International Airport', intl: false, serves: [] },
    ELQ: { name: 'Prince Naif bin Abdulaziz Airport, Qassim', intl: false, serves: ['qassim'] },
    TUU: { name: 'Tabuk Regional Airport', intl: false, serves: ['tabuk'] },
    HAS: { name: 'Hail Airport', intl: false, serves: ['hail'] },
    GIZ: { name: 'King Abdullah bin Abdulaziz Airport, Jazan', intl: true, serves: ['jazan'] },
    EAM: { name: 'Najran Airport', intl: false, serves: ['najran'] },
    ABT: { name: 'King Saud bin Abdulaziz Airport, Al-Bahah', intl: false, serves: ['bahah'] },
    RAE: { name: 'Arar Airport', intl: false, serves: ['northern-borders'] },
    AJF: { name: 'Al-Jouf Airport, Sakaka', intl: false, serves: ['jawf'] }
  },

  // Intercity links between provinces (both directions)
  corridors: [
    { between: ['makkah', 'madinah'], modes: [{ type: 'train', label: 'Haramain High Speed Railway (Jeddah / Makkah → Madinah, about 2–2.5 h)', url: 'https://sar.hhr.sa' }, { type: 'drive', hours: 4.5 }, { type: 'flight', label: 'Flights JED → MED (1 h)' }] },
    { between: ['riyadh', 'eastern'], modes: [{ type: 'train', label: 'SAR train Riyadh → Hofuf → Dammam (about 3–4 h)', url: 'https://www.sar.com.sa' }, { type: 'drive', hours: 4 }, { type: 'flight', label: 'Flights RUH → DMM (1 h)' }] },
    { between: ['riyadh', 'qassim'], modes: [{ type: 'train', label: 'SAR North train Riyadh → Qassim (about 3 h)', url: 'https://www.sar.com.sa' }, { type: 'drive', hours: 3.5 }] },
    { between: ['riyadh', 'hail'], modes: [{ type: 'train', label: 'SAR North train Riyadh → Hail (about 5 h)', url: 'https://www.sar.com.sa' }, { type: 'drive', hours: 6.5 }, { type: 'flight', label: 'Flights RUH → HAS (1.5 h)' }] },
    { between: ['riyadh', 'jawf'], modes: [{ type: 'train', label: 'SAR North train Riyadh → Al-Jouf (about 8 h)', url: 'https://www.sar.com.sa' }, { type: 'flight', label: 'Flights RUH → AJF (1.5 h)' }, { type: 'drive', hours: 10 }] },
    { between: ['qassim', 'hail'], modes: [{ type: 'train', label: 'SAR North train Qassim → Hail (about 2 h)', url: 'https://www.sar.com.sa' }, { type: 'drive', hours: 3 }] },
    { between: ['madinah', 'tabuk'], modes: [{ type: 'drive', hours: 7, label: 'Drive via AlUla and Tayma (about 7 h)' }, { type: 'flight', label: 'Flights MED → TUU (1.5 h)' }] },
    { between: ['makkah', 'asir'], modes: [{ type: 'flight', label: 'Flights JED → AHB (1.5 h)' }, { type: 'drive', hours: 7 }] },
    { between: ['makkah', 'bahah'], modes: [{ type: 'drive', hours: 5, label: 'Drive Jeddah / Taif → Al-Bahah (about 5 h)' }, { type: 'flight', label: 'Flights JED → ABT (1 h)' }] },
    { between: ['asir', 'jazan'], modes: [{ type: 'drive', hours: 3 }] },
    { between: ['asir', 'najran'], modes: [{ type: 'drive', hours: 4 }] },
    { between: ['asir', 'bahah'], modes: [{ type: 'drive', hours: 4, label: 'Scenic mountain road via Tanomah and Al-Namas (about 4 h)' }] },
    { between: ['tabuk', 'jawf'], modes: [{ type: 'drive', hours: 5 }] },
    { between: ['hail', 'jawf'], modes: [{ type: 'train', label: 'SAR North train Hail → Al-Jouf (about 3 h)', url: 'https://www.sar.com.sa' }, { type: 'drive', hours: 5 }] },
    { between: ['jawf', 'northern-borders'], modes: [{ type: 'drive', hours: 4 }] },
    { between: ['hail', 'northern-borders'], modes: [{ type: 'drive', hours: 5 }] },
    { between: ['eastern', 'riyadh'], modes: [] }
  ],

  // Travel hub for a few spots that are far from their province hub
  spotHubs: {
    hegra: 'AlUla', 'elephant-rock': 'AlUla', maraya: 'AlUla', 'alula-old-town': 'AlUla', 'dadan-jabal-ikmah': 'AlUla', sharaan: 'AlUla', gharameel: 'AlUla', 'harrat-viewpoint': 'AlUla', 'rainbow-rock': 'AlUla',
    'al-ahsa-oasis': 'Al-Ahsa', 'jabal-al-qarah': 'Al-Ahsa', 'ibrahim-palace': 'Al-Ahsa', 'jawatha-mosque': 'Al-Ahsa', 'qaisariya-souq': 'Al-Ahsa', 'yellow-lake': 'Al-Ahsa', uqair: 'Al-Ahsa'
  },

  // Itinerary building blocks: ordered spot ids per city cluster
  clusters: {
    makkah_umrah: { title: 'Makkah — Umrah & the Haram', city: 'Makkah', muslimsOnly: true, minSpots: 1, spots: ['masjid-al-haram', 'clock-tower-museum'] },
    makkah_ziyarat: { title: 'Makkah — Ziyarat (historic sites)', city: 'Makkah', muslimsOnly: true, spots: ['jabal-al-nour', 'jabal-thawr', 'arafat-mina', 'jannat-al-mualla', 'jabal-khandama', 'masjid-al-bayah', 'kiswa-complex', 'masjid-aisha', 'masjid-jiranah', 'mecca-museum'] },
    madinah_core: { title: 'Madinah — The Prophet\'s Mosque & nearby', city: 'Madinah', minSpots: 1, spots: ['masjid-an-nabawi', 'al-baqi', 'masjid-ghamama', 'masjid-abu-bakr-omar', 'sira-quran-exhibition', 'hejaz-railway-museum', 'dar-al-madinah'] },
    madinah_ziyarat: { title: 'Madinah — Ziyarat', city: 'Madinah', spots: ['quba-mosque', 'bani-unayf-mosque-musabbih', 'al-faqir-well-salman-al-farsi', 'al-ihn-well-al-yusayrah', 'aris-well-bir-al-khatam', 'ethiq-well-bustan-al-mustadal', 'al-sirah-journey-to-quba', 'quba-castle-madinah', 'bani-waqif-fort', 'masjid-al-jumuah', 'masjid-qiblatain', 'masjid-al-ijabah', 'masjid-al-suqya', 'miqat-dhul-hulayfah', 'seven-mosques', 'cave-of-bani-haram', 'mount-uhud', 'masjid-al-fash', 'madinah-dates-market', 'wadi-al-jinn', 'as-safiyyah-museum-park', 'mount-al-rumah', 'mount-ayr', 'wadi-al-aqiq-madinah', 'thaniyat-al-wada'] },
    jeddah: { title: 'Jeddah', city: 'Jeddah', spots: ['historic-jeddah', 'king-fahd-fountain', 'tayebat-museum', 'red-sea-museum', 'house-of-islamic-arts', 'obhur', 'fakieh-aquarium', 'silver-sands-jeddah', 'al-shallal-theme-park', 'prince-majid-park', 'fayhaa-park-jeddah', 'jeddah-yacht-club-marina'] },
    taif: { title: 'Taif', city: 'Taif', spots: ['taif-al-hada', 'al-hada-cable-car', 'taif-rose-factory', 'al-rudaf-park', 'king-abdullah-park-taif', 'shubra-palace', 'al-shareef-museum', 'kaki-palace', 'miqat-wadi-mahram', 'daka-mountain', 'souq-okaz', 'al-wahbah-crater', 'al-arfa-castle'] },
    riyadh: { title: 'Riyadh', city: 'Riyadh', spots: ['at-turaif', 'bujairi-terrace', 'masmak-fort', 'qasr-al-hukm', 'souq-al-zal', 'souq-al-thumairi', 'souq-taibah', 'national-museum', 'murabba-palace', 'diplomatic-quarter', 'kingdom-centre', 'al-faisaliah', 'kafd', 'boulevard-city', 'boulevard-world', 'kingdom-arena', 'riyadh-season-pop-ups', 'roshn-front', 'salam-park', 'al-watan-park', 'riyadh-zoo', 'saqr-aljazirah', 'king-salman-science-oasis', 'naila-art-gallery', 'snow-city-othaim', 'wadi-hanifa', 'al-masani-lake-park', 'najd-oasis-walkway', 'shuaib-umm-qasr', 'wadi-namar', 'edge-of-the-world', 'red-sands', 'thumamah', 'dahl-heet', 'al-badia-palace'] },
    riyadh_day: { dayTrip: true, title: 'Day trips from Riyadh', city: 'Riyadh', spots: ['ushaiger', 'shaqra', 'thadiq-ghamra', 'al-gharabah-mountain-trail', 'sadus', 'al-qasab', 'al-ghat', 'al-majmaah-marqab', 'az-zulfi', 'rawdat-khuraim', 'rawdat-al-tanhat', 'rawdat-al-khararah', 'al-kharj-water-tower', 'qiddiya-six-flags', 'al-faw', 'uruq-bani-maarid', 'wadi-al-dawasir-town'] },
    alula: { title: 'AlUla', city: 'AlUla', spots: ['hegra', 'elephant-rock', 'jar-rock', 'alula-mushroom-rock', 'alula-old-town', 'alula-oasis-trail', 'dadan-jabal-ikmah', 'harrat-viewpoint', 'maraya', 'gharameel', 'al-mutala-station', 'rainbow-rock', 'sharaan'] },
    madinah_region: { dayTrip: true, title: 'Madinah Province — further afield', city: 'Madinah', spots: ['khaybar', 'harrat-khaybar-volcanoes', 'seven-craters-harrat-kishb', 'umm-jarsan', 'badr', 'jabal-al-malaika', 'yanbu-historic', 'yanbu-flower-festival-park', 'yanbu-lake-park', 'oyster-island-yanbu', 'king-fahd-quran-complex', 'king-fahd-central-park', 'reef-al-bustan-garden', 'uhud-eye', 'qisat-almkan', 'radwa-mountains'] },
    eastern_metro: { title: 'Dammam – Khobar – Dhahran', city: 'Khobar', spots: ['ithra', 'khobar-corniche', 'scitech-khobar', 'ajdan-walk', 'taybeen-museum', 'iskan-park-khobar', 'dammam-corniche', 'king-fahd-park-dammam', 'modon-lake', 'dammam-regional-museum', 'souq-al-hob', 'king-fahd-causeway', 'half-moon-bay', 'joy-town-half-moon-beach', 'al-shubaily-lake', 'khor-dammam', 'tarout-castle', 'darin-castle', 'souq-al-khamis-qatif', 'qatif-corniche', 'mangrove-eco-park-ras-tanura', 'ras-tanura-corniche', 'fanateer-beach', 'jana-kurayn-islands', 'jubail-church'] },
    alahsa: { title: 'Al-Ahsa Oasis', city: 'Hofuf', spots: ['al-ahsa-oasis', 'jabal-al-qarah', 'ibrahim-palace', 'qasr-sahood', 'qasr-khuzam', 'king-abdullah-park-ahsa', 'qaisariya-souq', 'jawatha-mosque', 'yellow-lake', 'uqair', 'ain-najm'] },
    hafar_batin: { dayTrip: true, title: 'Hafar Al-Batin', city: 'Hafar Al-Batin', spots: ['hafar-al-batin'] },
    asir: { title: 'Abha & Asir mountains', city: 'Abha', spots: ['abha-muftaha', 'al-soudah', 'rijal-almaa', 'habala', 'tanomah', 'al-namas', 'shada-palace', 'abu-kheyal-park', 'art-street-abha', 'shamsan-castle', 'al-raqdi-museum', 'fog-walkway-abha', 'al-maqar-palace', 'jurash-archaeological-site', 'sky-village-abha', 'bees-tower-honey-cottage', 'bin-hamsan-heritage-village', 'tandaha-dam', 'dalagan-park', 'al-dahna-waterfall', 'fatimah-aseeri-museum', 'ottoman-bridge-abha', 'liwan-farm', 'jabal-khalaqah', 'ibn-adwan-village', 'shabana-park', 'kadambal-island', 'al-birk-beaches', 'king-fahad-dam-bisha', 'beni-omer-nimran-market', 'al-moanis-village'] },
    jazan: { title: 'Jazan', city: 'Jazan', spots: ['farasan-islands', 'fayfa', 'wadi-lajab', 'dosariyah-fort', 'jazan-archaeology-museum', 'zaylai-maritime-museum', 'al-qassar-heritage-village', 'qandal-mangrove-forest', 'al-najdi-mosque', 'wadi-baish-dam', 'al-khoubah-hot-springs', 'al-dayer-khawlani-coffee', 'al-shuqaiq-beach', 'sabya-al-manarah-site', 'jabal-al-qahar', 'ras-tarfah-site'] },
    najran: { title: 'Najran', city: 'Najran', spots: ['al-ukhdood', 'emara-palace', 'al-aan-palace', 'najran-dam', 'hima', 'najran-regional-museum', 'raoum-castle', 'al-qabil-village', 'al-lijam-village', 'souq-al-janabi', 'uruq-al-mundafin', 'king-fahd-park-najran', 'al-midmar-tower'] },
    bahah: { title: 'Al-Bahah', city: 'Al-Bahah', spots: ['raghadan-forest', 'thee-ain', 'al-atawlah', 'shada-al-ala', 'prince-hussam-park', 'khairah-jadar-waterfall-park', 'bin-raqoush-palace', 'al-baha-regional-museum', 'al-malad-twin-fortresses', 'wadi-al-janabeen-dam-park', 'souq-al-sabt-baljurashi', 'qasaba-towers-albaha', 'bani-hasan-villages', 'al-ayed-heritage-houses', 'al-mandaq-viewpoint-parks', 'al-khulb-park'] },
    tabuk_city: { title: 'Tabuk & the north-west', city: 'Tabuk', spots: ['tabuk-castle', 'wadi-disah', 'tayma', 'hisma-desert', 'jabal-al-lawz', 'jabal-al-safinah', 'mushroom-rock-wadi-dam', 'bajdah-wildlife-reserve', 'tabuk-hejaz-railway-station', 'souq-twaheen', 'al-tawbah-mosque', 'prince-fahd-sultan-park', 'astra-farms-tabuk', 'tabuk-mud-house-museum', 'al-shaq-canyon', 'qurayyah-archaeological-site', 'al-naslaa-rock', 'al-ukhaydir-fort', 'wadi-al-akhdar-museum', 'wadi-al-ruwaihi', 'khamisa-station', 'al-asad-station', 'old-house-ruins-tabuk-road', 'hejaz-railway-bridge-muazzam', 'khashm-sanaa-station', 'qusayr-al-tamrah', 'kilwa-archaeological-site'] },
    tabuk_coast: { dayTrip: true, title: 'Gulf of Aqaba coast', city: 'Al-Bad\'', spots: ['maghaer-shuaib', 'bir-al-saidani-al-bad', 'al-usaifir-al-bad', 'madyan-countryside-resort', 'maqna', 'tayeb-ism', 'ras-alsheikh-hamid', 'catalina-seaplane-wreck', 'georgios-shipwreck', 'jabal-maqla', 'moses-altar', 'golden-calf-altar', 'jabal-maqla-rock-art-panel', 'masyoun-archaeological-site', 'alqan-heritage-village', 'haql-castle', 'haql-corniche', 'al-nakheel-park-haql'] },
    tabuk_duba_wajh: { dayTrip: true, title: 'Duba & Al-Wajh coast', city: 'Al-Wajh', spots: ['al-muwaylih-castle', 'king-abdulaziz-castle-duba', 'duba-rock-caves', 'duba-corniche', 'al-wajh-castle', 'al-wajh-old-town'] },
    neom: { dayTrip: true, title: 'NEOM coast', city: 'Sharma', spots: ['abu-taqiqa-palace', 'al-khuraybah-old-village', 'aynuna-leuke-kome', 'sindalah-island'] },
    red_sea: { title: 'Red Sea coast', city: 'Umluj', spots: ['umluj', 'old-emirate-palace-umluj', 'red-sea-global', 'six-senses-southern-dunes', 'ummahat-islands-resorts', 'desert-rock-resort', 'amaala-triple-bay', 'harrat-lunayyir'] },
    hail: { title: 'Hail', city: 'Hail', spots: ['hail-rock-art', 'qishlah-palace', 'aarif-fort', 'barzan-palace', 'jabal-aja', 'fayd', 'hail-regional-museum', 'al-mutlaq-heritage-mosque', 'al-naif-museum', 'al-hutaymah-crater', 'great-nafud-desert', 'al-hait-fadak', 'al-ghazalah-heritage-town', 'tuwarin-hatim-altai', 'aqdah-valley', 'al-samra-park', 'al-maghwa-park', 'beit-hail-festival'] },
    qassim: { title: 'Al-Qassim', city: 'Buraidah', spots: ['buraidah', 'buraidah-camel-market', 'unaizah', 'al-shinanah', 'al-mithnab', 'al-bukayriyah', 'uyun-al-jiwa', 'buraydah-water-tower', 'al-oqilat-museum', 'buraydah-museum', 'al-dubaikhi-heritage-palace', 'al-musawkaf-market', 'al-khabra-historical-village', 'jadiyah-museum', 'sakhrat-antarah', 'al-awshaziyah-salt-lake', 'wadi-al-rummah', 'jabal-tamiyah', 'ain-ibn-fuhayd', 'king-abdullah-park-buraydah', 'an-nabhaniyah-park'] },
    jawf: { title: 'Al-Jawf', city: 'Sakaka', spots: ['zaabal-castle', 'al-rajajil', 'jouf-olive-festival', 'marid-castle', 'dumat-lake', 'qasr-kaf'] },
    north: { title: 'Northern Borders', city: 'Rafha', spots: ['linah', 'darb-zubaydah'] }
  },

  // Rough planning costs in SAR (estimates only — prices swing a lot with Ramadan, Hajj, school holidays and events)
  costs: {
    usd: 3.75,
    // per room per night: [economy, comfort, luxury] each as [low, high]
    lodging: {
      Makkah: [[200, 380], [450, 900], [1300, 4000]],
      Madinah: [[180, 320], [380, 750], [1000, 3000]],
      Jeddah: [[180, 320], [380, 700], [1000, 2500]],
      Riyadh: [[200, 350], [420, 850], [1100, 2800]],
      AlUla: [[350, 650], [800, 1600], [2200, 7000]],
      Taif: [[150, 300], [320, 650], [800, 2000]],
      Khobar: [[200, 350], [420, 750], [950, 2000]],
      Abha: [[180, 320], [360, 700], [850, 2000]],
      Umluj: [[300, 600], [700, 1400], [2300, 5500]],
      default: [[150, 280], [300, 600], [750, 1600]]
    },
    food: [[60, 110], [120, 240], [320, 650]],          // per person per day
    taxiPerDay: [40, 130],                              // per vehicle (up to 4 people)
    rentalPerDay: [[130, 220], [200, 380], [450, 900]], // car hire per day by tier (excl. fuel)
    legs: { train: [120, 320], flight: [250, 750], bus: [80, 190] }, // per person per leg
    fuelPerKm: [0.2, 0.3],
    sim: [35, 60],                                      // visitor SIM with data, per phone (mid-2026 prices)
    tickets: { required: [60, 260], partial: [0, 110] } // per person per spot
  },

  // Where to stay: general area advice per city (no individual hotels are endorsed)
  stay: {
    Makkah: 'Hotels around the Haram (Ajyad, Clock Tower area) are closest but most expensive; Aziziyah and nearby districts are cheaper with a short taxi or bus ride to the Haram. Book early for Ramadan and Hajj season.',
    Madinah: 'The Markazia (central area) around the Prophet\'s Mosque is walkable; Quba and Al-Aliya are quieter and usually cheaper. Prices rise sharply in Ramadan.',
    Jeddah: 'Al-Balad suits heritage lovers; the Corniche / Al-Hamra area has sea views and restaurants; North Jeddah near Obhur has beach resorts.',
    Riyadh: 'Olaya and Al-Wurud are central; Diriyah has boutique stays beside At-Turaif; KAFD is modern and business-oriented.',
    AlUla: 'Stay in the oasis / AlUla town area or a desert resort; book months ahead for December – February.',
    Taif: 'Al-Hada and Al-Shafa mountain areas stay cool in summer; central Taif near Shubra Palace is convenient for sights.',
    Khobar: 'The Khobar Corniche area is lively with restaurants; Dhahran is close to Ithra.',
    Hofuf: 'Stay in central Hofuf near Qaisariya Souq, or in an oasis guesthouse for a quieter feel.',
    Abha: 'Near Abha Dam Lake or Al-Soudah for scenery; the city centre for convenience. Summer is the peak season.',
    Umluj: 'Beachfront resorts and guesthouses face the islands; luxury resorts on Shura Island are booked directly.',
    Tabuk: 'Central Tabuk near the castle and Souq Twaheen is handy for sights and restaurants; it is the base for trips to Hisma and Wadi Disah.',
    Hail: 'Stay in central Hail near Al-Qishlah Palace and the markets; it is the base for Jubbah rock art and the Nafud desert.',
    Jazan: 'The Corniche area of Jazan city is lively in the evening; for Farasan, book the ferry and a hotel on the island ahead.',
    Najran: 'Central Najran near the King Fahd road has most hotels; Al-Ukhdood is a short drive away.',
    'Al-Bahah': 'Hotels in Al-Bahah city and near Raghadan Forest stay cool in summer; book early for June – August.',
    Buraidah: 'Central Buraidah is close to the dates market; Unaizah has a quieter, heritage feel.',
    Sakaka: 'Central Sakaka has a few business hotels and is the base for Zaabal Castle and Dumat Al-Jandal.',
    'Al-Wajh': 'Small hotels and beach resorts along the coast; good for Red Sea trips and Umluj.',
    'Al-Bad\'': 'There are few hotels on the Gulf of Aqaba coast; Haql and Tabuk have more choice. Book ahead.',
    Sharma: 'NEOM coast stays are limited and mostly resorts; check what is open before you plan.',
    'Hafar Al-Batin': 'Business hotels in the city centre; it is usually a stop on the way to Kuwait or the north.',
    Rafha: 'A few simple hotels in town; plan this as a road-trip stop.',
    default: 'Choose a hotel near the main sights you will visit most, and check reviews and free-cancellation terms on the booking site.'
  },

  // Trip planner by town and road (roads.js): how far from the road a spot may be, and towns with an entry rule
  roads: {
    wideKm: 15,
    notes: [{ near: [21.4225, 39.8262], km: 9, text: 'This road goes through Makkah, which only Muslims may enter. Everyone else must follow the signs for the bypass around the city.' }]
  },

  // Which clusters belong to which province (for domestic planning)
  provinceClusters: {
    makkah: ['makkah_umrah', 'makkah_ziyarat', 'jeddah', 'taif'],
    madinah: ['madinah_core', 'madinah_ziyarat', 'alula', 'madinah_region'],
    riyadh: ['riyadh', 'riyadh_day'],
    eastern: ['eastern_metro', 'alahsa', 'hafar_batin'],
    asir: ['asir'], jazan: ['jazan'], najran: ['najran'], bahah: ['bahah'],
    tabuk: ['tabuk_city', 'tabuk_coast', 'tabuk_duba_wajh', 'neom', 'red_sea'],
    hail: ['hail'], qassim: ['qassim'], jawf: ['jawf'], 'northern-borders': ['north']
  }
});
