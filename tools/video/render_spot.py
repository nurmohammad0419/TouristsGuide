"""GoSpotGuide — one-spot explainer video, built from the spot's page data (YouTube 16:9 and Shorts 9:16).

Usage (from the repo root):
  python3 tools/video/render_spot.py --spot hegra                       # both formats -> tools/video/out/spot-hegra/
  python3 tools/video/render_spot.py --spot hegra --format short --voice joe --speed 1.3
  python3 tools/video/render_spot.py --spot hegra --script-only         # write the narration (script.json) and stop
  python3 tools/video/render_spot.py --spot hegra --script my.json      # use an edited narration
  python3 tools/video/render_spot.py --spot hegra --still 5 20          # preview frames only

Every sentence comes from the spot's own fields in data/saudi-arabia/en.js. Photos: only owner photos,
public domain / CC0 and CC BY (no ShareAlike), credited on screen.
"""
import argparse, json, math, os, re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import (HERE, ROOT, PHOTOS, NAVY, NAVY2, GOLD, WHITE, MUTED, GREEN, AMBER, F, AR, ease, inout, text, wrap, chip, cover,
                    subtitle as draw_sub, synth, layout, mix_audio, encode, write_srt, write_youtube, site_spots, site_media,
                    safe_photos, credit_line, VOICES, K, px, P, canvas, SD)
from sound import VOICE_NOTE

ap = argparse.ArgumentParser()
ap.add_argument('--spot', required=True)
ap.add_argument('--format', default='both', choices=['wide', 'short', 'both'])
ap.add_argument('--voice', default=os.environ.get('VOICE') or 'george', choices=VOICES)
ap.add_argument('--speed', default=os.environ.get('SPEED') or '1.2')
ap.add_argument('--script')
ap.add_argument('--script-only', action='store_true')
ap.add_argument('--out')
ap.add_argument('--still', nargs='*', type=float)
ap.add_argument('--photos', help='comma list of photo numbers to use, e.g. 1,3 (from the safe-licence list)')
A = ap.parse_args()

data = site_spots()
BY_ID = {s['id']: s for s in data['spots']}
if A.spot not in BY_ID: raise SystemExit(f'unknown spot: {A.spot}')
S = BY_ID[A.spot]
REGIONS = {r['id']: r for r in data['regions']}
CATS = data.get('categories', {})
OUT = Path(A.out or HERE / 'out' / f'spot-{A.spot}'); OUT.mkdir(parents=True, exist_ok=True)
URL = f'https://gospotguide.com/saudi-arabia/{A.spot}/'

# ---------- narration from the page ----------
def sentences(s):
    s = re.sub(r'\s+', ' ', s or '').strip()
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"\'(])', s)
    return [p.strip() for p in parts if p.strip()]

def first_words(paras, max_words):
    out, n = [], 0
    for p in paras or []:
        for s in sentences(p):
            w = len(s.split())
            if out and n + w > max_words: return out
            out.append(s); n += w
            if n >= max_words: return out
    return out

def clause(s):
    s = (s or '').strip().rstrip('.')
    return s

def build_script():
    name = S['name']; region = REGIONS.get(S.get('region'), {}).get('name', '')
    city = S.get('city') or ''
    where = f'in {city}, {region}' if city and city not in region else (f'in {region}' if region else 'in Saudi Arabia')
    short = re.sub(r'\s*\([^)]*\)', '', name).strip() or name
    # opening: the page's tagline as the hook, then the name as a beat of its own; the place follows
    intro = ([clause(S['tagline']) + '.'] if S.get('tagline') else []) + [f'This is {short}.']
    # the long (wide) video tells the whole story from the page: overview, then the history paragraphs
    over = first_words(S.get('overview') or [], 70)
    hist = [x for x in first_words(S.get('history') or [], 170) if x not in over]
    story = [f'It lies {where}.'] + over + hist
    chunks = [story[i:i + 4] for i in range(0, len(story), 4)][:5]
    today = []
    if S.get('status') == 'check' and S.get('notice'):
        today += first_words([S['notice']], 40)
    hr = S.get('hours') or {}
    if hr.get('summary'): today.append(f"Opening hours: {clause(hr['summary'])}.")
    if hr.get('note') and S.get('status') != 'check': today += first_words([hr['note']], 25)
    visit = []
    tk = S.get('tickets') or {}
    if tk.get('price'): visit.append(f"Tickets: {clause(tk['price'])}.")
    bt, du = S.get('bestTime'), S.get('duration')
    if bt and du: visit.append(f'The best time to visit is {clause(bt)}. Plan about {clause(du)}.')
    elif bt: visit.append(f'The best time to visit is {clause(bt)}.')
    ga = (S.get('gettingThere') or {}).get('airport')
    if ga: visit.append(f'Nearest airport: {clause(ga)}.')
    end = ['This information comes from GoSpotGuide. Hours and prices can change, so check official sources before you go.',
           'Find directions, tickets and travel tips at GoSpotGuide dot com.']
    wide = [['intro', intro]] + [['history' if i == 0 else f'history{i + 1}', c] for i, c in enumerate(chunks)] + \
           [['today', today or ['Check the latest access information before you visit.']],
            ['visit', visit or ['Check the latest visiting information before you go.']], ['end', end]]
    # the Short (Reels / YouTube Shorts): the same opening, a few key facts, then a pointer to the full video
    facts = [f'It lies {where}.'] + over[:1] + ([hist[0]] if hist and len(' '.join(over[:1]).split()) < 25 else [])
    if bt: facts.append(f'The best time to visit is {clause(bt)}.')
    return wide + [['short', facts], ['cta', ['Watch the full story on our channel, GoSpotGuide.']]]

def split_script(sc):
    """One script list holds both videos: 'short' and 'cta' scenes are the Short's own, the rest is the wide video.
    The Short reuses the intro. Old scripts without a 'short' scene get one made from the page."""
    keys = [k for k, _ in sc]
    if 'short' not in keys:
        auto = dict((k, v) for k, v in build_script())
        sc = sc + [['short', auto['short']], ['cta', auto['cta']]]
    wide = [x for x in sc if x[0] not in ('short', 'cta')]
    intro = [x for x in sc if x[0] == 'intro'][:1]
    short = intro + [x for x in sc if x[0] == 'short'] + ([x for x in sc if x[0] == 'cta'] or [['cta', ['Watch the full story on our channel, GoSpotGuide.']]])
    return wide, short

def speakable(t):
    """What the voice says (subtitles keep the page wording)."""
    r = t.replace('\ufdfa', ', peace be upon him,').replace('—', ', ').replace('–', ' to ').replace('~', 'about ').replace('approx.', 'about').replace('Approx.', 'About')
    r = re.sub(r'\bSAR\s?([\d,]+)', r'\1 Saudi riyals', r)
    r = re.sub(r'([\d,]+)\s?SAR\b', r'\1 Saudi riyals', r)
    r = re.sub(r'(\d)\s?km\b', r'\1 kilometres', r); r = re.sub(r'(\d)\s?m\b', r'\1 metres', r)
    r = re.sub(r'\bc\.\s?(\d)', r'around \1', r)
    r = r.replace('&', 'and').replace(' / ', ' or ').replace('(', ', ').replace(')', ',')
    return re.sub(r'\s+,', ',', re.sub(r',\s*,', ',', r)).strip()

script = json.load(open(A.script, encoding='utf-8')) if A.script else build_script()
json.dump(script, open(OUT / 'script.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
if A.script_only:
    print(json.dumps(script, ensure_ascii=False, indent=1)); sys.exit()

VOICE = A.voice
def plan(sc, tag):
    tts = []
    for key, sents in sc:
        seg = synth(OUT, f'{tag}_{key}' if key in ('short', 'cta') else key, [speakable(s) for s in sents], VOICE, A.speed)
        for row, shown in zip(seg, sents): row[2] = shown
        tts.append([key, seg])
    return layout(tts, end_extra=1.5)
WIDE_SC, SHORT_SC = split_script(script)
PLANS = {}
if A.format in ('wide', 'both'): PLANS['wide'] = plan(WIDE_SC, 'w')
if A.format in ('short', 'both'): PLANS['short'] = plan(SHORT_SC, 's')
for k, v in PLANS.items(): print(k, 'total', round(v[3], 1))

# ---------- visuals ----------
media = site_media().get(A.spot, [])
PH = safe_photos(media)
if A.photos:
    pick = [int(x) - 1 for x in A.photos.split(',') if x.strip().isdigit()]
    PH = [PH[i] for i in pick if 0 <= i < len(PH)] or PH
PH = PH[:4]
SHORT = re.sub(r'\s*\([^)]*\)', '', S['name']).strip() or S['name']
geo = json.load(open(HERE / 'sau.geo.json'))['features'][0]['geometry']['coordinates'][0]
LON0, LON1, LAT0, LAT1 = 34.2, 56.0, 15.8, 32.6
logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
def logo_h(h):
    """logo at logical height h (the image is K times larger; use lw() for its logical width)"""
    return logo.resize((int(logo.width * px(h) / logo.height), px(h)), Image.LANCZOS)
def lw(im): return im.width / K

class Layout:
    def __init__(self, W, H):
        self.W, self.H = W, H; self.vert = H > W
        self.LX = 60 if self.vert else 80
        self.MAXW = W - 120 if self.vert else 640
        self.TOP = int(H * 0.40) if self.vert else 120   # where the text block starts
        self.photos_ok = bool(PH)
        if not PH and not self.vert: self.MAXW = 560
        self.photos = [cover(Image.open(PHOTOS.parent.parent / m['src']).convert('RGB'), px(W * 1.18), px(H * 1.18)) for m in PH]
        self.blur = [Image.blend(cover(Image.open(PHOTOS.parent.parent / m['src']).convert('RGB'), px(W), px(H)).filter(ImageFilter.GaussianBlur(px(16))),
                                 canvas(W, H, NAVY), 0.55) for m in PH]
        g = Image.new('L', (W, H), 0); gp = g.load()
        for y in range(H):
            for x in range(0, W, 4):
                if self.vert: a = max(0.0, min(1.0, (y - H * 0.18) / (H * 0.32))) ** 1.2 * 235
                else: a = max(0.0, 1 - x / (W * 0.62)) ** 1.3 * 225
                a = max(a, max(0.0, (y - H * 0.78) / (H * 0.22)) * 190)
                for k in range(4):
                    if x + k < W: gp[x + k, y] = int(a)
        self.grad = Image.composite(Image.new('RGB', (W, H), NAVY), Image.new('RGB', (W, H), (0, 0, 0)), g)
        self.grad = self.grad.resize((px(W), px(H)), Image.BILINEAR); g = g.resize((px(W), px(H)), Image.BILINEAR)
        self.gmask = g
        self.logo_s = logo_h(28); self.logo_b = logo_h(64 if self.vert else 70)
        # mini map
        mw = 200 if self.vert else 220
        kx = mw / (LON1 - LON0); ky = kx * 1.095
        mh = int((LAT1 - LAT0) * ky) + 12
        self.mini = (mw + 12, mh, kx, ky)

    def map_bg(self):
        """Background for spots without a usable photo: a large map with the spot's pin."""
        W, H = self.W, self.H; Z = 1.12
        bw, bh = int(W * Z), int(H * Z)
        img = canvas(bw, bh, NAVY); d = SD(img)
        if self.vert: x0, y0, mw = (bw - 600) / 2, 150 * Z, 600
        else: x0, y0, mw = (W * (Z - 1) / 2) + 690, (H * (Z - 1) / 2) + 110, 540
        kx = mw / (LON1 - LON0); ky = kx * 1.095
        pts = [(x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky) for lo, la in geo]
        d.polygon(pts, fill=(255, 255, 255, 12))
        others = [x['coords'] for x in data['spots'] if x['id'] != A.spot]
        for la, lo in others:
            x, y = x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=GOLD + (70,))
        d.line(pts + [pts[0]], fill=GOLD + (255,), width=3)
        la, lo = S['coords']; px, py = x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky
        for r, al in ((46, 30), (30, 60), (18, 110)): d.ellipse((px - r, py - r, px + r, py + r), fill=GOLD + (al,))
        d.ellipse((px - 9, py - 9, px + 9, py + 9), fill=WHITE, outline=GOLD, width=3)
        return img

    def kb(self, idx, p):
        """Ken Burns on photo idx (or the map background if the spot has no usable photo)."""
        W, H = self.W, self.H
        if not self.photos:
            if not hasattr(self, '_map'): self._map = self.map_bg()
            im = self._map; z = 1.0 + 0.06 * p
            cw, ch = px(W) / z, px(H) / z; cx, cy = im.width / 2, im.height / 2
            return im.resize((px(W), px(H)), Image.BICUBIC, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
        im = self.photos[idx % len(self.photos)]
        z = 1.02 + 0.12 * p
        cw, ch = im.width / 1.18 / z * 1.0, im.height / 1.18 / z
        dx = (0.04 if idx % 2 else -0.04) * im.width * (p - .5)
        cx, cy = im.width / 2 + dx, im.height / 2
        return im.resize((px(W), px(H)), Image.BICUBIC, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))

    def shade(self, img):
        img.paste(self.grad, (0, 0), self.gmask)

    def minimap(self, img, a, t):
        if a <= 0 or not self.photos: return
        mw, mh, kx, ky = self.mini
        layer = canvas(mw, mh, (0, 0, 0, 0), 'RGBA'); d = SD(layer)
        d.rounded_rectangle((0, 0, mw - 1, mh - 1), 14, fill=NAVY + (int(225 * a),))
        pts = [(6 + (lo - LON0) * kx, 6 + (LAT1 - la) * ky) for lo, la in geo]
        d.polygon(pts, fill=(255, 255, 255, int(20 * a)), outline=GOLD + (int(230 * a),))
        la, lo = S['coords']; px, py = 6 + (lo - LON0) * kx, 6 + (LAT1 - la) * ky
        ph = (t * 0.8) % 1; r = 6 + 10 * ph
        d.ellipse((px - r, py - r, px + r, py + r), outline=GOLD + (int(255 * a * (1 - ph)),), width=2)
        d.ellipse((px - 6, py - 6, px + 6, py + 6), fill=WHITE + (int(255 * a),), outline=GOLD + (int(255 * a),), width=2)
        if self.vert: xy = (self.W - mw - 30, 90)
        else: xy = (self.W - mw - 36, self.H - mh - 130)
        img.paste(layer, P(xy), layer)

    def credit(self, d, idx, a=0.8):
        if not PH: return
        s = credit_line(PH[idx % len(PH)])
        if self.vert: text(d, (self.W - 24, self.H - 18), s, F('Inter-Regular', 13), WHITE, a, 'rd')
        else: text(d, (self.W - 36, 70), s, F('Inter-Regular', 14), WHITE, a, 'ra')

    def corner_logo(self, img, a=0.9):
        l = self.logo_s.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * a)))
        img.paste(l, P((self.W - lw(l) - (30 if self.vert else 36), 30 if not self.vert else 36)), l)

def label(d, L, y, s, a):
    text(d, (L.LX, y), s, F('Inter-Bold', 18 if not L.vert else 20), GOLD, a)

def block(d, L, y, s, font, fill, a, maxw=None, lh=None):
    lh = lh or int(font.size * 1.28)
    for ln in wrap(d, s, font, maxw or L.MAXW):
        text(d, (L.LX, y), ln, font, fill, a); y += lh
    return y

def sc_intro(L, t, dur, m):
    img = L.kb(0, t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.3) / 0.8)
    reg = REGIONS.get(S.get('region'), {}).get('name', '')
    chip(d, L.LX, L.TOP + 20 * (1 - a), (S.get('city') or reg).upper()[:40] + ('  ·  ' + reg.upper() if S.get('city') and reg and S.get('city') not in reg else ''),
         F('Inter-Bold', 16 if not L.vert else 18), a)
    # the name lands with the "This is ..." line (last intro sentence); the tagline (spoken first) shows before it
    tn = (m[-1] - 0.15) if len(m) > 1 else 0.6
    b = ease((t - tn) / 0.7)
    fs = 80 if not L.vert else 76
    while fs > 40 and len(wrap(d, S['name'], F('InterDisplay-Black', fs), L.MAXW)) > 2: fs -= 6
    y = block(d, L, L.TOP + 60 + int(24 * (1 - b)), S['name'], F('InterDisplay-Black', fs), WHITE, b)
    c = ease((t - tn - 0.5) / 0.8)
    if S.get('nativeName'): text(d, (L.LX, y + 6), S['nativeName'], AR(32), GOLD, c); y += 56
    # before the name: the tagline as a big hook line where the name will be, then it gives way to the name
    hk = ease((t - 0.3) / 0.6) * (1 - ease((t - tn + 0.35) / 0.35)) if len(m) > 1 else 0
    if hk > 0 and S.get('tagline'):
        block(d, L, L.TOP + 60 - int(10 * (1 - hk)), S['tagline'], F('InterDisplay-Bold', 48 if not L.vert else 50), WHITE, hk, lh=60 if not L.vert else 62)
    y = block(d, L, y + 10, S.get('tagline', ''), F('Inter-Medium', 26 if not L.vert else 28), WHITE, ease((t - tn - 0.4) / 0.8) if len(m) > 1 else ease((t - 1.6) / 0.8))
    x = L.LX
    for cid in (S.get('categories') or [])[:3]:
        lab = CATS.get(cid, {}).get('label', cid)
        k = ease((t - tn - 1.0) / 0.6)
        x += chip(d, x, y + 18, lab, F('Inter-SemiBold', 16), k, bg=(255, 255, 255), fg=NAVY) + 10
    L.minimap(img, ease((t - tn - 0.6) / 0.8), t); L.credit(d, 0); L.corner_logo(img)
    return img

def cards(d, L, y, items, t, start, step=0.5):
    for i, it in enumerate(items):
        k = ease((t - start - i * step) / 0.6)
        if k <= 0: continue
        f = F('Inter-SemiBold', 22 if not L.vert else 24)
        lines = wrap(d, it, f, L.MAXW - 48)
        h = 20 + len(lines) * 30
        x = L.LX + 30 * (1 - k)
        d.rounded_rectangle((x, y, x + L.MAXW, y + h), 14, fill=NAVY + (int(200 * k),))
        d.rectangle((x, y + 12, x + 5, y + h - 12), fill=GOLD + (int(255 * k),))
        for j, ln in enumerate(lines): text(d, (x + 24, y + 10 + j * 30), ln, f, WHITE, k)
        y += h + 12
    return y

def sc_history(L, t, dur, m, part=0, lab=None):
    img = L.kb(1 + part, t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    label(d, L, L.TOP, lab or ('HISTORY' if S.get('history') else 'ABOUT'), a)
    y = block(d, L, L.TOP + 32, SHORT, F('InterDisplay-Black', 52 if not L.vert else 56), WHITE, a)
    allh = S.get('highlights') or []
    hl = allh[(part * 4) % max(len(allh), 1):][:4] if allh else []
    cards(d, L, y + 18, hl, t, 1.2, step=max(0.6, (dur - 3) / max(len(hl), 1) * 0.5))
    L.credit(d, 1 + part); L.corner_logo(img)
    return img

def sc_short(L, t, dur, m): return sc_history(L, t, dur, m, 0, 'IN SHORT')

def sc_cta(L, t, dur, m):
    img = canvas(L.W, L.H, NAVY); d = SD(img)
    k = ease((t - 0.1) / 0.7)
    l = L.logo_b.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * k)))
    cy = L.H // 2
    img.paste(l, P((L.W / 2 - lw(l) / 2, cy - 210 + 20 * (1 - k))), l); d = SD(img)
    b = ease((t - 0.5) / 0.6)
    text(d, (L.W / 2, cy - 40), 'Watch the full story', F('InterDisplay-Bold', 54 if L.vert else 50), WHITE, b, 'mm')
    text(d, (L.W / 2, cy + 22), 'on our channel', F('InterDisplay-Bold', 54 if L.vert else 50), GOLD, b, 'mm')
    c = ease((t - 1.1) / 0.6); f = F('Inter-Bold', 26); s_ = 'GoSpotGuide  ·  YouTube  ·  Facebook'
    w = d.textlength(s_, font=f) + 60
    d.rounded_rectangle((L.W / 2 - w / 2, cy + 90, L.W / 2 + w / 2, cy + 148), 29, fill=GOLD + (int(255 * c),))
    text(d, (L.W / 2, cy + 119), s_, f, NAVY, c, 'mm')
    text(d, (L.W / 2, cy + 200), 'gospotguide.com', F('Inter-Medium', 26), MUTED, ease((t - 1.6) / 0.6), 'mm')
    return img

def sc_today(L, t, dur, m):
    img = L.kb(2, t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    label(d, L, L.TOP, 'TODAY', a)
    y = block(d, L, L.TOP + 32, 'The site today', F('InterDisplay-Black', 52 if not L.vert else 56), WHITE, a)
    items = []
    if S.get('status') == 'check': items.append('Access not confirmed: check before you go')
    hrs = S.get('hours') or {}
    if hrs.get('summary'): items.append('Hours: ' + hrs['summary'])
    if hrs.get('note'): items.append(hrs['note'])
    if S.get('approx'): items.append('Map location is approximate')
    cards(d, L, y + 18, items[:3], t, 0.8, step=1.2)
    L.minimap(img, ease((t - 0.6) / 0.8), t); L.credit(d, 2); L.corner_logo(img)
    return img

def sc_visit(L, t, dur, m):
    img = L.blur[0].copy() if L.blur else canvas(L.W, L.H, NAVY); d = SD(img)
    a = ease((t - 0.1) / 0.6)
    top = int(L.H * 0.16) if L.vert else 100
    text(d, (L.LX, top), 'PLAN YOUR VISIT', F('Inter-Bold', 20), GOLD, a)
    text(d, (L.LX, top + 30), 'Visiting tips', F('InterDisplay-Black', 56 if L.vert else 60), WHITE, a)
    tk = S.get('tickets') or {}; gt = S.get('gettingThere') or {}
    rows = [('TICKETS', tk.get('price')), ('BEST TIME', S.get('bestTime')), ('DURATION', S.get('duration')), ('NEAREST AIRPORT', gt.get('airport')), ('DRESS', S.get('dress'))]
    rows = [(k, v) for k, v in rows if v][:4 if not L.vert else 5]
    y = top + 120; n = len(rows) or 1
    for i, (lab, val) in enumerate(rows):
        k = ease((t - 0.6 - i * max(0.8, (dur - 2) / n * 0.6)) / 0.6)
        f = F('Inter-SemiBold', 24 if not L.vert else 26)
        lines = wrap(d, val, f, L.MAXW - 50)[:2]
        h = 44 + 32 * len(lines)
        if k > 0:
            xo = 40 * (1 - k)
            d.rounded_rectangle((L.LX + xo, y, L.LX + L.MAXW + xo, y + h), 16, fill=NAVY + (int(205 * k),))
            d.rectangle((L.LX + xo, y + 14, L.LX + 6 + xo, y + h - 14), fill=GOLD + (int(255 * k),))
            text(d, (L.LX + 28 + xo, y + 12), lab, F('Inter-Bold', 15), GOLD, k)
            for j, ln in enumerate(lines): text(d, (L.LX + 28 + xo, y + 36 + j * 32), ln, f, WHITE, k)
        y += h + 14
    L.corner_logo(img)
    return img

def sc_end(L, t, dur, m):
    img = canvas(L.W, L.H, NAVY); d = SD(img)
    k = ease((t - 0.2) / 0.8)
    top = int(L.H * 0.12) if L.vert else 70
    l = L.logo_b.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * k))); img.paste(l, P((L.LX, top + 20 * (1 - k))), l)
    text(d, (L.LX, top + 100), 'gospotguide.com', F('InterDisplay-Bold', 54), GOLD, k)
    y = block(d, L, top + 172, f'/saudi-arabia/{A.spot}/', F('Inter-Medium', 24), MUTED, k)
    a = ease((t - 0.8) / 0.6)
    y += 30
    text(d, (L.LX, y), 'SOURCES', F('Inter-Bold', 20), GOLD, a); y += 36
    src = ['GoSpotGuide: ' + S['name'] + ' page']
    if S.get('wiki'): src.append('Wikipedia')
    for ln in ((S.get('tickets') or {}).get('links') or [])[:2]: src.append(ln.get('label', ''))
    src += sorted({credit_line(p) for p in PH})
    src.append('Map: Natural Earth (public domain)')
    src.append('Voice: ' + VOICE_NOTE + '  ·  Music & sound: original, made by GoSpotGuide')
    for i, s_ in enumerate(src[:9]):
        kk = ease((t - 1.0 - i * 0.25) / 0.5)
        y = block(d, L, y, s_, F('Inter-Regular', 20), WHITE if i == 0 else MUTED, kk, lh=28) + 8
    return img

FN = {'intro': sc_intro, 'history': sc_history, 'today': sc_today, 'visit': sc_visit, 'end': sc_end, 'short': sc_short, 'cta': sc_cta}
for _i in range(2, 7): FN[f'history{_i}'] = (lambda i: lambda L, t, dur, m: sc_history(L, t, dur, m, i - 1))(_i)

def make_frame(L, P):
    scenes, subs, _a, TOTAL = P
    def scene_at(t):
        for i, sc in enumerate(scenes):
            if sc[1] <= t < sc[2]: return i
        return len(scenes) - 1
    def fr(t, subs_on=True):
        i = scene_at(t); k, s, e, m = scenes[i]
        img = FN.get(k, sc_today)(L, min(t - s, e - s), e - s, m); XF = 0.5
        if i + 1 < len(scenes) and t > e - XF:
            nk, ns, ne, nm = scenes[i + 1]
            img = Image.blend(img, FN.get(nk, sc_today)(L, 0, ne - ns, nm), inout((t - (e - XF)) / XF))
        if t < 0.5: img = Image.blend(Image.new('RGB', img.size), img, t / 0.5)
        if t > TOTAL - 1.0: img = Image.blend(img, Image.new('RGB', img.size), min(1, (t - (TOTAL - 1.0)) / 1.0))
        if subs_on and k not in ('intro', 'cta'):   # these scenes already show their words on screen
            if L.vert: draw_sub(img, t, subs, font_size=27, maxw=620, bottom=70)
            else: draw_sub(img, t, subs)
        return img
    return fr

FORMATS = [('wide', (1280, 720)), ('short', (720, 1280))]
FORMATS = [f for f in FORMATS if A.format in (f[0], 'both')]
if A.still:
    for name, size in FORMATS:
        fr = make_frame(Layout(*size), PLANS[name])
        for ts in A.still: fr(ts).save(OUT / f'still_{ts:05.1f}_{name}.jpg', quality=80)
    sys.exit()

# Islamic places (mosques, religious sites): no musical instruments, only a soft ambient bed
sacred = 'religious' in (S.get('categories') or []) or bool(re.search(r'mosque|masjid|jami', S['id'] + ' ' + S['name'], re.I))
wavs = {}
for name, (sc_, subs_, audio_, total_) in PLANS.items():
    im = sc_[0][3]
    wavs[name] = mix_audio(OUT, audio_, total_, sc_, booms=[sc_[0][1] + im[-1]] if len(im) > 1 else [], sacred=sacred, name=f'mix-{name}.wav')
    write_srt(subs_, OUT / ('subtitles.srt' if name == 'wide' else 'subtitles-short.srt'))
scenes = (PLANS.get('wide') or PLANS['short'])[0]
LAB = {'intro': 'Intro', 'history': 'History', 'today': 'The site today', 'visit': 'Plan your visit', 'end': 'Sources'}
reg = REGIONS.get(S.get('region'), {}).get('name', '')
write_youtube(OUT, f"{S['name']}, Saudi Arabia: History and Visiting Guide", f"{SHORT}: Saudi Arabia in a minute #Shorts",
              f"{S.get('tagline', '')} History, what the site is like today, opening hours, tickets and the best time to visit.",
              [(sc[1], LAB[sc[0]]) for sc in scenes if sc[0] in LAB],
              ['GoSpotGuide (' + URL + ')'] + (['Wikipedia'] if S.get('wiki') else []) + [l.get('label', '') for l in ((S.get('tickets') or {}).get('links') or [])[:2]]
              + sorted({credit_line(p) for p in PH}),
              [S['name'], (S.get('city') or '') + ' Saudi Arabia', reg, 'Saudi Arabia travel', 'Saudi Arabia tourism', 'Visit Saudi', 'GoSpotGuide']
              + [CATS.get(c, {}).get('label', c) for c in S.get('categories') or []],
              URL)
for name, size in FORMATS:
    PL = PLANS[name]; L = Layout(*size); fr = make_frame(L, PL)
    fr(PL[0][0][2] - 0.8, subs_on=False).save(OUT / ('thumbnail.jpg' if name == 'wide' else 'thumbnail-short.jpg'), quality=88)
    encode(fr, size, PL[3], wavs[name], OUT / f'{A.spot}-{name}.mp4', name)
