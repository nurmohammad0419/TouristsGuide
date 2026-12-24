/* Checks the translated country texts (i18n/text/<country>/<lang>/):
 * entries whose English no longer exists, two translations of one string,
 * numbers that differ, and how much is still in English.
 * Usage: node tools/ar-check.js [--list <spot id or "country">] */
'use strict';
const fs = require('fs');
const path = require('path');
const { translate } = require('./translate.js');
const ROOT = path.join(__dirname, '..');
global.window = global;
const run = (f) => new Function(fs.readFileSync(path.join(ROOT, f), 'utf8'))();
run('js/config.js'); run('i18n/en.js');
let bad = 0;
const digits = (s) => (String(s).replace(/(\d),(?=\d{3})/g, '$1').match(/\d+/g) || []).sort().join(' ');
const list = process.argv[2] === '--list' ? process.argv[3] : null;
TG_CONFIG.languages.filter((l) => l.countries && l.countries.length).forEach((l) => {
  run(`i18n/${l.code}.js`);
  // UI strings: everything but the Trip Planner wizard has to exist.
  const walk = (a, b, p) => Object.keys(a).forEach((k) => {
    const q = p ? p + '.' + k : k;
    if (/^plan\.(?!keep$|keep\.(title|mine|open|del|noDate|past|now|tomorrow|inDays)$)/.test(q)) return; // the wizard itself is English
    if (b[k] === undefined) { bad++; console.log(`✗ ${l.code}.js: missing ${q}`); } else if (a[k] && typeof a[k] === 'object') walk(a[k], b[k], q);
    else if (typeof a[k] === 'string') { const v = (s) => (s.match(/\{\w+\}/g) || []).filter((x) => !/region|unit/.test(x)).sort().join(); if (v(a[k]) !== v(b[k])) { bad++; console.log(`✗ ${l.code}.js: ${q} has other {tokens}`); } }
  });
  walk(TG_I18N.en, TG_I18N[l.code], '');
  l.countries.forEach((cid) => {
    let en; global.TG = { registerCountry: (i, c, d) => { en = d; } };
    run(`data/${cid}/en.js`);
    const { data, missing, used, dict, from, clash } = translate(cid, l.code, en);
    clash.forEach((c) => { bad++; console.log(`✗ two translations: ${c[0].slice(0, 70)} | ${c[1]} (${c[3]}) | ${c[2]} (${c[4]})`); });
    const orphan = [...dict.keys()].filter((k) => !used.has(k));
    orphan.slice(0, 20).forEach((k) => console.log(`! no longer in the English data (${from.get(k)}): ${k.slice(0, 90)}`));
    let num = 0;
    dict.forEach((v, k) => {
      if (!String(v).trim()) { bad++; console.log(`✗ empty translation: ${k.slice(0, 90)}`); }
      if (digits(k) !== digits(v)) { num++; if (process.argv.includes('--numbers')) console.log(`? numbers (${from.get(k)}): ${digits(k)} | ${digits(v)} | ${k.slice(0, 80)}`); }
    });
    const names = new Map(); data.spots.forEach((s) => { if (names.has(s.name)) { bad++; console.log(`✗ same name: ${s.name} (${names.get(s.name)}, ${s.id})`); } names.set(s.name, s.id); });
    if (list) (missing.get(list) || []).forEach((s) => console.log('- ' + s));
    const left = data.spots.filter((s) => s.partial).length;
    [...missing.keys()].filter((k) => !names.has(k) && !data.spots.some((s) => s.id === k)).forEach((k) => console.log(`! ${k}: ${missing.get(k).length} strings in English, first: ${missing.get(k)[0].slice(0, 80)}`));
    console.log(`${l.code} ${cid}: ${dict.size} texts, ${orphan.length} unused, ${num} with other numbers (--numbers), ${data.spots.length - left}/${data.spots.length} spots complete`);
  });
});
if (bad) { console.log(`${bad} problems`); process.exit(1); }
