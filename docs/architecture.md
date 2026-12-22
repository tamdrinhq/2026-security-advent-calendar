# Architecture & GitHub Pages Deployment

**The 2026 Australian Security Advent Calendar** is a zero-build, static-first web application built in a single unified **Australian Golden Age Fairy Tale** visual system (*Arthur Rackham × May Gibbs × Ivan Bilibin*).

## Visual Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of The 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## Unified Design & Native Motion

- **Single cohesive world across all 4 tabs:** Aged vellum (`#F6EFE0`), soft parchment (`#FBF6EA`), eucalyptus-ebony ink (`#1C2B24`), Waratah crimson (`#9E2126`), royal lapis (`#28477A`), and antique gold leaf (`#B88732`), paired with `Uncial Antiqua` (gilded historiated `[T]` initial square), `Cormorant Garamond` Italic (Renaissance chancery fairy-tale title & Gothic tabs), `Cinzel` (tabular `0 1` counter & day medallions), `EB Garamond`, and `Plus Jakarta Sans`.
- **Concept 1 Illuminated Rubric header & 4 Gothic pointed-arch folio tabs:** Open ivory double-framed cartouche with crimson corner diamond buds, rubricated eyebrow (`ANNO MMXXVI | AN AUSTRALIAN CHRONICLE`), gilded `[T]` initial square (Easter Egg #1 trigger), and 4 pointed-arch folio ledger tabs (`I. Advent Calendar`, `II. The 2026 Wave`, `III. Media Archives`, `IV. Protect Yourself`) with zero phantom SVG spacing.
- **Strictly 2026 exact-date doors & printable postcards:** 20 exact-date December 2026 incident doors, 2 breach-free **Style A** printable 6×4 dual-panel holiday postcards (a 6×4 landscape print layout with Padlock Wombat stamp and editable `To:` / `From:` lines), and 9 wax-sealed future doors (`23–31 Dec`). A sealed door whose date has arrived reads "Opening soon" until its entry is published. Non-December 2026 milestones live in **The 2026 Wave** (`data/wave-2026.json`).
- **Subtle animated craft (`prefers-reduced-motion` safe):**
  - Folio-anchored fading double gold edge rails (never cutting through corner animals)
  - Bespoke 1480s *Book of Hours* Australian native flora & fauna marginalia (`assets/medieval/corner-*.webp`, anchored to the folio frame so they never collide with doors while scrolling): Kookaburra, Waratah, Sturt’s Desert Pea, Golden Wattle, scroll-bearing Magpie, Golden Banksia, Ringtail Possum, Echidna, Flannel Flowers, and crowned Platypus
  - **28 medieval miniatures:** AI-generated pen-and-watercolor scenes including `assets/medieval/doors/day-01.jpg`–`day-21.jpg`, the Padlock Wombat postcard (`assets/medieval/doors/postcard-wombat.jpg`), and all 6 `Protect Yourself` plates (`assets/medieval/guide/plate-1.jpg`–`plate-6.jpg`)
  - Lightweight `<canvas>` drifting warm gold vellum motes
  - 3D brass-hinged arched doors (`rotateY(-108deg)`) & elastic crimson wax-seal rattle on sealed days
  - Animated vellum-and-brass split-flap breach counter (`daysSinceLastMajorBreach` in `data/incidents.json`, updated by hand)
  - Native **View Transitions API** & **CSS Scroll-Driven Animations**
- **6 Unified Medieval Easter Eggs:**
  1. Swooping *Book of Hours* magpie sprite (`assets/medieval/eggs/magpie-swoop.webp`, click the crimson Uncial `T` 3×)
  2. 5-click breach counter glitch (snaps back to the live count)
  3. `password123` / `qwerty` / `admin` trap in `Media Archives` search
  4. Interactive 5-star gilded medieval Southern Cross constellation connect
  5. Peeking *Book of Hours* ringtail possum sprite (`assets/medieval/eggs/possum-peek.webp`) offering rotating Australian advice
  6. DevTools Console ASCII secret & hygiene badge
  - All Easter egg toasts render as warm illuminated parchment banners matching the manuscript theme.
- **Privacy & Official Footer:** No cookies or ad trackers (uses cookieless Cloudflare Web Analytics; opened doors stay in localStorage; fonts are self-hosted from `assets/fonts/`); exact official `tamdrin.com.au` inline SVG logo (light-theme `#161B22` wordmark + `#1F9E68` mint cursor).

## Opening a New Door

1. Replace the sealed entry in `data/incidents.json` with an `openable` or `postcard` one, citing specific articles.
2. Update `openThroughDay`, `daysSinceLastMajorBreach`, `lastMajorBreachNote` and `lastAudited` in the same file.
3. Add the matching `data/media-2026.json` entry, then update the day counts in the docs. `node scripts/validate.mjs` lists anything missed.

## Tests

- `scripts/validate.mjs`: data, dates, sources, local links and the counts quoted in these docs. No install needed.
- `tests/validate.test.mjs`: breaks a copy of the repository in different ways to prove the validator notices.
- `tests/site.spec.mjs`: Playwright tests on iPhone (WebKit), Android and desktop (Chromium) for doors, links, keyboard use, printing, Easter eggs and accessibility (axe). They read the live data, so opening a door needs no test changes. Cloudflare analytics is blocked during tests.

Playwright and axe are development tools only; nothing in `node_modules` is published.

## Enabling Public GitHub Pages

1. Push to `main` on `github.com/tamdrinhq/2026-security-advent-calendar`.
2. In GitHub, open **Settings → Pages → Source: GitHub Actions**.
3. `.github/workflows/pages.yml` runs every check, then publishes to `https://tamdrinhq.github.io/2026-security-advent-calendar/`.
