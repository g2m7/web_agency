# Niche & City Hunting SOP

## Objective

Build a broad, durable database of niches, tiered cities, and niche+city pairs before committing outreach resources. This is **Step 0**: create the market universe first, rank it systematically, validate the best opportunities, then select the first outreach sprint from evidence rather than guesses.

> **Key shift**: Do not start by manually picking one niche or letting a random discovery run decide the business direction. First build a large niche library, a Tier 1/Tier 2 city library, then pair every viable niche with every viable city and rank the full map.

## Core principle

Never commit a 2-week outreach sprint to a city+niche pair without scoring it first against the broader market map. Bad pair selection wastes scraping, enrichment, and outreach cycles on markets where conversion is structurally unlikely.

The system should produce a ranked database, not a one-off recommendation.

## Universe-first workflow

The niche hunting system now runs in five layers:

1. **Niche universe** - build a large list of service niches with metadata.
2. **City universe** - build a list of Tier 1 and Tier 2 cities with market metadata.
3. **Pair universe** - generate all allowed niche+city combinations.
4. **Ranking pass** - score every pair using cheap/available signals first.
5. **Validation pass** - scrape, enrich, and manually review only the top-ranked pairs.

### Layer 1 - Niche universe

Create a broad list of niches before pairing. The initial target should be 150-300 niches, not just the current template-backed set.

Each niche record should include:

| Field | Purpose |
|---|---|
| niche_name | Normalized name, e.g. `pool services` |
| vertical | Home services, auto, pets, health, personal care, events, property, professional services, etc. |
| search_terms | Google Maps search variants |
| revenue_estimate | high / moderate / low / very_low |
| ticket_size | estimated customer value for the business |
| repeat_need | recurring / occasional / emergency / one-time |
| urgency | high / moderate / low |
| owner_operated_fit | high / moderate / low |
| franchise_risk | high / moderate / low |
| compliance_risk | high / moderate / low |
| template_status | none / planned / available |
| hook_status | none / planned / available |
| notes | qualification notes |

Template status is useful, but it must not limit discovery. A non-template niche can rank high and become a template-build candidate.

### Layer 2 - City universe

Create a Tier 1 and Tier 2 city list before pairing.

For this agency, city tiers are operational tiers, not prestige labels:

| Tier | Meaning | Use |
|---|---|---|
| Tier 1 | Large, high-demand metros with many businesses but heavier competition | Good for density and long-term scale; may be more agency-saturated |
| Tier 2 | Mid-sized or strong regional cities with enough businesses and lower competition | Best first-sprint hunting ground |

Each city record should include:

| Field | Purpose |
|---|---|
| city | City name |
| state | State abbreviation |
| tier | 1 or 2 |
| population_band | e.g. 100k-250k, 250k-500k, 500k+ |
| growth_signal | growth / flat / shrinking |
| region | South, Midwest, Northeast, West, etc. |
| business_density_signal | high / moderate / low |
| competition_bias | high / moderate / low |
| timezone | Useful for outreach timing |
| notes | local market notes |

### Layer 3 - Pair universe

Generate all allowed pairs from:

```text
all active niches x all active Tier 1/Tier 2 cities
```

Then apply pre-filters:

- Exclude niches marked `very_low` revenue unless intentionally testing low-ticket volume.
- Exclude niches with high compliance risk unless a human approves.
- Exclude city+niche pairs where the niche is obviously centralized/franchise-heavy.
- Keep template-backed pairs marked, but do not delete non-template opportunities.

The output is a complete `niche_city_pairs` database that can be ranked and filtered.

### Layer 4 - Ranking pass

The first ranking pass should be cheap and broad. It does not need full lead scraping for every pair.

Use:

- Maps result count or estimated density
- Average review count / review velocity where available
- Niche revenue estimate
- City tier and growth signal
- Franchise/compliance penalties
- Known template/hook availability bonus
- SERP/agency saturation where available

This pass produces a ranked backlog. It should not approve outreach by itself.

### Layer 5 - Validation pass

Only the top slice gets expensive validation:

- Top 25-50 pairs overall
- Top 5-10 pairs per priority vertical
- Any human-pinned pair

Validation means:

1. Scrape 20-30 businesses.
2. Enrich and validate contact paths.
3. Sample websites for visible weakness.
4. Run saturation checks.
5. Update pair scores with actual data.

Only validated pairs can become outreach candidates.

## Data sources

Every candidate city+niche pair is evaluated across five data dimensions:

### 1. Google Maps density

- Business count for the niche in the city.
- Average review count per business.
- Recent review velocity (reviews in last 6 months) — indicates active demand.
- Category concentration — how many businesses list the exact niche category vs adjacent categories.

### 2. SERP and ad competition

- Number of paid ads showing for "[niche] [city]".
- Number of agency or competitor landing pages targeting the exact city+niche pair.
- Presence of niche-specific marketing agencies already serving that vertical in that city.
- Presence of vertical-wide agencies targeting the niche nationally, even if they do not target the exact city.
- Whether a generic "website for [niche]" pitch is likely to sound commoditized.

### 3. Website weakness rate

- Sample the top 20–30 businesses from Maps for the city+niche pair.
- Run each site through the automated website audit rubric (`docs/05-Website-Audit-Rubric.md`).
- Calculate: % of businesses with `audit_score >= 4` (clearly weak sites).
- Track separately: % of businesses with `audit_score >= 6` and valid/risky email (outreach-ready website pain).
- Key signals: mobile issues, slow load, missing CTA, poor trust signals, no HTTPS, outdated design.

### 4. Contactability

- % of sampled businesses with a valid email (discoverable via website crawl + DNS validation).
- % with phone number only (no email).
- % unreachable (no email, no phone, no contact form).
- This directly affects outreach execution economics — a niche with 80% contactability is far more valuable than one at 30%.

### 5. Economic signal

- City growth proxies: population trend (growing/flat/shrinking), new business permit activity, local job postings in the niche.
- Avoid dead zones — cities with shrinking populations and declining business formation produce leads that churn or never convert.
- Prefer cities with visible growth momentum in the target niche.

## Search strategy — repeatable query library

All queries follow fixed patterns so every agent run produces consistent, comparable results.

### Discovery queries (find businesses)

- `"[niche] in [city]"`
- `"best [niche] [city]"`
- `site:.com "[niche]" "[city]"`

### Competition queries (measure agency saturation)

- `"web design for [niche] in [city]"`
- `"[niche] marketing agency [city]"`

### Weakness sampling (audit sites)

- Pull first 30 Google Maps results for each city+niche pair.
- Run the automated website audit rubric on each result's website.
- Record `audit_score`, top visible issue, outreach readiness decision, and screenshots/artifact IDs.
- Use no-website status as a weak-site signal only when there is also a usable contact path.

### Query discipline

- Use the exact query patterns above — do not improvise or paraphrase.
- Record the date and result count for every query execution.
- If a query returns fewer than 10 results, the pair has insufficient density and should be scored accordingly.

## Candidate generation (automated)

### Step 1: Build the niche universe

Start with a broad seed library, then expand it with Google Maps categories and operator additions.

Sources:

- Existing `app-lite/src/data/niche-library.ts`
- Google Maps category harvesting
- SOP-approved niche lists
- Human-added ideas
- Competitor/category research

Normalize similar names before pairing, for example:

- `pet groomer`, `dog grooming`, `mobile pet grooming` -> related niche group
- `auto detailing`, `mobile auto detailing`, `car detailing` -> related niche group

### Step 2: Build the city universe

Create and maintain a city table for Tier 1 and Tier 2 markets. Prefer Tier 2 cities for the first sprint unless Tier 1 data clearly wins.

The initial city list should include:

- Major Tier 1 metros for density benchmarking
- Strong Tier 2 cities for likely first outreach
- Nearby/same-metro cities that can expand a winning niche without changing the offer

### Step 3: Generate all pairs

Generate all eligible combinations from the niche and city tables. This creates the raw market map.

Do not scrape every pair immediately. First rank all pairs with cheap signals, then validate the highest-ranked pairs.

### Step 4: Quick-filter

Before full scoring, apply quick filters to eliminate obvious non-starters:

- Fewer than 10 businesses on Maps → skip (insufficient density).
- Niche requires enterprise sales cycle → skip (poor async-close fit).
- Niche businesses are predominantly franchise/chain → skip (centralized marketing, flagged via `franchiseRisk` in the niche library).
- Niche has high compliance risk and no human-approved offer angle → skip.
- City has too little market density for the niche → park.

## Scoring model — 100-point scale

Score each surviving city+niche pair on five dimensions:

| Dimension | Weight | What it measures |
|---|---:|---|
| Demand | 15 | Maps business count, avg review count |
| Competition saturation (inverse) | 15 | Fewer ads + fewer agency pages = higher score |
| Website weakness rate | 30 | % of sampled businesses with clearly weak sites |
| Contactability | 25 | % of businesses with reachable email or phone |
| Revenue potential | 15 | Lead value per customer, retainer affordability, niche margin |

### Scoring rubric per dimension

#### Demand (0–15)

| Score | Criteria |
|---:|---|
| 12–15 | 40+ businesses on Maps, high avg reviews, clear local demand |
| 8–11 | 20–39 businesses, moderate reviews, demand is present |
| 4–7 | 10–19 businesses, thin reviews, demand uncertain |
| 0–3 | < 10 businesses, stale or no reviews |

#### Competition saturation — inverse (0–15)

| Score | Criteria |
|---:|---|
| 12–15 | No ads, no agency pages targeting this pair, no obvious vertical-wide agency crowding |
| 8–11 | 1–2 ads or agency pages, low competition, generic outreach still has some novelty |
| 4–7 | 3–5 ads, multiple agency pages, or a crowded vertical where only a specific underserved segment should be tested |
| 0–3 | 6+ ads, saturated by city-specific or vertical-wide agencies; generic outreach is likely commoditized |

### Saturation transition rule

Do not proceed from lead scraping to outreach only because a template and lead list exist.

Before confirming a first outreach target, the agent must run a saturation screen:

1. Search the exact pair with the competition queries above.
2. Search the vertical generally with queries like `"web design for [niche]"` and `"[niche] marketing agency"`.
3. Run automated website audits on candidate leads and inspect the highest-score examples.
4. Proceed only if the list can be segmented to underserved businesses with a specific pain angle.

If the niche is crowded but the leads are visibly weak, keep the niche and sharpen the hook. If the niche is crowded and the leads already have polished sites, switch to another template-backed niche with stronger visible pain and contactability.

For the first sprint, prefer this transition path:

1. One niche + one primary city.
2. Same niche + nearby/same-metro cities if contactable lead volume is too low.
3. Different template-backed niche only if saturation or weak-site rate fails.

#### Website weakness rate (0–30)

| Score | Criteria |
|---:|---|
| 24–30 | ≥ 70% of sampled businesses have weak sites |
| 16–23 | 50–69% weak sites |
| 9–15 | 30–49% weak sites |
| 0–8 | < 30% weak sites |

#### Contactability (0–25)

| Score | Criteria |
|---:|---|
| 20–25 | ≥ 70% contactable (email or phone) |
| 13–19 | 50–69% contactable |
| 7–12 | 30–49% contactable |
| 0–6 | < 30% contactable |

#### Revenue potential (0–15)

| Score | Criteria |
|---:|---|
| 12–15 | High lead value, niche clearly affords $79–249/mo, low price sensitivity |
| 8–11 | Moderate lead value, can likely afford Starter/Growth plans |
| 4–7 | Lower lead value or uncertain ability to pay |
| 0–3 | Very low margins, price-sensitive, high churn risk |

## Database model

The database should store the market universe separately from validation results.

### `niches`

One row per normalized niche.

Required fields:

- `id`
- `name`
- `vertical`
- `search_terms`
- `revenue_estimate`
- `ticket_size`
- `repeat_need`
- `urgency`
- `owner_operated_fit`
- `franchise_risk`
- `compliance_risk`
- `template_status`
- `hook_status`
- `status`
- `notes`

### `cities`

One row per target city.

Required fields:

- `id`
- `city`
- `state`
- `tier`
- `population_band`
- `growth_signal`
- `region`
- `business_density_signal`
- `competition_bias`
- `timezone`
- `status`
- `notes`

### `niche_city_pairs`

One row per generated niche+city pair.

Required fields:

- `id`
- `niche_id`
- `city_id`
- `niche`
- `city`
- `state`
- `pair_key`
- `maps_count`
- `review_velocity`
- `ad_count`
- `agency_pages`
- `weak_site_pct`
- `contactable_pct`
- `economic_signal`
- `revenue_estimate`
- `template_status`
- `hook_status`
- `demand_score`
- `competition_score`
- `weakness_score`
- `contact_score`
- `revenue_score`
- `template_bonus`
- `risk_penalty`
- `total_score`
- `status`
- `validation_leads`
- `validation_contactable_pct`
- `validation_weak_pct`
- `saturation_result`
- `sprint_start`
- `sprint_reply_rate`
- `sprint_result`
- `notes`
- `evaluated_at`

### Status lifecycle

| Status | Meaning |
|---|---|
| `generated` | Pair exists from niche x city generation but has not been scored |
| `ranked` | Cheap ranking pass completed |
| `queued_for_validation` | Selected for scrape/enrichment/weak-site validation |
| `validated` | Real lead sample reviewed and score updated |
| `approved` | Approved for outreach sprint |
| `parked` | Not good enough now; recheck later |
| `dropped` | Not suitable for this model |

## Mini-validation scrape

For the **top 3 scored pairs per city**:

1. Run a full lead_gen scrape of 30 leads per pair.
2. Run email enrichment + validation on results.
3. Run the automated website audit on contactable leads and all no-website leads with a usable contact path.
4. Record actual contactability, actual weak-site rate, outreach-ready lead count, and lead quality.
5. Compare actual results to the scoring estimates.

This catches cases where the scoring model over- or under-estimated a pair.

## Go / no-go decision

A city+niche pair is **approved for outreach** only when ALL of the following are true:

| Threshold | Minimum |
|---|---|
| Overall score | ≥ 70 / 100 |
| Contactable rate (email + phone) | ≥ 60% |
| Weak-site rate | ≥ 50% |
| Maps density | ≥ 20 businesses |
| Saturation screen | Pass or human-approved exception |

Pairs that fail any threshold are **parked** — they can be re-evaluated in 90 days or if market conditions change.

## Outreach sprint cadence

Approved pairs enter a **2-week focused outreach sprint**:

- Week 1: Scrape full lead list, enrich, validate, launch hook emails.
- Week 2: Follow-ups, track replies, measure conversion signals.
- End of sprint: score the pair on actual funnel metrics (reply rate, positive reply rate, demo requests).

After the sprint, decide:

- **Continue**: reply rate ≥ 5%, positive replies present → keep running this pair.
- **Pause**: reply rate 2–5%, no demo requests → park and revisit with a different hook angle.
- **Drop**: reply rate < 2% or zero positive replies → move to next pair.

## Automated cadence

The niche-hunting system should run as separate jobs, not one overloaded discovery job.

| Activity | Frequency | Owner |
|---|---|---|
| Niche universe refresh | Weekly or on demand | Agent + human additions |
| City universe refresh | Monthly or on demand | Agent |
| Pair generation | After niche/city changes | Agent |
| Cheap ranking pass | Daily or on demand | Agent |
| Mini-validation scrapes on top-ranked pairs | Daily, rate-limited | Agent |
| Go/no-go decisions | Per validated pair | Human (first 3), then agent |
| Sprint review for active pairs | Weekly (Monday) | Agent + human review |

## Operational artifact

Primary source of truth should be the app database:

- `niches`
- `cities`
- `niche_city_pairs`

Maintain `data/niche-city-scorecard.csv` as an export/reporting artifact, not the only source of truth. The CSV should be regenerated from the DB when needed.

| Column | Description |
|---|---|
| city | Target city |
| state | State abbreviation |
| niche | Niche name |
| maps_count | Business count on Google Maps |
| review_velocity | Avg recent reviews (6 months) |
| ad_count | Paid ads for city+niche query |
| agency_pages | Competitor pages targeting pair |
| weak_site_pct | % of sampled businesses with weak sites |
| contactable_pct | % with email or phone |
| economic_signal | growth / flat / shrinking |
| demand_score | 0–15 |
| competition_score | 0–15 |
| weakness_score | 0–30 |
| contact_score | 0–25 |
| revenue_score | 0–15 |
| total_score | 0–100 |
| status | candidate / validated / approved / parked / dropped |
| sprint_start | Date outreach sprint started (if approved) |
| sprint_reply_rate | Actual reply rate from sprint |
| sprint_result | continue / pause / drop |
| notes | Free text |
| evaluated_date | Date of last evaluation |

## Integration with existing workflows

- This SOP feeds into `docs/04-Lead-Generation-SOP.md` — only approved pairs enter the lead generation pipeline.
- Scoring data informs `docs/03-ICP-Niches-Scoring.md` — the niche scorecard replaces global niche scoring with city+niche scoring.
- Sprint results feed into `docs/12-KPIs-Dashboard.md` — city+niche funnel KPIs track performance per pair.
- Hook email angles are customized per city+niche in `docs/15-Templates.md`.

## Guardrails

- Do not skip scoring and jump straight to outreach on a hunch.
- Do not run more than 3 active outreach sprints simultaneously (focus beats breadth).
- Do not re-evaluate a parked pair within 90 days unless market data materially changes.
- Human reviews the first 3 go/no-go decisions before the agent operates autonomously on pair selection.
