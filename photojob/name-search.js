/* Run on GitHub Actions: Commons file search by spot name for spots that still have no photo.
   Writes photojob/out/names.json (titles, coords, descriptions). Downloads nothing big. */
const fs = require('fs');
const UA = 'GoSpotGuidePhotoBot/1.0 (https://gospotguide.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJSON(url) {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (r.ok) return await r.json(); } catch (e) {}
    await sleep(2000 * (i + 1));
  }
  return null;
}
async function main() {
  const spots = JSON.parse(fs.readFileSync('photojob/missing.json', 'utf8'));
  const chosen = JSON.parse(fs.readFileSync('photojob/chosen.json', 'utf8'));
  const out = {};
  for (const s of spots) {
    if (chosen[s.id]) continue;
    const en = s.name.split(',')[0].replace(/\(.*?\)/g, ' ').split(/[:&]/)[0].trim();
    const ar = (s.nativeName || '').split(/[(–—]/)[0].trim();
    const res = [];
    for (const q of [en + ' ' + (s.city || '').split(',')[0], ar].filter((x) => x && x.length > 3)) {
      const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=' +
        encodeURIComponent(q) + '&prop=imageinfo|coordinates&iiprop=size|mime|extmetadata&iiextmetadatafilter=ImageDescription|LicenseShortName';
      const j = await getJSON(u);
      for (const p of (j && j.query ? Object.values(j.query.pages) : [])) {
        const ii = (p.imageinfo || [])[0] || {}; const m = ii.extmetadata || {};
        res.push({ q, title: p.title, w: ii.width, mime: ii.mime, lat: p.coordinates && p.coordinates[0].lat, lon: p.coordinates && p.coordinates[0].lon,
          desc: m.ImageDescription ? String(m.ImageDescription.value).replace(/<[^>]+>/g, '').slice(0, 160) : '' });
      }
      await sleep(150);
    }
    out[s.id] = res;
  }
  fs.writeFileSync('photojob/out/names.json', JSON.stringify(out));
  console.log('searched', Object.keys(out).length);
}
main();
