# GoSpotGuide Studio

A private, password-protected page at **gospotguide.com/studio** for making videos from the site's data
(Saudi history, any spot; YouTube 16:9 and Shorts 9:16; subtitles and YouTube text). Not part of the website build.

How it works: Studio (a small Cloudflare Worker, `worker.js` + `studio.html`) opens a GitHub issue in the private
repo `gospotguide-video-bot` → that repo's GitHub Actions workflow renders with `tools/video/` from this repo →
the files go to a release, the bot comments ✅ → Studio shows the videos, thumbnail, subtitles and YouTube text.
Editing the narration and pressing "আবার বানান" posts a comment that renders again.

Extra photos and clips chosen in Studio go (photos made smaller on the phone first) through the Worker to a release
`upload-...` in the bot repo; the job line `media: upload-...` tells the bot to use them. Limits: 12 files, 95 MB each.

## Setup (one time)

1. Create the private repo `gospotguide-video-bot` and copy everything in `studio/bot/` into it.
2. GitHub → Settings → Developer settings → Fine-grained token, only for `gospotguide-video-bot`:
   Issues = Read and write, Contents = Read and write.
3. Cloudflare: deploy this folder (`npx wrangler deploy`), then add the secrets `STUDIO_PASSWORD`
   (10+ characters) and `GITHUB_TOKEN`. The Worker only answers `gospotguide.com/studio` and `/studio/*`;
   the rest of the site is untouched.

Cost: free (Cloudflare Workers free plan, GitHub Actions free minutes; a video takes about 10–15 minutes).
