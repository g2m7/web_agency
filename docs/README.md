# Business Documentation Pack

This pack captures the full operating system for an AI-agent-operated website-retainer agency. An AI agent runs the business 24/7 — prospecting, auditing, outreach, demos, onboarding, delivery, support, and billing. A human operator handles only what the agent cannot do: payment setup, legal decisions, final quality checks, and strategic direction.

## Core model

1. Agent identifies local businesses with weak websites in a chosen niche and geography.
2. Agent audits their site and scores it.
3. Agent sends a hook email highlighting one visible issue — no demo, just a question: "Want to see a better version?"
4. If the prospect replies interested, agent builds a tailored demo and sends it with pricing.
5. Agent closes the client onto a prepaid 6- or 12-month commitment via hosted checkout, invoice, or payment link from an approved service-friendly PSP.
6. Agent delivers hosting, managed updates, analytics, an AI chat assistant, and support.
7. Human operator reviews quality, handles escalations, and makes strategic decisions.

## Folder map

- `01-Business-Model.md` — core model, AI agent operating structure, strategic positioning
- `02-Offer-Pricing-Packages.md` — plans, pricing architecture, scope boundaries
- `03-ICP-Niches-Scoring.md` — ideal customer profile, niche filters, market scoring
- `04-Lead-Generation-SOP.md` — agent-driven prospect discovery workflow
- `05-Website-Audit-Rubric.md` — scoring system for bad websites (agent-operated)
- `06-Outreach-Sales-SOP.md` — 2-step sales motion (hook → demo on request), agent guardrails
- `07-Onboarding-SOP.md` — agent-driven onboarding with human quality gate
- `08-Delivery-Operations-SOP.md` — agent-driven fulfillment with data isolation and guardrails
- `09-Support-Retention-SOP.md` — tiered support (agent Tier 1, human Tier 2–3), churn detection
- `10-Payments-Billing-SOP.md` — validation-stage payments via Razorpay International or another service-friendly PSP, agent-monitored billing states
- `11-Compliance-Records-SOP.md` — recordkeeping and compliance hygiene
- `12-KPIs-Dashboard.md` — operating metrics including agent quality and cost KPIs
- `13-Risk-Register.md` — agent-related risks, quality risks, guardrail enforcement
- `14-Implementation-Roadmap.md` — phased execution with agent quality gates
- `15-Templates.md` — hook email templates, demo email templates, agent guardrails
- `16-Business-Model-Audit.md` — full model audit with AI-agent assumptions
- `17-Agent-Platform-Decision.md` — agent platform evaluation, 7 workflow specs, guardrails, phased autonomy, build reference
- `18-Documentation-Audit.md` — full cross-document audit: consistency checks, gaps, flaws, and priority fix list
- `19-Application-Architecture.md` — concrete build spec: database schema, state machine, policy engine, idempotency, job queue, API endpoints, observability, automated evals, rollout phases
- `20-Application-Build-Test-Guide.md` — build, test, webhook, policy, job, and launch-readiness checks for the active `app-lite/` codebase
- `21-Deployment-Guide.md` — VPS setup, DNS, Nginx, SSL, first deploy, multi-domain config, backups
- `22-Niche-Hunting-SOP.md` — Step 0 workflow: broad niche universe, Tier 1/Tier 2 city universe, pair generation, ranking, validation, go/no-go thresholds, outreach sprint cadence
- `23-Full-Workflow.md` — single end-to-end workflow map from niche hunting to retention, with state and policy checkpoints
- `24-Terms-of-Service.md` — lightweight checkout/client terms draft to review and host before payment collection
- `25-Sender-Setup-Checklist.md` — sender domain authentication, DNS setup, warmup cadence, pre-send checks, and stop conditions for cold outreach

## How to use this pack

1. Read `01` through `03` first to align on strategy and agent operating model.
2. Read `06` carefully — the 2-step sales motion is the core change from a traditional agency.
3. Use `04` through `10` as the agent's operating handbook.
4. Use `11` to set up records from day one.
5. Review `12` weekly — agent quality KPIs are the most important metrics early on.
6. Review `13` monthly — agent-related risks are the top concern.
7. Treat `14` as the execution sequence — phases include human approval gates that are removed as agent quality proves out.
8. `15` contains all templates the agent uses for customer communication.
9. `16` contains the full business model audit and financial projections.
10. `19` is the build spec — database, state machine, policy engine, API, and observability. Read after `17` before writing any code.
11. `20` is the implementation guide — Docker, boot, seed, handlers, webhooks, policy verification, production readiness. Read after `19` when ready to make the app bootable.
12. `21` is the deployment guide — VPS setup, DNS, Nginx, SSL, first deploy, multi-domain config, backups. Read when the app is bootable locally and ready for production.
13. `22` is the niche hunting SOP — read before starting any lead generation to ensure the niche/city pair came from the ranked market database and passed validation.
14. `23` is the full workflow map — read when you need one canonical, end-to-end sequence across all SOPs and app states.
15. `24` is the ToS draft — review and host it before enabling checkout links.
16. `25` is the sender setup checklist — complete before sending any cold outreach.

## System boundary: app-lite vs CRM

- `app-lite/` is the active internal operations system of record: workflow execution, policy checks, state transitions, webhooks, jobs, and audit trail.
- `app/` is legacy reference only and should not be edited.
- A CRM, if added later, should be treated as sales engagement UI (pipeline management, rep workflows), not as the operational source of truth.
- If both are used, sync key lifecycle events only (for example: lead qualified, demo sent, paid, onboarded, cancelled) to avoid data drift.

## Key differences from a traditional web agency

| Traditional agency | This model |
|---|---|
| Human does everything | AI agent operates 24/7 |
| Demo for every prospect | Demo only for interested prospects |
| Limited by human capacity | Scales with compute |
| High marginal cost per client | Near-zero marginal cost per client |
| Linear revenue growth | Compounding revenue with fixed opex |

## Intended outcome

Validate that the AI agent can produce customer-facing output that converts, then scale to 10–50+ clients with the human operator spending 3–10 hours/week on oversight and strategy.
