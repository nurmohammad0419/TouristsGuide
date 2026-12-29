"""Tells how far a video is, for the bot and Studio. Does nothing unless PROGRESS_DIR is set.
Each part writes one small file, <label>-<stage>.json = {"done": n, "total": n}; the bot (studio/bot/progress.py) reads them."""
import json, os, time
from pathlib import Path

DIR = os.environ.get('PROGRESS_DIR')
_p = {}
def _write(key):
    try:
        p = _p[key]; p[2] = time.time(); d = Path(DIR); d.mkdir(parents=True, exist_ok=True)
        f = d / f'{key[1]}-{key[0]}.json'; tmp = f.with_suffix(f'.{os.getpid()}.tmp')
        tmp.write_text(json.dumps({'done': p[0], 'total': p[1]})); os.replace(tmp, f)
    except OSError: pass            # a full disk or the like must not stop the video here
def begin(stage, label, total):
    """stage: 'voice' (sentences) or 'draw' (frames); label: 'wide', 'short' or 'all'."""
    if DIR: _p[stage, label] = [0, max(1, int(total)), 0]; _write((stage, label))
def tick(stage, label=None, n=1):
    if not DIR: return
    for key, p in _p.items():
        if key[0] == stage and label in (None, key[1]):
            p[0] = min(p[1], p[0] + n)
            if p[0] >= p[1] or time.time() - p[2] > 3: _write(key)
