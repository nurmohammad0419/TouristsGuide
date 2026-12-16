/* Run on GitHub Actions: gathers photo candidates for spots without photos.
   Writes photojob/out/wikidata.json and photojob/out/geo.json. Downloads nothing big. */
const fs = require('fs');
const UA = 'GoSpotGuidePhotoBot/1.0 (https://gospotguide.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJSON(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json, application/json' } });
      if (r.ok) return await r.json();
      console.error('HTTP', r.status, url.slice(0, 120));
    } catch (e) { console.error('ERR', e.message); }
    await sleep(2000 * (i + 1));
  }
  return null;
}
async function main() {
  fs.mkdirSync('photojob/out', { recursive: true });
  const spots = JSON.parse(fs.readFileSync('photojob/missing.json', 'utf8'));
  // 1. Every Wikidata item in Saudi Arabia with an image and coordinates
  const q = `SELECT ?item ?en ?ar ?coord ?image ?typeLabel WHERE {
    ?item wdt:P17 wd:Q851; wdt:P625 ?coord; wdt:P18 ?image.
    OPTIONAL { ?item rdfs:label ?en FILTER(lang(?en)='en') }
    OPTIONAL { ?item rdfs:label ?ar FILTER(lang(?ar)='ar') }
    OPTIONAL { ?item wdt:P31 ?type. ?type rdfs:label ?typeLabel FILTER(lang(?typeLabel)='en') }
  }`;
  const wd = await getJSON('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q));
  fs.writeFileSync('photojob/out/wikidata.json', JSON.stringify(wd ? wd.results.bindings.map((b) => ({
    item: b.item.value.split('/').pop(), en: b.en && b.en.value, ar: b.ar && b.ar.value,
    coord: b.coord.value, image: decodeURIComponent(b.image.value.split('/').pop()), type: b.typeLabel && b.typeLabel.value
  })) : []));
  console.log('wikidata rows', wd ? wd.results.bindings.length : 0);
  // 2. Commons files geotagged within 1 km of each spot
  const geo = {};
  for (const s of spots) {
    if (!s.coords) continue;
    const u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=geosearch&ggsnamespace=6&ggslimit=30&ggsradius=1000&ggscoord=' +
      s.coords[0] + '%7C' + s.coords[1] + '&prop=imageinfo|coordinates&iiprop=size|mime|extmetadata&iiextmetadatafilter=ImageDescription|ObjectName|LicenseShortName|Artist|Categories';
    const j = await getJSON(u);
    geo[s.id] = j && j.query ? Object.values(j.query.pages).map((p) => {
      const ii = (p.imageinfo || [])[0] || {}; const m = ii.extmetadata || {};
      const v = (k) => (m[k] ? String(m[k].value).replace(/<[^>]+>/g, '').slice(0, 300) : '');
      return { title: p.title, w: ii.width, h: ii.height, mime: ii.mime, lat: p.coordinates && p.coordinates[0].lat, lon: p.coordinates && p.coordinates[0].lon,
        desc: v('ImageDescription'), name: v('ObjectName'), lic: v('LicenseShortName'), cats: v('Categories') };
    }) : [];
    await sleep(150);
  }
  fs.writeFileSync('photojob/out/geo.json', JSON.stringify(geo));
  console.log('geo spots', Object.keys(geo).length);
}
main();
