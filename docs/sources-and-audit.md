# Sources & Audit Ledger

**Last audited:** 23 December 2026
**Scope:** Strictly **2026** across the entire application.

1. **Tab I (Advent Calendar, `data/incidents.json`):** Exact-date December 2026 doors (`20` incident days, `2` printable breach-free Style A holiday postcards, `9` wax-sealed future days from `23–31 Dec`).
2. **Tab II (The 2026 Wave, `data/wave-2026.json`):** `21` major 2026 incidents, court rulings, and regulator milestones outside individual December doors.
3. **Tab III (Media Archives, `data/media-2026.json`):** `55` strictly 2026 public reporting, ASX, and regulator entries.

## Editorial & Legal Guardrails

- **Public sources only:** Claims trace to regulators and governments, organisations' own notices, court and tribunal decisions, ASX disclosures, or published reporting. Every link goes to a specific page, never a homepage. Where only trade press or a tracker carried a notice, that is what is cited.
- **Not a register:** Each door covers standout disclosures for its date. Independent trackers list more than 100 incidents and claims for December 2026.
- **Breaches vs. outages:** Availability and contained internal incidents are explicitly distinguished from customer data leaks, including **Coles (16 Nov 2026)**, **NAB's DDoS outage (9 Dec 2026)**, **Aldi's internal supplier incident (19 Dec 2026)**, and **Home Affairs portal shutdown (20 Dec 2026, which has not said whether data was accessed)**.
- **Zero corporate logos:** Every vignette uses AI-generated 1480s *Book of Hours* style artwork under `assets/medieval/` and mapped via [`assets/fairy-art.js`](../assets/fairy-art.js).

## Key 2026 Fact-Check Notes

- **Bunnings FRT (`[2026] ARTA 130`, 4 Feb 2026):** ART set aside the APP 3.3 consent breach under the `s 16A` retail-violence and safety exemption, while **affirming breaches of APP 1.2, 1.3, and 5.1** on public notice and governance.
- **ACMA SMS Sender ID Register (1 Jul 2026):** Enforced nationwide; unregistered alphanumeric sender IDs are over-stamped into a separate `"Unverified"` thread.
- **ACMA v Optus Mobile (30 Jul 2026):** Federal Court civil proceedings alleging 1,005 emergency-call contraventions from the September 2025 Triple Zero outage.
- **OAIC H1 2026 NDB Report (Oct 2026):** 667 notifications (Jan to Jun 2026), **11 breaches affecting more than 1M people worldwide** (up from 4); 65% malicious, 28% human error, 7% system fault; Health #1 sector (149 notices).
- **Origin Energy (Jul and Dec 2026):** The July breach affected about 900,000 customers, but only about 60 had full bank account numbers accessed. The 1Bill (14 Dec) and customer portal (16 Dec) incidents are separate.
- **Woolworths (4 Dec 2026):** 14 million is the number of records in the database, not a count of people.
- **Monash IVF:** Injunction granted 11 Dec; data published 13 Dec. No total patient count has been confirmed.
- **NSW agencies (15 Dec 2026):** Legal Aid NSW, TAFE NSW and NSW Police were three separate incidents.
- **December doors:** Dan Murphy's (2 and 3 Dec), Woolworths & Australia Post (4 and 8 Dec), PetSure & Village Roadshow (5 Dec), Bendigo Health (7 Dec), NAB, Bunnings & Qld Justice (9 Dec), AG Dept & JB Hi-Fi portal (10 Dec), national coordination & ACSC alerts (11 Dec), Tasmania & Queensland agencies (12 Dec), Monash IVF (13 Dec), Woolworths sales impact & 1Bill (14 Dec), NSW agencies (15 Dec), Woolworths 2027 & Origin portal (16 Dec), Yotpo retailers & unions (17 and 18 Dec), Aldi (19 Dec), Home Affairs (20 Dec), Rolex, IKEA, GUESS & Dicker Data (21 Dec), National Cabinet, nib, Qld Health & JB Hi-Fi (22 Dec).
- **Australian Credit Bureaus:** **illion** is incorporated with **Experian**. Consumers should ban both **Equifax** and **Experian**.

## Machine-Readable Datasets

- [`data/incidents.json`](../data/incidents.json): 31-day exact-date December 2026 Advent Calendar dataset
- [`data/wave-2026.json`](../data/wave-2026.json): 2026 Wave milestone dossier dataset
- [`data/media-2026.json`](../data/media-2026.json): 2026-only Media Archives dataset

All three are validated automatically in CI by [`scripts/validate.mjs`](../scripts/validate.mjs).
