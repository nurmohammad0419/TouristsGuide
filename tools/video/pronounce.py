"""How the narrator says names the speech engine gets wrong (UNESCO, CE, Tabuk, Khaybar...).

1. LEX: words written out by hand in IPA. To fix a word, add it here (ˈ goes before the stressed vowel, ː = long vowel).
2. names.txt: Arabic names used on the site; their IPA comes from the spelling (arabic()).
   Refresh it after adding many spots: python3 tools/video/pronounce.py --names WORDLIST [WORDLIST...]
Everything else is left to the engine. Subtitles and on-screen text are never changed.
Check a sentence: python3 tools/video/pronounce.py "Tabuk was listed by UNESCO in 2021 CE."
"""
import re, sys
from pathlib import Path

LEX = {}
def _add(block):
    for line in block.strip().splitlines():
        for part in line.split(';'):
            if part.strip():
                w, ipa = part.strip().split('=', 1); LEX[w.strip()] = ipa.strip()

# abbreviations and organisations (exact capitals)
_add("""
UNESCO=juːnˈɛskəʊ; CE=sˌiːˈiː; BCE=bˌiːsˌiːˈiː; AH=ˌeɪˈeɪtʃ; NEOM=nˈiːɒm; UNWTO=jˌuːˌɛndˌʌbəljˌuːtˌiːˈəʊ; KAFD=kˈafd; USGS=jˌuːˌɛsdʒˌiːˈɛs
IMAX=ˈaɪmaks; AMAALA=amˈɑːlə; TOURISE=tˈʊəɹaɪz; SE=sˌaʊθˈiːst; NE=nˌɔːθˈiːst; SW=sˌaʊθwˈɛst; NW=nˌɔːθwˈɛst; II=ðə sˈɛkənd; III=ðə θˈɜːd
GoSpotGuide=ɡˈəʊspɒtɡˌaɪd; VisitSaudi=vˈɪzɪtsˌaʊdi; Tapline=tˈaplaɪn; Saudipedia=sˌaʊdipˈiːdiə; Aramco=əɹˈamkəʊ; Ithra=ˈɪθɹə; Roshn=ɹˈəʊʃən; Nusuk=nˈʊsʊk
""")
# places
_add("""
Riyadh=ɹiːˈɑːd; Tabuk=təbˈuːk; Taif=tˈɑːɪf; Hail=hˈɑːɪl; Ha'il=hˈɑːɪl; Asir=asˈiːɹ; Aseer=asˈiːɹ; Najran=nadʒɹˈɑːn; Jazan=dʒɑːzˈɑːn; Jizan=dʒiːzˈɑːn
Jeddah=dʒˈɛdə; Makkah=mˈakə; Mecca=mˈɛkə; Madinah=mədˈiːnə; Medina=mədˈiːnə; Abha=ˈabhə; Baha=bˈɑːhə; Bahah=bˈɑːhə; Jouf=dʒˈɔːf; Jawf=dʒˈɔːf
Najd=nˈadʒd; Hijaz=hɪdʒˈɑːz; Hejaz=hɪdʒˈɑːz; Hejazi=hɪdʒˈɑːzi; Hijazi=hɪdʒˈɑːzi; Tihama=tɪhˈɑːmə; Tihamah=tɪhˈɑːmə; Sarawat=saɹəwˈɑːt; Qassim=kasˈiːm; Ahsa=ˈɑːsə; Hasa=hˈɑːsə
Buraidah=bʊɹˈeɪdə; Buraydah=bʊɹˈeɪdə; Unaizah=ʊnˈeɪzə; Khobar=kˈəʊbɑː; Dammam=damˈɑːm; Dhahran=daɹˈɑːn; Jubail=dʒʊbˈeɪl; Qatif=katˈiːf; Hofuf=hʊfˈuːf; Yanbu=jˈanbuː
AlUla=ˌalʊlˈɑː; Ula=ʊlˈɑː; Hegra=hˈɛɡɹə; Hijr=hˈɪdʒəɹ; Dadan=dˈadan; Diriyah=dɪɹˈiːə; Turaif=tʊɹˈeɪf; Bujairi=bʊdʒˈeɪɹi; Kharj=kˈɑːdʒ; Duba=dˈuːbə; Haql=hˈakəl
Umluj=ˈʊmlʊdʒ; Wajh=wˈadʒ; Tayma=tˈeɪmə; Khaybar=kˈeɪbɑː; Sharma=ʃˈɑːmə; Bad'=bˈad; Badr=bˈadəɹ; Sakaka=səkˈɑːkə; Dumat=dˈuːmat; Dumah=dˈuːmə; Jandal=dʒˈandal; Rafha=ɹˈafhə; Arar=ˈaɹaɹ
Bisha=bˈiːʃə; Bishah=bˈiːʃə; Namas=namˈɑːs; Farasan=faɹasˈɑːn; Baljurashi=baldʒʊɹˈaʃi; Mushait=mʊʃˈeɪt; Khamis=kamˈiːs; Muhayil=mʊhˈaɪɪl; Majma'ah=mˈadʒməə; Majmaah=mˈadʒməə; Shaqra=ʃˈakɹə
Qurayyat=kʊɹəjˈɑːt; Turubah=tˈʊɹəbə; Khurmah=kˈʊɹmə; Qunfudhah=kˈʊnfʊðə; Ushaiger=ʊʃˈeɪɡəɹ; Zulfi=zˈʊlfi; Dawadmi=dawˈɑːdmi; Tarout=tɑːɹˈuːt; Uqair=ʊkˈeɪɹ; Jubbah=dʒˈʊbə
Tuwaiq=tʊwˈeɪk; Aqaba=ˈakəbə; Disah=dˈiːsə; Bajdah=bˈadʒdə; Hisma=hˈɪsmə; Nafud=nafˈuːd; Rub'=ɹˈʊb; Khali=kˈɑːli; Qiddiya=kɪdˈiːə; Sindalah=sˈɪndələ; Deira=dˈɪəɹə; Sinai=sˈaɪnaɪ
Yemen=jˈɛmən; Oman=əʊmˈɑːn; Kuwait=kuːwˈeɪt; Bahrain=bɑːɹˈeɪn; Qatar=kˈatɑː; Basra=bˈazɹə; Basrah=bˈazɹə; Kufa=kˈuːfə; Madyan=mˈadjan; Midian=mˈɪdiən; Yathrib=jˈaθɹɪb; Hanifa=hanˈiːfə; Hanifah=hanˈiːfə
Quba=kˈuːbə; Uhud=ˈʊhʊd; Hira=hˈɪɹə; Arafat=ˈaɹəfˌat; Mina=mˈiːnə; Muzdalifah=mʊzdˈalɪfə; Okaz=əʊkˈɑːz; Lawz=lˈaʊz; Masmak=mˈasmak; Abqaiq=abkˈeɪk; Damascus=dəmˈaskəs
Dahna=dˈɑːnə; Balad=bˈalad; Ghat=ɡˈɑːt; Ras=ɹˈɑːs; Rass=ɹˈas; Aba=ˈaba; Bir=bˈɪəɹ; Bi'r=bˈɪəɹ; Umm=ˈʊm; Dar=dˈɑːɹ; Ain=ˈeɪn; Ar=aɹ; Ayn=ˈeɪn; Suq=sˈuːk; Souq=sˈuːk; Souqs=sˈuːks; Qasr=kˈasəɹ; Jabal=dʒˈabal; Masjid=mˈasdʒɪd
Red=ɹˈɛd
""".replace('Red=ɹˈɛd\n', ''))
# people, dynasties, periods
_add("""
Saudi=sˈaʊdi; Saudis=sˈaʊdiz; Saud=saʊˈuːd; Abdulaziz=ˌabdʊlazˈiːz; Abdullah=abdˈʊlə; Abdulrahman=ˌabdʊlɹaxmˈɑːn; Abdul=ˈabdʊl; Abdel=ˈabdəl; Fahd=fˈɑːd; Faisal=fˈeɪsal; Khalid=kˈɑːlɪd; Khaled=kˈɑːlɛd
Salman=salmˈɑːn; Naif=nˈɑːjɪf; Nayef=nˈɑːjɪf; Turki=tˈʊɹki; Sultan=sʊltˈɑːn; Rashid=ɹaʃˈiːd; Rasheed=ɹaʃˈiːd; Harun=hɑːɹˈuːn; Musa=mˈuːsə; Mousa=mˈuːsə; Shuaib=ʃuːˈeɪb; Shu'ayb=ʃuːˈeɪb; Saleh=sˈɑːlɛh; Salih=sˈɑːlɪh
Muhammad=mʊhˈaməd; Mohammad=mʊhˈaməd; Mohammed=mʊhˈaməd; Mohamed=mʊhˈaməd; Umar=ˈʊmaɹ; Omar=ˈəʊmɑː; Uthman=ʊθmˈɑːn; Osman=ɒzmˈɑːn; Ali=ˈali; Abu=ˈabuː; Bakr=bˈakəɹ; Talib=tˈɑːlɪb; Ibrahim=ɪbɹəhˈiːm; Ismail=ɪsmɑːˈiːl
Fatimah=fˈɑːtɪmə; Aisha=ˈɑːɪʃə; Khadijah=kadˈiːdʒə; Zubaydah=zʊbˈeɪdə; Hussein=hʊsˈeɪn; Husayn=hʊsˈeɪn; Hassan=hˈasan; Hasan=hˈasan; Ahmed=ˈɑːmɛd; Ahmad=ˈɑːmad; Bani=bˈani; Banu=bˈanuː; Bin=bˈɪn; bin=bɪn; ibn=ˈɪbən; Ibn=ˈɪbən; bint=bɪnt; Bint=bɪnt
Abbasid=ˈabəsɪd; Abbasids=ˈabəsɪdz; Umayyad=uːmˈaɪad; Umayyads=uːmˈaɪadz; Ayyubid=ˈaɪjuːbɪd; Mamluk=mˈamluːk; Mamluks=mˈamluːks; Rashidun=ɹˌaʃɪdˈuːn; Idrisid=ˈɪdɹɪsɪd; Hashemite=hˈaʃɪmaɪt; Quraysh=kʊɹˈeɪʃ; Quraish=kʊɹˈeɪʃ; Tamim=tamˈiːm
Nabataean=nˌabətˈiːən; Nabataeans=nˌabətˈiːənz; Thamudic=θəmˈuːdɪk; Thamud=θamˈuːd; Lihyanite=lˈɪhjənaɪt; Lihyan=lɪhjˈɑːn; Dadanite=dˈadənaɪt; Dadanitic=dˌadənˈɪtɪk; Safaitic=sˌafəˈɪtɪk; Taymanitic=tˌeɪmənˈɪtɪk; Hismaic=hɪsmˈeɪɪk; Sabaean=səbˈiːən; Sabaic=səbˈeɪɪk
Himyarite=hˈɪmjəɹaɪt; Himyaritic=hˌɪmjəɹˈɪtɪk; Musnad=mˈʊsnad; Kufic=kˈuːfɪk; Nabonidus=nˌabənˈaɪdəs; Sasanian=səsˈeɪniən; Palmyrene=pˈalmaɪɹˌiːn; Acheulean=əʃˈuːliən; Oldowan=ˈɒldəwən; Levallois=ləvˈalwɑː; Chalcolithic=kˌalkəlˈɪθɪk; Aksumite=ˈaksʊmaɪt
Najdi=nˈadʒdi; Asiri=asˈiːɹi; Bedouin=bˈɛduːɪn; Bedouins=bˈɛduːɪnz; Snøhetta=snˈəʊhɛtə; Hayden=hˈeɪdən
""")
# faith and culture
_add("""
Islamic=ɪzlˈamɪk; Islam=ˈɪzlɑːm; Muslim=mˈʊslɪm; Muslims=mˈʊslɪmz; Qur'an=kʊɹˈɑːn; Quran=kʊɹˈɑːn; Qur'anic=kʊɹˈanɪk; Qur'ans=kʊɹˈɑːnz; Surah=sˈuːɹə; Hadith=hadˈiːθ; hadith=hadˈiːθ; Sunnah=sˈʊnə; Seerah=sˈiːɹə
Hajj=hˈadʒ; Umrah=ˈʊmɹə; Hijri=hˈɪdʒɹi; Hijra=hˈɪdʒɹə; Hijrah=hˈɪdʒɹə; Kaaba=kˈɑːbə; Haram=hˈaɹam; Imam=ɪmˈɑːm; imam=ɪmˈɑːm; Ramadan=ɹˌamədˈɑːn; Eid=ˈiːd; Fajr=fˈadʒəɹ; Dhuhr=ðˈʊhəɹ; Asr=ˈasəɹ; Maghrib=mˈaɡɹɪb; Isha=ɪʃˈɑː
miqat=miːkˈɑːt; Miqat=miːkˈɑːt; ihram=ɪhɹˈɑːm; Ihram=ɪhɹˈɑːm; mihrab=mɪhɹˈɑːb; minbar=mˈɪnbɑː; Tawaf=tawˈɑːf; Allah=alˈɑː; wudu=wʊdˈuː
wadi=wˈɒdi; Wadi=wˈɒdi; wadis=wˈɒdiz; souq=sˈuːk; souqs=sˈuːks; sadu=sˈaduː; Sadu=sˈaduː; majlis=mˈadʒlɪs; Majlis=mˈadʒlɪs; mashrabiya=mˌaʃɹəbˈiːə; oud=ˈuːd; harrat=hˈaɹat; Harrat=hˈaɹat; harrats=hˈaɹats; Harrah=hˈaɹə
façade=fəsˈɑːd; façades=fəsˈɑːdz; facade=fəsˈɑːd; facades=fəsˈɑːdz; governorate=ɡˈʌvənəɹət; Governorate=ɡˈʌvənəɹət; governorates=ɡˈʌvənəɹəts; petroglyphs=pˈɛtɹəɡlɪfs; Petroglyphs=pˈɛtɹəɡlɪfs; mudbrick=mˈʌdbɹɪk; geopark=dʒˈiːəʊpɑːk; Geopark=dʒˈiːəʊpɑːk
Türkiye=tˈʊəkijə; qishlah=kˈɪʃlə; Qishlah=kˈɪʃlə; Qal'at=kˈalat; Qal'a=kˈala; Qiblatain=kˌɪblətˈeɪn
Kabir=kabˈiːɹ; Hadid=hadˈiːd; Jadid=dʒadˈiːd; Ghifari=ɡɪfˈɑːɹi; Atiq=atˈiːk; Hamid=hamˈiːd; Said=saˈiːd; Saeed=saˈiːd; Malik=mˈalɪk; Majid=mˈadʒɪd; Majeed=madʒˈiːd; Aziz=azˈiːz; Karim=kaɹˈiːm; Jamil=dʒamˈiːl; Khalil=kalˈiːl
Wahhab=wahˈɑːb; Abdulwahhab=ˌabdʊlwahˈɑːb; Abbas=abˈɑːs; Hamad=hˈamad; Hassa=hˈasə; Muttalib=mʊtˈalɪb; Waleed=walˈiːd; Walid=walˈiːd; Zahrani=zahɹˈɑːni; Ghamdi=ɡˈɑːmdi; Ghamid=ɡˈɑːmɪd; Shammar=ʃˈamaɹ; Jamal=dʒamˈɑːl; Kamal=kamˈɑːl
Ghassanid=ɡˈasənɪd; Ghassanids=ɡˈasənɪdz; Lakhmid=lˈakmɪd; Rasulid=ɹasˈuːlɪd; Safinah=safˈiːnə; Medina=mədˈiːnə; Madina=mədˈiːnə; Mada'in=madˈɑːɪn; Madain=madˈɑːɪn; Rahman=ɹaxmˈɑːn; Rahim=ɹahˈiːm; Qahtan=kaxtˈɑːn; Qahtani=kaxtˈɑːni
Amir=amˈiːɹ; Emir=ɛmˈɪə; Emirs=ɛmˈɪəz; emir=ɛmˈɪə; emirs=ɛmˈɪəz; Sharif=ʃaɹˈiːf; Sheikh=ʃˈeɪk; sheikh=ʃˈeɪk; Shaikh=ʃˈeɪk; Darb=dˈaɹb; Khafji=kˈafdʒi; Tathlith=taθlˈiːθ; Sabya=sˈabjə; Samtah=sˈamtə; Afif=afˈiːf; Najm=nˈadʒəm
Darin=dɑːɹˈiːn; Marat=maɹˈɑːt; Nasser=nˈɑːsəɹ; Suleiman=sʊleɪmˈɑːn; Nejd=nˈadʒd; Alwaleed=ˌalwalˈiːd; Zarqa=zˈaɹkə; Sadr=sˈadəɹ; Salem=sˈɑːlɛm; AlFil=alfˈiːl; Saar=sˈɑːɹ
Salam=salˈɑːm; Batin=bˈɑːtɪn; Hafar=hˈafaɹ; Rijal=ɹɪdʒˈɑːl; Almaa=ˈalmɑː; Alma=ˈalmə; Fifa=fˈaɪfə; Fayfa=fˈeɪfə; Zahra=zˈɑːɹə; Aqiq=akˈiːk; Bukayriyah=bʊkeɪɹˈiːə; Salwa=sˈalwə; Rabigh=ɹˈɑːbɪɡ; Khulays=kʊlˈeɪs; Lith=lˈiːθ; Mahd=mˈahad
""")

# Türkiye and the UAE (words in Turkish letters come from turkish() below)
_add("""
Istanbul=ˌɪstanbˈʊl; Ankara=ˈaŋkəɹə; Anatolia=ˌanətˈəʊliə; Anatolian=ˌanətˈəʊliən; Konya=kˈɒnjə; Bursa=bˈɜːsə; Edirne=ɛdˈɪəneɪ; Antalya=antˈaljə; Trabzon=tɹabzˈɒn; Samsun=samsˈuːn; Bosphorus=bˈɒsfəɹəs; Dardanelles=dˌɑːdənˈɛlz
Hattusa=hˈatuːsˌɑː; Gordion=ɡˈɔːdiən; Phrygia=fɹˈɪdʒiə; Lydians=lˈɪdiənz; Sardis=sˈɑːdɪs; Pergamon=pˈɜːɡəmən; Ephesus=ˈɛfəsəs; Nemrut=nɛmɹˈuːt; Commagene=kˌɒmədʒˈiːni; Antiochus=antˈaɪəkəs; Manzikert=mˈanzɪkˌɜːt; Cappadocia=kˌapədˈəʊʃə
Rum=ɹˈuːm; Hagia=hˈaɪə; Sophia=səʊfˈiːə; Ayasofya=ˌaɪəsˈɒfjə; Mehmed=mɛmˈɛd; Mehmet=mɛmˈɛt; Kemal=kəmˈɑːl; Seljuk=sˈɛldʒuːk; Seljuks=sˈɛldʒuːks; Mevlana=mɛvlˈɑːnə; Rumi=ɹˈuːmi; Mimar=miːmˈɑː; Sinan=sɪnˈɑːn; Gallipoli=ɡəlˈɪpəli
Ottoman=ˈɒtəmən; Ottomans=ˈɒtəmənz; Byzantine=bɪzˈantaɪn; Constantinople=kˌɒnstantɪnˈəʊpəl; Süleyman=sˌuːleɪmˈɑːn; Atatürk=ˈatətˌɜːk; Çatalhöyük=tʃˌatalhˈɜːjuːk; Göbekli=ɡɜːbˈɛkliː; Tepe=tˈɛpeɪ; Topkapı=tˈɒpkapˌi; Hittites=hˈɪtaɪts
Emirates=ˈɛmɪɹəts; emirates=ˈɛmɪɹəts; Emirati=ˌɛmɪɹˈɑːti; Dhabi=dˈɑːbi; Dubai=duːbˈaɪ; Sharjah=ʃˈɑːdʒə; Ajman=adʒmˈɑːn; Fujairah=fʊdʒˈaɪɹə; Khaimah=kˈaɪmə; Quwain=kuːwˈeɪn; Hatta=hˈatə; Mleiha=mlˈeɪhə; Faya=fˈɑːjə; Hafit=hafˈiːt
Hili=hˈiːli; Nar=nˈɑː; Marawah=mˈaɹəwə; Julfar=dʒʊlfˈɑː; Khor=kˈɔː; Fakkan=fakˈɑːn; Dibba=dˈɪbə; Yas=jˈɑːs; Qasimi=kˈɑːsɪmi; Hosn=hˈʊsən; Maktoum=maktˈuːm; Zayed=zˈaɪɛd; Nahyan=nəhjˈɑːn; Shaif=ʃˈeɪf; Burj=bˈɜːdʒ; Khalifa=kalˈiːfə
Wurayah=wʊɹˈeɪə; Majid=mˈadʒɪd; falaj=fˈaladʒ; Falaj=fˈaladʒ; aflaj=aflˈɑːdʒ; Louvre=lˈuːvɹə; abra=ˈabɹə; Trucial=tɹˈuːʃəl; Das=dˈɑːs; Dur=dˈʊə; Ed=ɛd
""")

# Egypt
_add("""
BC=bˌiːsˈiː; EGP=ˌiːdʒˌiːpˈiː; Hatshepsut=hatʃˈɛpsuːt; Akhenaten=ˌakənˈɑːtən; Nefertiti=nˌɛfətˈiːti; Nefertari=nˌɛfətˈɑːɹi; Tutankhamun=tˌuːtənkɑːmˈuːn; Djoser=dʒˈəʊsə; Imhotep=ɪmhˈəʊtɛp; Khufu=kˈuːfuː; Khafre=kˈafɹeɪ; Menkaure=mɛnkˈaʊɹeɪ; Sneferu=snˈɛfəɹuː
Aten=ˈɑːtən; Amun=ˈɑːmʊn; Ahmose=ˈɑːməʊs; Thutmose=tʌtmˈəʊs; Amenhotep=ˌɑːmənhˈəʊtɛp; Amenemhat=ˌɑːmənˈɛmhat; Merenptah=mˈɛɹənptɑː; Menes=mˈiːniːz; Narmer=nˈɑːmə; Ramses=ɹˈamsiːz; Ramesseum=ɹˌaməsˈiːəm; Senenmut=sˈɛnənmuːt; Horemheb=hˈɔːɹəmhɛb; Khnum=kənˈuːm; Ptah=pətˈɑː; Punt=pˈʊnt
Philae=fˈaɪliː; Abydos=əbˈaɪdɒs; Dendera=dˈɛndəɹə; Amarna=əmˈɑːnə; Edfu=ˈɛdfuː; Simbel=sˈɪmbəl; Saqqara=səkˈɑːɹə; Sakkala=səkˈɑːlə; Dahshur=dˌɑːʃˈʊə; Meidum=maɪdˈuːm; Serapeum=sˌɛɹəpˈiːəm; Mastaba=mˈastəbə; Medinet=mədˈiːnət; Deir=dˈeɪə; Bahari=bˈɑːhɑːɹi; Aswan=aswˈɑːn
Champollion=ʃɒmpˈɒljɒn; Ptolemies=tˈɒləmiz; Ptolemy=tˈɒləmi; Ptolemaic=tˌɒləmˈeɪɪk; Mariette=mˌaɹiˈɛt; Lesseps=lˈɛsəps; Empain=ɒmpˈan; Khedive=kədˈiːv; Nilometer=naɪlˈɒmɪtə; Bibliotheca=bˌɪbliəθˈeɪkə; Shenoute=ʃənˈuːti; Bagawat=bˈaɡəwɑːt
Fayoum=faɪjˈuːm; Faiyum=faɪjˈuːm; Fustat=fʊstˈɑːt; Fatimid=fˈatɪmɪd; Fatimids=fˈatɪmɪdz; Saladin=sˈalədɪn; Farouk=fəɹˈuːk; Qaitbay=kaɪtbˈeɪ; Qalawun=kˌaləwˈuːn; Naguib=nəɡˈiːb; Mahfouz=mɑːfˈuːz; Khalili=kalˈiːli; Hurghada=hɜːɡˈɑːdə; Siwa=sˈiːwə; Shali=ʃˈɑːli
Asyut=asjˈuːt; Assiut=asjˈuːt; Minya=mˈɪnjə; Sohag=səʊhˈɑːɡ; Qena=kˈɛnə; Bahariya=bˌɑːhəɹˈiːə; Farafra=fəɹˈɑːfɹə; Dakhla=dˈɑːklə; Kharga=kˈɑːɡə; Zamalek=zəmˈɑːlɛk; Tahrir=taxɹˈiːɹ; Mokattam=mʊkˈatəm; Khayamiya=kˌaɪəmˈiːə; Muizz=mʊˈɪz; Mu'izz=mʊˈɪz; Tulun=tuːlˈuːn
Wakalat=wɪkˈɑːlət; Wikala=wɪkˈɑːlə; felucca=fəlˈʌkə; feluccas=fəlˈʌkəz; koshari=kˈɒʃəɹi; Gezira=ɡəzˈɪəɹə; Gebel=ɡˈɛbəl; Gouna=ɡˈuːnə; Quseir=kʊsˈeɪə; Nuweiba=nʊwˈeɪbə; Naama=nˈɑːmə; Galum=ɡəlˈuːm; Gemal=ɡɛmˈɑːl; Giftun=ɡɪftˈuːn; Rahina=ɹahˈiːnə; Natrun=natɹˈuːn; Matruh=matɹˈuː; Hitan=hiːtˈɑːn; Gayer=ɡˈeɪə
""")

# ---------- Arabic names from their English spelling ----------
_CONS = [('kh', 'k'), ('gh', 'ɡ'), ('sh', 'ʃ'), ('th', 'θ'), ('dh', 'ð'), ('ch', 'tʃ'), ('q', 'k'), ('j', 'dʒ'), ('g', 'ɡ'), ('r', 'ɹ'), ('c', 'k'), ('x', 'ks'), ('y', 'j')]
_VOW = r'aa|ee|oo|ou|ai(?!y)|ay(?![aeiouy])|au|aw(?![aeiouw])|ei|ey(?![aeiou])|[aeiou]'
_LONG = {'aa': 'ɑː', 'ee': 'iː', 'oo': 'uː', 'ou': 'uː', 'ai': 'eɪ', 'ay': 'eɪ', 'au': 'aʊ', 'aw': 'aʊ', 'ei': 'eɪ', 'ey': 'eɪ'}

def arabic(word):
    """IPA for a transliterated Arabic name: every letter gets one steady sound, stress falls as in Arabic."""
    w = word.lower().translate(str.maketrans('āīūēō', 'aiueo')); w = re.sub(r"['’ʿʾ-]", "'", w)
    iya = bool(re.search(r'[aeiou].*[a-z]iyy?ah?$', w))
    if iya: w = re.sub(r'iyy?ah?$', '', w)            # -iyah: always "-EE-uh"
    w = re.sub(r'(?<=[ae])h$', '', w)                 # final -ah
    w = re.sub(r'(?<=[a-z])a\'a(?=$)', "a'a", w)
    toks = re.findall(rf"{_VOW}|kh|gh|sh|th|dh|ch|[a-z]", w.replace("'", ' '))
    vow = re.compile(rf'(?:{_VOW})$')
    # doubled consonants count as closing a syllable but are said once
    syl, on = [], []                                   # syl: [onset, vowel, coda]
    for t in toks:
        if vow.match(t): syl.append([on, t, []]); on = []
        else: on.append(t)
    if not syl: return None
    syl[-1][2] = on
    for i in range(1, len(syl)):
        o = syl[i][0]
        if len(o) > 1: syl[i - 1][2] = o[:-1]; syl[i][0] = o[-1:]
    n = len(syl); long_ = lambda s: s[1] in _LONG; heavy = lambda s: long_(s) or bool(s[2])
    lengthen = False
    if iya: st = n
    elif n == 1: st = 0
    elif (long_(syl[-1]) and syl[-1][2]) or (len(syl[-1][2]) > 1 and syl[-1][2][0] != syl[-1][2][1]): st = n - 1
    elif n >= 3 and not heavy(syl[-2]) and syl[-1][1] == 'a' and syl[-1][2] in (['n'], ['t']): st = n - 1; lengthen = True
    elif n == 2 and not heavy(syl[0]) and syl[0][1] in 'au' and syl[-1][1] == 'u' and syl[-1][2]: st = n - 1; lengthen = True
    elif heavy(syl[-2]) or n == 2: st = n - 2
    else: st = n - 3
    con = lambda c: dict(_CONS).get(c, c)
    out = ''
    for i, (o, v, c) in enumerate(syl):
        last = i == n - 1 and not iya
        for k, x in enumerate(o):
            if not (out and out.endswith(con(x)) and x != 'h'): out += con(x)      # said once
        if i == st: out += 'ˈ'
        coda = list(c)
        if v in _LONG: s = _LONG[v]
        elif lengthen and last: s = {'a': 'ɑː', 'u': 'uː'}[v]
        elif coda and coda[0] == 'h' and v == 'a' and not (iya and i == n - 1): s = 'ɑː'                        # Fahd, Mahd
        elif coda: s = {'a': 'a', 'e': 'ɛ', 'i': 'ɪ', 'o': 'ɒ', 'u': 'ʊ'}[v]
        elif last: s = {'a': 'ɑː' if i == st else 'ə', 'e': 'eɪ', 'i': 'iː' if i == st else 'i', 'o': 'əʊ', 'u': 'uː'}[v]
        elif i == st: s = {'a': 'ɑː' if n <= 2 else 'a', 'e': 'ɛ', 'i': 'iː' if n <= 2 else 'ɪ', 'o': 'əʊ', 'u': 'uː' if n <= 2 else 'ʊ'}[v]
        else: s = {'a': 'a' if i == 0 else 'ə', 'e': 'ɛ', 'i': 'ɪ', 'o': 'əʊ', 'u': 'ʊ'}[v]
        out += s
        if coda and coda[0] == 'h' and not (iya and i == n - 1 and len(coda) == 1): coda = coda[1:]
        for k, x in enumerate(coda):
            if k and coda[k - 1] == x: continue
            if last and k == len(coda) - 1 and k > 0 and x in 'rlmn': out += 'ə'   # Hisn, Fajr
            if last and k == 0 and len(c) > 1 and c[0] == 'h' and len(coda) == 1 and x in 'rlmn': out += 'ə'
            out += con(x)
    if iya: out += 'ˈiːə'
    return out

# ---------- Turkish names (any word with a letter only Turkish uses here) ----------
_TR = {'a': 'a', 'e': 'ɛ', 'ı': 'ɪ', 'i': 'iː', 'o': 'ɒ', 'ö': 'ɜː', 'u': 'uː', 'ü': 'uː', 'b': 'b', 'c': 'dʒ', 'ç': 'tʃ', 'd': 'd', 'f': 'f', 'g': 'ɡ', 'h': 'h', 'j': 'ʒ', 'k': 'k', 'l': 'l', 'm': 'm', 'n': 'n', 'p': 'p', 'r': 'ɹ',
       's': 's', 'ş': 'ʃ', 't': 't', 'v': 'v', 'w': 'w', 'y': 'j', 'z': 'z', 'x': 'ks', 'q': 'k'}
_TURKISH = re.compile('[ışğİçöüŞÇÖÜ]'); _NOT_TURKISH = {'Rüppell'}
def turkish(word):
    """IPA for a Turkish name: spelling is regular, ğ is silent after a vowel, stress on the last syllable (place names in -ye, -ya: the one before)."""
    w = word.replace('İ', 'i').replace('I', 'ı').lower().translate(str.maketrans('âîû', 'aiu')); w = re.sub("['’]", '', w)
    if not all(c in _TR or c == 'ğ' for c in w): return None
    vs = [i for i, c in enumerate(w) if c in 'aeıioöuü']
    if not vs: return None
    st = vs[-2] if len(vs) > 1 and re.search('(ye|ya)$', w) else vs[-1]; out = ''
    for i, c in enumerate(w):
        if c == 'ğ': continue
        if i == st: out += 'ˈ'
        if c == 'a' and (i == st or w[i + 1:i + 2] == 'ğ'): out += 'ɑː'
        elif c == 'e' and i == len(w) - 1: out += 'eɪ' if i == st else 'ə'
        elif c == 'i' and i != st and i != len(w) - 1: out += 'ɪ'
        elif c == 'u' and i != st: out += 'ʊ'
        elif c == 'y' and i and w[i - 1] in 'aeou' and (i == len(w) - 1 or w[i + 1] not in 'aeıioöuü'): out += 'ɪ'
        elif i and w[i - 1] == c: continue
        else: out += _TR[c]
    return out.replace('ɛɪ', 'eɪ')

# ---------- putting it into a sentence ----------
HERE = Path(__file__).resolve().parent
_f = HERE / 'names.txt'
NAMES = set(_f.read_text(encoding='utf-8').split()) if _f.exists() else set()
_ART = r"(?:[Aa]l|[Aa][nrtdszr]|[Aa]sh|[Aa]dh|[Aa]th|[Ee]l)-"
_W = r"[A-Za-zÀ-ž](?:[A-Za-zÀ-ž]|['’ʿʾ](?=[A-Za-zÀ-ž]))*"
_TOK = re.compile(rf"({_ART}|Al (?=[A-Z]))?({_W})(['’](?![A-Za-z]))?")

def lookup(word):
    w = re.sub('[’ʿʾ]', "'", word)
    return LEX.get(w) or (turkish(w) if _TURKISH.search(w) and w not in _NOT_TURKISH else arabic(w) if w in NAMES else None)

def ipa_for(art, word):
    poss = ''
    m = re.fullmatch(r"(.+)['’]s", word)
    ipa = lookup(word)
    if not ipa and m: word, poss = m[1], 's'; ipa = lookup(word)
    if not ipa and art and art.endswith('-') and word[:1].isupper(): ipa = arabic(word)
    if not ipa: return None
    if poss: ipa += 'ɪz' if re.search('[szʃʒ]$', ipa) else 's' if re.search('[ptkfθ]$', ipa) else 'z'
    if art: a = art.strip('- ').lower(); ipa = {'ash': 'aʃ', 'adh': 'að', 'ath': 'aθ', 'el': 'ɛl', 'ar': 'aɹ'}.get(a, a) + ipa
    return ipa

def american(ipa):
    return re.sub('a(?![ɪʊ])', 'æ', ipa.replace('əʊ', 'oʊ').replace('ɒ', 'ɑː')).replace('ɪəɹ', 'ɪɹ')

_HER = r'(?:Fatimah|Aisha|Khadijah|Hafsa|Maymunah)'
def prepare(text):
    """Written forms that are not said as written."""
    t = re.sub(r'\s*\((?:RUH|JED|MED|TUU|DMM|AHB|ABT|ELQ|TIF|EAM|HAS|AJF|GIZ|EJH|HOF|ULH|RAE|WAE|URY|RAH|NUM|RSI|YNB|TUI|BHH|SHW|DWD|KMX|ZUL)\)', '', text)
    t = re.sub(r',\s*(?:RUH|JED|MED|TUU|DMM|AHB|ABT|ELQ|TIF|EAM|HAS|AJF|GIZ|EJH|HOF|ULH|RAE|WAE|URY|RAH|NUM|RSI|YNB|TUI|BHH|SHW|DWD|KMX|ZUL),', ',', t)
    t = re.sub(rf'({_HER}[^.()]{{0,30}}?),?\s*\(?\bRA\b[),]?', r'\1, may Allah be pleased with her,', t)
    t = re.sub(r',?\s*\(?\bRA\b[),]?', ', may Allah be pleased with him,', t)
    t = re.sub(r'\bWorld War II\b', 'World War Two', t); t = re.sub(r'\bWorld War I\b', 'World War One', t)
    return re.sub(r',\s*([.,!?])', r'\1', t)

def phonemes(text, lang, engine):
    """The whole sentence goes to the engine with a stand-in for each fixed name, so rhythm and stress stay natural;
    then each stand-in gives way to the right sounds. engine(text, lang) -> IPA."""
    found = []
    def sub(m):
        ipa = ipa_for(m[1], m[2])
        if not ipa: return m[0]
        found.append(american(ipa) if lang == 'en-us' else ipa)
        return 'Zog' + (m[3] or '')
    marked = _TOK.sub(sub, prepare(text))
    ph = engine(marked, lang)
    if not found: return ph
    z = re.compile('[ˈˌ]?zˈ?ˌ?(?:ɒ|ɑː|ɔː)ɡ')
    if len(z.findall(ph)) != len(found): return engine(prepare(text), lang)     # never drop a word
    it = iter(found)
    return z.sub(lambda m: next(it), ph)

if __name__ == '__main__':
    if sys.argv[1:2] == ['--names']:
        from common import site_spots
        english = {w.strip() for f in sys.argv[2:] for w in open(f, encoding='utf-8')}
        skip = set((HERE / 'names-skip.txt').read_text(encoding='utf-8').split())
        t = ' '.join(v for s in site_spots()['spots'] for v in re.findall(r'"((?:[^"\\]|\\.)*)"', __import__('json').dumps(s, ensure_ascii=False)) if not v.startswith('http'))
        ws = {re.sub("['’]s$", '', re.sub('[’ʿʾ]', "'", w)) for w in re.findall(_W, t)}
        ws = {w for w in ws if w[0].isupper() and len(w) > 2 and w[1:].islower() and w not in english and w.lower() not in english and w not in skip and w not in LEX and re.fullmatch("[A-Za-z']+", w)}
        ws |= NAMES                       # names added by hand (UAE, Egypt) stay
        _f.write_text('\n'.join(sorted(ws)) + '\n', encoding='utf-8'); print(len(ws), 'names')
    else:
        from kokoro_onnx.tokenizer import Tokenizer
        k = Tokenizer(); s = ' '.join(sys.argv[1:])
        print('before', k.phonemize(s, 'en-gb')); print('now   ', phonemes(s, 'en-gb', k.phonemize)); print('US    ', phonemes(s, 'en-us', k.phonemize))
