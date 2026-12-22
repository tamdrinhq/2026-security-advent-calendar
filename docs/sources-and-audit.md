# Sources & Audit Ledger

**Last audited:** 22 December 2026
**Scope:** Strictly **2026** across the entire application.

1. **Tab I (Advent Calendar, `data/incidents.json`):** Exact-date December 2026 doors (`16` incident days, `6` printable breach-free Style A holiday postcards, `9` wax-sealed future days from `23–31 Dec`).
2. **Tab II (The 2026 Wave, `data/wave-2026.json`):** `9` major 2026 incidents, court rulings, and regulator milestones outside individual December doors.
3. **Tab III (Media Archives, `data/media-2026.json`):** `18` strictly 2026 public reporting, ASX, and regulator entries.

## Editorial & Legal Guardrails

- **Public sources only:** Every claim traces to Commonwealth or state regulators (OAIC, ACMA, ASD/ACSC, NASC, Scamwatch, RACGP, PM&C), court and tribunal judgments, ASX disclosures, or tier-1 Australian reporting.
- **Breaches vs. outages:** Availability and contained internal incidents are explicitly distinguished from customer data leaks, including **Coles (16 Nov 2026)**, **NAB's DDoS outage (10 Dec 2026)**, **Aldi's internal supplier incident (19 Dec 2026)**, and **Home Affairs non-core portal shutdown (20 Dec 2026)**.
- **Zero corporate logos:** Every vignette uses bespoke 1480s *Book of Hours* artwork under `assets/medieval/` and mapped via [`assets/fairy-art.js`](../assets/fairy-art.js).

## Key 2026 Fact-Check Notes

- **Bunnings FRT (`[2026] ARTA 130`, 4 Feb 2026):** ART set aside the APP 3.3 consent breach under the `s 16A` retail-violence and safety exemption, while **affirming breaches of APP 1.2, 1.3, and 5.1** on public notice and governance.
- **ACMA SMS Sender ID Register (1 Jul 2026):** Enforced nationwide; unregistered alphanumeric sender IDs are over-stamped into a separate `"Unverified"` thread.
- **ACMA v Optus Mobile (Jul 2026):** Federal Court civil proceedings alleging 1,005 emergency-call contraventions from the September 2025 Triple Zero outage.
- **OAIC H1 2026 NDB Report (Oct 2026):** 667 notifications (Jan to Jun 2026), **11 mega-breaches >1M** (up from 4); 65% malicious, 28% human error, 7% system fault; Health #1 sector (149 notices).
- **December 2026 Wave (2–22 Dec 2026):** Covers Dan Murphy's (2–3 Dec), Woolworths & Australia Post (4, 8, 14, 16 Dec), Bunnings & Qld Justice (9 Dec), NAB, AG Dept & Regis Health (10 Dec), ASD/ACSC alerts & Professionals Australia (11 Dec), Monash IVF injunction & NSW agencies (13 & 15 Dec), Yotpo retail cascade including Bonds, Pushys, Kmart & Archies (14, 17–18 Dec), Aldi (19 Dec), Home Affairs (20 Dec), and National Cabinet, Qld Health, JB Hi-Fi & State Trustees (22 Dec).
- **Australian Credit Bureaus:** **illion** is incorporated with **Experian**. Consumers should ban both **Equifax** and **Experian**.

## Machine-Readable Datasets

- [`data/incidents.json`](../data/incidents.json): 31-day exact-date December 2026 Advent Calendar dataset
- [`data/wave-2026.json`](../data/wave-2026.json): 2026 Wave milestone dossier dataset
- [`data/media-2026.json`](../data/media-2026.json): 2026-only Media Archives dataset

All three are validated automatically in CI by [`scripts/validate.mjs`](../scripts/validate.mjs).
