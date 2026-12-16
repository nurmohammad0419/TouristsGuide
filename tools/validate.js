// Validate a country data file: node validate.js <path-to-en.js> [media.js]
const fs = require('fs');
const path = process.argv[2];
let DATA = null, MEDIA = null;
global.TG = {
  registerCountry: (id, lang, d) => { DATA = d; DATA._id = id; },
  registerMedia: (id, m) => { MEDIA = m; }
};
global.window = global;
new Function(fs.readFileSync(path, 'utf8'))();
if (process.argv[3]) new Function(fs.readFileSync(process.argv[3], 'utf8'))();

const errs = [], warn = [];
const regions = new Set(DATA.regions.map((r) => r.id));
const cats = new Set(Object.keys(DATA.categories));
const ids = new Set();
DATA.spots.forEach((s, i) => {
  const at = `spot[${i}] ${s.id || '(no id)'}`;
  if (!s.id) errs.push(`${at}: missing id`);
  if (ids.has(s.id)) errs.push(`${at}: duplicate id`);
  ids.add(s.id);
  if (!regions.has(s.region)) errs.push(`${at}: unknown region '${s.region}'`);
  (s.categories || []).forEach((c) => { if (!cats.has(c)) errs.push(`${at}: unknown category '${c}'`); });
  if (!Array.isArray(s.coords) || s.coords.length !== 2 || !isFinite(s.coords[0]) || !isFinite(s.coords[1])) errs.push(`${at}: bad coords`);
  else {
    const [la, ln] = s.coords;
    if (la < -90 || la > 90 || ln < -180 || ln > 180) errs.push(`${at}: coords out of range`);
  }
  ['name', 'city', 'tagline', 'bestTime', 'duration', 'dress'].forEach((k) => { if (!s[k]) errs.push(`${at}: missing ${k}`); });
  ['overview', 'history', 'highlights', 'tips'].forEach((k) => { if (!Array.isArray(s[k]) || !s[k].length) errs.push(`${at}: ${k} empty`); });
  if (!s.hours || !s.hours.summary) errs.push(`${at}: missing hours.summary`);
  if (!s.tickets || s.tickets.required === undefined) errs.push(`${at}: missing tickets.required`);
  if (s.tickets && ![true, false, 'partial'].includes(s.tickets.required)) errs.push(`${at}: tickets.required must be true/false/'partial'`);
  if (!s.gettingThere || !s.gettingThere.road) errs.push(`${at}: missing gettingThere.road`);
  if (s.status && !['closed', 'check'].includes(s.status)) errs.push(`${at}: bad status '${s.status}'`);
  if (s.status && !s.notice) errs.push(`${at}: status set but no notice`);
  (s.tickets && s.tickets.links || []).forEach((l) => { if (!l.url || !/^https?:\/\//.test(l.url)) errs.push(`${at}: bad ticket link`); });
  if (s.wiki && !/^https?:\/\//.test(s.wiki)) errs.push(`${at}: bad wiki url`);
});
(DATA.unesco || []).forEach((u) => { if (u.spot && !ids.has(u.spot)) errs.push(`unesco '${u.name}': spot '${u.spot}' not found`); });
const unescoSpots = DATA.spots.filter((s) => s.unesco).length;
if (MEDIA) Object.keys(MEDIA.spots || {}).forEach((k) => { if (!ids.has(k)) errs.push(`media: unknown spot id '${k}'`); });

/* ---------- Administrative divisions (regions / governorates) ---------- */
const norm = (s) => String(s || '').toLowerCase().trim()
  .replace(/\b(al|ad|adh|az|as|ar)[-\s]/g, '').replace(/[ً-ٟ'’]/g, '').replace(/[\s-]+/g, ' ');
const nonEmpty = (v) => typeof v === 'string' && v.trim() !== '';
const folder = require('path').basename(require('path').dirname(require('path').resolve(path)));
if (DATA._id !== folder) errs.push(`country: registered as '${DATA._id}' but file is in '${folder}/'`);
if (!Array.isArray(DATA.regions) || !DATA.regions.length) errs.push('country: no regions');
const regionIds = new Set();
const govSeen = new Map();
let govTotal = 0;
DATA.regions.forEach((r, i) => {
  const at = `region[${i}] ${r.id || '(no id)'}`;
  if (!nonEmpty(r.id)) errs.push(`${at}: missing id`);
  else if (regionIds.has(r.id)) errs.push(`${at}: duplicate region id`);
  regionIds.add(r.id);
  ['name', 'nativeName', 'capital'].forEach((k) => { if (!nonEmpty(r[k])) errs.push(`${at}: missing ${k}`); });
  if (!Array.isArray(r.governorates) || !r.governorates.length) { errs.push(`${at}: governorates missing or empty`); return; }
  govTotal += r.governorates.length;
  const local = new Set();
  r.governorates.forEach((g, j) => {
    if (!nonEmpty(g)) { errs.push(`${at}: governorate[${j}] is empty`); return; }
    if (g !== g.trim()) errs.push(`${at}: governorate '${g}' has surrounding spaces`);
    const k = norm(g);
    if (local.has(k)) errs.push(`${at}: duplicate governorate '${g}'`);
    local.add(k);
    // Same name in two regions can be legitimate (reused district names), so only warn.
    if (govSeen.has(k) && govSeen.get(k) !== r.id) warn.push(`${at}: governorate '${g}' also listed under region '${govSeen.get(k)}' (check it is not a copy)`);
    else govSeen.set(k, r.id);
  });
  (r.areas || []).forEach((a) => { if (local.has(norm(a))) errs.push(`${at}: '${a}' is listed as both an area and a governorate`); });
  if (DATA.admin && DATA.admin.capitalCounted === false && local.has(norm(r.capital))) errs.push(`${at}: capital '${r.capital}' is listed as a governorate but capitals are not counted`);
  if (DATA.admin && DATA.admin.capitalCounted === true && !local.has(norm(r.capital))) errs.push(`${at}: capital '${r.capital}' must be one of its governorates`);
});

const regionStat = (DATA.stats || []).find((s) => s.label === DATA.regionLabelPlural);
if (regionStat && regionStat.value !== DATA.regions.length) errs.push(`stats: '${regionStat.label}' says ${regionStat.value} but there are ${DATA.regions.length} regions`);

const A = DATA.admin;
if (!A) warn.push('admin: no source references for administrative data (add an `admin` block with sources)');
else {
  if (!nonEmpty(A.unitLabel)) errs.push('admin: missing unitLabel');
  if (typeof A.capitalCounted !== 'boolean') errs.push('admin: capitalCounted must be true or false');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(A.verifiedOn || '')) errs.push('admin: verifiedOn must be a YYYY-MM-DD date');
  if (!Array.isArray(A.sources) || !A.sources.length) errs.push('admin: no source references');
  (A.sources || []).forEach((s, i) => {
    if (!nonEmpty(s.name)) errs.push(`admin: source[${i}] missing name`);
    if (!/^https?:\/\//.test(s.url || '')) errs.push(`admin: source[${i}] bad url`);
  });
  const unitStat = (DATA.stats || []).find((s) => s.label === A.unitLabel);
  if (!unitStat) errs.push(`stats: no '${A.unitLabel}' stat to match admin.unitLabel`);
  else if (unitStat.value !== govTotal) errs.push(`stats: '${A.unitLabel}' says ${unitStat.value} but the governorate lists add up to ${govTotal}`);
  (A.disputed || []).forEach((d) => {
    const r = DATA.regions.find((x) => x.id === d.region);
    if (!r) errs.push(`admin.disputed: unknown region '${d.region}'`);
    else if (!r.governorates.some((g) => norm(g) === norm(d.name))) errs.push(`admin.disputed: '${d.name}' is not a governorate of '${d.region}'`);
    if (!nonEmpty(d.note)) errs.push(`admin.disputed: '${d.name}' has no note`);
  });
}

// README summary table: "| <flag> <name> | <spots> | <n> <regions>, <m> <units> | ..."
try {
  const readme = fs.readFileSync(require('path').join(__dirname, '..', 'README.md'), 'utf8');
  const row = readme.split('\n').find((l) => l.startsWith(`| ${DATA.flag} `));
  if (!row) warn.push(`README: no summary row for ${DATA.name}`);
  else {
    const cells = row.split('|').map((c) => c.trim());
    const unit = A ? A.unitLabel.toLowerCase() : null;
    const want = `${DATA.regions.length} ${String(DATA.regionLabelPlural).toLowerCase()}` + (unit ? `, ${govTotal} ${unit}` : '');
    if (!cells[3] || !cells[3].toLowerCase().startsWith(want)) errs.push(`README: '${cells[3]}' should read '${want}'`);
    if (+cells[2] !== DATA.spots.length) warn.push(`README: spot count ${cells[2]} is out of date (actual ${DATA.spots.length})`);
  }
} catch (e) { warn.push('README: could not be read'); }

const byRegion = {};
DATA.spots.forEach((s) => { byRegion[s.region] = (byRegion[s.region] || 0) + 1; });
regions.forEach((r) => { if (!byRegion[r]) warn.push(`region '${r}' has no spots`); });
const noPhotos = MEDIA ? DATA.spots.filter((s) => !(MEDIA.spots || {})[s.id]).map((s) => s.id) : [];

console.log(`spots: ${DATA.spots.length}  unesco-flagged: ${unescoSpots}  unesco-list: ${(DATA.unesco || []).length}`);
console.log('per region:', byRegion);
if (MEDIA) console.log(`spots without photos (${noPhotos.length}):`, noPhotos.join(', ') || 'none');
warn.forEach((w) => console.log('WARN  ' + w));
errs.forEach((e) => console.log('ERROR ' + e));
console.log(errs.length ? `\n${errs.length} ERROR(S)` : '\nOK — no errors');
process.exit(errs.length ? 1 : 0);
