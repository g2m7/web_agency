---
version: 0.1
name: Sarbaa
source_base: IBM Carbon-inspired enterprise marketing system
purpose: Parent-company brand and landing page design direction for sarbaa.com
status: living working draft
---

# Sarbaa Design System

This is a working design direction, not a locked brand manual. Use it to keep the build coherent while we iterate toward a style that feels right. If a rule makes the page feel stiff, generic, or unlike Sarbaa, change the rule and record the decision in `STYLE-ITERATION.md`.

Sarbaa is the parent company for practical software products and custom business systems. GardenSuite is one product under Sarbaa, not the parent brand. The Sarbaa site must feel like a serious software company/product studio that can build internal tools, custom applications, automation systems, managed websites, and productized software.

The design direction is adapted from IBM's enterprise clarity: sharp geometry, strong typography, thin rules, confident blue, minimal decoration, and high trust. The key modification is replacing generic corporate blue with Sarbaa deep navy as the parent brand color, then using a brighter blue only as an intentional action/accent color.

## Iteration Principle

Start with the rules below, then judge the page by feeling and clarity:

- Does it feel like Sarbaa can build real systems?
- Does it feel more specific than a generic SaaS/agency site?
- Does the hierarchy guide the eye without needing explanation?
- Does the page feel flexible enough for products, custom apps, and web services?

If the answer is no, revise the style. The system should support exploration, not trap the page in one rigid look.

## Brand Position

**Core idea:** Software systems for businesses that run on real-world workflows.

**Brand traits:**

- Precise
- Technical
- Reliable
- Operational
- Builder-led
- Calm under complexity

**Do not make Sarbaa feel like:**

- A generic web agency
- A soft SaaS template
- A GardenSuite-only agriculture brand
- A flashy AI automation shop
- A portfolio site with vague services

## Color System

Sarbaa owns deep navy and blue. GardenSuite owns green.

```yaml
colors:
  primary: '#071426' # Sarbaa deep navy
  primary_alt: '#0B1B33' # rich navy surface
  primary_lift: '#102A4C' # elevated navy section
  accent: '#2563EB' # action blue
  accent_hover: '#1D4ED8'
  accent_soft: '#DBEAFE'
  accent_cyan: '#38BDF8' # sparing highlight only

  ink: '#0F172A'
  ink_muted: '#475569'
  ink_subtle: '#64748B'
  inverse_ink: '#F8FAFC'
  inverse_ink_muted: '#CBD5E1'

  canvas: '#FFFFFF'
  canvas_tinted: '#F8FAFC'
  surface_1: '#F1F5F9'
  surface_2: '#E2E8F0'
  surface_navy: '#071426'
  surface_navy_2: '#0B1B33'

  hairline: '#D9E2EC'
  hairline_strong: '#94A3B8'
  hairline_inverse: '#1E3A5F'

  gardensuite: '#3D7D2C'
  gardensuite_soft: '#E7F3E3'

  semantic_success: '#15803D'
  semantic_warning: '#B45309'
  semantic_error: '#B91C1C'
  semantic_info: '#2563EB'
```

### Color Rules

- Use deep navy for the hero, footer, major product-studio statements, and CTA bands.
- Use white or very light slate backgrounds for service and proof sections.
- Use action blue for primary CTAs, active states, focus rings, and selected links.
- Use cyan only as a tiny technical highlight, never as a gradient wash.
- Use GardenSuite green only inside the GardenSuite product block, logo mark, or product badge.
- Do not use purple-blue gradients, decorative blobs, soft orbs, or full-page blue gradients.

## Typography

IBM Plex Sans is the preferred typeface because it carries enterprise trust without feeling startup-generic. If unavailable, use Inter only as a fallback.

For external typography helper skills, see `TYPOGRAPHY-SKILLS.md`. Current recommendation is `typography-scale` plus `web-typography`; avoid stacking multiple broad typography skills unless intentionally comparing outputs.

```yaml
typography:
  display_xl:
    fontFamily: IBM Plex Sans
    fontSize: 72px
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: 0
  display_lg:
    fontFamily: IBM Plex Sans
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: 0
  display_md:
    fontFamily: IBM Plex Sans
    fontSize: 42px
    fontWeight: 300
    lineHeight: 1.18
    letterSpacing: 0
  headline:
    fontFamily: IBM Plex Sans
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0
  section_title:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.30
    letterSpacing: 0
  body_lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body_sm:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
  label:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.30
    letterSpacing: 0
  mono:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0
```

### Typography Rules

- Display headings should feel calm and authoritative, not bold and shouty.
- Use 300-weight display typography for parent-brand statements.
- Use 400/600 weights for body, labels, and emphasis.
- Do not make nav/body text tiny. Minimum body size is 16px.
- Do not use negative letter spacing.
- Keep line lengths between 55 and 75 characters.

## Shape, Lines, and Depth

Sarbaa should be sharp and system-like. Prefer structure over softness.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 96px
```

### Depth Rules

- Default cards are flat with 1px borders.
- Use shadows rarely and only for major overlay/CTA panels.
- No floating card-on-card layouts.
- Radius must stay at 8px or below except badges/pills.
- Use horizontal and vertical rules as part of the brand language.

## Components

```yaml
components:
  button_primary:
    backgroundColor: '{colors.accent}'
    textColor: '#FFFFFF'
    borderColor: '{colors.accent}'
    rounded: '{rounded.sm}'
    padding: '12px 18px'
  button_primary_hover:
    backgroundColor: '{colors.accent_hover}'
    textColor: '#FFFFFF'
  button_secondary_dark:
    backgroundColor: 'transparent'
    textColor: '{colors.inverse_ink}'
    borderColor: '{colors.hairline_inverse}'
    rounded: '{rounded.sm}'
    padding: '12px 18px'
  button_secondary_light:
    backgroundColor: '#FFFFFF'
    textColor: '{colors.primary}'
    borderColor: '{colors.hairline}'
    rounded: '{rounded.sm}'
    padding: '12px 18px'
  nav:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.inverse_ink}'
    height: '64px'
    borderBottom: '1px solid {colors.hairline_inverse}'
  service_tile:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    rounded: '{rounded.none}'
    padding: '32px'
  proof_tile:
    backgroundColor: '{colors.surface_1}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    rounded: '{rounded.none}'
    padding: '32px'
  product_card_gardensuite:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    borderColor: '{colors.hairline}'
    accentColor: '{colors.gardensuite}'
    rounded: '{rounded.sm}'
    padding: '40px'
  technical_panel:
    backgroundColor: '{colors.primary_alt}'
    textColor: '{colors.inverse_ink}'
    borderColor: '{colors.hairline_inverse}'
    rounded: '{rounded.sm}'
    padding: '32px'
  cta_band:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.inverse_ink}'
    rounded: '{rounded.none}'
    padding: '72px 48px'
  footer:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.inverse_ink_muted}'
    borderTop: '1px solid {colors.hairline_inverse}'
    padding: '64px 32px'
```

## Homepage Structure

The homepage must establish Sarbaa first, then show products and services under it.

### 1. Hero

**Goal:** establish Sarbaa as a serious software company.

Layout:

- Deep navy background.
- Strong left-aligned headline.
- Right side should show a systems/product visual, not a blank image placeholder.
- Use a structured visual: dashboard fragments, workflow map, terminal-like deployment log, product/service matrix, or thin-line architecture diagram.

Copy direction:

- Headline: "Software systems for businesses with real-world workflows."
- Supporting copy: "Sarbaa builds custom applications, internal tools, automation, managed websites, and focused products for teams replacing spreadsheets and fragile manual processes."
- Primary CTA: "Start a project"
- Secondary CTA: "Explore products"

### 2. Operating Domains

Show what Sarbaa builds as a structured capability grid.

Required tiles:

- Custom applications
- Internal dashboards and portals
- Automation and workflow tools
- Managed websites for service businesses
- Productized software
- Ongoing support and improvement

Avoid soft bento cards. Use sharp tiles, visible borders, and stronger hierarchy.

### 3. Product Proof: GardenSuite

GardenSuite should appear as flagship proof, not as the entire brand.

Content:

- Label: "Flagship product"
- Title: "GardenSuite MIS"
- Description: "A management information system for estate operations, attendance, labour, field rounds, and operational reporting."
- Feature bullets: Attendance, labour, plucking, spraying, irrigation rounds, salaried staff, reports.
- CTA: "View GardenSuite"

Visual:

- Product screenshot or credible dashboard mock.
- Product accent may use GardenSuite green.
- Keep the surrounding Sarbaa frame navy/neutral.

### 4. Services Split

Two or three serious service columns:

- **Custom systems:** Build software around your business process.
- **Web systems:** Websites, lead capture, preview/demo pages, and conversion flows for service businesses.
- **Automation and maintenance:** Integrations, reporting, internal tools, and ongoing improvements.

Each service should explain operational value, not vague benefits.

### 5. Process

Use a linear operating model, not fluffy steps.

1. Map the workflow
2. Build the first useful system
3. Deploy with human review
4. Maintain and improve

The process section can use a horizontal rule, numbered cells, or timeline blocks. Keep it structured.

### 6. Proof and Signals

If there are no client logos yet, use proof categories instead of fake social proof:

- Live product: GardenSuite
- Internal operating platform: lead generation, policy checks, demo generation, job queue
- Build style: scoped releases, review gates, maintenance

Do not invent testimonials, logos, metrics, or revenue claims.

### 7. Final CTA

Use a full-width navy or blue band.

Copy:

- Heading: "Tell us what you need built."
- Body: "Bring the workflow, spreadsheet, or broken process. Sarbaa will help shape the first useful version."
- CTA: "Start a project"
- Destination: `/contact`, with email fallback only if the route is not built yet.

## Navigation

Primary nav:

- Sarbaa logo/name
- Products
- Custom Apps
- Web Services
- Process
- Contact

Right-side actions:

- "Login" as secondary, for existing product users
- "Start a project" as primary

Do not make GardenSuite the first nav item unless the page is product-specific.

## Link Destination Rules

- `Start a project` should link to `/contact`.
- `Explore products` should scroll to `#products` on the homepage.
- `View GardenSuite` should link to `/products/gardensuite`; use `#gardensuite` only as a temporary fallback.
- `Login` should route existing users to `/login?redirect=/dashboard`, or to `app.sarbaa.com/login` if the app is moved to a subdomain.
- Avoid `#` placeholder links in reviewable builds.

## Visual Motifs

Use motifs that suggest systems and operations:

- Thin technical lines
- Numbered cells
- Data rows
- Workflow columns
- Interface panels
- Small mono labels
- Dashboard fragments
- Architectural blocks

Avoid:

- Abstract blob backgrounds
- Oversized rounded white cards
- Stock laptop mockups with no product detail
- Decorative agriculture imagery for the parent brand
- Icons as the primary design language

## Interaction and Motion

Motion should feel engineered, not playful.

For external animation helper skills, see `ANIMATION-SKILLS.md`. Current recommendation is `css-animations` plus `motion-designer`; add `tailwindcss-animations` only if the implementation becomes Tailwind-animation-token driven.

- Use 150ms to 250ms transitions.
- Hover states may change border, background, or translate by 1px to 2px.
- Do not animate every section on scroll.
- Respect `prefers-reduced-motion`.
- Focus states must be visible and use action blue.

## Accessibility

- Normal text contrast must meet WCAG AA.
- Touch targets must be at least 44px.
- Nav and CTAs must be keyboard accessible.
- Product screenshots need meaningful alt text.
- Do not rely on color alone to distinguish GardenSuite or services.

## Implementation Notes

For implementation and QA helper skills, see `IMPLEMENTATION-QUALITY-SKILLS.md`. Current recommendation is `svelte-code-writer`, `accessibility`, and `performance`.

If implementing with Tailwind:

```css
:root {
	--sarbaa-navy: #071426;
	--sarbaa-navy-2: #0b1b33;
	--sarbaa-blue: #2563eb;
	--sarbaa-blue-hover: #1d4ed8;
	--sarbaa-cyan: #38bdf8;
	--sarbaa-ink: #0f172a;
	--sarbaa-muted: #475569;
	--sarbaa-canvas: #ffffff;
	--sarbaa-surface: #f8fafc;
	--sarbaa-hairline: #d9e2ec;
	--gardensuite-green: #3d7d2c;
}
```

Use `IBM Plex Sans` from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
	href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap"
	rel="stylesheet"
/>
```

## Quality Bar

Before accepting a Sarbaa page, check:

- Does Sarbaa look like the parent company, not a GardenSuite landing page?
- Does it feel more credible than a generic agency site?
- Is deep navy clearly the parent brand color?
- Is GardenSuite green isolated to the product section?
- Are services specific enough to sell custom applications and web systems?
- Are there real product/system visuals, not empty placeholders?
- Are all cards sharp, structured, and information-dense?
- Is there no fake social proof or overclaiming?
- Does the page still work at mobile widths without text overlap?
