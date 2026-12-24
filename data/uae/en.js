/*
 * United Arab Emirates — English content
 * ---------------------------------------------------------------
 * Edit freely. Each spot is one object inside `spots`; the fields are the same
 * as in data/turkey/en.js. Photos live in media.js (keyed by spot id).
 *
 * PRICES AND HOURS: checked in December 2026. Many Emirati attractions change
 * prices by date and close or reopen by season, so every figure is indicative
 * and the official site always wins.
 * CLOSED PLACES keep their page with status 'closed' and a notice; places we
 * could not confirm use status 'check'.
 */
TG.registerCountry('uae', 'en', {
  meta: { lastReviewed: 'December 2026' },

  name: 'United Arab Emirates',
  officialName: 'United Arab Emirates',
  nativeName: 'الإمارات العربية المتحدة',
  nativeLang: 'ar',
  regionLabel: 'Emirate',
  regionLabelPlural: 'Emirates',
  subdivisionLabel: 'City or area',
  subdivisionLabelPlural: 'Cities and areas',
  flag: '🇦🇪',
  tagline: 'Desert forts, oasis farms and the tallest towers on Earth.',
  heroImage: 'assets/photos/sheikh-zayed-grand-mosque/e1.webp',

  intro: [
    'The United Arab Emirates is a federation of seven emirates on the south-eastern corner of the Arabian Peninsula. In two generations it has gone from pearling villages and date farms to some of the most modern cities in the world, yet the forts, oases and wind towers of the older country are still here to visit.',
    'You can stand at the top of the tallest building in the world in the morning, walk among 5,000-year-old tombs in the afternoon and watch the sun set over the dunes of the Empty Quarter. The country is also one of the great shopping destinations, from gold and spice souks to malls with aquariums and ski slopes.',
    'Before you book, read your own government\'s travel advice. Several governments raised their warnings for the UAE during the regional conflict of 2026, and advice was still changing in December 2026.'
  ],

  stats: [
    { value: 7, label: 'Emirates' },
    { value: 3, label: 'UNESCO sites' },
    { value: 83600, label: 'Area (km²)', format: 'compact' },
    { value: 11, label: 'Population (million, about)' }
  ],

  facts: [
    { icon: '🏛️', label: 'Capital', value: 'Abu Dhabi (largest city: Dubai)' },
    { icon: '⚠️', label: 'Travel advice', value: 'Check your government\'s latest advice before booking; warnings changed several times in 2026' },
    { icon: '🗣️', label: 'Official language', value: 'Arabic (English is used almost everywhere)' },
    { icon: '🕌', label: 'Religion', value: 'Islam is the official religion; other faiths have their own places of worship' },
    { icon: '💰', label: 'Currency', value: 'UAE dirham (AED), fixed at about 3.67 to the US dollar' },
    { icon: '🕒', label: 'Time zone', value: 'UTC+4 all year, no daylight saving' },
    { icon: '📞', label: 'Calling code', value: '+971' },
    { icon: '🚨', label: 'Emergency', value: 'Police 999 · Ambulance 998 · Fire 997' },
    { icon: '🔌', label: 'Electricity', value: '230 V, 50 Hz — Type G plugs (British three-pin)' },
    { icon: '🚗', label: 'Driving side', value: 'Right' },
    { icon: '🏔️', label: 'Highest point', value: 'Slopes of Jebel Jais, about 1,900 m (the summit is in Oman)' },
    { icon: '🌊', label: 'Seas', value: 'Arabian Gulf and Gulf of Oman' },
    { icon: '🎉', label: 'National Day', value: '2 December (Eid Al Etihad)' },
    { icon: '🏛️', label: 'Government', value: 'Federation of seven emirates, each with its own Ruler' },
    { icon: '🛂', label: 'Tourist visa', value: 'Free on arrival for many nationalities; others apply online before travel' },
    { icon: '📅', label: 'Weekend', value: 'Saturday and Sunday, with a half day on Friday; Sharjah takes Friday to Sunday' },
    { icon: '🌐', label: 'Internet domain', value: '.ae' }
  ],

  overview: [
    { title: 'Safety and travel advice', icon: '⚠️', text: 'Everyday crime is low, but the regional conflict that began in February 2026 led several governments to raise their travel warnings, and some flights and attractions were interrupted. Conditions were improving in some countries\' advice by December 2026 and not in others\'. Read your government\'s official travel page before booking and again before flying, check that your insurance covers you, and follow local instructions.' },
    { title: 'Geography', icon: '🗺️', text: 'Most of the country is desert, from flat salt plains on the Gulf coast to the giant dunes of the Rub\' al Khali in the south. The rocky Hajar Mountains rise in the east and north, dropping to the beaches of Fujairah on the Gulf of Oman. Abu Dhabi alone covers more than four-fifths of the land.' },
    { title: 'History', icon: '📜', text: 'Stone tools at Jebel Faya show that early humans were here well over 100,000 years ago. Bronze Age people built round tombs and traded copper; later came date farming with falaj channels, the coming of Islam in the 7th century, and centuries of pearling and sea trade. The sheikhdoms signed treaties with Britain in the 19th century and became the Trucial States. Oil was found in Abu Dhabi in 1958, and on 2 December 1971 the emirates formed a federation, with Ras Al Khaimah joining in early 1972.' },
    { title: 'Faith & culture', icon: '🕌', text: 'Islam shapes daily life, and several of the great mosques welcome visitors of any faith. Emiratis are a minority in a population from about 200 countries, so you will hear many languages. Falconry, camel racing, coffee and dates for guests, and the majlis, the open sitting room where people meet, are living traditions.' },
    { title: 'Shopping', icon: '🛍️', text: 'Shopping is a reason to visit in its own right: gold, spice and perfume souks beside Dubai Creek, blue-tiled markets in Sharjah, and malls that hold aquariums, ice rinks and an indoor ski slope. Visitors can claim back most of the 5% VAT on purchases of AED 250 or more from shops in the refund scheme. Big sales run in winter and in summer.' },
    { title: 'Food', icon: '🍲', text: 'Emirati cooking is based on rice, fish, lamb, dates and warm spices: try machboos, harees, luqaimat dumplings in date syrup, and karak tea from a roadside café. Food from India, Iran, the Levant, Pakistan and the Philippines is just as much part of the country. Food is halal unless it is clearly marked.' },
    { title: 'Climate', icon: '☀️', text: 'November to March is mild and sunny, about 15–28 °C, and is the time for forts, deserts and mountains. From June to September it is often above 40 °C with heavy humidity on the coast; many outdoor places close or open only in the evening. Rain is rare but can flood valleys within minutes.' },
    { title: 'Laws and manners', icon: '🤝', text: 'Dress modestly in malls, souks and government buildings, and cover fully in mosques. Do not photograph people without asking, or military sites and government buildings at all. Rude gestures and insults, including online, are offences. Alcohol is sold in licensed places only, and Sharjah is completely dry. During Ramadan, be discreet about eating and drinking in the daytime.' }
  ],

  unesco: [
    { name: 'Cultural Sites of Al Ain (Hafit, Hili, Bidaa Bint Saud and Oases Areas)', year: 2011, spot: 'al-ain-oasis' },
  ],

  categories: {
    religious: { label: 'Religious', icon: '🕌' },
    heritage: { label: 'Heritage & forts', icon: '🏛️' },
    archaeology: { label: 'Archaeology', icon: '🏺' },
    museums: { label: 'Museums & art', icon: '🖼️' },
    nature: { label: 'Nature & desert', icon: '🏜️' },
    coast: { label: 'Coast & islands', icon: '🌊' },
    modern: { label: 'Modern', icon: '🏙️' },
    shopping: { label: 'Shopping', icon: '🛍️' },
    entertainment: { label: 'Family & theme parks', icon: '🎢' }
  },

  regions: [
    {
      id: 'abu-dhabi', name: 'Abu Dhabi', nativeName: 'أبوظبي', capital: 'Abu Dhabi',
      area: 'about 67,340 km²', population: 'about 4.1 million (2024)',
      description: 'The largest emirate and the seat of the federal capital holds world-class museums on Saadiyat, theme parks on Yas, the UNESCO-listed oases of Al Ain and the great dunes of Liwa.',
      history: ['The Bani Yas tribe moved from Liwa to the island of Abu Dhabi in the late 18th century, after fresh water was found there, and lived from pearling and fishing.', 'Oil exports began in 1962. Sheikh Zayed bin Sultan Al Nahyan became Ruler in 1966 and the first President of the UAE in 1971.'],
      governorates: ['Abu Dhabi city', 'Saadiyat Island', 'Yas Island', 'Al Ain', 'Al Wathba', 'Madinat Zayed', 'Liwa', 'Dalma Island', 'Sir Bani Yas Island']
    },
    {
      id: 'dubai', name: 'Dubai', nativeName: 'دبي', capital: 'Dubai',
      area: 'about 4,100 km²', population: 'about 4 million',
      description: 'The country\'s busiest city stretches from the souks and wind towers of the Creek to the Burj Khalifa, the Palm and the mountain dam of Hatta.',
      history: ['Dubai grew around its Creek, a natural harbour for pearl boats and traders. In 1833 the Al Maktoum family settled here, and the family has ruled the city ever since.', 'Low taxes drew merchants from Persia and India in the early 20th century. Oil was found in 1966, but trade, aviation and tourism built the modern city.'],
      governorates: ['Deira', 'Bur Dubai', 'Downtown Dubai', 'Jumeirah', 'Dubai Marina', 'Palm Jumeirah', 'Al Quoz', 'Dubailand', 'Al Qudra', 'Hatta']
    },
    {
      id: 'sharjah', name: 'Sharjah', nativeName: 'الشارقة', capital: 'Sharjah',
      area: 'about 2,590 km²', population: 'about 1.8 million (2022)',
      description: 'The culture capital of the Emirates has the most museums, restored souks and coral-stone houses, plus the ancient landscape of Mleiha and a second coast at Khor Fakkan and Kalba.',
      history: ['Sharjah was the base of the Al Qasimi seafaring power in the 18th and 19th centuries, and in 1932 the first airport in what is now the UAE opened here.', 'UNESCO named it Cultural Capital of the Arab World in 1998, and it was World Book Capital in 2019. Alcohol is not sold in the emirate.'],
      governorates: ['Sharjah city', 'Al Dhaid', 'Mleiha', 'Khor Fakkan', 'Kalba', 'Dibba Al Hisn', 'Al Hamriyah']
    },
    {
      id: 'ajman', name: 'Ajman', nativeName: 'عجمان', capital: 'Ajman',
      area: 'about 260 km²', population: 'about 500,000',
      description: 'The smallest emirate keeps a relaxed beachfront, a fine fort museum and an archaeological site, with a mountain enclave at Masfout.',
      history: ['Fishing, pearling and boat-building supported the town, whose dhow yards were once among the biggest in the region.', 'Ajman was one of the founding emirates of the UAE in 1971.'],
      governorates: ['Ajman city', 'Al Mowaihat', 'Al Zorah', 'Masfout', 'Al Manama']
    },
    {
      id: 'umm-al-quwain', name: 'Umm Al Quwain', nativeName: 'أم القيوين', capital: 'Umm Al Quwain',
      area: 'about 720 km²', population: 'under 100,000',
      description: 'The quietest emirate is a place of lagoons, mangroves and seabirds, with an old fort and two of the most important ancient sites on the Gulf coast.',
      history: ['The Al Mualla family moved here from Siniyah Island in the 18th century when the island ran out of fresh water.', 'Remains at Tell Abraq and Ed-Dur show that the lagoon was a trading place thousands of years earlier.'],
      governorates: ['Umm Al Quwain city', 'Siniyah Island', 'Ed-Dur', 'Falaj Al Mualla']
    },
    {
      id: 'ras-al-khaimah', name: 'Ras Al Khaimah', nativeName: 'رأس الخيمة', capital: 'Ras Al Khaimah',
      area: 'about 1,700 km²', population: 'about 400,000',
      description: 'Mountains, mangroves and history meet in the north, with the country\'s highest road at Jebel Jais, hilltop forts and an abandoned pearling village.',
      history: ['Under the name Julfar this was a famous medieval port that traded as far as China, and the navigator Ahmad ibn Majid is said to have come from here.', 'It was a centre of Al Qasimi sea power until British attacks in 1819, and joined the UAE in February 1972.'],
      governorates: ['Ras Al Khaimah city', 'Al Jazirah Al Hamra', 'Al Rams', 'Dhayah', 'Khatt', 'Shawka', 'Wadi Shah', 'Jebel Jais']
    },
    {
      id: 'fujairah', name: 'Fujairah', nativeName: 'الفجيرة', capital: 'Fujairah',
      area: 'about 1,450 km²', population: 'about 300,000',
      description: 'The only emirate entirely on the Gulf of Oman side has mountain valleys, hot springs, snorkelling beaches and the oldest known mosque in the country.',
      history: ['Fujairah controlled the passes between the coast and the interior, and Portuguese forces built or used forts along this shore in the 16th and 17th centuries.', 'It was the last of the Trucial States to be recognised by Britain, in 1952.'],
      governorates: ['Fujairah city', 'Dibba Al Fujairah', 'Al Aqah', 'Al Bidyah', 'Masafi', 'Al Bithnah', 'Awhala', 'Wadi Wurayah']
    }
  ],

  spots: [
    {
      id: 'sheikh-zayed-grand-mosque', name: 'Sheikh Zayed Grand Mosque', nativeName: 'جامع الشيخ زايد الكبير',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['religious', 'modern'], muslimSite: true, featured: true,
      coords: [24.4124, 54.4743], wiki: 'https://en.wikipedia.org/wiki/Sheikh_Zayed_Mosque',
      tagline: 'Eighty-two white marble domes, reflected in still pools.',
      overview: [
        'The largest mosque in the UAE stands at the gateway to Abu Dhabi island: a vast white marble courtyard, more than a thousand columns, and a main prayer hall lit by enormous crystal chandeliers over one of the world\'s largest hand-knotted carpets.',
        'It was planned from the start to welcome visitors of every background. Free guided tours explain the design, which borrows from several Muslim civilisations, and after dark the lighting shifts with the phases of the moon.'
      ],
      history: [
        'The mosque was the vision of Sheikh Zayed bin Sultan Al Nahyan, the founding father of the UAE. Construction began in 1996 and the mosque opened in 2007.',
        'Sheikh Zayed died in 2004, before it was finished, and is buried in the grounds, where the Qur\'an is recited beside his tomb.'
      ],
      religious: ['A working mosque for the five daily prayers and the Friday prayer. The main prayer hall is closed to sightseers around Friday prayers.'],
      highlights: ['Marble courtyard with inlaid flowers', 'Hand-knotted carpet and chandeliers of the main hall', 'Reflecting pools at dusk', 'Free guided cultural tours'],
      hours: { summary: 'Saturday – Thursday 9:00 – 20:30; Friday 9:00 – 11:30 and 14:30 – 20:30', details: ['Sura night tours run daily from 21:00 to 9:00'], note: 'Hours change in Ramadan and on Eid. Check the mosque website before you go.' },
      tickets: { required: false, price: 'Free', how: ['Entry is free, but visitors must register online for a time slot.', 'The multimedia guide and the Sura night tour are paid extras.'], links: [{ label: 'Official booking', url: 'https://www.szgmc.gov.ae/en/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Sheikh Rashid bin Saeed Street, near the bridges onto Abu Dhabi island. Large free car park.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'An hour before sunset, to see it by day and lit at night; November – March', duration: '2 hours',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Book your free slot online before you travel out there.', 'Cross the road to Wahat Al Karama for the classic view of the mosque across the water.', 'Public displays of affection and posed fashion photos are not allowed inside.']
    },
    {
      id: 'louvre-abu-dhabi', name: 'Louvre Abu Dhabi', nativeName: 'اللوفر أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'modern'], featured: true,
      coords: [24.5338, 54.3983], wiki: 'https://en.wikipedia.org/wiki/Louvre_Abu_Dhabi',
      tagline: 'A museum city by the sea under a dome that rains light.',
      overview: [
        'Louvre Abu Dhabi is a cluster of white buildings at the water\'s edge, sheltered by a 180-metre dome made of 7,850 interlocking stars. Sunlight filters through the eight layers and scatters moving patterns on the walls below.',
        'The galleries tell one shared human story, placing works from different cultures and periods side by side, with loans from French museums next to the museum\'s own collection.'
      ],
      history: [
        'The museum was created under a 2007 agreement between the UAE and France and designed by the architect Jean Nouvel. It opened in November 2017 as the first museum in the Saadiyat Cultural District.'
      ],
      religious: null,
      highlights: ['The "rain of light" dome', 'Permanent galleries arranged by theme and era', 'Children\'s Museum', 'Kayaking around the building'],
      hours: { summary: 'Open Tuesday – Sunday from 10:00; closed Monday', details: ['Closing time is usually 18:30 early in the week and 20:30 at weekends'], note: 'Published hours differ between sources; confirm on the official site.' },
      tickets: { required: true, price: 'About AED 70 for adults; under 18s free', how: ['Book online or buy at the door.', 'The Museums Pass covers Louvre Abu Dhabi, Zayed National Museum and the Natural History Museum and is cheaper than separate tickets.'], links: [{ label: 'Official tickets', url: 'https://www.louvreabudhabi.ae/buy-ticket' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Go in the morning or late afternoon, when the light under the dome is at its best.', 'Zayed National Museum and the Natural History Museum are within walking distance.', 'The outdoor area under the dome is a cool place to rest even in summer.']
    },
    {
      id: 'guggenheim-abu-dhabi', name: 'Guggenheim Abu Dhabi', nativeName: 'جوجنهايم أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'modern'], featured: true,
      coords: [24.5402, 54.3993], wiki: 'https://en.wikipedia.org/wiki/Guggenheim_Abu_Dhabi',
      tagline: 'Frank Gehry\'s tumbling cones, open since December 2026.',
      overview: [
        'The newest museum on Saadiyat is the largest Guggenheim in the world: 84,000 square metres and 28 galleries around a central atrium, surrounded by the Gulf on three sides.',
        'Modern and contemporary art is arranged by theme rather than date, with artists from the region shown alongside international names and many works commissioned for the building.'
      ],
      history: [
        'The project was announced in 2006 and delayed for years. The building, designed by Frank Gehry, finally opened to the public on 11 December 2026.'
      ],
      religious: null,
      highlights: ['Ten sculptural cones and the central atrium', '28 galleries on five levels', 'Works commissioned for the museum'],
      hours: { summary: 'Monday – Thursday 10:00 – 18:30; Friday – Sunday 10:00 – 22:00', details: [], note: 'The museum is new and hours may change. Check the official site.' },
      tickets: { required: true, price: 'From about AED 70; under 18s and over 60s free', how: ['Book online; the first months are busy.'], links: [{ label: 'Official site', url: 'https://guggenheimabudhabi.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Friday to Sunday evenings give you the longest opening hours.', 'Walk around the outside too: the building changes with every angle.', 'See it with the Louvre, a short walk along the waterfront.']
    },
    {
      id: 'zayed-national-museum', name: 'Zayed National Museum', nativeName: 'متحف زايد الوطني',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'heritage'], featured: true,
      coords: [24.5335, 54.4067], wiki: 'https://en.wikipedia.org/wiki/Zayed_National_Museum',
      tagline: '300,000 years of the Emirates beneath five falcon wings.',
      overview: [
        'The national museum of the UAE tells the story of the land and its people, from the first stone tools to the founding of the country, with more than 1,500 objects on display.',
        'Five steel towers shaped like a falcon\'s wing feathers rise above the galleries. They work like traditional wind towers, drawing hot air out of the building.'
      ],
      history: [
        'The museum honours Sheikh Zayed bin Sultan Al Nahyan, the founding father of the UAE. It was designed by Norman Foster\'s practice and opened on 3 December 2025, the day after the country\'s National Day.'
      ],
      religious: null,
      highlights: ['An 8,000-year-old natural pearl', 'The five wing towers', 'Galleries on Sheikh Zayed\'s life', 'Garden with a falaj water channel'],
      hours: { summary: 'Daily 10:00 – 20:00', details: [], note: 'Timed entry. Hours change on public holidays and in Ramadan.' },
      tickets: { required: true, price: 'About AED 70 for adults; under 18s free', how: ['Book a time slot online.', 'The Museums Pass covers Louvre Abu Dhabi, Zayed National Museum and the Natural History Museum and is cheaper than separate tickets.'], links: [{ label: 'Official site', url: 'https://zayednationalmuseum.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['A good first stop in the country: it puts every fort and oasis you visit later in context.', 'School-age children get more from it than toddlers.']
    },
    {
      id: 'natural-history-museum-abu-dhabi', name: 'Natural History Museum Abu Dhabi', nativeName: 'متحف التاريخ الطبيعي أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'entertainment'],
      coords: [24.5285, 54.4035], wiki: 'https://en.wikipedia.org/wiki/Natural_History_Museum_Abu_Dhabi',
      tagline: 'Stan the T. rex and the elephants of ancient Arabia.',
      overview: [
        'The largest natural history museum in the Middle East covers more than 35,000 square metres and 13.8 billion years, from the birth of the universe to the wildlife of today.',
        'One section looks at Abu Dhabi seven million years ago, when rivers and grassland covered what is now desert and prehistoric elephants lived here.'
      ],
      history: [
        'The museum opened on 22 November 2025. Its architecture copies the look of basalt columns, with planted terraces around the outside.'
      ],
      religious: null,
      highlights: ['Stan, one of the most complete T. rex skeletons ever found', 'The Murchison meteorite, older than the solar system', 'Fossils from the UAE\'s western desert', 'Dino play zone for under-sixes'],
      hours: { summary: 'Daily from 10:00', details: [], note: 'Closing time varies by season; check the official site.' },
      tickets: { required: true, price: 'About AED 70 for adults; under 18s free', how: ['Book online or at the door.', 'The Museums Pass covers Louvre Abu Dhabi, Zayed National Museum and the Natural History Museum and is cheaper than separate tickets.'], links: [{ label: 'Official site', url: 'https://nhmad.ae/en' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['The best of the Saadiyat museums for children.', 'Combine with teamLab Phenomena next door.']
    },
    {
      id: 'teamlab-phenomena', name: 'teamLab Phenomena Abu Dhabi', nativeName: 'تيم لاب فينومينا أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'entertainment'],
      coords: [24.5275, 54.405],
      tagline: 'Rooms of light, water and air that react to you.',
      overview: [
        'teamLab, the Japanese art collective, built this white, cloud-like venue for digital installations that respond to the people inside. Colours reorganise as you walk and whirlpools of light form around you.',
        'There is no fixed route. You wander between large connected rooms, some dry and some with shallow water.'
      ],
      history: [
        'The venue opened in April 2025 in the Saadiyat Cultural District, next to the Natural History Museum.'
      ],
      religious: null,
      highlights: ['Light Vortex', 'Order in Chaos', 'Wet and dry zones', 'Japanese patisserie'],
      hours: { summary: 'Daily 10:00 – 22:00; last entry two hours before closing', details: ['From 18:00, Monday to Thursday, entry is for over 18s only'], note: '' },
      tickets: { required: true, price: 'From about AED 155; changes by day and time slot', how: ['Book a dated ticket online.'], links: [{ label: 'Official site', url: 'https://www.teamlababudhabi.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5–2 hours',
      dress: 'Trousers you can roll above the knee; some floors are mirrored, so avoid short skirts.',
      tips: ['Weekday mornings are quietest.', 'You will walk barefoot in the wet areas.']
    },
    {
      id: 'qasr-al-hosn', name: 'Qasr Al Hosn', nativeName: 'قصر الحصن',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['heritage', 'museums'], featured: true,
      coords: [24.4823, 54.3553], wiki: 'https://en.wikipedia.org/wiki/Qasr_al-Hosn',
      tagline: 'The watchtower that a capital grew around.',
      overview: [
        'The oldest standing building in Abu Dhabi is a white fort surrounded by glass towers. Inside, a museum follows the settlement from a fishing and pearling village to a capital city.',
        'In the same block, artisans demonstrate palm weaving, Bedouin sadu weaving and talli embroidery at the House of Artisans, and Bait Al Gahwa shows how Arabic coffee is prepared.'
      ],
      history: [
        'It began in the 18th century as a watchtower guarding the island\'s fresh water and coast, and grew into a fort and the home of the ruling Al Nahyan family.',
        'It has since been the seat of government, home of the National Consultative Council and a national archive. After a long restoration it reopened as a museum in 2018.'
      ],
      religious: null,
      highlights: ['The original watchtower', 'House of Artisans', 'Bait Al Gahwa coffee ritual', 'Al Hosn Festival early each year'],
      hours: { summary: 'Open daily; Friday from the afternoon', details: [], note: 'Published times differ between sources. Confirm on the official site.' },
      tickets: { required: true, price: 'About AED 30 for adults (indicative)', how: ['Buy online or at the entrance.', 'The outdoor courtyard areas are free.'], links: [{ label: 'Official site', url: 'https://qasralhosn.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Hosn district, in the centre of the city, between Zayed the First Street and Hamdan Street.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1.5–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Come late in the day to see the white walls lit up against the skyline.', 'The Cultural Foundation, across the courtyard, often has a free exhibition.']
    },
    {
      id: 'cultural-foundation-abu-dhabi', name: 'Cultural Foundation Abu Dhabi', nativeName: 'المجمع الثقافي أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['museums', 'modern'],
      coords: [24.4828, 54.3574],
      tagline: 'Exhibitions, a theatre and a children\'s library like a pop-up book.',
      overview: [
        'Next to Qasr Al Hosn, the Cultural Foundation is the city\'s arts centre, with exhibition halls, artists\' studios and a 900-seat theatre.',
        'Its Children\'s Library fills three floors with soft "dunes" to read on and a falaj channel that carries books instead of water.'
      ],
      history: [
        'Opened in 1981, the building is one of the landmarks of modern Abu Dhabi. It reopened in stages from 2018 after a full restoration.'
      ],
      religious: null,
      highlights: ['Changing art exhibitions', 'Abu Dhabi Children\'s Library', 'Modernist tiled arcades'],
      hours: { summary: 'Open daily; times depend on the programme', details: [], note: 'Check the website for the current exhibitions and library hours.' },
      tickets: { required: 'partial', price: 'Exhibitions are often free; shows and classes are ticketed', how: ['Book shows and workshops online.'], links: [{ label: 'Official site', url: 'https://culturalfoundation.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Hosn district, beside Qasr Al Hosn.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit together with Qasr Al Hosn; they share a park.']
    },
    {
      id: 'qasr-al-watan', name: 'Qasr Al Watan (Presidential Palace)', nativeName: 'قصر الوطن',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['modern', 'heritage'], featured: true,
      coords: [24.4621, 54.3052], wiki: 'https://en.wikipedia.org/wiki/Qasr_Al_Watan',
      tagline: 'A working palace with a hall under a 37-metre dome.',
      overview: [
        'The presidential palace is still used for official summits, but visitors can walk through its Great Hall, council chambers and library of books about the UAE.',
        'The scale is the point: white granite and limestone outside, and thousands of hand-cut geometric patterns inside.'
      ],
      history: [
        'The palace was completed in 2017 and opened to visitors in March 2019, so that people could see how the country is governed and where its cabinet meets.'
      ],
      religious: null,
      highlights: ['The Great Hall', '"Spirit of Collaboration" council chamber', 'House of Knowledge with historic manuscripts', 'Palace in Motion light show'],
      hours: { summary: 'Open daily, usually from 10:00 or 11:00 to early evening', details: ['The Palace in Motion light show follows after dark'], note: 'Hours change every month and the palace closes for state events. Check the date on the official site.' },
      tickets: { required: true, price: 'About AED 65 adults, AED 30 children', how: ['Book online or at the visitor centre.', 'Children\'s and family rates are available.'], links: [{ label: 'Official tickets', url: 'https://www.qasralwatan.ae/en/tickets' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Ras Al Akhdar, at the western end of the Corniche. Park at the visitor centre, then take the shuttle to the palace.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Late afternoon, staying for the light show', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Bring ID; there is airport-style security.', 'Combine with Emirates Palace and the Founder\'s Memorial nearby.']
    },
    {
      id: 'abrahamic-family-house', name: 'Abrahamic Family House', nativeName: 'بيت العائلة الإبراهيمية',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['religious', 'modern'],
      coords: [24.5309, 54.4061], wiki: 'https://en.wikipedia.org/wiki/Abrahamic_Family_House',
      tagline: 'A mosque, a church and a synagogue in three equal cubes.',
      overview: [
        'Three stone buildings of the same size stand around a raised garden: the Eminence Ahmed El-Tayeb Mosque, St Francis Church and the Moses Ben Maimon Synagogue.',
        'Each keeps its own direction and character. A visitor centre explains the idea behind the site, and each house of worship is used by its own community.'
      ],
      history: [
        'The project followed the Document on Human Fraternity, signed in Abu Dhabi in February 2019 by Pope Francis and the Grand Imam of Al-Azhar. Designed by David Adjaye, it opened in early 2023.'
      ],
      religious: ['The mosque holds the daily and Friday prayers. The church and synagogue hold their own services. Visitors join tours outside worship times.'],
      highlights: ['Three contrasting interiors', 'Raised garden', 'Free visitor centre'],
      hours: { summary: 'Visits and tours roughly 10:00 – 17:00; Mondays unconfirmed', details: [], note: 'Sources disagree on Monday opening. Book on the official site to be sure.' },
      tickets: { required: false, price: 'Entry is free; some guided tours are paid', how: ['Visitors who are not there to worship should book in advance.'], links: [{ label: 'Official site', url: 'https://www.abrahamicfamilyhouse.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Cultural District, Saadiyat Island, about 15–20 minutes from central Abu Dhabi. Free parking.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Carry a scarf; women cover their hair in the mosque.', 'The Natural History Museum is a few minutes\' walk away.']
    },
    {
      id: 'baps-hindu-mandir-abu-dhabi', name: 'BAPS Hindu Mandir', nativeName: 'معبد بابس الهندوسي',
      region: 'abu-dhabi', city: 'Abu Mureikhah', categories: ['religious', 'modern'],
      coords: [24.6163, 54.7315], wiki: 'https://en.wikipedia.org/wiki/BAPS_Hindu_Mandir_Abu_Dhabi',
      tagline: 'The first traditional stone Hindu temple in the Gulf.',
      overview: [
        'Between Abu Dhabi and Dubai, this temple of pink sandstone and white marble was carved by hand in India and assembled here without steel reinforcement.',
        'Its seven spires stand for the seven emirates, and the carvings include camels and falcons beside scenes from Hindu tradition.'
      ],
      history: [
        'The land was given by the UAE leadership. The temple was inaugurated in February 2024 and opened to the public on 1 March 2024.'
      ],
      religious: ['An active place of worship for the Hindu community. Visitors of other faiths are welcome if they follow the rules.'],
      highlights: ['Hand-carved stone façade', 'Seven spires for seven emirates', 'Evening aarti ceremony'],
      hours: { summary: 'Tuesday – Sunday 9:00 – 20:00; closed Monday', details: [], note: 'Evening aarti is at about 19:30 on weekdays, with an extra session at weekends.' },
      tickets: { required: false, price: 'Free, but registration is compulsory', how: ['Book on the temple website; you will not be let in without a booking.', 'Bring a physical government ID (Emirates ID or passport).', 'Book only after you have arrived in the UAE.'], links: [{ label: 'Official booking', url: 'https://www.mandir.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Taf Road (E16), off the E11 Abu Dhabi–Dubai motorway at exit 366.', transport: 'A car or taxi is the practical way to get here.' },
      bestTime: 'Late afternoon; weekdays are calmer', duration: '1.5 hours',
      dress: 'Modest: shoulders, stomach and knees covered. Shoes come off.',
      tips: ['No outside food, and no drones.', 'Weekends and Hindu festivals are extremely busy.']
    },
    {
      id: 'heritage-village-abu-dhabi', name: 'Heritage Village', nativeName: 'القرية التراثية',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['heritage'],
      coords: [24.4767, 54.331],
      tagline: 'A camp, a souk and craftsmen at work on the Breakwater.',
      overview: [
        'Run by the Emirates Heritage Club, this open-air village recreates life before oil, with goat-hair tents, a small souk, a mosque and a well.',
        'Craftsmen make pottery, glass and woven goods in the workshops, and the beach side looks straight across to the Corniche towers.'
      ],
      history: [
        'The village was built to keep the skills of the desert, oasis and coast alive as the city modernised. It is a reconstruction, not an original settlement.'
      ],
      religious: null,
      highlights: ['Craft workshops', 'Bedouin tent and well', 'Skyline view across the water'],
      hours: { summary: 'Usually daily 9:00 – 16:00; Friday mainly in the afternoon and evening', details: [], note: 'Times differ between sources and change for events. Call +971 2 599 5454 first.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Abu Dhabi Breakwater, near Marina Mall.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Workshops are liveliest in the morning on weekdays.', 'Combine with Marina Mall and the Corniche.']
    },
    {
      id: 'al-maqtaa-fort-museum', name: 'Al Maqta\'a Fort & Museum', nativeName: 'قلعة ومتحف المقطع',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['heritage', 'museums'],
      coords: [24.4212, 54.4886], wiki: 'https://en.wikipedia.org/wiki/Al_Maqta',
      tagline: 'The old gateway where the ford reached the island.',
      overview: [
        'Before there was a bridge, travellers waded across to Abu Dhabi island here at low tide. A small fort, a customs building and a lone round tower standing in the water still mark the crossing.',
        'The museum in the old customs building covers the defence of the island and the history of the Abu Dhabi police.'
      ],
      history: [
        'The watchtower in the channel dates from the late 18th century. The customs house was built in the 1950s to check people entering the island, and the first Maqta bridge followed in the 1960s.',
        'The museum reopened in spring 2025 after a major restoration.'
      ],
      religious: null,
      highlights: ['Watchtower standing in the channel', 'Police uniforms and vintage patrol vehicles', 'View to the Grand Mosque'],
      hours: { summary: 'Saturday – Thursday 9:00 – 17:00; Friday 14:00 – 20:00', details: [], note: 'Confirm before you go; times are changed for events.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Beside Al Maqta Bridge, on the mainland side of the channel.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['A quick stop between the Grand Mosque and Souk Qaryat Al Beri.']
    },
    {
      id: 'wahat-al-karama', name: 'Wahat Al Karama', nativeName: 'واحة الكرامة',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['heritage', 'modern'],
      coords: [24.4135, 54.4788], wiki: 'https://en.wikipedia.org/wiki/Wahat_Al_Karama',
      tagline: 'Leaning tablets for the fallen, facing the Grand Mosque.',
      overview: [
        'The "Oasis of Dignity" is the national memorial to Emiratis who died in the service of their country. Thirty-one huge aluminium-clad tablets lean on one another above a shallow pool.',
        'The names of the fallen are engraved inside the round Pavilion of Honour. Across the water, the pool mirrors the domes of the Sheikh Zayed Grand Mosque.'
      ],
      history: [
        'The memorial was unveiled in November 2016 on Commemoration Day, 30 November, which marks the death of Salem Suhail bin Khamis in 1971, regarded as the country\'s first martyr.'
      ],
      religious: null,
      highlights: ['31 leaning tablets', 'Pavilion of Honour', 'Best reflection view of the Grand Mosque'],
      hours: { summary: 'Open daily', details: [], note: 'Honour-guard ceremonies take place at set times; check the website.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Opposite the eastern side of the Sheikh Zayed Grand Mosque.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Sunset and after dark', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Free guided tours can be booked.', 'This is a memorial: keep your voice low and do not climb on the tablets.']
    },
    {
      id: 'founders-memorial-abu-dhabi', name: 'The Founder\'s Memorial', nativeName: 'صرح زايد المؤسس',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['modern', 'heritage'],
      coords: [24.4631, 54.3222], wiki: 'https://en.wikipedia.org/wiki/The_Founder%27s_Memorial',
      tagline: 'A portrait of Sheikh Zayed drawn in hanging stars.',
      overview: [
        'At the end of the Corniche, a garden of desert plants surrounds "The Constellation", an artwork of more than a thousand suspended shapes that form the face of Sheikh Zayed when seen from the right spot.',
        'A small centre shows films and recordings of the founding father, and guides explain his life and ideas.'
      ],
      history: [
        'The memorial opened to the public in 2018, declared the Year of Zayed to mark a hundred years since his birth.'
      ],
      religious: null,
      highlights: ['The Constellation, best after dark', 'Elevated walkway with Corniche views', 'Garden of native plants and a falaj'],
      hours: { summary: 'Daily 9:00 – 22:00', details: [], note: 'Groups should book ahead.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.thefoundersmemorial.ae/en/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Ras Al Akhdar, at the western end of the Corniche, facing Emirates Palace.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'After sunset', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Ask a guide to show you where to stand to see the portrait.']
    },
    {
      id: 'emirates-palace', name: 'Emirates Palace', nativeName: 'قصر الإمارات',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['modern'],
      coords: [24.4624, 54.3175], wiki: 'https://en.wikipedia.org/wiki/Emirates_Palace',
      tagline: 'A palace hotel a kilometre long, with gold on the coffee.',
      overview: [
        'More than a kilometre from wing to wing, the city\'s most famous hotel looks like a palace from a story, with a golden dome over a marble hall.',
        'You do not need a room to see it. Visitors come for coffee dusted with 24-carat gold, dinner or a guided tour.'
      ],
      history: [
        'The hotel opened in 2005 and is now run by Mandarin Oriental. It has hosted Gulf summits and state guests.'
      ],
      religious: null,
      highlights: ['Great dome and marble lobby', 'Gold-topped coffee', 'Private beach with a day pass'],
      hours: { summary: 'Open daily; tours by arrangement', details: [], note: 'Public areas may close for official events.' },
      tickets: { required: 'partial', price: 'Lobby free; guided tour about AED 150', how: ['Reserve cafés, day passes and tours with the hotel.'], links: [{ label: 'Hotel site', url: 'https://www.mandarinoriental.com/en/abu-dhabi/emirates-palace' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Western end of the Corniche Road.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Late afternoon', duration: '1–2 hours',
      dress: 'Smart casual with shoulders and knees covered. Beachwear and sports clothes are turned away.',
      tips: ['Book afternoon tea in advance.', 'Qasr Al Watan and the Founder\'s Memorial are close by.']
    },
    {
      id: 'observation-deck-300-etihad-towers', name: 'Observation Deck at 300, Etihad Towers', nativeName: 'منصة المشاهدة 300 في أبراج الاتحاد',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['modern'],
      coords: [24.4593, 54.3213], wiki: 'https://en.wikipedia.org/wiki/Etihad_Towers',
      tagline: 'The highest view in the capital, from the 74th floor.',
      overview: [
        'The viewing lounge on the 74th floor of Tower 2 sits about 300 metres above the Corniche and looks out over Emirates Palace, the islands and the open Gulf.',
        'It works as a café, and it is known for its afternoon tea.'
      ],
      history: [
        'The five Etihad Towers were completed in 2011. The complex holds the Conrad hotel, offices, flats and a small luxury mall.'
      ],
      religious: null,
      highlights: ['360-degree city and sea view', 'Afternoon high tea', 'Bird\'s-eye view of Emirates Palace'],
      hours: { summary: 'Daily, about 9:30 – 20:00', details: [], note: 'Some sellers list it as closed on Sundays. Call +971 2 811 5666.' },
      tickets: { required: true, price: 'About AED 65–95, sometimes with café credit (indicative)', how: ['Pay on arrival or book online.'], links: [{ label: 'Hotel page', url: 'https://www.hilton.com/en/hotels/auhetci-conrad-abu-dhabi-etihad-towers/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'West Corniche Road, inside the Conrad Abu Dhabi Etihad Towers.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'An hour before sunset on a clear day', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Hazy summer days hide the view; winter is clearer.']
    },
    {
      id: 'capital-gate', name: 'Capital Gate', nativeName: 'بوابة العاصمة',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['modern'],
      coords: [24.4186, 54.4347], wiki: 'https://en.wikipedia.org/wiki/Capital_Gate',
      tagline: 'A tower that leans four times as far as Pisa.',
      overview: [
        'The 160-metre tower leans 18 degrees to the west, and Guinness World Records recognised it as the furthest-leaning man-made tower in the world.',
        'Offices and a hotel fill the inside. For most visitors it is a photo stop, best seen from the exhibition centre next door.'
      ],
      history: [
        'It was completed in 2011 by the Abu Dhabi National Exhibitions Company. The floors are stacked straight up to the 12th storey and then step outwards to create the lean.'
      ],
      religious: null,
      highlights: ['18-degree lean', 'Steel "splash" canopy sweeping down one side'],
      hours: { summary: 'Visible at any time; hotel and restaurants keep their own hours', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Khaleej Al Arabi Street, beside ADNEC.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Early morning or dusk for photos', duration: '20 minutes',
      dress: 'Casual and comfortable.',
      tips: ['Photograph it from across the road to show the full lean.']
    },
    {
      id: 'abu-dhabi-corniche', name: 'Abu Dhabi Corniche & Beach', nativeName: 'كورنيش أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['coast'], featured: true,
      approx: true, coords: [24.4744, 54.3405],
      tagline: 'Clean sand and a long seafront path in front of the skyline.',
      overview: [
        'The Corniche runs for about 8 km along the city\'s north-western shore, with separate lanes for walking and cycling, playgrounds, cafés and gardens.',
        'The Blue Flag beach at its western end is about 2 km long, with lifeguards and calm, shallow water.'
      ],
      history: [
        'The seafront was extended with reclaimed land in the early 2000s, giving the modern city its public front garden.'
      ],
      religious: null,
      highlights: ['Blue Flag beach', 'Cycle path', 'Skyline views at sunset'],
      hours: { summary: 'Promenade open at all times; swimming in daylight when lifeguards are on duty', details: [], note: '' },
      tickets: { required: 'partial', price: 'Promenade free; some beach sections charge a small fee', how: ['Pay at the gate of the family and quiet sections.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Corniche Road, on the north-western shore of the city.', transport: 'City buses run along Corniche Road; taxis are easy to find.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–3 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Rent a bike and ride the full length at sunset.', 'Swim only in the marked areas.']
    },
    {
      id: 'saadiyat-beach', name: 'Saadiyat Beach', nativeName: 'شاطئ السعديات',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['coast', 'nature'],
      coords: [24.5578, 54.4433],
      tagline: 'White sand where hawksbill turtles nest.',
      overview: [
        'Saadiyat\'s 9 km of natural white sand and clear water is the finest beach near the city. It is split between public access points, beach clubs and hotels.',
        'The dunes behind the beach are protected because critically endangered hawksbill turtles come ashore to nest, and dolphins are sometimes seen offshore.'
      ],
      history: [
        'The beach stayed almost untouched until Saadiyat Island was developed from the late 2000s with museums, hotels and homes set back behind the dunes.'
      ],
      religious: null,
      highlights: ['Powder-white sand', 'Protected turtle dunes', 'Museums a few minutes away'],
      hours: { summary: 'Daylight hours; beach clubs keep their own times', details: [], note: '' },
      tickets: { required: 'partial', price: 'Beach clubs sell day passes; prices vary by day', how: ['Book beach clubs ahead at weekends.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Saadiyat Island, about 15 minutes from the city centre by the E12.', transport: 'Taxi, or city buses to Saadiyat.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Stay on the boardwalks across the dunes.', 'Turtles nest from about March to June; do not use bright lights on the sand at night.']
    },
    {
      id: 'hudayriyat-island', name: 'Hudayriyat Island & Surf Abu Dhabi', nativeName: 'جزيرة الحديريات',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['coast', 'entertainment'],
      coords: [24.4181, 54.3597],
      tagline: 'Cycle tracks, beaches and the best artificial waves on Earth.',
      overview: [
        'The city\'s sports island has long cycling and running tracks, a beach, an aqua park, high ropes at Circuit X and food trucks along the Marsana waterfront.',
        'Surf Abu Dhabi makes waves for every level, including a long barrelling wave designed with the champion Kelly Slater.'
      ],
      history: [
        'The island opened to the public in stages from the late 2010s as a leisure district, linked to the city by its own bridge. Surf Abu Dhabi followed in 2024.'
      ],
      religious: null,
      highlights: ['Surf Abu Dhabi wave pool', 'Lit cycling tracks', 'Hudayriyat beach', 'Circuit X ropes and skate park'],
      hours: { summary: 'Island open daily; each venue keeps its own hours', details: [], note: '' },
      tickets: { required: 'partial', price: 'Island and tracks free; activities are ticketed', how: ['Book surf sessions well ahead.'], links: [{ label: 'Surf Abu Dhabi', url: 'https://www.surfabudhabi.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Over the Hudayriyat Bridge from Al Bateen, about 15–20 minutes from the centre.', transport: 'Taxi, or public bus 73.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Sports clothes, or swimwear for the water parks.',
      tips: ['Bikes can be rented on the island.', 'Evenings are cooler and the tracks are lit.']
    },
    {
      id: 'al-lulu-island', name: 'Al Lulu Island', nativeName: 'جزيرة اللؤلؤ',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['coast'],
      coords: [24.4996, 54.3457], wiki: 'https://en.wikipedia.org/wiki/Al_Lulu_Island',
      status: 'closed',
      notice: 'Construction began on Lulu Island in 2026 for a new residential district, and we found no confirmed public beach access or ferry. Enjoy the view from the Corniche instead, and check locally before booking any boat trip that promises a landing.',
      tagline: 'The empty sandbank island facing the Corniche.',
      overview: [
        'Lulu Island is the long, low strip of sand you see across the water from the Corniche. For years it was a quiet escape with beaches and city views, reached only by boat.',
        'A new development was confirmed in August 2026, with homes for up to 20,000 people and bridges to the Corniche and Mina Zayed.'
      ],
      history: [
        'The island is man-made. It was built up in the 1990s as a breakwater to protect the Corniche, and several earlier plans to develop it were dropped.'
      ],
      religious: null,
      highlights: ['Skyline view from the water', 'Seen from the whole length of the Corniche'],
      hours: { summary: 'No confirmed public access', details: [], note: '' },
      tickets: { required: false, price: 'No official ticket', how: ['Private boat operators sail around the island.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 500 metres offshore from the Corniche; no road link yet.', transport: 'Boat only.' },
      bestTime: 'November – March', duration: 'View only',
      dress: 'Casual and comfortable.',
      tips: ['A sunset cruise past the island gives the best skyline photos.']
    },
    {
      id: 'jubail-mangrove-park', name: 'Jubail Mangrove Park', nativeName: 'منتزه قرم الجبيل',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['nature', 'coast'], featured: true,
      coords: [24.546, 54.4867],
      tagline: 'A boardwalk floating through the mangroves.',
      overview: [
        'Wooden boardwalks wind between the trees just above the tide, with a viewing tower and signs about the birds, crabs and fish that live here.',
        'At high tide the trunks stand in clear water. At low tide you see the breathing roots and tidal pools. Kayak trips run by day and after dark.'
      ],
      history: [
        'The park opened in early 2020 to teach visitors about mangroves, which protect the coast, shelter young fish and store carbon.'
      ],
      religious: null,
      highlights: ['Boardwalk loops of different lengths', 'Kayaking, including night tours', 'Herons, flamingos and turtles'],
      hours: { summary: 'Open daily; go in daylight for the boardwalk', details: [], note: 'Check current opening times when you book.' },
      tickets: { required: true, price: 'About AED 15 for the boardwalk; kayaking extra', how: ['Book online, especially at weekends.'], links: [{ label: 'Official site', url: 'https://park.jubailisland.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Jubail Island, between Saadiyat and Yas, about 30 minutes from the centre.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Two hours either side of high tide; November – March', duration: '1.5 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Check the tide table: the walk looks best with water under the trees.', 'Bring insect repellent at dusk.']
    },
    {
      id: 'eastern-mangroves-abu-dhabi', name: 'Mangrove National Park (Eastern Mangroves)', nativeName: 'متنزه القرم الوطني',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['nature', 'coast'],
      coords: [24.4532, 54.4257], wiki: 'https://en.wikipedia.org/wiki/Mangrove_National_Park',
      tagline: 'A green forest in the sea, ten minutes from downtown.',
      overview: [
        'This protected forest holds most of the mangroves around Abu Dhabi. Channels wind through dense trees where flamingos, herons and crabs feed.',
        'The usual way to see it is by kayak or slow boat from the Eastern Mangroves promenade, which has cafés and a small marina.'
      ],
      history: [
        'The mangroves were extended by planting campaigns started by Sheikh Zayed and are now looked after by the Environment Agency – Abu Dhabi.'
      ],
      religious: null,
      highlights: ['Guided kayak tours', 'Birdlife at low tide', 'Waterfront promenade'],
      hours: { summary: 'Visible at all times; tours run in daylight and some evenings', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free to look; a two-hour kayak tour is about AED 160', how: ['Book with the operators at the marina.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/Mangrove-National-Park' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Sheikh Zayed bin Sultan Street (E10), on the eastern side of the island.', transport: 'Bus 56, taxi, or the free Experience Abu Dhabi shuttle.' },
      bestTime: 'November – March', duration: '2 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Early morning gives calm water and the most birds.']
    },
    {
      id: 'al-wathba-wetland-reserve', name: 'Al Wathba Wetland Reserve', nativeName: 'محمية الوثبة للأراضي الرطبة',
      region: 'abu-dhabi', city: 'Al Wathba', categories: ['nature'],
      coords: [24.2563, 54.6029], wiki: 'https://en.wikipedia.org/wiki/Al_Wathba_Wetland_Reserve',
      status: 'closed',
      notice: 'The Environment Agency – Abu Dhabi says the reserve is temporarily closed for development until further notice (page read in December 2026). Check its website before driving out.',
      tagline: 'Four thousand flamingos on a desert lake.',
      overview: [
        'Natural and man-made lakes here draw up to 4,000 greater flamingos in autumn and spring, with more than 250 other bird species recorded.',
        'When open, two marked trails of 1.5 km and 3 km lead to a bird hide, and there is a small visitor centre.'
      ],
      history: [
        'Sheikh Zayed set up the reserve in the 1990s after flamingos bred here. It was the first area in the emirate protected by law, became a Ramsar wetland in 2013, and joined the IUCN Green List in 2018.'
      ],
      religious: null,
      highlights: ['Greater flamingos', 'Bird hide and walking trails'],
      hours: { summary: 'Temporarily closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Free when open', how: ['Watch the Environment Agency website for reopening.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/Al-Wathba-Wetland-Reserve' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 30 minutes from the city by the E22 and E30.', transport: 'A car or taxi is the practical way to get here.' },
      bestTime: 'November – March', duration: '1.5 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['While it is closed, look for flamingos from Jubail Mangrove Park or Ras Al Khor in Dubai.']
    },
    {
      id: 'al-wathba-fossil-dunes', name: 'Al Wathba Fossil Dunes', nativeName: 'محمية الكثبان الأحفورية بالوثبة',
      region: 'abu-dhabi', city: 'Al Wathba', categories: ['nature'],
      coords: [24.1715, 54.5783],
      status: 'closed',
      notice: 'The Environment Agency – Abu Dhabi says the reserve is temporarily closed for development until further notice (page read in December 2026), although some tourism pages still list it as open. Check before driving out.',
      tagline: 'Waves of sand turned to stone.',
      overview: [
        'More than 1,700 fossil dunes rise from the plain here like frozen waves, carved into sharp shapes by the wind.',
        'They formed when groundwater minerals hardened old dunes into rock and the wind then stripped the loose sand away.'
      ],
      history: [
        'The dunes themselves took shape during the ice ages, roughly 120,000 to 150,000 years ago. The protected area opened to visitors in 2022 with paths, lights and a visitor centre.'
      ],
      religious: null,
      highlights: ['Wind-carved stone dunes', 'Lit walking trail when open'],
      hours: { summary: 'Temporarily closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Free when open', how: ['Watch the Environment Agency website for reopening.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/Al-Wathba-Fossil-Dunes' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 45 km south-east of Abu Dhabi, near the Al Wathba camel track.', transport: 'A car or taxi is the practical way to get here.' },
      bestTime: 'Sunset, November – March', duration: '1 hour',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Never climb on the formations; they crumble easily.']
    },
    {
      id: 'al-wathba-salt-lake', name: 'Al Wathba Long Salt Lake', nativeName: 'بحيرة الوثبة المالحة',
      region: 'abu-dhabi', city: 'Al Wathba', categories: ['nature'],
      coords: [24.1581, 54.5031],
      tagline: 'Turquoise water and white salt mushrooms in the desert.',
      overview: [
        'Two narrow, bright blue pools lie between low dunes. Salt crystals collect on the surface in round white crusts that look like mushrooms or ice.',
        'There are no facilities, no signs and no shade, which is part of the appeal.'
      ],
      history: [
        'The lake became famous in 2021, when photographs of the salt crust spread on social media. It is a modern feature of the area rather than a historic site.'
      ],
      religious: null,
      highlights: ['Salt "mushrooms"', 'Colour contrast at sunset'],
      hours: { summary: 'Open ground, daylight hours', details: [], note: 'Access has been closed at times. Turn back if you find barriers.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About an hour from the city near Al Wathba. The last part is a steep exit and roughly 15 minutes of dusty track.', transport: 'Car needed. Ordinary cars have made it in dry conditions; a 4x4 is safer.' },
      bestTime: 'Afternoon, November – March', duration: '1 hour',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Do not step on the salt; it breaks and takes a long time to grow back.', 'Leave before dark and take all rubbish home.']
    },
    {
      id: 'umm-al-emarat-park', name: 'Umm Al Emarat Park', nativeName: 'حديقة أم الإمارات',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['nature', 'entertainment'],
      coords: [24.4531, 54.3809], wiki: 'https://en.wikipedia.org/wiki/Umm_Al_Emarat_Park',
      tagline: 'The city\'s best family park, with a farm and a shade house.',
      overview: [
        'One of the oldest and largest parks in the city combines big lawns and mature trees with an animal barn, a botanic garden, play areas and an outdoor theatre.',
        'The tall Shade House recreates cooler, wetter climates and gives a view over the treetops.'
      ],
      history: [
        'It opened in 1982 as Mushrif Park, for women and children only. After a complete redesign it reopened for everyone under its present name.'
      ],
      religious: null,
      highlights: ['Shade House', 'Animal barn', 'Outdoor cinema and markets in winter'],
      hours: { summary: 'Open daily until late evening', details: [], note: 'Check the park site for current times.' },
      tickets: { required: true, price: 'About AED 5; under 3s free', how: ['Pay at the gate.'], links: [{ label: 'Official site', url: 'https://ummalemaratpark.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: '15th Street, between Airport Road and Al Karamah Street.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Outside food is not allowed, but there are cafés inside.']
    },
    {
      id: 'ferrari-world-abu-dhabi', name: 'Ferrari World Yas Island', nativeName: 'عالم فيراري جزيرة ياس',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment'], featured: true,
      coords: [24.4836, 54.6071], wiki: 'https://en.wikipedia.org/wiki/Ferrari_World',
      tagline: 'Formula Rossa and forty more rides under one red roof.',
      overview: [
        'Under a giant red roof, more than 40 rides and attractions follow the Ferrari theme, from the launch coaster Formula Rossa and the steep loop of Flying Aces to gentle rides through a miniature Italy.',
        'Most of the park is indoors, so it works all year.'
      ],
      history: [
        'It opened in November 2010 as the first Ferrari theme park in the world and helped turn Yas Island into a leisure destination.'
      ],
      religious: null,
      highlights: ['Formula Rossa', 'Flying Aces', 'Turbo Track', 'Karting and simulators'],
      hours: { summary: 'Opening days and times vary by season', details: [], note: 'Look up your date on the official calendar.' },
      tickets: { required: true, price: 'From about AED 345 (indicative); cheaper online and as multi-park tickets', how: ['Buy online before you go.', 'Multi-park tickets cover the four Yas parks.'], links: [{ label: 'Official tickets', url: 'https://www.ferrariworldabudhabi.com/en/tickets' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '5–7 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Do the big coasters first; they queue up after noon.', 'Check height limits before promising a ride to a child.']
    },
    {
      id: 'warner-bros-world-abu-dhabi', name: 'Warner Bros. World Yas Island', nativeName: 'عالم وارنر براذرز جزيرة ياس',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment'],
      coords: [24.4914, 54.6], wiki: 'https://en.wikipedia.org/wiki/Warner_Bros._World_Abu_Dhabi',
      tagline: 'Gotham, Metropolis and Looney Tunes, all indoors.',
      overview: [
        'One of the largest indoor theme parks in the world is split into six lands, including Gotham City, Metropolis, Cartoon Junction and Bedrock, with 29 rides.',
        'It is the easiest of the Yas parks for younger children, with characters walking around all day.'
      ],
      history: [
        'The park opened in July 2018, and a Harry Potter land has been announced as its next addition.'
      ],
      religious: null,
      highlights: ['29 rides in six lands', 'Character meet-and-greets', 'Fully air-conditioned'],
      hours: { summary: 'Opening days and times vary by season', details: [], note: 'Look up your date on the official calendar.' },
      tickets: { required: true, price: 'About AED 345–450 (indicative)', how: ['Buy online; booking 7 days ahead is usually discounted.'], links: [{ label: 'Official tickets', url: 'https://www.wbworldabudhabi.com/en/tickets/single-day-ticket' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '5–7 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Good choice for hot afternoons.', 'Weekdays outside school holidays have the shortest queues.']
    },
    {
      id: 'seaworld-abu-dhabi', name: 'SeaWorld Yas Island', nativeName: 'سي وورلد جزيرة ياس',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment', 'nature'],
      coords: [24.4859, 54.619], wiki: 'https://en.wikipedia.org/wiki/SeaWorld_Abu_Dhabi',
      tagline: 'Eight oceans\' worth of life in one indoor park.',
      overview: [
        'This indoor marine park is arranged in eight realms, from the Arctic and Antarctic to the tropics and the waters of Abu Dhabi, around one enormous aquarium.',
        'More than a hundred animal encounters and talks run each day, along with rides and shows.'
      ],
      history: [
        'It opened in May 2023 as the first SeaWorld outside the United States. A research and rescue centre for Gulf wildlife works next door.'
      ],
      religious: null,
      highlights: ['Endless Ocean aquarium', 'Abu Dhabi Ocean realm', 'Walruses, penguins and rays'],
      hours: { summary: 'Opening times vary by season', details: [], note: 'Look up your date on the official calendar.' },
      tickets: { required: true, price: 'About AED 405 for a single day', how: ['Buy online.'], links: [{ label: 'Official tickets', url: 'https://www.seaworldabudhabi.com/en/tickets/single-day-ticket' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '5–6 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bring a light jacket for the polar areas.', 'Check the times of talks and shows when you arrive.']
    },
    {
      id: 'yas-waterworld', name: 'Yas Waterworld', nativeName: 'ياس ووتروورلد',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment'],
      coords: [24.4879, 54.5995], wiki: 'https://en.wikipedia.org/wiki/Yas_Waterworld_Abu_Dhabi',
      tagline: 'Sixty slides built around the legend of a lost pearl.',
      overview: [
        'An Emirati story about a lost pearl runs through this water park of about 60 rides, slides and pools, from a giant tornado slide to a slow river and toddler pools.',
        'A newer "Lost City" area continues the story with more slides.'
      ],
      history: [
        'The park opened in January 2013 and has since been enlarged with the Lost City area.'
      ],
      religious: null,
      highlights: ['Dawwama six-person tornado slide', 'Liwa Loop drop slide', 'Bubble\'s Barrel surf wave', 'Lost City area'],
      hours: { summary: 'Usually from 10:00 to early evening, daily', details: [], note: 'Hours are longer at weekends and shorter in winter.' },
      tickets: { required: true, price: 'About AED 265–400 (indicative)', how: ['Buy online for the best price.'], links: [{ label: 'Official tickets', url: 'https://www.yaswaterworld.com/en/tickets' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'March – November; pools are temperature-controlled in winter', duration: '5–6 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Lockers and towels cost extra; bring your own towel.', 'Ladies-only sessions run on some evenings; check the calendar.']
    },
    {
      id: 'yas-skydive-arena', name: 'Yas SkyDive Arena (formerly CLYMB)', nativeName: 'ياس سكاي دايف أرينا',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment'],
      coords: [24.4859, 54.607], wiki: 'https://en.wikipedia.org/wiki/Clymb_Abu_Dhabi',
      tagline: 'Fly in a wind tunnel, then climb a 43-metre wall.',
      overview: [
        'Two activities share this building next to Yas Mall: indoor skydiving in what the operator calls the world\'s largest flight chamber, and climbing walls from beginner level to the tallest indoor wall in the region.',
        'Instructors look after first-timers, and all equipment is included.'
      ],
      history: [
        'It opened in late 2019 as CLYMB Abu Dhabi and has since been renamed Yas SkyDive Arena.'
      ],
      religious: null,
      highlights: ['Wind-tunnel flights for beginners', 'Climbing walls for all levels'],
      hours: { summary: 'Open daily; times vary', details: [], note: '' },
      tickets: { required: true, price: 'First climb from about AED 120; flights cost more', how: ['Book a time slot online.'], links: [{ label: 'Official site', url: 'https://www.clymbabudhabi.com/en' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Sports clothes and trainers that lace up.',
      tips: ['Older signs and booking sites still use the name CLYMB.', 'Check weight and age limits for flying.']
    },
    {
      id: 'yas-marina-circuit', name: 'Yas Marina Circuit', nativeName: 'حلبة مرسى ياس',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['entertainment', 'modern'],
      coords: [24.4723, 54.6059], wiki: 'https://en.wikipedia.org/wiki/Yas_Marina_Circuit',
      tagline: 'Formula 1\'s twilight finale — and you can cycle it for free.',
      overview: [
        'The home of the Abu Dhabi Grand Prix curls around a marina and under a glowing hotel. Outside race weekends you can join a venue tour, drive a race car or go karting.',
        'On selected evenings the track opens free of charge to walkers, runners and cyclists.'
      ],
      history: [
        'The circuit held its first Grand Prix in November 2009, which was also the first Formula 1 race to start in daylight and finish under lights.'
      ],
      religious: null,
      highlights: ['Track days and passenger rides', 'Yas Kartzone', 'Free evening training sessions'],
      hours: { summary: 'Depends on the event calendar', details: [], note: 'Closed to visitors around the Grand Prix, usually late November or early December.' },
      tickets: { required: 'partial', price: 'Tours, karting and driving are ticketed; training evenings are free', how: ['Book online; register for training evenings.'], links: [{ label: 'Official site', url: 'https://www.yasmarinacircuit.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'November – March', duration: '1–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bikes can be hired at the track on training evenings.']
    },
    {
      id: 'national-aquarium-abu-dhabi', name: 'The National Aquarium', nativeName: 'ناشونال أكواريوم أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['entertainment', 'nature'],
      coords: [24.402, 54.4959],
      tagline: '46,000 animals on the Al Qana waterfront.',
      overview: [
        'The largest aquarium in the Middle East has ten zones, taking in a flooded forest, a volcanic area and the waters of the UAE, with sharks, rays and a huge snake.',
        'Certified divers can book shark dives, and beginners can take a trial dive.'
      ],
      history: [
        'It opened in November 2021 as the centrepiece of Al Qana, a waterfront district of restaurants and cinemas.'
      ],
      religious: null,
      highlights: ['Ten themed zones', 'Glass-bottom walkway and boat experiences', 'Shark dives'],
      hours: { summary: 'Daily, about 10:00 – 22:00', details: [], note: 'Confirm on the official site.' },
      tickets: { required: true, price: 'From about AED 95 (indicative)', how: ['Buy online or at the door.'], links: [{ label: 'Official site', url: 'https://thenationalaquarium.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Qana, Rabdan, beside the Maqta channel, ten minutes from the Grand Mosque.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Combine with an evening walk and dinner at Al Qana.']
    },
    {
      id: 'emirates-park-zoo', name: 'Emirates Park Zoo', nativeName: 'حديقة الإمارات للحيوانات',
      region: 'abu-dhabi', city: 'Al Bahyah', categories: ['entertainment', 'nature'],
      coords: [24.5465, 54.6737],
      tagline: 'Feed a giraffe on the way to Dubai.',
      overview: [
        'More than 1,500 animals of over 200 species live at this private zoo, including lions, elephants, hippos, primates and reptiles.',
        'Guided feeding sessions and keeper talks run through the day, and there are chalets for staying overnight.'
      ],
      history: [
        'It is a private zoo that grew from a small animal park in the late 2000s.'
      ],
      religious: null,
      highlights: ['Giraffe and elephant feeding', 'Sea lion presentations', 'Overnight chalets'],
      hours: { summary: 'Open daily; times on the official site', details: [], note: '' },
      tickets: { required: true, price: 'From about AED 65; animal encounters extra', how: ['Buy online or at the gate.'], links: [{ label: 'Official site', url: 'https://emiratesparkzooandresort.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Bahyah, about 15 minutes from Yas Island, near the E11.', transport: 'A car or taxi is the practical way to get here.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Go at feeding times, when the animals are active.', 'Al Ain Zoo is larger if you are choosing only one.']
    },
    {
      id: 'abu-dhabi-falcon-hospital', name: 'Abu Dhabi Falcon Hospital', nativeName: 'مستشفى أبوظبي للصقور',
      region: 'abu-dhabi', city: 'Al Shamkha', categories: ['heritage', 'nature'],
      coords: [24.4083, 54.6987],
      tagline: 'Where falcons travel with passports and wait on perches.',
      overview: [
        'The world\'s largest falcon hospital treats about 11,000 birds a year. On the guided tour you see the waiting room of hooded falcons, watch a check-up or a feather repair, and can hold a bird on your glove.',
        'A small museum explains falconry, which UNESCO lists as living heritage.'
      ],
      history: [
        'It opened on 3 October 1999 as the first public hospital for falcons in the country, and later added clinics for other animals.'
      ],
      religious: null,
      highlights: ['Falcons at close range', 'Treatment room demonstration', 'Falconry museum'],
      hours: { summary: 'Tours on set days by booking only', details: [], note: 'Working hospital: you cannot walk in without a booking.' },
      tickets: { required: true, price: 'Guided tour; ask for the current price when booking', how: ['Book directly on the hospital website. Resellers charge much more, usually with transport.'], links: [{ label: 'Official site', url: 'https://falconhospital.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Shamkha, near the airport, about 35 minutes from the city.', transport: 'A car or taxi is the practical way to get here.' },
      bestTime: 'October – March, the hunting season', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Move slowly and keep your voice down near the birds.']
    },
    {
      id: 'yas-mall', name: 'Yas Mall', nativeName: 'ياس مول',
      region: 'abu-dhabi', city: 'Yas Island', categories: ['shopping'],
      coords: [24.4885, 54.6088], wiki: 'https://en.wikipedia.org/wiki/Yas_Mall',
      tagline: 'Abu Dhabi\'s biggest mall, attached to Ferrari World.',
      overview: [
        'With more than 370 shops and about 60 places to eat on three bright levels, Yas Mall is the largest in the emirate.',
        'It is connected to Ferrari World and holds KidZania, a mini city where children try out jobs.'
      ],
      history: [
        'It opened in November 2014 as part of the growth of Yas Island.'
      ],
      religious: null,
      highlights: ['International and Gulf brands', 'KidZania', '20-screen cinema'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.yasmall.ae/en/home' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Yas Island, about 30 minutes from central Abu Dhabi and about an hour from Dubai Marina, off the E10/E12.', transport: 'Taxi, or the free Yas Island shuttle between the parks, the mall and the hotels.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–4 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Tourists can claim VAT back on purchases of AED 250 or more in shops that take part; ask for a tax-free form.', 'A handy lunch stop between the theme parks.']
    },
    {
      id: 'galleria-al-maryah-island', name: 'The Galleria Al Maryah Island', nativeName: 'الغاليريا جزيرة المارية',
      region: 'abu-dhabi', city: 'Al Maryah Island', categories: ['shopping'],
      coords: [24.5015, 54.3891], wiki: 'https://en.wikipedia.org/wiki/The_Galleria',
      tagline: 'Luxury labels and waterfront dining in the financial district.',
      overview: [
        'The capital\'s smartest mall has over 400 shops, from Louis Vuitton and Chanel to Zara and H&M, and more than 100 restaurants, many with terraces on the water.',
        'A 21-screen cinema and a rooftop park make it easy to spend an evening here.'
      ],
      history: [
        'It opened in 2013 as a small luxury mall and was greatly enlarged in 2019.'
      ],
      religious: null,
      highlights: ['Designer boutiques', 'Waterfront terraces', 'Rooftop family area'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://thegalleria.ae/en/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Maryah Island, just east of the city centre.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Eat outside in winter for the skyline view.']
    },
    {
      id: 'abu-dhabi-mall', name: 'Abu Dhabi Mall', nativeName: 'أبوظبي مول',
      region: 'abu-dhabi', city: 'Al Zahiyah', categories: ['shopping'],
      coords: [24.4961, 54.3832], wiki: 'https://en.wikipedia.org/wiki/Abu_Dhabi_Mall',
      tagline: 'The dependable downtown mall with over 200 shops.',
      overview: [
        'A long-standing favourite in the city centre, with more than 200 shops, a supermarket, cinema and play area.',
        'It is a practical place for perfume, jewellery, clothes and everyday needs if you are staying downtown.'
      ],
      history: [
        'It opened in 2001, one of the first large modern malls in the capital.'
      ],
      religious: null,
      highlights: ['Perfume and gold shops', 'Cinema and children\'s area'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.abudhabi-mall.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Zahiyah (the old Tourist Club Area), beside the Beach Rotana hotel.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Walkable from many mid-range city hotels.']
    },
    {
      id: 'marina-mall-abu-dhabi', name: 'Marina Mall Abu Dhabi', nativeName: 'المارينا مول أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['shopping'],
      coords: [24.4756, 54.3223], wiki: 'https://en.wikipedia.org/wiki/Marina_Mall,_Abu_Dhabi',
      tagline: 'Shopping on the Breakwater with skyline views.',
      overview: [
        'Marina Mall has more than 300 shops and services over five levels, at the tip of the Breakwater facing the Corniche.',
        'Its position makes it easy to combine with the Heritage Village and the great flagpole nearby.'
      ],
      history: [
        'The mall opened on 28 March 2001 and has been one of the city\'s main shopping addresses since.'
      ],
      religious: null,
      highlights: ['Skyline views from the Breakwater', 'Large supermarket and cinema'],
      hours: { summary: 'Daily, about 9:00 – 22:30', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.marinamall.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Breakwater, across the bridge from the western Corniche.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Walk out to the sea wall after shopping for the evening view.']
    },
    {
      id: 'al-wahda-mall', name: 'Al Wahda Mall', nativeName: 'الوحدة مول',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['shopping'],
      coords: [24.4703, 54.3727], wiki: 'https://en.wikipedia.org/wiki/Al_Wahda_Mall',
      tagline: 'Busy, central and good value, beside the bus station.',
      overview: [
        'Al Wahda is where residents shop: about 350 high-street brands around a sunlit atrium, plus a very large Lulu Hypermarket.',
        'It suits travellers looking for reasonable prices, luggage, clothes or food to take home.'
      ],
      history: [
        'It opened in 2007 and was later extended.'
      ],
      religious: null,
      highlights: ['Lulu Hypermarket for spices, dates and snacks', 'Large food court'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.alwahda-mall.com/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Hazza bin Zayed the First Street, central Abu Dhabi.', transport: 'Next to the main bus station, with intercity buses to Dubai and Al Ain.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Useful for a stop before catching an intercity bus.']
    },
    {
      id: 'reem-mall-snow-abu-dhabi', name: 'Reem Mall & Snow Abu Dhabi', nativeName: 'ريم مول وسنو أبوظبي',
      region: 'abu-dhabi', city: 'Al Reem Island', categories: ['shopping', 'entertainment'],
      coords: [24.4884, 54.4006], wiki: 'https://en.wikipedia.org/wiki/Reem_Mall',
      tagline: 'Shops outside, a snow village inside.',
      overview: [
        'Reem Mall has about 400 brands and 85 places to eat, but its star is Snow Abu Dhabi, one of the largest indoor snow parks in the world.',
        'The snow park is kept below freezing and has toboggan runs, a small train and a dozen rides for children.'
      ],
      history: [
        'The mall opened in 2023, with Snow Abu Dhabi following in the same year.'
      ],
      religious: null,
      highlights: ['Indoor snow play area', 'Large hypermarket and cinema'],
      hours: { summary: 'Mall daily, usually 10:00 – 22:00; snow park hours vary', details: [], note: '' },
      tickets: { required: 'partial', price: 'Mall free; snow park ticketed', how: ['Snow park tickets include warm clothing. Buy online.'], links: [{ label: 'Official site', url: 'https://reemmall.ae/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Al Reem Island, just off the city centre.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–4 hours',
      dress: 'Casual for the mall; bring socks and long trousers for the snow.',
      tips: ['A welcome break in July and August.']
    },
    {
      id: 'world-trade-center-souk-abu-dhabi', name: 'The Souk at World Trade Center', nativeName: 'السوق في مركز التجارة العالمي أبوظبي',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['shopping', 'modern'],
      coords: [24.4881, 54.3564], wiki: 'https://en.wikipedia.org/wiki/World_Trade_Center_Abu_Dhabi',
      tagline: 'The old Central Market, redrawn in wooden lattice.',
      overview: [
        'Three levels of carved wooden screens, coloured light and small courtyards house shops selling perfume, textiles, sweets and crafts.',
        'A footbridge links the souk to a modern mall with international brands.'
      ],
      history: [
        'It stands on the site of Abu Dhabi\'s original Central Market, which had served the city since the 1970s and was demolished in 2005. The new souk was designed by Foster + Partners.'
      ],
      religious: null,
      highlights: ['Timber lattice interiors', 'Oud, spices and dates', 'Rooftop terraces'],
      hours: { summary: 'Daily, usually 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://wtcad.ae/en/home' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Hamdan Street and Khalifa Street, downtown.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Friendly bargaining is fine in the small shops, but not in the mall.']
    },
    {
      id: 'souk-qaryat-al-beri', name: 'Souk Qaryat Al Beri', nativeName: 'سوق قرية البري',
      region: 'abu-dhabi', city: 'Abu Dhabi', categories: ['shopping', 'modern'],
      coords: [24.4086, 54.491],
      tagline: 'Canals, abras and a view of the Grand Mosque.',
      overview: [
        'This small waterside souk borrows from Arabian markets and Venice, with canals crossed by little boats.',
        'People come mainly for dinner: the terraces look across the channel to the lit domes of the Sheikh Zayed Grand Mosque.'
      ],
      history: [
        'It was built in the late 2000s as part of the Shangri-La complex beside the old Maqta crossing.'
      ],
      religious: null,
      highlights: ['Mosque view after dark', 'Abra rides', 'Craft and gift shops'],
      hours: { summary: 'Daily 10:00 – 22:00; until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Between the Bridges (Bain Al Jisrain), beside the Shangri-La hotel.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Go after visiting the mosque at sunset.']
    },
    {
      id: 'mina-zayed-markets', name: 'Mina Zayed Markets & Dhow Harbour', nativeName: 'أسواق ميناء زايد',
      region: 'abu-dhabi', city: 'Mina Zayed', categories: ['shopping', 'heritage'],
      approx: true, coords: [24.5173, 54.3792],
      tagline: 'Fish auctions, forty kinds of dates and wooden dhows.',
      overview: [
        'The port district is where the city buys fresh fish, fruit, dates, plants and carpets. At the fish market you can choose a fish and have it cooked on the spot.',
        'Wooden dhows still tie up at the harbour next door, and warehouses nearby have been turned into the 421 arts campus.'
      ],
      history: [
        'The port opened in the early 1970s. The markets have been rebuilt in new halls in recent years as part of the renewal of the whole district.'
      ],
      religious: null,
      highlights: ['Fish market with cooked-to-order seafood', 'Date sellers', 'Dhow harbour', '421 Arts Campus'],
      hours: { summary: 'Daily from early morning to late evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Mina Zayed, 5–10 minutes from the city centre. Parking on site.', transport: 'Taxi or ride-hailing app; the free Experience Abu Dhabi shuttle bus also links the main sights.' },
      bestTime: 'Early morning for the fish, evening for dates and carpets', duration: '1–2 hours',
      dress: 'Shoes that can get wet at the fish market.',
      tips: ['Taste before you buy: date sellers expect it.', 'Agree on the cooking price before handing over your fish.']
    },
    {
      id: 'al-ain-oasis', name: 'Al Ain Oasis', nativeName: 'واحة العين',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'nature'], unesco: true, featured: true,
      coords: [24.2148, 55.7679], wiki: 'https://en.wikipedia.org/wiki/Al_Ain_Oasis',
      tagline: '147,000 palms still watered by ancient channels.',
      overview: [
        'Shaded lanes run between old mud walls and more than a hundred varieties of date palm, over 1,200 hectares in the middle of the city. Mango, fig and banana trees grow beneath them.',
        'The falaj, a system of underground and open channels, still brings water to family plots in turn. The Eco-Centre at the entrance explains how it works.'
      ],
      history: [
        'People have farmed here for thousands of years using the falaj, one of the oldest irrigation methods in the region.',
        'In 2011 the oasis became part of the UAE\'s first UNESCO World Heritage Site, the Cultural Sites of Al Ain.'
      ],
      religious: null,
      highlights: ['Falaj channels in use', 'Eco-Centre', 'Walking, cycling and pony-cart lanes'],
      hours: { summary: 'Open daily in daylight and early evening', details: [], note: 'Eco-Centre hours are shorter than the oasis itself.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Main gate in the city centre near Al Ain Museum.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '1.5–2 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Dates ripen from about June to September.', 'The farms are private: stay on the lanes and do not pick fruit.', 'Al Ain Museum is right beside the eastern gate.']
    },
    {
      id: 'al-jahili-fort', name: 'Al Jahili Fort', nativeName: 'قلعة الجاهلي',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'museums'], unesco: true, featured: true,
      coords: [24.2162, 55.7521], wiki: 'https://en.wikipedia.org/wiki/Al_Jahili_Fort',
      tagline: 'A layered round tower like a clay wedding cake.',
      overview: [
        'One of the largest forts in the UAE, Al Jahili has a square walled keep and a separate round tower of four shrinking tiers that appears on countless postcards.',
        'An exhibition inside covers the British explorer Wilfred Thesiger, who crossed the Empty Quarter with Bedouin companions in the 1940s and was known here as Mubarak bin London.'
      ],
      history: [
        'Sheikh Zayed bin Khalifa, known as Zayed the First, built it in the 1890s to protect the palm groves and as a cool summer home near fresh water. It was later used by the Trucial Oman Scouts and was restored in 2007–2008.'
      ],
      religious: null,
      highlights: ['Four-tier round tower', 'Thesiger photographs', 'Large courtyard used for concerts'],
      hours: { summary: 'Open Tuesday – Sunday, usually from morning to late afternoon; Friday from the afternoon', details: [], note: 'Confirm current times before visiting.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Near Al Jahili Park in the centre.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Late afternoon, when the walls glow', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Walk from here to Al Ain Oasis and the palace museum area.']
    },
    {
      id: 'qasr-al-muwaiji', name: 'Qasr Al Muwaiji', nativeName: 'قصر المويجعي',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'museums'],
      coords: [24.2251, 55.7273], wiki: 'https://en.wikipedia.org/wiki/Qasr_Al_Muwaiji',
      tagline: 'The mud-brick house where a president was born.',
      overview: [
        'This square fort-palace was the family home and office of Sheikh Zayed when he governed the Al Ain region, long before the country existed.',
        'A glass gallery in the courtyard tells the life of his son Sheikh Khalifa bin Zayed, born here in 1948 and later the second president of the UAE.'
      ],
      history: [
        'It was built in the early 20th century. Sheikh Zayed moved in in 1946 as Ruler\'s Representative and held his open council here. After a long restoration it opened as a museum in 2015.'
      ],
      religious: null,
      highlights: ['Restored mud-brick towers', 'Glass exhibition hall', 'Palm grove next door'],
      hours: { summary: 'Open Tuesday – Sunday; closed Monday; Friday from the afternoon', details: [], note: 'Call +971 3 711 8222 to confirm.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Al Muwaiji district, west of the centre.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Free guided tours are often available; ask at the desk.']
    },
    {
      id: 'al-ain-museum', name: 'Al Ain Museum & Sultan Fort', nativeName: 'متحف العين وحصن سلطان',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['museums', 'heritage'], featured: true,
      coords: [24.2164, 55.7742], wiki: 'https://en.wikipedia.org/wiki/Al_Ain_National_Museum',
      tagline: 'The country\'s first museum, reborn in 2025.',
      overview: [
        'Around 1,800 objects follow people in the Al Ain region from the first stone tools to the 20th century. During construction, archaeologists found ancient tombs and a falaj on the site, and these are now shown where they were discovered.',
        'The historic Sultan Fort stands beside the new galleries.'
      ],
      history: [
        'Sheikh Zayed founded the museum in 1969, before the UAE was formed. Sultan Fort dates from the early 20th century.',
        'After several years of rebuilding, the museum reopened on 24 October 2025 with more than 8,000 square metres of space.'
      ],
      religious: null,
      highlights: ['Tombs and a falaj preserved in place', 'Finds from Hili and Jebel Hafit', 'Sultan Fort'],
      hours: { summary: 'Daily 9:00 – 19:00; last entry 18:45', details: [], note: '' },
      tickets: { required: true, price: 'About AED 45–50 for adults (indicative)', how: ['Buy online or at the door.'], links: [{ label: 'Al Ain visitor site', url: 'https://visitalain.ae/en' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Beside the eastern gate of Al Ain Oasis.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['See this before the archaeological sites; it explains what you will find there.']
    },
    {
      id: 'al-ain-palace-museum', name: 'Al Ain Palace Museum', nativeName: 'متحف قصر العين',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'museums'],
      coords: [24.2152, 55.7602], wiki: 'https://en.wikipedia.org/wiki/Sheikh_Zayed_Palace_Museum',
      status: 'closed',
      notice: 'The palace museum has been listed as temporarily closed since July 2024, and we found no confirmed reopening date as of December 2026. Check before you travel for it.',
      tagline: 'Sheikh Zayed\'s own desert palace and gardens.',
      overview: [
        'The former home of Sheikh Zayed and his family is a warm terracotta-coloured palace of courtyards, simple majlis rooms and gardens at the edge of the oasis.',
        'When open, visitors walk through the family\'s private rooms and see a tent and a Land Rover like those he used on desert journeys.'
      ],
      history: [
        'The palace was built in 1937, and Sheikh Zayed lived here until 1966, when he became Ruler of Abu Dhabi. It opened as a museum in 2001.'
      ],
      religious: null,
      highlights: ['Majlis rooms', 'Courtyard gardens'],
      hours: { summary: 'Temporarily closed', details: [], note: '' },
      tickets: { required: false, price: 'Closed at present', how: ['Watch the Al Ain visitor site for reopening.'], links: [{ label: 'Al Ain visitor site', url: 'https://visitalain.ae/en' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. On the western edge of Al Ain Oasis.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit Al Jahili Fort and Qasr Al Muwaiji instead for the same story.']
    },
    {
      id: 'hili-archaeological-park', name: 'Hili Archaeological Park', nativeName: 'حديقة آثار هيلي',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['archaeology'], unesco: true, featured: true,
      coords: [24.2932, 55.7941], wiki: 'https://en.wikipedia.org/wiki/Hili_Archaeological_Park',
      tagline: 'A 4,000-year-old tomb carved with people and antelopes.',
      overview: [
        'A quiet garden protects the remains of Bronze Age towers, houses and tombs. The Hili Grand Tomb, a circle of finely cut stone 12 metres across, has carved human and animal figures over its two entrances.',
        'At nearby Hili 8, archaeologists found some of the earliest evidence of farming in the country.'
      ],
      history: [
        'The settlement goes back to about 3000 BC. Most of what stands in the park belongs to the Umm an-Nar period, about 2500–2000 BC. It was excavated from the 1960s onwards and is part of the UNESCO site.'
      ],
      religious: null,
      highlights: ['Hili Grand Tomb with carved reliefs', 'Bronze Age tower foundations', 'Shaded gardens'],
      hours: { summary: 'Open daily from afternoon to late evening in most seasons', details: [], note: 'Times vary; call the Al Ain visitor line before driving out.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Hili, about 15 minutes north of the centre, off the Dubai road.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Hili Fun City is close by if you have children with you.']
    },
    {
      id: 'bidaa-bint-saud', name: 'Bidaa Bint Saud', nativeName: 'بدع بنت سعود',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['archaeology', 'nature'], unesco: true,
      coords: [24.3837, 55.718], wiki: 'https://en.wikipedia.org/wiki/Bidaa_Bint_Saud',
      tagline: 'Tombs on a lonely desert rock beside a caravan route.',
      overview: [
        'A 40-metre rocky hill, Gharn Bint Saud, rises from the sand north of Al Ain. Stone tombs line its ridge, some of them about 5,000 years old.',
        'Beside it are an Iron Age building and one of the oldest falaj systems known in the area.'
      ],
      history: [
        'Caravans between Al Ain and the northern coast used the hill as a landmark. Digs have found pottery, stone vessels and bronze arrowheads. It joined the UNESCO World Heritage List in 2011.'
      ],
      religious: null,
      highlights: ['Stone tombs on the ridge', 'Iron Age building', 'Wide desert views'],
      hours: { summary: 'Open-air site, listed as open at all times', details: [], note: 'Some parts may be fenced for protection.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'About 25 km north of Al Ain, just off the E66 Al Ain–Dubai road.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '45 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['There is no shade, water or toilet.', 'Do not climb on the tombs or move stones.']
    },
    {
      id: 'jebel-hafit-desert-park', name: 'Jebel Hafit Desert Park & Beehive Tombs', nativeName: 'متنزه جبل حفيت الصحراوي',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['archaeology', 'nature'], unesco: true,
      coords: [24.0707, 55.8047], wiki: 'https://en.wikipedia.org/wiki/Mezyad_Desert_Park',
      tagline: 'Five-thousand-year-old domed tombs below the mountain.',
      overview: [
        'Small stone tombs shaped like beehives stand in rows on the gravel plain at the eastern foot of Jebel Hafit. You can walk or cycle between them on marked trails, or see them on a guided buggy or horse ride.',
        'The park also has campsites and fossil beds from the time when this was the sea floor.'
      ],
      history: [
        'The tombs, dating from about 3200 to 2700 BC, gave their name to the Hafit period, the start of the Bronze Age in the region. A Danish team excavated them from 1959. They are part of the UNESCO site.'
      ],
      religious: null,
      highlights: ['Restored beehive tombs', 'Mountain-bike and hiking trails', 'Tents and camping'],
      hours: { summary: 'Open daily in season; activities by booking', details: [], note: 'Call +971 3 711 8362 for current hours.' },
      tickets: { required: 'partial', price: 'Small entry or activity fees may apply', how: ['Ask when you book your activity.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Mezyad, about 30 minutes south of central Al Ain, on the eastern side of the mountain.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '2 hours, or overnight',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['This is on the opposite side from the summit road; allow time for both.']
    },
    {
      id: 'jebel-hafit', name: 'Jebel Hafit', nativeName: 'جبل حفيت',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['nature'], unesco: true, featured: true,
      coords: [24.058, 55.7809], wiki: 'https://en.wikipedia.org/wiki/Jebel_Hafeet',
      tagline: 'A lone mountain and one of the great driving roads.',
      overview: [
        'Jebel Hafit rises 1,249 metres straight out of the plain on the border with Oman. A smooth road climbs it in a long series of bends, with viewpoints on the way and a large terrace at the top.',
        'At sunset you look down on the city lights on one side and the empty desert on the other.'
      ],
      history: [
        'The mountain is a fold of limestone full of sea fossils. The caves and slopes shelter rare animals and plants, and its Bronze Age tombs are part of the UNESCO-listed Cultural Sites of Al Ain.'
      ],
      religious: null,
      highlights: ['Mountain road of about 12 km', 'Sunset terrace', 'Fossils in the rock'],
      hours: { summary: 'Road normally open day and night', details: [], note: 'The road closes at times for cycling races, filming or bad weather.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'About 30 minutes from central Al Ain by a wide, lit road.', transport: 'Car or taxi; agree a waiting price with the taxi for the return.' },
      bestTime: 'Sunset, November – March', duration: '2 hours',
      dress: 'Bring a jacket; the summit is clearly cooler and windy.',
      tips: ['Use low gear on the way down.', 'The tombs are at the bottom on the other side, not on this road.']
    },
    {
      id: 'green-mubazzarah', name: 'Green Mubazzarah', nativeName: 'المبزرة الخضراء',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['nature'],
      coords: [24.1062, 55.7488],
      tagline: 'Lawns and hot springs under a bare mountain.',
      overview: [
        'At the foot of Jebel Hafit, hot spring water runs in channels through wide green lawns where families picnic and warm their feet.',
        'There are separate bathing pools for men and women, a small lake, playgrounds and simple chalets.'
      ],
      history: [
        'The desert valley was planted as a public park around the hot springs, and it has been a favourite winter weekend place for families ever since.'
      ],
      religious: null,
      highlights: ['Warm-water channels', 'Picnic lawns', 'View up to Jebel Hafit'],
      hours: { summary: 'Park open at all times; pools in daytime and evening', details: [], note: '' },
      tickets: { required: 'partial', price: 'Park free; bathing pools charge a small fee', how: ['Pay at the pools.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Beside the start of the Jebel Hafit road, 20–25 minutes from central Al Ain.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Test the water first; it can be very hot near the source.', 'Weekends are crowded after sunset.']
    },
    {
      id: 'al-qattara-oasis', name: 'Al Qattara Oasis, Souq & Arts Centre', nativeName: 'واحة القطارة',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'museums'], unesco: true,
      coords: [24.2646, 55.7503], wiki: 'https://en.wikipedia.org/wiki/Al_Qattara_Oasis',
      tagline: 'A traditional market street beside the palms.',
      overview: [
        'One of six historic oases in the city, Al Qattara has a restored souq where women sell crafts, perfume and home cooking during winter markets.',
        'The Arts Centre, in a restored fort, holds exhibitions and classes. In its basement you can see an archaeological dig that cuts through 3,000 years of soil layers.'
      ],
      history: [
        'The souq was built in the mid-20th century and is one of the oldest surviving markets in the area. The arts centre opened in 2011.'
      ],
      religious: null,
      highlights: ['Old souq arcade', 'Excavation in the arts centre', 'Quiet palm lanes'],
      hours: { summary: 'Oasis in daylight; market mainly on winter weekend evenings', details: [], note: 'Check that the market is running before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/1343/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Al Qattara district, north of the centre.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Bring cash for the market stalls.']
    },
    {
      id: 'mezyad-fort', name: 'Mezyad Fort', nativeName: 'قلعة مزيد',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage'],
      coords: [24.0213, 55.8334], wiki: 'https://en.wikipedia.org/wiki/Mezyad_Fort',
      status: 'check',
      notice: 'We could not confirm whether the fort is currently open to visitors. Ask the Al Ain visitor line or your hotel before driving out; the outside can be seen from the road.',
      tagline: 'A lonely fort between the mountain and the border.',
      overview: [
        'Low mud-coloured walls and corner towers surround a courtyard garden here, in open desert south of Jebel Hafit near the Oman border.',
        'It is one of the quietest forts in the region and a good place for photographs in low light.'
      ],
      history: [
        'The fort dates from the 19th century and guarded the southern approach to Al Ain. It later served as a police and border post, and was restored for visitors.'
      ],
      religious: null,
      highlights: ['Corner towers', 'Mountain backdrop'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Mezyad, about 30 km south of central Al Ain, near the border crossing.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Combine with Jebel Hafit Desert Park, 10 minutes away.', 'Keep away from the border post itself and do not photograph it.']
    },
    {
      id: 'al-murabba-fort', name: 'Al Murabba Fort & Police Museum', nativeName: 'قلعة المربعة',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage', 'museums'],
      coords: [24.2208, 55.775],
      tagline: 'The square fort that was once the town\'s police station.',
      overview: [
        'This three-storey square tower with a walled yard stands among modern streets in central Al Ain.',
        'The displays cover the early days of policing in the oasis, with uniforms, weapons and photographs.'
      ],
      history: [
        'Sheikh Zayed had it built in 1948 to protect the town. It became a police headquarters and prison, and opened as the Police Museum in February 2019.'
      ],
      religious: null,
      highlights: ['Tower-house architecture', 'Early police uniforms and photographs'],
      hours: { summary: 'Listed as Sunday – Thursday 8:00 – 14:00', details: [], note: 'These hours may be out of date; call ahead.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. In the town centre, near the souq.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['A 10-minute walk from Al Ain Museum.']
    },
    {
      id: 'al-ain-zoo', name: 'Al Ain Zoo', nativeName: 'حديقة الحيوانات بالعين',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['nature', 'entertainment'], featured: true,
      coords: [24.1733, 55.7356], wiki: 'https://en.wikipedia.org/wiki/Al_Ain_Zoo',
      tagline: 'Arabian oryx, white lions and the Middle East\'s biggest zoo.',
      overview: [
        'More than 4,000 animals live here in wide enclosures at the foot of Jebel Hafit. You can feed giraffes, watch birds of prey fly at sunset or book a safari through the African section.',
        'The Sheikh Zayed Desert Learning Centre on site explains the desert and how people live with it.'
      ],
      history: [
        'Sheikh Zayed founded the zoo in 1968 to save the Arabian oryx, which was disappearing from the wild. It still breeds endangered desert animals.'
      ],
      religious: null,
      highlights: ['Al Ain Safari', 'Giraffe feeding', 'Bird of prey show', 'Sheikh Zayed Desert Learning Centre'],
      hours: { summary: 'Open daily; summer hours start in the late afternoon', details: [], note: 'Check the season\'s timings on the official site.' },
      tickets: { required: true, price: 'From about AED 31.50 adults, AED 10.50 children; safari extra', how: ['Buy online or at the gate.'], links: [{ label: 'Official site', url: 'https://alainzoo.ae/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. South of the centre, on the way to Jebel Hafit.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'November – March', duration: '3–4 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Come two hours before sunset for the bird show.', 'Buggies can be rented for small children.']
    },
    {
      id: 'al-ain-adventure-park', name: 'Al Ain Adventure Park (formerly Wadi Adventure)', nativeName: 'حديقة العين للمغامرات',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['entertainment'],
      coords: [24.0957, 55.7399], wiki: 'https://en.wikipedia.org/wiki/Wadi_Adventure',
      tagline: 'White-water rafting in the middle of the desert.',
      overview: [
        'Man-made rapids over 1,100 metres long let you raft or kayak at different levels. There is also a big surf pool, a rope course, a zip line and swimming pools for children.',
        'It sits right below Jebel Hafit, so the setting is as striking as the rapids.'
      ],
      history: [
        'It opened in 2012 as Wadi Adventure, the first man-made white-water centre in the Middle East, and has since been renamed.'
      ],
      religious: null,
      highlights: ['Three rafting and kayaking channels', 'Surf pool', 'Air park rope course'],
      hours: { summary: 'Open on set days; sessions by booking', details: [], note: '' },
      tickets: { required: true, price: 'Entry from about AED 65; rafting and surfing extra', how: ['Book sessions ahead.'], links: [{ label: 'Al Ain visitor site', url: 'https://visitalain.ae/en' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'At the foot of Jebel Hafit, near Green Mubazzarah.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Maps and older guides still say Wadi Adventure.', 'Water shoes help.']
    },
    {
      id: 'al-ain-camel-market', name: 'Al Ain Camel Market', nativeName: 'سوق الجمال بالعين',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['heritage'],
      coords: [24.1622, 55.8128],
      tagline: 'The last traditional camel market in the country.',
      overview: [
        'Traders bring camels of every age here, from newborn calves to racing and breeding animals, along with goats and sheep. The bargaining is loud and good-humoured.',
        'It is a real working market, not a show for tourists, which is why it is worth the trip.'
      ],
      history: [
        'Camels carried people, water and goods across this region for centuries. The market has moved with the growing city, but the trade continues.'
      ],
      religious: null,
      highlights: ['Camels of all ages', 'Watching deals being made'],
      hours: { summary: 'Mornings are best', details: [], note: 'Al Ain\'s visitor information says visits should be arranged in advance and supervised: +971 3 784 0185.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'About 15 km south-east of central Al Ain, near Bawadi Mall on the Mezyad road.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Early morning, November – March', duration: '1 hour',
      dress: 'Closed shoes and modest clothes you do not mind getting dusty.',
      tips: ['Agree on any payment before a trader poses you with a camel.', 'Ask before photographing people.']
    },
    {
      id: 'souk-al-zafarana', name: 'Souk Al Zafarana', nativeName: 'سوق الزعفرانة',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['shopping', 'heritage'],
      coords: [24.2368, 55.7214],
      tagline: 'Spices, henna and incense, with a market run by women.',
      overview: [
        'Small shops here sell saffron, spices, incense, coffee, henna and Emirati dresses to a mostly local crowd.',
        'Mubdia Village, a section run by and for women, has handmade goods, beauty services and home-made food.'
      ],
      history: [
        'The purpose-built market gathers traditional traders of the city in one place, near Al Jimi Mall.'
      ],
      religious: null,
      highlights: ['Spice and incense shops', 'Mubdia Village for women'],
      hours: { summary: 'Daily, morning and evening, with an afternoon break in many shops', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Al Jimi district, beside Al Jimi Mall.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Men should not enter the women-only section.', 'Buy whole spices; they keep longer for the journey home.']
    },
    {
      id: 'al-ain-mall', name: 'Al Ain Mall', nativeName: 'العين مول',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['shopping'],
      coords: [24.2218, 55.7817], wiki: 'https://en.wikipedia.org/wiki/Al_Ain_Mall',
      tagline: 'The city\'s biggest mall, with an ice rink.',
      overview: [
        'More than 350 shops, a supermarket, cinema and children\'s play area fill three floors in the centre of the city.',
        'The ice rink is a favourite with local families in summer.'
      ],
      history: [
        'It opened in 2001 and has been enlarged since.'
      ],
      religious: null,
      highlights: ['Ice rink', 'Cinema and play area'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: 'partial', price: 'Mall free; ice skating about AED 40', how: ['Pay at the rink.'], links: [{ label: 'Official site', url: 'https://www.alainmall.net/' }] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Al Kuwaitat, near the centre.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Bring socks for the ice rink.']
    },
    {
      id: 'al-jimi-bawadi-malls', name: 'Al Jimi Mall & Bawadi Mall', nativeName: 'الجيمي مول وبوادي مول',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['shopping'],
      coords: [24.2442, 55.7267],
      tagline: 'Al Ain\'s two other big shopping stops.',
      overview: [
        'Al Jimi Mall, in the west of the city, has fashion chains, a hypermarket and cafés, next to the traditional Souk Al Zafarana.',
        'Bawadi Mall, on the way to the camel market, is larger and has a traditional-style market section, a cinema and a family entertainment centre.'
      ],
      history: [
        'Al Jimi Mall is the older of the two and has been extended. Bawadi Mall opened in 2009.'
      ],
      religious: null,
      highlights: ['Traditional next to modern shopping', 'Handy stops on the way to other sights'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Jimi Mall: Al Jimi district. Bawadi Mall: Mezyad road, about 15 minutes south-east (24.1601, 55.8078).', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours each',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['The map pin shows Al Jimi Mall.', 'Parts of Al Jimi Mall may be affected by expansion work.']
    },
    {
      id: 'hili-fun-city', name: 'Hili Fun City', nativeName: 'مدينة ألعاب الهيلي',
      region: 'abu-dhabi', city: 'Al Ain', categories: ['entertainment'],
      coords: [24.3017, 55.785], wiki: 'https://en.wikipedia.org/wiki/Hili_Fun_City',
      tagline: 'The Gulf\'s old-school theme park, still charming.',
      overview: [
        'Gentle family rides, lawns and a small lake make this a relaxed alternative to the giant parks of Yas Island and Dubai.',
        'It is best for children under about twelve.'
      ],
      history: [
        'It opened in 1985 as one of the first theme parks in the Gulf and was later renovated.'
      ],
      religious: null,
      highlights: ['Classic family rides', 'Green picnic areas'],
      hours: { summary: 'Open several days a week, mainly afternoons and evenings', details: [], note: 'Opening days change with the season; check before you go.' },
      tickets: { required: true, price: 'About AED 60; small children free or reduced', how: ['Pay at the gate.'], links: [] },
      gettingThere: { airport: 'Al Ain International (AAN); Abu Dhabi (AUH) and Dubai (DXB) have far more flights', road: 'Al Ain is about 1 hour 30 minutes from both Abu Dhabi and Dubai by motorway. Hili, north of the centre.', transport: 'Taxi or ride-hailing app in Al Ain; a visitor shuttle bus links the main attractions.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Combine with Hili Archaeological Park.']
    },
    {
      id: 'liwa-oasis', name: 'Liwa Oasis', nativeName: 'واحة ليوا',
      region: 'abu-dhabi', city: 'Liwa', categories: ['nature', 'heritage'], featured: true,
      coords: [23.1317, 53.7968], wiki: 'https://en.wikipedia.org/wiki/Liwa_Oasis',
      tagline: 'A crescent of date farms on the edge of the Empty Quarter.',
      overview: [
        'Around fifty villages and palm farms stretch in a 100-km arc at the northern edge of the Rub\' al Khali, the largest sand desert in the world. Orange dunes rise straight behind the gardens.',
        'People come for the silence, the stars and the drives between the farms and the dunes.'
      ],
      history: [
        'Liwa is the ancestral home of the Bani Yas, the tribal group that includes the ruling families of Abu Dhabi and Dubai. Families spent the summer here for the date harvest and the winter on the coast.'
      ],
      religious: null,
      highlights: ['Dune views from the paved road', 'Date farms', 'Night skies', 'Liwa Date Festival in summer'],
      hours: { summary: 'Open area', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'From Abu Dhabi take the E11 west and the E45 south through Madinat Zayed to Liwa, about 2.5–3 hours.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 days',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Never drive onto the dunes alone or without experience; go with a licensed operator.', 'Fill up with fuel in Madinat Zayed.']
    },
    {
      id: 'tal-moreeb', name: 'Tal Moreeb (Moreeb Dune)', nativeName: 'تل مرعب',
      region: 'abu-dhabi', city: 'Liwa', categories: ['nature'],
      coords: [22.9805, 53.7866],
      tagline: 'The "scary hill": a giant dune with a 50-degree face.',
      overview: [
        'One of the tallest dunes in the country rises about 300 metres above the plain, with a steep slip face that cars and motorbikes race up during the Liwa festival.',
        'For the rest of the year it is quiet, and the drive from Liwa through salt flats and orange sand is as good as the dune itself.'
      ],
      history: [
        'The name means "terrifying hill" in Arabic. Hill-climb races have made it the centre of the winter Liwa International Festival.'
      ],
      religious: null,
      highlights: ['Climb to the top for sunrise', 'Paved desert road from Liwa', 'Winter motorsport festival'],
      hours: { summary: 'Open area; busy during the festival, about mid-December to early January', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 25–30 km south of Liwa on a paved road.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Sunrise or late afternoon, November – March', duration: '2 hours',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['An ordinary car can reach the foot of the dune.', 'Start climbing early; the sand burns by mid-morning.']
    },
    {
      id: 'liwa-forts', name: 'Forts of Liwa', nativeName: 'قلاع ليوا',
      region: 'abu-dhabi', city: 'Liwa', categories: ['heritage'],
      coords: [23.1268, 53.7544],
      tagline: 'Sand-coloured towers that watched over the wells.',
      overview: [
        'Small forts and round towers stand among the farms along the Liwa crescent: Dhafeer, Mezaira\'a, Al Meel, Yabbana, Qutuf, Umm Hisn and others. Most were rebuilt in the late 20th century, with information boards at the sites.',
        'Together they make an easy half-day drive.'
      ],
      history: [
        'The Bani Yas and Manaseer tribes built them to protect wells, livestock and settlements. According to oral history Dhafeer Fort went up in 1915, and the first Al Meel Fort between 1816 and 1818.',
        'Taraq Tower, thought to be late 19th century, is still an intact original building.'
      ],
      religious: null,
      highlights: ['Dhafeer Fort', 'Mezaira\'a Fort', 'Taraq Tower, still original'],
      hours: { summary: 'Seen from outside at any time; interiors may be locked', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'From Abu Dhabi take the E11 west and the E45 south through Madinat Zayed to Liwa, about 2.5–3 hours. The pin shows Dhafeer Fort, west of Mezaira\'a.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Start at Al Dhafra Fort museum, which introduces all of them.']
    },
    {
      id: 'al-dhafra-fort', name: 'Al Dhafra Fort', nativeName: 'حصن الظفرة',
      region: 'abu-dhabi', city: 'Al Dhafra', categories: ['heritage', 'museums'],
      approx: true, coords: [23.1317, 53.7968],
      status: 'check',
      notice: 'We could not confirm the exact map position of this fort, so the pin shows only the Liwa area. Ask locally or search for "Al Dhafra Fort" in your map app before driving.',
      tagline: 'A new fort that tells the story of the old ones.',
      overview: [
        'Built in the traditional defensive style, Al Dhafra Fort is a museum and cultural centre about the forts, tribes and desert life of the western region.',
        'The remains of the much older Hosn Al Sirra lie close by.'
      ],
      history: [
        'The fort was built in 2017. Excavations at nearby Hosn Al Sirra show that people stayed there seasonally in the 14th–15th and again in the 18th–19th centuries.'
      ],
      religious: null,
      highlights: ['Exhibits on the Liwa forts', 'Site of Hosn Al Sirra nearby'],
      hours: { summary: 'Listed as daily 9:00 – 14:30; Friday 9:00 – 12:00', details: [], note: 'Confirm before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Sayh Al Surra, Al Dhafra Region.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit in the morning; it closes early.']
    },
    {
      id: 'sir-bani-yas-island', name: 'Sir Bani Yas Island', nativeName: 'جزيرة صير بني ياس',
      region: 'abu-dhabi', city: 'Al Dhafra', categories: ['nature', 'archaeology'], featured: true,
      coords: [24.3293, 52.5994], wiki: 'https://en.wikipedia.org/wiki/Sir_Bani_Yas',
      tagline: 'Giraffes, cheetahs and a 1,400-year-old monastery.',
      overview: [
        'Half of this large island is the Arabian Wildlife Park, where more than 17,000 animals, including Arabian oryx, giraffes and cheetahs, roam freely. You see them on guided 4x4 drives.',
        'The island also holds the remains of an early Christian monastery, together with beaches, mangroves and three resorts.'
      ],
      history: [
        'Sheikh Zayed turned the island into a nature reserve from the 1970s, planting millions of trees. The monastery, dated to about the 7th–8th centuries, was found in the early 1990s and is the only one open to visitors in the UAE.'
      ],
      religious: null,
      highlights: ['Wildlife safari', 'Monastery of the Church of the East', 'Kayaking and snorkelling'],
      hours: { summary: 'Open all year to resort guests and day-pass holders', details: [], note: 'You need a booking to board the boat.' },
      tickets: { required: true, price: 'Hotel stay or paid day pass; safari extra', how: ['Arrange through the Anantara resorts.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/Sir-Bani-Yas-Island' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 2.5 hours west of Abu Dhabi to the Jebel Dhanna jetty, then 20–25 minutes by boat.', transport: 'Resort boat from Jebel Dhanna.' },
      bestTime: 'November – March', duration: '2 days',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['The first drive of the day is best for animals.', 'The monastery visit has to be requested in advance.']
    },
    {
      id: 'dalma-island', name: 'Dalma Island & Museum', nativeName: 'جزيرة دلما',
      region: 'abu-dhabi', city: 'Al Dhafra', categories: ['heritage', 'coast'],
      coords: [24.4822, 52.3046], wiki: 'https://en.wikipedia.org/wiki/Dalma_(island)',
      tagline: 'A pearling island with a merchant\'s house and old mosques.',
      overview: [
        'Dalma was one of the main pearling centres of the Gulf. Its museum fills the house of a pearl merchant, Bait Al Muraikhi, and three small historic mosques stand close by.',
        'It is a real island community with few tourists, quiet beaches and a slow pace.'
      ],
      history: [
        'People lived here about 7,000 years ago, and date stones found on the island are among the oldest signs of dates being eaten anywhere. Pearl traders and divers made it rich in the 19th and early 20th centuries.'
      ],
      religious: null,
      highlights: ['Bait Al Muraikhi museum', 'Traditional mosques', 'Fishing harbour'],
      hours: { summary: 'Museum: Saturday – Thursday 11:00 – 18:00; Friday 14:00 – 18:00', details: [], note: 'Confirm museum and ferry times before leaving.' },
      tickets: { required: 'partial', price: 'Museum free; ferry about AED 20 per adult, AED 100 per car', how: ['Buy ferry tickets at the Jebel Dhanna terminal.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Drive about 2.5 hours west to Jebel Dhanna, then take the ferry (about 90 minutes).', transport: 'Public ferry from Jebel Dhanna.' },
      bestTime: 'November – March', duration: 'Full day or overnight',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Check the return ferry before you set out; there are only a few a day.']
    },
    {
      id: 'emirates-national-auto-museum', name: 'Emirates National Auto Museum', nativeName: 'متحف الإمارات الوطني للسيارات',
      region: 'abu-dhabi', city: 'Al Dhafra', categories: ['museums', 'entertainment'],
      coords: [24.0989, 54.4195], wiki: 'https://en.wikipedia.org/wiki/Emirates_National_Auto_Museum',
      tagline: 'A desert pyramid full of rainbow cars.',
      overview: [
        'A concrete pyramid on the Liwa road holds about 200 vehicles belonging to Sheikh Hamad bin Hamdan Al Nahyan, known as the Rainbow Sheikh.',
        'Look for seven Mercedes in the colours of the rainbow, one for each day of the week, classic American cars and an enormous truck.'
      ],
      history: [
        'It is a private collection opened to the public, and was made famous by the BBC programme Top Gear.'
      ],
      religious: null,
      highlights: ['Rainbow Mercedes collection', 'Giant Dodge truck', 'Classic American cars'],
      hours: { summary: 'Listed as 9:00 – 17:00', details: [], note: 'Some sources give a weekly closing day. Call +971 50 279 2620.' },
      tickets: { required: true, price: 'About AED 50', how: ['Pay at the door; carry cash.'], links: [] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'Hamim Road (E65), about 45 km south of Abu Dhabi city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['A natural stop on the way to Liwa.']
    },
    {
      id: 'qasr-al-sarab-desert', name: 'Qasr Al Sarab & the Empty Quarter', nativeName: 'قصر السراب والربع الخالي',
      region: 'abu-dhabi', city: 'Al Dhafra', categories: ['nature'],
      coords: [22.9003, 54.3363], wiki: 'https://en.wikipedia.org/wiki/Qasr_Al_Sarab',
      tagline: 'Sleep among the dunes of the greatest sand desert on Earth.',
      overview: [
        'South of Hamim the road ends at a resort built like a desert fort, surrounded by dunes as far as you can see. The area around it is a protected reserve for oryx and gazelle.',
        'Camel walks, dune drives and stargazing are arranged from the hotel.'
      ],
      history: [
        'The Rub\' al Khali, or Empty Quarter, was crossed only by Bedouin until explorers such as Bertram Thomas and Wilfred Thesiger travelled with them in the 1930s and 1940s.'
      ],
      religious: null,
      highlights: ['Sunrise over the dunes', 'Camel trekking', 'Arabian oryx'],
      hours: { summary: 'Open all year; mainly for hotel guests', details: [], note: '' },
      tickets: { required: true, price: 'Hotel stay, or meals and activities by reservation', how: ['Day visitors must book before arriving.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 2–2.5 hours south of Abu Dhabi via Hamim (E65).', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: 'Overnight',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Do not turn up without a reservation; there is a gate on the access road.']
    }
  ]
});
