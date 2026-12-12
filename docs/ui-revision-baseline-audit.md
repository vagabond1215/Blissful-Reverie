# UIR-02 — baseline and dependency audit

**UIR-02G, December 11, 2026 — baseline evidence accepted for staged implementation, PR validation/merge pending.** See [execution results](#uir-02f-results) and [defect disposition](#uir-02g-baseline-acceptance-and-defect-disposition). Earlier checklists and environment limitations below describe their respective passes.

## Initial evidence and repository state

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

## UIR-02F results

**Decision on December 11, 2026 — hold UIR-03 runtime work for owner review.** The targeted checks found existing compatibility, appearance and keyboard defects. No deferrals have been approved. The 412px Pantry overflow remains reproducible in the earlier four captures. Keep the Lists workaround. This pass leaves production, catalogs and Validate unchanged.

### Scope and reproduction

The PR #254 starting head was `801d2756f8947ccf38069be79bfb5f17357c6db7`. Its application files matched main `86ac2ca40a6b6345eb3746218e587fc6d9e9613b`. Main Validate [48882103284](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48882103284), PR Validate [48890795703](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48890795703) and diagnostic [48890795698](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48890795698) succeeded before this pass. The temporary branch workflow was retired. Retain the earlier 02D/02E measurements. The downloaded UIR-02D.zip matched the SHA-256 above.

Windows 10.0.26300, Node v24.14.1, locked Playwright 1.65.2, Chromium 159.0.8154.6, localhost only. UTC calendar fixed to December 7 at noon or December 25 for holiday tests. Desktop 1440×900 and touch emulation 375×812. Fresh isolated contexts with synthetic data only. Run from the repository root with an unused ignored checkout path.

```sh
node --version
npm ci
npx playwright install --with-deps chromium
npm test
npm run test:browser
git clone --local --no-checkout . work.local/old
git -C work.local/old checkout --detach 73ab0c95eb75a112b9c9f75dace2a48b4f87c998
node tests/diagnostics/uir-02f.cjs
```

Locked install and browser install succeeded. All npm test groups passed with the existing warning about 418 ingredients unused before runtime generation. The sandbox redirected Playwright's cache, so the first browser attempt failed at launch. Using the installed browser, **36/36 passed** in 7.0 minutes. Run the collector after the browser suite because Playwright clears test-results. [Collector](../tests/diagnostics/uir-02f.cjs) sections can run separately. It shares navigation and fixture helpers with 02B. Its exit status reports collection errors. Review the measurements for product failures even after a clean exit.

### Pre-registry compatibility

The [historical fixture](../tests/diagnostics/fixtures/73ab0c9-backup.json) came from a clean detached clone at the SHA above. Original v1 createBackup ran in that page, including its runtime extensions. The seed supplied synthetic family, filters, stock, favorites, metric and holiday settings. The old UI scheduled the meals, checked equipment, assigned a list and switched mode. The current swap filter hid the old recipe, so the historical case used plain title search. IDs of newly scheduled entries vary on regeneration. No reviewed swap exists in this export. The archived current fixture remains the swap reference.

- All ten exported strings matched immediately in an isolated current context. The external sentinel survived import and reload. An unknown overwrite in a copy was ignored. Invalid app-state JSON in a separate copy was rejected with zero storage changes.
- December 6–8 entries retained entry IDs, `crispy-smashed-potatoes-herb-butter`, both synthetic members, servings and the December 8 guest. The day dialog showed both attendees enabled with no conflict message despite Sam's Vegan diet and the as-written butter recipe. Do not infer a reviewed adaptation or general conflict safety. Smart Shopping rendered missing ingredients.
- Family IDs, leap-day date, diet and legacy dislike text survived. Air fryer, both favorites, metric, dark palettes, Christmas settings, Instacart membership for pasta-chickpea and the unit schema marker survived. The **old app** had already normalized two cups unsalted butter to four sticks. Vegan butter stayed 0.25 cup and cauliflower zero cups.
- Reload added empty meal categories and as-written family diet mode plus Kitchen categories, everyday scope and empty specialty. The current export also contained the target's onboarding dismissal and legacy-unit marker, omitted by the old exporter. Explicit custom unit profiles and structured dislikes were absent from this fixture.
- **Loss on reload** in blissful-shopping-item-profiles affected dairy-butter-unsalted, dairy-butter-salted and dairy-buttermilk. Each lost purchaseMode=package and packageSize=4, retaining store. No equivalent replacement was verified. Preserve the original file for review. The first shopping capture timed out after import. Replaying the same file with a longer automation timeout produced the shopping evidence.

### Theme precedence

Each viewport yielded 24 state observations. Fresh load used light with no stored theme. Settings switched to dark, wrote both palettes and retained dark after reload. Mode-only and saved default palettes resolved correctly. Missing fields used independent defaults. Legacy primary beat main, dark main worked, and background/accent/accentSecondary mapped to neutral/accent1/accent2. Short hex expanded to uppercase six-digit values. Unsupported mode and malformed JSON fell back to light. Invalid hex fell back per field while valid #ABCDEF survived. Reading malformed JSON left the original string intact. Mode, pressed control and computed color scheme agreed across all observations.

**Two separate defects** affect customization. Advanced appearance computed to `display: none` in both modes (base-theme.css). The diagnostic dispatched change on hidden text inputs to exercise the actual handler. Visible editing remains blocked. Both saved palettes, inline values and Settings inputs reflected the edits. Reload and isolated backup import preserved the exported values. Normal inline declarations lost to the following important aliases and semantic definitions in theme-foundation.css, verified by matching root CSSOM rules and resolved values.

| Alias → owner | Light inline → computed | Dark inline → computed |
| --- | --- | --- |
| --brand → --brand-primary | #13579B → #6D3B58 | #ABD123 → #D29AB9 |
| --neutral → --surface-page | #FEAABC → #F6F0E5 | #154365 → #181412 |
| --accent-1 → --brand-success-soft | #127755 → #DDE9DD | #987654 → #2D4230 |
| --accent-2 → --brand-accent-soft | #BC2356 → #F4DED3 | #ACDEFF → #4C2E24 |

Enabled and allowed Christmas set christmas-day metadata and default preset inline values through a dark-to-light switch. Saved custom colors and base inputs remained intact. Disabled, New Year only and ordinary-day cases left metadata absent and applied the custom inline values. Computed colors stayed mode-specific throughout.

Sampled light/dark solid text contrast ratios were 13.32/15.98 on body, 14.87/12.54 on selected Recipes, 14.76/14.80 on Plan & shop, 11.20/11.27 on the curated badge and 12.69/13.26 on selected mode. Plan & shop border versus fill measured 1.55/1.62 and selected Recipes 2.70/2.42. Review where the boundary carries meaning. These samples do not establish whole-page accessibility.

### Initial paint and assets

One native load per cell. Each returned **44 CSS and 57 JS resource entries** with path, initiator, start, response end, duration and transfer size. The collector fixes Date alone, leaves Performance and timers native, and expands the resource buffer. First paint and first contentful paint coincided in every sample. Values below are milliseconds from navigation start, rounded. These are observations under local test load, without a performance threshold.

| Viewport and storage | FP / FCP | First observed theme mutation | app.js response end | theme-foundation.css response end |
| --- | ---: | ---: | ---: | ---: |
| 1440 fresh | 172 | 392 light | 40 | 168 |
| 1440 dark | 160 | 364 dark | 54 | 156 |
| 1440 custom dark | 204 | 399 dark | 48 | 198 |
| 375 fresh | 144 | 345 light | 50 | 139 |
| 375 dark | 132 | 327 dark | 42 | 132 |
| 375 custom dark | 148 | 320 dark | 63 | 150 |

Separate controlled loads held JS requests for a screenshot and CSS sample, then released them. All six pre-init documents were light with --brand #111827 and no BlissfulApp. Persisted dark and custom dark finished dark. Native paint preceded the observed dark switch by about 172–204 ms. This establishes a light-first risk. The held screenshot illustrates the pre-script state and does not measure the duration or exact pixels of the native first frame.

### Keyboard, focus and scroll

The dialog probe focused the visible opener, used Enter then Space on successive cycles, sampled focus after opening, tested Tab from the last enabled control and Shift+Tab from the first, then pressed Escape. Each cycle recorded root count, visible dialogs after closure, exact trigger focus and window scrollY. A separate light-mode probe at each width pressed Escape immediately, including the 21st visible item settings button to exercise nonzero scroll.

Direct Escape preserved scroll in all ten observations, including item settings at 258 and 797 px. Discovery ended on BODY, while Restock opened from Add Item returned focus to the separate Restock launch control. Item settings, Manage Family and the native dislike picker restored trigger focus. In the picker, Tab at the end left the document, then the next Tab returned inside the modal at both widths. This differs from reaching interactive page content behind an overlay.

| Dialog | Boundary navigation and Escape outcome |
| --- | --- |
| Discovery | Focus escaped both ways. No trigger return. Mobile scroll moved from 260 to 794 px. |
| Restock | Focus reached background controls. Shift+Tab moved the page from zero to 20,768 px desktop or 41,471 px mobile. Escape left it there. |
| Item settings | Both boundaries wrapped inside. Focus and scroll returned. |
| Manage Family | Focus escaped both ways. Trigger focus returned but mobile scroll ended at 636 px from 0 or 258 px. |
| Dislike picker | Native modal with document focus transition described above. Focus and scroll returned. |

Across 40 dialog cycles (five dialogs × two widths × two modes × two keys), initial focus entered each dialog, one root existed per target, Escape closed it and zero visible dialogs remained. Exact trigger return succeeded in 24/40. These results describe Chromium keyboard behavior, without a screen reader or physical touch device.

- Settings and Local backup are disclosures. Eight keyboard exports and file chooser imports succeeded. Each trial removed the theme key before import, then confirmed successful reload, restored mode and zero changed exported values. One backup disclosure per trial. Escape after export left Settings open without restoring focus to its summary. Reload landed on BODY at 0 px desktop or 250 px mobile.
- First-run setup is an inline card. Two independent fresh contexts per width and mode tested Skip and Save via Enter. Dark mode was selected after the card mounted. Escape left the card visible. All eight trials showed one card and none after dismissal or save plus reload. Save retained Synthetic Home. Focus fell to BODY. Mobile scroll stayed at 342 px on Skip and moved to 5 px on Save.

### Evidence and disposition

The delivered UIR-02F.zip (SHA-256 `dc8eb0543c6f207f7961c112b93d756d1c80ae84ab5761d0e7c0a991bb7e4a9a`) contains 69 PNGs, 60 JSON files and two passing-suite logs. The original UIR-02D.zip is separate. The archives are handoff files outside Git. The original export is also committed under tests/diagnostics/fixtures. New runs write test-results/uir-02f.

- historical-backup, origin, restore, historical-checks and historical-*.png cover provenance, immediate and re-exported storage, negative tests, attendance and shopping. The initial historical-run timeout is superseded by verifyHistorical-run for the same file.
- Width-prefixed themes and direct JSON files cover palette states and immediate Escape. The before/released pairs are controlled captures. Native files contain independent unblocked timings. Width-mode-surface files record repeated keyboard cycles and screenshots. The 69 new images exclude the earlier archive.
- Retain the palette, initial paint, shopping metadata and keyboard findings for explicit owner disposition. The baseline is ready for connector review. UIR-03 implementation remains gated. No changes to the expansion pipelines or unrelated PRs.


## UIR-02G baseline acceptance and defect disposition

Connector review completed following the owner's instruction to continue the proposed final baseline/defect-disposition pass. Acceptance is of the measured comparison baseline, **not** a claim that existing defects are repaired or that all product acceptance criteria pass. No production functionality changes or blanket compatibility/accessibility waiver. UIR-02F evidence at `4c2fbf7b6689dbcf8d62ee0aa7854772c2fc0908` reviewed from the committed detailed report and genuine historical fixture. Latest [Validate 563](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48900184118) succeeded under Node 24.22.3, npm ci, npm test and 36/36 browser tests (5.4m). Diff against unchanged main contains only documentation and diagnostic tooling/fixture; temporary diagnostic workflow has been removed. The original baseline archive was independently inspected during UIR-02E; the UIR-02F external ZIP was not independently available for pixel-level or checksum inspection in this connector session. Retain both archives as handoff evidence. UIR-02F reported 69 additional screenshots and 60 JSON files, 40 dialog cycles and actual resource/paint entries.

### Bounded defect work orders

| Finding | Owning pass | Required exit criterion |
| --- | --- | --- |
| Hidden Advanced appearance; four aliases ignore saved custom colors; holiday effective palette conflict | UIR-03 | Visible keyboard-operable settings, canonical effective computed colors agree with intended palette/aliases, base values preserved across reload/import and holiday mode |
| Saved dark/custom light-first risk | UIR-03 | Correct intended theme at first paint, observed before/after under comparable native loading; retain mode and storage |
| Weak meaningful control boundaries | UIR-03 token roles, UIR-04 controls, UIR-23 final review | Actual relevant control/focus contrast and state recognition, no reliance on decorative borders alone |
| Historical package metadata removed on reload | Independent [UIR-P01 #255](https://github.com/vagabond1215/Blissful-Reverie/issues/255) | Preserve or losslessly migrate historical purchase preferences, or obtain an explicit compatibility decision; resolve before UIR-16 acceptance/final integration |
| Historical as-written recipe with Vegan attendee; no conflict message observed | UIR-19, confirm during UIR-10 | Verify existing intended constraint policy, distinguish old as-written plans from reviewed swaps; preserve stored plan, surface applicable conflicts without silently substituting or dropping attendees |
| Discovery modal focus escapes, loses trigger, scroll jumps | UIR-04 shared modal contract, UIR-12 integration | Contained modal focus, Escape and correct original trigger return/scroll, repeat navigation without duplicate roots/listeners |
| Restock focus escapes, wrong trigger return, extreme scroll jump; 412px overflow | UIR-04 contract, UIR-17 application | Both entry routes, keyboard/touch reachability, modal focus/scroll restoration; preserve Lists workaround until verified fix |
| Manage Family focus escapes / scroll jumps | UIR-04 contract, UIR-20 | Modal containment and correct return without scroll jump; preserve dislike-picker native behavior |
| Item settings and dislike picker generally restore focus; native picker browser-chrome transition | UIR-15, UIR-20, UIR-23 | No regressions; distinguish browser chrome from underlying interactive page access |
| Settings/backup disclosure and onboarding focus landing | UIR-21 | Preserve native nonmodal disclosure semantics; sensible focus after dismissal/save/reload, successful backup, no forced modal behavior |
| Pantry search and Smart Shopping measured slow; CDP retention fluctuates | UIR-14/16 and UIR-24 | Repeat equivalent measurements and profile owners; no unproven leak claim or arbitrary timing threshold |

Source finding for #255: pantry-lists.js migrateProfilesToUnitMode deliberately maps each profile to store only and executes on start; tests/pantry-lists.test.js covers the migration. Do not assume a one-line deletion is a valid compatibility fix. Determine whether inventory-unit/package semantics already replace these fields; prove equivalence or preserve/migrate explicitly. Existing fixture is pinned; keep independent of theme changes.

### Exit and routing

UIR-02 evidence collection is complete; actual product defects are assigned, not closed. PR #254 may be merged once its final docs head passes Validate and remains scoped/mergeable. Require main validation after adoption. Then begin UIR-03 in a repository-capable execution environment as a narrow theme/token PR; use [token work order](ui-revision-token-work-order.md) and the measured UIR-02F findings. Keep #255 independently tracked, do not merge catalog PRs or implement other workspace changes. Future pass acceptance must test owned defects; do not defer them again implicitly. Connector for documentation, source review and PR administration; Codex/hosted execution for runtime implementation and browser gates.
