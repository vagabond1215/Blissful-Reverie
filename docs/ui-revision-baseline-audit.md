# UIR-02 — baseline and dependency audit (source pass)

Status: **PARTIAL / browser evidence outstanding**, December 11, 2026. Scope only Blissful Reverie; follow [AGENTS](../AGENTS.md), [handoff](current-project-handoff.md), [roadmap](ui-revision-roadmap.md), [quality gates](QUALITY_GATES.md) and [performance budget](PERFORMANCE_BUDGET.md). No runtime, catalog, schema, workflow or test changes in this source pass.

## Evidence and repository state

- Audited main SHA `86ac2ca40a6b6345eb3746218e587fc6d9e9613b` (UIR-01 squash merge, PR #253). UIR-01 PR Validate run 555 succeeded; main run 556 (48882103284) was in progress at inspection. Check again before further implementation.
- Open catalog PRs include CF-04B/C (#251, #252), Waves 29–35 (#243–249) and earlier waves; untouched. Recheck actual main and PRs before proceeding; do not import unmerged catalogs into the baseline.
- GitHub connector read repository sources, no application execution. Local checkout attempt `git ls-remote https://github.com/vagabond1215/Blissful-Reverie.git HEAD` failed with DNS resolution error. Local Node v22.16.0 is below the repository's >=24 requirement. No fresh runtime, screenshots, timings, accessibility or historical restore evidence obtained. Prior August handoff values are historical only.

## Source dependency map (pinned to audited SHA)

| Surface | Owning source / anchors | Dependencies and migration risk |
| --- | --- | --- |
| Global shell | index.html: data-view-target meals/kitchen/pantry/meal-plan/family; filter-panel; settings-panel; app.js updateView (8714), renderApp (8759), bindEvents (8922) | state.activeView, aria-current, hidden sections, filter reconfiguration, theme, persistence and Smart Shopping refresh; keep these owners and IDs until all consumers verified |
| Recipes | app.js createMealCard (8052), renderMeals (8371); meal-view / meal-grid | family constraints and diet plans, cached stock fit, equipment eligibility, filtering before pagination; signature resets page and expanded IDs; dataset.totalResults/page/pageSize; recipe-pagination.js; recipe-page-actions.js; recipe-inventory-runtime.js |
| Recipe preview and discovery | productivity-ui.js and discovery-preview-actions.js | preview markup and capture-phase document clicks; getEffectiveCookingRecipe; avoid duplicate preview/detail bodies, preserve Plan & shop delegation and scroll/focus |
| Schedule and family filters | app.js openRecipeScheduleDialog (4534), renderScheduleDialogMembers (3895), renderRecipeFamilyFilter (6212) | reviewed swap, allergy and dislike checks, attendee quantities, saved plan; don't duplicate calculations |
| Kitchen | app.js renderKitchen (8532), bindKitchenBrowse (8615); kitchen-view | equipment-model.js; shop-kitchen-workspace.js, kitchen-topbar-search.js, ownership bridge and body observer; variants, alternatives and lifecycle |
| Pantry | app.js renderPantry (8642), updatePantryEntry (5479); pantry-view/pantry-grid | pantry-workspace loader and core/filter/header modules; action loader, lists, restock-pantry-only, unit profile runtime, item settings and focus trap; preserve stock and compatible units |
| Smart Shopping | productivity-ui.js renderShopping; planner-stock.js, shopping-management.js, shopping-inventory-units-sync.js | existing today/future meal plan, stock and reviewed swap computation; copy/grouping/reference settings, Pantry ownership |
| Meal Plan | app.js renderMealPlan (7626), renderMealPlanCalendar (7609), renderMealPlanMonthView (7049), renderMealPlanWeekView (7077), renderMealPlanDayView (7180), renderMealPlanDayDetails (7194), renderMealPlanSummary (7324), day modal (7250/7272) | actual existing month/week/day renderers: preserve all supported modes, not just month. Attendance, saved adaptations and layout-height updates |
| Family | app.js renderFamily (3990), updateFamilyMember (4280); family-view | family-redesign, family-manage-fix, family-avatar-picker, family-dislikes and picker; preserve legacy preferences |
| Settings / storage | app.js loadAppState (2918), theme preferences (1866), measurement (1895), holiday (2034); productivity-settings, productivity-backup, productivity-onboarding, persistence-registry-runtime | first paint, theme aliases/holiday/custom, backup restore rollback, data compatibility |

Line numbers are navigation aids at audited SHA, not stable interfaces. RenderMeals computes family eligibility and full filtered result list before pagination; rows are rebuilt for current page. New master/detail must consume this authoritative result and preserve signature/reset semantics, with selection explicitly invalidated or reconciled, not a duplicate search pipeline. RenderApp calls persistAppState and refreshSmartShopping after the active renderer; avoid adding redundant render loops.

## Asset load order and cascade

Static head links: styles/app.css, family-dislikes.css, recipe-family-diet-mode.css. app.css imports in order: app-legacy, meal-plan-affordance, productivity, base-theme, meal-plan-sleek, topbar-docked, shopping-list-sleek, ui-cleanup, topbar-hover-fix, dashboard-contrast, shopping-management, pantry-action-bar-fix, family-shell-cleanup, kitchen-workspace-cleanup, standard-filter-rail (all .css).

Static deferred scripts in index: data ingredients/equipment/recipes; ingredient-matching, equipment-model, persistence-registry-runtime, productivity-tools, productivity-settings, productivity-backup, productivity-onboarding, productivity-ui, theme-utils, recipe-pagination, family-dislikes, family-dislikes-picker, inventory-units-core, planner-stock, recipe-substitutions, app (all .js).

Dynamic productivity-settings.js inserts stylesheet links and script elements when no matching direct href/src exists; imported CSS is not a matching direct link. It ensures visual reset before DOM ready, then loads assets in start(): persistence, meal-plan affordance, shopping reference/management, Pantry redesign/lists, Family/Pantry refinements, recipe pagination/actions, topbar, restock-pantry-only, workspace flow, UI polish, shopping readiness/discovery, Pantry workspace/actions, responsive hardening, shop/Kitchen, then Settings disclosure. Dynamic script insertion order is not proof of execution order; measure actual loaded resources and timing in browser. pantry-workspace.js loads core, filters and header; pantry-workspace-actions.js loads popover/refine, inventory-units-core/rebase, package defaults, legacy preferences, row runtime, shopping sync, item settings/focus trap and recipe inventory runtime.

Risk: styles/theme-foundation.css already defines semantic brand/surface/text/border/focus/radius tokens with !important and alias mappings for light/dark; UIR-03 should audit this owning layer and actual computed styles, not introduce competing root tokens in app.css. Verify persisted palettes, holiday settings, first paint and actual override precedence. Do not delete imported/dynamically loaded rules simply because their file name looks obsolete. Retired Kitchen-mutating Restock loaders must stay retired.

## Lifecycle risk register

- High: document-level discovery capture handlers and preview overlays; ensure exactly one action, stable focus/scroll, no double invocation on repeated navigation.
- High: Pantry filter subtree MutationObserver (pantry-workspace-core.js); shop-kitchen-workspace body observer, inventory-change listener and delegated events; inspect actual ownership, frequency and cleanup, avoid new observer loops.
- High: known 412px sticky header intercepts Pantry overflow; reproduce separately, retain Lists route. Not fixed in audit.
- High: dynamic assets and source-wiring tests assert script sequence, selectors and key labels; update intentional contract changes with functional regression, not blanket test removal.
- Medium: month/week/day calendar layout height and modal focus/scroll; check all modes.
- Medium: long sessions retain mounted workspaces; measure DOM/resource convergence rather than assume leak.
- Existing separate follow-up: generated recipe separation; not UIR scope.

## Persistence and fixture protocol

Registry source contains 22 definitions (verify in runtime before relying on counts); older handoff's 21-key statement is historical. Key groups: blissful-app-state, meal-plan, favorites, pantry-favorites, theme, holiday-themes, measurement; shopping-settings, shopping-item-profiles, shopping-recipe-references, shop-active; pantry-usage, pantry-stock-history, inventory-unit-profiles, inventory-unit-schema-v1, inventory-legacy-unit-preferences-v1, pantry-view-settings, pantry-favorites-only, pantry-lists, family-dislikes, onboarding-dismissed, pantry-unit-preferences (all blissful- prefixed). JSON vs raw encodings are registry-owned. Backup envelope app='Blissful Reverie', version=1, exportedAt, data containing storage strings. Existing tests/productivity-backup.test.js and tests/persistence-registry.test.js exercise serialization, unknown key exclusion, prevalidation and simulated write rollback but do not establish a populated historical UI restore baseline.

Fixture recipe (not an executed fixture): use isolated fresh Chromium storage, synthetic family member with birthday Feb 29 and legacy dislike, second member with diet, owned equipment variant, stocked and zero-stock ingredient, compatible non-default unit profile, pantry list, favorite, today/future and past plan, attendees/guest count, reviewed adaptation, metric preference and dark theme. Create via existing UI from actual valid catalog IDs, export with existing backup; record fixed date/timezone and originating commit. Obtain an earlier-version fixture from an explicitly identified historical checkout if testing legacy schema, not a fabricated older export. Restore into a separate fresh context, reload, re-export and compare canonical state/expected normalization, Smart Shopping and family conflicts. Inject malformed and unknown fields in copies, verify no partial state change. Never use private household data or live storage. Save fixture/test only in an approved separate bounded change. Actual fixture generation and round trip remain outstanding.

## Existing automated coverage

At audited SHA tests/browser includes planner, kitchen-equipment, family-dislikes, homemade-stocks, dessert-catalog, planner-food-constraints, recipe-diet-swaps, recipe-pantry-actions, smart-shopping-regressions specs plus server.cjs. Playwright config uses 1440x900 desktop Chromium, Pixel 7 mobile, UTC, one worker, retained failure traces and loopback 4173. Existing browser coverage is broader than the original handoff summary. Inspect each spec before designing new coverage; don't infer current pass from existence. Integration-wiring checks exact script order and family diet mode, plus shopping labels and behavior. Existing Node scripts include test:recipe-pagination, test:recipe-family-actions, test:recipe-inventory-runtime, test:discovery-preview, test:planner-stock, test:persistence-registry, test:backup, test:wiring and others.

## Remaining UIR-02 execution checklist

- [ ] Repository-capable local checkout pinned to current main; Node 24 and locked dependencies (`npm ci`); record SHA, OS/browser, fixture, date and command outputs.
- [ ] `npm test`, `npx playwright install chromium`, `npm run test:browser`; record actual results and hosted Validate.
- [ ] Fresh and populated screenshot matrix at 1440x900/375x812 in light/dark, plus 1920x1080 and 412px Pantry overflow. Include all five destinations, recipe detail/discovery, Lists/Smart Shopping, Restock, item settings, family dialog, Settings and backup. Screenshots must not expose private data.
- [ ] Capture actual CSSOM/link order, computed tokens, script resource timing and DOM anchors; compare before/after initial paint, theme switching and navigation.
- [ ] Generate historical fixture and restore/re-export as above, record outcomes.
- [ ] Record actual catalog counts, DOM counts and sample method: proposed three warm-ups and ten repetitions per action, report median/range with environment and fixture. Actions initial usable load, search/filter/pagination, selection, Pantry search, shopping derivation and repeated overlays/navigation. Instrument observer/listener/DOM retention as feasible; report limitations. Synthetic 1k/5k/10k/25k fixtures deferred if valid data generator not yet available; no invented hard performance thresholds.
- [ ] Document screenshots, reproducible evidence and measured risk/ownership updates; resolve or explicitly accept blockers with project owner before closing UIR-02.

**UIR-03 recommendation (conditional):** once baseline is accepted, isolate canonical token ownership in theme-foundation.css and its actual load path, preserve aliases and existing palette preferences, verify first paint/contrast, no component rewrite in token pass. Do not start runtime UIR-03 yet.


## UIR-02B evidence update — December 11, 2026

Existing GitHub Validate evidence was inspected through the actual job logs. Both main run [556](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48882103284) and PR #254 run [557](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48882495759) completed successfully. Both installed locked dependencies, ran npm test and installed Playwright Chromium, then executed 36 passing browser tests under Node v24.22.3. Main browser suite took 5.8m, PR suite 6.9m (suite duration, not UI benchmark). Validated 794 ingredients / 502 curated recipes and 22 registered persistence keys. PR run used Chromium 159.0.8154.6 (Playwright v1255). These are verified existing hosted results, not newly measured screenshots or interaction performance. Local checkout still fails DNS and local Node is v22.16.0; no Codex execution session is exposed in this chat.

To obtain additional evidence independently of the normal test suite, isolated collector `tests/diagnostics/uir-02b.cjs` and branch-only `.github/workflows/uir-02b-baseline.yml` are proposed in PR #254. The collector uses loopback only, synthetic state, screenshots, computed CSSOM/resource order, fixed time, interaction samples, an exported current-version fixture, restore checks and repeated navigation. Run from Node 24 after npm ci and Chromium installation with `node tests/diagnostics/uir-02b.cjs`. It writes report.json and PNG/JSON evidence to test-results/uir-02b; the proposed workflow uploads that directory. Each failed action is recorded; do not interpret a partial run as completion. Timing includes Playwright action and frame settling, not pure renderer time. No hard budget is introduced. Historical-version fixture, broader overlays, validated fixture completeness and lifecycle instrumentation remain explicit follow-ups. Collector is not yet execution-validated. Do not merge diagnostic workflow or mark UIR-02B complete until evidence reviewed; remove temporary CI trigger if no longer needed. UIR-03 remains gated.
