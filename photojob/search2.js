/* Run on GitHub Actions: photo candidates for the 155 newer Saudi spots (Dec 17).
   Commons files within 1 km, Commons search by name (English + Arabic), and file info for chosen Wikidata images.
   Writes photojob/out2/*.json. Downloads no images. */
const fs = require('fs');
const UA = 'GoSpotGuidePhotoBot/1.0 (https://gospotguide.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJSON(url) {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(url, { headers: { 'User-Agent': UA } }); if (r.ok) return await r.json(); console.error('HTTP', r.status); } catch (e) { console.error('ERR', e.message); }
    await sleep(2000 * (i + 1));
  }
  return null;
}
const II = '&prop=imageinfo|coordinates&iiprop=url|size|mime|extmetadata&iiurlwidth=320&iiextmetadatafilter=ImageDescription|ObjectName|LicenseShortName|Artist|Categories';
function pages(j) {
  return j && j.query ? Object.values(j.query.pages).map((p) => {
    const ii = (p.imageinfo || [])[0] || {}; const m = ii.extmetadata || {};
    const v = (k) => (m[k] ? String(m[k].value).replace(/<[^>]+>/g, '').trim().slice(0, 300) : '');
    return { title: p.title, w: ii.width, h: ii.height, mime: ii.mime, thumb: ii.thumburl, lat: p.coordinates && p.coordinates[0].lat, lon: p.coordinates && p.coordinates[0].lon,
      desc: v('ImageDescription'), name: v('ObjectName'), lic: v('LicenseShortName'), artist: v('Artist'), cats: v('Categories') };
  }) : [];
}
async function main() {
  fs.mkdirSync('photojob/out2', { recursive: true });
  const spots = JSON.parse(fs.readFileSync('photojob/missing2.json', 'utf8'));
  const geo = {}, names = {};
  for (const s of spots) {
    const g = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=geosearch&ggsnamespace=6&ggslimit=40&ggsradius=1000&ggscoord=' + s.coords[0] + '%7C' + s.coords[1] + II;
    geo[s.id] = pages(await getJSON(g)); await sleep(120);
    const en = s.name.split(',')[0].replace(/\(.*?\)/g, ' ').split(/[:&/]/)[0].trim();
    const ar = (s.nativeName || '').split(/[(–—/]/)[0].trim();
    const res = [];
    for (const q of [en + ' ' + (s.city || '').split(',')[0], en, ar].filter((x, i, a) => x && x.length > 3 && a.indexOf(x) === i)) {
      const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch=' + encodeURIComponent(q) + II;
      for (const p of pages(await getJSON(u))) res.push({ q, ...p });
      await sleep(120);
    }
    names[s.id] = res;
  }
  fs.writeFileSync('photojob/out2/geo.json', JSON.stringify(geo));
  fs.writeFileSync('photojob/out2/names.json', JSON.stringify(names));
  const files = JSON.parse(fs.readFileSync('photojob/files2.json', 'utf8'));
  const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=' + encodeURIComponent(files.map((f) => 'File:' + f).join('|')) + II;
  fs.writeFileSync('photojob/out2/files.json', JSON.stringify(pages(await getJSON(u))));
  console.log('done', Object.keys(geo).length);
}
main();
