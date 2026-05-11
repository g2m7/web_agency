# Sarbaa Landing Docs

This folder is the working source of truth for the Sarbaa landing page.

The goal is to iterate until the page feels right, not to force the first design system to win. Treat these docs as editable product/design notes.

## Files

- `DESIGN.md` - current flexible visual direction and design tokens.
- `LANDING-BRIEF.md` - what the page must communicate and the sections it needs.
- `STYLE-ITERATION.md` - style attempts, reactions, and next changes.
- `INSPO-SECTIONS.md` - section-level inspiration sources and what to borrow from each.
- `EXECUTION-PROMPT.md` - comprehensive prompt for building the next Svelte landing-page pass.
- `TYPOGRAPHY-SKILLS.md` - typography skill install notes and collision guidance.
- `ANIMATION-SKILLS.md` - animation skill install notes and motion restraint guidance.
- `IMPLEMENTATION-QUALITY-SKILLS.md` - Svelte, accessibility, and performance skill guidance.
- `COPYWRITING-SKILLS.md` - copywriting skill install notes and Sarbaa-specific copy constraints.

## Working Rule

When the visual direction changes, update the docs first or in the same pass as the code. Small design pivots are expected.

Do not treat `DESIGN.md` as rigid. It should keep the page coherent while we explore.

## Typography Skill Rule

Use typography helpers selectively. Do not stack multiple broad typography skills unless we are intentionally comparing outputs. For Sarbaa, prefer one narrow scale skill plus one broader web typography skill.

## Animation Skill Rule

Use animation helpers sparingly. For Sarbaa, prefer one practical CSS implementation skill plus one motion-principles skill. Avoid showpiece scroll animation until the static layout, typography, and brand feel are approved.

## Implementation Quality Rule

Use Svelte and web-quality helpers as build checks, not visual taste engines. Accessibility should be checked before design review; performance should be checked after assets and motion are added.
