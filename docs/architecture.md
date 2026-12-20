# Architecture & GitHub Pages Deployment

**The 2026 Australian Security Advent Calendar** is a zero-build, static-first web application built in a single unified **Australian Golden Age Fairy Tale** visual system (*Arthur Rackham × May Gibbs × Ivan Bilibin*).

## Visual Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of The 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## Unified Design & Native Motion

- **Single cohesive world across all 3 tabs:** Aged vellum (`#F6EFE0`), soft parchment (`#FBF6EA`), eucalyptus-ebony ink (`#1C2B24`), Waratah crimson (`#9E2126`), and antique gold leaf (`#B88732`), paired with `Great Vibes` (classic fairy-tale cursive title), `Fraunces`, `EB Garamond`, and `Plus Jakarta Sans`.
- **Illuminated calligraphic banner title:** Sweeping Waratah-crimson `T` drop-cap + double-bordered parchment scroll ribbon with gold eucalyptus & waratah sprigs set in `Great Vibes`.
- **Subtle animated craft (`prefers-reduced-motion` safe):**
  - Double-line animated SVG filigree border (`stroke-dashoffset` + marching inner dash)
  - Swaying gnarled ghost-gum & Waratah top garlands + flickering **Banksia Candles** bottom corners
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
