"""GoSpotGuide — one-spot explainer video, built from the spot's page data (YouTube 16:9 and Shorts 9:16).

Usage (from the repo root):
  python3 tools/video/render_spot.py --spot hegra                       # both formats -> tools/video/out/spot-hegra/
  python3 tools/video/render_spot.py --spot hegra --format short --voice joe --speed 1.3
  python3 tools/video/render_spot.py --spot hegra --script-only         # write the narration (script.json) and stop
  python3 tools/video/render_spot.py --spot hegra --script my.json      # use an edited narration
  python3 tools/video/render_spot.py --spot hegra --still 5 20          # preview frames only
  python3 tools/video/render_spot.py --spot hegra --pack                # covers and YouTube text only (publish.py), no video

Works for every country on the site (common.COUNTRIES); the country is found from the spot's id.
Every sentence comes from the spot's own fields in data/<country>/en.js. Pictures: the spot page's own photos (owner,
public domain / CC0, CC BY and CC BY-SA, credited on screen) and, with --media DIR, uploaded photos and video clips.
"""
import argparse, io, json, math, os, re, subprocess, sys, tempfile, time
from urllib.parse import quote, unquote
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from pathlib import Path
import numpy as np
from PIL import Image, ImageCms, ImageFilter, ImageOps
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import (HERE, ROOT, PHOTOS, NAVY, NAVY2, ACCENT, WHITE, MUTED, FLAG, GREEN, AMBER, F, AR, ease, inout, text, wrap, chip, cover,
                    subtitle as draw_sub, synth, layout, mix_audio, encode, write_srt, site_spots, site_media,
                    COUNTRIES, theme, country_of, outline, safe_photos, is_owner, is_visitor, credit_line, is_sharealike, licence_url, SA_NOTICE, VOICES, K, px, P, canvas, SD, FPS)
from sound import VOICE_NOTE
import film, progress, publish

ap = argparse.ArgumentParser()
ap.add_argument('--spot', required=True)
ap.add_argument('--format', default='both', choices=['wide', 'short', 'both'])
ap.add_argument('--voice', default=os.environ.get('VOICE') or 'george', choices=VOICES)
ap.add_argument('--speed', default=os.environ.get('SPEED') or '1.2')
ap.add_argument('--script')
ap.add_argument('--script-only', action='store_true')
ap.add_argument('--out')
ap.add_argument('--still', nargs='*', type=float)
ap.add_argument('--photos', help='comma list of photo numbers to use, e.g. 1,3 (numbered as on the spot page)')
ap.add_argument('--media', help='folder with extra photos and video clips (jpg, png, webp, mp4, mov), mixed with the page photos')
ap.add_argument('--pack', action='store_true', help='covers, titles, description, tags and subtitles only, no video')
A = ap.parse_args()

COUNTRY = country_of(A.spot); C = COUNTRIES[COUNTRY]
theme(COUNTRY, globals(), vars(film), vars(publish))
data = site_spots(COUNTRY)
BY_ID = {s['id']: s for s in data['spots']}
if A.spot not in BY_ID: raise SystemExit(f'unknown spot: {A.spot}')
S = BY_ID[A.spot]
all_media = site_media(COUNTRY)
REGIONS = {r['id']: r for r in data['regions']}
CATS = data.get('categories', {})
OUT = Path(A.out or HERE / 'out' / f'spot-{A.spot}'); OUT.mkdir(parents=True, exist_ok=True)
URL = f'https://gospotguide.com/{COUNTRY}/{A.spot}/'

# ---------- narration from the page ----------
def sentences(s):
    s = re.sub(r'\s+', ' ', s or '').strip()
    parts = re.split(r'(?<=[.!?])(?<!\bSt\.)(?<!\bDr\.)(?<!\bMt\.)(?<!\bNo\.)(?<!\bapprox\.)(?<!\be\.g\.)(?<!\bi\.e\.)\s+(?=[A-Z0-9"\'(])', s)
    return [p.strip() for p in parts if p.strip() and 'update this page' not in p and 'page will be updated' not in p]

def first_words(paras, max_words):
    out, n = [], 0
    for p in paras or []:
        for s in sentences(p):
            w = len(s.split())
            if out and n + w > max_words: return out
            out.append(s); n += w
            if n >= max_words: return out
    return out

def clause(s):
    s = (s or '').strip().rstrip('.')
    return s

def km(a, b):
    la, lo, la2, lo2 = map(math.radians, (*a, *b))
    return 6371 * 2 * math.asin(math.sqrt(math.sin((la2 - la) / 2) ** 2 + math.cos(la) * math.cos(la2) * math.sin((lo2 - lo) / 2) ** 2))

def short_name(s): return re.sub(r'\s*\([^)]*\)', '', s['name']).strip() or s['name']

def nearby():
    """Another place to visit close by: (spot, km in a straight line). Only places with an exact map pin and confirmed access."""
    if S.get('approx') or not S.get('coords'): return None
    words = lambda s: set(re.findall(r'[a-z]{4,}', short_name(s).lower()))
    out = []
    for o in data['spots']:
        if o['id'] == S['id'] or o.get('approx') or o.get('status') or not o.get('coords') or words(o) & words(S): continue
        k = km(S['coords'], o['coords'])
        if 1 <= k <= 40: out.append((not all_media.get(o['id']), k, o['id'], o))   # places with photos first: easier to look up
    return (min(out)[3], round(min(out)[1])) if out else None

KNOW = 'One thing to know first.'
def key_fact():
    """The one thing a visitor should know first: closed/unconfirmed access, then booking rules, then the first tip."""
    if S.get('status') and S.get('notice'): return first_words([S['notice']], 25)[0]
    note = (S.get('hours') or {}).get('note') or ''; tk = S.get('tickets') or {}
    for x in sentences(note):
        if re.search(r'\bbook|permit|in advance|not allowed|guide|only\b|women|\b4x4|four-wheel|bring|never|non-muslim', x, re.I): return x
    return next((x for x in sentences((S.get('tips') or [''])[0])), '')

def full_stop(x): return x if x[-1:] in '.!?' else x + '.'

def history_sources():
    """Where the researched history on this place's page comes from (tools/history-sources.json), when it is listed."""
    f = ROOT / 'tools' / 'history-sources.json'
    return (json.load(open(f, encoding='utf-8')).get(S['id']) or {}).get('sources') or [] if f.exists() else []
def every(paras): return [full_stop(x) for p in paras or [] for x in sentences(p)]
def groups(rows, n): return [rows[i:i + n] for i in range(0, len(rows), n)]

def build_script():
    name = S['name']; region = REGIONS.get(S.get('region'), {}).get('name', '')
    city = S.get('city') or ''
    where = f'in {city}, {region}' if city and city not in region else (f'in {region}' if region else f"in {C['the']}")
    if city.lower().startswith('near '): where = f'near {city[5:]}' + (f', {region}' if region else '')
    if COUNTRY != 'saudi-arabia':
        spot_in = 'near ' + city[5:] if city.lower().startswith('near ') else 'in ' + city if city else ''
        area = f'the {region} of ' if region.endswith('Region') else '' if not region or region in city else f'the emirate of {region}, in '
        where = ', '.join(x for x in (spot_in, f"in {area}{C['the']}") if x)
    short = re.sub(r'\s*\([^)]*\)', '', name).strip() or name
    # opening: the page's tagline as the hook, then the name as a beat of its own; the place follows
    intro = ([clause(S['tagline']) + '.'] if S.get('tagline') else []) + [f'This is {short}.' if S.get('status') else f'This is {short}: here is what to know before you visit.']
    # the long (wide) video leaves nothing out: the whole overview, the complete history, then every visiting detail on the page
    over = every(S.get('overview'))
    hist = [x for x in every(S.get('history')) if x not in over]
    story = [f'It lies {where}.'] + over + hist
    chunks = groups(story, 4)
    if len(chunks) > 1 and len(chunks[-1]) == 1:
        last = chunks.pop(); chunks[-1] += last
    faith = every(S.get('religious'))
    closed = S.get('status') == 'closed'
    today = every([S['notice']]) if S.get('status') and S.get('notice') else []
    hr = S.get('hours') or {}
    if hr.get('summary') and not closed: today.append(f"Opening hours: {clause(hr['summary'])}.")
    if not closed: today += [full_stop(x) for x in hr.get('details') or []]
    if hr.get('note'): today += [x for x in every([hr['note']]) if x not in today]
    if S.get('approx'): today.append('The map pin on our page is approximate, so ask locally or call ahead for the exact spot.')
    visit = []
    tk = S.get('tickets') or {}
    if tk.get('price'): visit.append(f"Tickets: {clause(tk['price'])}.")
    if not closed: visit += [('How to book: ' if tk.get('required') else 'How to visit: ') + x if i == 0 else x for i, x in enumerate(full_stop(x) for x in tk.get('how') or [])]
    ac = S.get('access')
    if ac: visit += [f'Access: {x}' if i == 0 else x for i, x in enumerate(every(ac if isinstance(ac, list) else [ac] if isinstance(ac, str) else [str(v) for v in ac.values()]))]
    if S.get('muslimsOnly') and not any('muslim' in x.lower() for x in visit): visit.append('Please note: only Muslims may enter this place.')
    bt, du = S.get('bestTime'), re.sub(r'(\d)\+ (\w+)', r'\1 \2 or more', S.get('duration') or '')
    if bt: visit.append(f'Best time to visit: {clause(bt)}.')
    if du: visit.append(f'Time needed: about {clause(du)}.')
    if S.get('dress'): visit.append(f"What to wear: {clause(S['dress'])}.")
    gt = S.get('gettingThere') or {}; go = []
    if gt.get('road'): go += [f'By road: {x}' if i == 0 else x for i, x in enumerate(every([gt['road']]))]
    if gt.get('airport'): go += [f'Nearest airport: {x}' if i == 0 else x for i, x in enumerate(every([gt['airport']]))]
    if gt.get('transport'): go += [f'Bus, train and taxi: {x}' if i == 0 else x for i, x in enumerate(every([gt['transport']]))]
    tips = [x for p in ([] if closed else S.get('tips') or []) for x in every([p])]
    nxt = [f'Useful tip: {x}' if i == 0 else x for i, x in enumerate(tips)]
    nb = nearby()
    if nb: nxt.append(f"Nearby: you can also visit {short_name(nb[0])}, about {nb[1]} kilometre{'s' if nb[1] != 1 else ''} away in a straight line.")
    end = ['This information comes from GoSpotGuide. Hours and prices can change, so check official sources before you go.',
           'Find directions, tickets and travel tips at GoSpotGuide dot com.']
    wide = [['intro', intro]] + [['history' if i == 0 else f'history{i + 1}', c] for i, c in enumerate(chunks)] + \
           (([['faith', faith]] if faith else []) + ([['see', ['Look out for these highlights.'] + [full_stop(clause(h)) for h in S['highlights']]]] if S.get('highlights') and not closed else [])) + \
           [['today', today or ['Check the latest access information before you visit.']],
            ['visit', visit or ['Check the latest visiting information before you go.']]] + ([['go', go]] if go else []) + ([['next', nxt]] if nxt else []) + [['end', end]]
    # the Short (Reels / YouTube Shorts): the same opening, one thing worth knowing, the place in brief, then the full video
    kf = key_fact()
    facts = ([KNOW, full_stop(kf)] if kf else []) + [f'It lies {where}.']
    if over and len(' '.join(intro + facts + over[:1]).split()) <= 85: facts.append(over[0])   # keep the Short short
    if bt: facts.append(f'The best time to visit is {clause(bt)}.')
    return wide + [['short', facts], ['cta', ['Watch the full story on our channel, GoSpotGuide.']]]

def split_script(sc):
    """One script list holds both videos: 'short' and 'cta' scenes are the Short's own, the rest is the wide video.
    The Short reuses the intro. Old scripts without a 'short' scene get one made from the page."""
    keys = [k for k, _ in sc]
    if 'short' not in keys:
        auto = dict((k, v) for k, v in build_script())
        sc = sc + [['short', auto['short']], ['cta', auto['cta']]]
    wide = [x for x in sc if x[0] not in ('short', 'cta')]
    intro = [x for x in sc if x[0] == 'intro'][:1]
    short = intro + [x for x in sc if x[0] == 'short'] + ([x for x in sc if x[0] == 'cta'] or [['cta', ['Watch the full story on our channel, GoSpotGuide.']]])
    return wide, short

def speakable(t):
    """What the voice says (subtitles keep the page wording)."""
    r = t.replace('\ufdfa', ', peace be upon him,').replace('—', ', ').replace('–', ' to ').replace('~', 'about ').replace('approx.', 'about').replace('Approx.', 'About')
    r = re.sub(r'\bSAR\s?([\d,]+)', r'\1 Saudi riyals', r)
    r = re.sub(r'([\d,]+)\s?SAR\b', r'\1 Saudi riyals', r)
    for a_, b_ in ((r'\bAED', 'dirhams'), ('€', 'euros')):
        n_ = r'\d[\d,.]*\d|\d'
        r = re.sub(rf'{a_}\s?({n_})(\s?(?:to|-)\s?)({n_})', rf'\1\2\3 {b_}', r); r = re.sub(rf'{a_}\s?({n_})', rf'\1 {b_}', r); r = re.sub(rf'({n_})\s?{a_}(?!\w)', rf'\1 {b_}', r)
    r = re.sub(r'([\d,]+)\s?TL\b', r'\1 lira', r)
    r = re.sub(r'(\d[\d,.]*)\+(?=\s)', r'more than \1', r); r = r.replace('≈', 'about ')
    r = re.sub(r'(\d)\s?km\b', r'\1 kilometres', r); r = re.sub(r'(\d)\s?m\b', r'\1 metres', r)
    r = re.sub(r'\bc\.\s?(\d)', r'around \1', r)
    r = re.sub(r'\b4x4\b', 'four by four', r).replace('&', 'and').replace(' / ', ' or ').replace('(', ', ').replace(')', ',')
    return re.sub(r'\s+,', ',', re.sub(r',\s*,', ',', r)).strip()

script = json.load(open(A.script, encoding='utf-8')) if A.script else build_script()
json.dump(script, open(OUT / 'script.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
if A.script_only:
    print(json.dumps(script, ensure_ascii=False, indent=1)); sys.exit()

VOICE = A.voice
def plan(sc, tag):
    tts = []
    for key, sents in sc:
        seg = synth(OUT, f'{tag}_{key}' if key in ('short', 'cta') else key, [speakable(s) for s in sents], VOICE, A.speed)
        for row, shown in zip(seg, sents): row[2] = shown
        tts.append([key, seg])
    return layout(tts, end_extra=1.5)
WIDE_SC, SHORT_SC = split_script(script)
progress.begin('voice', 'all', sum(len(s) for k_, sc in (('wide', WIDE_SC), ('short', SHORT_SC)) if A.format in (k_, 'both') for _, s in sc))
PLANS = {}
if A.format in ('wide', 'both'): PLANS['wide'] = plan(WIDE_SC, 'w')
if A.format in ('short', 'both'): PLANS['short'] = plan(SHORT_SC, 's')
for k, v in PLANS.items(): print(k, 'total', round(v[3], 1))

# Islamic places (mosques, cemeteries, Hajj and miqat sites, places of the Prophet's life): no musical instruments, only
# a soft ambient bed. Ruins, forts, old wells and pilgrim-road stations that the site also files under "religious" get music.
MUSIC_OK = {'maghaer-shuaib', 'al-ukhdood', 'tabuk-castle', 'kilwa-archaeological-site', 'marid-castle', 'darb-zubaydah', 'fayd',
            'al-thulaimah-pool', 'al-shahuf-station', 'dariyah-archaeological-complex', 'baqaa-darb-zubaydah', 'sumairah-darb-zubaydah',
            'bir-al-saidani-al-bad', 'maqna', 'tayeb-ism', 'afif-heritage-landmarks', 'madinah-dates-market'}
sacred = S['id'] not in MUSIC_OK and ('religious' in (S.get('categories') or []) or bool(re.search(r'mosque|masjid|jami', S['id'] + ' ' + S['name'], re.I)))

# ---------- the film plan: map flight, dates, chapter changes and their sounds ----------
_id = (S['id'] + ' ' + S['name']).lower(); _cats = set(S.get('categories') or [])
_story = ' '.join((S.get('overview') or []) + (S.get('history') or []))
PLACE = 'coast' if 'coast' in _cats else 'city' if (_cats & {'modern', 'museums', 'shopping', 'entertainment'} and 'nature' not in _cats) or re.search(r'museum|souq|souk|market|palace|street|tower|bazaar|mall', _id) else 'desert'
TRAIN = 'hejaz railway' in (_id + ' ' + _story).lower() and re.search(r'station|railway', _id) and 'darb' not in _id
def film_plan(name, P, texts):
    """Works out, from the finished narration, when the map flies, when each date lands and which sounds go with the picture."""
    scenes, subs, _a, total = P; cues, days, fly, calm = [], {}, None, []
    im = scenes[0][3]; named = scenes[0][1] + im[-1] - 0.15 if len(im) > 1 else None
    if named: cues += [(named, 'riser'), (named, 'impact')]
    if TRAIN: cues.append((0.4, 'train'))
    for n, (key, s, e, m) in enumerate(scenes):
        tx = texts.get(key) or []
        if n: k = film.transition_to(key, sacred); cues.append((s - film.XF[k] / 2, 'sweep' if k == 'dip' else k))
        if fly is None and S.get('coords'):
            i = next((i for i, x in enumerate(tx[:len(m)]) if x.startswith('It lies ')), None)
            if i is not None:
                a = s if i == 0 else s + m[i] - 0.45; b = s + m[i + 1] - 0.25 if i + 1 < len(m) else e
                if b - a >= 2.4:
                    fly = (a, b); cues.append((a + min(2.8, (b - a) * 0.62) * 0.9, 'pin'))
                    if i: cues.append((a + 0.2, 'soft'))
        if key.startswith('history'):
            got = []
            for i, x in enumerate(tx[:len(m)]):
                said = (m[i + 1] - 0.7 if i + 1 < len(m) else e - s - 1.0) - m[i]
                got += [(m[i] + said * pos - 0.1, m[i] + said + 0.5, lab, v) for lab, pos, v in film.dates(x)]
            keep = []                                  # each date gets time to be read
            for g in got:
                if keep and g[0] - keep[-1][0] < 1.3: continue
                keep.append(g)
            days[key] = [(a, min(max(b, a + 2.4), keep[i + 1][0] if i + 1 < len(keep) else e - s - 0.3), lab, v) for i, (a, b, lab, v) in enumerate(keep)]
            cues += [(s + a, 'year') for a, *_ in days[key]]
        if key == 'see': cues += [(s + x - 0.1, 'tick') for x in m[1:]]
        if key in ('visit', 'go', 'next'): cues += [(s + x - 0.1, 'tick') for x in m]
        if key in ('today', 'visit', 'go', 'next', 'end'): calm.append((s, e))
    return {'cues': cues, 'dates': days, 'fly': fly, 'named': named, 'calm': calm}
def plan_texts(sc): return {k_: v_ for k_, v_ in sc}
FILM = {k_: film_plan(k_, v_, plan_texts(WIDE_SC if k_ == 'wide' else SHORT_SC)) for k_, v_ in PLANS.items()}

for k_, f_ in FILM.items(): print(k_, 'map', f_['fly'] and [round(x, 1) for x in f_['fly']], 'place', PLACE, 'sacred', sacred, '| sounds', ' '.join(f'{k}@{t:.1f}' for t, k in sorted(f_['cues'])))

# ---------- visuals ----------
media = all_media.get(A.spot, [])
PH = safe_photos(media, sharealike=True)
for m_ in media:
    if m_ not in PH: print('photo not used (licence):', m_['src'], m_.get('license'))
if A.photos:
    pick = [int(x) - 1 for x in A.photos.split(',') if x.strip().isdigit()]
    if A.photos.strip() == '0': PH = []          # none of the page's photos: only the uploaded ones (or the map)
    else: PH = [media[i] for i in pick if 0 <= i < len(media) and media[i] in PH] or PH
def open_photo(path):
    """The photo in normal (sRGB) colours. iPhone photos are Display P3: without converting they look washed out."""
    im = ImageOps.exif_transpose(Image.open(path)); icc = im.info.get('icc_profile')
    if icc and im.mode in ('RGB', 'RGBA'):
        try: im = ImageCms.profileToProfile(im.convert('RGB'), ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile('sRGB'))
        except Exception: pass
    return im.convert('RGB')

_busy = [0]
def fetch(u):
    """One file from Commons, politely: a pause between files, one longer wait when told to slow down, then no more asking."""
    if _busy[0] >= 2: raise OSError('server busy, not asked again')
    for turn in (0, 1):
        time.sleep(1.5)
        try:
            with urlopen(Request(u, headers={'User-Agent': 'site-video-tool/1.0 (single photo download)'}), timeout=25) as r: _busy[0] = 0; return r.read(40_000_000)
        except HTTPError as x:
            if x.code != 429: raise
            if turn: _busy[0] += 1; raise
            w = x.headers.get('Retry-After') or ''; time.sleep(min(30, int(w)) if w.isdigit() else 12)

def bigger(m):
    """The full-size original of a Wikimedia Commons photo (the site keeps a small copy). Same file, same credit and licence.
    Any problem (no network, busy server, another picture under that name now) -> the site's copy is used."""
    here = ROOT / m['src']; name = re.search(r'commons\.wikimedia\.org/wiki/File:([^?#]+)', m.get('page') or '')
    if not name: return here
    to = OUT / 'big' / (here.parent.name + '-' + here.stem + '.jpg')
    try:
        if not to.exists():
            to.parent.mkdir(exist_ok=True)
            u = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + quote(unquote(name[1])) + '?width=3840'
            im = open_photo(io.BytesIO(fetch(u))); old = Image.open(here).convert('RGB')
            if im.width < old.width * 1.15 or abs(im.width / im.height / (old.width / old.height) - 1) > 0.03: raise ValueError('not larger, or cropped differently')
            a, b = (np.asarray(x.convert('L').resize((24, 24))).astype(float).ravel() for x in (im, old))
            if np.corrcoef(a, b)[0, 1] < 0.93: raise ValueError('a different picture')
            im.thumbnail((3840, 3840)); im.save(to, quality=93)
        print('larger original:', m['src'], Image.open(to).size); return to
    except Exception as x: print('site copy used:', m['src'], str(x)[:80]); return here
PH = [dict(m_, path=bigger(m_)) for m_ in PH]
CLIP_MAX, SHOT = 60.0, 7.0   # seconds used from an uploaded clip, cut into shots of about this length
def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer:format=duration', '-of', 'json', str(path)],
                       capture_output=True, text=True)
    j = json.loads(r.stdout or '{}')
    if r.returncode or not j.get('streams'): raise SystemExit(f'cannot read uploaded video {path.name}')
    return float(j['format'].get('duration') or 0), j['streams'][0].get('color_transfer') in ('arib-std-b67', 'smpte2084')
def free_credit(f):
    """A free photo picked in Studio carries its photographer, licence and page inside the file (JPEG comment "gsg:{...}").
    It is credited like the page's photos; without a licence we may use, the video is not made."""
    c = Image.open(f).info.get('comment') or b''; c = c if isinstance(c, bytes) else c.encode()
    if not c.startswith(b'gsg:'): return {'upload': True}
    m = {k: re.sub(r'\s+', ' ', str(v)).strip()[:300] for k, v in json.loads(c[4:]).items() if k in ('credit', 'license', 'page')}
    if is_owner(m) or is_visitor(m) or not safe_photos([m], sharealike=True) or not m.get('page', '').startswith('https://commons.wikimedia.org/'): raise SystemExit(f'free photo without a usable licence: {f.name}')
    print('free photo:', f.name, credit_line(m)); return m
if A.media:
    ups = []     # one list of shots per file
    for f_ in sorted(Path(A.media).iterdir()):
        ext = f_.suffix.lower()
        if ext in ('.mp4', '.mov', '.m4v'):
            sec, hdr = probe(f_)
            sec = max(0.5, min(CLIP_MAX, sec)); n_ = max(1, round(sec / SHOT))
            ups.append([{'path': f_, 'upload': True, 'clip': sec / n_, 'from': i * sec / n_, 'hdr': hdr} for i in range(n_)])
        elif ext in ('.jpg', '.jpeg', '.png', '.webp'): ups.append([{'path': f_, **free_credit(f_)}])
    print('uploaded files:', len(ups))
    # own shots and the page's photos take turns: own, page, own, page ... (first shot of every file, then the second ones)
    own = [u[i] for i in range(max(map(len, ups), default=0)) for u in ups if i < len(u)]
    PH = [x for i in range(max(len(own), len(PH))) for x in own[i:i + 1] + PH[i:i + 1]]

def slides(P, fly=None):
    """Which picture is on screen when: [(start, end, index)], running across the scenes that show pictures.
    Each photo stays 4.5-8 s and every picture gets its turn before any repeats. A new chapter opens on a new picture,
    and no picture is spent under the map."""
    end = next((sc[1] for sc in P[0] if sc[0] in ('visit', 'go', 'next', 'end', 'cta')), P[3])
    stills = [m_ for m_ in PH if 'clip' not in m_]
    hold = min(5.0 if len(stills) >= 5 else 8.0, max(4.5, (end - sum(m_.get('clip', 0) for m_ in PH)) / max(1, len(stills))))
    stops = sorted([sc[1] for sc in P[0][1:] if not re.fullmatch(r'history\d+', sc[0]) and sc[1] < end] + ([fly[0]] if fly else []))
    out, t, i = [], 0.0, 0
    while PH and t < end - 0.01:
        n = i % len(PH); e = min(end, t + PH[n].get('clip', hold))
        if end - e < 2: e = end
        nx = next((x for x in stops if x > t + 0.05), None)
        if nx is not None and (e > nx or (e > nx - 2.5 and 'clip' not in PH[n])): e = nx     # a clip never freezes to fill time
        out.append((t, e, n)); t = e; i += 1
        if fly and abs(t - fly[0]) < 0.05: t = min(end, fly[1] - 0.7)
    return out
SLIDES = {k_: slides(v_, FILM[k_]['fly']) for k_, v_ in PLANS.items()}
USED = [PH[i] for i in sorted({n for sl in SLIDES.values() for _, _, n in sl})]
print('pictures:', len(PH), 'shown:', {k_: len({n for _, _, n in sl}) for k_, sl in SLIDES.items()})
FAITH = 'In Islamic tradition' if COUNTRY == 'saudi-arabia' else 'Faith and tradition'
TEXT = dict(script); TEXT.update(SHORT_SC)
SHORT = re.sub(r'\s*\([^)]*\)', '', S['name']).strip() or S['name']
geo = outline(COUNTRY)
LON0, LON1, LAT0, LAT1 = C['bounds']
logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
def logo_h(h):
    """logo at logical height h (the image is K times larger; use lw() for its logical width)"""
    return logo.resize((int(logo.width * px(h) / logo.height), px(h)), Image.LANCZOS)
def lw(im): return im.width / K

NATURAL = bool(_cats & {'nature', 'coast'})      # landscapes keep their own colours: neutral shade, no coloured dust, no warm flash
TINT = (12, 13, 14) if NATURAL else NAVY
PANEL = 872        # tall video: a landscape picture fills the top 872 of 1280, the words go below it
SUB_Y = 985        # tall video: centre of the subtitles, above the buttons of YouTube / TikTok / Facebook

def crisp(im, scale):
    """Site photos are about 1600 px wide or less, so a full-HD picture has to enlarge them; this brings the edges back (no new detail)."""
    if scale <= 1.05: return im
    k = min(1.0, (scale - 1) / 0.35)
    return im.filter(ImageFilter.UnsharpMask(radius=0.75 * scale + 0.35, percent=int(60 + 65 * k), threshold=2))

OTHER = re.compile('[\u0590-\u1fff]')       # names in Arabic and other scripts that Inter does not have

class Layout:
    def __init__(self, W, H, sl=(), plan=None):
        self.film = plan or {}; self.key = ''
        self.W, self.H = W, H; self.vert = H > W; self.slides = list(sl); self.now = 0.0
        self.LX = 60 if self.vert else 80
        self.MAXW = W - 120 if self.vert else 640
        self.TOP = PANEL - 36 if self.vert else 120   # where the text block starts
        self.photos_ok = bool(PH)
        if not PH and not self.vert: self.MAXW = 560
        self.photos = {}; self.clips = {}
        for n in sorted({n for _, _, n in self.slides}):
            if 'clip' in PH[n]: self.clips[n] = self.clip_frames(PH[n], n)
            else:
                im = open_photo(PH[n]['path'])
                if self.vert and im.width / im.height > 0.72: self.photos[n] = self.panel(n, im)
                else: self.photos[n] = crisp(cover(im, px(W * 1.18), px(H * 1.18)), max(px(W) / im.width, px(H) / im.height) * 1.18)
        self.blur = None
        if self.slides:
            n = self.slides[0][2]
            first = self.photos[n] if n in self.photos else Image.open(self.clips[n][0]).convert('RGB')
            self.blur = Image.blend(cover(first, px(W), px(H)).filter(ImageFilter.GaussianBlur(px(16))), canvas(W, H, TINT), 0.55)
        g = Image.new('L', (W, H), 0); gp = g.load()
        for y in range(H):
            for x in range(0, W, 4):
                if self.vert: a = inout((y - H * 0.56) / (H * 0.16)) * 160      # full-height pictures: only the lower part
                else:
                    a = max(0.0, 1 - x / (W * 0.62)) ** 1.3 * (195 if NATURAL else 225)
                    a = max(a, max(0.0, (y - H * 0.78) / (H * 0.22)) * (140 if NATURAL else 190))
                for k in range(4):
                    if x + k < W: gp[x + k, y] = int(a)
        self.grad = Image.composite(Image.new('RGB', (W, H), TINT), Image.new('RGB', (W, H), (0, 0, 0)), g)
        self.grad = self.grad.resize((px(W), px(H)), Image.BILINEAR); g = g.resize((px(W), px(H)), Image.BILINEAR)
        self.gmask = g
        self.starts = set()
        self.logo_s = logo_h(28); self.logo_b = logo_h(64 if self.vert else 70)
        # mini map
        mw = 200 if self.vert else 220
        kx = mw / (LON1 - LON0); ky = kx * C['aspect']
        mh = int((LAT1 - LAT0) * ky) + 12
        self.mini = (mw + 12, mh, kx, ky)

    def panel(self, n, im):
        """Tall video, landscape picture: ready for a slow pan. Below it the same picture goes on, dark and out of focus."""
        if not hasattr(self, 'under'):
            self.under = {}; c = 1 - np.clip((np.arange(px(PANEL)) / px(PANEL) - 0.86) / 0.14, 0, 1) ** 1.5
            self.edge = Image.fromarray(np.repeat((c * 255)[:, None], px(self.W), 1).astype('uint8'))
        low = im.crop((0, im.height // 2, im.width, im.height))
        self.under[n] = Image.blend(cover(low.resize((90, 160), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)), px(self.W), px(self.H)), canvas(self.W, self.H, (12, 13, 14)), 0.55)
        if im.width / im.height > 2.6: w = int(im.height * 2.6); im = im.crop(((im.width - w) // 2, 0, (im.width + w) // 2, im.height))
        return crisp(im.resize((round(im.width * px(PANEL) / im.height), px(PANEL)), Image.LANCZOS), px(PANEL) / im.height)

    def clip_frames(self, m, n):
        """Uploaded clip -> cropped frames on disk (its own sound is not used). Phone HDR is converted to normal colour."""
        self._tmp = getattr(self, '_tmp', []); td = tempfile.TemporaryDirectory(); self._tmp.append(td)
        w, h = px(self.W), px(self.H); one = td.name + '/one.png'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f"{m['from']:.3f}", '-i', str(m['path']), '-frames:v', '1', one], capture_output=True)
        if self.vert and os.path.exists(one):
            im = Image.open(one).convert('RGB')
            if im.width / im.height > 0.72: h = px(PANEL); self.panel(n, im)
        vf = ('zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,' if m['hdr'] else '') + \
             f'fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},scale=out_color_matrix=bt601:out_range=pc,format=yuvj420p'      # what a JPEG means by its colours
        r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f"{m['from']:.3f}", '-i', str(m['path']), '-t', str(m['clip']), '-an', '-vf', vf, '-q:v', '2', td.name + '/%04d.jpg'],
                           capture_output=True, text=True)
        fr = sorted(Path(td.name).glob('*.jpg'))
        if r.returncode or not fr: raise SystemExit(f"cannot read uploaded video {m['path'].name}: {r.stderr[-300:]}")
        return fr

    def map_bg(self):
        """Background for spots without a usable photo: a large map with the spot's pin."""
        W, H = self.W, self.H; Z = 1.12
        bw, bh = int(W * Z), int(H * Z)
        img = canvas(bw, bh, NAVY); d = SD(img)
        if self.vert: x0, y0, mw = (bw - 600) / 2, 150 * Z, 600
        else: x0, y0, mw = (W * (Z - 1) / 2) + 690, (H * (Z - 1) / 2) + 110, 540
        kx = mw / (LON1 - LON0); ky = kx * C['aspect']
        rings = [[(x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky) for lo, la in r_] for r_ in geo]
        for pts in rings: d.polygon(pts, fill=(255, 255, 255, 12))
        others = [x['coords'] for x in data['spots'] if x['id'] != A.spot]
        for la, lo in others:
            x, y = x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=ACCENT + (70,))
        for pts in rings: d.line(pts + [pts[0]], fill=ACCENT + (255,), width=3)
        la, lo = S['coords']; px, py = x0 + (lo - LON0) * kx, y0 + (LAT1 - la) * ky
        for r, al in ((46, 30), (30, 60), (18, 110)): d.ellipse((px - r, py - r, px + r, py + r), fill=ACCENT + (al,))
        d.ellipse((px - 9, py - 9, px + 9, py + 9), fill=WHITE, outline=ACCENT, width=3)
        return img

    def slide(self):
        return next((i for i, s in enumerate(self.slides) if self.now < s[1]), len(self.slides) - 1)

    def kb(self, p):
        """The picture for this moment, slowly moving; pictures fade into each other. Map if there are none."""
        W, H = self.W, self.H
        if self.slides:
            i = self.slide(); img = self.picture(i); s, e, _ = self.slides[i]
            nxt = self.slides[i + 1][0] if i + 1 < len(self.slides) else None
            if nxt is not None and nxt - e < 0.05 and self.now > e - 0.7 and not any(abs(e - x) < 0.05 for x in self.starts):
                q = (self.now - e + 0.7) / 0.7; img = Image.blend(self.picture(i, 0.05 * q * q), self.picture(i + 1), inout(q))   # leans in, then gives way
            if PLACE == 'desert' and not sacred and not NATURAL: film.dust(img, W, H, self.now)
            return img
        if not self.slides:
            if not hasattr(self, '_map'): self._map = self.map_bg()
            im = self._map; z = 1.0 + 0.06 * p
            cw, ch = px(W) / z, px(H) / z; cx, cy = im.width / 2, im.height / 2
            return im.resize((px(W), px(H)), Image.BICUBIC, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))

    def picture(self, i, lean=0.0):
        W, H = self.W, self.H; s, e, idx = self.slides[i]
        if idx in self.clips:
            fr = self.clips[idx]; im = Image.open(fr[min(len(fr) - 1, max(0, int((self.now - s) * FPS)))]).convert('RGB')
            if self.vert and im.height < px(H) - 2: out = self.under[idx].copy(); out.paste(im, (0, 0), self.edge); return out
            if self.vert: im.paste(self.grad, (0, 0), self.gmask)
            return im
        im = self.photos[idx]; p = min(1, max(0, (self.now - s + 0.6) / (e - s + 0.6)))
        if self.vert and idx in getattr(self, 'under', {}):
            z = 1.0 + 0.05 * p + lean; ch = im.height / z; cw = px(W) / z
            room = max(0, min(im.width - cw, px(90) * (e - s + 0.6)))      # glides across the place, at a calm speed
            cx = im.width / 2 + room * (p - 0.5) * (1 if i % 2 == 0 else -1); cy = im.height / 2
            cw = min(cw, im.width); cx = min(im.width - cw / 2, max(cw / 2, cx))
            out = self.under[idx].copy()
            out.paste(im.resize((px(W), px(PANEL)), Image.BICUBIC, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)), (0, 0), self.edge)
            return out
        # the second time round a photo comes back as a closer shot, so it feels like a new one
        z, hy = (1.32 - 0.12 * p, (-0.08, 0.06)[i // len(PH) // 2 % 2]) if i // len(PH) % 2 else ((1.02 + 0.12 * p) if i % 4 < 2 else (1.14 - 0.10 * p), 0)
        z += lean                                      # camera moves take turns: in, in, pull back, rise
        cw, ch = im.width / 1.18 / z * 1.0, im.height / 1.18 / z
        dx = (0, 0.05, -0.05, 0)[i % 4] * im.width * (p - .5); hy += (-0.02, 0, 0, 0.05)[i % 4] * (0.5 - p)
        cx, cy = im.width / 2 + dx, im.height / 2 + hy * im.height
        im = im.resize((px(W), px(H)), Image.BICUBIC, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
        if self.vert: im.paste(self.grad, (0, 0), self.gmask)
        return im

    def shade_bottom(self, img):
        if not hasattr(self, '_sb'):
            c = np.clip((np.arange(px(self.H)) / px(self.H) - 0.50) / 0.14, 0, 1) * 235
            self._sb = Image.fromarray(np.repeat(c[:, None], px(self.W), 1).astype('uint8'))
        img.paste(NAVY, (0, 0) + img.size, self._sb)

    def shade(self, img):
        if self.vert: return                           # done picture by picture, see picture()
        img.paste(self.grad, (0, 0), self.gmask)

    def minimap(self, img, a, t):
        if a <= 0 or not self.slides or self.vert: return      # the tall video keeps its picture free
        mw, mh, kx, ky = self.mini
        layer = canvas(mw, mh, (0, 0, 0, 0), 'RGBA'); d = SD(layer)
        d.rounded_rectangle((0, 0, mw - 1, mh - 1), 14, fill=NAVY + (int(225 * a),))
        for r_ in geo: d.polygon([(6 + (lo - LON0) * kx, 6 + (LAT1 - la) * ky) for lo, la in r_], fill=(255, 255, 255, int(20 * a)), outline=ACCENT + (int(230 * a),))
        la, lo = S['coords']; px, py = 6 + (lo - LON0) * kx, 6 + (LAT1 - la) * ky
        ph = (t * 0.8) % 1; r = 6 + 10 * ph
        d.ellipse((px - r, py - r, px + r, py + r), outline=ACCENT + (int(255 * a * (1 - ph)),), width=2)
        d.ellipse((px - 6, py - 6, px + 6, py + 6), fill=WHITE + (int(255 * a),), outline=ACCENT + (int(255 * a),), width=2)
        if self.vert: xy = (self.W - mw - 30, 90)
        else: xy = (self.W - mw - 36, self.H - mh - 130)
        img.paste(layer, P(xy), layer)

    def credit(self, d, a=0.8):
        if not self.slides: return
        s = credit_line(PH[self.slides[self.slide()][2]])
        if not s: return
        f = AR(13) if OTHER.search(s) else F('Inter-Medium', 14)
        xy, an = ((self.W - 24, self.H - 18), 'rd') if self.vert else ((self.W - 36, 70), 'ra')
        w = d.textlength(s, font=f); y = xy[1] - 18 if self.vert else xy[1]
        d.rounded_rectangle((xy[0] - w - 8, y - 3, xy[0] + 8, y + 20), 6, fill=(0, 0, 0, 120))
        text(d, xy, s, f, WHITE, 0.95, an)

    def corner_logo(self, img, a=0.9):
        l = self.logo_s.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * a)))
        img.paste(l, P((self.W - lw(l) - (30 if self.vert else 36), 30 if not self.vert else 36)), l)

def label(d, L, y, s, a):
    text(d, (L.LX, y), s, F('Inter-Bold', 18 if not L.vert else 20), ACCENT, a)
    if a > 0: d.rectangle((L.LX, y - 14, L.LX + 64 * a, y - 11), fill=ACCENT + (int(255 * a),))

def block(d, L, y, s, font, fill, a, maxw=None, lh=None):
    lh = lh or int(font.size * 1.28)
    for ln in wrap(d, s, font, maxw or L.MAXW):
        text(d, (L.LX, y), ln, font, fill, a); y += lh
    return y

def sc_intro(L, t, dur, m):
    img = L.kb(t / max(dur, 1)); L.shade(img)
    fl = t - ((m[-1] - 0.15) if len(m) > 1 else 99)
    if 0 <= fl < 0.45 and not sacred and not NATURAL: img = Image.blend(img, Image.new('RGB', img.size, (255, 244, 222)), 0.20 * (1 - fl / 0.45) ** 2)   # the light lifts as the name lands
    d = SD(img); a = ease((t - 0.3) / 0.8)
    reg = REGIONS.get(S.get('region'), {}).get('name', '')
    chip(d, L.LX, L.TOP + 20 * (1 - a), (S.get('city') or reg).upper()[:40] + ('  ·  ' + reg.upper() if S.get('city') and reg and S.get('city') not in reg else ''),
         F('Inter-Bold', 16 if not L.vert else 18), a)
    # the name lands with the "This is ..." line (last intro sentence); the tagline (spoken first) shows before it
    tn = (m[-1] - 0.15) if len(m) > 1 else 0.6
    b = ease((t - tn) / 0.7)
    fs = 80 if not L.vert else 66
    while fs > 40 and len(wrap(d, S['name'], F('InterDisplay-Black', fs), L.MAXW)) > 2: fs -= 6
    y = block(d, L, L.TOP + 60 + int(24 * (1 - b)), S['name'], F('InterDisplay-Black', fs), WHITE, b)
    c = ease((t - tn - 0.5) / 0.8)
    if S.get('nativeName'): text(d, (L.LX, y + 6), S['nativeName'], AR(32), ACCENT, c); y += 56
    # before the name: the tagline as a big hook line where the name will be, then it gives way to the name
    hk = ease((t - 0.3) / 0.6) * (1 - ease((t - tn + 0.35) / 0.35)) if len(m) > 1 else 0
    if hk > 0 and S.get('tagline'):
        block(d, L, L.TOP + 60 - int(10 * (1 - hk)), S['tagline'], F('InterDisplay-Bold', 48 if not L.vert else 42), WHITE, hk, lh=60 if not L.vert else 54)
    if L.vert: L.credit(d); L.corner_logo(img); return img      # the picture stays the main thing
    y = block(d, L, y + 10, S.get('tagline', ''), F('Inter-Medium', 26 if not L.vert else 28), WHITE, ease((t - tn - 0.4) / 0.8) if len(m) > 1 else ease((t - 1.6) / 0.8))
    x = L.LX
    for cid in (S.get('categories') or [])[:3]:
        lab = CATS.get(cid, {}).get('label', cid)
        k = ease((t - tn - 1.0) / 0.6)
        x += chip(d, x, y + 18, lab, F('Inter-SemiBold', 16), k, bg=(255, 255, 255), fg=NAVY) + 10
    L.minimap(img, ease((t - tn - 0.6) / 0.8), t); L.credit(d); L.corner_logo(img)
    return img

def cards(d, L, y, items, t, start, step=0.5):
    for i, it in enumerate(items):
        k = ease((t - start - i * step) / 0.6)
        if k <= 0: continue
        f = F('Inter-SemiBold', 22 if not L.vert else 24)
        lines = wrap(d, it, f, L.MAXW - 48)
        h = 20 + len(lines) * 30
        x = L.LX + 30 * (1 - k)
        d.rounded_rectangle((x, y, x + L.MAXW, y + h), 14, fill=NAVY + (int(200 * k),))
        d.rectangle((x, y + 12, x + 5, y + h - 12), fill=ACCENT + (int(255 * k),))
        for j, ln in enumerate(lines): text(d, (x + 24, y + 10 + j * 30), ln, f, WHITE, k)
        y += h + 12
    return y

def sc_history(L, t, dur, m, part=0, lab=None):
    img = L.kb(t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    label(d, L, L.TOP, lab or ('HISTORY' if S.get('history') else 'ABOUT'), a)
    y = block(d, L, L.TOP + 32, SHORT, F('InterDisplay-Black', 52 if not L.vert else 56), WHITE, a)
    allh = S.get('highlights') or []
    hl = allh[(part * 4) % max(len(allh), 1):][:4] if allh else []
    if 'see' in TEXT: hl = []      # the highlights have a scene of their own
    if not L.film.get('dates', {}).get(L.key): cards(d, L, y + 18, hl, t, 1.2, step=max(0.6, (dur - 3) / max(len(hl), 1) * 0.5))
    every = [x for v_ in L.film.get('dates', {}).values() for x in v_]; before = []
    for k_, v_ in L.film.get('dates', {}).items():
        if k_ == L.key: break
        before += [x[3] for x in v_]
    for a0, a1, lab_, val in L.film.get('dates', {}).get(L.key, []):
        if t < a0: break
        before.append(val)
        if t < a1 + 0.35: film.draw_date(d, L, y + 14, lab_, ease((t - a0) / 0.55), max(0, (t - a1) / 0.35), before, [x[3] for x in every], val)
    L.credit(d); L.corner_logo(img)
    return img

def sc_see(L, t, dur, m):
    img = L.kb(t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    label(d, L, L.TOP, SHORT.upper()[:44], a)
    y = block(d, L, L.TOP + 32, "Don't miss", F('InterDisplay-Black', 52 if not L.vert else 56), WHITE, a) + 18
    for i, s_ in enumerate(TEXT['see'][1:]): y = cards(d, L, y, [clause(s_)], t, m[min(i + 1, len(m) - 1)] - 0.1)
    L.credit(d); L.corner_logo(img)
    return img

ROW = [('Opening hours', 'OPENING HOURS'), ('Tickets', 'TICKETS'), ('How to book', 'HOW TO BOOK'), ('How to visit', 'HOW TO VISIT'), ('Access', 'ACCESS'), ('Please note', 'PLEASE NOTE'), ('Best time to visit', 'BEST TIME'),
       ('Time needed', 'TIME NEEDED'), ('What to wear', 'WHAT TO WEAR'), ('By road', 'BY ROAD'), ('Nearest airport', 'NEAREST AIRPORT'), ('Bus, train and taxi', 'BUS, TRAIN AND TAXI'), ('Useful tip', 'TIPS'), ('Nearby', 'NEARBY')]
def rows(d, L, y0, key, t, m, skip=0):
    """One card per spoken sentence, landing as it is said. When the screen is full, the page turns."""
    f = F('Inter-SemiBold', 23 if not L.vert else 26); bottom = L.H - (156 if not L.vert else 190); pages, y = [[]], y0
    for i, s_ in list(enumerate(TEXT.get(key) or []))[skip:]:
        lab, val = next(((b, s_[len(a) + 2:]) for a, b in ROW if s_.startswith(a + ': ')), (None, s_))
        lines = wrap(d, clause(val)[:1].upper() + clause(val)[1:], f, L.MAXW - 50)[:5]; h = (42 if lab else 20) + 30 * len(lines)
        if y + h > bottom and pages[-1]: pages.append([]); y = y0
        pages[-1].append((i, lab, lines, y, h)); y += h + 12
    at = lambda i: (m[i] if i < len(m) else m[-1] + 1.5 * (i - len(m) + 1)) - 0.1
    for n, pg in enumerate(pages):
        if not pg: continue
        off = ease((t - at(pages[n + 1][0][0]) + 0.35) / 0.35) if n + 1 < len(pages) else 0
        for i, lab, lines, y, h in pg:
            k = ease((t - at(i)) / 0.6) * (1 - off)
            if k <= 0: continue
            x = L.LX + 40 * (1 - ease((t - at(i)) / 0.6))
            d.rounded_rectangle((x, y, x + L.MAXW, y + h), 14, fill=NAVY + (int(215 * k),)); d.rectangle((x, y + 12, x + 5, y + h - 12), fill=ACCENT + (int(255 * k),))
            if lab: text(d, (x + 26, y + 11), lab, F('Inter-Bold', 15), ACCENT, k)
            for j, ln in enumerate(lines): text(d, (x + 26, y + (33 if lab else 10) + j * 30), ln, f, WHITE, k)

def sc_rows(key, small, big, still=True):
    def f(L, t, dur, m):
        if still: img = L.blur.copy() if L.blur else canvas(L.W, L.H, NAVY)
        else: img = L.kb(t / max(dur, 1)); L.shade(img)
        d = SD(img); a = ease((t - 0.1) / 0.6); top = int(L.H * 0.16) if L.vert else 74
        text(d, (L.LX, top), small, F('Inter-Bold', 19), ACCENT, a); text(d, (L.LX, top + 26), big, F('InterDisplay-Black', 54), WHITE, a)
        rows(d, L, top + 104, key, t, m, 1 if key == 'see' else 0)
        if not still: L.credit(d)
        L.corner_logo(img); return img
    return f

def sc_next(L, t, dur, m):
    img = L.blur.copy() if L.blur else canvas(L.W, L.H, NAVY); d = SD(img)
    a = ease((t - 0.1) / 0.6)
    y = int(L.H * 0.16) if L.vert else 100
    text(d, (L.LX, y), 'BEFORE YOU GO', F('Inter-Bold', 20), ACCENT, a)
    y = block(d, L, y + 30, 'One more thing', F('InterDisplay-Black', 56 if L.vert else 60), WHITE, a) + 24
    for i, s_ in enumerate(TEXT['next']): y = cards(d, L, y, [clause(re.sub(r'^A useful tip\. ', 'Tip: ', s_))], t, m[min(i, len(m) - 1)] - 0.1)
    L.corner_logo(img)
    return img

def sc_short(L, t, dur, m):
    """The spoken words are in the subtitles, so only a small heading is added and the place itself stays in view."""
    tx = TEXT.get('short') or []
    img = L.kb(t / max(dur, 1)); d = SD(img)
    know = len(tx) > 1 and tx[0] == KNOW; sw = m[2] - 0.35 if know and len(m) > 2 else 0      # then the place's name takes over
    if know: label(d, L, L.TOP + 20, 'ONE THING TO KNOW FIRST', ease((t - 0.2) / 0.6) * (1 - ease((t - sw) / 0.3) if sw else 1))
    if not know or (sw and t > sw + 0.3): label(d, L, L.TOP + 20, SHORT.upper()[:44], ease((t - sw - 0.3) / 0.5))
    L.credit(d); L.corner_logo(img)
    return img

def sc_cta(L, t, dur, m):
    img = canvas(L.W, L.H, NAVY); d = SD(img)
    k = ease((t - 0.1) / 0.7)
    l = L.logo_b.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * k)))
    cy = L.H // 2
    img.paste(l, P((L.W / 2 - lw(l) / 2, cy - 210 + 20 * (1 - k))), l); d = SD(img)
    b = ease((t - 0.5) / 0.6)
    text(d, (L.W / 2, cy - 40), 'Watch the full story', F('InterDisplay-Bold', 54 if L.vert else 50), WHITE, b, 'mm')
    text(d, (L.W / 2, cy + 22), 'on our channel', F('InterDisplay-Bold', 54 if L.vert else 50), ACCENT, b, 'mm')
    c = ease((t - 1.1) / 0.6); f = F('Inter-Bold', 26); s_ = '@gospotguide  ·  YouTube  ·  Facebook  ·  TikTok'
    w = d.textlength(s_, font=f) + 60
    d.rounded_rectangle((L.W / 2 - w / 2, cy + 90, L.W / 2 + w / 2, cy + 148), 29, fill=FLAG + (int(255 * c),))
    text(d, (L.W / 2, cy + 119), s_, f, WHITE, c, 'mm')
    text(d, (L.W / 2, cy + 200), 'gospotguide.com', F('Inter-Medium', 26), MUTED, ease((t - 1.6) / 0.6), 'mm')
    return img

def sc_today(L, t, dur, m):
    img = L.kb(t / max(dur, 1)); L.shade(img); d = SD(img)
    a = ease((t - 0.2) / 0.6)
    label(d, L, L.TOP, 'TODAY', a)
    y = block(d, L, L.TOP + 32, 'The site today', F('InterDisplay-Black', 52 if not L.vert else 56), WHITE, a)
    items = []
    if S.get('status') == 'closed': items.append('Currently closed to visitors')
    if S.get('status') == 'check': items.append('Access not confirmed: check before you go')
    hrs = S.get('hours') or {}
    if hrs.get('summary') and S.get('status') != 'closed': items.append('Hours: ' + hrs['summary'])
    if hrs.get('note'): items.append(hrs['note'])
    if S.get('approx'): items.append('Map location is approximate')
    cards(d, L, y + 18, items[:3], t, 0.8, step=1.2)
    L.minimap(img, ease((t - 0.6) / 0.8), t); L.credit(d); L.corner_logo(img)
    return img

def sc_visit(L, t, dur, m):
    img = L.blur.copy() if L.blur else canvas(L.W, L.H, NAVY); d = SD(img)
    a = ease((t - 0.1) / 0.6)
    top = int(L.H * 0.16) if L.vert else 100
    text(d, (L.LX, top), 'PLAN YOUR VISIT', F('Inter-Bold', 20), ACCENT, a)
    text(d, (L.LX, top + 30), 'Visiting tips', F('InterDisplay-Black', 56 if L.vert else 60), WHITE, a)
    tk = S.get('tickets') or {}; gt = S.get('gettingThere') or {}
    rows = [('TICKETS', tk.get('price')), ('BEST TIME', S.get('bestTime') and S['bestTime'] + (f"  ·  plan {S['duration']}" if S.get('duration') else '')),
            ('GETTING THERE', gt.get('road') and sentences(gt['road'])[0]), ('NEAREST AIRPORT', gt.get('airport')), ('DRESS', S.get('dress'))]
    rows = [(k, v) for k, v in rows if v][:4 if not L.vert else 5]
    y = top + 120; n = len(rows) or 1
    for i, (lab, val) in enumerate(rows):
        k = ease((t - (m[i] - 0.1 if i < len(m) else m[-1] + 1.5 * (i - len(m) + 1))) / 0.6)
        f = F('Inter-SemiBold', 24 if not L.vert else 26)
        lines = wrap(d, val, f, L.MAXW - 50)[:2]
        h = 44 + 32 * len(lines)
        if k > 0:
            xo = 40 * (1 - k)
            d.rounded_rectangle((L.LX + xo, y, L.LX + L.MAXW + xo, y + h), 16, fill=NAVY + (int(205 * k),))
            d.rectangle((L.LX + xo, y + 14, L.LX + 6 + xo, y + h - 14), fill=ACCENT + (int(255 * k),))
            text(d, (L.LX + 28 + xo, y + 12), lab, F('Inter-Bold', 15), ACCENT, k)
            for j, ln in enumerate(lines): text(d, (L.LX + 28 + xo, y + 36 + j * 32), ln, f, WHITE, k)
        y += h + 14
    L.corner_logo(img)
    return img

def sc_end(L, t, dur, m):
    img = canvas(L.W, L.H, NAVY); d = SD(img)
    k = ease((t - 0.2) / 0.8)
    top = int(L.H * 0.12) if L.vert else 70
    l = L.logo_b.copy(); l.putalpha(l.getchannel('A').point(lambda v: int(v * k))); img.paste(l, P((L.LX, top + 20 * (1 - k))), l)
    text(d, (L.LX, top + 100), 'gospotguide.com', F('InterDisplay-Bold', 54), ACCENT, k)
    y = block(d, L, top + 172, f'/{COUNTRY}/{A.spot}/', F('Inter-Medium', 24), MUTED, k)
    y = block(d, L, y + 14, '@gospotguide', F('Inter-Bold', 26), WHITE, k)
    y = block(d, L, y, 'YouTube  ·  Facebook  ·  TikTok', F('Inter-Medium', 24), WHITE, k)
    a = ease((t - 0.8) / 0.6)
    y += 30
    sx, mw = (L.LX, L.MAXW) if L.vert else (640, L.W - 640 - 60)   # wide: sources in a column on the right
    if not L.vert: y = 76
    text(d, (sx, y), 'SOURCES', F('Inter-Bold', 20), ACCENT, a); y += 36
    src = ['GoSpotGuide: ' + S['name'] + ' page']
    src += history_sources()[:6] or (['Wikipedia'] if S.get('wiki') else [])
    for ln in ((S.get('tickets') or {}).get('links') or [])[:2]: src.append(ln.get('label', ''))
    src += sorted({credit_line(p) for p in USED} - {''})[:5]
    if any(is_sharealike(p) for p in USED): src.append('Includes CC BY-SA photos (cropped); this video is shared under CC BY-SA 4.0')
    src.append('Map: Natural Earth (public domain)')
    src.append('Voice: ' + VOICE_NOTE + '  ·  Music & sound: original, made by GoSpotGuide')
    for i, s_ in enumerate(src[:12]):
        kk = ease((t - 1.0 - i * 0.25) / 0.5)
        f = AR(16) if OTHER.search(s_) else F('Inter-Regular', 18)
        for ln in wrap(d, s_, f, mw): text(d, (sx, y), ln, f, WHITE if i == 0 else MUTED, kk); y += 24
        y += 8
    return img

FN = {'intro': sc_intro, 'history': sc_history, 'today': sc_today, 'visit': sc_visit, 'see': sc_see, 'next': sc_next, 'end': sc_end, 'short': sc_short, 'cta': sc_cta}
FN.update(see=sc_rows('see', SHORT.upper()[:44], "Don't miss", False), today=sc_rows('today', 'BEFORE YOU GO', 'Opening hours' if not S.get('status') else 'The site today', False),
          visit=sc_rows('visit', 'PLAN YOUR VISIT', 'Tickets and tips'), go=sc_rows('go', 'PLAN YOUR VISIT', 'Getting there'), next=sc_rows('next', 'BEFORE YOU GO', 'Tips and nearby'),
          faith=lambda L, t, dur, m: sc_history(L, t, dur, m, 0, FAITH.upper()))
for _i in range(2, 60): FN[f'history{_i}'] = (lambda i: lambda L, t, dur, m: sc_history(L, t, dur, m, i - 1))(_i)

OTHERS = [x['coords'] for x in data['spots'] if x['id'] != A.spot and x.get('coords')]
def where_lines():
    reg = REGIONS.get(S.get('region'), {}).get('name', ''); city = S.get('city') or reg
    big = re.sub(r'\s*\([^)]*\)', '', city); big = big[:1].upper() + big[1:]
    la, lo = S['coords']; small = 'Map location is approximate' if S.get('approx') else f'{abs(la):.2f}° N   {abs(lo):.2f}° E'
    return ('WHERE IT LIES', big, f"{reg}, {C['name']}" if reg and reg not in big else C['name'], small)

def bites(subs, most=72):
    """Tall video: a long sentence is shown a few words at a time, so it never covers the picture."""
    out = []
    for s, e, tx in subs:
        words = tx.split(); n = max(1, math.ceil(len(tx) / most)); goal = len(tx) / n; parts, cur = [], []
        for w in words:
            cur.append(w)
            if len(parts) < n - 1 and len(' '.join(cur)) >= goal - 3: parts.append(cur); cur = []
        if cur: parts.append(cur)
        tot = sum(len(w) + 2 for w in words) or 1; at = s
        for i, p in enumerate(parts):
            to = at + (e - s) * sum(len(w) + 2 for w in p) / tot
            out.append((at, to if i == len(parts) - 1 else to - 0.4, ' '.join(p))); at = to
    return out

def make_frame(L, P):
    scenes, subs, _a, TOTAL = P; subs = bites(subs) if L.vert else subs; fly = L.film.get('fly')
    L.starts = {sc[1] for sc in scenes[1:] if film.transition_to(sc[0], sacred) in ('sand', 'sweep', 'dip')}
    def scene_at(t):
        for i, sc in enumerate(scenes):
            if sc[1] <= t < sc[2]: return i
        return len(scenes) - 1
    def draw(i, t, now):
        """Scene i at its own time t; now = the moment of the film (which picture is up)."""
        k, s, e, m = scenes[i]; L.now = now; L.key = k
        if fly and fly[0] <= now < fly[1]:
            u = now - fly[0]; span = fly[1] - fly[0]
            im = film.map_flight(L, u, min(2.8, span * 0.62), geo, C, S['coords'], OTHERS, where_lines())
            L.corner_logo(im)
            edge = min(1, (fly[1] - now) / 0.6) if fly[1] < e - 0.05 else 1        # in and out inside a scene: a dissolve
            if fly[0] > s + 0.05: edge = min(edge, u / 0.5)
            if edge >= 1: return im
            return Image.blend(FN.get(k, sc_today)(L, t, e - s, m), im, inout(edge))
        return FN.get(k, sc_today)(L, t, e - s, m)
    def fr(t, subs_on=True):
        i = scene_at(t); k, s, e, m = scenes[i]
        img = draw(i, min(t - s, e - s), t)
        if i + 1 < len(scenes):
            nk, ns, ne, nm = scenes[i + 1]; how = film.transition_to(nk, sacred); xf = film.XF[how]
            if t > e - xf: img = film.blend(how, img, draw(i + 1, 0, t if how == 'soft' and not (fly and abs(ns - fly[0]) < 0.05) else ns), (t - (e - xf)) / xf)
        if t < 0.5: img = Image.blend(Image.new('RGB', img.size), img, t / 0.5)
        if t > TOTAL - 1.0: img = Image.blend(img, Image.new('RGB', img.size), min(1, (t - (TOTAL - 1.0)) / 1.0))
        if subs_on and k not in ('intro', 'cta'):   # these scenes already show their words on screen
            if L.vert: draw_sub(img, t, subs, font_size=33, maxw=610, center_y=1096 if fly and fly[0] - 0.3 <= t < fly[1] else SUB_Y)
            else: draw_sub(img, t, subs)
        return img
    return fr

FORMATS = [('wide', (1280, 720)), ('short', (720, 1280))]
FORMATS = [f for f in FORMATS if A.format in (f[0], 'both')]
if A.still:
    for name, size in FORMATS:
        fr = make_frame(Layout(*size, SLIDES[name], FILM[name]), PLANS[name])
        for ts in A.still: fr(ts).save(OUT / f'still_{ts:05.1f}_{name}.jpg', quality=80)
    sys.exit()

wavs = {}
for name, (sc_, subs_, audio_, total_) in PLANS.items():
    fp = FILM[name]
    wavs[name] = mix_audio(OUT, audio_, total_, sc_, cues=fp['cues'], place=PLACE, quiet=[fp['named']] if fp['named'] else [], calm=fp['calm'], sacred=sacred, name=f'mix-{name}.wav',
                           seed=S['id'], categories=S.get('categories'))
    write_srt(subs_, OUT / ('subtitles.srt' if name == 'wide' else 'subtitles-short.srt'))
CREDITS = list(dict.fromkeys(' '.join(x for x in (credit_line(p), p.get('page'), licence_url(p.get('license'))) if x) for p in USED if credit_line(p)))
scenes = (PLANS.get('wide') or PLANS['short'])[0]
LAB = {'intro': 'Intro', 'history': 'History', 'today': 'The site today' if S.get('status') else 'Opening hours', 'see': "Don't miss", 'visit': 'Tickets and tips', 'go': 'Getting there', 'faith': FAITH, 'next': 'Tips and nearby places', 'end': 'Sources'}
reg = REGIONS.get(S.get('region'), {}).get('name', '')
SRC = ['GoSpotGuide (' + URL + ')'] + (history_sources() or (['Wikipedia'] if S.get('wiki') else [])) + [l.get('label', '') for l in ((S.get('tickets') or {}).get('links') or [])[:2]] + CREDITS
yt = publish.spot(OUT, S, REGIONS, COUNTRY, URL, [(sc[1], LAB[sc[0]]) for sc in scenes if sc[0] in LAB], (PLANS.get('wide') or PLANS['short'])[3], SRC,
                  SA_NOTICE if any(is_sharealike(p) for p in USED) else '')
print('title:', yt['title'], '| tags', len(yt['tags']))
def cover_pics(L):
    """Photos for the covers: only ones that are in the video (so they are credited), wide ones first. The map if there are none."""
    if not USED: m_ = L.map_bg(); return [m_, m_, m_ if L.vert else m_.crop((m_.width // 2, 0, m_.width, m_.height))]
    out = []
    for n in dict.fromkeys(n for _, _, n in L.slides): out.append(Image.open(L.clips[n][len(L.clips[n]) // 2]).convert('RGB') if n in L.clips else open_photo(PH[n]['path']))
    return sorted(out, key=lambda im: im.width / im.height < 1.2)
for name, _ in FORMATS:
    if not A.pack: progress.begin('draw', name, PLANS[name][3] * FPS)
for name, size in FORMATS:
    PL = PLANS[name]; L = Layout(*size, SLIDES[name], FILM[name]); fr = make_frame(L, PL)
    publish.covers(OUT, cover_pics(L), publish.cover_name(S), S.get('nativeName'), publish.cover_label(S, REGIONS, C['name']),
                   publish.spot_hook(S), logo, wide=name == 'wide', short=name == 'short', beside=sacred)
    if A.pack: continue
    encode(fr, size, PL[3], wavs[name], OUT / f'{A.spot}-{name}.mp4', name)
