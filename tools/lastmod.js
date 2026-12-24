/* Real "last changed" dates for the sitemap.
 *
 * tools/lastmod.json keeps, for every page, a fingerprint of its content and
 * the date that content last changed. A build compares the two: same
 * fingerprint = keep the old date, different fingerprint = today. So a deploy
 * that only touches one spot moves only that spot's date (and its province and
 * country page when their lists change), and a design change moves none.
 *
 * `npm run build` updates the file; commit it together with the content change.
 * If that is forgotten, the changed pages simply get the day of the deploy. */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, 'lastmod.json');

const fingerprint = (content) => crypto.createHash('sha1').update(typeof content === 'string' ? content : JSON.stringify(content)).digest('hex').slice(0, 12);

/* What counts as content, per kind of page. A photo is its file name without
 * the extension, so converting a JPG to WebP is not a content change. */
const photo = (m) => [String(m.src || '').replace(/\.[a-z]+$/i, ''), m.credit || ''];
const photosOf = (media, id) => (((media && media.spots) || {})[id] || []).map(photo);
const card = (media) => (s) => [s.id, s.name, s.tagline, photosOf(media, s.id)[0] || null];

const content = {
  text: (title, description, html) => [title, description, html.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()],
  spot: (s, media) => [s, photosOf(media, s.id)],
  region: (r, data, media) => [r, data.spots.filter((s) => s.region === r.id).map(card(media))],
  country: (data) => [Object.assign({}, data, { meta: 0, admin: 0, regions: data.regions.map((r) => [r.id, r.name]), spots: data.spots.map((s) => [s.id, s.name]) })]
};

function open() {
  let known = {};
  try { known = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { /* first build */ }
  const today = new Date().toISOString().slice(0, 10);
  const next = {};
  let changed = 0;
  return {
    date(loc, value) {
      const hash = fingerprint(value);
      const old = known[loc];
      if (old && old[0] === hash) next[loc] = old;
      else { next[loc] = [hash, today]; changed++; }
      return next[loc][1];
    },
    save() {
      write(next);
      return changed;
    }
  };
}

function write(entries) {
  const lines = Object.keys(entries).sort().map((k) => `${JSON.stringify(k)}: ${JSON.stringify(entries[k])}`);
  fs.writeFileSync(FILE, `{\n${lines.join(',\n')}\n}\n`);
}

module.exports = { open, write, fingerprint, content };
