# UI Revision 2.0 — roadmap

> Scope: `vagabond1215/Blissful-Reverie` only. Follow [repository instructions](../AGENTS.md), [project profile](../PROJECT_PROFILE.yaml), and the [current handoff](current-project-handoff.md). This is a design target, not a claim of implemented or validated behavior.

**Status:** UIR-01 and UIR-02 merged (#253, #254). Validate #565 passed on main. [UIR-03 implementation and measurements](ui-revision-token-work-order.md#uir-03-implementation-and-measurements) are on a feature branch for #256. Require green PR Validate, connector review, integration and merged-main Validate before UIR-04. Preserve [existing defect assignments](ui-revision-baseline-audit.md#uir-02g-baseline-acceptance-and-defect-disposition). UIR-P01 (#255) independently tracks historical package preference compatibility before UIR-16/final integration; no defect is waived. The approved desktop concept is reconstructed in [the reference wireframe](design/blissful-reverie-desktop-reference.svg); the original generated screenshot remains in the design conversation, not committed as a binary. The design system, workspace specifications and acceptance criteria are [here](ui-design-system.md), [here](ui-workspace-specifications.md) and [here](ui-revision-acceptance.md).

## Goal and non-goals

A calm, legible digital cookbook and household food-management workspace, suitable for continued catalog expansion. Replace expanding recipe cards with a bounded master list and contextual detail pane. Keep Recipes, Kitchen, Pantry, Meal Plan and Family as the five primary destinations; Settings is a utility. Smart Shopping, Lists and Restock belong to Pantry. Prefer typography, spacing and dividers over cards, gradients and decorative chrome.

Preserve static HTML/CSS/JS, browser-local state, stable identifiers, existing backups and all accepted behavior. No framework, backend, account, synchronization, notification center, new nutritional methods, mandatory photos or data-schema rewrite. Drag/drop, recurring plans, new category schema and novel features require separate approval.

## Pass sequence

Each pass has a bounded scope and must satisfy relevant [quality gates](QUALITY_GATES.md). These are implementation units, not duration estimates; group tightly coupled passes in a feature PR when an intermediate state would break functionality. No runtime work is authorized by UIR-01.

| Pass | Scope | Exit criterion |
| --- | --- | --- |
| UIR-01 | Formal design documentation | Design, behavior, reference, gates, handoff; docs-only diff |
| UIR-02 | Baseline and dependency audit | Recorded main SHA, screenshots, owners, fixture, repeatable baseline and risk map |
| UIR-03 | Canonical design tokens | Light/dark tokens, aliases retained; first paint and contrast checked |
| UIR-04 | Shared components | Semantic controls, buttons, rows, icons, focus, dialogs standardized |
| UIR-05 | Application shell | Five destinations, settings, page actions and responsive navigation functional |
| UIR-06 | Recipes workspace | Three-column layout and narrow-screen fallback; existing behavior maintained |
| UIR-07 | Filter rail | Counts, disclosure, options search and reset use owning state |
| UIR-08 | Compact recipe library | Full-catalog search, 24-row default pagination, favorites, stable selection |
| UIR-09 | Selected recipe detail | Exactly one lazily mounted detail body; aligned ingredients, steps, metadata |
| UIR-10 | Recipe actions | Serving, favorites, planning, diet and reviewed swap parity |
| UIR-11 | Homemade preparation | Measured batch yield, existing Make & add to Pantry transaction, storage |
| UIR-12 | Discovery | Automatic eligible recipe chips, selected preview and scheduling continuity |
| UIR-13 | Recipes acceptance | Mockup comparison, browser, functional and performance review |
| UIR-14 | Pantry inventory | Flat inventory rows, search and filters, stock and list controls |
| UIR-15 | Pantry item settings | Lazy advanced controls, conversions, processes and accessible overlay |
| UIR-16 | Lists and Smart Shopping | Pantry-owned workflows, store/group/copy and quantity parity |
| UIR-17 | Restock | Focused existing workflow; address overflow interaction with evidence |
| UIR-18 | Kitchen | Everyday/All, search, ownership, variants and alternative rules |
| UIR-19 | Meal Plan | Calendar and selected-day detail, attendees, macros and conflicts |
| UIR-20 | Family | Member fields, management, avatar and dislikes parity |
| UIR-21 | Settings and onboarding | Existing appearance, first-run, backup/restore preserved |
| UIR-22 | Responsive refinement | Full width matrix, zoom, no clipping or scroll traps |
| UIR-23 | Dark theme and accessibility | Contrast, keyboard, focus restoration, reduced motion |
| UIR-24 | Large-catalog optimization | Measured fixtures, demonstrated bottlenecks corrected |
| UIR-25 | Legacy cleanup | Remove only proven obsolete rules/handlers; no functionality loss |
| UIR-26 | Final integration | Full gates, main Validate, browser evidence, docs/handoff |

## Parallel development

Keep [Culinary Foundations CF series](culinary-foundations-roadmap.md) and seasonings/frostings/glazes/convenience-mix waves independent. No catalog edits, renumbering, merges or PR administration as part of UIR-01. At orientation, open PRs included CF-04B/C (#251/#252) and Waves 29–35 (#243–249), among earlier waves; this is a snapshot, not authority for future work. Recheck live main, PRs and hosted checks before starting each pass. UIR filters must use catalog metadata rather than fixed categories or counts; overlapping browse families are a presentation mapping only.

## Technical ownership and migration

Existing owners: `index.html` shell and script order; `scripts/app.js` state and rendering; `scripts/recipe-pagination.js` bounded pages; `scripts/recipe-substitutions.js`, `scripts/ingredient-matching.js`, `scripts/equipment-model.js`, `scripts/planner-stock.js` domain rules; `scripts/productivity-ui.js` derived UI; `scripts/persistence-registry-runtime.js` backups and storage; Pantry, shopping and family feature runtimes retain ownership. `styles/app.css` imports legacy and newer layers; additional styles/scripts may load through the shell or runtime, so audit actual cascade and lifecycle before restructuring.

Prefer coherent changes in owners over another blanket override. Proposed eventual CSS organization: design-system (tokens, typography, controls, layout, themes), shared components (nav, filters, toolbar, rows, detail, dialogs, statuses), workspace styles, responsive rules. Proposed UI modules only if warranted by audit: workspace shell, recipe library, recipe detail, filter rail, dialog controller. Do not move domain calculations into view modules. Preserve compatibility aliases during incremental migration and remove obsolete selectors only after browser verification. Keep temporary selection, disclosure and scroll state separate from stored domain state; any new persisted preference needs registry and backup coverage.

## UIR-02 work order

Documentation and measurement first; no visual redesign or catalog changes. Use a local repository-capable execution surface, Node 24 and isolated Playwright Chromium. Record main SHA, open PRs and Validate status; inventory CSS import/dynamic load order, runtime wrappers, DOM IDs, render owners, event delegation, focus and storage keys. Capture current Recipes (collapsed/open/discovery), Kitchen, Pantry (including Lists/Smart Shopping/Restock/item settings), Meal Plan, Family and Settings/backup in both themes at 1440x900 and 375x812, plus 1920x1080 and the known 412px Pantry overflow case. Capture populated and fresh state, no private household data. Build a synthetic historical backup fixture with stable IDs, scheduled meals, swaps, pantry units, family and preferences; exercise restore without modifying production data. Record initial render, search/filter/page/selection, DOM counts, repeated navigation/overlays and retained growth using the performance policy. Record actual environment, dataset and sample method; no invented thresholds. Extend baseline test coverage only in a separately scoped, reviewed change if required. Deliver a baseline report, dependency/risk map, reproducible commands and UIR-03 ownership recommendation. Explicitly flag unavailable browser/runtime evidence; source inspection is not browser validation.

## Git and reporting

Use a feature branch/PR for broad UI changes; no force push. Require focused tests, full npm test, browser checks and PR/merged-main Validate for implementation. Documentation-only passes report scope and link verification without claiming runtime tests. Each continuation report: pass, summary, files, focused/full tests, browser evidence, hosted Validate, blockers, next pass. Keep existing handoff follow-ups intact.
