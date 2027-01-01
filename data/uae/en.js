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
  heroImage: 'assets/photos/burj-al-arab/2.webp',
  tagline: 'Desert forts, oasis farms and the tallest towers on Earth.',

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
    { name: 'Faya Palaeolandscape', year: 2025, spot: 'mleiha-faya' },
    { name: 'Wadi Wurayah', year: 2026, spot: 'wadi-wurayah' }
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
      area: 67340, population: 4.1,
      description: 'The largest emirate and the seat of the federal capital holds world-class museums on Saadiyat, theme parks on Yas, the UNESCO-listed oases of Al Ain and the great dunes of Liwa.',
      history: ['The Bani Yas tribe moved from Liwa to the island of Abu Dhabi in the late 18th century, after fresh water was found there, and lived from pearling and fishing.', 'Oil exports began in 1962. Sheikh Zayed bin Sultan Al Nahyan became Ruler in 1966 and the first President of the UAE in 1971.'],
      governorates: ['Saadiyat Island', 'Yas Island', 'Al Ain', 'Al Wathba', 'Madinat Zayed', 'Liwa', 'Dalma Island', 'Sir Bani Yas Island']
    },
    {
      id: 'dubai', name: 'Dubai', nativeName: 'دبي', capital: 'Dubai',
      area: 4100, population: 4.0,
      description: 'The country\'s busiest city stretches from the souks and wind towers of the Creek to the Burj Khalifa, the Palm and the mountain dam of Hatta.',
      history: ['Dubai grew around its Creek, a natural harbour for pearl boats and traders. In 1833 the Al Maktoum family settled here, and the family has ruled the city ever since.', 'Low taxes drew merchants from Persia and India in the early 20th century. Oil was found in 1966, but trade, aviation and tourism built the modern city.'],
      governorates: ['Deira', 'Bur Dubai', 'Downtown Dubai', 'Jumeirah', 'Dubai Marina', 'Palm Jumeirah', 'Al Quoz', 'Dubailand', 'Al Qudra', 'Hatta']
    },
    {
      id: 'sharjah', name: 'Sharjah', nativeName: 'الشارقة', capital: 'Sharjah',
      area: 2590, population: 1.8,
      description: 'The culture capital of the Emirates has the most museums, restored souks and coral-stone houses, plus the ancient landscape of Mleiha and a second coast at Khor Fakkan and Kalba.',
      history: ['Sharjah was the base of the Al Qasimi seafaring power in the 18th and 19th centuries, and in 1932 the first airport in what is now the UAE opened here.', 'UNESCO named it Cultural Capital of the Arab World in 1998, and it was World Book Capital in 2019. Alcohol is not sold in the emirate.'],
      governorates: ['Al Dhaid', 'Mleiha', 'Khor Fakkan', 'Kalba', 'Dibba Al Hisn', 'Al Hamriyah']
    },
    {
      id: 'ajman', name: 'Ajman', nativeName: 'عجمان', capital: 'Ajman',
      area: 260, population: 0.5,
      description: 'The smallest emirate keeps a relaxed beachfront, a fine fort museum and an archaeological site, with a mountain enclave at Masfout.',
      history: ['Fishing, pearling and boat-building supported the town, whose dhow yards were once among the biggest in the region.', 'Ajman was one of the founding emirates of the UAE in 1971.'],
      governorates: ['Al Mowaihat', 'Al Zorah', 'Masfout', 'Al Manama']
    },
    {
      id: 'umm-al-quwain', name: 'Umm Al Quwain', nativeName: 'أم القيوين', capital: 'Umm Al Quwain',
      area: 720, population: 0.1,
      description: 'The quietest emirate is a place of lagoons, mangroves and seabirds, with an old fort and two of the most important ancient sites on the Gulf coast.',
      history: ['The Al Mualla family moved here from Sinniyah Island in the 18th century when the island ran out of fresh water.', 'Remains at Tell Abraq and Ed-Dur show that the lagoon was a trading place thousands of years earlier.'],
      governorates: ['Sinniyah Island', 'Ed-Dur', 'Falaj Al Mualla']
    },
    {
      id: 'ras-al-khaimah', name: 'Ras Al Khaimah', nativeName: 'رأس الخيمة', capital: 'Ras Al Khaimah',
      area: 1700, population: 0.4,
      description: 'Mountains, mangroves and history meet in the north, with the country\'s highest road at Jebel Jais, hilltop forts and an abandoned pearling village.',
      history: ['Under the name Julfar this was a famous medieval port that traded as far as China, and the navigator Ahmad ibn Majid is said to have come from here.', 'It was a centre of Al Qasimi sea power until British attacks in 1819, and joined the UAE in February 1972.'],
      governorates: ['Al Jazirah Al Hamra', 'Al Rams', 'Dhayah', 'Khatt', 'Shawka', 'Wadi Shah', 'Jebel Jais']
    },
    {
      id: 'fujairah', name: 'Fujairah', nativeName: 'الفجيرة', capital: 'Fujairah',
      area: 1450, population: 0.3,
      description: 'The only emirate entirely on the Gulf of Oman side has mountain valleys, hot springs, snorkelling beaches and the oldest known mosque in the country.',
      history: ['Fujairah controlled the passes between the coast and the interior, and Portuguese forces built or used forts along this shore in the 16th and 17th centuries.', 'It was the last of the Trucial States to be recognised by Britain, in 1952.'],
      governorates: ['Dibba Al Fujairah', 'Al Aqah', 'Al Bidyah', 'Masafi', 'Al Bithnah', 'Awhala', 'Wadi Wurayah']
    }
  ],

  travel: [
    { icon: '⚠️', title: 'Travel advice first', text: 'Governments changed their warnings for the UAE several times during 2026 because of the regional conflict. Read your own government\'s official page before you book and again before you fly, and make sure your insurance is valid under that advice.' },
    { icon: '🛂', title: 'Visa', text: 'The Ministry of Foreign Affairs lists 90 nationalities as visa free, including GCC citizens, the EU, the UK, the USA, China and Japan. Others need a visa before they travel. Nationals of India, Indonesia, Vietnam, Thailand, the Philippines, Kenya and South Africa have a special 14-day or 60-day visa if they hold residence in certain countries. Foreign residents of other GCC states must apply online first. Passports must be valid for at least 6 months.', link: { label: 'Check your nationality (MoFA)', url: 'https://www.mofa.gov.ae/en/visa-exemptions-for-non-citizen' } },
    { icon: '✈️', title: 'Getting in', text: 'Dubai (DXB) and Abu Dhabi (AUH) are the main gateways, and Sharjah (SHJ) is a base for low-cost airlines. Al Maktoum (DWC), Ras Al Khaimah (RKT) and Al Ain (AAN) have fewer flights.' },
    { icon: '🚄', title: 'Getting around', text: 'Etihad Rail passenger trains link Abu Dhabi, Dubai, Al Dhaid and Fujairah, with fares from AED 39; Sharjah station is announced for 30 March 2027. The Dubai Metro and tram need a Nol card. Intercity buses connect the emirates, and official taxis are metered. A rental car is best for the desert, mountains and east coast.', link: { label: 'Etihad Rail', url: 'https://www.etihadrail.ae' } },
    { icon: '🛍️', title: 'Shopping & tax refund', text: 'Ask for a tax-free form when you spend AED 250 or more in a shop that takes part in the refund scheme, and validate it at the airport before you check in your bags. In souks, bargaining is expected; in malls, prices are fixed.' },
    { icon: '💳', title: 'Money', text: 'Cards and phone payments work almost everywhere. Keep some dirhams for souks, small cafés, abra boats and tips.' },
    { icon: '🕌', title: 'Mosques & Ramadan', text: 'Muslims can pray in any mosque. Visitors of other faiths are welcome in the mosques that offer visits, outside prayer times. Many places shorten or move their opening hours in Ramadan, so check before you go.' },
    { icon: '⛑️', title: 'Heat, sea & wadis', text: 'From June to September avoid outdoor sightseeing in the middle of the day. Swim only on beaches with lifeguards or calm water, and never enter a wadi during or after rain: floods arrive within minutes, and fines are high.' }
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
        'The mosque was the vision of Sheikh Zayed bin Sultan Al Nahyan, the founding father of the UAE. Planning began in the late 1980s, and construction began on 5 November 1996.',
        'The Syrian architect Yusef Abdelki designed it. He took ideas from Mughal and Persian buildings, with some Moorish forms. The great carpet of the main hall was made by Iran\'s Carpet Company from a design by the artist Ali Khaliqi, and the seven chandeliers came from the Faustig company in Munich.',
        'More than 3,000 workers and 38 companies took part in the building. White marble covers the mosque outside, and there are 82 domes and more than 1,000 columns. The columns of the arcades are inlaid with flowers of semi-precious stone. About 1,200 women in Iran knotted the carpet. It was made in pieces and joined together here. Calligraphers from the UAE, Syria and Jordan wrote the verses on the walls.',
        'Sheikh Zayed died in 2004, before the mosque was finished, and is buried in the grounds, where the Qur\'an is recited beside his tomb. The mosque opened for worship at Eid al-Adha in 2007. Sources give different figures for its capacity, from about 41,000 to 50,000 people.'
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
        'On 6 March 2007 the UAE and France signed an agreement between the two governments for a new museum on Saadiyat Island. Abu Dhabi agreed to pay for the right to use the Louvre name for 30 years. Euronews put this part at 525 million dollars.',
        'The French architect Jean Nouvel had been chosen in 2006. He put a wide dome over the museum, about 180 metres across. It is built of eight layers of star shapes from Arab patterns, 7,850 stars in all.',
        'The museum opened to the public on 11 November 2017 as the first in the Saadiyat Cultural District.',
        'Under the dome stand 55 white buildings, like the houses of an old Arab town, with sea water running between them. The light falls through the stars of the dome in small moving spots. Nouvel called it a rain of light and was thinking of sun passing through palm leaves.',
        'The museum buys works for its own collection, and for its first years French museums agreed to lend many more. Leonardo da Vinci\'s portrait La Belle Ferronnière was among the first loans. Works from different cultures are shown side by side and in order of time, which was new for a museum that carries the name of the Louvre.'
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
        'The museum was first announced in 2006. It is a partnership between the Department of Culture and Tourism – Abu Dhabi and the Solomon R. Guggenheim Foundation, and Frank Gehry was the architect.',
        'Work began in 2011 but was soon stopped, and it did not start again until 2019. In between there was a dispute with a group that campaigned about the conditions of the migrant workers. Planned openings in 2017, 2023 and 2025 all passed.',
        'The museum has collected modern and contemporary art since 2009. It opened on 11 December 2026 with 30 galleries around a central atrium, and it is described as the largest museum that Gehry designed.'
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
        'The museum honours Sheikh Zayed bin Sultan Al Nahyan, the founding father of the UAE. The British office Foster + Partners won the design competition in 2007.',
        'Five tall towers rise from the building. They look like the wings of a falcon, a sign of Sheikh Zayed\'s love of falconry.',
        'The towers do real work as well. Warm air rises inside them and leaves at the top, which helps to cool the building. A large part of the galleries lies inside a man-made hill, so that visitors walk through a garden before they enter.',
        'It opened to the public on 3 December 2025, the day after National Day. About 1,500 objects in seven galleries cover some 300,000 years of history, and a Magan boat is on display as well.',
        'One of the smallest objects is among the most important. The Abu Dhabi Pearl was found on Marawah Island in a layer about 8,000 years old and is the oldest known natural pearl. The Magan boat was built by hand from reeds, goat hair and wood, following words on clay tablets from about 2100 BC. It was tested at sea in 2024 before it came to the museum.'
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
        'The museum was announced in March 2022. At the same time it became known that Stan, one of the best-known Tyrannosaurus rex skeletons, would come to Abu Dhabi. The Dutch office Mecanoo led the design, which follows the rock formations of the region.',
        'It opened to the public on 22 November 2025 with 35,000 square metres of space. Stan is about 67 million years old and is shown in a fight with another T. rex over a triceratops.',
        'Another treasure is a piece of the Murchison meteorite, which fell in Australia in 1969. The museum says that it holds grains around 7 billion years old.'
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
        'teamLab is an art collective that was founded in 2001. In 2022 the Department of Culture and Tourism – Abu Dhabi announced plans for two new museums on Saadiyat Island. One of them turned out to be this venue.',
        'The department built it together with the developer Miral. MZ Architects led the design with teamLab\'s own architects, and the building covers 17,000 square metres.',
        'It opened on 18 April 2025. The works follow an idea that teamLab calls "Environmental Phenomena": they do not exist by themselves, but are created by the environment around them.'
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
        'The oldest part is a watchtower, built in about 1760 by Sheikh Dhiyab bin Isa, leader of the Bani Yas. It guarded the only freshwater well of Abu Dhabi.',
        'Sheikh Shakhbut bin Dhiyab moved the Bani Yas from Liwa to Abu Dhabi, and in the 1790s he built the inner fort of coral and sea stone. The old tower became one of its corners, and the fort was the home of the ruling Al Nahyan family.',
        'Sheikh Shakhbut bin Sultan, the last ruler to live here, added the large outer palace. Most sources date it to 1939 or the 1940s. After 1966 Sheikh Zayed lived in another palace but kept his office here. The fort has also been linked with the National Consultative Council and a national archive.',
        'In the 1980s the walls were covered with cement and white gypsum. Damp collected behind this layer, so restorers removed much of it and showed the old coral stone again. After about ten years of work the fort reopened as a museum in December 2018.'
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
        'The building was designed in the 1970s by The Architects\' Collaborative, the office founded by Walter Gropius, with the architect Hisham Al Ashkouri. It opened in 1981 with the first national library, a hall for performances and an exhibition centre.',
        'It closed around 2008 or 2010; the sources differ. It then reopened in stages from 2018 after a full restoration, which also brought back the open view between the building and Qasr Al Hosn.',
        'Today it is registered as part of the cultural heritage of Abu Dhabi and is seen as an important example of Postmodern architecture in the UAE.'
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
        'The name means "palace of the nation". The palace was built between 2010 and 2017 as the meeting place of the UAE Cabinet and of the Federal Supreme Council, the council of the rulers.',
        'The Great Hall in the middle measures 100 by 100 metres, and its dome is 37 metres across. The hall was also planned for summits of the Arab League and the Gulf Cooperation Council.',
        'The palace opened to visitors on 11 March 2019. Its library, the House of Knowledge, holds about 50,000 books on the political, social and cultural history of the country.'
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
        'In February 2019 Pope Francis came to Abu Dhabi. It was the first visit of a pope to the Arabian Peninsula. With Ahmed Al-Tayeb, the Grand Imam of Al-Azhar, he signed the Document on Human Fraternity, which calls for peace between people of different faiths. This house was planned as a lasting sign of that day.',
        'The architect David Adjaye won the design competition. He placed a mosque, a church and a synagogue on one raised garden. All three are cubes of the same height, so that none is greater than the others, but each has its own pattern and turns in its own direction. The mosque faces Mecca, the altar of the church faces east, and the synagogue looks towards Jerusalem.',
        'They are named after Imam Al-Tayeb, Saint Francis and Moses ben Maimon, the Jewish scholar known as Maimonides, who lived in Egypt in the 12th century. The house was inaugurated in February 2023 and opened to the public on 1 March. The synagogue was the first one in the UAE to be built for that purpose.'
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
        'In August 2015, during the first visit of the Indian prime minister Narendra Modi to the UAE, Abu Dhabi announced that it would give land for a temple. Sheikh Mohamed bin Zayed Al Nahyan, then Crown Prince, gave the plot. Sources give its size as 13.5 or 27 acres.',
        'The foundation stone was laid in April 2019, and building work started in December that year. Pink sandstone from Rajasthan in northern India was chosen for the outside.',
        'Mahant Swami Maharaj and the Indian prime minister inaugurated the temple on 14 February 2024, and it opened to the public on 1 March 2024. It is described as the first traditional Hindu stone temple in the Middle East.'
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
        'Before oil, life in Abu Dhabi changed with the seasons. In summer the men went out on the pearl boats, and families moved to the date gardens of Liwa and Al Ain. In winter they herded camels or fished. From the 1960s the city grew so fast that within one generation children no longer knew a tent, a well or a palm house.',
        'The village was set up in 1993 on the instructions of Sheikh Zayed bin Sultan Al Nahyan and belongs to the Emirates Heritage Club. It is meant to help young people know the old ways of life. It is a reconstruction, not an original settlement.',
        'There is a traditional souk, a mosque and a camp. In the workshops people blow glass, form pots and spin yarn, and a small museum shows old objects.'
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
      coords: [24.4212, 54.4886], 
      tagline: 'The old gateway where the ford reached the island.',
      overview: [
        'Before there was a bridge, travellers waded across to Abu Dhabi island here at low tide. A small fort, a customs building and a lone round tower standing in the water still mark the crossing.',
        'The museum in the old customs building covers the defence of the island and the history of the Abu Dhabi police.'
      ],
      history: [
        'The watchtower guarded the crossing to Abu Dhabi island. It is usually dated to the late 18th century, in the time of Sheikh Shakhbut bin Dhiyab, though one source says the early 19th century.',
        'In the 1950s a rough causeway was laid across the channel, and a customs house was built to check goods and travellers. It worked until 1971. When the UAE was founded, goods no longer had to be checked at this border.',
        'The first part of the Maqta Bridge opened in 1968 and gave the island its first bridge to the mainland. The customs house is now a museum. It reopened in April 2025 after a restoration led by the culture department together with Abu Dhabi Police.'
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
        'The memorial was unveiled in November 2016 on Commemoration Day, 30 November. The day marks the death of Salem Suhail bin Khamis in 1971, regarded as the country\'s first martyr.',
        'The British artist Idris Khan made it with the company UAP. The monument is 90 metres long. Its 31 large tablets, covered in aluminium, lean on one another, and the tallest is 23 metres high.'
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
        'Sheikh Zayed bin Sultan Al Nahyan ruled Abu Dhabi from 1966 to 2004 and was the founding father of the UAE. The year 2018 was declared the Year of Zayed, to mark a hundred years since his birth.',
        'The memorial opened to the public in April 2018 after about six years of design and building.',
        'Its centre is The Constellation, a work by the artist Ralph Helmick. It hangs in a pavilion 30 metres high and is made of 1,327 geometric shapes on 1,110 cables.'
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
        'Construction began in December 2001. About 20,000 people worked on the building for three years, and most sources give the cost as around 3 billion dollars. The design came from the office WATG, where John Elliott was the chief architect.',
        'The palace was meant to welcome kings and presidents and to show Arab building on a grand scale. It has 114 domes, and the one in the middle is more than 70 metres high. The colours of the walls follow the different sands of the country. Inside there are marble, crystal lights and gold leaf. There are 394 rooms, and special suites are kept for heads of state.',
        'The hotel opened in 2005; some sources say February and others November. It has hosted Gulf summits and state guests.',
        'Kempinski ran it first, and Mandarin Oriental has run it since 1 January 2020.'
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
        'The Australian office DBI Design drew the five towers. They reached their full height around 2010 and were completed in 2011. The tallest is 305 metres high.',
        'The observation deck is on the 74th floor. The hotel in the complex was first a Jumeirah and became the Conrad on 1 October 2020.'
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
        'The tower was developed by the Abu Dhabi National Exhibitions Company and designed by the office RMJM. It has 35 storeys and is about 160 metres high.',
        'It leans 18 degrees to the west, about four times as much as the Leaning Tower of Pisa. The floors are stacked straight up to the 12th storey and then step outwards to create the lean.',
        'The outside was finished in January 2010. In June of that year Guinness World Records named it the farthest manmade leaning building, and the whole tower was completed in 2011.'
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
      coords: [24.473021, 54.340084],
      tagline: 'Clean sand and a long seafront path in front of the skyline.',
      overview: [
        'The Corniche runs for about 8 km along the city\'s north-western shore, with separate lanes for walking and cycling, playgrounds, cafés and gardens.',
        'The Blue Flag beach at its western end is about 2 km long, with lifeguards and calm, shallow water.'
      ],
      history: [
        'For a long time Abu Dhabi was only the fort, a few coral houses and huts of palm leaves on a sandy shore. Pearl boats lay on the beach, and goods were carried to land through the shallow water. That changed after oil was first exported in the early 1960s and Sheikh Zayed became Ruler in 1966. Engineers then drew a modern city with straight streets and a road along the sea.',
        'In the 1950s this was a simple shoreline. During the 1970s and 1980s new roads and buildings changed the area. Land won from the sea moved the shore outwards, and work in 1983 made space for larger gardens.',
        'The largest extension came between 2002 and 2004, when more land was reclaimed. Some well-known sights, among them the volcano fountain and the clock tower, were demolished at that time.'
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
      coords: [24.5488, 54.4368],
      tagline: 'White sand where hawksbill turtles nest.',
      overview: [
        'Saadiyat\'s 9 km of natural white sand and clear water is the finest beach near the city. It is split between public access points, beach clubs and hotels.',
        'The dunes behind the beach are protected because critically endangered hawksbill turtles come ashore to nest, and dolphins are sometimes seen offshore.'
      ],
      history: [
        'Before it was developed, Saadiyat was a white sandy island without water where only a few fishermen lived.',
        'From 1969 to 1974 the University of Arizona ran large greenhouses here, paid for by Sheikh Zayed, to grow vegetables in the desert. Three young men from Abu Dhabi went to Arizona to study and came back to work in the project.',
        'The beach stayed almost untouched until the island was developed from the late 2000s with museums, hotels and homes set back behind the dunes.'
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
        'A large cable-stayed bridge to the island was completed in 2012, ahead of schedule. At that time there was almost nothing on the other side, and people called it the "bridge to nowhere".',
        'A public beach came first. A leisure and entertainment district by the developer Modon opened in November 2020. Surf Abu Dhabi, a wave pool of 75,000 square metres with technology from the company of the surfer Kelly Slater, followed in October 2024.'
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
        'The island is man-made and covers about 4.2 square kilometres. Work started in 1986 and was completed in 1992. It serves as a breakwater that protects the city\'s shore from high tides.',
        'There were several plans for it. In 1981 the Brazilian architect Oscar Niemeyer proposed a leisure island, but it was too expensive. A new plan followed in 2010 and a road project in 2011.',
        'For most of this time the island could be reached only by boat. In August 2026 a new development plan was confirmed.'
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
        'Two kinds of mangrove once grew in Abu Dhabi. One of them, Rhizophora mucronata, disappeared when people used too much of it, and the grey mangrove remained.',
        'The park on Al Jubail Island opened to the public on 30 January 2020. The Danish office CEBRA designed it. Wooden walkways lead through the trees, and visitors learn how mangroves protect the coast and give shelter to wildlife.'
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
      coords: [24.4532, 54.4257], 
      tagline: 'A green forest in the sea, ten minutes from downtown.',
      overview: [
        'This protected forest holds most of the mangroves around Abu Dhabi. Channels wind through dense trees where flamingos, herons and crabs feed.',
        'The usual way to see it is by kayak or slow boat from the Eastern Mangroves promenade, which has cafés and a small marina.'
      ],
      history: [
        'According to the Environment Agency – Abu Dhabi, the first mangrove planting programme of the emirate began here, in the Eastern Mangroves. Sheikh Zayed started it. The agency gives the year 1966, while other reports speak of the early 1970s.',
        'Since then the agency has planted 40 million mangroves along the coast. They protect the shore and store carbon. In February 2022 the Abu Dhabi Mangrove Initiative was launched, and the UAE wants to plant 100 million mangroves by 2030.'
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
        'This wetland was made by accident. Treated water was released into the desert, a lake formed, and water birds began to come.',
        'In 1998 greater flamingos bred here for the first time. Sheikh Zayed then had the lake protected, and it became the first reserve of the emirate.',
        'Flamingos have bred here regularly since 2011, and in one record season 448 chicks hatched. In April 2013 the reserve, which covers about 5 square kilometres, became Abu Dhabi\'s first Ramsar wetland, and in 2018 it joined the IUCN Green List.'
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
        'The dunes took shape in the ice ages, roughly 120,000 to 150,000 years ago. The wind piled up the sand, and lime and other salts from the ground water joined the grains together until they turned to rock.',
        'The Environment Agency – Abu Dhabi made the place a protected area. It covers about 7 square kilometres with more than 1,700 dunes and opened to visitors on 5 February 2022 with paths, lights and a visitor centre.'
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
        'The lake is man-made and not a historic site. Water comes in from below the ground, and in the desert heat it evaporates and leaves the salt behind. Even local writers say that nobody fully understands how the salt "mushrooms" form.',
        'It became famous in 2021, when photographs of the white salt spread on social media.'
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
        'The park was founded in 1982 as Mushrif Central Park and was for women and children only. It is one of the oldest and largest parks of the city.',
        'In January 2013 it closed for about two years to be rebuilt. It reopened for everyone in March 2015 with a shade house, an animal barn, a botanic garden and a large lawn. About 200 of the old trees were kept and moved to new places.',
        'In 2016 it received its present name, Umm Al Emarat Park.'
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
        'In May 2007 Yas Island was still sand with a bridge and four roads. Work on it had begun in 2006 under the developer Aldar, with a plan worth many billions of dollars.',
        'Ferrari World opened in November 2010, one year after the first Grand Prix on the island. It was the first Ferrari theme park in the world and the first theme park on Yas Island, and it helped to turn the island into a leisure destination.',
        'The British office Benoy designed the building. Its huge red roof follows the double curve along the side of a Ferrari. The rollercoaster Formula Rossa reaches 240 kilometres an hour in under five seconds. From 2010 it was the fastest in the world, until Falcon\'s Flight near Riyadh took the record.'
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
        'The developer Miral built the park at a cost of about 1 billion dollars, under a licence from Warner Bros. The rulers of Dubai and Abu Dhabi took part in the inauguration, and the public came in on 25 July 2018.',
        'Everything is under one roof. In 2019 Guinness World Records named it the largest indoor theme park in the world, with an area of 1.65 million square feet.',
        'In November 2022 Miral and Warner Bros. Discovery announced a Harry Potter land as the next addition.'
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
        'The first part to open was the Yas SeaWorld Research & Rescue centre, announced on 8 February 2023. It covers about 8,600 square metres, and its scientists and vets work with the Environment Agency – Abu Dhabi. It has rescued more than 800 animals since then.',
        'The park itself opened on 23 May 2023. It is owned by Miral, which has a licence from the American company. It is the first SeaWorld outside the United States and also the first one without killer whales.'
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
        'The park opened in 2013 on 15 hectares. Its theme is the traditional culture and heritage of the Emirates.',
        'In July 2025 a large extension opened. It covers about 16,900 square metres and is called the Lost City. It brought new slides, among them the highest in the country.'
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
      coords: [24.4859, 54.607], 
      tagline: 'Fly in a wind tunnel, then climb a 43-metre wall.',
      overview: [
        'Two activities share this building next to Yas Mall: indoor skydiving in what the operator calls the world\'s largest flight chamber, and climbing walls from beginner level to the tallest indoor wall in the region.',
        'Instructors look after first-timers, and all equipment is included.'
      ],
      history: [
        'The developer Miral opened the hall on 29 November 2019 under the name CLYMB. Newspapers then called its climbing wall, about 42 metres high, the tallest indoor wall in the world; today it is described as the tallest in the region.',
        'Its flight chamber for indoor skydiving is presented as the largest in the world. On 15 December 2026 the place was officially renamed Yas SkyDive Arena.'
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
        'The circuit was designed by the office of the German engineer Hermann Tilke. Work began in May 2007 and was finished in October 2009, only weeks before the first race.',
        'The first Abu Dhabi Grand Prix was held on 1 November 2009. It was the first Formula 1 race to start in daylight and finish under lights. In 2010 Sebastian Vettel won his first world title here in the last race of the season.',
        'Few tracks are so closely tied to a place. The cars pass a harbour full of yachts and drive under a hotel whose glass shell changes colour at night. The race is usually the last of the year, so several world champions have been decided here.',
        'In 2021 the track was changed in three main places. It now has 16 turns instead of 21 and is 5.281 kilometres long.'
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
        'The aquarium opened on 12 November 2021 as the first attraction of Al Qana, a new waterfront district. It covers about 9,000 square metres and was described as the largest aquarium in the Middle East.',
        'About 46,000 animals of more than 300 kinds live in its ten zones. Behind the scenes it works with the Environment Agency – Abu Dhabi to rescue sick and injured sea animals. In the first months more than 100,000 people came to see it.'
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
        'Falcons have a high place in Emirati life, because Bedouin families once hunted for food with them. The Environment Agency – Abu Dhabi founded this hospital, and it opened on 3 October 1999 as the first public hospital for falcons in the country.',
        'The vet Margit Muller has led it since 2001, when it was a small clinic with about 20 workers. Now it treats more than 11,000 birds a year. In 2008 she received the Abu Dhabi Award.',
        'Falcons in the UAE can have passports of their own, so that they can travel with their owners to hunt abroad.'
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
        'Until the 2010s many people in Abu Dhabi drove to Dubai for a really large mall. The developer Aldar began to build this one in 2011, next to Ferrari World.',
        'It was opened on 18 November 2014.'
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
        'The Galleria opened in August 2013 as a luxury mall on what was then called Sowwah Square, the new business district of the capital.',
        'A much larger mall was then built on the island under the name Al Maryah Central. In 2019 The Galleria was greatly enlarged.'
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
        'Snow Abu Dhabi, the indoor snow park of the mall, opened in 2023. The mall itself had its official launch on 29 May 2024.'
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
        'The souk stands on the site of Abu Dhabi\'s old Central Market, which served the city for nearly 30 years. Fire destroyed much of the market in 2003, and it was demolished in 2005.',
        'The British office Foster + Partners designed the new centre for the developer Aldar. It took ideas from the old buildings of the Gulf: the souk has courtyards and alleys, and roofs and walls that slide open to let in air.',
        'The first shops opened in 2010, and by 2011 the new souk was in use. The mall and the towers followed.'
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
        'Mina Zayed was opened in 1972 after about four years of construction. For more than 40 years it was the main port of Abu Dhabi, and markets for fish, vegetables, dates and carpets stood around it.',
        'The renewal of the district began in November 2020, when the unused Mina Plaza towers with 144 floors were demolished.',
        'A new fish market with 104 fresh fish stalls opened in July 2022 beside the old one. The plan also covers the fruit and vegetable, meat, carpet and date markets.'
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
        'People have farmed here for thousands of years. Water comes from the Hajar Mountains through a falaj, a net of underground tunnels and open channels. Two of these systems feed the oasis, Al Aini and Dawood.',
        'For centuries this was a place of rest on the caravan roads between Oman and the coast. Until the middle of the 20th century there was no road to Abu Dhabi, and the journey by camel took about a week. In the 1950s a dispute over the Buraimi villages, of which Al Ain was one, brought Saudi, Omani, Abu Dhabi and British forces here.',
        'In the time of Sheikh Zayed the sharing of the water became fairer. A farmer told The National that he bought the rights to the springs of Al Ain and gave the water back to the people.',
        'The oasis has more than 147,000 date palms of over 100 kinds, and its gardens are still working farms. In 2011 it became part of the UAE\'s first UNESCO World Heritage Site, the Cultural Sites of Al Ain.'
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
        'Sheikh Zayed bin Khalifa, called Zayed the First, ruled from 1855 to 1909 and built this fort to make his hold on the area firm. Most sources say that work began in 1891 and ended in 1898; others give 1890 or 1894.',
        'The round tower of three rings, one smaller than the other, is the best-known part. It stands a little away from the square fort and may be older than it. Inside the thick mud walls the rooms stay cool, and palm trunks carry the roofs.',
        'By 1955 the buildings had fallen into disrepair, and Sheikh Shakhbut offered them to the Trucial Oman Levies. The soldiers repaired the fort and added barracks inside a new outer wall. Their successors, the Trucial Oman Scouts, stayed until 1971.',
        'The fort was restored in the 1980s and again in 2007 and 2008, mostly with its own earth material. A permanent exhibition shows photographs by the explorer Wilfred Thesiger, known here as Mubarak bin London, who took pictures of the fort in 1948.'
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
        'Sheikh Khalifa bin Zayed, the eldest son of Zayed the First, built this fort in the early 20th century. It protected the palm gardens of the Al Muwaiji oasis.',
        'In 1946 Sheikh Zayed bin Sultan Al Nahyan became the Ruler\'s Representative in Al Ain and moved in. He lived here with his family and received people in his open council. His son Sheikh Khalifa, later president of the UAE, was born in the fort.',
        'The British explorer Wilfred Thesiger came here in 1948 after crossing the Empty Quarter. He found Sheikh Zayed sitting on the ground under a thorn tree in front of the fort, listening to the complaints of Bedouin. In his book Arabian Sands he described a strong man with a quiet voice whom people respected because he knew their life.',
        'Repairs had been going on since the 1970s. A larger project to restore the fort and add a museum began in 2009, and the fort opened to the public in 2015.'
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
        'Sheikh Sultan bin Zayed built Sultan Fort in 1910 in the heart of the old village of Al Ain.',
        'In the 1960s archaeologists found very old graves near the town, and the finds needed a home. Sheikh Zayed founded the museum in 1969, before the UAE was formed, and it was officially opened beside the fort in 1971. It is the oldest museum in the country.',
        'The museum was later closed for a large rebuilding. Workers then came upon ancient graves and old water channels under the site, and these can now be seen by visitors. It reopened on 24 October 2025 with more than 8,000 square metres of space.'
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
        'The palace was built in 1937. Sheikh Zayed used it as his home until 1966, when he became Ruler of Abu Dhabi.',
        'The Ruler\'s Representative lived simply. Low buildings of earth stand around several courtyards with trees, and there are separate parts for the family, for guests and for the public council. In the council Sheikh Zayed listened to farmers and Bedouin and settled quarrels about land and water. Cars of that time and family rooms with their old furniture recall the years before oil.',
        'Restoration began in 1998, and the palace opened as a museum in 2001. In July 2024 it was closed for renovation, so ask before you go.'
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
        'People settled at Hili around 3000 BC, at the beginning of the Bronze Age, and stayed until the end of the Iron Age, about 300 BC. One of the oldest falaj water channels known anywhere was found here.',
        'Most of what stands in the park belongs to the Umm an-Nar period, about 2500–2000 BC. The best-known building is the round Hili Grand Tomb. It is more than 4,000 years old and 12 metres across, and it must once have been at least 4 metres high.',
        'Danish archaeologists dug here in the 1960s, and the tomb was put together again in the 1970s. Hili has been part of the UNESCO World Heritage Site since 2011.'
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
        'The rock of Garn Bint Saud rises about 40 metres above the flat desert, some 25 kilometres north of Al Ain. Caravans between Al Ain and the northern coast used it as a landmark.',
        'On its eastern side are beehive tombs of the Hafit period, roughly 3200–2600 BC. In the Iron Age there was also a farming village here, watered by two falaj channels. Next to one of them stood a large mud-brick house with a hall of 10 by 13 metres.',
        'A Danish team worked at the site in the 1960s, and archaeologists from Al Ain went on in the 1970s. They found pottery, stone vessels, bronze arrowheads, daggers and beads. The site joined the UNESCO World Heritage List in 2011.'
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
      coords: [24.0707, 55.8047], wiki: 'https://en.wikipedia.org/wiki/Mezyad_Fort',
      tagline: 'Five-thousand-year-old domed tombs below the mountain.',
      overview: [
        'Small stone tombs shaped like beehives stand in rows on the gravel plain at the eastern foot of Jebel Hafit. You can walk or cycle between them on marked trails, or see them on a guided buggy or horse ride.',
        'The park also has campsites and fossil beds from the time when this was the sea floor.'
      ],
      history: [
        'About 5,000 years ago people buried their dead here in round tombs of rough stone, shaped like beehives. The tombs date from about 3200 to 2700 BC and gave their name to the Hafit period, the start of the Bronze Age in the region.',
        'Danish archaeologists led by Peter Glob and Geoffrey Bibby had started the first digs in Abu Dhabi in 1959, on the island of Umm an-Nar. Between 1961 and 1971 the Moesgaard Museum in Denmark excavated about fifty of the burial mounds at Jebel Hafit.',
        'The finds were first studied in Denmark and came back when the museum in Al Ain opened in 1971. The tombs have been part of the UNESCO World Heritage Site since 2011.'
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
        'The rock was once the floor of a shallow sea. It is limestone and marl, full of corals and tiny sea creatures that turned to stone. Later the layers were pushed up and folded into a long ridge.',
        'People buried their dead at its foot about 5,000 years ago, and these Bronze Age tombs are part of the UNESCO-listed Cultural Sites of Al Ain.',
        'The road to the top was built in 1980. It climbs for more than 11 kilometres, rising about 1,200 metres.'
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
        'A dam was built here in 1955 to store water for the farms. In early 1995 Sheikh Zayed walked along the foot of Jebel Hafit. After months of drilling, hot water shot out of the ground on 4 July 1995.',
        'The dry ground was turned into a green park, and one report says it opened to the public in 2004. The water is about 40 °C; it is heated deep in the earth, not by a volcano.'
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
      coords: [24.2646, 55.7503], wiki: 'https://en.wikipedia.org/wiki/Qattara_Oasis',
      tagline: 'A traditional market street beside the palms.',
      overview: [
        'One of six historic oases in the city, Al Qattara has a restored souq where women sell crafts, perfume and home cooking during winter markets.',
        'The Arts Centre, in a restored fort, holds exhibitions and classes. In its basement you can see an archaeological dig that cuts through 3,000 years of soil layers.'
      ],
      history: [
        'Qattara is one of the old palm oases of Al Ain. Archaeologists found a long stone tomb here from about 2000 to 1600 BC, in which many people had been buried over the years. Under the arts centre they also uncovered layers of older settlement, and some of the finds can be seen there.',
        'Sheikh Shakhbut bin Sultan Al Nahyan founded the souq in the middle of the 20th century; some sources place it in the 1930s. It is one of the oldest surviving markets in the area.',
        'After restoration it was opened again around 2012.',
        'The arts centre is in an old fort-like house of the Darmaki family, Bait bin Ati Al Darmaki. It opened in 2011.'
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
        'The fort probably dates from the 19th century. It guarded the southern approach to Al Ain, on the road to Oman, and gave shelter to families and troops.',
        'In the 1950s the Trucial Oman Scouts used it as an outpost. It was restored later. One source says that the inside is now closed to visitors, so ask before you go.'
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
        'In 1946 Sheikh Zayed became the Ruler\'s Representative in Al Ain. He settled quarrels between the tribes, cleaned out the old water channels and wanted the roads and the market to be safe. This tower belongs to those years.',
        'Sheikh Zayed had the fort built in 1948 to protect the town. At first it was only a square tower of several floors, and its name means "the square one". The outer wall was added by the late 1960s.',
        'It became the police headquarters of the town and a prison, and it opened as the Police Museum in February 2019.',
        'The museum is in the old police station beside the fort. The tower is younger than the other forts of the city, but it shows how the oasis changed from tribal guards to a modern police force.'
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
        'In the 1960s the Arabian oryx was being hunted to death. In 1968 Sheikh Zayed ordered some of the last animals to be caught, and four of them were brought to Al Ain to breed in safety. In the same year he decided to found a zoo here.',
        'The Austrian-born architect Otto Bulart, who had built the first zoo of Dubai, became its director in the early 1970s and stayed until he retired.',
        'The herd has grown to more than 300 oryx, and the zoo still breeds endangered desert animals.'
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
      coords: [24.0957, 55.7399], 
      tagline: 'White-water rafting in the middle of the desert.',
      overview: [
        'Man-made rapids over 1,100 metres long let you raft or kayak at different levels. There is also a big surf pool, a rope course, a zip line and swimming pools for children.',
        'It sits right below Jebel Hafit, so the setting is as striking as the rapids.'
      ],
      history: [
        'The park opened in 2012 under the name Wadi Adventure at the foot of Jebel Hafit. Gulf News called it the first man-made place in the Middle East for white-water rafting, kayaking and surfing.',
        'Its water channels are about 1,100 metres long. Later the park was enlarged and renamed Al Ain Adventure Park.'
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
        'For centuries camels carried people, water and goods across this region, and they were sold in open markets like this one.',
        'It is described as the last traditional camel market in the UAE. Traders still sell camels, goats and sheep here, on the road towards Mezyad behind Bawadi Mall. We found no reliable record of when it was founded.'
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
      coords: [24.3017, 55.785], 
      tagline: 'The Gulf\'s old-school theme park, still charming.',
      overview: [
        'Gentle family rides, lawns and a small lake make this a relaxed alternative to the giant parks of Yas Island and Dubai.',
        'It is best for children under about twelve.'
      ],
      history: [
        'Work on the park took three years, and it opened in 1985. It is described as the first park of its kind in the Gulf.',
        'It was renovated in 2009 and now has more than 30 attractions.'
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
        'Liwa is the ancestral home of the Bani Yas, the tribal group that includes the ruling families of Abu Dhabi and Dubai. Families spent the summer here for the date harvest and the winter on the coast.',
        'In the 18th century Sheikh Shakhbut bin Dhiyab moved the leadership from Liwa to Abu Dhabi island, but the palm gardens stayed important. Forts and towers were built to protect them.',
        'To the outside world Liwa was almost unknown. Wilfred Thesiger, who crossed the Empty Quarter with Bedouin companions, was among the first Europeans to see it in the late 1940s. Life changed after oil was found in the desert to the north around 1960. Many families moved to new houses in the towns, and modern farms joined the old palm gardens.',
        'Most of these forts had fallen into ruin by the middle of the 20th century. From the 1980s onwards they were rebuilt, and visitors can see several of them along the oasis road.'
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
        'The name means "terrifying hill" in Arabic. The dune is about 300 metres high, and its steep side is reported to have a slope of 50 degrees.',
        'For a long time only people who knew the desert well came here. In 2004 the government of Abu Dhabi built a paved road to the foot of the dune, and more drivers and visitors followed.',
        'Every December and January cars race up the slope during the Liwa International Festival. One report counted more than 700,000 visitors to the festival area in 2026.'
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
        'The Bani Yas and Manaseer tribes built the forts to protect wells, livestock and settlements. The first Al Meel Fort is thought to go back to the reign of Sheikh Mohammed bin Shakhbut, between 1816 and 1818.',
        'According to oral history Dhafeer Fort went up in 1915. Others think that it is older, from the 19th century, and was the strong house of one family. It fell into ruin in the 1950s and was rebuilt with mud brick in 1996.',
        'Qutuf Tower was built in the 1920s and rebuilt in the early 1990s. So most of what you see is careful rebuilding. Taraq Tower, thought to be late 19th century, is still an intact original building.'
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
        'The fort is new. It was built in 2017 in the style of Abu Dhabi\'s old forts, and it houses a museum about the region.',
        'Close to it lies a real old fortress, Hosn Al Sirra, in the sands east of Madinat Zayed. It has been identified with the Hosn Al Dhafra of the 17th century, which the Omani historian Sirhan bin Said wrote about.',
        'Digs show that people stayed there seasonally in the 14th–15th centuries and again in the 18th–19th centuries. Another study speaks of the 14th to 16th centuries.'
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
        'People have lived on the island since at least the Bronze Age. Sheikh Zayed used it as his private retreat and turned it into a nature reserve from the 1970s, planting millions of trees.',
        'In 1991 he invited a group of naturalists to study the plants and animals, and one of them noticed old pottery on the ground. From 1992 archaeologists uncovered the buildings of a Christian monastery of the Church of the East, from about the 7th century. When Sheikh Zayed heard of it, he told them to go on with the work.',
        'The monks lived here for about 150 years. The digs stopped in 1996, began again later, and the site was opened to visitors in 2010. In August 2025 it was announced that a Christian cross had been found there.'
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
        'People lived here about 7,000 years ago, and date stones found on the island are among the oldest signs of dates being eaten anywhere. More than 20 old sites have been recorded.',
        'Dalma had good wells and lay close to rich pearl beds. In the 1880s and 1890s markets lined its shore, and merchants came from far away. Its wells also gave water to Abu Dhabi until the 1950s.',
        'The museum is in the house of the pearl merchant Mohammed bin Jasim Al Muraikhi, from around the turn of the 20th century. Three old mosques stand near it, Al Muraikhi, Al Dossari from 1931 and Al Muhannadi from 1946. The house was restored in 1993 and again before it was reopened in 2023.'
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
        'The cars belong to Sheikh Hamad bin Hamdan Al Nahyan. He is known as the "Rainbow Sheikh" because he loves the colours of the rainbow and had cars painted in them.',
        'He put about 200 of them in a pyramid-shaped building in the desert: American classics, trial models and giant vehicles that he had built himself. In 1990 he set a Guinness record with a caravan of five floors.',
        'The BBC programme Top Gear made the collection famous. The largest part of his cars is now in a second museum in Al Madam in Sharjah.'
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
      coords: [22.9003, 54.3363], 
      tagline: 'Sleep among the dunes of the greatest sand desert on Earth.',
      overview: [
        'South of Hamim the road ends at a resort built like a desert fort, surrounded by dunes as far as you can see. The area around it is a protected reserve for oryx and gazelle.',
        'Camel walks, dune drives and stargazing are arranged from the hotel.'
      ],
      history: [
        'The Rub\' al Khali, or Empty Quarter, is one of the largest sand deserts in the world. Bedouin tribes knew its wells and crossed it for centuries, but no traveller from Europe had managed it.',
        'The Englishman Bertram Thomas was the first. He left Dhofar with Bedouin guides on 10 December 1930 and reached Doha 59 days later, in 1931.',
        'Wilfred Thesiger crossed the sands twice with Bedouin companions, in 1946–1947 and in 1947–1948. On the first journey he came close to the Liwa Oasis, and on the second he went on through Liwa to Abu Dhabi. He told the story in his book Arabian Sands.'
      ],
      religious: null,
      highlights: ['Sunrise over the dunes', 'Camel trekking', 'Arabian oryx'],
      hours: { summary: 'Open all year; mainly for hotel guests', details: [], note: '' },
      tickets: { required: true, price: 'Hotel stay, or meals and activities by reservation', how: ['Day visitors must book before arriving.'], links: [{ label: 'Environment Agency page', url: 'https://ead.gov.ae/en/Experience-Green-Abu-Dhabi/Places-To-Go/' }] },
      gettingThere: { airport: 'Zayed International Airport (AUH), Abu Dhabi', road: 'About 2–2.5 hours south of Abu Dhabi via Hamim (E65).', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: 'Overnight',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Do not turn up without a reservation; there is a gate on the access road.']
    },
    {
      id: 'al-fahidi-fort-museum', name: 'Al Fahidi Fort Museum (formerly Dubai Museum)', nativeName: 'متحف حصن الفهيدي',
      region: 'dubai', city: 'Bur Dubai', categories: ['heritage', 'museums'], featured: true,
      coords: [25.2635, 55.2972], wiki: 'https://en.wikipedia.org/wiki/Dubai_Museum',
      tagline: 'Dubai\'s oldest building, reopened in November 2026.',
      overview: [
        'Coral-stone walls and three corner towers guard the oldest surviving building in the city. Closed for about six years, it has reopened with six main galleries and more than 700 objects, partly in a new space 16.5 metres underground.',
        'It tells how a small port on the Creek became a world city, using old objects next to modern displays.'
      ],
      history: [
        'The fort was built around 1787 to defend the town, and it is the oldest building in Dubai that still stands. It served as the Ruler\'s home, a garrison and a prison.',
        'The thick walls were made of coral stone and mud mortar, with a tower at the corners and a large courtyard inside. The ruling family lived here until 1896, when it moved to Shindagha at the mouth of the Creek. At that time the town outside was small, with huts of palm leaves and a wall around the old quarter.',
        'In 1971, the year the United Arab Emirates was founded, Sheikh Rashid had it opened as Dubai Museum. In the 1990s large galleries were added under the ground, with life-size scenes of the market, the pearl divers and the desert. Millions of people learned the story of the city there.',
        'It closed in 2021 for restoration. After redevelopment it reopened on 26 November 2026 under its original name, with six main galleries and more than 700 objects.'
      ],
      religious: null,
      highlights: ['Original fort walls and courtyard', 'Underground galleries', 'Coins Museum included in the ticket'],
      hours: { summary: 'Daily 10:00 – 20:00', details: [], note: 'Newly reopened; check for changes before you go.' },
      tickets: { required: true, price: 'AED 25, including the nearby Coins Museum', how: ['Buy at the entrance or through Dubai Culture.'], links: [{ label: 'Dubai Culture', url: 'https://dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Fahidi Street, Bur Dubai.', transport: 'Dubai Metro Green Line: Al Fahidi (also signed Sharaf DG) or Al Ghubaiba station, about 10 minutes on foot.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Walk on to the Al Fahidi quarter, the Textile Souk and the abra station, all within ten minutes.']
    },
    {
      id: 'al-fahidi-historical-neighbourhood', name: 'Al Fahidi Historical Neighbourhood', nativeName: 'حي الفهيدي التاريخي',
      region: 'dubai', city: 'Bur Dubai', categories: ['heritage'], featured: true,
      coords: [25.2642, 55.3002], wiki: 'https://en.wikipedia.org/wiki/Al_Bastakiya',
      tagline: 'Wind towers, courtyards and quiet lanes by the Creek.',
      overview: [
        'Narrow sandy-coloured lanes wind between restored merchant houses with wind towers, the natural air conditioning of the old Gulf. Inside are small museums, galleries, cafés and guesthouses.',
        'The Sheikh Mohammed Centre for Cultural Understanding hosts Emirati meals here where you can ask any question about local life.'
      ],
      history: [
        'Merchants from the Bastak area of Persia settled here from the late 19th century and built in coral, gypsum and palm wood. That is why the quarter was long called Al Bastakiya. Its wind towers were a sign of wealth.',
        'In the 1980s about half of the quarter was pulled down for an office building, and in 1989 the rest was to follow. The British architect Rayner Otter, who lived here, fought against it. It is told that he invited Prince Charles, who asked for the houses to be saved during his visit.',
        'The demolition was stopped. Dubai Municipality began a restoration project in 2005, and the houses are now used for galleries, museums and cultural groups.'
      ],
      religious: null,
      highlights: ['Wind towers', 'Part of the old city wall', 'Cultural breakfasts and lunches', 'Coffee Museum and Coins Museum'],
      hours: { summary: 'Daily 7:00 – 20:00; shops and museums keep their own hours', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Centre for Cultural Understanding', url: 'https://cultures.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Bur Dubai, on the Creek beside Al Seef.', transport: 'Dubai Metro Green Line: Al Fahidi (also signed Sharaf DG) station, about 10 minutes on foot.' },
      bestTime: 'November – March', duration: '1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Come early in the morning for empty lanes and soft light.', 'Book cultural meals ahead; they cost about AED 130–160.']
    },
    {
      id: 'coffee-museum-dubai', name: 'Coffee Museum', nativeName: 'متحف القهوة',
      region: 'dubai', city: 'Bur Dubai', categories: ['museums'],
      coords: [25.2637, 55.3001], 
      tagline: 'Roasters, grinders and a fresh cup in an old house.',
      overview: [
        'Two floors of an old courtyard house trace coffee from Ethiopia and Yemen to the rest of the world, with antique grinders, roasting pans and pots.',
        'Staff roast and brew in different styles on the ground floor.'
      ],
      history: [
        'Coffee has been the sign of welcome in Arabian homes for centuries. The museum grew out of the private collection of Khalid Al Mulla, who still directs it, and it opened in 2014.',
        'Old coffee tools and equipment fill two floors. According to him it is one of 17 large coffee museums in the world.'
      ],
      religious: null,
      highlights: ['Live roasting and brewing', 'Antique grinders and pots'],
      hours: { summary: 'Sunday – Thursday 9:00 – 17:00; closed Friday', details: [], note: 'Saturday opening is unclear. Call +971 4 353 8777.' },
      tickets: { required: 'partial', price: 'Free, or about AED 10 with samples (sources differ)', how: ['Pay at the door if asked.'], links: [{ label: 'Official site', url: 'https://coffeemuseum.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Inside the Al Fahidi Historical Neighbourhood.', transport: 'Dubai Metro Green Line: Al Fahidi (also signed Sharaf DG) station, about 10 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Good gift shop for beans and pots.']
    },
    {
      id: 'coins-museum-dubai', name: 'Coins Museum', nativeName: 'متحف المسكوكات',
      region: 'dubai', city: 'Bur Dubai', categories: ['museums'],
      coords: [25.2646, 55.2998],
      tagline: 'A thousand years of trade in small metal discs.',
      overview: [
        'Eight small rooms show rare coins from across the Islamic world and beyond, with magnifiers and screens to help you read them.',
        'It is a short visit, best combined with the fort.'
      ],
      history: [
        'The first Islamic coins still followed older models. In the 7th century Arab rulers used silver dirhams with the picture of a Persian king, and only added words in Arabic. Later came coins with writing alone. Such early pieces are shown here beside gold dinars and silver dirhams of the Abbasid caliphs.',
        'The collection shows how far traders reached, from early Islamic mints to the money used in the Emirates before the dirham was introduced in 1973.',
        'There are more than 470 rare coins, and the oldest are from the 7th century. They come from many lands, among them Egypt, Türkiye and Morocco. The museum has eight small rooms in an old house of Al Fahidi. It is said to have been founded in 2004.'
      ],
      religious: null,
      highlights: ['Early Islamic coins', 'Money used in the Gulf before the dirham'],
      hours: { summary: 'Check at Al Fahidi Fort Museum', details: [], note: '' },
      tickets: { required: true, price: 'Included in the AED 25 fort ticket', how: ['Buy the ticket at Al Fahidi Fort Museum.'], links: [{ label: 'Dubai Culture', url: 'https://dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Fahidi Historical Neighbourhood, near the Diwan Mosque.', transport: 'Dubai Metro Green Line: Al Fahidi (also signed Sharaf DG) station, about 10 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit on the same day as the fort to use one ticket.']
    },
    {
      id: 'al-shindagha-museum', name: 'Al Shindagha Museum', nativeName: 'متحف الشندغة',
      region: 'dubai', city: 'Bur Dubai', categories: ['museums', 'heritage'], featured: true,
      coords: [25.2664, 55.2895], 
      tagline: 'A whole restored waterfront of houses turned into one museum.',
      overview: [
        'Dozens of traditional houses at the mouth of the Creek now form one of the largest heritage museums in the region, with pavilions on perfume, pearl diving, traditional medicine, the sea and life in the desert.',
        'The Perfume House, with its smelling stations, and the Creek film are the favourites.'
      ],
      history: [
        'In 1833 about 800 people of the Al Bu Falasah, a branch of the Bani Yas, left Abu Dhabi and settled by the Creek. Their leaders were Obaid bin Said and Maktoum bin Butti. Since 1836 the Al Maktoum family has ruled Dubai.',
        'Shindagha was where Dubai\'s rulers lived, watching over the entrance to the Creek. The family home of the Al Maktoum was here from 1896 to 1958.',
        'As the city grew, families moved to new quarters, and by the end of the 20th century many of the coral houses were empty or had fallen down. The municipality rebuilt and restored them, with their courtyards and wind towers.',
        'The old houses of the quarter were later restored and joined into one large museum. It opened in stages from 2019 and is described as the largest heritage museum in the country.',
        'The pavilions tell about the Creek, perfume, traditional medicine, jewellery, poetry and life in the desert and at sea. Many of the objects and stories were given by local families.'
      ],
      religious: null,
      highlights: ['Perfume House', 'Dubai Creek: Birth of a City', 'Waterfront walk'],
      hours: { summary: 'Daily 10:00 – 20:00; last entry 19:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 50 adults, AED 20 students; under 5s free', how: ['One ticket covers all open pavilions for the day.'], links: [{ label: 'Official site', url: 'https://alshindagha.dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Shindagha, Bur Dubai, at the mouth of the Creek.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, a few minutes on foot.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Start at the visitor centre for a map; some pavilions may be closed.', 'Come before sunset and stay for the Creek lights.']
    },
    {
      id: 'saeed-al-maktoum-house', name: 'Sheikh Saeed Al Maktoum House', nativeName: 'بيت الشيخ سعيد آل مكتوم',
      region: 'dubai', city: 'Bur Dubai', categories: ['heritage'],
      coords: [25.2679, 55.29], wiki: 'https://en.wikipedia.org/wiki/Saeed_Al_Maktoum_House',
      status: 'check',
      notice: 'The house is part of the Al Shindagha Museum area, but we found conflicting information on whether visitors can currently go inside. Ask at the Al Shindagha visitor centre. The outside and the waterfront are always open.',
      tagline: 'The ruler\'s home beside the water.',
      overview: [
        'A large courtyard house with four wind towers and carved teak screens, once home to the Ruler of Dubai and his family, looks straight onto the Creek.',
        'It is one of the finest examples of traditional building in the city.'
      ],
      history: [
        'It was built in 1896 by Sheikh Maktoum bin Hasher so that he could watch ships entering the Creek.',
        'Sheikh Saeed, who ruled from 1912 to 1958, lived here with his family. When he died in 1958 the time of the house as the ruler\'s home came to an end.',
        'These were hard and important years. The pearl trade failed in the 1930s, and the town became poor. In 1937 Sheikh Saeed signed the first agreement to search for oil in Dubai. From this house he also dealt with the British officials who were responsible for the Gulf. Oil was found only in 1966, in the time of his son Sheikh Rashid.',
        'The house is built of coral stone with lime and gypsum plaster. Four wind towers catch the sea breeze and lead it down into the rooms. From the upper floor the family could see every boat in the Creek.',
        'It was restored in 1986 with its traditional features. Today it is a museum with objects and pictures of old Dubai and belongs to Al Shindagha Museum.'
      ],
      religious: null,
      highlights: ['Four wind towers', 'Creek-side courtyard'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: 'partial', price: 'If open, covered by the Al Shindagha Museum ticket', how: ['Ask at the museum visitor centre.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Shindagha waterfront, Bur Dubai.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, a few minutes on foot.' },
      bestTime: 'November – March', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Photograph it from the water by taking an abra.']
    },
    {
      id: 'saruq-al-hadid-museum', name: 'Saruq Al Hadid Archaeology Museum', nativeName: 'متحف ساروق الحديد للآثار',
      region: 'dubai', city: 'Bur Dubai', categories: ['archaeology', 'museums'],
      coords: [25.2669, 55.2899], wiki: 'https://en.wikipedia.org/wiki/Saruq_Al_Hadid',
      status: 'check',
      notice: 'The museum no longer has its own official page and appears to have become part of Al Shindagha Museum. We could not confirm its hours or ticket. Ask at the Al Shindagha visitor centre.',
      tagline: 'Iron Age gold from a site found from the air.',
      overview: [
        'Arrowheads, daggers, gold rings and beads come from Saruq Al Hadid, a metal-working centre in the desert south of Dubai about 3,000 years ago.',
        'One gold ring found there inspired the logo of Expo 2020 Dubai.'
      ],
      history: [
        'Sheikh Mohammed bin Rashid noticed unusual patterns in the dunes from a helicopter in 2002, and digging has continued since. The place lies deep in the southern desert of Dubai.',
        'People came there from about 2600 to 550 BC. In the Iron Age it was a large centre for melting and working metal. The finds number in the thousands, among them jewellery of gold and of electrum, a mix of gold and silver.',
        'Nobody knows for certain why so much metal was worked in a place with so little water and no ore nearby. There are many bronze snakes among the finds, so people may also have come here to worship. A small gold ring from the site gave the Expo 2020 in Dubai the idea for its logo.',
        'The museum opened in 2016 in a house that Sheikh Juma bin Maktoum built in Shindagha in 1928.'
      ],
      religious: null,
      highlights: ['Gold jewellery and bronze snakes', 'The ring behind the Expo logo'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: 'partial', price: 'Not confirmed; ask at Al Shindagha Museum', how: ['Ask at the museum visitor centre.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Shindagha, Bur Dubai.', transport: 'Dubai Metro Green Line: Al Ghubaiba station.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The excavation site itself is in the desert and is not open to the public.']
    },
    {
      id: 'crossroads-of-civilizations-museum', name: 'Crossroads of Civilizations Museum', nativeName: 'متحف ملتقى الحضارات',
      region: 'dubai', city: 'Bur Dubai', categories: ['museums'],
      coords: [25.267633, 55.288857], 
      tagline: 'A private collection from Babylon to the Holy Land.',
      overview: [
        'This private museum in Shindagha displays ancient objects, weapons, manuscripts and maps showing how the Gulf was linked to Mesopotamia, Persia, India and Europe.',
        'A historic textile that once covered the Kaaba\'s door is among its best-known pieces.'
      ],
      history: [
        'It was founded by the Emirati collector Ahmed Obaid Al Mansoori and opened on 27 January 2014. The house once belonged to Sheikh Hasher bin Maktoum Al Maktoum.',
        'The private collection holds old objects, handwritten books and weapons. Among them is a very old curtain of the Kaaba and a pistol from the Ottoman Empire of the 18th century. Later the founder opened more museums, one of them for weapons.'
      ],
      religious: null,
      highlights: ['Kaaba textile', 'Old maps and manuscripts'],
      hours: { summary: 'Daily, about 9:00 – 20:00', details: [], note: 'The museum\'s own pages give slightly different hours.' },
      tickets: { required: true, price: 'AED 30; under 10s free', how: ['Buy at the door.'], links: [{ label: 'Official site', url: 'https://www.themuseum.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Khaleej Road, Al Shindagha.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, a few minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The owner or a guide is often there to explain the pieces.']
    },
    {
      id: 'etihad-museum', name: 'Etihad Museum & Union House', nativeName: 'متحف الاتحاد',
      region: 'dubai', city: 'Jumeirah', categories: ['museums', 'heritage'],
      coords: [25.2414, 55.2693], wiki: 'https://en.wikipedia.org/wiki/Etihad_Museum',
      tagline: 'The spot where seven emirates became one country.',
      overview: [
        'The white, curved entrance is shaped like the manuscript of the UAE\'s constitution, with columns like the pens that signed it. Below ground, interactive galleries cover the years around 1971.',
        'Outside stands Union House, the round glass building where the agreement was signed, restored to look as it did that day.'
      ],
      history: [
        'In January 1968 Britain said that it would leave the Gulf by the end of 1971. A few weeks later Sheikh Zayed of Abu Dhabi and Sheikh Rashid of Dubai met in the desert between their lands and agreed to form a union. They invited the other rulers to join. Bahrain and Qatar took part in the talks at first and then became states of their own.',
        'On 2 December 1971 the rulers met here in Union House, sat at a round table and signed the agreement. They raised the new flag and formed the United Arab Emirates.',
        'Sheikh Zayed became the first President and Sheikh Rashid the Vice President. Six emirates signed on that day, and Ras Al Khaimah joined in February 1972.',
        'In the same days British forces left the region, and the new state signed a treaty of friendship with Britain.',
        'Union House had been a guest house of the Ruler. It was later restored to look as it did in 1971. The museum beside it, by the Canadian office Moriyama & Teshima, has the shape of an open manuscript, and its columns recall the pens of the signing. It opened to visitors on 7 January 2017.'
      ],
      religious: null,
      highlights: ['Union House', 'Giant flagpole', 'Rulers\' personal belongings and passports'],
      hours: { summary: 'Daily 10:00 – 20:00; last entry 19:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 25 adults, AED 10 students', how: ['Buy online or at the door.'], links: [{ label: 'Official site', url: 'https://etihadmuseum.dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Street at 2nd December Street.', transport: 'Dubai Metro Red Line: Max station (formerly Al Jafiliya), then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Free tours usually run in the afternoon.', 'Jumeirah Mosque is about 10 minutes\' walk away.']
    },
    {
      id: 'al-ahmadiya-school-heritage-house', name: 'Al Ahmadiya School & Heritage House', nativeName: 'مدرسة الأحمدية وبيت التراث',
      region: 'dubai', city: 'Deira', categories: ['heritage', 'museums'],
      coords: [25.2686, 55.2948], wiki: 'https://en.wikipedia.org/wiki/Al_Ahmadiya_School',
      status: 'closed',
      notice: 'Dubai Culture lists both buildings as closed for renovation, with no reopening date (checked December 2026). You can still see them from the lane near the Gold Souk.',
      tagline: 'Dubai\'s first school and a pearl merchant\'s home.',
      overview: [
        'Two neighbouring courtyard buildings in Al Ras show how a well-off family lived and how their sons studied a century ago.',
        'When open, they have original rooms, classroom scenes and carved plaster panels.'
      ],
      history: [
        'Heritage House was built in 1890. The school next to it was founded in 1912 by the pearl merchant Sheikh Ahmed bin Dalmouk and is named after him. He died before it was finished, and his son Mohammed completed it.',
        'At first boys sat on mats and learned to read, write and recite the Qur\'an. Arithmetic, history and other lessons came later, with teachers from other Arab countries. Sheikh Rashid bin Saeed, the later ruler, was one of the pupils. Rich families paid, and the merchants looked after the poor ones.',
        'It is considered the oldest regular school in Dubai. Sources disagree about when lessons ended: some name 1962 or 1963.',
        'The building was restored in the 1990s and turned into a museum of education in 2000.'
      ],
      religious: null,
      highlights: ['Carved gypsum panels', 'Courtyard with wind tower'],
      hours: { summary: 'Closed for renovation', details: [], note: '' },
      tickets: { required: false, price: 'Closed at present', how: ['Dubai Culture: 800 33222.'], links: [{ label: 'Dubai Culture', url: 'https://dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Ras, Deira, behind the Gold Souk.', transport: 'Dubai Metro Green Line: Al Ras station, about 7 minutes on foot.' },
      bestTime: 'November – March', duration: '15 minutes from outside',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit the Women\'s Museum nearby instead.']
    },
    {
      id: 'womens-museum-dubai', name: 'Women\'s Museum (Bait Al Banat)', nativeName: 'متحف المرأة - بيت البنات',
      region: 'dubai', city: 'Deira', categories: ['museums', 'heritage'],
      coords: [25.2716, 55.2986], 
      tagline: 'The story of Emirati women, in the "house of the girls".',
      overview: [
        'Hidden in the lanes of the Gold Souk, this small museum looks at the women who helped shape the country, from poets and teachers to traders and politicians.',
        'The poetry room, on Ousha bint Khalifa, known as the "girl of the Arabs", is a highlight.'
      ],
      history: [
        'The house was known as Bait Al Banat, the house of the girls, after unmarried women who once lived here. It is reported that they were three sisters in the 1950s.',
        'Ghubash grew up in this part of Deira. Books about the past of the Gulf spoke mostly of men, of sheikhs, captains and traders. But when the men were away for months on the pearl boats, women ran the homes, sold goods and looked after property. The museum was made to tell this side of the story.',
        'Professor Rafia Ghubash, a psychiatrist from the Emirates, planned the museum and paid for it herself. It opened at the end of 2012.',
        'Its best-known part is about Ousha bint Khalifa, one of the most famous Arabic poets of the last century.',
        'On the second floor a small centre does research on the history of women in the Emirates.'
      ],
      religious: null,
      highlights: ['Poet Ousha bint Khalifa room', 'Historic documents signed by women'],
      hours: { summary: 'About 10:00 – 18:00; Friday unconfirmed', details: [], note: 'The museum says daily; Dubai Culture says closed Friday.' },
      tickets: { required: true, price: 'AED 20', how: ['Pay at the door.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Deira, near the Gold Souk and Naif.', transport: 'Dubai Metro Green Line: Al Ras station, about 10 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The entrance is easy to miss; follow the signs from the Gold Souk.']
    },
    {
      id: 'naif-museum', name: 'Naif Museum', nativeName: 'متحف نايف',
      region: 'dubai', city: 'Deira', categories: ['museums', 'heritage'],
      coords: [25.2729, 55.3058], 
      status: 'check',
      notice: 'We could not confirm current opening hours for this small police museum. Call Dubai Police or ask at the station gate before making a special trip.',
      tagline: 'A fort that was Dubai\'s first police station and prison.',
      overview: [
        'Inside Naif police station, a small museum shows uniforms, weapons and photographs from the early days of Dubai Police.'
      ],
      history: [
        'In the 1930s Deira was the larger half of the town, with a busy market. Dubai had no police force yet.',
        'The fort was built in 1939 on the orders of Sheikh Rashid bin Saeed Al Maktoum, on the edge of the old town. Its tower was used as a prison.',
        'The Dubai Police force was founded in the fort on 1 June 1956 with 29 members.',
        'In 1997 the new Naif police station was opened and part of the fort became a museum. The police still work next door.'
      ],
      religious: null,
      highlights: ['Early uniforms and weapons', 'Restored fort tower'],
      hours: { summary: 'Not confirmed; usually closed at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Naif, Deira.', transport: 'Dubai Metro Green Line: Baniyas Square station, about 10 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '20–30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Naif Souk, next door, is a busy market for clothes and abayas.']
    },
    {
      id: 'dubai-creek-abra', name: 'Dubai Creek & Abra Ride', nativeName: 'خور دبي ورحلة العبرة',
      region: 'dubai', city: 'Deira & Bur Dubai', categories: ['heritage', 'coast'], featured: true,
      approx: true, coords: [25.2667, 55.2965], wiki: 'https://en.wikipedia.org/wiki/Dubai_Creek',
      tagline: 'Cross old Dubai by wooden boat for one dirham.',
      overview: [
        'Small wooden abras chug back and forth all day between Bur Dubai and Deira, carrying workers, shoppers and visitors for one dirham.',
        'From the water you see dhows loaded with goods for Iran and East Africa, wind towers on one side and the souks on the other.'
      ],
      history: [
        'The Creek is the reason Dubai exists. It sheltered pearl boats and traders. Around the turn of the 20th century the ruler Sheikh Maktoum bin Hasher did away with customs duties, and many merchants from the Persian coast moved here. Steamers from India began to call, and the market of Deira became the largest on the coast.',
        'Sheikh Rashid asked the British firm William Halcrow and Partners for a study and had the Creek dredged between about 1959 and 1961. Much of the money was a loan from Kuwait. Bigger ships could come in, and the city\'s growth took off.',
        'On 23 May 1963 Al Maktoum Bridge opened as the first permanent crossing. The small abra boats still carry people from one bank to the other.',
        'Wooden dhows are still loaded along the quays for Iran and East Africa. In November 2016 a canal joined the end of the Creek with the sea at Jumeirah, so that the old town of Bur Dubai now lies on an island.'
      ],
      religious: null,
      highlights: ['AED 1 abra crossing', 'Dhow wharf in Deira', 'Sunset from the water'],
      hours: { summary: 'Daily, from early morning to around midnight', details: [], note: '' },
      tickets: { required: true, price: 'AED 1 per crossing; private hire costs more', how: ['Pay the boatman in cash. Carry coins.'], links: [{ label: 'RTA marine transport', url: 'https://www.rta.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Abra stations beside the Textile Souk (Bur Dubai) and the Spice Souk (Deira).', transport: 'Dubai Metro Green Line: Al Ghubaiba or Al Ras station.' },
      bestTime: 'Late afternoon to sunset', duration: '10 minutes to 1 hour',
      dress: 'Casual and comfortable.',
      tips: ['Step in and out carefully; there are no rails.', 'Pair it with the Textile, Spice and Gold souks for the best free half-day in Dubai.']
    },
    {
      id: 'majlis-umm-al-sheif', name: 'Majlis Ghorfat Umm Al Sheif', nativeName: 'مجلس غرفة أم الشيف',
      region: 'dubai', city: 'Jumeirah', categories: ['heritage'],
      coords: [25.1867, 55.2308], 
      tagline: 'The summer room where modern Dubai was planned.',
      overview: [
        'A two-storey house of coral and gypsum sits in a small palm garden among Jumeirah\'s villas, with an open upstairs majlis that catches the sea breeze.',
        'Rugs, coffee pots, rifles and old radios are left as they might have been in the 1960s.'
      ],
      history: [
        'Built in 1955 as the summer retreat of Sheikh Rashid bin Saeed Al Maktoum, it stood among date palms and the houses of fishermen. It is said to take its name from a pearl bank called Umm Al Sheif.',
        'A majlis is the place where a host receives his guests, and where anyone could bring a request or a complaint to the Ruler. In those years Jumeirah was far outside the town. In the hot evenings people sat on the open upper floor, where the breeze from the sea came in.',
        'The walls are of coral stone and gypsum. The roof beams are mangrove poles brought by ship from East Africa, with mats of palm leaves above them. Water from a well runs through small channels to the palm trees in the garden.',
        'Here he received visitors and talked over public affairs and plans for the city. Today Dubai Culture looks after the building.'
      ],
      religious: null,
      highlights: ['Upstairs majlis', 'Garden with falaj channels'],
      hours: { summary: 'Monday – Friday 7:30 – 15:30; closed at weekends', details: [], note: '' },
      tickets: { required: 'partial', price: 'Small or no fee; not published', how: ['Carry a little cash.'], links: [{ label: 'Dubai Culture', url: 'https://dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Tawaash Street, Jumeirah 3.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Ten minutes from Kite Beach by taxi.']
    },
    {
      id: 'jumeirah-archaeological-site', name: 'Jumeirah Archaeological Site', nativeName: 'موقع جميرا الأثري',
      region: 'dubai', city: 'Jumeirah', categories: ['archaeology'],
      coords: [25.1966, 55.2416], wiki: 'https://en.wikipedia.org/wiki/Jumeirah_Archaeological_Site',
      tagline: 'A caravan stop from the Abbasid age, among seaside villas.',
      overview: [
        'Low stone walls mark a mosque, a caravanserai, houses and a small market from a settlement on the trade road between Iraq and Oman.',
        'A small visitor centre shows pottery, glass and coins from the dig.'
      ],
      history: [
        'The settlement was busy around the 9th to 11th centuries, in the Abbasid period.',
        'The town lay on a trade road between Iraq and Oman. Ships and caravans brought goods from as far away as China. The houses were built of beach stone and coral with fine plaster decoration, and there was a market with a row of small shops. One large house may have belonged to the governor.',
        'It was first excavated in 1969 by a team from the American University of Beirut. A mosque, an inn for caravans, houses and glazed pottery came to light. The work has gone on since then, and about 12 buildings are known.'
      ],
      religious: null,
      highlights: ['Foundations of an early mosque', 'Caravanserai'],
      hours: { summary: 'Usually daytime on weekdays', details: [], note: 'Hours are not clearly published; contact Dubai Culture on 800 33222.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Dubai Culture', url: 'https://dubaiculture.gov.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah 2, behind Jumeirah Beach Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '30–45 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['There is little shade, so go in the morning.']
    },
    {
      id: 'al-sufouh-archaeological-site', name: 'Al Sufouh Archaeological Site', nativeName: 'موقع الصفوح الأثري',
      region: 'dubai', city: 'Al Sufouh', categories: ['archaeology'],
      coords: [25.1111, 55.1747], wiki: 'https://en.wikipedia.org/wiki/Al_Sufouh_Archaeological_Site',
      status: 'check',
      notice: 'This is a fenced research site, and we could not confirm any public opening hours. Contact Dubai Culture before going.',
      tagline: 'A 4,000-year-old tomb hidden between towers.',
      overview: [
        'Near Dubai Marina, a round stone tomb and burial pits survive from the Bronze Age.',
        'It is of interest mainly to people who already love archaeology.'
      ],
      history: [
        'The site belongs to the Umm an-Nar period, about 2500–2000 BC. According to Gulf News it was discovered in 1988.',
        'In the excavation of 1994–1995 a round tomb was uncovered. It held human remains, pottery, bronze weapons and a great many beads. Other graves dug into the ground were found as well.'
      ],
      religious: null,
      highlights: ['Umm an-Nar period tomb'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Sufouh 1, near Dubai Internet City.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '20 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['See finds of the same age at Al Shindagha Museum.']
    },
    {
      id: 'jumeirah-mosque', name: 'Jumeirah Mosque', nativeName: 'مسجد جميرا',
      region: 'dubai', city: 'Jumeirah', categories: ['religious', 'heritage'], muslimSite: true, featured: true,
      coords: [25.2341, 55.2655], wiki: 'https://en.wikipedia.org/wiki/Jumeirah_Mosque',
      tagline: 'Open doors, open minds — and any question allowed.',
      overview: [
        'Built in white stone in the Fatimid style of Cairo, with two minarets and a large central dome, this is one of the most photographed mosques in Dubai.',
        'Friendly guided visits explain how Muslims pray and what the Five Pillars mean, followed by questions over coffee, dates and Emirati snacks.'
      ],
      history: [
        'Sheikh Rashid bin Saeed Al Maktoum gave the mosque to the city. Work began in the mid-1970s, and it opened in 1979.',
        'The building follows the Fatimid style of Egypt, with a large dome between two tall minarets. It is pictured on the 500-dirham banknote.',
        'When it was built, Jumeirah was still a quiet place of fishermen outside the town. The walls are decorated with fine patterns cut in stone, and the minarets recall the mosques of medieval Cairo.',
        'It was the first in Dubai to welcome visitors of other faiths. The tours are run by the Sheikh Mohammed Centre for Cultural Understanding under the motto "Open doors, open minds". Guests may ask any question about Islam and about daily life in the Emirates.'
      ],
      religious: ['An active mosque. Muslims may enter to pray at any prayer time; other visitors join the guided visit.'],
      highlights: ['Guided cultural visit', 'Fatimid-style stone carving', 'Beautifully lit at night'],
      hours: { summary: 'Guided visits Saturday – Thursday at 10:00 and 14:00; none on Friday', details: [], note: '' },
      tickets: { required: true, price: 'AED 55 for the guided visit; free for prayer', how: ['No booking needed; registration opens 30 minutes before.'], links: [{ label: 'Official site', url: 'https://www.jumeirahmosque.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Beach Road, Jumeirah 1.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Clothing can be borrowed at the entrance.', 'Arrive early for a good place near the speaker.']
    },
    {
      id: 'iranian-mosque-bur-dubai', name: 'Ali ibn Abi Talib (Iranian) Mosque', nativeName: 'مسجد علي بن أبي طالب',
      region: 'dubai', city: 'Bur Dubai', categories: ['religious', 'heritage'], muslimSite: true,
      coords: [25.2642, 55.2947],
      tagline: 'A glowing blue-tiled front beside the Textile Souk.',
      overview: [
        'Turquoise, blue and gold tiles cover the front and dome of this small mosque used by the Iranian community, in the middle of the old market streets.',
        'Most visitors admire it from outside.'
      ],
      history: [
        'Around 1900 heavy taxes on the Persian side of the Gulf made many traders leave. Dubai took no customs duty, and the Ruler gave them land beside the Creek. Their families are still part of the city, and they brought their building crafts with them.',
        'The mosque was built in 1979 for the Shia community near the old Textile Souk. It is also known as the Ali ibn Abi Talib Mosque.',
        'Its coloured tiles follow the building style of Persia and recall the long links between the Creek and the Persian coast.'
      ],
      religious: ['An active Shia mosque. The interior is for worshippers; ask politely before going in.'],
      highlights: ['Persian tilework'],
      hours: { summary: 'Outside visible at all times', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Ali bin Abi Talib Street, by the Textile Souk.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, about 8 minutes on foot.' },
      bestTime: 'Morning light', duration: '10–15 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Do not photograph worshippers.', 'Another tiled Iranian mosque stands beside the Iranian Hospital in Satwa.']
    },
    {
      id: 'al-farooq-mosque-dubai', name: 'Al Farooq Omar bin Al Khattab Mosque', nativeName: 'مسجد ومركز الفاروق عمر بن الخطاب',
      region: 'dubai', city: 'Al Safa', categories: ['religious'], muslimSite: true,
      coords: [25.171, 55.233], wiki: 'https://en.wikipedia.org/wiki/Al_Farooq_Omar_Bin_Al_Khattab_Mosque',
      tagline: 'Istanbul\'s Blue Mosque, reimagined in Dubai.',
      overview: [
        'Twenty-one domes and four slim minarets, each 55 metres high, follow the Ottoman style of Istanbul\'s Blue Mosque, with hand-painted decoration and Moroccan carved plaster inside.',
        'The Islamic centre next door runs tours, a library and lessons.'
      ],
      history: [
        'First built in 1986, the mosque was rebuilt on a larger scale and reopened on 29 July 2011. The businessman Khalaf Al Habtoor paid for it as a gift to the people of Dubai.',
        'The outside follows the famous Blue Mosque in Istanbul, and the design joins Ottoman and Andalusian style. There is room for about 2,000 people. It is named after Omar ibn Al Khattab, the second caliph, who was called Al Farooq, the one who tells right from wrong.'
      ],
      religious: ['One of the largest mosques in Dubai, open for all prayers.'],
      highlights: ['Painted central dome', 'Guided tours in English and Arabic'],
      hours: { summary: 'Tours by booking, several times in the morning and at 14:30 and 16:15', details: [], note: '' },
      tickets: { required: false, price: 'No price published', how: ['Book through the centre\'s online form or call +971 4 394 4448.'], links: [{ label: 'Official site', url: 'https://www.alfarooqcentre.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Safa 1, just off Sheikh Zayed Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Photography is allowed inside; ask your guide first.']
    },
    {
      id: 'burj-khalifa', name: 'Burj Khalifa', nativeName: 'برج خليفة',
      region: 'dubai', city: 'Downtown Dubai', categories: ['modern'], featured: true,
      coords: [25.197, 55.2741], wiki: 'https://en.wikipedia.org/wiki/Burj_Khalifa',
      tagline: 'The tallest building on Earth, 828 metres high.',
      overview: [
        'Fast lifts take you to the decks on levels 124 and 125, or higher to level 148 and the lounge on levels 152–154. On a clear day you see the desert, the Palm and the coast far below.',
        'At ground level the tower rises from a lake where the Dubai Fountain dances in the evening.'
      ],
      history: [
        'Dubai had little oil and wanted visitors and business. In 2003 the developer Emaar decided to put the tallest tower in the world in the middle of a new city quarter, on empty ground. Construction began in 2004 under the name Burj Dubai. The architect was Adrian Smith of the American office SOM, and the three-winged plan was inspired by a desert flower.',
        'The engineer Bill Baker found the way to build so high: three wings hold a strong core between them, so that the wind cannot twist the tower. Every few floors the shape changes, which confuses the wind. Concrete was pumped up to 606 metres, a record. In the hot months it was mixed with ice and poured at night.',
        'More than 12,000 workers were on the site, and the work took about 22 million hours. The outside was finished in 2009.',
        'The tower opened on 4 January 2010. It was named after Sheikh Khalifa bin Zayed, the President of the UAE at that time. Reports link the new name to financial help during the crisis. At about 828 metres it is the tallest building in the world.'
      ],
      religious: null,
      highlights: ['Outdoor deck on level 124', 'Level 148 deck', 'Light shows on the façade'],
      hours: { summary: 'Decks daily 10:00 – 21:00; last entry about 20:15', details: [], note: 'Another official page lists longer hours; follow your ticket.' },
      tickets: { required: true, price: 'From about AED 189 (levels 124–125); from AED 399 with level 148', how: ['Book online for a date and time. Sunset slots cost more and sell out.'], links: [{ label: 'Official tickets', url: 'https://www.burjkhalifa.ae/en/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Downtown Dubai. The deck entrance is inside The Dubai Mall, lower ground floor.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Early morning for clear air, or sunset; November – March', duration: '1.5–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Book several days ahead for sunset.', 'For photos of the tower itself, go to Burj Park or Souk Al Bahar bridge.']
    },
    {
      id: 'dubai-fountain', name: 'The Dubai Fountain', nativeName: 'نافورة دبي',
      region: 'dubai', city: 'Downtown Dubai', categories: ['modern', 'entertainment'], featured: true,
      coords: [25.1951, 55.2752], wiki: 'https://en.wikipedia.org/wiki/Dubai_Fountain',
      tagline: 'Water jets dancing at the foot of the Burj Khalifa.',
      overview: [
        'Jets shoot high into the air in time with Arabic, classical and pop music on the lake beside the Dubai Mall. Each show lasts a few minutes and watching from the promenade is free.',
        'You can get closer on a floating walkway or from a wooden boat on the lake.'
      ],
      history: [
        'The fountain was designed by the Californian company WET Design, which also made the Bellagio fountains in Las Vegas. It cost about 218 million US dollars, and the first show was on 8 May 2009.',
        'The fountain lies in an artificial lake of about 12 hectares at the foot of Burj Khalifa. It is some 275 metres long and can throw water up to about 150 metres, as high as a building of 50 floors. The name was chosen in a public competition.',
        'On 19 April 2025 it closed for renovation, with new tiles, lights and sound. It returned on 1 October 2025, and new water sculptures were being added during 2026.'
      ],
      religious: null,
      highlights: ['Free shows from the promenade', 'Lake boat ride', 'Floating boardwalk'],
      hours: { summary: 'Shows at 13:00 and 13:30 (Friday 14:00 and 14:30), then every 30 minutes from 18:00 to 23:00', details: [], note: 'Shows can be paused for works, wind or official mourning.' },
      tickets: { required: 'partial', price: 'Free; boardwalk about AED 25, lake ride about AED 75', how: ['Buy extras at the lake or online.'], links: [{ label: 'Emaar page', url: 'https://www.emaar.com/en/dubai-fountain' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Between The Dubai Mall and Souk Al Bahar.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then the mall walkway.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '30–60 minutes',
      dress: 'Casual and comfortable.',
      tips: ['The bridge to Souk Al Bahar has a fine view; come 15 minutes early.']
    },
    {
      id: 'museum-of-the-future', name: 'Museum of the Future', nativeName: 'متحف المستقبل',
      region: 'dubai', city: 'Trade Centre', categories: ['museums', 'modern'],
      coords: [25.2191, 55.2819], wiki: 'https://en.wikipedia.org/wiki/Museum_of_the_Future',
      status: 'closed',
      notice: 'The museum closed on 1 September 2026 to replace its exhibitions. Its official pages say it will reopen in the first quarter of 2027; no exact date has been published. The building can still be admired from outside.',
      tagline: 'A silver ring written over in Arabic poetry.',
      overview: [
        'The stainless-steel ring without a single supporting column is one of the most striking buildings in the world. The Arabic calligraphy cut into it forms the windows and quotes Sheikh Mohammed bin Rashid on the future.',
        'Inside, visitors used to travel to an imagined 2071. New exhibitions are being built.'
      ],
      history: [
        'The idea began with small exhibitions about the future that Dubai showed at the World Government Summit from 2014 on. Each year visitors could walk through a picture of coming life, and this grew into the plan for a museum of its own.',
        'The building was designed by the architect Shaun Killa. It is a ring of stainless steel, 77 metres high, and covered with Arabic writing that also serves as its windows. The artist Mattar bin Lahej wrote the lines, which are words of Sheikh Mohammed bin Rashid about the future. The green hill stands for the earth, the ring for people, and the empty space for what we do not know yet.',
        'There are no columns inside. A net of steel tubes, calculated by computer, carries the whole ring. Each of the 1,024 outer plates has its own shape and was made by robots.',
        'The opening was put off several times, also because of the pandemic. In the end it was held on 22 February 2022, a date chosen because it reads the same from both sides. Within a year more than one million people from 163 countries came.'
      ],
      religious: null,
      highlights: ['Calligraphy façade', 'Lit up after dark'],
      hours: { summary: 'Temporarily closed until the first quarter of 2027', details: [], note: '' },
      tickets: { required: false, price: 'Not on sale at present', how: ['Watch the official site for the reopening date.'], links: [{ label: 'Official site', url: 'https://www.museumofthefuture.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Zayed Road, near the Trade Centre.', transport: 'Dubai Metro Red Line: Emirates Towers station, with a footbridge to the museum.' },
      bestTime: 'After sunset for photos', duration: '20 minutes from outside',
      dress: 'Casual and comfortable.',
      tips: ['The footbridge from the metro gives one of the best views.', 'Do not buy tickets from resellers while it is closed.']
    },
    {
      id: 'burj-al-arab', name: 'Burj Al Arab', nativeName: 'برج العرب',
      region: 'dubai', city: 'Umm Suqeim', categories: ['modern'],
      coords: [25.1413, 55.1853], wiki: 'https://en.wikipedia.org/wiki/Burj_Al_Arab',
      status: 'closed',
      notice: 'The hotel closed in April 2026 for a restoration of about 18 months, with reopening expected around October 2027 according to Gulf News and The National. The beaches nearby still give the classic view.',
      tagline: 'The white sail that put Dubai on the map.',
      overview: [
        'Shaped like the sail of a dhow, the 321-metre hotel stands on its own small island just off Jumeirah Beach.',
        'While it is closed for restoration, enjoy it from the public beach at Umm Suqeim or from Souk Madinat Jumeirah.'
      ],
      history: [
        'Sheikh Mohammed bin Rashid wanted a building that would stand for Dubai as the Opera House stands for Sydney. On the shore was the Chicago Beach Hotel, named after an American company that had built oil tanks there. It was later pulled down.',
        'Construction began in 1994. The design was led by the architect Tom Wright of the firm Atkins, who gave the hotel the shape of a sail.',
        'First an island had to be made in the sea, about 280 metres from the shore. For the hotel 230 concrete piles, each 40 metres long, were driven into the sand.',
        'The design kept the hotel in the sea so that its shadow would not fall on the beach. A great white cloth of glass fibre closes the side towards the land, and the designer Khuan Chew filled the inside with strong colours and gold leaf.',
        'It opened in December 1999 and quickly became the symbol of modern Dubai. At 321 metres it was then the tallest hotel in the world.',
        'In 2005 Roger Federer and Andre Agassi played tennis on its helicopter landing place, 210 metres above the sea, and the pictures went around the world.'
      ],
      religious: null,
      highlights: ['View from Sunset Beach', 'Night lighting'],
      hours: { summary: 'Closed for restoration until about October 2027', details: [], note: '' },
      tickets: { required: false, price: 'Tours are not running', how: ['Check the hotel website for reopening news.'], links: [{ label: 'Hotel site', url: 'https://www.jumeirah.com/en/stay/dubai/burj-al-arab-jumeirah' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Street, Umm Suqeim 3.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Sunset', duration: '30 minutes from outside',
      dress: 'Casual and comfortable.',
      tips: ['Sunset Beach, just north of the hotel, has the best free view.']
    },
    {
      id: 'ain-dubai', name: 'Ain Dubai', nativeName: 'عين دبي',
      region: 'dubai', city: 'Bluewaters Island', categories: ['modern', 'entertainment'],
      coords: [25.08, 55.1238], wiki: 'https://en.wikipedia.org/wiki/Ain_Dubai',
      status: 'check',
      notice: 'Information conflicts. The official site lists daily opening hours, but the wheel was reported closed in March 2026 and we found no announcement of its reopening. Call 800 2629464 on the day before you go or buy.',
      tagline: 'The tallest observation wheel in the world.',
      overview: [
        'The wheel stands 250 metres high on Bluewaters Island, and a full turn takes about 38 minutes in an air-conditioned cabin.',
        'It has opened and closed several times since it was built, so treat it as a bonus rather than the reason for your trip.'
      ],
      history: [
        'The wheel was announced in February 2013 together with the new island of Bluewaters. Work on the wheel itself began in May 2015.',
        'Building so large a wheel was slow work. The legs, the hub and the parts of the rim were brought by sea and lifted by some of the largest cranes in the world. The opening had been planned for earlier, and the date was moved several times.',
        'It opened in October 2021. At 250 metres it was the tallest observation wheel in the world. In March 2022 it stopped for long works, and on 25 December 2024 it began turning for visitors again.',
        'In March 2026 it was reported closed again. We found no news of a reopening so far, so check before you go.'
      ],
      religious: null,
      highlights: ['View over the Marina and the Palm', 'Lit wheel at night'],
      hours: { summary: 'Officially 10:00 – 21:00 daily, but not confirmed', details: [], note: '' },
      tickets: { required: true, price: 'From about AED 145 when running', how: ['Confirm that it is turning before you pay.'], links: [{ label: 'Official site', url: 'https://www.aindubai.com/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Bluewaters Island, by bridge from Sheikh Zayed Road or on foot from JBR.', transport: 'Dubai Tram to JBR, then the footbridge.' },
      bestTime: 'Sunset', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['Bluewaters is worth a walk even if the wheel is not turning.']
    },
    {
      id: 'dubai-frame', name: 'Dubai Frame', nativeName: 'برواز دبي',
      region: 'dubai', city: 'Zabeel', categories: ['modern'], featured: true,
      coords: [25.2355, 55.3004], wiki: 'https://en.wikipedia.org/wiki/Dubai_Frame',
      tagline: 'Old Dubai through one side, new Dubai through the other.',
      overview: [
        'A golden picture frame 150 metres high stands between the old and new parts of the city. The bridge along the top has a strip of glass floor you can walk across.',
        'Small exhibitions show the fishing-village past and an imagined future.'
      ],
      history: [
        'The design by Fernando Donis won a 2009 competition in which 926 ideas were sent in.',
        'The two towers are 150 metres high, and a bridge with a glass floor joins them at the top. The place was chosen with care: on one side lie Deira and the old town on the Creek, on the other the towers of Sheikh Zayed Road. So the frame shows two times of the same city. Its golden outside follows the ring pattern of the Expo 2020 logo.',
        'The architect later went to court against the municipality, because he said he had received neither a contract nor payment. The city answered that the finished building was very different from his plan.',
        'The Frame opened to visitors in January 2018.'
      ],
      religious: null,
      highlights: ['Glass floor at 150 metres', 'Two contrasting views'],
      hours: { summary: 'Daily 8:00 – 21:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 50 adults, AED 20 children aged 3–12; under 3s free', how: ['Buy online or at the entrance.'], links: [{ label: 'Official site', url: 'https://www.dubaiframe.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Zabeel Park, Gate 4. Free parking.', transport: 'Dubai Metro Red Line: Max station (formerly Al Jafiliya), then a short taxi ride.' },
      bestTime: 'Early morning or an hour before sunset', duration: '1–1.5 hours',
      dress: 'Casual and comfortable.',
      tips: ['Excellent value compared with the taller decks.', 'Dubai Garden Glow is in the same park.']
    },
    {
      id: 'palm-jumeirah-the-view', name: 'Palm Jumeirah & The View at The Palm', nativeName: 'نخلة جميرا وذا فيو',
      region: 'dubai', city: 'Palm Jumeirah', categories: ['modern', 'coast'], featured: true,
      coords: [25.114, 55.1398], wiki: 'https://en.wikipedia.org/wiki/Palm_Jumeirah',
      tagline: 'The palm-shaped island you can only understand from above.',
      overview: [
        'Hotels, villas and beach clubs line the trunk, fronds and crescent of the most famous man-made island in the world.',
        'From the ground it looks like an ordinary smart district. The View, on level 52 of the Palm Tower, is where the shape appears.'
      ],
      history: [
        'Dubai had only about 70 kilometres of natural coast. A palm with many leaves gives far more beach than a round island, and that is how the shape came about.',
        'Work began in June 2001. The developer Nakheel had sand taken from the bottom of the Gulf and rock brought from the mountains, and out of them an island in the shape of a palm tree was built.',
        'Ships sprayed the sand into place, guided by satellites. About 94 million cubic metres of sand and 7 million tons of rock were used. A curved breakwater some 11 kilometres long protects the houses from the waves. When the water inside moved too little, two openings were cut into it.',
        'The first residents moved in in 2006–2007, and about 500 families lived here by October 2007. Atlantis, the first hotel, opened in 2008, and the monorail came a year later.',
        'The View, high up in The Palm Tower, opened in 2021.'
      ],
      religious: null,
      highlights: ['Deck at 240 metres', 'Palm Monorail', 'Boardwalk on the crescent'],
      hours: { summary: 'The View daily 9:00 – 19:00', details: [], note: '' },
      tickets: { required: 'partial', price: 'Island free; The View from AED 115 adults, AED 80 children', how: ['Book online; the higher level 54 deck costs more.'], links: [{ label: 'The View', url: 'https://www.theviewpalm.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'The View entrance is in Palm Jumeirah Mall (formerly Nakheel Mall).', transport: 'Dubai Tram to Palm Jumeirah, then the Palm Monorail (from AED 5).' },
      bestTime: 'Late afternoon on a clear day', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['The monorail does not run along the crescent; take a taxi for hotels out there.']
    },
    {
      id: 'atlantis-aquaventure', name: 'Atlantis The Palm & Aquaventure', nativeName: 'أتلانتس النخلة وأكوافنتشر',
      region: 'dubai', city: 'Palm Jumeirah', categories: ['entertainment', 'modern'],
      coords: [25.1311, 55.1184], wiki: 'https://en.wikipedia.org/wiki/Atlantis,_The_Palm',
      tagline: 'One of the world\'s largest water parks, on the tip of the Palm.',
      overview: [
        'Aquaventure has record-breaking slides, rapids and a private beach. Inside the pink hotel, the Lost World Aquarium has some 65,000 sea animals among mock ruins.',
        'Hotel guests enter the water park free; everyone else can buy a day pass.'
      ],
      history: [
        'The resort tells the old Greek story of Atlantis, the rich island that sank into the sea. It followed a hotel of the same name in the Bahamas. Kerzner International of South Africa\'s Sol Kerzner built it together with a Dubai company, at a cost of about 1.5 billion dollars. In 2012 the Dubai side bought the other half.',
        'The resort opened in September 2008 as the first hotel on Palm Jumeirah. In November a big party followed, with 100,000 fireworks, about seven times as many as at the opening of the Olympic Games in Beijing.',
        'Behind the glass of its great tank fish swim around ruins made for the story. In the first years a young whale shark was kept there, which animal protectors criticised. It was later set free in the Gulf.',
        'The water park was greatly enlarged in 2021. The neighbour, Atlantis The Royal, opened in early 2023.'
      ],
      religious: null,
      highlights: ['Over a hundred slides and attractions', 'Lost World Aquarium', 'Private beach'],
      hours: { summary: 'Water park daily from 10:00 to about 18:00, depending on the season; aquarium 11:00 – 20:00', details: [], note: '' },
      tickets: { required: true, price: 'Water park from about AED 345; aquarium from about AED 105', how: ['Buy online; prices vary by date.'], links: [{ label: 'Official site', url: 'https://www.atlantis.com/dubai' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Crescent of Palm Jumeirah.', transport: 'Palm Monorail to Atlantis Aquaventure station.' },
      bestTime: 'October – May', duration: 'Full day',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Anyone over 1.2 m needs an adult ticket.', 'Arrive at opening time for the big slides.']
    },
    {
      id: 'dubai-marina', name: 'Dubai Marina', nativeName: 'مرسى دبي',
      region: 'dubai', city: 'Dubai Marina', categories: ['modern', 'coast'], featured: true,
      approx: true, coords: [25.0786, 55.1402], wiki: 'https://en.wikipedia.org/wiki/Dubai_Marina',
      tagline: 'A canal of yachts between walls of glass towers.',
      overview: [
        'A 3-km channel dug in from the sea is lined with skyscrapers, cafés and a 7-km walkway that is busiest after dark.',
        'Dinner cruises, water taxis and the Dubai Ferry leave from here, and the beach at JBR is a short walk away.'
      ],
      history: [
        'The idea was to bring the water to the houses. Sea water was led into the desert through two openings, and towers were built along both banks. In this way the city gained kilometres of new waterfront that nature had not given it.',
        'Until the late 1990s this was empty shore. On 17 October 2000 the company Emaar held the opening ceremony of the project, a new town around a man-made canal of about 3 kilometres.',
        'The first towers were finished in 2003. The twisted Cayan Tower followed in 2013.',
        'Today more than a hundred towers stand close together here. The tall group at the southern end is among the highest clusters of homes in the world. A path for walkers follows the water, and a tram has linked the quarter since 2014.'
      ],
      religious: null,
      highlights: ['Marina Walk', 'Dhow and yacht cruises', 'XLine zip line over the water'],
      hours: { summary: 'Always open', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free; cruises and activities are paid', how: ['Compare cruise prices online before booking on the spot.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Off Sheikh Zayed Road, about 30 minutes from Downtown.', transport: 'Dubai Metro Red Line: DMCC or Sobha Realty stations, or Dubai Tram.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['A trip on the RTA water taxi or ferry costs far less than a private cruise.']
    },
    {
      id: 'jbr-the-walk', name: 'JBR, The Walk & The Beach', nativeName: 'جي بي آر والممشى',
      region: 'dubai', city: 'Dubai Marina', categories: ['coast', 'modern'],
      coords: [25.076639, 55.132629], wiki: 'https://en.wikipedia.org/wiki/Jumeirah_Beach_Residence',
      tagline: 'A public beach with a kilometre of cafés behind it.',
      overview: [
        'Soft sand, clear shallow water and views of Ain Dubai make this the liveliest free beach in the city. Behind it, The Walk is a street of cafés, shops and stalls.',
        'Water sports, a floating play park and an outdoor cinema are all close by.'
      ],
      history: [
        'The Jumeirah Beach Residence was announced in August 2002 by the company Dubai Properties. It cost about 6 billion dirhams, and the towers were completed in 2007.',
        'The low-rise shopping area called The Beach, on the sand in front of the towers, opened in 2014.'
      ],
      religious: null,
      highlights: ['Free public beach', 'Camel rides and water sports', 'Evening street life'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Beside Dubai Marina. Parking fills up at weekends.', transport: 'Dubai Tram to JBR 1 or JBR 2.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Come on a weekday morning for space on the sand.']
    },
    {
      id: 'bluewaters-island', name: 'Bluewaters Island & Madame Tussauds', nativeName: 'جزيرة بلووترز ومدام توسو',
      region: 'dubai', city: 'Bluewaters Island', categories: ['modern', 'entertainment'],
      coords: [25.0799, 55.1219], wiki: 'https://en.wikipedia.org/wiki/Bluewaters_Island',
      tagline: 'Waterfront dining under a giant wheel.',
      overview: [
        'A small man-made island of restaurants, shops and flats, linked to JBR by a footbridge, with Ain Dubai at its centre.',
        'Madame Tussauds Dubai has more than 70 wax figures of stars from the Arab world, Bollywood, Hollywood and sport, with the mirror-filled illusion City next door.'
      ],
      history: [
        'The island was announced in February 2013 together with the big wheel, and building began in the same year. It opened in stages from 2018.',
        'In autumn 2021 two new attractions came: Madame Tussauds, the first in the Middle East, and the wheel Ain Dubai, which opened in October.'
      ],
      religious: null,
      highlights: ['Madame Tussauds', 'Sea-view restaurants', 'Footbridge to JBR'],
      hours: { summary: 'Island always open; Madame Tussauds daily, times vary', details: [], note: '' },
      tickets: { required: 'partial', price: 'Island free; Madame Tussauds about AED 165, combination ticket from AED 180', how: ['Online tickets are cheapest.'], links: [{ label: 'Madame Tussauds', url: 'https://www.madametussauds.com/dubai/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Direct bridge from Sheikh Zayed Road; paid parking.', transport: 'Dubai Tram to JBR, then the footbridge.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Walk over the bridge at sunset for photos of the wheel.']
    },
    {
      id: 'expo-city-dubai', name: 'Expo City Dubai & Terra', nativeName: 'مدينة إكسبو دبي وتيرّا',
      region: 'dubai', city: 'Expo City', categories: ['modern', 'museums'],
      coords: [24.9609, 55.1507], wiki: 'https://en.wikipedia.org/wiki/Expo_City_Dubai',
      tagline: 'The best of the World Expo, kept for good.',
      overview: [
        'The domed Al Wasl Plaza, the upside-down waterfall and several famous pavilions remain from Expo 2020 in a car-free district.',
        'Terra, the Sustainability Pavilion, takes you under a forest and into the ocean to look at how we use the planet.'
      ],
      history: [
        'World fairs have been held since 1851, but never before in the Middle East. Dubai won the vote in November 2013. A large city with pavilions was then built on empty desert in the south. The pandemic came shortly before the opening, and the fair was moved by one year, for the first time ever. It kept its name, Expo 2020.',
        'Expo 2020 Dubai was held from 1 October 2021 to 31 March 2022, and more than 24 million visits were counted.',
        'The heart of the site is Al Wasl Plaza, called by an old name of Dubai that means connection. Its great steel dome can be used as a screen on all sides at night.',
        'In June 2022 Sheikh Mohammed bin Rashid announced that the site would become a new city. About 80 percent of what had been built was kept. It reopened as Expo City on 1 October 2022, exactly one year after the Expo had begun.',
        'It hosted the COP28 climate conference in 2023.'
      ],
      religious: null,
      highlights: ['Al Wasl dome and projections', 'Surreal water feature', 'Terra pavilion'],
      hours: { summary: 'Grounds open daily; Terra daily 10:00 – 18:00, last entry 17:30', details: [], note: '' },
      tickets: { required: 'partial', price: 'Grounds free; Terra AED 100 adults, AED 80 children', how: ['Buy online or at the pavilion.'], links: [{ label: 'Official site', url: 'https://www.expocitydubai.com/en/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Off the E311, about 40 minutes from Downtown.', transport: 'Dubai Metro Red Line: Expo City Dubai station (end of the line).' },
      bestTime: 'November – March', duration: '3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Check the events page: Al Wasl Plaza often has winter markets and shows.']
    },
    {
      id: 'dubai-opera', name: 'Dubai Opera', nativeName: 'دبي أوبرا',
      region: 'dubai', city: 'Downtown Dubai', categories: ['modern', 'entertainment'],
      coords: [25.1957, 55.2719], wiki: 'https://en.wikipedia.org/wiki/Dubai_Opera',
      tagline: 'A glass dhow for opera, ballet and jazz.',
      overview: [
        'The 2,000-seat hall is shaped like a traditional dhow and can change from theatre to concert hall to flat banquet floor.',
        'The season runs from ballet and opera to comedy and Arabic music, and backstage tours are offered.'
      ],
      history: [
        'Sheikh Mohammed bin Rashid announced the plan in March 2012. The architects of Atkins, led by Janus Rostock, gave the building the shape of a dhow, the old trading ship of the Gulf.',
        'The wooden dhow was chosen because the Creek and its boats made Dubai. The building has a bow and a stern like a ship, with high glass sides that look towards the Burj Khalifa. For a long time large concerts had been held in hotels, and this was the first house in the city built for opera, ballet and theatre.',
        'It opened on 31 August 2016 with a performance by Plácido Domingo. The first season also brought Bizet\'s opera The Pearl Fishers. The hall has about 2,000 seats, and it can be changed into a flat floor for other events.'
      ],
      religious: null,
      highlights: ['Dhow-shaped architecture', 'Rooftop view of the fountain'],
      hours: { summary: 'On show days; box office daily 11:00 – 20:00', details: [], note: '' },
      tickets: { required: true, price: 'Shows from about AED 185', how: ['Book on the official site only; it warns of fake sellers.'], links: [{ label: 'Official site', url: 'https://www.dubaiopera.com/en-US/home' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Opera District, Downtown Dubai.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Smart casual or formal; no shorts or sandals.',
      tips: ['Latecomers may have to wait outside until a break.']
    },
    {
      id: 'mohammed-bin-rashid-library', name: 'Mohammed Bin Rashid Library', nativeName: 'مكتبة محمد بن راشد',
      region: 'dubai', city: 'Al Jaddaf', categories: ['museums', 'modern'],
      coords: [25.2209, 55.3438], wiki: 'https://en.wikipedia.org/wiki/Mohammed_Bin_Rashid_Library',
      tagline: 'A giant open book on the bank of the Creek.',
      overview: [
        'Shaped like the wooden stand that holds a Qur\'an, the seven-storey library holds more than a million printed and digital books and nine themed collections.',
        'The Treasures exhibition shows rare Qur\'ans, atlases and manuscripts.'
      ],
      history: [
        'Sheikh Mohammed bin Rashid announced the library in February 2016, which was the "Year of Reading" in the UAE. The building has seven floors and the shape of an open book on a book stand.',
        'It cost one billion dirhams and opened to the public on 16 June 2022. There are nine smaller libraries inside, each for a different subject.'
      ],
      religious: null,
      highlights: ['Treasures of the Library', 'Creek-side café and views'],
      hours: { summary: 'Monday – Saturday 9:00 – 21:00, Friday from 14:00; closed Sunday', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['Bring ID; some exhibitions may need a booking.'], links: [{ label: 'Official site', url: 'https://mbrl.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Jaddaf waterfront.', transport: 'Dubai Metro Green Line: Creek station, a few minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Jameel Arts Centre is about 15 minutes away on foot.']
    },
    {
      id: 'sky-views-dubai', name: 'Sky Views Dubai', nativeName: 'سكاي فيوز دبي',
      region: 'dubai', city: 'Downtown Dubai', categories: ['modern', 'entertainment'],
      coords: [25.2015, 55.2707],
      tagline: 'A glass slide down the outside of a skyscraper.',
      overview: [
        'At 219.5 metres, this bridge between two towers has a glass floor, a glass slide from one level to the next and a harness walk around the edge.',
        'It gives the best close-up view of the Burj Khalifa.'
      ],
      history: [
        'It opened in 2021 in the Address Sky View towers.'
      ],
      religious: null,
      highlights: ['Glass slide', 'Edge Walk', 'Head-on view of the Burj Khalifa'],
      hours: { summary: 'Daily 10:00 – 20:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 89 adults, AED 69 children, slide included; Edge Walk AED 499', how: ['Book online.'], links: [{ label: 'Official site', url: 'https://www.skyviewsdubai.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Address Sky View hotel, Downtown.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, connected by walkway.' },
      bestTime: 'An hour before sunset', duration: '1 hour',
      dress: 'Trousers rather than a skirt, because of the glass floor.',
      tips: ['Weight and height limits apply to the slide and the Edge Walk.']
    },
    {
      id: 'alserkal-avenue', name: 'Alserkal Avenue', nativeName: 'السركال أفنيو',
      region: 'dubai', city: 'Al Quoz', categories: ['museums', 'modern'],
      coords: [25.1419, 55.2256], wiki: 'https://en.wikipedia.org/wiki/Alserkal_Avenue',
      tagline: 'Warehouses full of art, coffee and independent film.',
      overview: [
        'A group of industrial warehouses in Al Quoz has become the heart of the city\'s art scene, with contemporary galleries, studios, a chocolate maker, cafés and Cinema Akil, an independent cinema.',
        'Wandering is free, and there is usually something new to see.'
      ],
      history: [
        'The Alserkal family owned warehouses and a marble factory in the industrial area of Al Quoz. In 2007 Abdelmonem Alserkal decided to give some of the buildings to art galleries.',
        'Ayyam Gallery was the first to open, in 2008. By September 2012 there were 20 art spaces, and in 2015 the district was doubled. Today there are more than 70 galleries, organisations and small businesses.'
      ],
      religious: null,
      highlights: ['Contemporary galleries', 'Cinema Akil', 'Weekend farmers\' market'],
      hours: { summary: 'Most venues about 10:00 – 19:00; many galleries close on Sunday or Monday', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://alserkal.online/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Street 8, Al Quoz 1.', transport: 'Dubai Metro Red Line: Onpassive station, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Quoz Arts Fest, usually in January, is the best time to come.']
    },
    {
      id: 'jameel-arts-centre', name: 'Jameel Arts Centre', nativeName: 'مركز جميل للفنون',
      region: 'dubai', city: 'Al Jaddaf', categories: ['museums'],
      coords: [25.229, 55.3406], 
      tagline: 'Free contemporary art between desert gardens and the Creek.',
      overview: [
        'White cube galleries and seven small desert gardens hold changing exhibitions by artists from the Middle East, Asia and Africa.',
        'There is a good library, a shop and a respected restaurant on the waterfront.'
      ],
      history: [
        'It was opened on 11 November 2018 by the independent organisation Art Jameel. The Art Newspaper called it the first art space of its kind in Dubai that was not set up by the government.',
        'Serie Architects had won the design competition in 2014. They were inspired by old Arab houses with their courtyards, so each of the ten galleries has a small desert garden beside it. More than 13,000 visitors came in the first days.'
      ],
      religious: null,
      highlights: ['Changing exhibitions', 'Desert plant gardens', 'Creek-side sculpture park'],
      hours: { summary: 'Wednesday – Monday from 10:00, Friday from 12:00; closed Tuesday', details: [], note: 'Closing time is given as 18:00 on one official page and 20:00 on another.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://jameelartscentre.org/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jaddaf Waterfront.', transport: 'Dubai Metro Green Line: Al Jadaf station, 12 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Casual and comfortable.',
      tips: ['Check in at the welcome desk; entry is free.']
    },
    {
      id: 'dubai-design-district', name: 'Dubai Design District (d3)', nativeName: 'حي دبي للتصميم',
      region: 'dubai', city: 'Business Bay', categories: ['modern', 'shopping'],
      coords: [25.1883, 55.2975], wiki: 'https://en.wikipedia.org/wiki/Dubai_Design_District',
      tagline: 'Where the city\'s designers work and show.',
      overview: [
        'Studios, concept stores, showrooms and cafés fill a modern campus with changing public art and murals.',
        'It is quiet on ordinary days and packed during Dubai Design Week in November.'
      ],
      history: [
        'The district was launched in 2013 to bring design, fashion and art companies together in one place. Its first 11 buildings opened in 2015 with a festival called Meet d3.',
        'In the same year the city held its first Dubai Design Week.'
      ],
      religious: null,
      highlights: ['Regional fashion and furniture labels', 'Street art and installations'],
      hours: { summary: 'Always open; shops mostly 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://dubaidesigndistrict.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Off the Al Khail Road, near Business Bay.', transport: 'Bus D03, or taxi from the Burj Khalifa/Dubai Mall metro station.' },
      bestTime: 'November, for Design Week', duration: '1–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Come on a weekday, when the showrooms are open.']
    },
    {
      id: 'city-walk-green-planet', name: 'City Walk & The Green Planet', nativeName: 'سيتي ووك وذا غرين بلانيت',
      region: 'dubai', city: 'Al Wasl', categories: ['shopping', 'entertainment'],
      coords: [25.2065, 55.2606], wiki: 'https://en.wikipedia.org/wiki/City_Walk,_Dubai',
      tagline: 'Open-air streets, murals and a rainforest in a box.',
      overview: [
        'City Walk is an outdoor shopping district with wide pavements, street art and family restaurants.',
        'Inside The Green Planet, a four-storey indoor rainforest grows around a giant man-made tree, with sloths, birds, monkeys and more than 3,000 plants and animals.'
      ],
      history: [
        'City Walk was built by the developer Meraas and opened in stages from 2013. The second part was opened in 2016, after a tour by Sheikh Mohammed bin Rashid.',
        'The Green Planet followed in 2016. It is a bio-dome that recreates a tropical forest with its plants and animals. The Coca-Cola Arena opened in June 2019.'
      ],
      religious: null,
      highlights: ['Indoor rainforest with sloths', 'Wall murals', 'Coca-Cola Arena concerts next door'],
      hours: { summary: 'City Walk daily, about 10:00 – 22:00; The Green Planet 10:00 – 18:00', details: [], note: '' },
      tickets: { required: 'partial', price: 'City Walk free; The Green Planet about AED 175 adults, AED 150 children', how: ['Buy dated tickets online.'], links: [{ label: 'The Green Planet', url: 'https://www.thegreenplanetdubai.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Safa Street, Al Wasl.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['It is warm and humid inside the dome, so dress lightly.']
    },
    {
      id: 'j1-beach-la-mer', name: 'J1 Beach & La Mer', nativeName: 'جي ون بيتش ولا مير',
      region: 'dubai', city: 'Jumeirah', categories: ['coast', 'modern'],
      coords: [25.2271, 55.2563],
      tagline: 'The former La Mer, reborn as a line of beach clubs.',
      overview: [
        'The southern part of the old La Mer has been rebuilt as J1 Beach, with licensed restaurants and beach clubs on the sand.',
        'It is a stylish and expensive place aimed at adults. Families looking for a simple beach day will be happier at Kite Beach or JBR.'
      ],
      history: [
        'La Mer was built by the developer Meraas and opened in October 2017 as a colourful beach district.',
        'Its south end closed in 2022 for rebuilding. It opened gradually as J1 Beach from October 2024, with 13 restaurants and beach clubs.'
      ],
      religious: null,
      highlights: ['Beachfront restaurants', 'Sunset views'],
      hours: { summary: 'Restaurants mostly from midday until late', details: [], note: '' },
      tickets: { required: 'partial', price: 'Beach clubs charge entry or a minimum spend', how: ['Reserve in advance at weekends.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah 1, off Jumeirah Beach Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Smart beachwear; cover up to and from the car.',
      tips: ['Older guides still describe La Mer\'s murals and playgrounds; most of that has gone.']
    },
    {
      id: 'queen-elizabeth-2-dubai', name: 'Queen Elizabeth 2 (QE2)', nativeName: 'الملكة إليزابيث 2',
      region: 'dubai', city: 'Mina Rashid', categories: ['heritage', 'modern'],
      coords: [25.2623, 55.281], wiki: 'https://en.wikipedia.org/wiki/Queen_Elizabeth_2',
      tagline: 'The great ocean liner, now a floating hotel.',
      overview: [
        'The famous Cunard liner is moored for good at Mina Rashid. A guided tour goes through the bridge, grand lounges and cabins, and there is a small exhibition near the lobby.',
        'You can also stay the night, have afternoon tea or see a show in the ship\'s theatre.'
      ],
      history: [
        'The ship was built at the John Brown yard in Clydebank in Scotland, where the Queen Mary and the first Queen Elizabeth had been built too. People were starting to cross the ocean by plane, so the Cunard company planned a ship that could sail as a liner in summer and as a cruise ship in winter.',
        'Queen Elizabeth II launched and named the ship on 20 September 1967. The first voyage, from Southampton to New York, began on 2 May 1969.',
        'In May 1982 the ship was used in the Falklands War and carried 3,000 soldiers. In all it sailed more than five million miles.',
        'In 1986 and 1987 the old steam engines were taken out and diesel engines were put in. For many years it was one of the fastest passenger ships in the world.',
        'It arrived in Dubai on 26 November 2008 to become a hotel, but the financial crisis delayed the plan for almost ten years. The hotel opened on 18 April 2018.'
      ],
      religious: null,
      highlights: ['Captain\'s bridge', '1960s design', 'Afternoon tea'],
      hours: { summary: 'Tours run daily at set times', details: [], note: '' },
      tickets: { required: true, price: 'Legacy Tour AED 85; tour with afternoon tea AED 215', how: ['Book online a day ahead.'], links: [{ label: 'Official site', url: 'https://www.qe2.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Mina Rashid, Bur Dubai.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5–2 hours',
      dress: 'Smart casual.',
      tips: ['The tour has stairs and is not suitable for wheelchairs.']
    },
    {
      id: 'global-village-dubai', name: 'Global Village', nativeName: 'القرية العالمية',
      region: 'dubai', city: 'Dubailand', categories: ['entertainment', 'shopping'], featured: true,
      coords: [25.0688, 55.3068], wiki: 'https://en.wikipedia.org/wiki/Global_Village_(Dubai)',
      tagline: 'Shop and eat your way around the world in one winter evening.',
      overview: [
        'Every winter dozens of country pavilions open here, selling honey from Yemen, carpets from Iran, crafts from Africa and sweets from Türkiye. Around them are street food stalls, stage shows and a funfair.',
        'It is cheap to enter, loud, colourful and loved by local families.'
      ],
      history: [
        'It began as a row of kiosks on the Creek opposite the municipality. Most reports give the year 1997, some 1996.',
        'Then it was held for five years in Oud Metha next to Wafi, and for three years at Dubai Festival City, because it kept growing. In 2005 it moved to its present site on Sheikh Mohammed bin Zayed Road.',
        'In 2025 it celebrated its 30th season. Season 31 opened on 14 October 2026 and runs until May 2027.'
      ],
      religious: null,
      highlights: ['Country pavilions', 'Street food', 'Fireworks on selected nights', 'Carnival rides'],
      hours: { summary: 'Season only: Sunday – Wednesday 16:00 – midnight; Thursday – Saturday 16:00 – 1:00', details: ['Tuesdays are for families, couples and women, except on public holidays'], note: 'Closed in summer.' },
      tickets: { required: true, price: 'AED 25 (Monday – Thursday) or AED 30 (any day); under 3s and over 65s free', how: ['Buy in the app, online or at the gate; the price is the same.'], links: [{ label: 'Official site', url: 'https://www.globalvillage.ae/en' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Mohammed bin Zayed Road (E311), exit 37. Free and paid parking.', transport: 'RTA buses run from several metro stations in season; check the route on the RTA site.' },
      bestTime: 'Weekday evenings, November – March', duration: '4 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bargain at the stalls; first prices are high.', 'Leave before the closing rush or expect a long queue out of the car park.']
    },
    {
      id: 'dubai-miracle-garden', name: 'Dubai Miracle Garden', nativeName: 'دبي ميراكل جاردن',
      region: 'dubai', city: 'Dubailand', categories: ['entertainment', 'nature'], featured: true,
      coords: [25.0597, 55.2446], wiki: 'https://en.wikipedia.org/wiki/Dubai_Miracle_Garden',
      tagline: 'Millions of flowers shaped into castles, hearts and an A380.',
      overview: [
        'A garden of 72,000 square metres where flowers cover houses, giant animals and a full-size Emirates A380. New designs appear every season.',
        'It opens only in the cooler months.'
      ],
      history: [
        'It opened on Valentine\'s Day 2013. The idea came from the engineer Abdel Naser Rahhal and his company Akar. In the same year the garden got a Guinness record for the largest vertical garden.',
        'In 2016 a model of an Emirates A380 aircraft followed, covered with more than 500,000 flowers and plants. It was recorded as the largest structure made of flowers.',
        'Season 15 started on 8 October 2026 and is due to run until the end of May 2027.'
      ],
      religious: null,
      highlights: ['Emirates A380 covered in flowers', 'Heart tunnel', 'Floating lady'],
      hours: { summary: 'Season only: daily 9:00 – 21:00; last entry 20:30', details: [], note: '' },
      tickets: { required: true, price: 'AED 100 adults, AED 80 children aged 3–12, plus 5% VAT', how: ['Buy online. A combined ticket with the Butterfly Garden saves money.'], links: [{ label: 'Official site', url: 'https://www.dubaimiraclegarden.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Barsha South 3. Parking on site.', transport: 'Metro to Mall of the Emirates, then bus 105 in season, or a 10–15 minute taxi ride.' },
      bestTime: 'December – March, late afternoon', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Come near opening time for photos without crowds.']
    },
    {
      id: 'dubai-butterfly-garden', name: 'Dubai Butterfly Garden', nativeName: 'حديقة الفراشات دبي',
      region: 'dubai', city: 'Dubailand', categories: ['nature', 'entertainment'],
      coords: [25.0621, 55.2463], wiki: 'https://en.wikipedia.org/wiki/Dubai_Butterfly_Garden',
      tagline: 'Thousands of butterflies in cool indoor domes, all year.',
      overview: [
        'Butterflies of dozens of species fly free in a set of climate-controlled domes and often land on visitors.',
        'It is right beside the Miracle Garden and, unlike it, stays open in summer.'
      ],
      history: [
        'It opened in 2015 as the first indoor butterfly garden in the region. It was made by Akar, the same company that had opened the Miracle Garden next door two years before.',
        'It is reported to have about 15,000 butterflies of 26 kinds.'
      ],
      religious: null,
      highlights: ['Walk-through domes', 'Butterfly museum'],
      hours: { summary: 'Daily 9:00 – 18:00; last entry 30 minutes before closing', details: [], note: '' },
      tickets: { required: true, price: 'AED 70 adults, AED 50 children, plus 5% VAT', how: ['Buy online or at the door.'], links: [{ label: 'Official site', url: 'https://www.dubaimiraclegarden.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Barsha South 3, beside the Miracle Garden.', transport: 'Metro to Mall of the Emirates, then taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Bright colours attract the butterflies.',
      tips: ['Do not touch their wings; let them come to you.']
    },
    {
      id: 'dubai-garden-glow', name: 'Dubai Garden Glow', nativeName: 'دبي جاردن جلو',
      region: 'dubai', city: 'Zabeel', categories: ['entertainment'],
      coords: [25.229, 55.2961], 
      tagline: 'Giant lit sculptures and roaring dinosaurs in Zabeel Park.',
      overview: [
        'Glowing animals, flowers and landmarks light up after dark, beside a dinosaur park with moving, roaring models.',
        'In 2026 it is inside Zabeel Park at Gate 3, right next to the Dubai Frame.'
      ],
      history: [
        'It opened in 2015 and was rebuilt with new themes each season.'
      ],
      religious: null,
      highlights: ['Fantasy Park lights', 'Moving dinosaurs'],
      hours: { summary: 'Daily 15:00 – 21:00', details: [], note: '' },
      tickets: { required: true, price: 'About AED 73.50 for both parks', how: ['Buy online or at the gate.'], links: [{ label: 'Official site', url: 'https://dubaigardenglow.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Zabeel Park, Gate 3.', transport: 'Dubai Metro Red Line: Max station.' },
      bestTime: 'After sunset', duration: '1.5–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Do the Dubai Frame at sunset and then walk here.']
    },
    {
      id: 'dubai-safari-park', name: 'Dubai Safari Park', nativeName: 'دبي سفاري بارك',
      region: 'dubai', city: 'Al Warqa', categories: ['nature', 'entertainment'], featured: true,
      coords: [25.1793, 55.4516], wiki: 'https://en.wikipedia.org/wiki/Dubai_Safari_Park',
      tagline: 'More than 3,000 animals and a drive-through safari.',
      overview: [
        'Six zones across 119 hectares recreate African savannah, Asian forest and Arabian desert, with daily talks, a children\'s farm and a guided safari in a closed vehicle.',
        'Lions, elephants, giraffes and hippos live here alongside rare Arabian animals.'
      ],
      history: [
        'The story began in Jumeirah. Otto Bulart, an engineer from Austria, built a small zoo there with the permission of Sheikh Rashid. It opened in May 1967 and was the first zoo on the Arabian Peninsula.',
        'After fifty years it closed on 5 November 2017, and the animals moved to the new park in Al Warqa, which was built on a former rubbish dump.',
        'The new park opened on 12 December 2017. It was closed for improvements later and opened again in October 2020.'
      ],
      religious: null,
      highlights: ['Explorer Safari Tour', 'African Village', 'Arabian desert animals'],
      hours: { summary: 'Season only (since 12 October 2026): daily 9:00 – 18:00; last entry 17:00', details: [], note: 'Closed in the hottest months.' },
      tickets: { required: true, price: 'AED 50; AED 117 with the 35-minute safari tour; under 3s free', how: ['Buy online.'], links: [{ label: 'Official site', url: 'https://dubaisafari.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Warqa 5, off the E311. Parking on site.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Morning, November – March', duration: '4 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Take the safari tour first; the last one leaves in mid-afternoon.']
    },
    {
      id: 'img-worlds-of-adventure', name: 'IMG Worlds of Adventure', nativeName: 'آي إم جي عالم من المغامرات',
      region: 'dubai', city: 'Dubailand', categories: ['entertainment'],
      coords: [25.0814, 55.3181], wiki: 'https://en.wikipedia.org/wiki/IMG_Worlds_of_Adventure',
      tagline: 'Marvel heroes, cartoon stars and dinosaurs under one roof.',
      overview: [
        'One of the biggest indoor theme parks in the world, with zones for Marvel, Cartoon Network and the Lost Valley, where a roller coaster shoots out through the wall into the desert.',
        'It is fully air-conditioned.'
      ],
      history: [
        'The letters IMG stand for the founders, Ilyas and Mustafa Galadari. The park is part of the big Dubailand plan, which came to a stop in the property crisis of 2008.',
        'It opened at the end of August 2016. With about 1.5 million square feet under one roof it was then called the largest indoor theme park in the world.'
      ],
      religious: null,
      highlights: ['Velociraptor coaster', 'Marvel zone', 'Dinosaur boat ride'],
      hours: { summary: 'Sunday – Thursday 12:00 – 22:00; Friday – Saturday 12:00 – 23:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 365', how: ['Buy online; look for resident and family offers.'], links: [{ label: 'Official site', url: 'https://imgworlds.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Mohammed bin Zayed Road (E311), next to Global Village. Free parking.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '5–6 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Ride limits depend on height, not age.', 'Weekdays have short queues.']
    },
    {
      id: 'motiongate-dubai', name: 'Motiongate Dubai', nativeName: 'موشنجيت دبي',
      region: 'dubai', city: 'Dubai Parks and Resorts', categories: ['entertainment'],
      coords: [24.9217, 55.0029], wiki: 'https://en.wikipedia.org/wiki/Motiongate_Dubai',
      tagline: 'Step into the films: 27 rides from Hollywood studios.',
      overview: [
        'Rides and shows based on films by DreamWorks, Lionsgate and Columbia Pictures, plus a gentle Smurfs Village for small children.',
        'The DreamWorks area is indoors; the big coasters are outside.'
      ],
      history: [
        'The park belongs to Dubai Parks and Resorts, which brought several parks together at one place. Motiongate opened on 16 December 2016 as the last of the first parks, and two days later the whole resort was officially opened. Its theme is the films of Hollywood.',
        'In March 2026 the resort closed for more than six months. It welcomed visitors again on 7 October 2026.'
      ],
      religious: null,
      highlights: ['John Wick: Open Contract coaster', 'DreamWorks indoor zone', 'Smurfs Village'],
      hours: { summary: 'December 2026: Sunday – Thursday 11:00 – 20:00; Friday – Saturday 11:00 – 21:00', details: [], note: 'Check the park calendar for your date.' },
      tickets: { required: true, price: 'Price depends on date', how: ['Buy online through the park site.'], links: [{ label: 'Official site', url: 'https://www.dubaiparksandresorts.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Dubai Parks and Resorts, Sheikh Zayed Road (E11), about 35 minutes south of Dubai Marina. Free parking.', transport: 'Bus DPR1 from Ibn Battuta metro station, or taxi.' },
      bestTime: 'November – March', duration: '5 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Combine two parks on one ticket if you start early.']
    },
    {
      id: 'legoland-dubai', name: 'Legoland Dubai & Water Park', nativeName: 'ليجولاند دبي',
      region: 'dubai', city: 'Dubai Parks and Resorts', categories: ['entertainment'],
      coords: [24.9188, 55.0122], wiki: 'https://en.wikipedia.org/wiki/Legoland_Dubai',
      tagline: 'Sixty million bricks, made for children aged two to twelve.',
      overview: [
        'Gentle coasters, building tables and Miniland, a shaded model of Middle Eastern landmarks made of Lego, including the Burj Khalifa.',
        'The water park next door lets children build their own raft. There is also a Legoland hotel.'
      ],
      history: [
        'Legoland Dubai opened on 31 October 2016 as the first Legoland in the Middle East. It was also the first part of Dubai Parks and Resorts to open, together with the Riverland area. The water park followed.',
        'The parks were closed from March 2026 and reopened on 7 October 2026.'
      ],
      religious: null,
      highlights: ['Miniland', 'Driving school', 'Build-a-raft river'],
      hours: { summary: 'Theme park about 11:00 – 20:00; water park 10:00 – 17:30', details: [], note: 'Check the calendar for your date.' },
      tickets: { required: true, price: 'AED 295 online for one park (AED 330 at the gate); AED 355 for both', how: ['Book at least a day ahead for the online price. Under 3s free.'], links: [{ label: 'Official site', url: 'https://www.legoland.com/dubai/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Dubai Parks and Resorts, Sheikh Zayed Road (E11), about 35 minutes south of Dubai Marina. Free parking.', transport: 'Bus DPR1 from Ibn Battuta metro station, or taxi.' },
      bestTime: 'November – March', duration: '5–6 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Bring swimwear and a change of clothes for the splash areas.']
    },
    {
      id: 'real-madrid-world', name: 'Real Madrid World', nativeName: 'ريال مدريد وورلد',
      region: 'dubai', city: 'Dubai Parks and Resorts', categories: ['entertainment'],
      coords: [24.9221, 55.0101], wiki: 'https://en.wikipedia.org/wiki/Real_Madrid_World',
      tagline: 'The first theme park built around a football club.',
      overview: [
        'Coasters, skill games, a museum of trophies and shows celebrate the Spanish club.',
        'It suits football fans and families; the rides are fewer than at Motiongate next door.'
      ],
      history: [
        'At this place Bollywood Parks Dubai opened on 17 November 2016, a park about Indian cinema. It closed for good in 2023.',
        'In November 2023 a new park with the Spanish football club Real Madrid was announced. It opened in April 2024.',
        'Like its neighbours it was closed from March 2026 and reopened on 7 October 2026.'
      ],
      religious: null,
      highlights: ['Hala Madrid wooden coaster', 'Football skill zones', 'Club museum'],
      hours: { summary: 'December 2026: Sunday – Thursday 12:00 – 21:00; Friday – Saturday 12:00 – 22:00', details: [], note: '' },
      tickets: { required: true, price: 'From about AED 295 (indicative)', how: ['Buy online through Dubai Parks and Resorts.'], links: [{ label: 'Official site', url: 'https://www.dubaiparksandresorts.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Dubai Parks and Resorts, Sheikh Zayed Road (E11), about 35 minutes south of Dubai Marina. Free parking.', transport: 'Bus DPR1 from Ibn Battuta metro station, or taxi.' },
      bestTime: 'November – March', duration: '3–4 hours',
      dress: 'Comfortable clothes and closed shoes. Loose items must be stored on the big rides.',
      tips: ['Older guides and maps still show Bollywood Parks here.']
    },
    {
      id: 'wild-wadi-waterpark', name: 'Wild Wadi Waterpark', nativeName: 'حديقة وايلد وادي المائية',
      region: 'dubai', city: 'Umm Suqeim', categories: ['entertainment'],
      coords: [25.1396, 55.1894], wiki: 'https://en.wikipedia.org/wiki/Wild_Wadi_Water_Park',
      tagline: 'Classic slides with a view of the Burj Al Arab.',
      overview: [
        'About 30 rides follow the story of Juha, a character from Arabian folk tales. The Jumeirah Sceirah drop slide reaches 80 km/h.',
        'It is smaller than Aquaventure, which means less walking and often shorter queues.'
      ],
      history: [
        'It opened in 1999 beside the Jumeirah Beach Hotel and was the city\'s first big water park. Most sources name August as the month.',
        'The park tells the story of Juha, the well-known figure of Arabic folk tales, and his friend Sinbad the Sailor, who are shipwrecked together.'
      ],
      religious: null,
      highlights: ['Jumeirah Sceirah', 'Wave pool', 'Lazy river'],
      hours: { summary: 'Daily 10:00 – 18:00; Saturday until 22:00', details: [], note: '' },
      tickets: { required: true, price: 'From AED 199', how: ['Buy online.'], links: [{ label: 'Official site', url: 'https://www.wildwadi.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Street, opposite the Burj Al Arab.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: '4–5 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Some works were reported in this resort area in 2026; check that all rides are open.']
    },
    {
      id: 'dubai-aquarium-underwater-zoo', name: 'Dubai Aquarium & Underwater Zoo', nativeName: 'دبي أكواريوم وحديقة الحيوانات المائية',
      region: 'dubai', city: 'Downtown Dubai', categories: ['entertainment', 'nature'],
      coords: [25.1977, 55.2788], wiki: 'https://en.wikipedia.org/wiki/Dubai_Aquarium_and_Underwater_Zoo',
      tagline: 'Sharks and rays behind one of the world\'s biggest windows.',
      overview: [
        'A 10-million-litre tank in the middle of The Dubai Mall holds hundreds of sharks and rays. A ticket takes you through the tunnel and up to the zoo with penguins and a giant crocodile.',
        'You can see the main window from the mall for free.'
      ],
      history: [
        'It opened with the mall in November 2008. The main tank holds 10 million litres of water, and a tunnel leads through it.',
        'Its huge window was entered in the Guinness book as the largest acrylic panel in the world.'
      ],
      religious: null,
      highlights: ['48-metre tunnel', 'Penguin Cove', 'Shark dives and glass-bottom boat'],
      hours: { summary: 'Daily, about 10:00 or 11:00 – 21:00; last entry 20:15', details: [], note: '' },
      tickets: { required: 'partial', price: 'Window free; tickets from AED 199', how: ['Buy online.'], links: [{ label: 'Official site', url: 'https://www.thedubaiaquarium.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Ground floor, The Dubai Mall.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['If you have little time, the free view is still impressive.']
    },
    {
      id: 'ski-dubai', name: 'Ski Dubai', nativeName: 'سكي دبي',
      region: 'dubai', city: 'Al Barsha', categories: ['entertainment'], featured: true,
      coords: [25.1174, 55.1981], wiki: 'https://en.wikipedia.org/wiki/Ski_Dubai',
      tagline: 'Real snow, five slopes and penguins — inside a mall.',
      overview: [
        'Five runs, the longest 400 metres, are covered in real snow kept a few degrees below freezing. Beginners can take lessons.',
        'The Snow Park has sledging, a chairlift ride and a daily penguin march.'
      ],
      history: [
        'Ski Dubai opened at the end of 2005 as the first indoor ski slope in the Middle East. Some sources name November, others December.',
        'It was a project of the businessman Majid Al Futtaim, who was later called the man who brought skiing to Dubai. The snow area covers 22,500 square metres, and penguins live there too.'
      ],
      religious: null,
      highlights: ['Ski slopes and lessons', 'Penguin encounters', 'Snow Park for children'],
      hours: { summary: 'From 10:00 on weekdays and 9:00 at weekends until late evening', details: [], note: '' },
      tickets: { required: true, price: 'Two-hour slope pass AED 240; Snow Park from AED 249', how: ['Prices include warm clothing and equipment.'], links: [{ label: 'Official site', url: 'https://www.skidxb.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Inside Mall of the Emirates.', transport: 'Dubai Metro Red Line: Mall of the Emirates station, connected by walkway.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Warm jackets and trousers are provided; bring gloves, socks and a hat.',
      tips: ['Diners in the mall restaurants can watch the skiers for free.']
    },
    {
      id: 'dubai-ice-rink', name: 'Dubai Ice Rink', nativeName: 'حلبة دبي للتزلج',
      region: 'dubai', city: 'Downtown Dubai', categories: ['entertainment'],
      coords: [25.1964, 55.2798], 
      tagline: 'Olympic-size ice in the middle of the mall.',
      overview: [
        'Public sessions of 90 minutes run all day on the ground floor of The Dubai Mall, with skating aids for children and lessons for beginners.'
      ],
      history: [
        'It opened with the mall in 2008 and is also used for shows and ice hockey.'
      ],
      religious: null,
      highlights: ['Skate hire included', 'Penguin skating aids for children'],
      hours: { summary: 'Daily sessions from 10:00 to 23:45', details: [], note: '' },
      tickets: { required: true, price: 'About AED 130 by day, AED 150 in the evening', how: ['Buy online or at the rink.'], links: [{ label: 'Official site', url: 'https://www.dubaiicerink.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Ground floor, The Dubai Mall.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5–2 hours',
      dress: 'Long trousers and long socks; bring a jacket.',
      tips: ['Children under 100 cm cannot skate.']
    },
    {
      id: 'deep-dive-dubai', name: 'Deep Dive Dubai', nativeName: 'ديب دايف دبي',
      region: 'dubai', city: 'Nad Al Sheba', categories: ['entertainment'],
      coords: [25.1278, 55.2951], wiki: 'https://en.wikipedia.org/wiki/Deep_Dive_Dubai',
      tagline: 'Swim through a sunken city in a 60-metre-deep pool.',
      overview: [
        'The world\'s deepest swimming pool for diving hides an abandoned city on its floor, with flats, a library and a garage to explore under water.',
        'You do not have to be a diver: snorkelling and a guided walk on a shallow ledge are open to beginners.'
      ],
      history: [
        'It opened in July 2021. Days before, on 27 June, Guinness had named it the deepest pool for diving in the world, at just over 60 metres. The deepest one before it was in Poland, with 45 metres.',
        'The building looks like an oyster, in memory of the pearl divers of the Emirates. It holds 14 million litres of fresh water, about as much as six Olympic pools, and a "sunken city" to explore.'
      ],
      religious: null,
      highlights: ['Sunken city', 'Beginner dives with an instructor', 'Viewing windows in the café'],
      hours: { summary: 'By booking', details: [], note: '' },
      tickets: { required: true, price: 'Snorkelling AED 400; beginner scuba from about AED 1,800', how: ['Book online in advance.'], links: [{ label: 'Official site', url: 'https://www.deepdivedubai.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Nad Al Sheba 1, near Meydan.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Do not fly within the time your instructor advises after a scuba dive.']
    },
    {
      id: 'aya-universe-wafi', name: 'AYA Universe', nativeName: 'آيا يونيفرس',
      region: 'dubai', city: 'Umm Hurair', categories: ['entertainment', 'museums'],
      coords: [25.2296, 55.3183],
      tagline: 'Twelve glowing rooms at the edge of an invented galaxy.',
      overview: [
        'Mirrors, light, sound and touch-sensitive floors turn a series of rooms into rivers of stars, floating orbs and glowing gardens.',
        'It is popular for photographs and a good way to spend a hot afternoon.'
      ],
      history: [
        'It opened in late 2022 in Wafi City.'
      ],
      religious: null,
      highlights: ['The River', 'Harmonia', 'Flora garden'],
      hours: { summary: 'Sunday – Thursday 10:00 – 22:00; Friday – Saturday until midnight; last entry an hour before closing', details: [], note: '' },
      tickets: { required: true, price: 'AED 135; under 3s free', how: ['Buy online or at the door.'], links: [{ label: 'Official site', url: 'https://www.aya-universe.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Level 1, Wafi City mall.', transport: 'Dubai Metro Green Line: Dubai Healthcare City station, 6 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Trousers are best because of the mirrored floors.',
      tips: ['Flashing lights may affect people with epilepsy.']
    },
    {
      id: 'arte-museum-dubai', name: 'ARTE Museum Dubai', nativeName: 'آرتي ميوزيم دبي',
      region: 'dubai', city: 'Downtown Dubai', categories: ['museums', 'entertainment'],
      coords: [25.1975, 55.2792],
      tagline: 'Waves, flowers and waterfalls made of light.',
      overview: [
        'This Korean digital art museum fills dark halls with moving images of nature, scent and music on the theme "Eternal Nature".',
        'A tea bar projects flowers into your cup.'
      ],
      history: [
        'The idea comes from South Korea, where the company d\'strict opened the original museum on Jeju Island. The Dubai branch opened in The Dubai Mall on 19 February 2024 as the first in the Middle East.',
        'Two of the works were made especially for Dubai. In October 2024 eight new ones were added, among them a garden about life in the UAE.'
      ],
      religious: null,
      highlights: ['Giant wave room', 'Live drawing wall for children'],
      hours: { summary: 'Daily 10:00 – midnight; last entry 23:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 149 adults, AED 79 children; often discounted', how: ['Check online offers first.'], links: [{ label: 'Official site', url: 'https://dubai.artemuseum.com/tickets' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Level 2, The Dubai Mall.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Casual and comfortable.',
      tips: ['Late evenings are quietest.']
    },
    {
      id: 'kite-beach', name: 'Kite Beach', nativeName: 'كايت بيتش',
      region: 'dubai', city: 'Umm Suqeim', categories: ['coast'], featured: true,
      coords: [25.163, 55.2067], 
      tagline: 'Free sand, food trucks and the Burj Al Arab on the horizon.',
      overview: [
        'More than two kilometres of clean public beach with a running track, volleyball nets, a skate park and well-loved burger and coffee stands.',
        'Kitesurfers gather at the northern end when the wind is up.'
      ],
      history: [
        'Kitesurfers gave the beach its name. In the early 2010s they came for the good wind, and paths and cafés followed.',
        'A plan for 500 million dirhams to renew 3.1 kilometres of the shore was approved by Sheikh Hamdan bin Mohammed. Work was due to begin in early 2026, so parts may be closed.'
      ],
      religious: null,
      highlights: ['Running track', 'Water sports', 'Sunset over the sea'],
      hours: { summary: 'Always open; services in daytime and evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Umm Suqeim 1, off Jumeirah Street. Parking fills up at weekends.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: '2–4 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Swim between the flags.', 'Nearby Sunset Beach has lights for night swimming.']
    },
    {
      id: 'al-mamzar-beach-park', name: 'Al Mamzar Beach Park', nativeName: 'حديقة شاطئ الممزر',
      region: 'dubai', city: 'Al Mamzar', categories: ['coast', 'nature'],
      coords: [25.3227, 55.3474], 
      tagline: 'Five quiet beaches and shady lawns near Sharjah.',
      overview: [
        'A peninsula park of 106 hectares with five beaches, three pools, palm trees, barbecue areas and chalets to hire by the day.',
        'It is cheaper and calmer than the beaches further south.'
      ],
      history: [
        'The municipality opened the park in 1994 between the open sea and the Mamzar lagoon. It covers about 99 hectares.',
        'The public beaches beside it are being rebuilt for 500 million dirhams. The first part, Khor Al Mamzar Beach, opened on 5 May 2026 with a floating walkway and night swimming.'
      ],
      religious: null,
      highlights: ['Sheltered swimming', 'Picnic lawns', 'Women-only days'],
      hours: { summary: 'Monday – Thursday 6:00 – 22:00; Friday – Sunday until 23:00', details: ['Monday and Wednesday are for women and children only'], note: '' },
      tickets: { required: true, price: 'AED 5 per person or AED 30 per car', how: ['Pay at the gate.'], links: [{ label: 'Dubai Municipality parks', url: 'https://dubaipublicparks.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Mamzar, on the border with Sharjah.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Men should avoid Mondays and Wednesdays.']
    },
    {
      id: 'zabeel-park', name: 'Zabeel Park', nativeName: 'حديقة زعبيل',
      region: 'dubai', city: 'Zabeel', categories: ['nature'],
      coords: [25.2353, 55.2979], wiki: 'https://en.wikipedia.org/wiki/Zabeel_Park',
      tagline: 'Forty-seven green hectares between the towers.',
      overview: [
        'A large lawn and lake park with jogging tracks, a skate park, barbecue areas and skyline views. The Dubai Frame and Garden Glow are inside its fence.'
      ],
      history: [
        'Sheikh Hamdan bin Rashid opened the park at the end of December 2005, on land from the old Zabeel palace area. It was called the first park in the Gulf with technology as its theme.',
        'Many of the city\'s large celebrations have been held here, and since 2018 the Dubai Frame has stood in the park. In 2025 it turned 20.'
      ],
      religious: null,
      highlights: ['Boating lake', 'Skyline views', 'Weekend markets in winter'],
      hours: { summary: 'Monday – Thursday 8:00 – 22:00; Friday – Sunday until 23:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 5; under 2s free', how: ['Pay at the gate.'], links: [{ label: 'Dubai Municipality parks', url: 'https://dubaipublicparks.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Between Al Karama and Sheikh Zayed Road.', transport: 'Dubai Metro Red Line: Max station, 10 minutes on foot.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bring a picnic; barbecues are allowed only in marked areas.']
    },
    {
      id: 'dubai-creek-park', name: 'Creek Park & Dubai Dolphinarium', nativeName: 'حديقة الخور',
      region: 'dubai', city: 'Umm Hurair', categories: ['nature', 'entertainment'],
      coords: [25.2409, 55.3259], 
      tagline: 'A long green riverbank for picnics and pedal bikes.',
      overview: [
        'The park follows the Creek for more than two kilometres with gardens, playgrounds and bike hire.',
        'Children\'s City, a hands-on science museum, and the Dubai Dolphinarium are inside and have their own tickets.'
      ],
      history: [
        'It opened in 1994 and was one of the first big parks in the city.'
      ],
      religious: null,
      highlights: ['Creek views', 'Children\'s City', 'Botanical garden'],
      hours: { summary: 'Monday – Thursday 8:00 – 22:00; Friday – Sunday until 23:00', details: ['Dolphinarium closed Tuesday'], note: '' },
      tickets: { required: true, price: 'AED 5; Children\'s City AED 15 adults, AED 10 children', how: ['Pay at the gates. Free parking.'], links: [{ label: 'Dubai Municipality parks', url: 'https://dubaipublicparks.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Umm Hurair 2, between Garhoud and Maktoum bridges.', transport: 'Dubai Metro Green Line: Dubai Healthcare City station, 10 minutes on foot.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Some galleries in Children\'s City are being renewed.']
    },
    {
      id: 'mushrif-park', name: 'Mushrif National Park', nativeName: 'حديقة مشرف الوطنية',
      region: 'dubai', city: 'Mushrif', categories: ['nature'],
      coords: [25.216, 55.4607], wiki: 'https://en.wikipedia.org/wiki/Mushrif_Park',
      tagline: 'Dubai\'s biggest forest, with trails and zip lines.',
      overview: [
        'Ghaf trees shade a 749-hectare natural park with a 9.7-km hiking trail, mountain-bike tracks, pools and horse riding.',
        'Aventura, a treetop zip-line park, is a favourite with older children.'
      ],
      history: [
        'It is one of the oldest parks in the city. Some sources say it was set up in 1974, others name 1980. The National writes that it was made as an "international village".',
        'The park protects a natural forest of ghaf, the national tree of the UAE. It covers more than 5 square kilometres.'
      ],
      religious: null,
      highlights: ['Hiking and mountain-bike trails', 'Aventura zip lines', 'Wild gazelles and birds'],
      hours: { summary: 'Monday – Thursday 6:00 – 22:00; Friday – Sunday until 23:00', details: [], note: '' },
      tickets: { required: true, price: 'AED 3 per person or AED 10 per car; activities extra', how: ['Pay at the gate.'], links: [{ label: 'Dubai Municipality parks', url: 'https://dubaipublicparks.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Airport Road (D89), beyond Mirdif.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'November – March', duration: '2–4 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Start trails early; there is shade but it is still warm.']
    },
    {
      id: 'quranic-park-dubai', name: 'Quranic Park', nativeName: 'الحديقة القرآنية',
      region: 'dubai', city: 'Al Khawaneej', categories: ['religious', 'nature'],
      coords: [25.2396, 55.4729], 
      tagline: 'Gardens grown from the plants named in the Qur\'an.',
      overview: [
        'Twelve orchards and a glass house grow plants mentioned in the Qur\'an and the Sunnah, such as fig, olive, pomegranate and date.',
        'The Cave of Miracles tells stories of the prophets with light and sound, and a lake in the middle recalls the parting of the sea.'
      ],
      history: [
        'Dubai Municipality opened the park on 29 March 2019 to present the Islamic view of plants and healing to visitors of all backgrounds. It covers about 60 hectares and cost 200 million dirhams.',
        'In it grow plants that are named in the Holy Quran. A lake recalls the story of the Prophet Moses, for whom the sea was parted. About 100,000 people came in the first week.'
      ],
      religious: ['The displays explain verses that mention plants, fruit and the miracles of the prophets. People of all faiths are welcome.'],
      highlights: ['Glass House', 'Cave of Miracles', 'Lake and evening lights'],
      hours: { summary: 'October – March daily 9:00 – 21:00', details: [], note: '' },
      tickets: { required: 'partial', price: 'Park free; Cave and Glass House AED 5 each', how: ['Pay by card or nol card.'], links: [{ label: 'Dubai Municipality parks', url: 'https://dubaipublicparks.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Khawaneej 1.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Come near sunset and stay for the lights.']
    },
    {
      id: 'ras-al-khor-wildlife-sanctuary', name: 'Ras Al Khor Wildlife Sanctuary', nativeName: 'محمية رأس الخور للحياة الفطرية',
      region: 'dubai', city: 'Ras Al Khor', categories: ['nature'],
      coords: [25.1929, 55.3258], wiki: 'https://en.wikipedia.org/wiki/Ras_Al_Khor',
      status: 'check',
      notice: 'Dubai Municipality announced a temporary closure in July 2025 for a two-phase development, with the first phase due by the end of 2026. Its pages still show visiting hours, so call +971 4 221 5555 before you go.',
      tagline: 'Pink flamingos with the Burj Khalifa behind them.',
      overview: [
        'Where the Creek ends, salt flats, lagoons and mangroves shelter thousands of birds in the middle of the city. Flamingos are the stars of the winter months.',
        'Visitors watch from small wooden hides with telescopes.'
      ],
      history: [
        'The end of the Creek, with its shallow water and mangroves, is an old resting place for birds on their long journeys. It has been protected since 1985, and a decree of 1999 made it a wildlife sanctuary.',
        'On 29 August 2007 it became the first Ramsar wetland site in the UAE. The flamingos grew in number: in the 1990s there were only 60 to 70 in summer, and in November 2010 about 2,700 were counted.'
      ],
      religious: null,
      highlights: ['Greater flamingos', 'Bird hides'],
      hours: { summary: 'If open: October – March 7:30 – 17:30; April – September 6:00 – 18:00', details: [], note: 'Only about 15 people may be in a hide at once.' },
      tickets: { required: false, price: 'No fee published', how: ['Groups need a permit.'], links: [{ label: 'Dubai Municipality', url: 'https://www.dm.gov.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Ras Al Khor Road, near the E44.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Early morning at low tide, November – March', duration: '45 minutes',
      dress: 'Casual and comfortable.',
      tips: ['Bring binoculars and keep quiet in the hide.']
    },
    {
      id: 'al-qudra-lakes', name: 'Al Qudra Lakes & Love Lake', nativeName: 'بحيرات القدرة وبحيرة الحب',
      region: 'dubai', city: 'Al Qudra', categories: ['nature'], featured: true,
      coords: [24.8348, 55.376], wiki: 'https://en.wikipedia.org/wiki/Al_Qudra_Lakes',
      tagline: 'Desert lakes, sunrise birds and an 86-km cycle track.',
      overview: [
        'Man-made lakes among low dunes draw flamingos, ducks and eagles, and families come to picnic and camp.',
        'Love Lake, a few minutes away, is shaped like two joined hearts. Cyclists use the smooth track that loops through the desert.'
      ],
      history: [
        'The lakes were dug in the desert reserve of Saih Al Salam in the 2010s and soon attracted more than a hundred species of birds. Love Lake, Crescent Moon Lake and Flamingo Lake are in the area too.',
        'Many visitors came, and some left their rubbish behind. Birds and fish died. After public concern the area became part of the new Al Marmoom reserve in January 2018.'
      ],
      religious: null,
      highlights: ['Sunrise and sunset over the water', 'Al Qudra cycle track', 'Love Lake'],
      hours: { summary: 'Always open', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'About 45 minutes from Downtown by Al Qudra Road (D63).', transport: 'Car or taxi; arrange the return, because taxis are rare out there.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Light barbecues in a container, not on the sand, and take your rubbish away.', 'Ordinary cars can use the packed sand tracks; stay off soft sand.']
    },
    {
      id: 'al-marmoom-reserve', name: 'Al Marmoom Desert Conservation Reserve', nativeName: 'محمية المرموم الصحراوية',
      region: 'dubai', city: 'Al Marmoom', categories: ['nature'],
      coords: [24.743, 55.4046], wiki: 'https://en.wikipedia.org/wiki/Al_Marmoom_Desert_Conservation_Reserve',
      tagline: 'Unfenced desert covering a tenth of Dubai.',
      overview: [
        'Oryx, gazelles and more than two hundred kinds of birds live in the largest unfenced reserve in the country. Al Qudra Lakes and a huge solar park lie within it.',
        'Licensed companies offer camel rides, dune drives and overnight camps. In season you can watch camel racing nearby.'
      ],
      history: [
        'Finds at Saruq Al Hadid, inside the area, show people worked metal here 3,000 years ago.',
        'The reserve was announced in January 2018 by Sheikh Mohammed bin Rashid. It covers about a tenth of the land of Dubai and is described as the first reserve in the UAE without a fence. The lakes of Al Qudra belong to it.'
      ],
      religious: null,
      highlights: ['Arabian oryx', 'Camel racing at Al Marmoom track in winter', 'Stargazing'],
      hours: { summary: 'Always open; activities by booking', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free to enter; tours are paid', how: ['Use a licensed desert tour company.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'About 50 minutes south of Dubai by the D63 and E77.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'November – March', duration: 'Half a day or overnight',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Camel races are held on winter mornings and entry is free.']
    },
    {
      id: 'dubai-desert-conservation-reserve', name: 'Dubai Desert Conservation Reserve', nativeName: 'محمية دبي الصحراوية',
      region: 'dubai', city: 'Al Ain Road', categories: ['nature'], featured: true,
      coords: [24.8621, 55.6465], wiki: 'https://en.wikipedia.org/wiki/Dubai_Desert_Conservation_Reserve',
      tagline: 'The gentle way to see the desert and its wildlife.',
      overview: [
        'In this fenced reserve of 225 square kilometres you can see Arabian oryx, sand gazelles and foxes in natural dunes, without noisy dune bashing.',
        'Only a few approved companies may bring visitors, on drives, camel walks and dinners under the stars.'
      ],
      history: [
        'It began with the Al Maha resort, which opened in 1999 inside a protected area of 27 square kilometres. Arabian oryx were brought back there, about 70 animals at the start.',
        'In 2002–2003 a much larger area was made a reserve, with money from the airline Emirates and the government. The herd has since grown to more than 600.'
      ],
      religious: null,
      highlights: ['Arabian oryx herds', 'Quiet dunes', 'Traditional camp dinners'],
      hours: { summary: 'By guided tour only', details: [], note: '' },
      tickets: { required: true, price: 'Tours from about AED 250 to well over AED 1,000', how: ['Book with an approved operator; hotel pick-up is usually included.'], links: [{ label: 'Official site', url: 'https://www.ddcr.org/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Off the Dubai–Al Ain road (E66), about 45–60 minutes from the city.', transport: 'Pick-up by the tour company.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Ask whether the tour really goes into the reserve; many "desert safaris" use other land.']
    },
    {
      id: 'hatta-dam', name: 'Hatta Dam & Kayaking', nativeName: 'سد حتا',
      region: 'dubai', city: 'Hatta', categories: ['nature', 'entertainment'], featured: true,
      coords: [24.7836, 56.1145], wiki: 'https://en.wikipedia.org/wiki/Hatta_Dam',
      tagline: 'Green-blue water between bare red mountains.',
      overview: [
        'Paddle a kayak, pedal boat or water bike on a mountain lake 90 minutes from the skyscrapers. The dam wall is decorated with a huge mural of the country\'s founders.',
        'You can also walk up to viewpoints or drive on to the wooden boardwalks at Leem Lake.'
      ],
      history: [
        'The dam was built in the 1990s to supply water and power to the area.',
        'In 2019 the contract for a new kind of power station was given. Water is pumped up to a second reservoir in the mountains, and when electricity is needed it runs back down through a tunnel of 1.2 kilometres. The plant can give 250 megawatts, and it was almost finished in early 2025.'
      ],
      religious: null,
      highlights: ['Kayaking', 'Dam mural', 'Mountain views'],
      hours: { summary: 'Kayak centre daily 7:00 – 21:00', details: [], note: '' },
      tickets: { required: 'partial', price: 'Dam free; single kayak AED 75, double AED 150', how: ['No booking needed for small groups.'], links: [{ label: 'Hatta Kayak', url: 'https://www.hattakayak.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Hatta is about 1 hour 30 minutes from central Dubai. Use a route that stays inside the UAE and does not pass through Oman.', transport: 'Car is best; there are daily buses from Dubai to Hatta and local buses between the sights.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Swimming in the lake is forbidden.', 'Arrive before 10:00 at weekends.']
    },
    {
      id: 'hatta-heritage-village', name: 'Hatta Heritage Village & Watchtowers', nativeName: 'قرية حتا التراثية',
      region: 'dubai', city: 'Hatta', categories: ['heritage'],
      coords: [24.7959, 56.1192], wiki: 'https://en.wikipedia.org/wiki/Hatta_Heritage_Village',
      tagline: 'A mountain village of stone, mud and palm.',
      overview: [
        'Around thirty restored houses, a mosque and a fort show how people lived in this valley, with displays on weapons, poetry and dates.',
        'Two round towers on the hills above can be reached on foot and give a fine view of the palm gardens.'
      ],
      history: [
        'Hatta lies in the Hajar Mountains, more than 100 kilometres from the city. In old times it was called Hajarain. It once belonged to the lands of the Sultan of Muscat and came to the rulers of Dubai in the 19th century. Water from the wadis and the cooler air made it a place for dates and a summer refuge.',
        'The village is thought to go back several centuries. The Juma Mosque, from 1780, is the oldest building in Hatta, and the fort was built in 1896.',
        'Two round towers stand above the village. They were built in the 1880s, when Sheikh Hasher bin Maktoum ruled.',
        'About 30 houses of mud, stone, reeds and palm wood were restored, and the place opened as a heritage village in 2001.'
      ],
      religious: null,
      highlights: ['Hatta Fort', 'Juma Mosque of 1780', 'Two watchtowers'],
      hours: { summary: 'Usually daytime; shorter on Friday', details: [], note: 'We could not find current official hours. Check locally.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Hatta is about 1 hour 30 minutes from central Dubai. Use a route that stays inside the UAE and does not pass through Oman.', transport: 'Car is best; there are daily buses from Dubai to Hatta and local buses between the sights.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The Honeybee Garden (AED 50) and Hatta Hill Park are close by.']
    },
    {
      id: 'hatta-wadi-hub', name: 'Hatta Wadi Hub', nativeName: 'حتا وادي هب',
      region: 'dubai', city: 'Hatta', categories: ['entertainment', 'nature'],
      coords: [24.814, 56.1599],
      tagline: 'Zip lines, water slides and bike trails in the mountains.',
      overview: [
        'This outdoor centre is the base for zorbing, archery, giant swings, pony rides and 52 km of mountain-bike trails graded by colour.',
        'Trailers, dome tents and lodges nearby let you stay the night under the stars.'
      ],
      history: [
        'It opened in 2018 as part of a plan to develop Hatta. The 2026–27 season started on 28 September 2026.'
      ],
      religious: null,
      highlights: ['Mountain-bike trails', 'Water jump slides', 'Winter festival events'],
      hours: { summary: 'Season only, about late September to May; daily', details: [], note: '' },
      tickets: { required: 'partial', price: 'Entry free; activities from AED 15', how: ['Pay per activity or buy a pass.'], links: [{ label: 'Visit Hatta', url: 'https://www.visithatta.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Hatta is about 1 hour 30 minutes from central Dubai. Use a route that stays inside the UAE and does not pass through Oman.', transport: 'Car is best; there are daily buses from Dubai to Hatta and local buses between the sights.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Sports clothes and closed shoes.',
      tips: ['Winter festivals in Hatta usually run from December into early January.']
    },
    {
      id: 'dubai-mall', name: 'The Dubai Mall', nativeName: 'دبي مول',
      region: 'dubai', city: 'Downtown Dubai', categories: ['shopping', 'entertainment'], featured: true,
      coords: [25.197, 55.279], wiki: 'https://en.wikipedia.org/wiki/The_Dubai_Mall',
      tagline: 'More than 1,200 shops, an aquarium and a dinosaur.',
      overview: [
        'One of the most visited places on Earth, with more than 1,200 shops, from Fashion Avenue\'s luxury houses to high-street chains, plus an aquarium, ice rink, cinema and Chinatown.',
        'It is also the way in to the Burj Khalifa deck and the fountain, so nearly every visitor ends up here.'
      ],
      history: [
        'The mall was built by Emaar as part of the new town around the Burj Khalifa. It was first planned for 2006 and opened on 4 November 2008. About 600 shops were ready on the first day.',
        'It was one of the largest shopping centres in the world from the start, and its doors opened in the weeks of the world financial crisis. Many people doubted it. Within a few years it became one of the most visited places on earth, with tens of millions of guests each year. The fountain, the aquarium and the way up to the Burj Khalifa are all reached from here.',
        'The Fashion Avenue wing was doubled in 2018. Today there are about 1,200 shops, and in June 2024 Emaar announced another expansion for 1.5 billion dirhams.'
      ],
      religious: null,
      highlights: ['Fashion Avenue', 'Dubai Dino, a 155-million-year-old diplodocus', 'Aquarium window', 'Human waterfall sculpture'],
      hours: { summary: 'Daily, usually 10:00 – midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://thedubaimall.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Financial Centre Road, Downtown. Four hours of free parking on weekdays, six from Friday to Sunday.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Weekday mornings', duration: '3 hours to a full day',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Use the mall app\'s map; it is easy to get lost.', 'Ask for a tax-free form if you spend AED 250 or more in one shop that takes part in the VAT refund scheme.']
    },
    {
      id: 'mall-of-the-emirates', name: 'Mall of the Emirates', nativeName: 'مول الإمارات',
      region: 'dubai', city: 'Al Barsha', categories: ['shopping', 'entertainment'], featured: true,
      coords: [25.118, 55.2004], wiki: 'https://en.wikipedia.org/wiki/Mall_of_the_Emirates',
      tagline: 'Luxury brands with a ski slope attached.',
      overview: [
        'About 600 shops, two hotels, a theatre and Ski Dubai make this the main rival to The Dubai Mall, and many people find it easier to walk around.',
        'It is strong on fashion, home goods and beauty, with a very large Carrefour.'
      ],
      history: [
        'It opened in September 2005. The businessman Majid Al Futtaim had it built for about 3 billion dirhams. Two months later the ski slope followed.',
        'For its 20th birthday in 2025 an expansion for 5 billion dirhams was announced, with new shops, restaurants and a place for culture.'
      ],
      religious: null,
      highlights: ['Ski Dubai', 'Fashion Dome', 'Large cinema'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.malloftheemirates.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Zayed Road, Al Barsha. Four hours of free parking on weekdays, free at weekends.', transport: 'Dubai Metro Red Line: Mall of the Emirates station, connected by walkway.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '3 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Have lunch at a window table overlooking the slope.', 'Ask for a tax-free form if you spend AED 250 or more in one shop that takes part in the VAT refund scheme.']
    },
    {
      id: 'ibn-battuta-mall', name: 'Ibn Battuta Mall', nativeName: 'ابن بطوطة مول',
      region: 'dubai', city: 'Jebel Ali', categories: ['shopping'],
      coords: [25.0446, 55.1206], wiki: 'https://en.wikipedia.org/wiki/Ibn_Battuta_Mall',
      tagline: 'Shop through six countries of a 14th-century traveller.',
      overview: [
        'Each of the six courts is decorated after a land visited by the great Moroccan explorer: China, India, Persia, Egypt, Tunisia and Andalusia. The tiled Persian dome is the most beautiful.',
        'Prices are moderate and there are small displays about his journeys.'
      ],
      history: [
        'The mall opened in April 2005 and was built by the developer Nakheel. It is named after Ibn Battuta, who set out from Tangier in 1325 and travelled for almost 30 years.',
        'Its six courts stand for lands on the way of his travels: China, India, Persia, Egypt, Tunisia and Andalusia. In 2016 the mall was enlarged.'
      ],
      religious: null,
      highlights: ['Persia Court dome', 'Chinese junk ship', 'Ibn Battuta exhibits'],
      hours: { summary: 'Sunday – Thursday 10:00 – 22:00; Friday – Saturday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.ibnbattutamall.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Sheikh Zayed Road, Jebel Ali. Free parking.', transport: 'Dubai Metro Red Line: Ibn Battuta station, connected to the mall.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['A good stop on the way to Dubai Parks and Resorts.']
    },
    {
      id: 'dubai-festival-city-mall', name: 'Dubai Festival City Mall', nativeName: 'دبي فستيفال سيتي مول',
      region: 'dubai', city: 'Festival City', categories: ['shopping', 'entertainment'],
      coords: [25.2219, 55.3526], wiki: 'https://en.wikipedia.org/wiki/Dubai_Festival_City',
      tagline: 'Creek-side shopping with a free laser and water show.',
      overview: [
        'About 400 shops, including a big IKEA, sit beside the Creek with the skyline across the water.',
        'The IMAGINE show uses lasers, fountains and flames, and is free to watch from the promenade.'
      ],
      history: [
        'The mall opened in 2007 as the heart of the new Festival City of the Al-Futtaim group. Later the group spent 1.5 billion dirhams on renewing it.',
        'Part of this was the IMAGINE show. It was first seen in December 2016 with a Guinness record for the largest picture thrown on water, and in May 2017 it won another for the largest permanent projection.'
      ],
      religious: null,
      highlights: ['IMAGINE light show', 'Waterfront restaurants'],
      hours: { summary: 'Monday – Thursday 10:00 – 22:00; Friday – Sunday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.dubaifestivalcitymall.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Festival City, on the Deira side of the Creek.', transport: 'Boat from Al Jaddaf marine station, bus or taxi.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '2–3 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Check show times on the mall site before you go.']
    },
    {
      id: 'dubai-hills-mall', name: 'Dubai Hills Mall', nativeName: 'دبي هيلز مول',
      region: 'dubai', city: 'Dubai Hills Estate', categories: ['shopping', 'entertainment'],
      coords: [25.1017, 55.2399],
      tagline: 'A bright new mall with a roller coaster inside.',
      overview: [
        'About 600 shops and restaurants fill this easy-to-walk mall, popular with families who live nearby.',
        'The Storm Coaster is a fast vertical-launch roller coaster built into the building.'
      ],
      history: [
        'It opened in February 2022.'
      ],
      religious: null,
      highlights: ['The Storm Coaster', 'Cinema and hypermarket'],
      hours: { summary: 'Daily 10:00 – midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.dubaihillsmall.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Umm Suqeim Road and Al Khail Road.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Quieter than the older big malls.']
    },
    {
      id: 'dubai-marina-mall', name: 'Dubai Marina Mall', nativeName: 'دبي مارينا مول',
      region: 'dubai', city: 'Dubai Marina', categories: ['shopping'],
      coords: [25.0766, 55.1402], wiki: 'https://en.wikipedia.org/wiki/Dubai_Marina_Mall',
      tagline: 'A relaxed mall on the Marina waterfront.',
      overview: [
        'Around 130 shops, a cinema and restaurants with yacht views. It is a convenient stop while walking the Marina.',
        'XLine, a zip line across the water, lands beside it.'
      ],
      history: [
        'It opened in December 2008.'
      ],
      religious: null,
      highlights: ['Waterfront restaurants', 'XLine zip line'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.dubaimarinamall.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Al Marsa Street, Dubai Marina.', transport: 'Dubai Tram to Dubai Marina Mall.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Three to four hours of free parking.']
    },
    {
      id: 'palm-jumeirah-mall', name: 'Palm Jumeirah Mall (formerly Nakheel Mall)', nativeName: 'نخلة جميرا مول',
      region: 'dubai', city: 'Palm Jumeirah', categories: ['shopping'],
      coords: [25.114, 55.1383], wiki: 'https://en.wikipedia.org/wiki/Nakheel_Mall',
      tagline: 'The Palm\'s own mall, under its tallest tower.',
      overview: [
        'Around 300 shops and restaurants, a cinema and a rooftop terrace at the centre of the Palm. The View observation deck is entered from here.'
      ],
      history: [
        'It opened in November 2019 as Nakheel Mall, named after the company that had built the Palm. It has more than 350 shops and restaurants on five floors.',
        'On 3 September 2025 Dubai Holding renamed it Palm Jumeirah Mall, when a rebuilt part was opened.'
      ],
      religious: null,
      highlights: ['Entrance to The View', 'Rooftop restaurants'],
      hours: { summary: 'Sunday – Wednesday 10:00 – 22:00; Thursday – Saturday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Trunk of Palm Jumeirah. Free parking.', transport: 'Palm Monorail stops at the mall.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Taxi drivers may still know it as Nakheel Mall.']
    },
    {
      id: 'city-centre-deira', name: 'City Centre Deira', nativeName: 'سيتي سنتر ديرة',
      region: 'dubai', city: 'Deira', categories: ['shopping'],
      coords: [25.2522, 55.3323], wiki: 'https://en.wikipedia.org/wiki/Deira_City_Centre',
      tagline: 'Dubai\'s first great mall, five minutes from the airport.',
      overview: [
        'More than 300 shops with a very wide mix, from gold and carpets to high-street fashion, and a large Carrefour.',
        'Close to the airport and on the metro, it is handy for last-minute shopping.'
      ],
      history: [
        'It opened on 28 November 1995 and was then the largest mall in the country. Majid Al Futtaim built it for about 300 million dirhams, and it shaped the mall culture that followed.',
        'In 2011 it got 55 new shops, and in 2013 the middle of the mall was renewed and the way to the metro made easier. In 2025 it celebrated 30 years.'
      ],
      religious: null,
      highlights: ['Jewellery court', 'Hypermarket for dates and sweets'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.citycentredeira.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Port Saeed, Deira. Three hours of free parking.', transport: 'Dubai Metro Red Line: City Centre Deira station, connected to the mall.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['The children\'s Magic Planet here was closed when we checked in December 2026.']
    },
    {
      id: 'city-centre-mirdif', name: 'City Centre Mirdif', nativeName: 'سيتي سنتر مردف',
      region: 'dubai', city: 'Mirdif', categories: ['shopping', 'entertainment'],
      coords: [25.216, 55.4081], wiki: 'https://en.wikipedia.org/wiki/Mirdif_City_Centre',
      tagline: 'The family mall where you can also sky-dive indoors.',
      overview: [
        'Over 400 shops plus iFLY, two wind tunnels where beginners can float on air, and play areas for children.'
      ],
      history: [
        'It opened as Mirdif City Centre on 16 March 2010. On the first day 350 of its 430 shops were ready.'
      ],
      religious: null,
      highlights: ['iFLY indoor skydiving', 'SuperPark indoor adventure'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.citycentremirdif.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Mohammed bin Zayed Road, Mirdif.', transport: 'Bus or taxi from Centrepoint metro station.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['iFLY starts at about AED 179.']
    },
    {
      id: 'burjuman', name: 'BurJuman', nativeName: 'برجمان',
      region: 'dubai', city: 'Bur Dubai', categories: ['shopping'],
      coords: [25.2531, 55.3019], wiki: 'https://en.wikipedia.org/wiki/BurJuman',
      tagline: 'A city-centre mall above a metro interchange.',
      overview: [
        'A mid-size mall with fashion, electronics, a cinema and a food court, right between old Bur Dubai and Karama.'
      ],
      history: [
        'It opened in November 1991 and is one of the oldest malls in Dubai. People who knew the city at that time call it the first luxury mall.',
        'In 2002 a big enlargement for 500 million dirhams was announced. Another rebuilding followed from 2011, and the renewed part opened in August 2014.'
      ],
      religious: null,
      highlights: ['Direct metro access', 'Carrefour and cinema'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.burjuman.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Khalid bin Al Waleed Road. Three hours of free parking.', transport: 'Dubai Metro Red and Green Lines: BurJuman station, inside the mall.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Useful cool stop between the old town and Karama.']
    },
    {
      id: 'wafi-city', name: 'Wafi City & Khan Murjan Souk', nativeName: 'وافي سيتي وسوق خان مرجان',
      region: 'dubai', city: 'Umm Hurair', categories: ['shopping'],
      coords: [25.2288, 55.3192], wiki: 'https://en.wikipedia.org/wiki/Wafi_City',
      tagline: 'Egyptian pyramids above, an Arab bazaar below.',
      overview: [
        'Statues of pharaohs, stained-glass pyramids and hieroglyphs decorate this unusual mall.',
        'Under it, Khan Murjan recreates a covered market with crafts from across the Arab world around an open-air restaurant.'
      ],
      history: [
        'The complex opened in 1991 and was one of the first malls in Dubai. Its pyramids, sphinxes and an obelisk recall ancient Egypt, and even the hotels follow this theme.',
        'Khan Murjan, the market below the mall, was modelled on a 14th-century market building in Baghdad.'
      ],
      religious: null,
      highlights: ['Khan Murjan Souk', 'AYA Universe', 'Stained-glass pyramids'],
      hours: { summary: 'Daily, usually 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.wafi.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Oud Metha Road, near the Raffles hotel.', transport: 'Dubai Metro Green Line: Dubai Healthcare City station, about 6 minutes on foot.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Khan Murjan is a comfortable place to buy crafts without heavy bargaining.']
    },
    {
      id: 'mercato-mall', name: 'Mercato Shopping Mall', nativeName: 'مركاتو مول',
      region: 'dubai', city: 'Jumeirah', categories: ['shopping'],
      coords: [25.2164, 55.253], wiki: 'https://en.wikipedia.org/wiki/Mercato_Shopping_Mall',
      tagline: 'A little Renaissance town on Jumeirah Beach Road.',
      overview: [
        'Painted façades and a glass roof make this small mall look like an Italian piazza. It has about 140 shops, a supermarket and a cinema.'
      ],
      history: [
        'Sheikh Mohammed bin Rashid Al Maktoum opened the mall on 28 October 2002.'
      ],
      religious: null,
      highlights: ['Venetian-style interior', 'Friendly size'],
      hours: { summary: 'Daily 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Beach Road, Jumeirah 1. Free basement parking.', transport: 'Buses 8 and 88, or a 5–7 minute taxi ride from Financial Centre metro station.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Combine with Jumeirah Mosque and the beach.']
    },
    {
      id: 'dragon-mart', name: 'Dragon Mart', nativeName: 'التنين مول',
      region: 'dubai', city: 'International City', categories: ['shopping'],
      coords: [25.1739, 55.4179], wiki: 'https://en.wikipedia.org/wiki/Dragon_Mart',
      tagline: 'Four thousand Chinese shops in the shape of a dragon.',
      overview: [
        'The largest Chinese trading centre outside China sells furniture, lights, toys, tools, phones and almost anything else, at wholesale-like prices.',
        'Dragon Mart 2 next door is a more normal mall with restaurants.'
      ],
      history: [
        'The first building opened in 2004, 1.2 km long and curved like a dragon. Nakheel built it together with the Chinese company Chinamex.',
        'It did so well that a second building was put up beside it. Dragon Mart 2 followed in 2015.'
      ],
      religious: null,
      highlights: ['Home goods and gadgets', 'Chinese food'],
      hours: { summary: 'Daily, about 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.dragonmart.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Awir Road, International City.', transport: 'Bus 50, or taxi from Centrepoint metro station.' },
      bestTime: 'Weekday mornings', duration: '2–3 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bargain, check goods before you pay, and keep the receipt.']
    },
    {
      id: 'outlet-village-dubai', name: 'The Outlet Village', nativeName: 'ذا أوتلت فيليج',
      region: 'dubai', city: 'Dubai Parks and Resorts', categories: ['shopping'],
      coords: [24.9127, 55.01],
      tagline: 'Designer labels at lower prices, in a Tuscan-looking town.',
      overview: [
        'Indoor streets styled like the Italian hill town of San Gimignano sell last-season stock from international and luxury brands at reduced prices.'
      ],
      history: [
        'It opened in 2016 beside Dubai Parks and Resorts.'
      ],
      religious: null,
      highlights: ['Luxury outlet stores', 'Quiet and air-conditioned'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.theoutletvillage.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Al Maktoum International (DWC)', road: 'Dubai Parks and Resorts, Sheikh Zayed Road (E11), about 35 minutes south of Dubai Marina. Free parking.', transport: 'Bus DPR1 from Ibn Battuta metro station, or taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Compare with normal shop prices online; not every deal is a bargain.']
    },
    {
      id: 'dubai-outlet-mall', name: 'Dubai Outlet Mall', nativeName: 'دبي أوتلت مول',
      region: 'dubai', city: 'Al Ain Road', categories: ['shopping'],
      coords: [25.0714, 55.4009], wiki: 'https://en.wikipedia.org/wiki/Dubai_Outlet_Mall',
      tagline: 'Discount brands all year on the road to Al Ain.',
      overview: [
        'Sportswear, shoes, watches and fashion from over a thousand brands sell at a discount every day here, with a children\'s play centre.'
      ],
      history: [
        'It opened in 2007 as the first outlet mall in the region and has been enlarged since.'
      ],
      religious: null,
      highlights: ['Sports and shoe outlets', 'Free hotel shuttle'],
      hours: { summary: 'Sunday – Thursday 10:00 – 22:00; Friday – Saturday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.dubaioutletmall.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Dubai–Al Ain Road (E66).', transport: 'Buses 66 and 67, or the mall\'s free shuttle.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2–3 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Easy to combine with a drive to Al Ain.']
    },
    {
      id: 'nad-al-sheba-mall', name: 'Nad Al Sheba Mall', nativeName: 'ند الشبا مول',
      region: 'dubai', city: 'Nad Al Sheba', categories: ['shopping'],
      coords: [25.1597, 55.3701],
      tagline: 'One of the city\'s newest neighbourhood malls.',
      overview: [
        'A local mall with more than a hundred shops, cafés, two supermarkets and a rooftop gym with padel courts.',
        'It is useful if you are staying nearby rather than a destination in itself.'
      ],
      history: [
        'It opened in April 2025.'
      ],
      religious: null,
      highlights: ['Rooftop padel courts', 'Family play centres'],
      hours: { summary: 'Monday – Thursday 10:00 – 22:00; Friday – Sunday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Nad Al Sheba 3. Free parking.', transport: 'Car or taxi; no metro station nearby.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Handy after a visit to Meydan or Dubai Safari Park.']
    },
    {
      id: 'gold-souk-dubai', name: 'Dubai Gold Souk', nativeName: 'سوق الذهب',
      region: 'dubai', city: 'Deira', categories: ['shopping', 'heritage'], featured: true,
      coords: [25.27, 55.2981], wiki: 'https://en.wikipedia.org/wiki/Dubai_Gold_Souk',
      tagline: 'Windows full of gold under a wooden roof.',
      overview: [
        'Hundreds of jewellers line a covered street in Deira, their windows filled with bridal necklaces, bangles and coins. The world\'s largest gold ring, weighing about 64 kg, is on display.',
        'Purity is checked by the government, and prices follow the daily gold rate plus a charge for the work.'
      ],
      history: [
        'Little was written down about the early years of the market. Traders from India and Iran set up shops here in the early 20th century, when their ships stopped at the Creek on the way between the Gulf and India.',
        'In the 1930s the pearl trade broke down because of cultured pearls from Japan, and gold took on a bigger role. By the 1940s people spoke of the Gold Souk, and free trade then brought more and more dealers.',
        'In the 1960s Dubai was one of the biggest buyers of gold in London. Much of it went on by fast dhow to India, where gold imports were strictly controlled at that time. In Dubai itself the trade was legal, and it made the merchants of Deira rich.',
        'Today there are more than 300 shops under the wooden roofs, and the city checks the purity of what is sold. One window shows a huge gold ring of about 64 kilograms, the Star of Taiba, which Guinness World Records has listed as the largest in the world.'
      ],
      religious: null,
      highlights: ['Najmat Taiba, the giant ring', 'Bridal jewellery', 'Nearby Perfume and Spice souks'],
      hours: { summary: 'Most shops 10:00 – 22:00; some close in the afternoon and on Friday morning', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Ras, Deira.', transport: 'Dubai Metro Green Line: Gold Souq or Al Ras station, about 5 minutes on foot.' },
      bestTime: 'After sunset', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Check the day\'s gold rate first and bargain only on the making charge.', 'Refuse street sellers of copy watches and bags; they are illegal.']
    },
    {
      id: 'spice-souk-dubai', name: 'Dubai Spice Souk', nativeName: 'سوق التوابل',
      region: 'dubai', city: 'Deira', categories: ['shopping', 'heritage'], featured: true,
      coords: [25.2675, 55.2971], wiki: 'https://en.wikipedia.org/wiki/Dubai_Spice_Souk',
      tagline: 'Saffron, frankincense and dried limes by the sack.',
      overview: [
        'Narrow lanes beside the Creek smell of cardamom, rose petals, frankincense and Iranian saffron. Shopkeepers are happy to explain what everything is for.'
      ],
      history: [
        'The market grew up beside the wharves where dhows brought spices from India, Iran and East Africa. One newspaper account puts its beginnings in the 1850s.',
        'It long stayed small. A trader who came in 1967 remembers only six shops for herbs and spices. In the 1970s the number of shops grew. Most of the traders came from Iran, drawn by low customs duties.',
        'Sacks of dried lemons, rose buds, saffron and frankincense stand in front of the shops. Saffron is the most precious of them: more than half a million fine threads are needed for one kilo, and every one is picked by hand.'
      ],
      religious: null,
      highlights: ['Saffron and dried rosebuds', 'Frankincense and burners'],
      hours: { summary: 'About 8:00 – 21:00; closed during the day on Friday', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Ras, Deira, next to the abra station.', transport: 'Dubai Metro Green Line: Al Ras station, 8 minutes on foot.' },
      bestTime: 'Morning or evening', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Agree on the price per 100 grams before anything is weighed.', 'Very cheap "saffron" is usually safflower.']
    },
    {
      id: 'perfume-souk-dubai', name: 'Dubai Perfume Souk', nativeName: 'سوق العطور',
      region: 'dubai', city: 'Deira', categories: ['shopping', 'heritage'],
      coords: [25.2691, 55.2993],
      tagline: 'Oud, musk and attar mixed to your taste.',
      overview: [
        'Shops along Sikkat Al Khail Road sell Arabian oils, oud wood and incense, and many will blend a personal scent in a small bottle.'
      ],
      history: [
        'Perfume is part of welcoming guests in Gulf homes, and Deira has long been where families come to buy it.'
      ],
      religious: null,
      highlights: ['Oud oil and bakhoor', 'Custom blends'],
      hours: { summary: 'About 10:00 – 22:00, with an afternoon break in some shops', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sikkat Al Khail Road, near the Gold Souk.', transport: 'Dubai Metro Green Line: Gold Souq or Al Ras station.' },
      bestTime: 'Evening', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Oils contain no alcohol and are strong; one drop is enough.', 'Bargain politely.']
    },
    {
      id: 'textile-souk-dubai', name: 'Textile Souk (Old Souk), Bur Dubai', nativeName: 'سوق المنسوجات بر دبي',
      region: 'dubai', city: 'Bur Dubai', categories: ['shopping', 'heritage'],
      coords: [25.2641, 55.2962],
      tagline: 'Rolls of silk under wooden arches by the water.',
      overview: [
        'Indian and Pakistani traders sell saris, pashminas, cotton and embroidered slippers beneath a restored wooden roof.',
        'Tailors nearby can copy a shirt or dress in a day or two.'
      ],
      history: [
        'This side of the Creek was the centre of the Indian merchant community from the 19th century. Gulf News describes the Souq Baniyan here as about 200 years old. Its name comes from the word for the Indian traders.',
        'The market linked buyers in the Gulf with the cloth makers of South Asia.',
        'The shops stand in old houses of coral and plaster with wooden balconies, built by merchants close to the boats. Many families of traders from Sindh and Gujarat have been here for several generations. Their language, temples and food gave this bank of the Creek its own character. The roofed lane was restored with wood in the 1990s.'
      ],
      religious: null,
      highlights: ['Fabrics and pashminas', 'Tailors', 'Abra station at the end of the street'],
      hours: { summary: 'Morning and evening; many shops close in the afternoon', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Bur Dubai, between Al Fahidi Fort and the Creek.', transport: 'Dubai Metro Green Line: Al Ghubaiba station, 8 minutes on foot.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Sellers can be insistent; a smile and "no, thank you" is enough.']
    },
    {
      id: 'gold-diamond-park', name: 'Gold & Diamond Park', nativeName: 'مجمع الذهب والألماس',
      region: 'dubai', city: 'Al Quoz', categories: ['shopping'],
      coords: [25.1256, 55.2086], 
      tagline: 'Quiet, cool jewellery shopping without the crowds.',
      overview: [
        'Around 95 jewellers sell and design gold and diamond pieces in a calm air-conditioned building. Many people come here for engagement rings.'
      ],
      history: [
        'It opened in 2001 as a manufacturing and retail centre for jewellery.'
      ],
      religious: null,
      highlights: ['Custom-made rings', 'Certified stones'],
      hours: { summary: 'Usually 10:00 – 22:00', details: [], note: 'Hours are not published by the operator.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Sheikh Zayed Road, near Mall of the Emirates.', transport: 'Dubai Metro Red Line, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['Ask for a certificate with any diamond and compare two or three shops.']
    },
    {
      id: 'souk-al-bahar', name: 'Souk Al Bahar', nativeName: 'سوق البحار',
      region: 'dubai', city: 'Downtown Dubai', categories: ['shopping'],
      coords: [25.1948, 55.277], wiki: 'https://en.wikipedia.org/wiki/Souk_Al_Bahar',
      tagline: 'Arabian arches and the best fountain terraces.',
      overview: [
        'Stone arches and lanterns give this small mall the look of an old market. Restaurants with terraces over the lake are its main attraction.'
      ],
      history: [
        'It opened on the Old Town island beside the Burj Khalifa. Some give 2007 as the year; Wikipedia names November 2008.'
      ],
      religious: null,
      highlights: ['Terraces facing the Dubai Fountain', 'Craft and carpet shops'],
      hours: { summary: 'Daily, usually 10:00 – 22:00; restaurants later', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Downtown, across the bridge from The Dubai Mall. Paid parking.', transport: 'Dubai Metro Red Line: Burj Khalifa/Dubai Mall station, then an air-conditioned walkway of about 15 minutes.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Reserve a front-row terrace table well ahead for the evening shows.']
    },
    {
      id: 'souk-madinat-jumeirah', name: 'Souk Madinat Jumeirah', nativeName: 'سوق مدينة جميرا',
      region: 'dubai', city: 'Umm Suqeim', categories: ['shopping', 'modern'], featured: true,
      coords: [25.1334, 55.1858], wiki: 'https://en.wikipedia.org/wiki/Madinat_Jumeirah',
      tagline: 'Wind towers, canals and the Burj Al Arab in one frame.',
      overview: [
        'A modern souk built to look old, with about 75 shops for crafts and gifts, waterside restaurants and boats on the canals.',
        'The view of the Burj Al Arab from its bridges is one of the most photographed in the city.'
      ],
      history: [
        'The Madinat Jumeirah resort was officially opened in October 2004. It looks like an old Arabian trading town with canals, but everything was newly built, the souk too.',
        'The resort grew step by step. Its last part, the hotel Jumeirah Al Naseem, opened on 1 December 2016.'
      ],
      religious: null,
      highlights: ['Canal-side dining', 'Theatre of Digital Art', 'Abra ride on the canals'],
      hours: { summary: 'Shops daily 10:00 – 23:00; restaurants later', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Jumeirah Street, Al Sufouh. Parking AED 20 an hour, or free for three hours if you spend AED 100.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Sunset', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Prices are higher than in the old souks; come for the setting.']
    },
    {
      id: 'al-seef-dubai', name: 'Al Seef', nativeName: 'السيف',
      region: 'dubai', city: 'Bur Dubai', categories: ['shopping', 'heritage'],
      coords: [25.2607, 55.3091], wiki: 'https://en.wikipedia.org/wiki/Al_Seef',
      tagline: 'A Creek promenade, half old town, half modern.',
      overview: [
        'Nearly two kilometres of waterfront with cafés and shops: one end built in traditional mud-and-wood style, the other in modern glass and steel.',
        'It is a lovely evening walk with boats passing by.'
      ],
      history: [
        'Al Seef was built by the developer Meraas along 1.8 kilometres of the Creek. It opened in 2017 on the historic shoreline where pearl divers once came ashore.',
        'The buildings are new. One part follows the old souks that lined the Creek in the 1950s, when it was the centre of trade and fishing. The other part is modern.'
      ],
      religious: null,
      highlights: ['Creek-side cafés', 'Floating market boats', 'Traditional-style lanes'],
      hours: { summary: 'Shops 10:00 – 22:00, later at weekends; promenade always open', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Bur Dubai, next to the Al Fahidi quarter. Free parking.', transport: 'Dubai Metro Green Line: Al Fahidi (also signed Sharaf DG) or BurJuman station, 10–15 minutes on foot.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['The Museum of Illusions here closed in August 2026.']
    },
    {
      id: 'karama-market', name: 'Karama Market', nativeName: 'سوق الكرامة',
      region: 'dubai', city: 'Al Karama', categories: ['shopping'],
      coords: [25.2374, 55.3037], wiki: 'https://en.wikipedia.org/wiki/Al_Karama,_Dubai',
      tagline: 'Low-cost souvenirs and brilliant cheap food.',
      overview: [
        'Small shops sell souvenirs, leather goods, clothes and household items at low prices, in one of the city\'s oldest residential districts.',
        'The streets around it have some of the best Indian, Pakistani and Filipino restaurants in Dubai.'
      ],
      history: [
        'Karama was built in the 1970s for the workers and families who were building the modern city. In 1978 Sheikh Rashid had a large housing estate put up for people with small incomes.',
        'Low rents drew many families from South Asia, who stayed for decades. Many of the old buildings have since been replaced, but the market is still known for low prices.'
      ],
      religious: null,
      highlights: ['Souvenirs', 'Wall murals', 'South Indian breakfasts'],
      hours: { summary: 'About 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Karama, 18B Street.', transport: 'Dubai Metro Red Line: ADCB station, about 10 minutes on foot.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['Copies of famous brands are illegal; do not buy them.', 'Bargain; half the first price is often fair.']
    },
    {
      id: 'deira-waterfront-market', name: 'Waterfront Market, Deira', nativeName: 'سوق الواجهة البحرية',
      region: 'dubai', city: 'Deira', categories: ['shopping'],
      coords: [25.2919, 55.3236],
      tagline: 'The city\'s great fish market, open day and night.',
      overview: [
        'Bright halls of fish, meat, fruit, vegetables, dates and spices replaced the old Deira fish market.',
        'Choose your fish and have it cleaned and grilled on the spot.'
      ],
      history: [
        'Its forerunner was the Deira Fish Market, which was set up in 1958 a few steps from the Creek. For decades it was the main place to buy fresh fish in Dubai.',
        'In 2017 the company Ithra Dubai moved the traders to a new building on the Deira Corniche. The old market closed for good.'
      ],
      religious: null,
      highlights: ['Cooked-to-order seafood', 'Dates and spices'],
      hours: { summary: 'Fish, meat, fruit and vegetables 24 hours; other shops from 10:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.waterfrontmarket.ae/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Khaleej Road, Al Hamriya Port, Deira.', transport: 'Taxi or bus from Abu Hail metro station.' },
      bestTime: 'Early morning', duration: '1 hour',
      dress: 'Closed shoes; the floor is wet.',
      tips: ['Agree the price for cleaning and cooking first.']
    },
    {
      id: 'ripe-market-dubai', name: 'Ripe Market', nativeName: 'سوق رايب',
      region: 'dubai', city: 'Umm Suqeim', categories: ['shopping', 'entertainment'],
      approx: true, coords: [25.1165, 55.2005],
      tagline: 'The weekend farmers\' market with something for every age.',
      overview: [
        'Local farmers, small brands, food stalls, a petting corner and live music on the lawns of the Police Academy park.'
      ],
      history: [
        'It started as a small organic vegetable stall around 2011. Becky Balderstone, who had moved here from Britain, saw that fresh food from local farms was hard to find.',
        'At first the market was held in different places from week to week. In 2018 it got a permanent home in the new Dubai Police Academy Park. In October 2026 it began its 15th season.'
      ],
      religious: null,
      highlights: ['UAE-grown vegetables and honey', 'Handmade gifts', 'Children\'s activities'],
      hours: { summary: 'Saturday and Sunday 9:00 – 21:00, 10 October 2026 – 2 May 2027', details: [], note: '' },
      tickets: { required: 'partial', price: 'Usually free or a small entry fee', how: ['Check the organiser\'s page before going.'], links: [{ label: 'Official site', url: 'https://www.ripeme.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Academy Park, Dubai Police Academy, Sheikh Zayed Road. The pin is approximate.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Weekend mornings, November – March', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Mornings are best for fresh produce.']
    },
    {
      id: 'mleiha-faya', name: 'Mleiha & the Faya Palaeolandscape', nativeName: 'مليحة ومشهد الفاية',
      region: 'sharjah', city: 'Mleiha', categories: ['archaeology', 'nature'], unesco: true, featured: true,
      coords: [25.1264, 55.8575], wiki: 'https://en.wikipedia.org/wiki/Mleiha_Archaeological_Centre',
      tagline: 'Two hundred thousand years of people, in one stretch of desert.',
      overview: [
        'Stone tools at Jebel Faya show that humans lived here more than 200,000 years ago. Nearby are Bronze Age tombs, a pre-Islamic town and a fort, all set among red dunes and rocky ridges.',
        'The Mleiha Archaeological Centre tells the story clearly and is the starting point for guided drives to Fossil Rock and Camel Rock, sandboarding and stargazing.'
      ],
      history: [
        'Layers in the ground at Jebel Faya show that people lived in this desert again and again between about 210,000 and 6,000 years ago. They tell of the first humans who left Africa.',
        'Later people built a great round stone tomb here in about 2300 BC; today\'s visitor centre is wrapped around it. From the 3rd century BC Mleiha was a wealthy caravan town with a fort and workshops. Wine jars came from the Greek island of Rhodes, and glass and pottery from Persia, Rome and India. Moulds for making coins were found in the fort. Camels and horses, one of them with a golden bridle, were buried beside their owners.',
        'An Iraqi team discovered the town in 1973 and dug there first. In one tomb a text in two languages names an official of the king of Oman. It is dated to 222 or 215 BC and is the first written proof of that kingdom.',
        'The Faya Palaeolandscape was added to the UNESCO World Heritage List in July 2025, after about three decades of digging. It is the second World Heritage site of the UAE, after Al Ain.'
      ],
      religious: null,
      highlights: ['Archaeological Centre built around a 4,000-year-old tomb', 'Fossil Rock and Camel Rock', 'Stargazing nights'],
      hours: { summary: 'Sunday – Wednesday 9:00 – 19:00; Thursday – Saturday 9:00 – 21:00', details: [], note: '' },
      tickets: { required: true, price: 'Museum about AED 25 adults, AED 15 children; tours cost more', how: ['Book on Discover Shurooq or call 06 802 1111.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'About 45–50 minutes from Sharjah city or Dubai by the E55 or E611.', transport: 'Car, or a transfer arranged with the centre.' },
      bestTime: 'Late afternoon into the evening, November – March', duration: '3–5 hours',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Book the sunset or stargazing tour a few days ahead.', 'Do not collect fossils or stones.']
    },
    {
      id: 'heart-of-sharjah', name: 'Heart of Sharjah', nativeName: 'قلب الشارقة',
      region: 'sharjah', city: 'Sharjah', categories: ['heritage'], featured: true,
      coords: [25.3596, 55.3848], wiki: 'https://en.wikipedia.org/wiki/Heart_of_Sharjah',
      tagline: 'The largest heritage restoration project in the region.',
      overview: [
        'Old coral-stone houses, souqs, mosques and the ruler\'s fort are being brought back to how they looked around the middle of the 20th century, before oil.',
        'Several museums, art spaces and cafés are within a few minutes\' walk of each other.'
      ],
      history: [
        'More than two centuries ago the first families settled here and built their houses of stone.',
        'In the 19th century the families of this quarter lived from pearls and sea trade. Houses of coral stone stood close together to give shade, with courtyards inside and a town wall around them. When oil money came in the 1970s, roads and banks were cut through the quarter, and many old houses were lost.',
        'The long-term plan began in 2010 and works street by street. It is led by the authority Shurooq, with the aim of showing the quarter as it looked about the middle of the last century. Al Hisn Fort, Souq Al Arsah and Souq Al Shanasiyah were among the first parts.',
        'The end was planned for 2025, but we found no report that everything is finished. The quarter is on the UAE\'s tentative list for UNESCO World Heritage.'
      ],
      religious: null,
      highlights: ['Restored lanes and wind towers', 'Sharjah Heritage Days festival', 'Art Foundation galleries'],
      hours: { summary: 'Streets always open; museums keep their own hours', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Corniche Street, next to Al Mureijah and Al Shuwaiheen.', transport: 'Intercity buses from Dubai stop at Al Jubail station, about 10 minutes away on foot.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Sharjah has a dress code: cover shoulders and knees in public.', 'Alcohol is not sold in the emirate.']
    },
    {
      id: 'al-hisn-sharjah-fort', name: 'Al Hisn (Sharjah Fort)', nativeName: 'حصن الشارقة',
      region: 'sharjah', city: 'Sharjah', categories: ['heritage', 'museums'],
      coords: [25.3586, 55.3864], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Fort',
      tagline: 'The ruler\'s fort, rebuilt stone by stone.',
      overview: [
        'A square fort of coral stone stands alone among bank towers. Its rooms show the ruling family\'s life, the old prison, weapons and films of the city as it was.'
      ],
      history: [
        'The fort was built in the 1820s under Sheikh Sultan bin Saqr as the home of the ruling Al Qasimi family. Most sources say 1823, some 1820. The government sat here too.',
        'The fort had thick walls of coral stone and towers at the corners. The ruler received guests here, judged quarrels and collected taxes, and one tower served as a prison. An old cannon stood in front.',
        'In 1969–70 the ruler of that time had much of it pulled down. Sheikh Sultan bin Muhammad Al Qasimi was a student in Cairo. He hurried home and tried to stop the work. Only the tower Al Kabs was left, and doors and windows were kept.',
        'He became Ruler himself, and later rebuilt the fort from his own notes and photographs. It opened as a museum in 1997 and again, after restoration, in 2015.'
      ],
      religious: null,
      highlights: ['Al Mahalusa tower', 'Ruler\'s rooms', 'Archive films'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children aged 2–12', how: ['Buy at the door. A Heritage Joint Ticket (AED 20) covers the old-town museums.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Buy the joint ticket here first.']
    },
    {
      id: 'bait-al-naboodah', name: 'Bait Al Naboodah', nativeName: 'بيت النابودة',
      region: 'sharjah', city: 'Sharjah', categories: ['heritage', 'museums'],
      coords: [25.358, 55.3843], wiki: 'https://en.wikipedia.org/wiki/Bait_Al_Naboodah',
      tagline: 'A pearl merchant\'s home with columns of teak.',
      overview: [
        'Two floors of rooms surround a wide courtyard with carved plaster, painted ceilings and Greek-style wooden columns. Displays explain family life and the pearl trade.'
      ],
      history: [
        'Built around 1845, it belonged to Obaid bin Eissa Al Shamsi, known as Al Naboodah, who traded pearls with India, Africa and France. The nickname was given to him by other traders.',
        'The house shows how far the trade reached. Its walls are of coral stone, but the large columns and doors are of teak that the owner bought in India. Carved plaster screens let the air through. Several parts of the family lived here under one roof, in rooms on two floors.',
        'When the pearl trade failed in the 1930s, the great days of such houses were over. The family left it in the second half of the 20th century.',
        'It opened to visitors in 1995 after a first restoration. A second one began in 2014, and Sheikh Sultan opened the house again in April 2018. The rooms now tell about the pearl trade and family life.'
      ],
      religious: null,
      highlights: ['Teak columns', 'Wind scoops in the walls'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children aged 2–12', how: ['Buy at the door. A Heritage Joint Ticket (AED 20) covers the old-town museums.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Across the lane from Souq Al Arsah.']
    },
    {
      id: 'sharjah-museum-islamic-civilization', name: 'Sharjah Museum of Islamic Civilization', nativeName: 'متحف الشارقة للحضارة الإسلامية',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'religious'], featured: true,
      coords: [25.3649, 55.3893], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Museum_of_Islamic_Civilization',
      tagline: 'Fourteen centuries of faith, science and art under a golden dome.',
      overview: [
        'More than 5,000 objects fill a grand former souq on the waterfront. One floor explains Islam and the Hajj and displays a piece of the Kaaba\'s covering; another shows astronomy, medicine and engineering; upstairs is Islamic art.',
        'Look up inside the central dome: it is covered with a mosaic of the zodiac and night sky.'
      ],
      history: [
        'The building opened as Souq Al Majarrah in 1987. It was one of the first cooled markets in Sharjah and very popular, and its golden dome became a landmark.',
        'The collection is older than the museum in this place. An Islamic museum opened in the old quarter in 1996. On 6 June 2008 it moved here. You can still see the arched ceilings and the rows of small shops.',
        'More than 5,000 objects from many Muslim lands are shown. One part explains the pillars of Islam and the pilgrimage, with a piece of the cloth of the Kaaba. Another tells about scholars of the golden age, with working models of water clocks, tools for the stars and machines. Coins begin with the first Arab silver coins of the 7th century.',
        'Under the golden dome the night sky with the signs of the zodiac is shown in mosaic. The building follows the old covered markets of the Arab world.'
      ],
      religious: ['The Islamic Faith gallery explains the Five Pillars, the Qur\'an and the pilgrimage to Makkah in simple words.'],
      highlights: ['Part of the Kaaba covering', 'Working models of historic inventions', 'Night-sky dome'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'In Ramadan it opens in the morning and again from 21:00, and entry is free.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children aged 2–12', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Corniche Street, Al Majarrah.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The exhibition "Entwined Legacies", with the Shanghai Museum, runs until 9 May 2027.']
    },
    {
      id: 'sharjah-art-museum', name: 'Sharjah Art Museum', nativeName: 'متحف الشارقة للفنون',
      region: 'sharjah', city: 'Sharjah', categories: ['museums'],
      coords: [25.3613, 55.3873], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Art_Museum',
      tagline: 'Modern Arab painting, free for everyone.',
      overview: [
        'The permanent collection of modern and contemporary Arab art includes work by Abdulqader Al Rais, Louay Kayali and Faiq Hassan. Large temporary shows change through the year.',
        'The museum is one of the main venues of the Sharjah Biennial.'
      ],
      history: [
        'Sheikh Sultan bin Muhammad Al Qasimi, the Ruler of Sharjah, writes books on history and plays for the theatre, and he collects old pictures of the East. He wanted art to have a house in his city. The Sharjah Biennial had already begun in 1993.',
        'It opened in April 1997 beside the old quarter, during the third Sharjah Biennial, a large art show that takes place every two years.',
        'It reopened after a closure in December 2026 with 28 works given by the Barjeel Art Foundation. Another exhibition shows 140 pictures from the Ruler\'s own collection: Orientalist works that picture life in the East. The museum turns 30 in 2027, and its management calls it the first and largest art museum of its kind in the Gulf.'
      ],
      religious: null,
      highlights: ['Modern Arab masters', 'Art library'],
      hours: { summary: 'Saturday – Thursday 9:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 9:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Shuwaiheen, off Corniche Street.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Sharjah Art Foundation\'s galleries in Al Mureijah are a short walk away and also free.']
    },
    {
      id: 'sharjah-calligraphy-museum', name: 'Sharjah Calligraphy Museum', nativeName: 'متحف الشارقة للخط',
      region: 'sharjah', city: 'Sharjah', categories: ['museums'],
      coords: [25.3578, 55.3845], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Calligraphy_Museum',
      tagline: 'Arabic letters turned into art.',
      overview: [
        'Works in ink, wood and paint by calligraphers from the Arab world, Iran, Türkiye and beyond show how far one alphabet can be stretched.'
      ],
      history: [
        'Arabic writing became a great art because of the Quran. Muslims wanted to write its words as beautifully as they could, and over the centuries masters in Baghdad, Istanbul and Persia set rules for each style. In the Gulf most children learned their letters from a local teacher, who wrote verses for them on wooden boards.',
        'It opened on 12 June 2002 in the old house of Hamad Al Midfa. The whole museum is about one art, the art of beautiful Arabic writing.',
        'Most of the works are on paper and show verses from the Quran. In 2006 Sudan gave the museum 16 wooden boards of the kind used in Quran schools. There are also tools of the art, such as silver ink pots from the 18th century and boxes for pens.'
      ],
      religious: null,
      highlights: ['Classic and modern scripts', 'Hands-on activities for children'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: 'partial', price: 'AED 10, or free when the museum announces it', how: ['Ask at the desk.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Easy to combine with Bait Al Naboodah next door.']
    },
    {
      id: 'sharjah-heritage-museum', name: 'Sharjah Heritage Museum', nativeName: 'متحف الشارقة للتراث',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'heritage'],
      coords: [25.3576, 55.3847], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Heritage_Museum',
      status: 'closed',
      notice: 'Closed until further notice according to the Sharjah Museums Authority (checked November 2026). No reopening date has been given.',
      tagline: 'Emirati customs, from weddings to folk medicine.',
      overview: [
        'When open, its galleries show clothes, jewellery, games, stories and beliefs from the coast, the desert and the mountains.'
      ],
      history: [
        'It is one of the group of house-museums in the old quarter. It opened in 2005 and moved to its present building in 2012.',
        'This house once belonged to Saeed Al Taweel Al Shamsi. He was a tawash, a pearl trader.'
      ],
      religious: null,
      highlights: ['Traditional dress and jewellery'],
      hours: { summary: 'Closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Closed at present', how: ['See Bait Al Naboodah instead.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30 minutes when open',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The Heritage Joint Ticket is still valid for the other old-town museums.']
    },
    {
      id: 'al-qasimia-school-museum', name: 'Al Qasimia School – Museum of Education', nativeName: 'المدرسة القاسمية - متحف التعليم',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'heritage'],
      approx: true, coords: [25.3582, 55.3858],
      tagline: 'Where formal schooling in Sharjah began.',
      overview: [
        'Old desks, books, photographs and the voices of former pupils bring back the first formal school in the emirate.'
      ],
      history: [
        'The story begins with Al Eslah, a school that Sheikh Mohammad bin Ali Al Mahmood founded in 1935. The pearl trade broke down, and money became scarce. Then Sheikh Sultan bin Saqr took over the costs, and in the 1940s the school was named Al Qasimia after him.',
        'Until then children had learned mainly with a religious teacher, who taught them the Qur\'an, reading and writing. Here they sat in classes, and later teachers came from other Arab countries. Many people who served the young state after 1971 had begun in schools like this one.',
        'It is thought to be the first regular school in the country. The restored school opened as Sharjah\'s newest museum on 29 January 2025.'
      ],
      religious: null,
      highlights: ['Restored classrooms', 'Pupils\' memories'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children aged 2–12', how: ['Buy at the door. A Heritage Joint Ticket (AED 20) covers the old-town museums.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Covered by the Heritage Joint Ticket. The map pin is approximate.']
    },
    {
      id: 'souq-al-arsah', name: 'Souq Al Arsah', nativeName: 'سوق العرصة',
      region: 'sharjah', city: 'Sharjah', categories: ['shopping', 'heritage'],
      coords: [25.3585, 55.3837], 
      tagline: 'One of the oldest markets in the Emirates.',
      overview: [
        'Under a palm-frond roof, small shops with old wooden doors sell antiques, silver, coffee pots, daggers, pashminas and souvenirs.',
        'It is quiet and relaxed, and there is a traditional coffee house for a rest.'
      ],
      history: [
        'Camel caravans once unloaded in the open space (arsah) here, and goods were traded with Iran and India. It is often called the oldest market in the UAE. Its age is given as about 180 or 200 years.',
        'Traders brought rice, spices, cloth, wood and coffee from the boats on the Creek. Bedouin came with dates, charcoal, butter and animals. A roof of palm leaves kept out the sun, and the doors could be locked at night. Men met in the small coffee house to hear the news.',
        'The souq was restored in the 1990s and again as one of the first parts of the Heart of Sharjah project.'
      ],
      religious: null,
      highlights: ['Antiques and Bedouin silver', 'Old coffee house'],
      hours: { summary: 'Usually 9:00 – 13:00 and 16:30 – 21:00; Friday evening only', details: [], note: 'Individual shops vary.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Heart of Sharjah, near the Corniche. Free museum parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Ask the age of an "antique"; many pieces are new. Bargain politely.']
    },
    {
      id: 'sharjah-archaeology-museum', name: 'Sharjah Archaeology Museum', nativeName: 'متحف الشارقة للآثار',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'archaeology'],
      coords: [25.3481, 55.4239], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Archaeology_Museum',
      tagline: 'The golden bridle of Mleiha and far more.',
      overview: [
        'Finds from digs across the emirate are laid out in order, from Stone Age tools to the coming of Islam. The gold horse bridle from Mleiha is the star.',
        'Models and films make it easy to follow, even for children.'
      ],
      history: [
        'For a long time people believed that little had happened in this desert before oil and pearls. Digs in Sharjah proved the opposite. At Jebel Faya stone tools show that early humans were here more than 120,000 years ago. At Jebel Buhais, Mleiha and Dibba graves, houses and a fort from later times came to light.',
        'Excavations in Sharjah have been going on since 1973, when a team from Iraq came as the first. The emirate set up its own team in 1993 under Professor Sabah Jasim.',
        'In the same year the museum was opened. Four years later it got more room and moved to its present building in Halwan in May 1997.',
        'It is regarded as the first museum in the UAE that is only for archaeology. The halls follow time, from the Stone Age to the centuries just before Islam, so a visit here is a good start before you drive out to Mleiha.'
      ],
      religious: null,
      highlights: ['Gold bridle from Mleiha', 'Early South Arabian inscriptions', 'Little Archaeologist hall for children'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children; AED 25 with the Science Museum', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Rashid bin Saqr Al Qasimi Street, Al Abar, near Cultural Square.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['See it before you visit Mleiha.']
    },
    {
      id: 'sharjah-science-museum', name: 'Sharjah Science Museum', nativeName: 'متحف الشارقة العلمي',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'entertainment'],
      coords: [25.3496, 55.4249], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Science_Museum',
      tagline: 'Push, pull and see what happens.',
      overview: [
        'Around fifty hands-on exhibits explain electricity, sound, movement and the human body, with live demonstrations and a small planetarium.'
      ],
      history: [
        'It opened in 1996 next to the Archaeology Museum.'
      ],
      religious: null,
      highlights: ['Live science shows', 'Interactive exhibits'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 25 adults, AED 15 children, joint with the Archaeology Museum', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Abar, near Cultural Square.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Ask for the times of the demonstrations when you arrive.']
    },
    {
      id: 'sharjah-aquarium-maritime-museum', name: 'Sharjah Aquarium & Maritime Museum', nativeName: 'مربى الشارقة للأحياء المائية والمتحف البحري',
      region: 'sharjah', city: 'Al Khan', categories: ['museums', 'nature'], featured: true,
      coords: [25.3307, 55.3586], 
      tagline: 'Local sea life next door to the dhows that crossed it.',
      overview: [
        'The aquarium has 21 tanks with about a hundred species from the Gulf and the Gulf of Oman, including reef sharks, rays, seahorses and clownfish. It also nurses injured sea turtles.',
        'The Maritime Museum beside it displays real wooden dhows, pearl divers\' tools and natural Gulf pearls.'
      ],
      history: [
        'The Maritime Museum began in the old quarter on 9 April 2003. The aquarium opened in June 2008 in Al Khan, and the museum moved here beside it in 2009.',
        'In the middle of the hall stands Al Samaa, a large pearl-diving ship. One of the oldest pearls in the world is shown too; it was found in an old cemetery on the coast of Sharjah.'
      ],
      religious: null,
      highlights: ['Walk-through tunnel', 'Shark feeding on some days', 'Traditional dhows', 'Gulf pearls'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Friday and Sunday hours differ between official pages; call +971 6 528 5288.' },
      tickets: { required: true, price: 'Joint ticket AED 25 adults, AED 15 children; Maritime Museum alone AED 10', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Meena Street, Al Khan.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Al Khan beach and Al Qasba are a short drive away.']
    },
    {
      id: 'al-mahatta-museum', name: 'Al Mahatta Museum', nativeName: 'متحف المحطة',
      region: 'sharjah', city: 'Sharjah', categories: ['museums', 'heritage'],
      coords: [25.3459, 55.3959], wiki: 'https://en.wikipedia.org/wiki/Al_Mahatta_Museum',
      status: 'closed',
      notice: 'Closed until further notice according to the Sharjah Museums Authority (checked November 2026). No reopening date has been given.',
      tagline: 'The first airport in the Emirates.',
      overview: [
        'The old airfield terminal, with its tower and hangar, holds early aeroplanes and explains how passengers stopped here on the way from London to India.'
      ],
      history: [
        'In the early 1930s planes could not fly far without a stop. Britain needed a place on the coast for its route to India. The rulers of other towns refused, and in July 1932 Sheikh Sultan bin Saqr of Sharjah agreed.',
        'On 5 October 1932 the aircraft "Hanno" of the British company Imperial Airways landed here, on the way between India and Britain. It was the first airport of the region. A fort-like rest house was built for the passengers, and it is called the first hotel in the country.',
        'At first the passengers slept in tents. Later the rest house had bedrooms, a dining room and guards on the walls. The film Air Outpost of 1937 shows a night there. In the Second World War the Royal Air Force used the field, and from 1951 it was the home of the Trucial Oman Scouts. A cinema for the soldiers was among the first in the region.',
        'The airfield worked until 1977, when the new Sharjah International Airport opened. The main road beside it was once the runway. The museum opened on 14 March 2000.'
      ],
      religious: null,
      highlights: ['Historic aircraft', '1930s rest house'],
      hours: { summary: 'Closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Closed at present', how: ['Check the Museums Authority website.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'King Abdul Aziz Street, Al Qasimia.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour when open',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The building can still be seen from the street.']
    },
    {
      id: 'sharjah-discovery-centre', name: 'Sharjah Discovery Centre', nativeName: 'مركز الاستكشاف بالشارقة',
      region: 'sharjah', city: 'Airport Road', categories: ['museums', 'entertainment'],
      coords: [25.313888, 55.528592],
      status: 'closed',
      notice: 'Closed until further notice according to the Sharjah Museums Authority (checked November 2026). No reopening date has been given.',
      tagline: 'Learning through play, for children aged 3 to 12.',
      overview: [
        'When open, children can drive small cars on a road, build a house, play with water and present the news in a TV studio.'
      ],
      history: [
        'It opened in March 1999.'
      ],
      religious: null,
      highlights: ['Drive Town', 'Water World'],
      hours: { summary: 'Closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Closed at present', how: ['Check the Museums Authority website.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Dhaid Road, near Sharjah International Airport.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours when open',
      dress: 'Casual and comfortable.',
      tips: ['Take children to the Science Museum or the aquarium instead.']
    },
    {
      id: 'sharjah-classic-cars-museum', name: 'Sharjah Classic Cars Museum', nativeName: 'متحف الشارقة للسيارات القديمة',
      region: 'sharjah', city: 'Airport Road', categories: ['museums'],
      coords: [25.318, 55.5258], 
      tagline: 'A hundred motor cars from the age of chrome.',
      overview: [
        'About a hundred cars, from the 1910s to the 1980s, shine in one big hall: Rolls-Royces, Mercedes, American cruisers and a few that belonged to the ruling family.'
      ],
      history: [
        'It opened in 2008 beside the old-car club near the airport. The cars belong to the collection of the Ruler of Sharjah. In 2013 the museum was renewed and opened again.'
      ],
      religious: null,
      highlights: ['1934 Rolls-Royce Phantom', 'Cars from every decade of the 20th century'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'It was closed for maintenance for part of 2025; call before a special trip.' },
      tickets: { required: true, price: 'About AED 10 adults, AED 5 children', how: ['Buy at the door.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Dhaid Road, next to Sharjah International Airport.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['A good stop on the way to the Desert Park.']
    },
    {
      id: 'house-of-wisdom-sharjah', name: 'House of Wisdom', nativeName: 'بيت الحكمة',
      region: 'sharjah', city: 'University City', categories: ['museums', 'modern'],
      coords: [25.318279, 55.505817], 
      tagline: 'A floating roof over a library of the future.',
      overview: [
        'A huge flat roof seems to hover over a glass library with more than 300,000 books, quiet courtyards, a café and a machine that prints and binds a book while you wait.',
        'Outside stands The Scroll, a tall spiral sculpture by Gerry Judah.'
      ],
      history: [
        'Sharjah was the UNESCO World Book Capital in 2019. To mark this, Foster + Partners designed the library, and it opened in December 2020. The name recalls the great library of Baghdad.',
        'Its wide roof reaches 15 metres beyond the walls and gives shade. Beside it stands The Scroll by the British artist Gerry Judah, a sculpture of 79 tons that was unveiled in April 2019.'
      ],
      religious: null,
      highlights: ['The Scroll sculpture', 'Reading rooms around courtyards'],
      hours: { summary: 'About Monday – Thursday 8:00 – 20:00; Saturday – Sunday 10:00 – 19:00', details: [], note: 'Hours differ between sources and Friday opening is unclear. Call +971 6 594 0000.' },
      tickets: { required: false, price: 'Free', how: ['Some services need a membership.'], links: [{ label: 'Official site', url: 'https://houseofwisdom.ae/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Near Sharjah International Airport.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon light', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The café is a calm place to work.']
    },
    {
      id: 'sharjah-planetarium', name: 'Sharjah Planetarium & Astronomy Academy', nativeName: 'أكاديمية الشارقة لعلوم وتكنولوجيا الفضاء والفلك',
      region: 'sharjah', city: 'University City', categories: ['museums', 'entertainment'],
      coords: [25.285, 55.4608], 
      tagline: 'One of the largest planetariums in the region.',
      overview: [
        'Shows on a giant dome take you through the planets and stars. Around it are exhibits on space and a garden about the cosmos and the Qur\'an, and there is an observatory.'
      ],
      history: [
        'The centre opened in 2015 as part of the University of Sharjah.'
      ],
      religious: null,
      highlights: ['Dome shows', 'Public observing nights'],
      hours: { summary: 'Shows Monday – Thursday and Saturday at set times', details: [], note: 'Show times change; check the university page.' },
      tickets: { required: true, price: 'About AED 20 adults, AED 10 children aged 4–12 (older listing)', how: ['Book on the University of Sharjah website.'], links: [{ label: 'Show times and booking', url: 'https://www.sharjah.ac.ae/SSAH/Planetarium-Showtime-Booking' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'University City.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1.5–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Children under four are not admitted to shows.']
    },
    {
      id: 'sharjah-mosque', name: 'Sharjah Mosque', nativeName: 'مسجد الشارقة',
      region: 'sharjah', city: 'Al Tay', categories: ['religious'], muslimSite: true, featured: true,
      coords: [25.241, 55.5705], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Mosque',
      tagline: 'The largest mosque in the emirate, white against the desert.',
      overview: [
        'Domes, minarets and gardens spread over a huge site beside the Emirates Road. The complex can hold about 25,000 worshippers with its courtyards and gardens.',
        'Visitors have their own gates, walkways, a small museum, a shop and a café with a view of the mosque.'
      ],
      history: [
        'Work began in 2014, and Sheikh Sultan bin Muhammad Al Qasimi opened the mosque on 10 May 2019. It cost about 300 million dirhams.',
        'With room for about 25,000 people it is the largest mosque in the emirate. Before that, King Faisal Mosque was the largest.',
        'Visitors of any religion may come in. They have paths of their own, so that the people at prayer are not disturbed. At night the lit domes can be seen from the desert road from far away.'
      ],
      religious: ['An active mosque. Muslims may join all prayers; visitors of other faiths are welcome in the visitor areas outside prayer times.'],
      highlights: ['Central dome 45 metres high', 'Gold and stone calligraphy', 'Night lighting'],
      hours: { summary: 'Open daily for prayer; visiting times outside prayers', details: [], note: 'We could not confirm a current tour timetable.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Junction of Emirates Road (E611) and Mleiha Road.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Sunset', duration: '1 hour',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['It is on the way from Sharjah or Dubai to Mleiha.']
    },
    {
      id: 'al-noor-mosque-sharjah', name: 'Al Noor Mosque', nativeName: 'مسجد النور',
      region: 'sharjah', city: 'Al Majaz', categories: ['religious'], muslimSite: true,
      coords: [25.3348, 55.3871], wiki: 'https://en.wikipedia.org/wiki/Al_Noor_Mosque_(Sharjah)',
      tagline: 'Ottoman domes mirrored in Khalid Lagoon.',
      overview: [
        'Thirty-four domes rise in steps above the lagoon in the Turkish Ottoman style. In February, during the Sharjah Light Festival, the whole mosque becomes a screen of colour.'
      ],
      history: [
        'The mosque stands on Khalid Lagoon and opened in 2005. It follows the Ottoman style, with the Blue Mosque in Istanbul as its model, and has 34 domes.',
        'It was built under the patronage of Sheikha Jawaher, the wife of the Ruler, Sheikh Sultan bin Muhammad Al Qasimi. The domes rise step by step to a large one in the middle, as in the great mosques of Istanbul. Two slim minarets stand beside it. In the evening the white building is lit and is mirrored in the lagoon, which makes it one of the most photographed places in Sharjah.',
        'It was the first mosque in Sharjah to offer regular visits for non-Muslims. The free tours are led by the Sharjah Centre for Cultural Communication.'
      ],
      religious: ['An active mosque with room for about 1,800 worshippers.'],
      highlights: ['Cascade of domes', 'Reflection in the lagoon'],
      hours: { summary: 'Guided visits for non-Muslims at 10:00, usually Monday and Thursday', details: [], note: 'Days differ between sources; ask the Sharjah Centre for Cultural Communication.' },
      tickets: { required: false, price: 'Free', how: ['Arrive 10 minutes early.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Buhaira Corniche, Al Majaz.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Walk along the lagoon to Al Noor Island afterwards.']
    },
    {
      id: 'king-faisal-mosque-sharjah', name: 'King Faisal Mosque', nativeName: 'مسجد الملك فيصل',
      region: 'sharjah', city: 'Al Soor', categories: ['religious'], muslimSite: true,
      coords: [25.3495, 55.3873], wiki: 'https://en.wikipedia.org/wiki/King_Faisal_Mosque,_Sharjah',
      tagline: 'A gift from Saudi Arabia in the heart of the city.',
      overview: [
        'Its two slim minarets and wide prayer hall overlook Al Ittihad Square. Before Sharjah Mosque was built, it was the largest in the emirate, with room for about 16,000 people.'
      ],
      history: [
        'In the 1980s Sharjah was growing fast, and the old small mosques no longer had room for everyone on Fridays. Work on a new large mosque began in 1984. The architect Abdul Rahman Al Junaidi chose clean lines and almost no decoration, with one small dome between two simple minarets.',
        'It opened in 1987 and is named after King Faisal of Saudi Arabia, who is remembered for his support of the emirate.',
        'Many people think that Saudi Arabia paid for it. The King Faisal Foundation has said that it had no part in the cost or the planning. The plain style had an effect on later buildings in the country.',
        'On the second floor is the office of Islamic affairs, with a library of almost 7,000 books on Islamic history and thought.',
        'It has room for more than 16,000 people. For over 30 years it was the largest mosque in Sharjah, until Sharjah Mosque opened in 2019.'
      ],
      religious: ['An active Friday mosque, open to Muslims for all prayers.'],
      highlights: ['Large prayer hall', 'Islamic library'],
      hours: { summary: 'Open for the five daily prayers', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'King Faisal Street, Al Ittihad Square.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '20–30 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['The Blue Souk is a few minutes\' walk away.']
    },
    {
      id: 'al-noor-island', name: 'Al Noor Island', nativeName: 'جزيرة النور',
      region: 'sharjah', city: 'Al Majaz', categories: ['nature', 'entertainment'], featured: true,
      coords: [25.3342, 55.3848], wiki: 'https://en.wikipedia.org/wiki/Al_Noor_Island',
      tagline: 'Butterflies, sculpture and lights on a small green island.',
      overview: [
        'A footbridge leads to an island garden in Khalid Lagoon with sculptures, a literature pavilion and thousands of plants. The golden butterfly house has hundreds of tropical butterflies.',
        'After dark the paths and trees are lit in changing colours.'
      ],
      history: [
        'The authority Shurooq turned the island in Khalid Lagoon into a park for 80 million dirhams. The Ruler of Sharjah opened it in mid-December 2015, and he also gave butterflies for the butterfly house.',
        'In 2026 the island celebrated its tenth birthday. By then more than 500 events had been held here.'
      ],
      religious: null,
      highlights: ['Butterfly House', 'Evening lights', 'Torus sculpture'],
      hours: { summary: 'Daily 9:00 – 23:00 or later; Butterfly House until 18:00', details: [], note: '' },
      tickets: { required: true, price: 'About AED 35 for the island, AED 50 with the Butterfly House', how: ['Buy at the bridge or online; prices are from resellers.'], links: [{ label: 'Official site', url: 'https://www.alnoorisland.ae/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Khalid Lagoon, Buhaira Corniche.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'An hour before sunset', duration: '1.5–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Go before 18:00 to see the butterflies, then stay for the lights.']
    },
    {
      id: 'al-majaz-waterfront', name: 'Al Majaz Waterfront', nativeName: 'واجهة المجاز المائية',
      region: 'sharjah', city: 'Al Majaz', categories: ['entertainment', 'nature'],
      coords: [25.327326, 55.387508], 
      tagline: 'Sharjah\'s favourite evening out, beside a musical fountain.',
      overview: [
        'Restaurants, lawns, a mini-golf course, a children\'s splash park and a train line the edge of Khalid Lagoon. The fountain shoots water 100 metres high in evening shows.'
      ],
      history: [
        'The park was rebuilt as a family waterfront in 2011–2012. An amphitheatre on a small island nearby opened in 2014.'
      ],
      religious: null,
      highlights: ['Sharjah Fountain shows', 'Family restaurants', 'Splash park in warm months'],
      hours: { summary: 'Always open; shows and restaurants in the evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Jamal Abdul Nasser Street, Khalid Lagoon.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['It hosts one of the main New Year fireworks in Sharjah.']
    },
    {
      id: 'al-qasba', name: 'Al Qasba', nativeName: 'القصباء',
      region: 'sharjah', city: 'Al Khan', categories: ['entertainment'],
      coords: [25.3228, 55.3767], wiki: 'https://en.wikipedia.org/wiki/Al_Qasba',
      tagline: 'A quiet canal with cafés and boat rides.',
      overview: [
        'Cafés, play areas and an art centre line a canal about one kilometre long that joins Khalid and Al Khan lagoons. Small boats take visitors along the water in the evening.'
      ],
      history: [
        'The canal was dug to join the two lagoons Khalid and Al Khan, and the Ruler of Sharjah opened it in the early 2000s.',
        'For years a big wheel, the Eye of the Emirates, turned beside the water. In 2018 it was moved to Al Montazah Parks.'
      ],
      religious: null,
      highlights: ['Canal boats', 'Maraya Art Centre'],
      hours: { summary: 'Always open; busiest from late afternoon', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Taawun Street area, near the Dubai border.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Good for a calm dinner with children.']
    },
    {
      id: 'al-montazah-parks', name: 'Al Montazah Parks', nativeName: 'حدائق المنتزه',
      region: 'sharjah', city: 'Al Majaz', categories: ['entertainment'],
      coords: [25.343, 55.3804], 
      tagline: 'Rides, slides and the Eye of the Emirates wheel.',
      overview: [
        'A family amusement park and a small water park called Pearls Kingdom share an island in Khalid Lagoon, with gentle rides and good value for younger children.'
      ],
      history: [
        'The park, once called Al Jazeera Park, was rebuilt and reopened under its new name in the 2010s.'
      ],
      religious: null,
      highlights: ['Pearls Kingdom water park', 'Eye of the Emirates wheel'],
      hours: { summary: 'Usually afternoons and evenings; water park in daytime', details: [], note: 'Hours change by season and some days are for women only. Check first.' },
      tickets: { required: true, price: 'Price depends on day and age', how: ['Check the park\'s site for current offers.'], links: [{ label: 'Official site', url: 'https://www.almontazah.ae/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Arouba Street, Al Majaz.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '3–4 hours',
      dress: 'Modest swimwear in the water park.',
      tips: ['Older children may prefer the bigger parks in Dubai.']
    },
    {
      id: 'al-heera-beach', name: 'Al Heera Beach', nativeName: 'شاطئ الحيرة',
      region: 'sharjah', city: 'Al Heera', categories: ['coast'],
      coords: [25.381378, 55.400742],
      tagline: 'Sharjah\'s remade seafront, long and family-friendly.',
      overview: [
        'Three and a half kilometres of beach with a walking and cycling path, restaurants, sports courts and play areas.'
      ],
      history: [
        'The old shore of the Al Heera district, once home to poets and pearl divers, was redeveloped and opened in 2022–2023.'
      ],
      religious: null,
      highlights: ['Cycling track', 'Beach cafés'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Sultan Al Awal Street, towards Ajman.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Modest swimwear; bikinis are not allowed on public beaches in Sharjah.',
      tips: ['Come at sunset, when it is liveliest.']
    },
    {
      id: 'wasit-wetland-centre', name: 'Wasit Wetland Centre', nativeName: 'مركز واسط للأراضي الرطبة',
      region: 'sharjah', city: 'Wasit', categories: ['nature'],
      coords: [25.366, 55.464], wiki: 'https://en.wikipedia.org/wiki/Wasit_Nature_Reserve',
      tagline: 'Herons and flamingos behind glass in the middle of town.',
      overview: [
        'A former rubbish dump has become a wetland where hundreds of species of birds have been recorded. The low building, half underground, has long windows onto the aviaries and hides over the lakes.'
      ],
      history: [
        'This green place was once a rubbish dump. Sharjah cleaned it and replanted it; one report says the work began in 2005.',
        'The centre opened in 2015 and was designed by X-Architects. In May 2019 the reserve became a Ramsar wetland of international importance, and in the same year the architecture won an Aga Khan Award.'
      ],
      religious: null,
      highlights: ['Aviaries seen from a glass gallery', 'Bird hides'],
      hours: { summary: 'Daily except Tuesday; hours vary by season', details: [], note: 'We could not confirm the current timetable. Check with the environment authority (EPAA).' },
      tickets: { required: true, price: 'Small entry fee, about AED 15 adults', how: ['Pay at the desk.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Ramtha, off Sheikh Mohammed bin Zayed Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Winter mornings', duration: '1–1.5 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bring binoculars from November to March.']
    },
    {
      id: 'sharjah-desert-park', name: 'Sharjah Desert Park & Arabia\'s Wildlife Centre', nativeName: 'منتزه الصحراء بالشارقة',
      region: 'sharjah', city: 'Al Batayih', categories: ['nature', 'museums'], featured: true,
      coords: [25.2836, 55.6966], 
      tagline: 'Meet the animals of Arabia, leopard included.',
      overview: [
        'Arabia\'s Wildlife Centre keeps more than 100 species native to the peninsula in indoor and outdoor areas, among them the very rare Arabian leopard, wolves, baboons, snakes and desert foxes.',
        'One ticket also covers a natural history and botanical museum and a children\'s farm.'
      ],
      history: [
        'The museum opened in 1995 and the wildlife centre in 1999. Its breeding programmes help to save endangered Arabian species.'
      ],
      religious: null,
      highlights: ['Arabian leopards', 'Night-animal hall', 'Children\'s farm'],
      hours: { summary: 'Saturday – Wednesday 9:00 – 17:30; Thursday from 11:00; Friday from 14:00; closed Tuesday', details: [], note: 'Hours are from recent visitor guides; confirm with EPAA.' },
      tickets: { required: true, price: 'AED 15 adults, AED 5 aged 12–16; under 12s free', how: ['Pay at the gate; carry cash.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Dhaid Road (E88), interchange 9, about 25 minutes from Sharjah.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '3 hours',
      dress: 'Casual and comfortable.',
      tips: ['It is mostly indoors, so it works on hot days.']
    },
    {
      id: 'sharjah-safari', name: 'Sharjah Safari', nativeName: 'سفاري الشارقة',
      region: 'sharjah', city: 'Al Dhaid', categories: ['nature', 'entertainment'], featured: true,
      coords: [25.2339, 55.9535], 
      tagline: 'The largest safari park outside Africa.',
      overview: [
        'Eight square kilometres of planted savannah hold rhinos, giraffes, elephants, lions and more, arranged by African region. Guides drive you through in buses or private vehicles.',
        'The basic ticket covers only a walk in the first area, so choose Silver or Gold to see the big animals.'
      ],
      history: [
        'Sheikh Sultan bin Muhammad Al Qasimi opened the safari on 17 February 2022 after years of work. It lies in Al Bridi reserve near Al Dhaid and covers about 8 square kilometres. It is called the largest safari park outside Africa.',
        'More than 100,000 African acacia trees were planted here. Since a decree of 2018 nothing may be done in the reserve that harms nature.'
      ],
      religious: null,
      highlights: ['White and black rhinos', 'Guided drives through African landscapes'],
      hours: { summary: 'Season only (since 21 September 2026): daily 8:30 – 18:00', details: [], note: 'Closed in summer. The last safari drives leave in the early afternoon.' },
      tickets: { required: true, price: 'From AED 40 (walk), AED 120 (Silver) and AED 275 (Gold); children less', how: ['Prices are from the last published list; check when booking.'], links: [{ label: 'Official site', url: 'https://sharjahsafari.ae/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Near Al Dhaid, about 45 minutes from Sharjah by the E88.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Morning, November – March', duration: '4–5 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Arrive before 11:00 to be sure of a safari drive.']
    },
    {
      id: 'buhais-geology-park', name: 'Buhais Geology Park', nativeName: 'حديقة جبل بحيص الجيولوجية',
      region: 'sharjah', city: 'Al Madam', categories: ['museums', 'nature', 'archaeology'],
      coords: [25.0194, 55.7968], wiki: 'https://en.wikipedia.org/wiki/Buhais_Geology_Park',
      tagline: 'Sea urchin-shaped domes on a 65-million-year-old seabed.',
      overview: [
        'Five shiny round pavilions, inspired by fossil sea urchins, explain how the mountains rose from the sea floor. A short walk outside passes real fossils and ancient graves.'
      ],
      history: [
        'The rocks here tell a story that began at least 93 million years ago.',
        'People came much later. The hill beside the park has one of the oldest burial grounds in the country, used from the Stone Age. The Ruler of Sharjah opened the park on 20 January 2020.'
      ],
      religious: null,
      highlights: ['Fossils in the rock', '3D film about the region\'s geology'],
      hours: { summary: 'Daily except Monday or Tuesday; hours vary', details: [], note: 'We could not confirm the current closing day. Check with EPAA before driving out.' },
      tickets: { required: true, price: 'Small entry fee, about AED 15 adults', how: ['Pay at the desk.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'E55, between Mleiha and Al Madam, about 50 minutes from Sharjah or Dubai.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Combine it with Mleiha, 15 minutes north.']
    },
    {
      id: 'rain-room-sharjah', name: 'Rain Room', nativeName: 'غرفة المطر',
      region: 'sharjah', city: 'Al Majarrah', categories: ['museums', 'entertainment'], featured: true,
      coords: [25.3656, 55.3931], wiki: 'https://en.wikipedia.org/wiki/Rain_Room',
      tagline: 'Walk through a downpour and stay dry.',
      overview: [
        'Sensors stop the falling water wherever you stand, so you move through a dark room of rain without getting wet. It is a work of art by the group Random International.'
      ],
      history: [
        'The artists\' group Random International made the work in 2012. It was first shown at the Barbican in London, then in New York in 2013, in Shanghai in 2015 and in Los Angeles until 2017.',
        'In Sharjah it found its first permanent home. The Sharjah Art Foundation opened it at the end of April 2018, in Al Majarrah.'
      ],
      religious: null,
      highlights: ['Timed visits in small groups'],
      hours: { summary: 'Saturday – Thursday 9:00 – 21:00; Friday 16:00 – 22:00', details: [], note: 'Check for maintenance days when you book.' },
      tickets: { required: true, price: 'AED 25 adults, AED 15 students', how: ['Book a time online; weekends sell out.'], links: [{ label: 'Sharjah Art Foundation', url: 'https://www.sharjahart.org/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Majarrah, near the Museum of Islamic Civilization.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '15–20 minutes inside',
      dress: 'Light, plain colours; dark shiny clothes and heels can confuse the sensors.',
      tips: ['Walk slowly, or you will get wet.']
    },
    {
      id: 'blue-souk-sharjah', name: 'Blue Souk (Central Souq)', nativeName: 'السوق المركزي (السوق الأزرق)',
      region: 'sharjah', city: 'Al Soor', categories: ['shopping'], featured: true,
      coords: [25.3468, 55.3839], wiki: 'https://en.wikipedia.org/wiki/Sharjah_Central_Souq',
      tagline: 'Two blue-tiled halls full of gold and carpets.',
      overview: [
        'Six hundred shops fill two long buildings with blue tiles and wind towers. The ground floor is mostly gold; upstairs you find carpets, antiques, pashminas and curios.'
      ],
      history: [
        'Sheikh Sultan bin Muhammad Al Qasimi wanted a new market in the traditional Islamic style. The British architects Michael Lyle & Partners drew the plans, and it was completed in 1978.',
        'The two long buildings are joined by bridges and hold more than 600 shops. The blue tiles on the walls gave the market its name. It appears on the five-dirham note.',
        'Twenty wind towers rise above the vaulted roofs. They recall the time before electricity, when such towers caught the breeze and sent it down into the houses. Gold and jewellery are sold on the ground floor, and carpets, old silver and crafts upstairs. The market opened only a few years after the founding of the UAE and became a sign of the new Sharjah.'
      ],
      religious: null,
      highlights: ['Persian and Afghan carpets', 'Gold jewellery', 'Blue-tiled façade'],
      hours: { summary: 'About 9:00 – 13:00 and 16:00 – 23:00; Friday from late afternoon', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Corniche Road, beside Khalid Lagoon.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Carpet prices here are often lower than in Dubai. Take your time and bargain.']
    },
    {
      id: 'souq-al-jubail', name: 'Souq Al Jubail', nativeName: 'سوق الجبيل',
      region: 'sharjah', city: 'Al Jubail', categories: ['shopping'],
      coords: [25.3495, 55.3794], 
      tagline: 'A clean, cool market for fish, fruit and dates.',
      overview: [
        'A large domed building brings the city\'s fish, meat, fruit and vegetable sellers under one air-conditioned roof. Prices are fair, and restaurants will cook your fish.'
      ],
      history: [
        'It opened in 2015 to replace the older open markets near the port.'
      ],
      religious: null,
      highlights: ['Dates and honey', 'Fresh Gulf fish'],
      hours: { summary: 'Daily, morning until late evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Corniche Street, near Al Jubail bus station.', transport: 'Next to the main bus station, with buses to and from Dubai.' },
      bestTime: 'Morning', duration: '45 minutes',
      dress: 'Casual and comfortable.',
      tips: ['Traders offer samples of dates; ask for the current season\'s crop.']
    },
    {
      id: 'sahara-centre-sharjah', name: 'Sahara Centre', nativeName: 'صحارى سنتر',
      region: 'sharjah', city: 'Al Nahda', categories: ['shopping', 'entertainment'],
      coords: [25.2979, 55.3744], wiki: 'https://en.wikipedia.org/wiki/Sahara_Centre',
      tagline: 'The big mall on the Dubai border.',
      overview: [
        'Hundreds of shops, a cinema and Adventureland, an indoor funfair, make this a favourite with families from both cities.'
      ],
      history: [
        'It opened in 2002 and has been enlarged since.'
      ],
      religious: null,
      highlights: ['Adventureland', 'Wide choice of food'],
      hours: { summary: 'Monday – Thursday 10:00 – 23:00; Friday – Sunday until midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.saharacentre.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'Al Nahda Road. Four hours of free parking.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Avoid the border roads at rush hour.']
    },
    {
      id: 'city-centre-al-zahia', name: 'City Centre Al Zahia', nativeName: 'سيتي سنتر الزاهية',
      region: 'sharjah', city: 'Al Zahia', categories: ['shopping', 'entertainment'],
      coords: [25.3169, 55.4557], 
      tagline: 'The largest mall in the northern emirates.',
      overview: [
        'Around 360 shops, a cinema, a big Carrefour and family attractions in a bright modern building.'
      ],
      history: [
        'It opened in March 2021.'
      ],
      religious: null,
      highlights: ['International fashion brands', 'Play areas for children'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.citycentrealzahia.com/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Mohammed bin Zayed Road and University City Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Easy to reach on the way to the airport or University City.']
    },
    {
      id: 'al-dhaid-fort-oasis', name: 'Al Dhaid Fort, Falaj & Souq Sharia\'t', nativeName: 'حصن الذيد وسوق شريعة الذيد',
      region: 'sharjah', city: 'Al Dhaid', categories: ['heritage', 'museums', 'shopping'],
      coords: [25.2833, 55.8833], wiki: 'https://en.wikipedia.org/wiki/Al_Dhaid',
      tagline: 'An oasis town given back its fort, water channel and market.',
      overview: [
        'The restored fort is a small museum about the oasis, falconry and local traditions. Beside it run the old falaj channel and a new market built the traditional way, with 33 shops, cafés and a camel track.',
        'The Al Dhaid Wildlife Museum, a short walk away, uses screens and virtual reality to explain desert animals.'
      ],
      history: [
        'Al Dhaid grew around its falaj, a stop for caravans crossing the peninsula. The fort is said to have been built in 1750.',
        'The Ruler of Sharjah had the fort restored and the project widened: the falaj and the farms were brought back to life too. The channel runs for 1,500 metres.',
        'The fort reopened in February 2022; the market, the wildlife museum and Al Mudarissa Tower opened on 7 February 2026.'
      ],
      religious: null,
      highlights: ['Fort museum', 'Ancient falaj', 'Souq Sharia\'t Al Dhaid'],
      hours: { summary: 'Fort: Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: [], note: 'Hours are from visitor guides.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'About 45 minutes from Sharjah by the E88.', transport: 'Etihad Rail passenger trains stop at Al Dhaid; a car is easiest.' },
      bestTime: 'November – March', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['A natural stop between Sharjah and the east coast.']
    },
    {
      id: 'fili-fort-heritage', name: 'Fili Fort & Heritage Village', nativeName: 'حصن فيلي',
      region: 'sharjah', city: 'Al Madam', categories: ['heritage', 'shopping'],
      coords: [25.0053, 55.9233], wiki: 'https://en.wikipedia.org/wiki/Fili_Fort',
      tagline: 'A caravan fort, newly restored, with a farm and souq.',
      overview: [
        'The fort guarded a water channel on the caravan route. After restoration you can see its tower, store rooms and a model of how the falaj worked. A heritage market and a petting farm are next to it.'
      ],
      history: [
        'Before there were roads, travellers between the two coasts stopped in Fili. The fort is thought to have been built around 1850 from earth and local stone, with roofs of palm wood. A falaj brought water to the farms.',
        'The fort has been on the ICESCO list of Islamic World heritage since 2024. The Ruler of Sharjah opened the restored fort on 15 February 2026, with a heritage market of 16 shops and a new road of about 5.5 km.'
      ],
      religious: null,
      highlights: ['Falaj model', 'Heritage souq', 'Petting farm for children'],
      hours: { summary: 'Not confirmed; usually morning and late afternoon', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'A new road links it with Al Watan Road (E84) near Mleiha.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Add it to a day in Mleiha.']
    },
    {
      id: 'wadi-al-helo', name: 'Wadi Al Helo', nativeName: 'وادي الحلو',
      region: 'sharjah', city: 'Wadi Al Helo', categories: ['heritage', 'nature', 'archaeology'],
      coords: [24.9916, 56.2187], wiki: 'https://en.wikipedia.org/wiki/Wadi_Al_Helo',
      tagline: 'The "sweet valley" where copper was once worked.',
      overview: [
        'A watchtower, stone houses and old farms sit in a mountain valley on the way to Kalba. Archaeologists found copper workshops here from the Bronze Age.',
        'Rock carvings and old wells are scattered along the valley.'
      ],
      history: [
        'Wadi Al Helo shows the earliest proof of metalwork in southeastern Arabia. Copper was melted here from the end of the Stone Age and in the Bronze Age, more than 4,000 years ago. Archaeologists from Tübingen in Germany and from Sharjah found workshops, hammers and anvils.',
        'The copper, which was very pure, was sent on to other places, among them Tell Abraq, Kalba and Umm Al Nar. Much later a watchtower was built at the entrance of the valley.',
        'The valley is a protected area and is on the UAE\'s tentative list for UNESCO.'
      ],
      religious: null,
      highlights: ['Restored watchtower and village', 'Mountain scenery'],
      hours: { summary: 'Open area; visit in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Sharjah–Kalba road (E102), before the long tunnel.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Never enter the valley floor when rain is forecast.']
    },
    {
      id: 'khorfakkan-beach-corniche', name: 'Khor Fakkan Beach & Corniche', nativeName: 'شاطئ وكورنيش خورفكان',
      region: 'sharjah', city: 'Khor Fakkan', categories: ['coast'], featured: true,
      coords: [25.3615, 56.3487], wiki: 'https://en.wikipedia.org/wiki/Khor_Fakkan',
      tagline: 'Three kilometres of golden sand below the mountains.',
      overview: [
        'A curved bay with calm blue water, lawns, play areas, cafés and a cycle path. Boats go out to Shark Island for snorkelling, and there are jet skis and parasailing.'
      ],
      history: [
        'The bay is the best natural harbour on this side of the mountains. Its name is often explained as the creek of two jaws, after the two arms of rock around the water. Medieval travellers, among them Ibn Battuta, described a pretty town with markets, palm gardens and running water.',
        'Ships from here traded with India. When the Portuguese attacked in 1507, their leader wrote of large houses and rich merchants. Later Persians, Omanis and the Al Qasimi fought for the coast.',
        'The town belongs to Sharjah although Fujairah surrounds it. A container port was opened in 1979, and it matters to the whole country because ships do not have to pass the Strait of Hormuz. A new road through the mountains in 2019 made the trip from Sharjah much shorter.'
      ],
      religious: null,
      highlights: ['Family beach', 'Boat trips and diving', 'Mountain backdrop'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'About 1 hour 15 minutes from Sharjah or Dubai by the Sharjah–Khor Fakkan road (E99) through the mountain tunnels.', transport: 'Intercity buses run from Sharjah to Khor Fakkan; a car is much more useful for the sights.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Modest swimwear; bikinis are not allowed on the public beach.',
      tips: ['Weekends are very busy; arrive before 10:00.']
    },
    {
      id: 'khorfakkan-amphitheatre-waterfall', name: 'Khor Fakkan Amphitheatre & Waterfall', nativeName: 'مدرج وشلال خورفكان',
      region: 'sharjah', city: 'Khor Fakkan', categories: ['modern', 'entertainment'],
      coords: [25.368, 56.3473], 
      tagline: 'Roman-style arches facing the sea, with a waterfall beside them.',
      overview: [
        'A stone theatre with more than 3,500 seats looks over the bay. Next to it a 45-metre man-made waterfall runs down the mountain and is lit after dark.'
      ],
      history: [
        'Sheikh Sultan bin Muhammad Al Qasimi opened the complex on 14 December 2020. The theatre is new, but it follows the Roman style and has room for 3,600 people.',
        'At the opening the film "Khorfakkan" was shown. It tells of the Portuguese attack of 1507 and is based on a book by the Ruler himself. Thousands of people came in the first week.'
      ],
      religious: null,
      highlights: ['Evening lights on the waterfall', 'Concerts and shows in season'],
      hours: { summary: 'Outside always visible; waterfall mostly in the evening', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free to see; shows are ticketed', how: ['Check event dates before you travel.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'On Khor Fakkan Corniche. About 1 hour 15 minutes from Sharjah or Dubai by the Sharjah–Khor Fakkan road (E99) through the mountain tunnels.', transport: 'Intercity buses run from Sharjah to Khor Fakkan; a car is much more useful for the sights.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The viewing windows at the top of the waterfall are open only at times.']
    },
    {
      id: 'khorfakkan-fort-resistance-monument', name: 'Khor Fakkan Fort & Resistance Monument', nativeName: 'حصن خورفكان ونصب المقاومة',
      region: 'sharjah', city: 'Khor Fakkan', categories: ['heritage', 'museums'],
      coords: [25.320678, 56.340602],
      tagline: 'The town that stood up to a Portuguese fleet.',
      overview: [
        'Hisn Khor Fakkan is a museum about the east coast, from Bronze Age graves to the pearl and dhow trade. The nearby monument remembers the people killed when the Portuguese attacked in 1507.'
      ],
      history: [
        'In 1507 Portuguese ships under Afonso de Albuquerque attacked Khor Fakkan on their way to Hormuz, and the town was sacked. The Portuguese later built a fort of their own here, in about 1620. By 1666 it was a ruin.',
        'Albuquerque described a large town with good houses, where rich merchants from India lived. He had expected it to give up. The people armed themselves on the beach instead. The film "Khorfakkan" and the monument remember this resistance.',
        'The fort you see today follows a different building. That one was put up in the 1940s and pulled down in 1985. It was rebuilt and opened as a museum on 13 April 2019.'
      ],
      religious: null,
      highlights: ['Finds from local tombs', 'Story of the 1507 invasion'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: 'partial', price: 'Fort AED 10 adults, AED 5 children; monument free', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Near the south end of the bay. About 1 hour 15 minutes from Sharjah or Dubai by the Sharjah–Khor Fakkan road (E99) through the mountain tunnels.', transport: 'Intercity buses run from Sharjah to Khor Fakkan; a car is much more useful for the sights.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The hike to Al Rabi Tower (2–3 hours) starts close by.']
    },
    {
      id: 'al-rafisah-dam', name: 'Al Rafisah Dam', nativeName: 'سد الرفيصة',
      region: 'sharjah', city: 'Khor Fakkan', categories: ['nature', 'entertainment'], featured: true,
      coords: [25.3488, 56.3113], wiki: 'https://en.wikipedia.org/wiki/Al_Rafisah_Dam',
      tagline: 'A jade-green lake in the mountains, with kayaks and ducks.',
      overview: [
        'Rent a kayak or pedal boat, walk the 730-metre lakeside path, or have lunch with a view of the bare mountains. There is a small waterfall, play areas and a stairway to a hilltop tower.',
        'It is the start of the trail up to Al Suhub.'
      ],
      history: [
        'The dam was built in the 1980s across Wadi Shie. The rest area opened in 2018–2019.'
      ],
      religious: null,
      highlights: ['Boat hire', 'Lakeside restaurant', 'Migrating birds'],
      hours: { summary: 'Daily; boats in daylight', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free; boats are paid', how: ['Pay at the jetty.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Beside the Sharjah–Khor Fakkan road, just before the town.', transport: 'Intercity buses run from Sharjah to Khor Fakkan; a car is much more useful for the sights.' },
      bestTime: 'November – March', duration: '1.5–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Stop here early, before the weekend crowds.']
    },
    {
      id: 'shees-park', name: 'Shees Park', nativeName: 'حديقة شيص',
      region: 'sharjah', city: 'Shees', categories: ['nature'],
      coords: [25.2931, 56.236], wiki: 'https://en.wikipedia.org/wiki/Shees_Park',
      tagline: 'A green terrace garden in a mountain village.',
      overview: [
        'Steps climb through terraces to a viewpoint above the village, past a 25-metre man-made waterfall, picnic places and a play area.',
        'An easy 1.8-km loop follows the old water channels and palm gardens of Wadi Shees.'
      ],
      history: [
        'The village of Shees has been farmed for centuries, with falaj channels that carry the water. The park beside it was built in eight months, and the Ruler of Sharjah opened it in October 2020.',
        'Wadi Shees is on the ICESCO list of Islamic World heritage. In December 2026 UN Tourism named Shees one of the 49 Best Tourism Villages of the year.'
      ],
      religious: null,
      highlights: ['Waterfall and terraces', 'Falaj and palm groves'],
      hours: { summary: 'Daily, morning to late evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Off the Sharjah–Khor Fakkan road (E99), about an hour from Sharjah.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Respect the privacy of the village houses.']
    },
    {
      id: 'al-suhub-rest-house', name: 'Al Suhub Rest House', nativeName: 'استراحة السحب',
      region: 'sharjah', city: 'Khor Fakkan', categories: ['nature', 'modern'],
      coords: [25.3605, 56.3239], wiki: 'https://en.wikipedia.org/wiki/Al_Suhub_Rest_House',
      tagline: 'Coffee among the clouds, 600 metres up.',
      overview: [
        'A round, glass-walled building on a mountain top gives wide views over Khor Fakkan, the port and the Gulf of Oman. In winter, clouds sometimes drift below you.'
      ],
      history: [
        'It opened in 2021 with a new road of about 5.6 km climbing up from the town.'
      ],
      religious: null,
      highlights: ['Circular viewing terrace', 'Hiking trail from Al Rafisah Dam'],
      hours: { summary: 'Daily, usually morning until late evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Steep but paved road from Khor Fakkan.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Sunrise or before sunset', duration: '1 hour',
      dress: 'Casual and comfortable.',
      tips: ['Bring a jacket in winter; it is windy.', 'At busy times you may have to wait for the road to clear.']
    },
    {
      id: 'bait-sheikh-saeed-kalba', name: 'Bait Sheikh Saeed bin Hamad Al Qasimi', nativeName: 'بيت الشيخ سعيد بن حمد القاسمي',
      region: 'sharjah', city: 'Kalba', categories: ['heritage', 'museums'],
      approx: true, coords: [25.0797, 56.3573],
      tagline: 'A seaside ruler\'s house of the 1900s.',
      overview: [
        'The restored house of Kalba\'s former ruler has rooms around a courtyard with weapons, coins, instruments and household objects.'
      ],
      history: [
        'The house was built between 1898 and 1901, right across from the fort, for Sheikh Saeed bin Hamad Al Qasimi. Kalba was then governed by its own branch of the Al Qasimi family. The affairs of the town and its surroundings were run from here until 1937, the year he died.',
        'In 1936 Britain recognised Kalba as a state of its own, and in return Sheikh Saeed let it build a spare landing ground for planes on the way to India. He died suddenly in April 1937. His son was only about 12 years old, so his widow Aisha acted quickly to keep the town safe. For a time Barut, a slave whom the family trusted, ran daily affairs. In the early 1950s Kalba was joined with Sharjah again.',
        'The house is built of coral stone and plaster, with a tower, a courtyard and wooden doors. It first opened as a museum in 1999. After another restoration it opened again in April 2021.'
      ],
      religious: null,
      highlights: ['Traditional wind-cooled rooms', 'Kalba Fort opposite'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 16:00 – 20:00', details: ['Saturday – Thursday 8:00 – 20:00', 'Friday 16:00 – 20:00'], note: 'Shorter hours in Ramadan; closed on the first day of each Eid and on the Day of Arafah.' },
      tickets: { required: true, price: 'AED 10 adults, AED 5 children', how: ['Buy at the door.'], links: [{ label: 'Sharjah Museums Authority', url: 'https://www.sharjahmuseums.ae/en-US' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Kalba, opposite the fort. The pin is approximate.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Visit together with Kalba Fort.']
    },
    {
      id: 'kalba-fort', name: 'Kalba Fort', nativeName: 'حصن كلباء',
      region: 'sharjah', city: 'Kalba', categories: ['heritage'],
      coords: [25.0807, 56.3578], wiki: 'https://en.wikipedia.org/wiki/Kalba',
      tagline: 'The old guard of the southern coast.',
      overview: [
        'A restored fort with round towers stands near the sea in the old part of Kalba. It is a short stop on a drive along the east coast.'
      ],
      history: [
        'A Portuguese force took a fort here in the 1620s and rebuilt it, as part of a chain that guarded the sea road to Hormuz. Within a few decades the Imams of Oman drove the Portuguese from this coast.',
        'The fort that stands here now is believed to have been built around 1745 and added to in about 1820. It defended the town and its palm gardens, and a watchtower looked out over the beach. In the 20th century its walls fell into ruin.',
        'Sheikh Sultan bin Muhammad Al Qasimi had it restored as a museum. It opened in April 2021 together with the house of Sheikh Saeed across the road.'
      ],
      religious: null,
      highlights: ['Round towers and cannon'],
      hours: { summary: 'Outside visible at all times; opening of the inside not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Sheikh Saeed bin Hamad Al Qasimi Road, Kalba, 15 minutes south of Fujairah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '20–30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The corniche and beach are close by.']
    },
    {
      id: 'khor-kalba-mangrove', name: 'Khor Kalba Mangrove Centre', nativeName: 'مركز خور كلباء لأشجار القرم',
      region: 'sharjah', city: 'Kalba', categories: ['nature'], featured: true,
      coords: [25.0132, 56.3616], wiki: 'https://en.wikipedia.org/wiki/Kalba',
      tagline: 'The oldest mangrove forest in Arabia.',
      overview: [
        'Tall grey mangroves shelter turtles, rays, crabs and the very rare Arabian collared kingfisher. A visitor centre shaped like sea-urchin shells explains the forest and looks after injured turtles.',
        'Boardwalks lead over the creek, and kayak trips can be booked.'
      ],
      history: [
        'This is described as the oldest mangrove forest in the UAE. The area became a reserve in 2012, and on 10 March 2013 it was listed under the Ramsar Convention as a wetland of international importance, with about 1,494 hectares.',
        'The visitor centre opened to the public in 2021. The design of its buildings was inspired by the shell of a sea urchin, and turtles are cared for here too.'
      ],
      religious: null,
      highlights: ['Arabian collared kingfisher', 'Boardwalk and bird hide', 'Kayaking'],
      hours: { summary: 'Tuesday – Thursday and Sunday about 9:00 – 18:30; Friday from 14:00; Saturday from 11:00; closed Monday', details: [], note: 'Hours are from visitor guides; confirm with EPAA.' },
      tickets: { required: true, price: 'About AED 15 adults; under 12s free', how: ['Pay at the desk.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'South of Kalba, near the Oman border.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Winter mornings', duration: '1.5–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Rising tide is best for kayaking.']
    },
    {
      id: 'hanging-gardens-kalba', name: 'The Hanging Gardens, Kalba', nativeName: 'الحدائق المعلقة كلباء',
      region: 'sharjah', city: 'Kalba', categories: ['nature'], featured: true,
      coords: [24.9878, 56.2995],
      tagline: 'A mountain of green terraces with a long waterfall.',
      overview: [
        'More than 100,000 trees grow on terraces that climb a mountainside, around a wide man-made waterfall and a restaurant. Paths and a small train take visitors around.'
      ],
      history: [
        'The park, on an area of about 1.6 million square feet, opened in late 2024 beside the Sharjah–Kalba road.'
      ],
      religious: null,
      highlights: ['Terraced gardens', 'Waterfall', 'Restaurant with a view'],
      hours: { summary: 'Daily; opening times not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Sharjah–Kalba road (E102), about 10 minutes before Kalba.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1.5 hours',
      dress: 'Casual and comfortable.',
      tips: ['A pleasant stop with children between Wadi Al Helo and Kalba.']
    },
    {
      id: 'dibba-al-hisn', name: 'Dibba Al Hisn', nativeName: 'دبا الحصن',
      region: 'sharjah', city: 'Dibba Al Hisn', categories: ['heritage', 'coast'],
      coords: [25.617744, 56.268933], wiki: 'https://en.wikipedia.org/wiki/Dibba_Al-Hisn',
      tagline: 'A small harbour town with a very long history.',
      overview: [
        'The smallest of the three towns called Dibba has a corniche, a fish market, a man-made island promenade and the remains of its old fort area.',
        'A salted fish festival is held here most years in late summer.'
      ],
      history: [
        'Dibba was one of the great markets of Arabia before Islam. People have lived here since the Stone Age.',
        'Dibba was known for a yearly fair to which merchants came from India, China and both sides of the Gulf. Soon after the death of the Prophet Muhammad (peace be upon him) a great battle was fought in this plain, and the town needed a long time to recover. In the 17th century the Portuguese held the harbour for some decades.',
        'The digging began in 2004, after a local resident found a piece of old pottery in the garden. Archaeologists have found a rich tomb here from about the 1st century, with glass and ivory from Rome and India.',
        'From 2020 to 2023 they also uncovered the walls and bastions of a Portuguese fort. The site was added to the UAE\'s tentative list for UNESCO World Heritage.'
      ],
      religious: null,
      highlights: ['Fish market', 'Al Hisn Island promenade'],
      hours: { summary: 'Always open', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'About 1 hour 45 minutes from Sharjah; 25 minutes north of Al Aqah.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Boats for the Musandam coast leave from the Dibba area; take your passport.']
    },
    {
      id: 'ajman-museum', name: 'Ajman Museum (Ajman Fort)', nativeName: 'متحف عجمان',
      region: 'ajman', city: 'Ajman', categories: ['museums', 'heritage'], featured: true,
      coords: [25.4134, 55.4453], wiki: 'https://en.wikipedia.org/wiki/Ajman_Museum',
      tagline: 'A fort that was home, then police station, then museum.',
      overview: [
        'Wind towers, carved doors and coral walls surround a courtyard full of old boats and palm-frond huts. Rooms show weapons, manuscripts, a traditional market, pearl diving and police history.',
        'Pottery and jewellery from graves at Al Muwaihat go back about 5,000 years.'
      ],
      history: [
        'The fort dates from the late 18th century. British ships destroyed it, and it was built up again in the 1820s. In 1920 the headman of the neighbouring village of Al Heera seized it.',
        'The ruler Humaid bin Abdulaziz won the fort back. Soon afterwards he quarrelled with the British over a paper that had set a slave free, and he refused to pay a fine. Their ships fired at the fort until one tower fell and a second was badly damaged, and then he paid.',
        'It was the Ruler\'s residence until 1970 and then the police headquarters, until about 1978. After that it was restored for three years. Most sources say the museum opened in 1981; others give 1991.',
        'The walls are of coral stone and gypsum, and a wind tower cools the rooms. One hall shows graves from Al Muwaihat. Workers found that Bronze Age tomb by chance in 1986 while digging a trench for pipes.'
      ],
      religious: null,
      highlights: ['Wind tower', 'Finds from Al Muwaihat', 'Recreated old souq'],
      hours: { summary: 'Saturday – Thursday 8:00 – 20:00; Friday 14:30 – 20:00', details: [], note: 'Call 06 711 6675 before a Friday or holiday visit.' },
      tickets: { required: 'partial', price: 'Ajman announced free entry to all its museums until the end of 2026; a small fee may return in 2027', how: ['Ask at the entrance.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Central square, Al Bustan.', transport: 'Buses from Dubai and Sharjah, then a short taxi ride.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The Gold Souq and Saleh Souq are close by.']
    },
    {
      id: 'al-zorah-nature-reserve', name: 'Al Zorah Nature Reserve', nativeName: 'محمية الزوراء الطبيعية',
      region: 'ajman', city: 'Al Zorah', categories: ['nature', 'coast'], featured: true,
      coords: [25.4328, 55.4878], wiki: 'https://en.wikipedia.org/wiki/Al_Zorah',
      tagline: 'Paddle through mangroves ten minutes from the city.',
      overview: [
        'A tidal creek winds through a million square metres of natural mangroves. About 58 kinds of birds have been seen here, including flamingos, herons and egrets.',
        'The water is calm, so guided kayak trips suit beginners.'
      ],
      history: [
        'Al Zorah was once an empty sandy island among mangroves. In 2004 the Ruler of Ajman made it a nature reserve by decree.',
        'On 27 September 2016 its 195 hectares became a Ramsar wetland of international importance, the seventh in the UAE. The reserve is part of the Al Zorah waterfront, which has a marina, beaches and an 18-hole golf course.'
      ],
      religious: null,
      highlights: ['Guided kayaking', 'Flamingos in winter'],
      hours: { summary: 'Open area; tours by booking', details: [], note: '' },
      tickets: { required: 'partial', price: 'Reserve free; kayak tours are paid', how: ['Book with a licensed operator listed by Visit Ajman.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'North of Ajman city, off Al Ittihad Street.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Early morning or sunset, October – April', duration: '2 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Trips depend on the tide, so check the time when booking.']
    },
    {
      id: 'ajman-corniche-beach', name: 'Ajman Corniche & Beach', nativeName: 'كورنيش وشاطئ عجمان',
      region: 'ajman', city: 'Ajman', categories: ['coast'],
      coords: [25.4193, 55.4428], wiki: 'https://en.wikipedia.org/wiki/Ajman',
      tagline: 'White sand and an easy evening walk.',
      overview: [
        'A four-kilometre promenade with a sandy public beach, cafés and shisha places. Families picnic on the sand at weekends and there is a sheltered pool for swimming.'
      ],
      history: [
        'Al Murabbaa Watchtower on the seafront was built in the 1930s to guard the town and restored in 2000.'
      ],
      religious: null,
      highlights: ['Public beach', 'Al Murabbaa Watchtower'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Humaid bin Rashid Al Nuaimi Street.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Quieter and cheaper than the beaches in Dubai.']
    },
    {
      id: 'ajman-dhow-yard', name: 'Ajman Dhow Yard', nativeName: 'حوض بناء السفن في عجمان',
      region: 'ajman', city: 'Ajman', categories: ['heritage'],
      approx: true, coords: [25.4085, 55.456],
      tagline: 'Wooden ships still built by eye and hand.',
      overview: [
        'On the north bank of the creek, craftsmen shape large wooden dhows with simple tools and few drawings. The yard also makes fibreglass racing boats.'
      ],
      history: [
        'Dhows carried pearls, dates and timber for centuries. This is one of the largest dhow-building yards left in the world.',
        'The craft is passed down in families. The National wrote about a boat builder who had once dived for pearls and still worked here with his sons at 85. Today boats are made of fibreglass too, and building only with wood is in danger of dying out.'
      ],
      religious: null,
      highlights: ['Boats in every stage of building'],
      hours: { summary: 'Working yard; best on weekday mornings', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'North side of Ajman Creek, across from the Fish Market. The map pin is approximate.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '30–45 minutes',
      dress: 'Closed shoes; there are nails and tools on the ground.',
      tips: ['It is a place of work: ask before entering or taking photos.']
    },
    {
      id: 'sheikh-zayed-mosque-ajman', name: 'Sheikh Zayed Mosque, Ajman', nativeName: 'مسجد الشيخ زايد عجمان',
      region: 'ajman', city: 'Ajman', categories: ['religious'], muslimSite: true,
      coords: [25.416994, 55.489368],
      tagline: 'White marble with blue and gold domes.',
      overview: [
        'One of the largest mosques in Ajman has a white exterior, decorated domes and tall minarets. It is most beautiful when it is lit after sunset.'
      ],
      history: [
        'It opened in 2018 and is named after Sheikh Zayed bin Sultan, the first President of the UAE.',
        'Sheikh Zayed ruled Abu Dhabi from 1966 and led the young country from 1971 until his death in 2004. Mosques in several emirates carry his name, among them the great white mosque in Abu Dhabi and those of Fujairah and Ras Al Khaimah.'
      ],
      religious: ['An active Friday mosque, open to Muslims for all prayers. Other visitors should ask permission before going in.'],
      highlights: ['Painted domes', 'Evening lighting'],
      hours: { summary: 'Open for the five daily prayers', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Khalifa bin Zayed Street.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'After sunset', duration: '30 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Avoid the Friday noon prayer if you only want to look.']
    },
    {
      id: 'masfout-museum-castle', name: 'Masfout Museum & Castle', nativeName: 'متحف وقلعة مصفوت',
      region: 'ajman', city: 'Masfout', categories: ['museums', 'heritage'],
      coords: [24.8198, 56.0977], wiki: 'https://en.wikipedia.org/wiki/Masfout',
      tagline: 'Mountain history in one of the world\'s best tourism villages.',
      overview: [
        'In a cool valley near Hatta, a restored fort tells the story of the area from the Stone Age to the union of the Emirates. A small castle looks down from the hill at the edge of the village.',
        'The area has walking trails, honey farms and quiet roads for cycling.'
      ],
      history: [
        'Masfout was once a lonely mountain village that lived from its own means. Bandits raided it. A former Ruler of Ajman is remembered for protecting it and for setting up a school.',
        'The castle was built in the 19th century and restored in the late 1940s. It now holds the museum.',
        'In October 2025 UN Tourism named Masfout one of its Best Tourism Villages, chosen from 270 villages in 65 countries. In February 2026 the new Masfout Gate opened.'
      ],
      religious: null,
      highlights: ['Museum in the old fort', 'Hilltop castle', 'Mountain trails'],
      hours: { summary: 'Daily 8:00 – 20:00; Friday 8:00 – 12:00 and 15:00 – 20:00', details: [], note: '' },
      tickets: { required: 'partial', price: 'Ajman announced free entry to all its museums until the end of 2026; a small fee may return in 2027', how: ['Ask at the entrance.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'About 90 minutes from Ajman, close to Hatta. Use a route that stays inside the UAE.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '2 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Combine it with Hatta, 10 minutes away.']
    },
    {
      id: 'al-manama-museum', name: 'Al Manama Museum & Fort', nativeName: 'متحف وحصن المنامة',
      region: 'ajman', city: 'Al Manama', categories: ['museums', 'heritage'],
      approx: true, coords: [25.3266, 55.9929],
      tagline: 'A palm-shaded fort in Ajman\'s inland oasis.',
      overview: [
        'Seven large rooms display weapons, Bedouin jewellery and handicrafts inside a 20th-century fort with a guard tower and well.',
        'The white-stone Hassa Buweid Castle, built in 1976, stands on a hill in a nearby village.'
      ],
      history: [
        'The fort dates from the time of Sheikh Rashid bin Humaid Al Nuaimi, who ruled from 1928 to 1981. For a time it held a small museum with weapons, Bedouin jewellery and crafts.',
        'It was then developed into a museum with 13 rooms and a central courtyard. Sheikh Ammar bin Humaid Al Nuaimi, Crown Prince of Ajman, opened it in October 2026.'
      ],
      religious: null,
      highlights: ['Bedouin silver', 'Falaj-watered palms', 'Hassa Buweid Castle'],
      hours: { summary: 'About 8:00 – 17:00; not officially confirmed', details: [], note: '' },
      tickets: { required: 'partial', price: 'Ajman announced free entry to all its museums until the end of 2026; a small fee may return in 2027', how: ['Ask at the entrance.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'About one hour from Ajman city by the E88. The map pin is approximate.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['This Manama is a town in Ajman, not the capital of Bahrain.']
    },
    {
      id: 'city-centre-ajman', name: 'City Centre Ajman', nativeName: 'سيتي سنتر عجمان',
      region: 'ajman', city: 'Al Jurf', categories: ['shopping', 'entertainment'],
      coords: [25.3997, 55.4791], wiki: 'https://en.wikipedia.org/wiki/City_Centre_Ajman',
      tagline: 'The emirate\'s main mall.',
      overview: [
        'Fashion, electronics, a large Carrefour, a cinema and a children\'s play centre in one place.'
      ],
      history: [
        'It opened on 1 December 1998. From July 2016 it was rebuilt, and in December 2017 a new wing with 39 shops was opened.'
      ],
      religious: null,
      highlights: ['Hypermarket', 'Cinema'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.citycentreajman.com/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Al Jurf, off the E11.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Parking is easier in the morning.']
    },
    {
      id: 'ajman-fish-market', name: 'Ajman Fish Market', nativeName: 'سوق السمك عجمان',
      region: 'ajman', city: 'Al Rashidiya', categories: ['shopping'],
      coords: [25.4004, 55.4535],
      tagline: 'A loud auction at six, then grilled fish.',
      overview: [
        'The day\'s catch is laid out near the creek, and small kitchens nearby will clean, spice and grill what you buy.'
      ],
      history: [
        'Fishing has fed Ajman for centuries, and the evening auction keeps the old way of selling alive.'
      ],
      religious: null,
      highlights: ['Evening auction from 18:00', 'Fish grilled to order'],
      hours: { summary: 'Daily 7:00 – 13:30 and 17:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Rashid bin Saeed Al Maktoum Street, by the creek.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Evening', duration: '1 hour',
      dress: 'Closed shoes; the floor is wet.',
      tips: ['Parking is hard to find, so arrive before the auction.']
    },
    {
      id: 'saleh-souq', name: 'Saleh Souq', nativeName: 'سوق صالح',
      region: 'ajman', city: 'Al Nakhil', categories: ['shopping', 'heritage'],
      approx: true, coords: [25.4143, 55.4437],
      tagline: 'Palm-frond roofs and patient tailors.',
      overview: [
        'This rebuilt traditional market has timber beams and small shops for cloth, clothes, pashminas and gifts. It is known for tailoring.'
      ],
      history: [
        'This is probably the oldest market in Ajman. It began with about ten small shops. People say that a man named Saleh built the first of them and gave the market its name.',
        'The municipality had it renewed for 7 million dirhams, and it grew to more than 80 shops. The market is part of a heritage walk from the Corniche to Ajman Museum.'
      ],
      religious: null,
      highlights: ['Tailors and textiles', 'Evening atmosphere'],
      hours: { summary: 'Morning and evening; liveliest after sunset', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ajman', url: 'https://visit-ajman.ae/en/' }] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Sheikh Humaid bin Rashid Al Nuaimi Street. The map pin is approximate.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Bargaining is normal here.']
    },
    {
      id: 'umm-al-quwain-museum', name: 'Umm Al Quwain National Museum (Al Ali Fort)', nativeName: 'متحف أم القيوين الوطني',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['museums', 'heritage'], featured: true,
      coords: [25.5842, 55.5707], wiki: 'https://en.wikipedia.org/wiki/Umm_Al_Quwain_Fort',
      tagline: 'The old ruler\'s fort at the tip of the peninsula.',
      overview: [
        'Rooms around a courtyard hold weapons, furniture and important finds from Ed-Dur and Tell Abraq, including coins, glass and jewellery.',
        'The streets around it still have a few ruined coral houses.'
      ],
      history: [
        'The ruling Al Mualla family belongs to the Al Ali tribe. By tradition the tribe lived on Al Sinniyah Island first and crossed to the mainland when the fresh water there ran out. Newer digs suggest that people lived in the town area some 700 years ago.',
        'Sheikh Rashid bin Majid built the fort in 1768 as the home of the ruling family, and the town grew up around it. The family lived here until 1969. Then it was a police station.',
        'The fort stands where the long peninsula is narrow, so it could watch both the sea and the lagoon. Its walls are of coral and beach stone, and a town wall with towers once closed the land side.',
        'It opened as a museum in 2000. Later it was restored for nine years and opened again in 2015. The museum keeps finds from Ed-Dur and Tell Abraq, among them two falcon statues without heads.'
      ],
      religious: null,
      highlights: ['Finds from Ed-Dur', 'Ruler\'s majlis'],
      hours: { summary: 'Not officially published', details: [], note: 'Call the Department of Tourism and Archaeology on 06 765 6665 first.' },
      tickets: { required: 'partial', price: 'About AED 4–5 in older guides', how: ['Pay at the entrance.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Old town. Umm Al Quwain is about 40 minutes from Dubai by the E11 or E311.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Go on a weekday morning.']
    },
    {
      id: 'ed-dur', name: 'Ed-Dur', nativeName: 'موقع الدور الأثري',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['archaeology'],
      coords: [25.5222, 55.6261], wiki: 'https://en.wikipedia.org/wiki/Ed-Dur',
      status: 'check',
      notice: 'This is a protected archaeological site without regular opening hours. Ask the Department of Tourism and Archaeology on 06 765 6665 about access before you go.',
      tagline: 'A Roman-era port with a temple to the sun.',
      overview: [
        'Low walls, tombs, a square fort and a small temple mark one of the largest ancient towns on the Gulf coast. Roman glass and coins show how widely it traded.'
      ],
      history: [
        'It flourished in the 1st century BC and 1st century AD and was linked with Mleiha inland. It was probably an important port. Some researchers think it is Omana, a port named in ancient writings, but this is not certain.',
        'An Iraqi team was the first to dig here, in 1973–74. In the late 1980s Belgian archaeologists found a temple. An inscription in Aramaic, mostly damaged, has one clear word: Shamash, the name of the sun god.',
        'About 500 tombs were found too, with pearls, iron, pottery and glass. The site is on the UAE\'s tentative list for UNESCO.'
      ],
      religious: null,
      highlights: ['Temple of the sun god Shamash', 'Square fort'],
      hours: { summary: 'By arrangement', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Beside the E11, facing Khor Al Beidah.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '45 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['See the finds in the Umm Al Quwain museum.']
    },
    {
      id: 'tell-abraq', name: 'Tell Abraq', nativeName: 'تل أبرق',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['archaeology'],
      coords: [25.4875, 55.552], wiki: 'https://en.wikipedia.org/wiki/Tell_Abraq',
      status: 'check',
      notice: 'The site is fenced and research continues here. We could not confirm public opening hours.',
      tagline: 'Two thousand years of life in one mound.',
      overview: [
        'A tall mound on the border with Sharjah hides a massive round fortress tower and a communal tomb where hundreds of people were buried.'
      ],
      history: [
        'People lived here from the Bronze Age, about 2500 to 2200 BC, through the Iron Age. It was once on the coast and traded with Mesopotamia, Bahrain and the Indus Valley. It was probably one of the main places of Magan, a land named in Sumerian texts.',
        'It had a round tower about 40 metres wide. Next to it is a round tomb with the bones of more than 300 people. It was never robbed, because it had been covered by layers of earth since about 2000 BC.',
        'A team from Copenhagen led by Daniel Potts dug here from 1989 to 1998. They found ivory combs, some still lying at the back of the skulls.'
      ],
      religious: null,
      highlights: ['Bronze Age tower', 'Umm an-Nar period tomb'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Near the E11, on the border with Sharjah.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Finds are shown in the museums of Umm Al Quwain and Sharjah.']
    },
    {
      id: 'falaj-al-mualla-fort', name: 'Falaj Al Mualla Fort', nativeName: 'حصن فلج المعلا',
      region: 'umm-al-quwain', city: 'Falaj Al Mualla', categories: ['heritage', 'museums'],
      coords: [25.352, 55.8502], wiki: 'https://en.wikipedia.org/wiki/Falaj_Al_Mualla',
      tagline: 'Guardian of an oasis between red dunes.',
      overview: [
        'Two round and two square towers stand at the corners of this well-restored fort, with three watchtowers nearby. Inside is a small museum about the oasis.'
      ],
      history: [
        'The fort was built about 1825 by the Ruler Abdullah bin Rashid Al Mualla, some 30 kilometres inland from the coast. It protected farms watered by the falaj.',
        'The oasis lies in a wide valley among dunes. It was first called Falaj Al Ali, after the tribe that settled Umm Al Quwain, and it gave dates and fruit to the people of the coast. Three watchtowers, in the east, west and north, stood around the gardens, because the water was worth defending. The fort is square, with towers at the corners and a mosque beside it.',
        'The restoration lasted from 2009 to 2015. The fort now holds a museum.'
      ],
      religious: null,
      highlights: ['Four corner towers', 'Watchtowers in the palm groves'],
      hours: { summary: 'Saturday – Thursday 8:00 – 14:00 and 15:00 – 20:00; Friday 15:00 – 20:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['Phone 06 748 5381.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'About 45 km from Umm Al Quwain city by the E55.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The road crosses beautiful red dunes.']
    },
    {
      id: 'al-sinniyah-island', name: 'Al Sinniyah Island', nativeName: 'جزيرة السينية',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['nature', 'archaeology'], featured: true,
      coords: [25.6057, 55.6083], wiki: 'https://en.wikipedia.org/wiki/Siniyah_Island',
      tagline: 'Gazelles, cormorants and a Christian monastery older than most mosques.',
      overview: [
        'The largest island of the emirate shelters gazelles, turtles and one of the biggest colonies of Socotra cormorants in the country.',
        'Archaeologists have found a monastery and a pearling town here. You need a boat to reach it, and there are no shops or toilets.'
      ],
      history: [
        'The monastery was announced on 3 November 2022. Tests on its foundations point to the years between 534 and 656, and it was in use until about the mid-8th century. It is the second one found in the UAE, after Sir Bani Yas.',
        'The monastery had a church, a dining hall, water tanks, an oven for the bread of the service and small rooms for the monks. Next to it stood a large building with two courtyards, perhaps the house of a bishop. Nothing was burned or broken by force. Christians and Muslims seem to have lived side by side here until the place was left.',
        'The pearling town next to it, announced in 2023, is the oldest known in the Gulf. The houses stood close together, and piles of oyster shells and diving weights were found in them. Researchers think this may have been the centre of the lost town and region of Tu\'am, but no inscription with the name has been found.'
      ],
      religious: null,
      highlights: ['Birds and gazelles', 'Monastery and pearling town'],
      hours: { summary: 'Daily in daylight', details: [], note: 'Excavation areas may be closed.' },
      tickets: { required: 'partial', price: 'Island free; boat trips are paid', how: ['Ask the Umm Al Quwain Marine Club, 06 766 6644.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'By boat from Umm Al Quwain.', transport: 'Boat trip with a local club.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Take water, sun protection and shoes for wading.', 'Keep away from nesting birds.']
    },
    {
      id: 'khor-al-beidah', name: 'Khor Al Beidah Mangroves', nativeName: 'خور البيضاء',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['nature', 'coast'],
      coords: [25.58772, 55.64298],
      tagline: 'A shallow lagoon full of birds and silence.',
      overview: [
        'Mangroves, mudflats and sandbanks spread between the mainland and the islands. Kayaks and paddle boards can be hired, and thousands of wading birds rest here in winter.'
      ],
      history: [
        'The lagoon fed people for thousands of years. A 7,000-year-old fishing camp was found on nearby Akab Island. Its people went out in boats to catch tuna and used hooks made of shell.',
        'French archaeologists also found a mound of dugong bones there, built between 3500 and 3200 BC, with the skulls all facing east. It is the oldest known ritual place in Arabia.'
      ],
      religious: null,
      highlights: ['Kayaking', 'Crab plover and flamingos'],
      hours: { summary: 'Open area; trips by booking', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free; kayak hire is paid', how: ['Book with a local water-sports centre.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Umm Al Quwain is about 40 minutes from Dubai by the E11 or E311.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Plan around high tide; at low tide you may have to walk your kayak.']
    },
    {
      id: 'dreamland-aqua-park', name: 'Dreamland Aqua Park', nativeName: 'دريم لاند أكوا بارك',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['entertainment'],
      coords: [25.5893, 55.6598], 
      tagline: 'Old-school slides, big lawns and low prices.',
      overview: [
        'One of the oldest and largest water parks in the country has more than 30 rides, a wave pool, a high-salinity pool and shady gardens for picnics.'
      ],
      history: [
        'The park opened in 1997, when there were very few water parks in the country. The press called it the largest in the world at that time. It has been a family favourite ever since.'
      ],
      religious: null,
      highlights: ['Kamikaze slide', 'Lazy river', 'Overnight camping'],
      hours: { summary: 'About 10:00 – 18:00', details: [], note: 'Hours vary by season and some days are for women or families only. Check first.' },
      tickets: { required: true, price: 'From about AED 150–200; often discounted online', how: ['Compare the official site with ticket sellers.'], links: [{ label: 'Official site', url: 'https://www.dreamlanduae.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'E11, north of Umm Al Quwain.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'October – May', duration: 'Full day',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Weekdays are very quiet.']
    },
    {
      id: 'umm-al-quwain-corniche', name: 'Umm Al Quwain Corniche', nativeName: 'كورنيش أم القيوين',
      region: 'umm-al-quwain', city: 'Umm Al Quwain', categories: ['coast'],
      coords: [25.5846, 55.5576], wiki: 'https://en.wikipedia.org/wiki/Umm_Al_Quwain',
      tagline: 'The calmest seafront in the Emirates.',
      overview: [
        'A long walkway, soft sand and a few cafés face the open sea on the west side of the peninsula. It is a place to slow down.'
      ],
      history: [
        'The town\'s name is often explained as "mother of two powers", for its strength on land and at sea.'
      ],
      religious: null,
      highlights: ['Quiet public beach', 'Sunset'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Sharjah International (SHJ) or Dubai International (DXB)', road: 'Umm Al Quwain is about 40 minutes from Dubai by the E11 or E311.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon', duration: '1–2 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['There are few lifeguards, so stay near the shore.']
    },
    {
      id: 'jebel-jais', name: 'Jebel Jais', nativeName: 'جبل جيس',
      region: 'ras-al-khaimah', city: 'Jebel Jais', categories: ['nature', 'entertainment'], featured: true,
      coords: [25.937, 56.1406], wiki: 'https://en.wikipedia.org/wiki/Jebel_Jais',
      tagline: 'The highest road, the coolest air and the biggest view in the UAE.',
      overview: [
        'A smooth road bends up the country\'s highest mountain, usually about 10 °C cooler than the coast. The Viewing Deck Park has terraces, telescopes and cafés, and Red Rock BBQ serves food with a view.',
        'After a long closure in 2026 the mountain partly reopened on 8 December. You must book and show your confirmation at the checkpoint.'
      ],
      history: [
        'These mountains were once the floor of a warm shallow sea. The grey limestone was later pushed up when the plates of Arabia and Asia moved against each other. In the rock one can still find shells and other sea creatures.',
        'Mountain tribes have lived here for centuries. They built stone houses on small terraces, collected rain water and grew wheat and barley. In the hot and dry months many families went down to the coast for the date harvest and for fishing.',
        'The peak, at 1,934 metres, lies on the border with Oman. The road was built in the 2000s and 2010s, and the zip line opened in 2018.',
        'On cold winter nights the temperature can fall below zero, and now and then a little snow or ice has been seen on the top.'
      ],
      religious: null,
      highlights: ['Jais Viewing Deck Park', 'Bear Grylls Explorers Camp', 'Mountain road'],
      hours: { summary: 'Viewing Deck Park daily 8:00 – 19:00 (from 14 December 2026)', details: [], note: 'Advance booking only. Camping is not allowed.' },
      tickets: { required: true, price: 'Viewing Deck Park AED 20', how: ['Book online before you set out; cars without a booking are turned back.'], links: [{ label: 'Visit Jebel Jais', url: 'https://visitjebeljais.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'About 1 hour from Ras Al Khaimah city, 2 hours from Dubai.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'October – April', duration: 'Half a day',
      dress: 'Warm jacket in winter; closed shoes.',
      tips: ['Fog and rain can close the road; check the forecast.']
    },
    {
      id: 'jais-flight', name: 'Jais Flight Zip Line', nativeName: 'جيس فلايت',
      region: 'ras-al-khaimah', city: 'Jebel Jais', categories: ['entertainment'],
      coords: [25.947197, 56.140435], 
      status: 'closed',
      notice: 'Closed. When Jebel Jais partly reopened on 8 December 2026, the zip lines, the Sky Tour and the Jais Sledder stayed closed and no reopening date had been given.',
      tagline: 'The longest zip line in the world, at rest for now.',
      overview: [
        'The line is 2.83 km long, and riders used to fly face down at up to 150 km/h above the valleys.'
      ],
      history: [
        'It opened at the beginning of February 2018 and entered the Guinness World Records as the longest zip line in the world, with 2.83 kilometres. The record before that was held by a line in Puerto Rico of 2.2 kilometres.'
      ],
      religious: null,
      highlights: ['2.83-km zip line'],
      hours: { summary: 'Closed until further notice', details: [], note: '' },
      tickets: { required: false, price: 'Not on sale at present', how: ['Watch the Visit Jebel Jais website.'], links: [{ label: 'Visit Jebel Jais', url: 'https://visitjebeljais.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Jebel Jais.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'October – April', duration: '2 hours when open',
      dress: 'Sports clothes and closed shoes.',
      tips: ['Do not buy from resellers until the operator confirms a date.']
    },
    {
      id: 'national-museum-ras-al-khaimah', name: 'National Museum of Ras Al Khaimah', nativeName: 'متحف رأس الخيمة الوطني',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['museums', 'heritage'], featured: true,
      coords: [25.7944, 55.9452], wiki: 'https://en.wikipedia.org/wiki/National_Museum_of_Ras_Al_Khaimah',
      tagline: 'Seven thousand years inside the rulers\' old fort.',
      overview: [
        'The fort\'s rooms show the trading city of Julfar, silver, weapons, shells and daily life. A wind tower still cools one of the upper rooms.',
        'Restoration goes on in stages, so one or two rooms may be shut.'
      ],
      history: [
        'A first fort on this site is dated to the time of Persian rule here, between 1736 and 1749. British forces attacked the town in 1809 and again in December 1819, and its defences were destroyed. The fort was then rebuilt.',
        'The Al Qasimi were the strongest sea power of the lower Gulf around 1800, with hundreds of ships here and on the Persian side. The British called them pirates. The Ruler of Sharjah, Sheikh Sultan bin Muhammad Al Qasimi, wrote a well-known book that rejects this and explains the attacks by Britain\'s wish to control the trade with India.',
        'The family lived in the fort until 1964. Its large wind tower cooled the rooms of the upper floor. Then it was a police headquarters and prison, until Sheikh Saqr bin Mohammed decided to make it a museum, which opened in 1987. Pottery from China and Thailand, found at Julfar, is shown inside. Renewed galleries opened in November 2025.'
      ],
      religious: null,
      highlights: ['Julfar and archaeology galleries', 'Madbasa (date syrup store)', 'Traditional silver'],
      hours: { summary: 'Tuesday – Sunday 8:00 – 18:00; last entry 17:30; closed Monday', details: [], note: '' },
      tickets: { required: true, price: 'AED 5 adults, AED 2 children', how: ['Pay at the entrance.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Al Hisn Road, Old Town.', transport: 'Bus from Dubai (Union) to Ras Al Khaimah, then taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The old Mohammed bin Salem Mosque is close by.']
    },
    {
      id: 'dhayah-fort', name: 'Dhayah Fort', nativeName: 'قلعة ضاية',
      region: 'ras-al-khaimah', city: 'Al Rams', categories: ['heritage', 'archaeology'], featured: true,
      coords: [25.8843, 56.0606], wiki: 'https://en.wikipedia.org/wiki/Dhayah_Fort',
      tagline: '239 steps to the best view in the north.',
      overview: [
        'The last hill fort in the UAE stands on a cone of rock between palm gardens, mountains and the sea. A stepped path climbs to its two small towers.'
      ],
      history: [
        'The steep hill was used as a refuge long before the fort. Around its foot are tombs and other remains of the Bronze Age, and people have lived in the area for about 5,000 years. The place looks down on a wide palm garden and on the bay of Rams.',
        'In December 1819 a few hundred local people held out here for days against a British force. The town of Ras Al Khaimah had already fallen on 9 December. On 18 December troops landed at Rams and fought their way inland through the palm gardens. On 22 December the fort had to give up.',
        'The families and their animals had crowded inside, with little water and hardly any shade. The British brought two heavy cannons from the ship Liverpool, each of more than two tons, and dragged them across the plain to the foot of the hill. After two hours of firing the walls began to fall.',
        'The fall of the fort led to the peace treaty of January 1820 between Britain and the Gulf sheikhs. The mud-brick fort was restored in the late 1990s and is on the UAE\'s tentative list for UNESCO.'
      ],
      religious: null,
      highlights: ['Sunset view', 'Bronze Age tombs at the foot of the hill'],
      hours: { summary: 'Daylight only; there is no lighting', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'About 25 minutes north of Ras Al Khaimah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'An hour before sunset', duration: '1 hour',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['The steps are uneven and there is no shade; carry water.']
    },
    {
      id: 'al-jazirah-al-hamra', name: 'Al Jazirah Al Hamra Heritage Village', nativeName: 'الجزيرة الحمراء',
      region: 'ras-al-khaimah', city: 'Al Jazirah Al Hamra', categories: ['heritage'], featured: true,
      coords: [25.708357, 55.791418], wiki: 'https://en.wikipedia.org/wiki/Al_Jazirah_Al_Hamra',
      tagline: 'A pearling town that everyone left.',
      overview: [
        'Empty coral-stone houses, a mosque, a fort and a merchant\'s house with a wind tower stand as they were in the 1960s. It is the best-preserved pearling village on the Gulf.',
        'Parts have been restored, and an art festival fills the lanes every winter.'
      ],
      history: [
        'The name means the red island. At high tide the village was once almost cut off from the land. The Zaab tribe is said to have founded it in the late 16th century. They lived by pearls, fishing and trade. Around 1900 there were about 500 houses and 25 pearling boats.',
        'In the 1920s the pearl trade broke down, when cultured pearls came on the market. The houses still show who was rich and who was poor: simple rooms of coral stone for most people, and a large house with a wind tower for a pearl merchant. There are also a fort, a market and several mosques.',
        'Most families moved away between 1968 and 1971, many of them to Abu Dhabi, after a dispute with the Ruler of that time. The village has hardly been changed since then.',
        'The village has been restored step by step since about 2010. The village is on the UAE\'s tentative list for UNESCO.'
      ],
      religious: null,
      highlights: ['Merchant\'s house with wind tower', 'Old mosque', 'Ras Al Khaimah Art Festival'],
      hours: { summary: 'Open access; visit 8:00 – 18:00 in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Off the E11, near Al Hamra Mall.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Do not climb walls or enter unstable houses.', 'Local stories of ghosts add to the atmosphere.']
    },
    {
      id: 'shimal-shebas-palace', name: 'Shimal & Sheba\'s Palace', nativeName: 'شمل وقصر الزباء',
      region: 'ras-al-khaimah', city: 'Shimal', categories: ['archaeology', 'heritage'],
      coords: [25.8185, 56.0336], wiki: 'https://en.wikipedia.org/wiki/Shimal',
      tagline: 'A hilltop palace with a legend attached.',
      overview: [
        'A rough path climbs to the ruins of a medieval palace and water tank above the palm gardens. In the plain below lie more than a hundred prehistoric tombs.'
      ],
      history: [
        'The tombs at Shimal are far older, from the Umm an-Nar and Wadi Suq periods. The oldest were built between 2600 and 2000 BC. Archaeologists dug here in the 1980s, and in 1989 the government put Shimal under protection.',
        'The old trading town of Julfar lay below on the coast. To keep raiders away from the town and the palm gardens, a wall about 7 kilometres long was built from here to the sea. It is known as Wadi Sur and had watchtowers about every 150 metres. Parts of it can still be seen.',
        'People call it the palace of the Queen of Sheba or Queen Zenobia, but it was built for the rulers of Julfar in the Middle Ages. The heritage department dates it to the 13th to 16th centuries and calls it the only old Islamic palace known in the UAE.',
        'After the 16th century the palace was no longer a home for rulers. The people of the gardens climbed up to it when danger came. Shimal is now on the UAE\'s list of places proposed for UNESCO World Heritage.'
      ],
      religious: null,
      highlights: ['Palace ruins and cistern', 'Wadi Suq tombs'],
      hours: { summary: 'Open site; visit in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Shimal village, 15 minutes north-east of the city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['The path is steep and unmarked. Do not go alone.']
    },
    {
      id: 'al-falayah', name: 'Al Falayah', nativeName: 'الفلية',
      region: 'ras-al-khaimah', city: 'Al Falayah', categories: ['heritage'],
      coords: [25.7403, 55.98], wiki: 'https://en.wikipedia.org/wiki/Al_Falayah_Fort',
      status: 'check',
      notice: 'We could not confirm regular opening hours. The site can be seen from outside; ask the National Museum of Ras Al Khaimah about visits.',
      tagline: 'Where the treaty that made the Trucial States was signed.',
      overview: [
        'A summer residence of the Al Qasimi family with a tower, a mosque and palm gardens stands quietly inland from the city.'
      ],
      history: [
        'Al Falayah was the summer home of the ruling Al Qasimi family. The fort was built in the 18th century among palm gardens, away from the heat of the town.',
        'The family came here in the hot months, when the dates were ripe. A few buildings remain: the fortified summer house, a mosque and a watchtower.',
        'After the British attack of December 1819 the Gulf sheikhs signed the General Maritime Treaty with Britain, from January 1820. Several of them signed it here. Sources do not fully agree on who signed here and who signed in the town. The treaty shaped the region for the next 150 years.',
        'In the treaty the sheikhs promised to stop attacks at sea and to fly a red and white flag. One article also spoke against carrying off slaves, which was very early for such a text. Other agreements followed, and from the truce at sea the coast got its later name, the Trucial States. That name ended in 1971 with the founding of the UAE.'
      ],
      religious: null,
      highlights: ['Historic mosque', 'Watchtower'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'South of Ras Al Khaimah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Combine it with Saqr Park.']
    },
    {
      id: 'julfar', name: 'Julfar', nativeName: 'جلفار',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['archaeology'],
      approx: true, coords: [25.818, 55.978], wiki: 'https://en.wikipedia.org/wiki/Julfar',
      status: 'check',
      notice: 'There is little to see above ground and no visitor centre. The finds are in the National Museum of Ras Al Khaimah.',
      tagline: 'The lost port of the navigator Ibn Majid.',
      overview: [
        'Under low mounds near the shore north of the city lies one of the great ports of the medieval Gulf, known for pearls and trade with India and China.'
      ],
      history: [
        'Julfar had two places. The first was the fortified port of Kush, from the 5th to the 13th century. Then came a new town, which was at its height from the 14th to the 16th century. It was a famous and rich trading town of the lower Gulf.',
        'Ships from Julfar sailed to India, East Africa and China. Potters in the hills nearby made jars that have been found all around the Gulf. Blue and white bowls from China lay in the ruins of the mud-brick houses. From the early 16th century the town was under the kings of Hormuz and the Portuguese, who taxed its pearls.',
        'In time the waterways silted up. In the late 16th century life and trade moved south to Ras Al Khaimah. The famous navigator Ahmad ibn Majid is said to have been born in Julfar.',
        'Teams from Britain, France, Germany and Japan dug here together in the late 1980s and early 1990s. Most of the old town now lies under the sand or under new houses.'
      ],
      religious: null,
      highlights: ['Site of a historic port'],
      hours: { summary: 'Open ground; parts are fenced', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'North of Ras Al Khaimah city. The map pin is approximate.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '20 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Go to the museum first to understand the site.']
    },
    {
      id: 'sheikh-zayed-mosque-ras-al-khaimah', name: 'Sheikh Zayed Mosque, Ras Al Khaimah', nativeName: 'مسجد الشيخ زايد رأس الخيمة',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['religious'], muslimSite: true,
      coords: [25.774235, 55.936249],
      tagline: 'Domes and minarets beside the lagoon.',
      overview: [
        'One of the largest mosques in the emirate stands by the Qawasim Corniche and is a landmark on the waterfront at night.'
      ],
      history: [
        'It is named after Sheikh Zayed bin Sultan, the founding President of the UAE.'
      ],
      religious: ['An active Friday mosque, open to Muslims for all prayers. Other visitors should ask permission before going in.'],
      highlights: ['Reflection in the lagoon'],
      hours: { summary: 'Open for the five daily prayers', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Dafan Al Khor, near Al Qawasim Corniche.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'After sunset', duration: '30 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Walk along the corniche afterwards.']
    },
    {
      id: 'mohammed-bin-salem-mosque', name: 'Mohammed bin Salem Mosque', nativeName: 'مسجد محمد بن سالم',
      region: 'ras-al-khaimah', city: 'Old Town', categories: ['religious', 'heritage'], muslimSite: true,
      coords: [25.8004, 55.9484],
      tagline: 'Coral pillars from the age of the pearl fleets.',
      overview: [
        'The oldest mosque in the city has a low roof on rows of thick pillars built from coral stone and beach rock. It was carefully restored and is used for prayer.'
      ],
      history: [
        'The mosque dates from the late 18th century, on the site of an even earlier mosque. British forces destroyed the mosque in about 1820, and it was built again.',
        'The walls are made of coral and beach stones with plaster, and the restoration used the same old method. It is the largest old mosque still standing in the UAE.',
        'It stands close to the old shore, among the fish market and the houses of the old town. Short thick columns carry low arches, so the prayer hall is cool and half dark. The roof was made of mangrove poles, palm mats and mud. The large open yard was needed on Fridays, when sailors and Bedouin came into town.'
      ],
      religious: ['An active mosque in simple Gulf style, open to Muslims for prayer.'],
      highlights: ['Coral-stone columns'],
      hours: { summary: 'Open at prayer times', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Old Town, near the National Museum.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '20 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Visit together with the museum.']
    },
    {
      id: 'suwaidi-pearl-farm', name: 'Suwaidi Pearl Farm', nativeName: 'مزرعة لآلئ السويدي',
      region: 'ras-al-khaimah', city: 'Al Rams', categories: ['heritage', 'nature'],
      approx: true, coords: [25.879, 56.025],
      tagline: 'Open an oyster in the grandson of a pearl diver\'s floating house.',
      overview: [
        'A boat takes you through mangroves to a floating platform where guides explain how divers worked and how pearls are grown today. You see an oyster opened.'
      ],
      history: [
        'Abdulla Al Suwaidi set up the farm in memory of his grandfather Mohammed, one of the last pearl divers of Ras Al Khaimah. Sources give 2004 or 2005 as the year.',
        'It is known as the first farm for cultured pearls in the region. It lies in the lagoon of Al Rams, a fishing village, and still sells its pearls to jewellers.'
      ],
      religious: null,
      highlights: ['Boat ride below the mountains', 'Oyster opening'],
      hours: { summary: 'By booking only', details: [], note: '' },
      tickets: { required: true, price: 'Price on booking', how: ['Book through the farm\'s website.'], links: [{ label: 'Suwaidi Pearls', url: 'https://www.suwaidipearls.ae/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Al Rams jetty. The map pin is approximate.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1.5–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Combine it with Dhayah Fort nearby.']
    },
    {
      id: 'wadi-shawka', name: 'Wadi Shawka', nativeName: 'وادي شوكة',
      region: 'ras-al-khaimah', city: 'Shawka', categories: ['nature'], featured: true,
      coords: [25.1055, 56.0429], wiki: 'https://en.wikipedia.org/wiki/Shawka',
      tagline: 'Easy mountain trails, pools and a small dam.',
      overview: [
        'Marked walking and mountain-bike trails start beside the dam and lead over rocky hills. After rain, natural pools fill the valley.',
        'Picnic shelters, a playground and small shops make it easy for families.'
      ],
      history: [
        'The valley has old farms, an Islamic-era fort and graves from the Iron Age.'
      ],
      religious: null,
      highlights: ['Hiking and biking trails', 'Pools after rain'],
      hours: { summary: 'Always open; hike in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB)', road: 'About 1 hour 15 minutes from Dubai by the E102 or E84.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '3 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Leave at once if rain begins: floods come very quickly.', 'Entering valleys during rain can bring heavy fines.']
    },
    {
      id: 'wadi-bih', name: 'Wadi Bih', nativeName: 'وادي البيح',
      region: 'ras-al-khaimah', city: 'Wadi Bih', categories: ['nature'],
      coords: [25.835, 56.1238], wiki: 'https://en.wikipedia.org/wiki/Wadi_Bih',
      status: 'check',
      notice: 'The old road through to Dibba crosses Oman and is closed to most foreign visitors at the checkpoint. The lower valley in Ras Al Khaimah is normally open, but check locally.',
      tagline: 'High cliffs and old stone villages.',
      overview: [
        'Tall limestone walls line this dry valley. Hikers go up old donkey paths to abandoned mountain villages and terraces.'
      ],
      history: [
        'For centuries it was the main way across the mountains between the Gulf and Dibba.'
      ],
      religious: null,
      highlights: ['Limestone gorge', 'Old mountain villages'],
      hours: { summary: 'Always open; visit in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Below the Jebel Jais road.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Go with a guide on the long trails; phone signal is poor.']
    },
    {
      id: 'khatt-springs', name: 'Khatt Springs', nativeName: 'عيون خت',
      region: 'ras-al-khaimah', city: 'Khatt', categories: ['nature'],
      coords: [25.6177, 56.0117], wiki: 'https://en.wikipedia.org/wiki/Khatt',
      tagline: 'Naturally hot water at the foot of the mountains.',
      overview: [
        'Warm mineral water of about 40 °C feeds separate bathing pools for men and women. A hotel and spa stand on the hill above.'
      ],
      history: [
        'Rain that falls on the limestone mountains sinks deep into cracks, is warmed inside the earth and comes out again at the foot of the rocks. Three springs rise here. In a dry land such water meant life, and people stayed.',
        'The springs have watered palm gardens here for thousands of years, and many ancient tombs are nearby. Khatt shows more than 5,000 years of settlement and is called the longest inhabited place in the emirate.',
        'Archaeologists have counted more than 150 stone burial mounds in the mountains around Khatt and in other valleys of the north. The oldest are more than 5,000 years old. An early settlement at Khatt was found in 1968. A British report of 1908 speaks of 100 houses and 20,000 palm trees.',
        'People have long bathed here to ease their pains. Until 1979 this was done in the simple old way, and then the place was developed into a bathing resort.'
      ],
      religious: null,
      highlights: ['Hot mineral pools', 'Palm gardens'],
      hours: { summary: 'Daily; hours not confirmed', details: [], note: '' },
      tickets: { required: true, price: 'Small entry fee; amount not confirmed', how: ['Pay at the entrance.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'About 20 minutes south-east of Ras Al Khaimah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Modest swimwear.',
      tips: ['Limit your time in hot water, and ask a doctor first if you have heart problems or are pregnant.']
    },
    {
      id: 'al-marjan-island', name: 'Al Marjan Island', nativeName: 'جزيرة المرجان',
      region: 'ras-al-khaimah', city: 'Al Marjan Island', categories: ['coast', 'modern'],
      coords: [25.6811, 55.7433], wiki: 'https://en.wikipedia.org/wiki/Al_Marjan_Island',
      tagline: 'Four coral-shaped islands of beach resorts.',
      overview: [
        'Big family resorts line white beaches on this man-made group of islands. It also hosts the famous New Year\'s Eve fireworks of Ras Al Khaimah.'
      ],
      history: [
        'The islands reach about 4.5 km into the sea and were built from the 2000s.',
        'A very large resort, Wynn Al Marjan Island, is under construction. Its beach of 550 metres was completed in 2026. The opening was first planned for early 2027 and has been moved to September 2027.'
      ],
      religious: null,
      highlights: ['Hotel beaches', 'New Year fireworks'],
      hours: { summary: 'Always open', details: [], note: '' },
      tickets: { required: 'partial', price: 'Free; hotel beaches sell day passes', how: ['Ask the hotel.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Off the E11, 20 minutes from the city.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Expect building work in some parts.']
    },
    {
      id: 'flamingo-beach-rak', name: 'Flamingo Beach', nativeName: 'شاطئ الفلامنجو',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['coast', 'nature'],
      coords: [25.7644, 55.9133],
      tagline: 'A free beach with real pink neighbours.',
      overview: [
        'Shallow, calm water and lifeguards make this a good family beach. Flamingos often feed in the mangroves beside it, and you can hire kayaks.'
      ],
      history: [
        'The mangroves of Mina Al Arab next door are a protected coastal wetland.'
      ],
      religious: null,
      highlights: ['Lifeguards and cafés', 'Flamingos'],
      hours: { summary: 'Daily 6:00 – 20:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Between the city and Al Hamra Village.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'October – May', duration: '2–3 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Watch the flamingos from a distance.']
    },
    {
      id: 'al-qawasim-corniche', name: 'Al Qawasim Corniche', nativeName: 'كورنيش القواسم',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['coast', 'entertainment'],
      coords: [25.7772, 55.937],
      tagline: 'The city\'s evening walk, beside the lagoon.',
      overview: [
        'Three kilometres of paths, lawns, cafés and food trucks follow the lagoon, with mountains on the horizon and a giant flagpole.'
      ],
      history: [
        'It is named after the Al Qasimi (Qawasim) family, who made this coast a sea power in the 18th century.'
      ],
      religious: null,
      highlights: ['Cafés by the water', 'Mountain views'],
      hours: { summary: 'Always open', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Centre of Ras Al Khaimah.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '1–2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Bicycles and small boats can be hired in the evening.']
    },
    {
      id: 'al-wadi-desert', name: 'Al Wadi Desert Reserve', nativeName: 'محمية الوادي الصحراوية',
      region: 'ras-al-khaimah', city: 'Al Wadi', categories: ['nature'],
      coords: [25.5847, 55.8347],
      tagline: 'Oryx, gazelles and falcons among ghaf trees.',
      overview: [
        'A private reserve of about 500 hectares around the Ritz-Carlton resort protects oryx and gazelles. Guests and visitors with a booking can join nature drives, camel rides and falcon displays.'
      ],
      history: [
        'The resort and reserve opened in the late 2000s to bring back native animals and trees.'
      ],
      religious: null,
      highlights: ['Arabian oryx', 'Falcon show'],
      hours: { summary: 'By booking through the hotel', details: [], note: '' },
      tickets: { required: true, price: 'Activities are paid; price on booking', how: ['Contact the Ritz-Carlton, Al Wadi Desert.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Off the E611, 20 minutes from the city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '2–3 hours',
      dress: 'Light, loose clothing, closed shoes, hat and sunscreen. Bring a warm layer for winter evenings.',
      tips: ['Without a hotel or activity booking you cannot enter.']
    },
    {
      id: 'saqr-park', name: 'Saqr Park', nativeName: 'حديقة صقر',
      region: 'ras-al-khaimah', city: 'Al Digdaga', categories: ['nature', 'entertainment'],
      coords: [25.7036, 55.9711],
      tagline: 'Lawns, pedal boats and rides for small children.',
      overview: [
        'A big family park with a lake, playgrounds, arcades and barbecue places.'
      ],
      history: [
        'Work began in 1989 under Sheikh Saqr bin Mohammed Al Qasimi, Ruler from 1948 to 2010, and the park was opened in 1991. It was the largest green public space in the emirate. A skatepark was added later.'
      ],
      religious: null,
      highlights: ['Boating lake', 'Playgrounds'],
      hours: { summary: 'Daily, mainly afternoon and evening', details: [], note: '' },
      tickets: { required: true, price: 'Small entry fee; amount not confirmed', how: ['Pay at the gate.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Airport Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'November – March', duration: '2 hours',
      dress: 'Casual and comfortable.',
      tips: ['Fridays and Saturdays are the busiest.']
    },
    {
      id: 'al-hamra-mall', name: 'Al Hamra Mall', nativeName: 'الحمرا مول',
      region: 'ras-al-khaimah', city: 'Al Jazirah Al Hamra', categories: ['shopping'],
      coords: [25.683, 55.7817],
      tagline: 'Handy shops for the beach resorts.',
      overview: [
        'Shops, a supermarket, cinema and cafés close to the hotels of Al Hamra and Al Marjan Island.'
      ],
      history: [
        'It was built to serve the Al Hamra Village homes, golf course and hotels.'
      ],
      religious: null,
      highlights: ['Supermarket and cinema'],
      hours: { summary: 'Daily, usually 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'E11, Al Hamra.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['The abandoned pearling village is five minutes away.']
    },
    {
      id: 'manar-mall', name: 'Manar Mall', nativeName: 'منار مول',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['shopping', 'entertainment'],
      coords: [25.7849, 55.9657], 
      tagline: 'The city\'s main mall, by the mangroves.',
      overview: [
        'Shops, a cinema, a hypermarket and family entertainment, with a waterfront side facing the mangroves.'
      ],
      history: [
        'It is one of the longest-running malls in the emirate and has been extended over the years.'
      ],
      religious: null,
      highlights: ['Waterfront cafés', 'Children\'s play areas'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and later at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Visit Ras Al Khaimah', url: 'https://visitrasalkhaimah.com/' }] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Al Muntasir Road.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['The mangrove walk opposite is pleasant at sunset.']
    },
    {
      id: 'al-naeem-mall', name: 'Al Naeem Mall', nativeName: 'النعيم مول',
      region: 'ras-al-khaimah', city: 'Ras Al Khaimah', categories: ['shopping'],
      coords: [25.7923, 55.9671],
      tagline: 'Everyday shopping near the old town.',
      overview: [
        'A mid-size mall with fashion, electronics, a supermarket and a food court, used mostly by local families.'
      ],
      history: [
        'Al Nakheel, the district around it, has long been the main shopping area of the city.'
      ],
      religious: null,
      highlights: ['Supermarket', 'Food court'],
      hours: { summary: 'Daily, usually 10:00 – 22:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Bin Dhaher Street, Al Nakheel.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Al Nakheel\'s small shops outside are cheaper for clothes and shoes.']
    },
    {
      id: 'ras-al-khaimah-old-souq', name: 'Al Kuwait Street Old Souq', nativeName: 'سوق شارع الكويت القديم',
      region: 'ras-al-khaimah', city: 'Old Town', categories: ['shopping', 'heritage'],
      approx: true, coords: [25.793, 55.947],
      tagline: 'Tailors, spices and no tourist prices.',
      overview: [
        'Small shops in the streets of the old town sell cloth, spices, kitchen goods and gold. It is an ordinary working market with friendly people.'
      ],
      history: [
        'The street is one of the oldest shopping areas in the city; its buildings are mostly from the 1960s and 1970s. It is also called the Kuwaiti Souq, after a hospital in the middle of the market that the government of Kuwait had built.'
      ],
      religious: null,
      highlights: ['Tailors and textiles', 'Cheap local food'],
      hours: { summary: 'Morning and evening; many shops close in the afternoon and on Friday morning', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Old Town, near the National Museum. The map pin is approximate.', transport: 'Taxi or ride-hailing app.' },
      bestTime: 'Late afternoon and evening, November – March', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Combine it with the museum and the fish market.']
    },
    {
      id: 'wadi-wurayah', name: 'Wadi Wurayah', nativeName: 'وادي الوريعة',
      region: 'fujairah', city: 'Wadi Wurayah', categories: ['nature'], unesco: true, featured: true,
      coords: [25.4001, 56.2507], wiki: 'https://en.wikipedia.org/wiki/Wadi_Wurayah',
      tagline: 'A waterfall that never dries, now a World Heritage Site.',
      overview: [
        'Springs keep water flowing all year in this mountain valley, home to rare fish, dragonflies, toads and hundreds of plants.',
        'You cannot simply drive in. Small guided groups are taken during the hiking season to protect the valley.'
      ],
      history: [
        'The valley became the country\'s first mountain protected area in 2009 and closed to the public in 2013. Reports also call it the first national park of the UAE. It covers about 220 square kilometres.',
        '1,099 kinds of animals and plants have been recorded here. Guided visits began in January 2026.',
        'UNESCO added it to the World Heritage List on 25 July 2026, at a meeting in Busan in South Korea. It is the first natural site in the UAE and the third World Heritage site of the country.'
      ],
      religious: null,
      highlights: ['Year-round waterfall', 'Rare freshwater life'],
      hours: { summary: 'Guided tours only, mainly from October to spring', details: [], note: '' },
      tickets: { required: true, price: 'From AED 300 per person', how: ['Book the "Explore Wadi Wurayah" tour with Fujairah Holidays. Places are limited.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'About 45 km north of Fujairah city.', transport: 'Your tour operator will give the meeting point.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Old guides describe swimming and camping here; that is no longer allowed.']
    },
    {
      id: 'al-bidya-mosque', name: 'Al Bidya Mosque', nativeName: 'مسجد البدية',
      region: 'fujairah', city: 'Al Bidya', categories: ['religious', 'heritage'], muslimSite: true, featured: true,
      coords: [25.4391, 56.3538], wiki: 'https://en.wikipedia.org/wiki/Al_Badiyah_Mosque',
      tagline: 'Four small domes, one pillar and more than four centuries of prayer.',
      overview: [
        'The oldest mosque still standing in the UAE is tiny: a single pillar holds up four stepped domes of mud and stone. Light comes through small carved openings.',
        'Two watchtowers on the hill behind it give a fine view over palms and sea.'
      ],
      history: [
        'The small mosque measures only about 53 square metres and was built of stones from the mountains and the sea, covered with many layers of plaster. Nobody knows who built it. Village people tell different stories, one of them about a pearl fisher who found a great pearl and gave the money for it.',
        'It is also called the Ottoman Mosque. For a long time its age was disputed, because there is no wood in the building that could be tested. Years such as 1446 were quoted. In 2017 the result of a test on samples from the foundations, done in a laboratory in the United States, was announced: about 1599, give or take nine years.',
        'One pillar in the middle carries all four domes. On the hill above are two watchtowers, from which guards could see ships far away. The mosque was restored and reopened in March 2003. Prayers are still held here every day, so it is known as the oldest mosque in use in the country.'
      ],
      religious: ['An active mosque, used for daily prayers.'],
      highlights: ['Unique four-domed roof', 'Watchtowers above'],
      hours: { summary: 'Daily 8:00 – 18:00', details: [], note: 'Outside prayer times. Listed by Fujairah Tourism; hours change in Ramadan and on holidays.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Coast road, 35 km north of Fujairah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'Morning', duration: '30–45 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Robes and headscarves are usually lent at the entrance.']
    },
    {
      id: 'sheikh-zayed-mosque-fujairah', name: 'Sheikh Zayed Mosque, Fujairah', nativeName: 'مسجد الشيخ زايد الفجيرة',
      region: 'fujairah', city: 'Fujairah', categories: ['religious'], muslimSite: true, featured: true,
      coords: [25.1263, 56.3274], wiki: 'https://en.wikipedia.org/wiki/Sheikh_Zayed_Mosque,_Fujairah',
      tagline: 'The second-largest mosque in the country.',
      overview: [
        'White granite and marble, 65 domes and tall minarets rise against the mountains. The mosque and its courtyards can hold about 28,000 worshippers.'
      ],
      history: [
        'Fujairah is the home of Al Bidya Mosque, the oldest mosque in the UAE that is still used. It is tiny and was built of stone and mud. For the big prayers of Friday and Eid the city needed far more room. Work on this great mosque began in May 2010.',
        'It opened in 2015 and is named after the founding President of the UAE. It follows the Ottoman style and is the second largest mosque in the country. Sources differ on how many people it holds, from 20,000 to 32,000.',
        'The Ruler, Sheikh Hamad bin Mohammed Al Sharqi, attended the first Eid prayer here. The mosque has 65 domes and six minarets, and the tallest are about 100 metres high. Reports of the cost differ between 200 and 237 million dirhams. White stone outside and the bare brown mountains behind it make it visible from far away.'
      ],
      religious: ['An active Friday mosque, open to Muslims for all prayers.'],
      highlights: ['Mountain backdrop', 'Night lighting'],
      hours: { summary: 'Visits daily 9:00 – 18:00 outside prayer times', details: [], note: 'Listed by Fujairah Tourism; hours change in Ramadan and on holidays.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'City centre. Fujairah city is about 1 hour 30 minutes from Dubai by the E84.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'Sunset', duration: '45 minutes',
      dress: 'Modest: long, loose clothing covering arms and legs. Women also cover their hair. Shoes come off before the prayer hall.',
      tips: ['Non-Muslim visitors should ask staff where they may go.']
    },
    {
      id: 'fujairah-fort', name: 'Fujairah Fort', nativeName: 'قلعة الفجيرة',
      region: 'fujairah', city: 'Fujairah', categories: ['heritage'], featured: true,
      coords: [25.1386, 56.3371], wiki: 'https://en.wikipedia.org/wiki/Fujairah_Fort',
      tagline: 'Golden towers on a rock above the old town.',
      overview: [
        'Round and square towers grow out of a rocky mound over the ruins of the old village. It is one of the oldest and most handsome forts in the country.'
      ],
      history: [
        'It was built around the first half of the 16th century and renewed between about 1650 and 1700.',
        'It stands on a rock about 20 metres high, a little inland from the sea, with the old village and palm gardens at its foot. The towers do not stand in a regular plan, because the builders followed the shape of the rock.',
        'On 20 April 1925 a British warship shelled it for an hour and a half, after a dispute with Sheikh Hamad bin Abdullah, and destroyed three towers. He also had to pay a fine.',
        'Fujairah\'s rulers, the Al Sharqi, had long wanted to be independent of Sharjah. Britain recognised this only in 1952, the last of the seven emirates.',
        'After that the fort stood neglected for decades. It was restored from 1997 to 2000 with the same materials it was built with.'
      ],
      religious: null,
      highlights: ['Views to sea and mountains', 'Restored houses at its foot'],
      hours: { summary: 'Daily 8:00 – 18:00', details: [], note: 'Listed by Fujairah Tourism; hours change in Ramadan and on holidays.' },
      tickets: { required: 'partial', price: 'Free or a small fee; not officially published', how: ['Carry a little cash.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Al Kalaa Road. Fujairah city is about 1 hour 30 minutes from Dubai by the E84.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'Late afternoon', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Walk to the museum, five minutes away.']
    },
    {
      id: 'fujairah-museum', name: 'Fujairah Museum', nativeName: 'متحف الفجيرة',
      region: 'fujairah', city: 'Fujairah', categories: ['museums', 'archaeology'],
      coords: [25.1349, 56.3396], wiki: 'https://en.wikipedia.org/wiki/Fujairah_Museum',
      tagline: 'Soapstone, silver and stories of the east coast.',
      overview: [
        'Archaeology halls show soapstone vessels, copper and pottery from local graves. Heritage halls cover farming, fishing, crafts, clothes and weapons.'
      ],
      history: [
        'A small display began in a library in 1969, with coins, farm tools, pottery and weapons. The museum opened in November 1991, when the emirate also set up its department for antiquities and heritage.',
        'In 1998 it was enlarged with two big halls for archaeology and three for heritage. Many of the finds come from graves at Qidfa, Al Bidya, Dibba and Al Bithnah. They lie in the narrow strip between the mountains and the sea.',
        'There are Bronze and Iron Age weapons, painted pots, vessels cut from soft stone and silver coins from before Islam. An ostrich egg is among the best-known pieces. Together they show that people lived and traded on this coast thousands of years ago.'
      ],
      religious: null,
      highlights: ['Bronze and Iron Age finds', 'Model palm-frond house'],
      hours: { summary: 'Daily 8:00 – 18:00', details: [], note: 'Listed by Fujairah Tourism; hours change in Ramadan and on holidays.' },
      tickets: { required: 'partial', price: 'About AED 5 in recent guides', how: ['Pay at the entrance.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Al Sharqi Road, near the fort.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Fujairah Heritage Village is a short drive away.']
    },
    {
      id: 'al-bithnah-fort', name: 'Al Bithnah Fort', nativeName: 'حصن البثنة',
      region: 'fujairah', city: 'Al Bithnah', categories: ['heritage', 'archaeology'],
      coords: [25.1868, 56.2377], wiki: 'https://en.wikipedia.org/wiki/Al_Bithnah_Fort',
      tagline: 'The gatekeeper of Wadi Ham.',
      overview: [
        'A simple, strong mud-brick fort stands among palms in the narrow valley that joins the coast with the interior.'
      ],
      history: [
        'The fort guards Wadi Ham, the old way through the mountains between the coast and the inland. A battle was fought at this place around 1745. The fort was built some time after that and certainly stood by 1808, when it was in the hands of troops of the first Saudi state.',
        'The fort is square, with round towers at two corners and walls of stone and mud brick. It stands directly above the dry river bed, so that no caravan could pass unseen. Dates, dried fish and goods from the ships went up this valley, and whoever held the fort could ask for payment.',
        'An older fortress from the Iron Age had stood here before. An Iron Age tomb and carved stones found nearby show that the route is thousands of years old.',
        'The village below kept its falaj and its gardens. The fort has been restored by the emirate in several steps.'
      ],
      religious: null,
      highlights: ['Palm gardens', 'Mountain pass scenery'],
      hours: { summary: 'Daily 8:00 – 18:00', details: [], note: 'Listed by Fujairah Tourism; hours change in Ramadan and on holidays.' },
      tickets: { required: 'partial', price: 'Free or a small fee; not officially published', how: ['Carry a little cash.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Off the E89 between Masafi and Fujairah, 13 km from the city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30–45 minutes',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['The last part of the road is a rough track.']
    },
    {
      id: 'al-hayl-castle', name: 'Al Hayl Fort & Village', nativeName: 'قلعة الحيل',
      region: 'fujairah', city: 'Al Hayl', categories: ['heritage'],
      coords: [25.0852, 56.2239], wiki: 'https://en.wikipedia.org/wiki/Al_Hayl_Fort',
      tagline: 'A ruler\'s mountain house in a silent valley.',
      overview: [
        'The restored palace, with a watchtower on the hill above it, looks over ruined stone houses and old farm terraces.'
      ],
      history: [
        'Sheikh Abdullah bin Hamdan Al Sharqi, of the ruling family, built the fortified house in 1932, together with a mosque, a majlis and the watchtower. Some guides give a date around 1830, but the research about the house names 1932.',
        'He lived here until 1958, when he moved to a house in Mirbah. The tower was first the home of his younger brother Suhail. Rock carvings can be found in the valley.',
        'From the tower one can see the whole narrow valley, its terraced fields and the water channels. Around the house lie the ruins of simple stone huts in which the village people lived. They moved to new houses nearer to the town when roads and electricity came.'
      ],
      religious: null,
      highlights: ['Hilltop watchtower', 'Old village'],
      hours: { summary: 'Daytime', details: [], note: 'Inside opening is not confirmed.' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'About 20 minutes from Fujairah city, into the mountains.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1 hour',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['A guard is often there and may show you round.']
    },
    {
      id: 'awhala-fort', name: 'Awhala Fort', nativeName: 'قلعة أوحلة',
      region: 'fujairah', city: 'Awhala', categories: ['heritage', 'archaeology'],
      coords: [24.9079, 56.3036], wiki: 'https://en.wikipedia.org/wiki/Awhala_Fort',
      status: 'check',
      notice: 'We could not confirm opening hours. Treat this as a stop to see from outside.',
      tagline: 'A fort built on top of an Iron Age fort.',
      overview: [
        'Near the Oman border, a restored mud-brick fort stands inside the walls of a much larger and older fortress.'
      ],
      history: [
        'Under the fort lie the remains of a much older one. Its outer walls are about 3,000 years old, from the Iron Age, and it was one of the largest buildings of that time in southeastern Arabia. Pieces of pottery show that people were here even earlier.',
        'The present fort was probably built in the 18th century. Archaeologists from the University of Sydney dug here in 1996, and the fort was restored between 2003 and 2005.'
      ],
      religious: null,
      highlights: ['Iron Age walls'],
      hours: { summary: 'Not confirmed', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'South-west of Kalba, about 40 minutes from Fujairah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30 minutes',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Carry your passport or Emirates ID; you are close to the border.']
    },
    {
      id: 'ain-al-madhab-heritage-village', name: 'Ain Al Madhab & Fujairah Heritage Village', nativeName: 'عين المضب وقرية الفجيرة التراثية',
      region: 'fujairah', city: 'Madhab', categories: ['nature', 'heritage'],
      coords: [25.1412, 56.3165], 
      tagline: 'A spring garden with mountains all round.',
      overview: [
        'A picnic park surrounds an old mineral spring at the foot of the mountains. The Heritage Village beside it shows palm-frond houses, boats, wells and tools.'
      ],
      history: [
        'The spring watered the first farms of the town. The Heritage Village opened in 1996.'
      ],
      religious: null,
      highlights: ['Mineral spring', 'Traditional houses'],
      hours: { summary: 'Park 10:00 – 22:00; Heritage Village 8:00 – 18:00', details: [], note: 'We could not confirm whether the bathing pools are open.' },
      tickets: { required: 'partial', price: 'Free or a small fee; not officially published', how: ['Carry a little cash.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'North-west edge of Fujairah city.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'November – March', duration: '1–1.5 hours',
      dress: 'Modest clothing: shoulders and knees covered.',
      tips: ['Good for a family picnic at the end of the day.']
    },
    {
      id: 'snoopy-island', name: 'Snoopy Island', nativeName: 'جزيرة سنوبي',
      region: 'fujairah', city: 'Al Aqah', categories: ['coast', 'nature'], featured: true,
      coords: [25.4926, 56.3635], wiki: 'https://en.wikipedia.org/wiki/Snoopy_Island',
      tagline: 'Swim out to turtles and reef sharks.',
      overview: [
        'The rock looks like the cartoon dog asleep on his kennel. It is the best-known snorkelling place in the country, with corals, turtles, rays and harmless blacktip reef sharks.'
      ],
      history: [
        'Local people know it as Jazirat Al Ghubbah; divers gave it the cartoon name.'
      ],
      religious: null,
      highlights: ['Snorkelling from the beach', 'Sea turtles'],
      hours: { summary: 'Daylight', details: [], note: '' },
      tickets: { required: 'partial', price: 'Beach access through hotels with a day pass', how: ['Buy at the hotel or join a boat trip.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'On the coast road north of Fujairah city. About 45 minutes from the city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'March – May and September – November', duration: 'Half a day',
      dress: 'Swimwear and a towel. Modest swimwear, including burkinis, is welcome.',
      tips: ['Wear fins or water shoes and do not stand on the coral.', 'Check the sea conditions before swimming out.']
    },
    {
      id: 'al-aqah-beach', name: 'Al Aqah Beach', nativeName: 'شاطئ العقة',
      region: 'fujairah', city: 'Al Aqah', categories: ['coast'],
      coords: [25.5138, 56.3662], wiki: 'https://en.wikipedia.org/wiki/Al_Aqah',
      tagline: 'Resorts, reefs and mountains behind the sand.',
      overview: [
        'A long golden beach on the Gulf of Oman is lined with resorts and dive centres. Diving here is the best in the UAE.'
      ],
      history: [
        'It grew from a fishing village into a resort area from the late 1970s.'
      ],
      religious: null,
      highlights: ['Diving courses', 'Quiet sand'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: 'partial', price: 'Public parts free; hotels sell day passes', how: ['Ask the hotel.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'On the coast road north of Fujairah city. About 50 minutes from the city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'October – May', duration: 'Half to full day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Winter waves can be strong; look for warning flags.']
    },
    {
      id: 'dibba-al-fujairah', name: 'Dibba Al Fujairah Beach & Harbour', nativeName: 'شاطئ وميناء دبا الفجيرة',
      region: 'fujairah', city: 'Dibba Al Fujairah', categories: ['coast', 'heritage'],
      coords: [25.606791, 56.290024], wiki: 'https://en.wikipedia.org/wiki/Dibba_Al-Fujairah',
      tagline: 'Fishing boats, wide sand and the gate to Musandam.',
      overview: [
        'A quiet beach and a busy small harbour lie beneath the high cliffs of Musandam. Dhow trips go north to bays for swimming and dolphin watching.'
      ],
      history: [
        'Dibba was a famous market town before Islam. The old writer Ibn Habib says that merchants came here from Sindh, India and China, and from East and West.',
        'After the death of the Prophet Muhammad (peace be upon him) some tribes of Oman refused to follow the caliph Abu Bakr. Their leader was Laqit bin Malik Al Azdi, called the one with the crown. In about 632 to 633 the Muslim army under Hudhayfah met him at Dibba. Laqit was killed, and the old writers speak of thousands of dead. By local tradition a large field of graves in the plain belongs to that battle.',
        'Today Dibba is one bay with three parts. One belongs to Fujairah, one to Sharjah and one to Oman. Fishing boats still leave the harbour every morning.'
      ],
      religious: null,
      highlights: ['Dhow cruises', 'Dibba Fort'],
      hours: { summary: 'Beach always open; Dibba Fort listed 9:00 – 18:00', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Fujairah Tourism', url: 'https://tourism.fujairah.ae/destinations' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'About 1 hour 15 minutes north of Fujairah city.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: 'Half a day',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Boat trips enter Omani waters: bring your passport and ask the operator about permits.']
    },
    {
      id: 'wadi-al-taween', name: 'Wadi Al Tawiyean', nativeName: 'وادي الطويين',
      region: 'fujairah', city: 'Al Tawiyean', categories: ['nature'],
      coords: [25.5645, 56.0751],
      tagline: 'A green mountain valley beside a big dam.',
      overview: [
        'Farms, pools and wild oleander line this valley in the north of the emirate. The dam lake fills after good winter rain.'
      ],
      history: [
        'The area has old watchtowers and falaj channels that still water the palm gardens.'
      ],
      religious: null,
      highlights: ['Dam and lake after rain', 'Mountain drive'],
      hours: { summary: 'Always open; visit in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Ras Al Khaimah International (RKT) or Dubai International (DXB)', road: 'Between Ras Al Khaimah and Dibba by the E87.', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Comfortable shoes, hat, water and sunscreen.',
      tips: ['Never enter the valley or swim at the dam during or after rain.']
    },
    {
      id: 'fujairah-corniche', name: 'Fujairah Corniche & Umbrella Beach', nativeName: 'كورنيش الفجيرة وشاطئ المظلات',
      region: 'fujairah', city: 'Fujairah', categories: ['coast'],
      coords: [25.146237, 56.355367],
      tagline: 'The city\'s long, easy seafront.',
      overview: [
        'Walking and cycling paths, beach umbrellas, playgrounds and cafés run beside the Gulf of Oman, with tankers waiting on the horizon.'
      ],
      history: [
        'Fujairah is the only emirate entirely on the east coast. The building of its port began in 1978, and in 1983 the port was in full operation.',
        'During the war between Iran and Iraq in the 1980s many tankers waited off this coast, and they took on fuel here. Today the port is among the largest ship-fuelling harbours in the world.'
      ],
      religious: null,
      highlights: ['Sunrise over the sea', 'Beach cafés'],
      hours: { summary: 'Always open; swim in daylight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'East side of the city.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'November – March', duration: '1–2 hours',
      dress: 'Swimwear on the beach only; cover up when you leave the sand.',
      tips: ['Come for sunrise, which you cannot see over the sea on the Dubai side.']
    },
    {
      id: 'fujairah-adventure-park', name: 'Fujairah Adventure Park', nativeName: 'حديقة الفجيرة للمغامرات',
      region: 'fujairah', city: 'Fujairah', categories: ['entertainment', 'nature'],
      coords: [25.136431, 56.299625],
      tagline: 'Bike trails, climbing and a rope course at the foot of the mountains.',
      overview: [
        'Mountain-bike tracks, a pump track, an action tower, a children\'s zone and hiking routes suit both families and serious riders.'
      ],
      history: [
        'The park was created to promote mountain biking and outdoor sport in the emirate.'
      ],
      religious: null,
      highlights: ['Mountain-bike trails', 'Action tower', 'Children\'s zone'],
      hours: { summary: 'About 10:00 – 18:00; later at weekends', details: [], note: 'Sources disagree on hours; check before you go.' },
      tickets: { required: true, price: 'Activity packages from about AED 120–150', how: ['Book online or at the park.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Madhab area.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'November – March', duration: '2–4 hours',
      dress: 'Sports clothes and closed shoes.',
      tips: ['Bikes and helmets can be hired.']
    },
    {
      id: 'friday-market-masafi', name: 'Friday Market, Masafi', nativeName: 'سوق الجمعة مسافي',
      region: 'fujairah', city: 'Masafi', categories: ['shopping'], featured: true,
      coords: [25.2923, 56.1134], wiki: 'https://en.wikipedia.org/wiki/Masafi',
      tagline: 'Open every day, whatever its name says.',
      overview: [
        'Roadside stalls stretch along the mountain highway with carpets, pottery, plants, toys, honey and fresh mangoes in season.'
      ],
      history: [
        'Nobody wrote down exactly how the market began. The story told here is that three farmers came to the mosque on Fridays. After the prayer they unloaded their trucks and sold their produce beside the road.',
        'It grew into a landmark and has long been open every day, but the name stayed. Masafi, next door, gave its name to the famous bottled water.'
      ],
      religious: null,
      highlights: ['Carpets and clay pots', 'Local fruit and honey'],
      hours: { summary: 'Daily, morning to late evening', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'On the Al Dhaid–Masafi road (E88).', transport: 'A car is needed; there is no useful public transport.' },
      bestTime: 'November – March', duration: '30–60 minutes',
      dress: 'Casual and comfortable.',
      tips: ['Start at about half the first price and pay cash.', 'Masafi Fort, 5 km away, is listed as open 8:00 – 18:00.']
    },
    {
      id: 'city-centre-fujairah', name: 'City Centre Fujairah', nativeName: 'سيتي سنتر الفجيرة',
      region: 'fujairah', city: 'Fujairah', categories: ['shopping', 'entertainment'],
      coords: [25.1256, 56.3022], wiki: 'https://en.wikipedia.org/wiki/City_Centre_Fujairah',
      tagline: 'The east coast\'s biggest mall.',
      overview: [
        'More than a hundred shops, Carrefour, a cinema and a Magic Planet play centre.'
      ],
      history: [
        'It opened in April 2012.'
      ],
      religious: null,
      highlights: ['Cinema', 'Play centre'],
      hours: { summary: 'Daily, usually 10:00 – 22:00 and until midnight at weekends', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [{ label: 'Official site', url: 'https://www.citycentrefujairah.com/' }] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'Sheikh Hamad bin Abdullah Road, at the city entrance.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1–2 hours',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['Stock up here before a day at the beach.']
    },
    {
      id: 'lulu-mall-fujairah', name: 'LuLu Mall Fujairah', nativeName: 'لولو مول الفجيرة',
      region: 'fujairah', city: 'Fujairah', categories: ['shopping'],
      coords: [25.1193, 56.3285],
      tagline: 'Good-value shopping near the grand mosque.',
      overview: [
        'A large LuLu hypermarket with bakery and ready meals, plus fashion shops, a food court and a play area.'
      ],
      history: [
        'LuLu is a retail group founded in Abu Dhabi, known across the Gulf for its hypermarkets.'
      ],
      religious: null,
      highlights: ['Hypermarket', 'Affordable food court'],
      hours: { summary: 'Daily, usually 9:00 – midnight', details: [], note: '' },
      tickets: { required: false, price: 'Free', how: ['No ticket needed.'], links: [] },
      gettingThere: { airport: 'Dubai International (DXB) or Sharjah International (SHJ)', road: 'City centre, near Sheikh Zayed Mosque.', transport: 'Intercity bus E700 from Dubai or the Etihad Rail passenger train to Fujairah, then taxi.' },
      bestTime: 'Any time of year; it is indoors and air-conditioned', duration: '1 hour',
      dress: 'Casual, with shoulders and knees covered — the courteous standard in UAE malls.',
      tips: ['The hot-food counter is a cheap, clean lunch stop.']
    }
  ]
});
