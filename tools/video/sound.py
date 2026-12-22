"""GoSpotGuide video sound: narration with Kokoro TTS and an original soundtrack made in code.

Kokoro (Apache 2.0 model, free, runs offline) reads the narration. The music and sound effects are generated here
(no third-party recordings): a low drone, oud-like plucked strings in a Hijaz-style scale, a frame-drum rhythm,
desert wind at the start, a "whoosh" at each scene change and a deep hit for big moments. Music and effects dip
automatically while the voice speaks. Islamic places (sacred=True) get no musical instruments at all: only a soft,
slowly breathing ambient air bed and gentle transitions.
"""
import numpy as np, soundfile as sf
from pathlib import Path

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
    a, _ = _kokoro.create(text, voice=vid, speed=rate, lang=lang)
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

def ambient(total, scene_starts):
    """No instruments, no tones: soft air that swells slowly, with quiet transitions between scenes."""
    N = int(total * SR) + SR; T = np.arange(N) / SR
    air = lowpass_noise(N, 420, seed=3) * 0.6 + lowpass_noise(N, 120, seed=5) * 0.4
    g = (0.75 + 0.25 * np.sin(2 * np.pi * 0.05 * T)) * np.clip(T / 3, 0, 1) * np.clip((total - T) / 3, 0, 1)
    bed = air * g * 0.22
    for s in scene_starts[1:]: _put(bed, whoosh(), s - 0.45, 0.10)
    return bed

def soundtrack(total, scene_starts, rhythm_from=None, rhythm_to=None, booms=(), hits=(), sacred=False):
    """Music + effects for a video of `total` seconds.
    scene_starts: times of scene changes (a whoosh just before each, from the second one on).
    rhythm_from/to: when the frame drum plays (default: second scene to the last scene). booms: deep swells (title
    moments). hits: drum accents (big facts). sacred=True: no instruments at all (Islamic places), see ambient()."""
    if sacred: return ambient(total, scene_starts)
    calm = False
    N = int(total * SR) + SR; T = np.arange(N) / SR
    music = np.zeros(N); sfx = np.zeros(N)
    first = scene_starts[1] if len(scene_starts) > 1 else 3.0
    # drone (D + A), swells after the opening
    dr = np.sin(2 * np.pi * D / 2 * T) * 0.5 + np.sin(2 * np.pi * D * 3 / 4 * T) * 0.25 + np.sin(2 * np.pi * D * T) * 0.15
    dr *= 1 + 0.15 * np.sin(2 * np.pi * 0.11 * T)
    g = np.clip(T / 4, 0, 1) * (0.4 + 0.6 * np.clip((T - first + 1) / 2, 0, 1)) * np.clip((total - T) / 2.5, 0, 1)
    music += dr * g * 0.22
    # oud melody: sparse and high at first, fuller after the opening
    def melody(start, until, gain):
        t = start
        while t < until:
            for deg, dur in MELODY:
                if t >= until: break
                _put(music, pluck(D * 2 * SCALE[deg]), t, gain); t += dur * BEAT
    melody(0.8, first - 0.3, 0.13)
    melody(first - 0.2, total - 2.0, 0.12 if calm else 0.18)
    _put(music, pluck(D, 3.5), total - 3.2, 0.3)
    # frame drum
    if not calm:
        a = rhythm_from if rhythm_from is not None else first
        b = rhythm_to if rhythm_to is not None else (scene_starts[-1] if len(scene_starts) > 2 else total - 3)
        t = a
        while t < b:
            for off, kind in [(0, 'D'), (1.0, 'T'), (1.5, 'T'), (2.0, 'D'), (3.0, 'T')]:
                x = t + off * BEAT
                if x < b: _put(music, dum() if kind == 'D' else tak(), x, 0.5 if kind == 'D' else 0.11)
            t += 4 * BEAT
        for h in hits:
            for q in range(4): _put(music, tak(), h - 0.6 + q * 0.15, 0.18)
            _put(music, dum(), h, 0.9)
    for b_ in booms: _put(music, boom(), b_ - 0.1, 0.7 if calm else 0.9)
    # desert wind under the opening
    wg = (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * T + 1)) * np.clip(T / 1.5, 0, 1) * np.clip((first + 1.5 - T) / 3, 0.12, 1)
    sfx += lowpass_noise(N, 180) * wg * 0.35
    for s in scene_starts[1:]: _put(sfx, whoosh(), s - 0.45, 0.22)
    return music * 0.55 + sfx * 0.6

def mix(out_path, voice_segments, total, bed):
    """voice_segments: [(start_seconds, float32 audio)]. Ducks `bed` under the voice and writes a wav."""
    N = len(bed); voice = np.zeros(N, np.float32)
    for st, a in voice_segments: _put(voice, a, st, 1.0)
    pk = np.abs(voice).max() or 1; voice *= 0.85 / pk
    env = np.abs(voice).astype(np.float64); w = int(0.25 * SR)
    c = np.cumsum(np.concatenate([[0], env])); sm = (c[w:] - c[:-w]) / w
    sm = np.concatenate([np.zeros(w // 2), sm, np.zeros(N - len(sm) - w // 2)])[:N]
    sm = np.clip(sm / (sm.max() * 0.25 + 1e-9), 0, 1)
    out = voice + bed * (1 - 0.55 * sm)
    T = np.arange(N) / SR
    out *= np.clip(T / 0.3, 0, 1) * np.clip((total - T) / 0.8, 0, 1)
    out = np.tanh(out * 1.25) * 0.92
    sf.write(str(out_path), out.astype(np.float32), SR, subtype='PCM_16')
    return out_path
