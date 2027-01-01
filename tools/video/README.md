# Video tools

Explainer videos built from the site's own data, with an English voice, graphics, subtitles and YouTube text.
Nothing here is copied into `dist/` or affects the website.

```bash
bash tools/video/setup.sh                                    # once: Kokoro TTS + voice model (not committed)

python3 tools/video/render_history.py                        # Saudi Arabia history: 16:9 + Short -> out/history/
python3 tools/video/render_history.py --country turkey       # Türkiye (or uae, egypt): wide + Short -> out/turkey-history/
python3 tools/video/render_history.py --format short --short-style classic   # the old history Short layout
python3 tools/video/render_spot.py --spot hegra              # one spot: 16:9 + Short           -> out/spot-hegra/
python3 tools/video/render_spot.py --spot hegra --format short --voice joe --speed 1.3 --photos 1,3
python3 tools/video/render_spot.py --spot hegra --media my-files/   # extra photos and clips, mixed with the site's photos
python3 tools/video/render_spot.py --spot hegra --script-only    # write the narration only (script.json)
python3 tools/video/render_spot.py --spot hegra --script edited.json
python3 tools/video/render_spot.py --spot hegra --pack           # covers and YouTube text only, no video
python3 tools/video/render_history.py --still 30 90         # preview frames only (both scripts)
```

Each run writes: `*-wide.mp4` (1280×720), `*-short.mp4` (720×1280, YouTube Shorts), three covers
(`thumbnail.jpg`, `-2`, `-3`) and `thumbnail-short.jpg`, `subtitles.srt`, `youtube.txt` / `youtube.json` (titles, description
with facts, chapters and sources, tags, Arabic title and description, pinned comment, Shorts text, caption, upload settings) and `script.json` (the narration that was used).

Needs Python 3 with Pillow (with raqm, for Arabic) and numpy, ffmpeg, Node, and the Inter and DejaVu fonts.

- `common.py`: shared drawing, word-highlight subtitles, timing, encoding, SRT, site data loading.
- `publish.py`: the covers and all YouTube text, from the page's own data and the site's Arabic translations. Keeps YouTube's limits
  (title 100, tags 500, chapters of 10 s or more) and says "Hours" or "Tickets" only when the page has them. On holy places the
  words of the main cover sit next to the picture, not on it.
- Each spot has its own music (tune, key, scale, tempo, instrument, drum), chosen from its id and categories; the same every time.
- `sound.py`: narration with Kokoro TTS and the original soundtrack made in code (drone, oud-like strings, frame drum, wind, whooshes), ducked under the voice.
- `history_short.py` + `saudi-history-short.json`: the history Short (default since 26 Dec 2026, approved by the owner): its own
  1080x1920 design for phones (big map and timeline on top, the year and words below, site photos credited, every spot on the map
  for Vision 2030, the live place count on the end card and in the voice), a shorter narration read a little faster (`--short-speed`,
  default 0.9), 30 fps. Sound from `short_music.py`: a soft music bed made in code ducked under the voice (the Iqamly bot's music) and card
  sounds made with Earshot (`sfx-earshot/`, MIT, see CREDITS.md). `render_history.py --short-style classic` gives the old Short.
  Since 26 Dec 2026 the 16:9 history video uses the same design too (`history_short.py --layout wide`, words left and map right,
  the full narration from `saudi-history.json`, no burnt-in captions: `subtitles.srt` goes to YouTube); `--wide-style classic` gives the old one.
  Spot Shorts (`render_spot.py`) keep their own design and per-spot music (Islamic places get no instruments).
- `history_full.py` + `saudi-history-full.json`: the complete 16:9 history (40 scenes, about 10 minutes; approved by the owner 26 Dec 2026). Left out on purpose:
  the 1979 Grand Mosque seizure, King Faisal's death, the war in Yemen. `history_short.py` stays the Short.
- `history_country.py` + `history_data.py` + `turkey-history-*.json`, `uae-history-*.json`, `egypt-history-*.json`: the history of Türkiye, the UAE and Egypt in the same design. What each scene
  shows is in `history_data.py`, the words are in the JSON files (same scene keys). Only photos without a share-alike licence. They are short overviews; left out:
  Türkiye: the events of 1915 concerning the Armenians, the 1923 population exchange, the military coups, Cyprus; UAE: the Buraimi and islands disputes;
  Egypt: the 1948 war, the killing of Sadat, the events of 2011 to 2013, attacks on tourists.
- Countries: `COUNTRIES` in `common.py` (border file, map size, cities, words). `render_spot.py` finds the country of a spot by itself.
- `render_history.py` + `saudi-history.json`: the country history video. Every fact comes from
  `data/saudi-arabia/en.js` (country overview, province histories, UNESCO list, stats).
- The 16:9 spot video leaves nothing out: the whole overview, history and religious text, every highlight, then hours, tickets and how to book,
  access, best time, dress, road, airport, bus/train/taxi, every tip and the nearest place. The history is read from the page (data/<country>/en.js);
  its sources are in `tools/history-sources.json`. The Short keeps its own few sentences.
- `render_spot.py`: a spot video, narration built from the spot's own fields (overview, history, hours,
  status notice, tickets, best time, duration, airport). Spots marked "check" say so. Spots with no usable photo
  get an animated map instead.
- `cinema.py`: the look of the spot videos (since 31 Dec 2026, approved by the owner from the Al-Khuraybah sample): a few quick shots, then the name standing
  behind the houses and palms, moving pictures with depth, a dark relief map that flies down to the place, dates as large type on a timeline, captions
  without a box in which each word arrives as it is said (`word_times()` matches the pauses in the voice), the practical part beside a picture, and the
  end card with the sources. 30 fps; the frames are drawn on all processor cores. Uploaded clips are steadied (vidstab) and graded.
- `look.py`: the mild colour grade, and `split()`: takes the sky apart from the place so the two can move separately. It checks its own work and returns
  nothing for clouds, haze, sea or a smudged result; such photos get a plain camera move. Uses OpenCV (contrib, for the guided filter).
- `fonts/`: the title font (`Title-Regular`, Marcellus with Latin and extended Latin joined) and Figtree, both SIL Open Font License (texts beside them).
  Covers and history videos still use Inter. `map.json`: coastlines and the three borders from Natural Earth 10m (public domain).
- `film.py`: `dates()` finds the dates in the history (never those the text calls disputed). Its older drawing functions are no longer used by spot videos.
- `sfx.py`: sound effects laid on those moments (held breath and deep hit on the name, date knock, pin, card tick, sand, moving air, a far steam engine at
  Hejaz Railway stations) and the air of the place (desert wind, sea waves, city hum). Islamic places get only soft moving air.
- The mix is stereo and brought to -14 LUFS, the level YouTube plays at.
- `pronounce.py`: how names and abbreviations are said (UNESCO, CE, Tabuk...). To fix a word, add it to `LEX` in IPA; `names.txt` lists the site's Arabic names, read from their spelling. Check with `python3 tools/video/pronounce.py "a sentence"`. Subtitles keep the normal spelling.
- Only changed sentences are re-voiced (cached in the out folder).
- `sau.geo.json`: Saudi Arabia outline, from Natural Earth (public domain) via the world.geo.json project.

## GoSpotGuide Studio

`studio/` (in the repo root) is a private page at gospotguide.com/studio that starts these renders on GitHub
Actions in the private `gospotguide-video-bot` repo and shows the results. See `studio/README.md`.

## Licences of what goes into the video

- Picture: 1920x1080 and 1080x1920 (H.264 CRF 23, at most 6 Mbit/s, AAC 192k) — sharp on a TV.
- Voices: Kokoro TTS (Apache 2.0 model), male voices george (default), lewis, michael, adam, onyx, fenrir. Old names norman/john/joe/bryce map to george/lewis/michael/adam.
- Music and sound effects: generated in code by `sound.py`, no third-party recordings. Islamic places (mosques, religious sites) get no musical instruments at all, only a soft ambient air bed.
- Photos: the spot page's own photos: the owner's, public-domain/CC0, CC BY and CC BY-SA, credited on screen, in the end
  card and in the YouTube text. A video with CC BY-SA photos is itself shared under CC BY-SA 4.0 (said in the end card and
  the YouTube text); use `--photos` to leave them out. A visitor's photo is credited with their name. GFDL and NC/ND photos are never used.
- The Short keeps the place in view: a landscape picture fills the top two thirds and glides sideways, the words sit below it, long
  sentences are shown a few words at a time, and nothing is drawn where YouTube / TikTok / Facebook put their buttons.
- Accent colour: Saudi green (`ACCENT` for words and lines, `FLAG` #006C35 for filled chips), set in `common.py`.
  Türkiye has its flag's red, the UAE desert gold with its flag's green and red, Egypt the blue of the Nile with gold (`THEMES`). `map.json` also holds the Nile (`river`), drawn for Egypt.
- Colours: photos are converted to sRGB (iPhone photos are Display P3) and graded mildly: black and white point, a little local contrast, warmer light
  (`look.grade()`); pictures that are strong in colour already, and black and white ones, keep theirs. The end card and the YouTube text say that colours were adjusted.
  Videos are written and tagged as BT.709.
- Wikimedia Commons photos are fetched in full size while rendering (`bigger()`), checked against the site's copy, which is the fallback. `--photos 0` = none of the page's photos.
- Sharpness: photos smaller than the frame are enlarged and their edges sharpened (`crisp()`); original files uploaded in Studio (up to 2560 px) stay sharper.
- Free photos picked in Studio (Wikimedia Commons, optional) are uploaded files with their credit in the JPEG comment (`gsg:{credit, license, page}`), see `free_credit()`.
- Uploaded files (`--media`): up to 60 seconds of a clip, without its sound, cut into shots that take turns with the page's photos. Only own or permitted material.
- Map: Natural Earth (public domain). Background pad: generated in code; no third-party music.
