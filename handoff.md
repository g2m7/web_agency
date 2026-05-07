# Handoff — Web Agency Platform

## Last Updated
2026-05-08

## What Was Done (This Session)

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
1. Enrich and validate the 22 HVAC/Austin leads.
2. Re-export shortlist and regenerate outreach packet.
3. Run a quick saturation + weak-site screen on the reachable leads.
4. Decide whether HVAC/Austin is approved, HVAC should expand to nearby Austin-metro cities, or the first sprint should switch to another template-backed niche.
5. Only after target confirmation: finalize sender setup, service-friendly payment links, ToS review, and first preview deploy.

### Rechecked plan review findings after fixes

**Result:** the four review findings are resolved in the current source.

**Recheck commands run:**
- `cd app-lite && bun run typecheck` -> passed.
- `cd app-lite && bun run test` -> 112/112 passed.
- `bun scripts/set-checkout-links.ts --dry-run --starter-url https://checkout.dodopayments.com/starter --growth-url https://checkout.dodopayments.com/growth --pro-url https://checkout.dodopayments.com/pro` -> passed; dry-run reports key names only after truncated URL preview.
- `bun scripts/export-lead-shortlist.ts --niche hvac --city Austin --limit 20 --out ../outreach/lead-shortlist-2026-05-07.csv` -> passed; reports 16 missing emails of 20 exported.
- `bun scripts/generate-outreach-packet.ts --input ../outreach/lead-shortlist-2026-05-07.csv --niche hvac --city Austin --out ../outreach/outreach-packet-2026-05-07.md` -> passed; reports 4 PASS and 16 REVIEW.

**Current assessment:**
- `set-checkout-links.ts` now writes the JSON object directly to the Drizzle JSON field and no longer double-encodes it.
- `set-checkout-links.ts` no longer prints full checkout URLs.
- `export-lead-shortlist.ts` now reports missing emails from the exported set.
- `generate-outreach-packet.ts` now flags no-email leads as `REVIEW` and uses `Hi there` instead of weak business-name greetings.
- The generated outreach packet was regenerated after the source fix, so `outreach/outreach-packet-2026-05-07.md` now shows 4 PASS / 16 REVIEW.

### Fixed plan review findings across 3 scripts

Five issues from the reviewing agent, all fixed:

1. **`set-checkout-links.ts` double-encoding** — removed `JSON.stringify()`, now passes the object directly to Drizzle which handles `{ mode: 'json' }` serialization.
2. **`set-checkout-links.ts` URL exposure** — truncated URLs to 30 chars in output; dry-run shows key names only, not full URLs.
3. **`export-lead-shortlist.ts` missing-email miscount** — now counts from the exported set (after slicing to limit), not the full deduped set. Correctly reports 16/20 instead of 18/20.
4. **`generate-outreach-packet.ts` no-email PASS** — added "no email on file" as a compliance violation. Leads without email now show REVIEW with the issue listed. New packet: 4 PASS, 16 REVIEW.
5. **`generate-outreach-packet.ts` weak greetings** — defaults to "Hi there" since no real contact names exist in the data. Extractor stubbed to `return null`.

**Verification:**
- `app-lite` typecheck: passed.
- `app-lite` tests: 112/112 passed.
- All 3 scripts retested with HVAC/Austin data.

### Reviewed executed launch plans for acceptability

**Review result:** partially acceptable for internal preparation, not acceptable for production/payment/outreach use without fixes.

**Verification rerun:**
- `cd app-lite && bun run typecheck` -> passed.
- `cd app-lite && bun run test` -> 112/112 passed.
- `cd templates && bun run build` -> passed, 12 static pages.
- `bun scripts/export-lead-shortlist.ts --niche hvac --city Austin --limit 20 --out ../outreach/review-check-lead-shortlist.csv` -> passed, then temporary review output was deleted.
- `bun scripts/generate-outreach-packet.ts --input ../outreach/lead-shortlist-2026-05-07.csv --niche hvac --city Austin --out ../outreach/review-check-outreach-packet.md` -> passed, then temporary review output was deleted.
- Plan 04's documented dry-run verification command using `https://example.com/...` fails because the helper correctly rejects placeholder URLs.

**Findings to fix before use:**
1. `app-lite/scripts/set-checkout-links.ts` stores `JSON.stringify(links)` into a Drizzle `{ mode: 'json' }` field. This double-encodes the value; live mode would store a JSON string instead of an object.
2. `app-lite/scripts/set-checkout-links.ts` prints full checkout URLs in dry run/live output, despite the plan requiring key-presence output without exposing full URLs.
3. `app-lite/scripts/export-lead-shortlist.ts` reports `Missing email` from the full deduped set while labeling it as the exported count. Current generated CSV has 4 emails and 16 no-email rows, but console/handoff said 18 missing of 20.
4. `app-lite/scripts/generate-outreach-packet.ts` marks no-email leads as `PASS`, so the packet looks cleaner than it is. The generated HVAC/Austin packet has 16 no-email leads and should not be treated as send-ready.
5. Outreach personalization uses the first token of the business name as the greeting, producing weak greetings like "Hi The" or "Hi A". Human review can catch this, but the generator should default to "Hi there" unless a real contact name exists.

**Untracked artifacts still present:**
- `outreach/lead-shortlist-2026-05-07.csv`
- `outreach/outreach-packet-2026-05-07.md`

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

**Transition to revised rule completed in docs:**
- `docs/03-ICP-Niches-Scoring.md` now says the first test is one niche + one primary city, with same-niche nearby-city expansion allowed when contactability is too low.
- `docs/22-Niche-Hunting-SOP.md` now requires a saturation screen before moving from lead scraping to outreach.
- `audit/target-pair-cleanup.md` now treats HVAC/Austin as a seed candidate, not an approved first target, until enrichment, weak-site audit, and saturation screen pass.
- `plans/01-target-pair-cleanup-report/README.md` now instructs future agents to evaluate contactability, visible pain, and agency saturation together.

### Executed all 6 launch preparation plans

**Plan 01 — Target Pair Cleanup Report** (`audit/target-pair-cleanup.md`):
- Analyzed all 150+ niche_city_pairs and 22 leads against the 5 template-backed niches.
- **Recommendation: HVAC / Austin, TX** — only template-backed pair with real leads (22 leads, all `new`, 4 with email).
- Human exception needed: no scored pair exists, email contactability pre-enrichment is 4.5%.
- Current `active_niche = 'laundry'` and `active_cities` are not template-backed.
- All 3 human-approved pairs (handyman 63, auto repair 58, consultant 57) are below >= 70 threshold and lack template coverage.
- Action item: run email enrichment on 22 HVAC/Austin leads before outreach.

**Plan 02 — Lead Shortlist Export** (`app-lite/scripts/export-lead-shortlist.ts`):
- Bun script: `--niche`, `--city`, `--limit`, `--out` CLI flags.
- Deduplicates by normalized business name and website.
- Prefers leads with email/website/phone.
- Read-only: no DB mutations.
- Generated `outreach/lead-shortlist-2026-05-07.csv` (20 leads, 0 duplicates, 18 missing email).

**Plan 03 — Outreach Packet Generator** (`app-lite/scripts/generate-outreach-packet.ts`):
- Generates per-lead hook email drafts from CSV input.
- Niche-specific templates for all 5 template niches + generic fallback.
- Compliance checks: no links, no pricing, under 80 words, CAN-SPAM footer included.
- Markdown output with reviewer decision checkboxes and batch summary table.
- Generated `outreach/outreach-packet-2026-05-07.md` (20 drafts, 20 compliance pass).

**Plan 04 — Checkout Config Helper** (`app-lite/scripts/set-checkout-links.ts`):
- Validates HTTPS, rejects placeholder URLs, supports `--dry-run`.
- Updates `system_config.dodo_checkout_links` with starter/growth/pro keys.
- Shows before/after key presence without exposing full URLs.

**Plan 05 — Terms Page Hosting** (`templates/src/app/terms/page.tsx`):
- Static `/terms` page rendering all 16 sections from `docs/24-Terms-of-Service.md`.
- Template build passes: 12 static pages (was 11, now includes `/terms`).

**Plan 06 — Sender Readiness Checklist** (`docs/25-Sender-Setup-Checklist.md`):
- DNS authentication setup steps: SPF, DKIM, DMARC.
- Daily volume warmup schedule (5 → 50 emails/day over 21 days).
- Pre-send checklist for every batch.
- Stop conditions: spam complaints > 0.5%, bounce rate > 10%, legal threats, hostile replies.
- `docs/README.md` updated with new doc entry.

**Verification:**
- `app-lite` typecheck: passed (0 errors).
- `app-lite` tests: 112/112 passed.
- `templates` build: 12 static pages (was 11).

### Committed initial worktree state

All prior uncommitted changes (niche template pipeline, deploy webhook refactor, plan docs) committed as single commit before plan execution.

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
- Nothing running. All 6 plans executed.

## What's Blocked
- **Email enrichment** — 18 of 20 HVAC/Austin leads have no email. Enrichment jobs must be run before outreach drafting is useful.
- **Sender setup** — dedicated outreach domain and sending service are not configured/verified. Sender checklist exists at `docs/25-Sender-Setup-Checklist.md`.
- **Payment setup** — MoR providers are not usable for this service offer. Razorpay International or another service-friendly PSP/invoice flow must be configured. Existing app config still uses legacy `dodo_checkout_links` naming and should be generalized.
- **ToS review** — `/terms` page exists in template and builds, but still needs human legal review before linking to checkout.
- **Target pair confirmation** — HVAC/Austin is only a seed candidate. It still needs enrichment, weak-site audit, and saturation screen before approval. Report at `audit/target-pair-cleanup.md`.
- **VPS preview hosting** — `/var/www/previews/` + Nginx preview path/subdomain still needs first real deploy verification.
- **AI content generation** requires `GEMINI_API_KEY` for automated demo content.

## Where Next Agent Should Pick Up
1. Run email enrichment on the 22 HVAC/Austin leads (`email_enrich` + `email_validate` jobs).
2. After enrichment: re-run `export-lead-shortlist.ts` and `generate-outreach-packet.ts` to get updated packets.
3. Add a quick saturation/competition screen before confirming HVAC: avoid generic HVAC outreach unless the selected leads are visibly underserved and the angle is specific.
4. If enrichment yields too few reachable HVAC/Austin leads, expand to nearby Austin-metro HVAC leads before switching niches.
5. If HVAC still looks too saturated, switch to another template-backed niche with enough contactable leads rather than forcing HVAC.
6. Human owner must: confirm the first seed target, set up sender domain/service, create Dodo products, review ToS, do first VPS deploy.
7. After human confirms sender: use `docs/25-Sender-Setup-Checklist.md` to validate all pre-send checks.
8. After human creates Razorpay/PSP payment links: either use the existing helper as a temporary storage bridge or refactor it to provider-neutral `checkout_links` naming before storing real URLs.

## Architecture Notes
- framer-motion blocks require `"use client"` — handled automatically
- Magic UI imports from `motion/react` (alias for framer-motion) — both work
- framer-motion `ease` arrays must be typed as `[number, number, number, number]` tuples
- Kokonut UI registry requires `"@kokonutui": "https://kokonutui.com/r/{name}.json"` in components.json
- Kokonut's particle-button needed `ButtonProps` fix (shadcn v5 doesn't export it)
- Content swap uses static imports (not dynamic) for Next.js static export compatibility
- All niche content follows the `DemoContent` type from `src/lib/types.ts`
- Niche configs in `src/lib/niche-configs.ts` map NicheSlug → PageConfig
