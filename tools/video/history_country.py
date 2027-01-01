"""GoSpotGuide: the history video of Türkiye, the UAE or Egypt, in the design of the Saudi history video (history_full.py).

  python3 tools/video/render_history.py --country turkey                     # wide + Short, covers, YouTube text
  python3 tools/video/history_country.py --country uae --layout short --still 3 20   # preview frames of one layout
Words: <country>-history-full.json / -short.json. Pictures, pins and dates of each scene: history_data.py.
Photos: only the site's own copies that need no share-alike licence (public domain, CC0, CC BY), credited on screen.
"""
import argparse, json, math, os, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, str(Path(__file__).resolve().parent))
import common, publish, short_music
from common import HERE, ROOT, COUNTRIES, outline, site_spots, site_media, safe_photos, credit_line, licence_url
from history_data import COUNTRY

ap = argparse.ArgumentParser()
ap.add_argument('--country', required=True, choices=list(COUNTRY))
ap.add_argument('--layout', choices=['wide', 'short'], help='only this video, without covers and YouTube text')
ap.add_argument('--format', default='both', choices=['wide', 'short', 'both'])
ap.add_argument('--voice', default='george')
ap.add_argument('--speed', default='1.2')
ap.add_argument('--short-speed', default='0.9')
ap.add_argument('--script')
ap.add_argument('--out')
ap.add_argument('--still', nargs='*', type=float)
ap.add_argument('--pack', action='store_true', help='covers and YouTube text only (no chapters), no video')
A = ap.parse_args()
H_ = COUNTRY[A.country]; C = COUNTRIES[A.country]; FILE = H_['file']
_was = {name: getattr(common, name) for name in ('AMBER', 'RED')}
common.theme(A.country, vars(publish))       # before the covers are made
OUT = Path(A.out or HERE / 'out' / FILE); OUT.mkdir(parents=True, exist_ok=True)
load = lambda p: json.load(open(p, encoding='utf-8'))

def narration(kind):
    """The words of one video. An edited script (from Studio) belongs to the video whose scenes it has."""
    own = load(HERE / f"{FILE}-{'full' if kind == 'wide' else 'short'}.json")
    if A.script:
        ed = load(A.script); keys = {k for k, _ in ed}; short = {k for k, _ in load(HERE / f'{FILE}-short.json')}
        if (kind == 'short') == (keys <= short): return ed
    return own

DATA = site_spots(A.country); BY = {s['id']: s for s in DATA['spots']}; COUNT = len(BY)
_media = site_media(A.country)
def media_of(ref):
    spot, name = ref.split('/'); m = next((m for m in _media[spot] if Path(m['src']).stem == name), None)
    if not m or not safe_photos([m]): raise SystemExit(f'photo {ref} is missing or its licence does not allow a video')
    return m
def credit(m): return credit_line(m).replace(', via Wikimedia Commons', '').replace(', via Flickr', '').replace('Photo: *_*', 'Photo: *_* (Flickr)').replace('Ras Al Khaimah Department of Antiquities and Museums, in…', 'RAK Antiquities and Museums')
def refs(kind):
    keys = {k for k, _ in narration(kind)}
    return [p[:2] for k, g in H_['scenes'].items() if k in keys for p in g.get('photo') or []]

# ---------- the whole job: both videos, covers and text ----------
def driver():
    kinds = ['wide', 'short'] if A.format == 'both' else [A.format]
    json.dump(narration(kinds[0]), open(OUT / 'script.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if A.still or not A.pack:
        run = []
        for k in kinds:
            cmd = [sys.executable, __file__, '--country', A.country, '--layout', k, '--out', str(OUT), '--voice', A.voice, '--speed', A.speed if k == 'wide' else A.short_speed]
            if A.script: cmd += ['--script', A.script]
            if A.still: cmd += ['--still'] + [str(x) for x in A.still]
            run.append(subprocess.Popen(cmd))
        if any([p.wait() for p in run]): raise SystemExit('rendering failed')      # waits for both
    if A.still: return
    main = OUT / kinds[0] / 'timing.json'; tm = load(main) if main.exists() and not A.pack else None
    if tm: (OUT / 'subtitles.srt').write_text((OUT / f'subtitles-{kinds[0]}.srt').read_text(encoding='utf-8'), encoding='utf-8')
    (OUT / 'subtitles-wide.srt').unlink(missing_ok=True)
    y = H_['yt']; url = f'https://gospotguide.com/{A.country}/'
    ch = publish.fit_chapters([(0 if k == 'title' else st, 'Intro' if k == 'title' else H_['labels'][k]) for k, st in tm['start'].items() if k == 'title' or k in H_['labels']], tm['total']) if tm and kinds[0] == 'wide' else []
    used = {r: media_of(r) for k in kinds for r, _ in refs(k)}
    cred = list(dict.fromkeys(' '.join(x for x in (credit_line(m), m.get('page'), licence_url(m.get('license'))) if x) for m in used.values()))
    name = H_['places']
    publish.write(OUT, {
        'title': y['title'], 'titles': y['titles'],
        'description': '\n'.join([y['sum'], f'Places to visit, maps and travel guides: {url}', ''] + (['Chapters:'] + [f'{publish.chapter_time(t)} {l}' for t, l in ch] + [''] if ch else []) +
                                 ['This is a short overview. Dates of early periods are approximate.', '', 'Sources:', f'- GoSpotGuide ({url})'] + [f'- {s}' for s in H_['sources']] + [f'- {c}' for c in cred] +
                                 ['- Map: Natural Earth (public domain)', ''] + publish.FOLLOW + ['', y['hashes']]),
        'tags': ', '.join(publish.fit_tags(y['tags'])), 'hashtags': y['hashes'], 'title_ar': y['title_ar'],
        'description_ar': y['desc_ar'] and y['desc_ar'] + f'\n\nالدليل الكامل: https://gospotguide.com/ar/{A.country}/',
        'shorts_title': y['shorts'], 'shorts_description': f"{y['sum']}\n\nFull video on our channel. Travel guides: {url}\n\n" + '\n'.join(cred) + f"\n\n{y['shash']}",
        'comment': f"{y['comment']}\nPlaces to visit, maps and guides: {url}", 'caption': f"{y['sum']}\n\n{url}\n\n{y['hashes']}",
        'settings': [['Playlist', f'{name} History'.replace('the ', '')], ['Category', 'Travel & Events'], ['Video language', 'English'], ['Location', C['name']], ['Audience', 'Not made for kids']]})
    pics = [Image.open(ROOT / used[r]['src']).convert('RGB') for r in sorted(used, key=lambda r: y['pics'].index(r) if r in y['pics'] else 99)[:3]]
    logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
    publish.covers(OUT, pics, H_['cover'], y['native'], y['label'], y['hook'], logo, wide='wide' in kinds, short='short' in kinds)

if not A.layout: driver(); sys.exit()

# ---------- one video ----------
WIDE = A.layout == 'wide'; WORK = OUT / A.layout; WORK.mkdir(exist_ok=True)
W, H, FPS = (1920, 1080, 30) if WIDE else (1080, 1920, 30)
if WIDE:
    BOX = (1010, 175, 800, 690); WX, TY0, WW, GX, SW = 110, 300, 800, 400, 380
    PW, PH, PX, PY = 820, 680, 1000, 165; TX0, TX1, TY, BR = 110, 1810, 142, (110, 22)
else:
    BOX = (90, 300, 900, 760); WX, TY0, WW, GX, SW = 90, 1150, 880, 450, 430
    PW, PH, PX, PY = 960, 820, 60, 290; TX0, TX1, TY, BR = 90, 990, 190, (90, 70)
NAVY = (11, 18, 32); NAVY2 = (21, 32, 54); WHITE = (255, 255, 255); MUTED = (165, 175, 196)
ACCENT = (56, 196, 112); FLAG = (0, 108, 53); GREEN = (0, 145, 72); AMBER = (232, 140, 40)
common.theme(A.country, globals())
def recolour(x):
    """history_data.py marks highlights with the usual amber and red; the country's own take their place."""
    if isinstance(x, dict): return {k: recolour(v) for k, v in x.items()}
    if isinstance(x, tuple) and x in _was.values(): return getattr(common, next(k for k, v in _was.items() if v == x))
    return type(x)(recolour(v) for v in x) if type(x) in (list, tuple) else x
H_ = recolour(H_)
def F(name, size): return common.AR(size) if name == 'AR' else common.F(name, size)
def ease(x): x = min(max(x, 0.0), 1.0); return 1 - (1 - x) ** 3
def rgba(c, a): return c + (int(255 * max(0, min(1, a))),)
def text(d, xy, s, font, color, a=1.0, anchor='la'):
    if a > 0: d.text(xy, s, font=font, fill=rgba(color, a), anchor=anchor)
wrap = common.wrap
def chip(d, x, y, s, a, bg=None):
    bg = bg or FLAG
    f = F('Inter-Bold', 30); h = 58
    if a <= 0: return y
    w = d.textlength(s, font=f); x += 30 * (1 - a)
    d.rounded_rectangle((x, y, x + w + 52, y + h), h // 2, fill=rgba(bg, a)); text(d, (x + 26, y + h / 2), s, f, WHITE, a, 'lm')
    return y + h + 16

# ---------- map ----------
LON0, LON1, LAT0, LAT1 = C['bounds']; asp = C['aspect']
KX = min(BOX[2] / (LON1 - LON0), (BOX[3] - 60) / ((LAT1 - LAT0) * asp)); KY = KX * asp   # a tall country stays behind the photos
MX0 = BOX[0] + (BOX[2] - KX * (LON1 - LON0)) / 2; MY0 = BOX[1] + (BOX[3] - KY * (LAT1 - LAT0)) / 2
def LL(p):
    if isinstance(p, str): la, lo = BY[p]['coords']
    else: la, lo = p
    return MX0 + (lo - LON0) * KX, MY0 + (LAT1 - la) * KY
RINGS = [[LL((la, lo)) for lo, la in r] for r in outline(A.country)]
MAIN = RINGS[0]; seg = [0.0]
for a_, b_ in zip(MAIN, MAIN[1:]): seg.append(seg[-1] + math.dist(a_, b_))
_mk = Image.new('L', (W * 2, H * 2)); _md = ImageDraw.Draw(_mk)
for r in RINGS: _md.polygon([(x * 2, y * 2) for x, y in r], fill=255)
MASK = _mk.resize((W, H), Image.LANCZOS)
def base():
    img = Image.new('RGB', (W, H), NAVY); g = Image.new('L', (W, H), 0)
    ys = [p[1] for r in RINGS for p in r]; ImageDraw.Draw(g).ellipse((BOX[0] - 50, min(ys) - 80, BOX[0] + BOX[2] + 50, max(ys) + 80), fill=40)
    img.paste(NAVY2, (0, 0), g.filter(ImageFilter.GaussianBlur(120))); return img
BASE = base()
RIVERS = [[LL((la, lo)) for lo, la in r if la >= 21.99] for r in load(HERE / 'map.json')['river'].get(A.country, [])]
def border(img, a=1.0):
    d = ImageDraw.Draw(img, 'RGBA')
    for r in RIVERS: d.line(r, fill=rgba(ACCENT, a * .6), width=3, joint='curve')
    for r in RINGS: d.line(r + [r[0]], fill=rgba(ACCENT, a), width=4 if r is MAIN else 3, joint='curve')
def with_map(shade, alpha, a=1.0):
    img = BASE.copy(); img.paste(shade, (0, 0), MASK.point(lambda v: int(v * alpha))); border(img, a); return img
MAP = with_map(ACCENT, .10); FULL = with_map(GREEN, .34); END = with_map(GREEN, .16, .7)
def draw_on(img, p):
    """The border draws itself, then the islands appear."""
    L = seg[-1] * p; pts = [MAIN[0]]
    for i in range(1, len(MAIN)):
        if seg[i] <= L: pts.append(MAIN[i])
        else: break
    if len(pts) > 1: ImageDraw.Draw(img, 'RGBA').line(pts, fill=ACCENT, width=4, joint='curve')

def pin(img, p, label, a, t, color=None, side='r', pulse=True, size=13):
    if a <= 0: return
    color = color or ACCENT; d = ImageDraw.Draw(img, 'RGBA'); x, y = LL(p)
    if pulse:
        ph = (t * 0.9) % 1.0; r = size + 30 * ph; d.ellipse((x - r, y - r, x + r, y + r), outline=rgba(color, a * (1 - ph) * 0.8), width=3)
    s = size * (0.6 + 0.4 * a); d.ellipse((x - s, y - s, x + s, y + s), fill=rgba(color, a), outline=rgba(WHITE, a), width=3)
    if label:
        f = F('Inter-SemiBold', 34); tw = d.textlength(label, font=f); lx = x + 34 if side == 'r' else x - 34 - tw
        lx = min(max(lx, 40), W - 40 - tw)
        if lx - 14 < x + size and lx + tw + 14 > x - size: y -= 58            # would cover its own dot at the edge of the picture
        d.rounded_rectangle((lx - 14, y - 28, lx + tw + 14, y + 28), 14, fill=rgba(NAVY, a * 0.82)); text(d, (lx, y), label, f, WHITE, a, 'lm')

def dashed(img, ps, p):
    d = ImageDraw.Draw(img, 'RGBA'); pts = [LL(q) for q in ps]; L = sum(math.dist(a, b) for a, b in zip(pts, pts[1:])) * p; acc = 0
    for a, b in zip(pts, pts[1:]):
        sl = math.dist(a, b); n = max(1, int(sl // 22))
        for i in range(n):
            if acc + i * 22 > L: return
            q = lambda f: (a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f)
            d.line([q(i / n), q(min(1, (i + 0.55) / n))], fill=AMBER, width=5)
        acc += sl

def derrick(img, p, a):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); x, y = LL(p); y -= 20; c = rgba(WHITE, a)
    d.line([(x - 24, y), (x, y - 78), (x + 24, y)], fill=c, width=5)
    for f_ in (0.33, 0.66): yy = y - 78 * (1 - f_); hw = 24 * f_; d.line([(x - hw, yy), (x + hw, yy)], fill=c, width=4)
    d.line([(x - 24, y), (x + 16, y - 52)], fill=c, width=3); d.line([(x + 24, y), (x - 16, y - 52)], fill=c, width=3)

# ---------- photos ----------
_ph = {}
PMASK = Image.new('L', (PW, PH), 0); ImageDraw.Draw(PMASK).rounded_rectangle((0, 0, PW - 1, PH - 1), 36, fill=255)
def photo(img, ref, words_, a, t):
    if a <= 0: return
    if ref not in _ph:
        im = Image.open(ROOT / media_of(ref)['src']).convert('RGB'); s = max(PW * 1.12 / im.width, PH * 1.12 / im.height)
        _ph[ref] = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    src = _ph[ref]; z = 1.0 + 0.015 * min(t, 14)
    cw, ch = PW * 1.1 / z, PH * 1.1 / z; cx, cy = (src.width - cw) / 2, (src.height - ch) / 2
    img.paste(src.resize((PW, PH), Image.BICUBIC, box=(cx, cy, cx + cw, cy + ch)), (PX, PY + int(30 * (1 - a))), PMASK.point(lambda v: int(v * a)))
    d = ImageDraw.Draw(img, 'RGBA'); s = f'{words_}  ·  {credit(media_of(ref))}'; fs = 24
    while fs > 16 and d.textlength(s, font=F('Inter-Medium', fs)) > PW - 90: fs -= 1
    f = F('Inter-Medium', fs)
    d.rounded_rectangle((PX + 24, PY + PH - 70, PX + 52 + d.textlength(s, font=f), PY + PH - 24), 18, fill=rgba(NAVY, a * 0.75)); text(d, (PX + 38, PY + PH - 47), s, f, WHITE, a * 0.95, 'lm')

# ---------- timeline, brand, words ----------
TL = H_['TL']
def tlx(yr):
    if yr <= TL[0]: return TX0
    if yr >= TL[-1]: return TX1
    i = max(j for j in range(len(TL)) if TL[j] <= yr); f = (yr - TL[i]) / (TL[i + 1] - TL[i]); return TX0 + (TX1 - TX0) * (i + f) / (len(TL) - 1)
def timeline(img, tl, t):
    d = ImageDraw.Draw(img, 'RGBA'); d.line([(TX0, TY), (TX1, TY)], fill=rgba(MUTED, .35), width=4); x = None
    if tl: x = tlx(tl[0]) + (tlx(tl[1]) - tlx(tl[0])) * ease(t / .9); d.line([(TX0, TY), (x, TY)], fill=ACCENT, width=6)
    for y_ in TL:
        q = tlx(y_); on = x is not None and q <= x + 1
        d.ellipse((q - 9, TY - 9, q + 9, TY + 9), fill=ACCENT if on else NAVY2, outline=ACCENT if on else MUTED, width=3)
    text(d, (TX0, TY - 28), H_['start'], F('Inter-SemiBold', 24), MUTED, 1, 'lb'); text(d, (TX1, TY - 28), 'Today', F('Inter-SemiBold', 24), MUTED, 1, 'rb')
    if x is not None: d.ellipse((x - 14, TY - 14, x + 14, TY + 14), fill=WHITE)
LOGO = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
LOGO_S = LOGO.resize((int(LOGO.width * 46 / LOGO.height), 46), Image.LANCZOS); LOGO_B = LOGO.resize((int(LOGO.width * 120 / LOGO.height), 120), Image.LANCZOS)
def brand(img, a=1.0):
    if a > 0: img.paste(LOGO_S, BR, LOGO_S.getchannel('A').point(lambda v: int(v * a)))
def big(d, s, width, most, least=60, name='InterDisplay-Black'):
    while most > least and d.textlength(s, font=F(name, most)) > width: most -= 4
    return F(name, most)
def words(img, t, year, title, sub, yc=ACCENT):
    d = ImageDraw.Draw(img, 'RGBA'); y = TY0; k = ease(t / .5)
    if year: f = big(d, year, WW, 150); text(d, (WX - 40 * (1 - k), y), year, f, yc, k); y += f.size + 18
    k = ease((t - .25) / .5); f = F('InterDisplay-Bold', 66)
    for ln in wrap(d, title, f, WW): text(d, (WX - 40 * (1 - k), y), ln, f, WHITE, k); y += 80
    if sub:
        k = ease((t - .6) / .5); y += 10
        for ln in wrap(d, sub, F('Inter-Medium', 40), WW): text(d, (WX, y), ln, F('Inter-Medium', 40), MUTED, k); y += 54
    return y + 22

# ---------- scenes ----------
MARKS = {}
def mark(k, i): m = MARKS.get(k); return (m[min(i, len(m) - 1)] if m else .5 + 3.0 * i)
def pic_at(k, p): return mark(k, p[2]) + (p[3] if WIDE else min(p[3], .9))      # a Short has little time: the picture comes soon
def at(k, w): return w if not isinstance(w, tuple) else mark(k, w[0]) + w[1]
def sc_scene(key, g):
    def f(t, dur):
        img = (FULL if g.get('fill') else MAP).copy(); timeline(img, g.get('tl'), t); brand(img)
        r = g.get('route')
        if r and t > mark(key, r[1]) + r[2]: dashed(img, r[0], ease((t - mark(key, r[1]) - r[2]) / r[3]))
        if g.get('derrick'): derrick(img, g['derrick'], ease((t - .4) / .5))
        for p, lab, w, sd, c in g.get('pins', []): pin(img, p, lab, ease((t - at(key, w)) / .5), t, c, sd)
        P_ = g.get('photo') or []
        for i, p in enumerate(P_):
            m = pic_at(key, p); end = 1e9
            if i + 1 < len(P_): end = pic_at(key, P_[i + 1]) + .6          # the next picture covers it first
            elif len(p) > 4: end = mark(key, p[4]) - .3
            if t < end: photo(img, p[0], p[1], ease((t - m) / .6) * (1 if i + 1 < len(P_) or len(p) < 5 else 1 - ease((t - end + .5) / .5)), max(0, t - m))
        yc = g.get('yc') or ACCENT; y = words(img, t, g['y'], g['h'], g['sub'], yc); d = ImageDraw.Draw(img, 'RGBA')
        for s_, m, o in g.get('chips', []): y = chip(d, WX, y, s_, ease((t - mark(key, m) - o) / .5), AMBER if yc == AMBER else FLAG)
        for yr, tx, m, o in g.get('cards', []):
            k = ease((t - mark(key, m) - o) / .45)
            if k > 0:
                x = WX + 20 * (1 - k); d.rounded_rectangle((x, y, x + min(WW, 760), y + 76), 18, fill=rgba(NAVY2, k), outline=rgba(ACCENT, k * .5), width=2)
                text(d, (x + 26, y + 38), yr, F('InterDisplay-Bold', 40), ACCENT, k, 'lm'); text(d, (x + 160, y + 38), tx, F('Inter-SemiBold', 34), WHITE, k, 'lm')
            y += 90
        return img
    return f

def sc_title(t, dur):
    img = MAP.copy() if t > 2.4 else BASE.copy()
    if t <= 2.4: draw_on(img, ease(t / 2.4))
    if 1.6 < t <= 2.4: img = Image.blend(img, MAP, (t - 1.6) / .8)
    brand(img, ease(t / .8)); d = ImageDraw.Draw(img, 'RGBA'); y = 300 if WIDE else 1180
    f = min((big(d, s, WW, 170) for s in H_['title']), key=lambda q: q.size)
    for i, s in enumerate(H_['title']): k = ease((t - .3 - .2 * i) / .7); text(d, (WX - 40 * (1 - k), y), s, f, WHITE, k); y += f.size * 1.02
    text(d, (WX + 4, y + 36), H_['story'], big(d, H_['story'], WW, 60, 36, 'InterDisplay-SemiBold'), ACCENT, ease((t - 1.0) / .7))
    arab = any('\u0600' <= c <= '\u06ff' for c in H_['native']); text(d, (WX + 4, y + 124), H_['native'], F('AR' if arab else 'Inter-Medium', 44), MUTED, ease((t - 1.5) / .7))
    return img

UN = sorted(DATA['unesco'], key=lambda u: u['year']); NUN = len(UN)
SHORT_UN = {'Historic Areas of Istanbul': 'Istanbul', 'Göreme National Park and the Rock Sites of Cappadocia': 'Cappadocia', 'Great Mosque and Hospital of Divriği': 'Divriği', 'Hattusha: the Hittite Capital': 'Hattusa', 'Nemrut Dağ': 'Mount Nemrut',
            'Archaeological Site of Troy': 'Troy', 'Sardis and the Lydian Tumuli of Bin Tepe': 'Sardis', 'Hierapolis-Pamukkale': 'Pamukkale', 'Cultural Sites of Al Ain (Hafit, Hili, Bidaa Bint Saud and Oases Areas)': 'Al Ain',
            'Memphis and its Necropolis — the Pyramid Fields from Giza to Dahshur': 'Pyramid Fields', 'Ancient Thebes with its Necropolis': 'Ancient Thebes', 'Nubian Monuments from Abu Simbel to Philae': 'Nubian temples',
            'Saint Catherine Area': 'Saint Catherine', 'Wadi Al-Hitan (Whale Valley)': 'Whale Valley'}
LIST = [u for u in UN if u['name'] in SHORT_UN or NUN < 9 or u['name'] in ('Ephesus',)]
def sc_unesco(t, dur):
    img = FULL.copy(); timeline(img, H_['scenes']['unesco']['tl'], t); brand(img); d = ImageDraw.Draw(img, 'RGBA')
    s2 = mark('unesco', 1) if len(SAY.get('unesco', [])) > 1 else .8
    for i, u in enumerate(UN):
        a = ease((t - (.8 + .5 * i if u['year'] == UN[0]['year'] else s2 + .2 + i * .07)) / .4)
        pin(img, u['spot'], None, a, t + i * .13, None, pulse=False, size=11)
    k = ease(t / .5); yrs = f"{UN[0]['year']}"
    if t < s2 and s2 > 1: words(img, t, yrs, 'The first World Heritage Sites' if sum(u['year'] == UN[0]['year'] for u in UN) > 1 else 'The first World Heritage Site', None)
    else:
        k = ease((t - s2 + .1) / .5); n = str(max(1, round(NUN * ease((t - s2) / 1.0)))); f = F('InterDisplay-Black', 200); text(d, (WX, TY0 - 20), n, f, ACCENT, k)
        x = WX + d.textlength(str(NUN), font=f) + 34; text(d, (x, TY0 + 26), 'UNESCO World', F('InterDisplay-Bold', 60), WHITE, k); text(d, (x, TY0 + 98), 'Heritage Sites', F('InterDisplay-Bold', 60), WHITE, k)
        two = len(LIST) > 5
        for i, u in enumerate(LIST):
            q = ease((t - s2 - .4 - i * .12) / .4); x = WX + (i % 2 * GX if two else 0); y = TY0 + 230 + (i // 2 if two else i) * 62
            text(d, (x, y), str(u['year']), F('InterDisplay-Bold', 34), ACCENT, q); text(d, (x + 100, y), SHORT_UN.get(u['name'], u['name']), F('Inter-Medium', 34), WHITE, q)
        if len(LIST) < NUN: text(d, (WX, TY0 + 240 + (len(LIST) + 1) // 2 * 62), f'and {NUN - len(LIST)} more', F('Inter-Medium', 30), MUTED, ease((t - s2 - 1.8) / .5))
    return img

ALLP = [LL(tuple(s['coords'])) for s in DATA['spots'] if s.get('coords')]
def dots(img, t):
    d = ImageDraw.Draw(img, 'RGBA')
    for x, y in ALLP:
        a = ease((t - .3 - (x - BOX[0]) / BOX[2] * 2.0) / .4)
        if a > 0: d.ellipse((x - 5, y - 5, x + 5, y + 5), fill=rgba(ACCENT, .85 * a))
def sc_today(t, dur):
    g = H_['scenes']['today']; img = FULL.copy(); timeline(img, (TL[-1], TL[-1]), t); brand(img); dots(img, t); d = ImageDraw.Draw(img, 'RGBA')
    y = words(img, t, g['y'], g['h'], None)
    for i, (v, lab) in enumerate(g['stats']):
        v = {'unesco': NUN, 'places': COUNT}.get(v, v); st = max(1.2, (mark('today', 1) if len(SAY.get('today', [])) > 1 else 1.6) - .4) + i * .45; k = ease((t - st) / .5)
        if k <= 0: continue
        x = WX + (i % 2) * (SW + 30); yy = y + (i // 2) * 170; n = v if v > 1500 else round(v * ease((t - st) / 1.1))
        d.rounded_rectangle((x, yy, x + SW, yy + 150), 24, fill=rgba(NAVY2, k), outline=rgba(ACCENT, .6 * k), width=3)
        text(d, (x + 28, yy + 18), str(n), F('InterDisplay-Black', 70), ACCENT, k); text(d, (x + 28, yy + 104), lab, F('Inter-Medium', 29), WHITE, k)
    return img

def sc_end(t, dur):
    img = END.copy(); dots(img, t + 9); d = ImageDraw.Draw(img, 'RGBA'); k = ease((t - .2) / .6); EY = 260 if WIDE else 1090
    img.paste(LOGO_B, (WX, int(EY + 20 * (1 - k))), LOGO_B.getchannel('A').point(lambda v: int(v * k)))
    text(d, (WX, EY + 150), 'gospotguide.com', big(d, 'gospotguide.com', WW, 104), ACCENT, ease((t - .4) / .6))
    text(d, (WX + 2, EY + 280), f"{COUNT} places to explore", F('Inter-SemiBold', 42), WHITE, ease((t - .8) / .6))
    if not WIDE: chip(d, WX, EY + 350, 'Full video on our channel', ease((t - 1.4) / .5))
    who = list(dict.fromkeys(credit(media_of(r)).replace('Photo: ', '') for r, _ in refs(A.layout)))
    src = ['Facts: GoSpotGuide, ' + ', '.join(H_['sources']), 'Photos: ' + '; '.join(who), 'Map: Natural Earth · Voice: Kokoro TTS · Music: original · Sounds: Earshot']
    y = EY + 360 if WIDE else 112; f = F('Inter-Regular', 23 if WIDE else 22)
    for i, s in enumerate(src):
        for ln in wrap(d, s, f, WW + 40): text(d, (WX, y), ln, f, MUTED, ease((t - 1.4 - i * .15) / .5)); y += 31
    return img

FN = {'title': sc_title, 'end': sc_end, 'unesco': sc_unesco, 'today': sc_today}
for k_, g_ in H_['scenes'].items(): FN.setdefault(k_, sc_scene(k_, g_))

# ---------- voice and timing ----------
def say_number(n):
    ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); tens = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
    if n < 20: return ones[n]
    if n < 100: return tens[n // 10 - 2] + ('-' + ones[n % 10] if n % 10 else '')
    if n < 1000: return ones[n // 100] + ' hundred' + (' and ' + say_number(n % 100) if n % 100 else '')
    return say_number(n // 1000) + ' thousand' + ((' and ' if n % 1000 < 100 else ' ') + say_number(n % 1000) if n % 1000 else '')
SCRIPT = [(k, [x.replace('{places}', say_number(COUNT)) for x in s]) for k, s in narration(A.layout) if k in FN and s]
SAY = dict(SCRIPT); LEAD, GAP, TAIL = (.6, .55, .8) if WIDE else (.35, .3, .5)
SC, VO, SUBS, acc = [], [], [], 0.0
if A.still is None:
    import soundfile as sf
    common.progress.begin('voice', A.layout, sum(len(s) for _, s in SCRIPT))
    for k, sents in SCRIPT:
        t = LEAD; MARKS[k] = []
        for f, d_, tx in common.synth(WORK, k, sents, A.voice, A.speed):
            x, sr = sf.read(str(WORK / f), dtype='float32'); nz = np.where(np.abs(x) > .01)[0]
            if len(nz): x = x[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.08 * sr)]
            MARKS[k].append(t); VO.append((acc + t, x)); SUBS.append((acc + t, acc + t + len(x) / sr, tx)); t += len(x) / sr + GAP
        dur = round(max(4.4 if WIDE else 3.4, t - GAP + TAIL + (3.0 if k == 'end' else 1.2 if k in ('today', 'unesco') else 0)), 2); SC.append((k, dur)); acc += dur
else:
    for k, s in SCRIPT: SC.append((k, 9.0)); acc += 9.0
START = {}; acc = 0.0
for k, s in SC: START[k] = acc; acc += s
TOTAL = acc
def frame(k, t, dur, g):
    img = FN[k](t, dur)
    if g < .4: img = Image.blend(Image.new('RGB', img.size), img, g / .4)
    if g > TOTAL - .8: img = Image.blend(img, Image.new('RGB', img.size), min(1, (g - TOTAL + .8) / .8))
    return img
if A.still is not None:                                 # --still N = the Nth second, counting 9 seconds for every scene
    for ts in A.still:
        k = next((k for k, s in reversed(SC) if START[k] <= ts), SC[0][0]); frame(k, ts - START[k], 9.0, max(ts, .5)).save(OUT / f'still_{ts:05.1f}_{A.layout}.jpg', quality=88)
    sys.exit()

silent = WORK / 'video.mp4'
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '10M', '-bufsize', '20M', '-profile:v', 'high', '-pix_fmt', 'yuv420p', str(silent)], stdin=subprocess.PIPE)
i = 0; common.progress.begin('draw', A.layout, TOTAL * FPS)
for k, s in SC:
    while i / FPS < START[k] + s - 1e-6:
        g = i / FPS; ff.stdin.write(frame(k, g - START[k], s, g).tobytes()); i += 1; common.progress.tick('draw', A.layout)
    print(A.layout, 'scene', k, flush=True)
ff.stdin.close(); ff.wait()
if ff.returncode: raise SystemExit('ffmpeg failed')

# ---------- sound ----------
ev = [(START[k] - .15, 'whoosh') for k, _ in SC[1:]] + [(.35, 'pop')]
for k, _ in SC:
    g = H_['scenes'].get(k, {}); s = START[k]
    ev += [(s + at(k, p[2]), 'pop') for p in g.get('pins', [])] + [(s + pic_at(k, p), 'whoosh') for p in g.get('photo') or []]
    ev += [(s + mark(k, c[1]) + c[2], 'pop') for c in g.get('chips', [])] + [(s + mark(k, c[2]) + c[3], 'tick') for c in g.get('cards', [])]
    if k == 'today': ev += [(s + max(1.2, (mark(k, 1) if len(SAY[k]) > 1 else 1.6) - .4) + n * .45, 'tick') for n in range(4)]
    if k == 'unesco': ev += [(s + (mark(k, 1) if len(SAY[k]) > 1 else .8) + .4 + n * .12, 'tick') for n in range(len(LIST))]
    if k == 'end': ev += [(s + .2, 'pop')]
keep = []
for e in sorted(ev):                                    # two sounds at the same moment are one
    if e[0] >= 0 and (not keep or e[0] - keep[-1][0] >= .1): keep.append(e)
buf = np.zeros(int((TOTAL + 1) * 24000), np.float32)
for st, x in VO: n = int(st * 24000); buf[n:n + len(x)] += x
sf.write(str(WORK / 'voice.wav'), buf[:int(TOTAL * 24000)], 24000, subtype='PCM_16')
short_music.mix(str(WORK / 'voice.wav'), TOTAL, str(WORK / 'audio.m4a'), str(WORK), seed=FILE, sfx=keep)
final = OUT / f'{FILE}-{A.layout}.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(silent), '-i', str(WORK / 'audio.m4a'), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', str(final)], check=True)
silent.unlink(missing_ok=True)
common.write_srt(SUBS, OUT / f'subtitles-{A.layout}.srt')
json.dump({'total': TOTAL, 'start': START}, open(WORK / 'timing.json', 'w'))
print('wrote', final, round(TOTAL, 1), 's')
