# Video tools

Explainer videos built from the site's own data. Nothing here is copied into `dist/` or affects the website.

## Saudi Arabia history video

```bash
bash tools/video/setup.sh                       # once: Piper TTS + voices (about 250 MB, not committed)
python3 tools/video/render_history.py           # -> tools/video/out/gospotguide-saudi-history.mp4
python3 tools/video/render_history.py still 30 90   # preview frames only
VOICE=joe SPEED=1.3 python3 tools/video/render_history.py   # other voice / slower
```

Needs Python 3 with Pillow and numpy, ffmpeg, Node, and the Inter and DejaVu fonts.

- `saudi-history.json`: the narration, one list of sentences per scene. Every fact comes from `data/saudi-arabia/en.js`
  (country overview, province histories, UNESCO list, stats). Edit the text here, then re-render.
  Only changed sentences are re-voiced.
- `render_history.py`: graphics, animation, subtitles, audio mix and encoding (1280×720, 24 fps, H.264 + AAC).
- `dump-spots.js`: reads the spot coordinates from the site data.
- `sau.geo.json`: Saudi Arabia outline, from Natural Earth (public domain) via the world.geo.json project.

## Licences of what goes into the video

- Voices: Piper voices trained on public-domain (norman, john, bryce) or CC0 (joe) recordings.
- Photos: only public-domain or CC BY photos from `assets/photos/`, credited on screen and in the end card.
  Avoid CC BY-SA photos in videos.
- Background pad: generated in code; no third-party music.
