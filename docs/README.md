# Sarbaa operating playbook

## Sole commercial direction

Work directly with owners of small custom manufacturing shops. Research Indian commercial kitchen fabricators and US food truck and concession trailer builders in parallel. The owner personally handles customer enquiries, drawings or estimates and can approve the purchase. This direction supersedes all previous sales plans. A new segment requires an explicit operator decision.

**Problem to validate:** Does the owner repeatedly chase the same missing information before preparing a quote? Test whether a short guided enquiry can collect the menu, equipment already owned, location, budget and timing in the buyer's own words. For Indian kitchens also ask about site dimensions, utilities and service volume. Let the buyer mark unknowns. The owner keeps the customer relationship and makes all design, compliance and pricing decisions.

## Qualification and sales

- Follow the [owner qualification plan](../plans/manufacturer-research/README.md). Prefer shops of roughly 2–15 people, using public evidence of recent builds and personal owner involvement. A family name, headcount, generic inbox or simple website alone proves little. Treat willingness to pay as unknown.
- Exclude agencies, subcontracting, white-label work, franchises, corporate procurement, dealer networks and intermediaries. An exhibition is a research source only. No separate campaign for exhibitors, remodelers, general website leads or app repairs.
- Keep acquisition spend at zero. Use warm introductions, invited conversations and appropriate public business channels. Prefer email or a permitted business WhatsApp or Instagram conversation. Keep discovery, approvals and delivery possible entirely in writing. Never require a call. No bulk messages, automatic outreach or restarting the retired watcher.
- Follow the simplified 4-step written loop: (1) send one plain pain-confirmation question with no pitch and no links (start with 5 manual messages to Indian commercial kitchen fabricators already in the tracker before further automation tuning; queue US builders for the week of 5 January); (2) use `sarbaa.com` (Silk homepage) plus a planned dedicated manufacturer landing page in `../sarbaa` as the trust destination; (3) after an owner confirms what they chase, ask in writing for permission to send a small private interactive preview (plus a short note or 90-second screen recording) instead of a sales call; (4) close in writing with a 4-line scope, timeline, 50/50 split and invoice.
- Ask about the last quote and what the owner had to chase. Validate frequency, time spent, current tools and budget authority before proposing work. Record public research separately from opted-in clients. Respect declines and permanent opt-outs.
- For a requested private concept, follow the [delivery guide](post-reply-demo.md). Keep client data isolated. Obtain human review before sharing or launching. Never promise revenue, rankings, leads or conversions.

## Commercial terms

The standard website package covers Home, Services and Work, a tested guided quote form, click-to-call and one consolidated revision round. If validated owner replies show they want the guided pre-quote intake flow without a full 3-page site rebuild, scope a standalone guided quote intake workflow instead under operator-approved written terms. Custom software, pricing rules, 3D, CAD and integrations require separate approval. Keep pricing and scope in writing. No unauthorized discounts, free months or extras.

| Market | Website setup | Care |
|---|---|---|
| India | ₹50,000 | Bill annually. Confirm the fee with the operator before quoting. |
| US | US$2,000 standard within US$1,500–$2,500 | US$150/month |

Collect 50% of setup before starting paid work and 50% at launch. For India that is ₹25,000 per instalment. Care includes hosting, SSL, uptime monitoring, two minor edits per month and a quarterly AI visibility check. Target 5–7 days after the deposit and required materials arrive. Confirm scope and billing in writing. Use a service invoice and an approved payment rail. Dodo's [merchant acceptance policy](https://docs.dodopayments.com/miscellaneous/merchant-acceptance) excludes custom design and development. The webhook is retained for sandbox testing or a separately approved product. Review client terms and privacy details before going live.

## Existing infrastructure

The grader, generated city pages, older demos and research are retained for maintenance only. An audit score does not qualify an owner for this pilot. Keep opt-in and preview requests separate. The following technical notes do not authorize a deployment.

## Run locally

| Directory | Commands |
| --- | --- |
| `app-lite/` | `bun install`, `bun run dev` |
| `sarbaa_landing/` | `bun install`, `bun run dev` |

The API uses port 3006 and SQLite at `app-lite/data/agency.db` by default. The site uses port 5173. Use a disposable database during testing by setting `DATABASE_PATH`. The grader stores opted-in requests even when Telegram is unavailable. With an internal key, review records through `GET /api/leads` using the `x-api-key` header. Qualified records with `auditData.alerted` false need operator review if delivery failed. A repeated opt-in can retry a failed alert.

The audit checks HTTPS, sampled broken navigation links, viewport, basic search indexing signals, server response time, tap-to-call and enquiry links. The server timing is a proxy for performance. Live assistant recommendations and rendered mobile load need separate measurement. The legacy Python visibility tool recorded supplied assistant responses. For a quarterly check, record the dated assistant query, sources and actual response before describing a result.

## Publish

1. Deploy the Bun API on an eligible free host with a durable SQLite volume, for example a free Oracle instance if available. Serve it over HTTPS, set `GRADER_ORIGIN` to the exact public site origin, and set a private `API_KEY_INTERNAL` and `GRADER_SIGNING_KEY`. Put a rate limit on the public grader routes at the edge. Keep internal API access restricted. Back up the SQLite data directory.
2. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` on the API. Use a private operator chat and verify one consented test opt-in in the target market. Supply the operator's contact and retention details in the privacy notice before accepting public submissions.
3. Build the static site on [Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/) with `cd sarbaa_landing && bun install --frozen-lockfile && bun run build` from the repo root and publish `sarbaa_landing/build`. Set `VITE_GRADER_API` to the HTTPS API origin and `VITE_SITE_URL` to the site origin at build time. The build reads the market assets from the repo root and produces 250 city/industry pages and a sitemap. Review pages for distinct local usefulness before submitting the sitemap in Search Console.
4. Test an invoice and reconcile its paid deposit against the quoted amount. If sandbox-testing Dodo, set `DODO_WEBHOOK_SECRET`, register `/webhooks/dodo` for payment events, and include the existing client ID in payment metadata under `client_id`. Verify the event is stored against that client. Payment events never release a launch.

The old playbook, contact exports, cold-outreach pipeline and bundled project skills were retired from the working tree. The market scorecard and template assembler remain in use.
