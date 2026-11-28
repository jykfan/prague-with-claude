# Prague on Foot

A self-guided walking tour of Prague 1 — 24 stops from the statue of St. Wenceslas to the National Theatre, with a short historical write-up for each stop.

Built with Jekyll and deployed to GitHub Pages by `.github/workflows/pages.yml`.

- Stops live in `_stops/` (one Markdown file each; front matter holds order, coordinates and walking directions).
- Map: Leaflet (vendored in `assets/vendor/leaflet`) with OpenStreetMap tiles.

Local preview: `jekyll serve` then open http://localhost:4000/vibe-orange/
