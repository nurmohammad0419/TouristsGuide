// GoSpotGuide Studio: a private page (gospotguide.com/studio) for the video bot.
// Start a video (Saudi history or one spot), watch progress, play/download the results, edit the narration, run again.
//
// Runs as its own small Cloudflare Worker on the route gospotguide.com/studio* — the rest of the site is untouched.
// The page (studio.html) is read from the site repo on GitHub, so editing it there updates Studio within 10 minutes.
// Needs two secrets (Workers → gospotguide-studio → Settings → Variables and Secrets):
//   STUDIO_PASSWORD  the password for the page (at least 10 characters)
//   GITHUB_TOKEN     a fine-grained GitHub token for ONLY the gospotguide-video-bot repo:
//                    Issues = Read and write, Contents = Read and write (Metadata = Read is added automatically)
// The token never reaches the browser. Optional variable: BOT_REPO (default below).


const REPO_DEFAULT = "nurmohammad0419/gospotguide-video-bot";
const PAGE_URL = "https://raw.githubusercontent.com/nurmohammad0419/TouristsGuide/claude/tourism-spots-website-hjr84o/studio/studio.html";
const DATA_URL = "https://raw.githubusercontent.com/nurmohammad0419/TouristsGuide/claude/tourism-spots-website-hjr84o/data/saudi-arabia/en.js";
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
const titleOf = (i) => field(i.body, "title") || i.title.replace(/^ভিডিও:\s*/, "") || `ভিডিও #${i.number}`;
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
    for (const a of rel.assets) files[a.name] = { id: a.id, size: a.size };
    const tasks = [];
    if (files["youtube.json"]) tasks.push(assetText(env, files["youtube.json"].id).then((t) => { try { yt = JSON.parse(t); } catch {} }));
    if (files["script.json"]) tasks.push(assetText(env, files["script.json"].id).then((t) => { try { script = JSON.parse(t); } catch {} }));
    await Promise.all(tasks);
  }
  const fail = [...comments].reverse().find((c) => isBot(c) && c.body.startsWith("❌"));
  const settings = {};
  for (const k of ["job", "spot", "format", "voice", "speed", "photos", "media"]) settings[k] = field(issue.body, k);
  for (const c of comments.filter((c) => !isBot(c))) for (const k of Object.keys(settings)) settings[k] = field(c.body, k) || settings[k];
  const up = UPLOAD_TAG.test(settings.media) && releases.find((r) => r.tag_name === settings.media);
  return {
    n, title: titleOf(issue), uploads: up ? up.assets.map((a) => a.name).sort() : [], status: status(issue, comments), made: rel ? rel.created_at : null, files, settings,
    script: Array.isArray(script) ? script : null,
    youtube: yt && { title: String(yt.title || ""), shorts_title: String(yt.shorts_title || ""), description: String(yt.description || ""), tags: String(yt.tags || "") },
    failText: fail ? fail.body.slice(0, 300) : "",
    failLink: fail ? (fail.body.match(/https:\/\/github\.com\/\S+/) || [""])[0] : "",
  };
}

// ---------- spots list (read from the site's own data, cached for an hour) ----------
async function spots() {
  const cache = caches.default;
  const key = new Request("https://gospotguide.com/studio/cache/spots-v1");
  const hit = await cache.match(key);
  if (hit) return hit.json();
  const r = await fetch(DATA_URL);
  if (!r.ok) throw new Error(`data ${r.status}`);
  const src = await r.text();
  const out = [];
  const re = /\n\s*\{\s*\n\s*id:\s*'([a-z0-9-]+)'/g;
  const str = (block, k) => {
    const m = block.match(new RegExp(`\\b${k}:\\s*(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`));
    return m ? (m[1] ?? m[2]).replace(/\\(['"])/g, "$1") : "";
  };
  let m;
  while ((m = re.exec(src))) {
    const block = src.slice(m.index, m.index + 700);
    out.push({ id: m[1], name: str(block, "name"), region: str(block, "region"), city: str(block, "city") });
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
  if (!Array.isArray(script) || !script.length || script.length > 20) return "";
  const ok = script.every((x) => Array.isArray(x) && typeof x[0] === "string" && Array.isArray(x[1]) && x[1].length <= 12 && x[1].every((s) => typeof s === "string" && s.length <= 400));
  if (!ok) throw new Error("bad script");
  const data = script.map(([k, s]) => [k.replace(/[^a-z0-9_]/gi, "").slice(0, 20), s.map((x) => x.replace(/[\r\n`]+/g, " ").trim()).filter(Boolean)]).filter((x) => x[1].length);
  return "\n```script\n" + JSON.stringify(data) + "\n```";
}

async function newJob(env, body) {
  const kind = body.job === "history" ? "history" : "spot";
  let title = "Saudi Arabia: history", spot = "";
  if (kind === "spot") {
    spot = clean(body.spot, 80);
    if (!/^[a-z0-9-]{2,80}$/.test(spot)) return json({ ok: false, error: "spot" }, 400);
    const s = (await spots()).find((x) => x.id === spot);
    if (!s) return json({ ok: false, error: "spot" }, 400);
    title = s.name;
  }
  const text = [`title: ${title}`, `job: ${kind}`, spot && `spot: ${spot}`, ...settingsLines(body)].filter(Boolean).join("\n");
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
// private bot repo knows, so other videos cannot be guessed. Only .mp4 files of the bot repo's releases.
async function publicVideo(request, env, id, sha) {
  const meta = await gh(env, `/releases/assets/${id}`);
  if (!meta.ok) return new Response("Not found", { status: 404 });
  const a = await meta.json();
  if (!/\.mp4$/i.test(a.name || "") || !String(a.digest || "").startsWith("sha256:" + sha)) return new Response("Not found", { status: 404 });
  const r = await gh(env, `/releases/assets/${id}`, { headers: { accept: "application/octet-stream" }, redirect: "manual" });
  const loc = r.headers.get("location");
  if (!loc) return new Response("Not found", { status: 404 });
  const range = request.headers.get("range");
  const s = await fetch(loc, { headers: range ? { range } : {} });
  const h = new Headers({ "content-type": "video/mp4", "accept-ranges": "bytes", "cache-control": "public, max-age=3600", "x-robots-tag": "noindex" });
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

// ---------- router ----------
async function handle(request, env) {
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
    if ((v = route.match(/^v\/(\d{1,12})-([0-9a-f]{16,64})\.mp4$/)) && (request.method === "GET" || request.method === "HEAD"))
      return await publicVideo(request, env, v[1], v[2]);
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
  } catch (e) {
    return json({ ok: false, error: String(e.message || e).slice(0, 100) }, 502);
  }
  return json({ ok: false }, 404);
}

export default { fetch: handle };
