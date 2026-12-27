"""Documentary picture tools for the spot videos: scene transitions, the map flight, dates on a timeline, drifting dust."""
import math, re
import numpy as np
from PIL import Image
from common import NAVY, ACCENT, WHITE, MUTED, F, SD, K, P, px, canvas, ease, inout, text, wrap

# ---------- transitions ----------
_m = {}
def _base(size, grain):
    """Greyscale picture saying in which order the parts of the screen change: left to right, broken up like blown sand."""
    key = (size, grain)
    if key not in _m:
        w, h = size; r = np.random.default_rng(3)
        g = np.linspace(0, 1, w)[None, :] * 0.86 + np.linspace(0, 1, h)[:, None] * 0.14
        if grain:
            for cells, amp in ((5, 0.16), (14, 0.09), (60, 0.05)):
                n = Image.fromarray((r.uniform(0, 1, (max(2, cells * h // w), cells)) * 255).astype('uint8')).resize(size, Image.BICUBIC)
                g = g + (np.asarray(n) / 255 - 0.5) * 2 * amp
            g = g + r.normal(0, 0.045, (h, w))
        g = (g - g.min()) / (g.max() - g.min()); _m[key] = Image.fromarray((g * 255).astype('uint8'))
    return _m[key]

def wipe(a, b, p, grain):
    """a gives way to b behind a soft moving edge with a faint green glow (grain: a sand edge)."""
    base = _base(a.size, grain); soft = 26 if grain else 60; at = p * (255 + 2 * soft) - soft
    out = Image.composite(b, a, base.point([int(max(0, min(1, (at - v) / soft + 0.5)) * 255) for v in range(256)]))
    s = 34 if grain else 26
    glow = base.point([int(max(0, 1 - abs(at - v) / s) ** 2 * (90 if grain else 60)) for v in range(256)])
    out.paste(ACCENT, (0, 0) + out.size, glow); return out

XF = {'sand': 1.0, 'sweep': 0.8, 'dip': 1.0, 'soft': 0.7}      # seconds
def transition_to(key, sacred=False):
    """Few and meaningful: sand for a new chapter, a light sweep to the practical part, a dip to dark before the end,
    a plain dissolve inside a chapter."""
    if key in ('end', 'cta'): return 'dip'
    if sacred or re.fullmatch(r'history\d+', key): return 'soft'
    return 'sweep' if key in ('visit', 'go', 'next') else 'sand'

def blend(kind, a, b, p):
    p = max(0.0, min(1.0, p))
    if kind == 'dip': return Image.blend(a, Image.new('RGB', a.size, NAVY), inout(p * 2)) if p < 0.5 else Image.blend(Image.new('RGB', b.size, NAVY), b, inout(p * 2 - 1))
    if kind in ('sand', 'sweep'): return wipe(a, b, inout(p), kind == 'sand')
    return Image.blend(a, b, inout(p))

# ---------- dates ----------
_UNIT = r'(?:m|km|kg|metres?|meters?|kilomet\w+|square|people|visitors|pilgrims|hectares|sq|palms?|tonnes?|years?|seats?|rooms?|SAR|riyals?|species|shops?|houses|men)\b'
_DATE = re.compile(r'(?P<cent>(?:\d{1,2}(?:st|nd|rd|th)\s?(?:[–-]|to|and)\s?)?\d{1,2}(?:st|nd|rd|th)[- ]century(?:\s(?:BCE|CE|BC|AD|AH))?)'
                   r'|(?<![\d,.])(?P<era>\d{1,4}(?:\s?[–-]\s?\d{1,4})?(?:\s?(?:BCE|CE|AH|H)|\s(?:BC|AD)))\b'
                   r'|(?<![\d,.\-–/])(?P<year>(?:1[0-9]{3}|20[0-2][0-9])(?:s|\s?–\s?\d{2,4}s?)?)(?![\d,]\d|\d|\w|\s?%|[\s-]' + _UNIT + ')')

def dates(s):
    """Dates in a sentence: [(label, position 0..1, sortable year)]. '750 CE (133 AH)' counts once."""
    out, last = [], -99
    if re.search(r'\b(?:differ|disputed|debated|uncertain|unclear|unverified|unconfirmed|not confirmed|conflicting)', s): return out   # no big date for what is not settled
    for m in _DATE.finditer(s):
        lab = re.sub(r'(?<=\d)(?=(?:BCE|CE|AH|H)$)', ' ', re.sub(r'\s+', ' ', m[0]).replace('-century', ' century'))
        n = int(re.search(r'\d+', re.sub(r'^.*(?:[–-]|to|and)\s?(?=\d)', '', lab) if m['cent'] else lab)[0])
        if re.search(r'\b(AH|H)$', lab):
            if m.start() - last < 16 or re.match(r'\s?\((?:c\.\s?)?\d{3,4}', s[m.end():]): continue
            n = n * 100 - 50 if m['cent'] else n; v = 622 + n * 0.97
        else: v = n * 100 - 50 if m['cent'] else n
        if re.search(r'BCE?$', lab): v = -v
        if v > 2030: continue
        out.append((lab, m.start() / max(1, len(s)), v)); last = m.end()
    return out

def draw_date(d, L, y, lab, k, out, passed, values, now):
    """The date in large green type and, when the story has several, a timeline in true order with a moving marker."""
    if k <= 0 or out >= 1: return
    a = k * (1 - out); fs = 118 if not L.vert else 124
    while fs > 44 and d.textlength(lab, font=F('InterDisplay-Black', fs)) > L.MAXW: fs -= 4
    text(d, (L.LX, y + int(26 * (1 - k))), lab, F('InterDisplay-Black', fs), ACCENT, a)
    y += int(fs * 1.28)
    vs = sorted(set(values))
    if len(vs) < 2:
        d.rounded_rectangle((L.LX, y, L.LX + 180 * k, y + 5), 2, fill=ACCENT + (int(255 * a),)); return
    w = min(L.MAXW, 560) - 12; X = lambda v: L.LX + 6 + w * vs.index(v) / (len(vs) - 1)
    d.line((L.LX + 6, y + 9, L.LX + 6 + w, y + 9), fill=WHITE + (int(90 * a),), width=2)
    for v in vs:
        r = 5; on = v in passed
        d.ellipse((X(v) - r, y + 9 - r, X(v) + r, y + 9 + r), fill=(ACCENT if on else MUTED) + (int((255 if on else 130) * a),))
    r = 6 + 5 * k; d.ellipse((X(now) - r, y + 9 - r, X(now) + r, y + 9 + r), fill=WHITE + (int(255 * a),), outline=ACCENT + (int(255 * a),), width=3)

# ---------- the map flight ----------
CITIES = [('Riyadh', 24.71, 46.68), ('Jeddah', 21.49, 39.19), ('Makkah', 21.42, 39.83), ('Madinah', 24.47, 39.61), ('Tabuk', 28.38, 36.57), ('Dammam', 26.43, 50.10),
          ('Abha', 18.22, 42.51), ('Hail', 27.52, 41.69), ('Buraydah', 26.33, 43.97), ('Najran', 17.49, 44.13), ('Jazan', 16.89, 42.55), ('Sakaka', 29.97, 40.21),
          ('Arar', 30.98, 41.04), ('AlUla', 26.61, 37.92), ('Yanbu', 24.09, 38.06), ('Al-Ahsa', 25.38, 49.59)]

def map_flight(L, t, fly, geo, bounds, spot, others, lines, approx=False):
    """From the whole country down to the place. t = seconds since the map appeared, fly = length of the flight.
    lines = (small label, big name, second line, small print)."""
    W, H = L.W, L.H; lon0, lon1, lat0, lat1 = bounds; la0, lo0 = spot
    e = inout(t / fly); land = ease((t - fly * 0.85) / 0.5)
    fit = 620 if L.vert else 600; k0 = fit / (lon1 - lon0)
    cx, cy = (W / 2, H * 0.33) if L.vert else (W * 0.70, H * 0.47)
    sx = cx + (lo0 - (lon0 + lon1) / 2) * k0; sy = cy - (la0 - (lat0 + lat1) / 2) * k0 * 1.095
    kx = k0 * (3.1 ** e) * (1 + 0.012 * max(0, t - fly)); ky = kx * 1.095
    x0, y0 = sx + (cx - sx) * e, sy + (cy - sy) * e
    XY = lambda la, lo: (x0 + (lo - lo0) * kx, y0 - (la - la0) * ky)
    img = canvas(W, H, NAVY); d = SD(img)
    for g in range(30, 62, 2): x, _ = XY(la0, g); d.line((x, 0, x, H), fill=WHITE + (9,), width=1)
    for g in range(10, 40, 2): _, y = XY(g, lo0); d.line((0, y, W, y), fill=WHITE + (9,), width=1)
    pts = [XY(la, lo) for lo, la in geo]
    d.polygon(pts, fill=(255, 255, 255, 16)); d.line(pts + [pts[0]], fill=ACCENT + (230,), width=3)
    for la, lo in others:
        x, y = XY(la, lo)
        if -5 < x < W + 5 and -5 < y < H + 5: d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=ACCENT + (60,))
    for nm, la, lo in CITIES:
        x, y = XY(la, lo); f = F('Inter-Medium', 15); w = d.textlength(nm, font=f)
        near = math.hypot(x - x0, y - y0)
        if not (20 < x < W - w - 24 and 30 < y < H - 40) or near < 46 or (not L.vert and x < L.LX + 500) or (L.vert and y > H * 0.52) or (y < 70 and x > W - 260): continue
        if e < 0.5 and nm not in ('Riyadh', 'Jeddah', 'Dammam', 'Tabuk', 'Abha'): continue
        d.ellipse((x - 3, y - 3, x + 3, y + 3), fill=WHITE + (170,)); text(d, (x + 8, y - 9), nm, f, WHITE, 0.62)
    if land > 0:
        for i in range(2):
            ph = ((t * 0.55 + i * 0.5) % 1); r = 12 + 46 * ph
            d.ellipse((x0 - r, y0 - r, x0 + r, y0 + r), outline=ACCENT + (int(200 * (1 - ph) * land),), width=2)
    r = 6 + 7 * land; dy = -14 * (1 - land) if t > fly * 0.85 else 0
    d.ellipse((x0 - r, y0 - r + dy, x0 + r, y0 + r + dy), fill=WHITE, outline=ACCENT, width=4)
    # the words: left on a wide picture, below the map on a tall one
    if L.vert: L.shade_bottom(img)
    else: img.paste(L.grad, (0, 0), L.gmask)
    d = SD(img); a = ease((t - 0.35) / 0.6); b = ease((t - 0.7) / 0.6)
    y = int(H * 0.60) if L.vert else 210
    text(d, (L.LX, y), lines[0], F('Inter-Bold', 20), ACCENT, a); y += 34
    fs = 62
    while fs > 34 and len(wrap(d, lines[1], F('InterDisplay-Black', fs), min(L.MAXW, 520 if not L.vert else 600))) > 2: fs -= 4
    for ln in wrap(d, lines[1], F('InterDisplay-Black', fs), min(L.MAXW, 520 if not L.vert else 600)): text(d, (L.LX, y), ln, F('InterDisplay-Black', fs), WHITE, a); y += int(fs * 1.2)
    if lines[2]: text(d, (L.LX, y + 6), lines[2], F('Inter-Medium', 26), WHITE, b); y += 40
    if lines[3]: text(d, (L.LX, y + 10), lines[3], F('Inter-Medium', 18), MUTED, b)
    return img

# ---------- dust ----------
_r = np.random.default_rng(12).uniform(0, 1, (34, 6))
def dust(img, W, H, t):
    """A few specks of dust drifting through the light."""
    d = SD(img)
    for x, y, v, s, ph, al in _r:
        X = ((x + t * (0.006 + 0.016 * v)) % 1.04 - 0.02) * W; Y = ((y - t * (0.003 + 0.008 * s)) % 1.04 - 0.02) * H + 6 * math.sin(t * 0.6 + ph * 6.3)
        r = 0.7 + 1.5 * s; k = 0.55 + 0.45 * math.sin(t * (0.5 + v) + ph * 6.3)
        d.ellipse((X - r, Y - r, X + r, Y + r), fill=(214, 240, 224, int((28 + 70 * al) * k)))
