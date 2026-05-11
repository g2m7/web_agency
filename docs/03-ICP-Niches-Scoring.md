# Ideal Customer Profile, Niches, and Scoring

## Ideal customer profile

The best early customer is a local service business with visible demand, weak digital execution, and enough margin to justify recurring spend.

## Best-fit traits

- Owner-operated or manager-led business
- Local service area model
- Calls, messages, or forms drive revenue
- Website quality is clearly below market expectations
- No in-house technical team
- Business is established enough to pay monthly
- Reviews or reputation indicate legitimate demand

## Poor-fit traits

- Business has a polished modern website already
- Heavy procurement or committee buying process
- Extremely low-ticket service with weak margins
- Owner never uses email or digital tools
- Customer base is entirely offline and non-search driven
- Business requires deep compliance or enterprise-grade systems

## Universe-first niche selection

Before picking the first outreach target, build a broad database of:

- niches,
- Tier 1 and Tier 2 cities,
- all allowed niche+city pairs,
- rankings for those pairs,
- validation results for the highest-ranked pairs.

This prevents the agency from overfitting to whichever niche happened to have the first scraped lead list. The first sprint should come from the ranked universe, not from a hunch.

## City+niche scoring model

> **Replaces global niche scoring.** Niches are no longer scored in isolation — every niche is evaluated as a city+niche pair because the same niche can be excellent in one city and terrible in another.

Full scoring methodology, query library, and thresholds are defined in `docs/22-Niche-Hunting-SOP.md`.

### Scoring dimensions (100-point scale)

| Dimension | Weight | What it measures |
|---|---:|---|
| Demand | 15 | Maps business count, avg review count |
| Competition saturation (inverse) | 15 | Fewer ads, fewer city-specific agency pages, and less vertical-wide agency crowding = higher score |
| Website weakness rate | 30 | % of sampled businesses with clearly weak sites |
| Contactability | 25 | % of businesses with reachable email or phone |
| Revenue potential | 15 | Lead value per customer, retainer affordability, niche margin |

### Go/no-go thresholds

A city+niche pair is approved for outreach only when:

- Overall score ≥ 70 / 100
- Contactable rate (email + phone) ≥ 60%
- Weak-site rate ≥ 50%
- Maps density ≥ 20 businesses

### Scorecard artifact

Evaluated pairs live in the app database. `data/niche-city-scorecard.csv` is an export/reporting artifact with full score breakdowns and sprint outcomes.

## Sample city+niche scorecard (illustrative)

| City | Niche | Demand | Competition | Weakness | Contact | Revenue | Total | Status |
|---|---|---:|---:|---:|---:|---:|---:|---|
| Tampa | Pool services | 13 | 13 | 25 | 20 | 12 | 83 | Approved |
| Austin | Garage door | 11 | 12 | 20 | 17 | 11 | 71 | Approved |
| Charlotte | HVAC | 12 | 5 | 17 | 19 | 13 | 66 | Parked |
| Denver | Dog grooming | 10 | 13 | 23 | 14 | 8 | 68 | Validated |

## Geographic filters

Initial geographic testing should favor US cities where:

- There are enough target businesses to support list building
- Businesses often rely on local search
- Competition is not hyper-sophisticated
- Local lead value is meaningful
- Small business owners still act quickly

## City tiers

Use Tier 1 and Tier 2 cities as the initial city universe.

| Tier | Meaning | Best use |
|---|---|---|
| Tier 1 | Large metros with high business density and high competition | Benchmarking, scaling proven niches |
| Tier 2 | Mid-sized or strong regional markets with enough businesses and lower competition | Best first-sprint selection pool |

The first outreach test should usually favor a high-ranking Tier 2 pair unless a Tier 1 pair clearly has better contactability, visible website pain, and lower saturation than expected.

## City selection criteria

Choose cities that are:

- Large enough for density
- Not the most elite, agency-saturated metros
- English-speaking and easy to research
- Spread across a few states to reduce local saturation risk
- Showing positive economic growth signals (population, permits, hiring)

## Prospect scoring formula

A simple qualification rule applied to individual leads after a city+niche pair is approved:

- 2 points: No website
- 2 points: Broken mobile layout
- 1 point: Outdated branding or layout
- 1 point: No clear CTA
- 1 point: Slow or cluttered homepage
- 1 point: Poor trust signals
- 1 point: Good business reviews but weak site
- 1 point: Email present and reachable

Suggested prioritization:

- 7–10 points: Hot lead
- 4–6 points: Warm lead
- 0–3 points: Low priority

## Ideal first niche strategy

Start from the ranked pair database, then choose one niche and one primary city for the first sprint. Do not choose only because a lead list already exists.

The niche should stay fixed for the first learning loop so the offer, template, demo angle, objections, and reply data are comparable.

The city is a seed constraint. If the primary city does not produce enough reachable, visibly underserved leads, expand to nearby or same-metro cities while keeping the niche unchanged before switching to a second niche.

Before confirming the first niche, check three things together:

- **Contactability**: enough reachable emails or forms for the first 20-50 lead batch.
- **Visible pain**: enough businesses with weak mobile UX, missing CTA, dated design, poor service pages, or weak trust signals.
- **Saturation**: the niche is not so heavily targeted by specialized agencies that generic website outreach has no novelty.

HVAC can still pass this screen, but only with a specific underserved segment and a concrete website-pain angle. Generic "websites for HVAC companies" positioning should be avoided because HVAC is already heavily targeted by vertical marketing agencies.

## Niche expansion rules

Do not add a second niche until all of the following are true:

- At least 3 paying clients exist in the first pair
- At least one testimonial or result story exists
- The delivery template is stable
- The sales message is repeatable
- Support requests are predictable

Adding a nearby city in the same niche is allowed earlier when the primary city has too few contactable leads. This is treated as same-niche list expansion, not a new market test.

## Candidate niche library

Go beyond the obvious defaults. Strong candidates include:

- **Home services**: HVAC, plumbing, roofing, electrical, landscaping, pool services, fence/deck builders, garage door, appliance repair, house cleaning, junk removal, moving companies.
- **Auto**: Auto detailing, mobile mechanic, towing, body shops.
- **Pets**: Dog grooming, pet boarding, veterinary clinics.
- **Health/wellness**: Chiropractors, physical therapy, massage therapy, acupuncture, med spas.
- **Education/activities**: Tutoring centers, music lessons, martial arts studios.
- **Events**: Event venues, caterers, florists, photographers.
- **Personal care**: Tattoo studios, barbershops, nail salons.
- **Property**: Pest control, tree service, septic/drain, foundation repair.
