# Direction (2027-01-01)

## Goal
Build a **100% remote software product** with **small, predictable, long-term MRR** ($1k–$5k/mo compounding).

- **No freelancing, no agency, no local door-to-door sales.**
- **Existing full-time products stay untouched and running:** `GS Face`, `ToluBhai`, and `GardenSuite` (`../sarbaa`).
- **Fail-fast rule:** Validate both bets in parallel for **7 days with zero code** (~7–8 hours total). **Build only ONE** — kill the other as soon as one clears its commercial gate.

---

## The Two Parallel Bets

| | Track 1: `atlassian-forge/` | Track 2: `shopify-app/` |
|---|---|---|
| **What** | Take over a small paid Jira/Confluence Connect plugin facing Atlassian's Connect retirement, port it to Forge, and own the listing + code. | Build one narrow Shopify App Store add-on catching silent money leaks (starting angle: paid ads sending clicks to sold-out products). |
| **Deal / Price** | $0 upfront to owner + **40% net revenue share for 24 months**; 100% yours after. | **$19–$29/mo locked founding price** for the first 10 stores (no free-for-life). |
| **Platform Fees** | **0%** on first $1M cumulative Forge revenue. | **0%** on first $1M lifetime revenue (+ 2.9% processing, $19 registration). Shopify requires **10 paid installs** before listing a 2nd app. |
| **Real FOMO Angle** | Connect support ends **Jan 31, 2027** (full shutdown late 2027–early 2028) and admins already see a `LEGACY` tag + yellow warning banner when no Forge plan exists. Sell relief + saving revenue. | Silent ad-spend bleed while the owner sleeps + locked founding price for first 10 stores. Never use fake timers or invented stats. |
| **Priority** | **First claim** if India payouts + transfer clear and verified revenue is real. | **Live backup** (wins immediately if Atlassian blocks or misses gate). |

---

## Hard Kill Switch — Thursday, Jan 7, 2027 (8 PM IST)

Do not build on friendly replies. Judge only on **commercial commitment**:

- **Atlassian (`atlassian-forge/`) passes if ALL are true:**
  1. 25–30 owners contacted, 3+ substantive replies.
  2. 1+ owner shares a verified sales report (**$500–$1,000+/mo net**) on a clean, rewritable app (<40 hrs port).
  3. Atlassian has not ruled out India / Sarbani Associates payouts or app transfers.
- **Shopify (`shopify-app/`) passes if ALL are true:**
  1. 20–30 merchants reached, 5–10 confirm the same costly bleed.
  2. 3+ commit in writing to install at **$19–$29/mo**.

### Decision Rule
- **Both pass** → Pick **Atlassian**, kill Shopify that night.
- **Only one passes** → Build the winner, kill the other.
- **Neither passes** → Kill both. Zero code wasted.

---

## Guardrails
- **Zero code before Jan 7** (no repos, no landing pages, no internal tool tweaks).
- **Never lie about deadlines** (Atlassian apps do *not* shut down Jan 31 — support ends Jan 31, shutdown is late 2027–early 2028).
- Keep `gs_web` `/api` auth check on the radar in `../sarbaa` if not already patched.
