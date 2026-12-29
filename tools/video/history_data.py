"""What the country-history videos of Türkiye and the UAE show (history_country.py draws it).

The spoken words are in <country>-history-full.json (wide) and <country>-history-short.json (Short), one list per scene, same keys as here.
Every date was checked before it went in; where sources differ the narration says "around" or "is said to". The videos are called
"The story of ...": they are a short overview, not a complete history.

scene = dict(
  y = big year or era, h = title, sub = second line, yc = colour of the year,
  tl = (from, to) on the timeline (none before the first year of TL),
  pins = [(spot id or (lat, lon), label, when, side, colour)]      when = seconds, or (sentence, seconds after it)
  route = [spot ids or (lat, lon)], photo = [(spot id/file, words on the photo, sentence, seconds after it), ...]
  chips = [(text, sentence, seconds after it)], cards = [(year, text, sentence, seconds after it)], fill = True (the whole country shaded), derrick = place)
"""
AMBER = (232, 140, 40); RED = (214, 88, 64); WHITE = (255, 255, 255)

TURKEY = dict(
    file='turkey-history', title=['TÜRKİYE'], story='The Story of a Land Between Continents', native='Where Europe meets Asia', places='Türkiye', cover='History of Türkiye',
    TL=[1071, 1299, 1326, 1453, 1520, 1856, 1915, 1919, 1923, 1934, 1952, 1973, 1985, 2022], start='1071',
    scenes=dict(
        gobekli=dict(y='9600 BCE', h='The first monuments', sub='Göbekli Tepe, near Şanlıurfa', pins=[('gobekli-tepe', 'Göbekli Tepe', .5, 'l', None)], photo=[('gobekli-tepe/e2', 'Göbekli Tepe', 1, 0)]),
        catal=dict(y='7400 BCE', h='A town without streets', sub='Çatalhöyük, on the Konya plain', pins=[('catalhoyuk', 'Çatalhöyük', .5, 'r', None)], photo=[('catalhoyuk/e2', 'Çatalhöyük', 1, 0)]),
        hittite=dict(y='1650 BCE', h='The Hittite Empire', sub='Hattusa, a capital in the hills', pins=[('hattusa', 'Hattusa', .5, 'r', None)], chips=[('1259 BCE · Peace treaty with Egypt', 1, .3)]),
        troy=dict(y='Troy', h='A city of legend', sub='Destroyed around 1180 BCE', pins=[('troy', 'Troy', .5, 'r', None)], photo=[('troy/e4', 'Ruins of Troy', 0, 3.2), ('troy/e2', 'A modern wooden horse, Troy', 1, 0)]),
        lydia=dict(y='Iron Age', h='Midas and the first coins', sub='The kingdoms of Phrygia and Lydia', pins=[('gordion', 'Gordion', .5, 'r', None), ('sardis', 'Sardis', (1, .3), 'r', AMBER)], chips=[('546 BCE · Persia takes Sardis', 2, 0)]),
        rome=dict(y='Greece & Rome', h='The great cities', sub='Ephesus, Pergamon and many more', pins=[('ephesus', 'Ephesus', (1, .1), 'r', None), ('pergamon', 'Pergamon', (1, .5), 'r', None)], photo=[('ephesus/e1', 'Library of Celsus, Ephesus', 1, 1.6)], chips=[('333 BCE · Alexander the Great', 0, 1.0)]),
        nemrut=dict(y='1st c. BCE', h='Giants on the mountain', sub='The tomb of King Antiochus I', pins=[('mount-nemrut', 'Mount Nemrut', .5, 'l', None)], photo=[('mount-nemrut/e2', 'Mount Nemrut', 0, 3.0)]),
        byzantium=dict(y='330 CE', h='Constantinople', sub='The new capital of the Roman Empire', pins=[('hagia-sophia', 'Constantinople', .5, 'r', None)], photo=[('hagia-sophia/e1', 'Inside Hagia Sophia, Istanbul', 1, .4)], chips=[('532–537 · Hagia Sophia is built', 1, .4)]),
        cappadocia=dict(y='Cappadocia', h='A land carved in rock', sub='Churches and underground towns', pins=[('cappadocia-goreme', 'Göreme', .5, 'r', None)], photo=[('cappadocia-goreme/e3', 'Cappadocia', 0, 2.6)]),
        seljuk=dict(y='1071', h='The Seljuk Turks arrive', sub='The Battle of Manzikert', tl=(1071, 1071), pins=[((39.14, 42.54), 'Manzikert', .5, 'l', AMBER), ('mevlana-konya', 'Konya', (1, .3), 'r', None)], route=([(39.14, 42.54), (39.0, 37.5), 'mevlana-konya'], 1, 0, 2.0),
                    photo=[('mevlana-konya/e1', 'Mevlana Museum, Konya', 2, 0)], chips=[('Konya · Seljuk capital', 1, .4)]),
        osman=dict(y='1299', h='The first Ottomans', sub='A small state grows under Osman', tl=(1071, 1326), pins=[('bursa-cumalikizik', 'Bursa', (1, .3), 'r', None), ('selimiye-mosque', 'Edirne', (2, .2), 'r', AMBER)], chips=[('1326 · Bursa', 1, .4), ('1360s · Edirne', 2, .2)]),
        conquest=dict(y='1453', h='Constantinople falls', sub='Sultan Mehmed II takes the city', tl=(1326, 1453), pins=[('hagia-sophia', 'Constantinople', .4, 'r', None)], photo=[('topkapi-palace/e4', 'Topkapı Palace, Istanbul', 2, 0)], chips=[('29 May 1453', 0, .6)]),
        suleyman=dict(y='1520', h='Süleyman the Magnificent', sub='The empire at its height', tl=(1453, 1520), pins=[('suleymaniye-mosque', 'Istanbul', .4, 'r', None)], photo=[('suleymaniye-mosque/e1', 'Süleymaniye Mosque, Istanbul', 1, .3)], chips=[('Architect · Mimar Sinan', 1, .4)]),
        palace=dict(y='1856', h='A palace on the Bosphorus', sub='Dolmabahçe replaces Topkapı', tl=(1520, 1856), pins=[('dolmabahce-palace', 'Dolmabahçe', .4, 'r', None)], photo=[('dolmabahce-palace/e1', 'Dolmabahçe Palace, Istanbul', 0, 2.0)]),
        gallipoli=dict(y='1915', h='Gallipoli', sub='The First World War reaches the Dardanelles', yc=RED, tl=(1856, 1915), pins=[('gallipoli', 'Gallipoli', .4, 'r', RED)], photo=[('gallipoli/e1', 'A soldier’s letter home', 1, .2)], chips=[('Allied troops leave · January 1916', 1, .5)]),
        independence=dict(y='1919', h='The War of Independence', sub='Mustafa Kemal lands at Samsun', yc=AMBER, tl=(1915, 1919), pins=[((41.29, 36.33), 'Samsun', (1, .3), 'l', AMBER), ('anitkabir', 'Ankara', (2, .1), 'r', None)], route=([(41.29, 36.33), (40.65, 35.83), (39.75, 37.02), (39.9, 41.27), (39.75, 37.02), 'anitkabir'], 1, 1.0, 4.0),
                          chips=[('May 1919 · Samsun', 1, .3), ('November 1922 · The sultanate ends', 2, .2)]),
        republic=dict(y='1923', h='The Republic of Türkiye', sub='Proclaimed on 29 October 1923', fill=True, tl=(1919, 1923), pins=[('anitkabir', 'Ankara, the capital', (1, .1), 'r', None)], photo=[('anitkabir/e4', 'Anıtkabir, Atatürk’s mausoleum, Ankara', 2, 0)]),
        reforms=dict(y='Reforms', h='A new way of life', sub=None, fill=True, tl=(1923, 1952), pins=[('anitkabir', 'Ankara', .3, 'r', None)],
                     cards=[('1928', 'The Latin alphabet', 0, .2), ('1934', 'Women vote for parliament', 1, .2), ('1950', 'Voters change the government', 2, .2), ('1952', 'Türkiye joins NATO', 3, .1)]),
        bridge=dict(y='1973', h='Two continents, one bridge', sub='The first bridge over the Bosphorus', fill=True, tl=(1952, 1973), pins=[('bosphorus-cruise', 'The Bosphorus', .4, 'r', None)], photo=[('bosphorus-cruise/e3', 'Istanbul and the Bosphorus from the air', 0, 2.4)]),
        unesco=dict(kind='unesco', tl=(1973, 1985)),
        name=dict(y='2022', h='Türkiye, to the world', sub='The United Nations uses the country’s own name', fill=True, tl=(1985, 2022), pins=[('anitkabir', None, .3, 'r', None)]),
        today=dict(kind='today', y='Today', h='A museum without walls', stats=[(7, 'Regions'), (81, 'Provinces'), ('unesco', 'UNESCO sites'), ('places', 'places on GoSpotGuide')]),
    ),
    labels=dict(gobekli='9600 BCE: Göbekli Tepe', catal='Çatalhöyük, a town without streets', hittite='The Hittites', troy='Troy', lydia='Midas and the first coins', rome='Greek and Roman cities', nemrut='Mount Nemrut',
                byzantium='330: Constantinople', cappadocia='Cappadocia', seljuk='1071: The Seljuks', osman='1299: The first Ottomans', conquest='1453: The conquest of Constantinople', suleyman='1520: Süleyman the Magnificent',
                palace='1856: Dolmabahçe Palace', gallipoli='1915: Gallipoli', independence='1919: The War of Independence', republic='1923: The Republic', reforms='Reforms, 1928 to 1952', bridge='1973: The Bosphorus Bridge',
                unesco='UNESCO World Heritage Sites', name='2022: The name Türkiye', today='Türkiye today', end='Sources'),
    sources=['Wikipedia', 'UNESCO World Heritage Centre', 'Daily Sabah, Türkiye Today', 'NATO'],
    yt=dict(title='History of Türkiye (Turkey): From Göbekli Tepe to Today',
            titles=['History of Türkiye (Turkey): From Göbekli Tepe to Today', 'How Türkiye Was Born: Hittites, Byzantines, Ottomans and the Republic', '11,000 Years of Turkey in One Video: Troy, Constantinople, Atatürk'],
            sum='The story of Türkiye: the stone pillars of Göbekli Tepe, the Hittites and Troy, Ephesus and Constantinople, the Seljuks and the Ottoman sultans, the War of Independence, the Republic of 1923 and the heritage sites you can visit today.',
            tags=['History of Turkey', 'History of Türkiye', 'Turkey history', 'Türkiye tarihi', 'Turkish history', 'Ottoman Empire', 'Byzantine Empire', 'Constantinople 1453', 'Göbekli Tepe', 'Hittites', 'Troy', 'Ephesus', 'Hagia Sophia', 'Atatürk',
                  'Republic of Turkey 1923', 'Seljuk Empire', 'Anatolia history', 'UNESCO Turkey', 'Turkey documentary', 'Turkey explained', 'Turkey travel', 'GoSpotGuide'],
            hashes='#Türkiye #TurkeyHistory #Ottoman #Istanbul #Anatolia', shorts='Türkiye: 11,000 Years in One Minute #Shorts', shash='#Türkiye #TurkeyHistory #Shorts', title_ar='', desc_ar='',
            comment='Which part of Türkiye’s history should we cover next? Tell us 👇', pics=['ephesus/e1', 'mount-nemrut/e2', 'dolmabahce-palace/e1'], hook='FROM GÖBEKLI TEPE TO TODAY', label='11,000 years', native='Türkiye Tarihi'))

UAE = dict(
    file='uae-history', title=['UNITED ARAB', 'EMIRATES'], story='The Story of Seven Emirates', native='الإمارات العربية المتحدة', places='the United Arab Emirates', cover='History of the UAE',
    TL=[1507, 1633, 1793, 1820, 1833, 1853, 1892, 1932, 1958, 1971, 1985, 2010, 2021, 2022], start='1507',
    scenes=dict(
        faya=dict(y='120,000', h='years ago: the first people', sub='Jebel Faya, in Sharjah', pins=[('mleiha-faya', 'Jebel Faya', .5, 'l', None)], photo=[('mleiha-faya/2', 'The desert near Mleiha, Sharjah', 1, 0)], chips=[('UNESCO World Heritage · 2025', 1, .3)]),
        marawah=dict(y='6000 BCE', h='Stone houses and a pearl', sub='An island village, 8,000 years old', pins=[((24.29, 53.29), 'Marawah Island', .5, 'r', None)], chips=[('The oldest known natural pearl', 1, .3)]),
        hafit=dict(y='3200 BCE', h='Tombs below the mountain', sub='Jebel Hafit, near Al Ain', pins=[('jebel-hafit-desert-park', 'Jebel Hafit', .5, 'l', None)], photo=[('jebel-hafit-desert-park/2', 'A Hafit tomb, near Al Ain', 0, 3.0)]),
        nar=dict(y='2600 BCE', h='The copper traders', sub='The Umm an-Nar culture', pins=[((24.44, 54.51), 'Umm an-Nar', .5, 'l', None), ('hili-archaeological-park', 'Hili', (1, .2), 'l', AMBER)], photo=[('mleiha-faya/3', 'Umm an-Nar tomb, Mleiha', 1, .6)]),
        falaj=dict(y='1000 BCE', h='Water under the ground', sub='The falaj brings the oasis to life', pins=[('al-ain-oasis', 'Al Ain', .5, 'l', None)], photo=[('al-ain-oasis/3', 'Date palms, Al Ain Oasis', 1, 0)]),
        mleiha=dict(y='300 BCE', h='A rich caravan town', sub='Mleiha, and Ed-Dur on the coast', pins=[('mleiha-faya', 'Mleiha', .5, 'r', None), ('ed-dur', 'Ed-Dur', (1, .3), 'l', AMBER)], photo=[('ed-dur/2', 'The temple at Ed-Dur', 1, .6)]),
        islam=dict(y='7th century', h='A new faith', sub='Islam reaches the coast', pins=[('sir-bani-yas-island', 'Sir Bani Yas', (1, .3), 'r', AMBER)], photo=[('sir-bani-yas-island/3', 'Monastery remains, Sir Bani Yas', 1, .8)]),
        julfar=dict(y='14th–16th c.', h='The port of Julfar', sub='Trade as far as China', pins=[('julfar', 'Julfar', .5, 'l', None)], chips=[('Ahmad ibn Majid · navigator', 1, .3)]),
        portugal=dict(y='1507', h='The Portuguese arrive', sub='Khor Fakkan is attacked', yc=RED, tl=(1507, 1633), pins=[((25.339, 56.356), 'Khor Fakkan', .5, 'l', RED), ('julfar', 'Julfar', (1, .2), 'l', None)], chips=[('1633 · Driven out of Julfar and Dibba', 1, .4)]),
        tribes=dict(y='18th century', h='Two great powers', sub='The Bani Yas and the Al Qasimi', tl=(1633, 1793), pins=[('qasr-al-hosn', 'Abu Dhabi', .5, 'l', None), ('dhayah-fort', 'Ras Al Khaimah', (1, .2), 'l', AMBER), ('al-hisn-sharjah-fort', 'Sharjah', (1, .8), 'l', AMBER)], photo=[('qasr-al-hosn/2', 'Qasr Al Hosn, Abu Dhabi', 0, 3.0, 1)]),
        truce=dict(y='1820–1892', h='The Trucial States', sub=None, tl=(1793, 1892), pins=[('al-hisn-sharjah-fort', None, .3, 'r', None)], photo=[],
                   cards=[('1820', 'A treaty with Britain', 0, 2.0), ('1853', 'A lasting truce at sea', 1, .2), ('1892', 'Britain runs foreign affairs', 2, .2)]),
        dubai=dict(y='1833', h='A family settles by the Creek', sub='The Al Maktoum in Dubai', tl=(1820, 1833), pins=[('dubai-creek-abra', 'Dubai Creek', .5, 'l', None)], photo=[('dubai-creek-abra/4', 'Dubai Creek today', 1, 0)]),
        pearls=dict(y='Pearls', h='Riches from the sea', sub='Months of diving every summer', yc=AMBER, tl=(1892, 1932), pins=[('al-jazirah-al-hamra', 'Al Jazirah Al Hamra', .5, 'l', AMBER)], photo=[('al-jazirah-al-hamra/2', 'Al Jazirah Al Hamra', 0, 3.4)], chips=[('1930s · The trade collapses', 1, .3)]),
        oil=dict(y='1958', h='Oil under the sea', sub='Found at Umm Shaif, off Abu Dhabi', yc=AMBER, tl=(1932, 1958), derrick=(25.21, 53.21), pins=[((25.21, 53.21), 'Umm Shaif', .5, 'r', AMBER)], chips=[('July 1962 · The first export', 1, .2), ('1966 · Oil found off Dubai', 2, .2)]),
        zayed=dict(y='1966', h='Sheikh Zayed', sub='Ruler of Abu Dhabi, and builder of a nation', tl=(1958, 1966), pins=[('qasr-al-hosn', 'Abu Dhabi', .4, 'l', None)], photo=[('founders-memorial-abu-dhabi/1', 'The Founder’s Memorial, Abu Dhabi', 0, 2.6)], chips=[('1968 · Britain says it will leave', 1, .3)]),
        union=dict(y='1971', h='The Union', sub='2 December 1971', fill=True, tl=(1966, 1971), pins=[('qasr-al-hosn', None, .6, 'l', None), ('dubai-creek-abra', None, .8, 'l', None), ('al-hisn-sharjah-fort', None, 1.0, 'l', None), ('sheikh-zayed-mosque-ajman', None, 1.2, 'l', None), ('ed-dur', None, 1.4, 'l', None), ((25.13, 56.33), None, 1.6, 'l', None), ('dhayah-fort', 'Ras Al Khaimah', (2, .3), 'l', AMBER)],
                   chips=[('First President · Sheikh Zayed', 1, .3), ('10 February 1972 · Seven emirates', 2, .3)]),
        growth=dict(y='1985–2010', h='From desert to skyline', sub='Airlines, ports and towers', fill=True, tl=(1971, 2010), pins=[('burj-khalifa', 'Dubai', .4, 'l', None)], photo=[('burj-khalifa/1', 'Burj Khalifa, Dubai', 1, .4)], chips=[('1985 · Emirates airline', 0, .4), ('4 January 2010 · Burj Khalifa', 1, .4)]),
        space=dict(y='2021', h='To Mars, and to Expo', sub='The Hope probe reaches Mars', fill=True, tl=(2010, 2021), pins=[('expo-city-dubai', 'Expo 2020', (1, .3), 'l', None)], photo=[('expo-city-dubai/1', 'Al Wasl Plaza, Expo City Dubai', 1, .6)], chips=[('9 February 2021 · Mars orbit', 0, .6)]),
        culture=dict(y='Culture', h='A home for museums', sub='Louvre Abu Dhabi opened in 2017', fill=True, tl=(2021, 2021), pins=[('louvre-abu-dhabi', 'Saadiyat Island', .4, 'l', None)], photo=[('louvre-abu-dhabi/2', 'Louvre Abu Dhabi', 0, 1.8), ('museum-of-the-future/2', 'Museum of the Future, Dubai', 1, 0)]),
        unesco=dict(kind='unesco', tl=(2021, 2022)),
        today=dict(kind='today', y='Today', h='Old roots, new horizons', stats=[(7, 'Emirates'), ('unesco', 'UNESCO sites'), (1971, 'Year of the Union'), ('places', 'places on GoSpotGuide')]),
    ),
    labels=dict(faya='The first people: Jebel Faya', marawah='An 8,000-year-old island village', hafit='3200 BCE: The Hafit tombs', nar='The Umm an-Nar culture', falaj='Falaj: water under the ground', mleiha='Mleiha and Ed-Dur', islam='The arrival of Islam', julfar='The port of Julfar',
                portugal='1507: The Portuguese', tribes='Bani Yas and Al Qasimi', truce='The Trucial States', dubai='1833: Dubai', pearls='The pearl trade', oil='1958: Oil', zayed='1966: Sheikh Zayed', union='1971: The Union', growth='From desert to skyline', space='2021: Mars and Expo',
                culture='Museums and culture', unesco='UNESCO World Heritage Sites', today='The UAE today', end='Sources'),
    sources=['The Official Portal of the UAE Government (u.ae)', 'UNESCO World Heritage Centre', 'Wikipedia', 'The National, WAM, Gulf News', 'National Library and Archives (nla.ae)'],
    yt=dict(title='History of the UAE: From the First People to Dubai and Abu Dhabi Today',
            titles=['History of the UAE: From the First People to Dubai and Abu Dhabi Today', 'How the United Arab Emirates Was Born: Pearls, Oil and the Union of 1971', 'The Story of the UAE: Before Dubai Had Skyscrapers'],
            sum='The story of the United Arab Emirates: the first people at Jebel Faya, ancient tombs and falaj water channels, the port of Julfar, the pearl divers, the Trucial States, the discovery of oil, the Union of 1971 and the country you can visit today.',
            tags=['History of UAE', 'UAE history', 'History of the United Arab Emirates', 'تاريخ الإمارات', 'تاريخ دولة الإمارات', 'History of Dubai', 'History of Abu Dhabi', 'Sheikh Zayed', 'UAE National Day', 'Trucial States', 'Pearl diving Gulf', 'UAE oil discovery',
                  'Mleiha', 'Jebel Faya', 'Al Ain', 'UNESCO UAE', 'UAE documentary', 'UAE explained', 'United Arab Emirates', 'UAE travel', 'GoSpotGuide'],
            hashes='#UAE #UAEHistory #Dubai #AbuDhabi #SheikhZayed', shorts='The UAE: From Pearl Divers to Skyscrapers #Shorts', shash='#UAE #UAEHistory #Shorts',
            title_ar='قصة الإمارات العربية المتحدة: من أوائل السكان إلى اليوم',
            desc_ar='قصة دولة الإمارات العربية المتحدة: أوائل السكان في جبل الفاية، والمدافن القديمة وقنوات الأفلاج، وميناء جلفار، والغوص على اللؤلؤ، والإمارات المتصالحة، واكتشاف النفط، وقيام الاتحاد عام 1971، والبلاد التي يمكنك زيارتها اليوم.',
            comment='Which part of UAE history should we cover next? Tell us 👇', pics=['burj-khalifa/1', 'jebel-hafit-desert-park/2', 'dubai-creek-abra/4'], hook='FROM PEARLS TO SKYSCRAPERS', label='Seven emirates', native='تاريخ الإمارات'))

COUNTRY = {'turkey': TURKEY, 'uae': UAE}
