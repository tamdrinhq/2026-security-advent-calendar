# Contributing

Thanks for helping keep Australia's unofficial December 2026 security advent calendar accurate, funny, and genuinely useful.

## What we welcome

- **Citation corrections & updates:** Did an OAIC investigation move forward, a Federal Court penalty land, or a primary regulator link change? Open a PR updating `data/incidents.json` with the `https://` address of the page itself, and set `verifiedDate` to the day you opened it. The door prints that date.
- **Countermeasure improvements:** Keep advice concise, practical, free where possible, and grounded in official Australian guidance (ASD/ACSC, IDCARE, Scamwatch, NASC, OAIC, ACMA).
- **Bug & accessibility fixes:** Improvements to keyboard navigation, contrast, screen-reader labels, or mobile stamp layout are always appreciated.

## Editorial & legal guardrails

Entries cover Australian organisations, or the Australian arm of an overseas one. Overseas suppliers appear only where Australians were affected.

1. Stick to verified public disclosures, regulator releases, court judgments, and tier-1 reporting.
2. Separate **data breaches** from **outages/DDoS** clearly (for example, neither the November 2026 Coles incident nor the 9 December 2026 NAB DDoS outage was reported to expose customer data).
3. Cite the specific article or notice, never a homepage or news index. The validator rejects them.
4. Never commit corporate logos, stolen data, personal information, or redirect wrapper links.
5. Keep the tone dry, witty, and aimed at systemic cyber hygiene, never punching down at victims.

## Local preview & verification

```bash
# Preview locally
python -m http.server 8000

# Check data, dates, citations, artwork, links and documented counts (no install needed)
node scripts/validate.mjs

# Run every check, including the browser tests
npm ci
npx playwright install chromium webkit
npm test
```

Pull requests run all of these in GitHub Actions, and a push to `main` only deploys if they pass.

## Licensing

This project is © 2026 Tamdrin. All rights reserved (see `LICENSE`). By contributing, you agree that Tamdrin may use, change and publish your contribution as part of this project.
