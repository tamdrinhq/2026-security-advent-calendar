# The 2026 Australian Security Advent Calendar

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/calendar-overview-dark.svg" />
  <img alt="Overview of The 2026 Australian Security Advent Calendar" src="./docs/assets/calendar-overview-light.svg" width="920" />
</picture>

An illustrated **1480s Flemish *Book of Hours*** Australian public-interest satire tracking **strictly 2026** cyber incidents with verified receipts, dry wit, and printable breach-free holiday postcards.

- **Live site:** https://tamdrinhq.github.io/2026-security-advent-calendar/
- **I. Advent Calendar:** Exact-date December 2026 doors (`15` incident days, `6` printable Style A 6×4 holiday postcards for quiet days, `10` wax-sealed future days), brass `01` counter.
- **II. The 2026 Wave:** All major 2026 incidents, court rulings, and regulator milestones outside individual December doors.
- **III. Media Archives:** Strictly 2026 public reporting, ASX disclosures, and regulator updates with instant filtering.
- **IV. Protect Yourself:** Six calm, illustrated Australian defence plates (informational only).

## Quick Start

Serve the static site locally and run the automated validator:

```bash
node scripts/validate.mjs
python -m http.server 8000
```

## Documentation

- [Architecture & GitHub Pages Deployment](docs/architecture.md)
- [Sources & Audit Methodology](docs/sources-and-audit.md)
- [Contributing](CONTRIBUTING.md)

## Licensing

Dual licensed so both code and creative satire are easy to reuse responsibly:

- **Code & workflows:** [MIT License](LICENSE)
- **Editorial text, datasets & artwork:** [CC BY 4.0](LICENSE-CONTENT)
