/* Country data in another language, made from the English file at build time.
 *
 * i18n/text/<country>/<lang>/*.json maps each English string to its
 * translation, so data/<country>/en.js stays the only place where facts are
 * kept: when an English sentence changes, its old translation no longer
 * matches and the page shows the new English text until it is translated.
 *
 * names.json is the exception: { spotId: name } for a translated name that
 * must differ from the spot's nativeName (two places with the same name).
 *
 * Differences from the English data:
 *   name / nativeName   swapped: name is the native one, nativeName the English
 *   spot.cityEn, region.en   English names, for matching and booking searches
 *   spot.partial        1 while any of the spot's text is still in English */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

// Values that are never shown as text.
const SKIP = new Set(['id', 'url', 'region', 'categories', 'spot', 'wiki', 'nativeLang', 'nativeName', 'heroImage', 'icon', 'flag', 'status', 'coords', 'format', 'year', 'required']);

function load(cid, lang) {
  const dir = path.join(ROOT, 'i18n/text', cid, lang);
  const dict = new Map(), from = new Map(), clash = [];
  let names = {};
  if (!fs.existsSync(dir)) return null;
  (function walk(d) {
    fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).forEach((e) => {
      const p = path.join(d, e.name);
      if (e.isDirectory()) return walk(p);
      if (!e.name.endsWith('.json')) return;
      const json = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (e.name === 'names.json') { names = json; return; }
      Object.entries(json).forEach(([k, v]) => {
        if (dict.has(k) && dict.get(k) !== v) clash.push([k, dict.get(k), v, from.get(k), e.name]);
        dict.set(k, v); from.set(k, path.relative(dir, p));
      });
    });
  })(dir);
  return { dict, names, from, clash };
}

// { data, missing: Map(where -> [English strings without a translation]), used: Set }
function translate(cid, lang, en) {
  const T = load(cid, lang);
  if (!T) return null;
  const used = new Set(), missing = new Map();
  let where = '';
  const tr = (s) => {
    if (T.dict.has(s)) { used.add(s); return T.dict.get(s); }
    if (/[A-Za-z]/.test(s)) { if (!missing.has(where)) missing.set(where, []); missing.get(where).push(s); }
    return s;
  };
  const walk = (v, key) => {
    if (key && SKIP.has(key)) return v;
    if (typeof v === 'string') return tr(v);
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (!v || typeof v !== 'object') return v;
    const out = {};
    Object.keys(v).forEach((k) => { out[k] = walk(v[k], k); });
    return out;
  };
  const { regions, spots, categories, ...rest } = en;
  where = 'country';
  const data = walk(rest);
  data.categories = {}; // here 'categories' is the list of names, not a spot's category ids
  Object.keys(categories).forEach((k) => { data.categories[k] = walk(categories[k]); });
  data.nativeName = en.name; data.nativeLang = 'en';
  data.regions = regions.map((r) => {
    where = 'region ' + r.id;
    const { districtNotes, ...plain } = r;
    const o = walk(plain);
    if (districtNotes) { o.districtNotes = {}; Object.keys(districtNotes).forEach((k) => { o.districtNotes[k] = tr(districtNotes[k]); }); }
    o.nativeName = r.name;
    o.en = { capital: r.capital, governorates: r.governorates, areas: r.areas || [] };
    return o;
  });
  data.spots = spots.map((s) => {
    where = s.id;
    const { name, ...plain } = s;
    const o = Object.assign({ id: s.id, name: T.names[s.id] || s.nativeName || name }, walk(plain));
    o.nativeName = name; o.cityEn = s.city;
    if (missing.has(s.id)) o.partial = 1;
    return o;
  });
  return { data, missing, used, dict: T.dict, from: T.from, clash: T.clash };
}

module.exports = { translate };
