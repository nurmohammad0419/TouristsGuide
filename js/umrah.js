/* GoSpotGuide — Umrah Planner and guide.
 * Pages: /<country>/umrah/ (English) and /<country>/umrah/<lang>/ (bn, ur, hi, ar).
 * Data: data/<country>/umrah/core.js (places, routes, prices, duas in Arabic) and
 *       data/<country>/umrah/<lang>.js (all words for one language).
 * renderPage() builds the static guide (also used by tools/build.js in Node);
 * render()/bind() run the interactive planner and the tawaf/sa'i counters in the browser.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TG_UMRAH = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  // Small markup for our own text: **bold** and [words](https://link).
  function md(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s]*|#[\w-]+)\)/g, (m, txt, href) => {
        const ext = /^https:/.test(href);
        return `<a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${txt}</a>`;
      });
  }
  const fill = (str, vars) => String(str == null ? '' : str).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? vars[k] : m));

  // A list of blocks: "text" -> paragraph, {h}, {ul}, {ol}, {note}, {warn}.
  function blocks(list) {
    return (list || []).map((b) => {
      if (typeof b === 'string') return `<p>${md(b)}</p>`;
      if (b.h) return `<h3>${md(b.h)}</h3>`;
      if (b.ul) return `<ul class="ticks">${b.ul.map((x) => `<li>${md(x)}</li>`).join('')}</ul>`;
      if (b.ol) return `<ol class="uol">${b.ol.map((x) => `<li>${md(x)}</li>`).join('')}</ol>`;
      if (b.note) return `<div class="callout">${md(b.note)}</div>`;
      if (b.warn) return `<div class="callout callout--warn">${md(b.warn)}</div>`;
      return '';
    }).join('');
  }

  const pageUrl = (cid, code) => `/${cid}/umrah/${code && code !== 'en' ? code + '/' : ''}`;

  function duaCard(C, L, id) {
    const d = C.duas[id], w = L.duas[id];
    if (!d || !w) return '';
    return `<div class="udua"><div class="udua__head"><b>${esc(w.t)}</b>${w.when ? `<small>${md(w.when)}</small>` : ''}</div>
      <p class="udua__ar" lang="ar" dir="rtl">${esc(d.ar)}</p>
      ${w.tr ? `<p class="udua__tr">${esc(w.tr)}</p>` : ''}
      ${w.m ? `<p class="udua__m">${md(w.m)}</p>` : ''}
      <small class="udua__src">${esc(L.ui.source)}: ${esc(d.src)}</small></div>`;
  }

  function counter(kind, L) {
    const lab = (i) => kind === 'tawaf' ? fill(L.counter.round, { n: i }) : `${fill(L.counter.lap, { n: i })} · ${i % 2 ? L.counter.safaMarwa : L.counter.marwaSafa}`;
    return `<div class="ucount" data-ucount="${kind}">
      <div class="ucount__head"><b>${esc(kind === 'tawaf' ? L.counter.tawaf : L.counter.sai)}</b><span class="ucount__n" data-ucount-n>0 / 7</span></div>
      <div class="ucount__grid">${[1, 2, 3, 4, 5, 6, 7].map((i) => `<label class="ucount__box"><input type="checkbox" data-ucount-i="${i}"><span><i>${i}</i><small>${esc(lab(i))}</small></span></label>`).join('')}</div>
      <div class="ucount__foot"><span class="ucount__done" data-ucount-done hidden>✅ ${esc(kind === 'tawaf' ? L.counter.tawafDone : L.counter.saiDone)}</span><button type="button" class="btn btn--ghost btn--sm" data-ucount-reset>↺ ${esc(L.counter.reset)}</button></div>
    </div>`;
  }

  function spotList(ctx, cid, data, ids) {
    const { url, img, cover } = ctx;
    return `<div class="uspots">${ids.map((id) => data.spots.find((s) => s.id === id)).filter(Boolean).map((s) => `
      <a class="uspot" href="${url.spot(cid, s.id)}">${img(cover(cid, s.id), s.name, 'uspot__img', '', 320)}<span><b>${esc(s.name)}</b><small>${esc(s.city)}</small></span></a>`).join('')}</div>`;
  }

  function miqatTable(C, L, ctx, cid) {
    return `<div class="utable"><table><thead><tr><th>${esc(L.ui.thMiqat)}</th><th>${esc(L.ui.thWho)}</th><th>${esc(L.ui.thKm)}</th></tr></thead><tbody>
      ${C.miqatOrder.map((k) => { const m = C.miqats[k], w = L.miqat[k]; return `<tr><td><b>${esc(w.name)}</b>${L.code === 'ar' ? '' : `<small lang="ar" dir="rtl">${esc(m.ar)}</small>`}${m.maps ? ` <a href="${m.maps}" target="_blank" rel="noopener">📍 ${esc(L.ui.openMap)}</a>` : ''}</td><td>${md(w.who)}</td><td>${esc(m.km)}</td></tr>`; }).join('')}
    </tbody></table></div>`;
  }

  function routeTable(C, L) {
    return `<div class="utable"><table><thead><tr><th>${esc(L.ui.thFrom)}</th><th>${esc(L.ui.thRoad)}</th><th>${esc(L.ui.thMiqat)}</th></tr></thead><tbody>
      ${C.cityOrder.map((cityId) => {
        const c = C.cities[cityId];
        const rows = c.road.map((r, i) => `<tr>${i === 0 ? `<td rowspan="${c.road.length + (c.fly ? 1 : 0)}"><b>${esc(L.cities[cityId])}</b></td>` : ''}<td>${md(L.roads[r.id])}</td><td><b>${esc(L.miqat[r.miqat].name)}</b></td></tr>`);
        if (c.fly) rows.push(`<tr><td>✈️ ${md(L.roads.flight)}</td><td>${esc(fill(L.ui.planeLine, { m: L.miqat[c.fly].name }))}</td></tr>`);
        return rows.join('');
      }).join('')}
    </tbody></table></div>`;
  }

  /* ---------------- Static page (guide) ---------------- */
  function renderPage(ctx, cid, data, C, L) {
    const { url, img, cover } = ctx;
    const code = L.code;
    const langBar = `<nav class="ulang" aria-label="${esc(L.ui.language)}">${C.langs.map((l) => `<a href="${pageUrl(cid, l.code)}" hreflang="${l.code}" lang="${l.code}" class="${l.code === code ? 'on' : ''}" ${l.code === code ? 'aria-current="page"' : ''}>${esc(l.label)}</a>`).join('')}</nav>`;
    const toc = ['plan', 'steps', 'miqat', 'prepare', 'madinah', 'ziyarat', 'crowds', 'care', 'women', 'emergency', 'travel', 'sources'];
    const sec = (id, icon, body) => `<section class="usec" id="${id}"><h2>${icon} ${esc(L.toc[id])}</h2>${body}</section>`;
    const G = L.guide;

    const steps = `${blocks(G.stepsIntro)}
      ${L.steps.map((st, i) => `<div class="ustep"><div class="ustep__num">${i + 1}</div><div class="ustep__body"><h3>${esc(st.t)}</h3>${blocks(st.body)}
        ${(st.duas || []).map((d) => duaCard(C, L, d)).join('')}
        ${st.counter ? counter(st.counter, L) : ''}</div></div>`).join('')}`;

    const emergency = `${blocks(G.emergencyIntro)}
      <div class="uphones">${C.emergency.map((e) => `<a class="uphone" href="tel:${e.n}"><b>${e.n}</b><small>${esc(L.emergency[e.k])}</small></a>`).join('')}</div>
      ${blocks(G.emergency)}`;

    const ziyarat = `${blocks(G.ziyaratIntro)}
      <h3>🕋 ${esc(L.ui.makkah)}</h3>${spotList(ctx, cid, data, C.ziyarat.makkah)}
      <h3>🕌 ${esc(L.ui.madinah)}</h3>${spotList(ctx, cid, data, C.ziyarat.madinah)}
      <h3>🧭 ${esc(L.ui.nearby)}</h3>${spotList(ctx, cid, data, C.ziyarat.nearby)}`;

    const prepare = `${blocks(G.prepare)}
      <div class="ucols"><div><h3>✈️ ${esc(L.ui.listAbroad)}</h3><ul class="plist plist--check">${L.checklist.abroad.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>
      <div><h3>🏠 ${esc(L.ui.listRes)}</h3><ul class="plist plist--check">${L.checklist.res.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>
      <div><h3>🎒 ${esc(L.ui.listPack)}</h3><ul class="plist plist--check">${L.checklist.pack.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div></div>
      ${blocks(G.budget)}`;

    const miqat = `${blocks(G.miqatIntro)}${miqatTable(C, L, ctx, cid)}
      <h3>🚗 ${esc(L.ui.routesTitle)}</h3>${blocks(G.routesIntro)}${routeTable(C, L)}
      ${blocks(G.miqat)}`;

    const sources = `<p>${esc(fill(L.ui.reviewed, { date: C.reviewed }))}</p><ul class="usources">${C.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join('')}</ul>
      ${L.translationNote ? `<div class="callout">${md(L.translationNote)}</div>` : ''}`;

    const hero = `
      <section class="hero hero--plan hero--umrah">
        <div class="hero__bg">${img(cover(cid, 'masjid-al-haram') || data.heroImage, L.meta.h1, 'hero__img', 'loading="eager" fetchpriority="high"')}</div>
        <div class="hero__shade"></div>
        <div class="container hero__content">
          <nav class="crumbs reveal"><a href="${url.home()}">${esc(L.ui.home)}</a><span>/</span><a href="${url.country(cid)}">${esc(L.ui.country)}</a><span>/</span><span>${esc(L.meta.crumb)}</span></nav>
          <span class="eyebrow reveal">🕋 ${esc(L.meta.eyebrow)}</span>
          <h1 class="hero__title reveal">${esc(L.meta.h1)}</h1>
          <p class="hero__sub reveal">${esc(L.meta.sub)}</p>
        </div>
      </section>`;

    const html = `${hero}
      <div class="umrah" lang="${code}" dir="${L.dir}">
      <section class="section usection"><div class="container">
        ${langBar}
        <div class="uintro">${blocks(L.intro)}<div class="callout">${md(L.disclaimer)}</div></div>
        <nav class="utoc" aria-label="${esc(L.ui.contents)}">${toc.map((k) => `<a href="#${k}">${esc(L.toc[k])}</a>`).join('')}</nav>
        <section class="usec" id="plan"><h2>🗓️ ${esc(L.toc.plan)}</h2><p>${md(L.ui.planIntro)}</p><div id="umrahRoot" class="uplanner"><noscript><p>${esc(L.ui.noscript)}</p></noscript></div></section>
        ${sec('steps', '🕋', steps)}
        ${sec('miqat', '🧭', miqat)}
        ${sec('prepare', '🧳', prepare)}
        ${sec('madinah', '🕌', blocks(G.madinah) + duaCard(C, L, 'salam') + duaCard(C, L, 'baqi'))}
        ${sec('ziyarat', '📍', ziyarat)}
        ${sec('crowds', '📅', blocks(G.crowds))}
        ${sec('care', '♿', blocks(G.care))}
        ${sec('women', '👨‍👩‍👧', blocks(G.women))}
        ${sec('emergency', '🚑', emergency)}
        ${sec('travel', '🚄', blocks(G.travel))}
        ${sec('sources', '📚', sources)}
      </div></section></div>`;
    return { title: L.meta.title, description: L.meta.description, html };
  }

  /* ---------------- Planner (browser) ---------------- */
  const DAY = 86400000;
  const KEYS = ['w', 'ap', 'fr', 'hc', 'go', 'rt', 'd', 'dt', 'st', 'md', 'mv', 'ppl', 'bl', 'x'];
  function readState() {
    const p = new URLSearchParams(location.search);
    const s = {}; KEYS.forEach((k) => { s[k] = p.get(k) || ''; });
    s.x = s.x ? s.x.split(',').filter(Boolean) : [];
    return s;
  }
  function writeState(s) {
    const p = new URLSearchParams();
    KEYS.forEach((k) => { const v = k === 'x' ? s.x.join(',') : s[k]; if (v) p.set(k, v); });
    const q = p.toString();
    history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }

  // Work out the plan from the answers. Returns null until enough is known.
  function compute(C, s) {
    const out = { warn: [] };
    const days = Math.max(1, Math.min(21, parseInt(s.d, 10) || 0));
    if (!s.w || !parseInt(s.d, 10)) return null;
    out.days = days;
    let start = 'makkah';
    let arrive = null; // how they reach the first city
    if (s.w === 'abroad') {
      if (!s.ap) return null;
      if (s.ap === 'MED') { start = 'madinah'; out.forcedMadinah = true; }
      else start = s.st === 'madinah' ? 'madinah' : 'makkah';
      if (s.ap === 'JED' && start === 'makkah' && !s.fr) return null;
      arrive = s.ap;
    } else {
      if (!s.hc) return null;
      const city = C.cities[s.hc];
      if (!city) return null;
      if (city.madinah) { start = 'madinah'; out.forcedMadinah = 'home'; }
      else start = s.st === 'madinah' ? 'madinah' : 'makkah';
      if (!['makkah', 'jeddah', 'taif', 'madinah'].includes(s.hc) && !s.go) return null;
      arrive = 'home';
    }
    let withMadinah = s.md !== '0' || start === 'madinah';
    if (s.w === 'res' && s.hc === 'makkah' && s.md === '') withMadinah = false;
    if (withMadinah && days < 3 && start !== 'madinah') { withMadinah = false; out.tooShort = true; }
    out.start = start; out.withMadinah = withMadinah;

    // Where they put on ihram for the first Umrah.
    let mq = null, how = '';
    if (start === 'madinah') { mq = 'dhul'; how = s.mv === 'train' ? 'train' : 'car'; }
    else if (s.w === 'abroad') { mq = (C.flyFrom[s.fr] || ['sayl'])[0]; how = 'plane'; out.mqAlt = (C.flyFrom[s.fr] || [])[1]; }
    else {
      const city = C.cities[s.hc];
      if (s.hc === 'makkah') { mq = 'haram'; how = 'haram'; }
      else if (s.hc === 'jeddah') { mq = 'home'; how = 'home'; }
      else if (s.go === 'fly' && city.fly) { mq = city.fly; how = 'plane'; }
      else {
        const road = city.road.find((r) => r.id === s.rt) || city.road[0];
        mq = road.miqat; how = 'car'; out.road = road.id;
      }
    }
    out.miqat = mq; out.how = how;

    // Split the days.
    let mk = days, md = 0;
    if (withMadinah) {
      if (days === 1) { mk = 1; md = 0; }
      else if (days === 2) { mk = 1; md = 1; }
      else { md = Math.max(1, Math.min(days - 2, Math.round(days * 0.4))); mk = days - md; }
      if (start === 'madinah' && md === 0) { md = 1; mk = days - 1; }
    }
    out.mk = mk; out.md = md;
    return out;
  }

  function buildDays(C, L, s, P) {
    const D = L.day, days = [];
    const push = (city, items) => days.push({ city, items });
    const it = (icon, text, spots, kind) => ({ icon, text, spots: spots || [], kind: kind || '' });
    const mqName = L.miqat[P.miqat] ? L.miqat[P.miqat].name : '';
    const extras = new Set(s.x);
    const order = P.start === 'madinah' ? ['madinah', 'makkah'] : ['makkah', 'madinah'];
    const between = mvOf(s);

    const makkahDays = (n, first) => {
      for (let i = 0; i < n; i++) {
        const items = [];
        if (i === 0) {
          if (first) {
            if (s.w === 'abroad') items.push(it('✈️', D.arriveJED));
            else if (s.go === 'fly') items.push(it('✈️', D.flyToJED));
            else if (s.hc !== 'makkah') items.push(it('🚗', fill(D.travelTo, { city: L.ui.makkah })));
            items.push(it('🧭', P.how === 'home' ? D.ihramHome : P.how === 'haram' ? D.ihramHaram : fill(D.ihramAt, { miqat: mqName })));
          } else {
            items.push(it(between === 'train' ? '🚄' : '🚌', between === 'train' ? D.toMakkahTrain : D.toMakkahRoad));
            if (extras.has('badr') && between !== 'train') items.push(it('⚔️', D.badr, C.dayPlans.badr));
          }
          items.push(it('🏨', D.checkin));
          items.push(it('🕋', D.umrah, [], 'umrah'));
        } else if (i === 1 && n >= 3) items.push(it('🚕', D.makkahTour, C.dayPlans.makkahTour));
        else if (i === 2 && n >= 4) items.push(it('🏛️', D.makkahMuseums, C.dayPlans.makkahMuseums));
        else if (i === 3 && n >= 5 && extras.has('taif')) items.push(it('⛰️', D.taif, C.dayPlans.taif));
        else items.push(it('🤲', D.worship));
        if (i === n - 2 && n >= 5) items.push(it('➕', D.secondUmrah));
        if (i === 1 && n === 2) items.push(it('🚕', D.makkahTourShort, C.dayPlans.makkahTour.slice(0, 2)));
        if (i === n - 1) items.push(it('👋', D.farewell));
        push('makkah', items);
      }
    };
    const madinahDays = (n, first) => {
      for (let i = 0; i < n; i++) {
        const items = [];
        if (i === 0) {
          if (first) {
            if (s.w === 'abroad') items.push(it('✈️', s.ap === 'MED' ? D.arriveMED : D.arriveJEDtoMED));
            else if (s.hc !== 'madinah') items.push(it(s.go === 'fly' ? '✈️' : '🚗', fill(D.travelTo, { city: L.ui.madinah })));
            if (s.w === 'abroad' && s.ap === 'JED') items.push(it('ℹ️', D.noIhramToMadinah));
          } else {
            items.push(it(between === 'train' ? '🚄' : '🚌', between === 'train' ? D.toMadinahTrain : D.toMadinahRoad));
            if (extras.has('badr') && between !== 'train') items.push(it('⚔️', D.badr, C.dayPlans.badr));
          }
          items.push(it('🕌', D.madinahArrive));
          items.push(it('📱', D.rawdahBook));
        } else if (i === 1) items.push(it('🚕', D.madinahTour, C.dayPlans.madinahTour));
        else if (i === 2) items.push(it('🌴', D.madinahMuseums, C.dayPlans.madinahMuseums));
        else if (i === 3) items.push(it('🏛️', D.madinahMore, C.dayPlans.madinahMore));
        else items.push(it('🤲', D.worshipMadinah));
        if (n === 1) items.push(it('🌴', D.madinahShort, ['quba-mosque']));
        push('madinah', items);
      }
    };
    order.forEach((city, idx) => {
      if (city === 'makkah') makkahDays(P.mk, idx === 0);
      else if (P.withMadinah) madinahDays(P.md, idx === 0);
    });
    // Departure on the last day.
    const last = days[days.length - 1];
    if (last) {
      let dep = D.departHome;
      if (s.w === 'abroad') dep = last.city === 'makkah' ? D.departFromMakkah : D.departFromMadinah;
      if (extras.has('jeddah') && s.w === 'abroad' && last.city === 'makkah') last.items.push(it('🏙️', D.jeddah, C.dayPlans.jeddah));
      last.items.push(it('🧳', dep));
    }
    return days;
  }

  // Residents who drive their own car keep it for the Makkah–Madinah leg unless they pick otherwise.
  function mvOf(s) { return s.mv || (s.w === 'res' && s.go === 'car' ? 'car' : 'train'); }

  function budget(C, s, P) {
    const lvl = { eco: 0, comfort: 1, lux: 2 }[s.bl || 'comfort'];
    const ppl = Math.max(1, Math.min(20, parseInt(s.ppl, 10) || 2));
    const rooms = Math.ceil(ppl / 2);
    const K = C.costs, rows = [];
    const add = (key, lo, hi, vars) => rows.push({ key, lo: Math.round(lo), hi: Math.round(hi), vars: vars || {} });
    // One night less than the days: the last night is spent travelling home.
    const lastCity = P.withMadinah && P.md ? (P.start === 'makkah' ? 'madinah' : 'makkah') : 'makkah';
    let nightsMk2 = Math.max(0, P.mk - (lastCity === 'makkah' ? 1 : 0));
    let nightsMd2 = P.withMadinah ? Math.max(0, P.md - (lastCity === 'madinah' ? 1 : 0)) : 0;
    // People who live in Makkah or Madinah sleep at home there.
    if (s.w === 'res' && s.hc === 'makkah') nightsMk2 = 0;
    if (s.w === 'res' && s.hc === 'madinah') nightsMd2 = 0;
    if (nightsMk2) add('hotelMakkah', K.hotelMakkah[lvl][0] * nightsMk2 * rooms, K.hotelMakkah[lvl][1] * nightsMk2 * rooms, { n: nightsMk2, r: rooms });
    if (nightsMd2) add('hotelMadinah', K.hotelMadinah[lvl][0] * nightsMd2 * rooms, K.hotelMadinah[lvl][1] * nightsMd2 * rooms, { n: nightsMd2, r: rooms });
    add('food', K.food[lvl][0] * ppl * P.days, K.food[lvl][1] * ppl * P.days, { p: ppl, d: P.days });
    add('local', K.taxiDay[0] * P.days * Math.ceil(ppl / 4), K.taxiDay[1] * P.days * Math.ceil(ppl / 4), { d: P.days });
    const tours = (P.mk >= 3 ? 1 : 0) + (P.md >= 2 ? 1 : 0) + (s.x.includes('taif') && P.mk >= 5 ? 1 : 0);
    if (tours) add('tours', K.tourDay[0] * tours * Math.ceil(ppl / 4), K.tourDay[1] * tours * Math.ceil(ppl / 4), { n: tours });
    if (P.withMadinah && P.md > 0) {
      const mv = mvOf(s);
      // People who live in Madinah also travel back home from Makkah.
      const legs = s.w === 'res' && s.hc === 'madinah' ? 2 : 1, x2 = legs === 2 ? '2' : '';
      if (mv === 'train') add('trainMM' + x2, K.trainMM[lvl][0] * ppl * legs, K.trainMM[lvl][1] * ppl * legs, { p: ppl });
      else if (mv === 'bus') add('bus' + x2, K.bus[0] * ppl * legs, K.bus[1] * ppl * legs, { p: ppl });
      else add('fuel', K.fuelPerKm[0] * 450 * legs * Math.ceil(ppl / 5), K.fuelPerKm[1] * 450 * legs * Math.ceil(ppl / 5), { km: 450 * legs });
    }
    if (s.w === 'abroad' || s.go === 'fly') {
      // Getting from the arrival airport to the first city, and from the last city to the flight home.
      const air = (key, r) => add(key, r[lvl][0] * ppl, r[lvl][1] * ppl, { p: ppl });
      // Residents who fly land at Jeddah for Makkah or at Madinah for Madinah, and fly home from the last city.
      const ap = s.w === 'abroad' ? s.ap : (P.start === 'makkah' ? 'JED' : 'MED');
      if (ap === 'JED') air(P.start === 'makkah' ? 'airportIn' : 'airportToMd', P.start === 'makkah' ? K.trainAirport : K.trainMM);
      if (lastCity === 'makkah' && (ap === 'JED' || P.withMadinah)) air('airportOut', K.trainAirport);
      if (lastCity === 'madinah' && ap === 'JED' && s.w === 'abroad') air('airportMd', K.trainMM);
    }
    if (s.w === 'res' && s.hc !== 'madinah' && C.cities[s.hc] && (s.go === 'car' || !s.go) && C.cities[s.hc].km) {
      const km = C.cities[s.hc].km * 2;
      add('fuelHome', K.fuelPerKm[0] * km * Math.ceil(ppl / 5), K.fuelPerKm[1] * km * Math.ceil(ppl / 5), { km });
    }
    const lo = rows.reduce((a, r) => a + r.lo, 0), hi = rows.reduce((a, r) => a + r.hi, 0);
    return { rows, lo, hi, ppl, rooms };
  }

  function seasonNotes(C, L, s) {
    const notes = [];
    if (!s.dt) return notes;
    const d0 = new Date(s.dt + 'T00:00:00');
    if (isNaN(d0)) return notes;
    const d1 = new Date(d0.getTime() + (Math.max(1, parseInt(s.d, 10) || 1) - 1) * DAY);
    const S = C.season;
    const hit = (a, b) => d0 <= new Date(b + 'T23:59:59') && d1 >= new Date(a + 'T00:00:00');
    if (hit(S.last10[0], S.last10[1])) notes.push(L.ui.seasonLast10);
    else if (hit(S.ramadan[0], S.ramadan[1])) notes.push(L.ui.seasonRamadan);
    if (s.w === 'abroad' && d0 > new Date(S.lastEntry + 'T23:59:59') && d0 < new Date('2027-05-31T00:00:00')) notes.push(fill(L.ui.seasonClosedAbroad, { last: S.lastEntry }));
    else if (hit(S.hajjPause[0], S.hajjPause[1])) notes.push(L.ui.seasonHajj);
    const md = (x) => x.toISOString().slice(5, 10);
    if ((md(d0) >= S.summer[0] && md(d0) <= S.summer[1]) || (md(d1) >= S.summer[0] && md(d1) <= S.summer[1])) notes.push(L.ui.seasonSummer);
    return notes;
  }

  function render(ctx) {
    const { C, L, data, cid } = ctx;
    const U = L.ui, s = readState();
    ctx.state = s;
    const choice = (name, v, label, icon, cur, sub) => `<label class="choice ${cur === v ? 'on' : ''}"><input type="radio" name="${name}" value="${v}" ${cur === v ? 'checked' : ''}><span class="choice__icon">${icon}</span><span><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></label>`;
    const check = (name, v, label, on) => `<label class="choice choice--sm ${on ? 'on' : ''}"><input type="checkbox" name="${name}" value="${v}" ${on ? 'checked' : ''}><span><b>${esc(label)}</b></span></label>`;
    const step = (n, title, body, done) => `<section class="pstep ${done ? 'pstep--done' : ''}"><div class="pstep__num">${done ? '✓' : n}</div><div class="pstep__body"><h3>${esc(title)}</h3>${body}</div></section>`;
    const out = []; let n = 1;

    out.push(step(n++, U.qWho, `<div class="choices">${choice('w', 'abroad', U.abroad, '✈️', s.w, U.abroadSub)}${choice('w', 'res', U.res, '🏠', s.w, U.resSub)}</div>`, !!s.w));
    let ready = false;
    if (s.w === 'abroad') {
      out.push(step(n++, U.qAirport, `<div class="choices">${choice('ap', 'JED', U.apJED, '🛬', s.ap, U.apJEDsub)}${choice('ap', 'MED', U.apMED, '🛬', s.ap, U.apMEDsub)}</div>`, !!s.ap));
      if (s.ap === 'JED') {
        out.push(step(n++, U.qOrder, `<div class="choices">${choice('st', 'makkah', U.makkahFirst, '🕋', s.st || 'makkah', U.makkahFirstSub)}${choice('st', 'madinah', U.madinahFirst, '🕌', s.st, U.madinahFirstSub)}</div>`, true));
        if ((s.st || 'makkah') === 'makkah') out.push(step(n++, U.qFrom, `<label class="field field--sel"><span>${esc(U.fromLabel)}</span><select name="fr"><option value="">—</option>${C.flyOrder.map((k) => `<option value="${k}" ${s.fr === k ? 'selected' : ''}>${esc(L.fly[k])}</option>`).join('')}</select></label>`, !!s.fr));
        ready = (s.st || 'makkah') === 'madinah' || !!s.fr;
      } else ready = s.ap === 'MED';
    } else if (s.w === 'res') {
      out.push(step(n++, U.qCity, `<label class="field field--sel"><span>${esc(U.cityLabel)}</span><select name="hc"><option value="">—</option>${C.cityOrder.map((k) => `<option value="${k}" ${s.hc === k ? 'selected' : ''}>${esc(L.cities[k])}</option>`).join('')}</select></label>`, !!s.hc));
      const city = C.cities[s.hc];
      if (city) {
        const near = ['makkah', 'jeddah', 'taif', 'madinah'].includes(s.hc);
        if (!near) {
          out.push(step(n++, U.qGo, `<div class="choices">${choice('go', 'car', U.goCar, '🚗', s.go, U.goCarSub)}${city.fly ? choice('go', 'fly', U.goFly, '✈️', s.go, U.goFlySub) : ''}</div>`, !!s.go));
        }
        if ((near && s.hc !== 'madinah' && s.hc !== 'makkah') || s.go) {
          if (!city.madinah) out.push(step(n++, U.qOrder, `<div class="choices">${choice('st', 'makkah', U.makkahFirst, '🕋', s.st || 'makkah', '')}${choice('st', 'madinah', U.madinahFirst, '🕌', s.st, U.madinahFirstSubRes)}</div>`, true));
        }
        if ((s.go === 'car' || near) && city.road.length > 1 && (s.st || 'makkah') === 'makkah') {
          out.push(step(n++, U.qRoad, `<div class="choices choices--wrap">${city.road.map((r) => choice('rt', r.id, L.roads[r.id].replace(/\*\*/g, ''), '🛣️', s.rt || city.road[0].id, fill(U.roadMiqat, { m: L.miqat[r.miqat].name }))).join('')}</div>`, true));
        }
        ready = near || !!s.go;
      }
    }
    if (ready) {
      out.push(step(n++, U.qDays, `<div class="pgrid"><label class="field field--sel"><span>${esc(U.daysLabel)}</span><input type="number" name="d" min="1" max="21" value="${esc(s.d)}" placeholder="7"></label>
        <label class="field field--sel"><span>${esc(U.dateLabel)}</span><input type="date" name="dt" value="${esc(s.dt)}"></label></div>`, !!parseInt(s.d, 10)));
    }
    const P = ready ? compute(C, s) : null;
    if (P) {
      const canMadinah = !(s.w === 'res' && s.hc === 'madinah') && P.start !== 'madinah';
      const mdOn = P.withMadinah;
      out.push(step(n++, U.qMove, `${canMadinah ? `<div class="choices">${choice('md', '1', U.withMadinah, '🕌', mdOn ? '1' : '0', '')}${choice('md', '0', U.makkahOnly, '🕋', mdOn ? '1' : '0', '')}</div>` : ''}
        ${mdOn ? `<div class="choices">${choice('mv', 'train', U.mvTrain, '🚄', mvOf(s), U.mvTrainSub)}${choice('mv', 'bus', U.mvBus, '🚌', mvOf(s), U.mvBusSub)}${choice('mv', 'car', U.mvCar, '🚗', mvOf(s), U.mvCarSub)}</div>` : ''}
        ${P.tooShort ? `<p class="pinfo pinfo--warn">${esc(U.tooShort)}</p>` : ''}`, true));
      out.push(step(n++, U.qGroup, `<div class="choices">${choice('bl', 'eco', U.eco, '🎒', s.bl || 'comfort', U.ecoSub)}${choice('bl', 'comfort', U.comfort, '🛏️', s.bl || 'comfort', U.comfortSub)}${choice('bl', 'lux', U.lux, '💎', s.bl || 'comfort', U.luxSub)}</div>
        <label class="field field--sel field--narrow"><span>${esc(U.people)}</span><input type="number" name="ppl" min="1" max="20" value="${esc(s.ppl || '2')}"></label>`, true));
      out.push(step(n++, U.qExtras, `<div class="choices choices--wrap">${check('x', 'taif', U.xTaif, s.x.includes('taif'))}${s.w === 'abroad' ? check('x', 'jeddah', U.xJeddah, s.x.includes('jeddah')) : ''}${mdOn && mvOf(s) !== 'train' ? check('x', 'badr', U.xBadr, s.x.includes('badr')) : ''}</div>`, true));
      out.push(result(ctx, s, P));
    }
    return `<div class="planner planner__steps">${out.join('')}</div>`;
  }

  function ihramBox(ctx, s, P) {
    const { C, L, cid } = ctx; const U = L.ui;
    const m = C.miqats[P.miqat], w = L.miqat[P.miqat];
    let how;
    if (P.start === 'madinah') how = s.mv === 'train' || !s.mv ? U.howTrainMadinah : U.howCarMadinah;
    else how = { plane: U.howPlane, car: U.howCar, haram: U.howHaram, home: U.howHome }[P.how] || U.howCar;
    const lines = [];
    if (P.start === 'madinah') lines.push(s.w === 'abroad' && s.ap === 'JED' ? U.firstMadinahJED : U.firstMadinah);
    lines.push(how);
    if (P.how === 'plane' && P.mqAlt) lines.push(fill(U.planeAlt, { m: L.miqat[P.mqAlt].name }));
    if (P.how !== 'haram' && P.how !== 'home') lines.push(U.passed);
    return `<div class="verdict uihram"><h3>🧭 ${esc(U.ihramTitle)}</h3>
      <b>${esc(w.name)}</b>${L.code === 'ar' ? '' : ` <small lang="ar" dir="rtl">${esc(m.ar)}</small>`}
      ${m.km ? `<p>${esc(fill(U.kmBefore, { km: m.km }))}</p>` : ''}
      ${lines.map((x) => `<p>${md(x)}</p>`).join('')}
      <div class="btn-row">${m.maps ? `<a class="btn btn--sm btn--ghost" href="${m.maps}" target="_blank" rel="noopener">📍 ${esc(U.openMap)}</a>` : ''}${m.spot ? `<a class="btn btn--sm btn--ghost" href="${ctx.url.spot(cid, m.spot)}">${esc(U.spotPage)}</a>` : ''}<a class="btn btn--sm btn--ghost" href="#miqat">${esc(U.allMiqats)}</a></div></div>`;
  }

  function result(ctx, s, P) {
    const { C, L, data, cid, img, cover, url, fmt } = ctx; const U = L.ui;
    const days = buildDays(C, L, s, P); ctx.days = days;
    const B = budget(C, s, P);
    const d0 = s.dt ? new Date(s.dt + 'T00:00:00') : null;
    const dateOf = (i) => (d0 && !isNaN(d0) ? new Date(d0.getTime() + i * DAY).toLocaleDateString(L.locale || undefined, { weekday: 'short', day: 'numeric', month: 'short' }) : '');
    const spot = (id) => data.spots.find((x) => x.id === id);
    const notes = seasonNotes(C, L, s);
    const dayHtml = days.map((d, i) => `<article class="pday reveal"><div class="pday__hero"><span class="pday__num">${esc(fill(U.dayN, { n: i + 1 }))}</span><div class="pday__info"><b>${d.city === 'makkah' ? '🕋 ' + esc(U.makkah) : '🕌 ' + esc(U.madinah)}</b>${dateOf(i) ? `<small>${esc(dateOf(i))}</small>` : ''}</div></div>
      <div class="pday__items">${d.items.map((x) => `<div class="pitem ${x.spots.length ? 'pitem--spot' : 'pitem--travel'}"><span class="pitem__icon">${x.icon}</span><div class="pitem__body"><p>${md(x.text)}</p>
        ${x.kind === 'umrah' ? `<a class="btn btn--sm btn--ghost" href="#steps">${esc(U.openSteps)}</a>` : ''}
        ${x.spots.length ? `<div class="uspots uspots--sm">${x.spots.map(spot).filter(Boolean).map((sp) => `<a class="uspot" href="${url.spot(cid, sp.id)}">${img(cover(cid, sp.id), sp.name, 'uspot__img', '', 320)}<span><b>${esc(sp.name)}</b><small>${esc(((sp.hours && sp.hours.summary) || ''))}</small></span></a>`).join('')}</div>` : ''}
      </div></div>`).join('')}</div></article>`).join('');
    const list = s.w === 'abroad' ? L.checklist.abroad : L.checklist.res;
    const money = (v) => 'SAR ' + fmt(v);
    return `<div class="presult" id="planResult">
      <div class="presult__head"><h2>${esc(fill(U.yourPlan, { n: P.days }))}</h2>
        <div class="pstats"><span class="pill">🕋 ${esc(fill(U.nDaysMakkah, { n: P.mk }))}</span>${P.withMadinah && P.md ? `<span class="pill">🕌 ${esc(fill(U.nDaysMadinah, { n: P.md }))}</span>` : ''}<span class="pill">👥 ${B.ppl}</span></div></div>
      ${P.forcedMadinah === true ? `<p class="pinfo">${esc(U.forcedMadinah)}</p>` : ''}
      ${notes.map((x) => `<p class="pinfo pinfo--warn">${md(x)}</p>`).join('')}
      ${ihramBox(ctx, s, P)}
      <div class="presult__grid"><div>${dayHtml}</div>
      <aside class="presult__side">
        <div class="glass-card"><h3>💰 ${esc(U.budgetTitle)}</h3>
          <p class="pbudget__total"><b>${money(B.lo)} – ${money(B.hi)}</b><small>${esc(fill(U.perGroup, { p: B.ppl }))} · ${esc(fill(U.perPerson, { lo: fmt(Math.round(B.lo / B.ppl)), hi: fmt(Math.round(B.hi / B.ppl)) }))}</small></p>
          <ul class="pbudget__rows">${B.rows.map((r) => `<li><span>${esc(fill(U.b[r.key], r.vars))}</span><b>${fmt(r.lo)}–${fmt(r.hi)}</b></li>`).join('')}</ul>
          <small class="muted">${esc(U.notIncluded)} ${esc(fill(U.priceNote, { date: C.reviewed }))}</small></div>
        <div class="glass-card"><h3>✅ ${esc(U.checkTitle)}</h3><ul class="plist plist--check">${list.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>
        <div class="glass-card"><h3>🔗 ${esc(U.bookTitle)}</h3><div class="btn-row ubook">
          <a class="btn btn--sm btn--primary" href="${C.links.nusuk}" target="_blank" rel="noopener">${esc(U.btnNusuk)}</a>
          ${P.withMadinah ? `<a class="btn btn--sm btn--ghost" href="${C.links.nusukApp}" target="_blank" rel="noopener">${esc(U.btnRawdah)}</a>` : ''}
          ${(P.withMadinah && mvOf(s) === 'train') || (s.w === 'abroad' && s.ap === 'JED') ? `<a class="btn btn--sm btn--ghost" href="${C.links.train}" target="_blank" rel="noopener">${esc(U.btnTrain)}</a>` : ''}
          ${s.w === 'abroad' ? `<a class="btn btn--sm btn--ghost" href="${C.links.visa}" target="_blank" rel="noopener">${esc(U.btnVisa)}</a>` : ''}
          <a class="btn btn--sm btn--ghost" href="${C.links.carts}" target="_blank" rel="noopener">${esc(U.btnCarts)}</a></div></div>
      </aside></div>
      <div class="btn-row uactions"><button class="btn btn--ghost btn--sm" data-u-copy>🔗 ${esc(U.copy)}</button><a class="btn btn--ghost btn--sm" data-u-wa href="#" target="_blank" rel="noopener">💬 ${esc(U.whatsapp)}</a><button class="btn btn--primary btn--sm" data-u-print>🖨️ ${esc(U.print)}</button></div>
      <p class="pprint-help" data-u-print-help hidden>${esc(U.printHelp)}</p>
    </div>`;
  }

  function bindCounters(rootEl) {
    const KEY = 'tg-umrah-count';
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
    rootEl.querySelectorAll('[data-ucount]').forEach((box) => {
      const kind = box.dataset.ucount;
      const inputs = Array.from(box.querySelectorAll('[data-ucount-i]'));
      const show = () => {
        const nOn = inputs.filter((x) => x.checked).length;
        box.querySelector('[data-ucount-n]').textContent = `${nOn} / 7`;
        box.querySelector('[data-ucount-done]').hidden = nOn < 7;
        inputs.forEach((x) => x.closest('.ucount__box').classList.toggle('on', x.checked));
        saved[kind] = inputs.map((x) => (x.checked ? 1 : 0)).join('');
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode */ }
      };
      const st = String(saved[kind] || '');
      inputs.forEach((x, i) => { x.checked = st[i] === '1'; x.addEventListener('change', () => {
        // Rounds are done in order: ticking round 5 ticks 1-4, unticking 3 unticks 4-7.
        const k = inputs.indexOf(x);
        inputs.forEach((y, j) => { if (x.checked && j < k) y.checked = true; if (!x.checked && j > k) y.checked = false; });
        show();
      }); });
      box.querySelector('[data-ucount-reset]').addEventListener('click', () => { inputs.forEach((x) => { x.checked = false; }); show(); });
      show();
    });
  }

  function bind(ctx, rootEl) {
    const s = ctx.state;
    const rerender = () => { writeState(s); const y = scrollY; rootEl.innerHTML = render(ctx); bind(ctx, rootEl); if (ctx.onRender) ctx.onRender(); scrollTo(0, y); };
    rootEl.querySelectorAll('input[type=radio]').forEach((el) => el.addEventListener('change', () => {
      s[el.name] = el.value;
      if (el.name === 'w') { ['ap', 'fr', 'hc', 'go', 'rt', 'st', 'md', 'mv'].forEach((k) => { s[k] = ''; }); s.x = []; }
      if (el.name === 'ap') { s.fr = ''; s.st = ''; }
      if (el.name === 'go' || el.name === 'st') s.rt = '';
      rerender();
    }));
    rootEl.querySelectorAll('select[name], input[type=number], input[type=date]').forEach((el) => el.addEventListener('change', () => {
      s[el.name] = el.value;
      if (el.name === 'hc') { s.go = ''; s.rt = ''; s.st = ''; s.md = ''; }
      rerender();
    }));
    rootEl.querySelectorAll('input[type=checkbox][name=x]').forEach((el) => el.addEventListener('change', () => {
      const i = s.x.indexOf(el.value); if (el.checked && i < 0) s.x.push(el.value); if (!el.checked && i >= 0) s.x.splice(i, 1);
      rerender();
    }));
    const U = ctx.L.ui;
    const copy = rootEl.querySelector('[data-u-copy]');
    if (copy) copy.addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.resolve()).then(() => ctx.toast(U.copied)); });
    const pr = rootEl.querySelector('[data-u-print]');
    if (pr) pr.addEventListener('click', () => {
      let started = false; const mark = () => { started = true; };
      window.addEventListener('beforeprint', mark);
      document.body.classList.add('print-umrah');
      try { window.print(); } catch (e) { /* not supported here */ }
      setTimeout(() => { window.removeEventListener('beforeprint', mark); document.body.classList.remove('print-umrah'); const h = rootEl.querySelector('[data-u-print-help]'); if (!started && h) h.hidden = false; }, 1500);
    });
    const wa = rootEl.querySelector('[data-u-wa]');
    if (wa) wa.addEventListener('click', (e) => {
      e.preventDefault();
      const P = compute(ctx.C, s); if (!P) return;
      const lines = [`🕋 ${fill(U.yourPlan, { n: P.days })}`, `🕋 ${fill(U.nDaysMakkah, { n: P.mk })}${P.withMadinah && P.md ? ' · 🕌 ' + fill(U.nDaysMadinah, { n: P.md }) : ''}`, `🧭 ${U.ihramTitle}: ${ctx.L.miqat[P.miqat].name}`, location.href];
      window.open('https://wa.me/?text=' + encodeURIComponent(lines.join('\n\n')), '_blank', 'noopener');
    });
  }

  return { renderPage, render, bind, bindCounters, compute, buildDays, budget, pageUrl, md, esc };
});
