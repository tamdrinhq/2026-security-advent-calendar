# 2026 Australian Security Advent Calendar

Cybersecurity awareness month has now been extended until the end of 2026! A dry-wit, citation-audited 31-day commemorative stamp sheet covering Australia's defining breaches, outages, privacy rulings, and scams—with a zero-tracker survival kit to help you protect yourself.

**Live site (GitHub Pages):** [tamdrinhq.github.io/2026-security-advent-calendar](https://tamdrinhq.github.io/2026-security-advent-calendar/)

## Quick Start

```bash
# Preview locally
python -m http.server 8000

# Validate dataset, citation URLs, SVGs, links & README budget
node scripts/validate.mjs
```

## Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/calendar-overview-dark.svg" />
  <img alt="2026 Australian Security Advent Calendar architecture" src="docs/assets/calendar-overview-light.svg" width="920" />
</picture>

## Highlights

- **31 Audited Doors (1–31 Dec 2026):** From `#CensusFail` (2016) to the December 2026 retail cyber wave.
- **Personal Breach Bingo:** Tick affected incidents in your browser (`localStorage` only) to rank your **Australian Survival Kit**.
- **Built-in Helpdesks:** Direct access to IDCARE, ReportCyber, Scamwatch, Services Australia, and OAIC.

## Documentation

- [Sources & Audit Ledger](docs/sources-and-audit.md) — full 31-day citation table and 2026 fact-check notes
- [Architecture & GitHub Pages](docs/architecture.md) — static-first design, privacy guarantees, and deploy setup
- [Contributing](CONTRIBUTING.md) — citation updates, editorial guardrails, and local checks

## Dual License

Made with love by [Tamdrin](https://tamdrin.com.au). Code, scripts, and workflows are **MIT** ([LICENSE](LICENSE)). Original editorial copy, dataset, and SVG artwork are **CC BY 4.0** ([LICENSE-CONTENT](LICENSE-CONTENT)).
