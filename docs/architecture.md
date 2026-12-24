# Architecture

A static site with no framework and no build step. The browser loads one page, three JSON files and the pictures it needs.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of The 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## Where things are

| Path | What it does |
| --- | --- |
| `index.html` | The page: header, four tabs, footer, and one empty `<dialog>` |
| `404.html` | Shown by GitHub Pages for any unknown address |
| `assets/app.js` | Draws the tabs from the data, opens doors, and runs the Easter eggs |
| `assets/fairy-art.js` | Maps each `iconId` in the data to a picture |
| `assets/styles.css` | All styling, including phones, print and reduced motion |
| `data/incidents.json` | The 31 December days, and the breach counter's number |
| `data/wave-2026.json` | Incidents and rulings from outside the December doors |
| `data/media-2026.json` | The Media Archives, newest first |
| `scripts/validate.mjs` | Checks the data, citations, artwork, links and the numbers in these docs |

## Opening a new door

1. In `data/incidents.json`, replace the day's sealed entry with an `openable` or `postcard` one. Cite specific articles, and set each `verifiedDate` to the day you opened it.
2. In the same file, update `openThroughDay`, `daysSinceLastMajorBreach`, `lastMajorBreachNote` and `lastUpdated`.
3. Add the matching entry at the top of `data/media-2026.json`. Set `lastUpdated` there and in `data/wave-2026.json` too.
4. Add the picture (see below), then run `node scripts/validate.mjs`. It lists every count and date in the docs that needs changing.

A sealed door whose date has arrived reads "Opening soon" until its entry is published.

## Adding a picture

Save a square JPEG, 640×640, in `assets/medieval/doors/` or `assets/medieval/wave/`, and add a line for its `iconId` in `assets/fairy-art.js`.

If the picture is not ready, use a line in `PLACEHOLDER_ART_MAP`. It borrows spare pictures from the same set. When the real one arrives, point the line at it and move it to `DOOR_ART_MAP`. The validator reports any picture that nothing uses.

## Design rules

- **One look:** a 1480s Flemish *Book of Hours* with Australian animals and plants. Colours and fonts are variables at the top of `styles.css`.
- **Phones first:** most visitors are on phones. Two doors sit side by side down to 320px, controls are at least 40px high on touch screens, and nothing scrolls sideways.
- **Fonts:** Uncial Antiqua (the gilded T), Cormorant Garamond (titles and buttons), Cinzel (numbers), EB Garamond (captions and quotes), and Plus Jakarta Sans (body text). Only the weights in use are shipped.
- **Motion:** doors swing, tabs fade and gold motes drift. All of it stops for visitors who ask for reduced motion.
- **Back closes a door.** The first door opened adds one history entry, so a phone's Back gesture returns to the calendar instead of leaving the site.
- **Printing:** a quiet-day postcard prints on one 6×4 inch sheet. Everything else prints on normal paper.

## Easter eggs

1. Three clicks on the gilded T send a magpie across the screen.
2. Five clicks on the breach counter make it glitch, then it returns to the real number.
3. Searching the archives for `password123`, `qwerty` or `admin` earns a comment.
4. Lighting all five stars completes the Southern Cross.
5. A ringtail possum peeks in with advice after 14 seconds, then every 42.
6. The developer console has a greeting.

## Privacy and security

- No cookies or ad trackers. Visits are counted with Cloudflare Web Analytics, which is cookieless.
- Fonts are served from this site. Opened doors are remembered only in the visitor's own browser.
- A Content-Security-Policy on both pages allows scripts from this site and Cloudflare's analytics, and nothing else. Any new outside service has to be added there.

## Tests

- `scripts/validate.mjs` needs no install.
- `tests/validate.test.mjs` breaks a copy of the repository in different ways, to prove the validator notices.
- `tests/site.spec.mjs` runs in Playwright on iPhone (WebKit), Android and desktop (Chromium). It covers doors, links, keyboard use, printing, Easter eggs and accessibility (axe). It reads the live data, so opening a door needs no test changes. Analytics is blocked, so tests never count as visits.

## Publishing

A push to `main` runs `.github/workflows/pages.yml`: every check first, then the site goes to `https://tamdrinhq.github.io/2026-security-advent-calendar/`. The repository's **Settings → Pages → Source** must be set to **GitHub Actions**.
