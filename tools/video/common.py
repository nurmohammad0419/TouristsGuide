"""Shared helpers for GoSpotGuide videos: fonts, drawing, narration (Piper), subtitles, audio mix, encoding, SRT, YouTube text."""
import json, os, subprocess, sys, wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PHOTOS = ROOT / 'assets' / 'photos'
FPS = 24
NAVY = (11, 18, 32); NAVY2 = (19, 29, 48); GOLD = (240, 185, 90); WHITE = (255, 255, 255); MUTED = (160, 170, 190)
GREEN = (31, 157, 107); RED = (214, 88, 64); AMBER = (232, 140, 40)

# voices trained on public-domain (norman, john, bryce) or CC0 (joe) recordings
VOICES = {'norman': 'public-domain dataset', 'john': 'public-domain dataset', 'bryce': 'public-domain dataset', 'joe': 'CC0 dataset'}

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

def cover(img, w, h):
    """Resize + centre-crop to exactly w×h."""
    r = max(w / img.width, h / img.height)
    im = img.resize((max(w, round(img.width * r)), max(h, round(img.height * r))), Image.LANCZOS)
    l = (im.width - w) // 2; t = (im.height - h) // 2
    return im.crop((l, t, l + w, t + h))

def subtitle(img, t, subs, font_size=26, maxw=1000, bottom=34, center_y=None):
    """Draw the sentence being spoken. bottom = gap below the box; center_y = put the box centred on this y instead."""
    W, H = img.size
    for s, e, txt in subs:
        if s - 0.1 <= t <= e + 0.3:
            a = min(1, (t - s + 0.1) / 0.2, (e + 0.3 - t) / 0.2)
            d = ImageDraw.Draw(img, 'RGBA'); f = F('Inter-Medium', font_size)
            lines = wrap(d, txt, f, maxw); lh = int(font_size * 1.38)
            y0 = (center_y - lh * len(lines) / 2) if center_y else (H - bottom - lh * len(lines))
            wmax = max(d.textlength(l, font=f) for l in lines)
            d.rounded_rectangle((W / 2 - wmax / 2 - 18, y0 - 10, W / 2 + wmax / 2 + 18, y0 + lh * len(lines) + 4), 10, fill=(0, 0, 0, int(165 * a)))
            for i, l in enumerate(lines): text(d, (W / 2, y0 + i * lh), l, f, WHITE, a, 'ma')

# ---------- narration ----------
def synth(out_dir, key, sentences, voice, speed):
    """One wav per sentence, cached by text + voice + speed. Returns [[file, seconds, text], ...]."""
    model = HERE / 'voices' / f'en_US-{voice}-medium.onnx'
    if not model.exists(): raise SystemExit(f'voice missing: {model} (run tools/video/setup.sh)')
    seg = []
    for i, txt in enumerate(sentences):
        f = f'tts_{key}_{i}.wav'; stamp = out_dir / (f + '.txt'); want = f'{voice}|{speed}|{txt}'
        if not ((out_dir / f).exists() and stamp.exists() and stamp.read_text() == want):
            subprocess.run([sys.executable, '-m', 'piper', '-m', str(model), '-f', str(out_dir / f), '--length-scale', str(speed), '--sentence-silence', '0.45'],
                           input=txt.encode(), check=True, capture_output=True)
            stamp.write_text(want)
        w = wave.open(str(out_dir / f)); seg.append([f, w.getnframes() / w.getframerate(), txt])
    return seg

def layout(tts, gap=0.55, lead=0.8, tail=0.9, end_extra=2.0):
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

def mix_audio(out_dir, audio, total, music=0.04):
    """Voice + a soft generated pad (no third-party music). Writes mix.wav."""
    SR = 22050; N = int(total * SR) + SR
    voice = np.zeros(N, np.float32)
    for st, f in audio:
        w = wave.open(str(out_dir / f)); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        i = int(st * SR); voice[i:i + len(x)] += x[:max(0, N - i)]
    pk = np.abs(voice).max() or 1; voice *= 0.89 / pk
    tt = np.arange(N) / SR; pad = np.zeros(N, np.float32)
    chords = [[110, 164.8, 220, 277.2], [98, 146.8, 196, 246.9], [87.3, 130.8, 174.6, 220], [98, 146.8, 196, 293.7]]
    seg = 8.0
    for ci in range(int(total / seg) + 2):
        ch = chords[ci % 4]; s0 = ci * seg
        env = np.clip(1 - np.abs((tt - s0 - seg / 2) / (seg * 0.75)), 0, 1) ** 1.5
        for fr in ch: pad += env * (np.sin(2 * np.pi * fr * tt) + 0.3 * np.sin(2 * np.pi * fr * 2.003 * tt)) / len(ch)
    fade = np.clip(np.minimum(tt / 2.0, (total - tt) / 2.0), 0, 1)
    mix = np.clip(voice + pad * music * fade, -1, 1)
    p = out_dir / 'mix.wav'
    w = wave.open(str(p), 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
    return p

def encode(frame_fn, size, total, wav, out, label=''):
    W, H = size
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', str(wav), '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                           '-c:a', 'aac', '-b:a', '80k', '-ar', '44100', '-shortest', str(out)], stdin=subprocess.PIPE)
    n = int(total * FPS)
    for i in range(n):
        ff.stdin.write(frame_fn(i / FPS).tobytes())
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

def write_youtube(out_dir, title, shorts_title, summary, chapters, sources, tags, link, extra_lines=()):
    """chapters = [(seconds, label)]. Writes youtube.json + youtube.txt (ready to copy)."""
    desc = [summary, '']
    if chapters:
        desc.append('Chapters:')
        desc += [f'{chapter_time(t)} {lab}' for t, lab in chapters]
        desc.append('')
    desc += list(extra_lines)
    desc += [f'Plan your visit: {link}', '', 'Sources:'] + [f'- {s}' for s in sources]
    desc += ['', 'Opening hours, tickets and prices can change. Check official sources before you travel.', '',
             ' '.join('#' + t.replace(' ', '') for t in tags[:5])]
    data = {'title': title[:100], 'shorts_title': shorts_title[:100], 'description': '\n'.join(desc)[:4900],
            'tags': ', '.join(tags), 'categoryId': '19', 'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'}
    json.dump(data, open(out_dir / 'youtube.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    with open(out_dir / 'youtube.txt', 'w', encoding='utf-8') as f:
        f.write(f"TITLE\n{data['title']}\n\nSHORTS TITLE\n{data['shorts_title']}\n\nDESCRIPTION\n{data['description']}\n\nTAGS\n{data['tags']}\n")
    return data

def site_spots():
    """All Saudi spots straight from data/saudi-arabia/en.js (full objects)."""
    p = subprocess.run(['node', '-e', '''
let d; global.TG = { registerCountry: (c, l, x) => { d = x; } }; global.window = global;
require(process.argv[1]); process.stdout.write(JSON.stringify(d));''', str(ROOT / 'data' / 'saudi-arabia' / 'en.js')], check=True, capture_output=True, text=True)
    return json.loads(p.stdout)

def site_media():
    p = subprocess.run(['node', '-e', '''
let m = {}; global.TG = { registerMedia: (c, x) => { m = x; } }; global.window = global;
require(process.argv[1]); process.stdout.write(JSON.stringify(m));''', str(ROOT / 'data' / 'saudi-arabia' / 'media.js')], check=True, capture_output=True, text=True)
    return json.loads(p.stdout).get('spots', {})

SAFE = ('Public domain', 'CC0', 'CC BY 2.0', 'CC BY 2.5', 'CC BY 3.0', 'CC BY 4.0', 'CC BY 3.0 pl', 'CC BY 3.0 PL')
def safe_photos(media_list):
    """Photos fine for video: owner photos, public domain/CC0 and CC BY (no ShareAlike, no GFDL)."""
    out = []
    for m in media_list or []:
        lic = (m.get('license') or '').strip(); own = m.get('credit') == 'Shared by site owner'
        if own or lic in SAFE or (lic.startswith('CC BY ') and 'SA' not in lic and 'NC' not in lic and 'ND' not in lic):
            out.append(m)
    return out

def credit_line(m):
    if m.get('credit') == 'Shared by site owner': return 'Photo: GoSpotGuide'
    c = (m.get('credit') or '').split('(')[0].strip()
    if len(c) > 40 or not c or 'No machine-readable' in c: c = 'Wikimedia Commons contributor'
    return f"Photo: {c}, {m.get('license')}, via Wikimedia Commons"
