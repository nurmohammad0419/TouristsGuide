/* GoSpotGuide — shared, DOM-free page templates.
 * Used by js/app.js in the browser (client-side render + hydration) AND by
 * tools/build.js in Node (static pre-rendering for SEO). Keeping this in one
 * file means the pre-rendered HTML Googlebot sees and the HTML the client
 * renders after hydration are always byte-for-byte the same markup.
 *
 * Exposed as window.TG_RENDER in a browser, module.exports in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TG_RENDER = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Large provinces (100+ spots) were producing HTML pages big enough that some
  // mobile carriers' data-compression proxies silently truncated the response,
  // leaving everything below the first district card blank. Rendering only the
  // first page of spots server-side (the rest is appended client-side from
  // already-loaded data, no extra fetch) keeps every page well under that size.
  const PROVINCE_SPOT_PAGE = 24;
  // The country page starts with this many cards and adds COUNTRY_SPOT_MORE per
  // press of the button. Every other spot is still a plain link in the list below
  // the cards, so visitors and search engines reach them all from this page.
  const COUNTRY_SPOT_PAGE = 24, COUNTRY_SPOT_MORE = 48;
  const byFeatured = (spots) => spots.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function makeT(TG_I18N, lang) {
    return function t(path, vars) {
      const get = (l) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), TG_I18N[l]);
      const v = get(lang);
      const str = v !== undefined ? v : (get('en') !== undefined ? get('en') : path);
      return vars && typeof str === 'string' ? str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : str;
    };
  }
  // Arabic pages use the same 0-9 digits as the texts.
  function fmt(n, d, lang) { return Number(n).toLocaleString(lang === 'en' || lang === 'ar' ? 'en-US' : lang, { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); }

  const rlab = (d, plural) => (plural ? (d && d.regionLabelPlural) || 'Provinces' : (d && d.regionLabel) || 'Province');
  const rlabLower = (d, plural) => rlab(d, plural).toLowerCase();
  // Name of the units inside a region (Saudi governorates, Turkish provinces).
  const ulab = (d, plural) => (plural ? (d && d.subdivisionLabelPlural) || 'Governorates' : (d && d.subdivisionLabel) || 'Governorate');
  // admin.disputed entries, optionally for one region: Map of name -> note.
  const disputedMap = (d, rid) => new Map(((d && d.admin && d.admin.disputed) || [])
    .filter((x) => !rid || x.region === rid).map((x) => [x.name, x.note]));

  // Shorten card text at a word boundary and show that it was shortened.
  function clip(str, n) {
    if (!str || str.length <= n) return str;
    const cut = str.slice(0, n + 1).replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '');
    return (cut || str.slice(0, n)) + '…';
  }

  // Meta descriptions (search snippets), at most META_MAX characters. Built only
  // from existing text: whole sentences are kept or dropped, never reworded.
  const META_MAX = 160;
  const ABBR = /\b(c|ca|St|Dr|Mt|Mr|Mrs|No|approx|e\.g|i\.e|vs|Jr)\.$/;
  function sentences(text) {
    return String(text || '').trim().split(/(?<=[.!?؟])\s+(?=[A-Z0-9"“‘(ÇŞÖÜİĞ\u0621-\u064A])/).reduce((acc, p) => {
      if (acc.length && ABBR.test(acc[acc.length - 1])) acc[acc.length - 1] += ' ' + p; else if (p) acc.push(p);
      return acc;
    }, []);
  }
  // Fit text into META_MAX: whole sentences first; a single long sentence is cut at its last clause break.
  function fitMeta(text) {
    const s = String(text || '').trim();
    if (s.length <= META_MAX) return s;
    let out = '';
    for (const sen of sentences(s)) { const next = out ? `${out} ${sen}` : sen; if (next.length > META_MAX) break; out = next; }
    if (out) return out;
    const head = s.slice(0, META_MAX - 1);
    let i = Math.max(...[', ', '; ', ': ', '، ', '؛ '].map((x) => head.lastIndexOf(x)));
    // In a list ending "…, X and Y", cut before " and Y" rather than dropping X too (not after an Oxford ", and").
    const j = head.lastIndexOf(' and ');
    if (j > i && !head.startsWith('and ', i + 2)) i = j;
    return i >= META_MAX * 0.6 ? head.slice(0, i) + '…' : clip(s, META_MAX - 1);
  }
  // Spot: the tagline, then whole sentences of the first overview paragraph, then the location, while they fit.
  function spotMeta(data, s, r, sep) {
    if (s.seoDescription) return s.seoDescription;
    // A first overview paragraph that already fits (70–160 characters) stays as it was.
    // (A page whose long text is not translated yet uses only its translated tagline and place.)
    const ov0 = s.partial ? '' : String((s.overview && s.overview[0]) || '').trim();
    if (ov0.length >= 70 && ov0.length <= META_MAX) return ov0;
    let d = String(s.tagline || '').trim();
    for (const sen of sentences(ov0)) { if (`${d} ${sen}`.length > META_MAX) break; d = d ? `${d} ${sen}` : sen; }
    const place = [...new Set([s.city, r && r.name, data.name].filter(Boolean).map((x) => String(x).trim()))].join(sep || ', ') + '.';
    if (d && `${d} ${place}`.length <= META_MAX) d = `${d} ${place}`;
    return fitMeta(d || (s.overview && s.overview[0]));
  }
  /* SEO title for a spot page. Search results show about 60 characters, so the
     parts are dropped in order until the title fits: the country first, then a
     trailing list of component sites, e.g. "Heritage Villages of X (A, B & C)".
     The list goes only when the name before it is a collective ("Villages of",
     "Forts of") and no other spot starts with the same words; a bracket that
     holds an alternative name is always kept. Last to go is the site name, which
     search results show above the title anyway. The name is never cut. */
  const TITLE_MAX = 60;
  // Reviewed exceptions: the bracket holds the attraction's own site names, so it stays.
  const KEEP_FULL_TITLE = new Set(['al-wajh-pre-islamic-coastal-ruins', 'ancient-dams-of-khaybar']);
  const COLLECTIVE = /\b(Villages|Forts|Palaces|Museums|Stations|Houses|Wells|Springs|Mosques|Dams|Mounds|Sites|Zones|Landmarks|Ruins|Inscriptions)\b/;
  function spotTitle(data, s) {
    if (s.seoTitle) return s.seoTitle; // written by hand for pages people already search for
    const brand = (n) => `${n} — GoSpotGuide`;
    const withCountry = (n) => `${n} — ${data.name} — GoSpotGuide`;
    if (withCountry(s.name).length <= TITLE_MAX) return withCountry(s.name);
    if (brand(s.name).length <= TITLE_MAX) return brand(s.name);
    const fit = (n) => (withCountry(n).length <= TITLE_MAX ? withCountry(n) : brand(n).length <= TITLE_MAX ? brand(n) : n);
    const m = String(s.name).match(/^(.*\S)\s*\(([^()]*)\)$/);
    if (m && !KEEP_FULL_TITLE.has(s.id) && /,| & /.test(m[2]) && COLLECTIVE.test(m[1]) && !data.spots.some((o) => o !== s && String(o.name).startsWith(m[1]))) {
      return fit(m[1]);
    }
    return s.name;
  }

  function img(src, alt, cls, attrs, width) {
    cls = cls || ''; attrs = attrs || '';
    if (!src) return `<div class="ph ${cls}" aria-hidden="true"></div>`;
    // Local photos have a small version: name.<ext> -> name-sm.<ext> (used for cards, popups, search).
    const m = width && width <= 960 && /^assets\/photos\/.+\.(jpe?g|webp)$/i.exec(src);
    const small = m && !/-sm\.(jpe?g|webp)$/i.test(src) ? src.replace(/\.(jpe?g|webp)$/i, (e) => `-sm${e}`) : src;
    return `<img class="${cls}" src="/${esc(small)}" ${small !== src ? `data-full="/${esc(src)}"` : ''} alt="${esc(alt)}" ${/\bloading=/.test(attrs || '') ? '' : 'loading="lazy" '}decoding="async" referrerpolicy="no-referrer" onerror="TG_imgErr(this)" ${attrs}>`;
  }
  const mapsUrl = (c) => `https://www.google.com/maps/search/?api=1&query=${c[0]},${c[1]}`;

  // Affiliate CTA buttons (tour/ticket booking + hotel search) shown on every
  // spot page. Each one is fully configurable from js/config.js (label, URL
  // template, enabled flag) so swapping affiliate programs never needs a
  // code change here.
  // On translated pages nativeName holds the English name (see tools/translate.js),
  // because the booking sites search in English.
  function affiliateCta(ctx, s, r, data) {
    const aff = ctx.CFG && ctx.CFG.affiliates;
    if (!aff) return '';
    const query = encodeURIComponent((ctx.lang === 'en' ? [s.name, s.city, r.name, data.name] : [s.nativeName, s.cityEn, r.nativeName, data.nativeName]).filter(Boolean).join(', '));
    return ['tours', 'hotels'].map((key) => {
      const a = aff[key];
      if (!a || !a.enabled) return '';
      const raw = a.urlTemplate.replace('{query}', query);
      const href = typeof ctx.CFG.affLink === 'function' ? ctx.CFG.affLink(key, raw) : raw;
      return `<a class="btn btn--ghost btn--block" href="${esc(href)}" target="_blank" rel="noopener noreferrer sponsored">${esc((a.labels || {})[ctx.lang] || a.label)}</a>`;
    }).join('');
  }
  function haversine(a, b) {
    const R = 6371, r = Math.PI / 180;
    const h = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function nearbySpots(data, s, n) {
    if (!s.coords) return [];
    return data.spots
      .filter((x) => x.id !== s.id && x.coords)
      .map((x) => ({ s: x, d: haversine(s.coords, x.coords) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, n || 5);
  }
  // Builds the list of a province's districts/governorates for display,
  // marking which ones have at least one tourist spot. The spot data's
  // free-text `city` field (e.g. "Near Taif", "Göreme, Nevşehir") doesn't
  // always match a governorate name exactly, so matching is tolerant:
  // case-insensitive, ignores Arabic/Turkish definite-article prefix
  // variants (Al-/Ad-/Az-/As-), and treats "X, Y" city values as X.
  function normDistrict(s) {
    return String(s || '').toLowerCase().trim()
      .replace(/\b(al|ad|adh|az|as|ar)[-\s]/g, '')
      .replace(/[ً-ٟ'’]/g, '');
  }
  // Anchor of a district card on its province page (always from the English name).
  const districtAnchor = (en) => 'd-' + String(en).replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Translated data keeps the English names in r.en and s.cityEn: matching always
  // uses English, and only the name that is shown (and its note) is translated.
  // A place that matches no name goes into one last group, so none is left out.
  function provinceDistricts(data, r, otherName) {
    const E = r.en || r;
    const label = {};
    [r.capital, ...r.governorates, ...(r.areas || [])].forEach((n, i) => { label[[E.capital, ...E.governorates, ...(E.areas || [])][i]] = n; });
    const names = [];
    const seen = new Set();
    const areas = new Set((E.areas || []).map(normDistrict));
    [E.capital, ...E.governorates, ...(E.areas || [])].forEach((n) => {
      const key = normDistrict(n);
      if (seen.has(key)) return;
      seen.add(key);
      names.push(n);
    });
    const spots = data.spots.filter((s) => s.region === r.id);
    const cities = spots.map((s) => ({ s, norms: String(s.cityEn || s.city || '').split(/[,/&]/).map((p) => normDistrict(p).trim()).filter(Boolean) }));
    // An exact name wins ("Bur Dubai" is not "Dubai"); otherwise whole words count.
    const fits = (n, key) => (seen.has(n) ? n === key : ` ${n}`.includes(` ${key}`) || ` ${key}`.includes(` ${n}`));
    const placed = new Set();
    const list = names.map((name) => {
      const key = normDistrict(name);
      const matches = cities.filter((c) => c.norms.some((n) => fits(n, key)));
      matches.forEach((m) => placed.add(m.s));
      const history = r.districtNotes && (r.districtNotes[name] || r.districtNotes[key]);
      return { name: label[name], anchor: districtAnchor(name), isCapital: name === E.capital, isArea: areas.has(key), count: matches.length, spots: matches.map((m) => m.s), history };
    }).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    const rest = spots.filter((s) => !placed.has(s));
    if (rest.length) list.push({ name: otherName || 'Other places', isOther: true, count: rest.length, spots: rest });
    return list;
  }
  const ticketLabel = (r, t) => r === true ? t('common.required') : r === 'partial' ? t('common.partly') : t('common.notRequired');
  const ticketClass = (r) => r === true ? 'warn' : r === 'partial' ? 'info' : 'ok';
  const icon = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9a3 3 0 0 0 0 6v3h18v-3a3 3 0 0 1 0-6V6H3z"/><path d="M13 6v12" stroke-dasharray="2 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    hour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h12M6 22h12M7 2c0 6 10 6 10 10S7 16 7 22M17 2c0 6-10 6-10 10s10 4 10 10"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.5 13.5 3 11l1.5-1.5 7.5 1 4-4.5c1-1 3-1.5 3.5-1s0 2.5-1 3.5l-4.5 4 1 7.5L17.5 21 15 13.5"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>'
  };

  // Clean, SEO-friendly paths. Country ids ('saudi-arabia', 'turkey') are
  // used as-is for the URL segment — they are already lowercase and hyphenated.
  // Other languages have their own pages under /<code>/ (Arabic: /ar/saudi-arabia/...).
  // A country without pages in that language is linked in English.
  function makeUrl(CFG, lang) {
    const L = ((CFG && CFG.languages) || []).find((l) => l.code === lang) || {};
    const pre = !lang || lang === CFG.defaultLang ? '' : `/${lang}`;
    const has = (cid) => (pre && (L.countries || []).includes(cid) ? pre : '');
    return {
      home: () => pre + '/',
      about: () => pre + '/about/',
      legal: (slug) => `${pre}/${slug}/`,
      country: (cid) => `${has(cid)}/${cid}/`,
      province: (cid, rid) => `${has(cid)}/${cid}/${rid}/`,
      spot: (cid, sid) => `${has(cid)}/${cid}/${sid}/`,
      plan: (cid) => `/${cid}/plan/`,
      umrah: (cid) => `/${cid}/umrah/${pre ? lang + '/' : ''}`
    };
  }
  // The language of a path: /ar/... and the Umrah Planner in that language.
  function pathLang(CFG, path) {
    const p = String(path || '').split(/[?#]/)[0].split('/').filter(Boolean);
    const known = (c) => c && c !== CFG.defaultLang && CFG.languages.some((l) => l.code === c);
    return known(p[0]) ? p[0] : p[1] === 'umrah' && known(p[2]) ? p[2] : CFG.defaultLang;
  }
  // The same page in another language, or the closest page that exists there.
  function langUrl(CFG, path, lang) {
    const p = String(path || '').split('/').filter(Boolean);
    if (p[0] === pathLang(CFG, path)) p.shift();
    const u = makeUrl(CFG, lang), L = CFG.languages.find((l) => l.code === lang) || {};
    if (!p.length) return u.home();
    if (!CFG.countries.some((c) => c.id === p[0])) return `${lang === CFG.defaultLang ? '' : '/' + lang}/${p[0]}/`;
    if (p[1] === 'umrah') return u.umrah(p[0]);
    if (lang !== CFG.defaultLang && !(L.countries || []).includes(p[0])) return u.home();
    if (p[1] === 'plan') return lang === CFG.defaultLang ? u.plan(p[0]) : u.country(p[0]);
    return p[1] ? u.spot(p[0], p[1]) : u.country(p[0]);
  }
  // Country name and tagline from js/config.js in the page's language.
  const cName = (c, lang) => ((c || {})[lang] || {}).name || (c || {}).name;
  const cTag = (c, lang) => ((c || {})[lang] || {}).tagline || (c || {}).tagline;

  function media(store, cid, sid) { return ((store.media[cid] || {}).spots || {})[sid] || []; }
  function cover(store, cid, sid) { return (media(store, cid, sid)[0] || {}).src || ''; }

  /* ctx = { CFG, store, lang, TG_I18N } built once per (language) by the caller. */
  function makeCtx(CFG, store, TG_I18N, lang) {
    const t = makeT(TG_I18N, lang);
    const rtl = ((CFG.languages || []).find((l) => l.code === lang) || {}).dir === 'rtl';
    // Text still in English on a translated page reads left to right.
    const ltr = (s) => (lang === 'en' || !s || (String(s).match(/[A-Za-z]/g) || []).length <= (String(s).match(/[\u0600-\u06FF]/g) || []).length ? '' : ' lang="en" dir="ltr"');
    return {
      CFG, store, lang, t, rtl, ltr, esc, img, url: makeUrl(CFG, lang),
      icon: rtl ? Object.assign({}, icon, { arrow: icon.arrow.replace('M5 12h14M13 6l6 6-6 6', 'M19 12H5M11 6l-6 6 6 6') }) : icon,
      cName: (c) => cName(c, lang), cTag: (c) => cTag(c, lang),
      fmt: (n, d) => fmt(n, d, lang),
      mapsUrl, ticketLabel: (r) => ticketLabel(r, t), ticketClass,
      rlab: (d, p) => rlab(d, p), rlabLower: (d, p) => rlabLower(d, p),
      media: (cid, sid) => media(store, cid, sid),
      cover: (cid, sid) => cover(store, cid, sid)
    };
  }

  // Links to GoSpotGuide's Facebook, YouTube and TikTok pages (js/config.js: social)
  const SOCIAL_ICON = {
    facebook: 'M13.6 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.6V13h2.8v8z',
    youtube: 'M21.6 7.6a2.6 2.6 0 0 0-1.8-1.9C18.2 5.3 12 5.3 12 5.3s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.9A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.4 2.6 2.6 0 0 0 1.8 1.9c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.9A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.4zM10 15V9l5.2 3z',
    tiktok: 'M16.5 3h-3.1v12.3a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .7.1V9.7a5.7 5.7 0 1 0 4.9 5.6V9.1a7 7 0 0 0 4 1.3V7.3a4 4 0 0 1-4-4.3z'
  };
  function socialLinks(CFG, t) {
    return (CFG.social || []).map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(t('footer.onSocial', { label: x.label }))}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${SOCIAL_ICON[x.id] || ''}"/></svg><span>${esc(x.label)}</span></a>`).join('');
  }
  const followBlock = (ctx) => ((ctx.CFG.social || []).length ? `<h2 class="reveal">${esc(ctx.t('footer.follow'))}</h2>
          <p class="reveal">${esc(ctx.t('footer.followText'))}</p>
          <div class="social social--page reveal">${socialLinks(ctx.CFG, ctx.t)}</div>` : '');

  function renderAbout(ctx) {
    const { t, esc, icon, url } = ctx;
    const html = `
      <section class="section" style="padding-top:calc(var(--nav-h, 72px) + 48px)">
        <div class="container" style="max-width:760px">
          <span class="eyebrow reveal">${esc(t('about.eyebrow'))}</span>
          <h1 class="reveal">${esc(t('about.title'))}</h1>
          <p class="hero__sub page-sub reveal" style="margin-bottom:2rem">${esc(t('about.subtitle'))}</p>

          <h2 class="reveal">${esc(t('about.missionTitle'))}</h2>
          <p class="reveal">${esc(t('about.mission'))}</p>

          <h2 class="reveal">${esc(t('about.approachTitle'))}</h2>
          <ul class="reveal">${t('about.approach').map((p) => `<li>${esc(p)}</li>`).join('')}</ul>

          <h2 class="reveal">${esc(t('about.scopeTitle'))}</h2>
          <p class="reveal">${esc(t('about.scope'))}</p>

          <h2 class="reveal">${esc(t('about.contactTitle'))}</h2>
          <p class="reveal">${esc(t('about.contact'))}</p>
          <p class="reveal"><a class="btn btn--primary" href="${url.legal('contact')}">${esc(t('about.contactCta'))} ${icon.arrow}</a></p>
          ${followBlock(ctx)}
        </div>
      </section>`;
    return { title: t('about.pageTitle'), description: t('about.subtitle'), html };
  }

  // Privacy Policy / Terms of Service / Affiliate Disclosure / Contact Us —
  // all share the same simple "heading + sections" layout, with content kept
  // in i18n (legal.<key>) like every other page so it stays translatable.
  function renderLegal(ctx, key) {
    const { t, esc } = ctx;
    const L = t(`legal.${key}`);
    const html = `
      <section class="section" style="padding-top:calc(var(--nav-h, 72px) + 48px)">
        <div class="container" style="max-width:760px">
          <span class="eyebrow reveal">${esc(t('legal.eyebrow'))}</span>
          <h1 class="reveal">${esc(L.title)}</h1>
          ${L.updated ? `<p class="muted reveal">${esc(L.updated)}</p>` : ''}
          ${L.intro ? `<p class="hero__sub page-sub reveal" style="margin-bottom:2rem">${esc(L.intro)}</p>` : ''}
          ${(L.sections || []).map(([h, paras]) => `
            <h2 class="reveal">${esc(h)}</h2>
            ${paras.map((p) => `<p class="reveal">${esc(p)}</p>`).join('')}`).join('')}
          ${key === 'contact' ? followBlock(ctx) : ''}
        </div>
      </section>`;
    return { title: `${L.title} — GoSpotGuide`, description: L.intro || L.title, html };
  }

  /* What the home page shows from the countries' data: { country: { n: spots, plan, top: [[id, name, city, photo]] } }.
     tools/build.js makes it from the full data; the browser loads the result (data/home/<lang>.js). */
  function homeData(c, data, store) {
    const card = (s) => s && cover(store, c.id, s.id) && [s.id, s.name, s.city, cover(store, c.id, s.id)];
    const picked = (c.top || []).map((id) => card(data.spots.find((s) => s.id === id)));
    const top = (c.top ? picked : data.spots.filter((s) => s.featured).map(card)).filter(Boolean).slice(0, 4);
    return { n: data.spots.length, plan: !!store.planner[c.id], top };
  }

  function renderHome(ctx) {
    const { CFG, t, esc, img, icon, url, cName, cTag, fmt } = ctx;
    const live = CFG.countries.filter((c) => c.status === 'live');
    const soon = CFG.countries.filter((c) => c.status !== 'live');
    const H = (ctx.store.home || {})[ctx.lang] || {};
    const of = (c) => H[c.id] || { n: 0, plan: false, top: [] };
    const total = live.reduce((a, c) => a + of(c).n, 0);
    // One place from each country in turn, so no country comes first as a block.
    const popular = [];
    for (let i = 0; i < 4; i++) live.forEach((c) => { const s = of(c).top[i]; if (s) popular.push([c, s]); });
    const planners = live.filter((c) => of(c).plan), umrah = live.filter((c) => c.umrah);
    const html = `
      <section class="hero hero--home">
        <div class="hero__bg hstrips">${live.slice(0, 4).map((c) => img(c.coverTall || c.cover, '', 'hstrips__img', 'loading="eager" fetchpriority="high"')).join('')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <h1 class="hero__title reveal">${esc(t('home.title')).replace(t('home.titleEm'), (m) => `<em>${m}</em>`)}</h1>
          <p class="hero__sub reveal">${esc(t('home.subtitle'))}</p>
          <button class="hsearch reveal" data-open-search><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>${t('common.searchPlaceholder')}</span></button>
          <div class="hcountries reveal">${live.map((c) => `<a class="btn btn--glass" href="${url.country(c.id)}">${c.flag} ${esc(cName(c))}</a>`).join('')}</div>
        </div>
      </section>

      <section class="section section--home">
        <div class="container">
          <div class="section__head reveal"><h2>${t('home.countriesTitle')}</h2>${total ? `<p>${esc(t('home.countriesSub', { n: fmt(total), c: live.length }))}</p>` : ''}</div>
          <div class="hcards hcards--${live.length % 3 === 1 ? 'even' : 'three'}">
            ${live.map((c, i) => `
              <a class="country-card country-card--live reveal" style="--d:${(i % 6) * 60}ms" href="${url.country(c.id)}">
                ${img(c.cover, cName(c), 'country-card__img', `srcset="/${esc(c.cover.replace(/\.webp$/, '-sm.webp'))} 640w, /${esc(c.cover)} 1024w" sizes="(max-width: 700px) 92vw, 33vw"`, 1280)}
                <div class="country-card__body">
                  <h3>${c.flag} ${esc(cName(c))}</h3><p>${esc(cTag(c))}</p>
                  <span class="link">${of(c).n ? esc(t('country.nSpots', { n: fmt(of(c).n) })) : t('common.exploreCountry')} ${icon.arrow}</span>
                </div>
              </a>`).join('')}
          </div>
          ${soon.length ? `<div class="hsoon reveal"><b>${t('home.soon')}</b>${soon.map((c) => `<span class="chip">${c.flag} ${esc(cName(c))}</span>`).join('')}</div>` : ''}
        </div>
      </section>

      ${popular.length ? `<section class="section section--home section--alt">
        <div class="container">
          <div class="section__head reveal"><h2>${t('home.popularTitle')}</h2><p>${t('home.popularSub')}</p></div>
          <div class="hrow" tabindex="0" role="region" aria-label="${esc(t('home.popularTitle'))}">
            ${popular.map(([c, [id, name, city, src]]) => `
              <a class="hspot" href="${url.spot(c.id, id)}">
                ${img(src, name, 'hspot__img', '', 960)}
                <span class="hspot__body"><b>${esc(name)}</b><small>${c.flag} ${esc(city)}</small></span>
              </a>`).join('')}
          </div>
        </div>
      </section>` : ''}

      ${planners.length || umrah.length ? `<section class="section section--home">
        <div class="container">
          <div class="section__head reveal"><h2>${t('home.planTitle')}</h2></div>
          <div class="hplan">
            ${planners.length ? `<div class="hplan__box reveal"><h3>🗓️ ${t('home.planTrip')}</h3><p>${t('home.planTripText')}</p><div class="btn-row">${planners.map((c) => `<a class="btn btn--ghost btn--sm" href="${url.plan(c.id)}">${c.flag} ${esc(cName(c))}</a>`).join('')}</div></div>` : ''}
            ${umrah.length ? `<div class="hplan__box reveal"><h3>🕋 ${t('home.planUmrah')}</h3><p>${t('home.planUmrahText')}</p><div class="btn-row">${umrah.map((c) => `<a class="btn btn--ghost btn--sm" href="${url.umrah(c.id)}">${c.flag} ${esc(cName(c))}</a>`).join('')}</div></div>` : ''}
          </div>
        </div>
      </section>` : ''}

      <section class="section section--home section--alt">
        <div class="container">
          <div class="section__head reveal"><h2>${t('home.featureTitle')}</h2></div>
          <div class="hfeatures reveal">${t('home.features').map((f) => `
            <div class="hfeature"><span class="hfeature__icon" aria-hidden="true">${f[0]}</span><div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></div></div>`).join('')}
          </div>
        </div>
      </section>`;
    return { title: t('home.pageTitle'), description: t('home.subtitle'), html };
  }

  function spotCard(ctx, cid, data, s, i, distKm) {
    const { t, esc, img, icon, cover, url, ticketClass } = ctx;
    i = i || 0;
    const r = data.regions.find((x) => x.id === s.region) || {};
    const cats = s.categories.map((c) => data.categories[c]).filter(Boolean);
    const key = `${cid}:${s.id}`;
    return `
      <div class="spot-card reveal" style="--d:${(i % 6) * 50}ms">
        <button class="spot-card__save" data-bookmark="${esc(key)}" aria-pressed="false" aria-label="${esc(t('common.saveSpot'))}"><span class="bm-ic">${icon.bookmark}</span></button>
        <a class="spot-card__link" href="${url.spot(cid, s.id)}" data-id="${s.id}">
          <div class="spot-card__media">
            ${img(cover(cid, s.id), s.name, 'spot-card__img', '', 960)}
            <div class="spot-card__badges">
              ${s.unesco ? `<span class="badge badge--unesco">${t('common.unesco')}</span>` : ''}
              ${s.muslimsOnly ? `<span class="badge badge--muslim">${t('common.muslimsOnly')}</span>` : ''}
              ${s.muslimSite && !s.muslimsOnly ? `<span class="badge badge--site">🕌 ${t('common.muslimSite')}</span>` : ''}
              ${s.status === 'closed' ? `<span class="badge badge--closed">⛔ ${t('common.closed')}</span>` : ''}
              ${s.status === 'check' ? `<span class="badge badge--check">⚠️ ${t('common.checkStatus')}</span>` : ''}
            </div>
            <span class="spot-card__cat">${cats.map((c) => c.icon).join(' ')}</span>
          </div>
          <div class="spot-card__body">
            <span class="spot-card__loc">${icon.pin} ${esc(s.city)} · ${esc(r.name || '')}</span>
            <h3>${esc(s.name)}</h3>
            <p${ctx.ltr(s.tagline)}>${esc(s.tagline)}</p>
            <div class="spot-card__meta">
              <span title="${t('spot.hours')}">${icon.clock} ${esc(clip(s.hours.summary.split(/[;؛]/)[0].split('(')[0].trim(), 34))}</span>
              ${typeof distKm === 'number' ? `<span class="pill pill--info">${icon.pin} ${distKm < 1 ? Math.round(distKm * 1000) + ' ' + t('common.m') : distKm.toFixed(distKm < 10 ? 1 : 0) + ' ' + t('common.km')}</span>` : `<span class="pill pill--${ticketClass(s.tickets.required)}">${icon.ticket} ${esc(clip(s.tickets.price.split('(')[0].split(/[;؛]/)[0].split('·')[0].trim(), 24))}</span>`}
            </div>
          </div>
        </a>
      </div>`;
  }

  function renderCountry(ctx, cid, data) {
    const { t, esc, img, icon, fmt, rlab, rlabLower, cover, url } = ctx;
    const govTotal = data.regions.reduce((a, r) => a + r.governorates.length, 0);
    const countBy = (rid) => data.spots.filter((s) => s.region === rid).length;
    const units = ulab(data, true);
    const disputed = disputedMap(data);
    const inclDisputed = disputed.size ? t('country.inclDisputed', { n: disputed.size }) : '';
    const stats = data.stats.map((s) => (s.label === units ? { ...s, value: govTotal, label: inclDisputed ? `${s.label} (${inclDisputed})` : s.label } : s));
    const heroImg = data.heroImage || cover(cid, data.spots[0].id);
    const featured = data.spots.filter((s) => s.featured);

    const html = `
      <section class="hero hero--country">
        <div class="hero__bg">${img(heroImg, data.name, 'hero__img', 'loading="eager" fetchpriority="high"')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <nav class="crumbs reveal"><a href="${url.home()}">${t('nav.home')}</a><span>/</span><span>${esc(data.name)}</span></nav>
          <span class="eyebrow reveal">${data.flag} ${esc(data.officialName)} · <bdi lang="${esc(data.nativeLang || '')}">${esc(data.nativeName)}</bdi></span>
          <h1 class="hero__title reveal">${esc(data.name)}</h1>
          <p class="hero__sub reveal">${esc(data.tagline)}</p>
          <div class="hero__cta reveal">
            <button class="btn btn--primary" data-jump="spots">${t('country.nSpots', { n: data.spots.length })} ${icon.arrow}</button>
            <button class="btn btn--glass" data-jump="map">${t('nav.map')}</button>
            ${ctx.store.planner[cid] ? `<a class="btn btn--glass" href="${url.plan(cid)}">🗓️ ${t('nav.plan')}</a>` : ''}
          </div>
        </div>
        <div class="stats container">
          ${stats.map((s, i) => `<div class="stat reveal" style="--d:${i * 80}ms"><b data-count="${s.value}" data-dec="${s.decimals || 0}" data-fmt="${s.format || ''}">0</b><span>${esc(s.label)}</span></div>`).join('')}
          <div class="stat reveal" style="--d:400ms"><b data-count="${data.spots.length}">0</b><span>${t('nav.spots')}</span></div>
        </div>
      </section>

      <nav class="subnav" id="subnav">
        <div class="container subnav__inner">
          ${[['overview', t('nav.overview')], ['facts', t('country.factsTitle')], ['divisions', rlab(data, true)], ['spots', t('nav.spots')], ['map', t('nav.map')], ['travel', t('nav.travel')]]
            .map(([id, l]) => `<button data-jump="${id}">${esc(l)}</button>`).join('')}
        </div>
      </nav>

      <section class="section" id="sec-overview">
        <div class="container">
          <div class="intro">
            <div class="intro__text reveal">
              <span class="eyebrow">${t('country.overviewTitle')}</span>
              <h2>${t('country.atAGlance')}</h2>
              ${data.intro.map((p) => `<p class="lead">${esc(p)}</p>`).join('')}
            </div>
            <div class="intro__mosaic reveal">
              ${featured.slice(0, 3).map((s) => `<a href="${url.spot(cid, s.id)}" class="mosaic__item">${img(cover(cid, s.id), s.name, '', '', 960)}<span>${esc(s.name.split('(')[0])}</span></a>`).join('')}
            </div>
          </div>
          <div class="overview-grid">
            ${data.overview.map((o, i) => `<article class="glass-card reveal" style="--d:${i * 60}ms"><span class="glass-card__icon">${o.icon}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></article>`).join('')}
          </div>
        </div>
      </section>

      <section class="section section--alt" id="sec-facts">
        <div class="container">
          <div class="section__head reveal"><h2>${t('country.factsTitle')}</h2></div>
          <div class="facts">${data.facts.map((f, i) => `<div class="fact reveal" style="--d:${(i % 8) * 40}ms"><span>${f.icon}</span><div><small>${esc(f.label)}</small><b>${esc(f.value)}</b></div></div>`).join('')}</div>

          <div class="unesco reveal">
            <h3>🏛️ ${t('country.unescoTitle')} <span class="muted">(${data.unesco.length})</span></h3>
            <ol class="timeline">${data.unesco.map((u) => `<li><span class="timeline__year">${u.year}</span>${u.spot ? `<a href="${url.spot(cid, u.spot)}">${esc(u.name)}</a>` : `<span>${esc(u.name)}</span>`}</li>`).join('')}</ol>
          </div>
        </div>
      </section>

      <section class="section" id="sec-divisions">
        <div class="container">
          <div class="section__head reveal">
            <h2>${t('country.divisionsTitle')}</h2>
            <p>${t('country.divisionsSub', { regions: esc(rlab(data, true)), units: esc(units.toLowerCase()) })}</p>
          </div>
          <div class="div-summary reveal">
            <div><b>${data.regions.length}</b><span>${rlab(data, true)}</span></div>
            <div><b>${govTotal}</b><span>${esc(units)}${inclDisputed ? ` <small>(${inclDisputed})</small>` : ''}</span></div>
            <div><b>${data.spots.length}</b><span>${t('nav.spots')}</span></div>
          </div>
          <div class="region-grid">
            ${data.regions.map((r, i) => {
              const rd = disputedMap(data, r.id);
              // A name with spots opens its list on the province page; the rest stay plain text.
              const byAnchor = new Map(provinceDistricts(data, r).map((d) => [d.anchor, d]));
              const E = r.en || r;
              const chip = (en, cls, title, body) => {
                const d = byAnchor.get(districtAnchor(en));
                const at = `class="chip${cls}"${title ? ` title="${title}"` : ''}`;
                return d && d.count ? `<a ${at} href="${url.province(cid, r.id)}#${d.anchor}">${body} <small>${d.count}</small></a>` : `<span ${at}>${body}</span>`;
              };
              return `
              <article class="region reveal" style="--d:${(i % 6) * 50}ms">
                <header>
                  <span class="region__num">${String(i + 1).padStart(2, '0')}</span>
                  <div><h3>${esc(r.name)}</h3><small><bdi lang="${esc(data.nativeLang || '')}">${esc(r.nativeName)}</bdi></small></div>
                </header>
                <p>${esc(r.description)}</p>
                <dl class="region__stats">
                  <div><dt>${t('common.capital')}</dt><dd>${esc(r.capital)}</dd></div>
                  ${r.area ? `<div><dt>${t('common.area')}</dt><dd>${fmt(r.area)} ${t('common.km2')}</dd></div>` : ''}
                  ${r.population ? `<div><dt>${t('common.population')}</dt><dd>≈ ${fmt(r.population, r.population < 1 ? 2 : 1)} ${t('common.million')}</dd></div>` : ''}
                  <div><dt>${esc(units)}</dt><dd>${r.governorates.length}${rd.size ? ` <small>(${t('country.nDisputed', { n: rd.size })})</small>` : ''}</dd></div>
                </dl>
                <details class="region__govs"><summary>${t('country.seeGovernorates', { units: esc(units.toLowerCase()) })} (${r.governorates.length})</summary>
                  <div class="chips">${chip(E.capital, ' chip--capital', t('country.regionalCapital'), `★ ${esc(r.capital)}`)}${r.governorates.map((g, k) => (rd.has(g)
                    ? chip(E.governorates[k], ' chip--disputed', esc(t('common.disputed') + ': ' + rd.get(g)), `${esc(g)} <em>${t('common.disputed')}</em>`)
                    : chip(E.governorates[k], '', '', esc(g)))).join('')}</div>
                </details>
                <a class="region__spots" href="${url.province(cid, r.id)}">${t('country.inThisProvince', { n: countBy(r.id), region: rlabLower(data) })} ${icon.arrow}</a>
              </article>`; }).join('')}
          </div>
          <p class="note">${t('country.populationNote')}${data.admin && data.admin.capitalCounted === false ? ` ${t('country.capitalNote', { region: esc(rlabLower(data)), unit: esc(units.toLowerCase().replace(/s$/, '')) })}` : ''}${disputed.size ? ` ${t('country.disputedNote', { total: govTotal, units: esc(units.toLowerCase()), n: disputed.size, names: [...disputed.keys()].map(esc).join(t('common.sep')) })}` : ''}${data.admin && (data.admin.sources || []).length ? ` ${t('country.adminSources')}: ${data.admin.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener nofollow">${esc(s.name)}</a>`).join('; ')}.` : ''}</p>
        </div>
      </section>

      <section class="section section--alt" id="sec-spots">
        <div class="container">
          <div class="section__head reveal"><h2>${t('country.spotsTitle')}</h2><p>${t('country.spotsSub')}</p></div>
          <div class="toolbar">
            <label class="field field--search">${'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'}
              <input type="search" id="spotQ" placeholder="${t('common.searchPlaceholder')}"></label>
            <label class="field"><select id="spotRegion"><option value="all">${t('common.allRegions', { regions: rlabLower(data, true) })}</option>${data.regions.map((r) => `<option value="${r.id}">${esc(r.name)} (${countBy(r.id)})</option>`).join('')}</select></label>
            <label class="field"><select id="spotSort">
              <option value="featured">${t('common.sortBy')}: ${t('common.sortFeatured')}</option>
              <option value="az">${t('common.sortBy')}: ${t('common.sortAZ')}</option>
              <option value="region">${t('common.sortBy')}: ${t('common.sortRegion', { region: rlabLower(data) })}</option></select></label>
          </div>
          <div class="cats" id="spotCats">
            <button data-cat="all" class="active">${t('common.allCategories')}</button>
            ${Object.entries(data.categories).map(([k, c]) => `<button data-cat="${k}">${c.icon} ${esc(c.label)}</button>`).join('')}
            <button data-cat="unesco">🏛️ ${t('common.unesco')}</button>
          </div>
          <p class="count" id="spotCount"></p>
          <div class="spot-grid" id="spotGrid">${byFeatured(data.spots).slice(0, COUNTRY_SPOT_PAGE).map((s, i) => spotCard(ctx, cid, data, s, i)).join('')}</div>
          <div class="load-more-wrap" id="spotMoreWrap">${data.spots.length > COUNTRY_SPOT_PAGE ? `<button type="button" class="btn btn--ghost" id="spotMore">${t('common.loadMore', { n: data.spots.length - COUNTRY_SPOT_PAGE })}</button>` : ''}</div>
          <div class="spot-index">
            <h3>${t('country.indexTitle', { n: data.spots.length })}</h3>
            ${data.regions.map((r) => { const list = data.spots.filter((s) => s.region === r.id).sort((a, b) => a.name.localeCompare(b.name, ctx.lang)); return list.length ? `<details class="region__govs"><summary>${esc(r.name)} (${list.length})</summary><ul>${list.map((s) => `<li><a href="${url.spot(cid, s.id)}">${esc(s.name)}</a></li>`).join('')}</ul></details>` : ''; }).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="sec-map">
        <div class="container">
          <div class="section__head reveal"><h2>${t('country.mapTitle')}</h2></div>
          <div class="map reveal" id="countryMap"></div>
        </div>
      </section>

      <section class="section section--alt" id="sec-travel">
        <div class="container">
          <div class="section__head reveal"><h2>${t('country.travelTitle')}</h2></div>
          <div class="travel-grid">${data.travel.map((x, i) => `
            <article class="glass-card reveal" style="--d:${(i % 4) * 60}ms">
              <span class="glass-card__icon">${x.icon}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
              ${x.link ? `<a class="link" href="${esc(x.link.url)}" target="_blank" rel="noopener">${esc(x.link.label)} ${icon.ext}</a>` : ''}
            </article>`).join('')}
          </div>
          <p class="note">⚠️ ${esc(t('common.disclaimer'))} · ${t('common.lastReviewed')}: ${esc(data.meta.lastReviewed)}</p>
        </div>
      </section>`;
    return { title: t('country.pageTitle', { name: data.name }), description: data.tagline, html };
  }

  function renderProvince(ctx, cid, data, r) {
    const { t, esc, fmt, rlab, url } = ctx;
    const spots = data.spots.filter((s) => s.region === r.id);
    const districts = provinceDistricts(data, r, t('province.otherPlaces', { name: r.name }));
    const html = `
      <section class="hero hero--country">
        <div class="hero__bg">${ctx.img(ctx.cover(cid, (spots[0] || {}).id), r.name, 'hero__img', 'loading="eager" fetchpriority="high"')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <nav class="crumbs reveal"><a href="${url.home()}">${t('nav.home')}</a><span>/</span><a href="${url.country(cid)}">${esc(data.name)}</a><span>/</span><span>${esc(r.name)}</span></nav>
          <span class="eyebrow reveal">${rlab(data)} · <bdi lang="${esc(data.nativeLang || '')}">${esc(r.nativeName)}</bdi></span>
          <h1 class="hero__title reveal">${esc(r.name)}</h1>
          <p class="hero__sub reveal">${esc(r.description)}</p>
        </div>
        <div class="stats container">
          ${r.population ? `<div class="stat reveal"><b>${fmt(r.population, r.population < 1 ? 2 : 1)}</b><span>${t('common.populationM')}</span></div>` : ''}
          ${r.area ? `<div class="stat reveal"><b>${fmt(r.area)}</b><span>${t('common.area')}</span></div>` : ''}
          <div class="stat reveal"><b>${r.governorates.length}</b><span>${esc(ulab(data, true))}${disputedMap(data, r.id).size ? ` (${t('country.nDisputed', { n: disputedMap(data, r.id).size })})` : ''}</span></div>
          <div class="stat reveal"><b>${spots.length}</b><span>${t('nav.spots')}</span></div>
        </div>
      </section>
      ${r.history && r.history.length ? `<section class="section section--alt">
        <div class="container">
          <div class="section__head reveal"><h2>${t('province.history')}</h2></div>
          <div class="province-history reveal">${r.history.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        </div>
      </section>` : ''}
      ${districts.length ? `<section class="section">
        <div class="container">
          <div class="section__head reveal">
            <h2>${t('province.districts', { units: esc(ulab(data, true).toLowerCase()) })}</h2>
            <p class="section__sub">${t('province.districtsSub')}</p>
          </div>
          <div class="district-grid reveal">
            ${districts.map((d) => `<div class="district-card${d.count ? ' district-card--active district-card--clickable' : ''}"${d.count ? ` role="button" tabindex="0" data-district="${esc(d.name)}"` : ''}${d.anchor ? ` id="${d.anchor}"` : ''}>
              <div class="district-card__head">
                <b>${esc(d.name)}</b>
                ${d.isCapital ? `<span class="chip chip--capital" title="${t('province.districtCapital')}">★</span>` : ''}
                ${d.isArea ? `<span class="chip" title="${t('province.areaNote')}">${t('province.area')}</span>` : ''}
                ${disputedMap(data, r.id).has(d.name) ? `<span class="chip chip--disputed" title="${esc(t('common.disputed') + ': ' + disputedMap(data, r.id).get(d.name))}"><em>${t('common.disputed')}</em></span>` : ''}
              </div>
              ${d.count ? `<span class="district-card__count">${t('province.districtSpots', { n: d.count })}</span>` : ''}
              ${d.history ? `<p class="district-card__note">${esc(d.history)}</p>` : ''}
            </div>`).join('')}
          </div>
        </div>
      </section>` : ''}
      <section class="section" id="provinceSpots">
        <div class="container">
          <div class="section__head reveal">
            <h2 id="provinceSpotsTitle">${t('province.spotsTitle', { name: esc(r.name) })}</h2>
          </div>
          <div class="spot-grid" id="provinceSpotGrid">${spots.slice(0, PROVINCE_SPOT_PAGE).map((s, i) => spotCard(ctx, cid, data, s, i)).join('') || `<div class="empty">${t('common.noResults')}</div>`}</div>
          ${spots.length > PROVINCE_SPOT_PAGE ? `<div class="load-more-wrap reveal"><button type="button" class="btn btn--ghost" id="provinceLoadMore" data-region="${esc(r.id)}" data-shown="${PROVINCE_SPOT_PAGE}">${t('common.loadMore', { n: spots.length - PROVINCE_SPOT_PAGE })}</button></div>` : ''}
        </div>
      </section>`;
    return { title: `${r.name} — ${data.name} — GoSpotGuide`, description: fitMeta(r.description), html };
  }

  function renderSpot(ctx, cid, data, s) {
    const { t, esc, img, icon, media, mapsUrl, ticketLabel, ticketClass, url, ltr, rtl } = ctx;
    const li = (h) => `<li${ltr(h)}>${esc(h)}</li>`;
    const r = data.regions.find((x) => x.id === s.region) || {};
    const gal = media(cid, s.id);
    const idx = data.spots.findIndex((x) => x.id === s.id);
    const prev = data.spots[(idx - 1 + data.spots.length) % data.spots.length];
    const next = data.spots[(idx + 1) % data.spots.length];
    const nearby = nearbySpots(data, s, 5);
    const T = s.tickets;
    const saveKey = `${cid}:${s.id}`;
    const sec = (id, title, body, cls) => body ? `<section class="block ${cls || ''} reveal" id="b-${id}"><h2>${title}</h2>${body}</section>` : '';
    const paras = (arr) => (arr && arr.length ? arr.map((p) => `<p${ltr(p)}>${esc(p)}</p>`).join('') : '');
    const toc = [['overview', t('spot.overview')], ['history', t('spot.history')], s.religious && ['religious', t('spot.religious')], ['highlights', t('spot.highlights')], gal.length && ['gallery', t('spot.gallery')], ['visiting', t('spot.visiting')], ['getting', t('spot.gettingThere')], ['tips', t('spot.tips')]].filter(Boolean);

    const html = `
      <section class="hero hero--spot">
        <div class="hero__bg">${img(gal[0] && gal[0].src, s.name, 'hero__img', 'loading="eager" fetchpriority="high"')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <nav class="crumbs reveal"><a href="${url.home()}">${t('nav.home')}</a><span>/</span><a href="${url.country(cid)}">${esc(data.name)}</a><span>/</span><a href="${url.province(cid, r.id)}">${esc(r.name)}</a></nav>
          <div class="badges reveal">
            ${s.categories.map((c) => data.categories[c] ? `<span class="badge">${data.categories[c].icon} ${esc(data.categories[c].label)}</span>` : '').join('')}
            ${s.unesco ? `<span class="badge badge--unesco">🏛️ ${t('common.unesco')}</span>` : ''}
            ${s.muslimsOnly ? `<span class="badge badge--muslim">☪️ ${t('common.muslimsOnly')}</span>` : ''}
            ${s.muslimSite && !s.muslimsOnly ? `<span class="badge badge--site">🕌 ${t('common.muslimSite')}</span>` : ''}
            ${s.status === 'closed' ? `<span class="badge badge--closed">⛔ ${t('common.closed')}</span>` : ''}
            ${s.status === 'check' ? `<span class="badge badge--check">⚠️ ${t('common.checkStatus')}</span>` : ''}
          </div>
          <h1 class="hero__title reveal">${esc(s.name)}</h1>
          ${s.nativeName ? `<p class="hero__native reveal"><bdi lang="${esc(data.nativeLang || '')}">${esc(s.nativeName)}</bdi></p>` : ''}
          <p class="hero__sub reveal"${ltr(s.tagline)}>${esc(s.tagline)}</p>
          <p class="hero__loc reveal">${icon.pin} ${esc(s.city)}${t('common.sep')}${esc(r.name)}</p>
        </div>
      </section>

      <div class="container spot-layout">
        <aside class="spot-aside">
          <div class="quick glass-card">
            <h3>${t('spot.quickInfo')}</h3>
            <ul class="quick__list">
              <li>${icon.clock}<div><small>${t('spot.hours')}</small><b>${esc(s.hours.summary)}</b></div></li>
              <li>${icon.ticket}<div><small>${t('spot.ticketRequired')}</small><b><span class="pill pill--${ticketClass(T.required)}">${ticketLabel(T.required)}</span> ${esc(T.price)}</b></div></li>
              <li>${icon.hour}<div><small>${t('spot.duration')}</small><b>${esc(s.duration)}</b></div></li>
              <li>${icon.cal}<div><small>${t('spot.bestTime')}</small><b>${esc(s.bestTime)}</b></div></li>
              <li>${icon.pin}<div><small>${t('spot.location')}</small><b>${esc(s.city)}${t('common.sep')}${esc(r.name)}</b>${s.approx ? `<em class="approx">${t('spot.approxLocation')}</em>` : ''}</div></li>
            </ul>
            ${T.links && T.links[0] ? `<a class="btn btn--primary btn--block" href="${esc(T.links[0].url)}" target="_blank" rel="noopener noreferrer sponsored">${icon.ticket} ${T.required ? t('common.bookNow') : esc(T.links[0].label)}</a>` : ''}
            ${affiliateCta(ctx, s, r, data)}
            <a class="btn btn--ghost btn--block" href="${mapsUrl(s.coords)}" target="_blank" rel="noopener">${icon.pin} ${t('common.openMap')}</a>
            <button class="btn btn--ghost btn--block" data-share>${icon.share} ${t('common.copyLink')}</button>
            <button class="btn btn--ghost btn--block" data-bookmark="${esc(saveKey)}" aria-pressed="false"><span class="bm-ic">${icon.bookmark}</span> ${t('common.saveSpot')}</button>
          </div>
          <nav class="toc glass-card" aria-label="${t('common.onThisPage')}">
            ${toc.map(([id, l]) => `<button data-to="b-${id}">${esc(l)}</button>`).join('')}
          </nav>
        </aside>

        <article class="spot-main">
          ${s.partial ? `<div class="callout reveal">🌐 ${t('spot.partialNote')}</div>` : ''}${s.notice ? `<div class="callout ${s.status === 'check' ? 'callout--check' : 'callout--closed'} reveal" role="alert"><b>${s.status === 'check' ? '⚠️' : '⛔'} ${t('spot.noticeTitle')}:</b> ${esc(s.notice)}</div>` : ''}
          ${s.access ? `<div class="callout callout--warn reveal"><b>☪️ ${t('spot.nonMuslimNote')}:</b> ${esc(s.access)}</div>` : ''}
          ${sec('overview', t('spot.overview'), paras(s.overview))}
          ${sec('history', t('spot.history'), paras(s.history))}
          ${s.religious ? sec('religious', '🕌 ' + t('spot.religious'), paras(s.religious), 'block--faith') : ''}
          ${sec('highlights', t('spot.highlights'), `<ul class="ticks">${(s.highlights || []).map(li).join('')}</ul>`)}
          ${gal.length ? sec('gallery', `${t('spot.gallery')} <small class="muted">${t('common.photos', { n: gal.length })}</small>`, `
            <div class="gallery">${gal.map((g, i) => `<button class="gallery__item ${i === 0 ? 'gallery__item--wide' : ''}" data-lb-index="${i}" aria-label="${t('common.openPhoto', { n: i + 1 })}${g.caption ? ` (${esc(g.caption)})` : ''}">${img(g.src, s.name, '', '', i === 0 ? 1280 : 500)}${g.caption ? `<span class="gallery__cap">${esc(g.caption)}</span>` : ''}</button>`).join('')}</div>
            <p class="note">${esc(t('common.photoCredit'))}</p>
            <p class="send-photo-line"><button class="link" type="button" data-send-photo>📷 ${esc(t('send.small'))}</button></p>`) : sec('gallery', `📷 ${t('send.noPhotoTitle')}`, `
            <div class="send-photo" id="visitorGallery">
              <p>${esc(t('send.noPhotoText', { place: s.name }))}</p>
              <button class="btn btn--primary" type="button" data-send-photo>📷 ${esc(t('send.button'))}</button>
            </div>`)}

          ${sec('visiting', t('spot.visiting'), `
            <div class="visit">
              <div class="visit__card">
                <h3>${icon.clock} ${t('spot.hours')}</h3>
                <p class="visit__big">${esc(s.hours.summary)}</p>
                ${s.hours.details && s.hours.details.length ? `<ul class="dots">${s.hours.details.map(li).join('')}</ul>` : ''}
                ${s.hours.note ? `<p class="muted small"${ltr(s.hours.note)}>ℹ️ ${esc(s.hours.note)}</p>` : ''}
              </div>
              <div class="visit__card">
                <h3>${icon.ticket} ${t('spot.tickets')}</h3>
                <div class="visit__row"><span>${t('spot.ticketRequired')}</span><span class="pill pill--${ticketClass(T.required)}">${ticketLabel(T.required)}</span></div>
                <div class="visit__row"><span>${t('spot.price')}</span><b>${esc(T.price)}</b></div>
                <h4>${t('spot.howToBook')}</h4>
                <ol class="steps">${T.how.map(li).join('')}</ol>
                ${T.links && T.links.length ? `<div class="btn-row">${T.links.map((l) => `<a class="btn btn--primary btn--sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer sponsored">${esc(l.label)} ${icon.ext}</a>`).join('')}</div>` : ''}
              </div>
            </div>
            <p class="note">⚠️ ${esc(t('common.disclaimer'))}</p>`)}

          ${sec('getting', t('spot.gettingThere'), `
            <div class="route">
              <div>${icon.plane}<div><small>${t('spot.nearestAirport')}</small><p>${esc(s.gettingThere.airport)}</p></div></div>
              <div>${icon.car}<div><small>${t('spot.byRoad')}</small><p${ltr(s.gettingThere.road)}>${esc(s.gettingThere.road)}</p></div></div>
              <div>${icon.bus}<div><small>${t('spot.publicTransport')}</small><p>${esc(s.gettingThere.transport)}</p></div></div>
            </div>
            <div class="map map--sm" id="spotMap"></div>`)}

          ${sec('tips', t('spot.tips'), `
            ${s.dress ? `<div class="callout"><b>👗 ${t('spot.dressCode')}:</b> ${esc(s.dress)}</div>` : ''}
            <ul class="ticks ticks--tips">${(s.tips || []).map(li).join('')}</ul>
            ${s.wiki ? `<p><a class="link" href="${esc(s.wiki)}" target="_blank" rel="noopener">${t('common.readMore')} ${t('common.wikipedia')} ${icon.ext}</a></p>` : ''}`)}

          <nav class="pager reveal">
            <a href="${url.spot(cid, prev.id)}"><small>${rtl ? '→' : '←'} ${t('common.prev')}</small><b>${esc(prev.name)}</b></a>
            <a href="${url.spot(cid, next.id)}" class="pager__next"><small>${t('common.next')} ${rtl ? '←' : '→'}</small><b>${esc(next.name)}</b></a>
          </nav>
        </article>
      </div>

      ${nearby.length ? `<section class="section section--alt">
        <div class="container">
          <div class="section__head reveal"><h2>${t('spot.nearbyIn', { place: r.name || s.city })}</h2></div>
          <div class="spot-grid">${nearby.map((n, i) => spotCard(ctx, cid, data, n.s, i, n.d)).join('')}</div>
        </div>
      </section>` : ''}`;
    return { title: spotTitle(data, s), description: spotMeta(data, s, r, t('common.sep')), html };
  }

  // Tour Plan page: the wizard itself is inherently interactive (user picks
  // dates, group type, etc.) and hydrates client-side via js/planner.js into
  // #plannerRoot. For crawlers/SSG we additionally render a plain static list
  // of the country's clusters/spots when `staticFallback` is set, so the page
  // still carries real indexable content even before JS runs.
  function renderPlanPage(ctx, cid, data, staticFallback) {
    const { t, esc, img, url, cover, store } = ctx;
    const P = store.planner[cid];
    if (!P) return { title: `${t('nav.plan')} — ${data.name} — GoSpotGuide`, description: data.tagline, html: `<section class="section"><div class="container"><h1>…</h1><p>Planner data not available for this country yet.</p></div></section>` };
    let fallback = '';
    if (staticFallback && P.clusters) {
      fallback = `<section class="section"><div class="container">
        <h2>${esc(data.name)} itinerary clusters</h2>
        <div class="region-grid">
          ${Object.keys(P.clusters).map((k) => {
            const c = P.clusters[k];
            const spots = (c.spots || []).map((sid) => data.spots.find((s) => s.id === sid)).filter(Boolean);
            return `<article class="region reveal"><header><div><h3>${esc(c.title)}</h3><small>${esc(c.city || '')}</small></div></header>
              <ul class="ticks">${spots.map((s) => `<li><a href="${url.spot(cid, s.id)}">${esc(s.name)}</a></li>`).join('')}</ul>
            </article>`;
          }).join('')}
        </div>
      </div></section>`;
    }
    const html = `
      <section class="hero hero--plan">
        <div class="hero__bg">${img(data.heroImage || cover(cid, data.spots[0].id), data.name, 'hero__img', 'loading="eager" fetchpriority="high"')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <nav class="crumbs reveal"><a href="${url.home()}">${t('nav.home')}</a><span>/</span><a href="${url.country(cid)}">${esc(data.name)}</a><span>/</span><span>${t('nav.plan')}</span></nav>
          <span class="eyebrow reveal">${data.flag} ${esc(data.name)}</span>
          <h1 class="hero__title reveal">${t('plan.title')}</h1>
          <p class="hero__sub reveal">${t('plan.subtitle')}</p>
        </div>
      </section>
      ${(ctx.CFG.countries.find((c) => c.id === cid) || {}).umrah ? `<section class="section section--tight no-print"><div class="container"><div class="callout umrah-cta">🕋 ${esc(t('plan.umrahCta'))} <a class="btn btn--sm btn--primary" href="/${cid}/umrah/">${esc(t('plan.umrahBtn'))}</a></div></div></section>` : ''}
      <section class="section"><div class="container" id="plannerRoot">${fallback}</div></section>`;
    return { title: `${t('nav.plan')} — ${data.name} — GoSpotGuide`, description: fitMeta(t('plan.metaDescription', { country: data.name, regions: rlabLower(data, true) })), html };
  }

  // Shown for any address that is not on the site: by the browser (js/app.js), and
  // as dist/404.html, which GitHub Pages serves for unknown addresses.
  function renderNotFound(ctx) {
    const { t, url } = ctx;
    const live = ctx.CFG.countries.filter((c) => c.status === 'live');
    const html = `<section class="section notfound"><div class="container"><h1>404</h1><p>${t('common.notFound')} ${t('common.notFoundHelp')}</p>
      <div class="notfound__links"><a class="btn btn--primary" href="${url.home()}">${t('nav.home')}</a>${live.map((c) => `<a class="btn btn--ghost" href="${url.country(c.id)}">${c.flag ? c.flag + ' ' : ''}${esc(ctx.cName ? ctx.cName(c) : c.name)}</a>`).join('')}</div></div></section>`;
    return { title: `${t('common.notFound').replace(/\.$/, '')} — GoSpotGuide`, description: t('common.notFoundHelp'), html };
  }

  return { esc, makeT, fmt, rlab, rlabLower, img, mapsUrl, haversine, nearbySpots, provinceDistricts, ticketLabel, ticketClass, icon, makeUrl, pathLang, langUrl, cName, media, cover, makeCtx, socialLinks, renderAbout, renderLegal, renderHome, renderCountry, renderProvince, renderSpot, renderPlanPage, renderNotFound, spotCard, byFeatured, COUNTRY_SPOT_PAGE, COUNTRY_SPOT_MORE, homeData };
});
