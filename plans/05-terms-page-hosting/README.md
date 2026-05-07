# Plan 05: Terms Page Hosting

## Objective

Add a hosted Terms of Service page to the active static site template using `docs/24-Terms-of-Service.md` as the source draft.

The user can manually deploy the site, but the page should exist in code and build cleanly.

## Read First

- `handoff.md`
- `docs/24-Terms-of-Service.md`
- `docs/10-Payments-Billing-SOP.md`
- `templates/src/app/`
- `templates/src/components/`
- `templates/src/lib/content.ts`

## Write Scope

Allowed:

- `templates/src/app/terms/page.tsx`
- Optional footer/nav link if an existing shared footer makes this straightforward

Do not edit:

- `app/`
- `app-lite/`
- Pricing terms except copying from `docs/24-Terms-of-Service.md`
- Legal substance beyond formatting the existing draft for the web

## Implementation Steps

1. Create `templates/src/app/terms/page.tsx`.
2. Convert `docs/24-Terms-of-Service.md` into a readable static page.
3. Keep the page plain, professional, and easy to scan.
4. Include:
   - effective date placeholder or current date if already defined in the draft
   - package/payment terms
   - scope/change request terms
   - no guarantee wording
   - cancellation/refund wording from the draft
   - contact placeholder
5. If the template has a shared footer, add a Terms link only if it is a small, low-risk change.
6. Run the template build.

## Acceptance Criteria

- `/terms` exists as a static route.
- The page content matches the ToS draft in substance.
- No unsupported guarantees or discounts are introduced.
- The template build passes.

## Verification

Run from `templates/`:

```powershell
bun run build
```

Optional local visual check:

```powershell
bun run dev
```

Then inspect `/terms` in the browser.

## Notes For Agent

This is not legal review. Keep the implementation faithful to the draft and leave legal edits for the human owner or counsel.

