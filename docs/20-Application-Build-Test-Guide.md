# Application Build and Test Guide

This guide covers the active `app-lite/` codebase. Ignore the legacy `app/` scaffold for build and test work.

## Local Setup

Run all app commands from `app-lite/`.

```bash
bun install
bun run db:migrate
bun run typecheck
bun run test
bun run dev
```

Default local server:

```text
http://localhost:3006
```

The dashboard is served at `/`.

## Environment Variables

Minimum local values:

```bash
PORT=3006
API_KEY_INTERNAL=<local-dev-key>
DATABASE_URL=file:./data/agency.db
RESEND_API_KEY=
DODO_API_KEY=
DODO_WEBHOOK_SECRET=
POLAR_API_KEY=
POLAR_WEBHOOK_SECRET=
VPS_PREVIEW_PATH=./data/previews
VPS_DEPLOY_PATH=./data/clients
PREVIEW_DOMAIN=preview.localhost
ALERT_EMAIL_TO=
ALERT_EMAIL_FROM=
GEMINI_API_KEY=
```

Notes:

- `DATABASE_URL` is optional if the app uses its default SQLite path, but keep it explicit in production.
- `RESEND_API_KEY`, payment keys, and `GEMINI_API_KEY` can be blank for tests unless the test explicitly covers those integrations.
- `GEMINI_API_KEY` is needed for automated AI demo content generation.

## Database Verification

Schema source:

```text
app-lite/src/db/schema.ts
```

Migration commands:

```bash
bun run db:generate
bun run db:migrate
```

Quick local DB inspection:

```bash
bun -e "import { Database } from 'bun:sqlite'; const db = new Database('data/agency.db'); console.table(db.query('select current_phase, checkout_links from system_config limit 1').all())"
```

Current phase is controlled by `system_config.current_phase`, not by audit document headings.

## Required Verification Before Calling App Work Ready

```bash
bun run typecheck
bun run test
```

Expected current baseline:

- TypeScript passes with 0 errors.
- Vitest unit suite passes.
- Current known baseline on 2026-05-07: 112 tests passing.

## Template Build Verification

Run from `templates/`.

```bash
bun install
bun run build
```

Expected current baseline:

- Static export succeeds.
- 11 pages are generated:
  - `/`
  - `/catalog`
  - `/demo`
  - `/demo/hvac`
  - `/demo/pool-services`
  - `/demo/auto-detailing`
  - `/demo/chiropractor`
  - `/demo/dog-grooming`
  - framework-generated support routes/pages

## Webhook Testing

Webhook routes are mounted directly under `/webhooks`, not `/api/webhooks`.

Routes:

- `POST /webhooks/dodo`
- `POST /webhooks/resend`
- `POST /webhooks/deploy`

Test behavior:

- Dodo webhook records billing events idempotently and updates payment/client state.
- Resend webhook records email delivery, bounce, complaint, and engagement events.
- Deploy webhook updates deployment status and preview/live URLs.

Use valid provider signatures in integration tests once real secrets exist. Local manual tests may use placeholder payloads only when signature enforcement is intentionally bypassed or mocked.

## Policy Verification

Policy checks must be tested for:

- Hook email with no demo link, no pricing, under 80 words.
- Hook email containing a demo or preview URL.
- Hook email containing pricing or checkout link.
- Unauthorized discount/free month language.
- Revenue, SEO ranking, or lead-volume guarantees.
- Angry/legal inbound message classification.
- Launch attempt without successful payment.
- Cross-client data isolation failure.

These checks protect the SOP guardrails and should not be weakened for launch speed.

## Job Verification

Worker source:

```text
app-lite/src/jobs/workers.ts
```

Scheduler source:

```text
app-lite/src/jobs/scheduler.ts
```

Important checks:

- `lead_gen` creates leads from approved city+niche pairs, falling back to global config when needed.
- `follow_up_1` and `follow_up_2` enqueue after `contacted`.
- `demo_build` enqueues after `replied_interested`.
- `onboarding` enqueues after client enters onboarding.
- Stuck running jobs are recovered or marked dead according to retry rules.

## Launch Readiness Checks

The app is not launch-ready just because tests pass. Before Phase 3 outreach:

- Sender domain is verified.
- Resend or another sender is configured.
- CAN-SPAM footer and suppression process exist.
- One approved/template-backed city+niche pair is selected.
- Approved payment links/invoices for 6- and 12-month terms are stored in `system_config.checkout_links` (provider-neutral; legacy `dodo_checkout_links` auto-migrated).
- ToS URL is linked from checkout/payment page or invoice notes.
- Preview deploy path works end to end.
- Human review gates are enabled.

Before first paid launch:

- Payment webhook or manual billing record confirms first payment.
- Client record has plan, monthly service rate, commitment length, upfront total, payment link/invoice used, and subscription/invoice/reference ID if available.
- Intake data is stored.
- Final human launch approval is recorded.
- Deployment record stores preview/live URL, QA result, and data isolation result.
