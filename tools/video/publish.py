"""Everything a video needs on YouTube besides the video: titles, description, chapters, tags, hashtags, Arabic title and
description, pinned comment, social caption, upload settings, and the covers (thumbnails).

All words come from the site's own data. Nothing is promised that the page does not know: a title says "Hours" or "Tickets"
only when the page has them. YouTube's limits: title 100 characters, description 5000, tags 500, no < or >; chapters start
at 0:00, at least three, each 10 seconds or longer; only the first three hashtags are shown."""
import json, re
from PIL import Image, ImageFilter
from common import (ROOT, COUNTRIES, F, AR, SD, K, px, P, ACCENT, FLAG, SOFT, NAVY, WHITE, canvas, cover, wrap, chip, chapter_time)

UNKNOWN = re.compile(r'unconfirmed|verification|not published|unknown|check (locally|before|with|current)|confirm|varies|n/a', re.I)
FOLLOW = ['Follow GoSpotGuide:', 'YouTube: https://www.youtube.com/@gospotguide', 'Facebook: https://www.facebook.com/gospotguide', 'TikTok: https://www.tiktok.com/@gospotguide']
NOTE = 'Opening hours, tickets and prices can change. Check official sources before you travel.'

def clean(s): return re.sub(r'[ \t]+', ' ', (s or '').replace('<', '').replace('>', '').replace('\ufdfa', '(PBUH)')).strip()
def known(s): return bool(s) and not UNKNOWN.search(s)
def sentence(s): s = clean(s); return s if not s or s[-1] in '.!?' else s + '.'
def cut(s, n):
    """At most n characters, ending on a whole sentence (or a whole word)."""
    s = clean(s)
    if len(s) <= n: return s
    t = s[:n]; i = max(t.rfind('. '), t.rfind('؟ '), t.rfind('! '))
    return t[:i + 1] if i > n * 0.4 else t[:n - 1].rsplit(' ', 1)[0].rstrip(' ,;:–-') + '…'

def arabic(country='saudi-arabia'):
    """English sentence -> Arabic sentence, from the site's own translation files (none for a country that is only in English)."""
    out = {}
    for p in sorted((ROOT / 'i18n' / 'text' / country / 'ar').rglob('*.json')):
        out.update({k: v for k, v in json.loads(p.read_text(encoding='utf-8')).items() if isinstance(v, str)})
    return out

def short_name(s): return re.sub(r'\s*\([^)]*\)', '', s['name']).strip() or s['name']
def cover_name(s):
    """The few words that fit a cover: 'Historic Al-Nakheel (Batn Nakhl): Al-Qal'ah Mosque & ...' -> 'Historic Al-Nakheel'."""
    n = re.split(r':\s|,\s', short_name(s))[0]
    if len(n) > 26: n = re.split(r'\s(?:&|–|—|-)\s', n)[0]
    return n
def names(s):
    """All the ways people may write the name: with and without brackets, the other names inside them, Al-X as Al X."""
    n = s['name']; out = [short_name(s)]
    for b in re.findall(r'\(([^)]*)\)', n): out += [x for x in re.split(r'\s*/\s*|,\s*|;\s*', b) if 2 < len(x) < 40 and not re.match(r'(?:south|north|east|west|near|the|and|or|old)\b', x, re.I)]
    out.append(cover_name(s))
    if re.search(r'\b(Al|Ar|As|Ash|At|Ad|An|Az|Adh)-', out[0]): out.append(re.sub(r'\b(Al|Ar|As|Ash|At|Ad|An|Az|Adh)-', r'\1 ', out[0]))
    return list(dict.fromkeys(clean(x).strip('" ') for x in out if x))
def place(s, regions):
    reg = (regions.get(s.get('region')) or {}).get('name', ''); city = re.sub(r'\s*\([^)]*\)', '', s.get('city') or '')
    city = re.sub(r'^near\s+', '', city, flags=re.I).split(',')[0].strip()
    return city, reg

TOPIC = {'heritage': ['{} heritage', 'historical places in {}'], 'archaeology': ['archaeology {}'], 'nature': ['nature in {}'], 'modern': ['modern {}'],
         'museums': ['museums in {}'], 'shopping': ['shopping in {}'], 'entertainment': ['things to do with kids in {}', 'theme parks in {}']}
HASH = {'religious', 'heritage', 'archaeology', 'nature', 'modern', 'museums', 'shopping', 'entertainment'}
ISLAMIC = re.compile(r'mosque|masjid|jami\b|cami|islam|quran|mevlana|shrine|tomb of|madrasa|qalawun|ghuri|muizz|saladin', re.I)

def tag_length(tags): return sum(len(t) + (2 if ' ' in t else 0) for t in tags) + max(0, len(tags) - 1)   # as YouTube counts
def fit_tags(tags, most=480):
    out, seen = [], set()
    for t in tags:
        t = clean(t).replace(',', ''); k = t.lower()
        if t and k not in seen and len(t) <= 90 and tag_length(out + [t]) <= most: out.append(t); seen.add(k)
    return out
def hashtag(s): return '#' + re.sub(r'\W', '', s.replace('_', ''))

def fit_chapters(chapters, total):
    """YouTube shows chapters only if they start at 0:00, there are three or more, and none is shorter than 10 seconds."""
    out = []
    for t, lab in chapters:
        if not out: out.append((0, lab))
        elif int(t) - int(out[-1][0]) >= 10: out.append((t, lab))
    while len(out) > 1 and total - out[-1][0] < 10: out.pop()
    return out if len(out) >= 3 else []

def write(out_dir, d):
    """youtube.json (Studio reads it) and youtube.txt (everything to copy, in upload order)."""
    d = {**d, 'title': d['title'][:100], 'shorts_title': d['shorts_title'][:100], 'description': d['description'][:4950]}
    d.update(categoryId='19', defaultLanguage='en', defaultAudioLanguage='en', madeForKids=False)
    json.dump(d, open(out_dir / 'youtube.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    parts = [('TITLE', d['title']), ('OTHER TITLES', '\n'.join(d['titles'][1:])), ('DESCRIPTION', d['description']), ('TAGS', d['tags']), ('PINNED COMMENT', d['comment']),
             ('ARABIC TITLE', d['title_ar']), ('ARABIC DESCRIPTION', d['description_ar']), ('SHORTS TITLE', d['shorts_title']), ('SHORTS DESCRIPTION', d['shorts_description']),
             ('FACEBOOK / TIKTOK', d['caption']), ('UPLOAD SETTINGS', '\n'.join(f'{a}: {b}' for a, b in d['settings']))]
    (out_dir / 'youtube.txt').write_text('\n\n'.join(f'{a}\n{b}' for a, b in parts if b) + '\n', encoding='utf-8')
    return d

def spot(out_dir, s, regions, country, url, chapters, total, sources, notice=''):
    C = COUNTRIES[country]; land, find = C['name'], C['search']; saudi = country == 'saudi-arabia'; say = land if country == 'turkey' else find   # find = the word people search with
    ar = arabic(country); name = short_name(s); city, reg = place(s, regions); closed = bool(s.get('status'))
    hr, tk = s.get('hours') or {}, s.get('tickets') or {}; hours, price = hr.get('summary') or '', tk.get('price') or ''
    arabic_name = bool(re.search(r'[\u0600-\u06ff]', s.get('nativeName') or ''))
    islamic = saudi or bool(ISLAMIC.search(s['name'] + ' ' + (s.get('nativeName') or '')))
    sea = C['seas'].get(s.get('region'), C['sea'])
    def topics(c):
        if c == 'religious': return [f"{'Islamic' if islamic else 'religious'} sites in {find}"]
        return [x.format('Saudi' if saudi and c == 'heritage' and x.startswith('{} ') else find) for x in TOPIC.get(c, [])]
    def tagword(c):
        return {'religious': 'IslamicHistory' if islamic else 'ReligiousHeritage', 'heritage': C['heritage'], 'archaeology': 'Archaeology', 'nature': 'Nature', 'coast': sea[0],
                'modern': C['travel'], 'museums': 'Museums', 'shopping': 'Shopping', 'entertainment': 'FamilyTravel'}[c]
    # ---- titles: the name comes first, because that is what people type
    where = f', {say}' if not re.search(C['own'], name.lower()) else ''
    has = (['History'] if s.get('history') else []) + (['Hours'] if known(hours) and not closed else []) + (['Tickets'] if known(price) and not closed else [])
    if closed: t1 = [f'{name}{where}: History and Current Access', f'{name}{where}: History']
    else: t1 = [f"{name}{where}: {', '.join(has)} & Travel Guide" if has else f'{name}{where}: Travel Guide', f'{name}{where}: Travel Guide', f'{name}{where}', name, f'{cover_name(s)}{where}: Travel Guide']
    area = city if city and city.lower() not in name.lower() else reg if reg and reg.split()[0].lower() not in name.lower() else ''
    t2 = [f'{name}: Is It Open? What We Know'] if closed else [f"Visiting {name}{' in ' + area if area else ''}: What to Know Before You Go", f'Visiting {name}: What to Know Before You Go', f'Visiting {cover_name(s)}: What to Know Before You Go']
    tag = clean(s.get('tagline')).rstrip('.')
    t3 = [f'{name}: {tag}', f"{name} | {reg or say}", f'{name}{where}', f"{cover_name(s)} | {reg or say}"]
    titles = list(dict.fromkeys(next((x for x in c if len(x) <= m), cut(c[-1], 100)) for c, m in ((t1, 90), (t2, 95), (t3, 100))))
    # ---- description: the first two lines show in search results
    alt = [x for x in names(s)[1:] if x.lower() not in name.lower() and name.lower().replace('-', ' ') != x.lower()][:3]
    native = s.get('nativeName') or ''
    lies = ', '.join(dict.fromkeys(x for x in (city, '' if city and reg.startswith(city + ' &') else reg, land) if x))
    lead = f"{name}{' (' + native + ')' if native and native.lower() not in s['name'].lower() else ''}: {sentence(tag)}" if tag else f"{name}{' (' + native + ')' if native else ''}."
    facts = [f'📍 Where: {lies}'] + ([f'Also known as: {", ".join(alt)}'] if alt else [])
    if s.get('muslimsOnly'): facts.append('🕌 Entry: Muslims only')
    if closed and s.get('notice'): facts.append('⚠️ Access: ' + cut(s['notice'], 250))
    else:
        if hours: facts.append(f'🕒 Hours: {clean(hours)}')
        if price: facts.append(f'🎟️ Tickets: {clean(price)}')
        if s.get('bestTime'): facts.append(f"📅 Best time: {clean(s['bestTime'])}")
        if s.get('duration'): facts.append(f"⏳ Time needed: {clean(s['duration'])}")
    if s.get('coords') and not s.get('approx'): facts.append('🗺️ Map: https://www.google.com/maps/search/?api=1&query={:.5f},{:.5f}'.format(*s['coords']))
    cats = s.get('categories') or []
    hashes = [hashtag(cover_name(s)), C['hash']] + ([hashtag(city or reg)] if city or reg else []) + ['#' + tagword(c) for c in cats[:1] if c in HASH or c == 'coast'] + [C['visit']]
    hashes = [h for h in dict.fromkeys(hashes) if 2 < len(h) <= 40][:5]
    ch = fit_chapters(chapters, total)
    tail = (['Chapters:'] + [f'{chapter_time(t)} {lab}' for t, lab in ch] + [''] if ch else []) + ([notice, ''] if notice else []) + \
           ['Sources:'] + [f'- {clean(x)}' for x in sources if x] + [''] + FOLLOW + ['', NOTE, '', ' '.join(hashes)]
    head = [lead, f'Full guide, map and directions: {url}', ''] + facts + ['']
    room = 4900 - len('\n'.join(head + tail)); about = cut(' '.join(s.get('overview') or []), max(200, min(900, room)))
    desc = '\n'.join(head + ([about, ''] if about else []) + tail)
    # ---- tags: names and spellings first, then the place, then the subject
    nm = names(s); nm = [x for x in nm if len(x) <= 45] or [cover_name(s)]; rs = re.sub(r'\s*(?:Province|Region)$', '', reg)
    tags = nm + ([native] + ([f"{native} {C['ar']}"] if arabic_name else []) if native and len(native) <= 45 else []) + [f'{nm[0]} {find}', f'{nm[0]} history', f'visit {nm[0]}'] + \
           ([city, f'{city} {find}', f'things to do in {city}', f'places to visit in {city}'] if city else []) + ([reg, f'{rs} tourism'] if reg else []) + \
           ([f'UNESCO {find}'] if s.get('unesco') else []) + [x for c in cats for x in (sea[1] if c == 'coast' else topics(c))] + \
           [f'{find} travel', f'{find} travel guide', f'places to visit in {find}', f'{find} tourism'] + ([land] if land != find else []) + [C['visit_tag'], 'GoSpotGuide']
    tags = fit_tags(tags)
    # ---- Arabic title and description (YouTube Studio > Subtitles > Arabic): found by people who search in Arabic
    A = lambda x: ar.get(x, '') if x else ''
    title_ar = next((x for x in (f"{native}: {'التاريخ وحالة الدخول' if closed else 'التاريخ ومعلومات الزيارة'} | {C['ar']}", f"{native} | {C['ar']}", native) if len(x) <= 100), cut(native, 100)) if native else ''
    row = lambda lab, x: [f'{lab}: {A(x)}'] if A(x) else []
    desc_ar = '\n'.join([f"{native}: {A(s.get('tagline'))}" if A(s.get('tagline')) else native, 'الدليل الكامل والخريطة: ' + url.replace('gospotguide.com/', 'gospotguide.com/ar/'), ''] +
                        ([cut(' '.join(filter(None, map(A, s.get('overview') or []))), 900), ''] if A((s.get('overview') or [''])[0]) else []) +
                        (row('تنبيه', s.get('notice')) if closed else row('أوقات الزيارة', hours) + row('التذاكر', price) + row('أفضل وقت', s.get('bestTime')) + row('مدة الزيارة', s.get('duration'))) +
                        ['', 'قد تتغير الأوقات والأسعار، فراجع المصادر الرسمية قبل السفر.']) if arabic_name else ''
    if not arabic_name: title_ar = ''
    st = next(x for x in ([f'{name}: Is It Open? #Shorts'] if closed else [f'{name}, {say}: Know Before You Go #Shorts' if where else f'{name}: Know Before You Go #Shorts']) + [f'{name} #Shorts', cut(name, 90) + ' #Shorts'] if len(x) <= 100)
    sh = [hashes[0], C['hash'], '#Shorts']
    return write(out_dir, {
        'title': titles[0], 'titles': titles, 'description': desc, 'tags': ', '.join(tags), 'hashtags': ' '.join(hashes),
        'title_ar': title_ar, 'description_ar': desc_ar,
        'shorts_title': st, 'shorts_description': '\n'.join([lead, f'📍 {lies}', '', 'Full video on our channel. Full guide: ' + url] + ([notice] if notice else []) + ['', ' '.join(sh)]),
        'comment': f'Have you been to {name}? Tell us what it was like 👇\nMap, hours and directions: {url}',
        'caption': '\n\n'.join([lead, f'📍 {lies}', f'Plan your visit: {url}', ' '.join(hashes)]),
        'settings': [['Playlist', f"{reg or land} Travel Guide"], ['Category', 'Travel & Events'], ['Video language', 'English'], ['Location', lies], ['Audience', 'Not made for kids']]})

# ---------- covers ----------
def save(img, path, most=1_900_000):
    """YouTube takes custom thumbnails up to 2 MB."""
    for q in (92, 88, 82, 75, 65):
        img.save(path, quality=q, optimize=True)
        if path.stat().st_size <= most: return

def fitted(d, s, w, h, big, small=44, lines=3):
    """The largest size at which the words fit the box: a cover is read at the size of a stamp."""
    for fs in range(big, small - 1, -4):
        f = F('InterDisplay-Black', fs); L = wrap(d, s, f, w)
        if len(L) <= lines and len(L) * fs * 1.04 <= h and max(d.textlength(x, font=f) for x in L) <= w:
            m = w                                   # lines of about the same length, no lonely last word
            while m > 60 and len(wrap(d, s, f, m - 20)) == len(L) and max(d.textlength(x, font=f) for x in wrap(d, s, f, m - 20)) <= m - 20: m -= 20
            return f, wrap(d, s, f, m)
    return f, L[:lines]

def shade(img, w, h, side):
    m = Image.new('L', (w, h)); g = m.load()
    for y in range(h):
        for x in range(w):
            a = max(0, 1 - x / (w * 0.80)) ** 0.9 * 235 if side == 'left' else min(1, max(0, (y - h * 0.22) / (h * 0.60))) ** 1.5 * 235
            g[x, y] = int(min(235, a))
    img.paste(Image.new('RGB', img.size, (6, 14, 12)), mask=m.resize(img.size, Image.BILINEAR)); return img

def draw_lines(d, x, y, f, L, shadow=True):
    for ln in L:
        if shadow: d.text((x + 3, y + 4), ln, font=f, fill=(0, 0, 0, 150))
        d.text((x, y), ln, font=f, fill=WHITE + (255,)); y += f.size * 1.04
    return y

def cover_label(s, regions, land='Saudi Arabia', most=26):
    city, reg = place(s, regions)
    if not city or city.lower() in reg.lower(): return reg or land
    return next(x for x in (f'{city} · {reg}' if reg else city, city) if len(x) <= most or x == city)
def covers(out_dir, pics, title, native, label, hook, logo, wide=True, short=True, beside=False):
    """thumbnail.jpg, -2 and -3 (three looks, for YouTube's "Test & compare") and thumbnail-short.jpg.
    pics = photos already open; the words keep clear of the bottom right corner, where YouTube prints the length.
    beside = the first and third have the words next to the picture, not on it (mosques and holy places)."""
    pic = lambda i: pics[i % len(pics)]
    def put_logo(img, xy, h):
        l = logo.resize((round(logo.width * px(h) / logo.height), px(h)), Image.LANCZOS); x, y = P(xy)
        sh = Image.new('L', (l.width + px(40), l.height + px(40))); sh.paste(l.getchannel('A'), (px(20), px(20))); sh = sh.filter(ImageFilter.GaussianBlur(px(6))).point(lambda v: min(255, v * 2))
        img.paste((0, 0, 0), (x - px(20), y - px(20)), sh.point(lambda v: int(v * 0.6))); img.paste(l, (x, y), l)
    fits_ar = lambda d, size, w: native and d.textlength(native, font=AR(size)) <= w
    if wide:
        W, H = 1280, 720
        def panel(p, colour, soft, path):
            """The name on a coloured panel, the photo next to it with nothing on it."""
            img = canvas(W, H, colour); img.paste(cover(p, px(700), px(H)), P((580, 0))); d = SD(img)
            d.polygon([(560, 0), (650, 0), (560, H)], fill=colour + (255,)); d.line([(650, 0), (560, H)], fill=(255, 255, 255, 255), width=8)
            f, L = fitted(d, title, 490, 400, 124, lines=4); y = (H - len(L) * f.size * 1.04) / 2 - 10
            lf = next(f_ for f_ in (F('Inter-Bold', z) for z in range(32, 15, -2)) if f_.size == 16 or d.textlength(label.upper(), font=f_) <= 490)
            d.text((50, y - 58), label.upper(), font=lf, fill=soft + (255,)); y = draw_lines(d, 50, y, f, L, shadow=False)
            if fits_ar(d, 42, 490): d.text((50, y + 16), native, font=AR(42), fill=soft + (255,))
            put_logo(img, (50, H - 70), 32); save(img, path)
        if beside: panel(pic(0), FLAG, SOFT, out_dir / 'thumbnail.jpg'); panel(pic(2), NAVY, ACCENT, out_dir / 'thumbnail-3.jpg')
        else:
            # 1: the photo, the name down the left side
            img = shade(cover(pic(0), px(W), px(H)), W, H, 'left'); d = SD(img)
            f, L = fitted(d, title, 760, 380, 150); y = (H - len(L) * f.size * 1.04) / 2 - 6
            chip(d, 60, y - 76, label.upper(), F('Inter-Bold', 34), 1, pad=(22, 10)); y = draw_lines(d, 60, y, f, L)
            if fits_ar(d, 50, 760): d.text((60, y + 18), native, font=AR(50), fill=ACCENT + (255,))
            put_logo(img, (60, H - 70), 34); save(img, out_dir / 'thumbnail.jpg')
            panel(pic(2), FLAG, SOFT, out_dir / 'thumbnail-3.jpg')
        # 2: another photo, a question or fact people look for along the bottom
        img = shade(cover(pic(1), px(W), px(H)), W, H, 'bottom'); d = SD(img)
        f, L = fitted(d, title, 1160, 230, 132, lines=2); y = H - 150 - len(L) * f.size * 1.04
        draw_lines(d, 60, y, f, L); chip(d, 60, H - 132, hook, F('Inter-Bold', 44), 1, pad=(26, 14))
        put_logo(img, (60, 40), 34); save(img, out_dir / 'thumbnail-2.jpg')
    if short:
        W, H = 720, 1280; p = pic(0)
        if p.width / p.height > 0.8:        # a landscape photo stays whole enough: photo on top, the same photo out of focus below
            img = cover(p, px(W), px(H)).filter(ImageFilter.GaussianBlur(px(22))); img.paste(cover(p, px(W), px(800)), (0, 0))
        else: img = cover(p, px(W), px(H))
        img = shade(img, W, H, 'bottom'); d = SD(img)
        f, L = fitted(d, title, 600, 330, 118); y = 1000 - len(L) * f.size * 1.04     # above the buttons and text the apps draw
        chip(d, 60, y - 76, label.upper(), F('Inter-Bold', 32), 1, pad=(22, 10)); y = draw_lines(d, 60, y, f, L)
        if fits_ar(d, 44, 600): d.text((60, y + 16), native, font=AR(44), fill=ACCENT + (255,))
        put_logo(img, (60, 60), 34); save(img, out_dir / 'thumbnail-short.jpg')

def spot_hook(s):
    """The words on the second cover: a fact from the page, never a promise."""
    if s.get('status') == 'closed': return 'CLOSED NOW'
    if s.get('status'): return 'IS IT OPEN?'
    if s.get('muslimsOnly'): return 'KNOW BEFORE YOU GO'
    if s.get('unesco'): return 'UNESCO WORLD HERITAGE'
    p = (s.get('tickets') or {}).get('price') or ''
    if re.match(r'free\b', p, re.I) and known(p) and not re.search(r'likely|some|extra|paid|SAR|AED|EGP|€|TL\b', p): return 'FREE TO VISIT'
    return 'KNOW BEFORE YOU GO'
