# Handoff

2026-12-08

## Done

- Rebooted the repo around inbound audits. Replaced the old SOPs and plans with the operating playbook and post-reply delivery guide. Synced AGENTS.md and CLAUDE.md and removed project-local skills.
- Removed old outreach exports and cold-prospecting jobs, Resend integration, and dashboard. Cleared 597 scraped leads from local SQLite and retained 192 market pairs. Git history still contains earlier committed exports.
- Wired the public grader to an encrypted report token, consented SQLite intake, and qualified Telegram alerts. Built 250 static audit pages and the sitemap. Preserved the block library and imported the static starter and launch guard.
- Changed the operating offer to setup in two instalments plus monthly care. Use a service invoice. Dodo is kept for sandbox or an approved product with signed, deduplicated webhook records.

## In progress

This commit packages the verified reboot changes. Production deployment and live service checks are pending.

## Blocked or deferred

- Live Pages/API hosting, Telegram delivery, Search Console and an actual invoice payment need account configuration. The privacy notice still needs the operator's contact and retention details. Review generated pages before requesting indexing.
- The grader measures homepage and search-readiness signals. Live assistant answers, rendered mobile load, and the optional automated weekly teardown queue remain open.

## Pick up here

Follow the publish steps in [docs/README.md](docs/README.md). Smoke-test a consented opt-in against the deployed API and a private Telegram chat, then verify the service-invoice settlement flow. Keep the final human launch gate.

Local verification covered app typecheck and 45 tests, a browser audit and opt-in, mocked Telegram delivery, signed Dodo webhook replay, the landing and template builds, SQLite integrity, and the starter launch guard rejecting a draft.
