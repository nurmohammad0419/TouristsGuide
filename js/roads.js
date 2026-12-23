/* GoSpotGuide: road routes between towns, worked out in the browser (no outside service).
 * Data: data/<country>/roads.js (main roads from OpenStreetMap, made with tools/roads/).
 *   places: [name, province id or '', road node, lat, lng]   edges: flat list of [from, to, km, minutes, encoded line]
 */
(function () {
  'use strict';
  const rad = Math.PI / 180;
  const dist = (a, b) => { const h = Math.sin((b[0] - a[0]) * rad / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((b[1] - a[1]) * rad / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

  function decode(str) {
    const out = []; let i = 0, la = 0, lo = 0;
    const next = () => { let r = 0, s = 0, b; do { b = str.charCodeAt(i++) - 63; r |= (b & 31) << s; s += 5; } while (b >= 32); return r & 1 ? ~(r >> 1) : r >> 1; };
    while (i < str.length) { la += next(); lo += next(); out.push([la / 1e4, lo / 1e4]); }
    return out;
  }

  function build(D) {
    const adj = [], E = [];
    for (let i = 0; i < D.edges.length; i += 5) {
      const [a, b, km, min, line] = D.edges.slice(i, i + 5), k = E.length;
      E.push({ a, b, km, min, line });
      (adj[a] = adj[a] || []).push([b, k]); (adj[b] = adj[b] || []).push([a, k]);
    }
    const places = D.places.map((p) => ({ name: p[0], region: p[1], node: p[2], ll: [p[3], p[4]] }));
    return { adj, E, places };
  }

  // Fastest way from one node to all others (or until `stop` is reached)
  function dijkstra(G, src, stop) {
    const N = G.adj.length, d = new Float64Array(N).fill(Infinity), pe = new Int32Array(N).fill(-1);
    const heap = [[0, src]]; d[src] = 0;
    const up = (i) => { while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let m = i; const l = 2 * i + 1; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (l + 1 < heap.length && heap[l + 1][0] < heap[m][0]) m = l + 1; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    while (heap.length) {
      const [x, u] = pop(); if (x > d[u]) continue; if (u === stop) break;
      for (const [v, k] of G.adj[u] || []) { const y = x + G.E[k].min; if (y < d[v]) { d[v] = y; pe[v] = k; heap.push([y, v]); up(heap.length - 1); } }
    }
    return { d, pe };
  }
  // edges from src to node, in driving order: [edge, reversed?]
  function walk(G, T, node) {
    const out = []; let n = node;
    while (T.pe[n] >= 0) { const e = G.E[T.pe[n]], rev = e.a === n; out.push([T.pe[n], rev]); n = rev ? e.b : e.a; }
    return out.reverse();
  }
  const flip = (p) => p.map(([k, r]) => [k, !r]).reverse();

  function shape(G, path) {
    const line = []; const at = []; let km = 0, min = 0;
    path.forEach(([k, rev]) => {
      const e = G.E[k]; let g = decode(e.line); if (rev) g = g.reverse();
      let L = 0; for (let i = 1; i < g.length; i++) L += dist(g[i - 1], g[i]);
      let w = 0;
      g.forEach((p, i) => { if (i) w += dist(g[i - 1], p); if (i || !line.length) { line.push(p); at.push(km + (L ? w / L : 1) * e.km); } });
      km += e.km; min += e.min;
    });
    return { path, line, at, km, min };
  }

  // Nearest point of the route: { off: km from the road, at: km from the start }
  function project(R, ll) {
    const c = Math.cos(ll[0] * rad), X = (p) => [(p[1] - ll[1]) * c * 111.32, (p[0] - ll[0]) * 110.57];
    let best = { off: Infinity, at: 0 }, p = X(R.line[0]);
    if (R.line.length === 1) return { off: Math.hypot(...p), at: 0 };
    for (let i = 1; i < R.line.length; i++) {
      const q = X(R.line[i]), dx = q[0] - p[0], dy = q[1] - p[1], L = dx * dx + dy * dy;
      const t = L ? Math.max(0, Math.min(1, -(p[0] * dx + p[1] * dy) / L)) : 0, o = Math.hypot(p[0] + t * dx, p[1] + t * dy);
      if (o < best.off) best = { off: o, at: R.at[i - 1] + t * (R.at[i] - R.at[i - 1]) };
      p = q;
    }
    return best;
  }
  // share of route A that runs well away from route B
  function apart(A, B) {
    const step = Math.max(1, A.km / 60); let n = 0, far = 0, next = 0;
    A.line.forEach((p, i) => { while (A.at[i] >= next) { n++; next += step; if (project(B, p).off > 4) far++; } });
    return n ? far / n : 0;
  }

  // Up to three sensible roads between two places, fastest first
  function routes(G, from, to) {
    const A = dijkstra(G, from.node), B = dijkstra(G, to.node), best = A.d[to.node];
    if (!isFinite(best) || from.node === to.node) return [];
    const found = [shape(G, walk(G, A, to.node))];
    const limit = Math.min(best * 1.6 + 15, best + 240), seen = new Set();
    const cand = G.places.map((p) => p.node).filter((n) => A.d[n] + B.d[n] <= limit).sort((x, y) => (A.d[x] + B.d[x]) - (A.d[y] + B.d[y]));
    for (const v of cand) {
      if (found.length === 3) break;
      const p1 = walk(G, A, v), p2 = flip(walk(G, B, v));
      // a town just off the road: leave out the short drive in and back out
      while (p1.length && p2.length && p1[p1.length - 1][0] === p2[0][0]) { p1.pop(); p2.shift(); }
      const path = p1.concat(p2);
      const key = path.map((x) => x[0]).join(); if (seen.has(key)) continue; seen.add(key);
      if (new Set(path.map((x) => x[0])).size !== path.length) continue;             // drives into a place and back out
      const R = shape(G, path);
      if (found.some((F) => apart(R, F) < 0.25)) continue;                            // nearly the same road
      // no silly detour around the middle place: the piece around it must be the fastest way itself
      const nodes = [from.node]; path.forEach(([k, r]) => nodes.push(r ? G.E[k].a : G.E[k].b));
      const m = p1.length, span = best * 0.2; let i = m, j = m, t = 0;
      while (i > 0 && t < span) t += G.E[path[--i][0]].min;
      let u = 0; while (j < path.length && u < span) u += G.E[path[j++][0]].min;
      if (dijkstra(G, nodes[i], nodes[j]).d[nodes[j]] < (t + u) * 0.93) continue;
      found.push(R);
    }
    // name each road after a place that only it passes
    found.forEach((R, i) => {
      const on = G.places.map((p) => ({ p, q: project(R, p.ll) })).filter((x) => x.q.off < 5 && x.q.at > R.km * 0.08 && x.q.at < R.km * 0.92 && dist(x.p.ll, from.ll) > 8 && dist(x.p.ll, to.ll) > 8);
      const own = on.filter((x) => found.every((F, j) => j === i || project(F, x.p.ll).off > 6));
      const score = (x) => (x.p.region ? 2 : 0) + (1 - Math.abs(x.q.at / R.km - 0.5)) * 1.5;
      R.via = (own.length ? own : on).sort((x, y) => score(y) - score(x)).slice(0, 2).sort((x, y) => x.q.at - y.q.at).map((x) => x.p.name);
    });
    return found;
  }

  /* ---------------- The planner steps and result ---------------- */
  const graphs = {}, memo = {};
  const graph = (ctx) => graphs[ctx.cid] || (graphs[ctx.cid] = build(ctx.roads));
  const townsOf = (G, region) => G.places.filter((p) => p.region === region);
  const town = (G, region, name) => townsOf(G, region).find((p) => p.name === name) || null;
  const roadsFor = (ctx, G, a, b) => { const k = [ctx.cid, a.region, a.name, b.region, b.name].join('|'); return memo[k] || (memo[k] = routes(G, a, b)); };
  const time = (min) => { const m = Math.max(5, Math.round(min / 5) * 5), h = Math.floor(m / 60); return (h ? h + ' h ' : '') + (m % 60 ? m % 60 + ' min' : ''); };
  const near5 = (km) => (km > 100 ? Math.round(km / 5) * 5 : Math.round(km));
  const short = (n) => n.split(' — ')[0];

  // Spots along one road, in driving order
  function along(ctx, R, a, b) {
    const wide = ctx.P.roads.wideKm || 15, city = Math.min(15, dist(a.ll, b.ll) * 0.2);
    // in the town: close to its centre, or a spot whose city is that town and is not far out
    const isIn = (x, p) => { const d = dist(x.coords, p.ll); return d <= city || (d <= city * 2 && x.region === p.region && x.city.split(/[,(\/]/)[0].trim() === p.name); };
    return ctx.data.spots.filter((x) => x.coords && x.status !== 'closed').map((x) => ({ x, ...project(R, x.coords) })).filter((o) => o.off <= wide)
      .map((o) => ({ ...o, zone: isIn(o.x, a) ? 0 : isIn(o.x, b) ? 2 : 1 }))
      .sort((p, q) => p.zone - q.zone || p.at - q.at);
  }
  function around(ctx, a, km) {
    return ctx.data.spots.filter((x) => x.coords && x.status !== 'closed').map((x) => ({ x, away: dist(x.coords, a.ll) })).filter((o) => o.away <= km).sort((p, q) => p.away - q.away);
  }

  function row(ctx, s, o) {
    const { t, esc, cid, img, cover } = ctx, x = o.x, on = s.pk.includes(x.id);
    const where = o.away != null ? (o.away < 2 ? t('plan.road.inTown') : t('plan.road.away', { km: Math.round(o.away) }))
      : (o.zone === 1 ? t('plan.road.atKm', { km: Math.round(o.at) }) + ' · ' : '') + (o.off < 1.5 ? t('plan.road.onRoad') : t('plan.road.offRoad', { km: Math.round(o.off) }));
    const tags = [x.muslimsOnly ? `<span class="tag tag--g">☪️ ${t('common.muslimsOnly')}</span>` : '', x.muslimSite && !x.muslimsOnly ? `<span class="tag tag--s">🕌 ${t('common.muslimSite')}</span>` : '', x.unesco ? `<span class="tag tag--b">🏛️ ${t('common.unesco')}</span>` : '', x.status === 'check' ? `<span class="tag tag--o">⚠️ ${t('common.checkStatus')}</span>` : '', x.approx ? `<span class="tag tag--o">${t('plan.road.approx')}</span>` : ''].join('');
    return `<li class="rstop ${on ? 'on' : ''}" data-stop="${esc(x.id)}">${cover(cid, x.id) ? `<a href="/${cid}/${x.id}/" class="rstop__thumb" tabindex="-1" aria-hidden="true">${img(cover(cid, x.id), x.name, '', '', 330)}</a>` : ''}
      <div class="rstop__body"><small class="rstop__where">${esc(where)}</small><a href="/${cid}/${x.id}/"><b>${esc(x.name)}</b></a>${tags ? `<div class="tags">${tags}</div>` : ''}${x.duration ? `<small class="muted">⏱ ${esc(x.duration)}</small>` : ''}
      <button type="button" class="btn btn--sm rstop__add" data-pick="${esc(x.id)}" aria-pressed="${on}">${on ? '✓ ' + t('plan.road.added') : '＋ ' + t('plan.road.add')}</button></div></li>`;
  }
  function list(ctx, s, items, max) {
    const { t } = ctx, r = (a) => a.map((o) => row(ctx, s, o)).join('');
    return `<ul class="rstops">${r(items.slice(0, max))}</ul>${items.length > max ? `<details class="rmore"><summary>${t('plan.road.more', { n: items.length - max })}</summary><ul class="rstops">${r(items.slice(max))}</ul></details>` : ''}`;
  }

  // What the current choices lead to (used by both view and bind)
  function resolve(ctx, s) {
    const G = graph(ctx), a = town(G, s.fp, s.fg), b = s.im === 'road' ? town(G, s.tp, s.tg) : null;
    if (s.im === 'near') { const km = [25, 50, 100].includes(+s.rd) ? +s.rd : 50; return { G, a, km, items: a ? around(ctx, a, km) : [] }; }
    const same = !!a && a === b, all = a && b && !same && a.node >= 0 && b.node >= 0 ? roadsFor(ctx, G, a, b) : [];
    const i = all.length ? Math.min(all.length - 1, Math.max(0, (parseInt(s.rn, 10) || 1) - 1)) : -1;
    return { G, a, b, same, all, i, R: all[i] || null, items: all[i] ? along(ctx, all[i], a, b) : [] };
  }

  function view(ctx, s, h) {
    const { t, esc, data, P } = ctx, V = resolve(ctx, s), { G, a, b } = V;
    const region = ((data.regionLabel) || 'Province');
    const pick = (pk, gk) => `<div class="pgrid"><label class="field field--sel"><span>${esc(region)}</span><select name="${pk}"><option value="">${t('plan.road.choose')}</option>${data.regions.map((r) => h.opt(r.id, r.name, s[pk])).join('')}</select></label>
      <label class="field field--sel"><span>${t('plan.road.town')}</span><select name="${gk}" ${s[pk] ? '' : 'disabled'}><option value="">${s[pk] ? t('plan.road.choose') : t('plan.road.firstProv', { region: region.toLowerCase() })}</option>${townsOf(G, s[pk]).map((p) => `<option value="${esc(p.name)}" ${p.name === s[gk] ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label></div>`;
    const steps = []; let result = '';
    const shell = (title, facts, body, mapTitle) => `<section class="presult rtrip" id="planResult"><div class="presult__head"><h2>${esc(title)}</h2></div>${facts}
      ${ctx.L && V.items.length ? `<section class="pmap glass-card"><div class="pmap__head"><h3>🗺️ ${mapTitle}</h3></div><div class="pmap__map" id="roadMap" role="region" aria-label="${mapTitle}"></div><small class="muted">${t('plan.road.mapHint')}</small></section>` : ''}
      ${body}<div class="rbar" id="roadBar"></div><div class="glass-card pbudget rcost" id="roadCost"></div><div class="glass-card pkeep" id="planKeep"></div><p class="muted small">${t('plan.road.note')} ${t('plan.road.straight')} ${t('plan.road.osm')}.</p></section>`;

    if (s.im === 'near') {
      steps.push(h.step(h.next(), t('plan.road.nearQ'), pick('fp', 'fg'), !!a));
      if (a) {
        steps.push(h.step(h.next(), t('plan.road.radiusQ'), `<div class="choices choices--wrap">${[25, 50, 100].map((k) => h.choice('rd', String(k), t('plan.road.radius', { km: k }), '📏', String(V.km))).join('')}</div>`, true));
        steps.push(tripStep(ctx, s, h));
        result = shell(t('plan.road.titleNear', { from: a.name }), '', V.items.length ? `<p class="muted">${t('plan.road.hintNear')}</p>${list(ctx, s, V.items, 20)}` : `<p class="pinfo">${t('plan.road.none', { km: V.km })}</p>`, t('plan.road.mapNear'));
      }
      return { steps: steps.join(''), result };
    }

    steps.push(h.step(h.next(), t('plan.road.fromQ'), pick('fp', 'fg'), !!a));
    if (a) steps.push(h.step(h.next(), t('plan.road.toQ'), pick('tp', 'tg') + (b ? `<button type="button" class="btn btn--sm btn--ghost rswap" data-road-swap>⇅ ${t('plan.road.swap')}</button>` : '') + (V.same ? `<p class="pinfo pinfo--warn">${t('plan.road.same')}</p>` : b && !V.R ? `<p class="pinfo pinfo--warn">${t('plan.road.noRoad')}</p>` : ''), !!V.R));
    if (V.R) {
      const label = (R) => (R.via.length ? `${t('plan.road.via')} ${R.via.join(', ')}` : t('plan.road.direct'));
      const cards = V.all.map((R, i) => {
        const on = i === V.i ? V.items : along(ctx, R, a, b), n = on.filter((o) => o.zone === 1).length, ends = on.length - n;
        const facts = `${near5(R.km)} km · ${t('plan.road.about')} ${time(R.min)} · ${n === 0 ? t('plan.road.spot0') : n === 1 ? t('plan.road.spot1') : t('plan.road.spots', { n })}${ends ? ' · ' + t('plan.road.ends', { n: ends }) : ''}`;
        return h.choice('rn', String(i + 1), `${V.all.length > 1 ? t('plan.road.roadN', { n: i + 1 }) + ': ' : ''}${label(R)}`, '🛣️', String(V.i + 1), facts);
      }).join('');
      steps.push(h.step(h.next(), t('plan.road.routeQ'), `<div class="choices rroads">${cards}</div>`, true));
      steps.push(tripStep(ctx, s, h));
      const z = [0, 1, 2].map((k) => V.items.filter((o) => o.zone === k));
      const block = (title, items, open) => (items.length ? `<details class="rzone" ${open ? 'open' : ''}><summary><b>${esc(title)}</b> <span class="muted">(${items.length})</span></summary>${list(ctx, s, items, 20)}</details>` : '');
      const warn = (P.roads.notes || []).filter((x) => project(V.R, x.near).off <= x.km).map((x) => `<p class="pinfo pinfo--warn">⚠️ ${esc(x.text)}</p>`).join('');
      result = shell(t('plan.road.titleRoad', { from: a.name, to: b.name }), `<p class="rfacts"><b>${esc(label(V.R))}</b> · ${near5(V.R.km)} km · ${t('plan.road.about')} ${time(V.R.min)}</p>${warn}`,
        V.items.length ? `<p class="muted">${t('plan.road.hint')}</p>${block(t('plan.road.inStart', { name: a.name }), z[0], z[0].length <= 8 || z[0].some((o) => s.pk.includes(o.x.id)))}${block(t('plan.road.onWay'), z[1], true)}${block(t('plan.road.inEnd', { name: b.name }), z[2], z[2].length <= 8 || !z[1].length || z[2].some((o) => s.pk.includes(o.x.id)))}` : `<p class="pinfo">${t('plan.road.spot0')}</p>`, t('plan.road.mapTitle'));
    }
    return { steps: steps.join(''), result };
  }

  // Dates, travellers and comfort level: all optional, used for the budget and the saved plan
  function tripStep(ctx, s, h) {
    const { t, esc } = ctx, today = new Date().toISOString().slice(0, 10), bl = s.bl || 'comfort', d = Math.max(1, s.days || 0);
    return h.step(h.next(), t('plan.road.whenQ'), `<p class="muted small">${t('plan.road.whenHint')}</p><div class="pgrid">
        <label class="field field--sel"><span>${t('plan.road.dateFrom')}</span><input type="date" name="from" value="${esc(s.from)}" min="${s.from && s.from < today ? esc(s.from) : today}"></label>
        <label class="field field--sel"><span>${t('plan.road.dateTo')}</span><input type="date" name="to" value="${esc(s.to)}" min="${esc(s.from || today)}" ${s.from ? '' : 'disabled'}></label>
        <label class="field field--sel"><span>${t('plan.travellers')}</span><input type="number" name="ppl" min="1" max="12" value="${window.TG_PLANNER.people(s)}"></label></div>
      ${s.from ? `<p class="pinfo">📅 ${d === 1 ? t('plan.road.oneDay') : t('plan.road.days', { n: d, nights: d - 1 })}</p>` : ''}
      <div class="choices">${[['eco', '🎒'], ['comfort', '🛏️'], ['lux', '💎']].map(([k, i]) => h.choice('bl', k, t('plan.' + k), i, bl, t('plan.' + k + 'Sub'))).join('')}</div>
      ${s.im === 'road' ? `<div class="choices rback">${h.choice('rb', 'back', t('plan.road.back'), '🔁', s.rb || 'back')}${h.choice('rb', 'one', t('plan.road.oneWay'), '➡️', s.rb || 'back')}</div>` : ''}`, !!s.from);
  }

  // Estimated cost of the trip with your own car, from the same price table as the full planner
  function cost(ctx, s, V, picked) {
    const { P, t } = ctx, T = window.TG_PLANNER, C = P.costs, ti = T.tierIdx(s), ppl = T.people(s), d = Math.max(1, s.days || 0), nights = d - 1, rows = [];
    const add = (label, lo, hi, note) => { if (hi >= 1) rows.push({ label, lo: Math.round(lo), hi: Math.round(hi), note }); };
    let km = 0;
    if (V.R) km = V.R.km * (s.rb === 'one' ? 1 : 2) + picked.reduce((a, o) => a + o.off * 2 * 1.3, 0);
    else { let p = V.a.ll; picked.forEach((o) => { km += dist(p, o.x.coords) * 1.3; p = o.x.coords; }); if (picked.length) km += dist(p, V.a.ll) * 1.3; }
    add(t('plan.road.fuel'), km * C.fuelPerKm[0], km * C.fuelPerKm[1], t(V.R ? (s.rb === 'one' ? 'plan.road.fuelOne' : 'plan.road.fuelBack') : 'plan.road.fuelNear', { km: near5(km) }));
    if (nights) { const r = T.lodgingRate(P, (V.b || V.a).name, ti), rooms = Math.ceil(ppl / 2); add(t('plan.road.hotel'), r[0] * nights * rooms, r[1] * nights * rooms, t('plan.road.hotelNote', { nights, rooms })); }
    add(t('plan.road.food'), C.food[ti][0] * ppl * d, C.food[ti][1] * ppl * d, t('plan.road.foodNote', { ppl, d }));
    const need = (v) => picked.filter((o) => o.x.tickets && o.x.tickets.required === v).length, req = need(true), par = need('partial');
    add(t('plan.road.tickets'), (req * C.tickets.required[0] + par * C.tickets.partial[0]) * ppl, (req * C.tickets.required[1] + par * C.tickets.partial[1]) * ppl, t('plan.road.ticketsNote', { n: req + par }));
    const num = (n) => Math.round(n).toLocaleString('en-US'), range = (a, b) => `${T.money(P)} ${num(a)} – ${num(b)}`;
    const lo = rows.reduce((a, r) => a + r.lo, 0), hi = rows.reduce((a, r) => a + r.hi, 0);
    return { rows: rows.map((r) => ({ ...r, text: range(r.lo, r.hi) })), total: range(lo, hi), ppl, d, km };
  }
  function costHtml(ctx, s, b) {
    const { t, esc } = ctx;
    return `<h3>💰 ${t('plan.budgetTitle')}</h3><div class="pbudget__total"><b>${b.total}</b><small>${b.ppl} ${t('plan.travellersLower')} · ${b.d === 1 ? t('plan.road.oneDay') : t('plan.road.days', { n: b.d, nights: b.d - 1 })}</small></div>
      <ul class="pbudget__rows">${b.rows.map((r) => `<li><span><b>${esc(r.label)}</b><small>${esc(r.note)}</small></span><em>${r.text}</em></li>`).join('')}</ul><small class="muted">${s.from ? '' : t('plan.road.costNoDate') + ' '}${t('plan.road.costNote')}</small>`;
  }
  // The plan as it is saved, put in a calendar or sent
  function entry(ctx, s, V, picked) {
    const { t } = ctx, b = cost(ctx, s, V, picked);
    const road = V.R ? `${V.R.via.length ? t('plan.road.via') + ' ' + V.R.via.join(', ') : t('plan.road.direct')} · ${near5(V.R.km)} km · ${t('plan.road.about')} ${time(V.R.min)}` : t('plan.road.radius', { km: V.km });
    return { title: V.b ? `${V.a.name} → ${V.b.name}` : t('plan.road.titleNear', { from: V.a.name }), from: s.from, to: s.from ? s.to : '', facts: `${road} · ${b.ppl} ${t('plan.travellersLower')}`, places: picked.map((o) => short(o.x.name)), budget: b.total, rows: b.rows.map((r) => [r.label, r.text]) };
  }

  const ll = (p) => p[0].toFixed(5) + ',' + p[1].toFixed(5);
  // Google Maps links; long lists are cut into parts because Google limits the stops in one link
  function gmaps(V, picked) {
    let mid = picked.map((o) => o.x.coords), end = V.b ? V.b.ll : null;
    if (V.R && V.all.length > 1) {
      // keep Google on the chosen road: if no stop does that already, pass through the point furthest from the other roads
      const others = V.all.filter((R) => R !== V.R), gap = (p) => Math.min(...others.map((R) => project(R, p).off));
      if (!picked.some((o) => o.zone === 1 && gap(V.R.line[nearest(V.R, o.at)]) > 6)) {
        let best = 0, at = 0; const n = V.R.line.length, step = Math.max(1, Math.floor(n / 80));
        for (let i = 0; i < n; i += step) { const g = gap(V.R.line[i]); if (g > best) { best = g; at = i; } }
        if (best > 3) { const k = picked.filter((o) => o.zone === 0 || (o.zone === 1 && o.at < V.R.at[at])).length; mid = mid.slice(0, k).concat([V.R.line[at]], mid.slice(k)); }
      }
    }
    if (!end) { if (!mid.length) return []; end = mid[mid.length - 1]; mid = mid.slice(0, -1); }
    const pts = [V.a.ll, ...mid, end], out = [];
    for (let i = 0; i < pts.length - 1; i += 9) {
      const part = pts.slice(i, i + 10), w = part.slice(1, -1);
      out.push(`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${ll(part[0])}&destination=${ll(part[part.length - 1])}${w.length ? '&waypoints=' + encodeURIComponent(w.map(ll).join('|')) : ''}`);
    }
    return out;
  }
  const nearest = (R, at) => { let i = 0; while (i < R.at.length - 1 && R.at[i] < at) i++; return i; };

  function bind(ctx, root, s, h) {
    const V = resolve(ctx, s), { t, esc } = ctx, L = ctx.L;
    const sw = root.querySelector('[data-road-swap]');
    if (sw) sw.addEventListener('click', () => { [s.fp, s.fg, s.tp, s.tg] = [s.tp, s.tg, s.fp, s.fg]; s.rn = ''; s.pk = []; const y = scrollY; h.rerender(); scrollTo(0, y); });
    const bar = root.querySelector('#roadBar'); if (!bar) return;
    const known = new Set(V.items.map((o) => o.x.id)); s.pk = s.pk.filter((id) => known.has(id));
    const pins = {}, chosen = () => V.items.filter((o) => s.pk.includes(o.x.id));
    const cards = () => { root.querySelector('#roadCost').innerHTML = costHtml(ctx, s, cost(ctx, s, V, chosen())); };
    cards(); const keepPaint = h.keep(root.querySelector('#planKeep'), () => entry(ctx, s, V, chosen()));
    const paint = () => {
      const picked = chosen(), n = picked.length, links = n || V.b ? gmaps(V, picked) : [];
      bar.innerHTML = `<b>${n === 0 ? t('plan.road.picked0') : n === 1 ? t('plan.road.picked1') : t('plan.road.picked', { n })}</b><div class="btn-row">${links.map((u, i) => `<a class="btn btn--sm btn--primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${links.length > 1 ? t('plan.road.openPart', { n: i + 1 }) : t('plan.road.open')}</a>`).join('')}<button type="button" class="btn btn--sm btn--ghost" data-road-save>⭐ ${t('plan.road.save')}</button>${n ? `<button type="button" class="btn btn--sm btn--ghost rclear" data-road-clear>${t('plan.road.clear')}</button>` : ''}</div>`;
      bar.querySelector('[data-road-save]').addEventListener('click', () => { const b = root.querySelector('#planKeep [data-keep="save"]'); if (b) b.click(); });
      const c = bar.querySelector('[data-road-clear]'); if (c) c.addEventListener('click', () => { s.pk.slice().forEach(toggle); });
    };
    const toggle = (id) => {
      const i = s.pk.indexOf(id), on = i < 0; if (on) s.pk.push(id); else s.pk.splice(i, 1);
      root.querySelectorAll('[data-stop]').forEach((el) => { if (el.dataset.stop !== id) return; el.classList.toggle('on', on); const b = el.querySelector('[data-pick]'); b.setAttribute('aria-pressed', on); b.textContent = on ? '✓ ' + t('plan.road.added') : '＋ ' + t('plan.road.add'); });
      if (pins[id]) pins[id].setIcon(dot(on));
      h.save(); paint(); cards(); keepPaint();
    };
    root.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => toggle(b.dataset.pick)));
    paint();

    const el = root.querySelector('#roadMap'); if (!el || !L) return;
    const map = L.map(el, { scrollWheelZoom: false, attributionControl: true }); ctx.map = map;
    if (ctx.base) ctx.base(map); else L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' }).addTo(map);
    function dot(on) { return L.divIcon({ className: 'rpin' + (on ? ' on' : ''), html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] }); }
    const end = (p, txt) => L.marker(p.ll, { icon: L.divIcon({ className: 'pmap__pin', html: `<span style="background:#1c1a17">${txt}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] }), zIndexOffset: 500 }).addTo(map).bindPopup(`<b>${esc(p.name)}</b>`);
    if (V.R) {
      V.all.forEach((R, i) => { if (i !== V.i) L.polyline(R.line, { color: '#64748b', weight: 4, opacity: 0.45, dashArray: '6 7' }).addTo(map); });
      L.polyline(V.R.line, { color: '#c8642f', weight: 5, opacity: 0.9 }).addTo(map); end(V.b, 'B');
    }
    end(V.a, 'A');
    V.items.forEach((o) => { pins[o.x.id] = L.marker(o.x.coords, { icon: dot(s.pk.includes(o.x.id)) }).addTo(map).bindPopup(`<a href="/${ctx.cid}/${o.x.id}/">${esc(o.x.name)}</a>`); });
    const fit = () => map.fitBounds(L.latLngBounds(V.R ? V.R.line : V.items.map((o) => o.x.coords).concat([V.a.ll])), { padding: [24, 24], maxZoom: 13 });
    fit(); setTimeout(() => { if (ctx.map === map) { map.invalidateSize(); fit(); } }, 60);
  }

  window.TG_ROADS = { build, routes, project, dist, along, view, bind, gmaps, resolve, cost, entry };
})();
