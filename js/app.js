/* GoSpotGuide — single-page app (no build step, works from file:// and any static host). */
(function () {
  'use strict';

  const CFG = window.TG_CONFIG;
  const LEGAL_PAGES = { privacy: 'privacy', terms: 'terms', 'affiliate-disclosure': 'affiliate', contact: 'contact' };
  const store = { countries: {}, media: {}, planner: {}, planGuide: {}, umrah: {}, loading: {} };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n, d = 0) => TG_RENDER.fmt(n, d, state.lang);

  /* ---------------- State & i18n ---------------- */
  const state = {
    // Each language has its own addresses (/ar/...), so the address decides. A
    // link to a page in another language is a normal page load (see the click
    // handler), which means one open page never changes its language.
    lang: TG_RENDER.pathLang(CFG, location.pathname),
    filters: { q: '', region: 'all', cat: 'all', sort: 'featured', view: 'grid' }
  };
  const LANG = CFG.languages.find((l) => l.code === state.lang);
  const U = TG_RENDER.makeUrl(CFG, state.lang);
  const cName = (c) => TG_RENDER.cName(c, state.lang);
  // Language of a country's data: English where this language has no pages for it.
  const dataLang = (cid) => (state.lang === CFG.defaultLang || (LANG.countries || []).includes(cid) ? state.lang : 'en');

  // t('some.key') or t('some.key', { country: 'Türkiye' }) to fill {tokens} in the string
  function t(path, vars) {
    const get = (lang) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), window.TG_I18N[lang]);
    const v = get(state.lang);
    const str = v !== undefined ? v : (get('en') !== undefined ? get('en') : path);
    return vars && typeof str === 'string' ? str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : str;
  }
  // What this country calls its top-level divisions ("Province" in Saudi Arabia, "Region" in Türkiye)
  const rlab = (d, plural) => (plural ? (d && d.regionLabelPlural) || 'Provinces' : (d && d.regionLabel) || 'Province');
  const rlabLower = (d, plural) => rlab(d, plural).toLowerCase();

  /* ---------------- Public registration API (used by data files) ---------------- */
  window.TG = {
    registerCountry(id, lang, data) { store.countries[id + ':' + lang] = data; },
    registerHome(lang, data) { (store.home = store.home || {})[lang] = data; },
    registerMedia(id, data) { store.media[id] = data; },
    registerPlanner(id, data) { store.planner[id] = data; },
    registerPlanGuide(id, data) { store.planGuide[id] = data; },
    registerRoads(id, data) { (store.roads = store.roads || {})[id] = data; },
    registerUmrahCore(id, data) { (store.umrah[id] = store.umrah[id] || { langs: {} }).core = data; },
    registerUmrahLang(id, lang, data) { (store.umrah[id] = store.umrah[id] || { langs: {} }).langs[lang] = data; }
  };

  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src + '?v=202701021800'; s.onload = () => resolve(true); s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  async function loadCountry(id) {
    const lang = dataLang(id);
    const key = id + ':' + lang;
    if (store.countries[key]) return store.countries[key];
    if (!store.loading[key]) {
      store.loading[key] = (async () => {
        const jobs = [loadScript(`/data/${id}/${lang}.js`)];
        if (!store.media[id]) jobs.push(loadScript(`/data/${id}/media.js`));
        if (!store.planner[id]) jobs.push(loadScript(`/data/${id}/plan.js`));
        await Promise.all(jobs);
        if (!store.countries[key] && lang !== 'en') await loadScript(`/data/${id}/en.js`);
      })();
    }
    await store.loading[key];
    return store.countries[key] || store.countries[id + ':en'];
  }

  /* ---------------- Saved spots (local, no login) ---------------- */
  const SAVED_KEY = 'tg-saved-spots';
  function getSaved() { try { return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); } catch (_) { return []; } }
  function setSaved(arr) { try { localStorage.setItem(SAVED_KEY, JSON.stringify(arr)); } catch (_) {} }
  // Trip plans saved in the planner (js/planner.js), from every country
  function allPlans() { return window.TG_PLANNER ? CFG.countries.flatMap((c) => TG_PLANNER.getPlans(c.id).map((p) => ({ ...p, cid: c.id }))) : []; }
  function savedPlansBlock() {
    const list = allPlans(); if (!list.length) return '';
    return `<div class="dplans"><h4>${t('plan.keep.mine')}</h4>${list.map((p) => `<a class="dplan" data-plan-link href="/${p.cid}/plan/${esc(p.q)}"><b>${esc(p.title)}</b><small>${[TG_PLANNER.dateLine(p.from, p.to) || p.sub, TG_PLANNER.whenText({ t }, p), p.budget].filter(Boolean).map(esc).join(' · ')}</small></a>`).join('')}</div>`;
  }
  function paintSaved(root) {
    const saved = getSaved();
    (root ? [root] : [document]).forEach((scope) => {
      scope.querySelectorAll('[data-bookmark]').forEach((el) => {
        const on = saved.includes(el.dataset.bookmark);
        el.classList.toggle('on', on);
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
        const ic = el.querySelector('.bm-ic');
        if (ic) ic.innerHTML = on ? TG_RENDER.icon.bookmarkFill : TG_RENDER.icon.bookmark;
      });
    });
    const count = saved.length + allPlans().length;
    const countEl = $('#savedCount'); if (countEl) countEl.textContent = count;
    const btn = $('#savedBtn'); if (btn) btn.classList.toggle('has-items', count > 0);
  }
  function toggleSaved(key) {
    const arr = getSaved(); const i = arr.indexOf(key);
    if (i >= 0) arr.splice(i, 1); else arr.push(key);
    setSaved(arr); paintSaved();
    toast(i >= 0 ? t('common.removedFromSaved') : t('common.addedToSaved'));
    if ($('#savedDrawer').classList.contains('open')) renderSavedDrawer();
  }
  async function renderSavedDrawer() {
    const list = $('#savedList');
    const saved = getSaved();
    const plans = savedPlansBlock();
    if (!saved.length) { list.innerHTML = plans || `<p class="muted" style="padding:24px">${t('common.noSavedSpots')}</p>`; return; }
    list.innerHTML = `<div class="loader"><span></span></div>`;
    const rows = [];
    for (const key of saved) {
      const [cid, sid] = key.split(':');
      const data = await loadCountry(cid).catch(() => null);
      const s = data && data.spots.find((x) => x.id === sid);
      if (s) rows.push(TG_RENDER.spotCard(makeCtx(), cid, data, s));
    }
    list.innerHTML = plans + (rows.length ? `<div class="spot-grid spot-grid--drawer">${rows.join('')}</div>` : `<p class="muted" style="padding:24px">${t('common.noSavedSpots')}</p>`);
    paintSaved(list);
    observeReveal();
  }
  function openSavedDrawer() { $('#savedDrawer').classList.add('open'); document.body.classList.add('locked'); renderSavedDrawer(); }
  function closeSavedDrawer() { $('#savedDrawer').classList.remove('open'); document.body.classList.remove('locked'); }

  const media = (cid, sid) => ((store.media[cid] || {}).spots || {})[sid] || [];
  const cover = (cid, sid) => (media(cid, sid)[0] || {}).src || '';

  /* ---------------- Small UI helpers ---------------- */
  // Wikimedia thumbnails: request a smaller width for cards; fall back to the full URL, then a placeholder.
  window.TG_imgErr = function (el) {
    if (el.dataset.full && el.src !== el.dataset.full) { el.src = el.dataset.full; el.removeAttribute('data-full'); return; }
    const d = document.createElement('div'); d.className = 'ph ' + el.className; el.replaceWith(d);
  };
  function img(src, alt, cls = '', attrs = '', width) {
    if (!src) return `<div class="ph ${cls}" aria-hidden="true"></div>`;
    // Local photos have a small version: name.<ext> -> name-sm.<ext> (used for cards, popups, search).
    const m = width && width <= 960 && /^assets\/photos\/.+\.(jpe?g|webp)$/i.exec(src);
    const small = m && !/-sm\.(jpe?g|webp)$/i.test(src) ? src.replace(/\.(jpe?g|webp)$/i, (e) => `-sm${e}`) : src;
    return `<img class="${cls}" src="/${esc(small)}" ${small !== src ? `data-full="/${esc(src)}"` : ''} alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="TG_imgErr(this)" ${attrs}>`;
  }
  const mapsUrl = (c) => `https://www.google.com/maps/search/?api=1&query=${c[0]},${c[1]}`;
  const ticketLabel = (r) => r === true ? t('common.required') : r === 'partial' ? t('common.partly') : t('common.notRequired');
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
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'
  };

  // Shared ctx for the page templates in js/render.js (also used, with a Node
  // equivalent, by tools/build.js — this is the one source of truth for markup).
  function makeCtx() { return TG_RENDER.makeCtx(CFG, store, window.TG_I18N, state.lang); }

  /* ---------------- Chrome: nav, footer, language, theme ---------------- */
  function renderChrome(country) {
    if (country) document.body.dataset.country = country; else delete document.body.dataset.country;
    const links = [`<a href="${U.home()}" data-nav="home">${t('nav.home')}</a>`];
    links.push(`<div class="nav__group" id="navCountries"><button class="nav__group-btn${country ? ' active' : ''}" aria-expanded="false" aria-controls="navCountryMenu">${t('nav.countries')} <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="nav__menu" id="navCountryMenu">${CFG.countries.filter((c) => c.status === 'live').map((c) => `<a href="${U.country(c.id)}" data-nav="${c.id}">${c.flag} ${esc(cName(c))}</a>`).join('')}</div></div>`);
    if (country) {
      links.push(`<a href="${U.country(country)}" data-jump="spots">${t('nav.spots')}</a>`);
      links.push(`<a href="${U.country(country)}" data-jump="map">${t('nav.map')}</a>`);
      if (store.planner[country]) links.push(`<a href="${U.plan(country)}" class="nav__cta">🗓️ ${t('nav.plan')}</a>`);
      if ((CFG.countries.find((c) => c.id === country) || {}).umrah) links.push(`<a href="${U.umrah(country)}" class="nav__cta nav__cta--umrah">🕋 ${t('nav.umrah')}</a>`);
    }
    $('#navLinks').innerHTML = links.join('');

    const cur = LANG;
    $('#langSwitcher').innerHTML = `
      <button class="lang__btn" aria-haspopup="listbox" aria-expanded="false">🌐 <span>${cur.short}</span></button>
      <ul class="lang__menu" role="listbox">${CFG.languages.map((l) => `<li><a href="${TG_RENDER.langUrl(CFG, location.pathname, l.code)}" hreflang="${l.code}" lang="${l.code}" class="${l.code === state.lang ? 'active' : ''}">${esc(l.label)}</a></li>`).join('')}
        <li class="lang__soon">${t('common.moreLanguages')}</li></ul>`;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = cur.dir || 'ltr';
    $('#searchInput').placeholder = t('common.searchPlaceholder');

    // "Useful" links belong to whichever country is open; the home page shows none.
    const cdata = country ? (store.countries[country + ':' + dataLang(country)] || store.countries[country + ':en']) : null;
    const links2 = ((cdata && cdata.travel) || []).map((x) => x.link).filter(Boolean).slice(0, 4);
    $('#footer').innerHTML = `
      <div class="footer__brand">
        <a href="${U.home()}" class="brand"><img src="/assets/logo-white-sm.webp" width="139" height="26" alt="GoSpotGuide" class="brand__logo"></a>
        <p>${esc(t('footer.about'))}</p>
        <div class="social">${TG_RENDER.socialLinks(CFG, t)}</div>
      </div>
      <div class="footer__col"><h4>${t('nav.countries')}</h4>${CFG.countries.map((c) => c.status === 'live' ? `<a href="${U.country(c.id)}">${c.flag} ${esc(cName(c))}</a>` : `<span class="muted">${c.flag} ${esc(cName(c))} · ${t('common.comingSoon')}</span>`).join('')}</div>
      <div class="footer__col"><h4>${t('footer.more')}</h4><a href="${U.about()}">${t('about.title')}</a><a href="${U.legal('contact')}">${t('legal.contact.title')}</a></div>
      ${links2.length ? `<div class="footer__col"><h4>${t('footer.useful')}</h4>${links2.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>` : ''}
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} GoSpotGuide. ${t('common.rights')} · ${esc(t('footer.made'))}</span>
        <span class="footer__legal"><a href="${U.legal('privacy')}">${t('legal.privacy.title')}</a><a href="${U.legal('terms')}">${t('legal.terms.title')}</a><a href="${U.legal('affiliate-disclosure')}">${t('legal.affiliate.title')}</a></span>
        <span class="muted">${esc(t('common.photoCredit'))}</span>
      </div>`;
  }

  // Arabic names have many English spellings (Khuraybah, Khureibah, Khoraiba).
  // When the exact text finds nothing, words are compared by their consonants.
  const SPELL_SKIP = /^(al|el|ar|as|ash|ad|az|at|an|the|of|and|in|و|في)$/;
  const spellHead = (c) => (/[aeiou]/.test(c) ? 'a' : c);
  const plain = (text) => String(text || '').toLowerCase().replace(/['’]s(?=\s|$)/g, '').replace(/[-‐–—]/g, ' ').replace(/['’‘ʿʾ`]/g, '').replace(/\s+/g, ' ').trim();
  function spellWords(text) {
    return String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640'’‘ʿʾ`]/g, '')
      .replace(/ı/g, 'i').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .split(/[^a-z0-9\u0620-\u064a]+/).filter((w) => w && !SPELL_SKIP.test(w))
      .map((w) => w.replace(/q|g(?!h)/g, 'k').replace(/[dt]h/g, 'd'))
      .map((w) => /[a-z]/.test(w)
        ? spellHead(w[0]) + w.slice(1).replace(/h$/, '').replace(/[aeiouy]/g, '').replace(/(.)\1+/g, '$1')
        : w.replace(/^ال(?=..)/, ''));
  }
  const spellCache = new WeakMap();
  function spellMatch(spot, extra, words) {
    let w = spellCache.get(spot);
    if (!w) { w = spellWords([spot.name, spot.nativeName, spot.city].concat(extra).join(' ')); spellCache.set(spot, w); }
    return words.every((q) => w.some((x) => (q.length < 3 ? x === q : x.startsWith(q))));
  }
  // Tried in order until something is found: all words, then without words
  // such as "fort" or "station", which differ from one map to another.
  const SPELL_COMMON = /\b(forts?|fortress|castle|citadel|palace|station|train|railway|well|wells|museum|mosque|old|historic|historical|village|town|park|rocks?|mountains?|jabal|jebel|beach|site|ruins|ancient)\b/g;
  function spellQueries(q) {
    if (q.length < 3) return [];
    return [spellWords(q), spellWords(q.replace(SPELL_COMMON, ' '))].filter((w) => w.join('').length > 1);
  }

  function filterSpots(data) {
    const f = state.filters;
    const q = plain(f.q);
    const pick = (near) => data.spots.filter((s) => {
      if (f.region !== 'all' && s.region !== f.region) return false;
      if (f.cat === 'unesco' && !s.unesco) return false;
      if (f.cat !== 'all' && f.cat !== 'unesco' && !s.categories.includes(f.cat)) return false;
      if (q) {
        const r = data.regions.find((x) => x.id === s.region) || {};
        if (near) return spellMatch(s, [r.name, data.name], near);
        const hay = [s.name, s.nativeName, s.city, s.tagline, r.name, ...(s.highlights || [])].join(' ');
        if (!plain(hay).includes(q)) return false;
      }
      return true;
    });
    let list = pick(null);
    spellQueries(q).forEach((w) => { if (!list.length) list = pick(w); });
    if (f.sort === 'az') list = list.slice().sort((a, b) => a.name.localeCompare(b.name, state.lang));
    else if (f.sort === 'region') list = list.slice().sort((a, b) => a.region.localeCompare(b.region) || a.name.localeCompare(b.name, state.lang));
    else list = TG_RENDER.byFeatured(list);
    return list;
  }

  // Draws the first `shown` spots that match the filters; "Load more" adds the next ones.
  function drawSpots(cid, data, shown = TG_RENDER.COUNTRY_SPOT_PAGE) {
    const list = filterSpots(data), ctx = makeCtx(), grid = $('#spotGrid'), wrap = $('#spotMoreWrap');
    const cards = (from, to) => list.slice(from, to).map((s, i) => TG_RENDER.spotCard(ctx, cid, data, s, from + i)).join('');
    grid.innerHTML = list.length ? cards(0, shown) : `<div class="empty">🔍 ${t('common.noResults')}</div>`;
    $('#spotCount').textContent = `${list.length} / ${data.spots.length} ${t('common.spots')}`;
    const button = () => {
      wrap.innerHTML = list.length > shown ? `<button type="button" class="btn btn--ghost" id="spotMore">${t('common.loadMore', { n: list.length - shown })}</button>` : '';
    };
    button();
    wrap.onclick = (e) => {
      if (!e.target.closest('#spotMore')) return;
      const before = grid.children.length;
      grid.insertAdjacentHTML('beforeend', cards(shown, shown + TG_RENDER.COUNTRY_SPOT_MORE));
      shown += TG_RENDER.COUNTRY_SPOT_MORE;
      setViewState({ more: shown }); // so going back from a spot shows as many again
      // As in bindProvince: cards added by a click are shown without IntersectionObserver.
      Array.from(grid.children).slice(before).forEach((el) => el.classList.add('in'));
      button();
    };
    observeReveal();
  }

  function bindCountry(cid, data, restore) {
    drawSpots(cid, data, (restore && +restore.more) || undefined);
    $('#spotQ').addEventListener('input', (e) => { state.filters.q = e.target.value; drawSpots(cid, data); });
    $('#spotRegion').addEventListener('change', (e) => { state.filters.region = e.target.value; drawSpots(cid, data); });
    $('#spotSort').value = state.filters.sort;
    $('#spotSort').addEventListener('change', (e) => { state.filters.sort = e.target.value; drawSpots(cid, data); });
    $('#spotCats').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      state.filters.cat = b.dataset.cat;
      $$('#spotCats button').forEach((x) => x.classList.toggle('active', x === b));
      drawSpots(cid, data);
    });
    initMap('countryMap', cid, data, data.spots);
    initCounters();
    initSubnav();
  }

  /* ---------------- PROVINCE ---------------- */
  function bindProvince(cid, data, r, restore) {
    const ctx = makeCtx();
    const cards = $$('.district-card--clickable');
    if (cards.length) {
      // Recompute each district's spot list live from in-memory data rather than
      // trusting the (potentially very long) data-spot-ids HTML attribute baked
      // into the page — some mobile carriers' data-compression proxies have been
      // observed to mangle long attribute values, which silently emptied the
      // drawer for exactly the highest-count (longest-attribute) district card.
      const districts = TG_RENDER.provinceDistricts(data, r, t('province.otherPlaces', { name: r.name }));
      const byName = {};
      districts.forEach((d) => { byName[d.name] = d; });
      let openCard = null;
      let drawer = null;
      const close = () => {
        if (drawer) { drawer.remove(); drawer = null; }
        if (openCard) { openCard.classList.remove('district-card--selected'); openCard = null; }
        setViewState({ district: null });
      };
      cards.forEach((card) => {
        const activate = (quiet) => {
          const reopening = card === openCard;
          close();
          if (reopening) return;
          const d = byName[card.dataset.district];
          const list = d ? d.spots : [];
          drawer = document.createElement('div');
          drawer.className = 'district-drawer reveal in';
          drawer.innerHTML = `<div class="spot-grid">${list.map((s, i) => TG_RENDER.spotCard(ctx, cid, data, s, i)).join('')}</div>`;
          card.insertAdjacentElement('afterend', drawer);
          card.classList.add('district-card--selected');
          openCard = card;
          // Mark the drawer's own cards visible immediately rather than via
          // IntersectionObserver — on some WebKit builds (iOS Safari/Chrome)
          // the observer never delivers its initial callback for an element
          // that is already in the viewport when observe() is called (no
          // scroll happens to re-trigger it), which left the top/first
          // district card's drawer permanently invisible (opacity: 0).
          drawer.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
          // Remember the open governorate on this history entry, so going back
          // from one of its spots opens it again.
          setViewState({ district: card.dataset.district });
          if (quiet !== true) drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
        card._open = activate;
        card.addEventListener('click', activate);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
      });
      if (restore && restore.district) {
        const c = cards.find((x) => x.dataset.district === restore.district);
        if (c) c._open(true);
      }
      // Arriving from a governorate name on the country page: open its spots.
      const wanted = pendingDistrict || (!restore && location.hash.slice(1));
      const target = wanted && cards.find((x) => x.id === wanted);
      if (target) {
        target._open(true);
        target.parentElement.classList.add('in');
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
    // Large provinces render only the first page of spots server-side (see
    // PROVINCE_SPOT_PAGE in render.js) to keep the initial HTML small enough
    // that mobile data-compression proxies don't truncate the response. The
    // rest is appended here from the already-loaded in-memory data, so no
    // extra network request is needed.
    const moreBtn = document.getElementById('provinceLoadMore');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        setViewState({ more: true });
        const grid = document.getElementById('provinceSpotGrid');
        const shown = +moreBtn.dataset.shown || 0;
        const all = data.spots.filter((s) => s.region === moreBtn.dataset.region);
        const rest = all.slice(shown);
        const before = grid.children.length;
        grid.insertAdjacentHTML('beforeend', rest.map((s, i) => TG_RENDER.spotCard(ctx, cid, data, s, shown + i)).join(''));
        moreBtn.parentElement.remove();
        // See the comment in the district-drawer click handler above: don't
        // rely on IntersectionObserver for cards appended by a direct click.
        Array.from(grid.children).slice(before).forEach((el) => el.classList.add('in'));
      });
      if (restore && restore.more) moreBtn.click();
    }
    pendingDistrict = null;
  }

  /* ---------------- SPOT ---------------- */
  function bindSpot(cid, data, s) {
    initMap('spotMap', cid, data, [s], 9);
    const gal = media(cid, s.id).slice();
    bindSendPhoto(cid, s, gal);
    $$('[data-lb-index]').forEach((b) => b.addEventListener('click', () => openLightbox(gal, +b.dataset.lbIndex, s.name)));
    $$('.toc [data-to]').forEach((b) => b.addEventListener('click', () => {
      const el = document.getElementById(b.dataset.to); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
    }));
    const tocBtns = $$('.toc [data-to]');
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) tocBtns.forEach((b) => b.classList.toggle('active', b.dataset.to === e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    tocBtns.forEach((b) => { const el = document.getElementById(b.dataset.to); if (el) io.observe(el); });
    cleanup.push(() => io.disconnect());
  }

  /* ---------------- Tour planner page ---------------- */
  function plannerCtx(cid, data) {
    return { cid, data, P: store.planner[cid], G: store.planGuide[cid] || null, L: window.L || null, base: addBaseLayer, t, esc, cover, img, icon, toast, coverThumb: (c, id) => (media(c, id)[0] || {}).thumb || cover(c, id) };
  }
  async function bindPlanPage(cid, data) {
    const root = document.getElementById('plannerRoot'); if (!root || !window.TG_PLANNER) return;
    // The extra travel guide (weather, events, packing, driving...) loads only on this page
    const P = store.planner[cid];
    if (P && P.guide && !store.planGuide[cid]) {
      await loadScript(`/data/${cid}/plan-guide.js`);
      if (document.getElementById('plannerRoot') !== root) return; // user navigated away meanwhile
    }
    const ctx = plannerCtx(cid, data);
    ctx.onRender = observeReveal; ctx.onPlans = () => paintSaved();
    // Road map data (about 115 KB) loads only when someone plans by town and road
    ctx.roads = (store.roads || {})[cid] || null;
    ctx.loadRoads = async () => {
      const jobs = [];
      if (!window.TG_ROADS) jobs.push(loadScript('/js/roads.js'));
      if (!(store.roads || {})[cid]) jobs.push(loadScript(`/data/${cid}/roads.js`));
      await Promise.all(jobs);
      ctx.roads = (store.roads || {})[cid] || null;
      return !!(window.TG_ROADS && ctx.roads) && document.getElementById('plannerRoot') === root;
    };
    root.innerHTML = TG_PLANNER.render(ctx); TG_PLANNER.bind(ctx, root); observeReveal();
  }

  /* ---------------- Umrah Planner ---------------- */
  // Guide + planner in five languages: /<country>/umrah/ and /<country>/umrah/<lang>/.
  async function renderUmrah(app, ctx, cid, data, langPart) {
    const U = store.umrah[cid] || {};
    const jobs = [];
    if (!window.TG_UMRAH) jobs.push(loadScript('/js/umrah.js'));
    if (!U.core) jobs.push(loadScript(`/data/${cid}/umrah/core.js`));
    await Promise.all(jobs);
    const C = (store.umrah[cid] || {}).core;
    if (!C || !window.TG_UMRAH) throw new Error('notfound');
    const lang = langPart || 'en';
    if (!C.langs.some((l) => l.code === lang)) throw new Error('notfound');
    if (!store.umrah[cid].langs[lang]) await loadScript(`/data/${cid}/umrah/${lang}.js`);
    const L = store.umrah[cid].langs[lang];
    if (!L) throw new Error('notfound');
    const { title, html } = TG_UMRAH.renderPage(ctx, cid, data, C, L);
    mount(app, title, html);
    document.documentElement.lang = lang;
    const root = document.getElementById('umrahRoot');
    const uctx = Object.assign({}, ctx, { C, L, data, cid, toast, onRender: observeReveal });
    if (root) { root.innerHTML = TG_UMRAH.render(uctx); TG_UMRAH.bind(uctx, root); }
    TG_UMRAH.bindCounters(app);
    if (location.hash && !restoring) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 50); }
  }

  /* ---------------- Map (Leaflet) ---------------- */
  // Base map: OpenFreeMap vector tiles drawn with MapLibre, labels in English
  // (free, commercial use allowed, no key). Falls back to the standard OSM
  // tiles if WebGL or the scripts are not available.
  const ML_JS = 'https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.js';
  const ML_CSS = 'https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.css';
  const MLL_JS = 'https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js';
  const GL_STYLE = 'https://tiles.openfreemap.org/styles/liberty';
  const GL_ATTR = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> &copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  const EN_LABEL = ['coalesce', ...(state.lang === 'en' ? [] : [['get', 'name:' + state.lang]]), ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']];
  let glReady = null;
  function loadExt(src) {
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src; s.crossOrigin = ''; s.onload = () => resolve(true); s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }
  // Leaflet loads with the first country page, not with every page: the home page has no map.
  // Its stylesheet goes before ours, which overrides parts of it.
  let leafletReady = null;
  function loadLeaflet() {
    if (!leafletReady) {
      const base = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet';
      const css = new Promise((resolve) => {
        const l = document.createElement('link');
        l.rel = 'stylesheet'; l.href = base + '.css'; l.crossOrigin = ''; l.onload = l.onerror = resolve;
        document.head.insertBefore(l, document.querySelector('link[href^="/css/styles.css"]'));
      });
      leafletReady = Promise.all([loadExt(base + '.js'), css]);
    }
    return leafletReady;
  }
  function webglOk() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { return false; } }
  function loadGL() {
    if (glReady) return glReady;
    if (!webglOk()) return (glReady = Promise.resolve(false));
    glReady = (async () => {
      if (!document.querySelector('link[data-mlcss]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ML_CSS; l.crossOrigin = ''; l.dataset.mlcss = '1'; document.head.appendChild(l); }
      if (!window.maplibregl && !(await loadExt(ML_JS))) return false;
      if (!(window.L && L.maplibreGL) && !(await loadExt(MLL_JS))) return false;
      return !!(window.maplibregl && L.maplibreGL);
    })();
    return glReady;
  }
  // Runs fn once el is close to the screen, so a map further down the page
  // costs nothing (no MapLibre download, no tiles, no WebGL) until the
  // visitor scrolls towards it. Without IntersectionObserver it runs at once.
  function whenNear(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return null; }
    const io = new IntersectionObserver((ents) => {
      if (!ents.some((e) => e.isIntersecting)) return;
      io.disconnect(); fn();
    }, { rootMargin: '600px 0px' });
    io.observe(el);
    return io;
  }
  function addBaseLayer(map) {
    const io = whenNear(map.getContainer(), () => addBaseLayerNow(map));
    if (io) map.on('unload', () => io.disconnect()); // map removed before it was ever scrolled to
  }
  function addBaseLayerNow(map) {
    let base = null; // 'gl' or 'osm' once chosen
    const osm = () => { if (base === 'osm') return; base = 'osm'; L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: OSM_ATTR, className: 'tiles' }).addTo(map); };
    loadGL().then((ok) => {
      if (base || !map.getContainer().isConnected) return;
      if (!ok) return osm();
      let gl = null; let loaded = false; let tid = 0;
      const drop = () => { if (loaded || base === 'osm') return; clearTimeout(tid); try { if (gl) map.removeLayer(gl); } catch (_) { /* gone */ } base = null; osm(); };
      try {
        gl = L.maplibreGL({ style: GL_STYLE, attributionControl: { customAttribution: GL_ATTR } }).addTo(map);
        base = 'gl';
        const box = gl.getContainer && gl.getContainer(); if (box) box.classList.add('tiles');
        const m = gl.getMaplibreMap();
        const english = () => {
          try {
            (m.getStyle().layers || []).forEach((ly) => {
              if (ly.type !== 'symbol') return;
              const tf = m.getLayoutProperty(ly.id, 'text-field');
              if (tf && JSON.stringify(tf).includes('name')) m.setLayoutProperty(ly.id, 'text-field', EN_LABEL);
            });
          } catch (_) { /* keep the style's own labels */ }
        };
        const ready = () => { if (loaded) return; loaded = true; clearTimeout(tid); english(); };
        m.on('style.load', ready);
        if (m.isStyleLoaded && m.isStyleLoaded()) ready();
        m.on('error', drop);
        tid = setTimeout(drop, 10000); // style never arrived: use the plain tiles
      } catch (_) { drop(); }
    });
  }
  let maps = [];
  function initMap(elId, cid, data, spots, zoom) {
    const el = document.getElementById(elId);
    if (!el || !window.L) { if (el) el.innerHTML = `<div class="empty">${t('common.mapOffline')}</div>`; return; }
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const map = L.map(el, { scrollWheelZoom: false, attributionControl: true });
    addBaseLayer(map);
    const bounds = [];
    spots.forEach((s) => {
      const cat = data.categories[s.categories[0]] || { icon: '📍' };
      const m = L.marker(s.coords, { icon: L.divIcon({ className: 'pin', html: `<span><i>${cat.icon}</i></span>`, iconSize: [36, 36], iconAnchor: [18, 34] }) }).addTo(map);
      m.bindPopup(`<div class="popup">${img(cover(cid, s.id), s.name, '', '', 500)}<b>${esc(s.name)}</b><small>${esc(s.city)}</small>${spots.length > 1 ? `<a href="${U.spot(cid, s.id)}">${t('common.viewDetails')} ${LANG.dir === 'rtl' ? '←' : '→'}</a>` : `<a href="${mapsUrl(s.coords)}" target="_blank" rel="noopener">${t('common.openMap')} ${LANG.dir === 'rtl' ? '←' : '→'}</a>`}</div>`);
      bounds.push(s.coords);
    });
    if (spots.length === 1) map.setView(spots[0].coords, zoom || 10);
    else map.fitBounds(bounds, { padding: [30, 30] });
    el.addEventListener('click', () => map.scrollWheelZoom.enable(), { once: true });
    maps.push(map);
  }

  /* ---------------- Effects ---------------- */
  let revealIO;
  function observeReveal() {
    if (!revealIO) revealIO = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { threshold: 0.08 });
    $$('.reveal:not(.in)').forEach((el) => revealIO.observe(el));
    window.TG_REVEAL_READY = true; // reveal works, so the head script keeps the 'js' class (see index.html)
    paintSaved();
  }

  function initCounters() {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, dec = +el.dataset.dec || 0, compact = el.dataset.fmt === 'compact';
      const show = (v) => { el.textContent = compact ? (v >= 1e6 ? fmt(v / 1e6, 2) + t('common.millionShort') : fmt(Math.round(v))) : fmt(v, dec); };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return show(end);
      const t0 = performance.now(), dur = 1600;
      const step = (now) => { const p = Math.min(1, (now - t0) / dur); show(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.4 });
    $$('[data-count]').forEach((el) => io.observe(el));
    cleanup.push(() => io.disconnect());
  }

  function initSubnav() {
    const btns = $$('#subnav [data-jump]');
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) btns.forEach((b) => b.classList.toggle('active', 'sec-' + b.dataset.jump === e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    btns.forEach((b) => { const el = document.getElementById('sec-' + b.dataset.jump); if (el) io.observe(el); });
    cleanup.push(() => io.disconnect());
  }

  function jump(id) {
    const el = document.getElementById('sec-' + id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' });
  }

  /* ---------------- Lightbox ---------------- */
  const lb = { list: [], i: 0, title: '' };
  // ---- Visitor photos: show approved ones, and the "Send your photo" form ----
  function bindSendPhoto(cid, s, gal) {
    const cfg = window.TG_CONFIG.sendPhoto || {};
    if (!cfg.enabled) { $$('[data-send-photo]').forEach((b) => { const sec = b.closest('#b-gallery'); (sec && !sec.querySelector('.gallery') ? sec : b).remove(); }); return; }
    $$('[data-send-photo]').forEach((b) => b.addEventListener('click', () => openSendPhoto(cid, s)));
    const page = location.pathname;
    fetch(`${cfg.api}/approved?country=${encodeURIComponent(cid)}&spot=${encodeURIComponent(s.id)}`)
      .then((r) => (r.ok ? r.json() : { photos: [] }))
      .then((res) => {
        const list = (res && res.photos) || [];
        if (!list.length || location.pathname !== page) return;
        const start = gal.length;
        list.forEach((p) => gal.push(p));
        const imgTag = (p, i) => `<button class="gallery__item ${i === 0 ? 'gallery__item--wide' : ''}" data-lb-index="${i}" aria-label="${t('common.openPhoto', { n: i + 1 })}"><img src="/${esc(i === 0 ? p.src : p.thumb)}" alt="${esc(s.name)}" loading="lazy" decoding="async"></button>`;
        let grid = $('#b-gallery .gallery');
        if (!grid) {
          // Spot had no photo: use the first visitor photo as the page photo too.
          const bg = $('.hero--spot .hero__bg');
          if (bg) bg.innerHTML = `<img class="hero__img" src="/${esc(list[0].src)}" alt="${esc(s.name)}" decoding="async">`;
          const box = $('#visitorGallery');
          if (box) {
            const h2 = box.parentElement && box.parentElement.querySelector('h2');
            if (h2) h2.innerHTML = `${esc(t('spot.gallery'))} <small class="muted">${esc(t('common.photos', { n: gal.length }))}</small>`;
            box.outerHTML = `<div class="gallery"></div><p class="send-photo-line"><button class="link" type="button" data-send-photo>📷 ${esc(t('send.small'))}</button></p>`;
            $$('#b-gallery [data-send-photo]').forEach((b) => b.addEventListener('click', () => openSendPhoto(cid, s)));
          }
          grid = $('#b-gallery .gallery');
        }
        if (!grid) return;
        grid.insertAdjacentHTML('beforeend', list.map((p, k) => imgTag(p, start + k)).join(''));
        $$('#b-gallery [data-lb-index]').forEach((b, k) => { if (k >= start) b.addEventListener('click', () => openLightbox(gal, +b.dataset.lbIndex, s.name)); });
      })
      .catch(() => {});
  }

  let tsLoading = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve();
    if (!tsLoading) tsLoading = new Promise((res, rej) => {
      const sc = document.createElement('script');
      sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      sc.async = true; sc.onload = () => res(); sc.onerror = () => { tsLoading = null; rej(new Error('turnstile')); };
      document.head.appendChild(sc);
    });
    return tsLoading;
  }

  // Shrinks the photo in the browser to a JPEG. Drawing it on a canvas also
  // drops EXIF data such as the GPS location of the phone.
  function shrinkPhoto(file, max, quality) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
        const w = Math.round(im.naturalWidth * k), h = Math.round(im.naturalHeight * k);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h);
        URL.revokeObjectURL(u);
        c.toBlob((b) => (b ? res({ blob: b, w, h, srcW: im.naturalWidth, srcH: im.naturalHeight }) : rej(new Error('encode'))), 'image/jpeg', quality);
      };
      im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('type')); };
      im.src = u;
    });
  }

  function openSendPhoto(cid, s) {
    const cfg = window.TG_CONFIG.sendPhoto || {};
    const old = $('#sendPhotoModal'); if (old) old.remove();
    document.body.insertAdjacentHTML('beforeend', `
      <div class="sp-modal" id="sendPhotoModal" role="dialog" aria-modal="true" aria-labelledby="spTitle">
        <div class="sp-modal__box glass-card">
          <button class="sp-modal__x" type="button" data-sp-close aria-label="${esc(t('send.close'))}">×</button>
          <h3 id="spTitle">📷 ${esc(t('send.title'))}</h3>
          <p class="muted small">${esc(t('send.of', { place: s.name }))}</p>
          <form class="sp-form" novalidate>
            <label class="sp-file"><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" hidden>
              <span class="sp-file__btn btn btn--ghost btn--block">${esc(t('send.pick'))}</span>
              <img class="sp-file__preview" alt="" hidden>
            </label>
            <p class="muted small">${esc(t('send.pickHint'))}</p>
            <label class="sp-field"><span>${esc(t('send.name'))}</span><input type="text" name="credit" maxlength="60" placeholder="${esc(t('send.namePh'))}" autocomplete="name"></label>
            <input type="text" name="website" tabindex="-1" autocomplete="off" class="sp-hp" aria-hidden="true">
            <label class="sp-check"><input type="checkbox" name="consent" value="yes"> <span>${esc(t('send.consent'))}</span></label>
            <p class="muted small">${esc(t('send.note'))}</p>
            <div class="sp-ts"></div>
            <p class="sp-msg" role="status" aria-live="polite"></p>
            <div class="btn-row">
              <button class="btn btn--primary" type="submit">${esc(t('send.submit'))}</button>
              <button class="btn btn--ghost" type="button" data-sp-close>${esc(t('send.cancel'))}</button>
            </div>
          </form>
        </div>
      </div>`);
    const modal = $('#sendPhotoModal');
    const form = modal.querySelector('form');
    const msg = modal.querySelector('.sp-msg');
    const fileIn = form.querySelector('input[type=file]');
    const prev = form.querySelector('.sp-file__preview');
    const close = () => { modal.remove(); document.body.classList.remove('locked'); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('locked');
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-sp-close]')) close(); });
    const say = (k, ok) => { msg.textContent = t(k); msg.classList.toggle('sp-msg--ok', !!ok); };
    let widget = null;
    loadTurnstile().then(() => {
      if (!document.body.contains(modal)) return;
      widget = window.turnstile.render(modal.querySelector('.sp-ts'), { sitekey: cfg.turnstileSiteKey, action: 'send-photo', theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light' });
    }).catch(() => say('send.errGeneric'));
    fileIn.addEventListener('change', () => {
      const f = fileIn.files[0]; msg.textContent = '';
      if (!f) { prev.hidden = true; return; }
      const u = URL.createObjectURL(f); prev.onload = () => URL.revokeObjectURL(u); prev.src = u; prev.hidden = false;
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = fileIn.files[0];
      if (!f) return say('send.errPick');
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return say('send.errType');
      if (f.size > 20 * 1024 * 1024) return say('send.errBig');
      if (!form.consent.checked) return say('send.errConsent');
      const token = widget != null && window.turnstile ? window.turnstile.getResponse(widget) : '';
      if (!token) return say('send.errBot');
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = t('send.sending'); msg.textContent = '';
      try {
        const full = await shrinkPhoto(f, 1600, 0.82);
        if (Math.max(full.srcW, full.srcH) < 500) throw new Error('small');
        const thumb = await shrinkPhoto(f, 640, 0.78);
        const fd = new FormData();
        fd.append('country', cid); fd.append('spot', s.id); fd.append('spotName', s.name);
        fd.append('credit', form.credit.value.trim()); fd.append('consent', 'yes'); fd.append('website', form.website.value);
        fd.append('cf-turnstile-response', token);
        fd.append('full', full.blob, 'photo.jpg'); fd.append('thumb', thumb.blob, 'thumb.jpg');
        const r = await fetch(`${cfg.api}/submit`, { method: 'POST', body: fd });
        const out = await r.json().catch(() => ({}));
        if (r.ok && out.ok) {
          form.innerHTML = `<p class="sp-msg sp-msg--ok">✅ ${esc(t('send.thanks'))}</p><div class="btn-row"><button class="btn btn--primary" type="button" data-sp-close>${esc(t('send.close'))}</button></div>`;
          return;
        }
        const map = { bot_check: 'send.errBot', limit: 'send.errLimit', too_big: 'send.errBig', not_photo: 'send.errType', size: 'send.errSmall', consent: 'send.errConsent' };
        say(map[out.error] || 'send.errGeneric');
      } catch (err) {
        say(err && err.message === 'small' ? 'send.errSmall' : err && err.message === 'type' ? 'send.errType' : 'send.errGeneric');
      }
      if (document.body.contains(form)) {
        btn.disabled = false; btn.textContent = t('send.submit');
        if (widget != null && window.turnstile) window.turnstile.reset(widget);
      }
    });
  }

  function openLightbox(list, i, title) { Object.assign(lb, { list, i, title }); $('#lightbox').hidden = false; document.body.classList.add('locked'); showLb(); }
  function showLb() {
    const g = lb.list[lb.i]; if (!g) return;
    const full = /^(https?:)?\//.test(g.src) ? g.src : '/' + g.src;
    $('#lbImg').src = full; $('#lbImg').alt = lb.title;
    $('#lbImg').onerror = function () { this.onerror = null; this.src = full; };
    $('#lbCap').innerHTML = `<span>${lb.i + 1} / ${lb.list.length}</span> ${g.caption ? `<b>${esc(g.caption)}</b> · ` : ''}${g.credit ? esc(g.credit) + ' · ' : ''}${g.license ? esc(g.license) + ' · ' : ''}${g.page ? `<a href="${esc(g.page)}" target="_blank" rel="noopener">${t('common.source')}</a>` : ''}`;
  }
  function closeLb() { $('#lightbox').hidden = true; document.body.classList.remove('locked'); }
  function lbPrev() { lb.i = (lb.i - 1 + lb.list.length) % lb.list.length; showLb(); }
  function lbNext() { lb.i = (lb.i + 1) % lb.list.length; showLb(); }
  (function () {
    let sx = 0, sy = 0, tracking = false;
    const fig = $('.lightbox__figure');
    if (!fig) return;
    fig.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    fig.addEventListener('touchend', (e) => {
      if (!tracking) return; tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { dx < 0 ? lbNext() : lbPrev(); }
    }, { passive: true });
  })();
  $('#lightbox').addEventListener('click', (e) => {
    const a = e.target.closest('[data-lb]');
    if (a) { const k = a.dataset.lb; if (k === 'close') closeLb(); if (k === 'prev') lbPrev(); if (k === 'next') lbNext(); }
    else if (e.target.id === 'lightbox') closeLb();
  });

  /* ---------------- Search palette ---------------- */
  async function openSearch() {
    $('#searchModal').hidden = false; document.body.classList.add('locked');
    const inp = $('#searchInput'); inp.value = ''; setTimeout(() => inp.focus(), 30);
    await Promise.all(CFG.countries.filter((c) => c.status === 'live').map((c) => loadCountry(c.id)));
    runSearch('');
  }
  function closeSearch() { $('#searchModal').hidden = true; document.body.classList.remove('locked'); }
  function runSearch(q) {
    q = plain(q);
    const out = [];
    const collect = (near) => CFG.countries.filter((c) => c.status === 'live').forEach((c) => {
      const d = store.countries[c.id + ':' + dataLang(c.id)] || store.countries[c.id + ':en']; if (!d) return;
      d.spots.forEach((s) => {
        const r = d.regions.find((x) => x.id === s.region) || {};
        const hay = [s.name, s.nativeName, s.city, r.name, s.tagline, d.name].join(' ');
        if (near ? spellMatch(s, [r.name, d.name], near) : !q || plain(hay).includes(q)) out.push({ c, d, s, r });
      });
      if (!near) d.regions.forEach((r) => { if (q && plain(r.name + ' ' + r.capital + (state.lang === 'en' ? '' : ' ' + r.nativeName)).includes(q)) out.unshift({ c, d, region: r }); });
    });
    collect(null);
    spellQueries(q).forEach((w) => { if (!out.length) collect(w); });
    $('#searchResults').innerHTML = out.slice(0, 40).map((o, i) => o.region
      ? `<li><a href="${U.country(o.c.id)}" data-region-jump="${o.region.id}" class="${i === 0 ? 'hl' : ''}"><span class="sr__thumb">🗺️</span><span><b>${esc(o.region.name)}</b><small>${rlab(o.d)} · ${esc(o.d.name)}</small></span></a></li>`
      : `<li><a href="${U.spot(o.c.id, o.s.id)}" class="${i === 0 ? 'hl' : ''}"><span class="sr__thumb">${img(cover(o.c.id, o.s.id), '', '', '', 330)}</span><span><b>${esc(o.s.name)}</b><small>${esc(o.s.city)} · ${esc(o.r.name)} · ${o.c.flag}</small></span></a></li>`).join('')
      || `<li class="empty">${t('common.noResults')}</li>`;
  }
  $('#searchInput').addEventListener('input', (e) => runSearch(e.target.value));
  $('#searchInput').addEventListener('keydown', (e) => {
    const items = $$('#searchResults a'); let i = items.findIndex((a) => a.classList.contains('hl'));
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (i >= 0) items[i].classList.remove('hl');
      i = e.key === 'ArrowDown' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1);
      if (items[i]) { items[i].classList.add('hl'); items[i].scrollIntoView({ block: 'nearest' }); }
    } else if (e.key === 'Enter' && items[i]) { items[i].click(); }
  });
  $('#searchResults').addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.regionJump) { state.filters = { ...state.filters, region: a.dataset.regionJump, q: '', cat: 'all' }; pendingJump = 'spots'; }
    closeSearch();
  });
  $('#searchModal').addEventListener('click', (e) => { if (e.target.dataset.close !== undefined) closeSearch(); });

  /* ---------------- Global events ---------------- */
  // Clean-URL (History API) navigation: every internal <a href="/..."> is
  // intercepted and routed client-side instead of causing a full reload.
  // Pre-rendered pages at that exact path still exist (built by
  // tools/build.js), so direct loads, reloads and crawlers all get real HTML
  // without depending on this handler running first.
  // Each history entry keeps how its page looked (scroll position, open
  // governorate), so Back returns to the same place instead of the top.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function setViewState(patch) {
    try { history.replaceState(Object.assign({}, history.state, patch), ''); } catch (_) {}
  }
  let scrollSaveTimer = null;
  function saveScrollSoon() {
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => setViewState({ y: Math.round(scrollY) }), 200);
  }
  function navigateTo(path, viaCrumb) {
    clearTimeout(scrollSaveTimer);
    setViewState({ y: Math.round(scrollY) });
    if (location.pathname + location.search === path) { route(); return; }
    // A breadcrumb link to the page we just came from works like Back.
    if (viaCrumb && history.state && history.state.from === path) { history.back(); return; }
    history.pushState({ from: location.pathname + location.search }, '', path);
    route();
  }
  let pendingJump = null;
  let pendingDistrict = null; // anchor of the governorate to open on the next province page
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const bm = e.target.closest('[data-bookmark]');
    if (bm) { e.preventDefault(); e.stopPropagation(); toggleSaved(bm.dataset.bookmark); return; }
    if (e.target.closest('[data-saved-open]')) { openSavedDrawer(); return; }
    if (e.target.closest('[data-saved-close]') || e.target === $('#savedDrawer')) { closeSavedDrawer(); return; }
    const j = e.target.closest('[data-jump]');
    if (j) {
      e.preventDefault();
      const target = j.getAttribute('href');
      if (target && location.pathname !== target) { pendingJump = j.dataset.jump; navigateTo(target); } else jump(j.dataset.jump);
      document.body.classList.remove('menu-open');
    } else {
      const a = e.target.closest('a[href]');
      if (a && a.hasAttribute('data-plan-link')) return; // the browser opens saved plans itself
      if (a && a.target !== '_blank' && a.origin === location.origin && TG_RENDER.pathLang(CFG, a.pathname) !== state.lang) return; // so does a page in another language
      // In-page links (#section): scroll there without a history entry, because
      // a fragment change fires popstate, which would redraw the page.
      if (a && /^#[\w-]+$/.test(a.getAttribute('href'))) {
        const el = document.getElementById(a.getAttribute('href').slice(1));
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        return;
      }
      if (a && a.target !== '_blank' && !a.hasAttribute('download') && a.origin === location.origin && !/^#/.test(a.getAttribute('href'))) {
        e.preventDefault();
        pendingDistrict = a.hash.startsWith('#d-') ? a.hash.slice(1) : null;
        navigateTo(a.pathname + a.search, !!a.closest('.crumbs'));
        document.body.classList.remove('menu-open');
      }
    }
    if (e.target.closest('[data-open-search]')) openSearch();
    const lb2 = e.target.closest('.lang__btn');
    if (lb2) { const open = $('#langSwitcher').classList.toggle('open'); lb2.setAttribute('aria-expanded', open); }
    else if (!e.target.closest('.lang')) $('#langSwitcher').classList.remove('open');
    const grp = $('#navCountries'), gb = e.target.closest('.nav__group-btn');
    if (grp) { const open = gb ? !grp.classList.contains('open') : false; grp.classList.toggle('open', open); $('.nav__group-btn', grp).setAttribute('aria-expanded', open); }
    if (e.target.closest('[data-share]')) {
      copyText(location.origin + location.pathname);
    }
    if (e.target.closest('#navLinks a')) document.body.classList.remove('menu-open');
  });
  document.addEventListener('keydown', (e) => {
    const grp = e.key === 'Escape' && $('#navCountries.open');
    if (grp) { grp.classList.remove('open'); const b = $('.nav__group-btn', grp); b.setAttribute('aria-expanded', 'false'); b.focus(); }
  });
  $('#searchBtn').addEventListener('click', openSearch);
  $('#burgerBtn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('tg-theme', next); } catch (_) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = next === 'dark' ? '#0b1220' : '#f7f3ec';
    $('#themeBtn').blur();
  });
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSearch(); closeLb(); }
    if (!$('#lightbox').hidden) { if (e.key === 'ArrowRight') $('[data-lb="next"]').click(); if (e.key === 'ArrowLeft') $('[data-lb="prev"]').click(); }
    if ((e.key === '/' || (e.key === 'k' && (e.ctrlKey || e.metaKey))) && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });
  // Pages with no photo hero (About, Contact, legal pages, 404) sit on a light
  // background, so the menu needs its solid style there from the start.
  const setNav = () => $('#nav').classList.toggle('nav--solid', scrollY > 40 || !document.querySelector('#app .hero'));
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - innerHeight;
      $('#scrollProgress').style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      setNav();
      saveScrollSoon();
      $('#toTop').classList.toggle('show', scrollY > 800);
      document.body.classList.remove('menu-open');
      const bg = $('.hero__img'); if (bg && scrollY < innerHeight) bg.style.transform = `translateY(${scrollY * 0.3}px) scale(1.08)`;
      ticking = false;
    });
  }, { passive: true });

  function toast(msg) {
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el); setTimeout(() => el.classList.add('show'), 10);
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 1800);
  }

  /* ---------------- Router ---------------- */
  // Clean-path router (History API). Every route here has a matching static
  // page generated by tools/build.js at the exact same path, so this is pure
  // client-side hydration/re-render, not the only way the content is served.
  // The build pre-renders every page, so on the first visit the content is
  // already on screen. Keep it there while the country data loads, and when
  // the page is redrawn with that data, show it at once and keep the scroll.
  let firstRoute = true;
  let hydrating = false;
  let popped = false;
  let restoring = null;
  // On that first render the new markup is normally identical to the
  // pre-rendered page, so the page already on screen is kept (only handlers
  // are bound to it) instead of being rebuilt. Anything else (a page
  // whose markup differs, later in-app navigation) is rendered from scratch.
  let prerendered = null; // #app markup as the page was served, set once below
  function keepPrerendered(app, html) {
    const pre = prerendered; prerendered = null;
    if (pre === null) return false;
    const tpl = document.createElement('template');
    tpl.innerHTML = html; // same parser and serializer as the snapshot
    if (tpl.innerHTML.trim() !== pre) return false;
    // Form fields start empty in a fresh render; match that here.
    app.querySelectorAll('input, textarea').forEach((el) => {
      if (el.type === 'checkbox' || el.type === 'radio') el.checked = el.defaultChecked; else el.value = el.defaultValue;
    });
    app.querySelectorAll('option').forEach((o) => { o.selected = o.defaultSelected; });
    return true;
  }
  function mount(app, title, html) {
    document.title = title;
    const kept = hydrating && keepPrerendered(app, html);
    if (hydrating) window.TG_HYDRATE = kept ? 'kept' : 'replaced'; // for testing
    if (!kept) app.innerHTML = html;
    if (hydrating || restoring) {
      const els = $$('#app .reveal');
      // A fresh render shows these at once; a kept page must not fade them in instead.
      if (kept) els.forEach((el) => { el.style.transition = 'none'; });
      els.forEach((el) => el.classList.add('in'));
      if (kept) { void app.offsetHeight; els.forEach((el) => { el.style.removeProperty('transition'); }); }
    } else window.scrollTo(0, 0);
  }
  // Long text for one spot (overview, history, how to get there, tips) lives
  // in its own small file on the live site, so the country file stays light.
  async function loadSpotDetail(cid, s) {
    if (!s._lite) return;
    try {
      const lang = store.countries[cid + ':' + dataLang(cid)] ? dataLang(cid) : 'en';
      const res = await fetch(`/data/${cid}/${lang}/spots/${encodeURIComponent(s.id)}.json?v=202701021800`);
      if (!res.ok) throw new Error(res.status);
      Object.assign(s, await res.json());
    } catch (_) {
      ['overview', 'history', 'tips'].forEach((f) => { if (!s[f]) s[f] = []; });
      if (!s.gettingThere) s.gettingThere = {};
    }
    delete s._lite;
  }
  function copyText(text) {
    const done = () => toast(t('common.copied'));
    const old = () => { // browsers without clipboard access
      const ta = document.createElement('textarea');
      ta.value = text; ta.readOnly = true; ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
      if (ok) done(); else window.prompt(t('common.copyLink'), text);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old); else old();
  }
  // Pages open without a reload, so the page's own address in <head> has to follow.
  // iPhone's Share > Copy uses it: left behind, it gave the address of the first page opened.
  function syncAddress() {
    const c = $('link[rel="canonical"]'); if (!c) return;
    const url = new URL(location.pathname.replace(/\/?$/, '/'), c.href).href;
    c.href = url;
    const og = $('meta[property="og:url"]'); if (og) og.content = url;
  }
  let cleanup = [];
  let lastCountry = null;
  async function route() {
    cleanup.forEach((f) => f()); cleanup = [];
    maps.forEach((m) => m.remove()); maps = [];
    syncAddress();
    const app = $('#app');
    hydrating = firstRoute && !!app.firstElementChild && !app.querySelector(':scope > .loader');
    const st = history.state;
    restoring = (popped || firstRoute) && st && (st.y != null || st.district || st.more) ? st : null;
    popped = false;
    firstRoute = false;
    const parts = location.pathname.replace(/^\/|\/$/g, '').split('/').filter(Boolean);
    if (parts[0] === state.lang) parts.shift(); // /ar/...
    try {
      if (parts[0] === 'about') {
        renderChrome(null);
        const { title, html } = TG_RENDER.renderAbout(makeCtx());
        mount(app, title, html);
      } else if (LEGAL_PAGES[parts[0]]) {
        renderChrome(null);
        const { title, html } = TG_RENDER.renderLegal(makeCtx(), LEGAL_PAGES[parts[0]]);
        mount(app, title, html);
      } else if (parts[0] && CFG.countries.find((c) => c.id === parts[0] && c.status === 'live')) {
        const cid = parts[0];
        renderChrome(cid);
        if (!store.countries[cid + ':' + dataLang(cid)] && !hydrating) app.innerHTML = '<div class="loader"><span></span></div>';
        const [data] = await Promise.all([loadCountry(cid), loadLeaflet()]);
        if (!data) throw new Error('notfound');
        renderChrome(cid); // again: the Tour Plan link depends on plan.js, which has only just loaded
        if (cid !== lastCountry && !pendingJump) state.filters = { q: '', region: 'all', cat: 'all', sort: 'featured', view: 'grid' };
        lastCountry = cid;
        const ctx = makeCtx();
        if (parts[1] === 'umrah' && (CFG.countries.find((c) => c.id === cid) || {}).umrah) {
          await renderUmrah(app, ctx, cid, data, parts[2]);
        } else if (parts[1] === 'plan') {
          const { title, html } = TG_RENDER.renderPlanPage(ctx, cid, data, false);
          mount(app, title, html); bindPlanPage(cid, data);
        } else if (parts[1] && data.regions.some((r) => r.id === parts[1])) {
          const r = data.regions.find((x) => x.id === parts[1]);
          const { title, html } = TG_RENDER.renderProvince(ctx, cid, data, r);
          mount(app, title, html); observeReveal();
          bindProvince(cid, data, r, restoring);
        } else if (parts[1]) {
          const s = data.spots.find((x) => x.id === parts[1]); if (!s) throw new Error('notfound');
          await loadSpotDetail(cid, s);
          const { title, html } = TG_RENDER.renderSpot(ctx, cid, data, s);
          mount(app, title, html); bindSpot(cid, data, s);
        } else {
          const { title, html } = TG_RENDER.renderCountry(ctx, cid, data);
          mount(app, title, html); bindCountry(cid, data, restoring);
        }
      } else if (parts.length === 0) {
        renderChrome(null);
        if (!(store.home || {})[state.lang]) await loadScript(`/data/home/${state.lang}.js`);
        // Without that file, keep the page as it was served.
        if (hydrating && !(store.home || {})[state.lang]) { observeReveal(); setNav(); return; }
        const { title, html } = TG_RENDER.renderHome(makeCtx());
        mount(app, title, html);
      } else {
        throw new Error('notfound');
      }
    } catch (err) {
      console.error(err);
      const nf = TG_RENDER.renderNotFound(makeCtx());
      document.title = nf.title;
      app.innerHTML = nf.html;
    }
    $$('#navLinks a').forEach((a) => a.classList.toggle('active', !a.dataset.jump && (location.pathname + '/').startsWith(a.getAttribute('href')) && (a.getAttribute('href') !== U.home() || parts.length === 0)));
    observeReveal();
    if (restoring && restoring.y != null) {
      const y = restoring.y;
      window.scrollTo(0, y);
      requestAnimationFrame(() => { if (Math.abs(scrollY - y) > 2) window.scrollTo(0, y); });
    }
    restoring = null;
    setNav();
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', { page_title: document.title, page_location: location.href, page_path: location.pathname + location.search });
    }
    if (pendingJump) { const j = pendingJump; pendingJump = null; setTimeout(() => jump(j), 120); }
  }

  window.addEventListener('popstate', () => { clearTimeout(scrollSaveTimer); popped = true; route(); });
  { const app = $('#app'); if (app && app.firstElementChild && !app.querySelector(':scope > .loader')) prerendered = app.innerHTML.trim(); }
  observeReveal(); // show the pre-rendered page straight away
  route();
})();
