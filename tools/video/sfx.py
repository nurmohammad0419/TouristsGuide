"""Documentary sound effects and place ambience for the spot videos, made in code (no recordings).

ambience(): the air of the place under the whole film: desert wind, sea waves by the coast, a soft hum in the city.
CUES: short effects laid on the picture: transitions, the map flight, the name reveal, years, cards.
Every effect returns stereo float arrays (n, 2). sacred places use only SOFT cues (moving air, no hits or tones).
"""
import numpy as np

SR = 24000
_c = {}

def _noise(n, lo, hi, seed):
    """Noise between lo and hi Hz with soft edges, peak 1."""
    X = np.fft.rfft(np.random.default_rng(seed).normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR)
    X *= 1 / (1 + (f / hi) ** 4) * (f / lo) ** 2 / (1 + (f / lo) ** 2) / np.sqrt(np.maximum(f, 30) / 30)
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)

def _slow(n, sec, seed):
    """A smooth random curve 0..1 that wanders over about `sec` seconds (gusts)."""
    k = max(4, int(n / SR / sec) + 3); v = np.random.default_rng(seed).uniform(0, 1, k)
    x = np.linspace(0, k - 1.001, n); i = x.astype(int); u = x - i; u = u * u * (3 - 2 * u)
    return v[i] * (1 - u) + v[i + 1] * u

def pan(x, a, b=None):
    """Mono -> stereo; a, b = position at start and end (-1 left .. 1 right)."""
    p = (np.linspace(a, a if b is None else b, len(x)) + 1) * np.pi / 4
    return np.stack([x * np.cos(p), x * np.sin(p)], 1) * 1.2

def reverb(x, sec=2.0, wet=0.3, seed=5):
    """A large quiet space around the sound. x: (n,) or (n, 2)."""
    if x.ndim == 1: x = np.stack([x, x], 1)
    n = int(sec * SR); t = np.arange(n) / SR; N = len(x) + n; L = 1 << int(np.ceil(np.log2(N)))
    out = np.zeros((N, 2)); out[:len(x)] = x * (1 - wet * 0.4)
    for c in (0, 1):
        ir = _noise(n, 120, 3200, seed + c) * np.exp(-t * 6.9 / sec) * np.clip(t / 0.012, 0, 1); ir /= np.sqrt((ir ** 2).sum())
        out[:, c] += np.fft.irfft(np.fft.rfft(x[:, c], L) * np.fft.rfft(ir, L), L)[:N] * wet
    return out

def put(buf, s, t, g=1.0):
    i = int(t * SR)
    if i < 0: s = s[-i:]; i = 0
    j = min(len(buf), i + len(s))
    if i < j: buf[i:j] += s[:j - i] * g

# ---------- effects: each one is (sound, seconds from its start to the moment it belongs to) ----------
def _sweep(seed, dur, lo, hi, peak):
    n = int(dur * SR); u = np.arange(n) / n
    env = np.where(u < peak, (u / peak) ** 2.2, (np.clip(1 - u, 0, 1) / (1 - peak)) ** 1.8)
    bright = np.exp(-((u - peak) / 0.22) ** 2)
    x = _noise(n, lo, hi * 0.35, seed) * env + _noise(n, lo * 3, hi, seed + 1) * env * bright * 0.7
    d = 1 if seed % 2 else -1
    return reverb(pan(x / np.abs(x).max(), -0.7 * d, 0.7 * d), 1.4, 0.22), dur * peak

def soft(i=0): return _sweep(20 + i, 1.3, 90, 900, 0.5)            # moving air
def sweep(i=0): return _sweep(40 + i, 1.1, 140, 2600, 0.55)        # chapter change
def sand(i=0):
    """Sand running over stone."""
    n = int(1.7 * SR); u = np.arange(n) / n; r = np.random.default_rng(60 + i)
    grains = np.repeat(r.uniform(0, 1, n // 40 + 1) ** 3, 40)[:n]
    x = _noise(n, 1500, 8000, 61 + i) * (0.35 + 0.65 * grains) * np.sin(np.pi * u) ** 1.5
    x = x / np.abs(x).max() * 0.6 + _noise(n, 80, 500, 62 + i) * np.sin(np.pi * u) ** 2 * 0.5
    d = 1 if i % 2 else -1
    return reverb(pan(x, -0.8 * d, 0.8 * d), 1.2, 0.18), 0.8
def riser(i=0):
    """Air that gathers and stops: the held breath before the name."""
    n = int(2.4 * SR); u = np.arange(n) / n
    x = _noise(n, 80, 500, 70) * u ** 2 + _noise(n, 400, 2200, 71) * u ** 3.5 * 0.8 + _noise(n, 2000, 7000, 72) * u ** 6 * 0.5
    x *= np.clip((1 - u) / 0.02, 0, 1); return pan(x / np.abs(x).max(), 0), 2.4
def impact(i=0):
    n = int(2.2 * SR); t = np.arange(n) / SR; f = 34 + 46 * np.exp(-t * 7)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.4) * np.clip(t / 0.006, 0, 1)
    x += _noise(n, 60, 700, 80) * np.exp(-t * 9) * 0.5
    return reverb(x / np.abs(x).max(), 3.0, 0.35), 0.0
def year(i=0):
    """A low, short stone knock with a brush of dust: a date lands on the timeline."""
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(62 + 60 * np.exp(-t * 30)) / SR) * np.exp(-t * 9) + _noise(n, 300, 1800, 90 + i) * np.exp(-t * 38) * 0.6
    x += _noise(n, 1200, 6000, 95 + i) * np.exp(-t * 7) * np.clip(t / 0.05, 0, 1) * 0.10
    return reverb(x / np.abs(x).max(), 1.8, 0.28), 0.0
def pin(i=0):
    n = int(1.6 * SR); t = np.arange(n) / SR
    x = sum(g * np.sin(2 * np.pi * f * t) * np.exp(-t * q) for f, g, q in ((587.3, 1, 5), (880, .5, 6), (1761, .15, 11))) * np.clip(t / 0.004, 0, 1)
    x += np.sin(2 * np.pi * np.cumsum(70 + 50 * np.exp(-t * 30)) / SR) * np.exp(-t * 10) * 1.1
    return reverb(x / np.abs(x).max(), 2.0, 0.3), 0.0
def tick(i=0):
    n = int(0.12 * SR); t = np.arange(n) / SR; f = 760 + 60 * (i % 3)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 60) + _noise(n, 900, 5000, 99) * np.exp(-t * 160) * 0.5
    return reverb(pan(x / np.abs(x).max(), -0.25), 0.7, 0.2), 0.0
def train(i=0):
    """A steam engine passing far away (Hejaz Railway stations)."""
    n = int(8 * SR); t = np.arange(n) / SR; x = np.zeros(n); at, k = 0.0, 0
    while at < 7.6:
        m = int(0.26 * SR); tt = np.arange(m) / SR
        s = _noise(m, 90, 1300, 110 + k % 8) * np.exp(-tt * 15) * np.clip(tt / 0.012, 0, 1) * (1.0 if k % 4 == 0 else 0.62)
        j = int(at * SR); e = min(n, j + m); x[j:e] += s[:e - j]; at += 0.42 - 0.14 * min(1, at / 6); k += 1
    x += _noise(n, 40, 160, 119) * 0.18
    x *= np.sin(np.pi * np.clip(t / 8, 0, 1)) ** 1.3
    return reverb(pan(x / np.abs(x).max(), -0.8, 0.8), 2.6, 0.45), 0.0

FX = {'soft': (soft, .30), 'sweep': (sweep, .30), 'sand': (sand, .34), 'riser': (riser, .30), 'impact': (impact, .95), 'year': (year, .50),
      'pin': (pin, .30), 'tick': (tick, .10), 'train': (train, .30)}
SOFT = {'soft': 'soft', 'sweep': 'soft', 'sand': 'soft', 'riser': 'soft'}     # what a sacred place may use, and as what; all else is silent

def cue_track(N, cues, sacred=False):
    """cues: [(seconds, kind)] -> stereo track of N samples."""
    out = np.zeros((N, 2)); seen = {}
    for t, kind in sorted(cues):
        if sacred:
            kind = SOFT.get(kind)
            if not kind: continue
        i = seen[kind] = seen.get(kind, -1) + 1
        key = (kind, i % 4)
        if key not in _c: _c[key] = FX[kind][0](i % 4)
        s, at = _c[key]; put(out, s, t - at, FX[kind][1] * (0.6 if sacred else 1))
    return out

# ---------- the air of the place ----------
def ambience(N, place, seed=0):
    """Stereo bed for the whole video. place: 'desert', 'coast' or 'city'."""
    out = np.zeros((N, 2)); T = np.arange(N) / SR
    for c in (0, 1):
        s = seed + 10 * c
        if place == 'coast':
            r = np.random.default_rng(seed + 3); x = _noise(N, 60, 420, s + 1) * 0.22; t = -2.0
            wash = _noise(N, 250, 3800, s + 2); env = np.zeros(N)
            while t < N / SR:                                # one wave after another: slow rise, break, long hiss back
                d = r.uniform(6.5, 9.5); g = r.uniform(0.55, 1); u = np.clip((T - t) / d, 0, 1)
                env += g * np.where(u < 0.35, (u / 0.35) ** 2, np.clip((1 - u) / 0.65, 0, 1) ** 1.7); t += d * r.uniform(0.62, 0.8)
            x = x + wash * env * 0.55
        elif place == 'city':
            x = _noise(N, 45, 260, s + 1) * (0.7 + 0.3 * _slow(N, 6, s + 2)) * 0.75 + _noise(N, 300, 1500, s + 3) * _slow(N, 5, s + 4) ** 2 * 0.22
        else:
            g = _slow(N, 4.5, seed + 5) * 0.75 + _slow(N, 1.7, s + 6) * 0.25
            x = _noise(N, 60, 380, s + 1) * (0.35 + 0.65 * g) * 0.7 + _noise(N, 500, 1100, s + 2) * g ** 3 * 0.30 + _noise(N, 2500, 7000, s + 3) * g ** 3 * 0.10
        out[:, c] = x
    return out
