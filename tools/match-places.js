/* GoSpotGuide — ingestion helper: given an uploaded places.json (the format used for
 * governorate batches — an array of {name_en, latitude, longitude, area, category, ...}),
 * flag which items are likely duplicates of spots already in a country's en.js, which
 * look like administrative "city/town center" entries worth skipping, and which look
 * genuinely new — so a person (or an LLM) reviewing the batch can skip the manual
 * grep/compare step and go straight to writing or merging content.
 *
 * This does NOT write, merge or delete anything by itself — it only reports candidates.
 * The actual merge/enrich/new-spot decision and writing still needs a human or LLM
 * judgment call, the same way every governorate batch in this project has been done.
 *
 * Usage:
 *   node tools/match-places.js <places.json> <country-slug> [region-id]
 * Example:
 *   node tools/match-places.js uploads/al_ghat.json saudi-arabia riyadh
 *
 * Output: a JSON report (to stdout) with one entry per uploaded place:
 *   { input, verdict: 'skip-admin-center' | 'likely-duplicate' | 'check' | 'likely-new',
 *     candidates: [ { id, name, city, distanceKm, nameScore } ] }
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function loadCountryData(countrySlug) {
  let DATA = null, MEDIA = null;
  global.TG = {
    registerCountry: (id, lang, d) => { DATA = d; DATA._id = id; },
    registerMedia: (id, m) => { MEDIA = m; },
  };
  global.window = global;
  const enPath = path.join(ROOT, 'data', countrySlug, 'en.js');
  const mediaPath = path.join(ROOT, 'data', countrySlug, 'media.js');
  new Function(fs.readFileSync(enPath, 'utf8'))();
  if (fs.existsSync(mediaPath)) new Function(fs.readFileSync(mediaPath, 'utf8'))();
  return { DATA, MEDIA };
}

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '') // strip accents
    .replace(/[ً-ٟ'’"()]/g, '')               // strip Arabic diacritics, quotes
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\b(al|ad|az|as|ar)-?\b/g, '')             // strip definite-article variants
    .replace(/\s+/g, ' ')
    .trim();
}

// Structural words (building/place TYPE words) stripped for the main similarity
// score, so "X" matches "X Heritage Village" or "X Fort".
const STOPWORDS = new Set([
  'heritage', 'village', 'historic', 'historical', 'museum', 'fort', 'fortress',
  'castle', 'palace', 'mosque', 'ruins', 'site', 'area', 'quarter', 'town', 'old',
  'center', 'centre', 'of', 'and', 'the', 'a', 'park', 'tower', 'house', 'ancient',
  'city', 'governorate', 'district', 'national',
]);

// A wider set, used only to pick out a "distinctive" proper-noun-like token shared
// between two names — generic descriptor words common across every heritage dataset
// (archaeological, spring, well, cemetery, ...) on top of STOPWORDS. This catches
// cases where two names share hardly any words EXCEPT the one place name that
// actually matters, e.g. "Mawan Archaeological Ruins & Fortifications" vs
// "Wadi Mawan, Qasr Mawan & Hidden Canyon" — both about "Mawan".
const DESCRIPTOR_WORDS = new Set([
  ...STOPWORDS, 'archaeological', 'archaeology', 'fortifications', 'fortification',
  'settlement', 'settlements', 'necropolis', 'inscription', 'inscriptions',
  'watchtower', 'watchtowers', 'spring', 'springs', 'well', 'wells', 'cemetery',
  'oasis', 'valley', 'wadi', 'basin', 'lake', 'dam', 'market', 'souq', 'souk',
  'viewpoint', 'overlook', 'natural', 'cultural', 'public', 'library', 'landmark',
  'landmarks', 'tourist', 'tourism', 'reserve', 'reserves', 'protected', 'cave',
  'caves', 'hill', 'hills', 'mountain', 'mountains', 'escarpment', 'rock', 'rocks',
  'tomb', 'tombs', 'burial', 'mound', 'mounds', 'prehistoric', 'paleolithic',
  'neolithic', 'thamudic', 'water', 'structure', 'structures', 'ruin', 'building',
  'buildings', 'complex', 'trail', 'walk', 'walking', 'hiking', 'hidden', 'canyon',
]);

function tokens(s) {
  return norm(s).split(' ').filter((w) => w.length >= 2);
}

function significantTokens(s) {
  return tokens(s).filter((w) => !STOPWORDS.has(w));
}

function distinctiveTokens(s) {
  return tokens(s).filter((w) => !DESCRIPTOR_WORDS.has(w) && w.length >= 4);
}

// Jaccard similarity over significant (non-stopword) tokens, plus:
//  - a bonus if every significant token of the shorter name appears in the longer one
//    (handles "X" vs "X Heritage Village"), and
//  - a bonus if they share a "distinctive" (non-generic, length >= 4) token — catches
//    names that differ a lot in their generic words but both name the same place.
function nameScore(a, b) {
  const ta = new Set(significantTokens(a));
  const tb = new Set(significantTokens(b));
  if (!ta.size || !tb.size) return 0;
  let inter = 0;
  ta.forEach((t) => { if (tb.has(t)) inter++; });
  const union = new Set([...ta, ...tb]).size;
  const jaccard = inter / union;
  const [small, big] = ta.size <= tb.size ? [ta, tb] : [tb, ta];
  let allIn = true;
  small.forEach((t) => { if (!big.has(t)) allIn = false; });
  const subsetBonus = allIn ? 0.35 : 0;
  const da = new Set(distinctiveTokens(a)), db = new Set(distinctiveTokens(b));
  let sharedDistinctive = false;
  da.forEach((t) => { if (db.has(t)) sharedDistinctive = true; });
  const rareWordBonus = sharedDistinctive ? 0.4 : 0;
  return Math.min(1, jaccard + subsetBonus + rareWordBonus);
}

function haversine(a, b) {
  if (!a || !b || a.length !== 2 || b.length !== 2) return Infinity;
  const [la1, lo1] = a, [la2, lo2] = b;
  if (![la1, lo1, la2, lo2].every(isFinite)) return Infinity;
  const R = 6371, toRad = (d) => (d * Math.PI) / 180;
  const dLa = toRad(la2 - la1), dLo = toRad(lo2 - lo1);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(toRad(la1)) * Math.cos(toRad(la2)) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

const ADMIN_CENTER_RE = /\b(city|town|governorate)\s*(center|centre)\b|\bcenter\b.*\bgovernorate\b|^(al-|ad-|az-|as-)?[a-z'’ -]+ city center$/i;

function main() {
  const [, , jsonPath, countrySlug, regionId] = process.argv;
  if (!jsonPath || !countrySlug) {
    console.error('Usage: node tools/match-places.js <places.json> <country-slug> [region-id]');
    process.exit(1);
  }
  const items = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const { DATA } = loadCountryData(countrySlug);
  // Match against every spot in the country, not just one region: several real
  // duplicates in this project (e.g. a UNESCO reserve or a fort) turned out to be
  // attributed to a neighbouring governorate, so a region-only search would miss them.
  const spots = DATA.spots;

  const report = items.map((item) => {
    const name = item.name_en || item.name || '';
    const area = item.area || item.city || '';
    const coords = (item.latitude != null && item.longitude != null) ? [item.latitude, item.longitude] : null;

    if (ADMIN_CENTER_RE.test(name) || /\b(city|town|governorate)\s*center\b/i.test(name)) {
      return { input: name, area, verdict: 'skip-admin-center', candidates: [] };
    }

    const scored = spots.map((s) => {
      const nScore = Math.max(
        nameScore(name, s.name),
        nameScore(name, s.id.replace(/-/g, ' ')),
      );
      const distanceKm = coords && s.coords ? haversine(coords, s.coords) : null;
      // also check if the uploaded area/city string matches this spot's city field
      const cityHit = area && s.city && (norm(s.city).includes(norm(area).split(' ')[0]) || norm(area).includes(norm(s.city)));
      const sameRegion = !regionId || s.region === regionId;
      return { id: s.id, name: s.name, city: s.city, region: s.region, sameRegion, nameScore: Math.round(nScore * 100) / 100, distanceKm: distanceKm != null ? Math.round(distanceKm * 10) / 10 : null, cityHit };
    })
    .filter((c) => c.nameScore >= 0.25 || (c.distanceKm != null && c.distanceKm <= 5))
    .sort((a, b) => b.nameScore - a.nameScore || (a.distanceKm ?? 1e9) - (b.distanceKm ?? 1e9))
    .slice(0, 5);

    let verdict = 'likely-new';
    const top = scored[0];
    if (top) {
      const strongName = top.nameScore >= 0.6;
      const veryClose = top.distanceKm != null && top.distanceKm <= 2;
      const closeAndNamey = top.nameScore >= 0.35 && top.distanceKm != null && top.distanceKm <= 10;
      if (strongName || veryClose || closeAndNamey) verdict = 'likely-duplicate';
      else verdict = 'check';
    }

    return { input: name, area, verdict, candidates: scored };
  });

  const counts = report.reduce((acc, r) => { acc[r.verdict] = (acc[r.verdict] || 0) + 1; return acc; }, {});
  console.error(`Summary: ${JSON.stringify(counts)} (of ${items.length} items)`);
  console.log(JSON.stringify(report, null, 2));
}

main();
