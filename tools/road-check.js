/* Checks the road planner data and logic: node tools/road-check.js */
const fs = require('fs');
global.window = global; global.location = { pathname: '/saudi-arabia/plan/', search: '', href: 'x' }; global.history = { replaceState() {} };
let D, C, P, M;
global.TG = { registerCountry: (i, l, d) => { C = d; }, registerRoads: (i, d) => { D = d; }, registerPlanner: (i, d) => { P = d; } };
const load = (f) => new Function(fs.readFileSync(f, 'utf8'))();
['data/saudi-arabia/en.js', 'data/saudi-arabia/plan.js', 'data/saudi-arabia/roads.js', 'js/roads.js', 'js/planner.js'].forEach(load);
let bad = 0; const ok = (name, c, extra = '') => { if (!c) bad++; console.log((c ? 'OK   ' : 'FAIL ') + name + (c ? '' : ' ' + extra)); };
const R = window.TG_ROADS, G = R.build(D), at = (r, n) => G.places.find((p) => p.region === r && p.name === n);
const NO_TOWN = ['Al-Udayd', 'Al-Bayda', 'Abanat']; // no mapped town centre in OpenStreetMap
const want = C.regions.flatMap((r) => [r.capital, ...r.governorates].map((g) => [r.id, g]));
ok('every governorate is in the list', want.every(([r, g]) => at(r, g) || NO_TOWN.includes(g)), want.filter(([r, g]) => !at(r, g) && !NO_TOWN.includes(g)).join(' '));
const land = G.places.filter((p) => p.region && p.node >= 0), hub = at('riyadh', 'Riyadh');
ok('every mainland town has a road to Riyadh', land.every((p) => p === hub || R.routes(G, p, hub).length));
const r = R.routes(G, at('tabuk', "Al-Bad'"), at('tabuk', 'Tabuk')), via = r.map((x) => x.via.join());
ok("Al-Bad' to Tabuk offers the Sharma and the Bir Ibn Hirmas roads", /Sharma/.test(via) && /Bir Ibn Hirmas/.test(via), via.join(' / '));
ok("Al-Bad' to Tabuk distance is sensible", r[0].km > 205 && r[0].km < 250, r[0].km);
ok('roads come fastest first or close to it', r.every((x) => x.min <= r[0].min * 1.65 + 15));
const t = (k, v) => k + (v ? JSON.stringify(v) : ''), esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const page = (q) => { location.search = '?' + q; return window.TG_PLANNER.render({ cid: 'saudi-arabia', data: C, P, G: null, L: {}, roads: D, t, esc, icon: {}, img: () => '', cover: () => '', toast() {} }); };
const q = "o=inside&im=road&fp=tabuk&fg=Al-Bad'&tp=tabuk&tg=Tabuk";
const h1 = page(q), h2 = page(q + '&rn=2');
const ids = (h) => [...h.matchAll(/data-stop="([^"]+)"/g)].map((m) => m[1]);
ok('both roads list spots, and the lists differ', ids(h1).length > 3 && ids(h2).length > 3 && ids(h1).join() !== ids(h2).join());
ok('no closed spot is suggested', ids(page('o=inside&im=near&fp=riyadh&fg=Riyadh&rd=100')).every((id) => C.spots.find((x) => x.id === id).status !== 'closed'));
ok('a road trip shows its result without dates', /id="planResult"/.test(h1) && !/name="group"/.test(h1));
{
  const ctx = { cid: 'saudi-arabia', data: C, P, roads: D, t }, st = (o) => ({ im: 'road', fp: 'tabuk', fg: "Al-Bad'", tp: 'tabuk', tg: 'Tabuk', rn: '1', pk: [], ppl: '2', bl: 'eco', from: '', to: '', days: 0, ...o });
  const s1 = st(), v1 = R.resolve(ctx, s1), one = R.cost(ctx, s1, v1, []), s3 = st({ from: '2027-01-30', to: '2027-02-01', days: 3 }), three = R.cost(ctx, s3, v1, []), oneWay = R.cost(ctx, st({ rb: 'one' }), v1, []);
  ok('the budget has no hotel for one day and two nights for three days', one.rows.length === 2 && three.rows.some((x) => /hotelNote.*"nights":2/.test(x.note)));
  ok('driving back doubles the distance', Math.abs(one.km - 2 * oneWay.km) < 0.01);
  const e = R.entry(ctx, s3, v1, v1.items.slice(0, 12)); e.id = 'x1'; e.q = '?' + 'o=inside';
  const ics = window.TG_PLANNER.icsText(ctx, e);
  ok('saved entry holds places and budget', e.places.length === 12 && /^SAR [\d,]+ – [\d,]+$/.test(e.budget));
  ok('calendar entry ends the day after the last day', /DTSTART;VALUE=DATE:20270130\r\nDTEND;VALUE=DATE:20270202\r\n/.test(ics) && ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75 * 3));
  ok('Google Calendar gets the same dates', /dates=20270130\/20270202/.test(window.TG_PLANNER.googleCal(ctx, e)));
}
ok('the road through Makkah warns non-Muslims', /only Muslims may enter/.test(page('o=inside&im=road&fp=makkah&fg=Jeddah&tp=makkah&tg=Makkah')) && !/only Muslims may enter/.test(h1));
ok('island: ferry message, no road', /plan\.road\.noRoad/.test(page('o=inside&im=road&fp=jazan&fg=Jazan&tp=jazan&tg=Farasan Islands')));
ok('old province links still open the province planner', /name="curProv"/.test(page('o=inside&cp=tabuk&dp=madinah')));
ok('OpenStreetMap is credited', /plan\.road\.osm/.test(h1));
location.search = '?' + q; const V = R.resolve({ cid: 'saudi-arabia', data: C, P, roads: D }, { im: 'road', fp: 'tabuk', fg: "Al-Bad'", tp: 'tabuk', tg: 'Tabuk', rn: '2', pk: [] });
ok('Google Maps link is held on the chosen road', /waypoints=/.test(R.gmaps(V, [])[0]));
ok('many stops are split into parts', R.gmaps(V, V.items.concat(V.items).slice(0, 20)).length >= 2);
console.log(bad ? `\n${bad} FAILING` : '\nroad planner checks passed'); process.exit(bad ? 1 : 0);
