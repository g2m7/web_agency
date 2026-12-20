# Sarbaa reboot

Read [handoff.md](handoff.md) before starting and update it before ending. Record completed work, work in progress, blockers, and the next step. Keep AGENTS.md and CLAUDE.md identical.

[The operating playbook](docs/README.md) is the source of truth. Plans belong in `plans/<slug>/README.md` and are indexed in `plans/README.md`.

- The sole commercial direction is direct work for owner-operated custom manufacturers. Target Indian commercial kitchen fabricators and US food truck and concession trailer builders whose owners personally handle enquiries, design or quotes. Validate repeated follow-up in writing before building. Exclude agencies, intermediaries, corporate sales teams and dealer-led opportunities. Earlier campaigns and handoff entries are historical.
- Follow the simplified 4-step written loop (no sales call required): (1) manually send one plain pain-confirmation question to 5 Indian kitchen fabricators already in the tracker before tuning further research automation (queue US builders for the week of 5 January); (2) use `sarbaa.com` (Silk homepage) plus a planned dedicated manufacturer landing page in `../sarbaa` as the trust destination; (3) after an owner confirms the pain, offer a small private interactive preview in writing and build it only after an explicit yes; (4) close in writing for either the 3-page site plus guided quote form or a standalone guided quote intake flow if buyers want that instead.
- `sarbaa_landing/` is the public site, grader and generated audit pages.
- `app-lite/` is the Bun API and SQLite store. Lead intake starts with a voluntary opt-in. Payment notices record evidence for operator reconciliation.
- `templates/` and `deliverables/starter-offer/` are reusable static delivery assets. `data/niche-city-scorecard.csv` has market research. `app/` is legacy if encountered.
- Retire conflicting materials. Use existing code and make the smallest complete change. Keep agent skills outside the repo.
- Build private client-specific previews only after an explicit request. Send them only after human review. Review before every production launch and keep client records and assets isolated.
- India charges ₹50,000 setup plus yearly care at a fee to be approved. US terms are US$1,500–$2,500 setup plus US$150/month care. Split setup 50% at deposit and 50% at launch. Use an approved service invoice. No unauthorized discounts, free months, added scope, or guarantees about revenue, rankings, leads or conversions.
- The operator handles legal threats, angry escalations and payment disputes. Never authorize a live launch from a payment webhook.
- After editing API source, run `bun run typecheck` and `bun run test` in `app-lite/`. Check and build the landing site when it changes.
