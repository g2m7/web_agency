# Target Pair Cleanup Report

**Date:** 2026-05-07
**Author:** Agent (automated analysis)
**Status:** Ready for human decision

---

## 1. Current DB State

| Field | Value |
|---|---|
| `system_config.current_phase` | 2 |
| `system_config.active_niche` | `laundry` |
| `system_config.active_cities` | `["Kansas City, MO", "Arlington, TX"]` |
| `system_config.dodo_checkout_links` | `{}` (empty) |

The active niche/cities do **not** match any of the 5 template-backed niches.

## 2. Scorecard Status

`data/niche-city-scorecard.csv` is **empty** (header row only, zero evaluated pairs). No formal scorecard data exists.

The DB `niche_city_pairs` table has 150+ auto-discovered pairs, but almost none align with the template-backed niches.

## 3. Current Approved Pairs

Three pairs have `status = 'approved'` (human-approved), but all are **below the documented >= 70 threshold** and **none are template-backed**:

| City | Niche | Score | Template Pack | Hook Email |
|---|---|---:|---|---|
| Springfield, IL | handyman | 63 | No | No |
| Pearland, TX | auto repair shop | 58 | No | No |
| Springfield, IL | business management consultant | 57 | No | No |

These pairs should not be used for the first outreach batch because:
1. They fail the >= 70 score rule (63, 58, 57).
2. No template pack or hook email variant exists for their niches.
3. No leads exist in the DB for these pairs.

## 4. Template-Backed Niches in the DB

### 4a. niche_city_pairs (scored pairs)

| Niche | City | Score | weak_site_pct | contactable_pct | Status |
|---|---|---:|---:|---:|---|
| chiropractor | Lubbock, TX | 57 | 10% | 100% | scored |
| chiropractor | Salt Lake City, UT | 56 | 10% | 100% | scored |
| chiropractor | St. Paul, MN | 55 | 10% | 95% | scored |
| chiropractor | Cincinnati, OH | 55 | 10% | 100% | scored |
| chiropractor | Pearland, TX | 55 | 10% | 100% | scored |
| chiropractor | Amarillo, TX | 53 | 10% | 100% | scored |
| pet groomer | Fremont, CA | 49 | 10% | 100% | scored |

All fail the go/no-go thresholds:
- **Score < 70** (max is 57).
- **weak_site_pct = 10%** (needs >= 50%).
- No leads have been scraped for any of these pairs.

### 4b. Niches with NO scored pair at all

These template-backed niches have **zero** entries in `niche_city_pairs`:

| Niche | Hook Email Template | Template Pack |
|---|---|---|
| HVAC | Yes | Yes |
| Pool services | Yes | Yes |
| Auto detailing | Yes | Yes |
| Dog grooming | Yes | Yes |

### 4c. Leads in the DB for template-backed niches

| Niche | City | State | Leads | With Email | With Phone | With Website |
|---|---|---|---:|---:|---:|---:|
| **HVAC** | **Austin** | **TX** | **22** | **4** (1 usable) | **22** | **22** |

HVAC/Austin is the **only** template-backed niche/city pair with actual scraped leads in the database.

## 5. Scoring Discrepancies

1. **Scorecard CSV is empty.** The operational artifact required by `docs/22-Niche-Hunting-SOP.md` has never been populated.
2. **Three approved pairs are below threshold.** The human approval override was exercised, but these pairs lack both template coverage and lead data.
3. **Active niche = "laundry"** is not in any template pack or hook email variant.
4. **No niche_city_pair for HVAC/Austin.** Despite having 22 leads, this pair was never formally scored or entered into the pairs table.
5. **Chiropractor pairs fail weak_site_pct.** All scored chiropractor pairs show 10% weak sites — far below the 50% threshold. This niche may have inherently better websites (booking-focused practices invest in web presence).

## 6. First Seed Candidate

### **HVAC / Austin, TX**

| Criterion | Status | Detail |
|---|---|---|
| Template pack | ✅ | `templates/data/niches/hvac/content.json` exists |
| Hook email variant | ✅ | HVAC variant in `docs/15-Templates.md` |
| Demo route | ✅ | `/demo/hvac` builds and deploys |
| Leads in DB | ✅ | 22 leads, all status `new` |
| Score >= 70 | ❌ | No scored pair exists |
| Contactable >= 60% | ❌ (email) | 1 usable email / 22 = 4.5% |
| Contactable (phone) | ✅ | 22/22 = 100% |
| Weak-site >= 50% | Unknown | No scored pair; visual inspection of the 22 leads shows many are franchise/regional chains with polished sites |
| Saturation screen | ❌ Pending | HVAC is heavily targeted by specialized web/marketing agencies; generic HVAC website outreach is likely crowded |

### Why HVAC/Austin is only a seed candidate

1. It is the **only** template-backed pair with real leads.
2. It has **complete template coverage**: content pack, hook email, demo route, niche config.
3. The HVAC niche has **strong revenue potential**: emergency-driven, high margins, recurring service needs.
4. Austin is a **growing metro** with high HVAC demand.
5. The 22 leads have 100% phone coverage, meaning enrichment can find emails from websites.

This does not make HVAC/Austin automatically approved. The revised target rule requires the first target to pass contactability, visible website pain, and saturation together.

HVAC/Austin should proceed only if enrichment and website spot-checking show a segment of visibly underserved contractors. Avoid a generic "we build HVAC websites" angle.

### Human Exception Required

To proceed with HVAC/Austin as the first outreach target, the human owner must approve:

1. **Score exception:** No formal niche_city_pair exists; a scored pair should be created retroactively or the owner accepts the pair without scoring.
2. **Email enrichment first:** Before drafting outreach, run `email_enrich` + `email_validate` jobs on all 22 leads. If enrichment yields < 10 usable emails, consider expanding to nearby Texas cities (Round Rock, Cedar Park, San Marcos, Georgetown) in the HVAC niche.
3. **Weak-site audit:** A manual spot-check of the 22 lead websites is recommended to confirm the weak-site rate is >= 50% before committing outreach. Many appear to be franchise/regional operations (Goettl, ARS/Rescue Rooter, ABC Home & Commercial) with polished sites — these may be poor outreach targets.
4. **Saturation exception:** HVAC is a crowded agency niche. The owner should approve HVAC only if the selected lead segment has obvious site gaps and the hook names a concrete issue.

### Action Items Before Outreach

1. **Run email enrichment** on the 22 HVAC/Austin leads.
2. **Create a niche_city_pair** for HVAC/Austin with proper scoring data, or document the human override.
3. **Spot-check 10-15 websites** from the lead list to estimate weak-site rate.
4. **Run a saturation screen** for HVAC:
   - Search `"web design for HVAC"`, `"HVAC marketing agency"`, and `"HVAC web design Austin"`.
   - Record whether the pitch must avoid generic HVAC website language.
   - Confirm the selected leads have a specific visible pain angle.
5. **If < 20 reachable leads:** Expand the scrape to nearby TX cities (HVAC niche, same template) before switching to a different niche.
6. **If saturation + weak-site audit fail:** Switch to another template-backed niche rather than forcing HVAC.
7. **Update `system_config`** to set `active_niche = 'hvac'` and `active_cities = ["Austin, TX"]` only once the pair is confirmed.

## 7. Fallback Options (if HVAC/Austin fails enrichment)

| Priority | Option | Reason |
|---|---|---|
| A | HVAC + nearby TX cities | Use only if HVAC has enough visibly underserved contractors after saturation screen |
| B | Pool services / Tampa, FL | Scored 83 in illustrative table (docs/03), template + hook email exist; likely less generic than HVAC |
| C | Auto detailing / Charlotte, NC | Template + hook email exist, visual niche; website gaps are easier to inspect |
| D | Dog grooming / new scored city | Template + hook email exist; less agency-saturated but lower revenue potential |

Options B and C require a fresh scrape (zero leads in DB for these pairs).

## 8. Summary

- **First seed candidate:** HVAC / Austin, TX
- **Human exception needed:** Yes (no scored pair, low email contactability pre-enrichment)
- **Enrichment required:** Yes, before any outreach drafting
- **Saturation screen required:** Yes, before confirming HVAC
- **Template coverage:** Complete
- **No policy or state machine changes needed**
