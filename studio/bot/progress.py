"""Shows on the issue how far the video is (Studio reads the same comment).
progress.py say <percent> <stage>   one update        progress.py watch   an update every 20 seconds while the video is made
Needs CID (the comment's id), GITHUB_REPOSITORY and GH_TOKEN. A problem here never stops the video."""
import json, os, subprocess, sys, time
from pathlib import Path

DIR = Path(os.environ.get('PROGRESS_DIR') or 'progress')
STAGES = {'prep': 'প্রস্তুতি', 'voice': 'কণ্ঠ তৈরি', 'draw': 'ভিডিও আঁকা', 'send': 'ফাইল জমা'}
bn = lambda n: str(n).translate(str.maketrans('0123456789', '০১২৩৪৫৬৭৮৯'))

def text(p):
    eta = f' · আর প্রায় {bn(max(1, round(p["eta"] / 60)))} মিনিট' if p.get('eta') else ''
    return f'⏳ ভিডিও তৈরি হচ্ছে — {bn(p["pct"])}% · {STAGES[p["stage"]]}{eta}\n\n<!-- progress {json.dumps(p)} -->'
def post(p):
    if not os.environ.get('CID'): return
    try:
        subprocess.run(['gh', 'api', '-X', 'PATCH', f'repos/{os.environ["GITHUB_REPOSITORY"]}/issues/comments/{os.environ["CID"]}', '-f', 'body=' + text(p), '--silent'], timeout=30, check=False)
    except Exception as x: print('progress not sent:', str(x)[:100])

def parts(stage):
    out = {}
    for f in DIR.glob(f'*-{stage}.json'):
        try: d = json.loads(f.read_text()); out[f.name.rsplit('-', 1)[0]] = (int(d['done']), max(1, int(d['total'])))
        except (OSError, ValueError, KeyError): pass
    return out
def measure(fmt, job, state, now):
    """10 % is getting ready, 10-25 the voice, 25-95 the pictures. state remembers the highest percent and the drawing speed."""
    voice, draw = parts('voice'), parts('draw')
    v = sum(a for a, _ in voice.values()) / sum(b for _, b in voice.values()) if voice else 0
    guess = {'wide': 11000, 'short': 1800} if job == 'history' else {'wide': 2400, 'short': 1500}     # frames, until the real number is known
    want = {k: draw.get(k, (0, g)) for k, g in guess.items() if fmt in (k, 'both')}
    done, total = sum(a for a, _ in want.values()), sum(b for _, b in want.values())
    pct = 10 + 15 * v + 70 * (done / total if total else 0)
    p = {'stage': 'draw' if draw or v >= 1 else 'voice' if voice else 'prep', 'pct': max(state.get('pct', 0), min(95, int(pct)))}
    state['pct'] = p['pct']
    if draw: p['parts'] = {k: int(100 * a / b) for k, (a, b) in want.items()}
    if done:
        t0, d0 = state.setdefault('from', (now, done))
        if now - t0 >= 40 and done > d0: p['eta'] = int((total - done) * (now - t0) / (done - d0)) + 30
    return p
def watch():
    state, last = {}, None
    while True:
        p = measure(os.environ.get('FORMAT') or 'both', os.environ.get('JOB'), state, time.time())
        if p != last: post(p); last = p
        time.sleep(20)

if __name__ == '__main__':
    if sys.argv[1] == 'watch': watch()
    else: post({'stage': sys.argv[3], 'pct': int(sys.argv[2])})
