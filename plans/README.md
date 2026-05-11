# Agent Plans

This folder contains agent-ready implementation plans for launch work and market-selection infrastructure.

Each plan is intentionally scoped so a different AI agent can take it without touching the same files as another agent. Agents should keep changes small, preserve the documented sales motion, and avoid the legacy `app/` stack.

## Required Reading For Every Agent

1. `handoff.md`
2. `AGENTS.md`
3. `docs/README.md`
4. The specific plan directory assigned, starting with its `README.md`
5. Any files listed under "Read first" inside that plan

## Guardrails

- Work only in `app-lite/`, `templates/`, `docs/`, `audit/`, `outreach/`, or `plans/` as explicitly allowed by the assigned plan.
- Do not edit `app/`; it is legacy.
- Do not send outreach emails from code.
- Do not add demo links or pricing to hook emails.
- Do not weaken approval gates or policy checks.
- Keep the 2-step sales motion: hook email first, demo and pricing only after positive interest.
- Keep package names and pricing consistent: `Starter`, `Growth`, `Pro`.
- Keep Dodo as the validation-stage payment provider; Stripe is later-stage only.
- If source files under `app-lite/` are edited, run `bun run typecheck` and `bun run test` inside `app-lite/`.

## Recommended Assignment Order

1. `07-niche-city-universe-ranking-db/` - build the broad niche/city/pair ranking database before selecting a target.
2. `01-target-pair-cleanup-report/` - pick the first viable niche/city target from ranked/validated data.
3. `02-lead-shortlist-export/` - produce a clean outreach shortlist.
4. `03-outreach-packet-generator/` - generate review-ready hook drafts, not sends.
5. `04-checkout-config-helper/` - make checkout link setup less error-prone.
6. `05-terms-page-hosting/` - publish the ToS page from the draft.
7. `06-sender-readiness-checklist/` - decide and document the sending service setup path.

## Plan Directory Rule

- Every plan must live in its own directory under `plans/`.
- The plan brief must be named `README.md` inside that directory.
- Supporting notes, screenshots, fixtures, or outputs for that plan may live beside the plan `README.md`.
- Do not add new flat plan files directly under `plans/`; the only top-level Markdown file should be this index.

## Done Definition

An assigned plan is done when:

- The plan's acceptance criteria are met.
- Verification commands listed in the plan have been run or a clear blocker is documented.
- `handoff.md` is updated with what changed, what is blocked, and where the next agent should pick up.
