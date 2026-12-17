#!/usr/bin/env node
/* Checks the Umrah Planner data: every language has exactly the English keys
 * (same list lengths, same {placeholders}), dua keys exist, and spot ids are real. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const fail = (m) => { bad++; console.log('FAIL ' + m); };

fs.readdirSync(path.join(ROOT, 'data')).forEach((cid) => {
  const dir = path.join(ROOT, 'data', cid, 'umrah');
  if (!fs.existsSync(path.join(dir, 'core.js'))) return;
  const store = { core: null, langs: {}, country: null };
  const sandbox = { TG: {
    registerUmrahCore: (id, d) => { store.core = d; },
    registerUmrahLang: (id, l, d) => { store.langs[l] = d; },
    registerCountry: (id, l, d) => { if (l === 'en') store.country = d; },
    registerMedia() {}, registerPlanner() {}
  } };
  vm.createContext(sandbox);
  const run = (f) => vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox, { filename: f });
  run(path.join(dir, 'core.js'));
  const C = store.core;
  C.langs.forEach((l) => { const f = path.join(dir, l.code + '.js'); if (fs.existsSync(f)) run(f); else fail(`${cid}: missing umrah/${l.code}.js`); });
  const en = store.langs.en;
  const ph = (s) => (String(s).match(/\{[a-z]+\}/g) || []).sort().join(',');
  const walk = (a, b, where, code) => {
    if (typeof a === 'string') {
      if (typeof b !== 'string') return fail(`${cid}/${code}: ${where} should be text`);
      if (ph(a) !== ph(b)) fail(`${cid}/${code}: ${where} placeholders ${ph(a)} vs ${ph(b)}`);
      if ((a.match(/\*\*/g) || []).length % 2 || (b.match(/\*\*/g) || []).length % 2) fail(`${cid}/${code}: ${where} unbalanced **`);
      return;
    }
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) return fail(`${cid}/${code}: ${where} list length ${a.length} vs ${b && b.length}`);
      return a.forEach((x, i) => walk(x, b[i], `${where}[${i}]`, code));
    }
    if (a && typeof a === 'object') {
      if (!b || typeof b !== 'object') return fail(`${cid}/${code}: ${where} missing`);
      Object.keys(a).forEach((k) => { if (!(k in b)) fail(`${cid}/${code}: ${where}.${k} missing`); else if (!(code !== 'en' && ['code', 'name', 'dir', 'locale', 'translationNote', 'tr'].includes(k))) walk(a[k], b[k], `${where}.${k}`, code); });
      Object.keys(b).forEach((k) => { if (!(k in a)) fail(`${cid}/${code}: ${where}.${k} is extra`); });
    }
  };
  Object.keys(store.langs).forEach((code) => { if (code !== 'en') walk(en, store.langs[code], 'L', code); });
  // Duas named in steps exist in core and every language.
  en.steps.forEach((st) => (st.duas || []).forEach((d) => { if (!C.duas[d]) fail(`${cid}: dua ${d} not in core`); }));
  Object.keys(C.duas).forEach((d) => Object.keys(store.langs).forEach((code) => { if (!store.langs[code].duas[d]) fail(`${cid}/${code}: dua ${d} missing`); }));
  // Spot ids used by the planner exist.
  const country = path.join(ROOT, 'data', cid, 'en.js');
  if (fs.existsSync(country)) {
    run(country);
    const ids = new Set(((store.country || {}).spots || []).map((s) => s.id));
    const used = [];
    Object.values(C.dayPlans || {}).forEach((l) => used.push(...l));
    Object.values(C.ziyarat || {}).forEach((l) => used.push(...l));
    Object.values(C.miqats || {}).forEach((m) => { if (m.spot) used.push(m.spot); });
    if (ids.size) used.forEach((id) => { if (!ids.has(id)) fail(`${cid}: spot ${id} not found`); });
  }
  console.log(`${bad ? 'FAIL' : 'OK  '} ${cid}: Umrah Planner in ${Object.keys(store.langs).join(', ')}`);
});
if (bad) { console.log(`\n${bad} Umrah Planner problem(s)`); process.exit(1); }
