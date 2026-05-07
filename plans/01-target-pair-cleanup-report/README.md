# Plan 01: Target Pair Cleanup Report

## Objective

Determine the first launch target: one template-backed niche/city pair with enough reachable leads, visible website pain, and acceptable competition saturation for the first 20 hook emails.

The current DB-approved pairs are not launch-clean because they are below the documented score threshold and do not match the template-backed niches. This plan produces a factual cleanup report and a recommended first pair.

## Read First

- `handoff.md`
- `docs/03-ICP-Niches-Scoring.md`
- `docs/22-Niche-Hunting-SOP.md`
- `docs/12-KPIs-Dashboard.md`
- `docs/15-Templates.md`
- `data/niche-city-scorecard.csv`
- `app-lite/src/db/schema.ts`
- `app-lite/src/types/index.ts`

## Write Scope

Allowed:

- `audit/target-pair-cleanup.md`
- Optional helper script: `app-lite/scripts/report-target-pairs.ts`

Do not edit:

- `app/`
- `app-lite/src/policy/`
- `app-lite/src/state-machine/`
- Existing SOPs unless a direct contradiction is found

## Implementation Steps

1. Identify the template-backed niches:
   - `hvac`
   - `pool-services`
   - `auto-detailing`
   - `chiropractor`
   - `dog-grooming`
2. Read `data/niche-city-scorecard.csv` and find candidate city/niche pairs with score `>= 70`.
3. Query `app-lite/data/agency.db` for existing leads and current `system_config`.
4. Compare current approved or active targets against the documented scoring rules.
5. Count reachable leads per candidate pair.
6. Run a saturation screen for any recommended niche:
   - exact city+niche competition queries
   - vertical-wide agency queries
   - whether generic outreach would sound commoditized
7. Spot-check visible website pain for the candidate leads.
8. Recommend exactly one first target path:
   - one niche + one primary city, or
   - same niche + nearby cities if lead volume is too low
9. If saturation and visible-pain checks fail, recommend switching to another template-backed niche instead of forcing the existing lead list.
10. Write `audit/target-pair-cleanup.md` with:
   - Current DB phase and active targets
   - Scoring discrepancies
   - Template coverage
   - Lead counts
   - Saturation screen result
   - Visible-pain screen result
   - Recommended first pair
   - Any human exception needed

## Acceptance Criteria

- The report names exactly one recommended first outreach target.
- The recommendation is template-backed.
- The recommendation either meets the `>= 70` score rule or clearly documents the human exception required.
- The report says whether there are at least 20 reachable leads.
- The report says whether the niche is agency-saturated and whether the selected leads are visibly underserved.
- No state machine, policy, or production data mutations are made.

## Verification

Run from repo root:

```powershell
git diff -- audit/target-pair-cleanup.md
```

If a helper script is added:

```powershell
cd app-lite
bun run typecheck
bun run test
```

## Notes For Agent

This is the first blocker to resolve. Do not optimize for broad multi-niche testing. The launch strategy is one niche, one primary city, and same-niche nearby-city expansion only if contactable lead volume is too low.
