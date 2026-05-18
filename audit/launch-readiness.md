# Launch Readiness Audit

**Date:** 2026-05-07
**Actual app phase:** 2 (`system_config.current_phase = 2`)
**Readiness target:** Phase 3 controlled validation batch
**Objective:** Identify what must be true before running a controlled outreach batch, building demos on reply, and converting to paying clients.

---

## 1. Proposed Manual Flow

```
┌─────────────────────────────────────────────────────────────┐
│  OUTREACH (controlled, 20 emails)                           │
│  Pick one approved/template-backed city+niche pair          │
│  Human approves each hook → send via verified email service │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    lead replies "yes"
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│  BUILD DEMO (~10 min)                                       │
│  Edit content.json with real business data                  │
│  → bun run build → rsync out/ to VPS                        │
│  → Send preview URL                                         │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    lead says "I want it"
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│  CONVERT                                                    │
│  Send approved payment link/invoice → they pay              │
│  → Send welcome/intake email (template in docs/15)          │
│  → Collect real assets (logo, photos, copy, testimonials)   │
│  → Rebuild site with real data                              │
│  → Deploy to their domain on VPS                            │
│  → Create Nginx server block + Certbot SSL                  │
│  → They're live                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. What's Ready

### Template System ✅

| Component | Status | Location |
|-----------|--------|----------|
| Block library (72 blocks) | ✅ Built | `templates/src/components/blocks/` |
| 8 style presets | ✅ Built | `templates/` |
| 5 niche content packs | ✅ Built | `templates/data/niches/` |
| 5 niche page configs | ✅ Built | `templates/src/lib/niche-configs.ts` |
| Content swap mechanism | ✅ Built | `templates/src/lib/content.ts` |
| Demo preview routes | ✅ Built | `templates/src/app/demo/[niche]/` |
| Static export (`bun run build`) | ✅ Passing | 11 pages, 0 errors |

### Niche Coverage

| Niche | Content Pack | Page Config | Hook Email Template |
|-------|:-----------:|:-----------:|:-------------------:|
| HVAC | ✅ | ✅ | ✅ |
| Pool Services | ✅ | ✅ | ✅ |
| Auto Detailing | ✅ | ✅ | ✅ |
| Chiropractor | ✅ | ✅ | ✅ |
| Dog Grooming | ✅ | ✅ | ✅ |

### Lead Data ✅

- 100 leads with emails in local `app-lite/data/agency.db` as of 2026-05-07
- Niche discovery pipeline operational
- Email enrichment working

**Caution:** current DB approved pairs do not match the 5 template niches and are below the documented >=70 approval threshold. Clean up target-pair approval before the first batch.

### Operations Platform ✅

- `app-lite` typecheck: 0 errors
- `app-lite` tests: 112/112 passing
- VPS deploy service rewritten (was Cloudflare, now local file copy + Nginx)
- Dashboard operational at `/`

### Documentation ✅

- SOPs complete (docs 01-24, including ToS draft)
- Hook email templates exist (docs/15)
- Welcome/intake email template exists (docs/15)
- CAN-SPAM footer template exists (docs/15)

---

## 3. What's Missing

### 3.1 Payment Collection — BLOCKER

**Status:** Not set up
**Impact:** Someone says "yes I want it" and there's nowhere to send them.

**What's needed:**
- [ ] Service-friendly payment provider confirmed (Razorpay International primary; Stripe/PayPal/Wise fallback)
- [ ] International payments enabled and tested
- [ ] Payment links, invoices, or checkout pages configured for 6- and 12-month terms:
  - Starter: $79/mo equivalent, prepaid for selected term
  - Growth: $129/mo equivalent, prepaid for selected term
  - Pro: $249/mo equivalent, prepaid for selected term
- [ ] Payment links generated (one per package/term)
- [ ] Checkout/payment links stored in system config (`system_config.checkout_links`; legacy `dodo_checkout_links` auto-migrated)
- [ ] Terms of Service reviewed, hosted, and linked from checkout/payment page or invoice notes (`docs/24-Terms-of-Service.md`)

**Time to set up:** ~2 hours
**Docs reference:** `docs/10-Payments-Billing-SOP.md`, `docs/24-Terms-of-Service.md`

---

### 3.2 Sending Infrastructure — BLOCKER

**Status:** No verified sending domain
**Impact:** Cold outreach without a verified sending setup risks poor deliverability, missing tracking, and account suspension.

**What's needed:**
- [ ] Dedicated outreach domain registered or selected
- [ ] Person-style sender configured (e.g., `first@outreach-domain.com`; avoid `hello@`, `info@`, `noreply@`)
- [ ] Resend/SendGrid/SES or equivalent sender configured
- [ ] SPF, DKIM, DMARC records configured
- [ ] Warm up the sending address before batch sends
- [ ] CAN-SPAM footer on every outbound email:
  - Physical address
  - Unsubscribe mechanism
  - Honest subject lines

**Manual vs service decision:** human manually reviews Phase 3 emails; the actual sends still go through the verified sending service. Personal Gmail/Workspace is for internal tests or human replies in existing threads, not cold outreach.

**Time to set up:** ~1 hour + warmup
**Docs reference:** `docs/06-Outreach-Sales-SOP.md`, `docs/11-Compliance-Records-SOP.md`, `docs/15-Templates.md`

---

### 3.3 VPS Preview Hosting — BLOCKER

**Status:** VPS exists but no preview site config
**Impact:** Can't send a preview URL to interested leads.

**What's needed:**
- [ ] Choose preview URL pattern:
  - **Option A:** Subdomain per client → `client-slug.preview.agencydomain.com` (needs wildcard DNS or per-client A record)
  - **Option B:** Path-based → `agencydomain.com/previews/client-slug/` (zero DNS config, just an Nginx location block)
- [ ] Create preview directory on VPS: `mkdir -p /var/www/previews`
- [ ] Create Nginx config for serving previews
- [ ] Test: build → rsync → visit URL

**Option B Nginx config (simplest):**
```nginx
location /previews/ {
    alias /var/www/previews/;
    try_files $uri $uri/ $uri/index.html =404;
}
```

**Time to set up:** ~30 min
**Docs reference:** `docs/08-Delivery-Operations-SOP.md`, `docs/21-Deployment-Guide.md`

---

### 3.4 First Deploy Test — NOT DONE

**Status:** Never deployed a static export to VPS
**Impact:** Unknown friction in the build → deploy pipeline.

**What's needed:**
- [ ] Build a demo locally: `cd templates && bun run build`
- [ ] Copy `out/` to VPS: `rsync -avz out/ user@vps:/var/www/previews/test-demo/`
- [ ] Visit the preview URL and verify the site loads
- [ ] Verify images, fonts, navigation all work

**Time:** ~15 min

---

### 3.5 Target Pair Cleanup — GAP

**Status:** DB-approved pairs do not match the template-backed launch niches
**Impact:** First outreach batch could target leads that cannot receive a fast, credible demo.

**What's needed:**
- [ ] Pick one template-backed city+niche pair for the first sprint
- [ ] Confirm it meets the >=70 scorecard threshold or manually document the exception
- [ ] Ensure 20 reachable leads exist for that same niche before sending
- [ ] If one city is short, add a nearby/similar city in the same niche before switching niches

**Time:** ~30-60 min

---

## 4. What's NOT Needed Right Now

These are scale items. Do not build more automation until controlled validation proves the loop works.

| Item | Phase | Why not now |
|------|-------|-------------|
| Further `demo_build` automation | 4 | Basic job is already wired; manual demo builds are acceptable for the first batch |
| More state machine automation | 4 | Current state machine can track the basics; first batch needs operator control |
| Chatbot integration | 5 | Post-launch add-on, not needed for sale |
| GA4 automation | 5 | Inject manually per site for now |
| Monthly report generation | 5 | No clients yet |
| High-volume outreach automation | 4 | Verified sender is needed now, but bulk automation waits |
| app-lite automation pipeline | 4+ | The whole engine is for scaling what works |

---

## 5. The Conversion Gap

The biggest risk isn't technical — it's the gap between "I like the demo" and "I'm a paying client."

### What happens after they say yes

```
Day 0:  They say "I want it"
        → You send payment link/invoice + plan comparison
        → They pick a plan and pay

Day 1:  Payment confirmed
        → You send welcome email + intake form (docs/15)
        → Intake asks for: logo, photos, services list,
          testimonials, preferred colors, domain preference

Day 1-14: Waiting for assets
          → This is the bottleneck
          → Most small businesses are slow to gather materials
          → After 72 hours with no response: build from public
            data (Google listing, existing website screenshots)

Day 14+: Assets received (or timeout)
         → Swap real data into content.json
         → Rebuild and deploy to their domain
         → Create Nginx server block + SSL
         → Send "your site is live" email
```

### Key decisions still needed

1. **Who buys the domain?**
   - Client-owned (preferred, per docs/08): client buys domain, you give DNS instructions
   - Agency-registered: you buy on their behalf, adds complexity

2. **What plan to push?**
   - Starter ($79/mo) for validation — lowest friction
   - Growth ($129/mo) if you want better unit economics

3. **What if they want changes before paying?**
   - Don't do free revisions on the demo
   - "This is a preview of what your site will look like — once you're onboarded we customize everything with your real branding"

4. **Which outreach target is best?**
   - Best strategy: run the first 20 emails against one city+niche pair, not 2-3 unrelated niches.
   - Use a template-backed niche where you can produce a credible demo quickly.
   - If one city does not have 20 good email leads, expand to a second nearby/similar city in the same niche before changing niches.
   - Do not use currently approved DB pairs unless they are re-scored or manually approved against the >=70 scorecard threshold.

---

## 6. Minimum Launch Checklist

**Setup plus sender warmup. Then you can run the loop.**

| # | Task | Est. Time | Status |
|---|------|-----------|--------|
| 1 | Outreach domain + sender service + SPF/DKIM/DMARC | 1 hr | ❓ |
| 2 | Warm up sending email | Days | ❓ |
| 3 | Razorpay International or approved PSP + 3 plan payment links | 2 hr | ❓ |
| 3a | Host and link Terms of Service | 30 min | Draft exists in docs/24 |
| 4 | VPS: create `/var/www/previews/`, add Nginx location block | 30 min | ❓ |
| 5 | First deploy test: build → rsync → verify URL | 15 min | ❓ |
| 6 | Pick target city+niche pair and confirm score/exception | 30-60 min | Needs cleanup |
| 7 | Select 20 reachable leads from that same pair | 30 min | Needs cleanup |
| 8 | Human-review and send batch 1 through email service | 1 hr | Templates ready |
| 9 | Wait for replies | Days | — |
| 10 | On "yes": edit JSON → build → rsync → send URL | 10 min/lead | Ready |
| 11 | On "I want it": send checkout/payment link | 1 min | Needs approved PSP (#3) |
| 12 | On payment: send intake, collect assets | Async | Template ready |
| 13 | On assets: rebuild with real data → go live | 30 min | Ready |

---

## 7. Risk Register (Manual Phase)

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Hook emails land in spam | High if no warmup | Wasted batch | Warm up domain 3-5 days first |
| Zero replies from 20 emails | Medium | No validation data | Try different niches, adjust hook copy |
| Lead says yes but never pays | Medium | Wasted demo build time | 10 min cost is acceptable at this scale |
| Client pays but never sends assets | High | Stuck onboarding | Build from public data after 72 hr (per SOP 07) |
| VPS goes down during demo review | Low | Lost opportunity | Basic uptime monitoring |
| Manual process doesn't scale past 5 clients | Certain | | That's when you automate — not before |

---

## 8. Success Criteria

Before investing in automation (Phase 4), validate these manually:

| Metric | Target | How to measure |
|--------|--------|----------------|
| Hook email reply rate | > 5% (1 out of 20) | Count replies / emails sent |
| Demo → checkout conversion | > 20% | Count checkouts / demos sent |
| Time to build a demo | < 15 min | Stopwatch yourself |
| Time to go live (after assets received) | < 1 hour | Stopwatch yourself |
| First paying client | 1 | Just one proves the model |

**If you get 1 paying client from 20 hook emails, the model is validated and worth automating.**
