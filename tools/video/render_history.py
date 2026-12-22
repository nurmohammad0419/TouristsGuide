"""GoSpotGuide — Saudi Arabia history explainer video.

Usage (from the repo root):
  bash tools/video/setup.sh                      # once: installs Piper TTS + downloads voices
  python3 tools/video/render_history.py          # full video -> tools/video/out/
  python3 tools/video/render_history.py still 30 90   # preview frames at 30 s and 90 s
Options via environment: VOICE=norman|john|joe|bryce  SPEED=1.2 (higher = slower)
"""
import json, math, subprocess, wave, sys, os
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1280, 720, 24
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
D = str(HERE / 'out') + '/'
P = str(ROOT / 'assets' / 'photos') + '/'
os.makedirs(D, exist_ok=True)
VOICE = os.environ.get('VOICE', 'norman')
SPEED = os.environ.get('SPEED', '1.2')
MODEL = HERE / 'voices' / f'en_US-{VOICE}-medium.onnx'

# 1) spot coordinates straight from the site data
subprocess.run(['node', str(HERE / 'dump-spots.js'), D + 'spots.json'], check=True)

# 2) narration: one wav per sentence (cached by text + voice + speed)
script = json.load(open(HERE / 'saudi-history.json'))
tts = []
for key, sentences in script:
    seg = []
    for i, txt in enumerate(sentences):
        f = f'tts_{key}_{i}.wav'; stamp = D + f + '.txt'; want = f'{VOICE}|{SPEED}|{txt}'
        if not (os.path.exists(D + f) and os.path.exists(stamp) and open(stamp).read() == want):
            subprocess.run([sys.executable, '-m', 'piper', '-m', str(MODEL), '-f', D + f, '--length-scale', SPEED, '--sentence-silence', '0.45'],
                           input=txt.encode(), check=True, capture_output=True)
            open(stamp, 'w').write(want)
        w = wave.open(D + f); seg.append([f, w.getnframes() / w.getframerate(), txt])
    tts.append([key, seg])
FD = '/usr/share/fonts/opentype/inter/'
_fc = {}
def F(name, size):
    k = (name, size)
    if k not in _fc: _fc[k] = ImageFont.truetype(FD + name + '.otf', size)
    return _fc[k]
def AR(s): return F.__globals__['_ar'](s)
_arc = {}
def _ar(s):
    if s not in _arc: _arc[s] = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
    return _arc[s]

NAVY = (11, 18, 32); NAVY2 = (19, 29, 48); GOLD = (240, 185, 90); WHITE = (255, 255, 255); MUTED = (160, 170, 190)
GREEN = (31, 157, 107); RED = (214, 88, 64); AMBER = (232, 140, 40)

spots = {s['id']: s['c'] for s in json.load(open(D + 'spots.json'))}
def LL(id_): la, lo = spots[id_]; return (lo, la)

# ---------- timeline ----------
GAP, LEAD, TAIL = 0.55, 0.8, 0.9
scenes = []; t = 0.0; subs = []; audio = []
for key, seg in tts:
    start = t; t += LEAD; marks = []
    for f, d, txt in seg:
        marks.append(t - start); subs.append((t, t + d, txt)); audio.append((t, f)); t += d + GAP
    t += TAIL - GAP
    if key == 'end': t += 2.0
    scenes.append((key, start, t, marks))
TOTAL = t
print('total', round(TOTAL, 1))

def ease(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def inout(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)

def text(d, xy, s, font, fill, a=1.0, anchor='la'):
    if a <= 0: return
    d.text(xy, s, font=font, fill=fill + (int(255 * min(a, 1)),), anchor=anchor)

def wrap(d, s, font, maxw):
    out, cur = [], ''
    for w_ in s.split():
        if cur and d.textlength(cur + ' ' + w_, font=font) > maxw: out.append(cur); cur = w_
        else: cur = (cur + ' ' + w_).strip()
    return out + [cur]

def chip(d, x, y, s, font, a, bg=GOLD, fg=NAVY, pad=(16, 8)):
    w = d.textlength(s, font=font); h = font.size + pad[1] * 2
    d.rounded_rectangle((x, y, x + w + pad[0] * 2, y + h), radius=h // 2, fill=bg + (int(255 * a),))
    d.text((x + pad[0], y + h / 2), s, font=font, fill=fg + (int(255 * a),), anchor='lm')
    return w + pad[0] * 2

# ---------- map ----------
geo = json.load(open(HERE / 'sau.geo.json'))['features'][0]['geometry']['coordinates'][0]
LON0, LON1, LAT0, LAT1 = 34.2, 56.0, 15.8, 32.6
MX0, MY0, MW = 650, 112, 560
KX = MW / (LON1 - LON0); KY = KX * 1.095
def proj(ll):
    lo, la = ll; return (MX0 + (lo - LON0) * KX, MY0 + (LAT1 - la) * KY)
PTS = [proj(p) for p in geo]
L = [0.0]
for a_, b_ in zip(PTS, PTS[1:]): L.append(L[-1] + math.dist(a_, b_))
mask_img = Image.new('L', (W, H), 0); ImageDraw.Draw(mask_img).polygon(PTS, fill=255)
MASK = np.asarray(mask_img, np.float32) / 255
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)

def territory(img, centers, color, alpha=0.55):
    """centers: list of (ll, radius_px). Fills country area within radii, soft edge."""
    if not centers: return
    m = np.zeros((H, W), np.float32)
    for ll, r in centers:
        if r <= 0: continue
        x, y = proj(ll)
        dist = np.sqrt((XX - x) ** 2 + (YY - y) ** 2)
        m = np.maximum(m, np.clip((r - dist) / 25, 0, 1))
    m *= MASK * alpha
    base = np.asarray(img, np.float32)
    col = np.array(color, np.float32)
    out = base * (1 - m[..., None]) + col * m[..., None]
    img.paste(Image.fromarray(out.astype(np.uint8)))

def draw_map(img, a=1.0, draw_p=1.0, fill=True):
    d = ImageDraw.Draw(img, 'RGBA')
    if fill: d.polygon(PTS, fill=(255, 255, 255, int(14 * a)))
    if draw_p >= 1: d.line(PTS + [PTS[0]], fill=GOLD + (int(255 * a),), width=3, joint='curve')
    elif draw_p > 0:
        upto = draw_p * L[-1]; seg = [PTS[0]]
        for i in range(1, len(PTS)):
            if L[i] <= upto: seg.append(PTS[i])
            else:
                p0, p1 = PTS[i - 1], PTS[i]; f_ = (upto - L[i - 1]) / max(L[i] - L[i - 1], 1e-6)
                seg.append((p0[0] + (p1[0] - p0[0]) * f_, p0[1] + (p1[1] - p0[1]) * f_)); break
        if len(seg) > 1: d.line(seg, fill=GOLD + (255,), width=3, joint='curve')

def pin(img, ll, label, a, t=0, color=GOLD, side='r', pulse=True, size=7, lab_font=None):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); x, y = proj(ll)
    if pulse:
        ph = (t * 0.7) % 1; r = size + 16 * ph
        d.ellipse((x - r, y - r, x + r, y + r), outline=color + (int(220 * a * (1 - ph)),), width=2)
    d.ellipse((x - size, y - size, x + size, y + size), fill=color + (int(255 * a),), outline=WHITE + (int(255 * a),), width=2)
    if label:
        f = lab_font or F('Inter-SemiBold', 19)
        tw = d.textlength(label, font=f)
        lx = x + 14 if side == 'r' else x - 14 - tw - 16
        d.rounded_rectangle((lx, y - 15, lx + tw + 16, y + 15), 8, fill=NAVY + (int(215 * a),))
        d.text((lx + 8, y), label, font=f, fill=WHITE + (int(255 * a),), anchor='lm')

def dashed_path(img, lls, p, a):
    d = ImageDraw.Draw(img, 'RGBA'); pts = [proj(l) for l in lls]
    seglen = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]; tot = sum(seglen); upto = tot * p
    acc = 0
    for i, sl in enumerate(seglen):
        if acc >= upto: break
        n = int(sl // 12)
        for k in range(n):
            s0 = acc + k * 12
            if s0 > upto: break
            f0 = k * 12 / sl; f1 = min((k * 12 + 7) / sl, 1)
            p0 = (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f0, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f0)
            p1 = (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f1, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f1)
            d.line([p0, p1], fill=AMBER + (int(255 * a),), width=4)
        acc += sl

# ---------- photo cards ----------
def card_img(path, w, h):
    im = Image.open(P + path).convert('RGB'); r = max(w / im.width, h / im.height)
    im = im.resize((math.ceil(im.width * r), math.ceil(im.height * r)), Image.LANCZOS)
    l = (im.width - w) // 2; tp = (im.height - h) // 2
    return im.crop((l, tp, l + w, tp + h))
CW, CH = 320, 180
CARDS = {'turaif': card_img('at-turaif/2.webp', CW, CH), 'masmak': card_img('masmak-fort/1.webp', CW, CH), 'hegra': card_img('hegra/2.webp', CW, CH)}
CREDIT = {'turaif': 'Photo: Radosław Botev, CC BY 3.0 PL', 'masmak': 'Photo: Francisco Anzola, CC BY 2.0', 'hegra': 'Photo: Richard Mortel, CC BY 2.0'}
cmask = Image.new('L', (CW, CH), 0); ImageDraw.Draw(cmask).rounded_rectangle((0, 0, CW - 1, CH - 1), 14, fill=255)
def photo_card(img, key, x, y, a):
    if a <= 0: return
    m = cmask.point(lambda v: int(v * a))
    img.paste(CARDS[key], (int(x), int(y)), m)
    d = ImageDraw.Draw(img, 'RGBA')
    text(d, (x, y + CH + 6), CREDIT[key] + ', via Wikimedia Commons', F('Inter-Regular', 13), MUTED, a * 0.9)

# ---------- logo ----------
logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
logo_s = logo.resize((int(logo.width * 30 / logo.height), 30), Image.LANCZOS)
logo_b = logo.resize((int(logo.width * 70 / logo.height), 70), Image.LANCZOS)
def put_logo(img, l, xy, a):
    if a <= 0: return
    c = l.copy(); c.putalpha(c.getchannel('A').point(lambda v: int(v * a))); img.paste(c, xy, c)

# ---------- top timeline ----------
TL = ['1727', '1818', '1902', '1913–25', '1932', '1938', '2008', '2017', '2019', '2030']
TLX = [90 + i * (1110 / (len(TL) - 1)) for i in range(len(TL))]
SCENE_TL = {'y1727': 0, 'y1818': 1, 'y1902': 2, 'unify': 3, 'y1932': 4, 'y1938': 5, 'unesco': 6, 'modern': 7, 'today': 9}
def timeline(img, pos, a):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); y = 50
    d.line((TLX[0], y, TLX[-1], y), fill=(255, 255, 255, int(60 * a)), width=2)
    d.line((TLX[0], y, TLX[0] + (TLX[-1] - TLX[0]) * pos / (len(TL) - 1), y), fill=GOLD + (int(255 * a),), width=3)
    for i, (x, lab) in enumerate(zip(TLX, TL)):
        on = i <= pos + 0.01
        r = 5 if on else 4
        d.ellipse((x - r, y - r, x + r, y + r), fill=(GOLD if on else (90, 100, 120)) + (int(255 * a),))
        text(d, (x, y + 14), lab, F('Inter-SemiBold' if on else 'Inter-Regular', 14), WHITE if on else MUTED, a * (1 if on else 0.8), 'ma')
    cx = TLX[0] + (TLX[-1] - TLX[0]) * pos / (len(TL) - 1)
    d.ellipse((cx - 9, y - 9, cx + 9, y + 9), outline=GOLD + (int(255 * a),), width=3)

# ---------- left panel ----------
def left(img, t, year, title, sub=None, a0=0.0, year_a=None):
    d = ImageDraw.Draw(img, 'RGBA')
    ya = ease((t - a0) / 0.7) if year_a is None else year_a
    if year:
        fs = 104
        while d.textlength(year, font=F('InterDisplay-Black', fs)) > 540: fs -= 4
        text(d, (80 - 30 * (1 - ya), 120 + (104 - fs) * 0.8), year, F('InterDisplay-Black', fs), GOLD, ya)
    ta = ease((t - a0 - 0.3) / 0.7)
    y = 250
    for ln in wrap(d, title, F('InterDisplay-Bold', 42), 550):
        text(d, (80 - 30 * (1 - ta), y), ln, F('InterDisplay-Bold', 42), WHITE, ta); y += 52
    if sub:
        sa = ease((t - a0 - 0.6) / 0.7); y += 8
        for ln in wrap(d, sub, F('Inter-Regular', 22), 555):
            text(d, (80, y), ln, F('Inter-Regular', 22), MUTED, sa); y += 31
    return y

# ---------- scenes ----------
RIY = LL('masmak-fort'); DIR = LL('at-turaif')
HASA = LL('al-ahsa-oasis'); ABHA = LL('abha-muftaha'); HAIL = LL('hail-regional-museum')
MAK = LL('masjid-al-haram'); MAD = LL('masjid-an-nabawi'); JED = LL('historic-jeddah')
DAM = LL('king-fahd-park-dammam'); NEOM = LL('sharma-beach-neom'); ULA = LL('dadan-jabal-ikmah'); HEG = LL('hegra')
NAJ = LL('al-ukhdood'); TAB = LL('tabuk-castle')
REG_R = 175

def bg(): return Image.new('RGB', (W, H), NAVY)

def sc_title(t, dur, m):
    img = bg(); draw_map(img, 1, ease(t / 3.0), fill=t > 2.6)
    d = ImageDraw.Draw(img, 'RGBA')
    a = ease((t - 0.3) / 0.9); text(d, (80 - 30 * (1 - a), 250), 'SAUDI ARABIA', F('InterDisplay-Black', 76), WHITE, a)
    b = ease((t - 0.8) / 0.9); text(d, (82, 345), 'The Story of a Kingdom', F('InterDisplay-Medium', 40), GOLD, b)
    c = ease((t - 1.5) / 0.9); text(d, (82, 410), 'المملكة العربية السعودية', _ar(30), MUTED, c)
    put_logo(img, logo_s, (W - logo_s.width - 40, 30), ease(t))
    return img

def sc_ancient(t, dur, m):
    img = bg(); draw_map(img)
    route = [NAJ, MAK, MAD, ULA, TAB]
    dashed_path(img, route, ease((t - 0.6) / 5.0), 1)
    pin(img, ULA, 'AlUla · Dadan, Lihyan & Nabataean Hegra', ease((t - 2.5) / 0.6) * (1 if t < m[1] else 0.5), t)
    s2 = m[1]
    d = ImageDraw.Draw(img, 'RGBA')
    if t < s2 - 0.2:
        left(img, t, 'Antiquity', 'Ancient kingdoms and the incense route', 'Dadan, Lihyan and the Nabataeans controlled the trade routes', 0.2)
        text(d, (W - 50, 560), '- - -  Incense route (illustrative)', F('Inter-Regular', 15), AMBER, ease((t - 3) / 0.6), 'ra')
    else:
        tt = t - s2 + 0.2
        left(img, tt, '7th century', 'Islam emerges in Makkah and Madinah', None, 0)
        pin(img, MAK, 'Makkah', ease(tt / 0.6), t, color=GREEN, side='l')
        pin(img, MAD, 'Madinah', ease((tt - 0.5) / 0.6), t, color=GREEN, side='l')
    return img

def sc_1727(t, dur, m):
    img = bg()
    r = REG_R * 2.6 * ease((t - m[2]) / 2.5) if t > m[2] else 0
    territory(img, [(DIR, max(r, 60 * ease((t - 1) / 1)))], GOLD, 0.35)
    draw_map(img); timeline(img, 0, ease(t / 0.6))
    pin(img, DIR, 'Diriyah', ease((t - 0.8) / 0.6), t)
    y = left(img, t, '1727', 'The First Saudi State', 'Founded in Diriyah by Imam Muhammad bin Saud', 0.2)
    d = ImageDraw.Draw(img, 'RGBA')
    a = ease((t - m[1]) / 0.6)
    if a > 0:
        chip(d, 80, y + 14, '1744', F('Inter-Bold', 18), a)
        for i, ln in enumerate(wrap(d, 'Alliance with Sheikh Muhammad ibn Abd al-Wahhab', F('Inter-Medium', 22), 430)):
            text(d, (170, y + 16 + i * 30), ln, F('Inter-Medium', 22), WHITE, a)
    photo_card(img, 'turaif', 80, y + 82, ease((t - m[2]) / 0.6))
    return img

def sc_1818(t, dur, m):
    img = bg()
    r = REG_R * 2.6 * (1 - ease((t - 1.2) / 2.0))
    territory(img, [(DIR, max(r, 0))], GOLD, 0.35)
    draw_map(img); timeline(img, 0 + ease(t / 1.0), 1)
    destroyed = ease((t - 2.0) / 0.6)
    col = tuple(int(GOLD[i] * (1 - destroyed) + RED[i] * destroyed) for i in range(3))
    if t < m[1]: pin(img, DIR, 'Diriyah', 1, t, color=col)
    else: pin(img, RIY, 'Riyadh', ease((t - m[1]) / 0.6), t)
    left(img, t, '1818', 'Diriyah destroyed', 'Ottoman-Egyptian forces end the first Saudi state', 0.2)
    if t > m[1]:
        d = ImageDraw.Draw(img, 'RGBA'); a = ease((t - m[1]) / 0.6)
        for i, ln in enumerate(wrap(d, 'The Al Saud later re-base in Riyadh', F('Inter-Medium', 24), 520)):
            text(d, (80, 470 + i * 32), ln, F('Inter-Medium', 24), WHITE, a)
    return img

def sc_1902(t, dur, m):
    img = bg()
    territory(img, [(RIY, 70 * ease((t - m[1]) / 1.5))], GOLD, 0.35)
    draw_map(img); timeline(img, 1 + ease(t / 1.0), 1)
    pin(img, RIY, 'Riyadh · Masmak Fort', 1, t)
    y = left(img, t, '1902', 'Masmak Fort recaptured', 'Abdulaziz Al Saud retakes Riyadh in a night raid', 0.2)
    d = ImageDraw.Draw(img, 'RGBA')
    a = ease((t - m[1]) / 0.6)
    photo_card(img, 'masmak', 80, y + 62, ease((t - 1.5) / 0.6))
    if a > 0: chip(d, 80, y + 10, 'Founding event of the modern Saudi state', F('Inter-Bold', 17), a)
    return img

UNI = [('1913', 'Al-Hasa', 'East', HASA), ('1920', 'Asir', 'South-west', ABHA), ('1921', 'Hail', 'North', HAIL), ('1925', 'Hejaz', 'Makkah & Jeddah', MAK)]
def uni_times(m): return [m[1] + 0.3, m[1] + 3.0, m[1] + 6.2, m[2] + 0.4]

def sc_unify(t, dur, m):
    img = bg(); ts = uni_times(m)
    cs = [(RIY, 70 + 90 * ease(t / 2.5))]
    for (yr, nm, dr, ll), st in zip(UNI, ts):
        k = ease((t - st) / 1.4)
        if k > 0: cs.append((ll, REG_R * k))
    territory(img, cs, GOLD, 0.35)
    draw_map(img); timeline(img, 2 + ease(t / 1.0), 1)
    pin(img, RIY, 'Riyadh', 1, t, pulse=False)
    cur = None
    for (yr, nm, dr, ll), st in zip(UNI, ts):
        k = ease((t - st) / 0.6)
        if k > 0:
            cur = yr
            pin(img, ll, nm + ' · ' + yr, k, t, side='l' if ll in (MAK, ABHA) else 'r')
    if t > ts[3]: pin(img, JED, None, ease((t - ts[3]) / 0.6), t, size=5, pulse=False)
    d = ImageDraw.Draw(img, 'RGBA')
    left(img, t, cur or '1913–1925', 'Uniting the regions', None, 0.2, year_a=1 if cur else ease((t - 0.2) / 0.7))
    y = 330
    for (yr, nm, dr, ll), st in zip(UNI, ts):
        k = ease((t - st) / 0.6)
        if k <= 0: continue
        d.rounded_rectangle((80 + 30 * (1 - k), y, 560 + 30 * (1 - k), y + 56), 12, fill=NAVY2 + (int(255 * k),))
        text(d, (100 + 30 * (1 - k), y + 28), yr, F('InterDisplay-Bold', 26), GOLD, k, 'lm')
        text(d, (190 + 30 * (1 - k), y + 28), nm, F('Inter-SemiBold', 24), WHITE, k, 'lm')
        text(d, (540 + 30 * (1 - k), y + 28), dr, F('Inter-Regular', 18), MUTED, k, 'rm')
        y += 66
    return img

def sc_1932(t, dur, m):
    img = bg()
    k = ease((t - 0.3) / 2.0)
    territory(img, [(RIY, 900 * k)], GREEN, 0.25 + 0.35 * k)
    draw_map(img); timeline(img, 3 + ease(t / 1.0), 1)
    d = ImageDraw.Draw(img, 'RGBA')
    y = left(img, t, '1932', 'Kingdom of Saudi Arabia', 'Proclaimed on 23 September 1932', 0.2)
    text(d, (80, y + 6), 'المملكة العربية السعودية', _ar(28), GOLD, ease((t - 1.6) / 0.7))
    a = ease((t - m[1] - 1.0) / 0.6); b = ease((t - m[1] - 3.2) / 0.6)
    if a > 0: chip(d, 80, y + 70, 'Founding Day · 22 February', F('Inter-Bold', 19), a)
    if b > 0: chip(d, 80, y + 124, 'National Day · 23 September', F('Inter-Bold', 19), b, bg=GREEN, fg=WHITE)
    return img

def derrick(img, ll, a):
    if a <= 0: return
    d = ImageDraw.Draw(img, 'RGBA'); x, y = proj(ll); y -= 12
    c = WHITE + (int(255 * a),)
    d.line([(x - 13, y), (x, y - 42), (x + 13, y)], fill=c, width=3)
    for f_ in (0.33, 0.66):
        yy = y - 42 * (1 - f_); hw = 13 * f_
        d.line([(x - hw, yy), (x + hw, yy)], fill=c, width=2)
    d.line([(x - 13, y), (x + 9, y - 28)], fill=c, width=2); d.line([(x + 13, y), (x - 9, y - 28)], fill=c, width=2)

def sc_1938(t, dur, m):
    img = bg()
    territory(img, [(RIY, 900)], GREEN, 0.25)
    territory(img, [(DAM, 240 * ease((t - m[1]) / 2.0))], AMBER, 0.45)
    draw_map(img); timeline(img, 4 + ease(t / 1.0), 1)
    derrick(img, DAM, ease((t - 1.0) / 0.6))
    pin(img, DAM, 'Dammam Well No. 7', ease((t - 0.8) / 0.6), t, color=AMBER, side='l')
    left(img, t, '1938', 'Oil discovered', 'Commercial quantities found at Dammam Well No. 7', 0.2)
    d = ImageDraw.Draw(img, 'RGBA'); a = ease((t - m[1]) / 0.6)
    for i, ln in enumerate(wrap(d, 'Transforming the Eastern Province and the economy', F('Inter-Medium', 24), 520)):
        text(d, (80, 470 + i * 32), ln, F('Inter-Medium', 24), WHITE, a)
    return img

UN = [('Hegra', 2008, 'hegra'), ('At-Turaif, Diriyah', 2010, 'at-turaif'), ('Historic Jeddah', 2014, 'historic-jeddah'), ('Rock Art in Hail', 2015, 'hail-rock-art'),
      ('Al-Ahsa Oasis', 2018, 'al-ahsa-oasis'), ('Ḥimā Cultural Area', 2021, 'hima'), ("'Uruq Bani Mu'arid", 2023, None), ('Al-Faw', 2024, None)]
def sc_unesco(t, dur, m):
    img = bg(); territory(img, [(RIY, 900)], GREEN, 0.18)
    draw_map(img); timeline(img, 5 + ease(t / 1.0), 1)
    d = ImageDraw.Draw(img, 'RGBA')
    if t < m[1] - 0.2:
        y = left(img, t, '2008', 'Hegra — first UNESCO site', None, 0.2)
        pin(img, HEG, 'Hegra · 2008', ease((t - 0.8) / 0.6), t)
        photo_card(img, 'hegra', 80, y + 20, ease((t - 1.2) / 0.6))
    else:
        tt = t - m[1] + 0.2
        a = ease(tt / 0.6)
        text(d, (80, 120), '8', F('InterDisplay-Black', 104), GOLD, a)
        text(d, (150, 150), 'UNESCO World', F('InterDisplay-Bold', 34), WHITE, a)
        text(d, (150, 192), 'Heritage Sites', F('InterDisplay-Bold', 34), WHITE, a)
        for i, (nm, yr, sid) in enumerate(UN):
            k = ease((tt - 0.2 - i * 0.18) / 0.5)
            yy = 262 + i * 40
            text(d, (80, yy), str(yr), F('InterDisplay-Bold', 22), GOLD, k)
            text(d, (150, yy), nm, F('Inter-Medium', 22), WHITE, k)
            if sid: pin(img, LL(sid), None, k, t, size=6, pulse=False)
    return img

def sc_modern(t, dur, m):
    img = bg(); territory(img, [(RIY, 900)], GREEN, 0.18)
    draw_map(img)
    second = t > m[1] - 0.2
    timeline(img, 6 + ease(t / 1.0) + (ease((t - m[1] + 0.2) / 1.0) if second else 0), 1)
    pin(img, NEOM, 'NEOM · Red Sea coast', ease((t - 0.8) / 0.6), t, side='r')
    d = ImageDraw.Draw(img, 'RGBA')
    if not second:
        left(img, t, '2017', 'NEOM announced', 'A new development on the Red Sea coast', 0.2)
    else:
        tt = t - m[1] + 0.2
        left(img, tt, '2019', 'Open to tourism', 'The tourist eVisa opens the Kingdom to leisure travel', 0)
        for i, (nm, ll) in enumerate([('Riyadh', RIY), ('Jeddah', JED), ('AlUla', ULA), ('Dammam', DAM), ('Abha', ABHA)]):
            pin(img, ll, None, ease((tt - 0.8 - i * 0.2) / 0.5), t, size=5)
    return img

STATS = [(13, 'Provinces'), (141, 'Governorates'), (8, 'UNESCO sites'), (len(spots), 'places on GoSpotGuide')]
def sc_today(t, dur, m):
    img = bg(); territory(img, [(RIY, 900)], GREEN, 0.18)
    draw_map(img); timeline(img, 7 + 2 * ease(t / 1.4), 1)
    d = ImageDraw.Draw(img, 'RGBA')
    for i, (sid, c) in enumerate(spots.items()):
        lo = c[1]; ap = 1.0 + (lo - LON0) / (LON1 - LON0) * 3.0
        a = ease((t - ap) / 0.5)
        if a > 0:
            x, y = proj((c[1], c[0])); d.ellipse((x - 2.3, y - 2.3, x + 2.3, y + 2.3), fill=GOLD + (int(190 * a),))
    left(img, t, 'Vision 2030', 'Investing in tourism, culture and heritage', None, 0.2)
    for i, (v, lab) in enumerate(STATS):
        st = m[1] - 0.4 + i * 0.5; k = ease((t - st) / 0.6)
        if k <= 0: continue
        n = int(round(v * ease((t - st) / 1.2)))
        x = 80 + (i % 2) * 270; y = 380 + (i // 2) * 105
        d.rounded_rectangle((x, y, x + 250, y + 90), 14, fill=NAVY2 + (int(255 * k),), outline=GOLD + (int(160 * k),), width=2)
        text(d, (x + 18, y + 10), str(n), F('InterDisplay-Black', 40), GOLD, k)
        text(d, (x + 18, y + 60), lab, F('Inter-Medium', 17), WHITE, k)
    return img

def sc_end(t, dur, m):
    img = bg(); d = ImageDraw.Draw(img, 'RGBA')
    a = ease((t - 0.2) / 0.6)
    text(d, (100, 70), 'SOURCES', F('Inter-Bold', 20), GOLD, a)
    src = ['GoSpotGuide — Saudi Arabia country & province pages', 'Compiled from public sources incl. Wikipedia, UNESCO World Heritage Centre', 'and the Saudi Tourism Authority (VisitSaudi)',
           'Photos via Wikimedia Commons: Radosław Botev (CC BY 3.0 PL), Francisco Anzola (CC BY 2.0),', 'Richard Mortel (CC BY 2.0) · Map: Natural Earth (public domain)', f'Voice: Piper TTS, en_US-{VOICE} (public-domain dataset)']
    for i, s in enumerate(src):
        k = ease((t - 0.5 - i * 0.3) / 0.5)
        text(d, (100 + 20 * (1 - k), 108 + i * 34), s, F('Inter-Regular', 21), WHITE if i in (0, 1, 3) else MUTED, k)
    k = ease((t - m[1] + 0.3) / 0.8)
    if k > 0:
        put_logo(img, logo_b, (100, int(350 + 20 * (1 - k))), k)
        text(d, (100, 440), 'gospotguide.com', F('InterDisplay-Bold', 54), GOLD, k)
        text(d, (100, 508), 'Explore Saudi Arabia, one place at a time', F('Inter-Medium', 24), MUTED, k)
    return img

FN = {'title': sc_title, 'ancient': sc_ancient, 'y1727': sc_1727, 'y1818': sc_1818, 'y1902': sc_1902, 'unify': sc_unify, 'y1932': sc_1932,
      'y1938': sc_1938, 'unesco': sc_unesco, 'modern': sc_modern, 'today': sc_today, 'end': sc_end}

def subtitle(img, t):
    for s, e, txt in subs:
        if s - 0.1 <= t <= e + 0.3:
            a = min(1, (t - s + 0.1) / 0.2, (e + 0.3 - t) / 0.2)
            d = ImageDraw.Draw(img, 'RGBA'); f = F('Inter-Medium', 26)
            lines = wrap(d, txt, f, 1000); lh = 36; y0 = H - 34 - lh * len(lines)
            wmax = max(d.textlength(l, font=f) for l in lines)
            d.rounded_rectangle((W / 2 - wmax / 2 - 18, y0 - 10, W / 2 + wmax / 2 + 18, y0 + lh * len(lines) + 4), 10, fill=(0, 0, 0, int(165 * a)))
            for i, l in enumerate(lines): text(d, (W / 2, y0 + i * lh), l, f, WHITE, a, 'ma')

def frame(t):
    img = None
    for i, (k, s, e, m) in enumerate(scenes):
        if s <= t < e:
            img = FN[k](t - s, e - s, m); XF = 0.5
            if i + 1 < len(scenes) and t > e - XF:
                nk, ns, ne, nm = scenes[i + 1]
                img = Image.blend(img, FN[nk](0, ne - ns, nm), inout((t - (e - XF)) / XF))
            break
    if img is None: k, s, e, m = scenes[-1]; img = FN[k](e - s, e - s, m)
    if t < 0.5: img = Image.blend(Image.new('RGB', (W, H)), img, t / 0.5)
    if t > TOTAL - 1.0: img = Image.blend(img, Image.new('RGB', (W, H)), (t - (TOTAL - 1.0)) / 1.0)
    subtitle(img, t)
    return img

# ---------- audio ----------
SR = 22050; N = int(TOTAL * SR) + SR
voice = np.zeros(N, np.float32)
for st, f in audio:
    w = wave.open(D + f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    i = int(st * SR); voice[i:i + len(x)] += x
pk = np.abs(voice).max(); voice *= 0.89 / pk
tt = np.arange(N) / SR; pad = np.zeros(N, np.float32)
chords = [[110, 164.8, 220, 277.2], [98, 146.8, 196, 246.9], [87.3, 130.8, 174.6, 220], [98, 146.8, 196, 293.7]]
seg = 8.0
for ci in range(int(TOTAL / seg) + 2):
    ch = chords[ci % 4]; s0 = ci * seg
    env = np.clip(1 - np.abs((tt - s0 - seg / 2) / (seg * 0.75)), 0, 1) ** 1.5
    for fr in ch: pad += env * (np.sin(2 * np.pi * fr * tt) + 0.3 * np.sin(2 * np.pi * fr * 2.003 * tt)) / len(ch)
fade = np.clip(np.minimum(tt / 2.0, (TOTAL - tt) / 2.0), 0, 1)
mix = np.clip(voice + pad * 0.04 * fade, -1, 1)
w = wave.open(D + 'mix.wav', 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()

if len(sys.argv) > 1 and sys.argv[1] == 'still':
    for ts in map(float, sys.argv[2:]): frame(ts).save(D + f'still_{ts:05.1f}.jpg', quality=80)
    sys.exit()
out = D + 'gospotguide-saudi-history.mp4'
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                       '-i', D + 'mix.wav', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                       '-c:a', 'aac', '-b:a', '80k', '-ar', '44100', '-shortest', out], stdin=subprocess.PIPE)
n = int(TOTAL * FPS)
for i in range(n):
    ff.stdin.write(frame(i / FPS).tobytes())
    if i % 480 == 0: print(i, '/', n, flush=True)
ff.stdin.close(); ff.wait(); print('done', out)
