import pickle,re,sys,json,os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','video'));
from common import site_spots
R=''
AR={'Al-Kharj':'الخرج|السيح','Al-Dawadmi':'الدوادمي','Al-Muzahmiyya':'المزاحمية','Al-Aflaj':'ليلى|الأفلاج','Rimah':'رماح','Dhurma':'ضرما|ضرماء','Makkah':'مكة المكرمة|مكة','Al-Ardiyat':'العرضيات|نمرة','Maysan':'ميسان','Madinah':'المدينة المنورة|المدينة','AlUla':'العلا','Badr':'بدر','Al-Hinakiyah':'الحناكية','Wadi al-Fara':'وادي الفرع|الفرع','Jubail':'الجبيل|الجبيل البلد','Nariyah':'النعيرية','Ras Tanura':'رأس تنورة','Qaryat al-Ulya':'قرية العليا','Al-Udayd':'العديد|البطحاء','Al-Bayda':'البيضاء','Khamis Mushait':'خميس مشيط','Bisha':'بيشة','Ahad Rafidah':'أحد رفيدة','Balqarn':'سبت العلايا|بلقرن','Sarat Ubaida':'سراة عبيدة','Bareq':'بارق','Al-Namas':'النماص','Tarib':'طريب','Tanomah':'تنومة','Buraidah':'بريدة','Al-Bukayriyah':'البكيرية','Al-Badayea':'البدائع','Riyadh Al-Khabra':'رياض الخبراء','Uyun Al-Jiwa':'عيون الجواء','Uqlat Al-Suqur':'عقلة الصقور','Abanat':'أبانات|ابانات','Hait':'الحائط','Shanan':'الشنان','Shamli':'الشملي','Sumairah':'سميراء','Sulaimi':'السليمي','Jazan':'جازان|جيزان','Samtah':'صامطة','Ahad Al-Masarihah':'أحد المسارحة','Baish':'بيش','Al-Aridhah':'العارضة','Al-Dayer':'الدائر','Fayfa':'فيفا|فيفاء','Farasan Islands':'فرسان|جزيرة فرسان','Al-Harth':'الخوبة|الحرث','Habona':'حبونا','Al-Mikhwah':'المخواة','Al-Mandaq':'المندق','Al-Qura':'الأطاولة|الاطاولة','Bani Hasan':'بني حسن','Al-Hujrah':'الحجرة',"Far'at Ghamid az-Zinad":'غامد الزناد|فرعة غامد الزناد','Dumat al-Jandal':'دومة الجندل','Tabarjal':'طبرجل','Yadamah':'يدمة','Khubash':'خباش','Arar':'عرعر','Turaif':'طريف','Al-Ahsa':'الهفوف|الأحساء','Diriyah':'الدرعية','Al-Harajah':'الحرجة','Al-Farshah':'الفرشة','Al-Amoah':'الأمواه','Ghazalah':'الغزالة','Thar':'ثار','Al-Tuwal':'الطوال','Suwayr':'صوير',"Al-Bad'":'البدع','Shaqra':'شقراء','Marat':'مرات|مراة','Khobar':'الخبر','Al-Ais':'العيص','Al-Rayn':'الرين','Al-Dilam':'الدلم','Harub':'هروب','Al-Darb':'الدرب','Al-Uwayqilah':'العويقيلة','Badr Al-Janub':'بدر الجنوب','Al-Hariq':'الحريق','Al-Kamil':'الكامل','Haql':'حقل','Dhahran Al-Janub':'ظهران الجنوب'}
d=site_spots();_,pl=pickle.load(open(R+'osm.pkl','rb'))
def na(s): s=re.sub('[أإآ]','ا',s).replace('ة','ه').replace('ى','ي').strip();s=re.sub('^(محافظه|مدينه|مركز) ','',s);return s
def n(s):
    s=s.lower();s=re.sub(r"[`'’‘ʿʾ\-]",' ',s);s=re.sub(r'\b(al|ar|as|ad|az|an|ash|at|adh|el)\b ?','',s);s=s.replace('ee','i').replace('oo','u').replace('ou','u');s=re.sub(r'[^a-z]','',s);return re.sub(r'(.)\1',r'\1',s)
import math
def km(a,b):
    r=math.pi/180;h=math.sin((b[0]-a[0])*r/2)**2+math.cos(a[0]*r)*math.cos(b[0]*r)*math.sin((b[1]-a[1])*r/2)**2;return 12742*math.asin(math.sqrt(h))
S=d['spots'];RK={'city':0,'town':1,'suburb':3,'village':2,'hamlet':4};out={};bad=[]
for r in d['regions']:
    pts=[s['coords'] for s in S if s['region']==r['id'] and s.get('coords')]
    for g in [r['capital']]+r['governorates']:
        near=[s['coords'] for s in S if s['region']==r['id'] and s.get('coords') and re.split(r'[,/]| area',s['city'])[0].strip().replace('Near ','')==g]
        ref=[sum(x)/len(near) for x in zip(*near)] if near else None
        names=[na(x) for x in AR.get(g,'').split('|') if x]
        h=[p for p in pl if (p[5] and na(p[5]) in names) or (p[4] and n(p[4])==n(g))]
        h=[p for p in h if min(km((p[2],p[3]),q) for q in pts)<60]
        if not h: bad.append((r['id'],g,'none',ref)); continue
        h.sort(key=lambda p:(RK[p[1]]>=2, RK[p[1]], km((p[2],p[3]),ref) if ref else 0))
        if ref: h.sort(key=lambda p:RK[p[1]]*25+km((p[2],p[3]),ref))
        p=h[0];dd=km((p[2],p[3]),ref) if ref else None
        out[r['id']+'|'+g]=(round(p[2],4),round(p[3],4),p[1],p[5],p[4])
        if p[1] in('village','hamlet','suburb') or (dd and dd>40) or (not ref and len(h)>1): bad.append((r['id'],g,p[1],p[5],p[4],(round(p[2],2),round(p[3],2)),'ref dist',dd and round(dd),'cands',len(h)))
json.dump(out,open(R+'gov.json','w'),ensure_ascii=False);print(len(out));[print(b) for b in bad]
