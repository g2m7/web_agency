# Handoff — Web Agency Platform

## Last Updated
2026-05-07

## What Was Done (This Session)

### Created agent-ready launch execution plans

**New plan docs added in `plans/`:**
- `plans/README.md` — assignment order, shared guardrails, and done definition for AI agents.
- `plans/01-target-pair-cleanup-report/README.md` — produce a factual report and recommend one launch-ready niche/city pair.
- `plans/02-lead-shortlist-export/README.md` — create a read-only CSV export for the first 20 reviewed leads.
- `plans/03-outreach-packet-generator/README.md` — generate hook email drafts for human approval without sending.
- `plans/04-checkout-config-helper/README.md` — add a Dodo checkout-link config helper for `system_config.dodo_checkout_links`.
- `plans/05-terms-page-hosting/README.md` — add a hosted `/terms` page to the static template from `docs/24-Terms-of-Service.md`.
- `plans/06-sender-readiness-checklist/README.md` — document verified sender setup and first-batch pre-send checks.

**Plan directory rule added:**
- `AGENTS.md` and `CLAUDE.md` now require every plan to live in its own directory as `plans/<plan-slug>/README.md`.

**Plan strategy:**
- Keep site building and deployment manual for the start, as requested.
- Give AI agents code/docs tasks that prepare launch inputs safely: target cleanup, shortlist export, draft generation, checkout config, ToS page, and sender readiness docs.
- Preserve human review gates and do not automate actual outreach sending.

### Fixed launch readiness and active-stack documentation

**Docs updated:**
- `docs/19-Application-Architecture.md` — replaced stale legacy stack spec with active `app-lite` architecture: Bun, Hono, Drizzle, SQLite, DB-backed jobs, Resend, Dodo, Nginx static deploys.
- `docs/20-Application-Build-Test-Guide.md` — replaced legacy build/test guide with `app-lite` commands, env vars, webhook paths, policy/job verification, and launch-readiness checks.
- `docs/21-Deployment-Guide.md` — replaced legacy deployment guide with Bun service + SQLite + Nginx preview/client static hosting.
- `docs/06-Outreach-Sales-SOP.md` — added manual-vs-service sending decision: manual review is fine, but real cold outreach sends through a verified sending service.
- `docs/10-Payments-Billing-SOP.md` — linked checkout requirements to the new ToS draft.
- `docs/15-Templates.md` — added HVAC hook email variant.
- `docs/24-Terms-of-Service.md` — added lightweight checkout/client ToS draft.
- `docs/README.md` — added doc 24 and changed system boundary from legacy app wording to `app-lite`.
- `audit/launch-readiness.md` — corrected actual phase to 2, added ToS, fixed compliance refs, removed Gmail guidance, changed outreach strategy to one approved/template-backed city+niche pair.
- `docs/18-Documentation-Audit.md` — updated ToS reference to point to doc 24.

**Actual phase checked:**
- Local DB `app-lite/data/agency.db` has `system_config.current_phase = 2`.
- Approval gates remain enabled.
- `dodo_checkout_links = {}`.

**Recommended first outreach strategy:**
- Do not split the first 20 emails across 2-3 unrelated niches.
- Pick one template-backed city+niche pair.
- If one city lacks 20 reachable leads, add a nearby/similar city in the same niche before switching niches.
- Do not use current DB-approved pairs without re-scoring or documenting a human exception; their scores are below the documented >=70 threshold and they do not match the 5 template niches.

**Verification:**
- No source files changed in this pass; app tests were not rerun after the docs-only edits.
- Prior verification from this session remains: `app-lite` typecheck passed, `app-lite` tests passed 112/112, `templates` build passed with 11 static pages.

### Validated `audit/launch-readiness.md` against docs and current repo state

**Validation commands run:**
- `cd app-lite && bun run typecheck` -> passed
- `cd app-lite && bun run test` -> 112/112 tests passed
- `cd templates && bun run build` -> passed, 11 static pages generated

**Discrepancies fixed afterward:**
- Launch audit phase corrected to actual phase 2 with Phase 3 as readiness target.
- Gmail/manual sending guidance replaced with verified-sender guidance.
- Generic sender examples removed in favor of person-style senders.
- Broken compliance reference fixed to `docs/11-Compliance-Records-SOP.md`.
- ToS requirement added and `docs/24-Terms-of-Service.md` created.
- First batch strategy changed from 2-3 niches to one approved/template-backed city+niche pair.
- HVAC hook email added.
- Docs 19-21 rewritten for the active `app-lite` stack.

**Current assessment:** the audit is now a better readiness checklist, but launch is still blocked by sender setup, Dodo checkout + hosted ToS, preview hosting, first VPS deploy test, and target-pair cleanup.

## Previous Session

### Built niche template delivery pipeline (P0 items)

**5 niche content packs created** in `templates/data/niches/`:
1. **HVAC** — Austin, TX (moved from root `data/content.json`)
2. **Pool Services** — Tampa, FL (scored 83 in illustrative scorecard)
3. **Auto Detailing** — Charlotte, NC (visual niche, before/after focus)
4. **Chiropractor** — San Antonio, TX (high revenue, booking-driven)
5. **Dog Grooming** — Denver, CO (emotional niche, scored 68 validated)

**Content swap mechanism built:**
- `src/lib/content.ts` — now supports multi-niche content loading via `NicheSlug` type, `getNicheContent()`, `NICHE_CATALOG` metadata
- Static imports for all 5 packs (compatible with Next.js static export)

**Niche-specific page configs:**
- `src/lib/niche-configs.ts` — industry-optimized `PageConfig` per niche
  - HVAC: emergency CTA, trust stats, service area map
  - Pool Services: before/after, gallery, seasonal CTA
  - Auto Detailing: dark premium aesthetic, gallery-heavy, packages
  - Chiropractor: calming health aesthetic, booking CTA, process steps
  - Dog Grooming: warm/emotional, pricing visible, gallery

**Demo routes created:**
- `/demo` — niche index page listing all 5 templates
- `/demo/[niche]` — individual niche previews (HVAC, pool-services, auto-detailing, chiropractor, dog-grooming)
- All routes statically exported via `generateStaticParams`

**Bug fix:**
- Added `"use client"` to `contact/form-embedded.tsx` (onSubmit handler needs client component)

### Validation
- `bun run build` → 0 errors, 11 static pages exported
- Routes: `/`, `/catalog`, `/demo`, `/demo/hvac`, `/demo/pool-services`, `/demo/auto-detailing`, `/demo/chiropractor`, `/demo/dog-grooming`

### Final Block Library Stats

| Category | Blocks | Libraries Used |
|----------|--------|----------------|
| Heroes | 9 | core, Magic UI, Kokonut, MVP, Skipper |
| Navigation | 5 | core, Origin |
| Services | 12 | core, Magic UI, Kokonut, MVP, Origin, Skipper |
| Testimonials | 8 | core, Magic UI, Kokonut, MVP, Skipper |
| CTA | 7 | core, Magic UI, Kokonut, Skipper |
| About | 6 | core, Magic UI, Origin |
| Contact | 5 | core, Origin, Kokonut |
| FAQ | 4 | core, Origin |
| Footer | 4 | core, MVP |
| Utility | 12 | core, Magic UI, Origin, MVP |
| **Total** | **72** | |

### Niche Template Matrix

| Niche | Content Pack | Page Config | Hook Email | Demo Route |
|-------|-------------|-------------|------------|------------|
| HVAC | ✅ | ✅ | ✅ | `/demo/hvac` |
| Pool Services | ✅ | ✅ | ✅ | `/demo/pool-services` |
| Auto Detailing | ✅ | ✅ | ✅ | `/demo/auto-detailing` |
| Chiropractor | ✅ | ✅ | ✅ | `/demo/chiropractor` |
| Dog Grooming | ✅ | ✅ | ✅ | `/demo/dog-grooming` |

## What's In Progress
- Nothing running.
- Agent-ready execution plans now exist under `plans/`; no agent has started them yet.

## What's Blocked
- **Sender setup** — dedicated outreach domain and sending service are not configured/verified.
- **Payment setup** — Dodo products/checkout links are not configured; `dodo_checkout_links = {}`.
- **ToS hosting** — draft exists in `docs/24-Terms-of-Service.md`, but it still needs review, hosting, and checkout linking.
- **Target pair cleanup** — current DB-approved pairs are below the documented >=70 score threshold and do not match the template-backed niches.
- **VPS preview hosting** — `/var/www/previews/` + Nginx preview path/subdomain still needs first real deploy verification.
- **AI content generation** requires `GEMINI_API_KEY` for automated demo content.

## Where Next Agent Should Pick Up
1. Assign `plans/01-target-pair-cleanup-report/` first so the first outreach niche/city pair is factual.
2. Assign `plans/02-lead-shortlist-export/` after the target pair is selected.
3. Assign `plans/03-outreach-packet-generator/` after a clean shortlist exists.
4. Assign `plans/04-checkout-config-helper/` once real Dodo checkout links exist.
5. Assign `plans/05-terms-page-hosting/` to publish the ToS route in the static template.
6. Assign `plans/06-sender-readiness-checklist/` to document the sending-service setup and first-batch send checklist.
7. Manual owner still needs to set up sender, Dodo products, ToS hosting/deploy, and first preview deploy verification.

## Architecture Notes
- framer-motion blocks require `"use client"` — handled automatically
- Magic UI imports from `motion/react` (alias for framer-motion) — both work
- framer-motion `ease` arrays must be typed as `[number, number, number, number]` tuples
- Kokonut UI registry requires `"@kokonutui": "https://kokonutui.com/r/{name}.json"` in components.json
- Kokonut's particle-button needed `ButtonProps` fix (shadcn v5 doesn't export it)
- Content swap uses static imports (not dynamic) for Next.js static export compatibility
- All niche content follows the `DemoContent` type from `src/lib/types.ts`
- Niche configs in `src/lib/niche-configs.ts` map NicheSlug → PageConfig
