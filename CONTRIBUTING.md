# Contributing

Thanks for helping keep Australia's unofficial December 2026 security advent calendar accurate, funny, and genuinely useful.

## What we welcome

- **Citation corrections & updates:** Did an OAIC investigation move forward, a Federal Court penalty land, or a primary regulator link change? Open a PR updating `data/incidents.json` and `docs/sources-and-audit.md` with the canonical `https://` source URL and updated `verifiedDate`.
- **Countermeasure improvements:** Keep advice concise, practical, free where possible, and grounded in official Australian guidance (ASD/ACSC, IDCARE, Scamwatch, NASC, OAIC, ACMA).
- **Bug & accessibility fixes:** Improvements to keyboard navigation, contrast, screen-reader labels, or mobile stamp layout are always appreciated.

## Editorial & legal guardrails

1. Stick to verified public disclosures, regulator releases, court judgments, and tier-1 reporting.
2. Separate **data breaches** from **outages/DDoS** clearly (for example, the November 2026 Coles incident and the December 2026 NAB DDoS outage did not expose customer data).
3. Never commit corporate logos, stolen data, personal information, or redirect wrapper links.
4. Keep the tone dry, witty, and aimed at systemic cyber hygiene, never punching down at victims.

## Local preview & verification

```bash
# Preview locally
python -m http.server 8000

# Run automated schema, URL, SVG, link, and README checks
node scripts/validate.mjs
```

All pull requests run `node scripts/validate.mjs` via GitHub Actions.

## Licensing

By contributing, you agree that:

- Code, scripts, stylesheets, and workflows are licensed under **MIT** (`LICENSE`).
- Editorial copy, dataset updates, documentation, and original SVG artwork are licensed under **CC BY 4.0** (`LICENSE-CONTENT`).
