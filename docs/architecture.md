# Architecture & GitHub Pages Deployment

**The 2026 Australian Security Advent Calendar** is a zero-build, static-first web application built in a single unified **Australian Golden Age Fairy Tale** visual system (*Arthur Rackham × May Gibbs × Ivan Bilibin*).

## Visual Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of The 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## Unified Design & Native Motion

- **Single cohesive world across all 3 tabs:** Aged vellum (`#F6EFE0`), soft parchment (`#FBF6EA`), eucalyptus-ebony ink (`#1C2B24`), Waratah crimson (`#9E2126`), royal lapis (`#26416D`), and antique gold leaf (`#B88732`), paired with `Uncial Antiqua` (illuminated drop-cap `T`), `Almendra` Italic (Renaissance chancery fairy-tale title & ribbon tabs), `EB Garamond`, and `Plus Jakarta Sans`.
- **Chancery Cursive Arch title:** Lapis-and-gold arched illuminated cartouche with gilded stars framing a crimson-and-gold Uncial `T` medallion (Easter Egg #1 trigger) flowing into `Almendra` Italic calligraphy.
- **Notched parchment scroll-ribbon tabs & stitched filter tags:** Open swallowtail parchment scroll ribbons topped by an embossed **crimson padlock wax seal** on the active tab, paired with stitched medieval parchment tags in `Media Archives` and matching warm-parchment dossier/guide controls.
- **Subtle animated craft (`prefers-reduced-motion` safe):**
  - Double-line animated SVG filigree border (`stroke-dashoffset` + marching inner dash)
  - Bespoke 1480s *Book of Hours* Australian native flora & fauna marginalia PNGs (`assets/medieval/corner-*.png`, alpha-transparent over `#F6EFE0`): Kookaburra, Waratah, Sturt’s Desert Pea, Golden Wattle, scroll-bearing Magpie, Golden Banksia, Ringtail Possum, Echidna, Flannel Flowers, and crowned Platypus — with gentle sway on the top corners
  - Lightweight `<canvas>` drifting warm gold vellum motes
  - 3D brass-hinged arched doors (`rotateY(-108deg)`) & elastic crimson wax-seal rattle on Days `21–31`
  - Animated vellum-and-brass split-flap `00` breach counter
  - Native **View Transitions API** & **CSS Scroll-Driven Animations**
- **7 Hidden Easter Eggs:**
  1. Swooping magpie clutching `PASSWORDS.TXT` (click illuminated `T` drop-cap 3×)
  2. 5-click `00` breach counter illusion (`01` → back to `00`)
  3. `password123` / `qwerty` / `admin` trap in `Media Archives` search
  4. Interactive 5-star Southern Cross constellation connect
  5. “Island Australia” 3-second simulation inside Day 1
  6. Peeking ringtail possum offering rotating Australian cyber wisdom
  7. DevTools Console ASCII secret & hygiene badge
- **Privacy & Official Footer:** Zero trackers, cookies, or external submissions; exact official `tamdrin.com.au` inline SVG logo (light-theme `#161B22` wordmark + `#1F9E68` mint cursor).

## Enabling Public GitHub Pages

1. Push to `main` on `github.com/tamdrinhq/2026-security-advent-calendar`.
2. In GitHub, open **Settings → Pages → Source: GitHub Actions**.
3. `.github/workflows/pages.yml` validates and publishes to `https://tamdrinhq.github.io/2026-security-advent-calendar/`.
