# Outreach and Sales SOP

## Objective

Convert qualified bad-website prospects into paying committed retainer clients using a 2-step, agent-operated, async sales process.

## Sales philosophy

The sale should feel light, specific, and low-friction. The prospect should not need a call to understand the value. Demos are reserved for interested prospects only — not blasted to every lead. This saves compute and filters out tire-kickers before the agent invests in building a mockup.

## The 2-step sales motion

### Step 1: Hook email (agent sends to all qualified leads)

The first email does NOT include a demo. It highlights one visible issue, shows relevance, and asks one question: "Want to see a better version?"

- Keeps the email short and high-response
- No compute wasted building demos for leads that never reply
- Natural qualification — only interested prospects proceed

### Step 2: Demo + pricing email (agent sends only on positive reply)

When a prospect replies interested, the agent builds a tailored demo using the niche template + the prospect's real business content, then sends it with pricing and a payment link or invoice.

- Higher demo quality (fewer demos = more care per demo)
- Higher close rate (demo is a reward for engagement, not a cold attachment)
- Natural momentum — the prospect is already engaged

## Core sales flow

1. Agent selects a hot lead from the scored list.
2. Agent drafts a short personalized hook email highlighting one visible issue.
3. Agent sends the email.
4. Agent follows up on a fixed sequence.
5. If prospect replies interested, agent builds a demo and sends it with pricing.
6. Agent handles objections and answers questions.
7. Agent sends payment link or invoice and confirms payment.

## The first email must do three things

- Show relevance (mention their business, niche, city)
- Mention one visible issue (specific, undeniable)
- Ask one question: "Want me to show you a better version?"

## The second email (demo email) must do four things

- Deliver the demo link
- Explain what is included in the monthly-priced plan
- State the monthly rate, commitment length, and upfront commitment total clearly
- Provide a payment link or invoice as the next step

## Outreach rules

- Keep the hook email short — under 80 words.
- Mention only one or two issues.
- Do not insult the current site.
- Do not use agency buzzwords.
- Do not ask for a call in the first email.
- Do not include a demo or link in the first email.
- Do not send large attachments.
- Always end the hook email with a simple question.

## Recommended sequence

### Channel selection rule

- **Default:** email-first 2-step flow (hook email -> demo+pricing only after positive reply).
- **Fallback:** if no valid email exists but a phone number exists, use a short phone/SMS opener with the same structure (one visible issue + one question, no demo link, no pricing).
- Keep phone/SMS optional and low-pressure; do not force a call to progress a deal.
- Track phone/SMS outcomes separately from email outcomes.

### Email 1 — Hook
Purpose: show relevance, highlight one issue, ask if they want to see a better version.
No demo. No link. Just one question.

### Follow-up 1 (3–4 days later)
Purpose: brief bump, restate the issue, ask again.
Still no demo — just re-offer to show one.

### Follow-up 2 (7 days later)
Purpose: final check-in, mention the issue one more time, easy yes/no reply.

### If prospect replies "yes" or "interested"
Agent builds the demo using the niche template + their business content.
Agent sends demo email with:
- Demo link
- What is included in the plan
- Monthly rate, selected commitment term, and upfront total
- Payment link or invoice

### If prospect replies with questions or objections
Agent classifies the objection and responds using the objection handling guide below.

### If no reply
Complete the sequence and archive the lead.

## Objection handling

### If price objection
- Reframe around management + ongoing support
- Offer the lower package if available
- Do not offer discounts unless human-approved

### If they ask "Is this custom?"
- Explain that the site is adapted to their business, but built on a proven structure for faster launch and lower cost.

### If they ask for a call
- Offer a quick 5-minute phone or SMS walkthrough.
- Do not block the sale on a call — keep it optional.

### If they ask "Why should I trust you?"
- Point to the demo built with their own content.
- Keep the 6- or 12-month term, scope, and non-guarantee terms clear.
- Keep it brief and confident.

## Email infrastructure

### Sending decision

Use a dedicated sending service (Resend, SendGrid, Amazon SES, or equivalent) for real outbound cold email, including the first 20-email Phase 3 batch.

Manual vs service:

| Scenario | Decision |
|---|---|
| Drafting, review, and one-off tests to yourself | Manual is fine |
| Real prospect outreach, even small batches | Use the sending service |
| Emergency reply from a human operator | Manual inbox is fine if it continues an existing thread |
| Scaling beyond validation | Sending service required, with bounce/complaint tracking |

Do **not** send cold outreach from a personal Gmail or Workspace inbox. It creates deliverability risk, weak tracking, and account suspension risk.

The operator may manually approve every email during Phase 3, but the actual send should still go through the configured sending service.

### Domain setup

1. Register a dedicated outreach domain (e.g., `getsiteup.com` or similar — not your primary domain)
2. Configure DNS records:
   - **SPF** — authorizes the sending service
   - **DKIM** — signs outgoing mail
   - **DMARC** — policy set to `v=DMARC1; p=none` during warm-up, then `p=quarantine` after 30 days
3. Verify domain with the sending service before any emails go out
4. Use a person-style sender such as `First Name <first@outreach-domain.com>`
5. Do not use `noreply@`, `hello@`, `info@`, or other generic sender addresses for cold outreach

### Warm-up schedule

Do not send 20+ cold emails on day one. Follow a gradual warm-up:

| Days | Daily send limit | Notes |
|---|---|---|
| 1–7 | 5 emails/day | Manual review of every send |
| 8–14 | 10 emails/day | Agent sends, human spot-checks |
| 15–21 | 15 emails/day | Monitor reply rate and bounce rate |
| 22–30 | 20 emails/day | Full Phase 3 volume |
| 30+ | Scale as reply rate allows | Do not exceed 30/day on a single domain |

### Monitoring

- Use mail-tester.com to check domain reputation weekly during warm-up
- Monitor bounce rate — must stay below 5%
- Monitor spam complaint rate — must stay below 0.3%
- If either threshold is breached: **stop sending**, investigate, switch domain if needed
- Track inbox placement using a seed-list tool (e.g., GlockApps) monthly

### From-address format

- Use a real-looking name and address: `First Name` from `name@outreach-domain.com`
- Do not use `noreply@`, `hello@`, or generic addresses
- The from name should feel like a person, not a company

### Bounce and complaint handling

- Hard bounce → remove lead immediately, do not retry
- Soft bounce → retry once after 24 hours, then remove
- Spam complaint → log, stop sending to that lead, review copy for patterns if complaints cluster

## Agent guardrails for sales

The agent MUST NOT:
- Offer discounts, free months, or price reductions without human approval
- Promise scope changes or custom features outside the package
- Send a demo before the prospect expresses interest
- Respond to angry or legal-sounding messages (escalate to human)
- Make guarantees about revenue, SEO rankings, or lead volume
- Share other clients' data or demos

The agent MUST:
- Use the prospect's real business name and city in every email
- Reference a specific visible issue from the audit
- Include payment link or invoice only after interest is confirmed
- Log every interaction, reply, and objection
- Classify every reply (interested / not interested / objection / question)

## No-call operating stance

Default stance:
- Close async via email whenever possible.
- Offer a quick 5-minute call or SMS walkthrough as an option, not a requirement.
- Track whether certain niches consistently require calls — this is a signal to adjust the approach or the niche.

## Close criteria

A lead is considered closed when:
- They agree to the package in writing
- They complete payment
- Onboarding is initiated

## Deal desk rules

Before taking payment, the agent confirms:
- Chosen package
- Monthly service rate
- Initial commitment length
- Upfront commitment total
- What is included
- Expected launch timeline
- Who provides missing content if needed
- Renewal and cancellation terms

## Sales tracking fields

Track:
- Lead source
- Niche
- Date first contacted
- Follow-up count
- Reply type (none / interested / not interested / objection)
- Demo sent (yes/no and date)
- Objections raised
- Package discussed
- Closed / lost reason
- Agent confidence score on the lead

## Reasons deals are lost

Standardize reasons:
- No response
- Too expensive
- Already has provider
- Not a priority
- Wants call-heavy process
- Needs custom build outside scope
- Low trust / unclear fit
- Requested demo but did not convert

## Why the 2-step motion works

| Factor | Demo-for-everyone | Demo-on-request |
|---|---|---|
| Emails sent per batch | 100 | 100 |
| Demos built | 100 | 3–5 |
| Agent compute per lead | ~500 tokens | ~50 tokens |
| Demo quality | Generic | High (focused on interested prospect) |
| Close rate on demos | Low (cold) | High (warm lead) |
| Tire-kicker filtering | None | Built-in |
