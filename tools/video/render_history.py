"""GoSpotGuide — Saudi Arabia history explainer video (YouTube 16:9 and Shorts 9:16).

Usage (from the repo root):
  bash tools/video/setup.sh                                  # once: Kokoro TTS + voice model
  python3 tools/video/render_history.py                      # both formats -> tools/video/out/history/
  python3 tools/video/render_history.py --format short --voice lewis --speed 1.3
  python3 tools/video/render_history.py --script my.json     # narration edited in Studio
  python3 tools/video/render_history.py --still 30 90        # preview frames only
  python3 tools/video/render_history.py --format short --short-style classic   # the old Short layout
The Short (new style) is made by history_short.py with its own narration (saudi-history-short.json).
The 16:9 video (new style) is made by history_full.py (the complete history, saudi-history-full.json), in the same design.
  python3 tools/video/render_history.py --wide-style classic                   # the old 16:9 design
"""
import argparse, json, math, os, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, str(Path(__file__).resolve().parent))
import progress, publish
from common import (K, px, P as PP, canvas, SD, HERE, ROOT, NAVY, NAVY2, ACCENT, WHITE, MUTED, GREEN, RED, AMBER, F, AR, ease, inout, text, wrap, chip,
                    subtitle as draw_sub, synth, layout, mix_audio, encode, write_srt, site_spots, VOICES)

ap = argparse.ArgumentParser()
ap.add_argument('--format', default='both', choices=['wide', 'short', 'both'])
ap.add_argument('--voice', default=os.environ.get('VOICE') or 'george', choices=VOICES)
ap.add_argument('--speed', default=os.environ.get('SPEED') or '1.2')
ap.add_argument('--script', help='narration; default saudi-history-full.json (saudi-history.json for the classic styles)')
ap.add_argument('--out', default=str(HERE / 'out' / 'history'))
ap.add_argument('--still', nargs='*', type=float)
ap.add_argument('--country', default='saudi-arabia', choices=['saudi-arabia', 'turkey', 'uae', 'egypt'], help='turkey, uae and egypt are made by history_country.py')
ap.add_argument('--pack', action='store_true', help='covers and YouTube text only, no video')
ap.add_argument('--short-style', default=os.environ.get('SHORT_STYLE') or 'new', choices=['new', 'classic'],
                help='new: the Short has its own phone design (history_short.py); classic: the old re-arranged 16:9 scenes')
ap.add_argument('--wide-style', default=os.environ.get('WIDE_STYLE') or 'new', choices=['new', 'classic'],
                help='new: the 16:9 video in the same design as the new Short (history_short.py --layout wide); classic: the old one')
ap.add_argument('--short-speed', default=os.environ.get('SHORT_SPEED') or '0.9', help='voice pace of the new Short (bigger = slower)')
A = ap.parse_args()
if A.country != 'saudi-arabia':
    cmd = [sys.executable, str(Path(__file__).resolve().parent / 'history_country.py'), '--country', A.country, '--format', A.format, '--voice', A.voice, '--speed', A.speed, '--short-speed', str(A.short_speed)]
    if A.out != ap.get_default('out'): cmd += ['--out', A.out]
    if A.script: cmd += ['--script', A.script]
    if A.pack: cmd += ['--pack']
    if A.still: cmd += ['--still'] + [str(x) for x in A.still]
    import subprocess; sys.exit(subprocess.run(cmd).returncode)
if not A.script: A.script = str(HERE / ('saudi-history-full.json' if A.wide_style == 'new' and A.short_style == 'new' else 'saudi-history.json'))
VOICE = A.voice
OUT = Path(A.out); OUT.mkdir(parents=True, exist_ok=True)
D = str(OUT) + '/'
P = str(ROOT / 'assets' / 'photos') + '/'
W, H = 1280, 720          # scenes are drawn at 16:9; the Short re-arranges the same pieces into 9:16
_ar = AR

data = site_spots()
spots = {s['id']: s['coords'] for s in data['spots']}
def LL(id_): la, lo = spots[id_]; return (lo, la)

script = json.load(open(A.script, encoding='utf-8'))
json.dump(script, open(OUT / 'script.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)     # Studio shows this one for editing
progress.begin('voice', 'wide', sum(len(s) for _, s in script))
tts = [[key, synth(OUT, key, sentences, VOICE, A.speed)] for key, sentences in script]
scenes, subs, audio, TOTAL = layout(tts)
print('total', round(TOTAL, 1))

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
mask_img = canvas(W, H, 0, 'L'); SD(mask_img, None).polygon(PTS, fill=255)
MASK = np.asarray(mask_img, np.float32) / 255
YY, XX = np.mgrid[0:px(H), 0:px(W)].astype(np.float32)

def territory(img, centers, color, alpha=0.55):
    """centers: list of (ll, radius_px). Fills country area within radii, soft edge."""
    if not centers: return
    m = np.zeros(MASK.shape, np.float32)
    for ll, r in centers:
        if r <= 0: continue
        x, y = proj(ll); x, y, r = x * K, y * K, r * K
        dist = np.sqrt((XX - x) ** 2 + (YY - y) ** 2)
        m = np.maximum(m, np.clip((r - dist) / (25 * K), 0, 1))
    m *= MASK * alpha
    base = np.asarray(img, np.float32)
    col = np.array(color, np.float32)
    out = base * (1 - m[..., None]) + col * m[..., None]
    img.paste(Image.fromarray(out.astype(np.uint8)))

def draw_map(img, a=1.0, draw_p=1.0, fill=True):
    d = SD(img)
    if fill: d.polygon(PTS, fill=(255, 255, 255, int(14 * a)))
    if draw_p >= 1: d.line(PTS + [PTS[0]], fill=ACCENT + (int(255 * a),), width=3, joint='curve')
    elif draw_p > 0:
        upto = draw_p * L[-1]; seg = [PTS[0]]
        for i in range(1, len(PTS)):
            if L[i] <= upto: seg.append(PTS[i])
            else:
                p0, p1 = PTS[i - 1], PTS[i]; f_ = (upto - L[i - 1]) / max(L[i] - L[i - 1], 1e-6)
                seg.append((p0[0] + (p1[0] - p0[0]) * f_, p0[1] + (p1[1] - p0[1]) * f_)); break
        if len(seg) > 1: d.line(seg, fill=ACCENT + (255,), width=3, joint='curve')

def pin(img, ll, label, a, t=0, color=ACCENT, side='r', pulse=True, size=7, lab_font=None):
    if a <= 0: return
    d = SD(img); x, y = proj(ll)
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
    d = SD(img); pts = [proj(l) for l in lls]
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
CARD_FILES = {'turaif': 'at-turaif/2.webp', 'masmak': 'masmak-fort/1.webp', 'hegra': 'hegra/2.webp'}
CARDS = {k: card_img(v, px(CW), px(CH)) for k, v in CARD_FILES.items()}
CREDIT = {'turaif': 'Photo: Radosław Botev, CC BY 3.0 PL', 'masmak': 'Photo: Francisco Anzola, CC BY 2.0', 'hegra': 'Photo: Richard Mortel, CC BY 2.0'}
cmask = canvas(CW, CH, 0, 'L'); SD(cmask, None).rounded_rectangle((0, 0, CW - 0.7, CH - 0.7), 14, fill=255)
def photo_card(img, key, x, y, a):
    if a <= 0: return
    m = cmask.point(lambda v: int(v * a))
    img.paste(CARDS[key], PP((x, y)), m)
    d = SD(img)
    text(d, (x, y + CH + 6), CREDIT[key] + ', via Wikimedia Commons', F('Inter-Regular', 13), MUTED, a * 0.9)

# ---------- logo ----------
logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
logo_s = logo.resize((int(logo.width * px(30) / logo.height), px(30)), Image.LANCZOS)
logo_b = logo.resize((int(logo.width * px(70) / logo.height), px(70)), Image.LANCZOS)
def put_logo(img, l, xy, a):
    if a <= 0: return
    c = l.copy(); c.putalpha(c.getchannel('A').point(lambda v: int(v * a))); img.paste(c, PP(xy), c)

# ---------- top timeline ----------
TL = ['1727', '1818', '1902', '1913–25', '1932', '1938', '2008', '2017', '2019', '2030']
TLX = [90 + i * (1110 / (len(TL) - 1)) for i in range(len(TL))]
SCENE_TL = {'y1727': 0, 'y1818': 1, 'y1902': 2, 'unify': 3, 'y1932': 4, 'y1938': 5, 'unesco': 6, 'modern': 7, 'today': 9}
TL_STATE = {'draw': True, 'pos': 0, 'a': 0}
def timeline(img, pos, a, force=False):
    if not TL_STATE['draw'] and not force:
        TL_STATE['pos'], TL_STATE['a'] = pos, a; return
    if a <= 0: return
    d = SD(img); y = 50
    d.line((TLX[0], y, TLX[-1], y), fill=(255, 255, 255, int(60 * a)), width=2)
    d.line((TLX[0], y, TLX[0] + (TLX[-1] - TLX[0]) * pos / (len(TL) - 1), y), fill=ACCENT + (int(255 * a),), width=3)
    for i, (x, lab) in enumerate(zip(TLX, TL)):
        on = i <= pos + 0.01
        r = 5 if on else 4
        d.ellipse((x - r, y - r, x + r, y + r), fill=(ACCENT if on else (90, 100, 120)) + (int(255 * a),))
        text(d, (x, y + 14), lab, F('Inter-SemiBold' if on else 'Inter-Regular', 14), WHITE if on else MUTED, a * (1 if on else 0.8), 'ma')
    cx = TLX[0] + (TLX[-1] - TLX[0]) * pos / (len(TL) - 1)
    d.ellipse((cx - 9, y - 9, cx + 9, y + 9), outline=ACCENT + (int(255 * a),), width=3)

# ---------- left panel ----------
def left(img, t, year, title, sub=None, a0=0.0, year_a=None):
    d = SD(img)
    ya = ease((t - a0) / 0.7) if year_a is None else year_a
    if year:
        fs = 104
        while d.textlength(year, font=F('InterDisplay-Black', fs)) > 540: fs -= 4
        text(d, (80 - 30 * (1 - ya), 120 + (104 - fs) * 0.8), year, F('InterDisplay-Black', fs), ACCENT, ya)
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
DAM = LL('king-fahd-park-dammam'); NEOM = (35.18082, 27.997437); ULA = LL('dadan-jabal-ikmah'); HEG = LL('hegra')
NAJ = LL('al-ukhdood'); TAB = LL('tabuk-castle')
REG_R = 175

def bg(): return canvas(W, H, NAVY)

def sc_title(t, dur, m):
    img = bg(); draw_map(img, 1, ease(t / 3.0), fill=t > 2.6)
    d = SD(img)
    a = ease((t - 0.3) / 0.9); text(d, (80 - 30 * (1 - a), 250), 'SAUDI ARABIA', F('InterDisplay-Black', 76), WHITE, a)
    b = ease((t - 0.8) / 0.9); text(d, (82, 345), 'The Story of a Kingdom', F('InterDisplay-Medium', 40), ACCENT, b)
    c = ease((t - 1.5) / 0.9); text(d, (82, 410), 'المملكة العربية السعودية', _ar(30), MUTED, c)
    put_logo(img, logo_s, (W - (logo_s.width / K) - 40, 30), ease(t))
    return img

def sc_ancient(t, dur, m):
    img = bg(); draw_map(img)
    route = [NAJ, MAK, MAD, ULA, TAB]
    dashed_path(img, route, ease((t - 0.6) / 5.0), 1)
    pin(img, ULA, 'AlUla · Dadan, Lihyan & Nabataean Hegra', ease((t - 2.5) / 0.6) * (1 if t < m[1] else 0.5), t)
    s2 = m[1]
    d = SD(img)
    if t < s2 - 0.2:
        left(img, t, 'Antiquity', 'Ancient kingdoms and the incense route', 'Dadan, Lihyan and the Nabataeans controlled the trade routes', 0.2)
        text(d, (W - 50, 560), '- - -  Incense route (illustrative)', F('Inter-Regular', 15), AMBER, ease((t - 3) / 0.6), 'ra')
    else:
        tt = t - s2 + 0.2
        left(img, tt, '7th century', 'Islam emerges in Makkah and Madinah', None, 0)
        pin(img, MAK, 'Makkah', ease(tt / 0.6), t, color=WHITE, side='l')
        pin(img, MAD, 'Madinah', ease((tt - 0.5) / 0.6), t, color=WHITE, side='l')
    return img

def sc_1727(t, dur, m):
    img = bg()
    r = REG_R * 2.6 * ease((t - m[2]) / 2.5) if t > m[2] else 0
    territory(img, [(DIR, max(r, 60 * ease((t - 1) / 1)))], ACCENT, 0.35)
    draw_map(img); timeline(img, 0, ease(t / 0.6))
    pin(img, DIR, 'Diriyah', ease((t - 0.8) / 0.6), t)
    y = left(img, t, '1727', 'The First Saudi State', 'Founded in Diriyah by Imam Muhammad bin Saud', 0.2)
    d = SD(img)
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
    territory(img, [(DIR, max(r, 0))], ACCENT, 0.35)
    draw_map(img); timeline(img, 0 + ease(t / 1.0), 1)
    destroyed = ease((t - 2.0) / 0.6)
    col = tuple(int(ACCENT[i] * (1 - destroyed) + RED[i] * destroyed) for i in range(3))
    if t < m[1]: pin(img, DIR, 'Diriyah', 1, t, color=col)
    else: pin(img, RIY, 'Riyadh', ease((t - m[1]) / 0.6), t)
    left(img, t, '1818', 'Diriyah destroyed', 'Ottoman-Egyptian forces end the first Saudi state', 0.2)
    if t > m[1]:
        d = SD(img); a = ease((t - m[1]) / 0.6)
        for i, ln in enumerate(wrap(d, 'The Al Saud later re-base in Riyadh', F('Inter-Medium', 24), 520)):
            text(d, (80, 470 + i * 32), ln, F('Inter-Medium', 24), WHITE, a)
    return img

def sc_1902(t, dur, m):
    img = bg()
    territory(img, [(RIY, 70 * ease((t - m[1]) / 1.5))], ACCENT, 0.35)
    draw_map(img); timeline(img, 1 + ease(t / 1.0), 1)
    pin(img, RIY, 'Riyadh · Masmak Fort', 1, t)
    y = left(img, t, '1902', 'Masmak Fort recaptured', 'Abdulaziz Al Saud retakes Riyadh in a night raid', 0.2)
    d = SD(img)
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
    territory(img, cs, ACCENT, 0.35)
    draw_map(img); timeline(img, 2 + ease(t / 1.0), 1)
    pin(img, RIY, 'Riyadh', 1, t, pulse=False)
    cur = None
    for (yr, nm, dr, ll), st in zip(UNI, ts):
        k = ease((t - st) / 0.6)
        if k > 0:
            cur = yr
            pin(img, ll, nm + ' · ' + yr, k, t, side='l' if ll in (MAK, ABHA) else 'r')
    if t > ts[3]: pin(img, JED, None, ease((t - ts[3]) / 0.6), t, size=5, pulse=False)
    d = SD(img)
    left(img, t, cur or '1913–1925', 'Uniting the regions', None, 0.2, year_a=1 if cur else ease((t - 0.2) / 0.7))
    y = 330
    for (yr, nm, dr, ll), st in zip(UNI, ts):
        k = ease((t - st) / 0.6)
        if k <= 0: continue
        d.rounded_rectangle((80 + 30 * (1 - k), y, 560 + 30 * (1 - k), y + 56), 12, fill=NAVY2 + (int(255 * k),))
        text(d, (100 + 30 * (1 - k), y + 28), yr, F('InterDisplay-Bold', 26), ACCENT, k, 'lm')
        text(d, (190 + 30 * (1 - k), y + 28), nm, F('Inter-SemiBold', 24), WHITE, k, 'lm')
        text(d, (540 + 30 * (1 - k), y + 28), dr, F('Inter-Regular', 18), MUTED, k, 'rm')
        y += 66
    return img

def sc_1932(t, dur, m):
    img = bg()
    k = ease((t - 0.3) / 2.0)
    territory(img, [(RIY, 900 * k)], GREEN, 0.25 + 0.35 * k)
    draw_map(img); timeline(img, 3 + ease(t / 1.0), 1)
    d = SD(img)
    y = left(img, t, '1932', 'Kingdom of Saudi Arabia', 'Proclaimed on 23 September 1932', 0.2)
    text(d, (80, y + 6), 'المملكة العربية السعودية', _ar(28), ACCENT, ease((t - 1.6) / 0.7))
    a = ease((t - m[1] - 1.0) / 0.6); b = ease((t - m[1] - 3.2) / 0.6)
    if a > 0: chip(d, 80, y + 70, 'Founding Day · 22 February', F('Inter-Bold', 19), a)
    if b > 0: chip(d, 80, y + 124, 'National Day · 23 September', F('Inter-Bold', 19), b, bg=GREEN, fg=WHITE)
    return img

def derrick(img, ll, a):
    if a <= 0: return
    d = SD(img); x, y = proj(ll); y -= 12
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
    d = SD(img); a = ease((t - m[1]) / 0.6)
    for i, ln in enumerate(wrap(d, 'Transforming the Eastern Province and the economy', F('Inter-Medium', 24), 520)):
        text(d, (80, 470 + i * 32), ln, F('Inter-Medium', 24), WHITE, a)
    return img

UN = [('Hegra', 2008, 'hegra'), ('At-Turaif, Diriyah', 2010, 'at-turaif'), ('Historic Jeddah', 2014, 'historic-jeddah'), ('Rock Art in Hail', 2015, 'hail-rock-art'),
      ('Al-Ahsa Oasis', 2018, 'al-ahsa-oasis'), ('Ḥimā Cultural Area', 2021, 'hima'), ("'Uruq Bani Mu'arid", 2023, None), ('Al-Faw', 2024, None)]
def sc_unesco(t, dur, m):
    img = bg(); territory(img, [(RIY, 900)], GREEN, 0.18)
    draw_map(img); timeline(img, 5 + ease(t / 1.0), 1)
    d = SD(img)
    if t < m[1] - 0.2:
        y = left(img, t, '2008', 'Hegra — first UNESCO site', None, 0.2)
        pin(img, HEG, 'Hegra · 2008', ease((t - 0.8) / 0.6), t)
        photo_card(img, 'hegra', 80, y + 20, ease((t - 1.2) / 0.6))
    else:
        tt = t - m[1] + 0.2
        a = ease(tt / 0.6)
        text(d, (80, 120), '8', F('InterDisplay-Black', 104), ACCENT, a)
        text(d, (150, 150), 'UNESCO World', F('InterDisplay-Bold', 34), WHITE, a)
        text(d, (150, 192), 'Heritage Sites', F('InterDisplay-Bold', 34), WHITE, a)
        for i, (nm, yr, sid) in enumerate(UN):
            k = ease((tt - 0.2 - i * 0.18) / 0.5)
            yy = 262 + i * 40
            text(d, (80, yy), str(yr), F('InterDisplay-Bold', 22), ACCENT, k)
            text(d, (150, yy), nm, F('Inter-Medium', 22), WHITE, k)
            if sid: pin(img, LL(sid), None, k, t, size=6, pulse=False)
    return img

def sc_modern(t, dur, m):
    img = bg(); territory(img, [(RIY, 900)], GREEN, 0.18)
    draw_map(img)
    second = t > m[1] - 0.2
    timeline(img, 6 + ease(t / 1.0) + (ease((t - m[1] + 0.2) / 1.0) if second else 0), 1)
    pin(img, NEOM, 'NEOM · Red Sea coast', ease((t - 0.8) / 0.6), t, side='r')
    d = SD(img)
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
    d = SD(img)
    for i, (sid, c) in enumerate(spots.items()):
        lo = c[1]; ap = 1.0 + (lo - LON0) / (LON1 - LON0) * 3.0
        a = ease((t - ap) / 0.5)
        if a > 0:
            x, y = proj((c[1], c[0])); d.ellipse((x - 2.3, y - 2.3, x + 2.3, y + 2.3), fill=ACCENT + (int(190 * a),))
    left(img, t, 'Vision 2030', 'Investing in tourism, culture and heritage', None, 0.2)
    for i, (v, lab) in enumerate(STATS):
        st = m[1] - 0.4 + i * 0.5; k = ease((t - st) / 0.6)
        if k <= 0: continue
        n = int(round(v * ease((t - st) / 1.2)))
        x = 80 + (i % 2) * 270; y = 380 + (i // 2) * 105
        d.rounded_rectangle((x, y, x + 250, y + 90), 14, fill=NAVY2 + (int(255 * k),), outline=ACCENT + (int(160 * k),), width=2)
        text(d, (x + 18, y + 10), str(n), F('InterDisplay-Black', 40), ACCENT, k)
        text(d, (x + 18, y + 60), lab, F('Inter-Medium', 17), WHITE, k)
    return img

def sc_end(t, dur, m):
    img = bg(); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    text(d, (100, 70), 'SOURCES', F('Inter-Bold', 20), ACCENT, a)
    src = ['GoSpotGuide — Saudi Arabia country & province pages', 'Compiled from public sources incl. Wikipedia, UNESCO World Heritage Centre', 'and the Saudi Tourism Authority (VisitSaudi)',
           'Photos via Wikimedia Commons: Radosław Botev (CC BY 3.0 PL), Francisco Anzola (CC BY 2.0),', 'Richard Mortel (CC BY 2.0) · Map: Natural Earth (public domain)', 'Voice: Kokoro TTS (Apache 2.0) · Music & sound: original, made by GoSpotGuide']
    for i, s in enumerate(src):
        k = ease((t - 0.5 - i * 0.3) / 0.5)
        text(d, (100 + 20 * (1 - k), 108 + i * 34), s, F('Inter-Regular', 21), WHITE if i in (0, 1, 3) else MUTED, k)
    k = ease((t - m[1] + 0.3) / 0.8)
    if k > 0:
        put_logo(img, logo_b, (100, int(350 + 20 * (1 - k))), k)
        text(d, (100, 440), 'gospotguide.com', F('InterDisplay-Bold', 54), ACCENT, k)
        text(d, (100, 508), 'Explore Saudi Arabia, one place at a time', F('Inter-Medium', 24), MUTED, k)
    return img

FN = {'title': sc_title, 'ancient': sc_ancient, 'y1727': sc_1727, 'y1818': sc_1818, 'y1902': sc_1902, 'unify': sc_unify, 'y1932': sc_1932,
      'y1938': sc_1938, 'unesco': sc_unesco, 'modern': sc_modern, 'today': sc_today, 'end': sc_end}

# ---------- 16:9 frame ----------
def scene_at(t):
    for i, sc in enumerate(scenes):
        if sc[1] <= t < sc[2]: return i
    return len(scenes) - 1

def fades(img, t):
    size = img.size
    if t < 0.5: img = Image.blend(Image.new('RGB', size), img, t / 0.5)
    if t > TOTAL - 1.0: img = Image.blend(img, Image.new('RGB', size), min(1, (t - (TOTAL - 1.0)) / 1.0))
    return img

def render_at(t, fn):
    """fn(key, local_t, dur, marks) → image; handles the cross-fade between scenes."""
    i = scene_at(t); k, s, e, m = scenes[i]
    img = fn(k, min(t - s, e - s), e - s, m); XF = 0.5
    if i + 1 < len(scenes) and t > e - XF:
        nk, ns, ne, nm = scenes[i + 1]
        img = Image.blend(img, fn(nk, 0, ne - ns, nm), inout((t - (e - XF)) / XF))
    return img

def wide_scene(k, t, dur, m):
    TL_STATE['draw'] = True
    return FN[k](t, dur, m)

def frame_wide(t, subs_on=True):
    img = fades(render_at(t, wide_scene), t)
    if subs_on: draw_sub(img, t, subs)
    return img

# ---------- 9:16 frame (same scenes, re-arranged) ----------
VW, VH = 720, 1280
TLXV = [50 + i * (620 / (len(TL) - 1)) for i in range(len(TL))]
def timeline_v(img, pos, a):
    if a <= 0: return
    d = SD(img); y = 56
    d.line((TLXV[0], y, TLXV[-1], y), fill=(255, 255, 255, int(60 * a)), width=2)
    d.line((TLXV[0], y, TLXV[0] + (TLXV[-1] - TLXV[0]) * pos / (len(TL) - 1), y), fill=ACCENT + (int(255 * a),), width=3)
    for i, (x, lab) in enumerate(zip(TLXV, TL)):
        on = i <= pos + 0.01
        d.ellipse((x - 4, y - 4, x + 4, y + 4), fill=(ACCENT if on else (90, 100, 120)) + (int(255 * a),))
        text(d, (x, y + 12), lab.replace('1913–25', '1913–'), F('Inter-SemiBold' if on else 'Inter-Regular', 12), WHITE if on else MUTED, a * (1 if on else 0.8), 'ma')
    cx = TLXV[0] + (TLXV[-1] - TLXV[0]) * pos / (len(TL) - 1)
    d.ellipse((cx - 8, y - 8, cx + 8, y + 8), outline=ACCENT + (int(255 * a),), width=3)

def sc_end_v(t, dur, m):
    img = canvas(VW, VH, NAVY); d = SD(img)
    k = ease((t - 0.2) / 0.8)
    put_logo(img, logo_b, (60, int(170 + 20 * (1 - k))), k)
    text(d, (60, 270), 'gospotguide.com', F('InterDisplay-Bold', 54), ACCENT, k)
    text(d, (60, 340), 'Explore Saudi Arabia,', F('Inter-Medium', 28), WHITE, k)
    text(d, (60, 378), 'one place at a time', F('Inter-Medium', 28), WHITE, k)
    a = ease((t - 0.8) / 0.6)
    text(d, (60, 480), 'SOURCES', F('Inter-Bold', 20), ACCENT, a)
    src = ['GoSpotGuide: Saudi Arabia country & province pages', 'Compiled from public sources incl. Wikipedia, UNESCO World Heritage Centre and the Saudi Tourism Authority (VisitSaudi)',
           'Photos via Wikimedia Commons: Radosław Botev (CC BY 3.0 PL), Francisco Anzola (CC BY 2.0), Richard Mortel (CC BY 2.0)', 'Map: Natural Earth (public domain)',
           'Voice: Kokoro TTS (Apache 2.0) · Music & sound: original, made by GoSpotGuide']
    y = 520
    for i, s_ in enumerate(src):
        kk = ease((t - 1.0 - i * 0.3) / 0.5)
        for ln in wrap(d, s_, F('Inter-Regular', 21), 600):
            text(d, (60, y), ln, F('Inter-Regular', 21), WHITE if i == 0 else MUTED, kk); y += 30
        y += 14
    return img

def short_scene(k, t, dur, m):
    if k == 'end': return sc_end_v(t, dur, m)
    TL_STATE['draw'] = False; TL_STATE['a'] = 0
    w = FN[k](t, dur, m)
    v = canvas(VW, VH, NAVY)
    mp = w.crop(tuple(px(c) for c in (640, 95, 1240, 615))).resize((px(646), px(560)), Image.LANCZOS); v.paste(mp, PP((37, 96)))
    lp = w.crop(tuple(px(c) for c in (40, 100, 644, 650))).resize((px(544), px(495)), Image.LANCZOS); v.paste(lp, PP((70, 785)))
    timeline_v(v, TL_STATE['pos'], TL_STATE['a'])
    return v

def frame_short(t, subs_on=True):
    img = fades(render_at(t, short_scene), t)
    if subs_on: draw_sub(img, t, subs, font_size=27, maxw=620, center_y=1170 if scenes[scene_at(t)][0] == 'end' else 722)
    return img

# ---------- outputs ----------
NEW_SHORT = A.short_style == 'new'
NEW_WIDE = A.wide_style == 'new'
def run_new_short(still=None):
    cmd = [sys.executable, str(HERE / 'history_short.py'), '--out', str(OUT), '--voice', VOICE, '--speed', str(A.short_speed)]
    if still is not None: cmd += ['--still'] + [str(x) for x in still]
    import subprocess; subprocess.run(cmd, check=True)
def run_new_wide(still=None):
    cmd = [sys.executable, str(HERE / 'history_full.py'), '--layout', 'wide', '--out', str(OUT), '--voice', VOICE, '--speed', str(A.speed), '--script', str(A.script)]
    if still is not None: cmd += ['--still'] + [str(x) for x in still]
    import subprocess; subprocess.run(cmd, check=True)

if A.still:
    for ts in A.still:
        if not NEW_WIDE: frame_wide(ts).save(OUT / f'still_{ts:05.1f}.jpg', quality=80)
        if not NEW_SHORT: frame_short(ts).save(OUT / f'still_{ts:05.1f}_short.jpg', quality=80)
    if NEW_SHORT: run_new_short(A.still)
    if NEW_WIDE: run_new_wide(A.still)
    sys.exit()

SCN = {sc[0]: sc for sc in scenes}
# deep swell on the opening title and the founding of the Kingdom; drum accent on 1932 and the oil discovery
need_mix = (A.format in ('wide', 'both') and not NEW_WIDE) or (A.format in ('short', 'both') and not NEW_SHORT)
wav = None if A.pack or not need_mix else mix_audio(OUT, audio, TOTAL, scenes, booms=[SCN[k][1] + 0.9 for k in ('title', 'y1932') if k in SCN],
                hits=[SCN[k][1] + 0.9 for k in ('y1938', 'unesco') if k in SCN])
write_srt(subs, OUT / 'subtitles.srt')
LABELS = {'title': 'Intro', 'early': 'The first footprints', 'rock': 'Rock art of Jubbah', 'y1939': '1939: The first oil tanker', 'y1980': '1980: Aramco becomes fully Saudi', 'y2017': '2017: NEOM announced', 'y2019': '2019: Open to tourism', 'tarout': 'The Gulf trade: Tarout and Thaj', 'ancient': 'The incense road' if 'nabat' in SCN else 'Before the Kingdom', 'tayma': 'A king of Babylon in Tayma',
          'nabat': 'The Nabataeans and Hegra', 'faw': 'Al-Faw and the kingdom of Kinda', 'islam': 'The birth of Islam', 'caliph': 'Madinah, capital of the caliphs', 'darb': 'Darb Zubaydah, the pilgrim road',
          'ottoman': '1517: The Ottoman era', 'y1446': '1446: Diriyah is founded', 'y1727': '1727: The First Saudi State', 'y1803': 'The first state at its height', 'y1818': '1818: Diriyah destroyed',
          'y1824': '1824: The Second Saudi State', 'y1891': '1891: Exile in Kuwait', 'y1902': '1902: Masmak Fort recaptured', 'y1908': '1908: The Hejaz Railway', 'y1916': '1916: The Arab Revolt',
          'unify': '1913–1925: Uniting the regions', 'y1926': '1926: King of the Hejaz', 'y1932': '1932: Kingdom of Saudi Arabia', 'y1938': '1938: Oil discovered', 'y1945': '1945: Meeting President Roosevelt',
          'y1973': '1973: The oil embargo', 'y1990': '1990: The Gulf War', 'y1992': '1992: The Basic Law', 'unesco': 'UNESCO World Heritage Sites', 'kings': 'The seven kings', 'y2016': '2016: Vision 2030',
          'y2018': '2018: Women drive', 'y2034': 'Expo 2030 and World Cup 2034', 'modern': 'NEOM and the tourist eVisa', 'today': 'Saudi Arabia today', 'end': 'Sources'}
if 'islam' not in SCN: LABELS.pop('islam')     # older scripts: Islam stays inside "Before the Kingdom"
CH_SRC = [(sc[1], sc[0]) for sc in scenes]; CH_TOTAL = TOTAL; PHOTO_CREDITS = list(CREDIT.values())
if NEW_WIDE and A.format in ('wide', 'both') and not A.pack:
    run_new_wide()   # renders saudi-history-wide.mp4 now, so the chapters can use its timing
    import shutil; shutil.copyfile(OUT / 'subtitles-wide.srt', OUT / 'subtitles.srt')
if NEW_WIDE and A.format in ('wide', 'both') and (OUT / 'wide-new' / 'timing.json').exists():
    _tm = json.load(open(OUT / 'wide-new' / 'timing.json')); CH_TOTAL = _tm['total']; PHOTO_CREDITS = _tm.get('credits') or PHOTO_CREDITS
    CH_SRC = [(st, k) for k, st in _tm['start'].items() if k in LABELS]
    if len(CH_SRC) > 1 and CH_SRC[1][0] < 10: CH_SRC = [(0, CH_SRC[1][1])] + CH_SRC[2:]   # chapters must be 10 s or longer
SUM = ('The complete story of Saudi Arabia: the first people of Arabia, the incense kingdoms, the birth of Islam, the first Saudi state in Diriyah, the recapture of Riyadh, the unification of the regions, '
       'the 1932 proclamation, the discovery of oil and the heritage sites you can visit today.')
URL = 'https://gospotguide.com/saudi-arabia/'
CH_ = publish.fit_chapters([(t_, LABELS[k_]) for t_, k_ in CH_SRC if k_ in LABELS], CH_TOTAL)
TAGS = publish.fit_tags(['History of Saudi Arabia', 'Saudi Arabia history', 'Saudi history', 'تاريخ السعودية', 'تاريخ المملكة العربية السعودية', 'First Saudi State', 'Diriyah', 'Masmak Fort',
                         'King Abdulaziz', 'Unification of Saudi Arabia', 'Kingdom of Saudi Arabia 1932', 'Saudi Arabia oil discovery', 'Saudi National Day', 'Saudi Founding Day', 'Hegra',
                         'UNESCO Saudi Arabia', 'Vision 2030', 'Saudi Arabia documentary', 'Saudi Arabia explained', 'Saudi Arabia', 'Saudi Arabia travel', 'GoSpotGuide'])
HASHES = '#SaudiArabia #SaudiHistory #Diriyah #FoundingDay #Vision2030'
publish.write(OUT, {
    'title': 'The Complete History of Saudi Arabia: From the First Footprints to Today',
    'titles': ['The Complete History of Saudi Arabia: From the First Footprints to Today', 'How Saudi Arabia Was Founded: 1727 to 1932 and Beyond', "Saudi Arabia's History Explained: Diriyah, Riyadh, Oil and Vision 2030"],
    'description': '\n'.join([SUM, f'Places to visit, maps and travel guides: {URL}', ''] + (['Chapters:'] + [f'{publish.chapter_time(t)} {lab}' for t, lab in CH_] + [''] if CH_ else []) +
                             ['Sources:', f'- GoSpotGuide ({URL})', '- Wikipedia', '- UNESCO World Heritage Centre', '- Saudi Tourism Authority (VisitSaudi)', '- Saudipedia, Aramco, Arab News'] +
                             [f'- {c}, via Wikimedia Commons' for c in PHOTO_CREDITS] + ['- Map: Natural Earth (public domain)', ''] + publish.FOLLOW + ['', HASHES]),
    'tags': ', '.join(TAGS), 'hashtags': HASHES,
    'title_ar': 'التاريخ الكامل للمملكة العربية السعودية: من أقدم الآثار إلى اليوم',
    'description_ar': 'القصة الكاملة للمملكة العربية السعودية: أوائل سكان الجزيرة العربية، وممالك البخور، وظهور الإسلام، والدولة السعودية الأولى في الدرعية، واستعادة الرياض، وتوحيد المناطق، وإعلان المملكة عام 1932، واكتشاف النفط، والمواقع التراثية التي يمكنك زيارتها اليوم.\n\nالدليل الكامل: https://gospotguide.com/ar/saudi-arabia/',
    'shorts_title': "Saudi Arabia's History, 1727 to Today #Shorts",
    'shorts_description': f'{SUM}\n\nFull video on our channel. Travel guides: {URL}\n\n#SaudiArabia #SaudiHistory #Shorts',
    'comment': f'Which part of Saudi history should we cover next? Tell us 👇\nPlaces to visit, maps and guides: {URL}',
    'caption': f'{SUM}\n\n{URL}\n\n{HASHES}',
    'settings': [['Playlist', 'Saudi Arabia History'], ['Category', 'Travel & Events'], ['Video language', 'English'], ['Location', 'Saudi Arabia'], ['Audience', 'Not made for kids']]})
COVER = [Image.open(P + x).convert('RGB') for x in CARD_FILES.values()]
WHOLE = 'early' in SCN     # the complete history begins with the first people of Arabia; the Short still begins in 1727
if A.format in ('wide', 'both'):
    publish.covers(OUT, COVER, 'History of Saudi Arabia', 'تاريخ السعودية', *(('The complete story', 'FROM FIRST FOOTPRINTS TO TODAY') if WHOLE else ('1727 to today', 'FROM DIRIYAH TO VISION 2030')), logo, wide=True, short=False)
if A.format in ('short', 'both'):
    publish.covers(OUT, COVER, 'History of Saudi Arabia', 'تاريخ السعودية', '1727 to today', 'FROM DIRIYAH TO VISION 2030', logo, wide=False, short=True)
if A.pack: sys.exit()
if A.format in ('wide', 'both') and not NEW_WIDE: encode(frame_wide, (W, H), TOTAL, wav, OUT / 'saudi-history-wide.mp4', 'wide')
if A.format in ('short', 'both'):
    if NEW_SHORT:
        run_new_short()
        if A.format == 'short':   # the Short has its own narration, so its subtitles replace the full video's
            import shutil; shutil.copyfile(OUT / 'subtitles-short.srt', OUT / 'subtitles.srt')
    else: encode(frame_short, (VW, VH), TOTAL, wav, OUT / 'saudi-history-short.mp4', 'short')
