# Prague with Claude

A two-day self-guided guide to Prague, built with Claude (Opus 5.5) on the Claude mobile app during the trip.

- **Day 1:** a walking tour of the major sights, starting at the statue of St. Wenceslas, with detours to Prague Castle and the Comenius Museum, plus the Christmas markets.
- **Day 2:** a day themed around education: libraries, learning and Advent.

Every stop has a map, walking directions and a short historical write-up. The home page also shows some of the prompts used to build the guide.

**Live site:** http://jingyun.xyz/prague-with-claude/

## How it's built

A Jekyll site, deployed by GitHub Pages from the `main` branch.

- `_stops/`: the Day 1 stops, one Markdown file each. The front matter holds the order, coordinates and walking directions.
- `_day2/`: the Day 2 stops, in the same format.
- `index.html`, `day-1.html`, `day-2.html`, `tips.md`: the main pages.
- `_layouts/` and `_includes/`: the page templates, the stop list and the map data.
- `assets/js/map.js`: the route maps. They use [Leaflet](https://leafletjs.com/) (bundled in `assets/lib/`) with OpenStreetMap tiles.

To preview locally, run `jekyll serve`, then open http://localhost:4000/prague-with-claude/
