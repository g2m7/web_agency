# HVAC / Austin Outreach Readiness Audit

**Date:** 2026-05-09
**Scope:** 20 HVAC leads in Austin, TX — enrichment, validation, and saturation results
**Purpose:** Determine whether HVAC/Austin is approved for first outreach sprint

---

## 1. Enrichment Results

| Metric | Count |
|--------|-------|
| Total leads | 20 |
| Pre-existing emails | 4 |
| Enrichment attempts | 16 |
| New emails found | 0 |
| Enrichment failure rate | 100% (0/16 new) |

**Why zero new emails:** Most Austin HVAC businesses use contact forms, booking platforms (ServiceTitan, Housecall Pro), or corporate phone trees instead of publishing email addresses on their websites. The 16 enriched leads either had form-only contact pages or the homepage fetch failed entirely.

## 2. Validation Results (4 pre-existing emails)

| Business | Email | Status | Reason |
|----------|-------|--------|--------|
| McCullough Heating & Air | info@coolmenow.com | risky | Role address (info) |
| Efficient AC, Electric & Plumbing | marketing@efficienttexas.com | risky | Role address (marketing) |
| ABC Austin Service Express LLC | abcserviceexpress@gmail.com | valid | Passed all checks |
| Altabra Air Conditioning | hvac@altabra-cooling.com | valid | Passed all checks |

**Contactable leads: 4** (2 valid + 2 risky role addresses)

## 3. Saturation Screen Summary

| Category | Count | Businesses |
|----------|-------|------------|
| SKIP (agency-managed/franchise) | 8 | McCullough (Ferocious Media), Precision (Scorpion), Alpine (Optic Marketing), ABC Home (Monkee-Boy), Goettl, Service Experts, Stan's, Radiant |
| PROCEED (underserved, weak site) | 5 | ABC Austin Service Express, Altabra, Blue Sky, Strategic Air, Apex |
| BORDERLINE (moderate) | 7 | Efficient AC, Smart Air, Elite Air, The Coolest, A-Plus, ABA, Champion |

**Agency saturation rate: 40% (8/20 SKIP)**

## 4. Contactability vs. Target Quality Matrix

| Business | Email | Email Status | Saturation Verdict | Outreach-Ready? |
|----------|-------|-------------|-------------------|----------------|
| ABC Austin Service Express | abcserviceexpress@gmail.com | valid | PROCEED (weak site) | YES |
| Altabra Air Conditioning | hvac@altabra-cooling.com | valid | PROCEED (DIY Wix) | YES |
| McCullough Heating & Air | info@coolmenow.com | risky | SKIP (agency-managed) | NO — agency conflict |
| Efficient AC, Electric & Plumbing | marketing@efficienttexas.com | risky | BORDERLINE | MAYBE — role address to marketer, not owner |
| Blue Sky Heating and Air | none | — | PROCEED (broken site) | NO — no email |
| Strategic Air Services | none | — | PROCEED (DIY SEO) | NO — no email |
| Apex Heating & Air | none | — | PROCEED (no website) | NO — no email |

## 5. Verdict: DO NOT APPROVE OUTREACH YET

### Three blocking concerns:

1. **Contactability too low.** Only 2 outreach-ready PROCEED targets (ABC Austin, Altabra). A first outreach batch of 2 emails is too small to test response rates meaningfully. Need 8-12 contactable, underserved leads minimum.

2. **Weak-site pain is real but unreachable.** 3 of 5 PROCEED targets have no email (Blue Sky, Strategic Air, Apex — the ones with the most pain). The contactable PROCEED targets have moderate pain (empty site, Wix template), not the strongest outreach angles.

3. **HVAC agency saturation is high.** 40% of leads already have agencies. This is a heavily targeted niche. Generic "need a website?" outreach to HVAC will face skepticism from businesses already pitched by Ferocious Media, Scorpion, Optic Marketing, and others.

### Conditions to clear before approving HVAC/Austin outreach:

- [ ] Expand lead scraping to Austin-metro cities (Round Rock, Cedar Park, Georgetown, Pflugerville) to get 40-60 total HVAC leads
- [ ] Re-run enrichment on expanded set — expect 15-25% email yield on fresh suburban/small-town contractors
- [ ] Need 8-12 contactable PROCEED targets minimum before first batch
- [ ] Alternative: switch to a less agency-saturated niche (pool services, dog grooming, auto detailing have templates but no scraped leads yet)

### If owner insists on sending to the 2 ready targets now:

- Send to ABC Austin Service Express and Altabra only
- Do NOT send to McCullough (agency-managed by Ferocious Media — waste of a touch, risks appearing uninformed)
- Efficient AC is BORDERLINE with a `marketing@` role address — low probability of reaching the decision-maker
- Expect 0-1 replies from 2 sends — statistically not enough to validate the channel

---

## Files referenced

- `audit/hvac-austin-saturation-screen.md` — full 20-lead saturation analysis
- `audit/target-pair-cleanup.md` — original target pair assessment
- `outreach/lead-shortlist-2026-05-09.csv` — updated lead shortlist
- `outreach/outreach-packet-2026-05-09.md` — updated outreach packet (4 PASS, 16 REVIEW)
- `app-lite/data/agency.db` — live database with enriched/validated leads
