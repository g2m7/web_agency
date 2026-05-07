# Plan 04: Checkout Config Helper

## Objective

Create a small helper for safely storing Dodo checkout links in `system_config.dodo_checkout_links`.

This reduces payment setup mistakes without hardcoding live checkout URLs into source code.

## Read First

- `handoff.md`
- `docs/10-Payments-Billing-SOP.md`
- `docs/24-Terms-of-Service.md`
- `docs/19-Application-Architecture.md`
- `app-lite/src/db/schema.ts`
- `app-lite/src/db/index.ts`
- `app-lite/src/types/index.ts`
- `app-lite/src/handlers/payment.ts` if present
- `app-lite/src/routes/config.ts`

## Write Scope

Allowed:

- `app-lite/scripts/set-checkout-links.ts`
- Optional docs note: `docs/10-Payments-Billing-SOP.md` only if the helper changes operator steps

Do not edit:

- `app/`
- `app-lite/src/policy/`
- `app-lite/src/state-machine/`
- Pricing names or ranges

## Implementation Steps

1. Add a Bun script that accepts:
   - `--starter-url`
   - `--growth-url`
   - `--pro-url`
   - Optional `--dry-run`
2. Validate each URL:
   - must be HTTPS
   - must be non-empty
   - must not be a placeholder
3. Store JSON in `system_config.dodo_checkout_links` with keys:
   - `starter`
   - `growth`
   - `pro`
4. When using `updateGlobal`, remember:
   - read config using camelCase fallback: `activeNiche ?? active_niche`
   - write config using snake_case keys where required
5. Add console output showing before and after key presence, not full sensitive URLs unless needed.
6. Keep Dodo as the active provider. Do not add Stripe flow.

## Acceptance Criteria

- Script supports dry run.
- Script rejects missing, placeholder, or non-HTTPS URLs.
- Script updates `system_config.dodo_checkout_links` only when not in dry run.
- Script preserves existing unrelated `system_config` values.
- No pricing or package naming drift is introduced.

## Verification

Run from `app-lite/`:

```powershell
bun run typecheck
bun run test
bun scripts/set-checkout-links.ts --dry-run --starter-url https://example.com/starter --growth-url https://example.com/growth --pro-url https://example.com/pro
```

Do not run the non-dry-run command with fake URLs.

## Notes For Agent

This helper is for operator safety. It does not create Dodo products and does not replace the need to link checkout to the hosted ToS.

