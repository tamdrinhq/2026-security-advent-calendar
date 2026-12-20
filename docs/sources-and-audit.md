# Sources & Audit Ledger

**Last audited:** 20 December 2026  
**Scope:** 31 chronological days (`1–31 December 2026`) covering Australia's major public cybersecurity incidents, outages, privacy determinations, and scam trends from 2016 through December 2026.

## Editorial & Legal Guardrails

1. **Public sources only:** Every claim traces to Commonwealth/state regulator releases (OAIC, ACMA, ASD/ACSC, NASC, Scamwatch, APRA, NSW Audit Office), court/tribunal judgments, company disclosures, or tier-1 Australian reporting.
2. **Breaches vs. outages:** Non-breach availability events are tagged `outage` and explicitly note that no personal data was stolen—including **#CensusFail (2016)** and **NAB's 9 December 2026 DDoS outage** (plus Coles' November 2026 incident, which reported no evidence of data theft).
3. **Zero corporate logos:** Every day uses an original two-tone editorial SVG pictogram in `assets/icons.js`.

## Key 2026 Fact-Check Notes

- **Optus (2022) & Medibank (2022):** OAIC Federal Court civil penalty proceedings (Optus filed August 2025; Medibank filed June 2024) remain **ongoing** with no final penalty ordered yet.
- **Australian Clinical Labs (`[2025] FCA 1224`):** Final Federal Court judgment ordered **$5.8M civil penalty + $400k legal costs** in October 2025—Australia's first-ever Privacy Act civil penalty.
- **Bunnings Facial Recognition (`[2026] ARTA 130`):** On **4 February 2026**, the Administrative Review Tribunal set aside the OAIC's APP 3.3 consent-breach finding under the `s 16A` retail-violence/safety exemption (noting millisecond deletion of non-matches), **while affirming breaches of APP 1.2, 1.3 & 5.1** on public notice and privacy governance.
- **ACMA SMS Sender ID Register:** Enforced nationwide from **1 July 2026**. Unregistered alphanumeric sender IDs are over-stamped into a separate `"Unverified"` thread.
- **Australian Credit Bureaus:** Following consolidation, **illion** is incorporated with **Experian**—consumers should place free credit bans with both **Equifax** and **Experian**.
- **OAIC H1 2026 NDB Trends:** 667 notifications in Jan–Jun 2026, with **11 mega-breaches affecting >1M individuals** (up from 4 in the prior half). Health remained the top sector (149 notices).

## Full 31-Day Audit Table

| Day | Incident | Date | Type | Verified Scale | Primary Reference |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | #CensusFail (ABS) | 9 Aug 2016 | Outage | ~40h offline; no data stolen | [Senate Inquiry](https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Economics/2016Census) |
| 2 | Red Cross Blood Service | Oct 2016 | Breach | ~550k donors (1.28M records) | [Troy Hunt](https://www.troyhunt.com/the-red-cross-blood-service-australias-largest-ever-data-breach/) |
| 3 | PageUp Recruitment | May 2018 | Breach | Major AU job portals paused | [OAIC NDB](https://www.oaic.gov.au/privacy/notifiable-data-breaches) |
| 4 | Parliament House & Parties | Feb 2019 | Breach | Federal Parliament + major parties | [ASD / ACSC](https://www.cyber.gov.au/) |
| 5 | ANU | Jun 2019 | Breach | ~200k people (19 years of records) | [ANU Report](https://www.anu.edu.au/news/all-news/anu-data-breach) |
| 6 | Canva | 24 May 2019 | Breach | ~137–139M global accounts | [Canva FAQ](https://www.canva.com/newsroom/news/may-24-security-incident-faqs/) |
| 7 | Service NSW | Apr 2020 | Breach | ~186k customers · 3.8M docs | [NSW Audit Office](https://www.audit.nsw.gov.au/) |
| 8 | icare NSW | May 2022 | Breach | ~193k injured workers' records | [icare NSW](https://www.icare.nsw.gov.au/) |
| 9 | Optus Data Breach | Sep 2022 | Breach | ~9.8M customers (~9.5M OAIC) | [OAIC Optus](https://www.oaic.gov.au/news/australian-information-commissioner-takes-civil-penalty-action-against-optus) |
| 10 | Medibank Health Breach | Oct 2022 | Breach | ~9.7M customers | [OAIC Medibank](https://www.oaic.gov.au/newsroom/oaic-takes-civil-penalty-action-against-medibank) |
| 11 | MyDeal | Oct 2022 | Breach | ~2.2M shoppers | [OAIC NDB](https://www.oaic.gov.au/privacy/notifiable-data-breaches) |
| 12 | Latitude Financial | Mar 2023 | Breach | ~14M ANZ records | [OAIC Latitude](https://www.oaic.gov.au/privacy/privacy-decisions-and-current-investigations/oaics-action-in-relation-to-the-2023-latitude-data-breach) |
| 13 | HWL Ebsworth | Apr–May 2023 | Breach | 2.5 TB · 40+ gov agencies | [OAIC](https://www.oaic.gov.au/) |
| 14 | Dymocks & Pizza Hut AU | Sep 2023 | Breach | ~1.2M + ~193k records | [OAIC NDB](https://www.oaic.gov.au/privacy/notifiable-data-breaches) |
| 15 | DP World Australia | 10 Nov 2023 | Outage | ~40% AU container freight paused | [DP World AU](https://www.dpworld.com/australia) |
| 16 | Optus Triple Zero (000) | 2023 & 2025 | Outage | $13.5M+ fines; 1,005 alleged breaches | [ACMA Court Action](https://www.acma.gov.au/news/2026-07/acma-takes-optus-mobile-court-over-september-2025-triple-zero-outage) |
| 17 | MediSecure | May 2024 | Breach | ~12.9M Australians | [OAIC MediSecure](https://www.oaic.gov.au/newsroom/statement-on-medisecure-breach) |
| 18 | Outabox Pub & Club Kiosks | May 2024 | Breach | 1M+ NSW/ACT patron records | [The Guardian AU](https://www.theguardian.com/australia-news) |
| 19 | Ticketek & Ticketmaster | May–Jun 2024 | Breach | ~17.6M emails; 560M global claim | [HIBP](https://haveibeenpwned.com/) |
| 20 | Bunnings Facial Recognition | Nov 2024–Feb 2026 | Privacy | 60+ stores; `[2026] ARTA 130` | [OAIC ART Statement](https://www.oaic.gov.au/newsroom/oaic-statement-on-administrative-review-tribunals-bunnings-decision) |
| 21 | Genea Fertility (IVF) | Feb 2025 | Breach | ~1 TB clinical/patient data | [Genea](https://www.genea.com.au/) |
| 22 | Super Funds Cred Stuffing | Mar–Apr 2025 | Breach | ~600 AustSuper accounts; ~$500k–$750k | [AustralianSuper](https://www.australiansuper.com/) |
| 23 | Qantas Call-Centre Breach | Jun–Jul 2025 | Breach | ~5.7M frequent flyer records | [Qantas](https://www.qantas.com/) |
| 24 | iiNet & WSU | Aug–Oct 2025 | Breach | ~280k iiNet emails; WSU SSO/cloud | [iiNet](https://www.iinet.net.au/) |
| 25 | $2.18B Scams & SMS Register | 2025–Jul 2026 | Scam | $2.18B losses · ~481k+ reports | [ACMA Register](https://www.acma.gov.au/sms-sender-id-register) |
| 26 | ACL First Privacy Penalty | Oct 2025 | Privacy | $5.8M + $400k costs (>223k people) | [OAIC ACL Penalty](https://www.oaic.gov.au/newsroom/australian-clinical-labs-ordered-to-pay-penalties-in-relation-to-medlab-pathology-data-breach-in-first-for-privacy-act) |
| 27 | Yotpo Retail Dominoes | Dec 2026 | Breach | Dozens of AU brands | [IDCARE](https://www.idcare.org/) |
| 28 | Dan Murphy's & Bunnings | Dec 2026 | Breach | <0.5% My Dan's; ~70k+ Bunnings | [Bunnings](https://www.bunnings.com.au/) |
| 29 | Woolworths & AusPost | 4–8 Dec 2026 | Breach | ~14M Rewards + ~5M AusPost (+ staff) | [The Guardian AU](https://www.theguardian.com/australia-news) |
| 30 | Healthcare, NAB & H1 2026 | Jan–Dec 2026 | Breach | 667 H1 notices; 11 >1M; NAB DDoS | [OAIC NDB Reports](https://www.oaic.gov.au/privacy/notifiable-data-breaches/notifiable-data-breaches-publications) |
| 31 | NYE Finale: AI-Speed Threats | 2026–2027 | Scam | 82,000+ reports (~1 every 6 min) | [ASD / ACSC Reports](https://www.cyber.gov.au/about-us/view-all-content/reports-and-statistics) |

## Machine-Readable Source

The complete structured dataset lives in [`data/incidents.json`](../data/incidents.json) and is validated in CI by `scripts/validate.mjs`.
