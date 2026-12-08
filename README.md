# DVC Points Tracker

A single-user Disney Vacation Club points tracker. It is a static web app (plain HTML, CSS and JavaScript, no build step, no packages). Data stays in the browser's localStorage.

## Run

Serve the folder over HTTP (the service worker does not work from `file://`):

    python3 -m http.server 8000

Then open http://localhost:8000/. The app also works from a sub-path, for example GitHub Pages.

## Files

- `index.html`: markup and CSS.
- `js/data.js`, `js/render.js`, `js/helpers.js`, `js/modals.js`, `js/actions.js`: the app code. They are plain scripts that share globals and load in this order, after `point-charts.js` and `park-data.js`.
- `point-charts.js`: DVC point charts for 2026, 2027 and 2028, with source metadata per resort-year.
- `park-data.js`: park, event and ride data.
- `tools/pdf_text.swift`, `tools/verify_charts.py`: compare the charts with Disney's PDFs (see Data sources). `tools/make_icons.py` generates the icons.
- `sw.js`, `offline.html`, `manifest.json`, `icons/`: offline and install support. Bump `CACHE_NAME` in `sw.js` and list any new file there when assets change.

## Test

    sh tests/run.sh

This starts a local server on port 8765, runs `tests/smoke.html`, `tests/charts.html` and `tests/sw.html` in headless Google Chrome (macOS path in the script), and stops the server. It exits 0 only if every check passes and Chrome logs no console errors. Add `TZ=America/Los_Angeles` or `TZ=Pacific/Auckland` in front to test other time zones.

`tests/charts.html` checks chart structure only: 7 seasons per resort-year, every day of the year in exactly one season, the same room keys in every season, and Fri/Sat points at or above Sun-Thu. It does not prove the numbers match Disney's charts.

## Data sources

- The 2026, 2027 and 2028 point charts come from Disney's official point chart PDFs (documents.disneyvacationclub.com). The per-resort source, URL, retrieval date and status are in `point-charts.js` (`getChartMeta`) and shown next to calculator results. Animal Kingdom 2028 (Jambo House and Kidani Village) matches the PDF but has no second source, so it stays `single-source`. Full notes are in `.agents/tasks/review.md` under "Data sources and gaps".
- `python3 tools/verify_charts.py` compares every resort-year (13 resorts, 2026 to 2028) cell by cell with the Disney PDFs. It downloads a missing PDF from the chart's `sourceUrl` into `/tmp/dvc-verify` (or `DVC_VERIFY_DIR`) and extracts text with `swift tools/pdf_text.swift`. A chart marked `confirmed` without a Disney PDF source counts as a failure. Exit status 1 on any mismatch.
- Every contract's use year is September (confirmed by the owner). The banking deadline is calculated from it (last day of month 8, 30 April) and is still labelled as an estimate, because the app has not read Disney's banking chart for the contract. A date entered on the contract replaces it.
- Lifetime Stats shows the cash value of points used at the rates you enter under Points Strategy (per use year). With no rate it asks you to set one.
- Park hours, Lightning Lane prices and 2026 event dates are marked unverified. 2027 and 2028 event dates are unavailable until published.

## Personal data warning

On a first load with no stored data, the app starts from a seed in `js/data.js` (`DEFAULT_DATA`) that holds the owner's membership IDs, contract IDs and confirmation numbers. Remove or replace it before sharing or publishing this folder. Stored data uses the localStorage key `dvc-tracker-data-v2` with a `schemaVersion` (currently 5). `migrateData` upgrades older data in place, and the app keeps snapshots before imports and migrations (Backup section).
