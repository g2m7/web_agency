# Sender Setup Checklist

## Objective

Ensure outreach does not start from a personal mailbox or unverified domain. The launch-stage strategy is: human reviews every draft, but real cold outreach sends through a verified sending service using a dedicated outreach domain and person-style sender.

## Launch-stage sending strategy

| Aspect | Requirement |
|---|---|
| Sending channel | Verified sending service (not personal Gmail/Workspace) |
| Sender identity | Person-style name (e.g., "Alex from [Agency]") |
| Outreach domain | Dedicated domain or subdomain for outreach |
| Review gate | Human reviews every draft before send |
| Batch size | Start at 20 emails per batch, max 50/day during warmup |

## DNS and authentication setup

Before sending the first email, verify all of the following are configured:

### 1. Outreach domain or subdomain

- [ ] Dedicated domain or subdomain registered (e.g., `outreach.youragency.com` or a separate domain)
- [ ] MX records point to the sending service
- [ ] Domain is NOT the primary business domain (protects main domain reputation)

### 2. SPF (Sender Policy Framework)

- [ ] SPF record published in DNS for the outreach domain
- [ ] SPF includes only the sending service's IPs
- [ ] SPF record passes validation (check with `dig TXT outreach.youragency.com`)

### 3. DKIM (DomainKeys Identified Mail)

- [ ] DKIM public key published in DNS for the outreach domain
- [ ] Sending service signs outgoing emails with the matching private key
- [ ] DKIM passes validation on a test send (check headers or use mail-tester.com)

### 4. DMARC (Domain-based Message Authentication, Reporting & Conformance)

- [ ] DMARC record published with policy `none` or `quarantine` for warmup
- [ ] DMARC reporting address configured to receive aggregate reports
- [ ] Plan to move to `reject` policy after warmup period

### 5. Bounce handling

- [ ] Sending service handles hard bounces automatically
- [ ] Hard-bounced addresses are suppressed from future sends
- [ ] Soft bounce retry policy is configured (default is usually acceptable)

### 6. Suppression list

- [ ] Unsubscribe requests are automatically added to suppression list
- [ ] Manual suppression entries can be added (for complaints, bounces, do-not-contact)
- [ ] Suppression list is checked before every send

## CAN-SPAM compliance

Every outbound email must include:

- [ ] Truthful sender name and from address
- [ ] Accurate subject line (no misleading urgency or implied relationship)
- [ ] Physical mailing address in footer (virtual office is acceptable)
- [ ] Working opt-out mechanism ("Reply STOP to unsubscribe" or link)
- [ ] Opt-out requests honored within 10 business days

## Daily volume warmup

| Day | Max emails |
|---|---|
| 1–3 | 5/day |
| 4–7 | 10/day |
| 8–14 | 20/day |
| 15–21 | 30/day |
| 22+ | 50/day (max for validation stage) |

Do not exceed 50 emails/day during the validation stage. Volume increases only after the first 3 paying clients exist and sender reputation is stable.

## Pre-send checklist (run before every batch)

- [ ] Target pair is approved (score >= 70 or documented human exception)
- [ ] All drafts reviewed and approved by human operator
- [ ] Every email includes CAN-SPAM footer with physical address
- [ ] Every email has working opt-out mechanism
- [ ] No demo links, pricing, or guarantees in hook emails
- [ ] No email exceeds 80 words before footer
- [ ] Suppression list is current
- [ ] Sending service is not flagged for deliverability issues
- [ ] Batch size within daily warmup limit
- [ ] Sending domain SPF, DKIM, and DMARC all pass validation

## Stop conditions

Immediately pause sending and escalate to human operator if any of these occur:

| Condition | Action |
|---|---|
| Angry or hostile reply | Stop. Human handles. Do not auto-respond. |
| Legal threat | Stop. Human handles immediately. |
| Spam complaint rate > 0.5% | Pause all sending. Investigate list quality and targeting. |
| Unusual bounce rate > 10% | Pause. Check domain authentication and list quality. |
| Reply rate < 2% after 40+ sends | Pause. Review targeting and hook angle before continuing. |
| Sending service flags account | Stop. Resolve before resuming. |

## Human escalation

Per `docs/13-Risk-Register.md` and `docs/15-Templates.md`:

- Legal threats and angry messages are **never** handled by the agent
- The agent escalates these to a human operator immediately
- No auto-response is sent to legal or hostile messages
- All escalation events are logged in `interactions` with `reply_classification = 'escalation'`

## Recommended sending services

Provider-neutral requirements for selecting a service:

- Supports custom domain authentication (SPF, DKIM, DMARC)
- Provides suppression list management
- Provides bounce handling and reporting
- Supports person-style sender (not just company name)
- CAN-SPAM compliant by default (footer, opt-out)
- Delivers analytics: open rate, reply rate, bounce rate, complaint rate

The operator should evaluate Resend, Mailgun, Postmark, or similar services against these criteria before the first send.
