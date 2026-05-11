# Animation Skill Notes

These notes cover optional animation skills for the Sarbaa landing page. The goal is restraint: the page should feel precise, current, and operational, not like an animation showcase.

## Recommendation

Install at most two animation skills for the first real build:

```sh
npx skills add https://github.com/heygen-com/hyperframes --skill css-animations
npx skills add https://github.com/dylantarre/animation-principles --skill motion-designer
```

Use `css-animations` for implementation guidance and `motion-designer` for taste, hierarchy, accessibility, and motion intent.

Optional third skill only if the implementation stays Tailwind-first:

```sh
npx skills add https://github.com/josiahsiegel/claude-plugin-marketplace --skill tailwindcss-animations
```

Do not install every animation skill at once. Too many broad motion helpers will create conflicting defaults and make the landing page feel less controlled.

## Collision / Overlap Notes

| Skill                          | Recommendation | Why                                                                                                                                             |
| ------------------------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `css-animations`               | Install        | Practical, dependency-light, good fit for Svelte/Tailwind and restrained enterprise motion.                                                     |
| `motion-designer`              | Install        | Useful for deciding why something moves, not just how to animate it. Best complement to implementation skills.                                  |
| `tailwindcss-animations`       | Optional       | Useful if we want animation tokens/utilities in Tailwind. Overlaps with `css-animations`, so treat it as implementation-specific.               |
| `animation-designer`           | Skip for now   | Broad role skill. Likely overlaps with `motion-designer` and existing UI/UX design skills.                                                      |
| `gsap-framer-scroll-animation` | Skip for now   | GSAP can be useful, but Framer is React-oriented and heavier than this Svelte landing page needs. Revisit only for complex scroll storytelling. |
| `awwwards-animations`          | Skip for now   | High risk of over-animation. Better for an expressive portfolio/showcase than a serious software parent-company page.                           |

## Sarbaa Motion Bar

- Motion must clarify hierarchy or feedback.
- Prefer 150ms to 250ms interactions.
- Use subtle section reveals sparingly.
- Avoid scroll hijacking, kinetic text tricks, cursor effects, parallax by default, and animated decoration.
- Respect `prefers-reduced-motion`.
- Keep GardenSuite/product visuals inspectable; do not animate them so much that they become decorative.

## When To Reconsider GSAP

Bring in GSAP only if the approved concept includes a specific motion system that native CSS cannot handle cleanly, such as a coordinated process timeline, pinned product narrative, or multi-layer system diagram. Do not add GSAP just for fades, hover states, or basic reveal animations.
