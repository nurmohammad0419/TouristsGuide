# Road data for the trip planner

These scripts made `data/saudi-arabia/roads.js`. Run them again only to refresh the roads.

1. In an empty work folder, download the Saudi Arabia extract as `sa.pbf`
   (https://download.openstreetmap.fr/extracts/asia/saudi_arabia-latest.osm.pbf).
2. `pip install osmium numpy scipy`
3. From that folder, run the six scripts in number order. The last one writes `roads.json`
   (`places` and `edges`), which goes into `TG.registerRoads('saudi-arabia', { ... })`.
   `2_towns.py` reads the governorate list from the site, so run it with the repository in place.
4. `node tools/road-check.js` must pass.

Three governorates have no mapped town centre in OpenStreetMap and are not offered: Al-Udayd, Al-Bayda, Abanat.
Seven more (Turubah, Balqarn, Tarib, Al-Amoah, Hait, Shamli, Wadi al-Fara) use positions from Nominatim, set in `4_skeleton.py`.

Road data (c) OpenStreetMap contributors, ODbL 1.0. The derived file stays under the ODbL.
