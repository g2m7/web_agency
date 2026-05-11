# Style Iteration Log

Use this file to capture style reactions and changes. The goal is to converge through visible attempts, not protect the first direction.

## Current Direction

Base:

- IBM/Carbon-inspired enterprise structure
- Deep navy parent brand
- Action blue CTAs
- GardenSuite green only inside product-specific moments
- Sharp geometry, 1px rules, low shadow

Intent:

- Serious software company
- Product studio, not generic agency
- Flexible enough for custom apps, web services, automation, and products

## Attempts And Reactions

### Google Stitch Attempt 1

Result:

- Too dark
- Tiny type
- Generic blueprint visual
- Incomplete sections
- GardenSuite felt like a weak product block

Decision:

- Do not rely on Stitch for final visual direction.
- Avoid full-page dark enterprise wireframe style.

### Google Stitch Attempt 2

Result:

- Better structure, still not right
- Hero still too dark and generic
- Stock monitor visual felt disconnected
- Missing product/service/process depth
- Not enough parent-company authority

Decision:

- Move to code-first iteration.
- Build real sections directly and judge screenshots.

### Generated Design Follow-up

Result:

- Owner rejected the generated direction strongly.
- The page still feels generic, under-designed, and not credible enough for Sarbaa.
- The issue is not just color or spacing; the composition lacks product-studio authority and real operational specificity.

Decision:

- Stop using generator output as the visual source of truth.
- Do not spend another pass trying to rescue the generated design.
- Build a hand-directed Svelte concept from the docs, then review actual desktop/mobile screenshots.
- Use generated tools only for small alternatives, not for the main page direction.

### Svelte Hand-Built Pass Review

Result:

- The agent-created Svelte pass was structurally much stronger than the generated designs.
- It had the right route links, parent-company framing, GardenSuite proof, service areas, process, and no fake proof.
- Desktop and mobile were coherent, but the first version still leaned too safe and IBM-like: sparse bands, low visual tension, simple dashboard artifact, and generic service columns.

Fixes applied:

- Hero now has a subtle technical grid, parent-company signal, three operating promises, and a more layered operating-console visual.
- Operating domains now include selected outputs, a signal statement, and a system-shape panel instead of a mostly empty detail area.
- GardenSuite proof now uses a darker, more product-like dashboard panel with charting and operational event rows.
- Services changed from three equal generic columns into an indexed engagement table with typical outputs.

Verification:

- Desktop before: `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-before.png`
- Desktop after: `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-after.png`
- Mobile before: `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-before.png`
- Mobile after: `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-after.png`
- `npm run check` passed.
- `npm run build` passed.
- Playwright console check showed no warnings or errors.

### Editorial Reset Pass

Result:

- Owner rejected the polished Svelte pass as still unacceptable.
- Diagnosis: the page was technically correct but emotionally dead. It still felt like an enterprise template with fake UI panels.

Fixes applied:

- Rebuilt the hero into a light editorial/product-studio composition rather than a full dark enterprise hero.
- Added oversized first-viewport typography, stronger brand presence, and a single dark operational artifact.
- Switched the primary UI typeface from the IBM-feeling direction to Space Grotesk.
- Kept the routing, product hierarchy, and no-fake-proof rules intact.

Verification:

- Desktop reset: `/Users/g2m7/projects/biz/web_agency/sarbaa-desktop-reset.png`
- Mobile reset: `/Users/g2m7/projects/biz/web_agency/sarbaa-mobile-reset.png`
- `npm run check` passed.
- `npm run build` passed.
- Playwright console check showed no warnings or errors.

Next decision:

- If this still misses, stop coding incremental passes and choose one concrete reference site/section composition to mimic closely for the hero and first two sections.

## Open Style Questions

- Should Sarbaa feel more enterprise or more boutique/product-studio?
- Should the homepage be mostly light with navy anchors, or more editorial dark/light contrast?
- What should the hero visual be: product UI collage, workflow map, dashboard mock, or real GardenSuite-inspired system panel?
- How prominent should GardenSuite be on the first page?
- How much should web services be separated from custom apps?

### EXECUTION-PROMPT Full Rebuild (2026-05-09)

What changed:

- Rewrote all 9 sections from scratch per EXECUTION-PROMPT.md requirements.
- Added new OperationalStory component (From Spreadsheet To Working System).
- Hero: big headline "Software systems for real-world operations." with multi-panel operating-system visual (pipeline stats, deploy gate, product status, workflow rows). Not a terminal, not a monitor mockup.
- Domains: interactive split-panel index. Left column lists 6 numbered domains; right panel shows selected domain with description and tags. Not six equal cards.
- GardenSuite: "Flagship product" label, metadata tags, expanded dashboard with labour/plucking/irrigation stats. Green scoped to this section.
- OperationalStory (new): navy section with 4-step operational sequence — Intake, Schema, Job Queue, Reporting. Uses operational artifact style.
- Services: 3-column numbered engagement types with updated copy.
- Process: 3 main steps (Map, Build, Maintain) + 2-column optional split (Project delivery vs Embedded support).
- Proof: structured table/index with Type, System, What it does, Status columns. No fake logos.
- CTA: "Tell us what you need built." Plainspoken, direct.
- Nav: correct links (/contact, /login?redirect=/dashboard, section anchors). lg: breakpoint.
- Footer: 5-column grid with Company, Legal, Access links.
- All CTAs point to /contact instead of mailto:.
- Typography: display at 300 weight up to 4rem. Body 15-16px min. Mono 11px.
- Motion: 150ms hover transitions only. No scroll animation.

Inspiration mechanics used:

- Wonder Makers: numbered domain index, engagement model split.
- Throxy: operational artifact panels in OperationalStory.
- Rezo Zero: grid discipline in split-panel, structured proof index.
- Type/Code: metadata-heavy proof table.
- A Unified Whole: plainspoken CTA ending.

Intentionally avoided:

- Rounded pill/card layouts, gradient orbs, generic monitor mockup.
- Equal-card grid for domains. Fake testimonials/logos/metrics.
- Scroll hijacking. GardenSuite green outside product section.
- IBM/Stripe/Linear visual cloning.

Verification:

- `npm run check`: 0 errors, 0 warnings.
- `npm run build`: successful.
- Screenshots: `~/Downloads/desktop-1440-full-2026-05-09T14-43-12-451Z.png`, `~/Downloads/laptop-1280-full-2026-05-09T14-43-44-298Z.png`, `~/Downloads/mobile-390-full-2026-05-09T14-44-26-180Z.png`.

What still feels unresolved:

- Hero visual may need more density or a more distinctive composition.
- Domains interactive panel needs mobile visual confirmation.
- OperationalStory cards are navy-on-navy — may need more contrast.
- Services section is the simplest visually.
- No animation beyond hover transitions yet.
- Proof table readability on mobile needs verification.

## Next Visual Hypothesis

Review screenshots with owner. If approved, add subtle section reveals. If hero feels weak, increase visual density of the system artifact. If OperationalStory feels flat, add more contrast between cards and background.
