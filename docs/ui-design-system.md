# UI Revision 2.0 — design system

> Scope: `vagabond1215/Blissful-Reverie` only. Follow [repository instructions](../AGENTS.md), [project profile](../PROJECT_PROFILE.yaml), and the [current handoff](current-project-handoff.md). This is a design target, not a claim of implemented or validated behavior.

Reference: [approved composition reconstruction](design/blissful-reverie-desktop-reference.svg). Exact colors and spacing below are proposed starting values, not sampled pixels or certified contrast results. This botanical-green direction supersedes older fig/plum *proposals* for the new default only; preserve existing theme and custom palette compatibility. See [theme token foundation](theme-token-foundation-plan.md) for alias migration context.

## Palette

| Semantic role | Light | Dark |
| --- | --- | --- |
| Page | #FAF9F6 | #181C18 |
| Primary surface | #FFFFFF | #222722 |
| Secondary/raised surface | #F4F3ED | #2C332B |
| Primary accent | #46613A | #9CB58A |
| Strong accent | #30472B | #ADC69A |
| Selected surface | #E6EDDF | #354332 |
| Primary text | #242822 | #E9EDE5 |
| Secondary text | #666D63 | #B7C3AE |
| Subtle border | #DEDFD6 | #3D483A |
| Accent-button text | #FFFFFF | #182018 |

Use canonical semantic tokens (brand, surfaces, text, borders, focus, spacing, radius, elevation); status colors are separate from brand. Validate normal text contrast at 4.5:1, large text 3:1 and relevant control/focus boundaries 3:1. Statuses include text or icon, not color alone. Do not use subtle dividers as the only cue for interactive controls. Preserve light/dark, custom and holiday options, including first paint.

## Type and spacing

Georgia/local serif for wordmark and editorial workspace/recipe headings; system sans for body, rows and controls. No external font or icon service. Branding 28–32px, workspace 26–30px, recipe title 26–32px, sections 18–20px, row titles 15–17px, body 15–16px, metadata 12–13px, controls 14–15px. Body line height roughly 1.5–1.65; allow long names, translated-size text, zoom and fraction/unit alignment.

Spacing scale 4/8/12/16/24/32px; desktop controls 36–40px, touch targets preferably 44px, recipe rows 56–64px, pantry rows 44–52px, panel radius 6–8px, buttons 6px, 1px separators, icons 18–20px. Motion 120–180ms when useful; respect reduced motion. Shadows mainly for overlays. Avoid nested cards, heavy gradients, glass and pill-shaped decoration; use pills for genuine chips/segmented choices.

## Layout

Persistent top nav about 64px: leaf wordmark, optional subtitle, five destinations, Settings. Page-specific search/actions are distinct from global navigation. Desktop Recipes columns: rail about 240–260px, library about 43–44% of remaining width, details remaining; illustrative 1920px allocation 260/730/930 before padding. Use CSS grid minmax and content-driven constraints, not hardcoded viewport pixels. Cap readable text line lengths on ultrawide. Ingredients and instructions side-by-side only when detail pane itself is wide enough.

| Width | Behavior |
| --- | --- |
| >=1920 | Full three-column, capped reading widths |
| 1440–1919 | Flexible three-column |
| 1280–1439 | Compact three-column, stack detail sections if needed |
| 1024–1279 | Library/detail; accessible filter drawer |
| 768–1023 | Library with full-width details or accessible overlay |
| <768 | Single-column; accessible navigation/filter and detail back path |

Breakpoints are design candidates; adjust based on actual content/zoom evidence. Only intentional desktop pane scrolling; no per-filter-category nested scrollbars. Keep keyboard focus visible, avoid sticky header overlap; narrower layouts use normal document scroll where practical. Preserve library scroll when details change. Provide visible empty/no-results/selected/hover/focus/disabled/error states and understandable reset/retry affordances.

## Shared controls

Native semantics for buttons, inputs, checkboxes, disclosures and dialogs; consistent labels and focus rings, accessible icon names, actual selected state and no hover-only actions. One primary action per contextual task. Reuse state owners, don't create duplicate hidden controls. Modal overlays trap focus, Escape closes where safe, restore focus to trigger, confirm destructive actions, respect scroll and clean up listeners. Nonmodal desktop detail is not a dialog or focus trap.
