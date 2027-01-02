# GoSpotGuide

A travel guide website that covers a country spot by spot. Each country page has:

1. **A country overview**: an intro, key facts, geography, history, culture, climate and the UNESCO sites.
2. **Administrative divisions**: every province (region), with its capital, area, population and governorate list.
3. **Tourist spots**: each spot has its province, history, religious significance, highlights, a photo gallery with a full-screen viewer, opening hours, ticket and booking details with official links, how to get there, an interactive map and travel tips.

Countries live on the site:

| Country | Spots | Divisions | Trip Planner |
|---|---|---|---|
| 🇸🇦 Saudi Arabia | 926 | 13 provinces, 141 governorates | yes |
| 🇹🇷 Türkiye | 88 | 7 regions, 81 provinces | yes |
| 🇦🇪 United Arab Emirates | 278 | 7 emirates | yes |
| 🇪🇬 Egypt | 138 | 10 regions | yes |

The Trip Planner wizard is per country and needs a `data/<country>/plan.js` file. Countries without one simply do not show the Trip Planner link.

### Saudi Arabia administrative data (verified 16 December 2026)
- **13 provinces (regions)** and **141 governorates (including 3 disputed entries; not all independently confirmed by an authoritative source).** Each province is also administered from its regional capital (Riyadh, Makkah, Madinah, Dammam, Abha, Buraidah, Tabuk, Hail, Jazan, Najran, Al-Bahah, Arar, Sakaka), which is not counted as a governorate. Counting the 13 capital areas as well gives 154 administrative units.
- Per province: Riyadh 22, Makkah 16, Madinah 8, Eastern 12, Asir 18, Qassim 13, Tabuk 6, Hail 8, Jazan 16, Najran 6, Al-Bahah 9, Northern Borders 3, Al-Jawf 4.
- NEOM is shown on the Tabuk page as an *area*, not a governorate, and is not counted.
- **Sources**: [Saudipedia — Provinces of Saudi Arabia](https://saudipedia.com/en/provinces-of-saudi-arabia) (per-province lists; the count above follows it), cross-checked with Saudipedia's emirate pages and [Wikipedia's list of governorates](https://en.wikipedia.org/w/index.php?title=List_of_governorates_of_Saudi_Arabia&oldid=1386939074). The full source list is in `admin.sources` in `data/saudi-arabia/en.js`.
- **Disputed entries**: these three stay in the lists because Saudipedia's per-province page includes them, but other sources disagree. They are not confirmed:
  - **Suwayr (Al-Jawf):** Saudipedia's "Provinces of Saudi Arabia" says Al-Jawf has four governorates including Suwayr, and Wikipedia lists it. Saudipedia's "Emirate of Al-Jawf Province" says three governorates and does not mention it.
  - **Abanat (Qassim):** Saudipedia's "Provinces of Saudi Arabia" and "Emirate of Qassim Province" pages list 13 governorates including Abanat. Saudipedia's "Qassim Province" page says twelve and leaves it out.
  - **Al-Farshah (Asir):** Saudipedia's "Provinces of Saudi Arabia" lists it among Asir's eighteen governorates. English Wikipedia's list gives 17 and leaves it out.
  - Without these three the total would be 138. The same notes are in `admin.disputed` in `data/saudi-arabia/en.js`. The Ministry of Interior or the Umm al-Qura gazette would settle them.
- The earlier figure of 139 matched no source list: it came from Wikipedia's "Provinces of Saudi Arabia" summary table, which disagrees with that site's own per-governorate list (140).
- `npm run validate` checks the lists against these stats and this table (see below).

## Features
- Dark and light themes, glass styling, parallax heroes, scroll reveal effects and animated counters
- Instant search (press `/` or `Ctrl+K`), filters by province and category, and sorting
- Interactive Leaflet/OpenStreetMap maps for each country and spot
- Many spot coordinates were checked against open map data: OpenStreetMap (© OpenStreetMap contributors, ODbL), GeoNames (CC BY 4.0) and Overture Maps places
- Layouts for phone, tablet and desktop, with RTL support ready for Arabic or Urdu
- **Trip Planner** wizard (`#/c/<country>/plan`): visa check by nationality/residence, dates, group type, transport and arrival airport → a day-by-day itinerary with bookings, documents, lodging areas and a budget. Generic logic lives in `js/planner.js`; every country-specific rule is in `data/<country>/plan.js`.
- Plain HTML, CSS and JS with no build step. It runs from any static host (GitHub Pages, Netlify) or straight from `index.html`.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
This serves the site exactly as the browser runs it (clean-URL client-side
router, hash-based old links redirected). For the full pre-rendered static
build (what actually gets deployed), see **Static build & SEO** below.

## Project structure
```
index.html              page shell (reused as the template for every built page)
css/styles.css          design system & layout
js/config.js            languages + country registry
js/render.js            shared page templates — used by the browser (js/app.js)
                        AND by tools/build.js in Node, so pre-rendered HTML and
                        client-rendered HTML are always identical
js/app.js               router (History API, clean paths), search, maps, lightbox
i18n/en.js, i18n/ar.js   interface text (English, Arabic)
i18n/text/              translated country text (source for /ar/ pages)
data/<country>/en.js    all content for that country (English)
data/<country>/media.js photos for each spot (Wikimedia Commons, NASA, Copernicus Sentinel-2 satellite views)
data/<country>/plan.js  Trip Planner rules (optional)
assets/photos/<spot-id>/  downloaded photos + -sm thumbnails
tools/build.js          SSG build: generates dist/ (every page as real static HTML)
```

## Static build & SEO
```bash
npm run build   # validates all content, then builds dist/
npm run serve   # serves dist/ on :8080 to check the real built output
```
`npm run build` generates a fully static `dist/` folder: clean URLs
(`/<country>/`, `/<country>/<province>/`, `/<country>/<spot-id>/`,
`/<country>/plan/`), each with a unique `<title>`, meta description,
canonical link, Open Graph/Twitter tags, `TouristAttraction`/`Place`/
`BreadcrumbList` JSON-LD, and the full spot content pre-rendered into the
HTML body — so it's crawlable without JavaScript. It also writes
`sitemap.xml` and `robots.txt`. The client-side app (`js/app.js`) then
hydrates on top of the same markup for maps, search, filters and the Tour
Plan wizard. `dist/` is git-ignored — a fresh build runs on every deploy
(see `.github/workflows/deploy.yml`).

Photos: `assets/photos/` also keeps the original JPGs that
`tools/optimize-images.js` converted to WebP. The build copies a photo into
`dist/` only when its path appears in a source file (`data/`, `js/`, `css/`,
`i18n/`, `index.html`), together with its `-sm` thumbnail, because the
templates derive `name-sm.<ext>` from `name.<ext>`. Unreferenced `.jpg`/`.jpeg`
files stay in the repo but are not deployed; every other file is copied as
before. **If you add a photo, reference it in `media.js` (or another source
file), or it won't be on the live site.**

The Trip Planner wizard itself is inherently interactive (dates, group type,
budget), so its static page pre-renders the hero plus a plain list of the
country's itinerary clusters/spots for crawlers; the step-by-step wizard
still only runs once `js/planner.js` loads in the browser.

Other languages have their own pages under `/<code>/` (Arabic: `/ar/...`),
built by the same script for the languages in `js/config.js`. The country text
comes from `i18n/text/<country>/<code>/*.json`, which maps each English string
to its translation (`tools/translate.js`); anything not translated yet, or whose
English has changed since, is shown in English. A spot page that is still partly
in English is `noindex` and left out of the sitemap until it is complete.
`node tools/ar-check.js` reports what is missing.

## Adding content
- **Add or edit a spot:** add or edit an object in `spots` in `data/<country>/en.js`. The template comment at the top of that file lists the fields.
- **Add photos:** add `{ src, credit, license, page }` entries under the spot id in `data/<country>/media.js`.
- **Add a country:** create `data/<new-country>/en.js` (copy an existing file as a template) and `media.js`. Then set the country's `status: 'live'` in `js/config.js` and give it a `cover` image. Set `nativeLang` in the data file so native-script names are tagged with the right language. Add `plan.js` only if you want the Trip Planner for that country.
- **Check a data file** before committing:
  ```bash
  node tools/validate.js data/<country>/en.js data/<country>/media.js
  ```
  It checks ids, regions, categories, coordinates, required fields and UNESCO cross-references. For administrative data it also checks:
  - duplicate region ids, and missing region names, native names or capitals;
  - empty or duplicate (within a region) governorate names, compared ignoring Al-/Ad- prefixes and apostrophes. The same name in two different regions is only a warning, because some countries reuse district names;
  - the capital rule set by `admin.capitalCounted`: excluded from the list (Saudi Arabia) or required in it;
  - that the file sits in a folder named after its registered country id;
  - the `admin` block: `unitLabel`, `verifiedOn` (YYYY-MM-DD), at least one source with a URL, and `disputed` entries pointing at real governorates. A country without an `admin` block gets a warning;
  - that the region and governorate stats, and this README's summary table, match the actual lists. An out-of-date spot count in the README is only a warning.
- **Data quality report (report-only):**
  ```bash
  npm run build    # the link check reads dist/
  npm run report   # or: node tools/report.js [--verbose] [--json <file>] [--no-links] [--strict]
  ```
  `tools/report.js` reads every live country and prints findings as ERROR (broken), WARN (probably wrong, needs a human look) or INFO (coverage facts), each with a `file:line` reference. It changes no files and is **not** part of `npm run validate` or `npm run build`, so it never blocks a deploy. It always exits 0, unless you pass `--strict`, which exits 1 when there are errors. It checks:
  - coordinates inside the country's bounding box (boxes are set in `tools/report.js`), 0,0 points, and exact-looking coordinates with only one decimal place;
  - URL collisions: a region id equal to a spot id, ids equal to reserved routes (`plan`), country ids equal to top-level pages, non-slug ids, and spot ids reused across countries (they would share `assets/photos/<id>/`);
  - spots whose `city` matches a district of a different region, or no district at all, plus capitals listed as another region's governorate. The "Verification pending" entries are listed as info;
  - spots at identical coordinates, or within 50 m when one is marked approx (likely placeholders), as warnings. Exact points close together are info, because they are usually real neighbours;
  - spots without photos and spots with approximate coordinates, per region;
  - `meta.lastReviewed` and `admin.verifiedOn`: missing, unparseable, older than 12 months, or in the future. Also spots with `status: 'check'` and spots without any external reference;
  - images: missing files, missing thumbs, non-WebP files, files over 400 KB, missing credit or license, and files in `assets/photos` that nothing references, and whether any of them still get deployed;
  - tickets: an empty price, "Required" shown next to an unconfirmed price, "Required" with no link or instructions, and "Not required" with a paid price;
  - UNESCO: spots flagged `unesco` but not linked from the list, list entries without a spot or pointing at an unflagged spot, duplicates, and the UNESCO stat against the list length;
  - after a build, every internal `href`/`src`, canonical, `og:url`/`og:image` and sitemap URL in `dist/` resolves to a real file, with no duplicate sitemap URLs.
- **Add a language:** copy `i18n/en.js` to `i18n/<code>.js` and translate it. Add the language to `languages` in `js/config.js` with the `countries` it covers, and put the translated texts in `i18n/text/<country>/<code>/*.json`.

### Writing a country's plan.js
`js/planner.js` contains no country-specific text. Each `data/<country>/plan.js` supplies:

| Key | What it does |
|---|---|
| `country`, `currency`, `defaultAirport` | ISO code, budget currency, pre-selected gateway |
| `visa` | ordered rules (`own`, `free`, `evisa`, `resident`, `visaHolder`, `none`), each `{codes, title, text}`; the first match wins |
| `faith` | **optional.** Adds the religion question and pilgrimage-first routing (permits, ritual documents, the ihram note). Omit it and the planner never asks about religion — Türkiye omits it, Saudi Arabia uses it. |
| `tour.core` / `tour.extras` | which clusters a trip from abroad starts with per arrival airport, and the optional regions offered |
| `clusters` | ordered spot ids per city; `dayTrip: true` for long-drive days, `minSpots` to protect a cluster when the plan is trimmed |
| `hubs`, `airports`, `corridors` | one base city per region, gateways, and how to travel between regions |
| `arrival` | what to do on landing, per airport: `{car, public, pilgrim?}` |
| `costs`, `stay` | budget bands and area advice per city |
| `bus`, `rideHailing`, `railBookings`, `strenuous`, `tips` | local operators, spots to skip for families, standing advice |

Check a planner after editing:
```bash
node tools/plan-check.js
```

## Data notes
Opening hours, prices and booking rules change often, and Türkiye raises its museum fees in euros most years. Every price on the site is indicative; each page links to the official source (Nusuk and VisitSaudi for Saudi Arabia, muze.gov.tr and GoTürkiye for Türkiye). Photos come from Wikimedia Commons, and each image links to its author and license page.

### Marking a spot as closed
Add these two fields to a spot in `data/<country>/en.js`:
```js
status: 'closed',
notice: 'This site is currently closed. We will update this page when it reopens.',
```
The card gets a red "Temporarily closed" badge and the spot page shows the notice at the top. When the spot reopens, delete both lines.

If a closure is **not confirmed**, use `status: 'check'` instead. That shows an orange "Check status before visiting" badge and notice.
