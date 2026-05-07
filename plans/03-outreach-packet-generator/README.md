# Plan 03: Outreach Packet Generator

## Objective

Create a review-only outreach packet generator that turns a lead shortlist into hook email drafts for manual approval.

This tool prepares drafts only. It must not send email.

## Read First

- `handoff.md`
- `docs/06-Outreach-Sales-SOP.md`
- `docs/11-Compliance-Records-SOP.md`
- `docs/12-KPIs-Dashboard.md`
- `docs/15-Templates.md`
- `audit/target-pair-cleanup.md` if it exists
- `outreach/lead-shortlist-YYYY-MM-DD.csv` if it exists

## Write Scope

Allowed:

- `app-lite/scripts/generate-outreach-packet.ts`
- Generated local output ignored by git: `outreach/outreach-packet-YYYY-MM-DD.md`

Do not edit:

- `app/`
- `app-lite/src/routes/`
- `app-lite/src/policy/`
- `docs/15-Templates.md` unless a missing template blocks the assigned target

## Implementation Steps

1. Add a Bun script that accepts:
   - `--input` CSV path
   - `--niche`
   - `--city`
   - `--out`, default `../outreach/outreach-packet-YYYY-MM-DD.md`
2. Parse the CSV using a structured parser or a small safe parser.
3. Select the correct hook email template from `docs/15-Templates.md`.
4. Generate one draft per lead using only allowed personalization:
   - business name
   - city
   - niche-specific observation if present in the CSV notes
5. Enforce hard rules:
   - hook email only
   - no demo link
   - no pricing
   - no revenue, SEO, or lead-volume guarantee
   - no unauthorized discount
   - under 80 words before footer
   - includes opt-out/footer placeholder
6. Write a Markdown packet with:
   - batch metadata
   - per-lead draft
   - compliance checklist
   - reviewer decision fields
7. Do not update lead status and do not send email.

## Acceptance Criteria

- Packet contains drafts for the input leads.
- Every draft is hook-only and under 80 words before footer.
- Packet includes human approval fields.
- Packet includes opt-out/footer placeholder text.
- No external sending service is called.

## Verification

Run from `app-lite/`:

```powershell
bun run typecheck
bun run test
bun scripts/generate-outreach-packet.ts --input ../outreach/lead-shortlist-YYYY-MM-DD.csv --niche hvac --city Austin
```

Manually inspect the generated Markdown packet for the guardrails above.

## Notes For Agent

This is a review artifact, not automation for sending. The launch gate remains human approval before any real outreach.

