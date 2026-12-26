"""Sound for the history Short: a soft music bed made in code (pad, plucked arpeggio, bass, light beat; no recordings),
Earshot card sounds (sfx-earshot/, see CREDITS.md) and the mix: voice at -16 LUFS, music about 13 dB under it and pushed
down further while the voice speaks (sidechain ducking), card sounds at a fixed quiet level.
Same music and mix as the Iqamly video bot (recbot/look.py), so both channels sound alike.
"""
import os, subprocess
import numpy as np


MOODS = [  # (name, root note Hz, chords as semitones from the root, bpm)
    ("warm", 220.00, [(0, 4, 7, 11), (-3, 0, 4, 7), (-7, -3, 0, 4), (-5, -1, 2, 7)], 92),     # A: Imaj7 vi IV V
    ("calm", 196.00, [(0, 4, 7, 14), (-5, -1, 2, 7), (-3, 0, 4, 9), (-7, -3, 0, 5)], 88),     # G
    ("bright", 246.94, [(0, 4, 7, 12), (5, 9, 12, 16), (-3, 0, 4, 7), (7, 11, 14, 19)], 96),  # B: I IV vi V
    ("soft", 174.61, [(0, 3, 7, 10), (-4, 0, 3, 7), (-2, 2, 5, 9), (-7, -4, 0, 3)], 86),      # F minor-ish, gentle
]


def _mood(seed):
    import zlib
    return MOODS[zlib.crc32(str(seed).encode("utf-8")) % len(MOODS)] if seed is not None else MOODS[0]


def music(path, seconds, sr=44100, seed=None):
    """Write a stereo WAV music bed of `seconds`. The beat comes in after 2 bars and leaves for the last 2 bars."""
    import wave
    name, root, prog, bpm = _mood(seed)
    beat = 60.0 / bpm; bar = 4 * beat
    n = int((seconds + 2) * sr); L = np.zeros(n, np.float32); R = np.zeros(n, np.float32)
    rng = np.random.default_rng(7)
    nb = int(seconds // bar) + 2

    def put(buf, t0, sig):
        i0 = int(t0 * sr)
        if i0 >= n: return
        j = min(n, i0 + len(sig)); buf[i0:j] += sig[: j - i0]

    def tone(f, dur, decay, h=(1, .3, .1), detune=0.0):
        tt = np.arange(int(dur * sr)) / sr
        env = np.minimum(1, tt / 0.006) * np.exp(-tt * decay)
        s = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt * (1 + detune)) for k, a in enumerate(h))
        return (s * env).astype(np.float32)

    for b in range(nb):
        t0 = b * bar; ch = prog[b % len(prog)]
        beat_on = 2 <= b < max(2, int(seconds // bar) - 1)
        # pad: whole bar, slow attack, two slightly detuned voices for width
        tt = np.arange(int((bar + 1.2) * sr)) / sr
        env = np.minimum(1, tt / 0.8) * np.minimum(1, np.maximum(0, (bar + 1.2 - tt) / 1.0))
        for s in ch[:3]:
            f = root * 2 ** (s / 12)
            put(L, t0, (np.sin(2 * np.pi * f * tt) + .2 * np.sin(4 * np.pi * f * tt)) * env * .05)
            put(R, t0, (np.sin(2 * np.pi * f * 1.003 * tt) + .2 * np.sin(4 * np.pi * f * 1.003 * tt)) * env * .05)
        # plucked arpeggio: 8th notes up and down the chord, one octave up, panned left/right
        pat = [0, 1, 2, 3, 2, 1, 2, 3]
        for e in range(8):
            f = root * 2 * 2 ** (ch[pat[e]] / 12); s = tone(f, beat * 1.6, 5.5, (1, .45, .18, .06)) * (.10 if e % 2 == 0 else .075)
            pan = .5 + (.25 if e % 2 else -.25); put(L, t0 + e * beat / 2, s * (1 - pan) * 2); put(R, t0 + e * beat / 2, s * pan * 2)
        # bass: root on beats 1 and 3
        fb_ = root / 2 * 2 ** (ch[0] / 12)
        for q in (0, 2):
            s = tone(fb_, beat * 1.8, 2.2, (1, .25)) * .16; put(L, t0 + q * beat, s); put(R, t0 + q * beat, s)
        if beat_on:
            for q in range(4):   # soft kick on 1 and 3, a lighter one on 2 and 4
                kt = np.arange(int(.22 * sr)) / sr; fk = 52 + 70 * np.exp(-kt * 30)
                k = np.sin(2 * np.pi * np.cumsum(fk) / sr) * np.exp(-kt * 16) * (.28 if q % 2 == 0 else .14)
                put(L, t0 + q * beat, k); put(R, t0 + q * beat, k)
            for e in range(8):   # shaker on the 8ths, louder off-beat
                m = int(.05 * sr); sh = rng.standard_normal(m).astype(np.float32)
                sh = np.diff(sh, prepend=0) * np.exp(-np.arange(m) / sr * 70) * (.035 if e % 2 else .018)
                put(L, t0 + e * beat / 2 + .006, sh * .8); put(R, t0 + e * beat / 2, sh)
    # simple room: two short echoes, a little stereo spread
    for buf, d, g in ((L, .113, .22), (R, .127, .22), (L, .241, .12), (R, .263, .12)):
        k = int(d * sr); buf[k:] += buf[:-k] * g
    out = np.stack([L, R], 1)[: int(seconds * sr)]
    fade_in, fade_out = int(1.2 * sr), int(2.5 * sr)
    out[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]; out[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    out /= max(1e-6, np.abs(out).max()) * 1.12
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out * 32767).astype(np.int16).tobytes())
    return name


SFX_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx-earshot")


def sfx_track(events, total, path, sr=48000):
    """events: [(seconds, name)] → mono WAV with each sound (assets/sfx/<name>.wav, made with Earshot) in place.
    Returns False when there is nothing to add."""
    import wave
    out = np.zeros(int((total + 1) * sr), np.float32); cache = {}; n = 0
    for at, name in events:
        if name not in cache:
            p = os.path.join(SFX_DIR, name + ".wav")
            if not os.path.exists(p): cache[name] = None; continue
            with wave.open(p) as w: cache[name] = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        s = cache[name]
        if s is None or at < 0 or at >= total: continue
        i = int(at * sr); j = min(len(out), i + len(s)); out[i:j] += s[: j - i]; n += 1
    if not n: return False
    out = out[: int(total * sr)]
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
    return True


def mix(voice_wav, total, out, work, seed=None, sfx=None):
    """Voice at -16 LUFS. Music bed at -29 LUFS (about 13 dB under the voice), and while the voice speaks the music
    is pushed down about 9 dB more (sidechain ducking): about 27 dB under the voice while it speaks (as quiet as
    before), about 18 dB under it in the pauses, so it fills the gaps but never covers a word."""
    m = os.path.join(work, "music.wav"); music(m, total, seed=seed)
    fx = os.path.join(work, "sfx.wav"); has_fx = bool(sfx) and sfx_track(sfx, total, fx)
    # card sounds go in last, at a fixed quiet level (about 14 dB under the voice) and are not ducked
    fxin = ["-i", fx] if has_fx else []
    if voice_wav:
        fl = (f"[0:a]aresample=48000,apad,atrim=0:{total:.3f},loudnorm=I=-16:TP=-1.5,asplit=2[v][sc];"
              f"[1:a]aresample=48000,loudnorm=I=-29:TP=-3,atrim=0:{total:.3f}[m0];"
              f"[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=60:release=600:makeup=1[m];")
        fl += (f"[2:a]aresample=48000,volume=0.22,apad,atrim=0:{total:.3f}[f];[v][m][f]amix=inputs=3:normalize=0," if has_fx else "[v][m]amix=inputs=2:normalize=0,")
        fl += "alimiter=limit=0.95,aresample=48000[o]"
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-i", voice_wav, "-i", m, *fxin, "-filter_complex", fl, "-map", "[o]", "-ac", "2", "-c:a", "aac", "-b:a", "192k", out]
    else:
        fl = f"[0:a]aresample=48000,loudnorm=I=-24,atrim=0:{total:.3f}[m];"
        fl += (f"[1:a]aresample=48000,volume=0.3,apad,atrim=0:{total:.3f}[f];[m][f]amix=inputs=2:normalize=0,aresample=48000[o]" if has_fx else "[m]aresample=48000[o]")
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-i", m, *fxin, "-filter_complex", fl, "-map", "[o]", "-ac", "2", "-c:a", "aac", "-b:a", "192k", out]
    subprocess.run(cmd, check=True)
