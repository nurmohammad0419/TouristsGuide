"""Reads the GitHub issue (and the newest comment) that Studio wrote and turns it into job settings.

Issue body lines (any order):   job: history | spot      country: saudi-arabia | turkey | uae | egypt  (history only)      spot: <spot-id>      format: wide | short | both
                                voice: george | lewis | michael | adam | onyx | fenrir   (old: norman | john | joe | bryce)          speed: 1.2         photos: 1,3
                                media: none | upload-...  (release in this repo with uploaded photos and clips)
An edited narration can come in a fenced block:   ```script  [ ["intro", ["..."]], ... ]  ```
A later comment can change any of these; a comment that says "again" / "আবার" just runs the job again.
"""
import json, os, re, sys

ev = json.load(open(sys.argv[1], encoding='utf-8'))
issue = ev['issue']; comment = ev.get('comment')
out = {}

def read(text):
    for line in (text or '').splitlines():
        m = re.match(r'^\s*(job|spot|country|format|voice|speed|photos|media)\s*:\s*(\S.*?)\s*$', line, re.I)
        if m: out[m.group(1).lower()] = m.group(2)

read(issue.get('body'))
blocks = re.findall(r'```script\s*\n(.*?)```', issue.get('body') or '', re.S)
run = ev.get('action') == 'opened'
if comment:
    if comment.get('user', {}).get('type') == 'Bot': run = False
    else:
        c = comment.get('body') or ''
        read(c)
        blocks += re.findall(r'```script\s*\n(.*?)```', c, re.S)
        run = bool(re.search(r'আবার|again|^\s*(job|spot|country|format|voice|speed|photos|media)\s*:|```script', c, re.I | re.M))

job = out.get('job', 'spot' if out.get('spot') else 'history').lower()
ok = {'job': job in ('history', 'spot'),
      'spot': job != 'spot' or bool(re.fullmatch(r'[a-z0-9-]{2,80}', out.get('spot', ''))),
      'country': out.get('country', 'saudi-arabia') in ('saudi-arabia', 'turkey', 'uae', 'egypt'),
      'format': out.get('format', 'both') in ('wide', 'short', 'both'),
      'voice': out.get('voice', 'george') in ('george', 'lewis', 'michael', 'adam', 'onyx', 'fenrir', 'norman', 'john', 'joe', 'bryce'),
      'speed': bool(re.fullmatch(r'(0\.[89]|1(\.\d)?|2(\.0)?)', out.get('speed', '1.2'))),
      'photos': bool(re.fullmatch(r'[\d, ]{0,20}|all', out.get('photos', ''))),
      'media': bool(re.fullmatch(r'none|upload-\d{10,16}-[a-z0-9]{4,12}', out.get('media', 'none')))}
bad = [k for k, v in ok.items() if not v]
os.makedirs('req', exist_ok=True)
script = ''
if blocks:
    try:
        data = json.loads(blocks[-1])
        assert isinstance(data, list) and all(isinstance(x, list) and len(x) == 2 and isinstance(x[1], list) for x in data)
        json.dump(data, open('req/script.json', 'w', encoding='utf-8'), ensure_ascii=False)
        script = 'req/script.json'
    except Exception:
        bad.append('script')
with open(os.environ.get('GITHUB_OUTPUT', '/dev/stdout'), 'a') as f:
    f.write(f"run={'true' if run else 'false'}\n")
    f.write(f"bad={','.join(bad)}\n")
    f.write(f"job={job}\nspot={out.get('spot', '')}\ncountry={out.get('country', 'saudi-arabia')}\nformat={out.get('format', 'both')}\n")
    f.write(f"voice={out.get('voice', 'george')}\nspeed={out.get('speed', '1.2')}\nphotos={re.sub(r'[^0-9,]', '', out.get('photos', ''))}\nscript={script}\n")
    f.write(f"media={'' if out.get('media', 'none') == 'none' or 'media' in bad else out['media']}\n")
