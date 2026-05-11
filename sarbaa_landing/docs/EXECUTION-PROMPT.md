# Sarbaa Landing Execution Prompt

Use this prompt to hand the Sarbaa landing-page build to an implementation agent.

```text
You are a senior product designer and Svelte front-end engineer. Your task is to redesign and implement the Sarbaa landing page in the existing Svelte app.

This is not a generic SaaS page, not an agency template, and not a GardenSuite-only product page. Sarbaa is the parent company. GardenSuite is one product under Sarbaa. Sarbaa also builds custom business applications, internal tools, workflow automation, managed websites, productized software, and ongoing support systems.

The owner strongly rejected the generated design direction. Do not polish or preserve that generated look. Build a hand-directed, modern 2026 landing page by borrowing section mechanics from sharper reference sites, then unifying them into Sarbaa's own visual system.

READ THESE DOCS FIRST

Read these files before editing:

1. `handoff.md`
2. `sarbaa_landing/docs/README.md`
3. `sarbaa_landing/docs/LANDING-BRIEF.md`
4. `sarbaa_landing/docs/DESIGN.md`
5. `sarbaa_landing/docs/STYLE-ITERATION.md`
6. `sarbaa_landing/docs/INSPO-SECTIONS.md`
7. `sarbaa_landing/docs/TYPOGRAPHY-SKILLS.md`
8. `sarbaa_landing/docs/ANIMATION-SKILLS.md`
9. `sarbaa_landing/docs/IMPLEMENTATION-QUALITY-SKILLS.md`

TECH STACK AND FILES

Work inside `sarbaa_landing/`.

The app is SvelteKit/Svelte 5 with Tailwind CSS v4. Existing relevant files include:

- `src/routes/+page.svelte`
- `src/routes/layout.css`
- `src/lib/components/Nav.svelte`
- `src/lib/components/Hero.svelte`
- `src/lib/components/Domains.svelte`
- `src/lib/components/GardenSuite.svelte`
- `src/lib/components/Services.svelte`
- `src/lib/components/Process.svelte`
- `src/lib/components/Proof.svelte`
- `src/lib/components/CTA.svelte`
- `src/lib/components/Footer.svelte`

Use the existing component structure unless there is a clear reason to add or split components. Keep edits focused and coherent.

CORE DESIGN IDEA

Build this unified concept:

Editorial product-studio structure + operational UI artifacts + navy technical brand system.

The page should feel:

- Modern and sharp enough for 2026.
- More interesting than a safe corporate homepage.
- More operational than an art portfolio.
- More specific than a generic web-agency landing page.
- Credible for custom applications, internal systems, managed websites, and productized software.

It should not feel:

- Like IBM, Apple, Stripe, Linear, Vercel, or another conglomerate clone.
- Like a generic dark SaaS template.
- Like a soft card-heavy agency page.
- Like a GardenSuite agriculture-only brand.
- Like an Awwwards animation demo with weak business clarity.

INSPIRATION RULE

Borrow section mechanics, not brands.

Use the references from `INSPO-SECTIONS.md` this way:

- Wonder Makers: borrow product-studio confidence, numbered what-we-build architecture, engagement model clarity.
- Throxy: borrow operational storytelling, custom-tech artifacts, and process visuals.
- Rezo Zero: borrow grid discipline, selected-project confidence, skills/service indexing, and smooth pacing.
- Type/Code: borrow metadata-heavy proof/work-index structure instead of generic cards.
- A Unified Whole: borrow plainspoken brand statement and simple final contact rhythm.
- Godly: use as a discovery source for current section-level SaaS/product patterns, not as strategy.

Do not copy exact text, imagery, logo treatment, animations, layout measurements, or visual identity from any reference.

PAGE STRUCTURE

Build the landing page with these sections:

1. Navigation
2. Hero
3. What We Build / Operating Domains
4. GardenSuite Product Proof
5. From Spreadsheet To Working System
6. Process / Engagement Model
7. Proof Without Fake Logos
8. Final CTA
9. Footer

SECTION REQUIREMENTS

1. Navigation

- Left: Sarbaa wordmark/name.
- Center nav: Products, Custom Apps, Web Services, Process, Contact.
- Right actions: Login, Start a project.
- `Start a project` links to `/contact`.
- `Login` links to `/login?redirect=/dashboard`.
- Do not make GardenSuite the first nav item.
- Keep navigation crisp and utilitarian; no pill-heavy nav bar unless it genuinely fits the layout.

2. Hero

Goal: the first viewport must feel owned by Sarbaa, not like a template.

Use:

- Big headline: "Software systems for real-world operations."
- Supporting copy: "Sarbaa builds custom applications, internal tools, automation, managed websites, and focused products for teams replacing spreadsheets, manual follow-ups, and fragile processes."
- Primary CTA: "Start a project" -> `/contact`.
- Secondary CTA: "Explore products" -> `#products`.

Visual direction:

- Create a composed operating-system visual, preferably built in HTML/CSS/Svelte rather than a stock image.
- It can include workflow rows, dashboard cells, job queue/status, operational notes, report panels, and GardenSuite hints.
- The visual should imply real software systems and operational clarity.

Avoid:

- Generic monitor mockup.
- Abstract blueprint image.
- Empty 3D blob or decorative gradient.
- Tiny hero type.
- A hero that is all dark with no hierarchy.

3. What We Build / Operating Domains

Borrow the numbered-domain feel from product-studio sites, but make it Sarbaa-specific.

Domains:

- `01 Custom Applications`
- `02 Internal Dashboards`
- `03 Automation Systems`
- `04 Managed Websites`
- `05 Productized Software`
- `06 Support & Improvement`

Do not render these as six equal soft cards. Use a structured index, split panel, or selected-domain layout where one item can carry more visual weight. The section should feel like an architecture of services, not a feature grid.

4. GardenSuite Product Proof

GardenSuite is flagship proof, not the whole brand.

Include:

- Title: "GardenSuite MIS"
- Label: "Flagship product"
- Metadata/tags: Product, Estate operations, Attendance, Labour, Field rounds, Reports.
- CTA: "View GardenSuite" -> `/products/gardensuite`; temporary fallback may be `#gardensuite`.
- Product visual: a real or recreated dashboard/product panel. Do not use an icon placeholder.

GardenSuite green may appear only inside this section as product-specific accent. The parent brand stays navy/blue.

5. From Spreadsheet To Working System

Create an operational story section.

Concept:

- Show how Sarbaa turns messy operations into working software.
- Sequence: workflow map -> first build -> dashboard/reporting -> maintenance loop.

Visual artifacts:

- Intake note.
- Schema/table fragment.
- Job queue/status board.
- Report/dashboard preview.
- Workflow step list.

This should be one of the strongest sections on the page. It should make Sarbaa feel like a team that understands messy business operations, not just pretty websites.

6. Process / Engagement Model

Use 3 strong steps:

- Map the operation.
- Build the first useful version.
- Deploy, maintain, improve.

Optional split:

- Project delivery.
- Embedded support.

Keep this practical. Avoid vague "Discovery / Design / Development / Launch" agency boilerplate.

7. Proof Without Fake Logos

Do not invent logos, metrics, testimonials, client names, revenue claims, SEO claims, lead-volume guarantees, or fake case studies.

Use structured proof instead:

- Live product: GardenSuite.
- Internal platform: lead generation, policy checks, job queue.
- Build discipline: scoped releases, review gates, maintenance.

Preferred layout:

- Table/index/list with metadata.
- Avoid fake social proof cards.

8. Final CTA

Use a direct, plainspoken ending:

- Heading: "Tell us what you need built."
- Body: "Bring the workflow, spreadsheet, or broken process. Sarbaa will help shape the first useful version."
- CTA: "Start a project" -> `/contact`.

You may include a compact contact panel or form preview, but do not build a heavy multi-field form on the homepage unless it improves the design.

9. Footer

Keep footer structured and calm:

- Sarbaa identity.
- Short one-line positioning.
- Links: Products, Custom Apps, Web Services, Process, Contact, Privacy, Terms, Login.

VISUAL SYSTEM

Use the existing Sarbaa direction:

- Parent brand: deep navy and blue.
- GardenSuite green: product-scoped only.
- Canvas: mostly light, with navy anchor sections.
- Sharp geometry.
- 1px rules.
- Low/no shadow.
- Larger, confident typography.
- Editorial spacing and strong grid.

Avoid:

- Rounded pill/card overload.
- Soft generic SaaS cards.
- Gradient orbs, bokeh blobs, decorative blobs.
- Overly safe corporate hero.
- One-note blue-on-blue page with no contrast.
- Tiny type and low hierarchy.
- Text inside containers where it does not fit.
- Cards inside cards.

TYPOGRAPHY

Use typography as a primary design tool.

- Display type should be large, confident, and readable.
- No negative letter spacing.
- Do not scale font size directly with viewport width.
- Compact sections should use appropriately smaller headings.
- Long words and labels must fit on mobile.
- Use monospace selectively for metadata, labels, status rows, and system artifacts.

MOTION

Keep motion restrained until the static composition is strong.

Allowed:

- 150ms to 250ms hover/focus transitions.
- Subtle reveal of sections.
- Hover states that expose metadata.
- Smooth selected-domain panel transitions.
- One scroll-linked operational artifact sequence if simple and accessible.

Avoid:

- Preloader as main event.
- Cursor gimmicks.
- Text flying everywhere.
- Scroll hijacking.
- Decorative parallax.
- Heavy WebGL.

Respect `prefers-reduced-motion`.

COPY RULES

Use practical language. Sarbaa should sound like a serious builder of useful systems.

Use words like:

- Operations.
- Workflows.
- Internal tools.
- Custom applications.
- Managed websites.
- Automation.
- Reporting.
- Maintenance.
- First useful version.

Avoid:

- "Transform your business" fluff.
- "Next-generation" boilerplate.
- "AI-powered" unless there is a real AI feature shown.
- Revenue/SEO/lead guarantees.
- Fake trust claims.

LINK DESTINATIONS

- `Start a project` -> `/contact`.
- `Explore products` -> `#products`.
- `View GardenSuite` -> `/products/gardensuite`; fallback `#gardensuite`.
- `Login` -> `/login?redirect=/dashboard`.
- Do not leave `href="#"` in reviewable builds.

RESPONSIVE REQUIREMENTS

Desktop:

- Strong first viewport.
- Clear split between brand statement and system visual.
- Section rhythm should feel editorial, not stacked cards.

Mobile:

- No horizontal scroll.
- Hero headline and CTAs visible without awkward overflow.
- System visual must simplify, stack, or crop intentionally.
- Tap targets at least 44px.
- Text must not overlap.

ACCESSIBILITY REQUIREMENTS

- Semantic sections and headings.
- Visible focus states.
- Keyboard-accessible nav and CTAs.
- Normal text contrast meets WCAG AA.
- Product/system visuals need meaningful labels or hidden decorative markup.
- Do not rely on color alone to distinguish product/service categories.

PERFORMANCE REQUIREMENTS

- Prefer CSS/Svelte-built visuals over heavy images.
- Avoid large third-party libraries.
- Avoid video unless absolutely necessary.
- Lazy-load below-fold heavy assets if any.
- Keep animations cheap and composited where possible.

IMPLEMENTATION WORKFLOW

1. Inspect the current Svelte components and docs.
2. Make a concise implementation plan.
3. Refactor the existing sections rather than dumping everything into `+page.svelte`.
4. Build the system/product visuals directly with HTML/CSS/Svelte where possible.
5. Update anchors and links to match the route rules.
6. Run:

   ```sh
   npm run check
   npm run build
   ```

7. Start the dev server:

   ```sh
   npm run dev -- --host 127.0.0.1
   ```

8. Use Playwright/browser screenshots to review:

   - Desktop around 1440px wide.
   - Laptop around 1280px wide.
   - Mobile around 390px wide.

9. Fix obvious visual issues:

   - Weak first viewport.
   - Generic hero visual.
   - Text overflow.
   - Awkward spacing.
   - Over-carded layout.
   - Low contrast.
   - Broken mobile stacking.

10. Update `sarbaa_landing/docs/STYLE-ITERATION.md` with:

   - What changed.
   - What still feels unresolved.
   - Screenshot notes.

ACCEPTANCE CRITERIA

The first implemented pass is acceptable only if:

- It no longer resembles the rejected generated design.
- The first viewport feels intentional and Sarbaa-owned.
- The page clearly positions Sarbaa as the parent company.
- GardenSuite is clearly a flagship product proof, not the whole company.
- Custom apps, managed websites, automation, and support are all visible.
- The page has at least one strong operational/system visual.
- It avoids fake proof and generic agency claims.
- Desktop and mobile screenshots are coherent.
- `npm run check` and `npm run build` pass, or any failures are explained with exact causes.

FINAL RESPONSE REQUIREMENTS

When finished, report:

- Files changed.
- Which inspiration mechanics were used.
- What was intentionally avoided.
- Verification commands and results.
- Local dev URL.
- Remaining design questions for the owner.
```
