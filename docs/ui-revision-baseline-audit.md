# UIR-02 — baseline and dependency audit

Status: **MEASURED BASELINE AND ARCHIVE REVIEW RECORDED / targeted execution gates outstanding**, December 11, 2026. Scope only Blissful Reverie; follow [AGENTS](../AGENTS.md), [handoff](current-project-handoff.md), [roadmap](ui-revision-roadmap.md), [quality gates](QUALITY_GATES.md) and [performance budget](PERFORMANCE_BUDGET.md). No runtime, catalog, schema, workflow or test changes in this source pass.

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


## UIR-02C — first hosted evidence and collector correction

UIR-02B [diagnostic run 1](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48886067541) failed with partial evidence, not a production regression. Node 24.22.3, Chromium 159.0.8154.6 and dependencies succeeded. The [46 screenshots and report archive](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48886067541/artifacts/16574981367) includes 40/80 matrix captures (all fresh-state combinations); artifact expires January 10, 2027. At 412x915 both themes, the More Pantry actions button is visible but the topbar #pantry-topbar-search intercepts its center hit and blocks normal Playwright pointer clicks. This is the existing confirmed issue, not fixed in this pass. No timings, populated matrix or backup results were produced. The collector timed out in a schedule lookup after favorite rerender and on the hidden source #filter-search (Recipes uses #recipe-topbar-search-input). Existing [Validate run 558](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48886067240) completed successfully.

UIR-02C corrects the test-only collector: uses visible workspace search controls, checks propagated search state, schedules through the actual card action without the unnecessary favorite rerender, seeds a real favorite and valid leap-day date, independently exports a fixture even if individual steps fail, records planned dates and list membership, checks restored plans/favorites/shopping, resets browse filters before measurements, isolates each measurement and records CDP DOM/listener counters plus overlay focus return. The previous evidence remains intact. New collector syntax was parsed; execution results must be reviewed separately. Genuine historical-version export remains outstanding; current seed/export is not historical evidence. No production or catalog changes. Keep UIR-03 gated. The PR-specific hosted workflow is used because this chat has no Codex task launch capability.


## UIR-02D — measured baseline review (December 11, 2026)

Read actual completed job logs for [diagnostic run 2](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48887573307) and [Validate 559](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48887573327). Both succeeded at head `15b1a87ac0df71c7694437c46f8fccd83298c890`. Node 24.22.3, Chromium 159.0.8154.6, ubuntu-latest hosted runner, UTC fixed synthetic date December 7, 2026. npm ci, npm test, Chromium install and all 36 existing browser tests passed (browser suite 4.4 minutes). Data validation: 794 ingredients, 502 curated recipes, 22 persistence keys. Observed runtime Recipes total 1,050, 24 mounted cards. No production runtime/catalog modifications in PR #254.

Evidence: [run 2 artifact](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48887573307/artifacts/16575692519), 8,757,391 bytes, SHA256 9fa31e627b29b74e90c8f661691a7c491125209d2aa3ece519aad784ed816c69, expires January 10, 2027. Contains 93 screenshots, all 80 planned workspace matrix captures, report.json, asset snapshots and synthetic backup files. This review inspected log summaries, not individual screenshot pixels or raw artifact contents; archive evidence durably before expiration. The successful collector exit confirms its explicit gates, not every manual acceptance criterion.

### Desktop interaction baseline

1440x900, light, synthetic populated context, 3 warm-ups and 10 measured repetitions per group, Node performance.now around Playwright action(s) and two animation frames where applicable. Times include automation/action overhead, not pure renderer or network timing. Reload to grid is not a cold-start/first-paint benchmark. No hard performance budget is established.

| Action | Median ms | Min ms | Max ms |
| --- | ---: | ---: | ---: |
| Recipes search | 80.3 | 71.6 | 121.1 |
| Favorite filter toggle | 107.5 | 91.9 | 156.8 |
| Recipe next page | 112.7 | 97.9 | 128.9 |
| Recipe detail open | 91.7 | 79.5 | 115.8 |
| Reload to recipe grid | 352.9 | 309.6 | 518.0 |
| Pantry search | 940.1 | 417.8 | 1183.4 |
| Smart Shopping open | 3171.7 | 2456.1 | 3855.3 |

Prioritize profiling Pantry search and Smart Shopping in their owning later passes, not optimizing from these timings alone. Re-run equivalent fixture, environment and method for comparisons; document catalog drift.

### Lifecycle and persistence

13 navigation/Lists cycles: all returned focus to trigger, zero visible dialogs after closure, 36,156 document elements at each observation, 24 recipe cards and zero open recipe disclosures. CDP nodes fluctuated 276,075–562,654 and JS event listeners 6,387–7,339; final observation 350,709 nodes / 6,471 listeners, two documents throughout. No monotonic increase demonstrated; no garbage-collection normalization or heap snapshots, so this does not prove leak absence. Collector pantryRows is immediate grid children (36 groups), not a count of individual pantry entries. Heap metric unavailable. Broader overlay/lifecycle checks remain unperformed in this collector.

Current-version synthetic backup: exact registered values immediately after restore; malformed app-state rejected without mutation; unknown key excluded; no changed exported keys after reload; plan and favorites equal; restored shopping region rendered. Successful exit establishes three scheduled dates and reviewed-recipe identity per collector gates, not the exact saved swap semantics or historical schema compatibility. Existing reviewed-swap browser tests passed. Need inspect fixture payload and actual saved adaptation/guest/units, and restore a real historical-version export from pinned older revision. No private data used.

### Known defect and residual gates

All four fresh/populated light/dark 412x915 cases reproduce the Pantry overflow interception. Button center hits #pantry-topbar-search; normal click times out. Do not change runtime in UIR-02. Preserve known Lists workaround, route fix to UIR-17 or separately authorized browser-verified correction.

- [x] Hosted Node 24 environment, locked installs, full automated regression/browser tests.
- [x] Fresh and populated 80/80 screenshot capture and actual timings; current-version synthetic backup round trip.
- [x] Lifecycle observations and known mobile defect reproduction.
- [ ] Visually inspect captures and review raw CSSOM/computed token/resource snapshots; preserve evidence beyond artifact expiry. First paint and custom/holiday theme precedence not established.
- [ ] Confirm fixture completeness; generate/restore genuine historical export; verify actual normalized state and reviewed substitutions. Broader overlay/keyboard checks (Restock, item settings, discovery, Family, backup UI) and first-run coverage remain to be reviewed.
- [ ] Record accepted baseline and close outstanding gates or explicit owner-approved deferrals before runtime UIR-03.

### Tool routing and next bounded pass

GitHub connector for routine inspection, documentation, PR administration and small reversible corrections; repository-capable Codex or existing hosted diagnostic runner only for actual runtime/browser work. No separate Codex task was launched here. UIR-02E: review archived evidence, perform outstanding historical fixture/visual checks in a capable environment and retire the temporary PR-only workflow before merging the baseline PR. Connector may prepare the UIR-03 token ownership checklist but must not modify production CSS/JS until acceptance. Existing CF and seasonings/dessert waves remain independent.


## UIR-02E — archive and source review

Downloaded the run-2 archive (artifact 16575692519), verified exact SHA256 against GitHub, and inspected all 100 ZIP entries. Reviewed contact sheets of all 93 screenshots (80 workspace matrix plus four recipe-detail, four Settings, four overflow and one Smart Shopping capture). All 80 matrix PNG dimensions match their requested viewport; report records correct theme/viewport and no sampled page-level horizontal overflow. Fresh-state contexts contain default starter Family members (Alex/Riley), not a completely empty household; onboarding was bypassed for measurements. Populated contexts show synthetic family, scheduled dates, owned equipment, list membership and discovery suggestion. Mobile top bars visibly crowd/crop labels, filters occupy much of Recipes/Kitchen first viewport, and existing Recipe details expand vertically; dark Family chips remain light and visually prominent. Desktop grid/detail and long Pantry are confirmed as baseline visuals, not design acceptance. Contact-sheet inspection is not exhaustive pixel-level contrast, keyboard or scroll testing. No full discovery preview, Restock, item settings, Manage Family, backup import UI or first-run overlay capture exists in the archive.

Raw DOM counts across matrix: Recipes 2,424–2,474; Kitchen 1,850–1,900; Pantry 35,411–35,461; Meal Plan 35,575–35,658; Family 35,981–36,093. Sequential workspace order matters; later counts include retained preceding workspaces. No page horizontal overflow in captured matrix does not establish internal navigation clipping or reachability. Preserve known 412px overflow finding.

Four 1440x900 asset snapshots agree on 33 top-level CSS sheets, 15 app.css imports and 57 script elements. Direct theme-foundation.css appears after the initial app.css, family-dislikes and recipe-family-diet-mode sheets and seven dynamic reset sheets; later workspace sheets and productivity.css/shop-list-outline.css/shop-store-mode.css follow it. Several files are both imported and directly linked. Dynamic scripts are mostly async even where defer is set, so DOM order is not execution order. All four resource arrays are empty: no resource-timing evidence; first-paint and custom/holiday precedence not established. Computed baseline values agree across fresh/populated light/dark: brand-primary #6d3b58/#d29ab9; brand-soft #eadce5/#4a3040; brand-accent #b05e3c/#e28b60; page #f6f0e5/#181412; card #fffcf7/#211b1d; panel #f3eadf/#2b2426; text-primary #2b2522/#f7eee7; text-secondary #5f5650/#d2c3ba; text-muted #756a63/#bdafa7; subtle border #d8cbbe/#493c40; strong border #aa998c/#725f66; focus #2563eb/#60a5fa; radius-md 12px both.

Raw current-version fixture verifies 11 exported keys, stable synthetic member IDs, leap-day birthday (2000-02-29), legacy dislike note, Vegan diet, cast-iron-skillet ownership, Instacart list containing pasta-chickpea, metric preference, dark mode and persisted favorite. Three dated plan entries December 6/7/8 each store the reviewed dairy-butter-unsalted -> alt-butter-vegan swap and attendance synthetic-sam; December 8 has one guest. Pantry unsalted butter normalized from 2 cups to 4 sticks, vegan butter 0.25 cup, cauliflower zero cup. Current and restored exports show unchanged keys/values after reload per report. Custom palette override, explicit inventory-unit profile, structured dislikes and true historical schema restore are not demonstrated by this fixture. Do not treat current-version round trip as historical compatibility.

Historical source identified by repository commit history: `73ab0c95eb75a112b9c9f75dace2a48b4f87c998` (parent of August 14, 2026 registry centralization `96c143f51d84306efb8c9fa1a143d14458db2130`). Read its productivity-tools.js and productivity-backup.js: original createBackup/restoreBackup and export/import UI exist; this is a genuine candidate predating the centralized registry. Still requires execution, not an exported fixture yet. Use an isolated checkout/worktree of that SHA, create synthetic state using valid IDs for that revision, export through original UI/API, then restore into current app in separate context and compare documented supported fields and migrations. Record unsupported historical keys and exact normalization. No production checkout/storage mutation.

Connector-safe UIR-02E source work complete. Remaining execution: historical export/restore, missing overlay/keyboard/first-run capture, actual initial paint/resource timing, custom/holiday palette precedence. See [UIR-03 implementation preparation](ui-revision-token-work-order.md) for the next bounded source plan; no runtime token changes are authorized by this review. Preserve artifact before January 10, 2027; the archive was downloaded and verified, not committed to Git. Record any approved deferrals explicitly before closing UIR-02. Temporary diagnostic workflow remains on PR #254 until required execution completes, then remove or intentionally retain under review.
