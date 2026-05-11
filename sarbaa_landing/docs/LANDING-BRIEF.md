# Sarbaa Landing Brief

## Purpose

Build the public landing page for `sarbaa.com`.

Sarbaa is the parent company. GardenSuite is one product under Sarbaa. The custom application and web-service business also sits under Sarbaa.

## Positioning

Sarbaa builds practical software systems for businesses with real-world workflows.

The landing page should establish Sarbaa as a serious software company/product studio that can build:

- Custom business applications
- Internal dashboards and portals
- Workflow automation
- Managed websites for service businesses
- Productized software such as GardenSuite
- Ongoing support and improvement

## Audience

Primary:

- Business owners and operators with messy manual workflows
- Service businesses that need websites and lead systems
- Teams using spreadsheets, WhatsApp, manual follow-ups, or disconnected tools

Secondary:

- Existing GardenSuite users who need to log in
- Prospects who want proof Sarbaa can build real operational software

## Required Message

Sarbaa should feel like a company that understands operations and builds useful systems, not a generic design agency.

The page needs to answer:

- What is Sarbaa?
- What does Sarbaa build?
- Is GardenSuite the whole company or one product?
- Can Sarbaa build a custom application for my workflow?
- Can Sarbaa build and maintain a serious business website?
- How do I start a project?

## Required Sections

1. Navigation
2. Hero
3. Operating domains
4. GardenSuite product proof
5. Services split
6. Process
7. Proof/signals without fake testimonials
8. Final CTA
9. Footer

## Current Hero Direction

### Headline (Option A — recommended)

`Stop running your business on spreadsheets and WhatsApp.`

Problem-focused formula: "Never {unpleasant event} again" variant. Mirrors customer language — this is exactly how they describe their own pain. Specific, recognizable, honest.

### Headline (Option B — alternative)

`We build the software your spreadsheets can't.`

Outcome-focused + differentiation. Shorter, punchier. Implies the category (custom software) and the pain (spreadsheets hitting limits) in one line.

### Subheadline

`Custom apps, managed websites, and workflow automation for teams that have outgrown manual processes. Built and maintained by the same team — no handoffs, no rebuilds.`

Specific services without listing them flat. "Outgrown" signals the reader is past the DIY stage. "Same team" addresses the fear of post-launch abandonment. "No rebuilds" hits the annual-rebuild pain point.

### Primary CTA

`Tell us what needs fixing`

Action verb + what they get (a conversation about their problem). Better than "Start a project" which implies commitment before trust. Reduces friction for problem-aware visitors.

### Secondary CTA

`See what we've built`

Leads with proof, not promises. Routes to GardenSuite + proof section.

### Eyebrow

`Custom software for real operations`

Replaces "Parent software company" — visitor-facing, outcome-oriented. Answers "what is this?" in one glance.

## Link Destinations

Use real internal routes for business-critical CTAs. Use section anchors only for in-page exploration links while product/contact pages are being built.

| Link label         | Recommended destination      | Temporary fallback                                  | Notes                                                                                                                                                        |
| ------------------ | ---------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Start a project`  | `/contact`                   | `mailto:hello@sarbaa.com?subject=Project%20inquiry` | Prefer a contact route so the page can qualify project type, budget/timeline, and workflow pain. Keep email as fallback, not the main UX.                    |
| `Explore products` | `#products`                  | `#gardensuite`                                      | On the homepage this should scroll to the product area, not leave the user. Later it can become `/products` if Sarbaa has more than one public product page. |
| `View GardenSuite` | `/products/gardensuite`      | `#gardensuite`                                      | Keep GardenSuite under Sarbaa first. Use a separate domain only if GardenSuite becomes its own public marketing site.                                        |
| `Login`            | `/login?redirect=/dashboard` | Existing app login URL                              | This is for existing product users, not prospects. Long-term, consider `app.sarbaa.com/login` if the product app is separated from the marketing site.       |

## Proof We Can Use

- GardenSuite MIS as a live product / flagship proof
- Internal operating platform work from this repo
- Process discipline: scoped releases, human review gates, maintenance-first engineering

Do not invent metrics, logos, testimonials, or client results.

## Flexibility Notes

The design can move away from IBM-style enterprise if it feels too cold or generic. Keep the core idea: practical systems, operational credibility, parent-company breadth.
