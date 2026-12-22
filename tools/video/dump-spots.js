// Writes [{id, c:[lat,lng], cat}] for every Saudi spot, read straight from the site data.
// Usage: node tools/video/dump-spots.js <out.json>
const path = require('path');
let data;
global.TG = { registerCountry: (country, lang, d) => { data = d; } };
global.window = global;
require(path.join(__dirname, '..', '..', 'data', 'saudi-arabia', 'en.js'));
require('fs').writeFileSync(process.argv[2], JSON.stringify(data.spots.map((s) => ({ id: s.id, c: s.coords, cat: s.categories }))));
console.log(`spots: ${data.spots.length}`);
