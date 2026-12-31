"""GoSpotGuide video sound: narration with Kokoro TTS and an original soundtrack made in code.

Kokoro (Apache 2.0 model, free, runs offline) reads the narration. The music and sound effects are generated here
(no third-party recordings): a low drone, oud-like plucked strings in a Hijaz-style scale, a frame-drum rhythm,
desert wind at the start, a "whoosh" at each scene change and a deep hit for big moments. Music and effects dip
automatically while the voice speaks. Every spot has its own music (theme()): its own tune, key, scale, tempo, lead
instrument and drum pattern, always the same for that spot. Islamic places (sacred=True) get no musical instruments at all: only a soft,
slowly breathing ambient air bed and gentle transitions.
"""
import hashlib, re, subprocess
import numpy as np, soundfile as sf
from pathlib import Path
import pronounce, sfx as fx

HERE = Path(__file__).resolve().parent
SR = 24000
# Kokoro male voices: key -> (voice id, accent)
VOICES = {'george': ('bm_george', 'en-gb'), 'lewis': ('bm_lewis', 'en-gb'), 'michael': ('am_michael', 'en-us'),
          'adam': ('am_adam', 'en-us'), 'onyx': ('am_onyx', 'en-us'), 'fenrir': ('am_fenrir', 'en-us')}
# old Piper voice names (from earlier Studio requests) map to the new default
ALIASES = {'norman': 'george', 'john': 'lewis', 'joe': 'michael', 'bryce': 'adam'}
VOICE_NOTE = 'Kokoro TTS (Apache 2.0)'
_kokoro = None

def voice_key(v):
    v = (v or 'george').lower(); v = ALIASES.get(v, v)
    return v if v in VOICES else 'george'

def tts(text, voice, speed):
    """Speech for one sentence as float32 at SR. speed: Studio value, bigger = slower (1.2 = calm documentary pace)."""
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        m, v = HERE / 'voices' / 'kokoro-v1.0.int8.onnx', HERE / 'voices' / 'voices-v1.0.bin'
        if not m.exists(): raise SystemExit(f'voice model missing: {m} (run tools/video/setup.sh)')
        _kokoro = Kokoro(str(m), str(v))
    vid, lang = VOICES[voice_key(voice)]
    rate = min(max(1.08 / float(speed), 0.6), 1.3)
    ph = pronounce.phonemes(text, lang, _kokoro.tokenizer.phonemize)   # names and abbreviations said correctly
    a, _ = _kokoro.create(ph, voice=vid, speed=rate, lang=lang, is_phonemes=True)
    nz = np.where(np.abs(a) > 0.01)[0]
    if len(nz): a = a[max(nz[0] - 240, 0): nz[-1] + 480]
    return a.astype(np.float32)

# ---------- building blocks ----------
_rng = np.random.default_rng(7)
_cache = {}

def lowpass_noise(n, cutoff_hz, seed=0):
    """Brown-ish noise: white noise filtered in the frequency domain."""
    x = np.random.default_rng(seed).normal(0, 1, n)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    X *= 1 / (1 + (f / cutoff_hz) ** 2)
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)

def pluck(freq, dur=1.8):
    """Karplus-Strong plucked string (oud-like). Cached per pitch."""
    key = ('p', round(freq, 2), dur)
    if key not in _cache:
        n = int(dur * SR); p = max(2, int(SR / freq)); buf = _rng.uniform(-1, 1, p) * 0.6
        out = np.zeros(n); idx = 0
        for i in range(n):
            out[i] = buf[idx]; nxt = (idx + 1) % p
            buf[idx] = 0.996 * 0.5 * (buf[idx] + buf[nxt]); idx = nxt
        e = np.exp(-np.arange(n) / (1.2 * SR)); e[:48] *= np.linspace(0, 1, 48)
        _cache[key] = out * e
    return _cache[key]

def dum():
    if 'dum' not in _cache:
        n = int(0.35 * SR); t = np.arange(n) / SR; f = 90 * np.exp(-t * 9) + 45
        _cache['dum'] = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10)
    return _cache['dum']

def tak():
    if 'tak' not in _cache:
        n = int(0.08 * SR); _cache['tak'] = _rng.uniform(-1, 1, n) * np.exp(-np.arange(n) / (0.012 * SR))
    return _cache['tak']

def whoosh():
    if 'wh' not in _cache:
        n = int(0.8 * SR); x = _rng.normal(0, 1, n); a = np.linspace(0.01, 0.25, n) ** 1.5
        y = np.zeros(n); acc = 0.0
        for i in range(n): acc += a[i] * (x[i] - acc); y[i] = acc
        y *= np.sin(np.linspace(0, np.pi, n)) ** 2; _cache['wh'] = y / (np.abs(y).max() + 1e-9)
    return _cache['wh']

def boom():
    if 'boom' not in _cache:
        n = int(2.5 * SR); t = np.arange(n) / SR
        _cache['boom'] = np.sin(2 * np.pi * (40 + 20 * np.exp(-t * 3)) * t) * np.exp(-t * 1.6) * np.clip(t / 0.05, 0, 1)
    return _cache['boom']

def _put(buf, sig, t, g):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(len(buf), i + len(sig))
    if i < j: buf[i:j] += sig[:j - i] * g

D = 146.83
SCALE = [1, 16 / 15, 5 / 4, 4 / 3, 3 / 2, 8 / 5, 16 / 9, 2]   # Hijaz-style: D Eb F# G A Bb C D
MELODY = [(0, 1.0), (2, 0.5), (1, 0.5), (0, 1.5), (4, 1.0), (5, 0.5), (4, 0.5), (2, 1.0), (1, 0.5), (0, 1.5),
          (3, 0.75), (4, 0.75), (5, 0.5), (7, 1.0), (5, 0.5), (4, 0.5), (2, 0.5), (1, 0.5), (0, 2.0)]
BEAT = 0.62

# ---------- a different piece of music for every spot ----------
SCALES = {'hijaz': SCALE, 'nahawand': [1, 9 / 8, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5, 2], 'ajam': [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8, 2],
          'kurd': [1, 16 / 15, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5, 2], 'dorian': [1, 9 / 8, 6 / 5, 4 / 3, 3 / 2, 5 / 3, 9 / 5, 2],
          'pentatonic': [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2], 'minor5': [1, 6 / 5, 4 / 3, 3 / 2, 9 / 5, 2, 12 / 5, 8 / 3]}
DRUMS = [[(0, 'D'), (1.0, 'T'), (1.5, 'T'), (2.0, 'D'), (3.0, 'T')], [(0, 'D'), (0.5, 'T'), (1.5, 'T'), (2.0, 'D'), (3.0, 'T'), (3.5, 'T')],
         [(0, 'D'), (1.5, 'D'), (2.5, 'T'), (3.0, 'T')], [(0, 'D'), (1.0, 'T'), (2.0, 'T'), (3.0, 'T')], [(0, 'D'), (2.0, 'T')],
         [(0, 'D'), (0.75, 'T'), (1.5, 'D'), (2.0, 'T'), (3.0, 'D'), (3.5, 'T')]]
# what suits the place: scales, lead instruments, seconds per beat, drum patterns (None = no drum)
MOODS = {'heritage': (['hijaz', 'nahawand', 'kurd', 'dorian'], ['oud', 'qanun', 'ney'], (0.52, 0.72), [0, 1, 2, 3, 5]),
         'nature': (['pentatonic', 'dorian', 'minor5', 'ajam'], ['ney', 'bells', 'qanun'], (0.66, 0.86), [None, 4, 3]),
         'modern': (['ajam', 'pentatonic', 'dorian'], ['bells', 'qanun', 'oud'], (0.48, 0.60), [1, 2, 5])}

def theme(seed, categories=()):
    """The music settings for one spot, worked out from its id."""
    r = np.random.default_rng(int.from_bytes(hashlib.sha256(seed.encode()).digest()[:8], 'big'))
    cats = set(categories or ())
    mood = 'nature' if cats & {'nature', 'coast'} else 'modern' if 'modern' in cats else 'heritage'
    scales, leads, (b0, b1), drums = MOODS[mood]
    def phrase(end):
        """Eight beats of mostly small steps, coming to rest on `end`."""
        out, left, deg = [], 6.0, int(r.choice([0, 2, 4]))
        while left > 0:
            d = min(left, float(r.choice([0.5, 0.5, 1.0, 1.0, 1.5]))); out.append((deg, d)); left -= d
            deg = int(np.clip(deg + r.choice([-2, -1, -1, 1, 1, 2, 3]), 0, 7))
        return out + [(end, 2.0)]
    a, b, c = phrase(4), phrase(0), phrase(int(r.choice([2, 3, 4])))
    pat = drums[int(r.integers(len(drums)))]
    return {'root': D * 2 ** (int(r.integers(-4, 5)) / 12), 'scale': SCALES[str(r.choice(scales))], 'lead': str(r.choice(leads)),
            'beat': round(float(r.uniform(b0, b1)), 3), 'melody': a + b + c + b, 'drum': None if pat is None else DRUMS[pat],
            'fifth': float(r.choice([3 / 4, 1 / 2])), 'swell': float(r.uniform(0.07, 0.16)), 'match': True}

DEFAULT = {'root': D, 'scale': SCALE, 'lead': 'oud0', 'beat': BEAT, 'melody': MELODY, 'drum': DRUMS[0], 'fifth': 3 / 4, 'swell': 0.11, 'match': False}

def note(lead, freq, dur):
    """One lead note. oud0 = the first soundtrack's string; oud/qanun = exactly tuned strings; ney = breathy flute; bells = soft chime."""
    if lead == 'oud0': return pluck(freq)
    key = (lead, round(freq, 2), round(dur, 3) if lead == 'ney' else 0)
    if key in _cache: return _cache[key]
    if lead in ('oud', 'qanun'):
        f = freq * (2 if lead == 'qanun' else 1); s = pluck(f, 1.8 if lead == 'oud' else 1.3)
        k = f * (int(SR / f) - 0.5) / SR        # the string loop has a whole number of samples: stretch it to the exact pitch
        out = np.interp(np.arange(0, len(s) - 1, k), np.arange(len(s)), s)
    elif lead == 'bells':
        t = np.arange(int(2.2 * SR)) / SR
        out = sum(g * np.sin(2 * np.pi * freq * h * t) * np.exp(-t * q) for h, g, q in ((1, .5, 1.8), (2, .2, 2.6), (3.01, .1, 5), (5.2, .04, 9)))
        out *= np.clip(t / 0.006, 0, 1)
    else:
        n = int((dur + 0.12) * SR); t = np.arange(n) / SR; vib = 0.004 * np.clip((t - 0.25) / 0.4, 0, 1) * np.sin(2 * np.pi * 5.1 * t)
        ph = 2 * np.pi * freq * np.cumsum(1 + vib) / SR
        out = 0.42 * np.sin(ph) + 0.13 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph) + 0.05 * lowpass_noise(n, 2500, seed=11)
        out *= np.clip(t / 0.09, 0, 1) * np.clip((t[-1] - t) / 0.14, 0, 1)
    _cache[key] = out; return out

def ambient(total, scene_starts, seed=None, cues=None):
    """No instruments, no tones: soft air that swells slowly, with quiet transitions between scenes. Each place gets its own air."""
    N = int(total * SR) + SR; T = np.arange(N) / SR
    r = np.random.default_rng(int.from_bytes(hashlib.sha256((seed or '').encode()).digest()[:8], 'big'))
    hi, lo, sw, part, s1 = (r.uniform(300, 700), r.uniform(80, 160), r.uniform(0.035, 0.08), r.uniform(0.4, 0.7), int(r.integers(1e6))) if seed else (420, 120, 0.05, 0.6, 3)
    air = lowpass_noise(N, hi, seed=s1) * part + lowpass_noise(N, lo, seed=s1 + 2) * (1 - part)
    g = (0.75 + 0.25 * np.sin(2 * np.pi * sw * T)) * np.clip(T / 3, 0, 1) * np.clip((total - T) / 3, 0, 1)
    bed = air * g * 0.22
    if cues is not None: return np.stack([bed, np.roll(bed, SR // 3)], 1) + fx.cue_track(N, cues, sacred=True) * 0.6
    for s in scene_starts[1:]: _put(bed, whoosh(), s - 0.45, 0.10)
    return bed

def soundtrack(total, scene_starts, rhythm_from=None, rhythm_to=None, booms=(), hits=(), sacred=False, seed=None, categories=(), cues=None, place='desert', quiet=(), calm=()):
    """Music + effects for a video of `total` seconds.
    scene_starts: times of scene changes (a whoosh just before each, from the second one on).
    rhythm_from/to: when the frame drum plays (default: second scene to the last scene). booms: deep swells (title
    moments). hits: drum accents (big facts). sacred=True: no instruments at all (Islamic places), see ambient().
    seed (the spot id) + categories choose the spot's own music; without a seed it is the first soundtrack.
    cues: [(seconds, kind)] effects from sfx.py laid on the picture (then no automatic whooshes) with the air of the
    `place` under the whole film. quiet: moments the music holds its breath before. calm: (from, to) without the drum."""
    if sacred: return ambient(total, scene_starts, seed, cues)
    M = theme(seed, categories) if seed else DEFAULT; D, BEAT = M['root'], M['beat']
    N = int(total * SR) + SR; T = np.arange(N) / SR
    music = np.zeros(N); sfx = np.zeros(N)
    first = scene_starts[1] if len(scene_starts) > 1 else 3.0
    # drone (D + A), swells after the opening
    dr = np.sin(2 * np.pi * D / 2 * T) * 0.5 + np.sin(2 * np.pi * D * M['fifth'] * T) * 0.25 + np.sin(2 * np.pi * D * T) * 0.15
    dr *= 1 + 0.15 * np.sin(2 * np.pi * M['swell'] * T)
    g = np.clip(T / 4, 0, 1) * (0.4 + 0.6 * np.clip((T - first + 1) / 2, 0, 1)) * np.clip((total - T) / 2.5, 0, 1)
    music += dr * g * 0.22
    # melody: sparse and high at first, fuller after the opening
    def melody(start, until, gain):
        if M['match']:   # every lead instrument as loud as the oud of the first soundtrack
            x = note(M['lead'], D * 2, 1.0); gain *= 0.0535 / (np.sqrt(np.mean(x[:int(0.9 * SR)] ** 2)) + 1e-9)
        t = start
        while t < until:
            for deg, dur in M['melody']:
                if t >= until: break
                _put(music, note(M['lead'], D * 2 * M['scale'][deg], dur * BEAT), t, gain); t += dur * BEAT
    melody(0.8, first - 0.3, 0.13)
    melody(first - 0.2, total - 2.0, 0.18)
    _put(music, pluck(D, 3.5), total - 3.2, 0.3)
    # frame drum
    if M['drum']:
        a = rhythm_from if rhythm_from is not None else first
        b = rhythm_to if rhythm_to is not None else (scene_starts[-1] if len(scene_starts) > 2 else total - 3)
        t = a
        while t < b:
            for off, kind in M['drum']:
                x = t + off * BEAT
                if x < b and not any(p <= x < q for p, q in calm): _put(music, dum() if kind == 'D' else tak(), x, 0.5 if kind == 'D' else 0.11)
            t += 4 * BEAT
        for h in hits:
            for q in range(4): _put(music, tak(), h - 0.6 + q * 0.15, 0.18)
            _put(music, dum(), h, 0.9)
    for b_ in booms: _put(music, boom(), b_ - 0.1, 0.9)
    if cues is not None:
        hold = np.ones(N)
        for q in quiet: hold = np.minimum(hold, np.where(T < q, np.clip((q - 0.55 - T) / 0.9, 0.04, 1), 1))   # silence, then the moment itself
        if seed: music += pads(N, M, total - 1.5) * np.clip(T / 2, 0, 1) * np.clip((total - T) / 2.5, 0, 1) * 0.03
        music = fx.reverb(music * hold, 2.2, 0.30)[:N]
        air = fx.ambience(N, place, int(hashlib.sha256((seed or '').encode()).hexdigest()[:6], 16))
        open_ = 0.45 + 0.55 * np.clip((first + 1 - T) / 2.5, 0, 1)        # clearly heard at the start, then under the story
        air *= (open_ * np.clip(T / 1.2, 0, 1) * np.clip((total - T) / 2.5, 0, 1))[:, None]
        return music * 0.55 + air * {'coast': 0.26, 'city': 0.16}.get(place, 0.24) + fx.cue_track(N, cues) * 0.62
    # desert wind under the opening
    wg = (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * T + 1)) * np.clip(T / 1.5, 0, 1) * np.clip((first + 1.5 - T) / 3, 0.12, 1)
    sfx += lowpass_noise(N, 180) * wg * 0.35
    for s in scene_starts[1:]: _put(sfx, whoosh(), s - 0.45, 0.22)
    return music * 0.55 + sfx * 0.6

def pads(N, M, end):
    """Soft held chords in the spot's own key and scale, changing every eight beats, under the tune."""
    out = np.zeros(N); step = 8 * M['beat']; r, t, k = M['root'] / 2, 0.0, 0
    while t < end:
        deg = (0, 3, 5, 4)[k % 4]; f0 = r * M['scale'][deg]; f0 = f0 / 2 if f0 > r * 1.55 else f0
        n = int((step + 2.4) * SR); T = np.arange(n) / SR; x = np.zeros(n)
        for f, v in ((f0, 1), (r * M['scale'][(deg + 4) % 7], .55), (r * 2, .3)):
            for d in (-.0025, 0, .003):
                for h, q in ((1, 1), (2, .3), (3, .1)): x += v * q * np.sin(2 * np.pi * f * (1 + d) * h * T + f * h + d * 900)
        _put(out, x * np.clip(T / 1.7, 0, 1) * np.clip((T[-1] - T) / 1.7, 0, 1), t - .8, 1); t += step; k += 1
    return out

def polish(segs, total):
    """The voice as from a studio microphone: a little warmth and clearness, the loud and the quiet words closer together."""
    import tempfile
    x = np.zeros(int((total + 1) * SR), np.float32)
    for st, a in segs: _put(x, a, st, 1.0)
    with tempfile.TemporaryDirectory() as d:
        sf.write(d + '/a.wav', x, SR, subtype='FLOAT')
        r = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', d + '/a.wav', '-af', 'highpass=f=70,equalizer=f=170:t=q:w=1:g=2,equalizer=f=420:t=q:w=1.2:g=-1.5,equalizer=f=4200:t=q:w=1:g=1.5,'
                            'acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2', '-c:a', 'pcm_f32le', d + '/b.wav'], capture_output=True)
        return segs if r.returncode else [(0.0, sf.read(d + '/b.wav', dtype='float32')[0])]

LOUD = -14.0     # LUFS, the level YouTube plays videos at: louder is turned down there, quieter stays quiet
def loudness(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True)
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr)
    return float(m[-1]) if m else None

def mix(out_path, voice_segments, total, bed):
    """voice_segments: [(start_seconds, float32 audio)]. Ducks `bed` (mono or stereo) under the voice, brings the mix to
    YouTube's level and writes a stereo wav."""
    if bed.ndim == 1: bed = np.stack([bed, bed], 1)
    N = len(bed); voice = np.zeros(N, np.float32)
    for st, a in voice_segments: _put(voice, a, st, 1.0)
    pk = np.abs(voice).max() or 1; voice *= 0.85 / pk
    env = np.abs(voice).astype(np.float64); w = int(0.25 * SR)
    c = np.cumsum(np.concatenate([[0], env])); sm = (c[w:] - c[:-w]) / w
    sm = np.concatenate([np.zeros(w // 2), sm, np.zeros(N - len(sm) - w // 2)])[:N]
    sm = np.clip(sm / (sm.max() * 0.25 + 1e-9), 0, 1)
    out = voice[:, None] + bed * (1 - 0.64 * sm)[:, None]
    T = np.arange(N) / SR
    out *= (np.clip(T / 0.3, 0, 1) * np.clip((total - T) / 0.8, 0, 1))[:, None]
    gain = 1.25
    for _ in range(3):       # soft limiter; the gain is adjusted until the whole film measures LOUD
        y = np.tanh(out * gain) * 0.84
        sf.write(str(out_path), y.astype(np.float32), SR, subtype='PCM_16')
        got = loudness(out_path)
        if got is None or abs(LOUD - got) < 0.4: break
        gain = min(3.0, gain * 10 ** ((LOUD - got) / 20))
    return out_path
