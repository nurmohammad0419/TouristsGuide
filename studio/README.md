# GoSpotGuide Studio

A private, password-protected page at **gospotguide.com/studio** for making videos from the site's data
(history of Saudi Arabia, Türkiye, the UAE or Egypt; any spot of the four countries; YouTube 16:9 and Shorts 9:16; subtitles and YouTube text). Not part of the website build.

How it works: Studio (a small Cloudflare Worker, `worker.js` + `studio.html`) opens a GitHub issue in the private
repo `gospotguide-video-bot` → that repo's GitHub Actions workflow renders with `tools/video/` from this repo →
the files go to a release, the bot comments ✅ → Studio shows the videos, covers, subtitles and YouTube text
(the full text, with Arabic and other titles, is read from the release file `youtube.json`).
Editing the narration and pressing "আবার বানান" posts a comment that renders again.

Extra photos and clips chosen in Studio go (photos made smaller on the phone first) through the Worker to a release
`upload-...` in the bot repo; the job line `media: upload-...` tells the bot to use them. Limits: 12 files, 95 MB each.

The page works like an app: tabs at the bottom (home, videos, new, settings, help), a four-step maker (place → photos → style →
check) and a page per video (watch and save, text to post, change and make again). Site photos and their licences come from
`/data/saudi-arabia/media.js`; `usable()` in the page must follow `safe_photos()` in `tools/video/common.py`.
`voices/*.mp3` are short samples of each voice, made with `tools/video/sound.py`.

## Public link to one video (for posting through Uplika)

`gospotguide.com/studio/api/v/<asset id>-<first 16 hex of the file's sha256>.mp4` serves one finished `.mp4` from the bot's
releases with no login. Both numbers come from the GitHub API for the release asset (`id`, `digest`), so only someone who can
read the private bot repo can make the link. Deployed Dec 26, 2026 by patching the live worker; this file matches it.

## Setup (one time)

1. Create the private repo `gospotguide-video-bot` and copy everything in `studio/bot/` into it.
2. GitHub → Settings → Developer settings → Fine-grained token, only for `gospotguide-video-bot`:
   Issues = Read and write, Contents = Read and write.
3. Cloudflare: deploy this folder (`npx wrangler deploy`), then add the secrets `STUDIO_PASSWORD`
   (10+ characters) and `GITHUB_TOKEN`. The Worker only answers `gospotguide.com/studio` and `/studio/*`;
   the rest of the site is untouched.

Cost: free (Cloudflare Workers free plan, GitHub Actions free minutes; a video takes about 10–15 minutes).
