# The 2026 Australian Security Advent Calendar

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/calendar-overview-dark.svg" />
  <img alt="Overview of The 2026 Australian Security Advent Calendar" src="./docs/assets/calendar-overview-light.svg" width="920" />
</picture>

An illustrated **1480s Flemish *Book of Hours*** Australian public-interest satire tracking **strictly 2026** cyber incidents with verified receipts, dry wit, and printable breach-free holiday postcards.

The calendar is complete: all 31 doors are open. Corrections are still welcome.

- **Live site:** https://tamdrinhq.github.io/2026-security-advent-calendar/
- **I. Advent Calendar:** Exact-date December 2026 doors (`28` incident days, `3` printable 6×4 holiday postcards for quiet days) and a brass breach counter.
- **II. The 2026 Wave:** Standout 2026 incidents, court rulings, and regulator milestones outside individual December doors.
- **III. Media Archives:** Strictly 2026 public reporting, ASX disclosures, and regulator updates with instant filtering.
- **IV. Protect Yourself:** Six calm, illustrated Australian defence plates (informational only).

## Quick Start

Check the data, then serve the site at http://localhost:8000:

```bash
node scripts/validate.mjs
python -m http.server 8000
```

The site itself needs no build or install. The browser tests do: see [Contributing](CONTRIBUTING.md).

## Documentation

- [Architecture, design rules and how to correct an entry](docs/architecture.md)
- [Sources and fact-check notes](docs/sources-and-audit.md)
- [Contributing](CONTRIBUTING.md)

## Copyright

© 2026 Tamdrin. All rights reserved. See [LICENSE](LICENSE).

Illustrations were made with AI tools. The bundled fonts in `assets/fonts/` are third-party work under the SIL Open Font License 1.1; each licence sits beside the fonts.
