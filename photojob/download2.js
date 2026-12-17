/* Run on GitHub Actions: downloads the chosen Commons files for each spot, resizes them
   to WebP (1280px full, 640px thumb) and writes photojob/out2/media-additions.json with credits. */
const fs = require('fs');
const sharp = require('sharp');
const UA = 'GoSpotGuidePhotoBot/1.0 (https://gospotguide.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const FREE = /^(CC BY(-SA)? [0-9.]+( [a-z]+)?|CC0|Public domain|PD.*|GFDL.*|Attribution|No restrictions)$/i;
async function get(url, json = true) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.ok) return json ? await r.json() : Buffer.from(await r.arrayBuffer());
      console.error('HTTP', r.status, url.slice(0, 120));
    } catch (e) { console.error('ERR', e.message); }
    await sleep(2000 * (i + 1));
  }
  return null;
}
const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
async function main() {
  const chosen = JSON.parse(fs.readFileSync('photojob/chosen2.json', 'utf8'));
  const out = {}; const fails = [];
  for (const [id, titles] of Object.entries(chosen)) {
    let n = 0;
    for (const t of titles) {
      const j = await get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280&titles=' + encodeURIComponent(t));
      const p = j && j.query && Object.values(j.query.pages)[0];
      const ii = p && p.imageinfo && p.imageinfo[0];
      if (!ii) { fails.push([id, t, 'no info']); continue; }
      const m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName && m.LicenseShortName.value);
      if (!FREE.test(lic)) { fails.push([id, t, 'license ' + lic]); continue; }
      const buf = await get(ii.thumburl || ii.url, false);
      if (!buf) { fails.push([id, t, 'download']); continue; }
      n++;
      const dir = 'assets/photos/' + id; fs.mkdirSync(dir, { recursive: true });
      try {
        await sharp(buf).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${dir}/${n}.webp`);
        await sharp(buf).rotate().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${dir}/${n}-sm.webp`);
      } catch (e) { n--; fails.push([id, t, 'convert ' + e.message]); continue; }
      let credit = strip(m.Artist && m.Artist.value) || 'Unknown author';
      if (credit.length > 120) credit = credit.slice(0, 117) + '…';
      (out[id] = out[id] || []).push({ src: `${dir}/${n}.webp`, thumb: `${dir}/${n}-sm.webp`, credit, license: lic,
        page: 'https://commons.wikimedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%3A/g, ':') });
      await sleep(200);
    }
  }
  fs.writeFileSync('photojob/out2/media-additions.json', JSON.stringify(out, null, 1));
  fs.writeFileSync('photojob/out2/download-fails.json', JSON.stringify(fails, null, 1));
  console.log('spots with photos', Object.keys(out).length, 'fails', fails.length);
}
main();
