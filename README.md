# The 2026 Australian Security Advent Calendar

[![Checks and deploy](https://github.com/tamdrinhq/2026-security-advent-calendar/actions/workflows/pages.yml/badge.svg)](https://github.com/tamdrinhq/2026-security-advent-calendar/actions/workflows/pages.yml)

[![The calendar: a gilded title above the first illustrated doors](assets/og-image.jpg)](https://tamdrinhq.github.io/2026-security-advent-calendar/)

**[Open the calendar →](https://tamdrinhq.github.io/2026-security-advent-calendar/)**

December 2026 was a rough month for Australian data. This is the month as an advent calendar: one door a day, drawn like a 1480s Flemish *Book of Hours*, with dry wit, checked sources and one useful thing to do about each story.

The calendar is complete. It records what was known on 2 January 2027, and no further updates are planned.

## What is inside

- **I. Advent Calendar:** `29` incident days, `2` printable 6×4 postcards for the quiet ones, and a brass breach counter.
- **II. The 2026 Wave:** the year's other standout incidents, court rulings and regulator milestones.
- **III. Media Archives:** public reporting, ASX disclosures and regulator updates, with search and filters.
- **IV. Protect Yourself:** six illustrated habits that make stolen details less useful.

## How it is built

- **Small on purpose.** Plain HTML, CSS and JavaScript with three JSON files. No framework, build step or runtime dependencies.
- **Every claim has a source.** A validator rejects homepages, missing check dates, stories on the wrong day and counts that no longer match.
- **Nothing ships untested.** Each push runs browser tests on iPhone, Android and desktop, including WCAG A and AA checks, printing and keyboard use. A failure stops the deploy.
- **Private.** No cookies, ad trackers or outside fonts, and a strict Content-Security-Policy. Visits are counted with cookieless Cloudflare Web Analytics.

## Run it locally

```bash
node scripts/validate.mjs     # check the data, no install needed
python -m http.server 8000    # then open http://localhost:8000
```

The browser tests need an install: see [Contributing](CONTRIBUTING.md).

## Documentation

- [Architecture, design rules and how to correct an entry](docs/architecture.md)
- [Sources and fact-check notes](docs/sources-and-audit.md)
- [Contributing](CONTRIBUTING.md) and [security policy](SECURITY.md)

## About Tamdrin

[Tamdrin](https://tamdrin.com.au) makes simple, carefully made software. Have a project in mind? Write to hello@tamdrin.com.au.

## Copyright

© 2026 Tamdrin. All rights reserved. See [LICENSE](LICENSE).

Illustrations were made with AI tools. The bundled fonts in `assets/fonts/` are third-party work under the SIL Open Font License 1.1; each licence sits beside the fonts.
