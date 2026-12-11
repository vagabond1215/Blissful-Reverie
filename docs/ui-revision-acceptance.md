# UI Revision 2.0 — acceptance and regression

> Scope: `vagabond1215/Blissful-Reverie` only. Follow [repository instructions](../AGENTS.md), [project profile](../PROJECT_PROFILE.yaml), and the [current handoff](current-project-handoff.md). This is a design target, not a claim of implemented or validated behavior.

Authoritative gates: [QUALITY_GATES](QUALITY_GATES.md), [PERFORMANCE_BUDGET](PERFORMANCE_BUDGET.md), [browser smoke](browser-smoke-test-checklist.md), [visual QA](visual-qa-checklist.md). This checklist is not evidence that checks have run.

## Per-pass review

- [ ] Scope/owning renderer and base SHA recorded; PR diff is bounded; no unrelated catalog changes.
- [ ] Focused tests and full `npm test` for implementation; PR and merged-main Validate checked.
- [ ] Browser interactions verified on desktop and narrow viewport in both themes where relevant.
- [ ] Keyboard, visible focus, semantic labels, reduced motion, zoom, long strings and no clipped content.
- [ ] Repeated navigation and overlay open/close; Escape, modal trap, focus return, scroll preservation and cleanup.
- [ ] Historical localStorage and backup round trip if state touched; no renaming stable IDs/keys without migration.
- [ ] Measured performance and lifecycle evidence when affected; unperformed checks explicitly reported.
- [ ] Handoff and next pass updated without claiming unverified behavior.

## Functional parity matrix

| Surface | Required scenarios |
| --- | --- |
| Recipes | Search all catalog, sort, filters and counts, reset, favorites, pagination, selection, zero/one detail mount, empty state, long names, servings, readiness, alternatives, reviewed swaps, family mode, allergies/dislikes, discovery eligible/previously made, Plan & shop |
| Homemade | Existing measured yield, tracked input checks/debit/output credit, no deduction on planning, storage notes, unverified macros excluded |
| Pantry | Stock edits, compatible units, lists, favorites, filters/sort/tags, item settings lazy mount, conversions, process UI, Restock and overflow at 412px |
| Smart Shopping | Direct Pantry load, today/future scope, repeated quantities, guests/servings, zero stock, reviewed swaps, persisted adaptations, grouping/store/reference/copy parity |
| Kitchen | Everyday and All, disclosure, full-catalog aliases/size search, ownership/variants, alternative requirements, persistence |
| Meal Plan | Calendar navigation, schedule/edit/remove, attendees, guests, actual macros, historical conflicts, shopping route, no stock deduction |
| Family | Manage/add/remove confirmation, avatar matrix, Feb 29, calorie target, diets/allergies/dislikes incl legacy, shared conflict rules |
| Settings | Appearance and advanced preferences, onboarding, local backup/export/import, rollback invalid restore, reload |

Add browser scenarios for selecting recipe details without shifting list, filter invalidation, discovery outside current page, favorite without unintended selection, keyboard Back/focus and end-to-end recipe → Meal Plan → Pantry Smart Shopping across reload.

## Visual matrix (final acceptance)

Both light and dark: 3440x1440, 2560x1440, 1920x1080, 1440x900, 1366x768, 1024x768, 768x1024, 412x915, 375x812. Test 200% zoom and text enlargement, long names, blank/populated states, adequate contrast and accessible touch targets. Compare primary desktop with the design reference; prioritize correct content and behavior over pixel matching. Use current fresh screenshots for defects. No horizontal page overflow at narrow widths; intentional panes must have reachable controls and no nested scroll traps.

## Commands and measurement

Node 24; `npm ci`, `npm test`, `npm run validate:data`, `npx playwright install chromium`, `npm run test:browser`. On Linux runners lacking dependencies use the README's `--with-deps` option. Use existing focused scripts (matching, pantry, productivity, backup, wiring) as appropriate. Browser suite already covers Kitchen disclosures and recipe-to-shopping, but new master/detail needs expanded scenarios.

Record SHA, browser/OS, dataset, viewport, warm-up and samples. Baseline initial usable render, full-catalog search/filter/sort, pagination, one detail mount, discovery, Pantry, Smart Shopping, repeated navigation/overlay cycles and retained DOM/resources. Proposed synthetic recipe fixtures 1k/5k/10k/25k (not live counts), distinct valid IDs and representative metadata; no production data mutations. No arbitrary hard timing/memory gate before accepted reproducible baseline. Keep correctness and persistence independent of performance. Historical August measurements in handoff are context, not a new baseline.

## UIR-01 documentation review

Documentation-only: check relative references, pass sequence, mockup corrections, preservation of existing handoff and unchanged runtime/data/tests/workflows. No local npm/browser run required for documentation alone; report hosted status if available. UIR-02 must obtain actual baseline evidence before presentation changes. The screenshot is represented by a reconstructed SVG; original binary not included. No claims of implementation, visual verification or measured improvement.
