# Typography Skills

This note records the typography-skill install decision for the Sarbaa landing project.

## Proposed Skills Checked

```sh
npx skills add https://github.com/bencium/bencium-claude-code-design-skill --skill ui-typography
npx skills add https://github.com/wondelai/skills --skill web-typography
npx skills add https://github.com/owl-listener/designer-skills --skill typography-scale
npx skills add https://github.com/erichowens/some_claude_skills --skill typography-expert
```

## Collision Summary

No exact installed-name collisions were found with the current local skill set.

The risk is conceptual overlap, not filesystem naming:

| Skill               | Risk        | Notes                                                                                                                                                                                                         |
| ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typography-scale`  | Low         | Narrow and useful for sizing, line-height, weight, and hierarchy discipline. Safest install.                                                                                                                  |
| `web-typography`    | Medium      | Good broader web typography guidance: font pairing, readability, responsive type, font loading, and performance.                                                                                              |
| `typography-expert` | Medium/High | Strong but overlaps heavily with `web-typography` on font pairing, type scale, web fonts, OpenType, and font loading.                                                                                         |
| `ui-typography`     | High        | Very broad trigger. Wants to apply to almost any UI/HTML/CSS output. Also pushes typographic Unicode punctuation, which can conflict with the repo/default ASCII editing preference unless explicitly wanted. |

## Recommendation

Install at most two for Sarbaa work:

```sh
npx skills add https://github.com/owl-listener/designer-skills --skill typography-scale
npx skills add https://github.com/wondelai/skills --skill web-typography
```

Skip `ui-typography` for now.

Choose either `web-typography` or `typography-expert`, not both, unless the goal is to compare their advice.

## How To Use During Design Iteration

Use `typography-scale` when defining or revising:

- Hero/display sizes
- Section heading hierarchy
- Body and caption sizing
- Line-height and spacing rhythm
- Mobile type scale

Use `web-typography` when deciding:

- Font pairing
- Font loading strategy
- Readability and line length
- Responsive typography
- Performance tradeoffs for web fonts

Keep typography decisions documented in `DESIGN.md` once accepted.
