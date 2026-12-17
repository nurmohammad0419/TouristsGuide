/* Umrah Planner: language-neutral data (places, routes, prices, duas in Arabic).
 * The words for each language are in data/saudi-arabia/umrah/<lang>.js.
 * Rules were checked against official sources on 17 Dec 2026 (listed in `sources`).
 * Prices are approximate, in SAR, and come from the Trip Planner data
 * (data/saudi-arabia/plan.js) and the train fares listed below. */
TG.registerUmrahCore('saudi-arabia', {
  reviewed: '17 Dec 2026',
  langs: [
    { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
    { code: 'bn', label: 'বাংলা', short: 'বাং', dir: 'ltr' },
    { code: 'ur', label: 'اردو', short: 'اردو', dir: 'rtl' },
    { code: 'hi', label: 'हिन्दी', short: 'हिं', dir: 'ltr' },
    { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' }
  ],

  // The five miqats, plus Wadi Muhrim (the Al-Hada road point of Qarn al-Manazil).
  // km = approximate road distance to the Grand Mosque (sources differ).
  miqats: {
    dhul:   { km: '420–450', maps: 'https://www.google.com/maps/search/?api=1&query=24.4137,39.5424', spot: 'miqat-dhul-hulayfah', ar: 'ذو الحليفة (أبيار علي)' },
    juhfah: { km: '180–200', maps: 'https://www.google.com/maps/search/?api=1&query=22.704719,39.146726', spot: 'miqat-al-juhfah', ar: 'الجحفة (رابغ)' },
    sayl:   { km: '75–80', maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('ميقات قرن المنازل السيل الكبير'), spot: '', ar: 'قرن المنازل (السيل الكبير)' },
    muhrim: { km: '80–90', maps: 'https://www.google.com/maps/search/?api=1&query=21.3463,40.3272', spot: '', ar: 'قرن المنازل (وادي محرم)' },
    yalamlam: { km: '100–130', maps: 'https://www.google.com/maps/search/?api=1&query=20.517313,39.871266', spot: 'miqat-yalamlam', ar: 'يلملم (السعدية)' },
    irq:    { km: '90–100', maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('ميقات ذات عرق الضريبة'), spot: '', ar: 'ذات عرق (الضريبة)' },
    haram:  { km: '7–25', maps: 'https://www.google.com/maps/search/?api=1&query=21.4677,39.8014', spot: 'masjid-aisha', ar: 'خارج الحرم: التنعيم أو الجعرانة' },
    home:   { km: '', maps: '', spot: '', ar: 'من مكان السكن' }
  },
  miqatOrder: ['dhul', 'juhfah', 'sayl', 'muhrim', 'yalamlam', 'irq'],

  // Starting cities inside Saudi Arabia and the miqat for each way of travelling.
  // road: one entry per usual road (the words for each road are in the language file).
  // fly: the miqat line a flight to Jeddah usually crosses. train: Haramain only.
  cities: {
    makkah:  { road: [{ id: 'local', miqat: 'haram' }], fly: null, train: false, km: 0 },
    jeddah:  { road: [{ id: 'local', miqat: 'home' }], fly: null, train: true, km: 80 },
    taif:    { road: [{ id: 'hada', miqat: 'muhrim' }, { id: 'sayl', miqat: 'sayl' }], fly: null, train: false, km: 90 },
    madinah: { road: [{ id: 'hijrah', miqat: 'dhul' }], fly: null, train: true, km: 450, madinah: true },
    riyadh:  { road: [{ id: 'sayl', miqat: 'sayl' }, { id: 'hada', miqat: 'muhrim' }], fly: 'sayl', train: false, km: 870 },
    eastern: { road: [{ id: 'sayl', miqat: 'sayl' }, { id: 'hada', miqat: 'muhrim' }], fly: 'sayl', train: false, km: 1250 },
    qassim:  { road: [{ id: 'sayl', miqat: 'sayl' }, { id: 'irq', miqat: 'irq' }, { id: 'viaMadinah', miqat: 'dhul' }], fly: 'sayl', train: false, km: 900 },
    hail:    { road: [{ id: 'sayl', miqat: 'sayl' }, { id: 'irq', miqat: 'irq' }, { id: 'viaMadinah', miqat: 'dhul' }], fly: 'sayl', train: false, km: 1000 },
    north:   { road: [{ id: 'viaMadinah', miqat: 'dhul' }, { id: 'sayl', miqat: 'sayl' }], fly: 'sayl', train: false, km: 1300 },
    tabuk:   { road: [{ id: 'viaMadinah', miqat: 'dhul' }, { id: 'coast', miqat: 'juhfah' }], fly: 'juhfah', train: false, km: 1100 },
    yanbu:   { road: [{ id: 'coast', miqat: 'juhfah' }, { id: 'viaMadinah', miqat: 'dhul' }], fly: null, train: false, km: 360 },
    asir:    { road: [{ id: 'coastS', miqat: 'yalamlam' }, { id: 'mountain', miqat: 'sayl' }], fly: 'yalamlam', train: false, km: 650 },
    jazan:   { road: [{ id: 'coastS', miqat: 'yalamlam' }], fly: 'yalamlam', train: false, km: 700 },
    najran:  { road: [{ id: 'mountain', miqat: 'sayl' }, { id: 'coastS', miqat: 'yalamlam' }], fly: 'yalamlam', train: false, km: 900 },
    bahah:   { road: [{ id: 'mountain', miqat: 'sayl' }, { id: 'coastS', miqat: 'yalamlam' }], fly: 'sayl', train: false, km: 330 }
  },
  cityOrder: ['makkah', 'jeddah', 'taif', 'madinah', 'riyadh', 'eastern', 'qassim', 'hail', 'north', 'tabuk', 'yanbu', 'asir', 'jazan', 'najran', 'bahah'],

  // Flights from abroad into Jeddah: the miqat line the flight usually crosses.
  flyFrom: {
    sa:   ['sayl', 'yalamlam'],   // South Asia (Bangladesh, India, Pakistan, Nepal, Sri Lanka)
    sea:  ['sayl', 'yalamlam'],   // South-East and East Asia
    gulf: ['sayl', 'irq'],        // Gulf countries, Iraq, Iran, Central Asia
    eu:   ['juhfah', 'dhul'],     // Europe, Türkiye, Levant, Egypt, North Africa, the Americas
    afr:  ['yalamlam', 'juhfah']  // East and West Africa, Yemen
  },
  flyOrder: ['sa', 'sea', 'gulf', 'eu', 'afr'],

  // SAR, approximate. [eco, comfort, lux] ranges. From data/saudi-arabia/plan.js (Dec 2026).
  costs: {
    hotelMakkah: [[200, 380], [450, 900], [1300, 4000]],   // per room (2 people) per night
    hotelMadinah: [[180, 320], [380, 750], [1000, 3000]],
    food: [[60, 110], [120, 240], [320, 650]],              // per person per day
    taxiDay: [40, 130],                                     // per group per day, local rides
    tourDay: [150, 350],                                    // per group, half-day ziyarat by taxi (agree the price first)
    trainMM: [[145, 173], [145, 173], [250, 380]],          // Makkah <-> Madinah, per person (economy, economy, business)
    trainAirport: [[40, 70], [40, 70], [95, 120]],          // Jeddah airport <-> Makkah, per person
    bus: [80, 190],                                         // Makkah <-> Madinah coach, per person
    fuelPerKm: [0.2, 0.3],                                  // per car
    priceSource: 'Almosafer train fares (Dec 2026); GoSpotGuide Trip Planner hotel and food ranges (Dec 2026)'
  },

  // Haramain High Speed Railway (Almosafer, Dec 2026).
  train: { book: 'https://sar.hhr.sa', mm: '2h 20m', airportMakkah: '55m', madinahAirport: '2h 10m', jeddahMadinah: '2h' },

  // Season dates (Ministry of Hajj and Umrah, Umrah season 1448 AH). The Hajj-season
  // pause for residents and the Ramadan dates are estimates from the Hijri calendar.
  season: {
    visaFrom: '2026-05-31', lastVisa: '2027-03-09', lastEntry: '2027-03-23', lastExit: '2027-04-07',
    ramadan: ['2027-02-08', '2027-03-09'], last10: ['2027-02-27', '2027-03-09'],
    hajjPause: ['2027-04-08', '2027-05-20'], summer: ['06-01', '09-15']
  },

  links: {
    nusuk: 'https://www.nusuk.sa/en/umrah/',
    nusukApp: 'https://www.nusuk.sa',
    carts: 'https://carts.alharamain.gov.sa',
    train: 'https://sar.hhr.sa',
    moh: 'https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf',
    visa: 'https://visa.visitsaudi.com'
  },

  emergency: [
    { n: '911', k: 'e911' }, { n: '997', k: 'e997' }, { n: '998', k: 'e998' },
    { n: '999', k: 'e999' }, { n: '937', k: 'e937' }, { n: '1966', k: 'e1966' }
  ],

  // Duas in Arabic. src is shown as written. The meaning and the reading
  // (transliteration) are in each language file under duas.<id>.
  duas: {
    niyyah:  { ar: 'لَبَّيْكَ اللّٰهُمَّ عُمْرَةً', src: 'Ministry of Hajj and Umrah guide; Sahih Muslim 1232' },
    shart:   { ar: 'فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي', src: 'Sahih al-Bukhari 5089; Sahih Muslim 1207' },
    talbiyah: { ar: 'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ', src: 'Sahih al-Bukhari 1549; Sahih Muslim 1184' },
    enter:   { ar: 'بِسْمِ اللّٰهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللّٰهِ، اللّٰهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', src: 'Sahih Muslim 713; Sunan Ibn Majah 771' },
    stone:   { ar: 'بِسْمِ اللّٰهِ، وَاللّٰهُ أَكْبَرُ', src: 'Sahih al-Bukhari 1613 (Allahu akbar); Bismillah reported from Ibn Umar (al-Bayhaqi)' },
    rukn:    { ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', src: 'Qur\'an 2:201; Sunan Abi Dawud 1892' },
    maqam:   { ar: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى', src: 'Qur\'an 2:125; Sahih Muslim 1218' },
    safaStart: { ar: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللّٰهِ، أَبْدَأُ بِمَا بَدَأَ اللّٰهُ بِهِ', src: 'Qur\'an 2:158; Sahih Muslim 1218' },
    safa:    { ar: 'اللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ', src: 'Sahih Muslim 1218' },
    green:   { ar: 'رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ', src: 'Reported from Ibn Mas\'ud and Ibn Umar (Musannaf Ibn Abi Shaybah)' },
    leave:   { ar: 'بِسْمِ اللّٰهِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللّٰهِ، اللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', src: 'Sahih Muslim 713; Sunan Ibn Majah 771' },
    salam:   { ar: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللّٰهِ، السَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ، السَّلَامُ عَلَيْكَ يَا عُمَرُ', src: 'Practice of Ibn Umar (Muwatta Malik)' },
    baqi:    { ar: 'السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ، وَإِنَّا إِنْ شَاءَ اللّٰهُ بِكُمْ لَلَاحِقُونَ، أَسْأَلُ اللّٰهَ لَنَا وَلَكُمُ الْعَافِيَةَ', src: 'Sahih Muslim 975' }
  },

  // Places to visit (ids of spot pages on this site).
  ziyarat: {
    makkah: ['masjid-al-haram', 'jabal-al-nour', 'jabal-thawr', 'arafat-mina', 'jannat-al-mualla', 'masjid-aisha', 'masjid-jiranah', 'masjid-al-bayah', 'kiswa-complex', 'clock-tower-museum', 'mecca-museum', 'hudaybiyah-treaty-site'],
    madinah: ['masjid-an-nabawi', 'al-baqi', 'quba-mosque', 'masjid-qiblatain', 'mount-uhud', 'mount-al-rumah', 'seven-mosques', 'masjid-al-jumuah', 'masjid-ghamama', 'masjid-abu-bakr-omar', 'masjid-al-ijabah', 'masjid-al-suqya', 'dar-al-madinah', 'sira-quran-exhibition', 'king-fahd-quran-complex', 'madinah-dates-market'],
    nearby: ['miqat-dhul-hulayfah', 'badr', 'khaybar', 'abdullah-ibn-abbas-mosque', 'al-kou-addas-mosques-taif', 'taif-al-hada', 'historic-jeddah', 'al-shafii-uthman-mosques-jeddah', 'house-of-islamic-arts']
  },
  dayPlans: {
    makkahTour: ['jabal-al-nour', 'jabal-thawr', 'arafat-mina', 'jannat-al-mualla', 'masjid-aisha'],
    makkahMuseums: ['kiswa-complex', 'clock-tower-museum', 'masjid-al-bayah'],
    madinahTour: ['quba-mosque', 'masjid-qiblatain', 'mount-uhud', 'seven-mosques'],
    madinahMuseums: ['al-baqi', 'dar-al-madinah', 'sira-quran-exhibition', 'madinah-dates-market'],
    madinahMore: ['masjid-al-jumuah', 'masjid-ghamama', 'masjid-abu-bakr-omar', 'king-fahd-quran-complex'],
    taif: ['abdullah-ibn-abbas-mosque', 'al-kou-addas-mosques-taif', 'taif-al-hada', 'taif-rose-factory'],
    jeddah: ['historic-jeddah', 'al-shafii-uthman-mosques-jeddah', 'house-of-islamic-arts'],
    badr: ['badr']
  },

  sources: [
    { name: 'Nusuk: Umrah permit, packages and rites', url: 'https://www.nusuk.sa/en/umrah/' },
    { name: 'Ministry of Hajj and Umrah: Umrah and visit guide (PDF)', url: 'https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/UMRAH-VISIT-GUIDE/English/EN-Umrah-visit-Guide.pdf' },
    { name: 'Ministry of Hajj and Umrah: Umrah season calendar 1448 AH', url: 'https://haj.gov.sa/en/Media-Center/Ministry-News/2026/Ministry-of-Hajj-and-Umrah-Announces-the-Umrah-Season-Calendar-for-1448-AH' },
    { name: 'Ministry of Hajj and Umrah: Pilgrim Care Center 1966 (Aug 2026)', url: 'https://haj.gov.sa/en/Media-Center/Ministry-News/2026/Pilgrim-Care-Center-Provides-Services-in-11-Languages-24-7' },
    { name: 'Ministry of Health: Umrah health requirements 1447 AH (PDF)', url: 'https://www.moh.gov.sa/en/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah-EN.pdf' },
    { name: 'Saudi Press Agency: multiple-entry Umrah visa (Jul 2026)', url: 'https://www.spa.gov.sa/en/N2637600' },
    { name: 'Arab News: all visa holders may perform Umrah (Oct 2025)', url: 'https://www.arabnews.com/saudi-arabia/all-visa-holders-now-eligible-to-perform-umrah-ministry-of-hajj-and-umrah-2617968' },
    { name: 'Saudipedia: Mawaqit al-Ihram', url: 'https://saudipedia.com/en/mawaqit-al-ihram' },
    { name: 'IslamQA: Ahkam al-Mawaqit (research 7, Arabic)', url: 'https://islamqa.info/ar/researches/7' },
    { name: 'Saudi Gazette: Rawdah booking rules (Dec 2025)', url: 'https://www.saudigazette.com.sa/article/657160' },
    { name: 'Saudi Gazette: no mahram needed for women (Oct 2022)', url: 'https://saudigazette.com.sa/article/625883' },
    { name: 'Gulf News: Makkah entry rules in the Hajj season (2026)', url: 'https://gulfnews.com/world/gulf/saudi/makkah-entry-restricted-saudi-arabia-bans-expatriates-without-permit-from-april-13-1.500504870' },
    { name: 'Gulf News: free and paid wheelchairs at the Grand Mosque (Aug 2024)', url: 'https://gulfnews.com/world/gulf/saudi/saudi-arabia-free-and-paid-wheelchair-rentals-at-grand-mosque-1.1723281407506' },
    { name: 'Ajel: wheelchair and cart booking platform (Jul 2025)', url: 'https://english.ajel.sa/business/grand-mosque-offers-various-services-through-unified-transportation-platform' },
    { name: 'Arab News: 911 centre in Makkah (Jun 2025)', url: 'https://www.arabnews.com/node/2603715' },
    { name: 'Ministry of Health: Ajyad Hospital next to the Grand Mosque', url: 'https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2019-07-07-003.aspx' },
    { name: 'Ministry of Health: Madinah hospitals for visitors (2018)', url: 'https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2018-07-22-002.aspx' },
    { name: 'Almosafer: Haramain train stations, times and fares (Dec 2026)', url: 'https://global.almosafer.com/en/travel/explore/local-transport-information/haramain-train-ticket' }
  ]
});
