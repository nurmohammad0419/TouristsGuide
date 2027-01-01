"""The look of the spot videos (approved by the owner 31 Dec 2026): clean moving pictures with depth, the name standing behind
the place, a dark relief map, and captions without a box in which each word arrives as it is said. Frames are RGB numpy arrays."""
import json, math, os, re, subprocess, tempfile
from functools import lru_cache
from multiprocessing import get_context
from pathlib import Path
import cv2, numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
import look, progress
cv2.setNumThreads(1)

HERE = Path(__file__).resolve().parent
FPS = 30
WHITE = (255, 255, 255); SOFT = (232, 222, 205); DARK = (14, 18, 24)
PANEL = 1308          # tall video: a landscape picture fills the top 1308 of 1920, the words go below it
def E(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def O(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def lin(t, a, b): return min(max((t - a) / max(b - a, 1e-6), 0), 1)

# ---------- words ----------
OTHER = re.compile('[\u0590-\u1fff]')
def tidy(s): return s.replace('\ufdfa', '(PBUH)').replace('ʿ', '‘').replace('ʾ', '’').replace('≈', '~')
@lru_cache(None)
def font(name, size):
    if name == 'arabic':
        for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'):
            if os.path.exists(p): return ImageFont.truetype(p, int(size * .92))
        name = 'Figtree-Bold'
    return ImageFont.truetype(str(HERE / 'fonts' / f"{ {'title': 'Title-Regular', 'text': 'Figtree-Medium', 'semi': 'Figtree-SemiBold', 'bold': 'Figtree-Bold'}[name]}.ttf"), size)
def face(s, name): return 'arabic' if OTHER.search(s) else name
def width(s, name, size, track=0): s = tidy(s); return font(face(s, name), size).getlength(s) + track * len(s)
def lines(s, name, size, maxw):
    out, cur = [], ''
    for w in s.split():
        if cur and width(cur + ' ' + w, name, size) > maxw: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    return out + [cur]

@lru_cache(3000)
def label(s, name, size, track=0, shadow=.9, col=WHITE):
    """Letters and their soft shadow, ready to be laid on a picture."""
    s = tidy(s); f = font(face(s, name), size); w = width(s, name, size, track); pad = max(24, int(size * .75))
    im = Image.new('L', (int(w) + 2 * pad, int(size * 1.5) + 2 * pad)); d = ImageDraw.Draw(im)
    if track and not OTHER.search(s):
        x = pad
        for c in s: d.text((x, pad), c, font=f, fill=255); x += f.getlength(c) + track
    else: d.text((pad, pad), s, font=f, fill=255)
    a = np.asarray(im).astype(np.float32) / 255
    sh = np.clip(cv2.GaussianBlur(a, (0, 0), size * .05) * .75 + cv2.GaussianBlur(a, (0, 0), size * .25) * .9, 0, 1) * shadow if shadow else None
    return a, sh, np.float32(col), pad, w

def put(img, L, x, y, a=1.0, anchor='l'):
    if a <= 0.004: return
    m, sh, col, pad, w = L; h_, w_ = m.shape
    x = int(round(x - pad - (w / 2 if anchor == 'c' else w if anchor == 'r' else 0))); y = int(round(y - pad))
    x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w_, img.shape[1]), min(y + h_, img.shape[0])
    if x1 <= x0 or y1 <= y0: return
    r = img[y0:y1, x0:x1].astype(np.float32); cut = (slice(y0 - y, y1 - y), slice(x0 - x, x1 - x), None); mm = m[cut] * a
    if sh is not None: r *= 1 - sh[cut] * a * .8
    img[y0:y1, x0:x1] = (r * (1 - mm) + col * mm + .5).astype(np.uint8)

def write(img, s, x, y, name='text', size=36, a=1.0, col=WHITE, anchor='l', shadow=.9, track=0): put(img, label(s, name, size, track, shadow, tuple(col)), x, y, a, anchor)
def dim(img, k): return img if k >= .999 else cv2.convertScaleAbs(img, alpha=max(0, k))

# ---------- when each word is said ----------
def word_times(wav, said, shown):
    """[(start, end, word)] in seconds from the start of the sentence: the pauses in the voice are matched to the commas and stops."""
    a, sr = sf.read(str(wav)); T = len(a) / sr; cut = lambda s: [p for p in re.split(r'(?<=[,.:;!?])\s+|\s+(?=[—–])', s.strip()) if p]
    parts, sp = cut(tidy(shown)), cut(said)
    ln = [len(p) for p in (sp if len(sp) == len(parts) else parts)]; h = int(.01 * sr)
    e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, max(1, len(a) - h), h)]); q = np.r_[False, e < e.max() * .035, False]
    d = np.flatnonzero(np.diff(q.astype(int))); runs = [(x * .01, y * .01) for x, y in zip(d[::2], d[1::2]) if x > 5 and y < len(e) - 5]
    b = [0.0]; acc = 0
    for l in ln[:-1]:
        acc += l; w = acc / max(1, sum(ln)) * T; c = [r for r in runs if abs(r[0] - w) < .9 and r[0] > b[-1] + .2]
        if c: b += max(c, key=lambda r: r[1] - r[0] - abs((r[0] + r[1]) / 2 - w) * .08)
        else: w = min(T - .05, max(w, b[-1] + .2)); b += [w, w]
    b.append(T); out = []
    for n, p in enumerate(parts):
        s, f = b[2 * n], b[2 * n + 1]; ws = p.split(); k = [len(x) + 1.5 for x in ws]; c = 0
        for x, l in zip(ws, k): out.append((s + (f - s) * c / sum(k), s + (f - s) * (c + l) / sum(k), x)); c += l
    return out

def chunks(ws, most):
    """The words of a sentence in groups short enough to read at a glance, broken at commas where possible."""
    out, cur = [], []; n = lambda L: len(' '.join(x[2] for x in L))
    left = ws
    while left:
        if n(left) <= most: out.append(left); break
        k = 1
        while k < len(left) and n(left[:k + 1]) <= most: k += 1
        best = next((j for j in range(k, 0, -1) if left[j - 1][2][-1] in ',.:;' and n(left[:j]) >= most * .45), None)
        if not best:                                      # no comma: even halves rather than one word left over
            best = k; rest = n(left)
            if rest <= most * 2:
                while best > 1 and n(left[:best]) > rest / 2 + 4: best -= 1
        out.append(left[:best]); left = left[best:]
    return out

class Captions:
    def __init__(self, timed, tall):
        """timed: [(start of the sentence, [(s, e, word)])]"""
        self.tall = tall; self.size = 54 if tall else 50; self.c = []
        for t0, ws in timed: self.c += [[(t0 + s, t0 + e, w) for s, e, w in g] for g in chunks(ws, 46 if tall else 54)]
    def draw(self, img, t):
        H, W = img.shape[:2]
        for i, c in enumerate(self.c):
            nx = self.c[i + 1][0][0] if i + 1 < len(self.c) else 1e9; s, e = c[0][0] - .06, min(c[-1][1] + .5, nx - .07)
            if not s <= t < e: continue
            rows, cur = [], []; mx = 940 if self.tall else 1640; wd = lambda w: width(w[2], 'semi', self.size); sp = font('semi', self.size).getlength(' ')
            tot = sum(map(wd, c)) + sp * (len(c) - 1); goal = tot if tot <= mx else tot / math.ceil(tot / mx) + 60
            x = 0
            for w in c:
                if cur and x + wd(w) > min(mx, goal): rows.append(cur); cur = []; x = 0
                cur.append(w); x += wd(w) + sp
            rows.append(cur); lr = lambda r: sum(map(wd, r)) + sp * (len(r) - 1)
            if len(rows) == 2:      # two lines of about the same length, never one lonely word
                k = min(range(1, len(c)), key=lambda k: max(lr(c[:k]), lr(c[k:]))); rows = [c[:k], c[k:]]
            lh = int(self.size * 1.3); y = (1478 - lh * len(rows) // 2) if self.tall else H - 74 - lh * len(rows); out = lin(t, e - .12, e)
            for r in rows:
                x = W / 2 - (sum(map(wd, r)) + sp * (len(r) - 1)) / 2
                for w in r:
                    p = O((t - w[0] + .06) / .22); write(img, w[2], x, y + 10 * (1 - p), 'semi', self.size, p * (1 - out), shadow=1.0); x += wd(w) + sp
                y += lh

# ---------- the camera ----------
def warp(im, cx, cy, z, lean, W, H):
    """centre (0..1), zoom (1 = the picture just fills the frame), lean = how much the ground near us runs ahead"""
    h, w = im.shape[:2]; s = max(W / w, H / h) * z; vw, vh = W / s, H / s
    x = min(max(cx * w, vw / 2), w - vw / 2); y = min(max(cy * h, vh / 2), h - vh / 2)
    l, r, t, b = x - vw / 2, x + vw / 2, y - vh / 2, y + vh / 2; k = lean * vw / 2
    M = cv2.getPerspectiveTransform(np.float32([[l, t], [r, t], [r - k, b], [l + k, b]]), np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
    return cv2.warpPerspective(im, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
def over(b, f):
    a = cv2.merge([255 - f[..., 3]] * 3); return cv2.add(cv2.multiply(b, a, scale=1 / 255), f[..., :3])

class Shot:
    """One photo, graded, with its sky taken apart when that can be done cleanly."""
    def __init__(self, im, need=(2300, 1300)):
        im = im.convert('RGB'); k = max(need[0] / im.width, need[1] / im.height); big = k
        if im.width / im.height < .9: k = max(1400 / im.width, 1900 / im.height)
        im = np.asarray(im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS))
        if k > 1.05: q = min(1.0, (k - 1) / .35) * .55; im = cv2.addWeighted(im, 1 + q, cv2.GaussianBlur(im, (0, 0), .6 * k + .3), -q, 0)     # enlarged: bring the edges back
        self.im = look.grade(im); self.h, self.w = self.im.shape[:2]; self.why = []
        try: r = look.split(self.im, self.why)
        except cv2.error as x: r = None; self.why.append(str(x)[:60])
        self.fg, self.sky = r or (None, None); self.deep = r is not None
        self.room = float((self.fg[..., 3] < 20)[:self.h // 2].mean()) if r else 0          # open sky for a title
    def view(self, W, H, p, c0, c1, lean=0.0, behind=None):
        x, y, z = [a + (b - a) * p for a, b in zip(c0, c1)]
        if not self.deep:
            f = warp(self.im, x, y, z, 0, W, H); return behind(f) if behind else f
        mx, my, _ = [(a + b) / 2 for a, b in zip(c0, c1)]; s = warp(self.sky, mx + (x - mx) * .35, my + (y - my) * .35, 1.04 + (z - 1) * .45, 0, W, H)
        if behind: s = behind(s)
        return over(s, warp(self.fg, x, y, z, lean * p, W, H))
    def cover(self, W, H, p, c0, c1, lean): return warp(self.fg, *[a + (b - a) * p for a, b in zip(c0, c1)], lean * p, W, H)[..., 3]

MOVES = [((.50, .52, 1.03), (.50, .50, 1.15), .09), ((.42, .50, 1.12), (.58, .50, 1.12), .03), ((.50, .50, 1.17), (.50, .52, 1.04), -.04), ((.60, .52, 1.10), (.44, .48, 1.15), .05)]
def move(shot, i, again, sec, W, H):
    """Which way the camera goes for the i-th picture; the second time round a photo comes back closer. Calm speed in any case."""
    a, b, lean = MOVES[i % 4]
    if again: z = .24 + .06 * (again % 2); a, b = [(x + (.10, -.10)[again % 2] * (.5), y + .02, q + z) for x, y, q in (a, b)]
    if shot.w / shot.h < .92 * W / H and W > H: a, b = ((.5, .72, 1.02), (.5, .36, 1.04)) if i % 2 else ((.5, .34, 1.02), (.5, .68, 1.04)); lean = 0     # an upright photo is shown by moving along it
    k = min(1, sec / 5.5 + .15); m = [(x + y) / 2 for x, y in zip(a, b)]
    return tuple(c + (x - c) * k for x, c in zip(a, m)), tuple(c + (x - c) * k for x, c in zip(b, m)), lean * k

@lru_cache(None)
def shade(W, H, low=.30):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32); v = 1 - .20 * np.clip(((x / W - .5) ** 2 * 1.5 + (y / H - .5) ** 2 * 1.9) - .12, 0, 1) / .75
    v *= 1 - low * np.clip((y / H - .78) / .22, 0, 1); return cv2.merge([(v * 255).astype(np.uint8)] * 3)
def vignette(im, low=.30): return cv2.multiply(im, shade(im.shape[1], im.shape[0], low), scale=1 / 255)

# ---------- uploaded clips ----------
def clip_frames(m, sizes, hdr, td):
    """A clip -> steadied, graded frames on disk (its own sound is not used). sizes = (w, h)."""
    w, h = sizes; src = str(m['path']); cut = ['-ss', f"{m['from']:.3f}", '-t', f"{m['clip']:.3f}", '-i', src]
    tone = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,' if hdr else ''
    fit = f'{tone}fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h}'
    run = lambda *a: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], capture_output=True, text=True)
    r = run(*cut, '-an', '-vf', fit, '-frames:v', '1', td + '/one.png')
    if not os.path.exists(td + '/one.png'): raise SystemExit(f"cannot read uploaded video {m['path'].name}: {r.stderr[-300:]}")
    look.cube(np.asarray(Image.open(td + '/one.png').convert('RGB')), td + '/g.cube'); steady = ''
    if run(*cut, '-an', '-vf', f'{fit},vidstabdetect=shakiness=8:accuracy=15:result={td}/t.trf', '-f', 'null', '-').returncode == 0 and os.path.exists(td + '/t.trf'):
        steady = f',vidstabtransform=input={td}/t.trf:smoothing=45:optzoom=1'
    out = f',lut3d={td}/g.cube,scale=out_color_matrix=bt601:out_range=pc,format=yuvj420p'
    for st in dict.fromkeys((steady, '')):
        r = run(*cut, '-an', '-vf', fit + st + out, '-q:v', '2', td + '/%05d.jpg'); fr = sorted(Path(td).glob('*.jpg'))
        if r.returncode == 0 and fr: return fr
    raise SystemExit(f"cannot read uploaded video {m['path'].name}: {r.stderr[-300:]}")

# ---------- the map (Natural Earth, public domain) ----------
@lru_cache(None)
def _map():
    j = json.load(open(HERE / 'map.json')); return {k: [np.array(r) for r in j[k]] for k in ('land', 'water')} | {k: {c: [np.array(r) for r in v] for c, v in j[k].items()} for k in ('border', 'river')}

def themap(W, H, country, C, spot, u, fly, accent, name, place, note, others, at=(.5, .46), hold=False):
    """u = seconds since the map came up; the camera goes down from the whole country to the place in `fly` seconds."""
    lon0, lon1, lat0, lat1 = C['bounds']; asp = C['aspect']; la0, lo0 = spot; M = _map(); acc = np.float32(accent)
    full = max((lon1 - lon0) * 1.12, (lat1 - lat0) * asp * W / H * 1.30) * (1.0 if W > H else 1.02); near = full / (4.2 if country != 'uae' else 3.2)
    p = 1.0 if hold else E(lin(u, .25, fly)); w = math.exp(math.log(full) + (math.log(near) - math.log(full)) * p) * (1 - .006 * u if not hold else 1 + .10 * math.sin(u * .09))
    q = (full / w - 1) / (full / near - 1) if full != near else 1; q = min(1, max(0, q)) ** .55
    lo, la = (lon0 + lon1) / 2 + (lo0 - (lon0 + lon1) / 2) * q, (lat0 + lat1) / 2 + (la0 - (lat0 + lat1) / 2) * q
    ax, ay = .5 + (at[0] - .5) * q, .5 + (at[1] - .5) * q; s = W / w
    pr = lambda P: np.stack([W * ax + (np.atleast_2d(P)[:, 0] - lo) * s, H * ay - (np.atleast_2d(P)[:, 1] - la) * s * asp], 1)
    x0, x1, y0, y1 = lo - W * ax / s, lo + W * (1 - ax) / s, la - H * (1 - ay) / s / asp, la + H * ay / s / asp
    seen = lambda r: r[:, 0].max() > x0 and r[:, 0].min() < x1 and r[:, 1].max() > y0 and r[:, 1].min() < y1
    ip = lambda r: [np.round(np.clip(pr(r), -30000, 30000) * 16).astype(np.int32)]
    land = np.zeros((H, W), np.uint8); own = np.zeros((H, W), np.uint8)
    for r in M['land']:
        if seen(r): cv2.fillPoly(land, ip(r), 255, cv2.LINE_AA, 4)
    for r in M['water']:
        if seen(r): cv2.fillPoly(land, ip(r), 0, cv2.LINE_AA, 4)
    for r in M['river'].get(country, []):                 # the Nile, where Egypt lives
        if seen(r): cv2.polylines(land, ip(r), False, 0, 4, cv2.LINE_AA, 4)
    line = np.zeros((H, W), np.uint8)
    for r in M['border'][country]:
        if seen(r): cv2.fillPoly(own, ip(r), 255, cv2.LINE_AA, 4); cv2.polylines(line, ip(r), True, 255, 3, cv2.LINE_AA, 4)
    blur = lambda m, k, g: cv2.resize(cv2.GaussianBlur(cv2.resize(m, (W // k, H // k), interpolation=cv2.INTER_AREA), (0, 0), g), (W, H)).astype(np.float32)[..., None] / 255
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]; img = np.float32([[[12, 40, 62]]]) * (1 - yy) + np.float32([[[8, 26, 44]]]) * yy
    m = land[..., None].astype(np.float32) / 255; g = blur(land, 4, 9); o = own[..., None].astype(np.float32) / 255 * m
    img = img * (1 - m) + m * np.float32([132, 104, 72]) * (.30 + .28 * g + .34 * o) + (1 - m) * g * np.float32([22, 58, 70])
    edge = cv2.morphologyEx(land, cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8))[..., None].astype(np.float32) / 255 * .45; img = img * (1 - edge) + np.float32([226, 205, 170]) * edge
    b = np.clip(line[..., None].astype(np.float32) / 255 * .85 + blur(line, 4, 4) * .7, 0, 1); img = np.clip(img * (1 - b) + acc * b, 0, 255).astype(np.uint8)
    for la_, lo_ in others:
        x, y = pr((lo_, la_))[0]
        if 0 < x < W and 0 < y < H: cv2.circle(img, (int(x * 16), int(y * 16)), 40, tuple(int(v * .55 + 60) for v in accent), -1, cv2.LINE_AA, 4)
    px, py = pr((lo0, la0))[0]; land_ = O((u - (0 if hold else fly * .72)) / .55); tall = H > W
    size = 58 if tall else 60; nm = lines(name, 'title', size, 620 if not tall else 860)[:2]; pz = 34
    while width(place, 'text', pz) > (860 if tall else 760) and pz > 22: pz -= 1
    nw = max([width(x, 'title', size) for x in nm] + [width(place, 'text', pz)]); side = 'c' if tall else 'r' if px + 40 + nw > W - 60 else 'l'
    if not hold:
        for n, la_, lo_ in C['cities']:
            x, y = pr((lo_, la_))[0]; wd = width(n, 'text', 30); a = 1.0 if n in C['main'] else lin(p, .5, .9)
            box = (px - 60, px + 60 + nw) if side == 'l' else (px - nw / 2 - 20, px + nw / 2 + 20) if side == 'c' else (px - 60 - nw, px + 60)
            if not (40 < x < W - wd - 60 and 60 < y < H - 230) or (tall and y > 1330): continue
            if land_ > 0 and x + wd + 20 > box[0] and x < box[1] and (-60 < y - py < 260 if side == 'c' else abs(y - py) < 105): a *= 1 - land_
            if math.hypot(x - px, y - py) < 40: a = 0
            if a > 0: cv2.circle(img, (int(x), int(y)), 5, (235, 225, 208), -1, cv2.LINE_AA); write(img, n, x + 14, y - 19, 'text', 30, .85 * a, SOFT)
    if land_ > 0:
        c = (int(px * 16), int(py * 16)); r = 13
        for k in (0, .5):
            v = (u * .55 + k) % 1; ov = img.copy(); cv2.circle(ov, c, int((r + 54 * v) * 16), accent, 3, cv2.LINE_AA, 4); img = cv2.addWeighted(ov, .7 * (1 - v) * land_, img, 1 - .7 * (1 - v) * land_, 0)
        cv2.circle(img, c, int(r * land_ * 16), WHITE, -1, cv2.LINE_AA, 4); cv2.circle(img, c, int(r * land_ * .55 * 16), accent, -1, cv2.LINE_AA, 4)
        if not hold:
            dx = {'l': 34, 'r': -34, 'c': 0}[side]; y = py + 44 if side == 'c' else py - 44 - (len(nm) - 1) * 66
            for ln in nm: write(img, ln, px + dx, y, 'title', size, land_, anchor=side); y += 66
            write(img, place, px + dx, y + 4, 'text', pz, land_, SOFT, side)
            if note: write(img, note, px + dx, y + 48, 'text', 28, land_, SOFT, side)
    return img

# ---------- encoding, one part per processor core ----------
_job = {}
def _part(a):
    n, f0, f1, out = a; fn, W, H = _job['fn'], _job['W'], _job['H']
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
                          '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-maxrate', '6M', '-bufsize', '12M',
                          '-profile:v', 'high', '-threads', '1', '-video_track_timescale', '30000', out], stdin=subprocess.PIPE)
    for i in range(f0, f1): p.stdin.write(fn(i / FPS).tobytes())
    p.stdin.close()
    if p.wait(): raise RuntimeError('ffmpeg failed')
    return f1 - f0

def encode(fn, size, total, wav, out, tag):
    n = int(total * FPS); step = 4 * FPS; progress.begin('draw', tag, n); _job.update(fn=fn, W=size[0], H=size[1]); done = 0
    with tempfile.TemporaryDirectory() as td:
        parts = [(k, f, min(n, f + step), f'{td}/{k:04d}.mp4') for k, f in enumerate(range(0, n, step))]
        with get_context('fork').Pool(os.cpu_count() or 2) as pool:
            for got in pool.imap_unordered(_part, parts):
                progress.tick('draw', tag, got); done += got
                if done // 960 != (done - got) // 960: print(f'{tag} {done}/{n}', flush=True)
        open(td + '/list.txt', 'w').write(''.join(f"file '{p[3]}'\n" for p in parts))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', td + '/list.txt', '-i', str(wav), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                        '-t', f'{n / FPS:.3f}', '-movflags', '+faststart', str(out)], check=True)
    print('wrote', out)
