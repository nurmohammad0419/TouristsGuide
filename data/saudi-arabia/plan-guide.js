/*
 * Saudi Arabia — Trip Planner travel guide data
 * ---------------------------------------------------------------
 * Loaded only on the Trip Planner page (/saudi-arabia/plan/) by js/app.js,
 * and used by js/planner.js to add: weather, prayer times, events,
 * packing list, apps, traveller-type tips, driving, food, shopping,
 * SIM cards and local rules to the finished plan.
 * Prices, fees and event dates change — keep `reviewed` and each
 * `checked` note current. Everything here is plain editable data.
 */
TG.registerPlanGuide('saudi-arabia', {
  reviewed: 'December 2026',
  utcOffset: 3, // Saudi Arabia has no daylight saving time

  // ---------------------------------------------------------------
  // Climate: long-term monthly averages (°C), Jan → Dec.
  // hi = average daytime high, lo = average night low. Approximate.
  // Riyadh and Abha checked against 1991–2020 normals (Wikipedia, Dec 2026).
  // ---------------------------------------------------------------
  climate: {
    Riyadh: { hi: [20, 24, 28, 34, 39, 43, 44, 44, 41, 35, 27, 22], lo: [8, 11, 15, 20, 25, 27, 28, 28, 25, 20, 14, 10] },
    Jeddah: { hi: [29, 30, 31, 33, 35, 36, 38, 38, 36, 35, 33, 30], lo: [19, 19, 20, 22, 24, 25, 27, 28, 26, 24, 22, 20], humid: true },
    Makkah: { hi: [31, 32, 35, 38, 41, 43, 43, 42, 42, 39, 35, 32], lo: [19, 19, 21, 24, 27, 28, 29, 29, 28, 25, 23, 20] },
    Madinah: { hi: [24, 27, 30, 35, 39, 43, 43, 44, 42, 37, 30, 26], lo: [12, 14, 17, 22, 26, 29, 29, 30, 28, 23, 18, 14] },
    AlUla: { hi: [21, 24, 28, 33, 37, 40, 41, 41, 38, 33, 27, 22], lo: [6, 8, 12, 17, 21, 24, 25, 25, 22, 17, 11, 7] },
    Abha: { hi: [20, 22, 24, 26, 29, 31, 31, 31, 30, 26, 23, 21], lo: [8, 10, 12, 14, 15, 17, 18, 17, 16, 12, 10, 8] },
    Taif: { hi: [23, 25, 27, 30, 33, 35, 34, 35, 33, 30, 26, 23], lo: [10, 11, 14, 17, 20, 22, 22, 23, 20, 16, 13, 11] },
    'Al-Bahah': { hi: [22, 24, 26, 28, 31, 33, 33, 33, 31, 28, 25, 22], lo: [10, 11, 13, 16, 18, 20, 21, 21, 19, 15, 12, 10] },
    Khobar: { hi: [21, 23, 27, 33, 39, 43, 44, 44, 41, 36, 29, 23], lo: [11, 12, 16, 21, 26, 28, 30, 30, 27, 23, 17, 13], humid: true },
    Hofuf: { hi: [21, 24, 29, 35, 41, 45, 46, 46, 43, 37, 29, 23], lo: [9, 11, 15, 21, 26, 28, 30, 29, 26, 21, 15, 10] },
    Tabuk: { hi: [18, 21, 25, 30, 34, 37, 38, 38, 36, 31, 24, 19], lo: [5, 7, 10, 15, 19, 22, 24, 24, 21, 16, 10, 6] },
    Hail: { hi: [17, 20, 24, 30, 35, 39, 40, 40, 37, 31, 23, 18], lo: [4, 6, 10, 15, 20, 23, 25, 24, 21, 16, 10, 5] },
    Buraidah: { hi: [19, 22, 27, 32, 38, 42, 43, 43, 40, 34, 26, 20], lo: [6, 9, 13, 18, 23, 26, 27, 27, 24, 18, 12, 7] },
    Jazan: { hi: [30, 30, 32, 34, 36, 37, 38, 38, 37, 35, 33, 31], lo: [22, 22, 24, 26, 28, 30, 30, 30, 29, 27, 25, 23], humid: true },
    Najran: { hi: [25, 27, 30, 32, 35, 38, 38, 38, 36, 32, 28, 26], lo: [9, 11, 14, 17, 19, 21, 23, 23, 19, 14, 11, 9] },
    Sakaka: { hi: [16, 19, 23, 28, 33, 37, 39, 39, 36, 30, 22, 17], lo: [3, 5, 9, 14, 19, 22, 24, 24, 21, 15, 9, 4] },
    Rafha: { hi: [17, 20, 25, 30, 36, 40, 42, 42, 39, 32, 24, 18], lo: [5, 7, 11, 16, 22, 25, 27, 26, 23, 17, 10, 6] },
    'Hafar Al-Batin': { hi: [18, 21, 26, 32, 38, 43, 45, 45, 41, 35, 26, 20], lo: [6, 8, 12, 18, 23, 26, 28, 27, 24, 18, 12, 7] },
    Umluj: { hi: [24, 25, 27, 30, 32, 34, 35, 36, 35, 32, 29, 26], lo: [14, 15, 17, 20, 23, 25, 27, 27, 25, 22, 19, 16], humid: true },
    'Al-Bad\'': { hi: [21, 22, 25, 29, 32, 35, 36, 36, 34, 30, 26, 22], lo: [11, 12, 15, 18, 22, 24, 26, 26, 24, 20, 16, 12] }
  },
  // Cities without their own table borrow a neighbour's
  climateAlias: { Dammam: 'Khobar', Dhahran: 'Khobar', 'Al-Wajh': 'Umluj', Sharma: 'Al-Bad\'', Unaizah: 'Buraidah', Yanbu: 'Jeddah', Arar: 'Rafha' },
  heatTip: 'On hot days, visit outdoor spots before 10 am or after 4 pm, and spend the middle of the day in museums, malls or your hotel. Drink water often, even if you are not thirsty.',
  coldTip: 'Desert and mountain nights can be cold in winter (AlUla, Tabuk, Hail, Al-Jouf, Abha). Bring a warm jacket for evening visits and stargazing.',
  humidTip: 'The coast (Jeddah, the Eastern Province, Jazan) is humid in summer, so it feels hotter than the number shows.',

  // ---------------------------------------------------------------
  // Prayer times: computed in the browser (Umm al-Qura method:
  // Fajr at 18.5°, Isha 90 minutes after Maghrib, 120 in Ramadan).
  // ---------------------------------------------------------------
  prayer: {
    fajrAngle: 18.5, ishaMinutes: 90, ishaMinutesRamadan: 120,
    note: 'Approximate times. Many small shops and souqs still close for about 15–30 minutes at each prayer; malls, big supermarkets and hotels usually stay open.',
    friday: 'Friday: the Jumu\'ah prayer is around midday (about 45–60 minutes). Souqs, small shops, many restaurants and government sites close from about 11:30 to 1:30 pm, and roads near mosques get busy. Plan a slow morning or a hotel break, and start sightseeing after 2 pm.',
    fridayMuslim: 'Friday: the Jumu\'ah prayer is around midday. Leave early if you want a place inside a big mosque; the plan keeps the late morning light.'
  },

  // ---------------------------------------------------------------
  // Events. Dated events use from/to (YYYY-MM-DD); recurring ones use
  // months (1–12) or md (MM-DD, every year). `approx` marks dates that
  // depend on the moon or were not fully announced when checked.
  // ---------------------------------------------------------------
  events: [
    { name: 'Riyadh Season 2026', cities: ['Riyadh'], from: '2026-10-21', to: '2026-12-31', approx: true, note: 'The capital\'s big entertainment season: Boulevard City, concerts, shows and sports. It opened on 21 October 2026 for about 10 weeks; check the closing date before you go. Tickets are sold on the Webook app.', kind: 'festival' },
    { name: 'Ramadan', cities: '*', from: '2027-02-08', to: '2027-03-08', approx: true, note: 'Expected 8 February – 8 March 2027 (depends on the moon). Restaurants close in daylight and open at sunset; shops and sights open late into the night. Makkah and Madinah are very crowded and hotel prices peak, above all in the last 10 nights.', kind: 'religious', daily: 'Ramadan: eating, drinking and smoking in public in daylight are not allowed; most places open after sunset (iftar).' },
    { name: 'Eid al-Fitr', cities: '*', from: '2027-03-09', to: '2027-03-12', approx: true, note: 'Expected around 9–10 March 2027. Public holiday with fireworks and family outings; malls, parks and roads are busy and some offices close.', kind: 'religious', daily: 'Eid al-Fitr holiday: busy parks and malls, some offices closed.' },
    { name: 'Saudi Arabian Grand Prix (Formula 1)', cities: ['Jeddah'], from: '2027-03-19', to: '2027-03-21', note: 'Night race on the Jeddah Corniche Circuit, 19–21 March 2027. Book hotels early; roads near the Corniche close.', kind: 'sport' },
    { name: 'Hajj season: Makkah closed to visitors', cities: ['Makkah'], from: '2027-04-03', to: '2027-05-25', approx: true, note: 'In the weeks before and during Hajj (Day of Arafah expected 15–16 May 2027), entry to Makkah needs a Hajj or work permit and Umrah permits are paused. In 2026 this started on 13 April. Check Nusuk before you plan Umrah in April or May.', kind: 'religious', daily: 'Hajj season: entry to Makkah needs a Hajj permit; Umrah permits are paused.' },
    { name: 'Eid al-Adha', cities: '*', from: '2027-05-16', to: '2027-05-19', approx: true, note: 'Expected around 16–17 May 2027. Public holiday; many families travel, so book transport early.', kind: 'religious', daily: 'Eid al-Adha holiday: transport and hotels are busy.' },
    { name: 'Founding Day', cities: '*', md: '02-22', note: 'National holiday on 22 February: heritage shows, parades and fireworks, especially in Riyadh and Diriyah.', kind: 'national' },
    { name: 'Saudi National Day', cities: '*', md: '09-23', note: 'National holiday on 23 September: green lights, fireworks, air shows and concerts across the country.', kind: 'national' },
    { name: 'Winter at Tantora', cities: ['AlUla'], months: [12, 1], note: 'AlUla\'s winter festival in the Old Town: heritage nights, food and concerts. Usually December – January; check the exact dates on Experience AlUla.', kind: 'festival' },
    { name: 'AlUla Arts Festival & Desert X AlUla', cities: ['AlUla'], months: [1, 2], note: 'Art installations in the desert and exhibitions, usually January – February.', kind: 'festival' },
    { name: 'Ancient Kingdoms Festival', cities: ['AlUla'], months: [11], note: 'Night tours of Hegra and Dadan, drone shows and concerts, usually in November.', kind: 'festival' },
    { name: 'AZIMUTH music festival', cities: ['AlUla'], months: [9], note: 'Music festival on the National Day weekend in September.', kind: 'festival' },
    { name: 'King Abdulaziz Camel Festival', cities: ['Riyadh'], months: [12, 1], note: 'The world\'s biggest camel festival at Rumah, about 120 km north-east of Riyadh. Usually December – January.', kind: 'festival' },
    { name: 'MDLBEAST Soundstorm', cities: ['Riyadh'], months: [12], note: 'Large music festival near Riyadh, usually in December. Tickets sell out.', kind: 'festival' },
    { name: 'Taif Rose season', cities: ['Taif'], months: [3, 4], note: 'Rose harvest and rose festival, usually March – April. Visit a rose factory early in the morning to see the distilling.', kind: 'festival' },
    { name: 'Summer season in the mountains', cities: ['Abha', 'Taif', 'Al-Bahah'], months: [6, 7, 8], note: 'Cool mountain towns fill with Saudi families escaping the heat; markets and evening events run all summer. Book hotels early.', kind: 'festival' },
    { name: 'Esports World Cup', cities: ['Riyadh'], months: [7, 8], note: 'Big gaming tournament in Riyadh, usually July – August.', kind: 'sport' },
    { name: 'Buraidah Dates Festival', cities: ['Buraidah'], months: [8, 9], note: 'Huge dates market and festival in the harvest season, usually August – September.', kind: 'festival' },
    { name: 'Al-Jouf Olive Festival', cities: ['Sakaka'], months: [1, 2], note: 'Olive oil and farm products fair, usually in winter.', kind: 'festival' }
  ],

  // ---------------------------------------------------------------
  // Extra care: optional ticks on the "Who is travelling?" step.
  // `easy: true` drops long climbs and off-road spots and slows the pace.
  // ---------------------------------------------------------------
  travellers: {
    kids: { label: 'Children under 12', icon: '🧒', easy: true, tips: [
      'Plan outdoor spots for early morning and late afternoon, with a rest in the middle of the day.',
      'Big malls have play areas, family rest rooms and baby-changing rooms. Pharmacies are everywhere and many stay open late.',
      'Taxis and ride-hailing cars rarely have child seats; ask the rental company if you need one.'
    ] },
    elderly: { label: 'Older travellers or limited mobility', icon: '🧓', easy: true, slow: true, tips: [
      'We left out steep climbs and rough off-road spots, and kept the days lighter.',
      'Masjid al-Haram and the Prophet\'s Mosque have wheelchairs and electric carts for tawaf and sa\'i; book electric carts early on busy days.',
      'Choose hotels close to the main sights to save walking, and keep a midday rest.'
    ] },
    woman: { label: 'Woman travelling alone, or women only', icon: '🧕', tips: [
      'Women can travel, drive and stay in hotels alone; no male guardian is needed for tourism, and women can perform Umrah without a mahram.',
      'Dress modestly: loose clothes that cover shoulders and knees. Visitors do not need an abaya; cover your hair when entering a mosque.',
      'Use ride-hailing apps so your trip is tracked, and keep emergency number 911 saved. Many restaurants have family sections where women can sit.'
    ] }
  },

  // ---------------------------------------------------------------
  // Packing: items are added by conditions the planner checks.
  // ---------------------------------------------------------------
  packing: {
    always: [
      'Modest clothes that cover shoulders and knees, light and loose',
      'Comfortable walking shoes',
      'Power adapter: Type G plugs (UK-style 3 pins), 230 V',
      'Power bank and phone charger',
      'Photos or copies of your passport and bookings, saved on your phone',
      'Some cash (SAR) for small shops and souqs; cards work almost everywhere'
    ],
    hot: ['Sun hat, sunglasses and sunscreen', 'Refillable water bottle', 'Light long sleeves to protect from the sun'],
    cold: ['Warm jacket or fleece for desert and mountain nights', 'A scarf or hat for cold evenings'],
    desert: ['Closed shoes for sand and rocks', 'A light scarf against dust and wind'],
    kids: ['Children\'s medicines, snacks and a light stroller', 'Wet wipes and a change of clothes in the day bag'],
    elderly: ['Regular medicines with prescriptions, in hand luggage', 'A folding seat or walking stick if helpful'],
    woman: ['A light headscarf for mosque visits'],
    muslim: ['Small prayer mat (mosques are everywhere, but it helps on road trips)'],
    car: ['Phone holder for the car and offline maps', 'Your driving licence, plus an IDP or official translation'],
    beach: ['Swimwear for resort beaches and a cover-up for public beaches', 'Reef-safe sunscreen and water shoes for coral'],
    // Spot categories that count as desert / beach trips
    desertCats: ['desert', 'nature', 'heritage'],
    beachCats: ['beach', 'island', 'diving']
  },

  // ---------------------------------------------------------------
  // Apps: `when` limits an app to certain plans.
  //   all | muslim | outside | inside | car | noCar | riyadh | train | events
  // ---------------------------------------------------------------
  apps: [
    { name: 'Nusuk', for: 'Umrah permits and Rawdah visits at the Prophet\'s Mosque (official).', when: 'muslim' },
    { name: 'Uber / Careem', for: 'Ride-hailing in every big city; pay by card in the app.', when: 'noCar' },
    { name: 'Google Maps', for: 'Directions and opening hours; download offline maps before desert drives.', when: 'all' },
    { name: 'Visit Saudi', for: 'Official tourism app with events, places and the eVisa link.', when: 'outside' },
    { name: 'Webook', for: 'Tickets for Riyadh Season, concerts and many attractions.', when: 'events' },
    { name: 'Haramain train / SAR', for: 'Train tickets: Haramain (Makkah – Jeddah – Madinah) and SAR (Riyadh – Dammam and the north).', when: 'train' },
    { name: 'Darb', for: 'Riyadh Metro and city buses: routes and tickets.', when: 'riyadh' },
    { name: 'Jahez / HungerStation', for: 'Food delivery to your hotel.', when: 'all' },
    { name: 'Absher', for: 'For residents: iqama, traffic fines and exit/re-entry.', when: 'inside' },
    { name: 'A prayer-times app', for: 'Exact prayer times and qibla direction wherever you are.', when: 'all' }
  ],

  // ---------------------------------------------------------------
  // Driving and car hire (shown when the plan uses a car)
  // ---------------------------------------------------------------
  driving: {
    checked: 'checked December 2026',
    rules: [
      'Visitors can drive on their own licence for up to one year after entry, or until it expires. Rental companies usually ask for an International Driving Permit or an official translation of the licence. GCC licences are accepted.',
      'Most rental companies need you to be at least 21 (some 23 or 25) and to have held a licence for a year. A credit card is needed for the deposit.',
      'Drive on the right. Seatbelts for everyone, no phone in your hand. Speed cameras (Saher) are everywhere and fines reach the rental company, which charges your card.',
      'Speed limits are usually 120 km/h on highways (some roads 140) and 50–80 km/h in cities; signs show the limit.',
      'Fuel is cheap: about SAR 2.18 a litre for 91 and SAR 2.33 for 95 (Aramco prices, December 2026). In remote areas, fill up whenever you can.',
      'Watch for camels on rural roads, above all at night. In a sandstorm, slow down, switch on your lights and keep a long gap.',
      'Most rental contracts do not allow off-road or sand driving; book a guided 4x4 trip for dunes.',
      'Non-Muslims must not drive into Makkah; highway signs and checkpoints show the bypass. Around the Haram, park at the edge of the city and use the buses.',
      'In an accident, call 911 (or 999 police, 997 ambulance). For small crashes, Najm handles the insurance report; do not move the cars until told.'
    ]
  },

  // ---------------------------------------------------------------
  // Food: what to try per city (no single restaurants endorsed)
  // ---------------------------------------------------------------
  food: {
    intro: 'All food in Saudi Arabia is halal. A simple meal (shawarma, broasted chicken, a mandi plate) is usually around SAR 15–35 a person; sit-down restaurants are more. Tipping is not required; about 10% is welcome.',
    national: ['Kabsa: spiced rice with chicken or lamb, the national dish', 'Mandi: slow-cooked meat over fragrant rice', 'Saudi coffee (qahwa) with cardamom, served with dates', 'Kunafa and luqaimat (sweet dough balls) for dessert'],
    cities: {
      Riyadh: 'Najdi dishes: jareesh (crushed wheat), marqooq and qursan (bread and vegetable stews). Bujairi Terrace and the Boulevard have many restaurants.',
      Jeddah: 'Hijazi breakfast in Al-Balad: ful, tamees bread and mutabbaq. Fresh grilled fish near the sea, and saleeg (creamy rice).',
      Makkah: 'Cheap eateries all around the Haram, with Arabic, Turkish, Indonesian and South Asian food. Try saleeg and mandi.',
      Madinah: 'Madinah dates (Ajwa, Sukkari) at the dates market. Many simple restaurants near the Prophet\'s Mosque.',
      AlUla: 'Dates and citrus from the oasis; Old Town cafés and farm-to-table restaurants.',
      Taif: 'Pomegranates and grapes in season, local honey and rose-flavoured sweets.',
      Abha: 'Asiri food: areeka (wheat dough with honey and ghee), haneeth (slow-roasted lamb) and mountain honey.',
      'Al-Bahah': 'Mountain honey and bread baked on stone; haneeth and areeka.',
      Khobar: 'Gulf seafood and machboos (spiced rice), with many restaurants along the Corniche.',
      Hofuf: 'Khalas dates and Hasawi red rice; the oasis is known for date sweets.',
      Buraidah: 'Kleija (date and cardamom cookies) and some of the best dates in the country.',
      Hail: 'Najdi home cooking: jareesh, marqooq and dates; famous for its hospitality.',
      Jazan: 'Seafood, Jazan mangoes (spring and summer) and coffee from the Fayfa mountains.',
      Najran: 'Grilled meats, areeka and local honey.',
      Tabuk: 'Farm fruit (grapes, olives) and Bedouin-style lamb.'
    }
  },

  // ---------------------------------------------------------------
  // Shopping: markets per city and souvenirs
  // ---------------------------------------------------------------
  shopping: {
    intro: 'Bargaining is normal in souqs but not in malls. Prices include 15% VAT.',
    souvenirs: ['Dates and date sweets', 'Saudi coffee and a dallah (coffee pot)', 'Oud, bakhoor and Arabic perfume', 'Taif rose water and rose oil', 'Sadu weaving and handmade crafts', 'Prayer mats and a bisht (cloak)'],
    cities: {
      Riyadh: 'Souq Al-Zal for antiques, carpets and bishts; Souq Al-Thumairi; malls such as Riyadh Park, Kingdom Centre and Al Nakheel Mall.',
      Jeddah: 'The old souqs of Al-Balad (Souq Al-Alawi) for spices and perfume; Red Sea Mall and Mall of Arabia.',
      Makkah: 'Shops around the Haram and the Clock Tower for prayer mats, perfume, dates and clothes.',
      Madinah: 'The dates market for Ajwa and other dates; perfume and oud shops near the Prophet\'s Mosque.',
      Taif: 'Rose water and rose oil from the rose factories, and honey.',
      Hofuf: 'Qaisariya Souq, one of the oldest markets in the country; famous for bishts.',
      Abha: 'Traditional markets and Asiri painted crafts (Al-Qatt Al-Asiri) at Al-Muftaha.',
      Najran: 'Souq Al-Janabi for traditional daggers, leather and silver.',
      AlUla: 'Old Town and AlJadidah shops for local crafts, dates and citrus products.',
      Buraidah: 'The huge dates market; in season it is one of the biggest in the world.',
      Khobar: 'Malls and the Corniche; Souq Al-Hob in Dammam for spices and everyday goods.'
    }
  },

  // ---------------------------------------------------------------
  // SIM cards and internet (shown to visitors from abroad)
  // ---------------------------------------------------------------
  sim: {
    checked: 'Prices from mid-2026, including VAT; offers change often.',
    text: 'Buy a visitor SIM at the airport arrivals hall or any STC, Mobily or Zain shop. Bring your passport (with your visa); the shop scans your fingerprint to register the SIM. Free Wi-Fi is common in hotels, malls and the two Holy Mosques.',
    plans: [
      ['STC', 'about SAR 40 for 5 GB, or SAR 60 for 20 GB (2 weeks)'],
      ['Mobily', 'about SAR 35 for 5 GB, or SAR 58 for 20 GB (14 days)'],
      ['Zain', 'about SAR 40 for 10 GB, or SAR 60 for 20 GB (14 days)']
    ],
    esim: 'An international eSIM (bought online before you fly) works too and saves time at the airport, but local SIMs are usually cheaper for longer trips.'
  },

  // ---------------------------------------------------------------
  // Rules and manners
  // ---------------------------------------------------------------
  manners: [
    'Dress modestly in public: loose clothes covering shoulders and knees, for men and women. Swimwear only at the beach or pool.',
    'Ask before you photograph people, above all women and families. Do not photograph government, police or military buildings. Drones need a permit.',
    'Alcohol and drugs are illegal, with heavy penalties.',
    'During Ramadan, do not eat, drink or smoke in public in daylight.',
    'Makkah is open only to Muslims. Non-Muslims can visit Madinah city but not the Haram area of the Prophet\'s Mosque.',
    'Take off your shoes before entering a mosque or a home with carpets; women cover their hair in mosques.',
    'Use your right hand to eat and to pass things. Men should wait for a woman to offer her hand before shaking it.',
    'Loud music, swearing and rude gestures in public can bring a fine under the public-decency rules.',
    'Friday is the holy day; the weekend is Friday and Saturday.',
    'Emergency number: 911 (police 999, ambulance 997).'
  ]
});
