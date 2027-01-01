/*
 * Egypt — English content
 * ---------------------------------------------------------------
 * Edit freely. Each spot is one object inside `spots`; the fields are the same
 * as in data/turkey/en.js. Photos live in media.js (keyed by spot id).
 *
 * PRICES AND HOURS: checked in December 2026 and January 2027 for foreign adults.
 * Egypt changes ticket prices often, so every figure is indicative and the
 * ticket office always wins.
 */
TG.registerCountry('egypt', 'en', {
  meta: { lastReviewed: 'January 2027' },

  name: 'Egypt',

  officialName: 'Arab Republic of Egypt',

  nativeName: 'مصر',

  nativeLang: 'ar',

  regionLabel: 'Region',

  regionLabelPlural: 'Regions',

  subdivisionLabel: 'City or area',

  subdivisionLabelPlural: 'Cities and areas',

  flag: '🇪🇬',

  heroImage: 'assets/photos/giza-pyramids/3.webp',

  tagline: 'Pharaohs, the Nile and the Red Sea.',

  intro: [
    'Egypt is a narrow green valley between two deserts. Almost everyone lives close to the Nile, and so did their ancestors, who built pyramids, temples and painted tombs along its banks for more than 3,000 years.',
    'There is far more here than ancient stone. Cairo has one of the richest collections of Islamic buildings in the world, monks still pray in some of the oldest monasteries on Earth, Alexandria looks out on the Mediterranean, and the Red Sea has coral reefs a few steps from the beach. Out west, desert oases sit among white rocks and giant dunes.',
    'Before you book, read your own government\'s travel advice. Most visitor areas are open and busy, but several border and desert areas are not, and the rules can change quickly.'
  ],

  stats: [
    { value: 7, label: 'UNESCO sites' },
    { value: 1002000, label: 'Area (km²)', format: 'compact' },
    { value: 2450, label: 'Coastline (km, about)' },
    { value: 5000, label: 'Years of recorded history (about)', format: 'compact' }
  ],

  facts: [
    { icon: '🏛️', label: 'Capital', value: 'Cairo' },
    { icon: '⚠️', label: 'Travel advice', value: 'Check your government\'s latest advice before booking; some desert and border areas are off limits' },
    { icon: '🗣️', label: 'Official language', value: 'Arabic (English is common in tourist areas)' },
    { icon: '🕌', label: 'Religion', value: 'Islam is the state religion; about one in ten Egyptians is Christian, mostly Coptic Orthodox' },
    { icon: '💰', label: 'Currency', value: 'Egyptian pound (EGP)' },
    { icon: '🕒', label: 'Time zone', value: 'UTC+2, and UTC+3 in summer' },
    { icon: '📞', label: 'Calling code', value: '+20' },
    { icon: '🚨', label: 'Emergency', value: 'Police 122 · Ambulance 123 · Tourist police 126 · Fire 180' },
    { icon: '🔌', label: 'Electricity', value: '220 V, 50 Hz — Type C and F plugs (two round pins)' },
    { icon: '🚗', label: 'Driving side', value: 'Right' },
    { icon: '🏔️', label: 'Highest point', value: 'Mount Catherine, South Sinai, about 2,640 m' },
    { icon: '🌊', label: 'Seas', value: 'Mediterranean Sea and Red Sea' },
    { icon: '🎉', label: 'National Day', value: '23 July' },
    { icon: '🏛️', label: 'Government', value: 'Republic with 27 governorates' },
    { icon: '🛂', label: 'Tourist visa', value: 'On arrival or online for many nationalities; others apply before travel' },
    { icon: '📅', label: 'Weekend', value: 'Friday and Saturday' },
    { icon: '🌐', label: 'Internet domain', value: '.eg' }
  ],

  overview: [
    { title: 'Safety and travel advice', icon: '⚠️', text: 'Cairo, the Nile Valley, Alexandria and the southern Sinai and Red Sea resorts are the main visitor areas. In January 2027 the UK government advised against all travel to North Sinai and close to the Libyan border, and against all but essential travel to parts of the Western Desert, the northern part of South Sinai and the Hala\'ib Triangle. Read your own government\'s advice before booking and again before flying, and check that your insurance covers you.' },
    { title: 'Geography', icon: '🗺️', text: 'The Nile runs the length of the country and spreads into a wide delta north of Cairo. West of the river is the Western Desert, a huge plain of sand and rock with a handful of oases. East of it, dry mountains drop to the Red Sea. The Sinai Peninsula, beyond the Suez Canal, holds the highest peaks.' },
    { title: 'History', icon: '📜', text: 'Egypt was united under one king around 3100 BC. The Old Kingdom built the great pyramids, the New Kingdom cut the royal tombs of Luxor, and Alexander the Great founded Alexandria in 331 BC. After Cleopatra\'s death in 30 BC Egypt became Roman, and later an early centre of Christianity. Arab armies brought Islam in 641, and the Fatimids founded Cairo in 969. Mamluk and Ottoman rulers followed, then the family of Muhammad Ali. British control began in 1882, and the republic was declared in 1953.' },
    { title: 'Faith & culture', icon: '🕌', text: 'Most Egyptians are Muslim, and a large Christian community, mainly Coptic Orthodox, is one of the oldest in the world. Mosques, churches and monasteries often stand close together. Hospitality, humour, tea and long evenings in cafés are part of daily life, and Egyptian films and songs are known across the Arab world.' },
    { title: 'Shopping', icon: '🛍️', text: 'Khan el-Khalili in Cairo is the best-known market, and Luxor and Aswan have lively souks of their own. Good buys are spices, cotton, hand-blown glass, copper, inlaid boxes and cartouches. Bargaining is normal. Never buy anything offered as a real antiquity: taking antiquities out of the country is a serious crime.' },
    { title: 'Food', icon: '🍲', text: 'Try koshari (rice, lentils, pasta and tomato sauce), ful and ta\'ameya for breakfast, molokhia, stuffed pigeon, grilled fish in Alexandria and feteer, a flaky layered pastry. Drink tea, sugar cane juice or hibiscus karkadeh. Use bottled or filtered water.' },
    { title: 'Climate', icon: '☀️', text: 'October to April is the best time for most of the country: warm days and cool nights. Luxor and Aswan pass 40 °C in summer, when visits are best at opening time. Alexandria is milder and can be wet in winter. Spring sometimes brings the khamsin, a hot, dusty wind. Desert and Sinai nights in winter are cold.' },
    { title: 'Laws and manners', icon: '🤝', text: 'Dress modestly in towns, and cover shoulders and knees in mosques, churches and monasteries. Ask before photographing people, and never photograph soldiers, police, bridges, checkpoints or the Suez Canal. Drones are banned without official permission. Alcohol is for licensed places only. Carry your passport or a copy. In Ramadan, do not eat or drink in the street in daylight.' }
  ],

  unesco: [
    { name: 'Memphis and its Necropolis — the Pyramid Fields from Giza to Dahshur', year: 1979, spot: 'giza-pyramids' },
    { name: 'Ancient Thebes with its Necropolis', year: 1979, spot: 'karnak-temple' },
    { name: 'Nubian Monuments from Abu Simbel to Philae', year: 1979, spot: 'abu-simbel' },
    { name: 'Historic Cairo', year: 1979, spot: 'al-muizz-street' },
    { name: 'Abu Mena', year: 1979, spot: 'abu-mena' },
    { name: 'Saint Catherine Area', year: 2002, spot: 'saint-catherine-monastery' },
    { name: 'Wadi Al-Hitan (Whale Valley)', year: 2005, spot: 'wadi-al-hitan' }
  ],

  categories: {
    ancient: { label: 'Ancient Egypt', icon: '🏺' },
    religious: { label: 'Mosques & churches', icon: '🕌' },
    heritage: { label: 'Heritage & old towns', icon: '🏛️' },
    museums: { label: 'Museums', icon: '🖼️' },
    nature: { label: 'Nature & desert', icon: '🏜️' },
    coast: { label: 'Coast & diving', icon: '🌊' },
    modern: { label: 'Modern', icon: '🏙️' },
    shopping: { label: 'Shopping', icon: '🛍️' },
    entertainment: { label: 'Family & fun', icon: '🎢' }
  },

  regions: [
    { id: 'cairo', name: 'Cairo', nativeName: 'القاهرة', capital: 'Cairo', description: 'The capital holds the old city of a thousand minarets, the Coptic quarter, the citadel and two of the country\'s great museums.', history: ['The Arab commander Amr ibn al-As founded Fustat beside a Roman fortress in 641. The Fatimids built a new walled city, al-Qahira, just north of it in 969, and that name became Cairo.', 'Under the Mamluk sultans, from 1250 to 1517, Cairo was one of the largest and richest cities in the world. Many of the mosques and schools you see today date from that time.'], governorates: ['Cairo'] },
    { id: 'giza', name: 'Giza & Saqqara', nativeName: 'الجيزة وسقارة', capital: 'Giza', description: 'On the west bank of the Nile, the desert edge is lined with pyramids, from the famous three at Giza to the first step pyramid at Saqqara and the early experiments at Dahshur.', history: ['This was the burial ground of Memphis, the capital of the Old Kingdom. Kings built pyramids along the desert edge from about 2670 BC.', 'The pyramid fields from Giza to Dahshur were listed by UNESCO in 1979. The Grand Egyptian Museum opened beside them in November 2025.'], governorates: ['Saqqara', 'Dahshur', 'Mit Rahina'] },
    { id: 'alexandria', name: 'Alexandria & North Coast', nativeName: 'الإسكندرية والساحل الشمالي', capital: 'Alexandria', description: 'Egypt\'s second city faces the Mediterranean with a long seafront, Greek and Roman remains and a modern library. Beaches and the battlefield of El Alamein lie to the west.', history: ['Alexander the Great founded the city in 331 BC. Under the Ptolemies its lighthouse and library were famous across the ancient world.', 'In the 19th and early 20th centuries it grew again as a busy port with large Greek, Italian and other communities.'], governorates: ['Borg El Arab', 'El Alamein', 'Marsa Matruh'] },
    { id: 'delta-canal', name: 'Nile Delta & Suez Canal', nativeName: 'الدلتا وقناة السويس', capital: 'Tanta', description: 'Few tourists stop in the green delta, which hides ruined capitals, desert monasteries and the brick houses of Rosetta. The canal cities stand along one of the busiest waterways in the world.', history: ['Several ancient capitals stood in the delta, among them Tanis and Bubastis. Much of their stone was carried off in later times.', 'The Suez Canal opened in 1869. Egypt nationalised it in 1956, and a wider section opened in 2015.'], governorates: ['Rosetta', 'Wadi El Natrun', 'San el-Hagar', 'Ismailia', 'Port Said'] },
    { id: 'middle-egypt', name: 'Fayoum & Middle Egypt', nativeName: 'الفيوم ومصر الوسطى', capital: 'Minya', description: 'Lakes, waterfalls and fossil whales lie within reach of Cairo in the Fayoum. Further south are painted rock tombs, Akhenaten\'s lost capital and some of the oldest monasteries.', history: ['Kings of the Middle Kingdom turned the Fayoum into rich farmland about 1900 BC.', 'Around 1346 BC Akhenaten built a new capital at Amarna for his one god, the Aten. It was abandoned soon after his death.'], governorates: ['Fayoum', 'Meidum', 'Al-Qusiya', 'Sohag'] },
    { id: 'luxor', name: 'Luxor & Upper Egypt', nativeName: 'الأقصر وصعيد مصر', capital: 'Luxor', description: 'Ancient Thebes has the greatest group of monuments in the country: Karnak and Luxor Temple on the east bank, royal tombs and temples on the west. Abydos and Dendera lie to the north.', history: ['Thebes was the religious heart of the New Kingdom, about 1550 to 1070 BC, when kings were buried in the hills across the river.', 'In November 1922 Howard Carter\'s team found the tomb of Tutankhamun here, almost complete.'], governorates: ['Qena', 'Abydos', 'Esna'] },
    { id: 'aswan', name: 'Aswan & Nubia', nativeName: 'أسوان والنوبة', capital: 'Aswan', description: 'The Nile is at its most beautiful here, with granite islands, sailing boats and Nubian villages. Temples saved from the rising water stand at Philae, Kalabsha and Abu Simbel.', history: ['Aswan was the frontier town of ancient Egypt and the source of its red granite.', 'When the High Dam was built in the 1960s, a UNESCO campaign moved whole temples to higher ground. Many Nubian villages were lost under Lake Nasser, and their people were resettled.'], governorates: ['Abu Simbel', 'Kom Ombo', 'Edfu'] },
    { id: 'red-sea', name: 'Red Sea Coast', nativeName: 'ساحل البحر الأحمر', capital: 'Hurghada', description: 'Coral reefs, islands and resorts run from El Gouna to Marsa Alam, with two of the oldest Christian monasteries in the mountains behind.', history: ['Ancient expeditions sailed from ports on this coast to the land of Punt.', 'Hurghada began as a fishing village in the early 20th century and became a resort from the 1980s.'], governorates: ['El Gouna', 'Zafarana', 'El Quseir', 'Marsa Alam', 'Safaga'] },
    { id: 'south-sinai', name: 'South Sinai', nativeName: 'جنوب سيناء', capital: 'El Tor', description: 'High red mountains meet some of the best diving water in the world. Mount Sinai and Saint Catherine\'s Monastery stand inland from Sharm El Sheikh, Dahab and Nuweiba.', history: ['Pilgrims have come to the foot of Mount Sinai since at least the 4th century.', 'Israel occupied Sinai in 1967. It returned to Egypt in stages, ending in 1982, with Taba following in 1989.'], governorates: ['Saint Catherine', 'Sharm El Sheikh', 'Dahab', 'Nuweiba', 'Taba'] },
    { id: 'western-desert', name: 'Western Desert & Oases', nativeName: 'الصحراء الغربية والواحات', capital: 'Kharga', description: 'Springs, palms and mud-brick towns break up a desert larger than many countries. Siwa keeps its own language, and the White Desert looks like a field of snow.', history: ['Caravans crossed this desert from oasis to oasis for thousands of years.', 'Alexander the Great travelled to the oracle at Siwa in 331 BC.'], governorates: ['Siwa', 'Farafra', 'Bahariya', 'Dakhla'] }
  ],

  travel: [
    { icon: '⚠️', title: 'Travel advice first', text: 'Read your own government\'s page on Egypt before you book and again before you fly. North Sinai, the Libyan border and parts of the Western Desert are closed or advised against, and some desert trips need a permit and an official guide.' },
    { icon: '🛂', title: 'Visa', text: 'Citizens of many countries can buy a 30-day tourist visa at the airport for 30 US dollars in cash (2026 price). Cairo Airport has also sold digital visas by card since August 2026, for 36 dollars. The online e-Visa is open to about 75 nationalities. Visitors who fly to Sharm El Sheikh and stay only in the south Sinai resorts for up to 15 days can often enter on a free stamp. Passports must be valid for at least 6 months. A government levy went up by 3 dollars on 1 January 2027, so expect to pay a little more.', link: { label: 'Official e-Visa portal', url: 'https://visa2egypt.gov.eg' } },
    { icon: '✈️', title: 'Getting in', text: 'Cairo (CAI) is the main gateway. Sphinx International (SPX) is closer to the pyramids. Hurghada (HRG), Sharm El Sheikh (SSH) and Marsa Alam (RMF) serve the Red Sea, Luxor (LXR) and Aswan (ASW) serve the south, and Alexandria uses Borg El Arab (HBE).' },
    { icon: '🚆', title: 'Getting around', text: 'Trains run from Alexandria through Cairo to Luxor and Aswan, with day trains and a sleeper. Domestic flights save time on long trips, and comfortable coaches reach the Red Sea and Sinai. Cairo has a cheap metro with three lines, and a monorail to the new capital opened in 2026. Ride-hailing apps show the price before you get in. A Nile cruise between Luxor and Aswan usually takes three or four nights.', link: { label: 'Egyptian National Railways', url: 'https://enr.gov.eg' } },
    { icon: '🎟️', title: 'Tickets and passes', text: 'Most big sites take bank cards only, so carry one that works abroad, plus a spare. Prices here are for foreign adults in Egyptian pounds and were checked in December 2026. Students with a valid card usually pay half. The Grand Egyptian Museum is sold online only, with a time slot. Ask about the five-day Cairo and Luxor passes if you plan many sites.', link: { label: 'Ministry of Tourism and Antiquities sites', url: 'https://egymonuments.gov.eg' } },
    { icon: '💳', title: 'Money and tips', text: 'Cards work in hotels, large shops and the main ticket offices. Keep small notes for taxis, cafés, toilets and tips, called baksheesh, which are expected for small services. Agree the price of a boat, carriage or camel ride before you start.' },
    { icon: '🕌', title: 'Mosques, churches & Ramadan', text: 'Muslims can pray in any mosque. Other visitors are welcome in the historic mosques outside prayer times. Monasteries may close during fasts and feasts. Many sites shorten their hours in Ramadan, so check before you go.' },
    { icon: '⛑️', title: 'Heat, sea & roads', text: 'Carry water and a hat, and start early in the south. Dive only with a well-reviewed operator, and do not touch coral or feed fish. Avoid long road journeys at night. Ask about safety and insurance before you book a balloon, quad bike or boat trip.' }
  ],

  spots: [
    {
      id: 'egyptian-museum-cairo', name: 'Egyptian Museum, Tahrir', nativeName: 'المتحف المصري بالتحرير',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'ancient'], featured: true,
      coords: [30.0478, 31.2336], wiki: 'https://en.wikipedia.org/wiki/Egyptian_Museum',
      tagline: 'The pink museum that taught the world about ancient Egypt.',
      overview: [
        'The old museum on Tahrir Square is packed with statues, coffins, jewellery and papyri from every period of ancient Egypt. Tutankhamun\'s treasures have moved to the Grand Egyptian Museum, but the halls are still full of first-rate pieces.',
        'Look for the Narmer Palette, the statue of King Khafre with a falcon behind his head, and the gold of the royal tombs of Tanis.'
      ],
      history: [
        'In the early 19th century many of Egypt\'s antiquities were sold or taken abroad. The French scholar Auguste Mariette wanted to keep them in the country. With the support of the rulers of Egypt he started a museum at Boulaq, beside the Nile, and it opened in 1863.',
        'A Nile flood damaged the Boulaq museum in 1878, and some pieces were lost. The collection moved to a palace in Giza in 1891, but a safe and permanent building was still needed.',
        'The French architect Marcel Dourgnon designed the pink building on what is now Tahrir Square. The first stone was laid in 1897, and the museum opened in November 1902. Mariette did not live to see it, but he is buried in a stone tomb in the garden.',
        'For most of the 20th century the museum was famous above all for the treasures of Tutankhamun. In April 2021, 22 royal mummies were carried through the city in a televised parade to their new home in Fustat. The last of Tutankhamun\'s objects left in October 2025 for the new museum at Giza. The old halls are now being arranged again around their many other masterpieces.'
      ],
      religious: null,
      highlights: ['Narmer Palette', 'Diorite statue of King Khafre', 'Treasures of Tanis', 'Amarna room'],
      hours: { summary: 'Daily 9:00 – 17:00; ticket office closes at 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 550 for adults, EGP 275 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'On the north side of Tahrir Square in central Cairo', transport: 'Sadat station on Metro lines 1 and 2, at Tahrir Square' },
      bestTime: 'At opening time, before the tour groups', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Labels are short, so a guide or audio guide helps a lot.', 'The Grand Egyptian Museum needs a separate day and ticket.', 'The royal mummies are now in the National Museum of Egyptian Civilization, not here.']
    },
    {
      id: 'national-museum-egyptian-civilization', name: 'National Museum of Egyptian Civilization', nativeName: 'المتحف القومي للحضارة المصرية',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'ancient'], featured: true,
      coords: [30.0084, 31.2482], wiki: 'https://en.wikipedia.org/wiki/National_Museum_of_Egyptian_Civilization',
      tagline: 'Meet the pharaohs themselves, face to face.',
      overview: [
        'This modern museum in Fustat tells the story of Egypt from prehistory to today in one large hall. Most people come for the floor below, where 20 royal mummies lie in dark, quiet rooms designed like the Valley of the Kings.',
        'Among them are Ramses II, Seti I and Queen Hatshepsut. The building looks over a small lake near the oldest part of Cairo.'
      ],
      history: [
        'The idea for a museum about all of Egyptian history goes back to a UNESCO campaign that began in 1982. The same campaign led to the Nubian Museum in Aswan. The Egyptian architect El-Ghazzali Kosseiba won the competition to design the building in 1984.',
        'It took many years to find the right place. In the end the site chosen was in Fustat, the first Muslim capital of Egypt, founded in 641. Archaeologists dug there first, and the foundation stone was laid in 2002. The museum opened in part in 2017.',
        'The royal mummies have a long story of their own. Around 3,000 years ago priests in Thebes moved the bodies of famous kings out of their robbed tombs and hid them together. One hiding place, near Deir el-Bahari, became known to scholars in 1881. Another was found in the Valley of the Kings in 1898.',
        'On 3 April 2021 the Pharaohs\' Golden Parade brought 22 mummies, 18 kings and 4 queens, from Tahrir Square to Fustat in specially made vehicles. The museum then opened fully. Twenty of the mummies are on show, and visitors are asked to be silent and not to take photos there.'
      ],
      religious: null,
      highlights: ['Royal Mummies Hall', 'Main hall from prehistory to modern times', 'Textile museum', 'View over the lake of Ain El Sira'],
      hours: { summary: 'Daily from 9:00; closing time differs between sources (16:00 or 17:00), with an evening opening on Friday', note: 'Confirm the hours on the museum website.' },
      tickets: { required: true, price: 'EGP 550 for adults, EGP 300 for students', how: ['One ticket covers the main hall and the mummies.', 'An increase to EGP 700 was announced for 1 April 2027.'], links: [{ label: 'Official website', url: 'https://nmec.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Fustat, south of the old city', transport: 'Taxi or ride-hailing app; Mar Girgis metro station is about 2 km away' },
      bestTime: 'Any time of year; weekday mornings are quietest', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Photography is not allowed in the Royal Mummies Hall.', 'Combine it with Coptic Cairo, a short taxi ride away.']
    },
    {
      id: 'cairo-citadel', name: 'Citadel of Saladin', nativeName: 'قلعة صلاح الدين',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'religious', 'museums'], unesco: true, featured: true,
      coords: [30.0293, 31.2621], wiki: 'https://en.wikipedia.org/wiki/Cairo_Citadel',
      tagline: 'Seven centuries of power on a hill above the city.',
      overview: [
        'The citadel was the seat of Egypt\'s rulers for almost 700 years. Inside its walls are mosques, palaces and museums, and a terrace with a view over Cairo that reaches the pyramids on a clear day.',
        'The Mosque of Muhammad Ali, with its tall thin minarets and lamp-lit dome, is the landmark of the skyline. The older Mosque of al-Nasir Muhammad next to it is quieter and just as fine.'
      ],
      history: [
        'Saladin began the fortress in 1176 to defend Cairo against the Crusaders. He chose a rocky hill below the Mokattam cliffs. Water came from a spiral well about 85 metres deep, cut through solid rock. Saladin spent most of his reign at war and hardly lived here. His nephew al-Kamil was the first ruler to make it his home.',
        'The Mamluk sultans filled the hill with palaces. Al-Nasir Muhammad built his mosque here in 1318 and rebuilt it in 1335. After the Ottomans took Egypt in 1517, their governors and soldiers lived inside the walls. The small mosque of Suleiman Pasha, from 1528, was the first in Egypt in the Ottoman style.',
        'In 1811 Muhammad Ali invited the Mamluk leaders to a ceremony here and had them killed on the way out, which ended their power. He pulled down many old palaces and built the great mosque with the tall minarets between 1830 and 1848. He is buried in it. The clock in its courtyard was a gift from France.',
        'Rulers lived in the citadel until Abdeen Palace replaced it in 1874. British troops used it from 1882 to 1946, and then the Egyptian army. Most of it has been open to visitors since the 1980s.'
      ],
      religious: ['The mosques inside the walls are open to visitors of every faith. Muslims can pray there.'],
      highlights: ['Mosque of Muhammad Ali', 'Mosque of al-Nasir Muhammad', 'Terrace view over Cairo', 'Military and police museums'],
      hours: { summary: 'Daily from 8:00 (9:00 in summer) to 16:00 or 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 550 for adults, EGP 275 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Salah Salem Street, on the edge of the Mokattam hills', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Late afternoon on a clear day', duration: '2–3 hours',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Shoes come off in the mosques, so socks are useful.', 'Sultan Hassan and al-Rifa\'i mosques are a short walk downhill.']
    },
    {
      id: 'khan-el-khalili', name: 'Khan el-Khalili', nativeName: 'خان الخليلي',
      region: 'cairo', city: 'Cairo', categories: ['shopping', 'heritage'], unesco: true, featured: true,
      coords: [30.0477, 31.2623], wiki: 'https://en.wikipedia.org/wiki/Khan_el-Khalili',
      tagline: 'A market that has hardly stopped talking since 1382.',
      overview: [
        'Cairo\'s most famous market is a maze of lanes filled with lamps, silver, spices, perfume bottles and plenty of souvenirs. The further you go from the main square, the more you find craftsmen at work.',
        'Stop for mint tea at El Fishawy, a café that says it has been open day and night for more than two hundred years.'
      ],
      history: [
        'The caliphs of Fatimid Cairo were buried here, beside their great palace. In 1382 the Mamluk emir Jaharkas al-Khalili cleared the burial ground and built a large inn for merchants. Traders slept upstairs, and their goods and animals stayed around the courtyard below. The market took his name.',
        'Cairo was then one of the great trading cities of the world. Spices, silk, precious stones and carpets passed through on the way between Asia and Europe. Sultan al-Ghuri rebuilt much of the market in the early 16th century, and some of his tall gateways still stand.',
        'Under Ottoman rule many Turkish merchants had shops here, and each craft kept to its own lane. That order has faded, but gold, copper and spices still have their own streets. European travellers of the 19th century wrote about the market and painted it, and it became a sight that every visitor wanted to see.',
        'The novelist Naguib Mahfouz, who won the Nobel Prize in 1988, was born nearby and set several books in these lanes. He was often seen at El Fishawy café.'
      ],
      religious: null,
      highlights: ['Old gateways of Sultan al-Ghuri', 'El Fishawy café', 'Lamps, copper and silver', 'Al-Hussein Square'],
      hours: { summary: 'Shops about 10:00 – 23:00; quieter on Friday morning, and some shops close on Sunday', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Next to al-Hussein Square in Islamic Cairo; streets are narrow, so get out at the square', transport: 'Bab El Shaaria or Attaba metro station, then a 15–20 minute walk, or a taxi' },
      bestTime: 'Late afternoon and evening', duration: '1–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Bargain with a smile; the first price is rarely the last.', 'Keep your bag closed in the crowd.', 'Anything sold as a real antiquity is either fake or illegal.']
    },
    {
      id: 'al-azhar-mosque', name: 'Al-Azhar Mosque', nativeName: 'الجامع الأزهر',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true, featured: true,
      coords: [30.0457, 31.2626], wiki: 'https://en.wikipedia.org/wiki/Al-Azhar_Mosque',
      tagline: 'The first mosque of Cairo and a thousand years of learning.',
      overview: [
        'Al-Azhar is the heart of religious study in Egypt and one of the most respected centres of Sunni learning in the world. Its white marble courtyard is calm, bright and often full of students reading.',
        'Five minarets from different centuries rise over the walls, so the building is a short history of Cairo\'s architecture.'
      ],
      history: [
        'The Fatimid general Jawhar al-Siqilli began the mosque in 970, soon after he founded Cairo. The first prayers were held in 972. The name is usually linked to Fatima al-Zahra, daughter of the Prophet Muhammad (peace be upon him), from whom the Fatimids said they came.',
        'Teaching began within a few years, so al-Azhar is one of the oldest places of higher learning in the world that is still active. Saladin ended its Shia teaching in the 12th century, and for a time Friday prayers were not held here. The Mamluk sultans revived it as a Sunni school in the 13th century, and students came from many countries.',
        'Rulers added to the building for centuries. Two of its minarets are from sultans Qaitbay and al-Ghuri, and the emir Abd al-Rahman Katkhuda enlarged it greatly in the 18th century. In October 1798 the people of Cairo rose against the French army, and Napoleon\'s guns fired on the mosque from the citadel.',
        'In 1961 al-Azhar became a modern university with faculties such as medicine and engineering, and women were admitted. The mosque kept its study circles. A large restoration, paid for by Saudi Arabia, was finished in 2018.'
      ],
      religious: ['A working mosque for the five daily prayers and the Friday prayer, with study circles open to worshippers.'],
      highlights: ['White marble courtyard', 'Double minaret of Sultan al-Ghuri', 'Old prayer hall with its forest of columns'],
      hours: { summary: 'Open daily; visitors should avoid the prayer times', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Azhar Street, opposite al-Hussein Square', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning, between prayers', duration: '45 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Women are lent a robe at the door if they need one.', 'Khan el-Khalili is just across the road.']
    },
    {
      id: 'al-muizz-street', name: 'Al-Muizz Street', nativeName: 'شارع المعز لدين الله الفاطمي',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'religious'], unesco: true, featured: true,
      coords: [30.0508, 31.2613], wiki: 'https://en.wikipedia.org/wiki/Muizz_Street',
      tagline: 'One kilometre with more medieval monuments than most cities.',
      overview: [
        'This was the main street of Fatimid and Mamluk Cairo. Mosques, schools, fountains and merchants\' houses stand shoulder to shoulder between two old city gates, Bab al-Futuh in the north and Bab Zuwayla in the south.',
        'The northern half is paved and mostly free of cars. At night the stone fronts are lit, and families come out to walk.'
      ],
      history: [
        'The street was laid out when the Fatimids founded Cairo in 969. It is named after their caliph al-Mu\'izz, who came from Tunisia to live in the new city. At first ordinary people could not live inside the walls, which held the palaces, the army and the court.',
        'Two palaces once faced each other here, and the open space between them gave the area its name, Bayn al-Qasrayn, which means between the two palaces. The small al-Aqmar Mosque of 1125 is one of the few buildings left from that time. Its carved stone front was something new in Cairo.',
        'After Saladin opened the city to everyone, the street became its main market. The Mamluk sultans wanted to be seen here, so Qalawun, al-Nasir Muhammad and Barquq built their schools and tombs side by side on the land of the old palaces. Ottoman rulers and rich merchants added fountains where anyone could drink, with schoolrooms above them.',
        'Historic Cairo became a UNESCO World Heritage Site in 1979. A long restoration turned the northern part of the street into an open-air museum about 2010.'
      ],
      religious: null,
      highlights: ['Bab al-Futuh and Bab al-Nasr gates', 'Al-Aqmar Mosque with its carved front', 'Sabil-Kuttab of Katkhuda', 'Evening lights'],
      hours: { summary: 'The street is always open; monuments about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free to walk; EGP 220 for the monuments ticket', how: ['One ticket covers several monuments on the street. Buy it at the ticket office near the Qalawun complex.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Between al-Azhar Street and Bab al-Futuh; enter on foot', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Late afternoon into the evening', duration: '2–3 hours',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Start at Bab al-Futuh and walk south, which ends at Khan el-Khalili.', 'Some monuments close without notice for repairs.']
    },
    {
      id: 'qalawun-complex', name: 'Qalawun Complex', nativeName: 'مجموعة السلطان قلاوون',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true,
      coords: [30.0496, 31.261], wiki: 'https://en.wikipedia.org/wiki/Qalawun_complex',
      tagline: 'A hospital, a school and one of the most beautiful tombs in Islam.',
      overview: ['Three buildings in one stand on al-Muizz Street: a school, a tomb and what is left of a great hospital. The tomb chamber is the reason to come, with its coloured marble, carved stucco, gilded ceiling and soft light through stained glass.'],
      history: [
        'Al-Mansur Qalawun was brought to Egypt as a slave soldier and rose to rule Egypt and Syria. Before he was sultan he fell ill in Damascus and was treated in its famous hospital. The historian al-Maqrizi says that he promised to build one like it if God gave him the throne.',
        'He kept the promise in 1284 and 1285. The whole complex, on the site of a Fatimid palace, took only about thirteen months. Al-Maqrizi also tells of its dark side: builders, passers-by and Mongol prisoners were forced to work on it.',
        'The hospital treated rich and poor, men and women, without charge. Medical care went on at this place for centuries, and an eye hospital still works on the site. Qalawun died in 1290 and was buried in the tomb chamber, where his son al-Nasir Muhammad was later laid beside him.',
        'An earthquake in 1302 damaged the minaret, and al-Nasir Muhammad repaired it. His own school next door has an unusual doorway. It is a Gothic church portal, brought from Acre after the Mamluks took that city from the Crusaders in 1291.'
      ],
      religious: null,
      highlights: ['Tomb chamber of Sultan Qalawun', 'Marble and mother-of-pearl walls', 'Minaret decorated with stucco lace'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'Included in the al-Muizz Street ticket, EGP 220', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Muizz Street, a few minutes\' walk north of Khan el-Khalili', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning, when light comes through the windows', duration: '45 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Ask whether the tomb chamber is open before you pay.']
    },
    {
      id: 'al-hakim-mosque', name: 'Mosque of al-Hakim', nativeName: 'جامع الحاكم بأمر الله',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true,
      coords: [30.0545, 31.2637], wiki: 'https://en.wikipedia.org/wiki/Al-Hakim_Mosque',
      tagline: 'A huge, bright courtyard beside the northern gates.',
      overview: ['The second largest Fatimid mosque in Cairo has a wide courtyard of polished marble and two strange, tower-like minarets. It is peaceful, and children often play on the cool floor in the evening.'],
      history: [
        'Caliph al-Aziz began the mosque in 990, and his son al-Hakim finished it in 1013. It stood outside the first city wall. When the vizier Badr al-Jamali built the stronger wall that you see today, in 1087, the mosque was taken inside it, next to the gate Bab al-Futuh.',
        'Al-Hakim is one of the most debated figures in Egyptian history. He came to the throne at the age of 11 and was known for sudden and harsh orders. One night in 1021 he rode out to the Mokattam hills and was never seen again.',
        'An earthquake in 1303 broke the tops of the minarets, and they were given new ones soon after. The heavy stone bases around them are older and hide the first towers inside.',
        'Over the centuries the building served as a prison, a stable, a French fort and a store, and for a time it held the first museum of Islamic art in Cairo. By the 20th century much of it was in ruins. The Dawoodi Bohra community, who trace their faith to the Fatimids, rebuilt it about 1980. After more restoration it reopened in February 2023.'
      ],
      religious: ['A working mosque, important to the Bohra community.'],
      highlights: ['Marble courtyard', 'Monumental entrance', 'Minarets inside stone towers'],
      hours: { summary: 'Open daily; visit between prayers', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Beside Bab al-Futuh at the north end of al-Muizz Street', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Late afternoon', duration: '30 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Walk through Bab al-Futuh next door to see the old city wall.']
    },
    {
      id: 'bayt-al-suhaymi', name: 'Bayt al-Suhaymi', nativeName: 'بيت السحيمي',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'museums'], unesco: true,
      coords: [30.0522, 31.2624], wiki: 'https://en.wikipedia.org/wiki/Bayt_al-Suhaymi',
      tagline: 'How a rich Cairo family lived, courtyard and all.',
      overview: ['This merchant\'s house is the best place to see domestic life in Ottoman Cairo. Rooms open onto a garden courtyard, and wooden mashrabiya screens let the breeze in while keeping the family out of sight.'],
      history: [
        'The oldest part was built in 1648 by Sheikh Abd al-Wahhab al-Tablawi. A second part was added in 1796 by Ismail Shalabi, who joined the two into one large house. That was only two years before Napoleon\'s army arrived in Cairo.',
        'It is named after Sheikh Muhammad Amin al-Suhaymi, a scholar of al-Azhar, who was among its last private owners. The family sold it to the state in the early 1930s.',
        'The plan shows how rich families lived. Male guests were received on the ground floor, in cool halls with marble and painted wood. The family had its own rooms upstairs, called the haramlik, where women could look out through the screens without being seen. Tall wind catchers on the roof brought the north breeze inside.',
        'The earthquake of October 1992 damaged many old houses in this quarter. Bayt al-Suhaymi was then carefully restored with help from the Arab Fund for Economic and Social Development, together with the lane in front of it, Darb al-Asfar. The work ended about 2000.'
      ],
      religious: null,
      highlights: ['Garden courtyard', 'Mashrabiya windows', 'Painted ceilings and tiled rooms'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 (al-Muizz Street ticket)', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Darb al-Asfar, a lane off the northern part of al-Muizz Street', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Folk music and puppet shows are sometimes held here in the evening; ask at the door.']
    },
    {
      id: 'al-hussein-mosque', name: 'Al-Hussein Mosque', nativeName: 'مسجد الإمام الحسين',
      region: 'cairo', city: 'Cairo', categories: ['religious'], unesco: true, muslimSite: true,
      coords: [30.0478, 31.2631], wiki: 'https://en.wikipedia.org/wiki/Al-Hussein_Mosque,_Cairo',
      tagline: 'The mosque Cairo loves most.',
      overview: ['Named after Husayn ibn Ali, the grandson of the Prophet Muhammad (peace be upon him), this mosque is one of the most visited in Egypt. The square in front fills with families every evening, above all in Ramadan.'],
      history: [
        'Husayn ibn Ali was killed at Karbala in Iraq in 680. Many Muslims in Egypt believe that his head was later kept in Ascalon and brought to Cairo in 1153, when the Crusaders were taking that town. The Fatimid rulers built a shrine for it beside their palace. Other places, such as Karbala and Damascus, also claim it.',
        'The shrine stayed important after the Fatimids fell in 1171. Later rulers repaired and enlarged it many times. The oldest part still standing is a gateway with a minaret base from the 13th century, on the southern side.',
        'Most of the present building was completed in the 1870s under Khedive Ismail. He had seen much of Europe, and the pointed windows look almost Gothic, while the thin minarets are in the Ottoman style.',
        'The mosque was enlarged in the 20th century and again in 2022, when it reopened with a new silver screen around the tomb. Its yearly festival, the mawlid of Husayn, brings very large crowds from all over Egypt.'
      ],
      religious: ['A working mosque with separate entrances for men and women. Visitors who are not Muslim usually see it from the square.'],
      highlights: ['Shrine of Husayn', 'Busy square with cafés', 'Large folding sunshades'],
      hours: { summary: 'Open daily for prayer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Hussein Square, next to Khan el-Khalili', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Evening, especially in Ramadan', duration: '30 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['On the Prophet\'s birthday and Husayn\'s own festival the area is extremely crowded.']
    },
    {
      id: 'al-ghuri-complex', name: 'Al-Ghuri Complex', nativeName: 'مجموعة السلطان الغوري',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'religious'], unesco: true,
      coords: [30.0458, 31.2597], wiki: 'https://en.wikipedia.org/wiki/Sultan_Al-Ghuri_Complex',
      tagline: 'The last great work of the Mamluks.',
      overview: ['Two striped buildings face each other across al-Muizz Street: a mosque with a school on one side, and a tomb with a fountain on the other. Around the corner is the merchants\' inn, the Wikala, where artists now work.'],
      history: [
        'Qansuh al-Ghuri became sultan in 1501, when he was already about 60. Egypt was in trouble. Portuguese ships had found the way around Africa to India, and the rich spice trade that paid for Cairo\'s great buildings was leaving the city.',
        'Even so, he built this complex between 1503 and 1505. He paid for part of it with heavy taxes and with marble taken from other buildings, and people in Cairo joked about it. The space between the two sides once had a wooden roof, and silk merchants sold their cloth in its shade.',
        'In 1516 the old sultan led his army to Syria against the Ottomans. He died in the battle of Marj Dabiq, north of Aleppo, and his body was never found, so he does not lie in his own tomb. Within a year Egypt was an Ottoman province.',
        'The merchants\' inn around the corner, the Wikala of al-Ghuri, is from 1504. It is one of the best kept of the hundreds of inns that Cairo once had. Goods were stored on the lower floors, and traders rented the rooms above.'
      ],
      religious: null,
      highlights: ['Striped stone fronts', 'Red chequered minaret', 'Wikala al-Ghuri with its tall courtyard'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 150 for the dome; EGP 100 for the Wikala', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Azhar Street at al-Muizz Street, on the south side of the footbridge', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Afternoon', duration: '1 hour',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['The Wikala has long hosted a popular Sufi dance show on some evenings. Ask there for the current days.']
    },
    {
      id: 'bab-zuwayla', name: 'Bab Zuwayla', nativeName: 'باب زويلة',
      region: 'cairo', city: 'Cairo', categories: ['heritage'], unesco: true,
      coords: [30.0428, 31.2578], wiki: 'https://en.wikipedia.org/wiki/Bab_Zuweila',
      tagline: 'Climb a gate for the best view of old Cairo.',
      overview: ['The southern gate of the Fatimid city has two round towers that carry the minarets of the mosque next door. You can walk along the top and then climb a minaret for a view over hundreds of domes.'],
      history: [
        'The first walls of Cairo were made of mud brick. In the 1080s the vizier Badr al-Jamali, a general of Armenian origin, replaced them with strong stone walls. This southern gate was finished in 1092. It is named after the Zuwayla, a Berber tribe whose soldiers lived nearby.',
        'The gate was also a stage. Sultans watched the yearly caravan leave for Makkah from here. It was a place of public punishment too, and Tuman Bay, the last Mamluk sultan, was hanged here in 1517 after the Ottomans had taken the city.',
        'Sultan al-Mu\'ayyad Shaykh was once held in a terrible prison beside the gate. He promised that if he came to power, he would turn it into a holy place. He kept his word, built his mosque on the spot between 1415 and 1421, and used the two towers as the base for his minarets.',
        'People also call the gate Bab al-Mitwalli. For a long time many believed that a holy man\'s spirit lived behind the door, and they hung small pieces of cloth on it to ask for help. The gate was restored about 2003.'
      ],
      religious: null,
      highlights: ['Rooftop walk', 'Minarets of al-Mu\'ayyad', 'Tentmakers\' Market across the street'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 100 for adults, EGP 50 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'South end of al-Muizz Street, 10 minutes\' walk from al-Azhar Street', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Mid-afternoon, for warm light on the domes', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The minaret stairs are dark, steep and narrow.', 'Visit the covered Tentmakers\' Market, al-Khayamiya, for hand-sewn cloth.']
    },
    {
      id: 'sultan-hassan-mosque', name: 'Mosque-Madrasa of Sultan Hassan', nativeName: 'مسجد ومدرسة السلطان حسن',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true, featured: true,
      coords: [30.0321, 31.2564], wiki: 'https://en.wikipedia.org/wiki/Mosque-Madrasa_of_Sultan_Hasan',
      tagline: 'Mamluk Cairo at its most powerful.',
      overview: [
        'The walls rise like a cliff, and the doorway alone is almost 38 metres high. Inside, a dark passage leads to an open courtyard with four great arched halls, where chains for hundreds of lamps hang in the silence.',
        'Many visitors find it the most impressive building in Islamic Cairo.'
      ],
      history: [
        'Sultan al-Nasir Hassan, a grandson of Qalawun, first came to the throne as a boy of about 12. Soon afterwards the Black Death reached Cairo and killed a great part of its people. The property of families who died without heirs went to the state, and some of that wealth probably paid for this building.',
        'Work began in 1356. It was both a mosque and a school for the four Sunni schools of law, with rooms for the students on several floors. An emir named Muhammad ibn Biylik al-Muhsini directed the work, and it was among the most expensive buildings of medieval Cairo.',
        'Four minarets were planned. One fell in 1361 and killed many people, among them children of the school. About a month later the sultan was murdered by his own commander. His body was never found, and the great tomb that he had prepared stayed without him. Some of the decoration was never finished.',
        'The building stands close to the citadel and is as strong as a fortress. In times of revolt, rebels fired on the citadel from its roof, and cannon were fired back. One of the minarets collapsed in 1659, and both it and the dome were rebuilt in the years after.'
      ],
      religious: null,
      highlights: ['Giant entrance portal', 'Courtyard with four vaulted halls', 'Marble prayer niche', 'Tomb chamber under the dome'],
      hours: { summary: 'Daily about 9:00 – 16:00; closed to visitors around Friday prayers', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['The ticket also covers the al-Rifa\'i Mosque next door.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Salah al-Din Square, below the citadel', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning, when sun reaches the courtyard', duration: '1 hour',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Stand in the centre and listen: the echo is part of the building.']
    },
    {
      id: 'al-rifai-mosque', name: 'Al-Rifa\'i Mosque', nativeName: 'مسجد الرفاعي',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], muslimSite: true,
      coords: [30.0328, 31.2571], wiki: 'https://en.wikipedia.org/wiki/Al-Rifa\'i_Mosque',
      tagline: 'Kings of Egypt and the last Shah of Iran rest here.',
      overview: ['Built to match its huge neighbour, Sultan Hassan, this mosque looks medieval but is only about a century old. Marble from several countries, gilded ceilings and carved wood make it one of the richest interiors in Cairo.'],
      history: [
        'A small shrine linked to the Rifa\'i Sufi order stood here for a long time. In 1869 Khushyar Hanim, mother of Khedive Ismail, ordered a great new mosque in its place, with tombs for her family. It was the year the Suez Canal opened, when Ismail wanted Cairo to look like a modern capital.',
        'The first architect was Hussein Fahmy. Money ran out as Egypt fell into debt, and work stopped about 1880. The mosque stood unfinished for some 25 years. Then the Hungarian architect Max Herz, who cared for Cairo\'s old monuments, completed it. It was finished in 1912.',
        'It is the burial place of Khushyar Hanim, Khedive Ismail, Sultan Hussein Kamel and King Fuad I. King Farouk, the last adult king of Egypt, lost his throne in 1952 and died in Rome in 1965. His body was brought to this mosque some years later.',
        'Mohammad Reza Pahlavi, the last Shah of Iran, is also buried here. He left his country in 1979 and died in Cairo in 1980. His first wife was Princess Fawzia, a sister of King Farouk.'
      ],
      religious: null,
      highlights: ['Royal tombs', 'Tomb of the last Shah of Iran', 'Gilded ceilings and coloured marble'],
      hours: { summary: 'Daily about 9:00 – 16:00; closed to visitors around Friday prayers', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'Included in the Sultan Hassan ticket, EGP 220', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Salah al-Din Square, opposite Sultan Hassan', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '30–45 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['See Sultan Hassan first, then compare the two.']
    },
    {
      id: 'ibn-tulun-mosque', name: 'Mosque of Ibn Tulun', nativeName: 'مسجد أحمد بن طولون',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true, featured: true,
      coords: [30.0288, 31.2495], wiki: 'https://en.wikipedia.org/wiki/Mosque_of_Ibn_Tulun',
      tagline: 'The oldest mosque in Cairo that still keeps its first form.',
      overview: ['A vast, quiet courtyard is ringed by pointed arches with delicate carved stucco. The spiral minaret, with a staircase on the outside, is like no other in the city.'],
      history: [
        'Ahmad ibn Tulun was the son of a Turkish soldier and grew up in Iraq. In 868 the Abbasid caliph\'s court sent him to govern Egypt, and he soon ruled it almost as an independent king. He built a new capital called al-Qata\'i, with a palace, a hospital and a field for horse games.',
        'The mosque was the centre of that city. It was begun in 876 and finished in 879. Ibn Tulun remembered the great mosques of Samarra in Iraq, so it was made of brick covered with plaster, not of stone columns like other mosques in Egypt.',
        'In 905 an Abbasid army took Egypt back and destroyed al-Qata\'i. Only the mosque was spared. Later it was neglected and even served as a shelter for pilgrims and their camels on the way to Makkah.',
        'The emir Lajin hid in the empty building after he had taken part in the killing of a sultan. He promised to repair it if he survived. He became sultan himself in 1296 and kept his promise. The fountain in the courtyard is from his time, and most scholars think that the spiral minaret is too.'
      ],
      religious: null,
      highlights: ['Spiral minaret', 'Carved stucco arches', 'Quranic text on sycamore wood around the halls'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free, or a small ticket; sources differ', how: ['One 2026 guide lists EGP 200–300. Ask at the door.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Al-Saliba Street, between the citadel and Sayyida Zeinab', transport: 'Sayyida Zeinab metro station, then a 15–20 minute walk' },
      bestTime: 'Early morning or late afternoon', duration: '45 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['The Gayer-Anderson Museum is attached to the outer wall.', 'Attendants who lend shoe covers expect a small tip.']
    },
    {
      id: 'gayer-anderson-museum', name: 'Gayer-Anderson Museum', nativeName: 'متحف جاير أندرسون',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'heritage'],
      coords: [30.0285, 31.2505], wiki: 'https://en.wikipedia.org/wiki/Gayer-Anderson_Museum',
      tagline: 'Two old houses, one collector and a James Bond scene.',
      overview: ['Two houses joined by a bridge are filled with carpets, furniture and curiosities gathered by a British army doctor. Secret viewing corners, a marble fountain room and a roof terrace make it one of Cairo\'s most charming museums.'],
      history: [
        'The two houses stand against the wall of the Mosque of Ibn Tulun. The older one was built in 1540 and the other in 1631, both for well-off families. Later they were joined by a bridge. Local people called them Bayt al-Kritliyya, the house of the Cretan woman, after a family from Crete that lived here in the 19th century.',
        'Many old houses around the mosque were pulled down in the early 20th century. The committee that looked after Cairo\'s monuments saved these two and repaired them.',
        'Robert Gayer-Anderson was a British army doctor who had worked in Egypt for many years and loved collecting. In 1935 the committee let him live here on one condition. The furniture and art that he brought would belong to the Egyptian people afterwards.',
        'He filled the rooms with carpets, glass and furniture from Egypt, Syria, Persia and even China. Illness made him leave in 1942, and the house became a museum. He also wrote down the stories that an old sheikh told him about the place. Scenes of the James Bond film The Spy Who Loved Me were shot here in the 1970s.'
      ],
      religious: null,
      highlights: ['Reception hall with a fountain', 'Roof terrace with carved screens', 'Persian and Chinese rooms'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 100 for adults, EGP 50 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Beside the Mosque of Ibn Tulun', transport: 'Sayyida Zeinab metro station, then a 15–20 minute walk' },
      bestTime: 'Morning, together with Ibn Tulun', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask the staff to show you the hidden women\'s gallery behind a cupboard.']
    },
    {
      id: 'sayyida-zainab-mosque', name: 'Sayyida Zainab Mosque', nativeName: 'مسجد السيدة زينب',
      region: 'cairo', city: 'Cairo', categories: ['religious'], muslimSite: true,
      coords: [30.0317, 31.2421], wiki: 'https://en.wikipedia.org/wiki/Al-Sayeda_Zainab_Mosque,_Cairo',
      tagline: 'A beloved shrine in the middle of a living neighbourhood.',
      overview: ['The mosque honours Zainab, granddaughter of the Prophet Muhammad (peace be upon him). Its blue and gold shrine draws visitors from all over Egypt, and the streets around it are known for traditional food.'],
      history: [
        'Sayyida Zainab was a granddaughter of the Prophet Muhammad (peace be upon him) and a sister of Husayn. After Husayn was killed at Karbala in 680, she spoke out bravely before the rulers who had defeated him. She is loved for her courage and patience.',
        'Many Egyptians believe that she then came to Egypt, died here about 682 and was buried in the house that the governor had given her. Others hold that her grave is near Damascus. Historians cannot prove either story.',
        'A shrine stood here for centuries, and Ottoman governors and emirs rebuilt it several times. The present building dates mainly from 1885, under Khedive Tawfiq, and was made in the Mamluk style of older Cairo. It was enlarged in the 20th century, and in 1969 its area was doubled.',
        'The whole district around it took her name. After two years of restoration the mosque was officially reopened in May 2024. Her yearly festival is one of the largest in Cairo.'
      ],
      religious: ['A working mosque, with separate areas for men and women at the shrine.'],
      highlights: ['Shrine of Sayyida Zainab', 'Old food streets of the quarter'],
      hours: { summary: 'Open daily for prayer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Sayyida Zeinab Square', transport: 'Sayyida Zeinab metro station (line 1), then a 10-minute walk' },
      bestTime: 'Evening', duration: '30 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['The yearly festival in the Islamic month of Rajab brings huge crowds.']
    },
    {
      id: 'amr-ibn-al-as-mosque', name: 'Mosque of Amr ibn al-As', nativeName: 'جامع عمرو بن العاص',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], unesco: true, muslimSite: true,
      coords: [30.0102, 31.233], wiki: 'https://en.wikipedia.org/wiki/Mosque_of_Amr_ibn_al-As',
      tagline: 'Where the first mosque in Egypt, and in Africa, was built.',
      overview: ['This large, airy mosque stands on the site of the first mosque of Egypt. Little is left of the early building, but the long rows of columns and the open courtyard still give a strong sense of space.'],
      history: [
        'Amr ibn al-As led the Muslim army that took Egypt from the Byzantines. He founded this mosque in 641 or 642 beside his camp, and it was the first in Egypt and in all of Africa. Tradition says that a dove had made a nest on his tent. He left the tent standing so as not to disturb her, and the city of Fustat, whose name is often linked to the word for tent, grew around it.',
        'The first building was a small, low hall. It had walls of mud brick, columns of palm trunks and a roof of palm leaves, and there was no decoration. It was soon too small. Governors enlarged it again and again, and by 827 it had reached about its present size.',
        'The mosque was also a court and a school, with lessons long before al-Azhar was founded. In 1168 the vizier Shawar had Fustat set on fire so that the Crusaders could not use it, and the mosque was badly damaged. Saladin repaired it in 1179.',
        'As people moved to Cairo, the old mosque fell into ruin again. The emir Murad Bey rebuilt it in the 1790s, and more work followed in the 20th century. So the place is almost 1,400 years old, but most of what you see is much younger.'
      ],
      religious: ['A working mosque for the daily and Friday prayers, very full on Ramadan nights.'],
      highlights: ['Rows of reused ancient columns', 'Open courtyard with a fountain', 'Calm close to the Coptic churches'],
      hours: { summary: 'Open daily; visit between prayers', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Sidi Hassan al-Anwar Street, Old Cairo', transport: 'Mar Girgis metro station (line 1), then a 10-minute walk' },
      bestTime: 'Morning, with a visit to Coptic Cairo', duration: '30 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Robes are lent to visitors at the entrance.']
    },
    {
      id: 'hanging-church', name: 'Hanging Church', nativeName: 'الكنيسة المعلقة',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'], featured: true,
      coords: [30.0053, 31.2302], wiki: 'https://en.wikipedia.org/wiki/Hanging_Church',
      tagline: 'A church that hangs over a Roman gate.',
      overview: [
        'Dedicated to the Virgin Mary, this is the best-known church in Coptic Cairo. It was built over the gatehouse of a Roman fortress, so the floor really does hang above a passage. Glass panels let you look down.',
        'Inside are a wooden ceiling shaped like an upturned boat, a marble pulpit on slender columns and screens inlaid with ebony and ivory.'
      ],
      history: [
        'The church rests on the southern gatehouse of Babylon, a Roman fortress that guarded the Nile. Palm trunks and stone were laid across the old towers, and the nave was built on top. That is why it seems to hang. The ground has risen by several metres since then, so the height is less striking today.',
        'A church may have stood here from the 3rd or 4th century, but the first clear record is from the time of Patriarch Isaac, about 690. It was damaged and rebuilt many times, with large repairs in the 10th century under Patriarch Abraham.',
        'In the 11th century Patriarch Christodoulos moved the seat of the Coptic Church from Alexandria to Cairo, close to the new rulers. The Hanging Church was the home of the popes until the 14th century. Many of them were elected and buried here.',
        'The carved and inlaid wooden screens are mostly medieval, and many of the icons were painted in the 18th century. Rising ground water and the 1992 earthquake harmed the building. A long restoration ended in 2014.'
      ],
      religious: ['A working Coptic Orthodox church.'],
      highlights: ['Boat-shaped timber roof', 'Marble pulpit', '110 icons', 'Glass view down into the Roman gate'],
      hours: { summary: 'Daily about 9:00 – 16:00; services on Friday and Sunday mornings', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Mar Girgis Street, Old Cairo', transport: 'Mar Girgis metro station (line 1), directly opposite' },
      bestTime: 'Weekday morning', duration: '45 minutes',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Most sights of Coptic Cairo are within five minutes\' walk.']
    },
    {
      id: 'coptic-museum', name: 'Coptic Museum', nativeName: 'المتحف القبطي',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'religious'],
      coords: [30.0058, 31.2308], wiki: 'https://en.wikipedia.org/wiki/Coptic_Museum',
      tagline: 'The largest collection of Coptic Christian art in the world.',
      overview: ['Carved stone, woven cloth, icons and early books show how ancient Egyptian art slowly became Christian art. The building itself is a pleasure, with painted wooden ceilings and quiet courtyards.'],
      history: [
        'Around 1900 old churches in Egypt were being repaired, and worn carvings and broken silver were often thrown away or melted. Marcus Simaika, a Coptic notable, saw a priest about to melt old silver Bible covers. He bought them to save them, and this gave him the idea for a museum.',
        'He opened it in 1908 inside the walls of the Roman fortress of Babylon, on land of the Church. Families and monasteries gave old doors, ceilings and windows, and many of these were built into the rooms. The museum became a state museum in 1931, and a new wing was added in 1947.',
        'Its pieces show how Egyptian, Greek and Roman art slowly became Christian art. The old sign of life, the ankh, turned into a form of the cross. Painted walls came from ruined monasteries at Saqqara and Bawit.',
        'Its most famous texts are the Nag Hammadi books. A farmer found them in a jar in Upper Egypt in 1945. They are early Christian writings from about the 4th century that had been lost for some 1,600 years. The museum reopened in 2006 after a full restoration.'
      ],
      religious: null,
      highlights: ['Nag Hammadi manuscripts', 'Coptic textiles', 'Carved capitals from Saqqara monastery', 'Wooden ceilings'],
      hours: { summary: 'Daily from 9:00 to 16:00 or 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 280 for adults, EGP 140 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Mar Girgis Street, beside the Hanging Church', transport: 'Mar Girgis metro station (line 1)' },
      bestTime: 'Any time of year', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Walk between the Roman towers at the entrance before you go in.']
    },
    {
      id: 'abu-serga-church', name: 'Church of Saint Sergius (Abu Serga)', nativeName: 'كنيسة أبي سرجة',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'],
      coords: [30.0061, 31.2311], wiki: 'https://en.wikipedia.org/wiki/Saints_Sergius_and_Bacchus_Church',
      tagline: 'The cave where the Holy Family is said to have rested.',
      overview: ['You go down from a sunken lane to one of the oldest churches in Cairo. Under the altar is a small crypt where, by tradition, Mary, Joseph and the child Jesus stayed during their flight into Egypt.'],
      history: [
        'The church is dedicated to Sergius and Bacchus, two soldiers of the Roman army who were killed in Syria in the early 4th century because they would not give up their Christian faith. It was founded in the 4th or 5th century inside the fortress of Babylon and is among the oldest in Egypt.',
        'Coptic tradition says that the Holy Family rested in a cave here when they fled to Egypt. The crypt below the altar marks that place. Pilgrims have come to see it for many centuries.',
        'The church was burned in the fighting of the 8th century, when the last Umayyad caliph fled to Egypt, and was rebuilt several times, above all in the 10th to 12th centuries. Several patriarchs were elected here, and new ones used to celebrate Mass in this church before the custom moved to the Hanging Church.',
        'Twelve columns carry the nave. One is red granite and has no cross, and people say that it stands for Judas. The crypt used to flood when the Nile was high, until modern works dried it.'
      ],
      religious: ['A working Coptic Orthodox church and a stop on the Holy Family trail.'],
      highlights: ['Crypt of the Holy Family', 'Ancient marble columns', 'Sunken medieval lane'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Inside the old walled quarter of Coptic Cairo', transport: 'Mar Girgis metro station (line 1)' },
      bestTime: 'Weekday morning', duration: '30 minutes',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Find the lane by the low stairway on Mar Girgis Street.']
    },
    {
      id: 'ben-ezra-synagogue', name: 'Ben Ezra Synagogue', nativeName: 'معبد بن عزرا',
      region: 'cairo', city: 'Cairo', categories: ['religious', 'heritage'],
      coords: [30.0058, 31.2312], wiki: 'https://en.wikipedia.org/wiki/Ben_Ezra_Synagogue',
      tagline: 'A store room here changed what we know of the Middle Ages.',
      overview: ['This small, beautifully decorated synagogue no longer holds regular services, but it is open to visitors. Geometric patterns in marble, wood and mother-of-pearl cover the hall.'],
      history: [
        'Jews lived in this part of Egypt long before the Arab conquest. By tradition the building began as a church that the Jewish community bought in 882, when the Coptic Church needed money for a heavy tax. Local stories also say that the baby Moses was found in the reeds near here.',
        'The synagogue was pulled down in the early 11th century under Caliph al-Hakim and rebuilt some years later. The great thinker and doctor Maimonides, who served Saladin\'s court, lived in Fustat in the 12th century. The present building dates mainly from the 1890s.',
        'By Jewish custom, papers with the name of God are not thrown away. For about a thousand years they were put into a closed store room here, called a geniza, together with letters, lists and contracts. In 1896 the Scottish twin sisters Agnes Lewis and Margaret Gibson brought some pages to Cambridge, and the scholar Solomon Schechter saw how important they were.',
        'He took about 193,000 pieces to Cambridge. They tell us what people around the Mediterranean ate, bought, wrote and worried about in the Middle Ages. The restored synagogue reopened to visitors in 2023.'
      ],
      religious: null,
      highlights: ['Marble and inlaid wood', 'Story of the Cairo Geniza'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Coptic Cairo, at the end of the sunken lane', transport: 'Mar Girgis metro station (line 1)' },
      bestTime: 'Weekday morning', duration: '20–30 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Photography inside is often not allowed.']
    },
    {
      id: 'cave-church-mokattam', name: 'Cave Church of Saint Simon', nativeName: 'دير القديس سمعان الخراز',
      region: 'cairo', city: 'Cairo', categories: ['religious'],
      coords: [30.0313, 31.2762], wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Simon,_Cairo',
      tagline: 'An enormous church cut into a cliff.',
      overview: [
        'High in the Mokattam cliffs, rows of stone seats lead down to a stage in a huge natural cave. It is one of the largest churches in the Middle East, with room for many thousands of people, and carved Bible scenes cover the rock around it.',
        'The way there passes through the quarter of the Zabbaleen, the families who collect and recycle much of Cairo\'s rubbish.'
      ],
      history: [
        'The church is named after Simon the Tanner, a 10th-century craftsman. In Coptic tradition the caliph asked Patriarch Abraham to prove his faith by moving a mountain. The prayers of the Christians, led by the humble Simon, lifted Mokattam, and the people saw light beneath it.',
        'The quarter below is the home of the Zabbaleen, who collect and sort Cairo\'s rubbish by hand and recycle most of it. Many are Christian families from villages in Upper Egypt. The city moved them to this empty place at the foot of the hill about 1970.',
        'They had no church, so a small one of tin was put up in the 1970s. Then a large cave full of fallen rock was found in the cliff above. Over many years people carried the stones out and shaped the cave into a hall with rows of seats like a theatre.',
        'It now seats many thousands and is one of the largest churches in the Middle East. Several smaller churches were made in caves nearby. A Polish artist known as Mario carved Bible scenes into the cliffs in later years.'
      ],
      religious: ['A working Coptic Orthodox monastery.'],
      highlights: ['Open-air cave hall', 'Rock carvings by the Polish artist Mario', 'View over Cairo'],
      hours: { summary: 'Daily in daylight; services on Thursday evening and Sunday', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; donations welcome', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Manshiyat Nasser, on the Mokattam hill. Use a taxi driver who knows the way.', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '1 hour',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Ask before you photograph people in the quarter.']
    },
    {
      id: 'al-azhar-park', name: 'Al-Azhar Park', nativeName: 'حديقة الأزهر',
      region: 'cairo', city: 'Cairo', categories: ['nature', 'modern'],
      coords: [30.0405, 31.2647], wiki: 'https://en.wikipedia.org/wiki/Al-Azhar_Park',
      tagline: 'Green hills where a mountain of rubbish used to be.',
      overview: ['Lawns, water channels and palm avenues climb a hill between the old city and the citadel. At sunset the call to prayer rises from every side, and the view over the minarets is unforgettable.'],
      history: [
        'For about 500 years this was Cairo\'s rubbish dump. The city threw its broken pots, stones and dust over the eastern wall, until the heap had become a hill. It slowly buried the wall itself.',
        'The Aga Khan, leader of the Ismaili Muslims, came to Cairo for a conference about the growing city in 1984. His ancestors, the Fatimid caliphs, had founded Cairo, and he offered a park as a gift. The only large open place in the old centre was this hill.',
        'The work was hard. Three large tanks for Cairo\'s drinking water had to be built into the hill first, and the salty soil had to be mixed with good earth. A huge number of truckloads were taken away. The park cost about 30 million dollars and opened in 2005.',
        'While the hill was being shaped, workers uncovered about 1.5 kilometres of Saladin\'s 12th-century city wall with its towers. It was restored together with mosques and houses in the poor quarter next to it, Darb al-Ahmar. Many young people there learned crafts and found jobs through the project.'
      ],
      religious: null,
      highlights: ['Sunset over the old city', 'Restored Ayyubid wall', 'Lakeside café'],
      hours: { summary: 'Daily from about 9:00 until late evening', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'A small entry fee, which changes by day', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Salah Salem Street; taxis stop at the main gate', transport: 'Taxi or ride-hailing app' },
      bestTime: 'An hour before sunset', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Weekends and public holidays are very busy with families.']
    },
    {
      id: 'museum-of-islamic-art-cairo', name: 'Museum of Islamic Art', nativeName: 'متحف الفن الإسلامي',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'heritage'],
      coords: [30.0444, 31.2524], wiki: 'https://en.wikipedia.org/wiki/Museum_of_Islamic_Art,_Cairo',
      tagline: 'One of the world\'s great collections of Islamic art.',
      overview: ['Lamps, carved wood, pottery, metalwork, carpets and manuscripts from across the Muslim world fill 25 galleries. The museum is calm and well arranged, and it helps you understand the mosques outside.'],
      history: [
        'In the 1880s many of Cairo\'s old mosques were in poor condition, and lamps, doors and carved wood were being sold or stolen. The architect Julius Franz, known as Franz Pasha, began to gather such pieces in the ruined Mosque of al-Hakim. At first there were only about a hundred.',
        'The collection soon needed a proper home. The present building at Bab al-Khalq, in a style that copies Mamluk mosques, opened in December 1903 as the House of Arab Antiquities. It shared the building with the national library. The name was changed to Museum of Islamic Art in the early 1950s, because much of the work comes from Persia, Turkey and other lands.',
        'Gifts, purchases and the digs at Fustat made it one of the greatest collections of its kind, with around 100,000 objects. The museum closed in 2003 for a full renovation and reopened in 2010.',
        'A car bomb aimed at the police headquarters opposite badly damaged it in January 2014. The front was torn open and many glass lamps were broken. Experts from several countries helped to put the pieces together again, and the museum reopened in January 2017.'
      ],
      religious: null,
      highlights: ['Mamluk glass lamps', 'Fatimid carved wood from the palaces', 'Inlaid metal and scientific instruments'],
      hours: { summary: 'Daily from 9:00 to 16:00 or 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 340 for adults, EGP 170 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Port Said Street, Bab al-Khalq', transport: 'Mohamed Naguib metro station (line 2), then a 10–15 minute walk' },
      bestTime: 'Any time of year', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Visit before you walk al-Muizz Street; the buildings will make more sense.']
    },
    {
      id: 'abdeen-palace', name: 'Abdeen Palace Museums', nativeName: 'متاحف قصر عابدين',
      region: 'cairo', city: 'Cairo', categories: ['museums', 'heritage'],
      coords: [30.0427, 31.2478], wiki: 'https://en.wikipedia.org/wiki/Abdeen_Palace',
      tagline: 'Royal silver, medals and very unusual guns.',
      overview: ['Part of this working presidential palace holds museums of arms, medals, silver and gifts to heads of state. The halls of the palace itself are not open, but the collections show how Egypt\'s last kings lived.'],
      history: [
        'The palace takes its name from Abdeen Bey, an officer of Muhammad Ali who had a house here. Khedive Ismail came to power in 1863 and wanted Cairo to look like Paris. He bought the house and the land around it and ordered a modern palace.',
        'The French architect Léon Rousseau designed it with about 500 rooms, and artists from Egypt, Italy, France and Turkey decorated them. It was finished in 1874. The ruler moved down from the citadel, where the kings and governors of Egypt had lived for almost 700 years.',
        'The square in front saw great moments. In September 1881 Colonel Ahmed Urabi brought his soldiers here and demanded reforms from Khedive Tawfiq. In February 1942 British tanks surrounded the palace to force King Farouk to change his government. Many Egyptians never forgot that day.',
        'The king lost his throne in 1952, and the palace passed to the state. The president still uses part of it for guests. The lower floors were turned into museums with weapons, medals, silver and royal gifts.'
      ],
      religious: null,
      highlights: ['Arms museum with decorated pistols and daggers', 'Royal silver and glass', 'Presidential gifts'],
      hours: { summary: 'Daily about 9:00 – 17:00', note: 'Hours are not confirmed for 2027; check before you go.' },
      tickets: { required: true, price: 'A small entry fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'The visitors\' entrance is at the back of the palace, in Abdeen', transport: 'Mohamed Naguib metro station (line 2), then a 5–10 minute walk' },
      bestTime: 'Morning', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Do not photograph the guards or the front of the palace.']
    },
    {
      id: 'cairo-tower', name: 'Cairo Tower', nativeName: 'برج القاهرة',
      region: 'cairo', city: 'Cairo', categories: ['modern'],
      coords: [30.0459, 31.2243], wiki: 'https://en.wikipedia.org/wiki/Cairo_Tower',
      tagline: 'A concrete lotus with the whole city at its feet.',
      overview: ['The 187-metre tower stands among the gardens and clubs of Gezira island. A lift takes you to a round platform with telescopes, and on a clear day the pyramids stand out on the horizon.'],
      history: [
        'The Egyptian architect Naoum Shebib designed the tower, and it was built between 1956 and 1961. Those were years of change. Egypt had become a republic in 1953 and had taken control of the Suez Canal in 1956, and the country wanted modern signs of its independence.',
        'At 187 metres the tower is higher than the Great Pyramid. The lattice around it is inspired by the lotus plant, and it opens at the top like a flower. The base is made of pink granite from Aswan, the same stone that the ancient Egyptians used.',
        'A popular story says that the United States had sent President Nasser secret money to win his favour. He did not want to keep it for himself, so he spent it on a tower that everyone could see. An American agent told this story in a book, but details such as the amount differ.',
        'For many years the tower was the tallest building in Africa. It was renovated between 2006 and 2009, when the lights on the outside were added.'
      ],
      religious: null,
      highlights: ['360-degree platform', 'Revolving restaurant', 'City lights at night'],
      hours: { summary: 'Daily from about 9:00 until midnight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'About EGP 220–320 for foreign visitors, depending on the time', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Gezira island, Zamalek', transport: 'Opera station on Metro line 2, then a 10–15 minute walk' },
      bestTime: 'Just before sunset on a clear day', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Queues for the lift are longest at sunset and on weekends.']
    },
    {
      id: 'baron-empain-palace', name: 'Baron Empain Palace', nativeName: 'قصر البارون إمبان',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'museums'],
      coords: [30.0867, 31.3303], wiki: 'https://en.wikipedia.org/wiki/Baron_Empain_Palace',
      tagline: 'A Hindu temple dream on the road to the airport.',
      overview: ['Elephants, dancers and snakes cover this strange palace, built of concrete in the style of Asian temples. After years of ghost stories and neglect it is now open, with an exhibition about the district of Heliopolis.'],
      history: [
        'The Belgian businessman Édouard Empain made his fortune with railways and trams, and his company built part of the Paris Metro. In 1905 he bought a large piece of desert north-east of Cairo and founded a new town there, called Heliopolis. A tram line joined it to the city.',
        'For his own house he wanted something nobody else had. The French architect Alexandre Marcel took ideas from the temples of Angkor Wat in Cambodia and from Hindu temples in India. The palace was built in reinforced concrete, which was then a new material, and was finished about 1911.',
        'The baron died in 1929 and is buried in the basilica that he had built in Heliopolis. His family sold the palace in the 1950s, and then it stood empty for decades. Windows broke, statues were damaged, and people told ghost stories about it.',
        'The state took it over in 2005. A restoration of about three years cleaned the front and repaired the roof and the rooms. The palace opened to the public in June 2020 with an exhibition about the history of Heliopolis.'
      ],
      religious: null,
      highlights: ['Carved elephants and dancers', 'Spiral tower', 'Roof terrace', 'Old Heliopolis tram car'],
      hours: { summary: 'Daily about 9:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students; the roof costs EGP 120 more', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'El-Orouba Street, Heliopolis, about 15 minutes from Cairo Airport', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Late afternoon, when the stone turns gold', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It is an easy stop on the way to or from the airport.']
    },
    {
      id: 'manial-palace', name: 'Prince Mohammed Ali Palace, Manial', nativeName: 'قصر الأمير محمد علي بالمنيل',
      region: 'cairo', city: 'Cairo', categories: ['heritage', 'museums'],
      coords: [30.0277, 31.2291], wiki: 'https://en.wikipedia.org/wiki/Manial_Palace_and_Museum',
      tagline: 'A prince\'s private tribute to Islamic art.',
      overview: ['Every room of this palace on Roda island is a different style: Ottoman tiles, Moroccan wood, Persian patterns and Syrian ceilings. The garden has old banyan trees and rare plants from several continents.'],
      history: [
        'Prince Mohammed Ali Tewfik was a son of Khedive Tawfiq. His elder brother Abbas Hilmi II ruled Egypt until the British removed him in 1914. The prince was heir to the throne more than once, for the last time until King Farouk\'s son was born in January 1952, but he never became king.',
        'He bought this land on Roda Island for its very old trees and built the palace between 1901 and 1929. He planned much of it himself. Each building shows a different style, from Ottoman and Moorish to Persian and Syrian, and the best craftsmen of the time made the tiles, ceilings and doors.',
        'The prince collected carpets, old copies of the Quran, glass and clocks. He feared that Islamic arts would be forgotten, and an inscription at the entrance says that he built the palace to honour them. He also brought rare plants from around the world for the garden.',
        'He left Egypt after the revolution of 1952 and died in Lausanne in 1955. The palace became a museum, as he had wished. It was closed for a long repair and opened again in 2015.'
      ],
      religious: null,
      highlights: ['Throne hall', 'Small mosque covered in blue tiles', 'Garden with giant banyan trees', 'Hunting museum'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Roda island, near the Manial bridge', transport: 'Sayyida Zeinab metro station, then about 15 minutes on foot, or a taxi' },
      bestTime: 'Morning', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It is one of the quietest sights in central Cairo.']
    },
    {
      id: 'nilometer-roda', name: 'Nilometer, Roda Island', nativeName: 'مقياس النيل بالروضة',
      region: 'cairo', city: 'Cairo', categories: ['heritage'],
      coords: [30.007, 31.2249], wiki: 'https://en.wikipedia.org/wiki/Nilometer',
      tagline: 'The column that set Egypt\'s taxes for a thousand years.',
      overview: ['A carved marble column stands in a deep stone pit under a painted cone-shaped roof. Officials used it to measure the yearly Nile flood, because its height told them how good the harvest would be.'],
      history: [
        'Egypt\'s life depended on the yearly flood of the Nile. Ancient Egyptians already measured the water at their temples. The first Muslim nilometer on Roda Island was built about 715, but floods damaged it.',
        'The Abbasid caliph al-Mutawakkil had this one built in 861. The astronomer al-Farghani, known in Europe as Alfraganus, is linked with the work. It is one of the oldest Islamic structures in Egypt that keeps its original form. The pointed arches in the shaft were made some 300 years before such arches became common in the churches of Europe.',
        'In the middle stands a marble column marked in cubits, each about half a metre. A level of about 16 cubits meant a good harvest. Too little water meant famine, and too much meant disaster. Taxes for the year were fixed by the mark, and a good flood was celebrated with a great feast on the river.',
        'The wooden cone on top was rebuilt in modern times after an older roof was destroyed during the French occupation. The Aswan dams ended the floods, so the nilometer is no longer needed, and the tunnels to the river are now blocked.'
      ],
      religious: null,
      highlights: ['Marked marble column', 'Stairs down into the pit', 'Painted wooden dome', 'Small palace and the Umm Kulthum Museum next door'],
      hours: { summary: 'Daily about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 120 for adults, EGP 60 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Southern tip of Roda island', transport: 'Mar Girgis metro station, then a taxi or a 15-minute walk over the footbridge' },
      bestTime: 'Any time of year', duration: '30 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The stairs have no railing, so watch children.']
    },
    {
      id: 'giza-pyramids', name: 'Pyramids of Giza', nativeName: 'أهرامات الجيزة',
      region: 'giza', city: 'Giza', categories: ['ancient'], unesco: true, featured: true,
      coords: [29.9773, 31.1325], wiki: 'https://en.wikipedia.org/wiki/Giza_pyramid_complex',
      tagline: 'The last wonder of the ancient world still standing.',
      overview: [
        'Three royal pyramids stand on a desert plateau at the edge of Cairo. The largest, built for King Khufu, was about 146 metres high and remained the tallest building on Earth for some 3,800 years.',
        'Around the big three are smaller pyramids of queens, rows of nobles\' tombs and the causeway down to the Sphinx. Free electric buses now link the viewpoints, and private cars stay outside.'
      ],
      history: [
        'The largest pyramid was built for King Khufu about 2560 BC. His relative Hemiunu probably directed the work. His son Khafre built the second pyramid, which still has some smooth casing stone at the top, and Menkaure built the third and smallest.',
        'The blocks were moved by organised teams of Egyptian workers, not slaves. Their bakeries, houses and tombs have been found near the plateau. Papyri discovered at Wadi al-Jarf on the Red Sea in 2013 include the logbook of Merer, an official who brought white limestone by boat from the quarries of Tura for the Great Pyramid.',
        'The tombs were robbed in ancient times. In the Middle Ages most of the smooth outer stone was taken away and used for buildings in Cairo. European travellers began to explore the inside later. Giovanni Belzoni found the way into Khafre\'s pyramid in 1818, but the burial chamber had been emptied long before.',
        'In 1954 a complete cedar boat was found in pieces in a pit beside Khufu\'s pyramid. It was put together again and was moved to the Grand Egyptian Museum in 2021. The pyramids became a UNESCO World Heritage Site in 1979, and they are the only one of the Seven Wonders of the Ancient World still standing.'
      ],
      religious: null,
      highlights: ['Great Pyramid of Khufu', 'Pyramid of Khafre with its casing', 'Panorama viewpoint', 'Tomb of Queen Meresankh III'],
      hours: { summary: 'Daily from 7:00; last entry about 16:00', note: 'Ramadan hours are shorter.' },
      tickets: { required: true, price: 'EGP 700 for the plateau; about EGP 1,500 more to enter the Great Pyramid', how: ['Sources in December 2026 differ on the inside of the Great Pyramid: most say EGP 1,500, some EGP 1,000.', 'The inside of Khafre\'s pyramid costs EGP 280, rising to EGP 500 from 1 April 2027.', 'Students pay half. Bring a bank card.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'The main visitor entrance is on the Cairo–Fayoum road. The Sphinx gate in Nazlet el-Samman is also in use.', transport: 'Giza metro station, then a taxi or ride-hailing app (about 20 minutes)' },
      bestTime: 'At opening time, October – April', duration: '3–4 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The passages inside are steep, low and hot. Skip them if you have trouble with small spaces.', 'Agree a full price before any camel or horse ride, and refuse if the animals look unwell.', 'Guides or drivers who say the site is closed are usually trying to sell something.']
    },
    {
      id: 'great-sphinx', name: 'Great Sphinx of Giza', nativeName: 'أبو الهول',
      region: 'giza', city: 'Giza', categories: ['ancient'], unesco: true, featured: true,
      coords: [29.9753, 31.1376], wiki: 'https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza',
      tagline: 'A lion with a king\'s face, cut from the living rock.',
      overview: ['The Sphinx is 73 metres long and 20 metres high, carved from a single ridge of limestone below the pyramids. You see it from a terrace beside Khafre\'s Valley Temple, a dramatic hall of plain red granite.'],
      history: [
        'Most scholars think that King Khafre had the Sphinx made about 2500 BC and that the face is his. It was not built from blocks. Workers cut away the rock around it and used some of that stone for the temple in front.',
        'Desert sand covered it up to the neck for long periods. A stone between its paws tells how Prince Thutmose fell asleep in its shade and was promised the throne if he cleared the sand. He became King Thutmose IV, and the stone was set up about 1401 BC. By then people prayed to the Sphinx as a form of the sun god.',
        'A popular story says that Napoleon\'s soldiers shot off the nose. It is not true. The Danish traveller Frederic Norden drew the face without a nose in 1737, long before Napoleon came. The historian al-Maqrizi wrote that a man named Sa\'im al-Dahr damaged the face in the 14th century. Tool marks show that the nose was broken off on purpose, but the date is not certain.',
        'Giovanni Battista Caviglia dug down to the chest in the years after 1816. The French engineer Émile Baraize cleared much more between 1925 and 1936, and the Egyptian archaeologist Selim Hassan finished the work soon after. The soft stone wears away easily, so the body has been repaired many times since ancient days.'
      ],
      religious: null,
      highlights: ['Viewing terrace', 'Granite Valley Temple of Khafre', 'Dream Stela between the paws'],
      hours: { summary: 'Daily from 7:00; last entry about 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'Included in the Giza plateau ticket, EGP 700', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'East side of the plateau, near the Sphinx gate in Nazlet el-Samman', transport: 'Free electric buses run here from the main visitor centre' },
      bestTime: 'Morning, when the sun lights the face', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Finish your visit here and leave by the Sphinx gate.']
    },
    {
      id: 'grand-egyptian-museum', name: 'Grand Egyptian Museum', nativeName: 'المتحف المصري الكبير',
      region: 'giza', city: 'Giza', categories: ['museums', 'ancient', 'modern'], featured: true,
      coords: [29.9939, 31.1194], wiki: 'https://en.wikipedia.org/wiki/Grand_Egyptian_Museum',
      tagline: 'Tutankhamun\'s whole treasure, together at last.',
      overview: [
        'The largest museum in the world devoted to one civilisation stands between Cairo and the pyramids. Ramses II greets you in the entrance hall, and a grand staircase lined with statues rises to windows that frame the pyramids.',
        'For the first time, more than 5,000 objects from Tutankhamun\'s tomb are shown together, from the gold mask to his chariots and sandals.'
      ],
      history: [
        'The old museum on Tahrir Square had become too full, and plans for a new one near the pyramids were announced in 1992. The foundation stone was laid in 2002. Heneghan Peng Architects of Dublin won the design competition in 2003.',
        'Work on the site began in 2005 but was slow. Money problems, the events of 2011 and then the pandemic in 2020 all caused delays. The cost grew to about one billion dollars, and Japan helped with large loans.',
        'The statue of Ramses II in the entrance hall has travelled far. It was found at Memphis, and from the 1950s it stood in the square in front of Cairo\'s main railway station. In 2006 it was moved near the pyramids to protect it from traffic fumes, and in 2018 it took its place in the new hall. It is 11 metres high and weighs 83 tonnes.',
        'The main galleries opened for a trial in October 2024. The museum was officially inaugurated on 1 November 2025 and opened to the public, with the Tutankhamun galleries, on 4 November. That is the date on which a step to Tutankhamun\'s tomb was found in 1922.'
      ],
      religious: null,
      highlights: ['Gold mask and coffins of Tutankhamun', 'Colossus of Ramses II', 'Grand Staircase', 'Khufu\'s solar boats', 'Pyramid view'],
      hours: { summary: 'Galleries daily 9:00 – 18:00, until 21:00 on Wednesday and Saturday', note: 'Winter hours and last entry can differ; your ticket shows the time slot.' },
      tickets: { required: true, price: 'EGP 1,830 for adults; EGP 920 for students and children; under 6 free', how: ['Tickets are sold online only, for a fixed time slot. None are sold at the door.'], links: [{ label: 'Official tickets', url: 'https://visit-gem.com' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'Cairo–Alexandria Desert Road, about 2 km from the pyramids', transport: 'Taxi or ride-hailing app. Metro line 4, with a station here, is expected from October 2027.' },
      bestTime: 'Start of a morning slot, or Wednesday and Saturday evening', duration: '3–5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Book days ahead in the high season, from October to April.', 'Go to the Tutankhamun galleries first, then walk back through the main halls.']
    },
    {
      id: 'saqqara', name: 'Saqqara & the Step Pyramid', nativeName: 'سقارة وهرم زوسر المدرج',
      region: 'giza', city: 'Saqqara', categories: ['ancient'], unesco: true, featured: true,
      coords: [29.8713, 31.2165], wiki: 'https://en.wikipedia.org/wiki/Saqqara',
      tagline: 'Where building in stone began.',
      overview: [
        'The Step Pyramid of King Djoser is the oldest large stone building in the world. Around it stretches a burial ground that was used for more than 3,000 years and still produces new finds.',
        'The painted tombs are the surprise. In the mastabas of Ti, Mereruka and Kagemni you see fishermen, dancers, bakers and hippos in lively detail.'
      ],
      history: [
        'People were buried at Saqqara from the time of Egypt\'s first kings, around 3000 BC. About 2670 BC the architect Imhotep built a tomb here for King Djoser. He placed six stone platforms on top of each other, each smaller than the one below, and so made the first pyramid. Imhotep was later worshipped as a god of healing.',
        'Later kings also chose this desert. The small pyramid of King Unas, from about 2350 BC, was the first with religious texts carved on the walls inside. These Pyramid Texts are among the oldest religious writings in the world. Officials built their own painted tombs close to the kings.',
        'In later centuries Saqqara was a centre for animal cults. The sacred Apis bulls were buried in giant granite boxes in a tunnel called the Serapeum, which Auguste Mariette found in 1851. The French architect Jean-Philippe Lauer then spent most of his long life rebuilding the walls around Djoser\'s pyramid from fallen stones.',
        'Djoser\'s pyramid reopened in 2020 after a 14-year restoration. In the same year archaeologists began to find hundreds of sealed wooden coffins in deep shafts nearby, and new tombs are still being discovered.'
      ],
      religious: null,
      highlights: ['Step Pyramid of Djoser', 'Serapeum of the bulls', 'Mastaba of Mereruka', 'Pyramid of Unas with the first Pyramid Texts', 'Imhotep Museum'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 600; the all-inclusive ticket with the main tombs is EGP 1,400', how: ['Single extras: Step Pyramid interior EGP 280, Serapeum EGP 340, New Tombs EGP 400, Mereruka EGP 200.', 'Students pay half.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'About 30 km south of central Cairo', transport: 'Hire a car with driver; there is no easy public transport' },
      bestTime: 'Morning, October – April', duration: '3–4 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Combine it with Dahshur and Memphis in one day.', 'Bring a small torch for the tombs.']
    },
    {
      id: 'dahshur', name: 'Dahshur — Bent & Red Pyramids', nativeName: 'دهشور — الهرم المنحني والهرم الأحمر',
      region: 'giza', city: 'Dahshur', categories: ['ancient'], unesco: true, featured: true,
      coords: [29.8086, 31.2062], wiki: 'https://en.wikipedia.org/wiki/Dahshur',
      tagline: 'Two giant pyramids and almost nobody else.',
      overview: ['South of Saqqara, two huge pyramids stand alone in the desert. You can climb down inside the Red Pyramid, which is included in the ticket, and walk around the Bent Pyramid, whose sides suddenly change angle half-way up.'],
      history: [
        'King Sneferu, the father of Khufu, built both large pyramids here about 2600 BC. He had already worked on a pyramid at Meidum. The sides of the Bent Pyramid start at about 54 degrees and change to about 43 degrees half-way up. Cracks had probably appeared, so the builders made the top less steep.',
        'For his next pyramid Sneferu used the gentle slope from the start. The Red Pyramid was the first successful smooth-sided pyramid and the model for Giza. Its name comes from the reddish stone that showed when the white outer layer was taken away.',
        'Kings of the Middle Kingdom came back to Dahshur about 700 years later. They built with mud brick, and the dark ruin of the Black Pyramid of Amenemhat III can be seen from the other two. In 1894 Jacques de Morgan found the gold jewellery of royal princesses in tombs here. It is some of the finest ever made in ancient Egypt.',
        'For much of the 20th century Dahshur was inside a military area and closed to tourists. The Red Pyramid opened first, and the inside of the Bent Pyramid opened to visitors in 2019.'
      ],
      religious: null,
      highlights: ['Inside of the Red Pyramid', 'Bent Pyramid with its outer casing', 'Black Pyramid of Amenemhat III in the distance'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'About 40 km south of central Cairo, 15–20 minutes beyond Saqqara', transport: 'Car with driver or tour' },
      bestTime: 'Morning, October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The passage into the Red Pyramid is long, steep and low. It smells of ammonia, and your legs will feel it the next day.']
    },
    {
      id: 'memphis-mit-rahina', name: 'Memphis Open-Air Museum', nativeName: 'متحف ميت رهينة',
      region: 'giza', city: 'Mit Rahina', categories: ['ancient', 'museums'], unesco: true,
      coords: [29.8493, 31.255], wiki: 'https://en.wikipedia.org/wiki/Memphis,_Egypt',
      tagline: 'What is left of Egypt\'s first capital.',
      overview: ['A giant statue of Ramses II lies on its back in a small hall, so you can look at the carving of the face from above. Outside, among palm trees, are a large alabaster sphinx and other pieces of the lost city.'],
      history: [
        'By tradition King Menes founded Memphis when Egypt was united around 3100 BC. It stood where the Nile valley opens into the Delta, so its rulers could control both halves of the country. It was the capital during the time of the great pyramids.',
        'The main god of the city was Ptah, protector of craftsmen. His temple was called Hut-ka-Ptah, and many scholars think that the Greek word Aigyptos, and so the name Egypt, comes from it. Even when Thebes became more powerful, Memphis stayed a great city with a busy river port.',
        'Alexander the Great came here in 332 BC, but the new city of Alexandria soon took over its trade. Temples closed in the Christian period. After the Arab conquest in 641 a new capital grew at Fustat, and the stones of Memphis were carried away to build it and later Cairo. Farm fields slowly covered the rest.',
        'Giovanni Caviglia found the giant limestone statue of Ramses II in 1820. It was too heavy to take to Europe, so a hall was built around it. The alabaster sphinx came to light in 1912. Memphis and its burial grounds have been on the UNESCO list since 1979.'
      ],
      religious: null,
      highlights: ['Colossus of Ramses II', 'Alabaster sphinx', 'Remains of the temple of Ptah'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI) or Sphinx International Airport (SPX)', road: 'Mit Rahina village, about 25 km south of Cairo', transport: 'Car with driver, together with Saqqara' },
      bestTime: 'Morning', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It is a short stop; give Saqqara most of your time.']
    },
    {
      id: 'qaitbay-citadel', name: 'Citadel of Qaitbay', nativeName: 'قلعة قايتباي',
      region: 'alexandria', city: 'Alexandria', categories: ['heritage', 'coast'], featured: true,
      coords: [31.214, 29.8856], wiki: 'https://en.wikipedia.org/wiki/Citadel_of_Qaitbay',
      tagline: 'A sea fort on the site of the ancient lighthouse.',
      overview: ['The pale stone fort guards the eastern harbour of Alexandria at the end of a long curved seafront. Walk the walls for the sea wind and the view, then watch the fishing boats and the anglers below.'],
      history: [
        'The Lighthouse of Alexandria, one of the seven wonders of the ancient world, stood here on the old island of Pharos. It was finished about 280 BC and was more than 100 metres high. Its fire guided ships into the harbour for well over a thousand years, and the word for lighthouse in French, Spanish and Italian still comes from Pharos.',
        'Earthquakes ruined it step by step, the worst of them in 1303. When the traveller Ibn Battuta came in 1349, he could no longer get in through the door.',
        'The Mamluk sultan Qaitbay feared an attack by the Ottomans and built the fort on the ruins between 1477 and 1479, using some of the fallen stone. Inside the tower is one of the oldest mosques in the city. British ships shelled the fort in July 1882, before Britain occupied Egypt, and it was repaired in the 20th century.',
        'In 1994 divers led by the French archaeologist Jean-Yves Empereur began to study thousands of blocks, columns and statues on the seabed beside the fort. Some surely belonged to the lighthouse. In July 2025 a team lifted 22 huge blocks of its doorway to record them in three dimensions.'
      ],
      religious: null,
      highlights: ['Sea walls and towers', 'Small mosque inside the keep', 'View over the eastern harbour'],
      hours: { summary: 'Daily from 9:00 to 17:00 or 18:00, later in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Western end of the Corniche', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Late afternoon; spring and autumn', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Winter storms can send waves over the road.', 'Try the fish restaurants of the Anfushi quarter nearby.']
    },
    {
      id: 'bibliotheca-alexandrina', name: 'Bibliotheca Alexandrina', nativeName: 'مكتبة الإسكندرية',
      region: 'alexandria', city: 'Alexandria', categories: ['modern', 'museums'], featured: true,
      coords: [31.2089, 29.9092], wiki: 'https://en.wikipedia.org/wiki/Bibliotheca_Alexandrina',
      tagline: 'The ancient library, reborn as a tilted sun.',
      overview: [
        'A huge glass disc leans towards the sea, and its granite wall is carved with letters from about 120 writing systems. Under it, one of the largest reading rooms in the world steps down through eleven levels.',
        'The building also holds museums of antiquities and manuscripts, art galleries and a planetarium.'
      ],
      history: [
        'Alexander the Great founded the city in 331 BC. Under the first Ptolemies, about 300 BC, a great library was started beside the royal palace. Ships in the harbour were searched for books, which were copied. Scholars worked here with a salary from the king. Eratosthenes, head of the library, worked out the size of the earth with surprising accuracy.',
        'Nobody knows how many scrolls there were; some ancient writers speak of hundreds of thousands. Julius Caesar\'s fire in 48 BC burned part of the collection or its stores. The library faded over centuries, as money and peace were lost; no single fire explains its end.',
        'In the 1970s scholars at the university of Alexandria proposed a new library. The young Norwegian firm Snøhetta won the design competition in 1989. Its sloping disc looks like a sun rising from the sea, and the granite wall behind carries signs from many of the world\'s writing systems.',
        'With the support of UNESCO and many countries it opened in October 2002. During the protests of 2011 students and staff joined hands round the building to protect it.'
      ],
      religious: null,
      highlights: ['Main reading room', 'Carved granite wall', 'Antiquities Museum', 'Planetarium'],
      hours: { summary: 'Usually from 9:00 or 10:00 on weekdays, shorter on Saturday and closed on Friday', note: 'Hours change by season and during university exams; check the library website.' },
      tickets: { required: true, price: 'A small entry fee; museums and the planetarium cost extra', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Official website', url: 'https://www.bibalex.org' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'On the Corniche at Shatby', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Weekday morning', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask for the free short tour in English.', 'Large bags must be left at the entrance.']
    },
    {
      id: 'catacombs-kom-el-shoqafa', name: 'Catacombs of Kom el-Shoqafa', nativeName: 'مقابر كوم الشقافة',
      region: 'alexandria', city: 'Alexandria', categories: ['ancient'],
      coords: [31.1786, 29.893], wiki: 'https://en.wikipedia.org/wiki/Catacombs_of_Kom_El_Shoqafa',
      tagline: 'Egyptian gods in Roman armour, deep underground.',
      overview: ['A spiral staircase goes down to a strange underground cemetery, where Egyptian, Greek and Roman styles mix in one place. Anubis wears the uniform of a Roman soldier, and a dining room waits for families who came to eat with their dead.'],
      history: [
        'The name means mound of shards. People who visited the graves ate and drank there and broke the dishes afterwards, because they did not want to take them home. Over the years the broken pottery made a hill.',
        'The tombs were cut into the rock on three levels in the 2nd century AD, probably for one rich family. Later they were opened to others and held more than 300 bodies. Coffins were lowered by rope down a round shaft, and mourners walked down the spiral stair around it. They dined on stone couches in a hall below.',
        'Three cultures meet in the main tomb. The god Anubis makes a mummy in the old Egyptian way, but he also stands guard dressed as a Roman soldier. Greek snakes and the head of Medusa protect the door.',
        'The place was forgotten until September 1900, when, as the story goes, a donkey fell through the ground. For a long time the lowest level was under water. A project finished in 2019 brought the groundwater down.'
      ],
      religious: null,
      highlights: ['Spiral staircase', 'Main tomb with carved snakes and Anubis', 'Banquet hall', 'Hall of Caracalla'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Karmouz district, about 10 minutes\' walk from Pompey\'s Pillar', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The ground can be wet; wear shoes that grip.']
    },
    {
      id: 'pompeys-pillar', name: 'Pompey\'s Pillar & the Serapeum', nativeName: 'عمود السواري والسرابيوم',
      region: 'alexandria', city: 'Alexandria', categories: ['ancient'],
      coords: [31.1826, 29.8963], wiki: 'https://en.wikipedia.org/wiki/Pompey%27s_Pillar',
      tagline: 'A giant red column, all that stands of a great temple.',
      overview: ['A single polished column of Aswan granite, almost 27 metres high with its base, rises above a field of ruins with two sphinxes. Under it run tunnels of the Serapeum, where part of the ancient library was kept.'],
      history: [
        'The Ptolemies ruled two peoples, Greeks and Egyptians. To unite them they created a new god, Serapis, who had the beard of a Greek god and the powers of Osiris. His temple on this hill, the Serapeum, was founded in the 3rd century BC and became one of the most famous in the world. A branch of the great library was kept here.',
        'In 391, when the Roman empire had become Christian, a crowd destroyed the temple after fighting between Christians and pagans. Underground passages, where books or sacred animals may have been kept, can still be visited.',
        'Despite its name, the column has nothing to do with Pompey. European travellers in the Middle Ages invented that story. It was raised about 298 in honour of the emperor Diocletian. He had taken the rebellious city after a long siege, and then gave its hungry people grain. It is a single piece of red Aswan granite more than 20 metres long, one of the largest ever put up outside Rome.',
        'The Arabs call it Amud al-Sawari, which is often translated as the column of the horsemen.'
      ],
      religious: null,
      highlights: ['Granite column', 'Sphinxes', 'Underground galleries'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Karmouz district, south-west of the centre', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Visit together with the nearby catacombs.']
    },
    {
      id: 'graeco-roman-museum', name: 'Graeco-Roman Museum', nativeName: 'المتحف اليوناني الروماني',
      region: 'alexandria', city: 'Alexandria', categories: ['museums', 'ancient'],
      coords: [31.1988, 29.9066], wiki: 'https://en.wikipedia.org/wiki/Graeco-Roman_Museum',
      tagline: 'Where Egypt, Greece and Rome meet in marble.',
      overview: ['After 18 years behind closed doors, the city\'s main museum is open again with thousands of objects: marble heads, painted tomb figures, mosaics, coins and a large stone bull.'],
      history: [
        'At the end of the 19th century Alexandria was growing fast, and builders broke through ancient tombs and walls every week. People who loved the city\'s past feared that everything would be lost or taken to Cairo and Europe.',
        'The Italian scholar Giuseppe Botti started the museum in 1892 in a few rented rooms. The building with its Greek front, which bears the word for museum in Greek letters, was opened by Khedive Abbas Hilmi II in 1895. The next directors, Evaristo Breccia and Achille Adriani, filled it with finds from their own digs.',
        'The collection shows life here from Alexander to the coming of Islam. There are portraits of the Ptolemies and of Roman emperors, painted figures of elegant ladies from Tanagra style workshops, mosaics, coins and the head of a sacred bull raised by the emperor Hadrian.',
        'The museum closed in 2005 for repairs that lasted far longer than planned. It reopened in October 2023, much larger than before, with about 6,000 objects on show.'
      ],
      religious: null,
      highlights: ['Tanagra figurines', 'Apis bull from the Serapeum', 'Mosaic portrait thought to be Queen Berenice II'],
      hours: { summary: 'Daily 9:00 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 400 for adults, EGP 200 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Museum Street, near Fouad Street in the centre', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Any time of year', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The Roman theatre of Kom el-Dikka is about 10 minutes\' walk away.']
    },
    {
      id: 'kom-el-dikka', name: 'Roman Theatre, Kom el-Dikka', nativeName: 'المسرح الروماني بكوم الدكة',
      region: 'alexandria', city: 'Alexandria', categories: ['ancient'],
      coords: [31.1947, 29.904], wiki: 'https://en.wikipedia.org/wiki/Kom_El_Deka',
      tagline: 'Marble seats in the middle of the modern city.',
      overview: ['Thirteen rows of white marble seats curve around a small stage, a few steps from the railway station. Around it are Roman baths, lecture halls and a villa with fine bird mosaics.'],
      history: [
        'The area was a hill of rubble under a Napoleonic fort in the middle of the city. In 1960 workers came to clear it for new buildings and hit solid walls. Polish and Egyptian teams have worked here since, and the building plans were dropped.',
        'They found a theatre built in the 4th century, with marble seats in the shape of a horseshoe. It was first used for music and performances. Later it got a dome and may have served as a hall for meetings or lectures. Supporters of the chariot teams scratched the names of their favourites on the seats.',
        'Beside it lay large public baths and streets of houses. The biggest surprise was a row of more than 20 small lecture halls from the 5th to the 7th century, each with benches round the walls and a raised seat for the teacher. The place may have been part of a late Roman university, the only one of its kind ever found.',
        'One rich house, the Villa of the Birds, kept its mosaic floors with a peacock, a parrot and other birds. They were cleaned and opened to visitors in the late 1990s.'
      ],
      religious: null,
      highlights: ['Small marble theatre', 'Villa of the Birds mosaics', 'Roman baths and lecture halls'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Near Misr railway station', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Morning', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Stand on the marked stone of the stage and speak: the sound carries clearly.']
    },
    {
      id: 'alexandria-national-museum', name: 'Alexandria National Museum', nativeName: 'متحف الإسكندرية القومي',
      region: 'alexandria', city: 'Alexandria', categories: ['museums'],
      coords: [31.2008, 29.9133], wiki: 'https://en.wikipedia.org/wiki/Alexandria_National_Museum',
      tagline: 'The story of the city on three floors.',
      overview: ['An Italian-style mansion gives a clear, short history of Egypt: pharaohs in the basement, Greeks and Romans on the ground floor, Christians and Muslims above. Some pieces were raised from the harbour.'],
      history: [
        'In the 1920s Alexandria was a rich port where Egyptians, Greeks, Italians, Syrians, Jews and Armenians did business side by side. Asaad Basili Pasha had made his money with timber. He built this white house in the Italian style about 1926, and the best families of the city came to his parties.',
        'After the revolution of 1952 that world came to an end and many of these families left Egypt. The house was used by the United States consulate for years. The Egyptian state bought it in the 1990s and restored it.',
        'It opened as a museum on 31 December 2003. About 1,800 objects tell the story of the city and the country in order of time, with pharaohs in the cool basement, Greeks and Romans above, and the Coptic, Islamic and modern periods on the top floor. Statues lifted from the sea near the old harbour are among the highlights.'
      ],
      religious: null,
      highlights: ['Finds from the sunken harbour', 'Copy of a tomb chamber in the basement', 'Islamic coins, glass and weapons'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Fouad Street', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Any time of year', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['A good first stop if you have only one day in the city.']
    },
    {
      id: 'royal-jewelry-museum', name: 'Royal Jewelry Museum', nativeName: 'متحف المجوهرات الملكية',
      region: 'alexandria', city: 'Alexandria', categories: ['museums', 'heritage'],
      coords: [31.2405, 29.9633], wiki: 'https://en.wikipedia.org/wiki/Royal_Jewelry_Museum',
      tagline: 'A palace full of crowns, diamonds and royal toys.',
      overview: ['The jewels of Egypt\'s last royal family are shown in a small palace that is a work of art itself, with painted glass, oak floors and bathrooms covered in tiles. There are tiaras, watches and even a gold chess set.'],
      history: [
        'The palace was begun in 1919 by Zeinab Hanem Fahmy and completed about 1923 by her daughter, Princess Fatma al-Zahra, a member of the family of Muhammad Ali. It has two wings joined by a gallery. Painted glass windows tell love stories in the clothes of old Europe, and even the bathrooms are decorated with tile pictures.',
        'After the revolution of 1952 the property of the royal family was taken by the state. The princess was allowed to live in her palace for some years. She later moved to Cairo and died in 1983.',
        'The crowns, watches, medals and jewels of the royal family were packed in boxes and kept in a bank for many years. In 1986 a presidential decree made the palace their home, and it opened as a museum. It was closed again for a long restoration and reopened in 2010.',
        'Among the treasures are a chess set with diamonds that belonged to Muhammad Ali, and the platinum crown of Queen Farida, the first wife of King Farouk.'
      ],
      religious: null,
      highlights: ['Crown of Queen Farida', 'Painted glass windows', 'Chess set with diamonds'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Zizinia, near the Gleem seafront', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Any time of year', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Look up at the ceilings as much as into the glass cases.']
    },
    {
      id: 'montaza-gardens', name: 'Montaza Palace Gardens', nativeName: 'حدائق قصر المنتزه',
      region: 'alexandria', city: 'Alexandria', categories: ['nature', 'coast', 'heritage'],
      coords: [31.2876, 30.0178], wiki: 'https://en.wikipedia.org/wiki/Montaza_Palace',
      tagline: 'Royal gardens, pine trees and quiet bays.',
      overview: ['At the eastern end of the city, a large park with palms, pines and lawns surrounds two royal summer palaces. Small beaches and a bridge to a little island make it a favourite place for a family afternoon.'],
      history: [
        'Khedive Abbas Hilmi II is said to have found this quiet bay on an evening ride, with a band playing beside him. In 1892 he built the smaller palace, the Salamlek, in an Austrian style, and had thousands of trees planted on the bare dunes.',
        'During the First World War the grounds were used as a hospital for British soldiers. The novelist E. M. Forster, who worked in Alexandria for the Red Cross, came here and later wrote a well-known guide to the city.',
        'King Fuad I added the larger palace, the Haramlek, with its Florentine tower, in the 1920s and 1930s. Every summer the royal family and the government moved to Alexandria to escape the heat of Cairo.',
        'King Farouk was in the city when the army took power in July 1952. He was forced to give up the throne and sailed from the harbour of Ras el-Tin Palace on 26 July. The gardens were then opened to the public. The palaces themselves are not open for visits.'
      ],
      religious: null,
      highlights: ['Haramlek Palace from outside', 'Bridge and small lighthouse', 'Beaches and pine woods'],
      hours: { summary: 'Daily in daylight and evening', note: 'The gardens have been under renovation, so some parts may be closed.' },
      tickets: { required: true, price: 'A small entry fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Eastern end of the Corniche, about 15 km from the centre', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Spring and autumn', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The palaces are not open to the public.']
    },
    {
      id: 'stanley-bridge-corniche', name: 'Stanley Bridge & the Corniche', nativeName: 'كوبري ستانلي وكورنيش الإسكندرية',
      region: 'alexandria', city: 'Alexandria', categories: ['coast', 'modern'],
      coords: [31.2352, 29.9488], wiki: 'https://en.wikipedia.org/wiki/Stanley_Bridge_(Alexandria)',
      tagline: 'An evening walk with the whole city.',
      overview: ['The seafront road follows the Mediterranean for many kilometres, past old hotels, cafés and beaches. The bridge over Stanley bay, with its four towers, is the favourite spot for sunset photos.'],
      history: [
        'Until the late 19th century most of this coast was empty sand. Then a railway and a tram line brought new suburbs with European names such as Stanley, Glim and San Stefano. Families rented wooden cabins by the sea for the summer.',
        'The Corniche, the long road along the sea, was built in stages in the early 20th century, and by the 1930s it reached Montaza. Novels and films made it famous in the whole Arab world.',
        'By the 1990s the road was full of traffic, and at Stanley Bay there was no room to make it wider. So a bridge about 400 metres long was built across the water in front of the beach. It was completed in 2001. Its towers copy the style of the royal palace at Montaza, and couples and families come every evening to take pictures.'
      ],
      religious: null,
      highlights: ['Sunset from the bridge', 'Beach cabins of Stanley bay', 'Seafront cafés'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Stanley, about 6 km east of the centre along the Corniche', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Sunset, spring to autumn', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Cross the seafront road only by the underpasses; traffic is fast.']
    },
    {
      id: 'abu-al-abbas-al-mursi-mosque', name: 'Abu al-Abbas al-Mursi Mosque', nativeName: 'مسجد أبي العباس المرسي',
      region: 'alexandria', city: 'Alexandria', categories: ['religious'], muslimSite: true,
      coords: [31.2056, 29.8822], wiki: 'https://en.wikipedia.org/wiki/Abu_al-Abbas_al-Mursi_Mosque',
      tagline: 'Alexandria\'s great white mosque beside the harbour.',
      overview: ['Cream-coloured walls with rich carving, four domes and a tall minaret make this the finest mosque in the city. The square in front fills with families and children\'s rides in the evening.'],
      history: [
        'Abu al-Abbas al-Mursi was born in 1219 in Murcia, in Muslim Spain. His family left as the Christian armies moved south. He settled in Alexandria, became the best-known student of the Sufi master Abu al-Hasan al-Shadhili, and taught here for over forty years. He died in 1287.',
        'A merchant built the first mosque over his grave in 1307. It was repaired and enlarged many times, for example in the 18th century by people from his part of the Arab west. Sailors and fishermen still come to remember him.',
        'In the late 1920s work began on the present building. The Italian architect Mario Rossi, who worked for the ministry of religious endowments, designed it with eight sides and granite columns from Italy. He later became a Muslim. The mosque was finished in the 1940s and influenced many mosques built in Egypt afterwards.',
        'It stands on a large square laid out under King Fuad, with other mosques around it. One of them belongs to al-Busiri, who wrote the Burda, a famous poem in praise of the Prophet Muhammad (peace be upon him).'
      ],
      religious: ['A working mosque with a much-visited shrine.'],
      highlights: ['Carved stone front', 'Eight-sided prayer hall', 'Square with two smaller mosques'],
      hours: { summary: 'Open daily; visit between prayers', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'Anfushi, close to the Corniche and 15 minutes\' walk from Qaitbay', transport: 'Trains from Cairo take about 2.5–3 hours; then a taxi or ride-hailing app' },
      bestTime: 'Late afternoon', duration: '30 minutes',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Combine it with Qaitbay Citadel and a fish lunch.']
    },
    {
      id: 'abu-mena', name: 'Abu Mena', nativeName: 'أبو مينا',
      region: 'alexandria', city: 'Borg El Arab', categories: ['religious', 'ancient'], unesco: true,
      coords: [30.8411, 29.6634], wiki: 'https://en.wikipedia.org/wiki/Abu_Mena',
      tagline: 'A lost pilgrim city in the desert.',
      overview: ['In late Roman times this was one of the most visited Christian shrines in the world. Today you see low walls of churches, baths and houses on the sand, beside a large modern monastery of Saint Mina.'],
      history: [
        'Menas was an Egyptian soldier in the Roman army who was killed for his faith about 296. The story says that the camel carrying his body stopped here and would not go on, so he was buried in this place. Later a spring came out of the ground near the grave, and people said they were healed.',
        'By the 5th and 6th centuries this was the greatest place of pilgrimage in Egypt. The emperor Arcadius enlarged the church, and around it grew a city with baths, hostels, shops and presses for wine. Pilgrims took home holy oil or water in small clay bottles, which have been found across Europe and Asia.',
        'The city lost its importance after the 7th century and was later buried in sand. The German priest Carl Maria Kaufmann found it in 1905. In 1959 Pope Kyrillos VI founded a large new monastery next to the ruins, and he is buried there.',
        'UNESCO listed the site in 1979. Water from new farms made the ground soft, and it was put on the danger list in 2001. After pumps had lowered the water it was taken off that list in July 2025.'
      ],
      religious: null,
      highlights: ['Foundations of the great basilica', 'Pilgrims\' baths', 'Modern Monastery of Saint Mina'],
      hours: { summary: 'Daily in daylight', note: 'Ask the monastery about access to the ruins before you travel.' },
      tickets: { required: false, price: 'Free; confirm at the gate', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'About 45 km south-west of Alexandria, near Borg El Arab', transport: 'Car with driver from Alexandria' },
      bestTime: 'October – April', duration: '2 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['There is little shade and few signs; a guide helps.']
    },
    {
      id: 'el-alamein', name: 'El Alamein War Museum & Cemeteries', nativeName: 'متحف العلمين العسكري ومقابرها',
      region: 'alexandria', city: 'El Alamein', categories: ['museums', 'heritage'],
      coords: [30.8415, 28.943], wiki: 'https://en.wikipedia.org/wiki/El_Alamein',
      tagline: 'Where the desert war turned.',
      overview: ['Tanks, guns and uniforms in the military museum tell the story of the battles of 1942. Nearby, thousands of white Commonwealth headstones stand in straight lines in the sand, and Germany and Italy have their own memorials by the sea.'],
      history: [
        'In 1942 a small railway station in the desert became one of the most important places in the world. The German general Rommel was racing towards Alexandria and the Suez Canal. Here the open land between the sea and the soft sand of the Qattara Depression is only about 65 kilometres wide, so his tanks could not drive round the defenders.',
        'The British Eighth Army stopped the German and Italian forces in July. The second battle began on 23 October, with about a thousand guns firing at night. General Montgomery\'s army, with Australians, New Zealanders, South Africans, Indians, Greeks and Free French, broke through by early November.',
        'Rommel had to retreat across North Africa. Winston Churchill called the battle the end of the beginning.',
        'More than 7,000 Commonwealth soldiers are buried in the cemetery, and the memorial names almost 12,000 who have no known grave. The German and Italian dead have memorials of their own along the coast. Millions of mines were left in the sand. They hurt and killed Bedouin for decades, so never leave the roads and marked paths.'
      ],
      religious: null,
      highlights: ['Military museum with tanks', 'Commonwealth cemetery', 'Italian memorial tower', 'German memorial'],
      hours: { summary: 'Museum about 9:00 – 15:00 or 16:00; cemetery in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'A small fee for the museum; the cemeteries are free', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Borg El Arab International Airport (HBE), Alexandria', road: 'About 110 km west of Alexandria on the coast road', transport: 'Car or tour from Alexandria or Cairo' },
      bestTime: 'Spring and autumn', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Never leave the roads and marked paths: old mines remain in the desert.']
    },
    {
      id: 'marsa-matruh', name: 'Marsa Matruh & Agiba Beach', nativeName: 'مرسى مطروح وشاطئ عجيبة',
      region: 'alexandria', city: 'Marsa Matruh', categories: ['coast', 'nature'],
      coords: [31.4145, 27.0066], wiki: 'https://en.wikipedia.org/wiki/Mersa_Matruh',
      tagline: 'Water so clear that Egyptians call it a miracle.',
      overview: ['White sand and bright turquoise water make this the best-loved beach town of Egypt\'s north coast. Agiba, which means wonder, is a small cove below high pale cliffs, with caves that the sea has cut.'],
      history: [
        'The natural harbour has been used for thousands of years. The Greeks called the town Paraetonium. Alexander the Great passed through in 331 BC on his way to the oracle in Siwa. Three hundred years later Mark Antony came here after he and Cleopatra had lost the sea battle of Actium.',
        'Local stories say that Cleopatra bathed in a rock pool on the western side of the bay. There is no proof, but the place is called Cleopatra\'s Bath to this day.',
        'During the Second World War the town changed hands more than once. Rommel used a cave here as a headquarters in 1942, and it is now a small museum. The bay with its white sand and clear shallow water stayed a fishing place and a market for the Bedouin of Awlad Ali. From the middle of the 20th century Egyptian families made it one of their favourite summer towns.'
      ],
      religious: null,
      highlights: ['Agiba cove', 'Cleopatra\'s rock pool', 'Rommel\'s cave'],
      hours: { summary: 'Beaches in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Small fees at some beaches', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Borg El Arab (HBE)', road: 'About 290 km west of Alexandria; Agiba is 28 km further west', transport: 'Coaches from Cairo and Alexandria; summer trains' },
      bestTime: 'May, June and September', duration: '1–2 days',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['July and August are very crowded.', 'Currents can be strong; swim where others swim.', 'The road to Siwa starts here.']
    },
    {
      id: 'rosetta-rashid', name: 'Rosetta (Rashid)', nativeName: 'رشيد',
      region: 'delta-canal', city: 'Rosetta', categories: ['heritage'],
      coords: [31.4045, 30.4198], wiki: 'https://en.wikipedia.org/wiki/Rosetta',
      tagline: 'Brick merchants\' houses and a stone that unlocked the past.',
      overview: ['Tall Ottoman houses in red and black brick stand along the lanes of this old Nile port. Several are open, with carved ceilings, secret cupboards and wooden window screens. The river meets the sea a few kilometres away.'],
      history: [
        'Rosetta lies where the western branch of the Nile meets the sea. In Ottoman times, in the 17th and 18th centuries, it was the busiest port of Egypt, and coffee, rice and cloth passed through it. Its merchants built the tall brick houses with black and red patterns that still give the town its look.',
        'In July 1799 French soldiers under the officer Pierre-François Bouchard were repairing an old fort near the town and noticed a black stone with writing. It carries one decree of 196 BC in hieroglyphs, in everyday Egyptian script and in Greek. Scholars could read the Greek, and this allowed Jean-François Champollion to read hieroglyphs in 1822. The stone was handed to the British after the French defeat and has been in the British Museum since 1802.',
        'In 1807 British troops marched into the town and thought it was empty. The people waited in their houses, then attacked from windows and roofs, and the British had to withdraw. The day is still a local holiday.',
        'When Muhammad Ali had a canal dug to Alexandria in 1820, trade moved there and Rosetta became quiet. That is why so many old houses are left.'
      ],
      religious: null,
      highlights: ['House of al-Amasyali', 'Abu Shahin mill', 'Rosetta National Museum', 'Fort Julien, where the stone was found'],
      hours: { summary: 'Monuments daily about 8:30 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 120 for the monuments, EGP 60 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 65 km east of Alexandria', transport: 'Minibus or car from Alexandria, about 1–1.5 hours' },
      bestTime: 'October – April', duration: 'Half a day',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Buy the ticket at the museum and ask which houses are open.']
    },
    {
      id: 'wadi-el-natrun-monasteries', name: 'Monasteries of Wadi El Natrun', nativeName: 'أديرة وادي النطرون',
      region: 'delta-canal', city: 'Wadi El Natrun', categories: ['religious', 'heritage'],
      coords: [30.319, 30.3601], wiki: 'https://en.wikipedia.org/wiki/Wadi_El_Natrun',
      tagline: 'Where desert monks have prayed for 1,600 years.',
      overview: [
        'Four Coptic monasteries with high mud-coloured walls stand in a dry valley between Cairo and Alexandria. Monks in black robes show visitors around the old churches, wall paintings, mills and towers.',
        'Saint Bishoy and the Monastery of the Syrians stand close together; Saint Macarius and the Baramus lie further out.'
      ],
      history: [
        'The ancient Egyptians came to the salt lakes of this valley for natron, which they needed for mummies and for glass. About 330 the hermit Macarius the Great settled here to pray alone. Others followed him, and soon thousands of monks lived in caves and small huts. This valley, called Scetis, helped to shape Christian monastic life everywhere.',
        'Desert tribes raided the valley several times in the 5th century and later. High walls and towers with drawbridges were built for protection. Of the dozens of monasteries four are left: those of Saint Macarius, Saint Bishoy, the Syrians and the Romans, known as Baramus.',
        'The Syrian monastery collected a famous library, and in the 19th century many of its books went to the British Museum and the Vatican. Restorers keep finding early paintings under its plaster.',
        'In the 20th century the almost empty monasteries came back to life, and many young people with university degrees became monks. Many popes of the Coptic Church were chosen from here. Pope Shenouda III was buried at Saint Bishoy in 2012.'
      ],
      religious: ['Working Coptic Orthodox monasteries.'],
      highlights: ['Monastery of Saint Bishoy', 'Wall paintings of the Syrian Monastery', 'Defence towers with drawbridges'],
      hours: { summary: 'Usually daily in daylight; closed or limited during fasts', note: 'Each monastery sets its own days. Call or check before you go, above all in Lent and before Christmas.' },
      tickets: { required: false, price: 'Free; donations welcome', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 100 km north-west of Cairo, off the Alexandria Desert Road', transport: 'Car with driver' },
      bestTime: 'October – April', duration: '3–4 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Stay with your monk guide and ask before taking photos.']
    },
    {
      id: 'tanis-san-el-hagar', name: 'Tanis (San el-Hagar)', nativeName: 'تانيس — صان الحجر',
      region: 'delta-canal', city: 'San el-Hagar', categories: ['ancient'],
      coords: [30.9769, 31.88], wiki: 'https://en.wikipedia.org/wiki/Tanis',
      tagline: 'Broken giants and silver kings in the delta.',
      overview: ['Fallen obelisks, huge statues and temple blocks lie across a wide mound far from the tourist trail. It is the greatest ancient site of the delta, and you may have it to yourself.'],
      history: [
        'Tanis became the royal city about 1070 BC. The old capital of Ramses II, Pi-Ramesses, lay some 20 kilometres away and was dying, because its branch of the Nile had filled with mud. The new kings carried its statues, columns and obelisks here. So early archaeologists first thought that this was the city of Ramses himself.',
        'Kings of the 21st and 22nd dynasties built a large temple for Amun and called their city the northern Thebes. They no longer trusted hidden valleys. They had their tombs made inside the temple walls, where priests were always near.',
        'It worked. In 1939 and 1940 the French archaeologist Pierre Montet found royal tombs that robbers had missed. King Psusennes I lay in a coffin of solid silver with a gold mask on his face. The treasure can almost be compared with Tutankhamun\'s, but the world was at war, so few people noticed.',
        'The silver and gold are in the Egyptian Museum in Tahrir. Many people know the name of the town only from the first Indiana Jones film. In recent years Egypt has set fallen statues and obelisks upright again.'
      ],
      religious: null,
      highlights: ['Temple of Amun', 'Obelisks of Ramses II', 'Royal tombs'],
      hours: { summary: 'Daily 9:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 120 for adults, EGP 60 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 150 km north-east of Cairo in Sharqia governorate', transport: 'Car with driver, about 3 hours each way' },
      bestTime: 'October – April', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Bring water and food; there are few services.']
    },
    {
      id: 'sayyid-al-badawi-mosque', name: 'Mosque of Sayyid al-Badawi', nativeName: 'مسجد السيد البدوي',
      region: 'delta-canal', city: 'Tanta', categories: ['religious'], muslimSite: true,
      coords: [30.7837, 30.9984], wiki: 'https://en.wikipedia.org/wiki/Ahmad_al-Badawi',
      tagline: 'The great shrine of the delta.',
      overview: ['This large mosque in the heart of Tanta holds the tomb of one of Egypt\'s most loved Sufi saints. Sweet shops all around sell the sugared chickpeas and nut sweets that the city is famous for.'],
      history: [
        'Ahmad al-Badawi was born in Fez in Morocco about 1200 and grew up in Mecca. As a young man he travelled to Iraq and then came to Tanta. People say that he lived for years on the roof of a house and wore a veil over his face in the manner of the Bedouin. He had many followers when he died in 1276.',
        'His student Abd al-Al built a small lodge beside the grave, and the brotherhood that grew from it, the Badawiyya, became one of the largest Sufi orders in Egypt. Sultan Qaitbay enlarged the shrine in the 15th century. In the 18th century the ruler Ali Bey al-Kabir gave it new buildings and rich lands.',
        'The present mosque dates mostly from the 19th century and was enlarged later. The town itself grew around it, and its school once came second in Egypt only to al-Azhar.',
        'His festival in October, after the harvest, is one of the biggest religious gatherings in the country. Families come from hundreds of villages, and the town is famous for the chickpeas and sweets sold in those days.'
      ],
      religious: ['A working mosque and an important Sufi shrine.'],
      highlights: ['Shrine of al-Badawi', 'Old sweet shops', 'October festival'],
      hours: { summary: 'Open daily for prayer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Central Tanta, about 95 km north of Cairo', transport: 'Trains between Cairo and Alexandria stop in Tanta, about 1–1.5 hours from Cairo' },
      bestTime: 'October – April', duration: '1 hour',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['During the festival the city is packed; keep children close.']
    },
    {
      id: 'ismailia-suez-canal-museum', name: 'Ismailia & the Suez Canal Museum', nativeName: 'الإسماعيلية ومتحف قناة السويس',
      region: 'delta-canal', city: 'Ismailia', categories: ['museums', 'heritage'],
      coords: [30.5907, 32.2736], wiki: 'https://en.wikipedia.org/wiki/Ismailia',
      tagline: 'Garden streets and the story of the canal.',
      overview: ['Ismailia is a green town of old villas halfway along the canal. The museum, in the former offices of the canal company, tells how the waterway was dug, run and fought over.'],
      history: [
        'Pharaohs and Persian kings had already linked the Nile with the Red Sea. The French diplomat Ferdinand de Lesseps got permission for a canal straight from sea to sea. Digging began in 1859. Ismailia was founded in 1863 as the base for the works, halfway along the line, and is named after the ruler Ismail.',
        'In the first years Egyptian farmers were forced to dig, and many thousands died of work and disease. The canal opened on 17 November 1869 with kings and the French empress as guests. Egypt was left with heavy debts, and Britain bought its shares in 1875.',
        'On 25 January 1952 Egyptian policemen in Ismailia refused to give up their post to British troops, and about 50 were killed. The day is now a national holiday. Nasser nationalised the canal in July 1956. After the war of 1967 it stayed closed for eight years and was the front line, and it opened again in June 1975.',
        'The museum opened its doors to visitors in 2025, in the restored headquarters of the canal company from the 1860s.'
      ],
      religious: null,
      highlights: ['Canal company headquarters', 'Lake Timsah', 'Tree-lined French quarter'],
      hours: { summary: 'Daily 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 400 for adults, EGP 200 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 125 km east of Cairo', transport: 'Coach or car, about 2 hours from Cairo' },
      bestTime: 'October – April', duration: 'Half a day',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Do not photograph the canal, ships or bridges without permission.', 'Stay on the west side: the UK advises against travel in the part of the governorate east of the canal.']
    },
    {
      id: 'port-said', name: 'Port Said', nativeName: 'بورسعيد',
      region: 'delta-canal', city: 'Port Said', categories: ['heritage', 'coast'],
      coords: [31.2653, 32.3019], wiki: 'https://en.wikipedia.org/wiki/Port_Said',
      tagline: 'Ships glide past at the end of the street.',
      overview: ['At the northern mouth of the Suez Canal, tankers and container ships pass close to the promenade. Wooden balconies from the 19th century still hang over the main streets, and a free ferry crosses to Port Fouad on the other side.'],
      history: [
        'On 25 April 1859 Ferdinand de Lesseps struck the first blow for the Suez Canal on a narrow strip of sand between the sea and Lake Manzala. The town that grew here was named after Said, the ruler who had allowed the work. There was no stone and no fresh water, and both had to be brought from far away.',
        'After 1869 every ship between Europe and Asia stopped here for coal. Merchants of many nations built the wooden houses with tall balconies. The lighthouse of 1869 was one of the first large buildings in the world made of reinforced concrete.',
        'In the autumn of 1956, after the canal was nationalised, British, French and Israeli forces attacked Egypt. Port Said was bombed and occupied, and its people fought back. Pressure from the United States and the Soviet Union ended the war. The last foreign troops left on 23 December, which is the city\'s day of victory. The huge statue of de Lesseps at the entrance was blown up the next day.',
        'Most families had to leave again in the war years after 1967. They came back in the 1970s, and the city became a free trade zone in 1976.'
      ],
      religious: null,
      highlights: ['Canal promenade', 'Old green-domed canal building from outside', 'Free ferry to Port Fouad', 'Military museum'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 200 km north-east of Cairo', transport: 'Coach from Cairo, about 3 hours' },
      bestTime: 'Spring and autumn', duration: 'Half a day',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask before photographing anything near the canal or the port.']
    },
    {
      id: 'wadi-al-hitan', name: 'Wadi Al-Hitan (Whale Valley)', nativeName: 'وادي الحيتان',
      region: 'middle-egypt', city: 'Fayoum', categories: ['nature'], unesco: true, featured: true,
      coords: [29.264, 30.0217], wiki: 'https://en.wikipedia.org/wiki/Wadi_al_Hitan',
      tagline: 'Whales with legs, lying in the desert.',
      overview: ['Forty million years ago this was a warm sea. Today the skeletons of early whales lie on the sand along a marked trail, among rocks that the wind has carved into mushrooms and domes. A small museum shows a skeleton about 18 metres long.'],
      history: [
        'About 40 million years ago a warm sea called the Tethys covered this desert. Whales, sharks, sea cows and turtles lived in it. When they died they sank into the soft mud, and the mud became stone. Wind and sand have slowly uncovered them again.',
        'The geologist Hugh Beadnell found the first skeletons in the winter of 1902 to 1903. Some of the animals were so long that earlier scientists had taken their bones for those of a giant reptile. For this reason one of them is called Basilosaurus, the king lizard, although it was a whale up to 18 metres long.',
        'In the 1980s the American Philip Gingerich and Egyptian colleagues returned with jeeps and mapped hundreds of skeletons. They found tiny hind legs with feet and toes, far too small for walking. These show that whales came from animals that once lived on land.',
        'UNESCO listed the valley in 2005, the only natural World Heritage Site in Egypt. The sand-coloured museum opened in 2016.'
      ],
      religious: null,
      highlights: ['Open-air fossil trail', 'Fossil and Climate Change Museum', 'Wind-carved rocks', 'Very dark night sky'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A protected-area fee per person and car, paid at the gate', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 150 km south-west of Cairo; the last part is a desert road beyond Wadi El Rayan', transport: 'Car with an experienced driver or a tour from Cairo or Tunis village' },
      bestTime: 'October – April', duration: '3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Stay on the path and never pick up fossils.', 'Bring all your water; there is no shop you can count on.']
    },
    {
      id: 'wadi-el-rayan', name: 'Wadi El Rayan Waterfalls', nativeName: 'شلالات وادي الريان',
      region: 'middle-egypt', city: 'Fayoum', categories: ['nature'],
      coords: [29.2048, 30.417], wiki: 'https://en.wikipedia.org/wiki/Wadi_El_Rayan',
      tagline: 'Two desert lakes and the only waterfalls in Egypt.',
      overview: ['Two blue lakes lie in the sand, joined by low, wide waterfalls where families paddle and take photos. Around them are dunes for sandboarding and a viewpoint on the hill of Al-Mudawara.'],
      history: [
        'The valley was a dry hollow in the desert, more than 40 metres below the level of the sea. In the 19th century engineers even thought of leading the flood of the Nile into it, but that plan was never carried out. For centuries only hermits and smugglers knew its small springs.',
        'The lakes are not old. In the 1970s the farms of the Fayoum had too much drainage water, and Lake Qarun was rising. The extra water was sent here through a tunnel and canals, and it filled the empty valley. Where the upper lake runs over into the lower one, the only well-known waterfalls of Egypt were born. They are only a few metres high.',
        'Fish, reeds and birds came by themselves. The area became a protected reserve in 1989. Many migrating birds spend the winter on the upper lake, and the rare slender-horned gazelle has been recorded in the dunes. The lower lake has been shrinking, because more of the water is now used for farming before it arrives.'
      ],
      religious: null,
      highlights: ['Waterfalls between the lakes', 'Al-Mudawara hill at sunset', 'Sandboarding', 'Winter birds'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A protected-area fee, paid at the gate', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 120 km south-west of Cairo', transport: 'Car with driver or day tour' },
      bestTime: 'October – April', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Weekends are crowded and noisy; come on a weekday.', 'Combine it with Whale Valley.']
    },
    {
      id: 'tunis-village-lake-qarun', name: 'Tunis Village & Lake Qarun', nativeName: 'قرية تونس وبحيرة قارون',
      region: 'middle-egypt', city: 'Fayoum', categories: ['heritage', 'nature'],
      coords: [29.4, 30.4894], wiki: 'https://en.wikipedia.org/wiki/Lake_Qarun',
      tagline: 'Potters, palm trees and a very old lake.',
      overview: ['Tunis is a small village of mud-brick houses and pottery workshops above the lake. You can watch potters at work, try the wheel yourself and stay the night in a simple guesthouse.'],
      history: [
        'Lake Qarun is what remains of Lake Moeris, a much larger freshwater lake. Hunters and the first farmers of Egypt lived on its shores more than 7,000 years ago. Around 1850 BC the kings of the 12th dynasty turned the marshes of the Fayoum into rich fields. The Greek writer Herodotus was amazed by the lake.',
        'As less Nile water came in, the lake shrank and became salty. In the last decades its fish have suffered badly from drainage water, and the state has been trying to clean it.',
        'Tunis was a small farming village. The Swiss potter Evelyne Porret moved here in the 1960s with the poet Sayyid Higab. She built a house of mud bricks with domes, without electricity at first. When she saw the children shaping animals from clay, she opened a pottery school for them with her second husband Michel Pastore.',
        'Evelyne Porret died in 2021. Her students now run their own workshops, and their plates with fish, birds and palm trees are sold all over Egypt. A pottery festival takes place most years in late autumn.'
      ],
      religious: null,
      highlights: ['Pottery workshops', 'Sunset over Lake Qarun', 'Birdwatching in winter'],
      hours: { summary: 'Always open; workshops about 10:00 – 18:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 110 km south-west of Cairo, on the south-west side of the lake', transport: 'Car with driver' },
      bestTime: 'October – April', duration: 'Half a day, or one night',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It makes a good base for Wadi El Rayan and Whale Valley.']
    },
    {
      id: 'meidum-pyramid', name: 'Meidum Pyramid', nativeName: 'هرم ميدوم',
      region: 'middle-egypt', city: 'Meidum', categories: ['ancient'],
      coords: [29.3883, 31.157], wiki: 'https://en.wikipedia.org/wiki/Meidum',
      tagline: 'The pyramid that lost its skin.',
      overview: ['It looks more like a tower than a pyramid: three steep steps rise from a hill of rubble in the green edge of the valley. You can climb down a long passage to the burial chamber with its stepped roof.'],
      history: [
        'Here you can see how the Egyptians learned to build pyramids. Work began about 2600 BC, perhaps for King Huni. The first plan was a step pyramid, like Djoser\'s at Saqqara. Then it was made larger, and finally King Sneferu, the father of Khufu, had the steps filled in to make the first pyramid with smooth sides.',
        'The new outer layer stood partly on sand and was not joined well to the core. At some time it slipped or was taken away for building. What is left looks like a tower on a hill of rubble, and local people call it the false pyramid. Experts still argue about when it happened.',
        'Sneferu then moved north and built two more pyramids at Dahshur. The small temple beside this one was never used for a burial. Visitors of the New Kingdom, more than a thousand years later, left words of praise for him on its walls.',
        'In 1871 Auguste Mariette\'s men found two treasures in the tombs of Sneferu\'s family nearby: the lifelike statues of Prince Rahotep and his wife Nofret, and the painting of the Meidum geese. Both are now in Cairo.'
      ],
      religious: null,
      highlights: ['Tower-like core', 'Entry to the burial chamber', 'Very few visitors'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 150 for adults, EGP 75 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 100 km south of Cairo, between Beni Suef and the Fayoum', transport: 'Car with driver' },
      bestTime: 'October – April', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Combine it with the Fayoum or Dahshur.']
    },
    {
      id: 'beni-hasan', name: 'Tombs of Beni Hasan', nativeName: 'مقابر بني حسن',
      region: 'middle-egypt', city: 'Minya', categories: ['ancient'],
      coords: [27.9313, 30.8753], wiki: 'https://en.wikipedia.org/wiki/Beni_Hasan',
      tagline: 'Wrestlers, dancers and weavers painted in the cliff.',
      overview: ['Cut high in the cliffs above the Nile, these tombs of local governors are full of everyday life. One wall alone shows more than two hundred pairs of wrestlers in different holds.'],
      history: [
        'Around 2000 BC Egypt had just been united again after a time of civil war. The governors of this province, the Oryx, were still rich and powerful and had small armies of their own. They had 39 tombs cut in a row high in the cliff. Twelve of them are decorated.',
        'The painters showed what people really did. There are hunters, weavers, barbers, dancers and men attacking a fortress. In the tomb of Baqet III more than 200 pairs of wrestlers show every hold, like the pages of a sports book.',
        'A famous scene in the tomb of Khnumhotep II shows a group of Asian people in bright patterned clothes, with donkeys, children and a musician. They are bringing eye paint to Egypt about 1890 BC. It is one of the earliest pictures of such visitors.',
        'Later kings took the power of such families away, and no more great tombs were made here. Christians lived in some of the rooms. About three kilometres south Queen Hatshepsut cut a small rock temple for the lion goddess Pakhet, known as Speos Artemidos.'
      ],
      religious: null,
      highlights: ['Wrestling scenes in the tomb of Baqet III', 'Traders in the tomb of Khnumhotep II', 'View over the Nile valley'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 20 km south of Minya, on the east bank', transport: 'Trains from Cairo reach Minya in about 3–4 hours; then a taxi' },
      bestTime: 'October – April', duration: '1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['There are many steps up to the tombs.', 'Police may travel with visitors in this area.']
    },
    {
      id: 'tell-el-amarna', name: 'Tell el-Amarna', nativeName: 'تل العمارنة',
      region: 'middle-egypt', city: 'Minya', categories: ['ancient'],
      coords: [27.6451, 30.8983], wiki: 'https://en.wikipedia.org/wiki/Amarna',
      tagline: 'The short-lived city of the sun god.',
      overview: ['Little stands above the ground, but the setting is powerful: a wide desert plain between cliffs, where Akhenaten and Nefertiti built a new capital. The rock tombs of his officials show the royal family under the rays of the sun.'],
      history: [
        'Akhenaten wanted the sun disc, the Aten, to stand above all other gods. He left Thebes, the city of Amun, and about 1346 BC founded a new capital on empty land. He called it Akhetaten, the horizon of the Aten. Stones cut in the cliffs still mark its borders.',
        'Tens of thousands of people moved here within a few years. Houses, palaces and temples open to the sky were built fast. The art became softer and more natural, and showed the king and Nefertiti playing with their daughters. The graves of ordinary workers tell a harder story of heavy loads, poor food and early death.',
        'Akhenaten died after 17 years as king. Under Tutankhamun the court went back to the old gods and the old cities, and this one was left empty after about 20 years. Later rulers took its stones and tried to wipe out his name.',
        'In 1887 a village woman found clay tablets, letters from the kings of Babylon, Cyprus and other lands. In 1912 a German team under Ludwig Borchardt found the painted bust of Nefertiti in the workshop of the sculptor Thutmose. It is now in Berlin, and many Egyptians want it back.'
      ],
      religious: null,
      highlights: ['Tombs of Huya and Meryre', 'Royal Tomb of Akhenaten', 'Small Temple of the Aten', 'Boundary stelae'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200; the Royal Tomb is EGP 120 more', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 60 km south of Minya, on the east bank', transport: 'Car with driver from Minya' },
      bestTime: 'October – April', duration: '3–4 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The sights are far apart, so you need a car on the site.', 'Combine it with Tuna el-Gebel.']
    },
    {
      id: 'tuna-el-gebel', name: 'Tuna el-Gebel & Hermopolis', nativeName: 'تونة الجبل والأشمونين',
      region: 'middle-egypt', city: 'Minya', categories: ['ancient'],
      coords: [27.7365, 30.7042], wiki: 'https://en.wikipedia.org/wiki/Tuna_el-Gebel',
      tagline: 'Tunnels of sacred ibis mummies.',
      overview: ['Long underground galleries held millions of mummified ibises and baboons, the animals of the god Thoth. Above ground is the temple-like tomb of the priest Petosiris, where Egyptians are painted in Greek clothes.'],
      history: [
        'Hermopolis, across the fields from here, was the city of Thoth, god of writing and wisdom. His animals were the ibis and the baboon. Pilgrims paid to have them made into mummies and given to the god. From about the 7th century BC into Roman times millions of birds were laid in clay pots in the long galleries under the sand.',
        'Petosiris was high priest of Thoth around 300 BC, when Alexander\'s conquest had brought many Greeks to Egypt. His tomb looks like a small temple. Its farm scenes show Egyptian subjects with people in Greek clothes. It was found in 1919.',
        'Around it grew a whole town of the dead, with streets and houses for tombs. Isadora, a young woman of the 2nd century, is said to have drowned in the Nile. Her mummy is still in her tomb, with a Greek poem by her father. The writer Taha Hussein had a house near here and was fond of her story.',
        'The Egyptian archaeologist Sami Gabra dug here from 1931. Since 2017 Egyptian teams have found dozens of coffins and the graves of high priests.'
      ],
      religious: null,
      highlights: ['Ibis and baboon galleries', 'Tomb of Petosiris', 'Mummy of Isadora', 'Columns of Hermopolis nearby'],
      hours: { summary: 'Daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 60 km south-west of Minya', transport: 'Car with driver from Minya' },
      bestTime: 'October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Bring a torch for the galleries.']
    },
    {
      id: 'deir-al-muharraq', name: 'Monastery of al-Muharraq', nativeName: 'دير المحرق',
      region: 'middle-egypt', city: 'Al-Qusiya', categories: ['religious', 'heritage'],
      coords: [27.3806, 30.775], wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Mary_(El-Muharraq)',
      tagline: 'The longest stop of the Holy Family.',
      overview: ['Coptic tradition says that the Holy Family lived here for a little over six months. The old Church of the Virgin has an altar stone that believers link to that stay.'],
      history: [
        'The Coptic Church believes that Mary, Joseph and the child Jesus fled from King Herod to Egypt and that this was the southern end of their journey. By tradition they stayed here for six months and ten days in a cave or an empty house. The old church of the Virgin stands on that place, and its altar stone is very ancient.',
        'The monastery is thought to go back to the 4th century, when Saint Pachomius founded monasteries across Upper Egypt. The name means the burnt one. It may come from a fire, or from the burning of wild plants to clear the land.',
        'A keep with a drawbridge protected the monks from raids. For many centuries Ethiopian monks lived here too. In the 19th and 20th centuries the monastery grew rich in land and built new churches and a school for clergy.',
        'Each June tens of thousands of pilgrims come for the feast of the Virgin. In 2022 UNESCO put the festivals of the Holy Family\'s journey on its list of living heritage.'
      ],
      religious: ['A working Coptic Orthodox monastery.'],
      highlights: ['Ancient Church of the Virgin', 'Stone altar', 'Fortified tower'],
      hours: { summary: 'Usually daily in daylight; limited during fasts', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; donations welcome', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Assiut International Airport (ATZ)', road: 'About 65 km north-west of Asyut, near Al-Qusiya', transport: 'Train to Asyut, then a taxi' },
      bestTime: 'October – April', duration: '1–2 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Check opening days with the monastery before a long drive.']
    },
    {
      id: 'red-white-monasteries-sohag', name: 'Red & White Monasteries', nativeName: 'الديران الأحمر والأبيض',
      region: 'middle-egypt', city: 'Sohag', categories: ['religious', 'heritage'],
      coords: [26.5344, 31.6458], wiki: 'https://en.wikipedia.org/wiki/Red_Monastery',
      tagline: 'The brightest early Christian paintings in Egypt.',
      overview: ['The Red Monastery church hides a surprise: an early Christian sanctuary painted from floor to dome in red, green and gold. The White Monastery, a few kilometres away, looks like a pharaoh\'s temple from outside.'],
      history: [
        'Both monasteries grew up in the 4th and 5th centuries on the edge of the desert. The White Monastery was led for many decades by Saint Shenoute, who died in the 460s. He was a strict abbot, a fierce fighter against the old religion and one of the most important Coptic writers. Thousands of monks and nuns followed his rules. In times of hunger and war he fed refugees.',
        'The great church of white limestone was built about the middle of the 5th century. From outside it looks like an Egyptian temple, and many of its blocks come from temples. The smaller Red Monastery, named after its bricks, is linked with Saint Bishoy, known here as Pshoi.',
        'The library of the White Monastery was once the largest in Christian Egypt. Its pages were sold and scattered in the 18th and 19th centuries and are now in museums from Paris to New York.',
        'From 2003 on, American and Italian specialists cleaned the soot from the Red Monastery church for more than ten years. Under it were bright paintings on almost every wall and column, among the best left from the late Roman world.'
      ],
      religious: ['Working Coptic Orthodox monasteries.'],
      highlights: ['Painted sanctuary of the Red Monastery', 'High white limestone walls', 'Columns and niches with carved shells'],
      hours: { summary: 'Daily in daylight; avoid service times', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free or a small fee; sources differ', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sohag International Airport (HMB)', road: 'About 10 km west of Sohag', transport: 'Train to Sohag, then a taxi' },
      bestTime: 'October – April', duration: '2 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Combine it with Abydos on the way to Luxor.']
    },
    {
      id: 'karnak-temple', name: 'Karnak Temple', nativeName: 'معبد الكرنك',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true, featured: true,
      coords: [25.7188, 32.6573], wiki: 'https://en.wikipedia.org/wiki/Karnak',
      tagline: 'A forest of stone columns built over 2,000 years.',
      overview: [
        'Karnak is a whole city of temples, chapels, obelisks and sacred lakes. In the great hypostyle hall, 134 columns stand so close and so high that you feel small, and traces of colour remain near the top.',
        'An avenue of ram-headed sphinxes leads to the entrance, and another avenue runs all the way to Luxor Temple.'
      ],
      history: [
        'Work began about 2000 BC, when Thebes was still a small town. As its kings grew strong, their local god Amun became the greatest god of Egypt, and Karnak was his main home. Some thirty rulers added to it over almost 2,000 years, each trying to do more than the last.',
        'The great hall with its 134 columns was built mostly under Seti I and Ramses II in the 13th century BC. Hatshepsut\'s obelisk, almost 30 metres high, is the tallest ancient obelisk still standing in Egypt. Its tips were once covered with shining metal.',
        'Karnak was also a centre of power and money. Its priests owned fields, ships and workshops, and thousands of people worked for them. King Akhenaten turned against Amun and built temples for the sun here around 1350 BC. After his death they were pulled down, and the small blocks were used to fill later walls.',
        'The temple closed when Egypt became Christian, and sand and village houses covered much of it. In October 1899 eleven columns of the great hall fell. The French architect Georges Legrain rebuilt them, and in 1903 he found a pit with nearly 800 stone statues and about 17,000 bronzes buried by the priests. Teams are still working here.'
      ],
      religious: null,
      highlights: ['Great Hypostyle Hall', 'Obelisk of Hatshepsut', 'Sacred Lake', 'Avenue of ram-headed sphinxes'],
      hours: { summary: 'Daily 6:00 – 16:00, later in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 600 for adults, EGP 300 for students; the Temple of Mut is EGP 200 more', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'About 3 km north of Luxor Temple, on the east bank', transport: 'Taxi, bicycle or horse carriage on the east bank' },
      bestTime: 'At 6:00, before the tour buses; October – April', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Walk to the far end first and come back towards the entrance.', 'The evening sound and light show has a separate ticket.']
    },
    {
      id: 'luxor-temple', name: 'Luxor Temple', nativeName: 'معبد الأقصر',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true, featured: true,
      coords: [25.6995, 32.6391], wiki: 'https://en.wikipedia.org/wiki/Luxor_Temple',
      tagline: 'A temple, a church and a mosque on one spot.',
      overview: [
        'Luxor Temple stands in the middle of town, close to the Nile. It is at its best after sunset, when lights bring out the carvings and the giant statues of Ramses II.',
        'A mosque, still in use, sits high on the old walls of the temple court.'
      ],
      history: [
        'Amenhotep III began the temple about 1380 BC. It was not for a dead king. Here, once a year, the god Amun came from Karnak on a sacred boat during the Opet festival, and the king\'s right to rule was made new.',
        'Tutankhamun had scenes of this festival carved on the walls of the long colonnade. Ramses II added the front court, large statues and two obelisks. One of them was given to France and has stood in Paris, on the Place de la Concorde, since 1836.',
        'Alexander the Great rebuilt the inner shrine, and its walls show him dressed as a pharaoh. Around 300 the Romans made the temple into a fort and painted over the gods in one room. Christians later built churches inside.',
        'By the Middle Ages the courts were buried almost to the top of the columns, and a village stood on them. The Mosque of Abu al-Haggag was built there in the 13th century. When the temple was dug out after 1884, the mosque stayed in place, so its old door now opens high above the ground. People have prayed on this spot, in one faith or another, for some 3,400 years.'
      ],
      religious: null,
      highlights: ['Colossal statues of Ramses II', 'Colonnade of Amenhotep III', 'Mosque of Abu al-Haggag', 'Night lighting'],
      hours: { summary: 'Daily 6:00 – 19:00; last entry may be earlier or later by season', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 500 for adults, EGP 250 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'On the Corniche in the centre of Luxor', transport: 'Walk from most central hotels' },
      bestTime: 'Late afternoon into the evening', duration: '1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Come an hour before sunset to see it in daylight and lit up.']
    },
    {
      id: 'avenue-of-sphinxes', name: 'Avenue of Sphinxes', nativeName: 'طريق الكباش',
      region: 'luxor', city: 'Luxor', categories: ['ancient'],
      coords: [25.7075, 32.6455], wiki: 'https://en.wikipedia.org/wiki/Avenue_of_Sphinxes',
      tagline: 'A 2.7-kilometre royal road through the modern town.',
      overview: ['Hundreds of stone sphinxes once lined this processional road between Karnak and Luxor temples. You can look down on it from several streets, and parts are open to walk.'],
      history: [
        'The road joined the temples of Karnak and Luxor, about 2.7 kilometres apart. During the yearly Opet festival priests carried the statues of the gods along this way, with music, dancers and crowds on both sides.',
        'Hatshepsut already built small chapels along it in the 15th century BC. Many of the sphinxes you see with human heads date from King Nectanebo I in the 4th century BC. He was one of the last Egyptian-born pharaohs. Near Karnak the older figures have the heads of rams, the animal of Amun.',
        'After the old religion ended the road was forgotten. Houses, a mosque, a church and streets of modern Luxor stood on it. The Egyptian archaeologist Zakaria Ghoneim found the first sphinxes in front of Luxor Temple in 1949.',
        'The rest was dug out step by step over some seventy years, and many families had to move. The avenue opened with a grand night parade on 25 November 2021.'
      ],
      religious: null,
      highlights: ['Human-headed and ram-headed sphinxes', 'Evening lights', 'Link between the two great temples'],
      hours: { summary: 'Same hours as the temples', note: 'The full length is not always open to walkers; ask at the ticket office.' },
      tickets: { required: true, price: 'Seen with the Luxor Temple or Karnak ticket', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Between Luxor Temple and Karnak', transport: 'Taxi, bicycle or horse carriage on the east bank' },
      bestTime: 'Late afternoon, October – April', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['There is no shade, so carry water if you walk it.']
    },
    {
      id: 'luxor-museum', name: 'Luxor Museum', nativeName: 'متحف الأقصر',
      region: 'luxor', city: 'Luxor', categories: ['museums', 'ancient'],
      coords: [25.7075, 32.6447], wiki: 'https://en.wikipedia.org/wiki/Luxor_Museum',
      tagline: 'Fewer pieces, each one a masterpiece.',
      overview: ['This calm, well-lit museum shows a small number of superb works, so you can really look at each. Statues found buried under Luxor Temple have a hall of their own, and two royal mummies lie in quiet rooms.'],
      history: [
        'For a long time the best finds from Luxor were sent to Cairo. In the 1960s it was decided that the city should have its own museum. The Egyptian architect Mahmoud al-Hakim designed it, and it opened in December 1975. Instead of filling the rooms, the curators chose only a few hundred pieces and gave each one space and light.',
        'In January 1989 workers were testing the soil in the court of Amenhotep III at Luxor Temple when they hit stone. They had found a pit with 26 statues, many in almost perfect condition. Priests had probably buried them in Roman times. The finest now have a hall of their own here.',
        'A new wing was added in 2004 to tell the story of Thebes at the height of its military power. It holds two royal mummies. One is King Ahmose, who drove out the foreign Hyksos rulers about 1550 BC.',
        'The other has had a strange journey. It was sold abroad in the 19th century and lay for more than a hundred years in a small museum at Niagara Falls. A museum in Atlanta bought it, had it tested, and gave it back to Egypt in 2003. It is thought to be Ramses I.'
      ],
      religious: null,
      highlights: ['Statue hall of the Luxor Temple find', 'Mummies of Ahmose I and, probably, Ramses I', 'Wall of Akhenaten from Karnak'],
      hours: { summary: 'Daily 9:00 – 13:00 and 17:00 – 20:00; 17:00 – 19:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 400 for adults, EGP 200 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'On the Corniche between Luxor Temple and Karnak', transport: 'Taxi, bicycle or horse carriage on the east bank' },
      bestTime: 'Evening, or during the midday heat just before it closes', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It closes for several hours in the afternoon, so plan around that.']
    },
    {
      id: 'mummification-museum', name: 'Mummification Museum', nativeName: 'متحف التحنيط',
      region: 'luxor', city: 'Luxor', categories: ['museums', 'ancient'],
      coords: [25.7023, 32.64], wiki: 'https://en.wikipedia.org/wiki/Mummification_Museum',
      tagline: 'How it was actually done, tools and all.',
      overview: ['A small museum beside the river explains how the ancient Egyptians prepared bodies for the next life. You see the hooks, spoons and salts, a well-kept mummy of a priest, and mummified animals.'],
      history: [
        'The museum opened in 1997 in a former visitor centre beside the Nile. It was made to explain one subject only: how the ancient Egyptians prepared the dead for the next life.',
        'At first bodies dried naturally in the hot sand. When people began to use coffins and tombs, the bodies decayed, so a new method was needed. By about 2600 BC the inner organs were being taken out. At its best, in the New Kingdom and after, the work took 70 days. The body lay under a natural salt called natron for about 40 of them, and then it was oiled and wrapped in linen.',
        'The museum\'s best-known mummy is Masaharta, a high priest of Amun of the 21st dynasty, about 1050 BC. He came from a family that ruled the south almost like kings. His body was found in 1881 in the hiding place near Deir el-Bahari, together with those of Ramses II and other pharaohs.'
      ],
      religious: null,
      highlights: ['Embalming tools', 'Mummy of Masaharta', 'Mummified cat, ram and crocodile'],
      hours: { summary: 'Daily 9:00 – 13:00 and 17:00 – 19:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'On the Corniche, below street level, just north of Luxor Temple', transport: 'Walk from Luxor Temple' },
      bestTime: 'Evening, together with Luxor Temple', duration: '30–45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Good for older children who are curious about mummies.']
    },
    {
      id: 'valley-of-the-kings', name: 'Valley of the Kings', nativeName: 'وادي الملوك',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true, featured: true,
      coords: [25.7402, 32.6014], wiki: 'https://en.wikipedia.org/wiki/Valley_of_the_Kings',
      tagline: 'Painted corridors to the afterlife, hidden in bare hills.',
      overview: [
        'For almost 500 years pharaohs were buried here in tombs cut deep into the rock. Outside there is only dust and stone; inside, walls glow with gods, stars and snakes in colours that look fresh.',
        'A normal ticket lets you choose three tombs from those open that day. The tombs of Tutankhamun and Seti I have their own tickets.'
      ],
      history: [
        'Kings chose this hidden valley from about 1500 BC, because pyramids were too easy to rob. The mountain above it has the shape of a natural pyramid. For almost 500 years nearly every ruler of the New Kingdom was buried here, in tunnels cut deep into the rock.',
        'Workers from the nearby village of Deir el-Medina cut and painted the tombs. The pictures on the walls are guides for the dead king. They show the sun\'s journey through the twelve hours of the night and how he would rise with it again.',
        'Most tombs were robbed in ancient times all the same. Papyri even record the trials of thieves. Around 1000 BC priests collected the royal mummies and hid them in secret places, where they were found in 1881 and 1898. Greek and Roman tourists also came and scratched their names on the walls.',
        'Sixty-five tombs and chambers are known. Giovanni Belzoni found the beautiful tomb of Seti I in 1817. Howard Carter\'s team found Tutankhamun\'s, number 62, in November 1922. In February 2025 Egypt announced the tomb of Thutmose II in the hills to the west, the first tomb of a pharaoh of this age to be found since then.'
      ],
      religious: null,
      highlights: ['Tomb of Seti I (extra ticket)', 'Tomb of Ramses V and VI (extra ticket)', 'Tomb of Ramses IV', 'Tomb of Merenptah'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 750 for three tombs; EGP 375 for students', how: ['Extra tickets: Tutankhamun EGP 700, Seti I EGP 2,000, Ramses V and VI EGP 220.', 'Open tombs change, so ask at the gate which are open.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'West bank, about 30–40 minutes from central Luxor by road', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The tombs are hot and damp inside; carry water.', 'Ramses V and VI is well worth its extra ticket.', 'A small electric cart runs from the gate.']
    },
    {
      id: 'tutankhamun-tomb', name: 'Tomb of Tutankhamun', nativeName: 'مقبرة توت عنخ آمون',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7403, 32.6015], wiki: 'https://en.wikipedia.org/wiki/Tomb_of_Tutankhamun',
      tagline: 'The boy king still lies here.',
      overview: ['It is one of the smallest royal tombs in the valley, and its treasure is now in the Grand Egyptian Museum. What remains is moving: bright yellow burial-chamber walls, the stone sarcophagus and the mummy of the young king himself.'],
      history: [
        'Tutankhamun became king at about nine years old, after the religious changes of Akhenaten, who was probably his father. In his name the old gods were brought back. He died about 1323 BC, aged around 19. Nobody knows exactly why, but tests point to malaria and a broken leg.',
        'He was buried in a small tomb probably made for someone else. Robbers broke in twice soon after, but they were stopped and the door was sealed again. Then rubble from the tomb of Ramses VI and workers\' huts covered the entrance, and it was forgotten.',
        'Howard Carter searched for years with money from Lord Carnarvon. On 4 November 1922 the first step was found, and on 26 November he looked in by candlelight and saw, as he said, wonderful things. Clearing more than 5,000 objects took ten years. Lord Carnarvon died of an infected mosquito bite a few months after the opening, and newspapers made this into the story of a curse.',
        'The mummy still rests in the tomb. The Getty Conservation Institute and Egyptian experts finished a long project to protect the paintings in 2019. The treasures are now in the Grand Egyptian Museum.'
      ],
      religious: null,
      highlights: ['Painted burial chamber', 'Mummy of Tutankhamun', 'Stone sarcophagus'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 700, on top of the Valley of the Kings ticket; EGP 350 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'In the Valley of the Kings, tomb KV62', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '20–30 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['If you have little time, the painted tombs on the normal ticket are larger and richer.', 'Carter\'s own house nearby has a replica of the tomb.']
    },
    {
      id: 'hatshepsut-temple', name: 'Temple of Hatshepsut', nativeName: 'معبد حتشبسوت',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true, featured: true,
      coords: [25.7379, 32.6066], wiki: 'https://en.wikipedia.org/wiki/Mortuary_Temple_of_Hatshepsut',
      tagline: 'Three clean terraces against a wall of rock.',
      overview: ['Long ramps lead up to columned terraces below cliffs 300 metres high. It looks almost modern. On the walls, a royal trading trip brings back incense trees, animals and the famous heavy queen of Punt.'],
      history: [
        'Hatshepsut was the wife of King Thutmose II. When he died, the heir, Thutmose III, was a small child, and she first ruled for him. Then she took the full titles of a king and ruled Egypt from about 1479 to 1458 BC. Her statues often show her with the false beard of a pharaoh.',
        'Her official Senenmut is thought to have directed the work on this temple. It was made for her own eternal life and for the god Amun. The reliefs show a trading journey to the land of Punt, probably near the Horn of Africa. Ships came home with gold, incense and living myrrh trees, which were planted here.',
        'Many years after her death Thutmose III had many of her images and names cut away, and later lists of kings left her out. A Christian monastery later stood in the ruins. Its Arabic name, Deir el-Bahari, means the northern monastery.',
        'Scholars only understood who she was in the 19th century. A Polish and Egyptian team has restored the temple since 1961. In November 1997 terrorists killed 62 people here; security has been strict ever since.'
      ],
      religious: null,
      highlights: ['Punt reliefs', 'Chapel of Hathor', 'Statues of Hatshepsut as Osiris', 'View over the valley'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 440 for adults, EGP 220 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Deir el-Bahari on the west bank', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['There is no shade, and the cliffs throw back the heat.']
    },
    {
      id: 'valley-of-the-queens', name: 'Valley of the Queens', nativeName: 'وادي الملكات',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7281, 32.5927], wiki: 'https://en.wikipedia.org/wiki/Valley_of_the_Queens',
      tagline: 'Painted tombs of queens and princes.',
      overview: [
        'Queens, princes and princesses of the 19th and 20th dynasties were buried in this quiet valley. The tombs of Prince Amun-her-khepeshef and Queen Titi have fine colours.',
        'The most beautiful of all, the tomb of Nefertari, is closed, and no reopening date has been announced.'
      ],
      history: [
        'The ancient Egyptians called this valley Ta-Set-Neferu, often translated as the place of beauty. Royal children and high officials were buried here first, from about 1500 BC. From the time of Ramses I the wives of kings had their tombs here too. More than 90 tombs were cut in all.',
        'Nefertari was the favourite wife of Ramses II. She died about 1255 BC, and he gave her the finest tomb in the valley. The rock here is poor, so the walls were covered with plaster and painted in bright colours. They show the queen in a white dress, playing a board game and meeting the gods.',
        'Robbers emptied the tombs long ago, and later monks lived in some of them. The Italian Ernesto Schiaparelli found Nefertari\'s, number 66, in 1904. Only small things were left, such as a pair of sandals, now in Turin.',
        'Salt in the walls was pushing the paint off. Experts from the Getty Conservation Institute and Egypt saved it between 1986 and 1992. The tomb was closed again in March 2024 because moisture was damaging the paintings. In autumn 2026 it was still being studied.'
      ],
      religious: null,
      highlights: ['Tomb of Amun-her-khepeshef', 'Tomb of Khaemwaset', 'Tomb of Queen Titi'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'South-west corner of the west bank sites', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Be careful with tours that promise Nefertari\'s tomb; check that it has reopened.']
    },
    {
      id: 'medinet-habu', name: 'Medinet Habu', nativeName: 'مدينة هابو',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true, featured: true,
      coords: [25.7197, 32.6008], wiki: 'https://en.wikipedia.org/wiki/Medinet_Habu',
      tagline: 'The best-kept colours on the west bank.',
      overview: ['The huge temple of Ramses III is as grand as Karnak but far quieter. Carvings are cut so deep that birds nest in them, and ceilings still hold strong blues and reds. The entrance looks like a Syrian fortress.'],
      history: [
        'Ramses III built this temple in the 12th century BC for his eternal life. He is often called the last great warrior pharaoh. In his time many lands around the eastern Mediterranean fell into ruin, and groups known as the Sea Peoples moved south by land and ship.',
        'The walls show how the king stopped them about 1175 BC, with a sea battle full of sinking boats. They are one of the main sources about these invaders. Other scenes show soldiers counting the hands of dead enemies.',
        'The end of his rule was difficult. Records speak of the first known workers\' strike in history, when the builders of the royal tombs stopped work because their grain had not come. There was also a plot in the palace to kill the king. A scan of his mummy showed in 2012 that his throat had been cut.',
        'The high walls later protected the officials of western Thebes. Then a Christian town called Djeme grew inside them, with houses and churches in the courts, and people lived there until the 9th century. Because it was covered for so long, much of the paint has survived.'
      ],
      religious: null,
      highlights: ['Sea Peoples battle scenes', 'Painted columns and ceilings', 'Fortress gate'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students; EGP 300 announced from 1 April 2027', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'West bank, about 1 km from the ticket office', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'Late afternoon, when the stone turns gold', duration: '1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['If you see only one temple on the west bank besides Hatshepsut\'s, choose this one.']
    },
    {
      id: 'ramesseum', name: 'Ramesseum', nativeName: 'الرامسيوم',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7281, 32.6105], wiki: 'https://en.wikipedia.org/wiki/Ramesseum',
      tagline: 'A fallen giant that inspired a famous poem.',
      overview: ['The memorial temple of Ramses II is a romantic ruin among fields. In the court lies the broken top of a statue that once weighed about 1,000 tonnes, beside columns shaped like papyrus flowers.'],
      history: [
        'Ramses II ruled for 66 years in the 13th century BC and built more than any other pharaoh. This temple was made to keep his name alive for ever, and priests brought offerings for him here every day. The walls tell of his battle against the Hittites at Kadesh, which he called a great victory, though it was closer to a draw.',
        'The temple was also a large business. Its mud-brick storerooms, some with their arches still standing after 3,200 years, could feed thousands. There were kitchens, offices and a school for scribes.',
        'It was built close to the flooded fields, and the ground was weak. An earthquake probably brought down much of it, and later people carried stones away. The giant statue in the first court weighed about 1,000 tonnes and now lies in pieces.',
        'In 1816 Giovanni Belzoni moved another great head from here to the river, and it went to the British Museum. Reports of it moved the poet Shelley to write Ozymandias in 1817, a poem about a mighty king whose works have turned to dust. Jean-François Champollion, who first read the hieroglyphs, later gave the temple its modern name.'
      ],
      religious: null,
      highlights: ['Fallen colossus', 'Battle of Kadesh scenes', 'Astronomical ceiling', 'Mud-brick vaults'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'West bank, between the Colossi and Hatshepsut\'s temple', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'Early morning or late afternoon', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It is rarely crowded, even in high season.']
    },
    {
      id: 'colossi-of-memnon', name: 'Colossi of Memnon', nativeName: 'تمثالا ممنون',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7206, 32.6104], wiki: 'https://en.wikipedia.org/wiki/Colossi_of_Memnon',
      tagline: 'Two tired giants beside the road.',
      overview: ['Two seated statues, about 18 metres high, have looked towards the Nile for 3,400 years. They guarded a temple that was once the largest in Thebes and has almost vanished.'],
      history: [
        'They show King Amenhotep III and were set up about 1350 BC. Each was cut from one block of stone and is about 18 metres high. The stone probably came from quarries near Cairo, some 675 kilometres away. Behind them stood the largest royal temple ever built on this side of the river.',
        'The temple stood on low land that the Nile flooded, and an earthquake about 1200 BC threw much of it down. Later kings used the stones for their own buildings. Only the two giants at the gate stayed in place.',
        'After another earthquake in 27 BC the northern statue began to make a sound at dawn, perhaps when the damp stone warmed up. The Greeks said it was Memnon, a hero of the Trojan War, greeting his mother, the dawn. Tourists came to hear it, among them the emperor Hadrian in 130, and scratched poems and names on the legs. Repairs about 199 silenced it.',
        'A team led by Hourig Sourouzian has been digging out and raising more statues since 1998. In December 2025 two more colossal statues of the king, made of alabaster, were shown standing again at the third gate of the lost temple.'
      ],
      religious: null,
      highlights: ['Seated statues of Amenhotep III', 'Ancient visitors\' writing', 'Hot-air balloons overhead at sunrise'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'West bank, on the main road to the temples', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'Sunrise', duration: '15–20 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Every west bank tour stops here, so it needs no special trip.']
    },
    {
      id: 'deir-el-medina', name: 'Deir el-Medina', nativeName: 'دير المدينة',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7286, 32.6014], wiki: 'https://en.wikipedia.org/wiki/Deir_el-Medina',
      tagline: 'The village of the men who made the royal tombs.',
      overview: ['You can walk between the low walls of a real ancient village, where the builders and painters of the Valley of the Kings lived with their families. Their own small tombs are some of the brightest in Egypt.'],
      history: [
        'This village was lived in for about 400 years, from around 1500 BC. It was home to the men who cut and painted the tombs in the Valley of the Kings, and to their families. They honoured King Amenhotep I and his mother as founders of the village.',
        'The work week had ten days. The men slept in huts above the valley and came home to rest at the end. The state paid them in grain, fish, vegetables and beer. Water had to be carried up, because there was no well.',
        'Many of them could write. Thousands of notes on pottery and stone chips tell us about wages, quarrels, love songs and sick days. One man stayed at home because of a scorpion sting, another because he was brewing beer. No other place tells us so much about ordinary life in ancient Egypt.',
        'The villagers built fine tombs for themselves in their free time. That of Sennedjem was found untouched in 1886. Ptolemaic kings later built a small temple at the end of the village, and Christian monks used it. The French archaeologist Bernard Bruyère dug out the whole place between 1922 and 1951.'
      ],
      religious: null,
      highlights: ['Tomb of Sennedjem', 'Tomb of Inherkhau', 'Village streets', 'Ptolemaic temple of Hathor'],
      hours: { summary: 'Daily 6:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220; the tomb of Pashedu is EGP 120 more', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'West bank, between the Valley of the Queens and the Ramesseum', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The stairs are steep and the rooms tiny; few people fit at a time.']
    },
    {
      id: 'tombs-of-the-nobles-luxor', name: 'Tombs of the Nobles', nativeName: 'مقابر النبلاء بالأقصر',
      region: 'luxor', city: 'Luxor', categories: ['ancient'], unesco: true,
      coords: [25.7313, 32.6073], wiki: 'https://en.wikipedia.org/wiki/Tombs_of_the_Nobles_(Luxor)',
      tagline: 'Harvests, parties and hunting trips on the walls.',
      overview: ['Officials, scribes and priests filled their tombs with scenes from their own lives: grapes being picked, musicians at a banquet, tribute from Africa and Crete. They feel far more personal than the royal tombs.'],
      history: [
        'While kings were buried in a hidden valley, their officials wanted to be seen. Hundreds of private tombs were cut in the hill of Qurna, mostly between 1550 and 1070 BC. Each had an open chapel where the family could come, eat and remember the dead.',
        'The owners were ministers, mayors, priests and managers of the royal fields. Rekhmire, minister under Thutmose III, shows foreign peoples bringing gifts from Crete, Syria and Nubia. Ramose served both Amenhotep III and Akhenaten, and in his tomb you can see the art change from the old style to the new.',
        'For at least two centuries families lived above and even inside the tombs, in brightly painted mud houses. Some of them sold antiquities. In the 1940s the state asked the architect Hassan Fathy to build New Gourna for them, but most people did not want to leave.',
        'The village was finally moved in the years after 2006 to protect the tombs, and the colourful houses were pulled down. Archaeologists still find new tombs on the hill almost every year.'
      ],
      religious: null,
      highlights: ['Tomb of Nakht', 'Tomb of Menna', 'Tomb of Ramose', 'Tomb of Sennefer with painted grapes'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'Sold in groups, about EGP 120–200 each; half price for students', how: ['Buy tickets at the main west bank ticket office before you go to the tombs.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Sheikh Abd el-Qurna hill, west bank', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'At opening time; October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Nakht and Menna make the best first choice.']
    },
    {
      id: 'howard-carter-house', name: 'Howard Carter House', nativeName: 'منزل هوارد كارتر',
      region: 'luxor', city: 'Luxor', categories: ['museums', 'heritage'],
      coords: [25.7389, 32.6282], wiki: 'https://en.wikipedia.org/wiki/Carter_House,_Luxor',
      tagline: 'The home of the man who found Tutankhamun.',
      overview: ['A simple domed house on a bare hill keeps Carter\'s desk, darkroom, kitchen and hat stand as if he had just gone out. In the garden is an exact copy of Tutankhamun\'s burial chamber.'],
      history: [
        'Howard Carter was born in London in 1874 and first came to Egypt at 17 to copy tomb paintings. He had no university degree, but he had a fine hand and endless patience. He became an inspector of antiquities and later worked for the rich collector Lord Carnarvon.',
        'The mud-brick house was built about 1910, with money from Carnarvon, on a hill near the road to the Valley of the Kings. Its dome and thick walls keep it cool. Carter lived here through the long years of search and the discovery of Tutankhamun\'s tomb in November 1922.',
        'The finds made him famous, and the house was full of letters, drawings and visitors. Clearing the tomb took until 1932. Carter died in London in 1939. After that, inspectors of the antiquities service used the house as a rest house.',
        'It became a museum in 2009. The American Research Center in Egypt restored it, and it reopened on 4 November 2022, exactly 100 years after the first step was found. The replica of the tomb beside it opened in 2014.'
      ],
      religious: null,
      highlights: ['Carter\'s study and darkroom', 'Replica of the tomb of Tutankhamun'],
      hours: { summary: 'Daily 6:00 – 16:00, until 17:00 in summer', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'At the turning to the Valley of the Kings, west bank', transport: 'Cross by ferry or the bridge, then take a taxi or bicycle on the west bank' },
      bestTime: 'After the Valley of the Kings', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['In the copy you can take your time and study the paintings closely.']
    },
    {
      id: 'luxor-hot-air-balloon', name: 'Luxor Hot-Air Balloons', nativeName: 'رحلات المنطاد في الأقصر',
      region: 'luxor', city: 'Luxor', categories: ['entertainment', 'nature'],
      coords: [25.7318, 32.6201],
      tagline: 'Sunrise over the Nile, the fields and the tombs.',
      overview: ['Before dawn, dozens of balloons rise from the fields of the west bank. For about 45 minutes you drift over temples, villages and sugar cane while the sun comes up behind the Nile.'],
      history: [
        'Balloon flights have been offered here since the late 1980s. The place suits them well. Mornings are mostly calm and clear, and the wind often carries the balloons gently over the fields and temples of the west bank.',
        'From the air you understand how the ancient city was planned. The east bank, where the sun rises, was for the living and for the great temples. The west bank, where it sets, was for the dead. The line between green field and desert is as sharp today as it was 3,500 years ago.',
        'There have been serious accidents, the worst in February 2013, when 19 people died. Flights were stopped for a time, and rules were tightened afterwards. The UK government advises travellers to ask their tour company about safety before booking.'
      ],
      religious: null,
      highlights: ['Sunrise over the Nile', 'Temples from above'],
      hours: { summary: 'Daily around sunrise, when the wind allows', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'Set by each operator; compare several', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Take-off fields on the west bank; operators collect you from your hotel', transport: 'Transfer by the operator, often with a boat across the Nile' },
      bestTime: 'October – April', duration: '3 hours with transfers',
      dress: 'Layers for the cold early morning and flat shoes.',
      tips: ['Check that your travel insurance covers ballooning.', 'Choose the operator by its safety record, not its price.', 'Flights are often cancelled for wind, so book early in your stay.']
    },
    {
      id: 'dendera-temple', name: 'Dendera Temple', nativeName: 'معبد دندرة',
      region: 'luxor', city: 'Qena', categories: ['ancient'], featured: true,
      coords: [26.142, 32.6703], wiki: 'https://en.wikipedia.org/wiki/Dendera_Temple_complex',
      tagline: 'The blue ceiling of Hathor.',
      overview: ['Cleaned of centuries of soot, the ceiling of this temple shines in blue, white and gold with stars, gods and signs of the zodiac. Narrow stairs lead to the roof, and crypts with strange carvings hide below.'],
      history: [
        'This was a holy place of Hathor, goddess of love, music and joy, from very early times. Kings had built here since at least the days of the pyramids. The present temple was made from the last Ptolemies to the early Roman emperors, in the 1st centuries BC and AD.',
        'A large carving at the back shows Cleopatra VII with her son Caesarion, whose father was Julius Caesar. It is one of the few pictures of her made in her own time and country, though it is drawn in the old Egyptian way and not as a portrait.',
        'At New Year priests carried the statue of Hathor up the stairs to the roof, so that the first sunlight could touch her. Each summer she travelled by boat to visit her husband Horus at Edfu, about 160 kilometres up the river. Christians later damaged many faces and built a church beside the temple.',
        'The famous round zodiac was cut out and taken to Paris in 1821; a copy is in its place. Since 2005 Egyptian teams have cleaned the black soot from the ceilings, and the bright blue has come back. In April 2026 the Islamic world\'s heritage body ICESCO added Dendera to its list.'
      ],
      religious: null,
      highlights: ['Painted astronomical ceiling', 'Roof chapels', 'Crypts', 'Cleopatra relief'],
      hours: { summary: 'Daily 7:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 300 for adults, EGP 150 for students; roof and crypts EGP 100 each', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Near Qena, about 75 km north of Luxor', transport: 'Taxi, tour or day boat from Luxor; the drive takes about 1.5 hours' },
      bestTime: 'At opening time; October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Buy the roof ticket together with the entry ticket.', 'Many people combine Dendera with Abydos in one long day.']
    },
    {
      id: 'abydos-temple', name: 'Temple of Seti I, Abydos', nativeName: 'معبد سيتي الأول بأبيدوس',
      region: 'luxor', city: 'Abydos', categories: ['ancient'], featured: true,
      coords: [26.1848, 31.919], wiki: 'https://en.wikipedia.org/wiki/Abydos,_Egypt',
      tagline: 'The finest carving of the New Kingdom.',
      overview: ['The raised reliefs in the seven chapels of this temple are so fine that faces seem alive, and much of their colour is left. On one wall is the famous list of 76 earlier kings.'],
      history: [
        'Abydos was the holy city of Osiris, god of the dead, and every Egyptian hoped to come here once. The first kings were buried in the desert behind, around 3000 BC. Later people believed that one of those old tombs was the grave of Osiris himself, and they left huge heaps of offering pots there.',
        'Each year a great festival acted out the death and return to life of the god. Families who could not be buried here set up small stones along the road, so that they could take part for ever.',
        'Seti I built this temple about 1280 BC, when Egypt was recovering from the time of Akhenaten. He wanted to show respect for the old gods, and his artists made some of the finest reliefs in Egypt. His son Ramses II finished it. A wall with the names of 76 kings, from Menes to Seti, has helped scholars to put Egypt\'s history in order.',
        'Behind it is the Osireion, a strange hall of huge blocks standing in water. Seti made it as a copy of the god\'s tomb. Auguste Mariette cleared the temple of sand around 1860. The Englishwoman Dorothy Eady, known as Omm Sety, who believed that she had lived here in an earlier life, worked at the temple for many years until her death in 1981.'
      ],
      religious: null,
      highlights: ['Abydos King List', 'Chapels of the gods', 'Osireion'],
      hours: { summary: 'Daily 7:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 260 for adults, EGP 130 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'Near El-Balyana in Sohag governorate, about 160 km north of Luxor', transport: 'Taxi or tour from Luxor, about 2.5–3 hours each way' },
      bestTime: 'At opening time; October – April', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Start early from Luxor and see Dendera on the way back.']
    },
    {
      id: 'esna-temple', name: 'Temple of Khnum, Esna', nativeName: 'معبد خنوم بإسنا',
      region: 'luxor', city: 'Esna', categories: ['ancient'],
      coords: [25.2935, 32.5562], wiki: 'https://en.wikipedia.org/wiki/Temple_of_Esna',
      tagline: 'A hall that got its colours back.',
      overview: ['You look down into this temple from the streets of a market town, because only its front hall has been dug out. Cleaning has brought back bright ceilings with stars, birds and zodiac signs on 24 columns.'],
      history: [
        'The temple was dedicated to Khnum, the ram-headed god who made people on a potter\'s wheel. Kings had built here since the 15th century BC, and the Ptolemies put up a new temple. Only its front hall remains, and that is Roman, built and decorated mostly from the 1st to 3rd centuries AD.',
        'Roman emperors are shown on the walls in the dress of pharaohs. The name of Decius, who ruled around 250, is among the last royal names ever written in hieroglyphs in a temple. The columns carry hymns and a calendar of the feasts of the town.',
        'The town grew over the ruins until the hall was buried up to the tops of its columns. In the 19th century it was used to store cotton. It now stands in a pit about 9 metres below the street. Nearby, the old caravan inn Wakalat al-Geddawi, built for traders who came down from Sudan, has been restored.',
        'An Egyptian and German team has cleaned the hall since 2018. Under almost 2,000 years of soot and bird dirt the old colours were still there. In 2023 the team showed a ceiling with all twelve signs of the zodiac.'
      ],
      religious: null,
      highlights: ['Painted zodiac ceiling', '24 columns, each with a different top', 'Old market and caravan inn'],
      hours: { summary: 'Daily 7:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Luxor International Airport (LXR)', road: 'About 55 km south of Luxor, on the west bank', transport: 'Taxi or Nile cruise; about 1 hour from Luxor' },
      bestTime: 'At opening time; October – April', duration: '45 minutes – 1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['It fits well between Luxor and Edfu.']
    },
    {
      id: 'abu-simbel', name: 'Abu Simbel Temples', nativeName: 'معبدا أبو سمبل',
      region: 'aswan', city: 'Abu Simbel', categories: ['ancient'], unesco: true, featured: true,
      coords: [22.3369, 31.6256], wiki: 'https://en.wikipedia.org/wiki/Abu_Simbel',
      tagline: 'Four giant kings at the edge of Nubia.',
      overview: ['Four statues of Ramses II, each about 20 metres high, sit in front of a temple cut into a cliff beside Lake Nasser. Deep inside, the king sits next to three gods. A smaller temple next door honours his wife Nefertari, shown as tall as her husband.'],
      history: [
        'Ramses II had the two temples cut into the rock around 1264 BC, in the land of Nubia, which Egypt ruled for its gold. Four seated figures of the king, about 20 metres high, looked down on every boat that came from the south. The smaller temple is for his wife Nefertari and the goddess Hathor. Her statues are as tall as his, which was very rare.',
        'An earthquake broke one of the giants in the king\'s own lifetime. Later the sand of the desert covered the temples. The Swiss traveller Johann Ludwig Burckhardt saw the top of the figures in 1813, and Giovanni Belzoni opened the door in 1817.',
        'When the High Dam was built, the temples would have disappeared under the lake. Between 1964 and 1968 an international team led by UNESCO cut them into more than 1,000 blocks and rebuilt them about 65 metres higher, inside artificial hills. The campaign for Nubia led to the idea of the World Heritage List.',
        'Twice a year, around 22 February and 22 October, the rising sun shines all the way in and lights three of the four seated figures. The fourth, Ptah, a god linked with darkness, stays in the shade.'
      ],
      religious: null,
      highlights: ['Four colossi of Ramses II', 'Inner sanctuary', 'Temple of Nefertari', 'Sun festival on 22 February and 22 October'],
      hours: { summary: 'Daily 6:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 822 for adults, EGP 445.50 for students; EGP 1,272 on 22 February and 22 October', how: ['A higher local fee for foreign visitors was approved in late 2026, so the total may rise by about EGP 70.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Abu Simbel Airport (ABS) or Aswan International Airport (ASW)', road: 'About 280 km south-west of Aswan by desert road', transport: 'Tour buses and cars from Aswan take 3–3.5 hours each way; short flights are also sold' },
      bestTime: 'Early morning; October – April', duration: '2 hours on site, a full day from Aswan',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Staying one night lets you see the temples without the day crowds.', 'Carry your passport for the checkpoints.']
    },
    {
      id: 'philae-temple', name: 'Philae Temple', nativeName: 'معبد فيلة',
      region: 'aswan', city: 'Aswan', categories: ['ancient'], unesco: true, featured: true,
      coords: [24.0251, 32.8844], wiki: 'https://en.wikipedia.org/wiki/Philae',
      tagline: 'The island of Isis, reached by boat.',
      overview: ['A motorboat takes you to a small island where the temple of the goddess Isis rises straight from the water. Palm trees, granite boulders and the blue lake make it one of the loveliest sights in Egypt.'],
      history: [
        'Philae was the holy island of Isis. Close by, on the island of Biga, people believed that her husband Osiris was buried. Most of the temple was built by the Ptolemies from the 3rd century BC, and Roman emperors added more. The unfinished kiosk by the water bears the name of Trajan.',
        'Nubians from the south loved the goddess too, and they were allowed to carry her statue home for a time each year. For this reason worship went on here until about 550, long after the rest of Egypt had become Christian. The last dated hieroglyphs were carved here in 394. Then the emperor Justinian closed the temple, and the hall became a church.',
        'Nineteenth-century travellers called it the pearl of Egypt, because its colours were so fresh. After the first Aswan dam of 1902 the temple stood in water for much of the year, and the paint was washed away. People rowed between the columns.',
        'In the 1970s a dam of steel was built round the island and the water pumped out. The temple was taken apart in some 40,000 pieces and rebuilt on the higher island of Agilkia, which was shaped to look like Philae. It reopened in 1980.'
      ],
      religious: null,
      highlights: ['Temple of Isis', 'Kiosk of Trajan', 'Boat trip', 'Evening sound and light show'],
      hours: { summary: 'Daily 7:00 – 15:00 or 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 550 for adults, EGP 275 for students; the boat is paid separately', how: ['Agree the boat price for the whole group, with waiting time, before you get in.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'Shellal boat landing, about 8 km south of Aswan', transport: 'Taxi to the landing, then a motorboat' },
      bestTime: 'Early morning or the last hour', duration: '2 hours with the boat',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Pay the boatman only at the end of the return trip.']
    },
    {
      id: 'kom-ombo-temple', name: 'Temple of Kom Ombo', nativeName: 'معبد كوم أمبو',
      region: 'aswan', city: 'Kom Ombo', categories: ['ancient'], featured: true,
      coords: [24.4521, 32.9284], wiki: 'https://en.wikipedia.org/wiki/Temple_of_Kom_Ombo',
      tagline: 'One temple, two gods and many crocodiles.',
      overview: ['This temple on a bend of the Nile is split down the middle: one half for the crocodile god Sobek, the other for the falcon Horus the Elder. Next to it a small museum shows mummified crocodiles.'],
      history: [
        'The temple was built under the Ptolemies from the 2nd century BC, in a place where an older temple had stood. It is double in everything. The southern half is for Sobek, the crocodile god, and the northern half for Horus the Elder, the falcon. There are two doors, two halls and two shrines side by side.',
        'The bend of the river here was full of crocodiles. By worshipping Sobek people hoped to be safe from them and to have rich floods. Sacred crocodiles were mummified with care, and some of them are shown in the museum next door, which opened in 2012.',
        'The Romans added courts and carvings. A famous scene on the back wall seems to show surgical tools such as knives, hooks and scales. In one corner is a deep well, which also worked as a Nilometer to measure the river.',
        'The Nile carried away the front gate, an earthquake shook the halls, and builders took stone. Christians used part of it as a church. The French engineer Jacques de Morgan cleared and repaired the temple in 1893.'
      ],
      religious: null,
      highlights: ['Double entrance and sanctuary', 'Crocodile Museum', 'Carving of medical tools', 'Old well used to measure the Nile'],
      hours: { summary: 'Daily from 7:00 until about 20:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 450 for adults, EGP 225 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'About 45 km north of Aswan', transport: 'Nile cruise, taxi or train from Aswan' },
      bestTime: 'Around sunset', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Cruise ships arrive together in the evening; a late afternoon visit by road is calmer.']
    },
    {
      id: 'edfu-temple', name: 'Temple of Horus, Edfu', nativeName: 'معبد حورس بإدفو',
      region: 'aswan', city: 'Edfu', categories: ['ancient'], featured: true,
      coords: [24.9779, 32.8734], wiki: 'https://en.wikipedia.org/wiki/Temple_of_Edfu',
      tagline: 'The most complete ancient temple in Egypt.',
      overview: ['Walls 36 metres high, dark halls, side rooms and even the stone shrine of the god are all here, so you can see how an Egyptian temple really worked. Two granite falcons guard the doors.'],
      history: [
        'Ptolemy III laid the first stone in 237 BC, and the last work was finished in 57 BC under Ptolemy XII, the father of Cleopatra. The Ptolemies were Greeks. By building in the old Egyptian way they won the support of the priests and the people.',
        'The walls are almost a library. They name the building dates, recipes for perfume and the daily service for the god. They also tell how the falcon god Horus defeated Seth, who had killed his father and turned himself into a hippopotamus. This battle was played every year as a kind of drama.',
        'Each summer the statue of Hathor came by boat from Dendera to spend about two weeks with her husband Horus here. It was a holiday for the whole country.',
        'After the temples were closed in 391, sand and rubbish filled the halls, and village houses stood on the roof. The black ceilings may come from fires lit in those times. Auguste Mariette began to clear it in 1860. Because it had been buried for so long, it is the best preserved large temple in Egypt.'
      ],
      religious: null,
      highlights: ['Huge entrance towers', 'Granite statue of Horus', 'Inner shrine', 'Story of Horus and Seth'],
      hours: { summary: 'Daily 7:00 – 16:00, from 6:00 on some days', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 550 for adults, EGP 275 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'West bank, about 110 km north of Aswan and the same from Luxor', transport: 'Nile cruise, or taxi from Aswan or Luxor; about 2 hours' },
      bestTime: 'At opening time; October – April', duration: '1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Cruise visitors are often taken by horse carriage. You can ask for a taxi or tuk-tuk if the horses look unwell.']
    },
    {
      id: 'aswan-high-dam', name: 'Aswan High Dam', nativeName: 'السد العالي',
      region: 'aswan', city: 'Aswan', categories: ['modern'],
      coords: [23.9706, 32.878], wiki: 'https://en.wikipedia.org/wiki/Aswan_Dam',
      tagline: 'The wall that tamed the Nile.',
      overview: ['A road runs along the top of this huge dam, with Lake Nasser on one side and the river on the other. It is more about the scale and the story than the view, and a tall lotus-shaped tower marks the friendship with the Soviet Union.'],
      history: [
        'Egypt has always lived from the yearly flood of the Nile, but the flood was sometimes too high and sometimes too low. The British finished a first dam at Aswan in 1902 and raised it twice. After the revolution of 1952 Gamal Abdel Nasser wanted a much larger one that could store water for years.',
        'The United States and Britain first offered money but withdrew it in July 1956. A week later Nasser nationalised the Suez Canal to pay for the dam, and this led to the Suez war. The Soviet Union then gave loans and engineers. Work began in January 1960 and was finished in July 1970.',
        'The dam ended the flood and brought electricity to villages all over Egypt. It also stored enough water to help the country through the dry years of the 1980s. But the rich mud no longer reaches the fields, so farmers need more fertiliser, and the coast of the Delta is being washed away.',
        'Lake Nasser, about 500 kilometres long, drowned Lower Nubia. Well over 100,000 Nubians in Egypt and Sudan had to leave their homes. More than 20 temples and monuments were moved before the water came.'
      ],
      religious: null,
      highlights: ['View over Lake Nasser', 'Soviet–Egyptian friendship monument', 'Power station from above'],
      hours: { summary: 'Daily about 8:00 – 16:00', note: 'Price and hours are not confirmed by an official source.' },
      tickets: { required: true, price: 'About EGP 200–250 for foreign visitors', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'About 13 km south of Aswan', transport: 'Taxi, often together with Philae' },
      bestTime: 'Morning', duration: '30 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Long lenses and video may not be allowed; ask the guards.']
    },
    {
      id: 'unfinished-obelisk', name: 'Unfinished Obelisk', nativeName: 'المسلة الناقصة',
      region: 'aswan', city: 'Aswan', categories: ['ancient'], unesco: true,
      coords: [24.0769, 32.8955], wiki: 'https://en.wikipedia.org/wiki/Unfinished_obelisk',
      tagline: 'The biggest obelisk never made.',
      overview: ['In an old granite quarry lies an obelisk about 42 metres long, still joined to the rock. You can see the tool marks of the workers and understand how they cut hard stone with balls of even harder rock.'],
      history: [
        'The granite of Aswan was used for statues, coffins and obelisks all over Egypt, and later in Rome. This block was probably ordered by Hatshepsut in the 15th century BC. It is about 42 metres long. Finished, it would have weighed nearly 1,200 tonnes, more than any other obelisk.',
        'The workers had no iron tools. They pounded the granite with balls of dolerite, a harder stone, and crushed it to powder little by little. Lines of red paint still show how far each man had to go in a day. Then cracks appeared. They tried to cut a smaller obelisk from the block, and in the end they walked away.',
        'Their bad luck is our good luck, because the quarry shows step by step how obelisks were made. The English engineer Reginald Engelbach cleared it in 1922 and tried the old method himself. Later digs found drawings of ostriches and dolphins left by the workers and traces of a canal that may have led to the Nile.'
      ],
      religious: null,
      highlights: ['Obelisk still in the rock', 'Ancient tool marks', 'Path around the quarry'],
      hours: { summary: 'Daily 7:00 – 15:00 or 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 220 for adults, EGP 110 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'South side of Aswan', transport: 'Taxi or a 25-minute walk from the centre' },
      bestTime: 'Early morning', duration: '30–45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['There is no shade; go first thing in the morning.']
    },
    {
      id: 'nubian-museum', name: 'Nubian Museum', nativeName: 'متحف النوبة',
      region: 'aswan', city: 'Aswan', categories: ['museums', 'heritage'],
      coords: [24.0794, 32.888], wiki: 'https://en.wikipedia.org/wiki/Nubian_Museum',
      tagline: 'The story of a land under the lake.',
      overview: ['The best museum in Aswan follows Nubia from prehistory to the villages of the last century, with statues, jewellery and full-size scenes of daily life. The garden has rock art, a cave and a small stream.'],
      history: [
        'Nubia is the land along the Nile south of Aswan. It had its own great kingdoms, and in the 8th century BC its kings ruled all of Egypt as the 25th dynasty. In the 1960s the High Dam put most of Lower Nubia under water.',
        'From 1960 UNESCO led the largest rescue of monuments the world had seen. Teams from dozens of countries dug and moved temples before the lake filled. Thousands of objects from those digs needed a home, and the Nubian people wanted a place that told their story.',
        'The Egyptian architect Mahmoud el-Hakim, who also designed the Luxor Museum, drew a building of local stone that seems to grow out of the hill. It opened in November 1997 and won an Aga Khan Award for Architecture in 2001.',
        'Inside, the story runs from rock drawings through the Kushite kings and Christian Nubia to the villages that were lost. Scenes of daily life show a wedding, a school and the mud houses many older visitors still remember.'
      ],
      religious: null,
      highlights: ['Statue of Ramses II', 'Silver horse armour from Ballana', 'Scenes of Nubian village life', 'Garden'],
      hours: { summary: 'Daily 9:00 – 16:00; evening hours in some seasons', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 400 for adults, EGP 200 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'South end of the Corniche, near the Old Cataract Hotel', transport: 'Taxi, or a 20-minute walk from the centre' },
      bestTime: 'Midday, when it is too hot outside', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Visit before Abu Simbel and Philae; it explains how they were moved.']
    },
    {
      id: 'elephantine-island', name: 'Elephantine Island', nativeName: 'جزيرة الفنتين',
      region: 'aswan', city: 'Aswan', categories: ['ancient', 'heritage'], unesco: true,
      coords: [24.085, 32.8864], wiki: 'https://en.wikipedia.org/wiki/Elephantine',
      tagline: 'Nubian lanes and the oldest town of Aswan.',
      overview: ['Right across from the city, this island has two quiet Nubian villages with painted houses and gardens. At its southern end are the ruins of a town that was lived in for thousands of years, with temples and two Nile measuring stairs.'],
      history: [
        'This was the southern frontier of ancient Egypt, called Abu, a word that means both elephant and ivory. Goods from Africa passed through its market. People have lived here for more than 5,000 years.',
        'The Egyptians thought that the flood of the Nile began in caves near the island. Its lord was Khnum, the ram-headed god of the cataract, and the goddess Satet stood beside him. The stairs of the Nilometer were used to read the height of the river, and the yearly tax depended on it.',
        'In the 5th century BC, when Persia ruled Egypt, a community of Jewish soldiers lived here with their families and had their own temple. Their letters and contracts on papyrus have survived. They tell of marriages, houses and a quarrel in which the temple was destroyed in 410 BC.',
        'Muhammad Ali\'s builders broke up temples here in 1822 for their stone. German and Swiss archaeologists have worked on the island since 1969 and have rebuilt some of the shrines. Two Nubian villages lie between the ruins and the gardens.'
      ],
      religious: null,
      highlights: ['Ruins of ancient Abu', 'Nilometer', 'Nubian villages of Siou and Koti'],
      hours: { summary: 'Villages always open; ruins daily 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free to walk; EGP 200 for the ruins and museum', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'In the Nile opposite central Aswan', transport: 'Local ferry from the Corniche' },
      bestTime: 'Morning or late afternoon', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The public ferry is cheap; ignore offers of a private boat unless you want one.', 'Ask before you photograph people or homes.']
    },
    {
      id: 'aswan-botanical-garden', name: 'Aswan Botanical Garden', nativeName: 'الحديقة النباتية بأسوان',
      region: 'aswan', city: 'Aswan', categories: ['nature'],
      coords: [24.094, 32.886], wiki: 'https://en.wikipedia.org/wiki/El_Nabatat_Island',
      tagline: 'A whole island of palms and flowers.',
      overview: ['Paths lined with royal palms cross a small oval island full of trees from Africa, Asia and South America. Birds are everywhere, and feluccas pass on both sides.'],
      history: [
        'The island was once farmed by Nubian families. In the 1890s it was given to Horatio Kitchener, the British officer who commanded the Egyptian army in the war in Sudan. Many people still call it Kitchener\'s Island.',
        'Kitchener loved flowers and had plants sent from India, the Far East and other parts of Africa. He had paths laid out in straight lines and palms planted along them. He died at sea in 1916, when his ship hit a mine in the First World War.',
        'The garden later passed to the Egyptian government, which made it a research station. Scientists tested here which trees from hot countries would grow in Egypt, both for wood and for fruit. It is still used for plant research and is open to visitors every day.'
      ],
      religious: null,
      highlights: ['Avenue of royal palms', 'Tropical trees', 'Felucca ride around the island'],
      hours: { summary: 'Daily about 8:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'A small entry fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'In the Nile, west of Elephantine', transport: 'Felucca or motorboat from the Corniche' },
      bestTime: 'Late afternoon; October – April', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Combine it with a sunset sail; agree the price and time first.']
    },
    {
      id: 'tombs-of-nobles-aswan', name: 'Tombs of the Nobles, Aswan', nativeName: 'مقابر النبلاء بأسوان (قبة الهوا)',
      region: 'aswan', city: 'Aswan', categories: ['ancient'], unesco: true,
      coords: [24.1025, 32.8885], wiki: 'https://en.wikipedia.org/wiki/Qubbet_el-Hawa',
      tagline: 'Explorers\' tombs high above the Nile.',
      overview: ['Steep stone ramps climb the sandy hill on the west bank to the tombs of ancient governors and explorers. The view over the river and the islands is as good as the tombs, and the hill is lit at night.'],
      history: [
        'The governors of Aswan guarded Egypt\'s southern gate and led trade journeys into Africa. They were buried high in this cliff, facing their island across the water, mostly from about 2300 to 1800 BC. Long ramps were cut so that the coffins could be pulled up from the river.',
        'On the front of his tomb the official Harkhuf tells of four journeys to a land called Yam. He came back with 300 donkeys carrying incense, ebony, leopard skins and ivory. He also copied a letter from the child king Pepi II, who was excited about a dancing pygmy Harkhuf was bringing home and told him to guard him day and night.',
        'Sarenput II, a governor about 1900 BC, has one of the most beautiful tombs, with fresh colours and statues in niches along the corridor. Later monks built a monastery on the slope. The dome on the hilltop, Qubbet el-Hawa, belongs to the tomb of a Muslim holy man and gives the hill its name.',
        'The tombs became known to scholars after clearing began in 1885 and 1886. Spanish, German and Egyptian teams still find new burials here.'
      ],
      religious: null,
      highlights: ['Tomb of Harkhuf', 'Tomb of Sarenput II', 'Domed shrine on the hilltop'],
      hours: { summary: 'Daily 7:00 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'West bank, opposite the north end of the city', transport: 'Ferry from the Corniche, then a climb on foot' },
      bestTime: 'Early morning', duration: '1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The climb is steep and sandy.', 'You can walk on to the Monastery of Saint Simeon in about 40 minutes.']
    },
    {
      id: 'monastery-saint-simeon', name: 'Monastery of Saint Simeon', nativeName: 'دير الأنبا سمعان',
      region: 'aswan', city: 'Aswan', categories: ['religious', 'heritage'], unesco: true,
      coords: [24.0947, 32.876], wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Simeon',
      tagline: 'A fortress of monks in the sand.',
      overview: ['High walls of stone and mud brick rise from empty dunes. Inside you can trace the church, the bakery, the stables and the cells where hundreds of monks slept on stone benches.'],
      history: [
        'The monastery was founded around the 7th century and rebuilt in the 10th. Its real name is that of Anba Hadra, a bishop of Aswan in the 4th century. The story says that on the day after his wedding he met a funeral, thought about how short life is, and went into the desert to live as a monk. The name Simeon was given to the place much later.',
        'It was built like a fortress, with walls about 10 metres high and towers, because raiders came from the desert. On the lower level stood the church, with paintings that can still be seen in part. Above were the cells, the dining hall, ovens, and presses for wine and oil. Hundreds of monks and pilgrims could stay here.',
        'Muslims on their way to Mecca later rested here too, and some left writings on the walls. The monastery is said to have been damaged in 1173, when troops of Saladin fought Christian Nubians in the area. By the end of the 13th century, short of water and often attacked, it was empty. It is one of the largest old monasteries left in Egypt.'
      ],
      religious: null,
      highlights: ['Remains of painted walls', 'Monks\' cells', 'Desert view'],
      hours: { summary: 'Daily 7:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 100 for adults, EGP 50 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'West bank, in the desert opposite Elephantine', transport: 'Boat, then a 20–30 minute walk or a camel ride' },
      bestTime: 'Early morning or late afternoon', duration: '1.5 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Take water and agree the camel price for both ways.']
    },
    {
      id: 'kalabsha-temple', name: 'Kalabsha Temple', nativeName: 'معبد كلابشة',
      region: 'aswan', city: 'Aswan', categories: ['ancient'], unesco: true,
      coords: [23.9608, 32.8675], wiki: 'https://en.wikipedia.org/wiki/Temple_of_Kalabsha',
      tagline: 'A rescued temple with an island to itself.',
      overview: ['One of the largest temples of Nubia stands by the lake just south of the High Dam, and few people come. Around it are smaller rescued monuments, among them the elegant Kiosk of Qertassi and the rock temple of Beit el-Wali.'],
      history: [
        'The temple was built mainly under the Roman emperor Augustus, around 30 BC, for Mandulis, a sun god of the Nubians. By honouring a local god the Romans hoped to keep peace on their southern border. It was never quite finished, and some walls still have only outlines.',
        'In the 5th century the Nubian king Silko had an inscription in Greek cut here. He boasts that he defeated his enemies, the Blemmyes, and made them swear by their gods. Later the temple became a church.',
        'It first stood about 50 kilometres further south. When the High Dam was planned, German engineers took it apart in about 13,000 blocks between 1961 and 1963 and rebuilt it on this island. Inside the walls they found blocks of an older gate. Egypt gave that gate to Germany as thanks, and it is now in Berlin.',
        'Other rescued buildings stand near it. The small temple of Beit el-Wali was cut in the rock for Ramses II and shows his wars in Nubia and Syria. The graceful kiosk of Qertassi has columns with the face of Hathor.'
      ],
      religious: null,
      highlights: ['Temple of Mandulis', 'Kiosk of Qertassi', 'Beit el-Wali with scenes of Ramses II'],
      hours: { summary: 'Daily 7:00 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'Near the western end of the High Dam', transport: 'Taxi to the boat landing, then a motorboat' },
      bestTime: 'Morning', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Agree the boat price, with waiting time, before you leave the shore.']
    },
    {
      id: 'nubian-village-gharb-soheil', name: 'Nubian Village of Gharb Soheil', nativeName: 'قرية غرب سهيل النوبية',
      region: 'aswan', city: 'Aswan', categories: ['heritage'],
      coords: [24.0616, 32.8643],
      tagline: 'Blue houses, hibiscus tea and a slow river.',
      overview: ['Houses painted in blue, orange and white line the west bank above the old dam. Families serve tea and bread, sell spices and crafts, and run small guesthouses with Nile views.'],
      history: [
        'Nubians have lived along the Nile between Aswan and Sudan for thousands of years, with languages of their own. The first Aswan dam of 1902 began to flood their fields, and each time it was raised, in 1912 and 1933, more villages went under. Some families moved north and settled near Aswan, on this bank too.',
        'The High Dam brought the greatest loss. In 1963 and 1964 about 50,000 Egyptian Nubians were moved to new villages near Kom Ombo, far from the river. Gharb Soheil lies north of the High Dam and was not flooded by the new lake, so people here could stay beside the water.',
        'The old Nubian house was made of mud with a vaulted roof and a large courtyard, and the women decorated its walls. Visitors began to come for the houses, the food and the music. From the 1990s and 2000s tourism became the main work of the village, and many homes are now guesthouses, cafés and shops.'
      ],
      religious: null,
      highlights: ['Painted houses', 'Boat ride past the islands', 'Spice and craft stalls', 'Nubian food'],
      hours: { summary: 'Always open; liveliest from afternoon to evening', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'West bank, about 15 km from central Aswan by road', transport: 'Motorboat from the Corniche, or taxi' },
      bestTime: 'Late afternoon; October – April', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Some houses keep crocodiles in tanks for tourists. You can say no to that part.', 'Buying directly from the women who make the crafts helps them most.']
    },
    {
      id: 'sharia-el-souk-aswan', name: 'Aswan Souk', nativeName: 'سوق أسوان',
      region: 'aswan', city: 'Aswan', categories: ['shopping'],
      coords: [24.093, 32.9],
      tagline: 'Hibiscus, peanuts and Nubian baskets.',
      overview: ['The long market street behind the Corniche is calmer and friendlier than most. It smells of spice and roasted peanuts, and the dried hibiscus flowers for karkadeh tea are the best in the country.'],
      history: [
        'Aswan has been a trading town since ancient times. Its old Egyptian name, Swenett, is often explained as market or trade. Ivory, gold, ebony, incense and animal skins arrived from the south and were loaded on to boats below the cataract, where the river becomes easy to sail.',
        'In the Islamic centuries the town was a stop for pilgrims on the way to the Red Sea port of Aydhab and on to Mecca. Camel caravans from Sudan ended their journey in this area as well. Camels still come north today, but they are sold at Daraw, near Kom Ombo.',
        'The railway reached Aswan in 1898, and the first grand hotels brought winter guests from Europe. The market street near the station grew with them. It still serves the people of the town as much as its visitors, with spices, hibiscus flowers for karkadeh tea, peanuts and Nubian baskets.'
      ],
      religious: null,
      highlights: ['Hibiscus and spices', 'Nubian caps and baskets', 'Evening atmosphere'],
      hours: { summary: 'Daily from about 9:00 until late evening', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'One or two streets behind the Corniche, running south from the railway station', transport: 'Walk from the centre' },
      bestTime: 'Evening', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Compare prices at several spice stalls before you buy.']
    },
    {
      id: 'el-kab', name: 'El-Kab', nativeName: 'الكاب',
      region: 'aswan', city: 'Edfu', categories: ['ancient'],
      coords: [25.1186, 32.798], wiki: 'https://en.wikipedia.org/wiki/Elkab',
      tagline: 'Ancient walls 11 metres thick.',
      overview: ['Massive mud-brick walls enclose the remains of one of the oldest towns in Egypt. In the cliff behind, painted tombs tell of soldiers and officials, and there is hardly ever another visitor.'],
      history: [
        'This was Nekheb, one of the oldest towns in Egypt and home of the vulture goddess Nekhbet, who protected Upper Egypt. With the cobra of the north she was worn on the front of the royal crown. Across the river lay Nekhen, the city of the earliest kings.',
        'The huge mud-brick wall, in places more than 11 metres thick, was probably built in the 4th century BC, when Egypt feared an attack by the Persians. Inside it stood the temples of Nekhbet and of Thoth.',
        'In the hillside are the tombs of local leaders. Ahmose, son of Ebana, was a naval officer who tells how he fought to drive the Hyksos out of Egypt about 1550 BC and was given gold for his courage. His is one of the few eyewitness reports of that war. The tomb of Paheri has charming scenes of farm work and a feast.',
        'Belgian archaeologists have worked at El-Kab since 1937. In the desert valley behind the town they study rock drawings and early writing from the time when hieroglyphs were just beginning.'
      ],
      religious: null,
      highlights: ['Huge town walls', 'Tomb of Paheri', 'Tomb of Ahmose, son of Ebana'],
      hours: { summary: 'Daily 7:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'East bank, about 20 km north of Edfu', transport: 'Taxi between Luxor and Edfu, or some small dahabiya boats' },
      bestTime: 'Morning', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask for the guardian to open the tombs.']
    },
    {
      id: 'gebel-el-silsila', name: 'Gebel el-Silsila', nativeName: 'جبل السلسلة',
      region: 'aswan', city: 'Kom Ombo', categories: ['ancient'],
      coords: [24.6458, 32.9293], wiki: 'https://en.wikipedia.org/wiki/Gebel_el-Silsila',
      tagline: 'The quarry that built the temples.',
      overview: ['The Nile is at its narrowest here, squeezed between sandstone cliffs. Cathedral-like quarries, chapels and carved stelae line the banks, and small sailing boats stop where big cruise ships pass by.'],
      history: [
        'Here the cliffs come close to the river, and the sandstone is fine and even. For about 1,500 years, from the 18th dynasty to the Romans, blocks were cut here and loaded straight on to boats. Much of Karnak, Luxor Temple and Edfu came from these walls. One text speaks of 3,000 men sent here by Ramses III.',
        'The narrow river was also holy. People believed that the flood gathered its strength here, and kings left hymns and offerings to Hapi, the god of the Nile. Horemheb cut a rock temple, the Speos, in the 14th century BC. High officials had small shrines made close to the water.',
        'A Swedish team from Lund University led by Maria Nilsson and John Ward has worked here since 2012. They found the remains of a lost temple, many tombs and the burials of children. So this was not only a place of work. Families lived here beside the quarries about 3,400 years ago.'
      ],
      religious: null,
      highlights: ['Rock temple of Horemheb', 'Ancient quarries', 'Nile shrines'],
      hours: { summary: 'Daily 7:00 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 100 for adults, EGP 50 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Aswan International Airport (ASW)', road: 'About 65 km north of Aswan, on the west bank', transport: 'Best reached by dahabiya or felucca' },
      bestTime: 'October – April', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask your boat captain for a stop here before you book.']
    },
    {
      id: 'giftun-islands', name: 'Giftun Islands', nativeName: 'جزر الجفتون',
      region: 'red-sea', city: 'Hurghada', categories: ['coast', 'nature'], featured: true,
      coords: [27.221, 33.93], wiki: 'https://en.wikipedia.org/wiki/Giftun_Islands',
      tagline: 'White sand and clear water, an hour from the hotel.',
      overview: ['Two desert islands off Hurghada have pale beaches and shallow turquoise water. Day boats stop at reefs around them for snorkelling and then at a beach such as Orange Bay or Mahmya.'],
      history: [
        'The islands are old coral reefs that were left above the water when the level of the sea changed. Nobody lives on them, because there is no fresh water. Fishermen from the coast used the beaches for short stops.',
        'When diving brought crowds to Hurghada in the 1980s and 1990s, anchors broke a lot of coral. Mooring lines were then fixed at the reefs so that boats do not have to drop anchor. The islands are part of a protected area, so there is no hotel on them. Visitor numbers and beach areas are limited to protect the reefs and the seabirds that nest here.'
      ],
      religious: null,
      highlights: ['Snorkelling over coral gardens', 'Long sandy beaches', 'Chance of seeing dolphins'],
      hours: { summary: 'Day trips, about 8:30 – 16:30', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by each boat operator, with the island fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'Boats leave from Hurghada marinas', transport: 'Hotel transfer by the boat operator' },
      bestTime: 'April – June and September – November', duration: 'A full day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Choose a boat with life jackets and a proper safety talk.', 'Do not stand on coral or feed the fish.']
    },
    {
      id: 'hurghada-old-town-marina', name: 'Hurghada Old Town & Marina', nativeName: 'الدهار ومارينا الغردقة',
      region: 'red-sea', city: 'Hurghada', categories: ['heritage', 'shopping', 'coast'],
      coords: [27.227, 33.843], wiki: 'https://en.wikipedia.org/wiki/Hurghada',
      tagline: 'Fish market, mosque and seaside cafés.',
      overview: ['Away from the resorts, the old quarter of El Dahar has a real market, and the harbour has boat builders and a busy fish market. The marina next to it is lined with cafés, with the white El Mina Mosque beside the water.'],
      history: [
        'At the end of the 19th century fishermen of the Ababda people settled by a natural harbour here. In 1905 the place was recognised as a town, and a visitor of 1906 counted only six simple houses.',
        'Oil was found nearby in 1913, and a British company began to export it. Workers came from Upper Egypt, and the old quarter of El Dahar grew around their market and mosque. King Farouk had a rest house built by the sea.',
        'During the wars with Israel the coast was a military zone. Peace in 1979 opened the door to visitors. In the 1980s the governor decided that the future lay in tourism and not in oil. Hotels were built along more than 30 kilometres of coast, and Hurghada became the largest resort town on the Red Sea. The marina with its promenade followed in the 2000s.'
      ],
      religious: null,
      highlights: ['El Mina Mosque', 'Marina promenade', 'Fish market', 'El Dahar souk'],
      hours: { summary: 'Always open; liveliest in the evening', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'Sakkala and El Dahar, in the centre of Hurghada', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Evening', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Agree taxi prices first or use a ride-hailing app.', 'Fish cooked to order near the market is fresh and good value.']
    },
    {
      id: 'hurghada-museum', name: 'Hurghada Museum', nativeName: 'متحف الغردقة',
      region: 'red-sea', city: 'Hurghada', categories: ['museums', 'ancient'],
      coords: [27.1606, 33.8217],
      tagline: 'A cool evening with the pharaohs by the sea.',
      overview: ['If you cannot travel to Luxor, this modern museum gives a good taste of ancient Egypt, with statues, jewellery, coffins and royal objects, arranged around the idea of beauty.'],
      history: [
        'Millions of people come to the Red Sea for the beach and never see the Nile Valley. The idea of this museum was to bring some of Egypt\'s past to them. It opened in February 2020 as the first antiquities museum on the Red Sea coast and was built together with a private partner, which was new for the country.',
        'The objects came from the stores of older museums. They follow the theme of beauty and daily life through the ages, from perfume jars, mirrors and jewellery of ancient Egypt to furniture of the royal family of the 19th and 20th centuries. A few weeks after the opening the museum had to close for a time because of the coronavirus.'
      ],
      religious: null,
      highlights: ['Statue of Queen Meritamun', 'Ancient cosmetics and jewellery', 'Royal carriages and dress'],
      hours: { summary: 'Daily from 10:00 to 12:00 or 13:00, and from 17:00 to about 22:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 300 for adults, EGP 150 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'El Ahyaa to Magawish road, near the airport', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Evening', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Check the hours first; they have changed several times.']
    },
    {
      id: 'hurghada-grand-aquarium', name: 'Hurghada Grand Aquarium', nativeName: 'جراند أكواريوم الغردقة',
      region: 'red-sea', city: 'Hurghada', categories: ['entertainment'],
      coords: [27.1341, 33.8218],
      tagline: 'Sharks overhead without getting wet.',
      overview: ['A glass tunnel leads under sharks, rays and turtles, and other tanks show the fish of the Red Sea reefs. Outside is a small zoo and a garden.'],
      history: ['The aquarium opened in January 2015 and is among the larger ones in Egypt.'],
      religious: null,
      highlights: ['Underwater tunnel', 'Reef tanks', 'Rainforest area'],
      hours: { summary: 'Daily about 9:00 – 19:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by the aquarium; paid in cash or by card at the entrance', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'Villages Road, Magawish, near the airport', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Midday, when the beach is too hot', duration: '2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Good for small children who do not snorkel yet.']
    },
    {
      id: 'el-gouna', name: 'El Gouna', nativeName: 'الجونة',
      region: 'red-sea', city: 'El Gouna', categories: ['coast', 'modern'],
      coords: [27.4079, 33.676], wiki: 'https://en.wikipedia.org/wiki/El_Gouna',
      tagline: 'Lagoons, bridges and kites on the wind.',
      overview: ['A planned resort town is spread over islands and lagoons north of Hurghada, with low coloured houses, marinas and bike paths. Its steady wind and shallow water make it a top place for kitesurfing.'],
      history: [
        'In 1989 the businessman Samih Sawiris was looking for a place on the empty coast to keep his boat and build a few houses for friends. The plan grew into a whole town. Canals were dug so that sea water could flow between small islands, and the name means the lagoon.',
        'Architects were asked to avoid high towers. Many houses use domes, arches and earth colours, an idea taken from Hassan Fathy and the villages of Nubia. The American Michael Graves designed one of the best-known hotels.',
        'The town has its own hospital, schools, a branch of a Berlin university, a football club and a system for using waste water again in the gardens. The El Gouna Film Festival has brought Arab and foreign stars here since 2017.'
      ],
      religious: null,
      highlights: ['Abu Tig Marina', 'Kitesurf beaches', 'Lagoon boat rides'],
      hours: { summary: 'Always open; visitors may need to pass a gate', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free to enter on most days; beaches charge a fee', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'About 25 km north of Hurghada', transport: 'Taxi or bus from Hurghada, 30–40 minutes' },
      bestTime: 'April – November', duration: 'Half a day or a stay',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Ask your hotel about gate rules for day visitors.']
    },
    {
      id: 'monastery-saint-anthony', name: 'Monastery of Saint Anthony', nativeName: 'دير الأنبا أنطونيوس',
      region: 'red-sea', city: 'Zafarana', categories: ['religious', 'heritage'],
      coords: [28.9238, 32.3503], wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Anthony',
      tagline: 'Perhaps the oldest Christian monastery in the world.',
      overview: [
        'Behind high walls at the foot of bare mountains lie gardens, old churches and a spring. Wall paintings of warrior saints in the ancient church were cleaned in the 1990s and shine again.',
        'More than 1,100 steps climb to the cave where Saint Anthony lived alone.'
      ],
      history: [
        'Anthony was born about 251, the son of a rich farmer on the Nile. One day he heard in church the words about giving everything to the poor. He sold his land and went away to live alone. In the end he settled in a cave high above this spring. He is called the father of monks and is said to have lived to the age of 105.',
        'After his death in 356 his followers built small cells and a church near the water. This makes it one of the oldest monasteries in the world. His life story, written by Bishop Athanasius, was read everywhere and led people in many lands to become monks.',
        'The monastery was attacked and rebuilt several times. Late in the 15th century it was even left empty for some decades. High walls were put up, and for a long time visitors were pulled up in a basket because there was no door.',
        'The paintings in the old church date mostly from 1232 and 1233. They were black with smoke until Italian and American specialists cleaned them in the late 1990s. Under the floor of another church, remains of very early cells came to light.'
      ],
      religious: ['A working Coptic Orthodox monastery.'],
      highlights: ['Church of Saint Anthony with wall paintings', 'Cave of Saint Anthony', 'Old walls and gardens'],
      hours: { summary: 'Usually daily in daylight; closed during some fasts', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; donations welcome', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 45 km inland from Zafarana, 3–3.5 hours from Cairo', transport: 'Car with driver' },
      bestTime: 'October – April', duration: '2–3 hours, more with the cave',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Check opening days before you go, above all in Lent.', 'Climb to the cave early, with plenty of water.']
    },
    {
      id: 'monastery-saint-paul', name: 'Monastery of Saint Paul', nativeName: 'دير الأنبا بولا',
      region: 'red-sea', city: 'Zafarana', categories: ['religious', 'heritage'],
      coords: [28.8469, 32.5503], wiki: 'https://en.wikipedia.org/wiki/Monastery_of_Saint_Paul_the_Anchorite',
      tagline: 'A cave church in a red valley.',
      overview: ['Smaller and quieter than Saint Anthony\'s, this monastery hides in a narrow valley near the sea. Its cave church holds the tomb of Saint Paul and simple, lively wall paintings.'],
      history: [
        'Tradition says that Paul came from Thebes and fled into this desert as a young man, when Christians were being killed under the emperor Decius about 250. He lived alone in a cave for about 80 years. A palm tree gave him clothes and fruit, and a raven brought him half a loaf of bread each day.',
        'When he was very old, Saint Anthony found him, and that day the raven brought a whole loaf. Anthony buried him soon after. The story was written down by Saint Jerome, and the raven and the two lions that dug the grave appear in pictures of Paul everywhere.',
        'A church was built around the cave, probably in the 5th century, and the monastery grew above it. It always had close ties with Saint Anthony\'s. Raids left it empty for long periods, and it came back to life around 1700.',
        'A monk repainted parts of the cave church in 1713, which explains the childlike style of some figures. The paintings were cleaned and the walls made safe between 2001 and 2005 with American help.'
      ],
      religious: ['A working Coptic Orthodox monastery.'],
      highlights: ['Cave Church of Saint Paul', 'Old tower', 'Mill and spring'],
      hours: { summary: 'Usually daily in daylight; closed during some fasts', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; donations welcome', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 12 km off the coast road, south of Zafarana', transport: 'Car with driver' },
      bestTime: 'October – April', duration: '1–1.5 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Combine it with Saint Anthony\'s in one day.']
    },
    {
      id: 'el-quseir', name: 'El Quseir Old Town & Fort', nativeName: 'مدينة القصير القديمة وقلعتها',
      region: 'red-sea', city: 'El Quseir', categories: ['heritage', 'coast'],
      coords: [26.1052, 34.283], wiki: 'https://en.wikipedia.org/wiki/El_Qoseir',
      tagline: 'A sleepy port that once fed Mecca.',
      overview: ['Most visitors pass by this small town between Hurghada and Marsa Alam, which has kept its old lanes, wooden balconies and seafront. The Ottoman fort tells the story of the port and its desert road.'],
      history: [
        'This is the point where the Red Sea comes closest to the Nile, so the desert road through Wadi Hammamat was used for thousands of years. Roman ships to India sailed from Myos Hormos, about eight kilometres north of the town. The same harbour was busy again in the 13th century with pilgrims and with traders in pepper.',
        'The Ottomans founded the present town. Sultan Selim II ordered the fort in 1571 to guard the harbour. For centuries grain for Mecca and Medina left from here, and coffee and spices came back.',
        'Napoleon\'s soldiers took the fort in 1799, and two British ships fired thousands of balls at it without success. In 1801 a British army from India landed here and marched to the Nile.',
        'When the Suez Canal opened in 1869, the town lost its trade. In the early 20th century an Italian company mined phosphate nearby and built offices, houses and a church, which still stand by the shore. Later the mines closed too, and that is why the quiet old streets have survived.'
      ],
      religious: null,
      highlights: ['Ottoman fort', 'Old police station on the seafront', 'Coral reefs just off the beach'],
      hours: { summary: 'Town always open; fort about 9:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free to walk; a small fee for the fort', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Marsa Alam International Airport (RMF) or Hurghada (HRG)', road: 'About 140 km south of Hurghada and 140 km north of Marsa Alam town', transport: 'Bus or taxi along the coast road' },
      bestTime: 'October – May', duration: '2–3 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Fort hours are not reliable; ask in town.']
    },
    {
      id: 'abu-dabbab', name: 'Abu Dabbab Bay', nativeName: 'خليج أبو دباب',
      region: 'red-sea', city: 'Marsa Alam', categories: ['coast', 'nature'], featured: true,
      coords: [25.338, 34.739], wiki: 'https://en.wikipedia.org/wiki/Abu_Dabbab',
      tagline: 'Swim beside giant green turtles.',
      overview: ['Sea grass grows in this wide sandy bay, and large green turtles come to graze on it a short swim from the beach. With great luck you may also see a dugong, the shy sea cow.'],
      history: [
        'The bay was known only to fishermen and Bedouin until the coast road and the airport of Marsa Alam brought visitors in the early 2000s. The sea grass on its sandy floor is the reason why green turtles and sometimes a dugong come so close to the beach.',
        'Dugongs are related to elephants and not to whales. Sailors who saw them from far away may have started the old tales of mermaids. Only a small number are left along the Egyptian coast. Rangers and researchers ask swimmers to keep their distance, because noise and crowds drive the animals away.',
        'Scientists know the area for something else as well. Many very small earthquakes happen under these hills, and local people have long told of a sound like distant cannon.'
      ],
      religious: null,
      highlights: ['Green sea turtles', 'Sea grass meadow', 'Reefs on both sides of the bay'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'An entry fee paid at the beach', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Marsa Alam International Airport (RMF)', road: 'About 35 km north of Marsa Alam town', transport: 'Taxi or hotel transfer' },
      bestTime: 'April – November, early in the morning', duration: 'Half a day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Stay at least a few metres from turtles and never touch them.', 'Shark attacks are rare but have happened on this coast; follow local advice.']
    },
    {
      id: 'samadai-dolphin-house', name: 'Samadai Reef (Dolphin House)', nativeName: 'محمية صمداي — بيت الدلافين',
      region: 'red-sea', city: 'Marsa Alam', categories: ['nature', 'coast'],
      coords: [24.9858, 34.9966], wiki: 'https://en.wikipedia.org/wiki/Samadai_Reef',
      tagline: 'A reef where wild dolphins come to sleep.',
      overview: ['A horseshoe-shaped reef forms a calm lagoon where spinner dolphins rest during the day. Boats stay outside, and swimmers may enter only the marked part.'],
      history: [
        'The reef has the shape of a horseshoe, and the water inside is calm and shallow. Spinner dolphins hunt far out at night and come here by day to rest and to look after their young. They are named after their habit of turning in the air when they jump.',
        'In the early 2000s the news spread, and up to several hundred people a day jumped into the water to swim with them. The animals could not sleep and began to stay away. After this uncontrolled tourism the authorities closed the reef.',
        'It reopened in January 2004 with zones, limited visitor numbers and a fee. The inner part belongs to the dolphins alone. The dolphins came back, and the plan became a model for other places.'
      ],
      religious: null,
      highlights: ['Wild spinner dolphins', 'Coral towers', 'Clear shallow lagoon'],
      hours: { summary: 'Day boats, usually 9:00 – 15:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by the boat operator, with a reserve fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Marsa Alam International Airport (RMF)', road: 'Boats leave from Marsa Alam harbour', transport: 'Hotel transfer by the operator' },
      bestTime: 'April – November', duration: 'A full day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Never chase or touch dolphins; let them come and go.', 'Choose an operator that keeps to the zones.']
    },
    {
      id: 'wadi-el-gemal', name: 'Wadi El Gemal National Park', nativeName: 'محمية وادي الجمال',
      region: 'red-sea', city: 'Marsa Alam', categories: ['nature', 'coast', 'ancient'],
      coords: [24.67, 35.09], wiki: 'https://en.wikipedia.org/wiki/Wadi_el_Gamal_National_Park',
      tagline: 'Emerald mines, gazelles and empty beaches.',
      overview: ['A wide desert valley runs down to mangroves and some of the quietest beaches in Egypt. Inland are gazelles, acacia trees and the ruins of Roman emerald mines.'],
      history: [
        'The Romans knew this area as Mons Smaragdus, the emerald mountain. It was the only source of emeralds in their whole empire. Hundreds of narrow shafts were cut by hand at Sikait and nearby places. Miners lived there in stone houses, and small temples were cut into the rock.',
        'Mining went on into Islamic times and then stopped. The French traveller Frédéric Cailliaud found the forgotten mines again in 1816 for Muhammad Ali. The stones left were poor, and better ones came from Colombia.',
        'The park was created in 2003. It protects mountains, desert, mangroves and reefs together, with gazelles, ibex, turtles and dugongs. The Ababda, who have lived here for generations, work as guides and share their coffee tradition, called jabana.'
      ],
      religious: null,
      highlights: ['Mangroves and seabirds', 'Temple and mines of Sikait', 'Ras Hankorab beach', 'Ababda culture'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A protected-area fee, paid at the entrance', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Marsa Alam International Airport (RMF)', road: 'About 45 km south of Marsa Alam town', transport: 'Four-wheel drive with a local guide' },
      bestTime: 'October – May', duration: 'Half a day to a full day',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['You need a guide for the inland valleys.', 'Ask about permits for Sikait before you go.']
    },
    {
      id: 'safaga', name: 'Safaga', nativeName: 'سفاجا',
      region: 'red-sea', city: 'Safaga', categories: ['coast'],
      coords: [26.7458, 33.947], wiki: 'https://en.wikipedia.org/wiki/Safaga',
      tagline: 'Wind, dunes of black sand and deep reefs.',
      overview: ['This working port town has steady wind for windsurfers and good diving beyond the bay. Many Egyptians also come for its black sand and salty water, which they believe help skin and joint problems.'],
      history: [
        'The bay is sheltered by an island and has been a good harbour since ancient times. About 22 kilometres south lies Mersa Gawasis, the oldest known seaport of the pharaohs on this coast. Ships were built on the Nile, taken apart, carried across the desert and put together again here. One text speaks of more than 3,000 men for a single journey.',
        'From there they sailed to Punt for incense, gold and ebony, mostly between 2000 and 1750 BC. Since 2001 archaeologists from Boston and Naples have found caves with ship timbers and coils of rope that look as if the sailors had just left them.',
        'The modern town grew in the 20th century around the export of phosphate from the mines behind. Ferries to Duba in Saudi Arabia carry workers and pilgrims. In December 1991 the ferry Salem Express hit a reef near here on the way back from Jeddah, and more than 400 people died. Today strong winds and quiet reefs draw surfers and divers.'
      ],
      religious: null,
      highlights: ['Windsurfing', 'Reefs of Abu Kafan and Panorama', 'Quiet beaches'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Hurghada International Airport (HRG)', road: 'About 60 km south of Hurghada', transport: 'Bus or taxi from Hurghada, about 1 hour' },
      bestTime: 'April – November', duration: 'Half a day or a stay',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['See a doctor first if you hope to treat a medical problem.']
    },
    {
      id: 'saint-catherine-monastery', name: 'Saint Catherine\'s Monastery', nativeName: 'دير سانت كاترين',
      region: 'south-sinai', city: 'Saint Catherine', categories: ['religious', 'heritage'], unesco: true, featured: true,
      coords: [28.5559, 33.976], wiki: 'https://en.wikipedia.org/wiki/Saint_Catherine%27s_Monastery',
      tagline: 'Seventeen centuries of prayer at the foot of Mount Sinai.',
      overview: ['Granite walls enclose the oldest Christian monastery that has never stopped working. Visitors see the basilica, the bush that monks connect with the burning bush of Moses, and a small museum with some of the oldest icons in the world.'],
      history: [
        'Christian hermits lived at the foot of the mountain in the 4th century and honoured a bush that they believed to be the burning bush of Moses. Emperor Justinian ordered the high walls and the church between 548 and 565. The timber roof still has beams from that time, and the same monks\' community has prayed here ever since.',
        'A document kept here is said to record a promise of protection from the Prophet Muhammad (peace be upon him), and a small mosque was built inside the walls in Fatimid times. The name came later, when monks said they had found the body of Saint Catherine of Alexandria on a nearby peak.',
        'The desert and the walls saved treasures that were lost elsewhere. There are about 2,000 icons, some from the 6th century, and a library of old manuscripts second only to the Vatican\'s. The German scholar Tischendorf took most of the Codex Sinaiticus, a 4th-century Bible, in the 19th century. In 1975 more of its pages were found behind a wall.',
        'UNESCO listed the area in 2002. A court ruling of May 2025 said that the land belongs to the state and that the monks may use it. This caused wide debate. In October 2026 the archbishop agreed to sign a contract with Egypt to settle the question. The monastery has stayed open to visitors.'
      ],
      religious: ['A working Greek Orthodox monastery. The mountain and the site are holy to Jews, Christians and Muslims.'],
      highlights: ['Basilica with the mosaic of the Transfiguration', 'Burning bush', 'Icons and manuscripts in the Sacred Sacristy'],
      hours: { summary: 'Usually 9:00 – 11:30 from Monday to Thursday and on Saturday', note: 'Closed on Friday, Sunday and Greek Orthodox feast days by the monastery\'s own rule; the Ministry lists 8:45 – 12:45 and a short visit on Friday. Confirm before you travel.' },
      tickets: { required: false, price: 'Free; a fee for the museum', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 3 hours from Sharm El Sheikh and 2 hours from Dahab', transport: 'Tour or car with driver; expect checkpoints' },
      bestTime: 'October – April', duration: '1.5–2 hours',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Bring your passport. You need a full visa if your Sinai stamp does not cover the area.', 'Winter nights fall below freezing.']
    },
    {
      id: 'mount-sinai', name: 'Mount Sinai (Jebel Musa)', nativeName: 'جبل موسى',
      region: 'south-sinai', city: 'Saint Catherine', categories: ['religious', 'nature'], unesco: true, featured: true,
      coords: [28.5394, 33.9753], wiki: 'https://en.wikipedia.org/wiki/Mount_Sinai',
      tagline: 'A night climb to a sunrise you will never forget.',
      overview: [
        'Pilgrims and travellers climb the 2,285-metre mountain, many of them in the dark, to watch the sun rise over endless red peaks. On top are a small chapel and a small mosque.',
        'There are two ways: a long camel path, and 3,750 stone steps laid by monks.'
      ],
      history: [
        'By a tradition going back to at least the 4th century, this is where Moses received the Ten Commandments. The pilgrim Egeria climbed the mountain around 383 and wrote that monks showed her the place. Scholars have suggested other mountains as well, and there is no proof.',
        'The Qur\'an also speaks of Mount Sinai and of God\'s words to Moses, and the place is honoured by Jews, Christians and Muslims. On the top, at 2,285 metres, stand a small mosque and a chapel. The chapel was built in 1934 with stones of a church from the time of Justinian.',
        'Monks laid some 3,750 steps straight up the rock. One story says that a single monk made them as a penance. The easier camel path was made in the 19th century under the ruler Abbas I, who wanted to build a palace on a mountain nearby.',
        'The Jebeliya Bedouin guide the walkers. By their tradition they descend from soldiers whom Justinian sent to guard the monastery.'
      ],
      religious: ['A place of prayer for three faiths; please be quiet on the summit.'],
      highlights: ['Sunrise from the summit', 'Steps of Repentance', 'Elijah\'s Basin with old cypress trees'],
      hours: { summary: 'Climb at any time with a local guide; most start between 1:00 and 2:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A guide fee, set locally; camels cost extra', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'Starts at Saint Catherine\'s Monastery', transport: 'Tour from Dahab or Sharm El Sheikh, or stay the night in Saint Catherine' },
      bestTime: 'March – May and September – November', duration: '5–7 hours up and down',
      dress: 'Warm layers, a windproof jacket and good shoes, even in summer.',
      tips: ['Guides are required at night.', 'Take a head torch, water and cash for tea huts on the way.', 'Going down by the steps is hard on the knees.']
    },
    {
      id: 'ras-mohammed', name: 'Ras Mohammed National Park', nativeName: 'محمية رأس محمد',
      region: 'south-sinai', city: 'Sharm El Sheikh', categories: ['nature', 'coast'], featured: true,
      coords: [27.733, 34.253], wiki: 'https://en.wikipedia.org/wiki/Ras_Muhammad_National_Park',
      tagline: 'Where two gulfs meet over a wall of coral.',
      overview: ['At the southern tip of Sinai, coral walls drop hundreds of metres into deep blue water full of fish. On land there are mangroves, a salt lake and a narrow crack in the ground made by earthquakes.'],
      history: [
        'The southern tip of Sinai is an old coral reef that was lifted above the sea. Clean currents from the Gulf of Aqaba and the Gulf of Suez meet here, so the reefs are among the richest in the northern Red Sea. The seabed falls away to great depths close to the shore.',
        'Soon after Sinai came back to Egypt, people feared that hotels and fishing would destroy this place. In 1983 it became Egypt\'s first national park. Fishing was banned and fixed moorings were set for boats, and it grew into a model for parks around the Red Sea.',
        'Ships have often come to grief here. The cargo ship Yolanda sank in 1980, and divers still see the bathroom tiles and toilets it carried. Further west lies the Thistlegorm, a British supply ship bombed in October 1941 with motorcycles and trucks on board. Jacques Cousteau made it known in the 1950s, and it is one of the most famous wrecks in the world.'
      ],
      religious: null,
      highlights: ['Shark and Yolanda reefs', 'Mangrove channel', 'Magic Lake', 'Snorkelling from the shore'],
      hours: { summary: 'Daily about 8:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A park fee, about US$5 per person in recent reports, plus the car', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 25 km south-west of Sharm El Sheikh', transport: 'Boat or jeep trip, or taxi' },
      bestTime: 'April – June and September – November', duration: 'Half a day to a full day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Visitors on a free Sinai stamp may not be allowed on some dives or trips; ask your operator.', 'Currents at the tip are strong. Stay with your guide.']
    },
    {
      id: 'naama-bay', name: 'Naama Bay', nativeName: 'خليج نعمة',
      region: 'south-sinai', city: 'Sharm El Sheikh', categories: ['coast', 'entertainment', 'shopping'],
      coords: [27.913, 34.329], wiki: 'https://en.wikipedia.org/wiki/Naama_Bay',
      tagline: 'The lively heart of Sharm.',
      overview: ['A crescent of sand is backed by a car-free promenade with cafés, shops, dive centres and night life. Glass-bottom boats and day trips leave from the jetties.'],
      history: [
        'Sharm El Sheikh was a small fishing and military place for most of its history. Israel occupied Sinai in the war of 1967 and built the first small hotels and diving centres in this bay. After the peace treaty of 1979 the land was returned to Egypt step by step, and Sharm was handed back in April 1982.',
        'Naama Bay was the first part to be built for tourists and made the town famous among divers. In the 1990s it had its hotels, its promenade and its night life, while the other bays were still empty.',
        'The town has hosted many peace meetings and the UN climate conference of 2022. It has also known hard times. Bombs killed dozens of people here and in the old market in July 2005, and tourism fell after 2011 and again after a Russian plane was brought down in 2015. Each time the visitors came back.'
      ],
      religious: null,
      highlights: ['Evening promenade', 'Dive centres', 'Glass-bottom boats'],
      hours: { summary: 'Always open; busiest from sunset to midnight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; hotels charge for their beaches', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 15 minutes from Sharm El Sheikh Airport', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Evening; spring and autumn', duration: '2–3 hours',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Shopkeepers call out a lot; a friendly no is enough.']
    },
    {
      id: 'al-sahaba-mosque-sharm', name: 'Al Sahaba Mosque & Old Market', nativeName: 'مسجد الصحابة والسوق القديم',
      region: 'south-sinai', city: 'Sharm El Sheikh', categories: ['religious', 'shopping'], muslimSite: true,
      coords: [27.8668, 34.2949], wiki: 'https://en.wikipedia.org/wiki/Al_Sahaba_Mosque',
      tagline: 'A fairy-tale mosque above the old market.',
      overview: ['Fatimid, Mamluk and Ottoman shapes mix in this striking mosque with its two tall minarets and crowd of domes. Around it, the Old Market sells spices, lamps and fresh fish, and a cliff with a waterfall is lit in the evening.'],
      history: [
        'The quarter around Sharm el-Maya harbour is the oldest part of the town. Before the big hotels came, fishermen and traders had their simple shops here. People still call it the Old Market, although most of the buildings are new.',
        'Work on the mosque began in 2011 with donations collected by a local charity. In 2015 President el-Sisi told the government to pay for the last stage. It was designed by the Egyptian architect Fouad Tawfik and opened in 2017. It can hold about 3,000 people.',
        'The architect mixed Fatimid, Mamluk and Ottoman forms, with two tall minarets and many domes against the red cliff. The name honours the companions of the Prophet Muhammad (peace be upon him).'
      ],
      religious: ['A working mosque. Robes are usually lent to visitors.'],
      highlights: ['Mosque at night', 'Old Market', 'Artificial waterfall'],
      hours: { summary: 'Mosque open daily outside prayer times; market until late evening', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'Sharm El Maya, the old part of Sharm El Sheikh', transport: 'Taxi or ride-hailing app' },
      bestTime: 'After sunset', duration: '2 hours',
      dress: 'Modest: shoulders, arms and knees covered. Women also cover their hair. Shoes come off inside.',
      tips: ['Eat at a fish restaurant in the market; check the price by weight first.']
    },
    {
      id: 'sharm-el-sheikh-museum', name: 'Sharm El Sheikh Museum', nativeName: 'متحف شرم الشيخ',
      region: 'south-sinai', city: 'Sharm El Sheikh', categories: ['museums', 'ancient'],
      coords: [27.938, 34.348],
      tagline: 'Ancient Egypt between two beach days.',
      overview: ['Statues, coffins, mummified animals and everyday objects are shown in bright halls, with a focus on how Egyptians lived with nature and with other peoples.'],
      history: ['Building began in 2003, stopped for years after 2011, and the museum opened at the end of October 2020. Some of the thousands of pieces came from stores in Cairo and Luxor.'],
      religious: null,
      highlights: ['Inner coffin of Isetemheb', 'Mummified animals', 'Bedouin heritage'],
      hours: { summary: 'Daily from 10:00 to 12:00 or 13:00, and from 17:00 to about 22:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 200 for adults, EGP 100 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'El Salam Road, near the airport and the Peace Park', transport: 'Taxi or ride-hailing app' },
      bestTime: 'Evening', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Confirm the hours; museums by the sea change them with the season.']
    },
    {
      id: 'tiran-island-reefs', name: 'Tiran Reefs', nativeName: 'شعاب جزيرة تيران',
      region: 'south-sinai', city: 'Sharm El Sheikh', categories: ['coast', 'nature'],
      coords: [28.01, 34.47], wiki: 'https://en.wikipedia.org/wiki/Straits_of_Tiran',
      tagline: 'Four famous reefs in a busy strait.',
      overview: ['Jackson, Woodhouse, Thomas and Gordon reefs stand in a row in the narrow strait, with coral walls, turtles and sometimes sharks. Most boat trips from Sharm stop here to dive or snorkel.'],
      history: [
        'Four reefs stand in a line in the middle of the strait, named Gordon, Thomas, Woodhouse and Jackson after British map makers of the 19th century. The narrow passage has always been dangerous. Two cargo ships that ran aground in the early 1980s can still be seen on Gordon and Jackson.',
        'In late Roman times an island called Iotabe had a customs station for goods from Arabia and India. Many scholars think that it was Tiran.',
        'The strait is the only way by sea to the Gulf of Aqaba. Egypt closed it to Israeli ships in May 1967, and this was one of the causes of the war that began in June. International peacekeepers have watched over free passage since 1982.',
        'Egypt handed Tiran Island and its neighbour Sanafir to Saudi Arabia under an agreement approved in 2017. Boats from Sharm visit the reefs, but nobody goes ashore.'
      ],
      religious: null,
      highlights: ['Jackson Reef', 'Rusty shipwreck on Gordon Reef', 'Drift snorkelling'],
      hours: { summary: 'Day boats, about 9:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by the boat operator', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'Boats leave from Sharm El Sheikh harbours', transport: 'Hotel transfer by the operator' },
      bestTime: 'April – November', duration: 'A full day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['The sea can be rough in winter wind.', 'Currents are strong; beginners should stay close to the guide.']
    },
    {
      id: 'dahab', name: 'Dahab', nativeName: 'دهب',
      region: 'south-sinai', city: 'Dahab', categories: ['coast', 'heritage'], featured: true,
      coords: [28.501, 34.517], wiki: 'https://en.wikipedia.org/wiki/Dahab',
      tagline: 'Barefoot, slow and very blue.',
      overview: ['Once a Bedouin village, Dahab has a long seafront of cushions, cafés and small dive shops. You can snorkel straight from the shore, learn to freedive or kitesurf, and watch the mountains of Saudi Arabia turn pink across the gulf.'],
      history: [
        'The Nabataeans, the people of Petra, had a small port here about 2,000 years ago. Egyptian archaeologists have dug out walls and storerooms of it close to the beach. The name means gold, perhaps because of the colour of the sand.',
        'Bedouin of the Muzeina tribe have lived here for a long time from fishing, dates and goats. Their village, Assalah, is now the northern part of the town. Backpackers began to come in the 1970s and 1980s, slept in palm huts and learned to dive.',
        'The bay with its steady wind later became known for windsurfing and kitesurfing. A bomb attack on the promenade killed 23 people in April 2006. The town recovered and is a favourite of independent travellers, and since 2020 also of people who work online.'
      ],
      religious: null,
      highlights: ['Seafront promenade of Masbat', 'Lagoon for wind sports', 'Lighthouse Reef', 'Nabataean ruins'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 90 km north of Sharm El Sheikh, 1–1.5 hours', transport: 'Coach or taxi from Sharm El Sheikh' },
      bestTime: 'March – May and September – November', duration: '2–4 days',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Wear water shoes: the shore is rocky.', 'Take a licensed guide for desert trips.']
    },
    {
      id: 'blue-hole-dahab', name: 'Blue Hole, Dahab', nativeName: 'الثقب الأزرق بدهب',
      region: 'south-sinai', city: 'Dahab', categories: ['coast', 'nature'], featured: true,
      coords: [28.5722, 34.5372], wiki: 'https://en.wikipedia.org/wiki/Blue_Hole_(Red_Sea)',
      tagline: 'A deep blue circle beside the shore.',
      overview: ['A sinkhole about 100 metres deep opens in the reef a few steps from the beach. For snorkellers it is easy and beautiful, with a coral wall full of fish around the rim.'],
      history: [
        'The hole is a natural shaft in the reef, about 100 metres deep, just a few steps from the shore. It probably began as a cave that formed in the limestone when the sea was much lower, and its roof later fell in.',
        'Divers made it famous from the 1970s on. Its great danger is the Arch, a tunnel at about 55 metres that leads to the open sea. It looks closer than it is, and at that depth ordinary air clouds the mind. Many divers have died trying to reach it, and plaques on the cliff remember some of them.',
        'Snorkellers who stay at the surface see the same blue and the living coral wall in safety. The hole is also a world centre of freediving, where people go down on a single breath. Bedouin families run the simple cafés on the shore.'
      ],
      religious: null,
      highlights: ['Snorkelling around the rim', 'Coral wall called the Bells', 'Seaside cafés'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A small access fee', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 8 km north of Dahab, on a rough road', transport: 'Jeep or pick-up from Dahab, or by camel along the shore' },
      bestTime: 'Early morning', duration: 'Half a day',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['The Arch is only for trained technical divers. Never follow others below your limit.', 'Jeep groups arrive at about 10:00, so come earlier.']
    },
    {
      id: 'ras-abu-galum-blue-lagoon', name: 'Ras Abu Galum & the Blue Lagoon', nativeName: 'محمية رأس أبو جالوم والبحيرة الزرقاء',
      region: 'south-sinai', city: 'Dahab', categories: ['nature', 'coast'],
      coords: [28.6162, 34.5607], wiki: 'https://en.wikipedia.org/wiki/Ras_Abu_Galum',
      tagline: 'Huts, stars and a lagoon beyond the last road.',
      overview: ['North of the Blue Hole, mountains drop straight into the sea. A small Bedouin settlement has simple beach huts, and beyond it a shallow lagoon glows in every shade of blue.'],
      history: [
        'Mountains of red granite reach almost to the water here, and for a long time the only way in was on foot, by camel or by boat. That is why the coast stayed as it was when others were built up. Bedouin of the Muzeina tribe have their summer fishing camp here.',
        'The area has been protected since 1992 for its reefs, rare desert plants and animals such as the ibex. More than 160 kinds of plants have been counted, some of them found nowhere else in Egypt.',
        'Travellers found the shallow Blue Lagoon a little further north in the last twenty years, and kitesurfers love it. Local Bedouin run the boats, camels and camps, so most of your money stays with them.'
      ],
      religious: null,
      highlights: ['Coastal walk from the Blue Hole', 'Blue Lagoon', 'Night sky without lights'],
      hours: { summary: 'Daily in daylight; stay overnight in a camp', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A small reserve fee; boats and camels are extra', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'North of the Blue Hole; no normal road', transport: 'Boat, camel or a walk of about 2 hours from the Blue Hole' },
      bestTime: 'March – May and September – November', duration: 'A full day or one night',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Bring cash, water and a power bank.', 'Take all your rubbish back with you.']
    },
    {
      id: 'colored-canyon', name: 'Coloured Canyon', nativeName: 'الوادي الملون',
      region: 'south-sinai', city: 'Nuweiba', categories: ['nature'],
      coords: [29.1461, 34.5949], wiki: 'https://en.wikipedia.org/wiki/Coloured_Canyon',
      tagline: 'Striped rock walls, narrow enough to touch both sides.',
      overview: ['Water and wind have cut a winding canyon through sandstone with bands of red, yellow, purple and white. In places it is so narrow that you turn sideways, and there are a few easy scrambles.'],
      history: [
        'The sand was laid down by rivers and shallow seas hundreds of millions of years ago and pressed into stone. Water carrying iron and manganese ran through it and painted the bands of red, yellow, purple and white.',
        'Later the land rose and broke when the Red Sea opened. Rain that fell only now and then cut the narrow passage, in places hardly wider than one person. Flash floods still shape the canyon, so guides do not go in when rain is expected.',
        'The Bedouin of Nuweiba knew the place as a way through the mountains. Travellers on jeep tours made it known in the 1980s and 1990s, and it is now one of the best-known desert walks in Sinai.'
      ],
      religious: null,
      highlights: ['Natural colour patterns', 'Narrow passages', 'Jeep ride through Wadi Watir'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by the jeep or tour operator', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'In the mountains north-west of Nuweiba, about 30 minutes or more by four-wheel drive', transport: 'Four-wheel drive with a local guide' },
      bestTime: 'October – April', duration: 'Half a day, with 1–2 hours of walking',
      dress: 'Closed shoes, a hat and light layers.',
      tips: ['Check travel advice: governments may warn against inland areas of northern South Sinai.', 'Never enter if rain is forecast.']
    },
    {
      id: 'pharaohs-island-taba', name: 'Pharaoh\'s Island, Taba', nativeName: 'جزيرة فرعون بطابا',
      region: 'south-sinai', city: 'Taba', categories: ['heritage', 'coast'],
      coords: [29.4625, 34.8594], wiki: 'https://en.wikipedia.org/wiki/Pharaoh%27s_Island_(Gulf_of_Aqaba)',
      tagline: 'A castle on a coral island.',
      overview: ['A small fortress with round towers sits on a rocky island close to the shore, with the coasts of four countries around it. The reef below is good for snorkelling.'],
      history: [
        'The small island has the only good natural harbour in this part of the gulf. Ships may have stopped here already in the time of the pharaohs, on the way to the copper mines of Timna, and that is where the name comes from.',
        'The Crusader king Baldwin I reached the gulf in 1116, and a fort was built here to control the road between Cairo and Damascus and to tax pilgrims and traders. Saladin took the island about 1170 and made the walls stronger. In 1182 the Crusader lord Raynald of Châtillon tried to win it back and failed.',
        'The fort was later left empty when the governor moved to Aqaba. The Scottish artist David Roberts drew it in 1839, and his picture made it known in Europe.',
        'Egypt restored it in the 1980s. The nearby town of Taba was the last piece of Sinai to return to Egypt. That happened in March 1989, after a ruling by international judges.'
      ],
      religious: null,
      highlights: ['Restored towers and walls', 'View of Egypt, Israel, Jordan and Saudi Arabia', 'Coral reef'],
      hours: { summary: 'Daily about 9:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'An entry fee, plus the boat', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH) or Taba International Airport (TCP)', road: 'About 8 km south of Taba', transport: 'Short boat ride from the jetty opposite' },
      bestTime: 'October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Boats do not run in strong wind.', 'Check your government\'s travel advice for the Taba area.']
    },
    {
      id: 'nuweiba', name: 'Nuweiba', nativeName: 'نويبع',
      region: 'south-sinai', city: 'Nuweiba', categories: ['coast', 'nature'],
      coords: [29.03, 34.664], wiki: 'https://en.wikipedia.org/wiki/Nuweiba',
      tagline: 'Empty beaches and palm-leaf huts.',
      overview: ['The coast north and south of this small port is the quietest in Sinai, with simple beach camps between the mountains and the sea. It is a place to read, swim and do very little.'],
      history: [
        'Nuweiba lies on a wide plain where valleys from the mountains meet the sea. The Tarabin and Muzeina Bedouin live on either side of the town. The old fort at Tarabin was built in 1893 under Khedive Abbas Hilmi II on the ruins of an earlier one. Police guarded the coast and the well from there.',
        'In the years of Israeli occupation after 1967 a farming village stood here, and young travellers came to camp on the beach. Sinai returned to Egypt in 1982. Ferries to Aqaba in Jordan have sailed from here since the 1980s, with workers, pilgrims and trucks.',
        'Simple camps with huts of palm and bamboo spread along the coast to Taba in the 1990s. Many closed in the hard years after 2011, and some have opened again. The quiet beach and the view across to the mountains of Saudi Arabia are still the same.'
      ],
      religious: null,
      highlights: ['Beach camps of Ras Shitan', 'Tarabin fort', 'Ferry to Jordan'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Sharm El Sheikh International Airport (SSH)', road: 'About 70 km north of Dahab', transport: 'Coach or taxi from Dahab or Sharm El Sheikh' },
      bestTime: 'March – May and September – November', duration: '1–3 days',
      dress: 'Swimwear on the beach and boats; cover up in town.',
      tips: ['Many camps have limited electricity; bring cash and a torch.']
    },
    {
      id: 'shali-fortress-siwa', name: 'Shali Fortress, Siwa', nativeName: 'قلعة شالي بسيوة',
      region: 'western-desert', city: 'Siwa', categories: ['heritage'], featured: true,
      coords: [29.2013, 25.519], wiki: 'https://en.wikipedia.org/wiki/Siwa_Oasis',
      tagline: 'A town of salt and mud that melted in the rain.',
      overview: ['The ruined old town of Siwa rises above the market like a giant sandcastle. Its walls are made of kershef, blocks of salt, rock and mud. Paths climb to the top for a view over palms, lakes and dunes.'],
      history: [
        'The people of Siwa are Amazigh and speak their own language, Siwi. An old local book, the Siwa Manuscript, tells that after many raids only forty men were left. They built Shali around 1203 on this hill to protect themselves, and for centuries everyone lived inside the walls.',
        'They built with karshif, blocks of salt and mud from the lake shore. As families grew they could not build outward, so they built up, and houses stood five or six floors high above dark narrow lanes.',
        'Siwa ruled itself until soldiers of Muhammad Ali took it in 1820. After that it was safer, and people began to build houses below. Three days of heavy rain in 1926 melted so much of the salt walls that the last families moved out.',
        'Parts were restored with European Union support in the old way, and the fort reopened in November 2020. The old mosque with its chimney-like minaret is used again.'
      ],
      religious: null,
      highlights: ['Walk to the top at sunset', 'Old mosque with a chimney-like minaret', 'House of Siwa Museum nearby'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'Siwa is about 300 km south of Marsa Matruh and 10–12 hours from Cairo by road', transport: 'Coach from Cairo or Alexandria through Marsa Matruh; then bicycle, tuk-tuk or taxi in town' },
      bestTime: 'October – April', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Siwans speak their own Amazigh language as well as Arabic.', 'Dress modestly in town, and never photograph local women.']
    },
    {
      id: 'temple-of-the-oracle-siwa', name: 'Temple of the Oracle, Aghurmi', nativeName: 'معبد الوحي بأغورمي',
      region: 'western-desert', city: 'Siwa', categories: ['ancient'], featured: true,
      coords: [29.2049, 25.544], wiki: 'https://en.wikipedia.org/wiki/Oracle_of_Siwa',
      tagline: 'Where Alexander asked his secret question.',
      overview: ['On a rock above the palm groves stand the remains of the temple of Amun, whose oracle was famous across the ancient world. An old mosque and the ruined village of Aghurmi surround it.'],
      history: [
        'The temple was built under King Amasis in the 6th century BC for the god Amun. People asked a question, and the priests carried the statue of the god on a boat. The way it moved was the answer. Greeks believed in this oracle as much as in Delphi, and athletes and kings sent gifts.',
        'Herodotus tells that the Persian king Cambyses sent an army of 50,000 men to destroy it, and that the army vanished in a sandstorm. No certain trace of it has ever been found.',
        'Alexander the Great crossed the desert to come here in 331 BC. Writers say that his party got lost and that two ravens showed them the way. The priests greeted him as the son of the god. He told nobody what he had asked, only that he had heard what he wished to hear.',
        'By Roman times the oracle was almost forgotten. The village of Aghurmi grew around the temple on the rock, and its people stayed there until the 20th century. The second temple, Umm Ubayda, was blown up for its stone at the end of the 19th century.'
      ],
      religious: null,
      highlights: ['Chamber of the oracle', 'View over the palm groves', 'Old minaret of Aghurmi'],
      hours: { summary: 'Daily 9:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 120 for adults, EGP 60 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'About 4 km east of Siwa town', transport: 'Coach from Cairo or Alexandria through Marsa Matruh; then bicycle, tuk-tuk or taxi in town' },
      bestTime: 'Late afternoon; October – April', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['The ruined temple of Umm Ubayd is a few minutes away.']
    },
    {
      id: 'gebel-al-mawta', name: 'Gebel al-Mawta (Mountain of the Dead)', nativeName: 'جبل الموتى',
      region: 'western-desert', city: 'Siwa', categories: ['ancient'],
      coords: [29.2114, 25.525], wiki: 'https://en.wikipedia.org/wiki/Gebel_al-Mawta',
      tagline: 'A hill full of tombs.',
      overview: ['Hundreds of tombs are cut into this cone-shaped hill at the edge of town, like holes in a honeycomb. In the best of them, the tomb of Si-Amun, a bearded man is painted among Egyptian gods.'],
      history: [
        'Siwa was rich when its oracle was famous. From about the 6th century BC to Roman times its people were buried in this cone of rock, which is full of holes like a honeycomb. The name means mountain of the dead.',
        'The finest tomb belongs to Si-Amun, perhaps a Greek merchant who followed Egyptian beliefs. He is painted with a beard and curly hair, his son wears a Greek cloak, and the sky goddess Nut stands beside a tree. Another tomb shows crocodiles, which is rare in an oasis.',
        'In the Second World War Italian planes bombed Siwa, and families moved into the old tombs for shelter. While making space they broke into several painted rooms that nobody had known. The Egyptian archaeologist Ahmed Fakhry came to record them and to stop the damage.'
      ],
      religious: null,
      highlights: ['Tomb of Si-Amun', 'Tomb of the Crocodile', 'View over Siwa'],
      hours: { summary: 'Daily 9:00 – 17:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'EGP 120 for adults, EGP 60 for students', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'About 1.5 km north of the town centre', transport: 'Coach from Cairo or Alexandria through Marsa Matruh; then bicycle, tuk-tuk or taxi in town' },
      bestTime: 'Morning or sunset; October – April', duration: '45 minutes',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Ask the guardian to unlock the painted tombs.']
    },
    {
      id: 'cleopatra-spring-siwa', name: 'Cleopatra\'s Spring', nativeName: 'عين كليوباترا',
      region: 'western-desert', city: 'Siwa', categories: ['nature'],
      coords: [29.197, 25.5501],
      tagline: 'A round stone pool among the palms.',
      overview: ['Clear water bubbles up into a deep round pool in the middle of the date groves. Young Siwans dive in, and cafés under the trees serve fresh juice and dates.'],
      history: [
        'Siwa lives from some 200 springs, and each of them has belonged to certain gardens for centuries. Old rules say how many hours of water each family gets. This spring, also called Ain Juba, is one of the largest. A round stone basin was built around it.',
        'In the 5th century BC Herodotus wrote about a Fountain of the Sun near the temple of Amun that was cold at noon and warm at midnight, and it may be this one. In truth the water keeps the same temperature, and only the air around it changes.',
        'Despite its name, there is no proof that Cleopatra ever came. The name was probably given for visitors. In older days brides of Siwa came to bathe at springs in the palm gardens before the wedding.'
      ],
      religious: null,
      highlights: ['Swimming in the spring', 'Shady cafés', 'Bike ride through the palms'],
      hours: { summary: 'Always open', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'About 5 km east of Siwa town', transport: 'Coach from Cairo or Alexandria through Marsa Matruh; then bicycle, tuk-tuk or taxi in town' },
      bestTime: 'Early morning; October – April', duration: '1 hour',
      dress: 'Cover up when you swim; women usually wear a T-shirt and trousers over swimwear.',
      tips: ['Combine it with the Oracle temple by bicycle.']
    },
    {
      id: 'siwa-salt-lakes', name: 'Siwa Salt Lakes', nativeName: 'بحيرات الملح في سيوة',
      region: 'western-desert', city: 'Siwa', categories: ['nature'], featured: true,
      coords: [29.204, 25.6147],
      tagline: 'Float like a cork in turquoise pools.',
      overview: ['Long rectangular pools, left by salt mining, are filled with water so clear and blue that it does not look real. The water is so salty that you cannot sink.'],
      history: [
        'Siwa lies below the level of the sea, and its water has no way out. In the heat the lakes dry at the edges and leave thick crusts of salt. In ancient times this salt was so pure that it was sent to the temples of Egypt and as a gift to the kings of Persia.',
        'People of the oasis have always used it. They built their houses with salt blocks, and today craftsmen make lamps and bowls from it. Large amounts are also dug for sale abroad, where salt is spread on icy roads.',
        'The bright turquoise pools are the trenches left by this digging, filled again with water. They became famous through travellers\' photos in the last ten years. So much salt is in them that you float without moving.'
      ],
      religious: null,
      highlights: ['Floating in the pools', 'White salt banks', 'Salt crafts'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free, or a small local fee', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'East of Siwa town, 20–40 minutes by road depending on the pool', transport: 'Tuk-tuk, taxi or tour from Siwa' },
      bestTime: 'Midday, when the colour is strongest; October – April', duration: '1–2 hours',
      dress: 'Modest swimwear and water shoes.',
      tips: ['Keep the water out of your eyes, and do not go in with cuts.', 'Rinse at a fresh spring afterwards.']
    },
    {
      id: 'fatnas-island-siwa', name: 'Fatnas Island', nativeName: 'جزيرة فطناس',
      region: 'western-desert', city: 'Siwa', categories: ['nature'],
      coords: [29.1911, 25.481],
      tagline: 'Tea and sunset beside a salt lake.',
      overview: ['A causeway leads to a small palm grove at the edge of Lake Siwa. People gather in the late afternoon for mint tea and one of the best sunsets in the desert.'],
      history: [
        'The palm gardens here belong to local families. Dates and olives have been the wealth of Siwa for as long as anyone can remember, and its olive oil and dates are still sold all over Egypt. A spring among the trees gives fresh water in the middle of the salt lake.',
        'The level of the lake rises and falls with the water that drains from Siwa\'s fields, so the island is not always an island. A road on a bank of earth now leads across. Since many new wells were drilled from the 1980s on, too much drainage water has been harming trees in low places, and the state has been closing wells and building canals.'
      ],
      religious: null,
      highlights: ['Sunset over the lake', 'Palm garden café'],
      hours: { summary: 'Daily until after sunset', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; order a drink at the café', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'About 6 km west of Siwa town', transport: 'Coach from Cairo or Alexandria through Marsa Matruh; then bicycle, tuk-tuk or taxi in town' },
      bestTime: 'An hour before sunset', duration: '1–1.5 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Mosquitoes come out at dusk.']
    },
    {
      id: 'great-sand-sea-siwa', name: 'Great Sand Sea', nativeName: 'بحر الرمال الأعظم',
      region: 'western-desert', city: 'Siwa', categories: ['nature', 'entertainment'],
      coords: [29.13, 25.4], wiki: 'https://en.wikipedia.org/wiki/Great_Sand_Sea',
      tagline: 'Dunes to the horizon, with a hot spring in the middle.',
      overview: ['The third largest area of dunes on Earth begins at the edge of Siwa. Jeep drivers race up and down the slopes, stop for sandboarding and swim with you in Bir Wahed, a hot pool among the dunes.'],
      history: [
        'The dunes cover about 72,000 square kilometres of Egypt and Libya. Some of them run in straight lines for more than 100 kilometres and are as high as a tall building. Under the sand are shells and bones of an ancient sea.',
        'The German explorer Gerhard Rohlfs gave the sea of sand its name during his journey of 1874. His camels could not cross the high dunes, and his party nearly died of thirst before rare rain saved them. They then turned north and reached Siwa.',
        'In the south lie pieces of yellow natural glass about 29 million years old, made when something from space hit the desert. The scarab in a famous chest ornament of Tutankhamun was cut from it.',
        'In the 1930s explorers such as Ralph Bagnold learned to drive cars over the dunes. In the Second World War the Long Range Desert Group used this skill to appear far behind the enemy lines, with Siwa as one of its bases.'
      ],
      religious: null,
      highlights: ['Jeep ride over the dunes', 'Bir Wahed hot spring', 'Fossil shells', 'Sunset and camp fire'],
      hours: { summary: 'Trips by arrangement, usually from about 14:00 until after sunset', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Set by local jeep operators, plus a permit', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Marsa Matruh Airport (MUH), mainly in summer, or Cairo (CAI)', road: 'Starts a few kilometres south-west of Siwa', transport: 'Four-wheel drive with a licensed local driver' },
      bestTime: 'October – April', duration: 'Half a day, or overnight',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Foreigners need a permit. Your operator arranges it, so give your passport a day or two ahead.', 'Never drive in alone: the Libyan border area is closed.']
    },
    {
      id: 'white-desert', name: 'White Desert National Park', nativeName: 'محمية الصحراء البيضاء',
      region: 'western-desert', city: 'Farafra', categories: ['nature'], featured: true,
      coords: [27.37, 28.17], wiki: 'https://en.wikipedia.org/wiki/White_Desert_National_Park',
      tagline: 'Chalk mushrooms under a sky full of stars.',
      overview: ['Wind has carved white chalk into mushrooms, domes and animals that glow pink at sunset and look like snow under the moon. Most people camp for one night, and desert foxes often visit the fire.'],
      history: [
        'This was a seabed about 80 million years ago. The chalk is made of countless tiny sea creatures, and with sharp eyes you can find shells in the sand. When the sea went back, wind and rare rain cut away the soft parts and left towers, mushrooms and shapes like animals.',
        'Thousands of years ago the land was green enough for hunters. They left stone tools and drawings of animals in a cave. Later caravans between Farafra and Bahariya stopped at the small springs, and there are traces from Roman times near them.',
        'Bedouin and oasis drivers began to bring campers in the 1980s. The area became a protected reserve in 2002, because cars were breaking the soft chalk. For some years camping was stopped or needed special permits, so ask for the present rules before you travel.'
      ],
      religious: null,
      highlights: ['Mushroom and Chicken rocks', 'Camping under the stars', 'Desert foxes', 'Agabat valley'],
      hours: { summary: 'Trips by arrangement', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'A park fee, paid through your tour', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'Between Bahariya and Farafra, about 5–6 hours from Cairo', transport: 'Coach to Bahariya, then a four-wheel drive with a licensed guide' },
      bestTime: 'October – April', duration: 'One or two nights',
      dress: 'Warm clothes for the night; it can come close to freezing in winter.',
      tips: ['The UK government says visitors must get a permit in advance and use an official guide. Book early so that there is time.', 'Take your rubbish with you and do not climb on the rocks.']
    },
    {
      id: 'black-desert-crystal-mountain', name: 'Black Desert & Crystal Mountain', nativeName: 'الصحراء السوداء وجبل الكريستال',
      region: 'western-desert', city: 'Bahariya', categories: ['nature'],
      coords: [27.6617, 28.4301], wiki: 'https://en.wikipedia.org/wiki/Black_Desert_(Egypt)',
      tagline: 'Small black volcanoes and a ridge that sparkles.',
      overview: ['South of Bahariya, cone-shaped hills are covered with black stones over orange sand. Further on, a low ridge beside the road is full of glittering crystals, with a natural arch.'],
      history: [
        'The black stones are remains of old volcanic activity. Hot rock pushed up through the sandstone and limestone some 20 million years ago. The hard dark layer on top of the hills broke slowly and covered the yellow sand below with black gravel.',
        'The crystals of the so-called Crystal Mountain are mostly calcite and barite, and not quartz as many people think. They formed when hot water full of minerals ran through cracks in the rock. Road builders are said to have uncovered the small hill, with its natural arch, when the road between the oases was made.',
        'Please take nothing with you. Many crystals have already been broken off by visitors, and the place is part of the landscape that the reserve was made to protect.'
      ],
      religious: null,
      highlights: ['Climb a black hill for the view', 'Crystal Mountain arch', 'Stop on the way to the White Desert'],
      hours: { summary: 'Daily in daylight, usually as part of a desert trip', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free; seen with a guided desert trip', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'On the road between Bahariya and Farafra', transport: 'Four-wheel drive with a licensed guide' },
      bestTime: 'October – April', duration: '1–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Do not take crystals home; it is illegal and ruins the place.', 'A permit and an official guide are needed in this area.']
    },
    {
      id: 'bahariya-oasis', name: 'Bahariya Oasis', nativeName: 'الواحات البحرية',
      region: 'western-desert', city: 'Bahariya', categories: ['nature', 'ancient'],
      coords: [28.3481, 28.863], wiki: 'https://en.wikipedia.org/wiki/Bahariya_Oasis',
      tagline: 'Hot springs, palm gardens and golden mummies.',
      overview: ['The nearest big oasis to Cairo is the starting point for desert trips. In its main town, Bawiti, you can bathe in hot springs, see tombs painted in strong colours and look at a few of the famous golden mummies.'],
      history: [
        'Bahariya was known for its wine in ancient times and lay on the caravan road between the Nile and Libya. The governor Amenhotep Huy had a tomb here around 1300 BC. In the 26th dynasty, about 550 BC, rich traders such as Zed-Amun-ef-ankh and his son Bannentiu were buried in rooms with colours that still shine.',
        'A small temple here bears the name of Alexander the Great. Ahmed Fakhry, the archaeologist who loved the oases most, recorded these places from 1938 on.',
        'In 1996 a donkey\'s leg broke through the roof of a tomb, by the usual story, and a huge cemetery of Greek and Roman times came to light. Zahi Hawass made it known in 1999 as the Valley of the Golden Mummies. Many of the dead wear gilded masks, and experts think that thousands still lie in the sand. A few are shown in the museum in Bawiti.',
        'An asphalt road from Cairo was finished in the 1970s, and iron mines and desert tours brought work to the oasis.'
      ],
      religious: null,
      highlights: ['Golden mummies display', 'Tombs of Zed-Amun-ef-ankh and Bannentiu', 'Hot springs', 'English Mountain'],
      hours: { summary: 'Antiquities sites about 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'EGP 400 for adults and EGP 200 for students since October 2026; ask in Bawiti which sites it covers', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 370 km south-west of Cairo', transport: 'Coach from Cairo, about 5 hours' },
      bestTime: 'October – April', duration: '1 day, or 2–3 with the deserts',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Foreign visitors need a permit for the area; your hotel or guide can arrange it.', 'The road from here to Siwa is closed.']
    },
    {
      id: 'al-qasr-dakhla', name: 'Al-Qasr, Dakhla Oasis', nativeName: 'قرية القصر بالداخلة',
      region: 'western-desert', city: 'Dakhla', categories: ['heritage', 'religious'],
      coords: [25.696, 28.883], wiki: 'https://en.wikipedia.org/wiki/Dakhla_Oasis',
      tagline: 'A medieval mud-brick town, still standing.',
      overview: ['Narrow covered lanes lead between tall mud-brick houses with carved wooden beams over the doors. A mosque, a school, a mill and a potters\' quarter show how a whole desert town worked.'],
      history: [
        'The Romans had a fort here to guard the edge of the desert. Archaeologists found a part of its thick wall under the houses in 2006. In the 12th century, under the Ayyubids, a new town grew on top of it, and it became the main town of the oasis.',
        'The mud-brick minaret of the Nasr el-Din mosque, 21 metres high, is from that time. The lanes were roofed against the sun and could be closed with gates at night. Each quarter belonged to one large family.',
        'Beams of acacia wood over the doors carry verses of the Qur\'an, the name of the owner and the builder, and the year. The oldest are from the 16th century. Blocks with hieroglyphs from old temples were used in some doorways. There was a court, a school, a mill and a smithy.',
        'In the 20th century most families moved to new houses outside. A Dutch project led by Fred Leemhuis restored many buildings from 2002 on, and a small museum of village life was opened in one of them.'
      ],
      religious: null,
      highlights: ['Covered lanes', 'Ayyubid minaret', 'Carved acacia door beams', 'Ethnographic museum'],
      hours: { summary: 'Daily in daylight', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: false, price: 'Free or a small fee; tips for the guide', how: ['No ticket is needed.'], links: [] },
      gettingThere: { airport: 'Cairo International Airport (CAI)', road: 'About 30 km north-west of Mut, the main town of Dakhla', transport: 'Coach from Cairo to Mut, about 12 hours, then a taxi' },
      bestTime: 'October – April', duration: '1.5–2 hours',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['Roman tombs at Muzawwaqa and the temple of Deir el-Haggar are close by.']
    },
    {
      id: 'hibis-temple-kharga', name: 'Temple of Hibis, Kharga', nativeName: 'معبد هيبس بالخارجة',
      region: 'western-desert', city: 'Kharga', categories: ['ancient'],
      coords: [25.4766, 30.5558], wiki: 'https://en.wikipedia.org/wiki/Temple_of_Hibis',
      tagline: 'The best-kept Persian-period temple in Egypt.',
      overview: ['This temple of Amun stands among palms, with an avenue of sphinxes and walls full of unusual gods. On one of them a winged Seth fights a giant snake in bright blue and yellow.'],
      history: [
        'Hibis was the capital of the oasis and stood where desert roads met. The temple was probably begun under King Psamtik II of the 26th dynasty, around 590 BC, on the site of an older one. Persia conquered Egypt in 525 BC, and King Darius I had the temple decorated about 500 BC. It is the best-preserved temple left from the time of Persian rule.',
        'Darius is shown as a pharaoh giving gifts to Amun. The inner room has pictures of hundreds of gods from all over Egypt, like a catalogue. On one wall a winged god with the head of a falcon kills a snake. Some have compared it with later pictures of Saint George.',
        'The last Egyptian kings added columns in front. Later a church was built at the side of the temple. The Metropolitan Museum of New York dug here and recorded the walls from 1909 on.',
        'Rising water threatened the temple, and a plan to move it was given up. It was strengthened where it stands and reopened in the 2010s.'
      ],
      religious: null,
      highlights: ['Painted relief of Seth and the serpent', 'List of hundreds of gods in the sanctuary', 'Sphinx avenue'],
      hours: { summary: 'Daily about 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'About EGP 180 for adults, EGP 90 for students; not confirmed for 2027', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Assiut International Airport (ATZ); Kharga has very few flights', road: '2 km north of Kharga city', transport: 'Coach from Cairo or Asyut, then a taxi' },
      bestTime: 'October – April', duration: '1 hour',
      dress: 'Modest, comfortable clothes and a hat.',
      tips: ['See it together with Bagawat, 1 km away.']
    },
    {
      id: 'bagawat-necropolis', name: 'Bagawat Cemetery, Kharga', nativeName: 'جبانة البجوات',
      region: 'western-desert', city: 'Kharga', categories: ['religious', 'ancient'],
      coords: [25.485, 30.555], wiki: 'https://en.wikipedia.org/wiki/El_Bagawat',
      tagline: 'A ghost town of early Christian chapels.',
      overview: ['More than 250 small mud-brick chapels with domes line streets on a desert hill, like a town without people. In two of them the ceilings are painted with Noah\'s ark, Moses, Daniel and Adam and Eve.'],
      history: [
        'It is one of the oldest and best-kept Christian cemeteries in the world, used mainly from the 3rd to the 7th century. There are 263 small chapels of mud brick, many with domes, standing in rows like the streets of a town. Before the Christians, people of the old religion were buried on the same hill.',
        'The Roman emperors used the far oasis as a place of exile. Bishop Athanasius may have spent time here, and Nestorius, the patriarch of Constantinople whose teaching split the Church, was sent to Kharga in the 430s.',
        'The Chapel of the Exodus and the Chapel of Peace have some of the earliest large Bible scenes in Egypt. In the first, Moses leads his people out of Egypt with Pharaoh\'s army behind them. In the second, Adam and Eve, Noah\'s ark and Daniel stand around figures of Peace, Justice and Prayer.',
        'Travellers left Coptic, Arabic and modern writings on the walls. The dry air of the desert has kept both the buildings and the colours for some 1,600 years.'
      ],
      religious: null,
      highlights: ['Chapel of the Exodus', 'Chapel of Peace', 'View over the oasis'],
      hours: { summary: 'Daily about 8:00 – 16:00', note: 'Hours change in Ramadan and on holidays. Check before you go.' },
      tickets: { required: true, price: 'About EGP 100–150; not confirmed for 2027', how: ['Buy the ticket at the entrance. Bring a bank card, because many sites no longer take cash.'], links: [{ label: 'Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg' }] },
      gettingThere: { airport: 'Assiut International Airport (ATZ); Kharga has very few flights', road: '3 km north of Kharga city', transport: 'Coach from Cairo or Asyut, then a taxi' },
      bestTime: 'October – April', duration: '1 hour',
      dress: 'Modest: shoulders and knees covered.',
      tips: ['Ask the guardian to open the painted chapels.']
    }
  ]
});
