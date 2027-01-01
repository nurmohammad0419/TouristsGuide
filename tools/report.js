#!/usr/bin/env node
/* GoSpotGuide — data quality report (Validator v2, REPORT-ONLY).
 *
 *   node tools/report.js [--verbose] [--json <file>] [--no-links] [--strict]
 *
 * Reads every live country listed in js/config.js plus the built dist/
 * folder (for the link check) and prints findings at three levels:
 *   ERROR  something that is broken or would break a page/URL
 *   WARN   probably wrong, needs a human look
 *   INFO   coverage / completeness facts
 *
 * It never changes any file and is NOT part of `npm run validate` or
 * `npm run build`, so it can't block a deploy. It always exits 0 unless
 * --strict is given (then it exits 1 when there are ERROR findings).
 * The existing blocking rules live in tools/validate.js and are unchanged.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const args = process.argv.slice(2);
const VERBOSE = args.includes('--verbose');
const STRICT = args.includes('--strict');
const NO_LINKS = args.includes('--no-links');
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const SHOW = VERBOSE ? Infinity : 8; // examples printed per check in text mode

/* ---------- Settings for the checks (kept here so no site data changes) ---------- */
const SITE = 'https://gospotguide.com';
// Generous country bounding boxes [minLat, maxLat, minLng, maxLng], including islands and territorial waters.
const BBOX = {
  'saudi-arabia': [16.0, 32.3, 34.4, 55.8],
  turkey: [35.8, 42.2, 25.6, 44.9],
  uae: [22.6, 26.2, 51.4, 56.5],
  egypt: [21.9, 31.8, 24.6, 37.0]
};
const RESERVED_IN_COUNTRY = ['plan']; // /<country>/plan/ is the Tour Plan page
const RESERVED_TOP = ['about', 'privacy', 'terms', 'affiliate-disclosure', 'contact', 'assets', 'css', 'js', 'data', 'i18n', 'sitemap.xml', 'robots.txt', 'index.html', 'CNAME'];
const REVIEW_MAX_MONTHS = 12;
const NEAR_METRES = 50;
const BIG_IMAGE_KB = 400;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/* ---------- Load config, data, media and the shared templates ---------- */
global.window = global;
global.localStorage = { getItem: () => null, setItem: () => {} };
global.document = { title: '' };
new Function(fs.readFileSync(path.join(ROOT, 'js/config.js'), 'utf8'))();
const CFG = global.TG_CONFIG;
const R = require(path.join(ROOT, 'js/render.js'));

function loadCountry(id) {
  let data = null, media = null;
  global.TG = { registerCountry: (cid, lang, d) => { data = d; }, registerMedia: (cid, m) => { media = m; } };
  const en = path.join(ROOT, 'data', id, 'en.js');
  const md = path.join(ROOT, 'data', id, 'media.js');
  new Function(fs.readFileSync(en, 'utf8'))();
  if (fs.existsSync(md)) new Function(fs.readFileSync(md, 'utf8'))();
  return { data, media: (media && media.spots) || {}, enSrc: fs.readFileSync(en, 'utf8'), mdSrc: fs.existsSync(md) ? fs.readFileSync(md, 'utf8') : '' };
}

/* ---------- Findings ---------- */
const findings = [];
function add(sev, check, country, msg, ref) { findings.push({ sev, check, country, msg, file: ref && ref.file, line: ref && ref.line }); }

// Line lookup so every finding points at a file:line.
function lineOf(src, re) {
  const m = re.exec(src);
  return m ? src.slice(0, m.index).split('\n').length : null;
}
const reEsc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const idLine = (src, id) => lineOf(src, new RegExp(`["']?id["']?\\s*:\\s*["']${reEsc(id)}["']`));
const keyLine = (src, key) => lineOf(src, new RegExp(`["']${reEsc(key)}["']\\s*:\\s*\\[`));

/* ---------- Helpers ---------- */
function metres(a, b) {
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]), dLng = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
const decimals = (n) => ((String(n).split('.')[1]) || '').length;
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
function parseReviewDate(v) {
  if (!v) return null;
  const s = String(v).trim();
  let m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +(m[3] || 1)));
  m = /^([a-z]+)\s+(\d{4})$/i.exec(s);
  if (m && MONTHS.includes(m[1].toLowerCase())) return new Date(Date.UTC(+m[2], MONTHS.indexOf(m[1].toLowerCase()), 1));
  return null;
}
const monthsSince = (d) => (Date.now() - d.getTime()) / (30.44 * 86400000);

/* ---------- Per-country checks ---------- */
const live = CFG.countries.filter((c) => c.status === 'live');
const countries = {};
const photoRefs = new Set(); // every assets/... path referenced by data/config
const spotIdOwner = new Map(); // spot id -> country (photo folders are shared across countries)

live.forEach((c) => {
  const cid = c.id;
  const { data, media, enSrc, mdSrc } = loadCountry(cid);
  countries[cid] = { data, media };
  const EN = `data/${cid}/en.js`, MD = `data/${cid}/media.js`;
  const spotRef = (id) => ({ file: EN, line: idLine(enSrc, id) });
  const regionIds = new Set(data.regions.map((r) => r.id));
  const spotIds = new Set(data.spots.map((s) => s.id));

  /* 1. Country bounding box + coordinate sanity */
  const box = BBOX[cid];
  if (!box) add('WARN', 'bbox', cid, `no bounding box defined for '${cid}' in tools/report.js; coordinates not range-checked`, { file: 'tools/report.js' });
  data.spots.forEach((s) => {
    if (!Array.isArray(s.coords)) return; // validate.js already rejects bad coords
    const [la, ln] = s.coords;
    if (la === 0 && ln === 0) add('ERROR', 'bbox', cid, `${s.id}: coordinates are 0,0`, spotRef(s.id));
    else if (box && (la < box[0] || la > box[1] || ln < box[2] || ln > box[3])) add('ERROR', 'bbox', cid, `${s.id}: ${la},${ln} is outside ${c.name}`, spotRef(s.id));
    if (!s.approx && Math.min(decimals(la), decimals(ln)) <= 1) add('WARN', 'coords-precision', cid, `${s.id}: ${la},${ln} has ≤1 decimal place (±11 km) but is not marked approx`, spotRef(s.id));
  });

  /* 2. IDs: URL namespace, reserved routes, slug format, cross-country reuse */
  if (RESERVED_TOP.includes(cid)) add('ERROR', 'ids', cid, `country id '${cid}' collides with a top-level route`, { file: 'js/config.js' });
  data.regions.forEach((r) => {
    const ref = { file: EN, line: idLine(enSrc, r.id) };
    if (spotIds.has(r.id)) add('ERROR', 'ids', cid, `region id '${r.id}' is also a spot id: both would be /${cid}/${r.id}/`, ref);
    if (RESERVED_IN_COUNTRY.includes(r.id)) add('ERROR', 'ids', cid, `region id '${r.id}' collides with the reserved route /${cid}/${r.id}/`, ref);
    if (!SLUG.test(r.id)) add('WARN', 'ids', cid, `region id '${r.id}' is not a clean lowercase slug`, ref);
  });
  data.spots.forEach((s) => {
    if (RESERVED_IN_COUNTRY.includes(s.id)) add('ERROR', 'ids', cid, `spot id '${s.id}' collides with the reserved route /${cid}/${s.id}/`, spotRef(s.id));
    if (!SLUG.test(s.id)) add('WARN', 'ids', cid, `spot id '${s.id}' is not a clean lowercase slug`, spotRef(s.id));
    if (spotIdOwner.has(s.id)) add('WARN', 'ids', cid, `spot id '${s.id}' is also used in ${spotIdOwner.get(s.id)}; both would share assets/photos/${s.id}/`, spotRef(s.id));
    else spotIdOwner.set(s.id, cid);
  });

  /* 3. Administrative relationships */
  const matchedBy = new Map(); // spot id -> region ids whose districts match its city
  data.regions.forEach((r) => {
    R.provinceDistricts(data, r).filter((d) => !d.isOther).forEach((d) => d.spots.forEach((s) => matchedBy.set(s.id, r.id)));
  });
  // Which region's district list would match each spot's city if it were placed there?
  const districtOwner = new Map(); // normalised district -> [region ids]
  const normD = (x) => String(x || '').toLowerCase().trim().replace(/\b(al|ad|adh|az|as|ar)[-\s]/g, '').replace(/[ً-ٟ'’]/g, '');
  data.regions.forEach((r) => [r.capital, ...r.governorates, ...(r.areas || [])].forEach((n) => {
    const k = normD(n); districtOwner.set(k, [...new Set([...(districtOwner.get(k) || []), r.id])]);
  }));
  data.spots.forEach((s) => {
    if (matchedBy.has(s.id)) return;
    const parts = String(s.city || '').split(',').map(normD).filter(Boolean);
    const elsewhere = [...new Set(parts.flatMap((p) => districtOwner.get(p) || []))].filter((rid) => rid !== s.region);
    if (elsewhere.length) add('WARN', 'admin', cid, `${s.id}: city '${s.city}' matches a district of '${elsewhere.join("', '")}' but the spot is in region '${s.region}'`, spotRef(s.id));
    else add('INFO', 'admin', cid, `${s.id}: city '${s.city}' does not match any district of region '${s.region}' (not shown in its district list)`, spotRef(s.id));
  });
  data.regions.forEach((r) => {
    const others = data.regions.filter((o) => o.id !== r.id && o.governorates.some((g) => normD(g) === normD(r.capital)));
    if (others.length) add('WARN', 'admin', cid, `capital '${r.capital}' of '${r.id}' is also listed as a governorate of '${others.map((o) => o.id).join("', '")}'`, { file: EN, line: idLine(enSrc, r.id) });
  });
  ((data.admin && data.admin.disputed) || []).forEach((d) => add('INFO', 'admin', cid, `'${d.name}' (${d.region}) is marked Verification pending: ${d.note}`, { file: EN, line: lineOf(enSrc, new RegExp(`name:\\s*'${reEsc(d.name)}'`)) }));

  /* 4. Duplicate / suspicious coordinates (grid bucketing, ~NEAR_METRES) */
  const cell = NEAR_METRES / 111000;
  const grid = new Map();
  data.spots.forEach((s, i) => {
    if (!Array.isArray(s.coords)) return;
    const key = `${Math.floor(s.coords[0] / cell)}:${Math.floor(s.coords[1] / cell)}`;
    (grid.get(key) || grid.set(key, []).get(key)).push(i);
  });
  const parent = data.spots.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  grid.forEach((list, key) => {
    const [gy, gx] = key.split(':').map(Number);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      (grid.get(`${gy + dy}:${gx + dx}`) || []).forEach((j) => list.forEach((i) => {
        if (i < j && metres(data.spots[i].coords, data.spots[j].coords) <= NEAR_METRES) parent[find(i)] = find(j);
      }));
    }
  });
  const clusters = new Map();
  data.spots.forEach((_, i) => { const r0 = find(i); (clusters.get(r0) || clusters.set(r0, []).get(r0)).push(data.spots[i]); });
  [...clusters.values()].filter((g) => g.length > 1).forEach((g) => {
    const same = g.every((s) => s.coords[0] === g[0].coords[0] && s.coords[1] === g[0].coords[1]);
    const approx = g.filter((s) => s.approx).length;
    // Identical points or approx pins are likely placeholders; distinct exact points close together are usually real neighbours.
    add(same || approx ? 'WARN' : 'INFO', 'coords-duplicate', cid, `${g.length} spots ${same ? 'share identical coordinates' : `within ${NEAR_METRES} m`} (${g[0].coords.join(',')}${approx ? `; ${approx} marked approx` : ''}): ${g.map((s) => s.id).join(', ')}`, spotRef(g[0].id));
  });

  /* 5. Missing photos and approximate coordinates (per region) */
  data.regions.forEach((r) => {
    const rs = data.spots.filter((s) => s.region === r.id);
    const noPhoto = rs.filter((s) => !(media[s.id] && media[s.id].length));
    const approx = rs.filter((s) => s.approx);
    if (noPhoto.length) add('WARN', 'photos', cid, `${r.id}: ${noPhoto.length}/${rs.length} spots have no photo: ${noPhoto.map((s) => s.id).join(', ')}`, { file: MD });
    if (approx.length) add('INFO', 'coords-approx', cid, `${r.id}: ${approx.length}/${rs.length} spots have approximate coordinates: ${approx.map((s) => s.id).join(', ')}`, { file: EN });
  });

  /* 6. Sources and review dates */
  const reviewed = data.meta && data.meta.lastReviewed;
  const rd = parseReviewDate(reviewed);
  const metaRef = { file: EN, line: lineOf(enSrc, /lastReviewed/) };
  if (!reviewed) add('WARN', 'sources', cid, 'meta.lastReviewed is missing', metaRef);
  else if (!rd) add('WARN', 'sources', cid, `meta.lastReviewed '${reviewed}' is not a date (use YYYY-MM-DD or "Month YYYY")`, metaRef);
  else if (monthsSince(rd) > REVIEW_MAX_MONTHS) add('WARN', 'sources', cid, `meta.lastReviewed '${reviewed}' is older than ${REVIEW_MAX_MONTHS} months`, metaRef);
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(reviewed)) add('INFO', 'sources', cid, `meta.lastReviewed '${reviewed}' is month precision; an ISO date (YYYY-MM-DD) would allow exact ageing`, metaRef);
  if (!data.admin) add('WARN', 'sources', cid, 'no admin block: administrative divisions have no sources or verification date', { file: EN });
  else {
    const vd = parseReviewDate(data.admin.verifiedOn);
    const aref = { file: EN, line: lineOf(enSrc, /verifiedOn/) };
    if (vd && monthsSince(vd) > REVIEW_MAX_MONTHS) add('WARN', 'sources', cid, `admin.verifiedOn ${data.admin.verifiedOn} is older than ${REVIEW_MAX_MONTHS} months`, aref);
    if (vd && vd.getTime() > Date.now() + 86400000) add('WARN', 'sources', cid, `admin.verifiedOn ${data.admin.verifiedOn} is in the future`, aref);
  }
  const check = data.spots.filter((s) => s.status === 'check');
  if (check.length) add('INFO', 'sources', cid, `${check.length} spots are flagged status 'check' (needs re-verification): ${check.map((s) => s.id).join(', ')}`, { file: EN });
  const noRef = data.spots.filter((s) => !s.wiki && !((s.tickets && s.tickets.links) || []).length);
  if (noRef.length) add('INFO', 'sources', cid, `${noRef.length}/${data.spots.length} spots have no external reference (no wiki link and no ticket/official link)`, { file: EN });

  /* 7. Image references */
  const addRef = (p) => p && photoRefs.add(String(p).replace(/^\/+/, ''));
  addRef(data.heroImage); addRef(c.cover);
  [['heroImage', data.heroImage, EN], ['config cover', c.cover, 'js/config.js']].forEach(([label, p, file]) => {
    if (p && !fs.existsSync(path.join(ROOT, p))) add('ERROR', 'images', cid, `${label} '${p}' does not exist`, { file });
  });
  const seenSrc = new Map();
  Object.entries(media).forEach(([sid, list]) => {
    const ref = { file: MD, line: keyLine(mdSrc, sid) };
    list.forEach((m, k) => {
      [['src', m.src], ['thumb', m.thumb]].forEach(([field, p]) => {
        if (!p) { if (field === 'thumb') add('WARN', 'images', cid, `${sid}[${k}]: no thumb`, ref); else add('ERROR', 'images', cid, `${sid}[${k}]: no src`, ref); return; }
        if (/^https?:/.test(p)) { add('INFO', 'images', cid, `${sid}[${k}].${field} is a remote URL: ${p}`, ref); return; }
        addRef(p);
        const abs = path.join(ROOT, p);
        if (!fs.existsSync(abs)) add('ERROR', 'images', cid, `${sid}[${k}].${field} '${p}' does not exist`, ref);
        else if (field === 'src' && fs.statSync(abs).size > BIG_IMAGE_KB * 1024) add('INFO', 'images', cid, `${sid}[${k}].src is ${Math.round(fs.statSync(abs).size / 1024)} KB (> ${BIG_IMAGE_KB} KB)`, ref);
        if (!/\.webp$/i.test(p)) add('WARN', 'images', cid, `${sid}[${k}].${field} is not WebP: ${p}`, ref);
      });
      if (m.src && !String(m.src).includes(`/${sid}/`)) add('INFO', 'images', cid, `${sid}[${k}] uses a photo from another folder: ${m.src}`, ref);
      if (!m.credit) add('WARN', 'images', cid, `${sid}[${k}]: missing credit`, ref);
      else if (!m.license) add('INFO', 'images', cid, `${sid}[${k}]: credit '${m.credit}' but no license (fine for the owner's own photos)`, ref);
      if (m.src) { if (seenSrc.has(m.src)) add('INFO', 'images', cid, `${m.src} is used by both ${seenSrc.get(m.src)} and ${sid}`, ref); else seenSrc.set(m.src, sid); }
    });
  });

  /* 8. Ticket information */
  const paid = /\b(fee|paid|ticket[s]? (cost|from)|admission)\b|€|\$|£|\bSAR\b|\bTL\b|₺|riyal|lira/i;
  data.spots.forEach((s) => {
    const t = s.tickets || {};
    const price = String(t.price || '').trim();
    if (!price) add('WARN', 'tickets', cid, `${s.id}: tickets.price is empty`, spotRef(s.id));
    if (t.required === true && /^free\b/i.test(price) && !/fee|paid|ticket|book|reserv|permit|€|\$/i.test(price)) add('INFO', 'tickets', cid, `${s.id}: booking marked Required and price is '${price}' (fine if free entry needs a reservation)`, spotRef(s.id));
    if (t.required === true && /unconfirmed/i.test(price)) add('WARN', 'tickets', cid, `${s.id}: page shows "Required" next to price "${price}"`, spotRef(s.id));
    if (t.required === false && paid.test(price) && !/free/i.test(price)) add('INFO', 'tickets', cid, `${s.id}: booking marked Not required but price is '${price}' (fine if paid on the door)`, spotRef(s.id));
    if (t.required === true && !(t.links || []).length && !(t.how || []).length) add('WARN', 'tickets', cid, `${s.id}: booking Required but no link or instructions`, spotRef(s.id));
  });

  /* 9. UNESCO relationships */
  const list = data.unesco || [];
  const listed = new Set(list.map((u) => u.spot).filter(Boolean));
  data.spots.filter((s) => s.unesco && !listed.has(s.id)).forEach((s) => add('WARN', 'unesco', cid, `${s.id}: flagged unesco but not linked from the UNESCO list (component of a listed site, or missing entry?)`, spotRef(s.id)));
  list.filter((u) => u.spot && spotIds.has(u.spot) && !data.spots.find((s) => s.id === u.spot).unesco).forEach((u) => add('WARN', 'unesco', cid, `UNESCO entry '${u.name}' links to '${u.spot}', which is not flagged unesco`, { file: EN, line: lineOf(enSrc, new RegExp(reEsc(`spot: '${u.spot}'`))) }));
  list.filter((u) => !u.spot).forEach((u) => add('INFO', 'unesco', cid, `UNESCO entry '${u.name}' has no linked spot`, { file: EN }));
  const names = new Map();
  list.forEach((u) => { if (names.has(u.name)) add('WARN', 'unesco', cid, `UNESCO entry '${u.name}' is listed twice`, { file: EN }); names.set(u.name, 1); });
  const stat = (data.stats || []).find((s) => /unesco/i.test(s.label));
  if (stat && stat.value !== list.length) add('WARN', 'unesco', cid, `stat '${stat.label}' = ${stat.value} but the UNESCO list has ${list.length} entries`, { file: EN, line: lineOf(enSrc, /UNESCO sites/) });
});

/* ---------- Unused image files (whole repo) ---------- */
(function unusedImages() {
  // Anything referenced in templates/styles/config counts as used too.
  const extra = ['index.html', 'css/styles.css', 'js/app.js', 'js/render.js', 'js/config.js'].map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  const files = [];
  (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else files.push(p); }); })(path.join(ROOT, 'assets/photos'));
  const unused = files.map((p) => path.relative(ROOT, p).split(path.sep).join('/')).filter((p) => !photoRefs.has(p) && !extra.includes(p));
  const bytes = unused.reduce((a, p) => a + fs.statSync(path.join(ROOT, p)).size, 0);
  const byExt = unused.reduce((a, p) => { const e = path.extname(p).slice(1).toLowerCase(); a[e] = (a[e] || 0) + 1; return a; }, {});
  // tools/build.js leaves unreferenced JPGs out of dist/; say whether any unused file still gets deployed.
  const hasDist = fs.existsSync(path.join(DIST, 'index.html'));
  const deployed = hasDist ? unused.filter((p) => fs.existsSync(path.join(DIST, p))) : [];
  const where = !hasDist ? 'build first to see which of them get deployed' : deployed.length ? `${deployed.length} of them are still copied into dist/ and deployed` : 'none of them are copied into dist/';
  if (unused.length) add(deployed.length ? 'WARN' : 'INFO', 'images-unused', 'all', `${unused.length} files in assets/photos are not referenced (${(bytes / 1e6).toFixed(1)} MB; ${Object.entries(byExt).map(([e, n]) => `${n} .${e}`).join(', ')}); ${where}: ${unused.join(', ')}`, { file: 'assets/photos/' });
})();

/* ---------- Internal links in the built site ---------- */
(function links() {
  if (NO_LINKS) return;
  if (!fs.existsSync(path.join(DIST, 'index.html'))) { add('WARN', 'links', 'all', 'dist/ not found: run `npm run build` first to check internal links', { file: 'dist/' }); return; }
  const exists = new Map();
  const resolve = (u) => {
    let p = decodeURIComponent(u.split(/[?#]/)[0]);
    if (!p.startsWith('/')) return true; // relative links are not used by the templates
    if (exists.has(p)) return exists.get(p);
    const f = path.join(DIST, p);
    const ok = p.endsWith('/') ? fs.existsSync(path.join(f, 'index.html')) : fs.existsSync(f) || fs.existsSync(path.join(f, 'index.html'));
    exists.set(p, ok);
    return ok;
  };
  const pages = [];
  (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) { if (!['assets', 'data', 'css', 'js', 'i18n'].includes(e.name) || d !== DIST) walk(p); } else if (e.name.endsWith('.html')) pages.push(p); }); })(DIST);
  const broken = new Map(); // target -> [pages]
  let checked = 0;
  pages.forEach((pg) => {
    const html = fs.readFileSync(pg, 'utf8');
    const rel = path.relative(ROOT, pg).split(path.sep).join('/');
    const re = /\s(?:href|src)="([^"]+)"|<(?:link rel="canonical"|meta property="og:(?:url|image)"|meta name="twitter:image")[^>]*?(?:href|content)="([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      let u = m[1] || m[2];
      if (u.startsWith(SITE)) u = u.slice(SITE.length) || '/';
      if (!u.startsWith('/') || u.startsWith('//')) continue;
      checked++;
      if (!resolve(u)) { const k = u.split(/[?#]/)[0]; (broken.get(k) || broken.set(k, []).get(k)).push(rel); }
    }
  });
  const sm = path.join(DIST, 'sitemap.xml');
  if (fs.existsSync(sm)) {
    const locs = [...fs.readFileSync(sm, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
    locs.forEach((l) => { checked++; const u = l.startsWith(SITE) ? l.slice(SITE.length) || '/' : l; if (!resolve(u)) (broken.get(u) || broken.set(u, []).get(u)).push('dist/sitemap.xml'); });
    const dupes = locs.length - new Set(locs).size;
    if (dupes) add('ERROR', 'links', 'all', `sitemap.xml has ${dupes} duplicate URLs`, { file: 'dist/sitemap.xml' });
    if (locs.length !== pages.filter((p) => p.endsWith('index.html')).length) add('INFO', 'links', 'all', `sitemap.xml lists ${locs.length} URLs; dist has ${pages.length} HTML pages`, { file: 'dist/sitemap.xml' });
  }
  broken.forEach((from, target) => add('ERROR', 'links', 'all', `broken internal link ${target} (from ${from.length} page${from.length > 1 ? 's' : ''}, e.g. ${from[0]})`, { file: from[0] }));
  add('INFO', 'links', 'all', `checked ${checked} internal links in ${pages.length} HTML pages; ${broken.size} broken targets`, { file: 'dist/' });
})();

/* ---------- Output ---------- */
const ORDER = { ERROR: 0, WARN: 1, INFO: 2 };
const groups = new Map();
findings.sort((a, b) => ORDER[a.sev] - ORDER[b.sev]).forEach((f) => {
  const k = `${f.country} · ${f.check}`;
  (groups.get(k) || groups.set(k, []).get(k)).push(f);
});
console.log('GoSpotGuide data quality report (report-only; never blocks the build)\n');
[...groups.keys()].sort().forEach((k) => {
  const list = groups.get(k);
  const counts = ['ERROR', 'WARN', 'INFO'].map((s) => [s, list.filter((f) => f.sev === s).length]).filter((x) => x[1]).map((x) => `${x[1]} ${x[0]}`).join(', ');
  console.log(`== ${k} (${counts})`);
  list.slice(0, SHOW).forEach((f) => {
    const msg = !VERBOSE && f.msg.length > 260 ? f.msg.slice(0, 257) + '…' : f.msg;
    console.log(`  ${f.sev.padEnd(5)} ${f.file ? `${f.file}${f.line ? ':' + f.line : ''}  ` : ''}${msg}`);
  });
  if (list.length > SHOW) console.log(`  … ${list.length - SHOW} more (use --verbose or --json)`);
});
const total = (s, c) => findings.filter((f) => f.sev === s && (!c || f.country === c)).length;
console.log('\nSummary');
[...live.map((c) => c.id), 'all'].forEach((c) => console.log(`  ${c.padEnd(14)} ${total('ERROR', c)} errors, ${total('WARN', c)} warnings, ${total('INFO', c)} info`));
console.log(`  ${'TOTAL'.padEnd(14)} ${total('ERROR')} errors, ${total('WARN')} warnings, ${total('INFO')} info`);
if (jsonOut) { fs.writeFileSync(jsonOut, JSON.stringify({ generated: new Date().toISOString(), findings }, null, 2)); console.log(`\nFull report written to ${jsonOut}`); }
process.exit(STRICT && total('ERROR') ? 1 : 0);
