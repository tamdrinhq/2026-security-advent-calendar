# Sources & Audit Ledger

**Last updated:** 2 January 2027, the final update. Each source also carries its own `verifiedDate`, the day it was last opened, and that is the date a door shows. Every cited page was opened again on 1 January, except those that refuse automated visitors (ABC News, Drive, The Register, The West Australian, US News, DMARGE, Listcorp). Those keep their earlier date. On 2 January the sources for Doors 29 and 30 were opened, along with the IronSights tracker and the Woolworths, Queensland Government, Synnex, MyBudget, and University of Queensland pages.
**Scope:** Strictly **2026** across the entire application.

1. **Tab I (Advent Calendar, `data/incidents.json`):** Exact-date December 2026 doors (`29` incident days, `2` printable breach-free holiday postcards).
2. **Tab II (The 2026 Wave, `data/wave-2026.json`):** `21` major 2026 incidents, court rulings, and regulator milestones outside individual December doors.
3. **Tab III (Media Archives, `data/media-2026.json`):** `82` strictly 2026 public reporting, ASX, and regulator entries.

## Editorial & Legal Guardrails

- **Public sources only:** Claims trace to regulators and governments, organisations' own notices, court and tribunal decisions, ASX disclosures, or published reporting. Every link goes to a specific page, never a homepage. Where only trade press or a tracker carried a notice, that is what is cited.
- **Not a register:** Each door covers standout disclosures for its date. One independent tracker lists more than 200 disclosures for December 2026.
- **Breaches vs. outages:** Availability and contained internal incidents are explicitly distinguished from customer data leaks. These are **Coles (16 Nov 2026)**, **NAB's DDoS outage (9 Dec 2026)**, **Aldi's internal supplier incident (19 Dec 2026)**, and **Home Affairs portal shutdown (20 Dec 2026, which has not said whether data was accessed)**, and the **closure of ASIC and other government portals (23 Dec 2026)**, a precaution that followed no reported breach.
- **Zero corporate logos:** Every vignette uses AI-generated 1480s *Book of Hours* style artwork under `assets/medieval/` and mapped via [`assets/fairy-art.js`](../assets/fairy-art.js).

## Key 2026 Fact-Check Notes

- **Bunnings FRT (`[2026] ARTA 130`, 4 Feb 2026):** ART set aside the APP 3.3 consent breach under the `s 16A` retail-violence and safety exemption, while **affirming breaches of APP 1.2, 1.3, and 5.1** on public notice and governance.
- **ACMA SMS Sender ID Register (1 Jul 2026):** Enforced nationwide; unregistered alphanumeric sender IDs are over-stamped into a separate `"Unverified"` thread.
- **ACMA v Optus Mobile (30 Jul 2026):** Federal Court civil proceedings alleging 1,005 emergency-call contraventions from the September 2025 Triple Zero outage.
- **OAIC H1 2026 NDB Report (Oct 2026):** 667 notifications (Jan to Jun 2026), **11 breaches affecting more than 1M people worldwide** (up from 4); 65% malicious, 28% human error, 7% system fault; Health #1 sector (149 notices).
- **Origin Energy (Jul and Dec 2026):** The July breach affected about 900,000 customers, but only about 60 had full bank account numbers accessed. The 1Bill (14 Dec) and customer portal (16 Dec) incidents are separate.
- **Woolworths’ return (16 and 17 Dec 2026):** The AP story at abcnews.com was removed, so Reuters (TRT World) and AP (ITV News) are cited instead.
- **Woolworths (4 Dec 2026):** 14 million is the number of records in the database, not a count of people.
- **Monash IVF:** Injunction granted 11 Dec; data published 13 Dec. No total patient count has been confirmed.
- **NSW agencies (15 Dec 2026):** Legal Aid NSW, TAFE NSW and NSW Police were three separate incidents.
- **Wave follow-ups (rechecked 1 Jan 2027):** Fourteen dossiers were searched for later news. Victorian Schools, Bunnings, youX, Canvas, Mackay Sugar, Services Australia, Flight Centre and aged care gained updates. No later court outcome was found for NSW Treasury or Optus, so neither is described as decided. Canvas data being destroyed is Instructure’s claim and cannot be checked from outside.
- **December doors:** Dan Murphy's (2 and 3 Dec), Woolworths & Australia Post (4 and 8 Dec), PetSure & Village Roadshow (5 Dec), Bendigo Health (7 Dec), NAB, Bunnings & Qld Justice (9 Dec), AG Dept & JB Hi-Fi portal (10 Dec), national coordination & ACSC alerts (11 Dec), Tasmania & Queensland agencies (12 Dec), Monash IVF (13 Dec), Woolworths sales impact & 1Bill (14 Dec), NSW agencies (15 Dec), Woolworths 2027 & Origin portal (16 Dec), Yotpo retailers & unions (17 and 18 Dec), Aldi (19 Dec), Home Affairs (20 Dec), Rolex, IKEA, GUESS & Dicker Data (21 Dec), National Cabinet, nib, Qld Health & JB Hi-Fi (22 Dec), ASIC closure, Petbarn & Smith Family (23 Dec), MatchWorks, Supré & Praemium (24 Dec), Electrolux & Officeworks photos (25 Dec), Bunnings, HelloFresh & Blackboard (26 Dec), Electrolux estimate & ConnectWise (27 Dec), Synnex Australia (28 Dec), Chemist Warehouse & MyBudget (29 Dec), Culture Kings & Programmed (30 Dec), Equifax, CommSec, Smiggle, Peter Alexander, mycar & Woolworths $1.0B (31 Dec).
- **WEHI (23 Dec 2026):** Reported by SBS. The institute had made no public statement when checked, so an attacker’s file count is left out.
- **MatchWorks (24 Dec 2026):** 25,000 is the number of clients told. Not every record held health or Centrelink details, and some held only a flag.
- **Supré (10 Nov to 24 Dec 2026):** Dates are confirmed by Supré. It says more than 32,000 customers may be affected.
- **Synnex Australia (28 Dec 2026):** Synnex confirmed the incident in its own notice of 29 December. The count of 426 is Huntress’s and covers only the tenancies it protects. Synnex has given no total and has not said whether data was taken.
- **Electrolux (25 and 27 Dec 2026):** 18,000 was the first estimate. On 28 December the company said the number was likely to be significantly lower, without giving a new one.
- **Blackboard (26 Dec 2026):** Blackboard says the intruder got into seven customers’ systems and lists none in Australia. Learn.UQ was back at 6:22pm on 28 December. The University of Queensland’s own breach (14,861 records, fake IT call on Teams) is separate. The university said on 1 January 2027 that those records had been published.
- **Telstra (26 Dec 2026):** A Boxing Day outage that Telstra said was unlikely to be a cyber attack. It is mentioned only for that reason.
- **Qld Justice (9 Dec 2026):** The 11,300 documents are the Justice Department’s. Legal Aid Queensland’s 800 come from its own phishing attack and are not part of that figure.
- **Dicker Data (21 Dec 2026):** Its notice first said 57 tenancies and now says 62, managed by 53 partners. It says it has found no evidence that data was stolen.
- **Yotpo (Dec 2026):** 76 is the number of companies The Nightly had listed by 23 December, not a total from Yotpo. Other trackers count slightly more.
- **Everlight Radiology (24 Dec 2026):** Queensland gave a first count of 15 patients, then added three more health services by 29 December without a new total.
- **Chemist Warehouse (29 Dec 2026):** This door was a quiet-day postcard until the company said on 1 January that it had identified and shut down a breach on 29 December. Doors cover what happened or was disclosed on their date, so the postcard was replaced. The 4,300 includes New Zealand customers. Sigma Healthcare’s statement that no breach had occurred was made on 10 December.
- **MyBudget (29 Dec 2026):** Confirmed as cyber related, but not as a data breach. Its page still said so when checked on 2 January.
- **Culture Kings (30 Dec 2026):** Dated by Gold Coast Magazine and the IronSights 2026 list. Downstream customer notice from the 13 Dec Yotpo breach. Culture Kings says passwords, payment details, street addresses, and its own systems were unaffected; no customer total is published.
- **Programmed / FastTrack360 (30 Dec 2026):** The Access Group found the intrusion on 17 December and told Programmed on 22 December. Programmed published its notice on 30 December. It says no individual’s information has been confirmed as compromised.
- **Equifax Australia (31 Dec 2026):** Equifax confirmed an unauthorised third party used credentials assigned to a lending customer to access individual credit files over three days, and had published no total when checked. ABC News knew of at least 10 consumers alerted to unrequested $1,000 Pepper Money enquiries; Pepper Money said its systems were not compromised.
- **CommSec / AU10TIX (31 Dec 2026):** CommSec began notifying international share trading applicants whose passports, driver licences, and facial verification selfies were stolen in a November breach at fourth-party ID provider AU10TIX (identified 25 Nov, disclosed 5 Dec; CommSec told 21 Dec). CommSec said only a small number were affected and published no total.
- **Woolworths & David Jones (31 Dec 2026):** Woolworths told the ASX that 8 to 30 December sales were hit by about $1.0 billion ($860M Australian Food, NZ$90M New Zealand Food, $80M BIG W), with browsing back on 31 December and online shopping expected back before the end of January. Separately, and in the archive only, David Jones temporarily paused gift card and rewards redemptions from 31 December citing increased fraudulent activity.
- **Breach counter:** It stops at 00, its reading on 31 December 2026, because the calendar covers 2026 only.
- **Australian Credit Bureaus:** Since 1 April 2026 there are two, **Equifax** and **Experian**, because **illion** became part of Experian. A person can ask one for a credit ban and have it passed on to the other.

## Machine-Readable Datasets

- [`data/incidents.json`](../data/incidents.json): 31-day exact-date December 2026 Advent Calendar dataset
- [`data/wave-2026.json`](../data/wave-2026.json): 2026 Wave milestone dossier dataset
- [`data/media-2026.json`](../data/media-2026.json): 2026-only Media Archives dataset

All three are validated automatically in CI by [`scripts/validate.mjs`](../scripts/validate.mjs).
