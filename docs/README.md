# Sarbaa international reboot

## Offer and workflow

Start with local-service businesses in the US, UK and Australia. The grader also accepts Canadian opt-ins. Run the website audit and show the score and up to two fixes immediately. Ask for consent, name, business and work email to unlock the remaining checks. A self-reported US, UK, Australian or Canadian location and a score below 75 qualify for a private Telegram alert. Treat contact consent and a request for a preview as separate choices.

A qualified opt-in is the first point for human sales work. Review the actual audit before replying. Build a client-specific homepage concept only after the owner requests one. Use the [post-reply delivery guide](post-reply-demo.md) for preview and launch.

Quote US$1,500–$2,500 setup with 50% before starting paid work and 50% at launch. Quote US$150/month for care, including hosting, SSL, uptime monitoring, two minor edits per month and a quarterly AI visibility check. Target 5–7 days after the deposit and required materials arrive. Confirm scope and billing in writing. Use a service invoice and an approved payment rail. Dodo's [merchant acceptance policy](https://docs.dodopayments.com/miscellaneous/merchant-acceptance) excludes custom design and development. The webhook is retained for sandbox testing or a separately approved product. Review client terms and privacy details before going live.

The optional weekly teardown is a future acquisition channel. Use confirmed public advertising evidence and public site observations. Prepare anonymous or permissioned before-and-after material for human review. Keep captions, claims and publishing under operator control. An owner reply can open a conversation, and a requested preview can start the demo workflow.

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
