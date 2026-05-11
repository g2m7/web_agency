# Plan 07 - Niche/City Universe Ranking DB

## Goal

Replace the current one-table/prototype niche discovery flow with a durable market-selection database:

1. Build a broad niche universe.
2. Build Tier 1 and Tier 2 city universes.
3. Generate all active niche x active city pairs.
4. Rank every pair.
5. Validate only the best candidates.
6. Export a scorecard for human review.

This creates a real target-selection system before the agency commits to a first outreach sprint.

## Implementation Status

Foundation pass completed on 2026-05-11.

- `niches` and `cities` tables added.
- `niche_city_pairs` enhanced with canonical IDs, `pair_key`, template/hook metadata, template bonus, risk penalty, and saturation result fields.
- Seed script added: `bun run market:seed`.
- Pair generation/ranking/export script added: `bun run market:rank`.
- Local DB seeded with 170 niches and 146 Tier 1/Tier 2 cities.
- Generated/ranked 24,820 new pairs.
- `data/niche-city-scorecard.csv` populated from DB.
- Typecheck and full test suite pass.

Remaining work: validate a top slice of ranked pairs with scrape/enrichment/weak-site/saturation checks before any outreach approval.

## Read First

- `handoff.md`
- `docs/22-Niche-Hunting-SOP.md`
- `docs/03-ICP-Niches-Scoring.md`
- `docs/19-Application-Architecture.md`
- `docs/23-Full-Workflow.md`
- `app-lite/src/db/schema.ts`
- `app-lite/src/data/niche-library.ts`
- `app-lite/src/data/us-cities.ts`
- `app-lite/src/scraper/niche-scorer.ts`
- `app-lite/src/jobs/handlers/niche-discovery.ts`

## Scope

Work in:

- `app-lite/src/db/`
- `app-lite/src/data/`
- `app-lite/src/jobs/`
- `app-lite/src/scraper/`
- `app-lite/scripts/`
- `docs/`
- `data/`
- `tests/`

Do not edit legacy `app/`.

## Data Model

Add first-class tables:

- `niches`
- `cities`

Update `niche_city_pairs` so it can reference canonical niche/city rows while preserving denormalized `niche`, `city`, and `state` fields for backwards compatibility.

Minimum fields are defined in `docs/22-Niche-Hunting-SOP.md`.

## Implementation Steps

1. Add Drizzle schema for `niches` and `cities`.
2. Add migration/backfill support.
3. Seed a broad niche list from `app-lite/src/data/niche-library.ts`.
4. Seed Tier 1 and Tier 2 cities from `app-lite/src/data/us-cities.ts` or a new curated file.
5. Add a script to generate all eligible pair rows.
6. Add or refactor ranking logic so every generated pair can receive an initial cheap score.
7. Add a validation queue step for the top-ranked pairs.
8. Add a scorecard export script that writes `data/niche-city-scorecard.csv` from the DB.
9. Add tests for pair generation, ranking, and scorecard export.

## Acceptance Criteria

- The database has separate niche, city, and pair records.
- Running the seed/generate flow creates a broad pair universe without duplicate pairs.
- Pair generation can be rerun safely.
- The scorecard CSV is generated from the database and is no longer header-only.
- Existing lead generation still works with `niche_city_pairs`.
- Typecheck passes.
- Test suite passes.

## Verification

Run from `app-lite/`:

```bash
bun run typecheck
bun run test
```

Also run the new scripts with a small dry-run or limit option before generating the full pair universe.

## Guardrails

- Do not approve pairs for outreach from cheap ranking alone.
- Do not delete existing lead or pair records.
- Do not let non-template niches block discovery; mark their template status instead.
- Do not weaken email/demo/launch approval gates.
- Preserve the 2-step sales motion.
