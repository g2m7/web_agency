# Payments and Billing SOP

## Objective

Collect prepaid committed retainer revenue with minimal friction while preserving clean records and predictable account status.

## Current payment stance

The managed website retainer is a service business. Dodo, Polar, and Paddle should be treated as unavailable for this offer unless the offer is materially repackaged and explicitly approved by the provider.

For validation, use a service-friendly payment service provider first:

1. **Primary path:** Razorpay International Payment Links or Invoices if international payments are approved on the account.
2. **Subscription path:** Razorpay Subscriptions only after confirming international recurring cards are supported for this account and service category.
3. **Fallback path:** Stripe Billing, PayPal Business, Wise Business invoice, or bank transfer if Razorpay blocks international collection.

Do not promise automatic renewal or monthly auto-debit until the selected provider supports recurring international payments for this business category. For the first clients, sell a prepaid 6- or 12-month commitment and collect the selected commitment amount upfront by payment link, invoice, or bank transfer.

## Why this matters operationally

A hosted checkout, invoice, or payment-link flow reduces the amount of billing infrastructure the business must build during validation. Prepaid commitments keep the focus on offer, close rate, onboarding speed, and retention rather than on early payment automation.

The AI agent monitors billing states, sends approved payment links, and handles routine billing interactions. The human operator handles provider setup, bank account configuration, export/compliance paperwork, and any billing disputes the agent cannot resolve.

## Billing structure

- Monthly price presented as the service rate
- 6-month or 12-month commitment collected upfront
- Auto-renew enabled only if the provider supports recurring international payments for this account and the client accepts it in writing
- One payment record per committed term
- One active plan per client unless there is an approved add-on structure

## Billing states

Track each account in one of these states:

- Pending payment
- Active
- Payment failed
- Grace period
- Suspended
- Cancelled

## Basic billing workflow

1. Prospect agrees to plan (agent confirms scope).
2. Agent sends the correct hosted checkout link, invoice, or payment link for the selected commitment.
3. Payment succeeds for the committed term.
4. Agent marks account as Active.
5. Agent triggers onboarding.
6. Agent tracks the term end date and sends renewal reminders before the committed term ends.

## Failed payment workflow

1. Renewal payment is due or a renewal attempt fails.
2. Agent sends a brief notice automatically.
3. Agent sends the approved renewal payment link or invoice.
4. If unresolved, agent enters grace period after the committed term ends.
5. Agent suspends nonessential work after the grace period.
6. Agent alerts the human operator if the client does not respond.
7. Agent cancels or reactivates based on final payment outcome.

## Billing rules

- No launch without successful first payment unless intentionally waived.
- Do not continue unmanaged support on delinquent accounts.
- Document all exceptions in writing.
- Keep package and price tied to the invoice record.

## Customer self-service

A subscription platform with customer portal capability can reduce manual billing workload by allowing subscription management and card updates without direct operator intervention. If the validation-stage provider does not support self-service subscriptions, track renewal dates manually and send 6- or 12-month renewal payment links/invoices.

## Plan management

Define clear rules for:

- Upgrades
- Downgrades
- Mid-cycle changes
- Add-on billing
- Cancellation effective date

## Recommended records per client

Store:

- Plan name
- Price
- Commitment length
- Upfront commitment total
- Checkout/payment link or invoice used
- Subscription ID, invoice ID, or transfer reference
- Payment dates
- Renewal status
- Failed payment notes
- Cancellation date if any

## Terms of Service

A lightweight Terms of Service page must be linked from every checkout, payment link, invoice, or payment page. This protects against disputes and sets clear expectations.

Canonical draft: `docs/24-Terms-of-Service.md`.

### Required sections
1. **Scope of service** — what each package includes (reference doc 02)
2. **Cancellation terms** — client may stop future renewal after the initial committed term
3. **Refund policy** — no refunds for delivered work; prepaid service runs until the end of the committed term unless a written exception is granted
4. **Content ownership** — client owns their content; agency retains template/framework rights
5. **Site ownership on cancellation** — client receives content export; hosting ends after 7-day grace period; client-owned domains transfer with client
6. **Limitation of liability** — service provided as-is; no guarantees of revenue, SEO rankings, or lead volume
7. **Disputes** — handled via email; escalated to human operator

### Implementation
- Review and adapt `docs/24-Terms-of-Service.md` before first checkout goes live
- Host the ToS as a static page (e.g., `https://your-agency-domain.com/terms/` or `terms.your-agency-domain.com`)
- Reference the ToS URL in the checkout/payment page settings or invoice notes
- Agent includes a link to the ToS in the welcome email
- Any legal edits must preserve the business guardrails: no revenue/SEO/lead guarantees, no unlimited revisions, no unpaid launch, clear cancellation terms, and strict data isolation

## Transition rule for later

Once the business proves retention and scale, billing can later move to a different setup if that improves economics. The likely long-term path is Stripe Billing or another service-friendly PSP after entity, tax, and compliance setup are clean. The validation stage should prioritize fast, legitimate collection and clean records over perfect payment automation.
