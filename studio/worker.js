// GoSpotGuide Studio: a private page (gospotguide.com/studio) for the video bot.
// Start a video (a country's history or one spot), watch progress, play/download the results, edit the narration, run again.
//
// Runs as its own small Cloudflare Worker on the route gospotguide.com/studio* — the rest of the site is untouched.
// The page (studio.html) is read from the site repo on GitHub, so editing it there updates Studio within 10 minutes.
// Needs two secrets (Workers → gospotguide-studio → Settings → Variables and Secrets):
//   STUDIO_PASSWORD  the password for the page (at least 10 characters)
//   GITHUB_TOKEN     a fine-grained GitHub token for ONLY the gospotguide-video-bot repo:
//                    Issues = Read and write, Contents = Read and write (Metadata = Read is added automatically)
//   UPLIKA_KEY       (for 📤 posting) an Uplika API key limited to the GoSpotGuide workspace, see poster.js
// The token never reaches the browser. Optional variable: BOT_REPO (default below).


import * as poster from "./poster.js";

const REPO_DEFAULT = "nurmohammad0419/gospotguide-video-bot";
const PAGE_URL = "https://raw.githubusercontent.com/nurmohammad0419/TouristsGuide/claude/tourism-spots-website-hjr84o/studio/studio.html";
const DATA_URL = (country) => `https://raw.githubusercontent.com/nurmohammad0419/TouristsGuide/claude/tourism-spots-website-hjr84o/data/${country}/en.js`;
const COUNTRIES = { "saudi-arabia": "Saudi Arabia", turkey: "Türkiye", uae: "United Arab Emirates", egypt: "Egypt" };
const DAY = 86400;

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}

// ---------- login ----------
const enc = new TextEncoder();
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function same(a, b, key) { return (await hmac(key, "cmp:" + a)) === (await hmac(key, "cmp:" + b)); }
async function makeCookie(env) {
  const exp = Math.floor(Date.now() / 1000) + 30 * DAY;
  const sig = await hmac(env.STUDIO_PASSWORD, "gsg-studio:" + exp);
  return `gst=${exp}.${sig}; Path=/studio; Max-Age=${30 * DAY}; HttpOnly; Secure; SameSite=Strict`;
}
async function loggedIn(request, env) {
  const m = (request.headers.get("cookie") || "").match(/(?:^|;\s*)gst=(\d+)\.([0-9a-f]{64})/);
  if (!m || Number(m[1]) < Date.now() / 1000) return false;
  return same(m[2], await hmac(env.STUDIO_PASSWORD, "gsg-studio:" + m[1]), env.STUDIO_PASSWORD);
}
// wrong passwords: slow down, and lock for 15 minutes after 8 tries (per server instance, best effort)
const fails = [];
async function login(request, env) {
  const now = Date.now();
  while (fails.length && fails[0] < now - 900e3) fails.shift();
  if (fails.length >= 8) return json({ ok: false, error: "locked" }, 429);
  let body = {};
  try { body = await request.json(); } catch {}
  const pw = String(body.password || "");
  if (pw && await same(pw, env.STUDIO_PASSWORD, env.STUDIO_PASSWORD)) {
    fails.length = 0;
    return json({ ok: true }, 200, { "set-cookie": await makeCookie(env) });
  }
  fails.push(now);
  await new Promise((r) => setTimeout(r, 900));
  return json({ ok: false, error: "wrong" }, 401);
}

// ---------- GitHub ----------
function gh(env, path, opts = {}) {
  const repo = env.BOT_REPO || REPO_DEFAULT;
  const url = path.startsWith("https://") ? path : `https://api.github.com/repos/${repo}${path}`;
  return fetch(url, {
    ...opts,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "user-agent": "gospotguide-studio",
      "x-github-api-version": "2022-11-28",
      ...(opts.headers || {}),
    },
  });
}
async function ghJson(env, path, opts) {
  const r = await gh(env, path, opts);
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  return r.json();
}
const field = (body, k) => ((body || "").match(new RegExp(`^[ \\t]*${k}[ \\t]*:[ \\t]*(\\S.*)$`, "im")) || [])[1]?.trim() || "";
const titleOf = (i) => field(i.body, "title") || i.title.replace(/^ভিডিও:\s{0,}/, "") || `ভিডিও #${i.number}`;
const isBot = (c) => c.user && c.user.type === "Bot";

function status(issue, comments) {
  const bot = comments.filter(isBot);
  const last = bot[bot.length - 1];
  const lastMine = [...comments].reverse().find((c) => !isBot(c));
  const age = (t) => (Date.now() - Date.parse(t)) / 1000;
  if (lastMine && (!last || Date.parse(lastMine.created_at) > Date.parse(last.created_at)) && age(lastMine.created_at) < 600) return "starting";
  if (!last) return age(issue.created_at) < 600 ? "starting" : "idle";
  const t = last.body.trim();
  if (t.startsWith("⏳")) return "running";
  if (t.startsWith("✅")) return "done";
  if (t.startsWith("❌")) return "failed";
  return "idle";
}

// how far a running video is: the bot keeps it, as JSON, in its last comment
function progressOf(comments) {
  const last = comments.filter(isBot).pop();
  if (!last || !last.body.startsWith("⏳")) return null;
  const out = { began: last.created_at, at: last.updated_at };
  try {
    const p = JSON.parse((last.body.match(/<!-- progress (\{.*?\}) -->/) || [])[1]);
    if (Number.isFinite(p.pct)) out.pct = Math.max(0, Math.min(99, p.pct));
    if (/^(prep|voice|draw|send)$/.test(p.stage)) out.stage = p.stage;
    if (Number.isFinite(p.eta)) out.eta = p.eta;
    if (p.parts && typeof p.parts === "object") out.parts = Object.fromEntries(["wide", "short"].filter((k) => Number.isFinite(p.parts[k])).map((k) => [k, p.parts[k]]));
  } catch {}
  return out;
}

async function jobs(env) {
  const [issues, comments] = await Promise.all([
    ghJson(env, "/issues?state=all&per_page=40&sort=created&direction=desc"),
    ghJson(env, "/issues/comments?sort=created&direction=desc&per_page=100"),
  ]);
  const byIssue = {};
  for (const c of comments.reverse()) {
    const n = Number(c.issue_url.split("/").pop());
    (byIssue[n] = byIssue[n] || []).push(c);
  }
  return issues.filter((i) => !i.pull_request).map((i) => ({
    n: i.number, title: titleOf(i), created: i.created_at,
    kind: field(i.body, "job") || "spot",
    status: status(i, byIssue[i.number] || []),
    progress: progressOf(byIssue[i.number] || []),
  }));
}

async function assetText(env, id) {
  const r = await gh(env, `/releases/assets/${id}`, { headers: { accept: "application/octet-stream" }, redirect: "manual" });
  const loc = r.headers.get("location");
  const r2 = loc ? await fetch(loc) : r;
  return r2.ok ? r2.text() : "";
}

async function job(env, n) {
  const [issue, comments, releases] = await Promise.all([
    ghJson(env, `/issues/${n}`),
    ghJson(env, `/issues/${n}/comments?per_page=100`),
    ghJson(env, "/releases?per_page=100"),
  ]);
  const rel = releases.filter((r) => r.tag_name.startsWith(`video-${n}-`)).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];
  const files = {};
  let yt = null, script = null;
  if (rel) {
    for (const a of rel.assets) files[a.name] = { id: a.id, size: a.size, sha: String(a.digest || "").slice(7, 23), at: a.created_at };
    const tasks = [];
    if (files["youtube.json"]) tasks.push(assetText(env, files["youtube.json"].id).then((t) => { try { yt = JSON.parse(t); } catch {} }));
    if (files["script.json"]) tasks.push(assetText(env, files["script.json"].id).then((t) => { try { script = JSON.parse(t); } catch {} }));
    await Promise.all(tasks);
  }
  const fail = [...comments].reverse().find((c) => isBot(c) && c.body.startsWith("❌"));
  const settings = {};
  for (const k of ["job", "spot", "country", "format", "voice", "speed", "photos", "media"]) settings[k] = field(issue.body, k);
  for (const c of comments.filter((c) => !isBot(c))) for (const k of Object.keys(settings)) settings[k] = field(c.body, k) || settings[k];
  const up = UPLOAD_TAG.test(settings.media) && releases.find((r) => r.tag_name === settings.media);
  return {
    n, title: titleOf(issue), uploads: up ? up.assets.map((a) => a.name).sort() : [], status: status(issue, comments), progress: progressOf(comments), made: rel ? rel.created_at : null, files, settings,
    script: Array.isArray(script) ? script : null,
    youtube: yt && { title: String(yt.title || ""), shorts_title: String(yt.shorts_title || ""), description: String(yt.description || ""),
      shorts_description: String(yt.shorts_description || ""), tags: String(yt.tags || "") },
    failText: fail ? fail.body.slice(0, 300) : "",
    failLink: fail ? (fail.body.match(/https:\/\/github\.com\/\S+/) || [""])[0] : "",
  };
}

// ---------- spots list (read from the site's own data, cached for an hour) ----------
async function spots() {
  const cache = caches.default;
  const key = new Request("https://gospotguide.com/studio/cache/spots-v3");
  const hit = await cache.match(key);
  if (hit) return hit.json();
  const files = await Promise.all(Object.keys(COUNTRIES).map(async (country) => {
    const r = await fetch(DATA_URL(country));
    if (!r.ok) throw new Error(`data ${r.status}`);
    return [country, await r.text()];
  }));
  const out = [];
  const re = /\n\s*\{\s*\n\s*id:\s*['"]([a-z0-9-]+)['"]/g;
  const str = (block, k) => {
    const m = block.match(new RegExp(`\\b${k}:\\s*(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`));
    return m ? (m[1] ?? m[2]).replace(/\\(['"])/g, "$1") : "";
  };
  for (const [country, src] of files) for (const m of src.matchAll(re)) {
    const block = src.slice(m.index, m.index + 700);
    const region = str(block, "region");
    if (region) out.push({ id: m[1], country, name: str(block, "name"), region, city: str(block, "city") });      // the list of regions has the same shape
  }
  await cache.put(key, new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "max-age=3600" } }));
  return out;
}

// ---------- new job / run again ----------
const clean = (s, max) => String(s || "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const VOICES = ["george", "lewis", "michael", "adam", "onyx", "fenrir", "norman", "john", "joe", "bryce"];
const UPLOAD_TAG = /^upload-\d{10,16}-[a-z0-9]{4,12}$/;
function settingsLines(b) {
  const lines = [];
  if (["wide", "short", "both"].includes(b.format)) lines.push(`format: ${b.format}`);
  if (VOICES.includes(b.voice)) lines.push(`voice: ${b.voice}`);
  const sp = Number(b.speed);
  if (sp >= 0.8 && sp <= 2) lines.push(`speed: ${sp.toFixed(1)}`);
  const ph = clean(b.photos, 20).replace(/[^0-9,]/g, "");
  if (b.photos !== undefined) lines.push(`photos: ${ph || "all"}`);
  if (b.media === "none" || UPLOAD_TAG.test(b.media)) lines.push(`media: ${b.media}`);
  return lines;
}
function scriptBlock(script) {
  if (!Array.isArray(script) || !script.length || script.length > 60) return "";
  const ok = script.every((x) => Array.isArray(x) && typeof x[0] === "string" && Array.isArray(x[1]) && x[1].length <= 40 && x[1].every((s) => typeof s === "string" && s.length <= 400));
  if (!ok) throw new Error("bad script");
  const data = script.map(([k, s]) => [k.replace(/[^a-z0-9_]/gi, "").slice(0, 20), s.map((x) => x.replace(/[\r\n`]+/g, " ").trim()).filter(Boolean)]).filter((x) => x[1].length);
  return "\n```script\n" + JSON.stringify(data) + "\n```";
}

async function newJob(env, body) {
  const kind = body.job === "history" ? "history" : "spot";
  const country = body.country || "saudi-arabia";
  if (!Object.hasOwn(COUNTRIES, country)) return json({ ok: false, error: "country" }, 400);
  let title = `${COUNTRIES[country]}: history`, spot = "";
  if (kind === "spot") {
    spot = clean(body.spot, 80);
    if (!/^[a-z0-9-]{2,80}$/.test(spot)) return json({ ok: false, error: "spot" }, 400);
    const s = (await spots()).find((x) => x.id === spot);
    if (!s) return json({ ok: false, error: "spot" }, 400);
    title = s.name;
  }
  const text = [`title: ${title}`, `job: ${kind}`, spot && `spot: ${spot}`, kind === "history" && `country: ${country}`, ...settingsLines(body)].filter(Boolean).join("\n");
  const i = await ghJson(env, "/issues", { method: "POST", body: JSON.stringify({ title: `ভিডিও: ${title}`, body: text }) });
  return json({ ok: true, n: i.number });
}

async function update(env, n, body) {
  const lines = settingsLines(body);
  lines.push("আবার (again)");
  let block = "";
  try { block = scriptBlock(body.script); } catch { return json({ ok: false, error: "script" }, 400); }
  await ghJson(env, `/issues/${n}/comments`, { method: "POST", body: JSON.stringify({ body: lines.join("\n") + block }) });
  return json({ ok: true });
}

// ---------- the person's own photos and clips for a video ----------
// Each set is a release in the private bot repo (tag upload-...). Files are named u01.jpg, u02.mp4 ... in the order chosen.
const MAX_UPLOAD = 95e6; // Cloudflare accepts request bodies up to 100 MB
async function uploadStart(env) {
  const tag = `upload-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  await ghJson(env, "/releases", { method: "POST", body: JSON.stringify({ tag_name: tag, name: tag, body: "Studio uploads", prerelease: true }) });
  return json({ ok: true, media: tag });
}
async function upload(request, env, tag, name, size) { // size comes from the page; a body of any other length fails
  if (!UPLOAD_TAG.test(tag) || !/^u\d{2}\.(jpg|mp4|mov)$/.test(name) || !(Number.isInteger(size) && size > 0) || !request.body) return json({ ok: false, error: "file" }, 400);
  if (size > MAX_UPLOAD) return json({ ok: false, error: "big" }, 413);
  const rel = await ghJson(env, `/releases/tags/${tag}`);
  const old = rel.assets.find((a) => a.name === name); // left over from a broken try
  if (old) await gh(env, `/releases/assets/${old.id}`, { method: "DELETE" });
  const repo = env.BOT_REPO || REPO_DEFAULT;
  const { readable, writable } = new FixedLengthStream(size);
  const [r] = await Promise.all([
    gh(env, `https://uploads.github.com/repos/${repo}/releases/${rel.id}/assets?name=${name}`, {
      method: "POST", body: readable, headers: { "content-type": name.endsWith("jpg") ? "image/jpeg" : "video/mp4" } }),
    request.body.pipeTo(writable),
  ]);
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  return json({ ok: true });
}

// A public link to ONE finished bot video, so a posting service (Uplika) can fetch it:
//   gospotguide.com/studio/api/v/<asset id>-<first 16+ hex of the file's sha256>.mp4
// No login. The link only works with the file's own checksum, which only someone who can read the
// private bot repo knows, so other videos cannot be guessed. Only the .mp4 videos and .jpg/.png covers of the bot repo's releases.
async function publicVideo(request, env, id, sha, want = "mp4") {
  const meta = await gh(env, `/releases/assets/${id}`);
  if (!meta.ok) return new Response("Not found", { status: 404 });
  const a = await meta.json();
  const ext = (String(a.name || "").match(/\.(mp4|jpg|png)$/i) || [])[1];
  if (!ext || ext.toLowerCase() !== want || !String(a.digest || "").startsWith("sha256:" + sha)) return new Response("Not found", { status: 404 });
  const r = await gh(env, `/releases/assets/${id}`, { headers: { accept: "application/octet-stream" }, redirect: "manual" });
  const loc = r.headers.get("location");
  if (!loc) return new Response("Not found", { status: 404 });
  const range = request.headers.get("range");
  const s = await fetch(loc, { headers: range ? { range } : {} });
  const h = new Headers({ "content-type": { mp4: "video/mp4", jpg: "image/jpeg", png: "image/png" }[want], "accept-ranges": "bytes", "cache-control": "public, max-age=3600", "x-robots-tag": "noindex" });
  for (const k of ["content-length", "content-range"]) if (s.headers.get(k)) h.set(k, s.headers.get(k));
  h.set("content-disposition", `inline; filename="${String(a.name).replace(/[^\w.-]/g, "")}"`);
  return new Response(request.method === "HEAD" ? null : s.body, { status: s.status, headers: h });
}

// a file the browser can play or save; the bytes pass through here with the right type (seeking still works)
const TYPES = { mp4: "video/mp4", jpg: "image/jpeg", srt: "text/plain; charset=utf-8", txt: "text/plain; charset=utf-8", json: "application/json" };
async function file(request, env, id, url) {
  const r = await gh(env, `/releases/assets/${id}`, { headers: { accept: "application/octet-stream" }, redirect: "manual" });
  const loc = r.headers.get("location");
  if (!loc) return new Response("Not found", { status: 404 });
  const range = request.headers.get("range");
  const s = await fetch(loc, { headers: range ? { range } : {} });
  const h = new Headers({ "cache-control": "private, max-age=600", "accept-ranges": "bytes" });
  for (const k of ["content-length", "content-range"]) if (s.headers.get(k)) h.set(k, s.headers.get(k));
  h.set("content-type", TYPES[url.searchParams.get("t") || ""] || "application/octet-stream");
  const name = (url.searchParams.get("name") || "").replace(/[^\w.-]/g, "");
  if (name) h.set("content-disposition", `attachment; filename="${name}"`);
  return new Response(s.body, { status: s.status, headers: h });
}

// ---------- the page itself (studio.html from the site repo, cached for 10 minutes) ----------
async function page() {
  const cache = caches.default;
  const key = new Request("https://gospotguide.com/studio/cache/page-v1");
  const hit = await cache.match(key);
  if (hit) return hit.text();
  const r = await fetch(PAGE_URL);
  if (!r.ok) throw new Error(`page ${r.status}`);
  const html = await r.text();
  await cache.put(key, new Response(html, { headers: { "cache-control": "max-age=600" } }));
  return html;
}

// signing in to YouTube (Google) and the Facebook page, once, from the 📤 page
const SIGNIN_PAGE = (ok, text) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GoSpotGuide Studio</title><body style="font-family:system-ui,sans-serif;max-width:480px;margin:40px auto;padding:0 18px;line-height:1.6;background:#0b1220;color:#e5e7eb">
<h2>${ok ? "✅" : "❌"} ${text.replace(/[<>&]/g, "")}</h2><p><a href="/studio#posting" style="font-size:18px;color:#f5c542">Studio-তে ফিরুন</a></p></body>`,
  { status: ok ? 200 : 400, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
async function signInDone(env, provider, url) {
  const what = provider === "google" ? "YouTube" : "Facebook";
  try { return SIGNIN_PAGE(true, `${what} সংযোগ হয়েছে: ${await poster.connect(env, POST_CFG, ghp(env), provider, url)}`); }
  catch (e) { return SIGNIN_PAGE(false, `${what} সংযোগ হয়নি (${String(e.message || e).slice(0, 140)})`); }
}

// ---------- router ----------
async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const p = url.pathname;
  if (p === "/studio" || p === "/studio/") {
    return new Response(await page(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "x-frame-options": "DENY", "referrer-policy": "same-origin" } });
  }
  if (p === "/studio/manifest.webmanifest") {
    return json({ name: "GoSpotGuide Studio", short_name: "Studio", start_url: "/studio", scope: "/studio", display: "standalone",
      background_color: "#0b1220", theme_color: "#0b1220",
      icons: [{ src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" }] });
  }
  if (!p.startsWith("/studio/api/")) return new Response("Not found", { status: 404, headers: { "x-robots-tag": "noindex" } });
  if (!env.STUDIO_PASSWORD || env.STUDIO_PASSWORD.length < 10 || !env.GITHUB_TOKEN) return json({ ok: false, error: "setup" }, 503);
  if (request.method === "POST") {
    const origin = request.headers.get("origin");
    if (!origin || new URL(origin).host !== url.host) return json({ ok: false }, 403);
  }
  const route = p.slice("/studio/api/".length);
  try {
    let v;
    if ((v = route.match(/^v\/(\d{1,12})-([0-9a-f]{16,64})\.(mp4|jpg|png)$/)) && (request.method === "GET" || request.method === "HEAD"))
      return await publicVideo(request, env, v[1], v[2], v[3]);
    if ((v = route.match(/^oauth\/(google|facebook)\/callback$/)) && request.method === "GET") return await signInDone(env, v[1], url);
    if (route === "login" && request.method === "POST") return await login(request, env);
    if (!(await loggedIn(request, env))) return json({ ok: false, error: "login" }, 401);
    if (route === "logout") return json({ ok: true }, 200, { "set-cookie": "gst=; Path=/studio; Max-Age=0; HttpOnly; Secure; SameSite=Strict" });
    if (route === "jobs" && request.method === "GET") return json({ ok: true, jobs: await jobs(env) });
    if (route === "spots" && request.method === "GET") return json({ ok: true, spots: await spots() });
    if (route === "new" && request.method === "POST") return await newJob(env, await request.json());
    let m;
    if ((m = route.match(/^job\/(\d{1,6})$/)) && request.method === "GET") return json({ ok: true, job: await job(env, m[1]) });
    if ((m = route.match(/^job\/(\d{1,6})\/update$/)) && request.method === "POST") return await update(env, m[1], await request.json());
    if (route === "upload" && request.method === "POST") return await uploadStart(env);
    if ((m = route.match(/^upload\/([a-z0-9-]+)\/([a-z0-9.]+)$/)) && request.method === "POST") return await upload(request, env, m[1], m[2], Number(url.searchParams.get("size")));
    if ((m = route.match(/^file\/(\d{1,12})$/)) && request.method === "GET") return await file(request, env, m[1], url);
    if (route === "posting" && request.method === "GET") return await postingGet(env);
    if (route === "posting/videos" && request.method === "GET") return await postingVideos(env);
    if (route === "posting" && request.method === "POST") return await postingSave(env, await request.json());
    if ((m = route.match(/^oauth\/(google|facebook)\/start$/)) && request.method === "GET") {
      try { return Response.redirect(await poster.direct.startUrl(env, POST_CFG, m[1]), 302); }
      catch { return SIGNIN_PAGE(false, `${m[1] === "google" ? "Google" : "Meta"}-এর key এখনো Cloudflare-এ বসানো হয়নি`); }
    }
    if (route === "posting/disconnect" && request.method === "POST") {
      const k = (await request.json()).key;
      if (!["youtube", "facebook"].includes(k)) return json({ ok: false }, 400);
      await poster.disconnect(ghp(env), k); return json({ ok: true });
    }
    if ((m = route.match(/^job\/(\d{1,6})\/post-preview$/)) && request.method === "POST") return await postPreview(env, m[1], await request.json());
    if ((m = route.match(/^job\/(\d{1,6})\/post$/)) && request.method === "POST") return await postNow(env, m[1], await request.json(), ctx);
    if ((m = route.match(/^job\/(\d{1,6})\/post-check$/)) && request.method === "POST") return await postCheck(env, m[1], await request.json());
  } catch (e) {
    return json({ ok: false, error: String(e.message || e).slice(0, 100) }, 502);
  }
  return json({ ok: false }, 404);
}

// ---------- 📤 posting to YouTube, Facebook and TikTok (poster.js) ----------
const POST_CFG = { brand: "GoSpotGuide", hl: "en", gl: "SA", publicBase: "https://gospotguide.com/studio/api", fbPage: "GoSpotGuide",
  callback: (provider) => `https://gospotguide.com/studio/api/oauth/${provider}/callback` };
// what Auto may post, and whether it is on at first
const KINDS = { history: true, spot: true };
const ghp = (env) => (path, opts) => gh(env, path, opts);
const asList = (t) => (Array.isArray(t) ? t : String(t || "").split(",")).map((x) => String(x).trim()).filter(Boolean);
const fileOf = (f, name) => f && f.sha && { id: f.id, size: f.size, sha: f.sha, name, at: f.at };

// the videos of one job that can be posted, with their title, description and tags from the bot
function videosOf(j) {
  const f = j.files || {}, y = j.youtube, out = [];
  if (!y) return out;
  const kind = j.settings && j.settings.job === "history" ? "history" : "spot";
  const short = Object.keys(f).find((k) => /-short\.mp4$/.test(k)), wide = Object.keys(f).find((k) => /-wide\.mp4$/.test(k));
  if (short && fileOf(f[short], short)) out.push({ key: "short", label: "📱 Short", kind, asset: fileOf(f[short], short), wide: false,
    meta: { title: y.shorts_title || y.title, description: y.shorts_description || y.description, tags: asList(y.tags) } });
  if (wide && fileOf(f[wide], wide)) out.push({ key: "wide", label: "🖥️ YouTube video", kind, asset: fileOf(f[wide], wide), wide: true,
    thumb: fileOf(f["thumbnail.jpg"], "thumbnail.jpg"), meta: { title: y.title, description: y.description, tags: asList(y.tags) } });
  return out;
}

async function postingGet(env) {
  const { state } = await poster.loadState(ghp(env));
  const ch = await poster.channels(env, state).catch((e) => ({ ok: false, error: e.message, list: [] }));
  const recent = Object.entries(state.posted).sort((a, b) => String(b[1].at).localeCompare(String(a[1].at))).slice(0, 15).map(([k, r]) => ({ k, ...r }));
  return json({ ok: true, mode: state.mode, channels: state.channels, tiktokPrivacy: state.tiktokPrivacy, wide: !!state.wide,
    kinds: { ...KINDS, ...state.kinds }, autoSince: state.autoSince, accounts: ch.list, keyMissing: !env.UPLIKA_KEY, channelError: ch.ok ? "" : ch.error, recent,
    direct: poster.direct.status(env, state, POST_CFG), callbacks: { google: POST_CFG.callback("google"), facebook: POST_CFG.callback("facebook") } });
}
async function postingSave(env, body) {
  const g = ghp(env);
  for (let i = 0; i < 3; i++) {
    const { state, sha } = await poster.loadState(g);
    const mode = body.mode === "auto" ? "auto" : "manual";
    if (mode === "auto" && state.mode !== "auto") state.autoSince = new Date().toISOString();   // only videos made from now on
    if (mode === "manual") state.autoSince = null;
    state.mode = mode;
    for (const k of ["youtube", "facebook", "tiktok"]) if (body.channels && k in body.channels) state.channels[k] = !!body.channels[k];
    if (["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "FOLLOWER_OF_CREATOR", "SELF_ONLY"].includes(body.tiktokPrivacy)) state.tiktokPrivacy = body.tiktokPrivacy;
    if ("wide" in body) state.wide = !!body.wide;
    if (body.kinds) for (const k of Object.keys(KINDS)) if (k in body.kinds) state.kinds[k] = !!body.kinds[k];
    try { await poster.saveState(g, state, sha, `Studio: posting ${mode}`); return json({ ok: true, mode, autoSince: state.autoSince }); }
    catch (e) { if (e.message !== "busy") throw e; }
  }
  return json({ ok: false, error: "busy" }, 409);
}
async function pickVideo(env, n, key) {
  const v = videosOf(await job(env, n)).find((x) => x.key === key);
  if (!v) throw new Error("no video");
  return v;
}
const editsOf = (b) => ({
  title: b.title == null ? null : String(b.title).slice(0, 100), description: b.description == null ? null : String(b.description).slice(0, 5000),
  tags: Array.isArray(b.tags) ? b.tags.map((t) => String(t).slice(0, 100)).slice(0, 60) : null,
  channels: b.channels && typeof b.channels === "object" ? Object.fromEntries(["youtube", "facebook", "tiktok"].filter((k) => k in b.channels).map((k) => [k, !!b.channels[k]])) : null,
});
async function postPreview(env, n, body) {
  const v = await pickVideo(env, n, String(body.key || ""));
  const { state } = await poster.loadState(ghp(env));
  const p = await poster.preview(env, POST_CFG, state, v, editsOf(body));
  return json({ ok: true, preview: { ...p, body: undefined }, posted: state.posted[`${n}:${v.key}`] || null });
}
async function postNow(env, n, body, ctx) {
  const v = await pickVideo(env, n, String(body.key || ""));
  if (!body.progress) return json({ ok: true, posted: await poster.send(env, POST_CFG, ghp(env), `${n}:${v.key}`, v, editsOf(body), "manual") });
  return progressStream(ctx, (say) => poster.send(env, POST_CFG, ghp(env), `${n}:${v.key}`, v, editsOf(body), "manual", say));
}
// the 📤 page's progress bars: one line of JSON per step while the video goes out. The upload runs on Cloudflare,
// not on the phone, and keeps going (ctx.waitUntil) if the phone's connection drops.
function progressStream(ctx, run) {
  const { readable, writable } = new TransformStream();
  const w = writable.getWriter(), te = new TextEncoder();
  let open = true;
  const say = (m) => { if (open) w.write(te.encode(JSON.stringify(m) + "\n")).catch(() => { open = false; }); };
  const work = run(say)
    .then((rec) => say({ t: "done", posted: rec }), (e) => say({ t: "error", error: String(e.message || e).slice(0, 140) }))
    .finally(() => { if (open) w.close().catch(() => {}); });
  if (ctx && ctx.waitUntil) ctx.waitUntil(work);
  return new Response(readable, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store, no-transform" } });
}
// the 📤 page's "post from here" list: every finished video of the 8 newest jobs, newest first, and where each can go
const FILE_KEYS = [[/-short\.mp4$/, "short", "📱 Short"], [/-wide\.mp4$/, "wide", "🖥️ YouTube video"]];
async function postingVideos(env) {
  const [rel, issues, { state }] = await Promise.all([ghJson(env, "/releases?per_page=40"), ghJson(env, "/issues?state=all&per_page=50&sort=created&direction=desc"), poster.loadState(ghp(env))]);
  const ch = await poster.channels(env, state).catch(() => ({ list: [] }));
  return json({ ok: true, videos: poster.postable({ env, cfg: POST_CFG, state, ch, releases: rel, titles: new Map(issues.map((i) => [String(i.number), titleOf(i)])), fileKeys: FILE_KEYS }) });
}
async function postCheck(env, n, body) {
  const key = String(body.key || ""), v = body.retry ? videosOf(await job(env, n)).find((x) => x.key === key) : null;
  return json({ ok: true, posted: await poster.refresh(env, POST_CFG, ghp(env), `${n}:${key}`, !!body.retry, v) });
}
// ⚡ Auto, every 5 minutes from the worker's timer (wrangler.jsonc → triggers)
async function autoPost(env) {
  const recent = async () => {
    const rel = await ghJson(env, "/releases?per_page=20");
    const ns = [];
    for (const r of rel.sort((a, b) => Date.parse(b.published_at || b.created_at) - Date.parse(a.published_at || a.created_at))) {
      const m = r.tag_name.match(/^video-(\d+)-/);
      const mp4 = r.assets.filter((a) => /\.mp4$/.test(a.name)).map((a) => a.created_at).sort();
      if (m && mp4.length && !ns.some((x) => x.n === m[1])) ns.push({ n: m[1], newest: mp4[mp4.length - 1] });
    }
    return ns.slice(0, 6);
  };
  return poster.autoRun(env, POST_CFG, ghp(env), recent, async (n) => videosOf(await job(env, n)));
}

export default {
  fetch: handle,
  // every 5 minutes: ⚡ Auto posting of new bot videos (does nothing while Studio's 📤 switch is on Manual)
  async scheduled(event, env, ctx) {
    if (!env.GITHUB_TOKEN) return;
    ctx.waitUntil(autoPost(env).then((r) => console.log("autoPost:", r)).catch((e) => console.log("autoPost:", e.message)));
  },
};
