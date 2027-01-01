#!/usr/bin/env node
/*
 * GoSpotGuide static-site build.
 * -----------------------------------------------------------------------
 * Pre-renders every route (home, each live country, each province's spots,
 * every individual tourist spot, and each Tour Plan page) to a real static
 * HTML file under dist/, using the exact same template functions as the
 * browser (js/render.js) so Googlebot and a real visitor see identical
 * markup. Also writes sitemap.xml and robots.txt.
 *
 * Usage: node tools/build.js
 * (wired up as `npm run build`, see package.json)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE_URL = process.env.SITE_URL || 'https://gospotguide.com';

/* ---------------- Load config/i18n/render the same way the browser does ---------------- */
function loadScriptIntoGlobal(file) {
  const code = fs.readFileSync(file, 'utf8');
  new Function(code)();
}

global.window = global;
global.localStorage = { getItem: () => null, setItem: () => {} };
global.document = { title: '' }; // render.js never touches more than this in Node mode

loadScriptIntoGlobal(path.join(ROOT, 'js/config.js'));
loadScriptIntoGlobal(path.join(ROOT, 'i18n/en.js'));
const TG_RENDER = require(path.join(ROOT, 'js/render.js'));
const CFG = global.TG_CONFIG;
const TG_I18N = global.TG_I18N;
const { translate } = require('./translate.js');
// Languages other than English: their pages are built under /<code>/.
const EXTRA_LANGS = CFG.languages.filter((l) => l.code !== CFG.defaultLang);
EXTRA_LANGS.forEach((l) => loadScriptIntoGlobal(path.join(ROOT, 'i18n', l.code + '.js')));

function loadCountryData(cid) {
  const store = { countries: {}, media: {}, planner: {}, umrah: {} };
  global.TG = {
    registerCountry: (id, lang, data) => { store.countries[id + ':' + lang] = data; },
    registerMedia: (id, data) => { store.media[id] = data; },
    registerPlanner: (id, data) => { store.planner[id] = data; },
    registerUmrahCore: (id, data) => { (store.umrah[id] = store.umrah[id] || { langs: {} }).core = data; },
    registerUmrahLang: (id, lang, data) => { (store.umrah[id] = store.umrah[id] || { langs: {} }).langs[lang] = data; }
  };
  const dir = path.join(ROOT, 'data', cid);
  loadScriptIntoGlobal(path.join(dir, 'en.js'));
  const mediaPath = path.join(dir, 'media.js');
  if (fs.existsSync(mediaPath)) loadScriptIntoGlobal(mediaPath);
  const planPath = path.join(dir, 'plan.js');
  if (fs.existsSync(planPath)) loadScriptIntoGlobal(planPath);
  // Umrah Planner: core data plus one file per language.
  const umrahDir = path.join(dir, 'umrah');
  if (fs.existsSync(path.join(umrahDir, 'core.js'))) {
    loadScriptIntoGlobal(path.join(umrahDir, 'core.js'));
    store.umrah[cid].core.langs.forEach((l) => { const f = path.join(umrahDir, l.code + '.js'); if (fs.existsSync(f)) loadScriptIntoGlobal(f); });
  }
  return store;
}

/* ---------------- Tiny helpers ---------------- */
function mkdirp(p) { fs.mkdirSync(p, { recursive: true }); }
function writeFile(relPath, content) {
  const full = path.join(DIST, relPath);
  mkdirp(path.dirname(full));
  fs.writeFileSync(full, content);
}
function abs(url) { return SITE_URL + url; }
function escAttr(s) { return String(s == null ? '' : s).replace(/"/g, '&quot;'); }

/* ---------------- Social images (og:image, twitter:image, JSON-LD image) ----------------
 * Only local photos that exist in the repo and are referenced by the site
 * (so the deploy cleanup keeps them) are used. The favicon is never used.
 * Pages pick an image in this order:
 *   spot      own first photo -> its province image -> country image
 *   province  its hero image (the first spot's photo, as rendered) -> country image
 *   country   data.heroImage (the existing cover) ; plan pages use the same
 *   home and static pages: the live country cover shown on the homepage */
const sizeCache = new Map();
// Real pixel size from the file header (WebP, PNG, JPEG). Null when unreadable, so sizes are never guessed.
function imageSize(rel) {
  if (sizeCache.has(rel)) return sizeCache.get(rel);
  let size = null;
  try {
    const b = fs.readFileSync(path.join(ROOT, rel));
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const t = b.toString('ascii', 12, 16);
      if (t === 'VP8 ') size = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (t === 'VP8L') { const n = b.readUInt32LE(21); size = [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1]; }
      else if (t === 'VP8X') size = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    } else if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
      size = [b.readUInt32BE(16), b.readUInt32BE(20)];
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i + 9 < b.length;) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { size = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch (e) { size = null; }
  if (size && !(size[0] > 0 && size[1] > 0)) size = null;
  sizeCache.set(rel, size);
  return size;
}
// { src, alt } for a usable local photo, or null (missing file, remote URL or favicon).
function socialImage(src, alt) {
  if (!src || /^https?:/i.test(src)) return null;
  const rel = String(src).replace(/^\/+/, '');
  if (/favicon/i.test(rel) || !fs.existsSync(path.join(ROOT, rel))) return null;
  return { src: rel, alt };
}
// Alt text that describes what the photo actually shows: the spot it belongs to.
function photoAlt(data, media, src, fallback) {
  const owner = data && data.spots.find((s) => ((media && media.spots && media.spots[s.id]) || []).some((m) => m.src === src));
  if (!owner) return fallback;
  const r = data.regions.find((x) => x.id === owner.region);
  return [owner.name, r && r.name, data.name].filter(Boolean).join(', ');
}
// Homepage/static image: the cover of the first live country (the one the homepage hero shows).
let siteImageCache;
function siteImage() {
  if (siteImageCache !== undefined) return siteImageCache;
  const c = CFG.countries.find((x) => x.status === 'live' && x.cover);
  let img = null;
  if (c) {
    const st = loadCountryData(c.id);
    img = socialImage(c.cover, photoAlt(st.countries[c.id + ':en'], st.media[c.id], c.cover, c.name));
  }
  siteImageCache = img;
  return img;
}

const SHELL = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* The shell in another language: its texts, direction, UI strings file and font. */
const shells = { en: SHELL };
function shellFor(code) {
  if (shells[code]) return shells[code];
  const L = CFG.languages.find((l) => l.code === code);
  const u = TG_I18N[code].ui;
  const swaps = [
    ['<html lang="en" dir="ltr"', `<html lang="${code}" dir="${L.dir}"`],
    ['<a href="/" class="brand" aria-label="GoSpotGuide home">', `<a href="/${code}/" class="brand" aria-label="${u.homeLink}">`],
    ['aria-label="Main"', `aria-label="${u.mainNav}"`],
    ['aria-label="Search" title="Search (/)"', `aria-label="${u.search}" title="${u.searchTitle}"`],
    ['aria-label="Saved spots and plans" title="Saved spots and plans"', `aria-label="${u.savedAll}" title="${u.savedAll}"`],
    ['aria-label="Toggle theme" title="Toggle theme"', `aria-label="${u.theme}" title="${u.theme}"`],
    ['aria-label="Menu"', `aria-label="${u.menu}"`],
    ['<h3>Saved</h3>', `<h3>${u.saved}</h3>`],
    ['data-saved-close aria-label="Close"', `data-saved-close aria-label="${u.close}"`],
    ['aria-modal="true" aria-label="Search"', `aria-modal="true" aria-label="${u.search}"`],
    ['data-lb="close" aria-label="Close"', `data-lb="close" aria-label="${u.close}"`],
    ['aria-label="Previous"', `aria-label="${u.previous}"`],
    ['aria-label="Next"', `aria-label="${u.next}"`],
    ['aria-label="Back to top"', `aria-label="${u.top}"`]
  ];
  let out = SHELL;
  swaps.forEach(([a, b]) => { if (out.split(a).length !== 2) throw new Error(`index.html: expected once: ${a}`); out = out.replace(a, () => b); });
  out = out.replace(/( *)<script defer src="\/i18n\/en\.js(\?v=\d+)"><\/script>\n/, (m, sp, v) => `${m}${sp}<script defer src="/i18n/${code}.js${v}"></script>\n`);
  if (code === 'ar') out = out.replace('&display=swap"', '&family=Tajawal:wght@400;500;700;800&display=swap"');
  return (shells[code] = out);
}
// <link rel="alternate" hreflang> set for a page that exists in several languages: [[code, path], ...].
function alternates(pairs) {
  return pairs.length < 2 ? undefined : pairs.map(([lang, p]) => ({ lang, href: abs(p) })).concat([{ lang: 'x-default', href: abs(pairs[0][1]) }]);
}
// Home, About and the legal pages exist in every language.
const everyLang = (p) => alternates([['en', p], ...EXTRA_LANGS.map((l) => [l.code, `/${l.code}${p}`])]);

/* Assemble a full page from the shell template: swap <title>, inject SEO
 * head tags where <!--SEO_HEAD--> is, and drop the rendered body between the
 * <!--APP_CONTENT--> markers. */
function pageShell({ title, description, canonical, html, social, jsonLd, hreflang, lang, noindex }) {
  let out = shellFor(lang || 'en').replace(/<title>.*?<\/title>/, `<title>${title.replace(/</g, '&lt;')}</title>`);
  out = out.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escAttr(description || '')}">`);
  out = out.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}">`);

  const img = social || siteImage();
  const imgUrl = img ? abs('/' + img.src) : null;
  const size = img ? imageSize(img.src) : null;
  const headExtras = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escAttr(title)}">`,
    `<meta property="og:description" content="${escAttr(description || '')}">`,
    `<meta property="og:url" content="${canonical}">`,
    ...(img ? [`<meta property="og:image" content="${imgUrl}">`] : []),
    ...(size ? [`<meta property="og:image:width" content="${size[0]}">`, `<meta property="og:image:height" content="${size[1]}">`] : []),
    ...(img && img.alt ? [`<meta property="og:image:alt" content="${escAttr(img.alt)}">`] : []),
    `<meta property="og:site_name" content="GoSpotGuide">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escAttr(title)}">`,
    `<meta name="twitter:description" content="${escAttr(description || '')}">`,
    ...(img ? [`<meta name="twitter:image" content="${imgUrl}">`] : [])
  ];
  (hreflang || []).forEach((h) => headExtras.push(`<link rel="alternate" hreflang="${h.lang}" href="${h.href}">`));
  if (noindex) headExtras.push('<meta name="robots" content="noindex, follow">');
  if (jsonLd) headExtras.push(`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);

  out = out.replace('<!--SEO_HEAD-->', headExtras.join('\n  '));
  out = out.replace(/<!--APP_CONTENT-->[\s\S]*?<!--\/APP_CONTENT-->/, html);
  if (!/class="hero[\s"]/.test(html)) out = out.replace('<header class="nav" id="nav">', '<header class="nav nav--solid" id="nav">');
  return out;
}

function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }))
  };
}

/* ---------------- Build ---------------- */
const urls = []; // { loc, lastmod }
const LASTMOD = require('./lastmod.js');
const lastmod = LASTMOD.open();
// The date moves only when the page's own content does (see tools/lastmod.js).
function registerUrl(loc, content) { urls.push({ loc, lastmod: lastmod.date(loc, content) }); }

const ORG_ID = abs('/#organization');
const homeFiles = {}; // language -> data/home/<lang>.js, the home page's own small data file

function buildHome(lang, live) {
  const home = {};
  live.forEach(({ id, store }) => {
    const c = CFG.countries.find((x) => x.id === id);
    const own = lang !== 'en' && langsOf(id).some((l) => l.code === lang);
    home[id] = TG_RENDER.homeData(c, own ? countryIn(id, lang, store) : store.countries[id + ':en'], store);
  });
  homeFiles[lang] = `TG.registerHome(${JSON.stringify(lang)},${JSON.stringify(home)});\n`;
  const ctx = TG_RENDER.makeCtx(CFG, { countries: {}, media: {}, planner: {}, home: { [lang]: home } }, TG_I18N, lang);
  const rel = ctx.url.home();
  const { title, description, html } = TG_RENDER.renderHome(ctx);
  const canonical = abs(rel);
  writeFile(rel.slice(1) + 'index.html', pageShell({
    title, description, canonical, html, lang, hreflang: everyLang('/'),
    social: siteImage(),
    // The site's publisher, with only facts the site itself shows: name, home page, logo.
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'GoSpotGuide', url: canonical, ...(lang === 'en' ? {} : { inLanguage: lang }), publisher: { '@id': ORG_ID } },
      { '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: 'GoSpotGuide', url: abs('/'), logo: abs('/assets/icon-512.png'), sameAs: (CFG.social || []).map((x) => x.url) }
    ]
  }));
  registerUrl(rel, LASTMOD.content.text(title, description, html));
}

function buildAbout(lang) {
  const ctx = TG_RENDER.makeCtx(CFG, { countries: {}, media: {}, planner: {} }, TG_I18N, lang);
  const rel = ctx.url.about();
  const { title, description, html } = TG_RENDER.renderAbout(ctx);
  const canonical = abs(rel);
  writeFile(rel.slice(1) + 'index.html', pageShell({ title, description, canonical, html, lang, hreflang: everyLang('/about/') }));
  registerUrl(rel, LASTMOD.content.text(title, description, html));
}

const LEGAL_PAGES = { privacy: 'privacy', terms: 'terms', 'affiliate-disclosure': 'affiliate', contact: 'contact' };
function buildLegalPages(lang) {
  const ctx = TG_RENDER.makeCtx(CFG, { countries: {}, media: {}, planner: {} }, TG_I18N, lang);
  Object.entries(LEGAL_PAGES).forEach(([slug, key]) => {
    const { title, description, html } = TG_RENDER.renderLegal(ctx, key);
    const rel = ctx.url.legal(slug);
    const canonical = abs(rel);
    writeFile(rel.slice(1) + 'index.html', pageShell({ title, description, canonical, html, lang, hreflang: everyLang(`/${slug}/`) }));
    registerUrl(rel, LASTMOD.content.text(title, description, html));
  });
}

const ISO_COUNTRY = { 'saudi-arabia': 'SA', turkey: 'TR', uae: 'AE', egypt: 'EG' };
// Countries whose regions are administrative units (Saudi provinces, Emirates). Türkiye's
// seven regions are geographical, not administrative, so they stay a plain Place.
const ADMIN_AREAS = new Set(['saudi-arabia', 'uae']);

// Translated data of a country (tools/translate.js), or null.
const translated = new Map();
function countryIn(cid, lang, store) {
  const key = cid + ':' + lang;
  if (!translated.has(key)) { const x = translate(cid, lang, store.countries[cid + ':en']); translated.set(key, x && x.data); }
  return translated.get(key);
}
const langsOf = (cid) => EXTRA_LANGS.filter((l) => (l.countries || []).includes(cid));

function buildCountry(cid, store, lang) {
  const en = lang === 'en';
  const data = en ? store.countries[cid + ':en'] : countryIn(cid, lang, store);
  const ctx = TG_RENDER.makeCtx(CFG, store, TG_I18N, lang);
  const url = ctx.url, HOME = { name: en ? 'Home' : ctx.t('nav.home'), url: abs(url.home()) };
  const write = (rel, page) => writeFile(rel.slice(1) + 'index.html', pageShell({ lang, ...page }));
  // The same page in each language it is ready in. A spot counts once all its text is translated.
  const alt = (rel, spotId) => alternates([['en', rel], ...langsOf(cid).filter((l) => !spotId || !isPartial(cid, l.code, store, spotId)).map((l) => [l.code, `/${l.code}${rel}`])]);
  const { title, description, html } = TG_RENDER.renderCountry(ctx, cid, data);
  const canonical = abs(url.country(cid));
  const heroImg = data.heroImage || ctx.cover(cid, data.spots[0].id);
  const media = store.media[cid];
  // Country image: the existing cover (also the last fallback for provinces and spots).
  const countryImg = socialImage(heroImg, photoAlt(data, media, heroImg, data.name)) || siteImage();
  // Province image: the hero its page shows (the first spot's photo), else the country image.
  const provinceImg = (r) => {
    const first = data.spots.find((s) => s.region === r.id);
    const src = first && ctx.cover(cid, first.id);
    return socialImage(src, photoAlt(data, media, src, r.name)) || countryImg;
  };
  const imgUrl = (img) => (img ? abs('/' + img.src) : undefined);
  write(url.country(cid), {
    title, description, canonical, html, social: countryImg, hreflang: alt(`/${cid}/`),
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'TouristDestination', name: data.name, description: data.tagline, url: canonical, image: imgUrl(countryImg) },
      breadcrumbLd([HOME, { name: data.name, url: canonical }])
    ]
  });
  registerUrl(url.country(cid), LASTMOD.content.country(data));

  // Tour Plan page (static hero + a crawlable cluster/spot list; the
  // interactive wizard itself still hydrates client-side from js/planner.js).
  if (en && store.planner[cid]) {
    const { title: pt, description: pd, html: ph } = TG_RENDER.renderPlanPage(ctx, cid, data, true);
    const planCanonical = abs(`/${cid}/plan/`);
    writeFile(`${cid}/plan/index.html`, pageShell({
      title: pt, description: pd, canonical: planCanonical, html: ph, social: countryImg,
      jsonLd: breadcrumbLd([{ name: 'Home', url: abs('/') }, { name: data.name, url: canonical }, { name: 'Trip Planner', url: planCanonical }])
    }));
    registerUrl(`/${cid}/plan/`, store.planner[cid]);
  }

  // Umrah Planner: the guide is static and crawlable; the planner hydrates in the browser.
  const U = store.umrah[cid];
  if (U && U.core && (CFG.countries.find((c) => c.id === cid) || {}).umrah) {
    const TG_UMRAH = require(path.join(ROOT, 'js/umrah.js'));
    const langs = U.core.langs.filter((l) => U.langs[l.code]);
    const ualt = langs.map((l) => ({ lang: l.code, href: abs(TG_UMRAH.pageUrl(cid, l.code)) })).concat([{ lang: 'x-default', href: abs(TG_UMRAH.pageUrl(cid, 'en')) }]);
    const umrahImg = socialImage(ctx.cover(cid, 'masjid-al-haram'), 'Masjid al-Haram, Makkah') || countryImg;
    // Its languages are its own (five of them); a page in one of the site's
    // languages gets that language's menu, footer and spot names.
    langs.filter((l) => (en ? !langsOf(cid).some((x) => x.code === l.code) : l.code === lang)).forEach((l) => {
      const L = U.langs[l.code];
      const { title: ut, description: ud, html: uh } = TG_UMRAH.renderPage(ctx, cid, data, U.core, L);
      const rel = TG_UMRAH.pageUrl(cid, l.code);
      let page = pageShell({
        lang, title: ut, description: ud, canonical: abs(rel), html: uh, social: umrahImg, hreflang: ualt,
        jsonLd: breadcrumbLd([HOME, { name: data.name, url: canonical }, { name: L.meta.crumb, url: abs(rel) }])
      });
      // The page's own language (its menu and footer may be English).
      page = page.replace(/<html lang="[^"]*"/, `<html lang="${l.code}"`);
      writeFile(rel.slice(1) + 'index.html', page);
      registerUrl(rel, [U.core, L]);
    });
  }

  // Every province/region page.
  data.regions.forEach((r) => {
    const { title: rt, description: rd, html: rh } = TG_RENDER.renderProvince(ctx, cid, data, r);
    const rCanonical = abs(url.province(cid, r.id));
    write(url.province(cid, r.id), {
      title: rt, description: rd, canonical: rCanonical, html: rh, social: provinceImg(r), hreflang: alt(`/${cid}/${r.id}/`),
      jsonLd: [
        { '@context': 'https://schema.org', '@type': ADMIN_AREAS.has(cid) ? 'AdministrativeArea' : 'Place', name: r.name, description: r.description, url: rCanonical, containedInPlace: { '@type': 'Country', name: data.name, url: canonical } },
        breadcrumbLd([HOME, { name: data.name, url: canonical }, { name: r.name, url: rCanonical }])
      ]
    });
    registerUrl(url.province(cid, r.id), LASTMOD.content.region(r, data, media));
  });

  // Every individual spot.
  data.spots.forEach((s) => {
    const r = data.regions.find((x) => x.id === s.region) || {};
    const { title: st, description: sd, html: sh } = TG_RENDER.renderSpot(ctx, cid, data, s);
    const spotCanonical = abs(url.spot(cid, s.id));
    // Spot image: its own first photo, else its province image, else the country image.
    const own = socialImage((ctx.media(cid, s.id)[0] || {}).src, [s.name, r.name, data.name].filter(Boolean).join(', '));
    const social = own || (r.id ? provinceImg(r) : countryImg);
    // JSON-LD image: only the spot's own photo. The fallback above suits a share
    // preview but would claim another place's photo shows this one, so leave it out.
    const spotImg = imgUrl(own);
    // A page that is still partly in English is for visitors only: search engines get the English one.
    write(url.spot(cid, s.id), {
      title: st, description: sd, canonical: spotCanonical, html: sh, social, noindex: !!s.partial, hreflang: s.partial ? undefined : alt(`/${cid}/${s.id}/`, s.id),
      jsonLd: [
        {
          '@context': 'https://schema.org', '@type': 'TouristAttraction',
          name: s.name, description: sd, image: spotImg, url: spotCanonical,
          address: { '@type': 'PostalAddress', addressLocality: s.city, addressRegion: r.name, addressCountry: ISO_COUNTRY[cid] || undefined },
          geo: { '@type': 'GeoCoordinates', latitude: s.coords[0], longitude: s.coords[1] }
        },
        breadcrumbLd([HOME, { name: data.name, url: canonical }, { name: r.name || data.name, url: r.id ? abs(url.province(cid, r.id)) : canonical }, { name: s.name, url: spotCanonical }])
      ]
    });
    if (s.partial) partialPages++; else registerUrl(url.spot(cid, s.id), LASTMOD.content.spot(s, media));
  });

  const part = data.spots.filter((s) => s.partial).length;
  console.log(`  ${cid} (${lang}): 1 country page, ${en && store.planner[cid] ? 1 : 0} plan page, ${data.spots.length} spot pages${part ? ` (${part} still partly in English: noindex, not in the sitemap)` : ''}`);
}
let partialPages = 0;
const partialSpots = new Map();
function isPartial(cid, lang, store, id) {
  const key = cid + ':' + lang;
  if (!partialSpots.has(key)) partialSpots.set(key, new Set(countryIn(cid, lang, store).spots.filter((s) => s.partial).map((s) => s.id)));
  return partialSpots.get(key).has(id);
}

// GitHub Pages serves this file for every address that does not exist. Not in the sitemap.
function buildNotFound() {
  const ctx = TG_RENDER.makeCtx(CFG, { countries: {}, media: {}, planner: {} }, TG_I18N, 'en');
  let page = pageShell({ ...TG_RENDER.renderNotFound(ctx), canonical: abs('/404.html'), noindex: true });
  // Every language's texts: the browser shows the page in the language of the address (/ar/...).
  const texts = EXTRA_LANGS.map((l) => `<script defer src="/i18n/${l.code}.js$2"></script>`).join('\n  ');
  page = page.replace(/(<script defer src="\/i18n\/en\.js(\?v=\d+)"><\/script>)/, `$1\n  ${texts}`);
  writeFile('404.html', page.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, ''));
}

// Spots merged into another page: the old address sends visitors to the new one. Not in the sitemap.
function buildMoved() {
  const moved = require('./moved.json');
  Object.keys(moved).forEach((cid) => ['', ...langsOf(cid).filter((l) => l.code !== 'en').map((l) => '/' + l.code)].forEach((pre) => {
    Object.entries(moved[cid]).forEach(([from, to]) => {
      const rel = `${pre}/${cid}/${to}/`, old = `${pre.slice(1)}${pre ? '/' : ''}${cid}/${from}/index.html`;
      if (!fs.existsSync(path.join(DIST, rel, 'index.html'))) throw new Error(`moved.json: ${rel} does not exist`);
      if (fs.existsSync(path.join(DIST, old))) throw new Error(`moved.json: ${from} is still a page`);
      writeFile(old, `<!DOCTYPE html>\n<html lang="${pre.slice(1) || 'en'}">\n<head>\n<meta charset="utf-8">\n<title>GoSpotGuide</title>\n<link rel="canonical" href="${abs(rel)}">\n<meta http-equiv="refresh" content="0; url=${rel}">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>\n<body><p><a href="${rel}">${abs(rel)}</a></p></body>\n</html>\n`);
    });
  }));
}

function buildSitemap() {
  const body = urls.map((u) => `  <url>\n    <loc>${abs(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  writeFile('sitemap.xml', xml);
}

function buildRobots() {
  writeFile('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}

/* ---------------- Photos the site actually uses ----------------
 * assets/photos also holds the original JPGs that tools/optimize-images.js
 * converted to WebP. Nothing links to them, so they are kept in the repo but
 * not deployed. A photo is kept in dist/ when its path appears in any source
 * file (data/, js/, css/, i18n/, index.html), and so is its "-sm" version,
 * because img() in render.js/app.js derives name-sm.<ext> from name.<ext> for
 * cards, search, map popups and the planner. Only unreferenced .jpg/.jpeg
 * files are left out; every other file is copied as before. */
function referencedPhotos() {
  const texts = [];
  const walk = (p) => {
    if (!fs.existsSync(p)) return;
    if (fs.statSync(p).isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f)));
    else if (/\.(js|json|css|html|webmanifest)$/i.test(p)) texts.push(fs.readFileSync(p, 'utf8'));
  };
  ['index.html', 'data', 'js', 'css', 'i18n'].forEach((d) => walk(path.join(ROOT, d)));
  const refs = new Set();
  texts.join('\n').replace(/assets\/photos\/[^"'`\s)<>]+?\.(?:jpe?g|webp|png|gif|avif)/gi, (m) => {
    refs.add(m);
    if (!/-sm\.[a-z]+$/i.test(m)) refs.add(m.replace(/\.([a-z]+)$/i, '-sm.$1'));
    return m;
  });
  return refs;
}

function copyStaticDirs() {
  const refs = referencedPhotos();
  let skipped = 0, skippedBytes = 0;
  const keep = (src) => {
    const rel = path.relative(ROOT, src).split(path.sep).join('/');
    if (!rel.startsWith('assets/photos/') || !/\.jpe?g$/i.test(rel) || refs.has(rel)) return true;
    skipped++; skippedBytes += fs.statSync(src).size;
    return false;
  };
  ['css', 'js', 'assets', 'data', 'i18n', 'CNAME'].forEach((name) => {
    const src = path.join(ROOT, name);
    if (!fs.existsSync(src)) return;
    // i18n/text holds the translation sources; the site gets data/<country>/<lang>.js made from them.
    const text = path.join(ROOT, 'i18n/text');
    fs.cpSync(src, path.join(DIST, name), { recursive: true, filter: name === 'assets' ? keep : (p) => p !== text });
  });
  console.log(`  photos: left out ${skipped} unreferenced JPG originals (${(skippedBytes / 1e6).toFixed(1)} MB); they stay in assets/photos/`);
  // Safety net: every referenced local photo that exists in the repo must exist in dist/.
  const missing = [...refs].filter((r) => fs.existsSync(path.join(ROOT, r)) && !fs.existsSync(path.join(DIST, r)));
  if (missing.length) console.warn(`  WARNING: ${missing.length} referenced photos are missing from dist/: ${missing.slice(0, 10).join(', ')}`);
}

/* ---------------- Lighter country data for the live site ----------------
 * The country file holds the long text of every spot, but only the spot page
 * uses it. On the live site we keep that text in one small file per spot
 * (data/<country>/<lang>/spots/<id>.json) and leave it out of the country file,
 * which every country, province and spot page has to download first.
 * The source files in data/ stay complete; only dist/ changes. */
const SPOT_DETAIL_FIELDS = ['overview', 'history', 'gettingThere', 'tips', 'religious', 'dress'];
function writeLiteCountryData(cid, store) {
  ['en', ...langsOf(cid).map((l) => l.code)].forEach((lang) => {
    const data = JSON.parse(JSON.stringify(lang === 'en' ? store.countries[cid + ':en'] : countryIn(cid, lang, store)));
    const spotDir = path.join(DIST, 'data', cid, lang, 'spots');
    mkdirp(spotDir);
    (data.spots || []).forEach((s) => {
      const detail = {};
      SPOT_DETAIL_FIELDS.forEach((k) => { if (k in s) { detail[k] = s[k]; delete s[k]; } });
      if (!Object.keys(detail).length) return;
      s._lite = 1;
      fs.writeFileSync(path.join(spotDir, s.id + '.json'), JSON.stringify(detail));
    });
    fs.writeFileSync(path.join(DIST, 'data', cid, lang + '.js'),
      `TG.registerCountry(${JSON.stringify(cid)},${JSON.stringify(lang)},${JSON.stringify(data)});\n`);
  });
}

function main() {
  fs.rmSync(DIST, { recursive: true, force: true });
  mkdirp(DIST);

  ['en', ...EXTRA_LANGS.map((l) => l.code)].forEach((lang) => { buildAbout(lang); buildLegalPages(lang); });

  const live = CFG.countries.filter((c) => c.status === 'live').map((c) => ({ id: c.id, store: loadCountryData(c.id) }));
  ['en', ...EXTRA_LANGS.map((l) => l.code)].forEach((lang) => buildHome(lang, live));
  live.forEach(({ id, store }) => {
    buildCountry(id, store, 'en');
    langsOf(id).forEach((l) => buildCountry(id, store, l.code));
  });

  buildNotFound();
  buildMoved();
  buildSitemap();
  buildRobots();
  copyStaticDirs();
  live.forEach(({ id, store }) => writeLiteCountryData(id, store));
  Object.entries(homeFiles).forEach(([lang, js]) => writeFile(`data/home/${lang}.js`, js));

  console.log(`  sitemap: ${lastmod.save()} pages changed since the last recorded build`);
  console.log(`\nBuilt ${urls.length + partialPages} pages into dist/`);
}

main();
