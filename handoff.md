# Handoff - Web Agency Platform

## Last Updated
2026-05-18

## What Was Done

### Integrated upstream provider-neutral checkout change

- Rebasing the launch-prep commit found upstream work that generalized checkout config from legacy `dodo_checkout_links` to provider-neutral `checkout_links`.
- Conflict resolution kept the provider-neutral config wording and combined it with the new prepaid 6- or 12-month commitment payment stance.
- Important implementation note: use `system_config.checkout_links` going forward; legacy `dodo_checkout_links` is auto-migrated by upstream code.

### Prepared site-audit delegation instructions

- Previous upstream handoff included instructions for another agent to implement automated website scouting/scoring.
- That work is now partly implemented locally as `app-lite/scripts/audit-lead-sites.ts`.

### Refreshed and expanded HVAC lead pool

- Revalidated all stored email-bearing leads in the local SQLite DB:
  - Processed 100 email addresses.
  - Current validator marked all 100 as `risky`, not `invalid`, because they are role inboxes or MX checks could not be confirmed locally.
  - This corrected stale `invalid` statuses on usable HVAC emails.
- Re-exported HVAC/Austin:
  - `outreach/lead-shortlist-2026-05-18.csv`
  - `outreach/outreach-packet-2026-05-18.md`
  - Result: 22 Austin HVAC leads, 4 with emails, 18 no-email.
- Austin-only was too thin for email-first outreach, so the same niche was expanded to nearby Austin-metro cities before switching niches:
  - Round Rock, TX
  - Cedar Park, TX
  - Pflugerville, TX
- Added 59 new HVAC leads to the local SQLite DB.
- Enriched the new nearby-city HVAC leads:
  - Candidates processed: 54
  - Emails found: 22
  - Validation: 22 `risky`, 0 `valid`, 0 `invalid`

### Built repeatable site-audit automation

- Added `app-lite/scripts/audit-lead-sites.ts`.
- The script reads a shortlist CSV, fetches homepages with a mobile user agent, scores weak-site signals, flags poor-fit signals, and emits MD/CSV audit outputs.
- Updated `app-lite/scripts/export-lead-shortlist.ts` to support comma-separated city lists.
- Updated `app-lite/scripts/generate-outreach-packet.ts` so each draft uses the lead's actual city from the CSV when present.

### Generated expanded metro outreach artifacts

- `outreach/lead-shortlist-hvac-austin-metro-2026-05-18.csv`
  - 40 exported from 81 HVAC Austin-metro leads.
  - 26 with emails, 14 missing emails.
- `outreach/outreach-packet-hvac-austin-metro-2026-05-18.md`
  - 40 drafts.
  - 26 compliance pass, 14 review due to no email.
- `outreach/site-audit-hvac-austin-metro-2026-05-18.md`
  - 40 audited.
  - Latest MD run: 6 PASS, 15 REVIEW, 19 SKIP.
  - Note: the audit fetches live sites, so timeout/403 signals can vary slightly across runs.
- `outreach/site-audit-hvac-austin-metro-2026-05-18.csv`
- Selected clean first-batch candidates from the PASS set:
  - Glasgow Heating & Air
  - ABC Austin Service Express LLC
  - PT Maintenance. Air Conditioning & Heating Services
  - Grande Air Solutions
  - Austin Air Conditioning
  - KMAC Air Conditioning & Heating, LLC
- Created selected-candidate files:
  - `outreach/selected-candidates-hvac-austin-metro-2026-05-18.csv`
  - `outreach/selected-outreach-packet-hvac-austin-metro-2026-05-18.md`
  - Selected packet result: 6 drafts, 6 compliance pass, 0 review issues.

### Updated payment model to match 6/12-month commitment constraint

The user clarified that fully automated monthly subscription auto-debit is not available, so the validation-stage offer now uses prepaid 6- or 12-month commitments.

Updated payment/offer language across:

- `docs/01-Business-Model.md`
- `docs/02-Offer-Pricing-Packages.md`
- `docs/06-Outreach-Sales-SOP.md`
- `docs/07-Onboarding-SOP.md`
- `docs/10-Payments-Billing-SOP.md`
- `docs/11-Compliance-Records-SOP.md`
- `docs/14-Implementation-Roadmap.md`
- `docs/15-Templates.md`
- `docs/16-Business-Model-Audit.md`
- `docs/17-Agent-Platform-Decision.md`
- `docs/19-Application-Architecture.md`
- `docs/20-Application-Build-Test-Guide.md`
- `docs/21-Deployment-Guide.md`
- `docs/24-Terms-of-Service.md`
- `docs/README.md`
- `audit/launch-readiness.md`
- `templates/src/app/terms/page.tsx`

Key operating change:

- Quote the monthly service rate.
- Collect the selected 6- or 12-month commitment upfront by approved payment link, invoice, checkout page, or bank transfer.
- Store links in `system_config.checkout_links`.
- Do not promise monthly auto-debit or automatic renewal unless the provider supports it and the client accepts it in writing.
- No discounts or free months are authorized.

### Verification

Commands run before commit:

- `cd app-lite && bun run typecheck` - passed
- `cd app-lite && bun run test` - passed, 112/112
- `cd templates && bun run build` - passed, 12 static pages
- After final audit-script polish, reran:
  - `cd app-lite && bun run typecheck` - passed
  - `cd templates && bun run build` - passed

## What's In Progress

- Nothing is actively running.
- No prospect emails were sent.

## What's Blocked

### Real cold email sending

Blocked by repo guardrails and infrastructure readiness:

- Phase 3 requires human review of hook emails before real sending.
- Sender domain/DNS verification is still not confirmed.
- CAN-SPAM footer still needs real `{{sender_name}}` and `{{sender_physical_address}}`.
- The selected packet is ready for review at `outreach/selected-outreach-packet-hvac-austin-metro-2026-05-18.md`.

### Payment collection

Blocked by operator setup:

- Need approved service-friendly PSP/payment flow.
- Need 6- and/or 12-month payment links/invoices for Starter, Growth, and Pro.
- Need payment links stored in `system_config.checkout_links`.
- Need ToS URL linked from checkout/payment page or invoice notes.
- ToS still needs human legal/CA review before relying on it.

### Launch

Still blocked by:

- Human final pre-launch review gate.
- Preview hosting/VPS first real deploy verification.
- Payment confirmation flow for prepaid commitment.

## Where Next Agent Should Pick Up

1. Have the human review `outreach/selected-outreach-packet-hvac-austin-metro-2026-05-18.md`.
2. Replace footer placeholders with real sender name and physical mailing address.
3. Confirm sender domain, SPF, DKIM, DMARC, and sending service are verified.
4. Send only the selected 6-candidate first batch after approval; respect warm-up limits from `docs/25-Sender-Setup-Checklist.md`.
5. When replies come in, build demos only for positive-interest replies.
6. Before sending demo+pricing emails, create 6/12-month payment links or invoices and use the updated templates in `docs/15-Templates.md`.
7. Keep the final launch gate human-reviewed; do not remove it.
