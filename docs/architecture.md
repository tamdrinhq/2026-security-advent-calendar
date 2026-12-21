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
- **Strictly 2026 exact-date doors & printable postcards:** 15 exact-date December 2026 incident doors, 6 breach-free **Style A** printable 6×4 dual-panel holiday postcards (`@media print` landscape layout with Padlock Wombat stamp and editable `To:` / `From:` lines), and 10 honestly wax-sealed future doors (`22–31 Dec`). Non-December 2026 milestones live in **The 2026 Wave** (`data/wave-2026.json`).
- **Subtle animated craft (`prefers-reduced-motion` safe):**
  - Folio-anchored fading double gold edge rails (never cutting through corner animals)
  - Bespoke 1480s *Book of Hours* Australian native flora & fauna marginalia PNGs (`assets/medieval/corner-*.png`, anchored to the folio frame so they never collide with doors while scrolling): Kookaburra, Waratah, Sturt’s Desert Pea, Golden Wattle, scroll-bearing Magpie, Golden Banksia, Ringtail Possum, Echidna, Flannel Flowers, and crowned Platypus
  - **28 bespoke medieval miniatures:** Hand-inked pen-and-watercolor scenes including `assets/medieval/doors/day-01.jpg`–`day-21.jpg`, the Padlock Wombat postcard (`assets/medieval/doors/postcard-wombat.jpg`), and all 6 `Protect Yourself` plates (`assets/medieval/guide/plate-1.jpg`–`plate-6.jpg`)
  - Lightweight `<canvas>` drifting warm gold vellum motes
  - 3D brass-hinged arched doors (`rotateY(-108deg)`) & elastic crimson wax-seal rattle on Days `22–31`
  - Animated vellum-and-brass split-flap `01` breach counter
  - Native **View Transitions API** & **CSS Scroll-Driven Animations**
- **6 Unified Medieval Easter Eggs:**
  1. Swooping *Book of Hours* magpie sprite (`assets/medieval/eggs/magpie-swoop.png`, click the crimson Uncial `T` 3×)
  2. 5-click `00` breach counter glitch (`01` → back to `00`)
  3. `password123` / `qwerty` / `admin` trap in `Media Archives` search
  4. Interactive 5-star gilded medieval Southern Cross constellation connect
  5. Peeking *Book of Hours* ringtail possum sprite (`assets/medieval/eggs/possum-peek.png`) offering rotating Australian advice
  6. DevTools Console ASCII secret & hygiene badge
  - All Easter egg toasts render as warm illuminated parchment banners matching the manuscript theme.
- **Privacy & Official Footer:** No cookies or ad trackers (uses cookieless Cloudflare Web Analytics; opened doors stay in localStorage); exact official `tamdrin.com.au` inline SVG logo (light-theme `#161B22` wordmark + `#1F9E68` mint cursor).

## Enabling Public GitHub Pages

1. Push to `main` on `github.com/tamdrinhq/2026-security-advent-calendar`.
2. In GitHub, open **Settings → Pages → Source: GitHub Actions**.
3. `.github/workflows/pages.yml` validates and publishes to `https://tamdrinhq.github.io/2026-security-advent-calendar/`.
