/* GoSpotGuide — batch-convert every JPG under assets/photos to WebP (full + -sm thumbnails),
 * then rewrite the .jpg/.jpeg references in media.js/en.js/config.js to .webp.
 * Run after adding new photos: `node tools/optimize-images.js`.
 */
const fs = require('fs');
const path = require('path');
let sharp;
try { sharp = require('sharp'); } catch (e) {
  console.error('sharp is not installed. Run: npm install --save-dev sharp');
  process.exit(1);
}

const ROOT = path.join(__dirname, '..');
const PHOTOS = path.join(ROOT, 'assets/photos');

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else if (/\.jpe?g$/i.test(entry.name)) out.push(p);
  }
  return out;
}

async function main() {
  const files = walk(PHOTOS);
  console.log(`Found ${files.length} JPG files under assets/photos`);
  let converted = 0, skipped = 0, failed = 0, savedBytes = 0, beforeTotal = 0, afterTotal = 0;
  for (const f of files) {
    const webpPath = f.replace(/\.jpe?g$/i, '.webp');
    const beforeStat = fs.statSync(f);
    if (fs.existsSync(webpPath) && fs.statSync(webpPath).mtimeMs >= beforeStat.mtimeMs) { skipped++; continue; }
    try {
      await sharp(f).webp({ quality: 78 }).toFile(webpPath);
      const afterSize = fs.statSync(webpPath).size;
      savedBytes += Math.max(0, beforeStat.size - afterSize);
      beforeTotal += beforeStat.size; afterTotal += afterSize;
      converted++;
    } catch (e) {
      console.error(`FAILED: ${f} — ${e.message}`);
      failed++;
    }
  }
  console.log(`Converted ${converted}, skipped (up to date) ${skipped}, failed ${failed}.`);
  if (converted) console.log(`${(beforeTotal / 1024 / 1024).toFixed(1)} MB JPG -> ${(afterTotal / 1024 / 1024).toFixed(1)} MB WebP (saved ${(savedBytes / 1024 / 1024).toFixed(1)} MB, ${Math.round(100 * savedBytes / beforeTotal)}%).`);

  // Rewrite image references to .webp, but only where a .webp twin now exists on disk
  // (so a reference to a photo outside assets/photos, or one that failed to convert, is left untouched).
  const targets = [
    'data/saudi-arabia/media.js', 'data/turkey/media.js', 'data/uae/media.js', 'data/egypt/media.js',
    'data/saudi-arabia/en.js', 'data/turkey/en.js', 'data/uae/en.js', 'data/egypt/en.js',
    'js/config.js'
  ].map((p) => path.join(ROOT, p));
  let replacements = 0;
  for (const t of targets) {
    if (!fs.existsSync(t)) continue;
    let src = fs.readFileSync(t, 'utf8');
    src = src.replace(/assets\/photos\/[^"'\s]+\.jpe?g/g, (m) => {
      const webp = m.replace(/\.jpe?g$/i, '.webp');
      if (fs.existsSync(path.join(ROOT, webp))) { replacements++; return webp; }
      return m;
    });
    fs.writeFileSync(t, src);
  }
  console.log(`Rewrote ${replacements} image references to .webp.`);
}

main();
