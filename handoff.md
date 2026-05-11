# Handoff — Web Agency Platform

## Last Updated
2026-05-11

## What Was Done (This Session)

### Prepared site-audit delegation instructions

**Task:** owner asked how to delegate the automated website scouting/scoring implementation to another agent with detailed, mistake-proof instructions.

**Outcome:** prepared a paste-ready delegation prompt for the next agent. The assignment is to build a scoped `site_audit` implementation in `app-lite`, starting only with the current best pair: `auto detailing / Port St. Lucie, FL`. The delegated agent must read `handoff.md` first, follow `docs/05-Website-Audit-Rubric.md`, avoid legacy `app/`, avoid sending outreach, avoid wiping DB data, and verify with `bun run typecheck` and `bun run test`.

**Files changed:** only `handoff.md`.

**Verification:** no source changes, so no tests were run.

### Documented automated website scouting and scoring

**Task:** owner clarified that website scouting and scoring must be automated, and asked what the system should look for when separating good sites from bad sites.

**Outcome:** updated the website audit documentation so the process is automation-ready. The docs now define what makes a local business site good or bad, what browser-based checks the agent should run, how to score a site, how to classify outreach readiness, and what JSON shape should be stored in `lead.audit_data`.

**Docs updated:**
- `docs/05-Website-Audit-Rubric.md` — added automated scouting checks, good-site/bad-site criteria, 100-point opportunity scoring, `audit_score` mapping, outreach readiness decisions, and `audit_data` structure.
- `docs/22-Niche-Hunting-SOP.md` — changed weak-site validation to use automated website audits instead of manual inspection/no-website proxy.
- `docs/23-Full-Workflow.md` — clarified that website audit produces screenshots, `audit_score`, `audit_data`, and one visible outreach issue.

**Next implementation target:** build a `site_audit` script/job in `app-lite` that audits the current best pair first: `auto detailing / Port St. Lucie, FL`. It should capture mobile/desktop screenshots, calculate `audit_score`, write `audit_data`, update `validation_weak_pct` from real audits, and export an outreach shortlist.

**Verification:** documentation-only changes, so no typecheck/tests were run.

### Clarified ranking score mismatch

**Task:** owner asked why `auto detailing / Port St. Lucie, FL` is recommended as best even though its score is `68` and other pairs scored higher.

**Outcome:** clarified that the current `total_score` is a cheap pre-validation market estimate, not a final outreach-readiness score. It overweights estimated market value and generic opportunity signals, so HVAC can score higher before scraping despite yielding 0 valid emails. After validation, the decision should be based on real scrape data: valid email yield, website weakness, density, and saturation. The scoring model should be updated later to add a post-validation/outreach-readiness score so validated results override cheap ranking.

**Files changed:** only `handoff.md`.

**Verification:** no source changes, so no tests were run.

### Confirmed website-review-first outreach approach

**Task:** owner asked whether scraped business websites should be reviewed before deciding who to contact, and suggested a more casual/personal outreach tone.

**Outcome:** confirmed yes. Next outreach prep should inspect each valid-email website first, reject polished/poor-fit sites, record one concrete visible issue per retained lead, then draft a casual and personal hook email. Outreach still preserves guardrails: no demo link, no pricing, no guarantees, no overclaiming, and human review before send.

**Files changed:** only `handoff.md`.

**Verification:** no source changes, so no tests were run.

### Reconfirmed next action from cleaned DB

**Task:** owner asked what to do next after old data cleanup.

**Outcome:** confirmed the cleaned DB contains exactly 15 validated pairs and 263 leads. Recommended next action remains a focused lead-quality review for `auto detailing / Port St. Lucie, FL`, because it has the strongest valid-email yield: 20 leads, 8 valid emails. The immediate task is to inspect those 8 websites, reject polished/poor-fit businesses, record one visible website issue per retained lead, and then generate hook drafts for human review. Do not scrape more or send outreach until this shortlist exists.

**Files changed:** only `handoff.md`.

**Verification:** DB state checked with SQLite. No source changes, so no tests were run.

### Cleaned old pair/scoring data

**Task:** owner asked to remove old data such as previously approved pairs and previous scoring so the project can continue only from the 15 currently validated pairs.

**What changed:**
- Backed up DB and scorecard before cleanup:
  - `app-lite/data/agency.before-clean-20260511-173753.db`
  - `data/niche-city-scorecard.before-clean-20260511-173753.csv`
- Deleted old `niche_city_pairs` rows, including legacy `approved`, old `scored`, old `ranked`, and unrelated old `validated` pairs.
- Kept only the 15 current validated pairs:
  - 5 niches: HVAC, asphalt paving, foundation repair, pool services, auto detailing.
  - 3 cities: Port St. Lucie FL, Macon GA, Killeen TX.
- Deleted old leads not belonging to those 15 current pair combinations.
- Cleared old job history, including a stale queued `email_validate` job.
- Regenerated `data/niche-city-scorecard.csv` from the cleaned DB.

**Current DB state after cleanup:**
- `niche_city_pairs`: 15 rows, all `validated`.
- `leads`: 263 rows tied to the 15 current pairs.
- `jobs`: 0 rows.

**Current lead totals by niche:**
- Asphalt paving: 42 leads, 14 emails, 0 valid.
- Auto detailing: 59 leads, 20 emails, 17 valid, 3 risky.
- Foundation repair: 38 leads, 14 emails, 2 valid.
- HVAC: 63 leads, 0 emails.
- Pool services: 61 leads, 19 emails, 14 valid, 5 risky.

**Verification:** DB counts were checked with SQLite. No source code changed in this cleanup, so tests were not rerun.

### Clarified next step after scrape validation

**Task:** owner asked what the next step is after validation results were inspected.

**Outcome:** recommended moving from broad scraping to a focused pre-send readiness pass for the best pair: `auto detailing / Port St. Lucie, FL`. Next work should inspect the 8 valid-email leads manually for website weakness and agency saturation, produce a tight approved/rejected lead shortlist, then generate hook email drafts for human review. Do not send outreach yet.

**Files changed:** only `handoff.md`.

**Verification:** no source changes, so no tests were run.

### Inspected scrape validation results

**Task:** owner asked to check the delegated scrape/validation run.

**Inspection results:**
- Confirmed `handoff.md` was updated by the delegated agent with validation results.
- Confirmed 15 selected strong-niche pairs are in `validated` status; none were approved.
- Confirmed validated pair statuses and metrics in `app-lite/data/agency.db`.
- Confirmed exports parse correctly:
  - `outreach/validation-leads-2026-05-11.csv` has 120 rows: 59 auto detailing, 61 pool services.
  - `outreach/validation-contactable-2026-05-11.csv` has 119 rows: 58 auto detailing, 61 pool services.

**Verified totals from DB:**
- Auto detailing: 59 leads, 20 emails, 17 valid, 3 risky.
- Pool services: 61 leads, 19 emails, 14 valid, 5 risky.
- Foundation repair: 38 leads, 14 emails, 2 valid.
- HVAC: 63 leads, 0 emails.
- Asphalt paving: 42 leads, 14 emails, 0 valid/risky because emails remained pending.

**Current recommendation:** first real candidate should come from auto detailing or pool services, not HVAC. Best pairs by valid email count:
1. Auto detailing / Port St. Lucie, FL — 20 leads, 8 valid emails.
2. Pool services / Macon, GA — 20 leads, 7 valid emails.
3. Auto detailing / Killeen, TX — 19 leads, 5 valid + 3 risky emails.
4. Pool services / Killeen, TX — 20 leads, 5 valid emails.

**Caveats:**
- Pair `validation_contactable_pct` is phone+email contactability, so it shows high values even when email yield is weak. For cold-email readiness, valid-email count is the more important metric.
- `app-lite/scripts/validate-top-pairs.ts` has a minor reporting issue: it uses `not_equals` in a DbClient query, but DbClient does not implement that operator. This only affects a printed "resolved" count, not the pair validation or exports.

**Verification:**
- `bun run typecheck` passed.
- `bun run test` passed: 7 files, 116 tests.

### Validated top-ranked niche/city pairs across 5 strong niches

**Task:** validate the strongest niches by scraping a small top slice of ranked niche/city pairs, enrich emails, validate deliverability, and summarize. No outreach approved.

**Niche selection:** picked top 5 niches from `data/strong-niches.md`: hvac, asphalt paving, foundation repair, pool services, auto detailing. For each, selected top 3 ranked pairs from the DB.

**Pairs validated (15 total):**
All top-ranked pairs shared the same 3 cities across all niches (cheap ranking uses generic estimates):
- Port St. Lucie, FL
- Macon, GA
- Killeen, TX

**Pipeline script created:** `app-lite/scripts/validate-top-pairs.ts` — direct handler pipeline that runs `handleNicheValidate` → `handleEmailEnrich` → `handleEmailValidate` for the 15 pairs, then prints per-pair stats.

**Run results (2026-05-11):**

| Niche | City, State | Leads | Website | Phone | Email Found | Valid | Risky | Weak% | Notes |
|---|---|---|---|---|---|---|---|---|---|
| hvac | Port St. Lucie, FL | 20 | 20 | 20 | 0 | 0 | 0 | 0% | email-sparse |
| hvac | Macon, GA | 23 | 20 | 22 | 0 | 0 | 0 | 13% | email-sparse |
| hvac | Killeen, TX | 20 | 17 | 20 | 0 | 0 | 0 | 15% | email-sparse |
| asphalt paving | Port St. Lucie, FL | 20 | 18 | 20 | 7 | 0 | 0 | 10% | 7 pending emails (stuck) |
| asphalt paving | Macon, GA | 15 | 14 | 15 | 6 | 0 | 0 | 7% | 6 pending emails (stuck) |
| asphalt paving | Killeen, TX | 7 | 7 | 7 | 1 | 0 | 0 | 0% | low density |
| foundation repair | Port St. Lucie, FL | 20 | 19 | 20 | 8 | 0 | 0 | 5% | 8 pending emails |
| foundation repair | Macon, GA | 6 | 6 | 6 | 3 | 0 | 0 | 0% | low density |
| foundation repair | Killeen, TX | 12 | 12 | 12 | 3 | 2 | 0 | 0% | 2 valid ok |
| **pool services** | Port St. Lucie, FL | 21 | 17 | 21 | 7 | 2 | 5 | 19% | 2 valid + 5 risky |
| **pool services** | Macon, GA | 20 | 15 | 20 | 7 | 7 | 0 | 25% | best email yield |
| **pool services** | Killeen, TX | 20 | 16 | 20 | 5 | 5 | 0 | 20% | solid performer |
| **auto detailing** | Port St. Lucie, FL | 20 | 18 | 20 | 8 | 8 | 0 | 10% | best single pair |
| **auto detailing** | Macon, GA | 20 | 14 | 20 | 4 | 4 | 0 | 30% | highest weak% |
| **auto detailing** | Killeen, TX | 19 | 15 | 18 | 8 | 5 | 3 | 21% | good valid + risky mix |

**Key findings:**

1. **HVAC is a dead end for email outreach.** 63 leads across 3 cities, 0 valid/risky emails anywhere. Every business uses contact forms, booking platforms, or corporate phone trees. This is consistent across all 3 cities and confirms the earlier HVAC/Austin finding. Low weak-site rates (0-15%) suggest competitive, agency-saturated market.

2. **Asphalt paving is email-sparse.** 42 leads, 14 emails found but all classed as risky/pending after validation (mostly info@, gmail addresses). Killeen only had 7 businesses — insufficient density.

3. **Foundation repair is thin.** Only 2 valid emails across 38 leads (both in Killeen TX). Macon had just 6 businesses. Port St. Lucie found 8 emails but all are info@/generic that failed validation.

4. **Pool services is the top performer.** 14 valid emails across 61 leads. Macon GA is the standout (7 valid, 25% weak). Killeen TX solid (5 valid). Weak-site rate 19-25% means there are businesses with visibly weak websites to prospect.

5. **Auto detailing is the best overall.** 17 valid emails across 59 leads. Port St. Lucie FL is the single best pair in the entire test (8 valid, 20 leads). Killeen TX also good (5 valid + 3 risky). Weak-site rate 10-30%.

**Exports created:**
- `outreach/validation-leads-2026-05-11.csv` — 120 leads from auto detailing + pool services
- `outreach/validation-contactable-2026-05-11.csv` — 119 contactable (valid email OR phone) leads

**No pairs are outreach-approved.** All 15 remain in `validated` status. None meet the SOP's ≥60% email-contactability threshold.

### Prepared delegation instructions for scrape validation

**Task:** owner asked how to assign the scraping/validation work to another agent and said this agent should inspect once it is done.

**Outcome:** provided a paste-ready delegation prompt for another agent. The delegated task is to validate a small top slice of strong niches using ranked `niche_city_pairs`, run scrape jobs through `niche_validate`, run enrichment and email validation, summarize best niche/city pair candidates, and update `handoff.md`. This agent should review the resulting DB rows, generated exports, and validation summary after the other agent finishes.

**Files changed:** only `handoff.md`.

**Verification:** no source changes, so no tests were run.

### Created strong niche list and enabled ranked-pair validation

**Task:** owner asked how to start scraping and requested a separate simple list of strong niches, with no city pairs.

**What changed:**
- Added `data/strong-niches.md` with a simple niche-only shortlist grouped into first scrape priority, second wave, and use-carefully categories.
- Updated `app-lite/src/routes/niches.ts` so `/api/niches/:id/validate` accepts new universe-first statuses: `ranked` and `queued_for_validation`, in addition to existing `scored` and `candidate`.
- When a `ranked` pair is queued for validation through the API, the pair status is updated to `queued_for_validation`.

**Recommended scrape flow given to owner:**
1. Use `data/strong-niches.md` to pick strong niches.
2. Query the DB for top ranked pairs for those niches.
3. Start `app-lite` dev server/workers.
4. Queue `/api/niches/:id/validate` for selected pair IDs.
5. Run enrichment and email validation after scrape jobs complete.
6. Compare validated contactability, weak-site rate, and saturation before approval.

**Verification:**
- `bun run typecheck` passed.
- `bun run test` passed: `7` test files, `116` tests.

### Implemented universe-first niche/city ranking database

**Task:** owner asked to start the broad niche/city/pair ranking system.

**What changed:**
- Added first-class market universe schema in `app-lite/src/db/schema.ts`: `niches`, `cities`, and enhanced `niche_city_pairs` fields for canonical IDs, `pair_key`, template/hook status, template bonus, risk penalty, and saturation result.
- Updated `app-lite/src/db/migrate.ts` to create/migrate the new tables and pair columns.
- Updated `app-lite/src/db/index.ts` collection mapping and field mapping for the new market tables/fields.
- Added `app-lite/src/data/market-universe.ts` with 170 normalized niche seeds and 146 Tier 1/Tier 2 city seeds derived from the existing libraries plus an expanded service-niche universe.
- Added `app-lite/src/scraper/market-ranking.ts` for deterministic cheap ranking before validation.
- Added `app-lite/scripts/seed-market-universe.ts` to seed/upsert niches and cities.
- Added `app-lite/scripts/generate-niche-city-pairs.ts` to generate/rank all active niche x active Tier 1/Tier 2 city pairs and export the scorecard.
- Added package scripts:
  - `bun run market:seed`
  - `bun run market:rank`
- Added tests in `app-lite/tests/unit/scraper/market-ranking.test.ts`.

**Run results:**
- `bun scripts/seed-market-universe.ts` seeded `170` niches and `146` cities.
- `bun scripts/generate-niche-city-pairs.ts --export` generated/ranked `24,820` new pairs.
- `data/niche-city-scorecard.csv` is now populated from the DB with `25,112` rows including legacy scored/validated pairs plus new ranked pairs.
- Top new template-backed ranked pairs are currently HVAC in several Tier 2 cities at score `72`; these are cheap-ranked only and not outreach-approved.

**Verification:**
- `bun run typecheck` passed.
- `bun run test` passed: `7` test files, `116` tests.

**Important note:** repo already had unrelated uncommitted changes before this work; they were left intact.

### Clarified start point for universe-first niche hunting

**Task:** owner asked how to start after deciding to build a large niche/city/pair ranking database.

**Outcome:** recommended starting with Plan 07: implement the database foundation first (`niches`, `cities`, enhanced `niche_city_pairs`), then seed niches/cities, generate all pairs, run cheap ranking, export the scorecard, and only then validate the top pairs with scraping/enrichment. Emphasized not starting with scraping because the market universe needs to exist first.

**Files changed:** only `handoff.md`.

**Verification:** no source or operational docs changed, so no tests were run.

### Updated niche hunting direction to universe-first ranking database

**Task:** owner proposed building a large niche list, listing Tier 1 and Tier 2 cities, pairing all niches with all cities, ranking the full set, creating a DB for it, then selecting what to pursue.

**Outcome:** agreed with the direction and updated documentation so niche hunting is no longer framed as ad hoc/manual selection or random discovery only. The new documented flow is: build a broad niche universe, build a Tier 1/Tier 2 city universe, generate all eligible niche+city pairs, rank every pair with cheap signals, validate only the top slice, and approve outreach only after validation.

**Docs updated:**
- `docs/22-Niche-Hunting-SOP.md` — rewritten around universe-first niche/city/pair database, ranking pass, validation pass, DB model, statuses, and cadence.
- `docs/03-ICP-Niches-Scoring.md` — added universe-first selection and city tier guidance.
- `docs/19-Application-Architecture.md` — documented planned `niches`, `cities`, and enhanced `niche_city_pairs` model plus future split jobs.
- `docs/23-Full-Workflow.md` — updated Step 0 workflow to build/rank/validate the full market database before lead generation.
- `docs/README.md` — updated document map/read order description for doc 22.
- `plans/README.md` — moved the new market-selection infrastructure plan to the top of assignment order.
- `plans/07-niche-city-universe-ranking-db/README.md` — added implementation plan for creating the DB tables, seed/generate/rank/export flow, and verification criteria.

**Verification:** docs-only change, so no typecheck or test run. Repo already had unrelated uncommitted changes; they were not reverted.

### Clarified niche hunting status

**Task:** owner asked what happened to niche hunting and building niche/city pairs.

**Outcome:** checked `docs/22-Niche-Hunting-SOP.md`, `audit/target-pair-cleanup.md`, `app-lite/src/jobs/handlers/niche-discovery.ts`, `app-lite/src/scraper/niche-scorer.ts`, `data/niche-city-scorecard.csv`, and the local SQLite DB. Confirmed that the automated discovery system exists and has populated the DB with 280 scored pairs, 9 validated pairs, and 3 human-approved pairs. However, `data/niche-city-scorecard.csv` is still header-only, the human-approved pairs are below the >=70 threshold, and the strongest scored/validated pairs are not currently template-backed first-sprint targets. HVAC/Austin remains the only template-backed pair with real scraped leads, but enrichment/saturation checks made it not approved for outreach yet.

**Files changed:** only `handoff.md`.

**Verification:** no source or operational docs changed, so no tests were run.

### Summarized built/aligned assets

**Task:** owner asked what is already aligned with the simple agency process and built.

**Outcome:** summarized completed assets across business docs, app-lite backend, lead generation, outreach materials, policy/state safeguards, dashboard, checkout config, terms page, sender checklist, and current blockers.

**Files changed:** only `handoff.md`.

**Verification:** no source or operational docs changed, so no tests were run.

### Clarified web agency operating process

**Task:** owner asked for a brief, simple-language explanation of the whole process.

**Outcome:** provided a short plain-English summary of the web agency flow: choose target niche/city, collect and qualify leads, send hook outreach, build demo only after interest, collect payment, onboard, build/review/launch, then support and improve.

**Files changed:** only `handoff.md`.

**Verification:** no source or documentation behavior changed, so no tests were run.

### Assessed landing-page direction for sarbaa.com

**Question answered:** what direction to take for a landing page on `sarbaa.com`.

**Discovery:**
- `sarbaa.com` resolves to `172.105.61.171`.
- HTTP redirects to HTTPS, then `/` redirects to `/dashboard`.
- `/dashboard` redirects to `/login?redirect=%2Fdashboard`, but the login request currently returns `502 Bad Gateway`.
- The served app shell is a SvelteKit application branded **Gardensuite MIS**.
- Visible navigation/product surface includes Dashboard, All Reports, Attendance Data, Kamjari, Attendance Wise Summary, Salaried Staff reports, Plucking, Spraying, Rounds - Plucking, Rounds - Irrigation, Rounds - Spraying, Rounds - All Jobs, Config, and Sync Status.

**Recommendation:**
- Position the landing page as a focused operating/reporting system for garden or estate management, not ecommerce or generic SaaS.
- Make the public homepage a trust-building product page with a clear split between prospects (`Request a demo`) and existing users (`Login`).
- Lead with operational clarity: attendance, labour, plucking, spraying, irrigation rounds, salaried staff reports, and management reporting in one MIS.
- Avoid overclaiming until proof exists; use process and product screenshots/flows instead of revenue or productivity guarantees.

**Correction from human owner:** Sarbaa is the parent company. GardenSuite is one product under Sarbaa. The planned web agency/service business and custom application work should also sit under `sarbaa.com`.

**Updated brand direction:** Position Sarbaa as a practical software company/product studio that builds operating software, custom applications, internal tools, automation, and business websites. Use GardenSuite as flagship proof of product capability, not as the whole company identity.

**Recommended homepage architecture:** Sarbaa parent homepage with sections for Products (`GardenSuite`), Services (`Custom Applications`, `Business Websites`, `Automation/Internal Tools`, `Support & Maintenance`), process, proof/work, and contact. Primary CTA should be consultation/project inquiry; secondary CTA can route existing users to product login.

**Brand color direction:** Human owner is considering deep navy/blue instead of green accent. Recommendation: use deep navy as Sarbaa's parent-company primary color, with crisp white/off-white neutrals and a restrained electric/cyan or steel-blue accent. Keep GardenSuite's green as a product-level accent so the parent brand stays broad enough for custom apps, websites, and future products.

**Design critique of first Sarbaa mockup:** Human owner shared a screenshot and felt it did not match the requested direction. Assessment: it is clean but too generic/minimal, with weak parent-company brand character, too much empty whitespace, tiny navigation/content, soft generic cards, no strong product-studio authority, and GardenSuite not framed strongly enough as flagship proof. It reads like a default SaaS template rather than a credible parent software company.

**Best external DESIGN.md starting point found:** `VoltAgent/awesome-design-md/design-md/ibm/DESIGN.md` is the closest base for Sarbaa. Reason: enterprise trust, sharp geometry, confident blue accent, serious B2B software feel, no soft agency fluff. Use it as the base, then modify with Sarbaa deep navy (`#071426`/`#0B1B33`), parent-company services/product architecture, and GardenSuite as a product proof section. HashiCorp is useful as secondary inspiration for multi-product/company architecture, but is too dark/infrastructure-heavy as the main base. Linear/Vercel/Webflow are useful references but less suitable as the primary file.

### Created Sarbaa DESIGN.md

**File:** `DESIGN.md`

**Source:** `/Users/g2m7/Downloads/ibm-DESIGN.md`, adapted from the IBM/Carbon enterprise-marketing design direction.

**What changed from IBM base:**
- Replaced IBM Blue primary with Sarbaa deep navy (`#071426`, `#0B1B33`) and action blue (`#2563EB`).
- Defined GardenSuite green as product-scoped only, not parent-brand color.
- Added Sarbaa parent-company positioning: practical software company/product studio for custom applications, internal tools, automation, managed websites, and productized software.
- Added homepage structure for Sarbaa first, then GardenSuite as flagship product proof.
- Added rules to avoid the generic soft SaaS/card-heavy mockup direction.
- Added implementation notes, accessibility rules, and quality bar for the next landing-page build.

### Added landing app docs

**Location:** `sarbaa_landing/docs/`

**Files:**
- `sarbaa_landing/docs/DESIGN.md` — copied and adapted from root `DESIGN.md`; marked as a living working draft so style can evolve.
- `sarbaa_landing/docs/LANDING-BRIEF.md` — defines Sarbaa positioning, audience, required sections, proof constraints, and hero copy.
- `sarbaa_landing/docs/STYLE-ITERATION.md` — captures failed Stitch attempts, current style hypotheses, and open visual questions.
- `sarbaa_landing/docs/README.md` — explains that these docs are flexible working notes, not rigid brand law.

**Intent:** iterate style inside the Svelte app until it feels right to the owner. Update these docs whenever style direction changes.

### Checked typography skill install collision risk

**Question answered:** whether proposed typography skills collide:
- `ui-typography` from `bencium/bencium-claude-code-design-skill`
- `web-typography` from `wondelai/skills`
- `typography-scale` from `owl-listener/designer-skills`
- `typography-expert` from `erichowens/some_claude_skills`

**Finding:** no exact installed skill-name collisions with current local skills. Current installed skills do not include those four names.

**Risk:** high conceptual/trigger overlap if all four are installed. `ui-typography` is especially broad and wants to apply to any UI/HTML/CSS/React output. It also pushes typographic Unicode punctuation, which can conflict with this environment's default ASCII editing rule unless explicitly wanted. `web-typography` and `typography-expert` overlap strongly on font pairing, web fonts, type scale, and font loading. `typography-scale` is narrow and least risky.

**Recommendation:** install at most two for this Sarbaa work: `typography-scale` for scale discipline and either `web-typography` or `typography-expert` for broader type/font guidance. Avoid `ui-typography` unless explicitly accepting broad enforcement and non-ASCII punctuation behavior.

**Docs updated:** added `sarbaa_landing/docs/TYPOGRAPHY-SKILLS.md`, linked it from `sarbaa_landing/docs/README.md`, and referenced it from `sarbaa_landing/docs/DESIGN.md`.

### Checked animation skill install recommendations

**Question answered:** which optional animation skills are worth adding for the Sarbaa landing page:
- `css-animations` from `heygen-com/hyperframes`
- `animation-designer` from `daffy0208/ai-dev-standards`
- `gsap-framer-scroll-animation` from `github/awesome-copilot`
- `tailwindcss-animations` from `josiahsiegel/claude-plugin-marketplace`
- `awwwards-animations` from `devmartinese/awwwards-animations-skill`
- `motion-designer` from `dylantarre/animation-principles`

**Recommendation:** do not install all of them. For Sarbaa, install `css-animations` and `motion-designer` if adding animation skills now. Add `tailwindcss-animations` only if the landing implementation becomes Tailwind-animation-token driven. Skip `awwwards-animations` and `gsap-framer-scroll-animation` for the first pass because they encourage showpiece motion and heavier scroll effects before the brand foundation is approved. Skip `animation-designer` for now because it overlaps with `motion-designer` and existing UI/UX skills.

**Docs updated:** added `sarbaa_landing/docs/ANIMATION-SKILLS.md`, linked it from `sarbaa_landing/docs/README.md`, and referenced it from `sarbaa_landing/docs/DESIGN.md`.

### Checked additional skill recommendations

**Question answered:** whether any other skills are worth adding beyond typography and animation for the Sarbaa landing workflow.

**Searches run:** `npx skills find accessibility`, `npx skills find svelte`, `npx skills find brand`, `npx skills find landing copy`, and `npx skills find web performance`.

**Recommendation:** only add skills that fill implementation/QA gaps. Best additions are `sveltejs/ai-tools@svelte-code-writer` for Svelte-specific implementation, and `addyosmani/web-quality-skills@accessibility` or `addyosmani/web-quality-skills@performance` for quality checks. `anthropics/skills@brand-guidelines` is optional if a formal brand guide is needed later. Do not add more landing-page copy skills because `landing-page-copywriter` is already installed locally. Avoid adding more broad design/taste skills until the first coded visual direction exists.

**Docs updated:** added `sarbaa_landing/docs/IMPLEMENTATION-QUALITY-SKILLS.md` with install commands for `svelte-code-writer`, `accessibility`, and `performance`; linked it from `sarbaa_landing/docs/README.md`; and referenced it from `sarbaa_landing/docs/DESIGN.md`.

### Defined Sarbaa landing link destinations

**Question answered:** where the core landing-page CTAs should point.

**Recommendation:** `Start a project` should use an internal `/contact` route, with `mailto:hello@sarbaa.com?subject=Project%20inquiry` only as a temporary fallback. `Explore products` should scroll to `#products` on the homepage. `View GardenSuite` should point to `/products/gardensuite`, with `#gardensuite` as a temporary fallback until that route exists. `Login` should send existing users to `/login?redirect=/dashboard` in the current same-domain setup, or `app.sarbaa.com/login` if the product app moves to a subdomain.

**Docs updated:** added link-destination guidance to `sarbaa_landing/docs/LANDING-BRIEF.md` and `sarbaa_landing/docs/DESIGN.md`.

### Prepared Google Stitch prompt for Sarbaa landing page

**Use case:** generate a new Sarbaa homepage concept in Google Stitch using root `DESIGN.md` as the attached design source.

**Prompt intent:** force Stitch to build a parent-company software/product-studio homepage, not a generic SaaS page and not a GardenSuite-only product page. Prompt emphasizes deep navy parent brand, IBM/Carbon-inspired sharp structure, product/service architecture, GardenSuite as flagship proof, and real systems visuals instead of empty placeholders.

**Result from first Stitch attempt:** unsatisfactory. It interpreted the direction as a mostly dark enterprise wireframe: tiny type, weak hierarchy, generic blueprint image, incomplete sections, low brand warmth, no strong parent-company presence, and GardenSuite still felt like a basic dark product block. Next prompt should explicitly request a mostly light enterprise page with navy used for hero/footer/CTA bands, much larger display typography, stronger editorial hierarchy, complete homepage sections, and specific interface visuals.

**Result from second Stitch attempt:** still unsatisfactory. It improved light/dark balance but remained generic and incomplete: over-dark hero, weak/stock monitor visual, missing GardenSuite/service/process proof depth, thin brand personality, and still not enough parent-company authority. Recommendation: stop using Stitch for this page. Use a code-first prototype with direct visual QA, or use a designer-grade canvas such as Framer/Figma/Relume for structure/style, then implement manually.

**Alternative tooling recommendation:** Best next path is Codex/manual implementation from `DESIGN.md`, with Playwright screenshots for desktop/mobile review. If an external tool is desired: v0 is better for code-generation iteration, Framer is better for visual/no-code page design and publishing, Relume is better for sitemap/wireframe/style guide generation. Avoid relying on single-shot generators for final brand direction.

**Latest owner reaction:** owner strongly rejected the generated design as unacceptable. Treat generator output as discarded. Next agent should not try to polish that design; build a hand-directed Svelte concept from the docs and validate with screenshots.

**Docs updated:** added the latest rejection and next-pass priority list to `sarbaa_landing/docs/STYLE-ITERATION.md`.

### Created Sarbaa inspiration swipe file

**Question answered:** owner wants to copy useful section/layout/animation mechanics from sharper current sites, without cloning conglomerate-style safe corporate patterns.

**Recommendation:** use a section-level swipe file rather than copying whole sites. Primary references: Wonder Makers for product-studio posture and `what we build` architecture; Throxy for operational storytelling and custom-tech artifacts; Rezo Zero for grid discipline and selected-project confidence; Type/Code for metadata-heavy proof/work index; A Unified Whole for plainspoken brand statement and simple final contact rhythm; Godly as a discovery source for current section-level SaaS/product patterns.

**Docs updated:** added `sarbaa_landing/docs/INSPO-SECTIONS.md`, linked it from `sarbaa_landing/docs/README.md`, and referenced it from `sarbaa_landing/docs/STYLE-ITERATION.md`.

### Created Sarbaa landing execution prompt

**Question answered:** owner requested a comprehensive, detailed prompt to execute the section-swipe design direction.

**Recommendation:** use `sarbaa_landing/docs/EXECUTION-PROMPT.md` as the handoff prompt for the next implementation agent. It instructs the agent to read the repo docs, discard the rejected generated design, build a hand-directed Svelte page, use section mechanics from the inspiration swipe file, preserve Sarbaa/GardenSuite hierarchy, implement route/link rules, verify desktop/mobile screenshots, and run `npm run check` plus `npm run build`.

**Docs updated:** added `sarbaa_landing/docs/EXECUTION-PROMPT.md` and linked it from `sarbaa_landing/docs/README.md`.

### Reviewed and polished Svelte landing pass

**Task:** owner reported the dev server was running on port 5173 and asked to inspect the implemented landing page with Playwright, then fix if needed.

**Playwright review:** inspected `http://127.0.0.1:5173/` at desktop `1440x1000` and mobile `390x844`. Before screenshots saved to `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-before.png` and `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-before.png`.

**Assessment:** the implementation was structurally much better than the generated designs and matched most route/content requirements, but still leaned too safe/IBM-like. The hero artifact, domain detail area, GardenSuite proof, and service section needed more owned Sarbaa energy.

**Code changes:** updated `sarbaa_landing/src/lib/components/Hero.svelte`, `Domains.svelte`, `GardenSuite.svelte`, and `Services.svelte`. The hero now has a technical grid, parent-company signal, three operating promises, and a layered operating-console visual. Domains now show selected outputs and system shape. GardenSuite now has a richer dark product panel with chart/event rows. Services now reads as an indexed engagement table instead of generic columns.

**Verification:** `npm run check` passed with 0 errors/warnings. `npm run build` passed. Playwright after screenshots saved to `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-after.png` and `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-after.png`. Browser console check showed 0 warnings and 0 errors.

**Docs updated:** added the review/fix notes and screenshot paths to `sarbaa_landing/docs/STYLE-ITERATION.md`.

### Rebuilt hero as editorial reset

**Task:** owner rejected the polished Svelte pass as still unacceptable.

**Assessment:** the prior page was technically correct but still emotionally dead: too IBM-like, too enterprise-template, and too dependent on fake operational panels.

**Code changes:** replaced `sarbaa_landing/src/lib/components/Hero.svelte` with a new light editorial/product-studio hero: oversized headline, parent-company label, split copy/CTA block, dark operational artifact, proof strip, and large ghost Sarbaa mark. Updated `sarbaa_landing/src/routes/layout.css` to use Space Grotesk as the primary UI/display font while retaining IBM Plex Mono for metadata.

**Verification:** `npm run check` passed with 0 errors/warnings. `npm run build` passed. Playwright screenshots saved to `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-reset.png` and `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-reset.png`. Browser console check showed 0 warnings and 0 errors.

**Docs updated:** added the owner rejection, editorial reset notes, verification results, and screenshot paths to `sarbaa_landing/docs/STYLE-ITERATION.md`.

### Completed email enrichment + validation for HVAC/Austin leads

**Pipeline run:** `app-lite/scripts/enrich-leads.ts` — imports CSV leads to SQLite DB, runs `email_enrich` (website crawling) then `email_validate` (syntax + MX + role/disposable checks) on all unenriched leads.

**Results:**
- 20 leads imported from `outreach/lead-shortlist-2026-05-07.csv`
- 16 enrichment candidates (leads with website, no email, not yet enriched)
- 0 new emails found via website crawling (all 16 either failed to fetch homepage or had contact-form-only pages)
- 4 pre-existing emails validated: 2 valid, 2 risky (role addresses — `info@`, `marketing@`)
- **Total contactable: 4** (unchanged from before enrichment)

**Why zero new emails:** Austin HVAC businesses overwhelmingly use contact forms, booking platforms (ServiceTitan, Housecall Pro), or corporate phone trees. Email addresses are deliberately not published.

**Database:** `app-lite/data/agency.db` now exists with all 20 leads, enrichment timestamps, and validation status populated.

### Regenerated outreach materials

- `outreach/lead-shortlist-2026-05-09.csv` — 20 leads, 16 missing email
- `outreach/outreach-packet-2026-05-09.md` — 4 PASS, 16 REVIEW

### Completed saturation + weak-site screen

**Full analysis:** `audit/hvac-austin-saturation-screen.md` — 20 leads individually analyzed for agency saturation and weak-site pain.

**Summary:**
| Category | Count | Details |
|----------|-------|---------|
| SKIP (agency-managed/franchise) | 8 | McCullough (Ferocious Media), Precision (Scorpion), Alpine (Optic Marketing), ABC Home (Monkee-Boy), Goettl, Service Experts, Stan's, Radiant |
| PROCEED (underserved, weak site) | 5 | ABC Austin Service Express, Altabra, Blue Sky, Strategic Air, Apex |
| BORDERLINE | 7 | Efficient AC, Smart Air, Elite Air, The Coolest, A-Plus, ABA, Champion |

**Contactable PROCEED targets: only 2 of 5** (ABC Austin Service Express, Altabra Air Conditioning)

**Audit verdict:** `audit/hvac-austin-outreach-readiness.md` — **DO NOT APPROVE OUTREACH YET**. Three blocking concerns:
1. Contactability too low (2 outreach-ready targets, need 8-12 minimum)
2. Highest-pain PROCEED targets unreachable (3 of 5 have no email)
3. HVAC agency saturation is 40% (8 of 20 SKIP) — heavily targeted niche

**Conditions to clear:** expand scraping to Austin-metro cities OR switch to a less saturated niche.

### Refactored checkout config from Dodo-specific to provider-neutral

**Changes:**
- `app-lite/src/db/schema.ts` — added `checkoutLinks` field mapped to new `checkout_links` column alongside legacy `dodoCheckoutLinks`
- `app-lite/src/db/migrate.ts` — auto-creates `checkout_links` column, auto-migrates data from old `dodo_checkout_links`
- `app-lite/src/state-machine/orchestrator.ts` — reads `checkout_links` with fallback to `dodo_checkout_links`
- `app-lite/src/types/index.ts` — added `checkout_links` to SystemConfig type
- `app-lite/scripts/set-checkout-links.ts` — now reads/writes `checkoutLinks` field (new column)
- Docs updated: `docs/19-Application-Architecture.md`, `docs/20-Application-Build-Test-Guide.md`, `audit/target-pair-cleanup.md`, `audit/launch-readiness.md`, `plans/04-checkout-config-helper/README.md`

**Verification:** typecheck clean, 112/112 tests pass.

### New script created

- `app-lite/scripts/enrich-leads.ts` — standalone pipeline script that imports leads from CSV, runs email enrichment (website crawling), runs email validation (syntax + MX + role/disposable), and prints a summary. Usage: `bun scripts/enrich-leads.ts [--csv path] [--dry-run] [--skip-enrich] [--skip-validate]`

## Previous Session

### Status check

**Question answered:** current repo/project status.

**Checks run:**
- `git status --short --branch` -> clean working tree on `main`, tracking `origin/main`.
- `git log --oneline -5` -> latest commit is `c45c5a1 docs: pivot payments to service-friendly PSP flow`.
- Confirmed plan docs exist under per-plan directories in `plans/`.

**Current assessment:** no work is running and no local files are modified besides this handoff update. The next practical work remains enrichment/validation of the HVAC/Austin lead list, then outreach packet regeneration and saturation screening before first send.

### Blocker ownership assessment

**Question answered:** which blockers Codex can complete versus which need the human owner or a delegated agent.

**Codex-can-do items:** run or wire email enrichment/validation for existing leads, regenerate shortlist/outreach packet, perform a saturation/weak-site screen, make checkout config provider-neutral, add/update plan docs for another agent, and run local verification.

**Human-owner items:** sender DNS/account setup, PSP/payment account approval and real payment link creation, legal approval of ToS, real VPS/Nginx access if credentials are not already available, and final target/send approval.

**Delegation note:** another agent should start from `handoff.md`, then take one bounded blocker at a time: lead enrichment + packet regen first, saturation screen second, provider-neutral checkout config third.

### Payment provider recommendation

**Question answered:** Dodo vs Polar vs other providers for validation-stage billing.

**Recommendation:** keep Dodo as primary for the first launch if the account is approved and checkout links can be created quickly. Use Polar as the backup MoR if Dodo onboarding, service eligibility, or payout setup blocks launch. Do not move to Stripe yet unless a legal entity/tax setup is ready; Stripe is better later when the business wants more control and lower direct PSP fees. Paddle is a mature MoR fallback but likely slower/heavier for this validation stage.

**Important caveat:** because the offer is a managed website retainer, confirm the chosen MoR accepts this service model before sending checkout links. If they treat it as custom agency services rather than a digital subscription product, use the backup provider or Stripe/invoicing route.

**Update after Dodo service-business constraint:** user reports Dodo does not support this managed service business. Treat Dodo as disqualified for the current offer unless the offer is materially repackaged as an accepted digital product. For fastest validation from India, Razorpay International Payment Links/Invoices or Subscriptions become the practical primary path if international payments are approved. Polar remains a possible backup only if they explicitly accept this as a digital service fulfilled by the site/API, not generic agency work.

**Update after Polar/Paddle constraint:** user reports Polar and Paddle also do not support this service-business model. Treat the MoR path as closed for the current offer. Use a service-friendly PSP/invoice flow instead: Razorpay International first, Stripe/PayPal/Wise fallback depending on account/entity readiness. Docs updated in `docs/10-Payments-Billing-SOP.md`, `docs/README.md`, `audit/launch-readiness.md`, and `plans/04-checkout-config-helper/README.md`.

**Stripe India constraint:** Stripe accounts in India are invite-only. If Stripe India invite is unavailable, the practical Stripe path is forming a US entity (for example through Stripe Atlas), getting EIN/banking, and handling US + India compliance. This is not recommended as a prerequisite for today's validation sprint; use Razorpay International/payment links or invoice fallback first.

### Recommended next launch step

**Priority for today:** run email enrichment and target validation before sender/payment work.

Recommended sequence:
1. ~~Enrich and validate the 22 HVAC/Austin leads.~~ DONE — 0 new emails found, 4 total contactable
2. ~~Re-export shortlist and regenerate outreach packet.~~ DONE
3. ~~Run a quick saturation + weak-site screen on the reachable leads.~~ DONE — audit says DO NOT APPROVE
4. Decide whether HVAC/Austin is approved, HVAC should expand to nearby Austin-metro cities, or the first sprint should switch to another template-backed niche.
5. Only after target confirmation: finalize sender setup, service-friendly payment links, ToS review, and first preview deploy.

### Clarified first outreach target strategy

**Decision nuance:**
- One niche is the right constraint for the first outreach test because it keeps the offer, template, objections, proof, and demo angle consistent.
- One city is useful as a starting point, but it should not block the launch if the city cannot produce enough reachable leads.
- Recommended practical rule: start with one niche + one primary city; if enriched contacts are below the first-batch minimum, expand to nearby/same-metro cities while keeping the niche unchanged.
- For the current recommendation, HVAC/Austin is a reasonable seed target, but low email availability means same-niche expansion may be needed after enrichment.

**HVAC saturation concern:**
- HVAC is a heavily targeted niche by specialized web/marketing agencies, so generic "website for HVAC" outreach is likely to face high skepticism and low novelty.
- Do not treat HVAC/Austin as automatically confirmed just because leads already exist.
- Before sending, add a competition/saturation check to the target decision: only proceed with HVAC if the list is segmented to visibly underserved contractors with weak sites, no modern booking flow, poor mobile experience, or outdated service pages.
- If HVAC looks too saturated after enrichment, keep the same launch process but switch to a less agency-saturated template-backed niche with enough contactable leads.

### Executed all 6 launch preparation plans

**Plan 01 — Target Pair Cleanup Report** (`audit/target-pair-cleanup.md`):
- Analyzed all 150+ niche_city_pairs and 22 leads against the 5 template-backed niches.
- **Recommendation: HVAC / Austin, TX** — only template-backed pair with real leads (22 leads, all `new`, 4 with email).

**Plan 02 — Lead Shortlist Export** (`app-lite/scripts/export-lead-shortlist.ts`):
- Bun script: `--niche`, `--city`, `--limit`, `--out` CLI flags.
- Deduplicates by normalized business name and website.
- Prefers leads with email/website/phone.

**Plan 03 — Outreach Packet Generator** (`app-lite/scripts/generate-outreach-packet.ts`):
- Generates per-lead hook email drafts from CSV input.
- Niche-specific templates for all 5 template niches + generic fallback.
- Compliance checks: no links, no pricing, under 80 words, CAN-SPAM footer included.

**Plan 04 — Checkout Config Helper** (`app-lite/scripts/set-checkout-links.ts`):
- Validates HTTPS, rejects placeholder URLs, supports `--dry-run`.
- Updates `system_config.checkout_links` with starter/growth/pro keys (refactored from `dodo_checkout_links`).
- Shows before/after key presence without exposing full URLs.

**Plan 05 — Terms Page Hosting** (`templates/src/app/terms/page.tsx`):
- Static `/terms` page rendering all 16 sections from `docs/24-Terms-of-Service.md`.

**Plan 06 — Sender Readiness Checklist** (`docs/25-Sender-Setup-Checklist.md`):
- DNS authentication setup steps: SPF, DKIM, DMARC.
- Daily volume warmup schedule (5 → 50 emails/day over 21 days).

## What's In Progress
- Nothing running. All tasks complete for this session.

## What's Blocked
- **Validation completed for top-ranked pairs, but no pair approved for outreach.** All 15 pairs from 5 strong niches are now `validated`. HVAC, asphalt paving, and foundation repair are email-sparse dead ends. Pool services and auto detailing have actionable emails. Best single pair: auto detailing / Port St. Lucie FL (8 valid emails).
- **HVAC confirmed as email-dead across all tested cities.** 0 valid emails from 63 leads. Contact-form/bookings-platform domination is consistent.
- **Sender setup** — dedicated outreach domain and sending service are not configured/verified. Sender checklist exists at `docs/25-Sender-Setup-Checklist.md`.
- **Payment setup** — MoR providers are not usable for this service offer. Razorpay International or another service-friendly PSP/invoice flow must be configured. Config now uses provider-neutral `checkout_links` field.
- **ToS review** — `/terms` page exists in template and builds, but still needs human legal review before linking to checkout.
- **VPS preview hosting** — `/var/www/previews/` + Nginx preview path/subdomain still needs first real deploy verification.
- **AI content generation** requires `GEMINI_API_KEY` for automated demo content.

## Where Next Agent Should Pick Up
1. **Best next niche: auto detailing** — the top-performing niche with 17 valid emails across 3 cities. Port St. Lucie FL is the single best pair (8 valid, 20 leads). Killeen TX is a strong second (5 valid + 3 risky). Macon GA has the highest weak-site rate (30%) — good prospecting ground but fewer emails.
2. **Pool services is the runner-up** — 14 valid emails across 3 cities. Macon GA is the best (7 valid, 25% weak-site rate). Need additional city diversity since the 3 tested cities are uniform.
3. **Email validation pipeline improvement needed:** many emails found via website crawling show as `pending` because the `email_validate` handler picks up leads in batches of 50 but 700+ leads have `pending` status from old runs. A second validation pass resolved some but not all. Run `bun scripts/validate-top-pairs.ts` or re-run `email_validate` until all pending resolved.
4. **Ranking model needs improvement:** all pairs within a niche share the same score because cheap ranking uses generic niche estimates, not city-specific scraped data. After validation, actual scraped data shows wide variance (e.g., asphalt paving / Killeen TX only had 7 businesses vs 20 estimated). Update the pair scores with real `maps_count`, `validation_contactable_pct`, and `validation_weak_pct` data.
5. **Next niches to test:** skip HVAC, asphalt paving, foundation repair. Test the remaining strong niches from `data/strong-niches.md`: plumbing, roofing, electrical, pest control, tree service. Use more diverse city selection — the cheap ranking over-indexes on Port St. Lucie/Macon/Killeen.
6. **For `sarbaa.com`:** start from `sarbaa_landing/docs/`, especially `DESIGN.md`, `LANDING-BRIEF.md`, and `STYLE-ITERATION.md`. Also fix the current login `502` before sending traffic.
7. Human owner must still: confirm the first seed target, set up sender domain/service, configure PSP payment links, review ToS, do first VPS deploy.

## Architecture Notes
- framer-motion blocks require `"use client"` — handled automatically
- Magic UI imports from `motion/react` (alias for framer-motion) — both work
- framer-motion `ease` arrays must be typed as `[number, number, number, number]` tuples
- Kokonut UI registry requires `"@kokonutui": "https://kokonutui.com/r/{name}.json"` in components.json
- Content swap uses static imports (not dynamic) for Next.js static export compatibility
- All niche content follows the `DemoContent` type from `src/lib/types.ts`
- Niche configs in `src/lib/niche-configs.ts` map NicheSlug → PageConfig
- `db.find()` returns `{ totalDocs, docs }` — always null-check `docs[0]`
- `db.findGlobal()` returns camelCase but `updateGlobal` input uses snake_case — read both with `??` fallback
- **Checkout config:** `system_config.checkout_links` is the new provider-neutral field. Legacy `dodo_checkout_links` is auto-migrated on DB init but no longer written by the helper script.
