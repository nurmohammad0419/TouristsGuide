"""Shared helpers for GoSpotGuide videos: fonts, drawing, narration (Kokoro, see sound.py), subtitles, audio mix, encoding, SRT."""
import json, os, re, subprocess, sys, wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PHOTOS = ROOT / 'assets' / 'photos'
FPS = 24
NAVY = (11, 18, 32); NAVY2 = (19, 29, 48); WHITE = (255, 255, 255); MUTED = (160, 170, 190)
FLAG = (0, 108, 53)          # Saudi flag green #006C35: filled chips and buttons, with white words
ACCENT = (56, 196, 112)      # the same green, lighter: words, lines and pins on the dark background
GREEN = (0, 145, 72); RED = (214, 88, 64); AMBER = (232, 140, 40)
SOFT = (190, 240, 208)       # small words on a FLAG coloured panel
# The names above are Saudi Arabia's colours (and the default). The others, from their flags:
# Türkiye red and white; the UAE desert gold with its flag's green (the map) and red (highlights); Egypt the blue of the Nile with
# gold highlights (its flag has Türkiye's red), so no two countries look alike.
THEMES = {
    'turkey': dict(FLAG=(200, 16, 30), ACCENT=(255, 98, 98), GREEN=(196, 24, 38), RED=(232, 140, 40), AMBER=(232, 140, 40), SOFT=(255, 214, 214)),
    'uae': dict(FLAG=(140, 92, 14), ACCENT=(240, 190, 92), GREEN=(0, 132, 61), RED=(214, 52, 56), AMBER=(214, 52, 56), SOFT=(255, 232, 190)),
    'egypt': dict(FLAG=(16, 82, 148), ACCENT=(92, 190, 255), GREEN=(22, 104, 176), RED=(226, 166, 54), AMBER=(226, 166, 54), SOFT=(200, 228, 250)),
}
def theme(country, *modules):
    """Puts the country's colours in this module and in the given modules' variables. Saudi Arabia: nothing changes."""
    for names in (globals(), *modules):
        for k, v in THEMES.get(country, {}).items():
            if k in names: names[k] = v

import progress, sound
VOICES = list(sound.VOICES) + list(sound.ALIASES)   # accepted --voice values (old Piper names map to Kokoro voices)

# ---------- fonts ----------
def _font_dir():
    for d in [HERE / 'fonts', Path('/usr/share/fonts/opentype/inter'), Path.home() / '.fonts']:
        if (d / 'Inter-Regular.otf').exists(): return d
    raise SystemExit('Inter fonts not found (put Inter-*.otf in tools/video/fonts/)')
FD = None
_fc = {}
def F(name, size):
    global FD
    if FD is None: FD = _font_dir()
    k = (name, size)
    if k not in _fc:
        p = FD / (name + '.otf')
        if not p.exists() and name.startswith('InterDisplay-'): p = FD / (name.replace('InterDisplay-', 'Inter-') + '.otf')
        _fc[k] = ImageFont.truetype(str(p), size)
    return _fc[k]
_arc = {}
def AR(size):
    """Arabic-capable bold font (needs Pillow with raqm for shaping)."""
    if size not in _arc:
        for p in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf', str(HERE / 'fonts' / 'DejaVuSans-Bold.ttf')]:
            if os.path.exists(p): _arc[size] = ImageFont.truetype(p, size); break
        else: _arc[size] = F('Inter-Bold', size)
    return _arc[size]

# ---------- drawing ----------
# Scenes are laid out on a 1280x720 (or 720x1280) grid; frames are drawn K times larger for a sharp 1080p picture.
K = float(os.environ.get('VIDEO_SCALE', '1.5'))
def px(v): return int(round(v * K))
def canvas(w, h, color=(0, 0, 0), mode='RGB'): return Image.new(mode, (px(w), px(h)), color)
def P(xy): return (px(xy[0]), px(xy[1]))   # a logical point for paste()
_phys = {}
def _pf(font):
    k = id(font)
    if k not in _phys: _phys[k] = (font, font.font_variant(size=max(1, round(font.size * K))))
    return _phys[k][1]
def _sc(v):
    if isinstance(v, (int, float)): return v * K
    if isinstance(v, list): return [_sc(x) for x in v]
    if isinstance(v, tuple): return tuple(_sc(x) for x in v)
    return v
class SD:
    """ImageDraw with logical coordinates on a K-times larger image."""
    def __init__(self, img, mode='RGBA'): self.d = ImageDraw.Draw(img, mode)
    def text(self, xy, s, font=None, fill=None, anchor=None, **kw): self.d.text(_sc(xy), s, font=_pf(font), fill=fill, anchor=anchor, **kw)
    def textlength(self, s, font=None): return self.d.textlength(s, font=_pf(font)) / K
    def textbbox(self, xy, s, font=None, anchor=None): return tuple(v / K for v in self.d.textbbox(_sc(xy), s, font=_pf(font), anchor=anchor))
    def _w(self, kw):
        for k in ('width', 'radius'):
            if k in kw and kw[k]: kw[k] = max(1, int(round(kw[k] * K)))
        return kw
    def rectangle(self, box, *a, **kw): self.d.rectangle(_sc(box), *a, **self._w(kw))
    def rounded_rectangle(self, box, radius=0, *a, **kw): self.d.rounded_rectangle(_sc(box), int(round(radius * K)), *a, **self._w(kw))
    def ellipse(self, box, *a, **kw): self.d.ellipse(_sc(box), *a, **self._w(kw))
    def line(self, xy, *a, **kw): self.d.line(_sc(list(xy)), *a, **self._w(kw))
    def polygon(self, xy, *a, **kw): self.d.polygon(_sc(list(xy)), *a, **self._w(kw))
    def arc(self, box, start, end, *a, **kw): self.d.arc(_sc(box), start, end, *a, **self._w(kw))
    def point(self, xy, *a, **kw):
        x, y = xy; r = max(0, K / 2 - 0.5); self.d.ellipse((x * K - r, y * K - r, x * K + r, y * K + r), *a, **kw)
def ease(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def inout(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)

def text(d, xy, s, font, fill, a=1.0, anchor='la'):
    if a <= 0: return
    s = s.replace('\ufdfa', '(PBUH)')   # the Arabic honorific sign is not in the Latin fonts
    d.text(xy, s, font=font, fill=fill + (int(255 * min(a, 1)),), anchor=anchor)

def wrap(d, s, font, maxw):
    out, cur = [], ''
    for w_ in s.split():
        if cur and d.textlength(cur + ' ' + w_, font=font) > maxw: out.append(cur); cur = w_
        else: cur = (cur + ' ' + w_).strip()
    return out + [cur]

def chip(d, x, y, s, font, a, bg=None, fg=WHITE, pad=(16, 8)):
    bg = bg or FLAG
    w = d.textlength(s, font=font); h = font.size + pad[1] * 2
    if a <= 0: return w + pad[0] * 2
    d.rounded_rectangle((x, y, x + w + pad[0] * 2, y + h), radius=h // 2, fill=bg + (int(255 * a),))
    d.text((x + pad[0], y + h / 2), s, font=font, fill=fg + (int(255 * a),), anchor='lm')
    return w + pad[0] * 2

def cover(img, w, h):
    """Resize + centre-crop to exactly w×h."""
    r = max(w / img.width, h / img.height)
    im = img.resize((max(w, round(img.width * r)), max(h, round(img.height * r))), Image.LANCZOS)
    l = (im.width - w) // 2; t = (im.height - h) // 2
    return im.crop((l, t, l + w, t + h))

def subtitle(img, t, subs, font_size=26, maxw=1000, bottom=34, center_y=None):
    """Draw the sentence being spoken; words turn green as they are said (timing estimated from word length).
    bottom = gap below the box; center_y = put the box centred on this y instead."""
    W, H = img.size[0] / K, img.size[1] / K
    for s, e, txt in subs:
        if s - 0.1 <= t <= e + 0.3:
            a = min(1, (t - s + 0.1) / 0.2, (e + 0.3 - t) / 0.2)
            d = SD(img); f = F('Inter-SemiBold', font_size)
            txt = txt.replace('\ufdfa', '(PBUH)')
            lines = wrap(d, txt, f, maxw); lh = int(font_size * 1.38)
            y0 = (center_y - lh * len(lines) / 2) if center_y else (H - bottom - lh * len(lines))
            wmax = max(d.textlength(l, font=f) for l in lines)
            d.rounded_rectangle((W / 2 - wmax / 2 - 18, y0 - 10, W / 2 + wmax / 2 + 18, y0 + lh * len(lines) + 4), 10, fill=(0, 0, 0, int(165 * a)))
            words = txt.split(); lens = [len(w) + 2 for w in words]; tot = sum(lens) or 1
            times, acc = [], 0
            for n in lens: times.append(s + (e - s) * acc / tot); acc += n
            wi = 0
            for i, l in enumerate(lines):
                x = W / 2 - d.textlength(l, font=f) / 2
                for w in l.split():
                    on = t >= times[min(wi, len(times) - 1)]
                    text(d, (x, y0 + i * lh), w, f, ACCENT if on else WHITE, a, 'la'); x += d.textlength(w + ' ', font=f); wi += 1

# ---------- narration ----------
def synth(out_dir, key, sentences, voice, speed):
    """One wav per sentence (Kokoro), cached by text + voice + speed. Returns [[file, seconds, text], ...]."""
    import soundfile as sf
    voice = sound.voice_key(voice); seg = []
    for i, txt in enumerate(sentences):
        f = f'tts_{key}_{i}.wav'; stamp = out_dir / (f + '.txt'); want = f'kokoro2|{voice}|{speed}|{txt}'
        if not ((out_dir / f).exists() and stamp.exists() and stamp.read_text() == want):
            sf.write(str(out_dir / f), sound.tts(txt, voice, speed), sound.SR, subtype='PCM_16')
            stamp.write_text(want)
        progress.tick('voice')
        w = wave.open(str(out_dir / f)); seg.append([f, w.getnframes() / w.getframerate(), txt])
    return seg

def layout(tts, gap=0.7, lead=0.9, tail=1.0, end_extra=2.5):
    """tts = [[scene_key, [[file, dur, text], ...]], ...] → scenes [(key, start, end, marks)], subs, audio, total."""
    scenes, subs, audio = [], [], []; t = 0.0
    for i, (key, seg) in enumerate(tts):
        start = t; t += lead; marks = []
        for f, d, txt in seg:
            marks.append(t - start); subs.append((t, t + d, txt)); audio.append((t, f)); t += d + gap
        t += tail - gap
        if i == len(tts) - 1: t += end_extra
        scenes.append((key, start, t, marks))
    return scenes, subs, audio, t

def mix_audio(out_dir, audio, total, scenes=None, booms=(), hits=(), sacred=False, name='mix.wav', seed=None, categories=(), polish=False, **film):
    """Voice + original soundtrack (sound.py), music ducked under the voice. Writes mix.wav."""
    import soundfile as sf
    segs = []
    for st, f in audio:
        x, sr = sf.read(str(out_dir / f), dtype='float32')
        if sr != sound.SR: raise SystemExit(f'unexpected sample rate in {f}')
        segs.append((st, x))
    if polish: segs = sound.polish(segs, total)
    starts = [sc[1] for sc in scenes] if scenes else [0.0]
    bed = sound.soundtrack(total, starts, booms=booms, hits=hits, sacred=sacred, seed=seed, categories=categories, **film)
    return sound.mix(out_dir / name, segs, total, bed)

def encode(frame_fn, size, total, wav, out, label=''):
    """size = logical size; the video is K times larger (1920x1080 / 1080x1920 at K=1.5)."""
    W, H = px(size[0]), px(size[1])
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', str(wav), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '10M', '-bufsize', '20M', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                           '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', str(out)], stdin=subprocess.PIPE)
    n = int(total * FPS); progress.begin('draw', label, n)
    for i in range(n):
        ff.stdin.write(frame_fn(i / FPS).tobytes()); progress.tick('draw', label)
        if i % 480 == 0: print(f'{label} {i}/{n}', flush=True)
    ff.stdin.close(); ff.wait()
    if ff.returncode: raise SystemExit('ffmpeg failed')
    print('wrote', out)

# ---------- text outputs ----------
def _ts(t, sep=','):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)) % 1000:03d}'

def write_srt(subs, path):
    with open(path, 'w', encoding='utf-8') as f:
        for i, (s, e, txt) in enumerate(subs, 1):
            f.write(f'{i}\n{_ts(s)} --> {_ts(e + 0.3)}\n{txt}\n\n')

def chapter_time(t):
    t = int(t); return f'{t // 60}:{t % 60:02d}'

# ---------- the countries on the site ----------
# name = as on the site; the = inside a sentence; search = the word people type; geo = outline (Natural Earth, public domain);
# bounds = lon, lat of the map; aspect = how much taller a degree of latitude is than one of longitude there.
COUNTRIES = {
    'saudi-arabia': dict(name='Saudi Arabia', the='Saudi Arabia', search='Saudi Arabia', own=r'saudi', ar='السعودية', geo='sau.geo.json', bounds=(34.2, 56.0, 15.8, 32.6), aspect=1.095, grid=2,
        hash='#SaudiArabia', visit='#VisitSaudi', visit_tag='Visit Saudi', heritage='SaudiHeritage', travel='SaudiArabiaTravel',
        main=('Riyadh', 'Jeddah', 'Dammam', 'Tabuk', 'Abha'),
        cities=[('Riyadh', 24.71, 46.68), ('Jeddah', 21.49, 39.19), ('Makkah', 21.42, 39.83), ('Madinah', 24.47, 39.61), ('Tabuk', 28.38, 36.57), ('Dammam', 26.43, 50.10),
                ('Abha', 18.22, 42.51), ('Hail', 27.52, 41.69), ('Buraydah', 26.33, 43.97), ('Najran', 17.49, 44.13), ('Jazan', 16.89, 42.55), ('Sakaka', 29.97, 40.21),
                ('Arar', 30.98, 41.04), ('AlUla', 26.61, 37.92), ('Yanbu', 24.09, 38.06), ('Al-Ahsa', 25.38, 49.59)],
        sea=('RedSea', ['Red Sea Saudi Arabia', 'beaches in Saudi Arabia']), seas={'eastern': ('ArabianGulf', ['Arabian Gulf Saudi Arabia', 'beaches in Saudi Arabia'])}),
    'turkey': dict(name='Türkiye', the='Türkiye', search='Turkey', own=r'turk|türk', ar='تركيا', geo='tur.geo.json', bounds=(25.2, 45.2, 35.5, 42.5), aspect=1.287, grid=2,
        hash='#Türkiye', visit='#Turkey', visit_tag='Visit Turkey', heritage='TurkishHeritage', travel='TurkeyTravel',
        main=('Istanbul', 'Ankara', 'İzmir', 'Antalya', 'Trabzon', 'Van'),
        cities=[('Istanbul', 41.01, 28.96), ('Ankara', 39.93, 32.85), ('İzmir', 38.42, 27.14), ('Antalya', 36.89, 30.70), ('Trabzon', 41.00, 39.72), ('Van', 38.50, 43.38),
                ('Bursa', 40.19, 29.06), ('Konya', 37.87, 32.49), ('Kayseri', 38.72, 35.49), ('Gaziantep', 37.06, 37.38), ('Diyarbakır', 37.91, 40.24), ('Erzurum', 39.90, 41.27),
                ('Samsun', 41.29, 36.33), ('Edirne', 41.68, 26.56), ('Çanakkale', 40.15, 26.41), ('Adana', 37.00, 35.32), ('Şanlıurfa', 37.16, 38.79), ('Kars', 40.60, 43.10), ('Muğla', 37.22, 28.36)],
        sea=('Mediterranean', ['Mediterranean Turkey', 'beaches in Turkey']),
        seas={'aegean': ('AegeanSea', ['Aegean Turkey', 'beaches in Turkey']), 'black-sea': ('BlackSea', ['Black Sea Turkey']), 'marmara': ('SeaOfMarmara', ['Marmara Turkey']),
              'eastern-anatolia': ('EasternTurkey', ['Eastern Turkey'])}),
    'uae': dict(name='United Arab Emirates', the='the United Arab Emirates', search='UAE', own=r'uae|emirates', ar='الإمارات', geo='are.geo.json', bounds=(51.3, 56.7, 22.4, 26.3), aspect=1.099, grid=0.5,
        hash='#UAE', visit='#VisitUAE', visit_tag='Visit UAE', heritage='EmiratiHeritage', travel='UAETravel',
        main=('Abu Dhabi', 'Dubai', 'Al Ain', 'Fujairah', 'Ras Al Khaimah'),
        cities=[('Abu Dhabi', 24.45, 54.38), ('Dubai', 25.20, 55.27), ('Al Ain', 24.21, 55.75), ('Fujairah', 25.13, 56.33), ('Ras Al Khaimah', 25.79, 55.94), ('Sharjah', 25.35, 55.41),
                ('Umm Al Quwain', 25.56, 55.55), ('Hatta', 24.80, 56.12), ('Liwa', 23.13, 53.77), ('Khor Fakkan', 25.34, 56.35), ('Al Dhafra', 23.65, 53.70)],
        sea=('ArabianGulf', ['Arabian Gulf UAE', 'beaches in UAE']), seas={'fujairah': ('GulfOfOman', ['Fujairah beaches', 'beaches in UAE'])}),
    'egypt': dict(name='Egypt', the='Egypt', search='Egypt', own=r'egypt', ar='مصر', geo='egy.geo.json', bounds=(24.6, 37.0, 21.8, 31.8), aspect=1.12, grid=2,
        hash='#Egypt', visit='#VisitEgypt', visit_tag='Visit Egypt', heritage='EgyptianHeritage', travel='EgyptTravel',
        main=('Cairo', 'Alexandria', 'Luxor', 'Aswan', 'Hurghada', 'Siwa'),
        cities=[('Cairo', 30.04, 31.24), ('Alexandria', 31.20, 29.92), ('Luxor', 25.69, 32.64), ('Aswan', 24.09, 32.90), ('Hurghada', 27.26, 33.81), ('Siwa', 29.20, 25.52),
                ('Sharm El Sheikh', 27.91, 34.33), ('Port Said', 31.26, 32.30), ('Suez', 29.97, 32.53), ('Fayoum', 29.31, 30.84), ('Minya', 28.10, 30.75), ('Asyut', 27.18, 31.18),
                ('Sohag', 26.56, 31.69), ('Marsa Alam', 25.07, 34.90), ('Abu Simbel', 22.35, 31.62), ('Marsa Matruh', 31.35, 27.24), ('Bahariya', 28.35, 28.87), ('Farafra', 27.06, 27.97),
                ('Dakhla', 25.49, 28.98), ('Kharga', 25.44, 30.55)],
        sea=('RedSea', ['Red Sea Egypt', 'beaches in Egypt']), seas={'alexandria': ('Mediterranean', ['Mediterranean Egypt', 'beaches in Egypt']), 'delta-canal': ('SuezCanal', ['Suez Canal Egypt'])}),
}

def country_of(spot):
    """The country a place belongs to (ids are unique on the whole site)."""
    for c in COUNTRIES:
        if re.search(rf"\bid: *['\"]{re.escape(spot)}['\"]", (ROOT / 'data' / c / 'en.js').read_text(encoding='utf-8')): return c
    raise SystemExit(f'unknown spot: {spot}')

def outline(country):
    """The country's border as rings of (lon, lat), the mainland first, then islands."""
    g = json.load(open(HERE / COUNTRIES[country]['geo'], encoding='utf-8'))['features'][0]['geometry']
    rings = [g['coordinates'][0]] if g['type'] == 'Polygon' else [p[0] for p in g['coordinates']]
    return sorted(rings, key=len, reverse=True)

def site_spots(country='saudi-arabia'):
    """The country's whole data file, data/<country>/en.js (regions, categories, all spots)."""
    p = subprocess.run(['node', '-e', '''
let d; global.TG = { registerCountry: (c, l, x) => { d = x; } }; global.window = global;
require(process.argv[1]); process.stdout.write(JSON.stringify(d));''', str(ROOT / 'data' / country / 'en.js')], check=True, capture_output=True, text=True)
    return json.loads(p.stdout)

def site_media(country='saudi-arabia'):
    p = subprocess.run(['node', '-e', '''
let m = {}; global.TG = { registerMedia: (c, x) => { m = x; } }; global.window = global;
require(process.argv[1]); process.stdout.write(JSON.stringify(m));''', str(ROOT / 'data' / country / 'media.js')], check=True, capture_output=True, text=True)
    return json.loads(p.stdout).get('spots', {})

def is_owner(m): return m.get('credit') == 'Shared by site owner'
def is_visitor(m): return (m.get('license') or '').strip() == 'Used with permission'   # sent to the site with permission
def is_sharealike(m): return bool(re.fullmatch(r'CC BY-SA \d.*', (m.get('license') or '').strip(), re.I))
def safe_photos(media_list, sharealike=False):
    """Photos that may go into a video: owner and visitor photos, public domain/CC0 and CC BY; with sharealike=True also CC BY-SA
    (the finished video must then be shared under CC BY-SA too, see sa_notice). Never NC/ND or GFDL."""
    out = []
    for m in media_list or []:
        lic = (m.get('license') or '').strip()
        if is_owner(m) or is_visitor(m) or lic.lower() in ('public domain', 'cc0') or re.fullmatch(r'CC BY \d.*', lic, re.I) or (sharealike and is_sharealike(m)):
            out.append(m)
    return out

def licence_url(lic):
    lic = (lic or '').strip().lower()
    if lic == 'cc0': return 'https://creativecommons.org/publicdomain/zero/1.0/'
    m = re.fullmatch(r'cc (by|by-sa) (\d\.\d)(?: (\w\w))?', lic)
    return f'https://creativecommons.org/licenses/{m[1]}/{m[2]}/' + (m[3] + '/' if m[3] else '') if m else ''

SA_NOTICE = 'This video includes CC BY-SA photos (cropped, colours adjusted, animated), so the video is shared under CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/'

def credit_line(m):
    if m.get('upload'): return ''
    if is_owner(m): return 'Photo: GoSpotGuide'
    if is_visitor(m):   # a named contributor is named; the unnamed ones are the site owner's own photos
        c = (m.get('credit') or '').strip()
        return 'Photo: GoSpotGuide' if not c or c == 'Photo contributed by a TouristsGuide visitor' else f'Photo: {c[:40]}, used with permission'
    c = (m.get('credit') or '').split('(')[0].strip(); page = m.get('page') or ''
    commons = 'wikimedia.org' in page or not page
    if commons and (len(c) > 40 or not c or 'No machine-readable' in c): c = 'Wikimedia Commons contributor'
    elif len(c) > 60: c = c[:59].rsplit(' ', 1)[0].rstrip(' ,;·') + '…'
    return f"Photo: {c or 'unnamed'}, {m.get('license')}" + (', via Wikimedia Commons' if commons else ', via Flickr' if 'flickr.com' in page else '')
