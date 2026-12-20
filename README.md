# The 2026 Australian Security Advent Calendar

Cybersecurity awareness month has now been extended until the end of 2026! An illustrated **Australian Golden Age Fairy Tale** 31-day Advent calendar blending classic pen-and-ink storytelling, dry wit, 7 hidden Easter eggs, and audited citations.

**Live site (GitHub Pages):** [tamdrinhq.github.io/2026-security-advent-calendar](https://tamdrinhq.github.io/2026-security-advent-calendar/)

## Quick Start

```bash
# Preview locally
python -m http.server 8000

# Validate 31-day dataset, 2026 archive, UI invariants, SVGs & links
node scripts/validate.mjs
```

## Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/calendar-overview-dark.svg" />
  <img alt="The 2026 Australian Security Advent Calendar architecture" src="docs/assets/calendar-overview-light.svg" width="920" />
</picture>

## Three Unified Tabs

- **Advent Calendar:** All **31 days of December 2026** (`1–20 Dec` openable today; `21–31 Dec` honestly wax-sealed), animated `00` breach counter, and storybook dossier modals.
- **Media Archives:** Strictly **2026 calendar-year** Australian press, ASX, and regulator reporting on a vertical antique-gold timeline.
- **Protect Yourself:** Six illustrated, purely informational Australian cyber survival plates with direct official links and helplines.

## Documentation

- [Sources & Audit Ledger](docs/sources-and-audit.md) — 2026 fact-check notes, citations, and media archive index
- [Architecture & GitHub Pages](docs/architecture.md) — fairy-tale design system, animations, Easter eggs, and deploy setup
- [Contributing](CONTRIBUTING.md) — citation updates, editorial guardrails, and local checks

## Dual License

Made with love by [Tamdrin](https://tamdrin.com.au). Code, scripts, and workflows are **MIT** ([LICENSE](LICENSE)). Original editorial copy, datasets, and SVG artwork are **CC BY 4.0** ([LICENSE-CONTENT](LICENSE-CONTENT)).
