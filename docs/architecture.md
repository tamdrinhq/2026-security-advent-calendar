# Architecture & GitHub Pages Deployment

**The 2026 Australian Security Advent Calendar** is a zero-build, static-first web application crafted in the unified **Midnight Eucalyptus & Champagne Gold** storybook design system with native browser motion.

## Visual Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of The 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## State-of-the-Art Native Craft

- **Typography:** `Fraunces` (expressive variable soft serif), `Newsreader` italic (dry-wit punchlines), and `Plus Jakarta Sans` (clean UI).
- **Native motion (zero heavy libraries):**
  - True 3D spring-physics hinged Advent doors (`rotateY(-108deg)`) + magnetic pointer tilt
  - Animated mechanical brass split-flap `00` breach counter
  - **View Transitions API** (`document.startViewTransition`) between the 3 tabs
  - **CSS Scroll-Driven Animations** (`animation-timeline: view()`) for smooth reveals
  - Lightweight `<canvas>` drifting starlight motes + twinkling fairy-light garlands
  - Full `prefers-reduced-motion` support
- **Unified Australiana art (`assets/art.js`):** Waratah blooms, golden wattle, crimson bottlebrush, silver-green eucalyptus leaves, woody gum nuts, kookaburra, magpie, kangaroo, red AusPost box, and gilded shield crest—shared consistently across all three tabs.
- **Privacy by design:** Zero trackers, cookies, or external submissions. Opened doors and Survival Almanac progress persist strictly in `localStorage`.
- **Official footer:** Uses the exact inline SVG logo from `https://tamdrin.com.au` (`viewBox="57 62 189 36"`, signature mint cursor `#3DDC97`).

## Enabling Public GitHub Pages

1. Push to `main` on `github.com/tamdrinhq/2026-security-advent-calendar`.
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. `.github/workflows/pages.yml` validates and publishes to:
   `https://tamdrinhq.github.io/2026-security-advent-calendar/`
