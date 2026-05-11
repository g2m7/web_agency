# Website Audit Rubric

## Purpose

This rubric makes lead qualification and outreach specific. It prevents vague pitches like “your site could be better” and replaces them with sharp, visible issues.

The audit is meant to be automated first, then spot-checked by a human. The agent should be able to open a business website, collect objective signals, score the opportunity, and produce one plain-English outreach angle.

## What separates a good site from a bad site

A **good site** makes it easy for a local buyer to trust the business and take action:

- Loads without errors on HTTPS
- Works cleanly on mobile
- Shows a phone number, quote button, booking button, or contact path near the top
- Explains core services clearly
- Shows real trust proof: reviews, testimonials, before/after work, gallery, licenses, team, service area, or guarantees that the business already publicly claims
- Looks current enough that the business feels credible
- Has no obvious broken links, dead pages, unreadable text, or layout problems

A **bad site** creates visible friction before the buyer can contact the business:

- No website, broken site, expired domain, security warning, or parked page
- Slow mobile load or heavy images that block the first screen
- Phone number or CTA is buried, missing, or hard to tap
- Text is tiny, crowded, overlapping, or horizontally scrolls on mobile
- Homepage looks outdated, generic, abandoned, or made from a weak template
- Services are unclear, thin, or mixed together without structure
- Few or no trust signals despite strong Google reviews
- Contact form is hard to find, broken, or the only contact path

The best outreach targets are not always the worst websites. The best targets are businesses with visible website weakness, real local demand, valid contact information, and enough credibility that a better website could plausibly help them convert more buyers.

## Automated scouting pass

For each scraped lead with a website URL, the agent should run a browser-based audit and save the results to the lead record.

Minimum automated checks:

- **Reachability:** page loads, final URL, HTTP status, HTTPS/security warning, timeout, parked-domain or under-construction signals.
- **Mobile viewport:** screenshot at mobile size, horizontal overflow, tiny text, overlapping elements, tap target problems, sticky or visible call/quote action.
- **Desktop viewport:** screenshot at desktop size, above-the-fold CTA, visible phone number, obvious service framing, visual polish.
- **Performance proxy:** load time, page size where available, number of requests, large images, console errors.
- **Conversion path:** visible phone, email, contact form, quote button, booking link, contact page, CTA above the fold.
- **Trust proof:** reviews/testimonials, rating snippets, gallery, before/after work, certifications/licenses, years in business, service area, real team/location details.
- **Content depth:** core services, location/service area, FAQs, process/pricing/package clarity where appropriate, stale dates or old promotions.
- **Technical hygiene:** title/meta presence, broken obvious navigation links, noindex signals, mixed content, obvious template/default text.
- **Business fit:** good Maps reviews but weak site, owner-operated/local feel, non-franchise, not an agency/marketing company, not already polished.

Leads without a website are marked as weak, but they are not automatically high priority. They still need a usable contact path and a believable outreach angle.

## Scoring categories

Use a 0–2 scale for each category:

- 0 = acceptable
- 1 = weak
- 2 = clearly bad

## Audit categories

### Mobile experience
- Layout breaks on phone
- Text too small
- Buttons hard to tap
- Navigation difficult on mobile

### Speed and responsiveness
- Slow first load
- Heavy images
- Cluttered homepage
- Delayed interaction

### Trust and credibility
- Outdated look
- Poor-quality images
- Missing testimonials or reviews
- No visible trust indicators
- Broken SSL or security warnings

### Conversion structure
- No strong CTA
- Contact form hard to find
- Phone number buried
- No service-area clarity
- Weak offer framing

### Content quality
- Thin copy
- Old promotions or stale details
- Grammar issues
- Missing service explanations
- Missing FAQs

### Information architecture
- Confusing navigation
- Important pages missing
- Repetitive layout blocks
- No logical page hierarchy

### Business fit signals
- Good reviews but weak site
- Strong service business with poor digital polish
- Multiple services that can be organized better
- Evidence that a better site could improve lead handling

## Automated opportunity scoring

The browser audit should calculate both:

- `audit_score`: normalized 0-10 score stored on the lead.
- `opportunity_score`: 0-100 score stored inside `audit_data`.

Use this weighting for `opportunity_score`:

| Area | Max points | What earns points |
|---|---:|---|
| Mobile friction | 20 | Broken layout, tiny text, hard taps, mobile CTA missing |
| Conversion friction | 20 | Phone/quote/contact path hidden, weak CTA, form-only path |
| Trust gap | 15 | Few trust signals despite reviews, no gallery, no real local proof |
| Content/service clarity | 15 | Thin service copy, unclear service area, missing key pages |
| Performance/technical issues | 15 | Slow load, broken links, errors, HTTP/SSL/domain problems |
| Design credibility gap | 10 | Outdated, generic, cluttered, poor visual hierarchy |
| Business fit | 5 | Local service business with enough credibility and likely budget |

Then store `audit_score = opportunity_score / 10`, rounded to one decimal.

Important distinction:

- `audit_score >= 4`: counts as a weak site for pair-level weak-site rate.
- `audit_score >= 6`: strong enough website pain for outreach consideration.
- `audit_score < 4`: usually not enough visible pain unless another issue is unusually clear.

## Scoring normalization

Raw scores sum across 7 categories (max raw = 14). For lead scoring and pipeline use, **normalize to a 0–10 scale**: `normalized_score = (raw_score / 14) × 10`, rounded to one decimal.

This normalized score feeds directly into the prospect scoring formula in SOP 03 and the lead priority tiers:
- Hot: 7–10
- Warm: 4–6
- Low: 0–3

For automated audits, prefer the weighted `opportunity_score` method above. The 7-category manual score remains the human review fallback.

## Outreach readiness decision

Website score alone does not approve a lead for outreach. The agent should classify each audited lead:

| Decision | Criteria |
|---|---|
| `approved_for_hook` | Valid email or approved contact path, `audit_score >= 6`, one clearly visible issue, not polished/franchise/agency, no major guardrail risk |
| `needs_human_review` | `audit_score` 4-5.9, risky/generic email, uncertain franchise/ownership, or issue is real but not easy to explain |
| `reject` | Strong modern site, no useful contact path, no visible issue, closed business, agency/competitor, heavy franchise/corporate site, or outreach angle would be weak |

The hook email should use only one issue. It should sound casual and specific, for example:

- “I noticed the phone/quote action is pretty hard to find on mobile.”
- “Your reviews are strong, but the site does not show much proof of the work before someone contacts you.”
- “The service pages are a bit thin, so a visitor may not quickly know what to book.”

Do not mention internal scores, audit tooling, Lighthouse results, or technical jargon in cold outreach.

## Red-flag findings to mention in outreach

Use only one or two of these per email:

- Site breaks on mobile
- No clear CTA above the fold
- Homepage feels outdated or cluttered
- No clear service structure
- Weak trust signals despite strong reviews
- Website likely losing mobile visitors
- Contact path is harder than it should be

## Audit output format

For each lead, the agent records:

- Numeric score
- Top 3 issues
- One sentence explaining why the issue matters commercially
- One sentence describing how the new version improves it
- Lead priority tier (hot / warm / low)

The human operator periodically reviews agent audit quality to ensure scoring accuracy and commercial language quality.

Automated audits should save this structured shape inside `audit_data`:

```json
{
  "auditVersion": "site-audit-v1",
  "opportunityScore": 72,
  "auditScore": 7.2,
  "decision": "approved_for_hook",
  "topIssue": "Phone and quote action are hard to find on mobile.",
  "issues": [
    {
      "category": "conversion",
      "severity": 2,
      "evidence": "No visible phone or quote CTA in the first mobile viewport.",
      "businessImpact": "Mobile visitors may leave before contacting the business."
    }
  ],
  "metrics": {
    "loads": true,
    "https": true,
    "mobileOverflow": false,
    "phoneAboveFold": false,
    "ctaAboveFold": false,
    "contactFormFound": true,
    "trustProofFound": true,
    "loadTimeMs": 3200
  },
  "screenshots": {
    "mobile": "path-or-artifact-id",
    "desktop": "path-or-artifact-id"
  },
  "outreachLine": "I noticed the quote/contact action is hard to find on mobile.",
  "reviewedAt": "2026-05-11T00:00:00.000Z"
}
```

The stored `outreachLine` is a draft only. A human still reviews outreach before sending.

## Commercial translation rule

Every technical problem must be translated into business language.

Examples:

- “Mobile layout breaks” becomes “people searching on their phone may leave before contacting you.”
- “No CTA hierarchy” becomes “the site does not direct visitors toward calling or booking.”
- “Outdated design” becomes “the site can make a legitimate business look less credible than it is.”

## Good outreach issue selection

Pick issues that are:

- Visibly true
- Easy to explain
- Hard for the prospect to deny
- Directly tied to trust or conversions

## Bad outreach issue selection

Avoid leading with:

- Highly technical jargon
- Minor accessibility tweaks
- Deep SEO points in the first message
- Anything that requires a long explanation

## Automation implementation notes

The app should eventually implement a dedicated `site_audit` job or script that:

1. Selects leads with website URLs, valid/risky emails, and no recent audit.
2. Opens each site with a real browser engine.
3. Captures mobile and desktop screenshots.
4. Runs the automated checks above.
5. Writes `audit_score` and `audit_data` on the lead.
6. Updates pair-level `validation_weak_pct` from audited leads, not from the old no-website proxy.
7. Exports an outreach shortlist ordered by valid email, audit score, and issue clarity.

First implementation target: run the audit only on the current best pair, `auto detailing / Port St. Lucie, FL`, then expand once the scoring quality is checked.
