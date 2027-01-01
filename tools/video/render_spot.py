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
import cv2, numpy as np
from PIL import Image, ImageCms, ImageFilter, ImageOps
sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import (HERE, ROOT, PHOTOS, NAVY, NAVY2, ACCENT, WHITE, MUTED, FLAG, GREEN, AMBER, F, AR, ease, inout, text, wrap, chip, cover,
                    synth, layout, mix_audio, write_srt, site_spots, site_media,
                    COUNTRIES, theme, country_of, outline, safe_photos, is_owner, is_visitor, credit_line, is_sharealike, licence_url, SA_NOTICE, VOICES, K, px, P, canvas, SD)
from sound import VOICE_NOTE
import film, progress, publish, cinema
from cinema import E, O, lin, write, FPS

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
        area = f'the {region} of ' if region.endswith('Region') else '' if not region or region in city or COUNTRY != 'uae' else f'the emirate of {region}, in '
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
    for a_, b_ in ((r'\bAED', 'dirhams'), (r'\bEGP', 'Egyptian pounds'), ('€', 'euros')):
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
    return layout(tts, gap=0.55, lead=0.7, tail=0.8, end_extra=2.0)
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
            'bir-al-saidani-al-bad', 'maqna', 'tayeb-ism', 'bagawat-necropolis', 'abu-mena', 'monastery-saint-simeon', 'coptic-museum', 'afif-heritage-landmarks', 'madinah-dates-market'}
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
        if n: cues.append((s - 0.3, 'sweep' if key in ('visit', 'end', 'cta') else 'soft'))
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

def load(i): return i, cinema.Shot(open_photo(PH[i]['path']))
SHOTS = {}
if not (A.pack and A.script_only) and any('clip' not in m_ for m_ in PH):
    from multiprocessing import get_context
    with get_context('fork').Pool(min(4, os.cpu_count() or 2)) as pool: SHOTS = dict(pool.imap(load, [i for i, m_ in enumerate(PH) if 'clip' not in m_]))
    for i, s_ in SHOTS.items(): print('photo', i + 1, 'depth' if s_.deep else 'flat', (s_.why or [''])[-1])
def title_picture():
    """The picture the name stands in: open sky above a clean skyline if there is one, else the first photo."""
    deep = [i for i, s_ in SHOTS.items() if s_.deep and s_.w > s_.h * 1.1]
    return next((i for i in deep if SHOTS[i].room > .55), max(deep, key=lambda i: SHOTS[i].room) if deep and max(SHOTS[i].room for i in deep) > .3 else next(iter(SHOTS), 0))
TITLE = title_picture() if PH else None

def slides(P, f_):
    """Which picture is on screen when: [(start, end, index)], up to the end card. It opens with a few quick shots, then the
    name's picture; after that every picture gets its turn before any repeats, and the cut falls between two sentences."""
    if not PH: return []
    end = next((sc[1] for sc in P[0] if sc[0] in ('end', 'cta')), P[3]); fly, named = f_['fly'], f_['named']; intro = P[0][0][2]
    used = {n: 0 for n in range(len(PH))}; out = []; last = [-1]
    def pick(skip=None):
        c = [n for n in used if n != skip and n != last[0]] or [n for n in used if n != skip] or list(used)
        n = min(c, key=lambda n: (used[n], (n - last[0] - 1) % len(PH))); used[n] += 1; last[0] = n; return n
    t = 0.0
    if named and len(PH) > 1:
        cut = named - 0.12; k = max(1, min(len(PH) - 1, round(cut / 2.1)))
        for j in range(k): out.append((cut * j / k, cut * (j + 1) / k, pick(TITLE)))
        t = cut
    out.append((t, intro, TITLE)); used[TITLE] += 1; last[0] = TITLE; t = intro
    stops = sorted([sc[1] for sc in P[0][1:] if not re.fullmatch(r'history\d+', sc[0]) and intro + .1 < sc[1] < end] + ([fly[0]] if fly else []))
    talk = [a - 0.12 for a, _, _ in P[1]]; hold = min(6.5, max(3.8, (end - t) / max(1, len(PH))))
    while t < end - 0.01:
        if fly and abs(t - fly[0]) < 0.05: t = min(end, fly[1] - 0.5); continue
        n = pick(); e = t + min(hold, PH[n].get('clip', 99)); near = [x for x in talk if t + 2.6 < x and abs(x - e) < 1.6 and x - t <= PH[n].get('clip', 99)]
        if near: e = min(near, key=lambda x: abs(x - e))
        if end - e < 2: e = end
        nx = next((x for x in stops if x > t + 0.05), None)
        if nx is not None and e > nx - (2.2 if 'clip' not in PH[n] else 0): e = nx     # a clip never freezes to fill time
        out.append((t, e, n)); t = e
    return out
SLIDES = {k_: slides(v_, FILM[k_]) for k_, v_ in PLANS.items()}
for k_, f_ in FILM.items(): f_['cues'] += [(a - 0.05, 'soft') for a, _, _ in SLIDES[k_][1:] if f_['named'] and a < f_['named'] - 0.3]
USED = [PH[i] for i in sorted({n for sl in SLIDES.values() for _, _, n in sl})]
print('pictures:', len(PH), 'shown:', {k_: len({n for _, _, n in sl}) for k_, sl in SLIDES.items()})
FAITH = 'In Islamic tradition' if COUNTRY == 'saudi-arabia' else 'Faith and tradition'
TEXT = dict(script); TEXT.update(SHORT_SC)
SHORT = re.sub(r'\s*\([^)]*\)', '', S['name']).strip() or S['name']
OTHERS = [x['coords'] for x in data['spots'] if x['id'] != A.spot and x.get('coords')]
def place_line():
    reg = REGIONS.get(S.get('region'), {}).get('name', ''); city = re.sub(r'\s*\([^)]*\)', '', S.get('city') or reg); city = city[:1].upper() + city[1:]
    return city + (f', {reg}' if reg and reg not in city and not reg.startswith(city) else f", {C['name']}")
PLACE_LINE = place_line()
NATIVE = re.sub(r'\s*[(（][^)）]*[)）]?', '', S.get('nativeName') or '').strip(); NATIVE = NATIVE if NATIVE and cinema.width(NATIVE, 'text', 46) < 900 else ''
NAME = SHORT.split(', ')[0] if ', ' in SHORT and SHORT.split(', ', 1)[1] in PLACE_LINE else SHORT      # 'Old Village, NEOM': the place line says NEOM
logo = Image.open(ROOT / 'assets' / 'logo-white.png').convert('RGBA')
def logo_at(img, h, x, y, a=1.0, anchor='l'):
    m = _logos.get(h)
    if m is None: m = _logos[h] = np.asarray(logo.resize((int(logo.width * h / logo.height), h), Image.LANCZOS)).astype(np.float32)
    x = int(x - (m.shape[1] if anchor == 'r' else m.shape[1] / 2 if anchor == 'c' else 0)); y = int(y); k = m[..., 3:] / 255 * a; g = 16; q = _logos.get((h, 's'))
    if q is None: q = _logos[h, 's'] = cv2.GaussianBlur(np.pad(m[..., 3] / 255, g), (0, 0), 7)[..., None] * .75
    r = img[max(0, y - g):y + h + g, max(0, x - g):x + m.shape[1] + g]; r[:] = (r * (1 - q[:r.shape[0], :r.shape[1]] * a)).astype(np.uint8); r = img[y:y + h, x:x + m.shape[1]]
    r[:] = (r * (1 - k) + m[..., :3] * k).astype(np.uint8)
_logos = {}
ROWS = {'today': ('Before you go', 'Opening hours' if not S.get('status') else 'The site today'), 'visit': ('Plan your visit', 'Tickets and tips'), 'go': ('Plan your visit', 'Getting there'), 'next': ('Before you go', 'Tips and nearby')}
ROW = [('Opening hours', 'Opening hours'), ('Tickets', 'Tickets'), ('How to book', 'How to book'), ('How to visit', 'How to visit'), ('Access', 'Access'), ('Please note', 'Please note'), ('Best time to visit', 'Best time'),
       ('Time needed', 'Time needed'), ('What to wear', 'What to wear'), ('By road', 'By road'), ('Nearest airport', 'Nearest airport'), ('Bus, train and taxi', 'Bus, train and taxi'), ('Useful tip', 'Tips'), ('Nearby', 'Nearby')]
EDGE = 1250        # wide video, practical screens: words left of this, the picture right of it

class Layout:
    """One video (wide or tall): what is on the screen at any moment."""
    def __init__(self, size, sl, plan_, P):
        self.W, self.H = size; self.tall = self.H > self.W; self.slides = list(sl); self.film = plan_; self.scenes, self.subs, audio, self.total = P
        self.clips, self.upright, self.under, self._tmp = {}, set(), {}, []; seen = {}; self.again = []
        for _, _, n in self.slides: self.again.append(seen.get(n, 0)); seen[n] = seen.get(n, 0) + 1
        for n in sorted(seen):
            if 'clip' in PH[n]: self.clips[n] = self.clip(n)
            else: self.low(n, Image.fromarray(SHOTS[n].im))
        W, H = size
        if self.tall:
            c = 1 - np.clip((np.arange(cinema.PANEL) / cinema.PANEL - 0.88) / 0.12, 0, 1) ** 1.5; self.edge = np.repeat((c * 255).astype(np.uint8)[:, None], W, 1)[..., None].astype(np.float32) / 255
        elif self.slides:
            n = self.slides[0][2]; im = Image.open(self.clips[n][0]).convert('RGB') if n in self.clips else Image.fromarray(SHOTS[n].im)
            self.back = np.asarray(cover(im.resize((96, 54)), W, H).filter(ImageFilter.GaussianBlur(40))); self.back = (self.back * .26 + np.float32(cinema.DARK) * .7).astype(np.uint8)
        said = dict((id_, x) for id_, x in zip(range(len(audio)), audio)); timed = []; k = 0
        for key, s, e, m in self.scenes:
            for i in range(len(m)):
                t0, dur, shown = self.subs[k]; wav = audio[k][1]; k += 1
                if key in ROWS or key in ('end', 'cta') or (key == 'see' and i): continue       # these screens show their words themselves
                ws = cinema.word_times(OUT / wav, speakable(shown), shown); timed.append((t0, ws))
        self.caps = cinema.Captions(timed, self.tall)
        fly = plan_['fly']; self.joins = sorted([(sc[1], .9 if sc[0] in ('end', 'cta') else .45, sc[0] in ('end', 'cta')) for sc in self.scenes[1:]] + ([(x, .5, False) for x in fly if not any(abs(x - sc[1]) < .3 for sc in self.scenes)] if fly else []))
        self.pages = {k_: self.paginate(k_) for k_ in ROWS if k_ in TEXT}; self.named = self.place_title()

    # ----- pictures -----
    def low(self, n, im):
        """Tall video: below a landscape picture the same picture goes on, dark and out of focus."""
        if not self.tall: return
        if im.width / im.height <= .72: self.upright.add(n); return
        b = np.asarray(cover(im.crop((0, im.height // 2, im.width, im.height)).resize((90, 160), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)), self.W, self.H))
        self.under[n] = (b * .42 + np.float32(cinema.DARK) * .55).astype(np.uint8)
    def clip(self, n):
        td = tempfile.TemporaryDirectory(); self._tmp.append(td); m = PH[n]; w, h = self.W, self.H
        if self.tall:
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f"{m['from']:.3f}", '-i', str(m['path']), '-frames:v', '1', td.name + '/look.png'], capture_output=True)
            if os.path.exists(td.name + '/look.png'):
                self.low(n, Image.open(td.name + '/look.png').convert('RGB'))
                if n in self.under: h = cinema.PANEL
        return cinema.clip_frames(m, (w, h), m['hdr'], td.name)
    def slide(self, now): return next((i for i, s in enumerate(self.slides) if now < s[1] - 1e-6), len(self.slides) - 1)
    def place_view(self, i):
        """Size of the picture's window, and the camera's way through it."""
        s, e, n = self.slides[i]; w, h = self.W, self.H if not self.tall or n in self.upright else cinema.PANEL
        if n == TITLE and self.is_title(i): return w, h, (.5, .47, 1.03), (.5, .51, 1.13), .11
        return (w, h, *cinema.move(SHOTS[n], i, self.again[i], e - s, w, h))
    def is_title(self, i): return self.film['named'] is not None and self.slides[i][0] <= self.film['named'] < self.slides[i][1]
    def picture(self, t, now, W=None, behind=None):
        """The picture that belongs to the moment `now`, as it looks at time t. W: a narrower window (practical screens)."""
        i = self.slide(now); s, e, n = self.slides[i]; p = min(1.08, max(-.08, (t - s) / max(.5, e - s)))
        if n in self.clips:
            fr = self.clips[n]; im = cv2.cvtColor(cv2.imread(str(fr[min(len(fr) - 1, max(0, int((t - s) * FPS)))])), cv2.COLOR_BGR2RGB)
            if behind: im = behind(im)
            if W: x = (im.shape[1] - W) // 2; im = im[:, x:x + W].copy()
        elif W: im = SHOTS[n].view(W, self.H, p, *cinema.move(SHOTS[n], i, self.again[i], e - s, W, self.H))
        else: w, h, a, b, lean = self.place_view(i); im = SHOTS[n].view(w, h, p, a, b, lean, behind)
        if self.tall and im.shape[0] < self.H: out = self.under[n].copy(); h = im.shape[0]; out[:h] = (out[:h] * (1 - self.edge) + im * self.edge).astype(np.uint8); return out
        return im if W else cinema.vignette(im, .55 if self.tall else .30)
    def ground(self, t, now, behind=None):
        """Full screen: the picture, or the map for a place without a usable photo."""
        if self.slides: return self.picture(t, now, behind=behind)
        im = cinema.themap(self.W, self.H, COUNTRY, C, S['coords'], t, 1, ACCENT, SHORT, '', '', OTHERS, (.5, .30) if self.tall else (.72, .46), hold=True)
        return behind(im) if behind else im

    # ----- the name -----
    def place_title(self):
        """Where the name goes: as large as fits, in the sky, a little of it hidden by the place; in front when there is no clean sky."""
        W, H = self.W, self.H; tall = self.tall; mx = W * (.88 if tall else .84); top = 330 if tall else 214; big = 158 if tall else 196
        if not self.slides: mx = 950 if not tall else mx
        def fits(size):
            f = lambda s: cinema.width(s, 'title', size, size * .03); w = NAME.split(); two = min(((max(f(' '.join(w[:k])), f(' '.join(w[k:]))), k) for k in range(1, len(w))), default=None)
            return [x for x in ([NAME] if f(NAME) <= mx else None, [' '.join(w[:two[1]]), ' '.join(w[two[1]:])] if two and two[0] <= mx else None) if x]
        i = next((i for i in range(len(self.slides)) if self.is_title(i)), None); n = self.slides[i][2] if i is not None else None
        if n is not None and n in SHOTS and SHOTS[n].deep:
            w, h, a, b, lean = self.place_view(i); A_ = [cv2.resize(SHOTS[n].cover(w, h, p, a, b, lean), (w // 4, h // 4), interpolation=cv2.INTER_AREA) / 255. for p in (.15, .95)]
            for size in range(big, 71 if tall else 95, -8):
                best = None
                for ln in fits(size):
                    for y, cx in ((y, cx) for y in range(top, int(h * .55), 16) for cx in ((.5, .36, .64) if not tall else (.5, .42, .58))):
                        got = []; lw = max(cinema.width(PLACE_LINE, 'semi', 44), *(cinema.width(s_, 'title', size, size * .03) for s_ in ln)); x0, x1 = w * cx - lw / 2, w * cx + lw / 2
                        if x0 < 60 or x1 > w - 60 or max(A1[(y - 130) // 4:y // 4, int(x0 / 4):int(x1 / 4)].mean() for A1 in A_) > .02: continue      # the small lines above the name stand in clear sky
                        for A1 in A_:
                            for j, s_ in enumerate(ln):
                                ww = cinema.width(s_, 'title', size, size * .03); y0 = y + j * size * 1.05 + size * .28; box = A1[int(y0 / 4):int((y0 + size * .78) / 4), int((w * cx - ww / 2) / 4):int((w * cx + ww / 2) / 4)]
                                got.append((box.mean(), max((c.mean() for c in np.array_split(box, max(3, len(s_)), 1)), default=1), box[:max(1, len(box) // 2)].mean()) if box.size else (1, 1, 1))
                        if max(g[0] for g in got) <= .13 and max(g[1] for g in got) <= .42 and max(g[2] for g in got) <= .05:
                            sc = max(g[0] for g in got) - y * 1e-5 - (len(ln) - 1) * .02 - (cx != .5) * .03
                            if best is None or sc > best[0]: best = (sc, ln, y, cx)
                if best:
                    s_ = SHOTS[n].sky; lum = s_[int(s_.shape[0] * .1):int(s_.shape[0] * .4)].mean(); print('title:', 'tall' if tall else 'wide', 'behind the place, size', size, 'y', best[2], 'sky', round(lum))
                    return dict(lines=best[1], size=size, y=best[2], behind=True, shadow=.35 if lum < 165 else .75, cx=W * best[3])
        size = next((z for z in range(big - 20, 50, -6) if fits(z)), 56); ln = (fits(size) or [cinema.lines(NAME, 'title', size, mx)])[0]; print('title:', 'tall' if tall else 'wide', 'in front, size', size)
        y = (H * .56 if not self.slides else cinema.PANEL * .62) if tall else H * .36 if not self.slides else H * .60 - size * len(ln) * .9
        return dict(lines=ln, size=size, y=int(y), behind=False, shadow=1.0, cx=W / 2 if self.slides or tall else 560)
    def title(self, img, t, t0):
        q = self.named; z = q['size']; f = cinema.font(cinema.face(q['lines'][0], 'title'), z); n = 0
        for j, s_ in enumerate(q['lines']):
            x = q['cx'] - cinema.width(s_, 'title', z, z * .03) / 2
            for i, c in enumerate(s_):
                p = O((t - t0 - n * .035) / .7); n += 1
                if c != ' ' and p > 0: write(img, c, x + f.getlength(s_[:i]) + i * z * .03, q['y'] + j * z * 1.05 + z * .36 * (1 - p) - 2.2 * (t - t0), 'title', z, min(1, p * 1.4), shadow=q['shadow'])
        return img

    # ----- screens -----
    def corner(self, img, now):
        logo_at(img, 42 if not self.tall else 46, self.W - 48, 44 if not self.tall else 60, .9, 'r')
        if self.slides:
            s = credit_line(PH[self.slides[self.slide(now)][2]])
            if s: write(img, s, self.W - 48, 100 if not self.tall else 120, 'text', 23 if not self.tall else 26, .95, anchor='r', shadow=1.0)
    def chapter(self, img, s, t, sec=3.4):
        a = O((t - .25) / .5) * (1 - lin(t, sec - .4, sec))
        if a > 0: write(img, s, 96 - 24 * (1 - a), 84, 'title', 84, a, shadow=1.0)
    def date(self, img, key, t):
        L = self.film['dates']; every = sorted({x[3] for v in L.values() for x in v}); before = []
        for k, v in L.items():
            if k == key: break
            before += [x[3] for x in v]
        for a0, a1, lab, val in L.get(key, []):
            if t < a0: break
            before.append(val); a = O((t - a0) / .5) * (1 - lin(t, a1, a1 + .3))
            if a <= 0: continue
            x, y, z = (64, 1010, 128) if self.tall else (96, self.H - 420, 150)
            while cinema.width(lab, 'title', z) > (930 if self.tall else 1100): z -= 6
            write(img, lab, x, y + 26 * (1 - O((t - a0) / .5)), 'title', z, a, shadow=1.0); y += int(z * 1.32)
            if len(every) < 2: continue
            w = 640; X = lambda v: int(x + 8 + w * every.index(v) / (len(every) - 1)); ov = img.copy()
            cv2.line(ov, (x + 8, y), (x + 8 + w, y), cinema.WHITE, 2, cv2.LINE_AA)
            for v in every: cv2.circle(ov, (X(v), y), 7, ACCENT if v in before else (170, 174, 180), -1, cv2.LINE_AA)
            cv2.circle(ov, (X(val), y), 12, cinema.WHITE, -1, cv2.LINE_AA); cv2.circle(ov, (X(val), y), 7, ACCENT, -1, cv2.LINE_AA); cv2.addWeighted(ov, a, img, 1 - a, 0, img)
    def paginate(self, key):
        """The sentences of a practical screen, laid out; when the screen is full, the page turns."""
        pages, y = [[]], 262
        for i, s_ in enumerate(TEXT.get(key) or []):
            lab, val = next(((b, s_[len(a) + 2:]) for a, b in ROW if s_.startswith(a + ': ')), (None, s_)); val = clause(val); ln = cinema.lines(val[:1].upper() + val[1:], 'text', 44, EDGE - 96 - 60)
            h = (46 if lab else 0) + 57 * len(ln) + 32
            if y + h > self.H - 50 and pages[-1]: pages.append([]); y = 262
            pages[-1].append((i, lab, ln, y)); y += h
        return pages
    def rows(self, img, key, t, m):
        small, big = ROWS[key]; a = O((t - .1) / .5); write(img, small, 98, 84, 'semi', 32, a, ACCENT, shadow=0); write(img, big, 94, 122, 'title', 82, a, shadow=0)
        at = lambda i: (m[i] if i < len(m) else m[-1] + 1.5 * (i - len(m) + 1)) - .1; pages = self.pages[key]
        for n, pg in enumerate(pages):
            if not pg: continue
            off = lin(t, at(pages[n + 1][0][0]) - .35, at(pages[n + 1][0][0]) - .05) if n + 1 < len(pages) else 0
            for i, lab, ln, y in pg:
                k = O((t - at(i)) / .5) * (1 - off); y0 = y + 16 * (1 - O((t - at(i)) / .5))
                if k <= 0: continue
                now = 1 - .38 * E((t - at(i + 1)) / .5) if i + 1 < len(TEXT[key]) else 1
                if lab: write(img, lab, 98, y0, 'bold', 30, k * now, ACCENT, shadow=0); y0 += 44
                for l in ln: write(img, l, 98, y0, 'text', 44, k * now, shadow=0); y0 += 57
    def see(self, img, t, m):
        tx = TEXT['see']
        if t < (m[1] if len(m) > 1 else 99): self.chapter(img, "Don't miss", t, min(3.4, m[1] - .1 if len(m) > 1 else 3.4))
        i = max((j for j in range(1, len(m)) if t >= m[j] - .1), default=0)
        if not i: return
        a = O((t - m[i] + .1) / .45) * (1 - (lin(t, m[i + 1] - .35, m[i + 1] - .12) if i + 1 < len(m) else 0)); z = 72; ln = cinema.lines(clause(tx[i]), 'title', z, 1500)
        while len(ln) > 3 and z > 46: z -= 6; ln = cinema.lines(clause(tx[i]), 'title', z, 1600)
        y = self.H - 92 - int(z * 1.24) * len(ln)
        for l in ln: write(img, l, 96, y + 18 * (1 - O((t - m[i] + .1) / .45)), 'title', z, a, shadow=1.0); y += int(z * 1.24)
    def still(self, t, k):
        """The name's picture once more, held back, under the end card."""
        if not self.slides: return cinema.dim(self.ground(t, t), k)
        n = TITLE
        if n in self.clips: im = cv2.cvtColor(cv2.imread(str(self.clips[n][-1])), cv2.COLOR_BGR2RGB)
        else: h = cinema.PANEL if self.tall and n not in self.upright else self.H; im = SHOTS[n].view(self.W, h, lin(t, 0, 16), (.5, .52, 1.14), (.5, .50, 1.03))
        if im.shape[0] < self.H: out = self.under[n].copy(); h = im.shape[0]; out[:h] = (out[:h] * (1 - self.edge) + im * self.edge).astype(np.uint8); im = out
        return cinema.dim(cinema.vignette(im), k)
    def end(self, t):
        img = self.still(t, .34); k = O((t - .2) / .7); x = 96; logo_at(img, 84, x, 96 + int(24 * (1 - k)), k); y = 250; z = 92
        while len(cinema.lines(NAME, 'title', z, 780)) > 2: z -= 6
        for l in cinema.lines(NAME, 'title', z, 780): write(img, l, x - 3, y, 'title', z, k); y += int(z * 1.12)
        a = O((t - .7) / .6); y += 26; write(img, 'Map and full story:', x, y, 'text', 40, a); write(img, 'GoSpotGuide.com', x, y + 52, 'bold', 52, a, ACCENT)
        write(img, 'Check official sources before you go.', x, y + 140, 'text', 32, a, cinema.SOFT); write(img, '@gospotguide on YouTube, Facebook and TikTok', x, y + 188, 'text', 32, a, cinema.SOFT)
        src = ['GoSpotGuide: ' + S['name'] + ' page'] + (history_sources()[:6] or (['Wikipedia'] if S.get('wiki') else [])) + [l_.get('label', '') for l_ in ((S.get('tickets') or {}).get('links') or [])[:2]]
        src += sorted({credit_line(p) for p in USED} - {''})[:5]
        if any(is_sharealike(p) for p in USED): src.append('Includes CC BY-SA photos (cropped, colours adjusted); this video is shared under CC BY-SA 4.0')
        elif any(credit_line(p) for p in USED): src.append('Photos cropped, colours adjusted')
        src += ['Map: Natural Earth (public domain)', 'Voice: ' + VOICE_NOTE + '. Music and sound: original, made by GoSpotGuide']; x = 1010; y = 96
        write(img, 'Sources', x, y, 'title', 48, a); y += 84; z = 26
        while sum(len(cinema.lines(s_, 'text', z, 820)) * z * 1.32 + 12 for s_ in src) > self.H - y - 50 and z > 17: z -= 1
        for i, s_ in enumerate(src):
            for l in cinema.lines(s_, 'text', z, 820): write(img, l, x, y, 'text', z, O((t - 1.0 - i * .12) / .5), cinema.WHITE if i == 0 else cinema.SOFT); y += int(z * 1.32)
            y += 12
        return img
    def cta(self, t):
        img = self.still(t, .62); W = self.W; k = O((t - .1) / .6); logo_at(img, 104, W / 2, 330 + int(24 * (1 - k)), k, 'c'); y = 560; z = 104
        while len(cinema.lines(NAME, 'title', z, 940)) > 2: z -= 6
        for l in cinema.lines(NAME, 'title', z, 940): write(img, l, W / 2, y, 'title', z, k, anchor='c', shadow=1.0); y += int(z * 1.12)
        a = O((t - .45) / .6); write(img, 'Watch the full story', W / 2, 1330, 'semi', 64, a, anchor='c'); write(img, 'on our channel', W / 2, 1410, 'semi', 64, a, anchor='c')
        b = O((t - .9) / .6); write(img, '@gospotguide', W / 2, 1520, 'bold', 56, b, ACCENT, 'c'); write(img, 'YouTube, Facebook and TikTok', W / 2, 1600, 'text', 40, b, cinema.SOFT, 'c'); return img
    def scene(self, now): return next((i for i, sc in enumerate(self.scenes) if sc[1] <= now < sc[2]), len(self.scenes) - 1)
    def view(self, t, now):
        """The screen that belongs to the moment `now`, as it looks at time t (they differ only while two screens melt together)."""
        i = self.scene(now); key, s, e, m = self.scenes[i]; u = t - s; fly = self.film['fly']
        if fly and fly[0] <= now < fly[1]:
            span = fly[1] - fly[0]; img = cinema.themap(self.W, self.H, COUNTRY, C, S['coords'], t - fly[0], min(3.0, span * .62), ACCENT, NAME, PLACE_LINE, 'Map location is approximate' if S.get('approx') else '', OTHERS, (.50, .36) if self.tall else (.46, .44))
            logo_at(img, 42 if not self.tall else 46, self.W - 48, 44 if not self.tall else 60, .9, 'r'); return cinema.vignette(img) if not self.tall else img
        if key == 'end' and not self.tall: return self.end(u)
        if key == 'cta' or key == 'end': return self.cta(u)
        if key in ROWS and key in TEXT and not self.tall:
            if self.slides: img = self.back.copy(); img[:, EDGE:] = self.picture(t, now, self.W - EDGE)
            else: img = self.ground(t, now)
            self.rows(img, key, u, m); self.corner(img, now); return img
        if key == 'intro':
            t0 = s + m[-1] - .15 if len(m) > 1 else s + .3; named = now >= t0 - .13
            img = self.ground(t, now, (lambda b: self.title(b, t, t0)) if named and self.named['behind'] else None)
            if named:
                if not self.named['behind']: img = self.title(cinema.dim(img, 1 - .42 * E((t - t0 + .1) / .8)) if self.slides else img, t, t0)      # no clean sky: the picture steps back a little for the name
                a = O((t - t0 - .55) / .5); y = self.named['y']; write(img, PLACE_LINE, self.named['cx'], y - (62 if self.tall else 58), 'semi', 44, a, anchor='c', shadow=1.0)
                if NATIVE: write(img, NATIVE, self.named['cx'], y - (136 if self.tall else 124), 'text', 46, a, anchor='c', shadow=1.0)
            self.corner(img, now); return img
        img = self.ground(t, now)
        if key == 'see': self.see(img, u, m)
        elif key == 'short':
            tx = TEXT.get('short') or []
            if len(tx) > 1 and tx[0] == KNOW: write(img, 'One thing to know first', self.W / 2, 1336, 'semi', 42, O((u - .2) / .5) * (1 - lin(u, m[2] - .5, m[2] - .2) if len(m) > 2 else 1), ACCENT, 'c', 1.0)
        else:
            if key == 'history': self.chapter(img, 'History' if S.get('history') else 'About', u)
            if key == 'faith': self.chapter(img, FAITH, u)
            self.date(img, key, u)
        self.corner(img, now); return img
    def frame(self, t):
        j = next((x for x in self.joins if abs(t - x[0]) < x[1] / 2), None)
        if not j: img = self.view(t, t)
        else:
            b, d, dip = j; q = lin(t, b - d / 2, b + d / 2)
            if dip: img = cinema.dim(self.view(t, b - .01), 1 - E(q * 2)) if q < .5 else cinema.dim(self.view(max(t, b), b + .01), E(q * 2 - 1))
            else: img = cv2.addWeighted(self.view(t, b - .01), 1 - E(q), self.view(t, b + .01), E(q), 0)
        img = np.ascontiguousarray(img); self.caps.draw(img, t); return cinema.dim(img, E(lin(t, 0, .35)) * (1 - E(lin(t, self.total - .9, self.total - .05))))

FORMATS = [('wide', (1920, 1080)), ('short', (1080, 1920))]
FORMATS = [f for f in FORMATS if A.format in (f[0], 'both')]
if A.still:
    for name, size in FORMATS:
        L = Layout(size, SLIDES[name], FILM[name], PLANS[name])
        for ts in A.still: Image.fromarray(L.frame(ts)).save(OUT / f'still_{ts:05.1f}_{name}.jpg', quality=88)
    sys.exit()

wavs = {}
for name, (sc_, subs_, audio_, total_) in PLANS.items():
    fp = FILM[name]
    wavs[name] = mix_audio(OUT, audio_, total_, sc_, cues=fp['cues'], place=PLACE, quiet=[fp['named']] if fp['named'] else [], calm=fp['calm'], sacred=sacred, name=f'mix-{name}.wav', polish=True,
                           seed=S['id'], categories=S.get('categories'))
    write_srt(subs_, OUT / ('subtitles.srt' if name == 'wide' else 'subtitles-short.srt'))
CREDITS = list(dict.fromkeys(' '.join(x for x in (credit_line(p), p.get('page'), licence_url(p.get('license'))) if x) for p in USED if credit_line(p)))
scenes = (PLANS.get('wide') or PLANS['short'])[0]
LAB = {'intro': 'Intro', 'history': 'History', 'today': 'The site today' if S.get('status') else 'Opening hours', 'see': "Don't miss", 'visit': 'Tickets and tips', 'go': 'Getting there', 'faith': FAITH, 'next': 'Tips and nearby places', 'end': 'Sources'}
reg = REGIONS.get(S.get('region'), {}).get('name', '')
SRC = ['GoSpotGuide (' + URL + ')'] + (history_sources() or (['Wikipedia'] if S.get('wiki') else [])) + [l.get('label', '') for l in ((S.get('tickets') or {}).get('links') or [])[:2]] + CREDITS + (['Photos are cropped and their colours adjusted'] if any(not is_owner(p) and credit_line(p) for p in USED) else [])
yt = publish.spot(OUT, S, REGIONS, COUNTRY, URL, [(sc[1], LAB[sc[0]]) for sc in scenes if sc[0] in LAB], (PLANS.get('wide') or PLANS['short'])[3], SRC,
                  SA_NOTICE if any(is_sharealike(p) for p in USED) else '')
print('title:', yt['title'], '| tags', len(yt['tags']))
def cover_pics(L):
    """Pictures for the covers: only ones that are in the video (so they are credited), wide ones first. The map if there are none."""
    if not USED:
        m_ = Image.fromarray(L.ground(0, 1)); return [m_, m_, m_ if L.tall else m_.crop((m_.width // 2, 0, m_.width, m_.height))]
    out = []
    for n in dict.fromkeys(n for _, _, n in L.slides): out.append(Image.open(L.clips[n][len(L.clips[n]) // 2]).convert('RGB') if n in L.clips else Image.fromarray(SHOTS[n].im))
    return sorted(out, key=lambda im: im.width / im.height < 1.2)
for name, _ in FORMATS:
    if not A.pack: progress.begin('draw', name, PLANS[name][3] * FPS)
for name, size in FORMATS:
    PL = PLANS[name]; L = Layout(size, SLIDES[name], FILM[name], PL)
    publish.covers(OUT, cover_pics(L), publish.cover_name(S), S.get('nativeName'), publish.cover_label(S, REGIONS, C['name']),
                   publish.spot_hook(S), logo, wide=name == 'wide', short=name == 'short', beside=sacred)
    if A.pack: continue
    cinema.encode(L.frame, size, PL[3], wavs[name], OUT / f'{A.spot}-{name}.mp4', name)
