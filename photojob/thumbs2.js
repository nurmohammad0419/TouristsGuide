/* Run on GitHub Actions: download small 320px previews of the picked files so they can be checked by eye. */
const fs = require('fs');
const UA = 'GoSpotGuidePhotoBot/1.0 (https://gospotguide.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function main() {
  fs.mkdirSync('photojob/out2/thumbs', { recursive: true });
  for (const p of JSON.parse(fs.readFileSync('photojob/picks2.json', 'utf8'))) {
    for (let i = 0; i < 3; i++) {
      try { const r = await fetch(p.thumb, { headers: { 'User-Agent': UA } });
        if (r.ok) { fs.writeFileSync('photojob/out2/thumbs/' + p.id + '-' + p.i + (p.thumb.endsWith('.png') ? '.png' : '.jpg'), Buffer.from(await r.arrayBuffer())); break; } } catch (e) {}
      await sleep(2000);
    }
    await sleep(300);
  }
}
main();
