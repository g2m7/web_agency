# Implementation and Quality Skill Notes

These notes cover non-design skills that support the Sarbaa landing page build. Use them to keep the coded page solid while the visual direction stays flexible.

## Add These Skills

```sh
npx skills add sveltejs/ai-tools@svelte-code-writer
npx skills add addyosmani/web-quality-skills@accessibility
npx skills add addyosmani/web-quality-skills@performance
```

## Why These Fit

| Skill                | Role                  | Why                                                                                                                           |
| -------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `svelte-code-writer` | Svelte implementation | Helps keep the landing app aligned with Svelte patterns instead of generic React/HTML assumptions.                            |
| `accessibility`      | Web quality QA        | Useful before each visual review so the page keeps proper structure, contrast, focus states, alt text, and keyboard behavior. |
| `performance`        | Web quality QA        | Useful after visuals/assets are added so the page stays fast, lightweight, and deployable.                                    |

## Usage Rule

Use these after the design direction is being implemented, not as additional design opinions.

- Use `svelte-code-writer` when editing Svelte components, routes, or state.
- Use `accessibility` before declaring a page concept review-ready.
- Use `performance` after adding images, animation, large fonts, or third-party scripts.
- Do not let performance cleanup remove visual substance before the owner approves the direction.

## Current Build Priority

The next useful workflow is:

1. Code one Sarbaa landing concept in Svelte.
2. Run visual review on desktop and mobile.
3. Apply accessibility checks.
4. Apply performance checks after assets and motion are in place.
5. Update `DESIGN.md` and `STYLE-ITERATION.md` with the owner's reaction.
