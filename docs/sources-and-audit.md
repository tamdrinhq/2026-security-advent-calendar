# Sources & Audit Ledger

**Last audited:** 21 December 2026  
**Scope:**
1. **Tab 1 (Advent Calendar, `data/incidents.json`):** All **31 days of December 2026** (`1–21 Dec` openable today, blending Australia's key cyber lessons from 2016 to 2026; `22–31 Dec` honestly wax-sealed until each date arrives).
2. **Tab 2 (Media Archives, `data/media-2026.json`):** Strictly **2026 calendar-year** Australian press, ASX, and regulator reporting.

## Editorial & Legal Guardrails

- **Public sources only:** Every claim traces to Commonwealth or state regulators (OAIC, ACMA, ASD/ACSC, NASC, Scamwatch, APRA, NSW Audit Office, PM&C, RACGP), court and tribunal judgments, ASX disclosures, or tier-1 Australian reporting.
- **Breaches vs. outages:** Availability and contained internal incidents are explicitly distinguished from customer data leaks, including **#CensusFail (2016)**, **Coles (16 Nov 2026)**, **NAB's DDoS outage (9 Dec 2026)**, and **Aldi's internal supplier incident (19–20 Dec 2026)**.
- **Zero corporate logos:** Every vignette uses bespoke 1480s *Book of Hours* artwork under `assets/medieval/` and mapped via [`assets/fairy-art.js`](../assets/fairy-art.js).

## Key 2026 Fact-Check Notes

- **Home Affairs, Kmart & Aldi (19–21 Dec 2026):** Home Affairs paused a limited number of non-core public forms (core border systems unaffected); Kmart confirmed names, emails, and order details leaked via Yotpo (no passwords or payment cards); Aldi contained an internal supplier incident with no customer data affected.
- **Optus (2022) & Medibank (2022):** OAIC Federal Court civil penalty proceedings remain **ongoing** (no final penalty ordered yet).
- **Australian Clinical Labs (`[2025] FCA 1224`):** Final Federal Court order of **$5.8M civil penalty + $400k costs** (Oct 2025), Australia's first Privacy Act civil penalty.
- **Bunnings FRT (`[2026] ARTA 130`, 4 Feb 2026):** ART set aside the APP 3.3 consent breach under the `s 16A` retail-violence and safety exemption, while **affirming breaches of APP 1.2, 1.3, and 5.1** on public notice and governance.
- **ACMA SMS Sender ID Register (1 Jul 2026):** Enforced nationwide; unregistered alphanumeric sender IDs are over-stamped into a separate `"Unverified"` thread.
- **ACMA v Optus Mobile (Jul 2026):** Federal Court civil proceedings alleging 1,005 emergency-call contraventions during the Sep 2025 Triple Zero outage (following $13.5M+ in 2024 fines).
- **OAIC H1 2026 NDB Report (Oct 2026):** 667 notifications (Jan–Jun 2026), **11 mega-breaches >1M** (up from 4); 65% malicious, 28% human error, 7% system fault; Health #1 sector (149 notices).
- **Australian Credit Bureaus:** **illion** is incorporated with **Experian**. Consumers should ban both **Equifax** and **Experian**.

## Machine-Readable Datasets

- [`data/incidents.json`](../data/incidents.json): 31-day Advent Calendar dataset
- [`data/media-2026.json`](../data/media-2026.json): 2026-only Media Archives dataset

Both are validated automatically in CI by [`scripts/validate.mjs`](../scripts/validate.mjs).
