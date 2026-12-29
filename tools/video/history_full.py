"""GoSpotGuide: the complete Saudi Arabia history, 16:9 (1920x1080), 30 fps, in the owner-approved design of history_short.py.

Called by render_history.py for the wide video (or alone, with --layout wide):
  python3 tools/video/history_full.py --layout wide --out tools/video/out/history --voice george --speed 0.9
  python3 tools/video/history_full.py --layout wide --out /tmp/h --still 3 20 60      # preview frames only
Narration: saudi-history-full.json ({places} = the number of Saudi places on the site, said in words).
Big map + timeline at the top, the year and words below, photos from the site (credited), all spots on the map
for Vision 2030, and the live place count on the end card. Sound: the voice (Kokoro, same names as the full video),
a soft music bed made in code (short_music.py), ducked under the voice, and card sounds made with Earshot (sfx-earshot/).
"""
import argparse, json, math, os, subprocess, sys, wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parent))
import common, short_music
from common import HERE, ROOT, site_spots

ap = argparse.ArgumentParser()
ap.add_argument('--out', default=str(HERE / 'out' / 'history'))
ap.add_argument('--voice', default='george')
ap.add_argument('--speed', default='0.9', help='Kokoro pace for the Short (bigger = slower); the Short is brisker than the full video')
ap.add_argument('--script', default=None, help='narration; default saudi-history-short.json (Short) or saudi-history.json (wide)')
ap.add_argument('--still', nargs='*', type=float)
ap.add_argument('--name', default=None)
ap.add_argument('--layout', default='short', choices=['short', 'wide'], help='short = 9:16 Short, wide = 16:9 full video, same design')
A = ap.parse_args()
OUT = Path(A.out); OUT.mkdir(parents=True, exist_ok=True)
WORK = OUT / ('wide-new' if A.layout == 'wide' else 'short'); WORK.mkdir(exist_ok=True)      # voice cache and scene files for the Short
WIDE = A.layout == 'wide'
NAME = A.name or ('saudi-history-wide.mp4' if WIDE else 'saudi-history-short.mp4')
W, H, FPS = (1920, 1080, 30) if WIDE else (1080, 1920, 30)
# layout: map, words column, photo frame, timeline, brand, grids (the 16:9 video puts the words left and the map right)
if WIDE:
    MX0, MY0, MW = 1010, 175, 800
    WX, TY0, WW, GX, GW, SX, SW = 110, 300, 800, 400, 380, 410, 380
    PW, PH, PX, PY = 820, 680, 1000, 165
    TX0, TX1, TY, BR = 110, 1810, 142, (110, 22)
else:
    MX0, MY0, MW = 90, 300, 900
    WX, TY0, WW, GX, GW, SX, SW = 90, 1150, 880, 450, 420, 460, 430
    PW, PH, PX, PY = 960, 820, 60, 290
    TX0, TX1, TY, BR = 90, 990, 190, (90, 70)
NAVY = (11, 18, 32); NAVY2 = (21, 32, 54); WHITE = (255, 255, 255); MUTED = (165, 175, 196)
ACCENT = (56, 196, 112); FLAG = (0, 108, 53); GREEN = (0, 145, 72); RED = (214, 88, 64); AMBER = (232, 140, 40)
def F(name, size): return common.AR(size) if name == 'AR' else common.F(name, size)

def ease(x): x = min(max(x, 0.0), 1.0); return 1 - (1 - x) ** 3
def inout(x): x = min(max(x, 0.0), 1.0); return 3 * x * x - 2 * x * x * x
def rgba(c, a): return c + (int(255 * max(0, min(1, a))),)

def text(d, xy, s, font, color, a=1.0, anchor='la'):
    if a <= 0: return
    d.text(xy, s, font=font, fill=rgba(color, a), anchor=anchor)

def wrap(d, s, font, width):
    out, line = [], ''
    for w in s.split():
        t = (line + ' ' + w).strip()
        if d.textlength(t, font=font) <= width or not line: line = t
        else: out.append(line); line = w
    if line: out.append(line)
    return out

def chip(d, x, y, s, font, a, bg=FLAG, fg=WHITE, pad=(26, 14)):
    if a <= 0: return y
    w = d.textlength(s, font=font); h = font.size + 2 * pad[1]
    x += 30 * (1 - a)
    d.rounded_rectangle((x, y, x + w + 2 * pad[0], y + h), h // 2, fill=rgba(bg, a))
    text(d, (x + pad[0], y + h / 2), s, font, fg, a, 'lm')
    return y + h

# ---------- data ----------
_d = site_spots()['spots']
NAMED = ['masmak-fort', 'at-turaif', 'al-ahsa-oasis', 'abha-muftaha', 'hail-regional-museum', 'masjid-al-haram', 'masjid-an-nabawi', 'historic-jeddah',
         'king-fahd-park-dammam', 'dadan-jabal-ikmah', 'hegra', 'al-ukhdood', 'tabuk-castle']
spots = {'count': len(_d), 'pts': [x['coords'] for x in _d], 'named': {x['id']: x['coords'] for x in _d if x['id'] in NAMED}}
COUNT = spots['count']
def LL(i): la, lo = spots['named'][i]; return (lo, la)
RIY = LL('masmak-fort'); DIR = LL('at-turaif'); HASA = LL('al-ahsa-oasis'); ABHA = LL('abha-muftaha'); HAIL = LL('hail-regional-museum')
MAK = LL('masjid-al-haram'); MAD = LL('masjid-an-nabawi'); JED = LL('historic-jeddah'); DAM = LL('king-fahd-park-dammam')
ULA = LL('dadan-jabal-ikmah'); HEG = LL('hegra'); NAJ = LL('al-ukhdood'); TAB = LL('tabuk-castle'); NEOM = (35.18082, 27.997437)

# ---------- map (Natural Earth outline) ----------
geo = json.load(open(HERE / 'sau.geo.json'))['features'][0]['geometry']['coordinates'][0]
LON0, LON1, LAT0, LAT1 = 34.2, 56.0, 15.8, 32.6
KX = MW / (LON1 - LON0); KY = KX * 1.095
def proj(ll): lo, la = ll; return (MX0 + (lo - LON0) * KX, MY0 + (LAT1 - la) * KY)
PTS = [proj(p) for p in geo]
MAP_BOT = int(max(p[1] for p in PTS)) + 10
seg = [0.0]
for a_, b_ in zip(PTS, PTS[1:]): seg.append(seg[-1] + math.dist(a_, b_))
mk = Image.new('L', (W, H), 0); ImageDraw.Draw(mk).polygon(PTS, fill=255)
MASK = np.asarray(mk, np.float32) / 255
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)

def base():
    img = Image.new('RGB', (W, H), NAVY)
    # soft glow behind the map
    g = Image.new('L', (W, H), 0); ImageDraw.Draw(g).ellipse((MX0 - 50, MY0 - 40, MX0 + MW + 50, MAP_BOT + 60), fill=40)
    img.paste(NAVY2, (0, 0), g.filter(ImageFilter.GaussianBlur(120)))
    return img
BASE = base()

def territory(img, centers, color, alpha=0.45):
    if not centers: return
    k = np.zeros((H, W), np.float32)
    for ll, r in centers:
        if r <= 0: continue
        x, y = proj(ll)
        dd = np.sqrt((XX - x) ** 2 + (YY - y) ** 2)
        k = np.maximum(k, np.clip((r - dd) / 30 + 1, 0, 1))
    k = (k * MASK * alpha * 255).astype(np.uint8)
    img.paste(color, (0, 0), Image.fromarray(k, 'L'))

def draw_map(img, p=1.0, fill=True, a=1.0):
    d = ImageDraw.Draw(img, 'RGBA')
    if fill and a > 0:
        fl = Image.fromarray((MASK * 255 * 0.10 * a).astype(np.uint8), 'L'); img.paste(ACCENT, (0, 0), fl)
    if p >= 1: d.line(PTS + [PTS[0]], fill=rgba(ACCENT, a), width=4, joint='curve'); return
    L = seg[-1] * p; pts = [PTS[0]]
    for i in range(1, len(PTS)):
        if seg[i] <= L: pts.append(PTS[i])
        else:
            f = (L - seg[i - 1]) / max(1e-6, seg[i] - seg[i - 1]); x0, y0 = PTS[i - 1]; x1, y1 = PTS[i]
            pts.append((x0 + (x1 - x0) * f, y0 + (y1 - y0) * f)); break
    if len(pts) > 1: d.line(pts, fill=rgba(ACCENT, a), width=4, joint='curve')

def pin(img, ll, label, a, t, color=ACCENT, side='r', pulse=True, size=13, font=None):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); x, y = proj(ll)
    if pulse:
        ph = (t * 0.9) % 1.0; r = size + 30 * ph
        d.ellipse((x - r, y - r, x + r, y + r), outline=rgba(color, a * (1 - ph) * 0.8), width=3)
    s = size * (0.6 + 0.4 * a)
    d.ellipse((x - s, y - s, x + s, y + s), fill=rgba(color, a), outline=rgba(WHITE, a), width=3)
    if label:
        f = font or F('Inter-SemiBold', 34)
        tw = d.textlength(label, font=f)
        lx = x + 26 if side == 'r' else x - 26 - tw
        lx = min(max(lx, 40), W - 40 - tw)
        d.rounded_rectangle((lx - 14, y - 28, lx + tw + 14, y + 28), 14, fill=rgba(NAVY, a * 0.82))
        text(d, (lx, y), label, f, WHITE, a, 'lm')

def dashed(img, lls, p, a):
    d = ImageDraw.Draw(img, 'RGBA'); pts = [proj(l) for l in lls]
    tot = sum(math.dist(a_, b_) for a_, b_ in zip(pts, pts[1:])); L = tot * p; acc = 0
    for a_, b_ in zip(pts, pts[1:]):
        sl = math.dist(a_, b_); n = int(sl // 22)
        for i in range(n):
            if acc + i * 22 > L: return
            f0, f1 = i / n, min(1, (i + 0.55) / n)
            d.line([(a_[0] + (b_[0] - a_[0]) * f0, a_[1] + (b_[1] - a_[1]) * f0), (a_[0] + (b_[0] - a_[0]) * f1, a_[1] + (b_[1] - a_[1]) * f1)], fill=rgba(AMBER, a), width=5)
        acc += sl

def derrick(img, ll, a):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); x, y = proj(ll); y -= 20; c = rgba(WHITE, a)
    d.line([(x - 24, y), (x, y - 78), (x + 24, y)], fill=c, width=5)
    for f_ in (0.33, 0.66):
        yy = y - 78 * (1 - f_); hw = 24 * f_; d.line([(x - hw, yy), (x + hw, yy)], fill=c, width=4)
    d.line([(x - 24, y), (x + 16, y - 52)], fill=c, width=3); d.line([(x + 24, y), (x - 16, y - 52)], fill=c, width=3)

# ---------- photos (Wikimedia Commons, credited on screen) ----------
PHOTO_FILES = {'turaif': 'at-turaif/2.jpg', 'masmak': 'masmak-fort/1.jpg', 'hegra': 'hegra/2.jpg', 'rock': 'hail-rock-art/1.jpg', 'dadan': 'dadan-jabal-ikmah/2.jpg', 'darb': 'darb-zubaydah/1.jpg', 'rail': 'hejaz-railway-museum/3.jpg', 'jeddah': 'historic-jeddah/4.jpg', 'tarout': 'tarout-castle/5.jpg', 'tayma': 'tayma/3.jpg', 'faw': 'al-faw/3.jpg', 'kaaba': 'masjid-al-haram/4.jpg', 'nabawi': 'masjid-an-nabawi/2.jpg', 'ibrahim': 'ibrahim-palace/b1.jpg', 'dir2': 'at-turaif/5.jpg', 'murabba': 'murabba-palace/f1.jpg'}
CREDIT = {'turaif': 'At-Turaif, Diriyah · Photo: Radosław Botev, CC BY 3.0 PL', 'masmak': 'Masmak Fort, Riyadh · Photo: Francisco Anzola, CC BY 2.0',
          'hegra': 'Hegra, AlUla · Photo: Richard Mortel, CC BY 2.0', 'rock': 'Rock art, Hail region · Photo: Richard Mortel, CC BY 2.0',
          'dadan': 'Dadan, AlUla · Photo: Richard Mortel, CC BY 2.0', 'darb': 'Darb Zubaydah · Photo: A. H. Masry et al., public domain',
          'rail': 'Hejaz Railway, Madinah · Photo: Richard Mortel, CC BY 2.0', 'jeddah': 'Old gate, Jeddah · Photo: Anne and David, public domain',
          'tarout': 'Tarout Castle · Photo: Ahmed Elg, CC BY 3.0', 'tayma': 'Tayma inscription · Photo: public domain', 'faw': 'Find from Al-Faw · Photo: Nesnad, CC BY 4.0',
          'kaaba': 'Makkah today · Photo: Basheer Olakara, CC BY 2.0', 'nabawi': "The Prophet's Mosque today · Photo: TheHadiRahim, CC0", 'ibrahim': 'Ibrahim Palace, Al-Ahsa · Photo: Richard Mortel, CC BY 2.0',
          'dir2': 'At-Turaif, Diriyah · Photo: Radosław Botev, CC BY 3.0 PL', 'murabba': 'Murabba Palace, Riyadh · Photo: Radosław Botev, CC BY 3.0 PL'}
PHOTOS = {}
for k in CREDIT:
    im = Image.open(ROOT / 'assets' / 'photos' / PHOTO_FILES[k]).convert('RGB')
    if k == 'kaaba': im = im.crop((8, int(im.height * .1), im.width - 8, int(im.height * .91)))     # the file has dark bars above and below
    s = max(PW * 1.12 / im.width, PH * 1.12 / im.height)
    PHOTOS[k] = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
PMASK = Image.new('L', (PW, PH), 0); ImageDraw.Draw(PMASK).rounded_rectangle((0, 0, PW - 1, PH - 1), 36, fill=255)

def photo(img, key, a, t):
    if a <= 0: return
    src = PHOTOS[key]; z = 1.0 + 0.04 * t     # slow Ken Burns push-in
    cw, ch = int(PW * 1.1 / z), int(PH * 1.1 / z)
    cx, cy = (src.width - cw) // 2, (src.height - ch) // 2
    crop = src.crop((cx, cy, cx + cw, cy + ch)).resize((PW, PH), Image.LANCZOS)
    m = PMASK.point(lambda v: int(v * a))
    img.paste(crop, (PX, PY + int(30 * (1 - a))), m)
    d = ImageDraw.Draw(img, 'RGBA')
    sh = Image.new('L', (PW, 160), 0)
    d.rounded_rectangle((PX + 24, PY + PH - 70, PX + 24 + d.textlength(CREDIT[key], font=F('Inter-Medium', 24)) + 28, PY + PH - 24), 18, fill=rgba(NAVY, a * 0.75))
    text(d, (PX + 38, PY + PH - 47), CREDIT[key], F('Inter-Medium', 24), WHITE, a * 0.95, 'lm')

# ---------- timeline at the top ----------
TL = [1727, 1803, 1818, 1824, 1891, 1902, 1916, 1932, 1945, 1973, 1980, 1992, 2008, 2016, 2019, 2030]
def tlx(yr):
    i = max(j for j in range(len(TL)) if TL[j] <= yr) if yr >= TL[0] else 0
    if i == len(TL) - 1: return TX1
    f = (yr - TL[i]) / (TL[i + 1] - TL[i]); return TX0 + (TX1 - TX0) * (i + f) / (len(TL) - 1)

def timeline(img, yr, a):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA')
    d.line([(TX0, TY), (TX1, TY)], fill=rgba(MUTED, a * 0.35), width=4)
    if yr is not None:
        x = tlx(yr); d.line([(TX0, TY), (x, TY)], fill=rgba(ACCENT, a), width=6)
    for y_ in TL:
        x = tlx(y_); on = yr is not None and y_ <= yr
        d.ellipse((x - 9, TY - 9, x + 9, TY + 9), fill=rgba(ACCENT if on else NAVY2, a), outline=rgba(ACCENT if on else MUTED, a), width=3)
    text(d, (TX0, TY - 28), '1727', F('Inter-SemiBold', 24), MUTED, a, 'lb'); text(d, (TX1, TY - 28), 'Today', F('Inter-SemiBold', 24), MUTED, a, 'rb')
    if yr is not None:
        x = tlx(yr); d.ellipse((x - 14, TY - 14, x + 14, TY + 14), fill=rgba(WHITE, a))

def brandmark(img, a):
    if a <= 0: return
    lg = LOGO_S; m = lg.split()[3].point(lambda v: int(v * a)); img.paste(lg, BR, m)

LOGO = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
LOGO_S = LOGO.resize((int(LOGO.width * 46 / LOGO.height), 46), Image.LANCZOS)
LOGO_B = LOGO.resize((int(LOGO.width * 120 / LOGO.height), 120), Image.LANCZOS)

# ---------- the words block (below the map, above the platform buttons) ----------
def words(img, t, year, title, sub=None, a0=0.0, year_col=ACCENT, ytop=TY0):
    d = ImageDraw.Draw(img, 'RGBA')
    ya = ease((t - a0) / 0.5); y = ytop
    if year:
        f = F('InterDisplay-Black', 150 if len(year) <= 5 else 112)
        text(d, (WX - 40 * (1 - ya), y), year, f, year_col, ya); y += f.size + 18
    ta = ease((t - a0 - 0.25) / 0.5)
    for ln in wrap(d, title, F('InterDisplay-Bold', 66), WW):
        text(d, (WX - 40 * (1 - ta), y), ln, F('InterDisplay-Bold', 66), WHITE, ta); y += 80
    if sub:
        sa = ease((t - a0 - 0.6) / 0.5); y += 10
        for ln in wrap(d, sub, F('Inter-Medium', 40), WW):
            text(d, (WX, y), ln, F('Inter-Medium', 40), MUTED, sa); y += 54
    return y

# ---------- scenes: (key, seconds) ----------
SC = [('title', 4.4), ('early', 4.4), ('rock', 4.4), ('tarout', 4.4), ('ancient', 4.4), ('tayma', 4.4), ('nabat', 4.4), ('faw', 4.4), ('islam', 4.4), ('caliph', 4.4), ('darb', 4.4), ('ottoman', 4.4), ('y1446', 4.4), ('y1727', 4.4), ('y1803', 4.4), ('y1818', 4.4), ('y1824', 4.4), ('y1891', 4.4), ('y1902', 4.4), ('y1908', 4.4), ('y1916', 4.4), ('unify', 4.4), ('y1926', 4.4), ('y1932', 4.4), ('y1938', 4.4), ('y1939', 4.4), ('y1945', 4.4), ('y1973', 4.4), ('y1980', 4.4), ('y1990', 4.4), ('y1992', 4.4), ('unesco', 4.4), ('kings', 4.4), ('y2016', 4.4), ('y2017', 4.4), ('y2018', 4.4), ('y2019', 4.4), ('y2034', 4.4), ('today', 4.4), ('end', 4.4), ('modern', 4.8)]
SPLIT = {'unesco': 2.4, 'modern': 2.4}
UT = [0.8, 1.8, 2.8, 3.8]   # when the four regions appear in the unify scene
VO = []   # (global start, wav path)
SUBS = [] # (start, end, text) for the subtitles
MARKS = {} # scene -> sentence start times
def mark(k, i, default):
    m = MARKS.get(k, []); return m[i] if len(m) > i else default

def say_number(n):
    ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
    tens = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
    def lt100(x): return ones[x] if x < 20 else tens[x // 10 - 2] + ('-' + ones[x % 10] if x % 10 else '')
    def lt1000(x):
        h, r = divmod(x, 100)
        return (ones[h] + ' hundred' + (' and ' + lt100(r) if r else '')) if h else lt100(r)
    th, r = divmod(n, 1000)
    return (lt1000(th) + ' thousand' + ((' and ' if r < 100 else ' ') + lt1000(r) if r else '')) if th else lt1000(r)

if A.still is None:
    import soundfile as sf
    script = json.load(open(A.script or (HERE / ('saudi-history-full.json' if WIDE else 'saudi-history-short.json')), encoding='utf-8'))
    LEAD, GAP, TAIL = (0.6, 0.55, 0.8) if WIDE else (0.35, 0.3, 0.5)
    keys = [k for k, _ in script]
    if 'islam' not in keys and 'ancient' in keys:   # the full narration: antiquity and Islam in one block -> two scenes
        i = keys.index('ancient'); se = script[i][1]
        if len(se) > 1: script[i:i + 1] = [['ancient', se[:-1]], ['islam', se[-1:]]]
    want = {k for k, _ in SC}; newsc = []; acc = 0.0; base_dur = dict(SC)
    for k, sents in script:
        if k not in want: continue
        sents = [x.replace('{places}', say_number(spots['count'])) for x in sents]
        t = LEAD; marks = []
        VD = OUT if WIDE else WORK   # the 16:9 video shares the full narration's voice cache with render_history.py
        for f, d, txt in common.synth(VD, k, sents, A.voice, A.speed):
            x, sr = sf.read(str(VD / f), dtype='float32'); nz = np.where(np.abs(x) > 0.01)[0]
            if len(nz): x = x[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.08 * sr)]
            tf = WORK / ('trim_' + f); sf.write(str(tf), x, sr)
            marks.append(t); VO.append((acc + t, str(tf))); SUBS.append((acc + t, acc + t + len(x) / sr, txt)); t += len(x) / sr + GAP
        dur = max(base_dur[k], t - GAP + TAIL + (1.6 if k == 'end' else 0))
        if len(marks) > 1: SPLIT[k] = marks[1] - 0.25
        MARKS[k] = marks
        newsc.append((k, round(dur, 2))); acc += dur
    SC = newsc
    if len(MARKS.get('unify', [])) >= 3: UT[:] = [MARKS['unify'][1] + 0.3, MARKS['unify'][1] + 3.0, MARKS['unify'][1] + 6.2, MARKS['unify'][2] + 0.4]
START = {}; acc = 0.0
for k, s in SC: START[k] = acc; acc += s
TOTAL = acc

def sc_title(t, dur):
    img = BASE.copy(); draw_map(img, ease(t / 2.4), fill=t > 2.0, a=1)
    d = ImageDraw.Draw(img, 'RGBA'); brandmark(img, ease(t / 0.8))
    TT = 300 if WIDE else 1180
    a = ease((t - 0.3) / 0.7); text(d, (WX - 40 * (1 - a), TT), 'SAUDI', F('InterDisplay-Black', 170), WHITE, a)
    a2 = ease((t - 0.5) / 0.7); text(d, (WX - 40 * (1 - a2), TT + 170), 'ARABIA', F('InterDisplay-Black', 170), WHITE, a2)
    b = ease((t - 1.0) / 0.7); text(d, (WX + 4, TT + 375), 'The Story of a Kingdom', F('InterDisplay-SemiBold', 60), ACCENT, b)
    c = ease((t - 1.5) / 0.7); text(d, (WX + 4, TT + 468), 'المملكة العربية السعودية', F('AR', 44), MUTED, c)
    return img

def sc_ancient(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, None, 1); brandmark(img, 1)
    pt = mark('ancient', 1, 99) + 2.2
    dashed(img, [NAJ, MAK, MAD, ULA, TAB], ease((t - 0.4) / 5.0), 1)
    pin(img, ULA, 'AlUla · Dadan & Hegra', ease((t - 1.6) / 0.5), t, side='r')
    d = ImageDraw.Draw(img, 'RGBA')
    text(d, (MX0 + MW, MAP_BOT - 30), '- -  Incense route (illustrative)', F('Inter-Medium', 28), AMBER, ease((t - 2.2) / 0.5), 'rb')
    photo(img, 'dadan', ease((t - pt) / 0.6), max(0, t - pt))
    words(img, t, 'Antiquity', 'The incense road', 'Dadan and Lihyan, kingdoms of the caravan trade', 0.1)
    return img

def sc_islam(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, None, 1); brandmark(img, 1)
    pin(img, MAD, 'Madinah', ease((t - 0.5) / 0.5), t, color=WHITE, side='r')
    pin(img, MAK, 'Makkah', ease((t - 0.2) / 0.5), t, color=WHITE, side='l')
    words(img, t, '7th century', 'Islam emerges in Makkah and Madinah', None, 0.0)
    return img

JUB = (40.92, 28.02); KUW = (47.98, 29.37); DAMAS = (36.6, 32.4); IRAQ = (43.6, 31.6); RAS = (50.16, 26.64); BUR = (43.97, 26.33)
def sc_rock(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, None, 1); brandmark(img, 1)
    pin(img, JUB, 'Jubbah', ease((t - 0.4) / 0.5), t); photo(img, 'rock', ease((t - 2.6) / 0.6), max(0, (t - 2.6) * 0.6))
    y = words(img, t, 'Prehistory', 'The first people', 'Thousands of figures carved into the desert rock', 0.1)
    chip(ImageDraw.Draw(img, 'RGBA'), WX, y + 22, 'Jubbah once overlooked a lake', F('Inter-Bold', 30), ease((t - mark('rock', 1, 3)) / 0.5))
    return img

def sc_nabat(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, None, 1); brandmark(img, 1)
    dashed(img, [NAJ, MAK, MAD, ULA, TAB], 1, 0.45); pin(img, HEG, 'Hegra', ease((t - 0.4) / 0.5), t)
    m = mark('nabat', 1, 2.5); photo(img, 'hegra', ease((t - m) / 0.6), max(0, (t - m) * 0.6))
    y = words(img, t, '1st c. BCE', 'The Nabataeans', 'The builders of Petra take over the trade route', 0.1)
    d = ImageDraw.Draw(img, 'RGBA'); k = ease((t - m - 0.8) / 0.5)
    if k > 0:
        text(d, (WX, y + 24), str(int(round(111 * ease((t - m - 0.8) / 1.4)))), F('InterDisplay-Black', 130), ACCENT, k)
        text(d, (WX + 270, y + 48), 'tombs cut into the rock,', F('Inter-SemiBold', 42), WHITE, k); text(d, (WX + 270, y + 102), '94 of them decorated', F('Inter-SemiBold', 42), WHITE, k)
    return img

def sc_darb(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, None, 1); brandmark(img, 1)
    dashed(img, [IRAQ, (43.5, 29.6), (42.4, 27.4), (41.6, 24.6), MAK], ease((t - 1.0) / 5.0), 1)
    pin(img, IRAQ, 'from Iraq', ease((t - 0.6) / 0.5), t, color=AMBER); pin(img, MAK, 'Makkah', ease((t - 5.0) / 0.5), t, color=WHITE, side='l')
    d = ImageDraw.Draw(img, 'RGBA'); text(d, (MX0 + MW, MAP_BOT - 30), '- -  Pilgrim road (illustrative)', F('Inter-Medium', 28), AMBER, ease((t - 2.2) / 0.5), 'rb')
    m = mark('darb', 1, 3); photo(img, 'darb', ease((t - m - 1.2) / 0.6), max(0, (t - m - 1.2) * 0.6))
    y = words(img, t, 'Abbasid era', 'The pilgrim road', 'Darb Zubaydah links Iraq to Makkah', 0.1)
    chip(ImageDraw.Draw(img, 'RGBA'), WX, y + 22, 'Named after Queen Zubaydah', F('Inter-Bold', 30), ease((t - m) / 0.5))
    return img

def sc_1824(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 60 * ease((t - 1.0) / 0.8) + 250 * ease((t - 2.4) / 2.4))], ACCENT, 0.38)
    draw_map(img); timeline(img, 1818 + 6 * ease(t / 0.8), 1); brandmark(img, 1)
    text(ImageDraw.Draw(img, 'RGBA'), (MX0 + MW, MAP_BOT + 16), 'Shaded areas are illustrative', F('Inter-Medium', 24), MUTED, 1, 'rb')
    pin(img, DIR, None, 1, t, color=MUTED, pulse=False, size=9); pin(img, RIY, 'Riyadh', ease((t - 0.8) / 0.5), t)
    y = words(img, t, '1824', 'The Second Saudi State', 'Founded by Imam Turki bin Abdullah', 0.0)
    chip(ImageDraw.Draw(img, 'RGBA'), WX, y + 22, 'New capital · Riyadh', F('Inter-Bold', 30), ease((t - mark('y1824', 1, 2.4)) / 0.5))
    return img

def sc_1891(t, dur):
    img = BASE.copy(); m = mark('y1891', 1, 3)
    territory(img, [(HAIL, 120 + 190 * ease((t - 3.4) / 3.0))], RED, 0.36); territory(img, [(RIY, 310 * (1 - ease((t - 3.4) / 2.6)))], ACCENT, 0.38)
    draw_map(img); timeline(img, 1824 + 67 * ease(t / 0.9), 1); brandmark(img, 1)
    text(ImageDraw.Draw(img, 'RGBA'), (MX0 + MW, MAP_BOT + 16), 'Shaded areas are illustrative', F('Inter-Medium', 24), MUTED, 1, 'rb')
    pin(img, HAIL, 'Hail · Al Rashid', ease((t - 2.6) / 0.5), t, color=RED); pin(img, RIY, 'Riyadh', 1, t, pulse=False)
    if t > m: dashed(img, [RIY, KUW], ease((t - m) / 1.4), 1)
    pin(img, KUW, 'Kuwait', ease((t - m - 1.2) / 0.5), t, color=AMBER)
    y = words(img, t, '1891', 'The second state falls', 'Al Rashid of Hail wins the Battle of Mulayda', 0.0, year_col=RED)
    chip(ImageDraw.Draw(img, 'RGBA'), WX, y + 22, 'The Al Saud go into exile in Kuwait', F('Inter-Bold', 30), ease((t - m) / 0.5), bg=AMBER)
    return img

def sc_1908(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 200)], ACCENT, 0.30); draw_map(img); timeline(img, 1902 + 6 * ease(t / 0.8), 1); brandmark(img, 1)
    dashed(img, [DAMAS, TAB, HEG, MAD], ease((t - 1.2) / 3.6), 1)
    pin(img, DAMAS, 'from Damascus', ease((t - 0.8) / 0.5), t, color=AMBER); pin(img, TAB, 'Tabuk', ease((t - 2.4) / 0.5), t, pulse=False, size=10); pin(img, MAD, 'Madinah', ease((t - 4.2) / 0.5), t, color=WHITE)
    photo(img, 'rail', ease((t - 6.0) / 0.6), max(0, t - 6.0))
    words(img, t, '1908', 'The Hejaz Railway', 'Pilgrims travel by train from Damascus to Madinah', 0.0, year_col=AMBER)
    return img

def sc_1980(t, dur):
    img = BASE.copy(); m = mark('y1980', 1, 2.5); territory(img, [(RIY, 1400)], GREEN, 0.25); territory(img, [(DAM, 260)], AMBER, 0.45)
    draw_map(img); timeline(img, 1938 + ease(t / 0.6) + 41 * ease((t - m) / 1.2), 1); brandmark(img, 1)
    derrick(img, DAM, 1); pin(img, RAS, 'Ras Tanura', ease((t - 0.5) / 0.5), t, color=AMBER, side='l')
    if t < m: words(img, t, '1939', 'The first oil tanker', 'Saudi crude leaves Ras Tanura by sea', 0.0, year_col=AMBER)
    else: words(img, t - m, '1980', 'Aramco becomes fully Saudi', 'The government completes its ownership', 0.0, year_col=AMBER)
    return img

TAY = (38.553, 27.629); FAW = (45.14, 19.783); TAR = (50.065, 26.569); THJ = (48.72, 26.87); NEF = (38.9, 28.5); JED2 = JED
# key: year, title, sub, timeline from/to, colour, territory [(place, radius)], pins [(place, label, second, side, colour)], route, photo (key, sentence, delay), chips [(text, sentence, delay)]
GEN = {
 'early': dict(y='120,000 years ago', small=True, h='Footprints in the desert', sub='Early humans cross a green Arabia', pins=[(NEF, 'Nefud Desert', .5, 'r', None)], chips=[('Arabia was once green', 1, 0)]),
 'tarout': dict(y='3000 BCE', h='The Gulf trade', sub='Tarout Island and the world of Dilmun', pins=[(TAR, 'Tarout', .5, 'r', None), (THJ, 'Thaj', (1, .3), 'l', AMBER)], photo=('tarout', 0, 4.0, 1), chips=[('Thaj · city of the golden mask', 1, .6)]),
 'tayma': dict(y='550s BCE', h='A king of Babylon in Tayma', sub='Nabonidus lives in the oasis for about ten years', pins=[(TAY, 'Tayma', .5, 'r', None)], photo=('tayma', 1, 0)),
 'faw': dict(y='Kinda', h='The desert capital of Al-Faw', sub='A caravan city on the edge of the Empty Quarter', pins=[(FAW, 'Al-Faw', .5, 'l', None)], photo=('faw', 1, 0), chips=[('UNESCO World Heritage · 2024', 1, .8)]),
 'islam': dict(y='7th century', h='The birth of Islam', sub='Makkah and Madinah', pins=[(MAK, 'Makkah', .5, 'l', WHITE), (MAD, 'Madinah', (1, .4), 'r', WHITE)], route=([MAK, MAD], 1, 0, 2.2), photo=('kaaba', 2, .3), chips=[('622 · The Hijra to Madinah', 1, .4), ('630 · Makkah', 2, .4)]),
 'caliph': dict(y='632–661', h='Capital of the caliphs', sub='Madinah leads a fast-growing Muslim world', pins=[(MAD, 'Madinah', .4, 'r', WHITE)], photo=('nabawi', 0, 3.0), chips=[('661 · Capital moves to Damascus', 1, .4)]),
 'ottoman': dict(y='1517', h='The Ottoman era', sub='The Hejaz, and later Al-Ahsa', yc=AMBER, terr=[(MAK, 170), (MAD, 170)], tcol=AMBER, pins=[(MAK, 'Makkah', .5, 'l', WHITE), (MAD, 'Madinah', .8, 'r', WHITE), (HASA, 'Al-Ahsa', (1, .2), 'l', AMBER)], photo=('ibrahim', 1, 2.6)),
 'y1446': dict(y='1446', h='Diriyah is founded', sub='Mani al-Muraydi settles by Wadi Hanifa', pins=[(DIR, 'Diriyah', .5, 'r', None)], photo=('dir2', 0, 4.2), chips=[('Ancestor of the Al Saud family', 1, .2)]),
 'y1803': dict(y='Early 1800s', h='The first state at its height', sub='Under Imam Saud bin Abdulaziz', tl=(1744, 1803), terr=[(DIR, 420), (MAK, 200), (MAD, 200)], tcol=ACCENT, note=True, pins=[(DIR, 'Diriyah', .3, 'r', None), (MAK, 'Makkah', 2.6, 'l', WHITE), (MAD, 'Madinah', 3.0, 'l', WHITE)]),
 'y1916': dict(y='1916', h='The Arab Revolt', sub='Sharif Hussein breaks with the Ottomans', yc=AMBER, tl=(1908, 1916), terr=[(MAK, 170), (MAD, 170)], tcol=AMBER, note=True, pins=[(MAK, 'Makkah', .5, 'l', WHITE), (MAD, 'Madinah', .8, 'r', WHITE)], chips=[('The Kingdom of Hejaz', 1, 0)]),
 'y1926': dict(y='1926', h='King of the Hejaz', sub='Abdulaziz now rules both Najd and the Hejaz', tl=(1925, 1927), terr=[(RIY, 420), (MAK, 240), (HAIL, 240), (ABHA, 150)], tcol=ACCENT, note=True, pins=[(RIY, 'Riyadh', .3, 'r', None), (JED2, 'Jeddah', .8, 'l', None)], photo=('jeddah', 1, .3), chips=[('1927 · Treaty of Jeddah with Britain', 1, 1.0)]),
 'y1939': dict(y='1939', h='The first oil tanker', sub='Saudi crude leaves Ras Tanura by sea', yc=AMBER, tl=(1938, 1939), terr=[(RIY, 1400)], tcol=GREEN, spot=(DAM, 260), derrick=True, pins=[(RAS, 'Ras Tanura', .5, 'l', AMBER)]),
 'y1945': dict(y='1945', h='On the world stage', sub='King Abdulaziz meets President Roosevelt', tl=(1939, 1945), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, 'Riyadh', .3, 'r', None)], photo=('murabba', 1, 0), chips=[('Arab League and United Nations', 1, .5)]),
 'y1973': dict(y='1973', h='The oil embargo', sub='Oil prices nearly quadruple', yc=AMBER, tl=(1945, 1973), terr=[(RIY, 1400)], tcol=GREEN, spot=(DAM, 260), derrick=True, pins=[(RAS, 'Ras Tanura', .5, 'l', AMBER)]),
 'y1980': dict(y='1980', h='Aramco becomes fully Saudi', sub='The government completes its ownership', yc=AMBER, tl=(1973, 1980), terr=[(RIY, 1400)], tcol=GREEN, spot=(DAM, 260), derrick=True, pins=[(DAM, 'Dhahran', .5, 'l', AMBER)]),
 'y1990': dict(y='1990–1991', h='The Gulf War', sub='The Kingdom hosts the coalition that frees Kuwait', yc=RED, tl=(1980, 1991), terr=[(RIY, 1400)], tcol=GREEN, pins=[(KUW, 'Kuwait', .5, 'r', RED), (RIY, 'Riyadh', .8, 'r', None)]),
 'y1992': dict(y='1992', h='The Basic Law', sub='King Fahd sets out the system of government', tl=(1991, 1992), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, 'Riyadh', .3, 'r', None)], chips=[('The Consultative Council · Majlis Al-Shura', 1, 0)]),
 'y2016': dict(y='2016', h='Vision 2030', sub='A plan to look beyond oil', tl=(2015, 2016), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, 'Riyadh', .3, 'r', None)], chips=[('Announced on 25 April 2016', 0, 2.2)]),
 'y2017': dict(y='2017', h='NEOM announced', sub='A new development on the Red Sea coast', tl=(2016, 2017), terr=[(RIY, 1400)], tcol=GREEN, pins=[(NEOM, 'NEOM · Red Sea coast', .4, 'r', None)]),
 'y2018': dict(y='2018', h='Women take the wheel', sub='The driving ban ends in June 2018', tl=(2017, 2018), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, 'Riyadh', .3, 'r', None)], chips=[('Cinemas reopen the same year', 1, 0)]),
 'y2019': dict(y='2019', h='Open to tourism', sub='The tourist eVisa welcomes leisure travellers', tl=(2018, 2019), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, None, .3, 'r', None), (JED2, None, .5, 'r', None), (ULA, None, .7, 'r', None), (DAM, None, .9, 'r', None), (ABHA, None, 1.1, 'r', None)]),
 'y2034': dict(y='2030 · 2034', h='The world is coming', sub='Two global events are on the way', tl=(2019, 2029), terr=[(RIY, 1400)], tcol=GREEN, pins=[(RIY, 'Riyadh', .3, 'r', None)], chips=[('Expo 2030 · Riyadh', 0, .5), ('FIFA World Cup 2034', 1, 0)]),
}
def at(key, w): return w if not isinstance(w, tuple) else mark(key, w[0], 3.0 * w[0] + .5) + w[1]
def sc_gen(key):
    g = GEN[key]
    def f(t, dur):
        img = BASE.copy()
        if g.get('terr'):
            k = ease((t - .3) / 1.4); full = g['tcol'] == GREEN
            territory(img, [(ll, rr if full else rr * k) for ll, rr in g['terr']], g['tcol'], .25 if full else .36)
        if g.get('spot'): territory(img, [g['spot']], AMBER, .45)
        draw_map(img); a, b = g.get('tl', (None, None)); timeline(img, None if a is None else a + (b - a) * ease(t / .9), 1); brandmark(img, 1)
        if g.get('note'): text(ImageDraw.Draw(img, 'RGBA'), (MX0 + MW, MAP_BOT + 16), 'Shaded areas are illustrative', F('Inter-Medium', 24), MUTED, 1, 'rb')
        if g.get('route'):
            ll, m, o, d_ = g['route']
            if t > mark(key, m, 3) + o: dashed(img, ll, ease((t - mark(key, m, 3) - o) / d_), 1)
        if g.get('derrick'): derrick(img, DAM, ease((t - .4) / .5))
        for ll, lab, w, sd, c in g['pins']: pin(img, ll, lab, ease((t - at(key, w)) / .5), t, color=c or ACCENT, side=sd)
        if g.get('photo'):
            p = g['photo']; m = mark(key, p[1], 3) + p[2]; end = mark(key, p[3], 99) - .3 if len(p) > 3 else 1e9
            photo(img, p[0], ease((t - m) / .6) * (1 - ease((t - end) / .5)), max(0, (t - m) * .6))
        if g.get('small'):
            d = ImageDraw.Draw(img, 'RGBA'); text(d, (WX, TY0 - 10), '120,000', F('InterDisplay-Black', 150), ACCENT, ease(t / .5)); text(d, (WX + 4, TY0 + 150), 'years ago', F('InterDisplay-Bold', 60), ACCENT, ease((t - .1) / .5))
            f1 = F('InterDisplay-Bold', 62); y = TY0 + 236; text(d, (WX, y), g['h'], f1, WHITE, ease((t - .2) / .5)); text(d, (WX, y + 84), g['sub'], F('Inter-Medium', 38), MUTED, ease((t - .4) / .5)); y += 140
        else: y = words(img, t, g['y'], g['h'], g['sub'], 0.0, year_col=g.get('yc') or ACCENT)
        y += 22
        for s_, m, o in g.get('chips', []): y = chip(ImageDraw.Draw(img, 'RGBA'), WX, y, s_, F('Inter-Bold', 30), ease((t - mark(key, m, 3) - o) / .5), bg=AMBER if g.get('yc') == AMBER else FLAG) + 16
        return img
    return f

KINGS = [('1932', 'Abdulaziz'), ('1953', 'Saud'), ('1964', 'Faisal'), ('1975', 'Khalid'), ('1982', 'Fahd'), ('2005', 'Abdullah'), ('2015', 'Salman')]
def sc_kings(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 1400)], GREEN, .2); draw_map(img); timeline(img, 2008 + 7 * ease(t / .9), 1); brandmark(img, 1)
    pin(img, RIY, 'Riyadh', ease((t - .3) / .5), t); d = ImageDraw.Draw(img, 'RGBA')
    text(d, (WX, TY0 - 70), 'Seven kings', F('InterDisplay-Black', 110), ACCENT, ease(t / .5))
    # names appear as they are spoken: sentence 0 = the founder, then one sentence each
    for i, (yr, nm) in enumerate(KINGS):
        k = ease((t - (mark('kings', i, 1.0 + i * .8) + (2.2 if i == 0 else 0))) / .4)
        if k <= 0: continue
        yy = TY0 + 72 + i * 80; x = WX + 20 * (1 - k)
        d.rounded_rectangle((x, yy, x + 640, yy + 68), 18, fill=rgba(NAVY2, k), outline=rgba(ACCENT, k * .5), width=2)
        text(d, (x + 26, yy + 34), yr, F('InterDisplay-Bold', 38), ACCENT, k, 'lm'); text(d, (x + 160, yy + 34), 'King ' + nm, F('Inter-SemiBold', 36), WHITE, k, 'lm')
    return img

def sc_1727(t, dur):
    img = BASE.copy()
    pt = mark('y1727', 2, 2.6); pa = ease((t - pt) / 0.6)
    r = 60 * ease((t - 0.6) / 0.8) + 330 * ease((t - 1.4) / 1.6)
    territory(img, [(DIR, r)], ACCENT, 0.38); draw_map(img); timeline(img, 1727 * 1.0, ease(t / 0.4)); brandmark(img, 1)
    pin(img, DIR, 'Diriyah', ease((t - 0.4) / 0.5), t)
    photo(img, 'turaif', pa, max(0, t - pt))
    y = words(img, t, '1727', 'The First Saudi State', 'Founded in Diriyah by Imam Muhammad bin Saud', 0.0)
    d = ImageDraw.Draw(img, 'RGBA')
    chip(d, WX, y + 22, '1744 · Alliance with Sheikh Muhammad ibn Abd al-Wahhab', F('Inter-Bold', 30), ease((t - mark('y1727', 1, 1.8)) / 0.5))
    return img

def sc_1818(t, dur):
    img = BASE.copy()
    r = 390 * (1 - ease((t - 0.8) / 1.6))
    territory(img, [(DIR, r)], ACCENT, 0.38); draw_map(img); timeline(img, 1803 + 15 * ease(t / 0.8), 1); brandmark(img, 1)
    k = ease((t - 1.6) / 0.5); col = tuple(int(ACCENT[i] * (1 - k) + RED[i] * k) for i in range(3))
    pin(img, DIR, 'Diriyah', 1, t, color=col)
    if len(MARKS.get('y1818', [])) > 1: pin(img, RIY, 'Riyadh', ease((t - MARKS['y1818'][1]) / 0.5), t, side='r')
    words(img, t, '1818', 'Diriyah destroyed', 'Ottoman-Egyptian forces end the first Saudi state', 0.0, year_col=RED)
    return img

def sc_1902(t, dur):
    img = BASE.copy(); draw_map(img); timeline(img, 1891 + 11 * ease(t / 0.8), 1); brandmark(img, 1)
    pin(img, RIY, 'Riyadh', ease((t - 0.2) / 0.4), t)
    photo(img, 'masmak', ease((t - 0.7) / 0.6), max(0, t - 0.7))
    y = words(img, t, '1902', 'Masmak Fort recaptured', 'Abdulaziz Al Saud retakes Riyadh with about 40 men', 0.0)
    chip(ImageDraw.Draw(img, 'RGBA'), WX, y + 22, 'The founding of the modern Saudi state', F('Inter-Bold', 30), ease((t - mark('y1902', 1, 2.0)) / 0.5))
    return img

UNI = [('1913', 'Al-Hasa', HASA, 'r'), ('1920', 'Asir', ABHA, 'l'), ('1921', 'Hail', HAIL, 'r'), ('1925', 'Hejaz', MAK, 'l')]
def sc_unify(t, dur):
    img = BASE.copy()
    cs = [(RIY, 80 + 120 * ease(t / 1.6))] + [(ll, 240 * ease((t - st) / 1.0)) for (_, _, ll, _), st in zip(UNI, UT)]
    territory(img, cs, ACCENT, 0.38); draw_map(img)
    cur = 1902
    for (yr, nm, ll, sd), st in zip(UNI, UT):
        if t >= st: cur = int(yr)
    timeline(img, cur + (1932 - 1925) * 0 if cur else 1902, 1); brandmark(img, 1)
    pin(img, RIY, None, 1, t, pulse=False, size=10)
    for (yr, nm, ll, sd), st in zip(UNI, UT):
        pin(img, ll, nm, ease((t - st) / 0.4), t, side=sd, pulse=False)
    d = ImageDraw.Draw(img, 'RGBA')
    y = words(img, t, '1913–1925', 'Uniting the regions', None, 0.0)
    y += 16
    for (yr, nm, ll, sd), st in zip(UNI, UT):
        k = ease((t - st) / 0.4)
        if k <= 0: continue
        x = WX + (0 if UNI.index((yr, nm, ll, sd)) % 2 == 0 else GX); yy = y + (UNI.index((yr, nm, ll, sd)) // 2) * 96
        d.rounded_rectangle((x + 20 * (1 - k), yy, x + GW + 20 * (1 - k), yy + 80), 20, fill=rgba(NAVY2, k), outline=rgba(ACCENT, k * 0.6), width=2)
        text(d, (x + 26 + 20 * (1 - k), yy + 40), yr, F('InterDisplay-Bold', 40), ACCENT, k, 'lm')
        text(d, (x + 150 + 20 * (1 - k), yy + 40), nm, F('Inter-SemiBold', 38), WHITE, k, 'lm')
    return img

def sc_1932(t, dur):
    img = BASE.copy(); k = ease((t - 0.2) / 1.6)
    territory(img, [(RIY, 1400 * k)], GREEN, 0.25 + 0.3 * k); draw_map(img); timeline(img, 1927 + 5 * ease(t / 0.8), 1); brandmark(img, 1)
    d = ImageDraw.Draw(img, 'RGBA')
    y = words(img, t, '1932', 'Kingdom of Saudi Arabia', 'Proclaimed on 23 September 1932', 0.0)
    text(d, (WX, y + 6), 'المملكة العربية السعودية', F('AR', 46), ACCENT, ease((t - 1.4) / 0.5)); y += 80
    fd = mark('y1932', 1, 1.2) + 1.0
    y = chip(d, WX, y + 14, 'Founding Day · 22 February', F('Inter-Bold', 30), ease((t - fd) / 0.5))
    chip(d, WX, y + 16, 'National Day · 23 September', F('Inter-Bold', 30), ease((t - fd - (2.2 if len(MARKS.get('y1932', [])) > 1 else 0.6)) / 0.5), bg=GREEN)
    return img

def sc_1938(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 1400)], GREEN, 0.25)
    m0 = 7.6 if WIDE else 1.2
    territory(img, [(DAM, 260 * ease((t - m0) / 1.4))], AMBER, 0.5)
    draw_map(img); timeline(img, 1932 + 6 * ease(t / 0.8), 1); brandmark(img, 1)
    derrick(img, DAM, ease((t - 0.6) / 0.5))
    pin(img, DAM, 'Dammam Well No. 7', ease((t - 0.5) / 0.5), t, color=AMBER, side='l')
    if t < m0: words(img, t, '1933', 'The search for oil', 'An American company is allowed to drill', 0.0, year_col=AMBER)
    else: words(img, t - m0, '1938', 'Oil discovered', 'It transformed the Eastern Province and the economy', 0.0, year_col=AMBER)
    return img

UN = [('Hegra', 2008), ('At-Turaif', 2010), ('Historic Jeddah', 2014), ('Hail Rock Art', 2015), ('Al-Ahsa Oasis', 2018), ('Ḥimā', 2021), ("'Uruq Bani Mu'arid", 2023), ('Al-Faw', 2024)]
def sc_unesco(t, dur):
    img = BASE.copy(); split = SPLIT['unesco']
    timeline(img, 1992 + 16 * ease(t / 0.8), 1); brandmark(img, 1)
    d = ImageDraw.Draw(img, 'RGBA')
    if t < split:
        territory(img, [(RIY, 1400)], GREEN, 0.15); draw_map(img)
        photo(img, 'hegra', ease((t - 0.3) / 0.5), t)
        words(img, t, '2008', 'Hegra, the first UNESCO World Heritage Site', None, 0.0)
    else:
        tt = t - split
        territory(img, [(RIY, 1400)], GREEN, 0.15); draw_map(img)
        photo(img, 'hegra', 1 - ease(tt / 0.4), split + tt)
        a = ease(tt / 0.5); n = int(round(8 * ease(tt / 1.0)))
        text(d, (WX, TY0 - 20), str(max(1, n)), F('InterDisplay-Black', 220), ACCENT, a)
        text(d, (WX + 160, TY0 + 30), 'UNESCO World', F('InterDisplay-Bold', 64), WHITE, a)
        text(d, (WX + 160, TY0 + 104), 'Heritage Sites today', F('InterDisplay-Bold', 64), WHITE, a)
        for i, (nm, yr) in enumerate(UN):
            k = ease((tt - 0.3 - i * 0.12) / 0.4); col, row = i % 2, i // 2
            x = WX + col * GX; y = TY0 + 230 + row * 62
            text(d, (x, y), str(yr), F('InterDisplay-Bold', 34), ACCENT, k); text(d, (x + 100, y), nm, F('Inter-Medium', 34), WHITE, k)
    return img

def sc_modern(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 1400)], GREEN, 0.15); draw_map(img); brandmark(img, 1)
    split = SPLIT['modern']; second = t >= split
    timeline(img, 2008 + 9 * ease(t / 0.8) + (2 * ease((t - split) / 0.6) if second else 0), 1)
    pin(img, NEOM, 'NEOM · Red Sea coast', ease((t - 0.4) / 0.5), t, side='r')
    if not second:
        words(img, t, '2017', 'NEOM announced', 'A new development on the Red Sea coast', 0.0)
    else:
        tt = t - split
        for i, ll in enumerate([RIY, JED, ULA, DAM, ABHA]): pin(img, ll, None, ease((tt - 0.3 - i * 0.15) / 0.4), t, size=10)
        words(img, tt, '2019', 'Open to tourism', 'The tourist eVisa welcomes leisure travellers', 0.0)
    return img

STATS = [(13, 'Provinces'), (141, 'Governorates'), (8, 'UNESCO sites'), (COUNT, 'places on GoSpotGuide')]
ALLP = [proj((c[1], c[0])) for c in spots['pts']]
def sc_today(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 1400)], GREEN, 0.15); draw_map(img); timeline(img, 2019 + 11 * ease(t / 1.2), 1); brandmark(img, 1)
    d = ImageDraw.Draw(img, 'RGBA')
    for (x, y) in ALLP:
        a = ease((t - 0.3 - (x - MX0) / MW * 2.0) / 0.4)
        if a > 0: d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=rgba(ACCENT, 0.8 * a))
    y = words(img, t, 'Vision 2030', 'Investing in tourism, culture and heritage', None, 0.0)
    y += 20
    for i, (v, lab) in enumerate(STATS):
        st = max(1.2, mark('today', 1, 1.6) - 0.4) + i * 0.45; k = ease((t - st) / 0.5)
        if k <= 0: continue
        n = int(round(v * ease((t - st) / 1.1)))
        x = WX + (i % 2) * SX; yy = y + (i // 2) * 170
        d.rounded_rectangle((x, yy, x + SW, yy + 150), 24, fill=rgba(NAVY2, k), outline=rgba(ACCENT, 0.6 * k), width=3)
        text(d, (x + 28, yy + 18), str(n), F('InterDisplay-Black', 70), ACCENT, k)
        text(d, (x + 28, yy + 104), lab, F('Inter-Medium', 30), WHITE, k)
    return img

def sc_end(t, dur):
    img = BASE.copy(); territory(img, [(RIY, 1400)], GREEN, 0.12); draw_map(img, a=0.7)
    d = ImageDraw.Draw(img, 'RGBA')
    k = ease((t - 0.2) / 0.6)
    lg = LOGO_B; m = lg.split()[3].point(lambda v: int(v * k)); EY = 300 if WIDE else 1120
    img.paste(lg, (WX, int(EY + 20 * (1 - k))), m)
    text(d, (WX, EY + 150), 'gospotguide.com', F('InterDisplay-Black', 104), ACCENT, ease((t - 0.4) / 0.6))
    text(d, (WX + 2, EY + 280), f'{COUNT} places to explore in Saudi Arabia', F('Inter-SemiBold', 42), WHITE, ease((t - 0.8) / 0.6))
    if not WIDE: chip(d, WX, EY + 358, 'Full video on our channel', F('Inter-Bold', 32), ease((t - 1.4) / 0.5))
    src = ['Facts: GoSpotGuide, Wikipedia, UNESCO, Saudipedia, Aramco',
           'Photos via Wikimedia Commons: Radosław Botev (CC BY 3.0 PL),', 'Francisco Anzola, Richard Mortel, Basheer Olakara (CC BY 2.0),', 'Ahmed Elg (CC BY 3.0), Nesnad (CC BY 4.0), TheHadiRahim (CC0),', 'Anne and David, A. H. Masry et al. (public domain)',
           'Map: Natural Earth · Voice: Kokoro TTS · Music: original', 'Sounds: made with Earshot']
    for i, s in enumerate(src):
        text(d, (WX, (EY + 400 if WIDE else 120) + i * 36), s, F('Inter-Regular', 25), MUTED, ease((t - 1.8 - i * 0.15) / 0.5))
    return img

FN = {'rock': sc_rock, 'nabat': sc_nabat, 'darb': sc_darb, 'y1824': sc_1824, 'y1891': sc_1891, 'y1908': sc_1908, 'y1980': sc_1980, 'title': sc_title, 'ancient': sc_ancient, 'islam': sc_islam, 'y1727': sc_1727, 'y1818': sc_1818, 'y1902': sc_1902, 'unify': sc_unify,
      'y1932': sc_1932, 'y1938': sc_1938, 'unesco': sc_unesco, 'modern': sc_modern, 'today': sc_today, 'end': sc_end}

for _k in GEN: FN[_k] = sc_gen(_k)
FN['kings'] = sc_kings

def frame(k, t, dur, g):
    img = FN[k](t, dur)
    if g < 0.4: img = Image.blend(Image.new('RGB', img.size), img, g / 0.4)
    if g > TOTAL - 0.8: img = Image.blend(img, Image.new('RGB', img.size), min(1, (g - (TOTAL - 0.8)) / 0.8))
    return img

def scene_of(g):
    for k, s in SC:
        if START[k] <= g < START[k] + s: return k, g - START[k], s
    k, s = SC[-1]; return k, s - 1e-3, s

if A.still is not None:
    for ts in A.still:
        k, t, s = scene_of(ts); frame(k, t, s, ts).save(OUT / f'still_{ts:05.1f}_{A.layout}.jpg', quality=88)
    sys.exit()

# ---------- render: one file per scene, then join ----------
parts = []; common.progress.begin('draw', A.layout, sum(int(round(s * FPS)) for _, s in SC))
for k, s in SC:
    tmp = WORK / f'part_{k}.tmp.mp4'; fin = WORK / f'part_{k}.mp4'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '10M', '-bufsize', '20M', '-profile:v', 'high', '-pix_fmt', 'yuv420p', str(tmp)], stdin=subprocess.PIPE)
    n = int(round(s * FPS))
    for i in range(n):
        t = i / FPS; ff.stdin.write(frame(k, t, s, START[k] + t).tobytes()); common.progress.tick('draw')
    ff.stdin.close(); ff.wait()
    if ff.returncode: raise SystemExit('ffmpeg failed on ' + k)
    os.replace(tmp, fin); parts.append(fin); print('scene', k, flush=True)
with open(WORK / 'parts.txt', 'w') as f:
    for p in parts: f.write(f"file '{p.resolve()}'\n")
silent = WORK / 'video.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(WORK / 'parts.txt'), '-c', 'copy', str(silent)], check=True)

# ---------- sound: voice + music bed (ducked) + Earshot card sounds ----------
class _Starts(dict):
    def __missing__(self, k): return -999.0     # a scene that this script does not have
S = _Starts(START); ev = [(S[k] - 0.15, 'whoosh') for k, _ in SC[1:]]
ev += [(0.35, 'pop'), (0.6, 'pop'), (S['ancient'] + 1.6, 'pop'), (S['islam'] + 0.2, 'pop'), (S['islam'] + 0.5, 'pop'),
       (S['y1727'] + 0.4, 'pop'), (S['y1727'] + 1.8, 'pop'), (S['y1727'] + 2.55, 'whoosh'), (S['y1818'] + 1.6, 'pop'),
       (S['y1902'] + 0.2, 'pop'), (S['y1902'] + 0.65, 'whoosh'), (S['y1902'] + 2.0, 'pop')]
ev += [(S['unify'] + x, 'pop') for x in UT]
ev += [(S['y1932'] + 2.2, 'pop'), (S['y1932'] + 2.8, 'pop'), (S['y1938'] + 0.5, 'pop'), (S['unesco'] + 0.3, 'whoosh'), (S['unesco'] + SPLIT['unesco'], 'whoosh')]
ev += [(S['unesco'] + SPLIT['unesco'] + i * 0.13, 'tick') for i in range(8)]
ev += [(S['today'] + 1.2 + i * 0.45, 'tick') for i in range(4)]
ev += [(S[k] + 0.6, 'pop') for k in ('rock', 'nabat', 'darb', 'y1824', 'y1891', 'y1908', 'kings') + tuple(k for k in GEN if k != 'islam')]
ev += [(S['end'] + 0.2, 'pop'), (S['end'] + 1.4, 'pop')]
ev = [e for e in ev if e[0] >= 0]
import soundfile as sf
buf = np.zeros(int((TOTAL + 1) * 24000), np.float32)
for st, f in VO:
    x, sr = sf.read(f, dtype='float32'); i = int(st * sr); buf[i:i + len(x)] += x
vw = WORK / 'voice.wav'; sf.write(str(vw), buf[:int(TOTAL * 24000)], 24000, subtype='PCM_16')
audio = WORK / 'audio.m4a'
short_music.mix(str(vw), TOTAL, str(audio), str(WORK), seed='gospotguide', sfx=sorted(ev))
final = OUT / NAME
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(silent), '-i', str(audio), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy',
                '-shortest', '-movflags', '+faststart', str(final)], check=True)
for p in parts: p.unlink(missing_ok=True)
silent.unlink(missing_ok=True)
common.write_srt(SUBS, OUT / ('subtitles-wide.srt' if WIDE else 'subtitles-short.srt'))
json.dump({'total': TOTAL, 'start': START, 'scenes': SC, 'places': spots['count'], 'credits': list(CREDIT.values())}, open(WORK / 'timing.json', 'w'))
print('wrote', final, round(TOTAL, 1), 's,', spots['count'], 'places')
