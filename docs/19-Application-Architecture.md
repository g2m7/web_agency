# Application Architecture

## Purpose

This document is the concrete architecture spec for the active application layer in `app-lite/`.

`app/` is legacy reference only. New work belongs in `app-lite/` unless a future migration explicitly changes the active codebase.

## Active Stack

| Layer | Decision |
|---|---|
| Runtime | Bun |
| HTTP framework | Hono |
| Database | SQLite via `bun:sqlite` |
| ORM | Drizzle ORM |
| Job queue | Database-backed `jobs` table, polled by `src/jobs/workers.ts` |
| Email provider | Resend service abstraction in `src/services/email.ts` |
| Payments | Service-friendly PSP/payment-link or invoice flow during validation; first clients use prepaid 6- or 12-month commitments |
| Client sites | Static exports served from VPS paths by Nginx |
| Dashboard | Single-file UI at `app-lite/public/index.html` |

## Current Runtime Phase

The phase is stored in `system_config.current_phase`.

As of the latest local DB check on 2026-05-07:

- `current_phase = 2`
- `email_approval_required = true`
- `demo_approval_required = true`
- `launch_approval_required = true`
- `checkout_links = {}` (provider-neutral payment links/invoices for 6- and 12-month terms; legacy `dodo_checkout_links` migrated automatically)

Operationally, the repo has some Phase 3/4 assets already built, but the system should still be treated as **Phase 2: Agent foundation** until the launch blockers in `audit/launch-readiness.md` are cleared and a controlled Phase 3 outreach batch is intentionally started.

## System Boundary

`app-lite` is the operational system of record for workflow state, policy checks, jobs, deployments, billing events, and dashboard visibility.

A CRM may be added later as a sales engagement UI, but it must not become the source of truth for policy-critical state. If a CRM is used, sync only key lifecycle events such as lead qualified, contacted, demo sent, paid, onboarded, active, payment failed, and cancelled.

## Database

Schema source: `app-lite/src/db/schema.ts`.

Core tables:

- `leads`
- `niches` (planned)
- `cities` (planned)
- `niche_city_pairs`
- `clients`
- `interactions`
- `client_interactions`
- `deployments`
- `billing_events`
- `jobs`
- `policy_checks`
- `pipeline_events`
- `skill_versions`
- `system_config`
- `operators`
The current codebase has `niche_city_pairs`. The next niche-hunting iteration should split market selection into three first-class tables:

| Table | Role |
|---|---|
| `niches` | Broad niche universe with revenue, risk, template, and hook metadata |
| `cities` | Tier 1/Tier 2 city universe with growth, density, and competition metadata |
| `niche_city_pairs` | Generated combinations with ranking, validation, and sprint outcomes |

`niche_city_pairs` should keep denormalized `niche`, `city`, and `state` fields for reporting and backwards compatibility, but should also reference the canonical `niches` and `cities` rows once those tables exist.

Database access goes through `DbClient` in `app-lite/src/db/index.ts`.

Important implementation notes:

- IDs are UUID strings.
- `db.find()` returns `{ totalDocs, docs }`; always null-check `docs[0]`.
- `db.findGlobal()` can return camelCase fields, while `updateGlobal()` expects snake_case input. When reading config, read both forms, for example `config.activeNiche ?? config.active_niche`.
- SQLite is acceptable during validation because the stack is intentionally lightweight. If concurrency becomes a real production constraint, document a migration plan before changing databases.

## State Machine

Source: `app-lite/src/state-machine/states.ts`.

Lead path:

```text
new -> scored -> contacted -> replied_interested -> demo_sent -> paid
```

Alternative lead exits:

```text
contacted -> replied_objection
contacted -> archived
replied_objection -> demo_sent
replied_objection -> archived
demo_sent -> lost
```

Client path:

```text
pending_payment -> onboarding -> active
```

Risk and cancellation paths:

```text
active -> payment_failed -> grace_period -> suspended
payment_failed -> active
grace_period -> active
suspended -> active
active|suspended -> cancelled
```

Human gates:

- Phase 3: human approves hook emails before send.
- Phase 4: human reviews demos before sending.
- Launch: human final quality review is never removed.

## Policy Engine

Source: `app-lite/src/policy/`.

Policy checks protect the non-negotiables in the SOPs:

- No demo link in hook email.
- No pricing in hook email.
- Hook email under 80 words.
- No unauthorized discounts, free months, or price reductions.
- No revenue, SEO ranking, or lead-volume guarantees.
- Legal threats and angry escalation messages go to a human.
- Strict data isolation before demos and launches.
- No launch before successful first payment unless a written human exception exists.
- Human gates remain phase-aware.

Every policy decision should be persisted in `policy_checks`.

## Jobs

Source: `app-lite/src/jobs/`.

Job types are defined in `app-lite/src/types/index.ts`.

Current job types:

- `lead_gen`
- `email_enrich`
- `email_validate`
- `niche_score`
- `niche_validate`
- `niche_discover`
- `follow_up_1`
- `follow_up_2`
- `demo_build`
- `onboarding`
- `monthly_report`
- `churn_check`
- `support_auto_reply`
- `billing_retry`
- `site_qa`

The worker polls the `jobs` table every 30 seconds. `demo_build` is implemented and wired through `scheduler.ts`, `workers.ts`, and `handlers/index.ts`.

The next niche-hunting build should decompose `niche_discover` into clearer jobs:

- `niche_universe_refresh` - create/update the broad niche library
- `city_universe_refresh` - create/update Tier 1 and Tier 2 city rows
- `pair_generate` - create all active niche x active city pairs
- `pair_rank` - score all generated pairs using cheap signals
- `niche_validate` - scrape/enrich/audit selected top-ranked pairs

Until those job types exist, the current `niche_discover` job remains a prototype/legacy discovery path.

## Demo Build

Source: `app-lite/src/demo/`.

The demo builder:

1. Generates content from lead data.
2. Validates the generated content schema.
3. Runs a data isolation check.
4. Copies the `templates/` project into a build folder.
5. Writes `data/content.json`.
6. Runs `bun run build`.
7. Copies `out/` into the configured preview path.

Known blocker: AI generation requires `GEMINI_API_KEY` for the current content generator path. Manual demo builds can use the existing `templates/data/niches/` content packs while validation is still small.

## Routes

Source: `app-lite/src/routes/`.

REST API route groups:

- `/api/leads`
- `/api/clients`
- `/api/interactions`
- `/api/deployments`
- `/api/jobs`
- `/api/config`
- `/api/scraper`
- `/api/niches`

Webhook route groups:

- `/webhooks/dodo`
- `/webhooks/resend`
- `/webhooks/deploy`

Dashboard:

- `/` serves `app-lite/public/index.html`.

## Deployment Model

The active deployment model is:

- `app-lite` runs as a Bun service on the VPS behind Nginx.
- SQLite data lives under `app-lite/data/` unless configured otherwise.
- Preview sites are static exports under `/var/www/previews/<slug>/`.
- Client sites are static exports under `/var/www/clients/<slug>/`.
- Nginx serves previews by path or preview subdomain.
- Client production domains use their own Nginx server block and Certbot SSL.

Recommended preview strategy for manual validation:

```nginx
location /previews/ {
    alias /var/www/previews/;
    try_files $uri $uri/ $uri/index.html =404;
}
```

Path-based previews avoid per-lead DNS work and are the fastest route to a controlled first outreach sprint.

## Launch Readiness Gates

Before moving from Phase 2 to Phase 3:

- Dedicated sending domain selected.
- Resend or equivalent sender configured and verified.
- SPF, DKIM, and DMARC configured.
- CAN-SPAM footer ready with physical address and opt-out.
- One city+niche pair selected for the first controlled sprint.
- Human has reviewed the first lead list and hook emails.
- Approved PSP, payment links, invoices, or bank-transfer instructions configured for 6- and 12-month terms.
- ToS URL linked from checkout/payment page or invoice notes.
- Preview hosting works end to end.

Before moving from Phase 3 to Phase 4:

- First controlled batch has measurable outcomes.
- Reply rate is high enough to justify demo build investment.
- Spam complaint and bounce thresholds are acceptable.
- Demo review gate remains enabled.

Before first launch:

- Payment has succeeded.
- Intake and delivery scope are clear.
- Automated QA and data isolation checks pass.
- Human final launch approval is recorded.
