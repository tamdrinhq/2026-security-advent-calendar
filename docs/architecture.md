# Architecture & GitHub Pages Deployment

The 2026 Australian Security Advent Calendar is a **zero-build, static-first** web application designed for clarity, accessibility, privacy, and effortless hosting on public GitHub Pages.

## Visual Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/calendar-overview-dark.svg" />
  <img alt="Architecture overview of the 2026 Australian Security Advent Calendar" src="./assets/calendar-overview-light.svg" width="920" />
</picture>

## Key Design Decisions

- **No bundler, no framework, no backend:** Pure HTML5, CSS custom properties, and native ES modules (`assets/app.js`, `assets/icons.js`) loading `data/incidents.json`.
- **Privacy by design (zero trackers):** No cookies, analytics, ad pixels, or external form endpoints. Opened doors, ticked breaches, CISO Mode, and Light/Dark preference persist exclusively in the visitor's `localStorage` and can be wiped in one click.
- **Native accessibility:** Uses semantic `<dialog>`, keyboard navigation (`Esc`, `←`, `→`), focus restoration, `prefers-reduced-motion`, high-contrast `Atkinson Hyperlegible` + `Jost` typography, and `data-theme="dark"` ("SOC Dark") support.
- **Tamdrin visual craft:** Warm archival paper (`#F8F8F4`), deep navy (`#15304B`), flat terracotta (`#B24A2B`), ochre (`#DDA32B`), and eucalypt (`#2D6A63`), paired with the official Tamdrin colophon footer (`brand/tamdrin-logo.svg` / `brand/tamdrin-logo-dark.svg`).

## File Layout

- `index.html`, `404.html`, `.nojekyll` — Public entry points
- `assets/` — Stylesheet (`styles.css`), client app (`app.js`), and 31 original SVG icons (`icons.js`)
- `brand/` — Official Tamdrin wordmark SVGs (light and dark variants)
- `data/incidents.json` — Structured 31-day audited dataset
- `scripts/validate.mjs` — Automated QA check for JSON schema, URLs, SVGs, links, and README length
- `.github/workflows/ci.yml` & `pages.yml` — Validation and GitHub Pages deployment

## Enabling Public GitHub Pages

1. Push the repository to `main` on `github.com/tamdrinhq/2026-security-advent-calendar`.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The `.github/workflows/pages.yml` workflow validates the repo, stages only public web assets into `_site/`, and publishes to:
   `https://tamdrinhq.github.io/2026-security-advent-calendar/`

## Dual License Rationale

- **Code (`MIT`, see `LICENSE`):** Lets anyone reuse or fork the static calendar engine freely with minimal friction.
- **Editorial copy, dataset & SVG art (`CC BY 4.0`, see `LICENSE-CONTENT`):** Matches Tamdrin's `back-our-schools-cbr` precedent—ensuring downstream remixes credit Tamdrin and indicate edits to audited factual commentary.
