# Plan 06: Sender Readiness Checklist

## Objective

Create an operator-facing sender setup checklist so outreach does not start from a personal mailbox or unverified domain.

The better strategy is: manual review of the first batch, but real cold outreach should be sent through a verified sending service using a dedicated outreach domain and person-style sender.

## Read First

- `handoff.md`
- `docs/06-Outreach-Sales-SOP.md`
- `docs/11-Compliance-Records-SOP.md`
- `docs/13-Risk-Register.md`
- `docs/15-Templates.md`

## Write Scope

Allowed:

- `docs/25-Sender-Setup-Checklist.md`
- `docs/README.md` to add the new document to the map

Do not edit:

- `app/`
- `app-lite/src/policy/`
- Outreach templates unless a compliance issue is found

## Implementation Steps

1. Create `docs/25-Sender-Setup-Checklist.md`.
2. Document the launch-stage sending strategy:
   - manual human review for first 20 leads
   - verified sending service for actual sending
   - no personal Gmail/Workspace cold outreach
   - person-style sender name
3. Include provider-neutral setup steps:
   - outreach domain or subdomain
   - SPF
   - DKIM
   - DMARC
   - bounce handling
   - suppression list
   - unsubscribe/opt-out footer
   - daily volume warmup
4. Include a pre-send checklist for the first batch.
5. Include a stop condition checklist:
   - angry replies
   - legal threats
   - spam complaints
   - unusual bounce rate
6. Link the new doc from `docs/README.md`.

## Acceptance Criteria

- Checklist clearly chooses verified sending service for real sending.
- Checklist preserves manual review before send.
- Checklist includes DNS/authentication and suppression requirements.
- Checklist preserves human escalation for legal threats and angry replies.
- `docs/README.md` includes the new document.

## Verification

Run from repo root:

```powershell
git diff -- docs/25-Sender-Setup-Checklist.md docs/README.md
```

No app tests are required for docs-only changes.

## Notes For Agent

Do not implement sending. The current launch priority is safe readiness, not bulk automation.

