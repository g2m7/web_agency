# Atlassian Connect -> Forge Takeover

Working folder for **Track 1** (see [DIRECTION.md](../DIRECTION.md)).

## What We Are Testing
Take over an existing small paid Jira or Confluence Connect plugin whose owner doesn't want to rewrite it to Forge, keep its existing installs and reviews, and own the recurring revenue.

- **Offer:** $0 upfront + **40% net revenue share for 24 months**, then 100% ours.
- **Minimum deal bar:** Verified **$500–$1,000+/mo net** (or 40+ paid teams with price upside), full code/listing ownership, clean scope (<40 hrs port).
- **Why now:** Connect support ends **Jan 31, 2027** (shutdown targeted late 2027–early 2028), and admins already see a `LEGACY` tag + yellow warning banner if no Forge migration plan is published.

## Step 1 — Mandatory Gatekeeper (Before Any Deal)
Submit a support ticket to Atlassian Marketplace Partner Support asking:
> Can an Indian registered business (Sarbani Associates) receive paid-app payouts on Atlassian Marketplace, what documents are needed, and can an existing paid Connect app be transferred to us with its installs and reviews so we can migrate it to Forge?

If Atlassian blocks India payouts or transfers -> **kill this track immediately**.

## Step 2 — Target List & Outreach (`targets.csv`)
- Pull **25–30 small paid Connect apps** (50–2,000 installs, small/indie vendor, no visible Forge plan, stale release).
- Track every app and owner in [targets.csv](targets.csv).
- Send short, plain-text emails (5 warm checks now, rest Monday morning Jan 4 in each owner's timezone).

### Outreach Template
> Subject: [App Name] Forge migration?
>
> Hi [Name],
>
> With Connect support ending Jan 31 and admins already seeing the legacy warning on [App Name], are you planning to migrate it to Forge or wind it down?
>
> If you'd rather skip the rewrite, I'd be interested in taking over the Forge port, listing, and support for $0 upfront while paying you 40% of net revenue for 24 months.
>
> Worth a 15-minute look?

*(Never claim the app shuts down on Jan 31. Never write porting code before seeing 12-month sales reports and confirming transfer/payout eligibility in writing.)*

## Kill Switch — Thu, Jan 7 (8 PM IST)
- **Pass:** 25–30 contacted, 3+ interested replies, 1+ verified revenue report ($500–$1,000+/mo net), and India payout/transfer not blocked.
- **Fail:** Stop outreach, write zero code, switch fully to [shopify-app](../shopify-app/README.md) if it passed.
