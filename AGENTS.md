# Workspace rules

Do not read, invoke or apply any agent skill for work in this repository without the user's prior explicit consent. This also applies to scheduled runs. If consent is absent, proceed without skills.

Read [handoff.md](handoff.md) before starting and update it before ending. Record completed work, work in progress, blockers, and the next step. Keep `AGENTS.md` and `CLAUDE.md` identical.

- Use Bun (`bun`, `bun x`) only. Do not use `npm` or `npx`.
- Keep agent skills outside the repo.
- `tools/` holds standalone Chrome CDP and lead-scraping utilities (`cdp.ts`, `launch-chrome.ps1`, `Launch-Chrome-Logins.cmd`, `research-leads.ts`).
- `app-lite/` holds the Bun/Hono/SQLite backend, site grader, buyer-intent watcher (`buyer:watch`, `buyer:loop`, `buyer:digest`), and market ranker/scorer (`market:seed`, `market:rank`).
- After editing code in `app-lite/`, run `bun run typecheck` and `bun run test` inside `app-lite/`.
