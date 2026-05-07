# Plan 02: Lead Shortlist Export

## Objective

Create a small export tool that produces a review-ready CSV shortlist for the first outreach batch.

The output should help a human review 20 leads before any email is drafted or sent.

## Read First

- `handoff.md`
- `audit/target-pair-cleanup.md` if it exists
- `docs/06-Outreach-Sales-SOP.md`
- `docs/11-Compliance-Records-SOP.md`
- `docs/12-KPIs-Dashboard.md`
- `docs/15-Templates.md`
- `app-lite/src/db/schema.ts`
- `app-lite/src/db/index.ts`
- `app-lite/src/handlers/lead-gen.ts`
- `app-lite/src/scraper/google-maps.ts`

## Write Scope

Allowed:

- `app-lite/scripts/export-lead-shortlist.ts`
- `outreach/.gitkeep` if the folder does not exist
- Generated local output ignored by git: `outreach/lead-shortlist-YYYY-MM-DD.csv`

Do not edit:

- `app/`
- `app-lite/src/routes/`
- `app-lite/src/policy/`
- `app-lite/src/state-machine/`

## Implementation Steps

1. Add a Bun script that reads from `app-lite/data/agency.db`.
2. Accept CLI flags:
   - `--niche`
   - `--city`
   - `--limit`, default `20`
   - `--out`, default `../outreach/lead-shortlist-YYYY-MM-DD.csv`
3. Filter to leads matching niche and city.
4. Prefer leads with usable website, email, phone, and business name data.
5. Exclude obvious duplicates by website or normalized business name.
6. Write CSV columns:
   - `business_name`
   - `niche`
   - `city`
   - `website`
   - `email`
   - `phone`
   - `rating`
   - `review_count`
   - `source`
   - `notes`
7. Add clear console output:
   - number scanned
   - number exported
   - duplicate count
   - missing email count
   - output path
8. Do not send email or mark leads as contacted.

## Acceptance Criteria

- Running the script produces a CSV shortlist.
- The script does not mutate the database.
- The script does not send outreach.
- The default export limit is 20.
- The output is useful for human review before email drafting.

## Verification

Run from `app-lite/`:

```powershell
bun run typecheck
bun run test
bun scripts/export-lead-shortlist.ts --niche hvac --city Austin --limit 20
```

If the target pair is not HVAC/Austin, use the pair from `audit/target-pair-cleanup.md`.

## Notes For Agent

Use the existing database access patterns where possible. If direct SQLite querying is simpler for a standalone script, keep it isolated to `app-lite/scripts/` and do not change application behavior.

