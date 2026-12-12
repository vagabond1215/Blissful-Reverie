# UIR-03 — canonical token ownership work order

## UIR-03 implementation and measurements

December 12, 2026 · [Issue #256](https://github.com/vagabond1215/Blissful-Reverie/issues/256) · branch `feature/uir-03-canonical-theme-foundation`. PRs #253 and #254 merged. Base `ecb487a2a2650a35f23ade7750f8041b4be8c91f` passed [Validate #565](https://github.com/vagabond1215/Blissful-Reverie/actions/runs/48925763347). Open catalog work remained separate. Earlier planning sections below describe the pre-change state.

### Ownership and compatibility

- `index.html` links `styles/theme-foundation.css` statically and runs `scripts/theme-startup.js` before parsing the body. The existing dynamic loader recognizes the link. The foundation's scoped root declarations outrank the later reset copies. Both sets of ten approved [palette roles](ui-design-system.md#palette) matched Chromium computed values. No geometry token changes.
- The bootstrap reads two preference keys and samples CSS defaults for each mode before applying custom inputs. It shares normalization, local holiday dates, presets and application with `scripts/app.js`. The app retains persistence, events and controls. Canonical roles consume four input variables. Brand, page and second accent feed `--brand-primary`, `--surface-page` and `--brand-accent-soft`. First accent feeds `--brand-tint` and `--accent-1`, leaving success and its soft surface independent. Custom filled buttons use a contrasting foreground. Arbitrary custom pairs cannot guarantee accessible contrast everywhere.
- `styles/base-theme.css` restores the native disclosure, removes the pause notice and wires control colors. `styles/topbar-hover-fix.css` restores a visible keyboard outline. A denied storage getter originally stopped onboarding and recipe rendering. The guarded reads in `scripts/productivity-onboarding.js` and `scripts/app.js` yielded light mode, 24 cards and zero page errors on retest. No persistence schema, package migration, workspace or modal changes.

### Reproduction

Windows 10.0.26300, Node 24.14.1, locked Playwright 1.65.2 and Chromium 159.0.8154.6. Isolated loopback contexts, synthetic data only. UTC December 7 and 25, 2026. Compared base to `d40c699` with storage and gear focus follow-up `f8256a3`. Keep baseline files separate before rerunning collectors. Run `npm ci`, `npx playwright install --with-deps chromium`, `npm test`, `npx playwright test theme.spec.js` and `npm run test:browser`. Run `node tests/diagnostics/uir-02f.cjs SECTION` for each of `themes`, `verifyHistorical`, `historicalChecks` and `overlays`. The held probe now lets only the head bootstrap through. The supplementary local capture added prior saved defaults, more computed roles, 1920px views and the UIR-02B overflow hit test. The delivered evidence archive stores before/after PNGs, CSSOM matches, native resource and paint JSON, storage results and logs outside Git.

### Results

- At 1440×900 and 375×812, 24 baseline observations and 25 after per width. Advanced changed from hidden to grid. Both modes' four fields were visible. All 50 after states agreed across aliases, canonical values, mode, pressed selection and color scheme. Previously ignored light edits now compute as `#13579B #FEAABC #127755 #BC2356` and dark as `#ABD123 #154365 #987654 #ACDEFF` in brand/page/first/second accent order. Mode only, partial, short hex, legacy priority, invalid fields and broken JSON passed. Explicit historical default-looking colors remained intact. No reset or provenance inference.
- Christmas used mode defaults with active metadata. Switching mode preserved both custom bases. Disabled, excluded and ordinary dates showed base colors without holiday metadata. Reload and new-context import had no synthetic backup differences. The genuine [73ab0c9 export](../tests/diagnostics/fixtures/73ab0c9-backup.json) matched all ten strings immediately, retained theme and holiday preferences after reload, and showed the same normalized keys as before. Invalid restore made zero changes. [#255](https://github.com/vagabond1215/Blissful-Reverie/issues/255) remains open separately.
- Fresh, saved dark and custom dark had matching held and released body backgrounds of `#FAF9F6`, `#181C18` and `#154365`. Previously all held documents were `#F3F4F6`. Each native load returned 44 CSS entries and 58 scripts (previously 57). One cold context per cell, no warm-up. Observed ordering matters here. Concurrent diagnostics make elapsed times unsuitable as a performance comparison.

| Width and seed | Before theme / FP ms | After theme / FP ms |
| --- | ---: | ---: |
| 1440 fresh | 257 / 112 | 56 / 132 |
| 1440 dark | 200 / 104 | 37 / 112 |
| 1440 custom dark | 234 / 108 | 38 / 112 |
| 375 fresh | 247 / 124 | 45 / 120 |
| 375 dark | 205 / 108 | 38 / 100 |
| 375 custom dark | 209 / 112 | 46 / 120 |

FP and FCP coincided in each sample. The [browser regression](../tests/browser/theme.spec.js) also observes native FCP with app.js held and checks the rendered body before release.

| Computed solid-color pair | Light ratio | Dark ratio |
| --- | ---: | ---: |
| Body text on page | 14.23 | 14.54 |
| Selected Recipes border on selection, before → after | 2.70 → 3.59 | 2.42 → 3.75 |
| Selected text and source badge text | 12.52 | 8.85 |
| Plan & shop label on fill, normal / hover | 6.93 / 10.19 | 7.46 / 9.29 |
| Plan & shop label with sampled custom fill | 7.33 | 11.88 |
| Palette field border on card | 4.30 | 5.43 |
| Focus on card / selection | 6.75 / 5.64 | 7.68 / 5.30 |
| Settings, holiday and item settings text | 14.98 | 12.82 |

The filled action is distinguishable against the header by its fill and outer boundary. Decorative separators and disabled pagination retain subdued styling. These samples do not certify every control. Tab reached all eight color fields, holiday toggle and gear with 2px rings. Escape returned from the holiday dialog. Three disclosure cycles left one instance. No horizontal Settings scroll at 1920×1080, 1440×900 or 375×812 in either mode. At 412×915 all four fresh/populated light/dark cases still hit `pantry-topbar-search` at the trigger center. Identical 38×35 rect at (270.8125, 83.25), document width 412, pointer clicks still intercepted. Retain the Lists route and UIR-17 assignment.

All eight first-run Skip/Save trials stayed dismissed after reload. Eight keyboard exports and imports had zero backup differences. All 40 keyboard dialog cycles opened one instance, closed on Escape and left zero visible dialogs. Item Settings contained Tab in both directions and returned focus. Discovery and Restock lost trigger return. Manage Family allowed focus escape. Retain the [UIR-02G assignments](ui-revision-baseline-audit.md#uir-02g-baseline-acceptance-and-defect-disposition), including native picker behavior and disclosure focus.

### Validation and handoff

Node aggregate passed (794 ingredients, 502 curated recipes, existing 418 unused-ingredient warning). Focused tests passed 10/10. The first concurrent browser run timed out once in desktop Smart Shopping. The final isolated suite passed 46/46 with unchanged timeouts. Require successful Validate on the final PR head. Connector review, integration and merged-main Validate remain separate gates before UIR-04.

## Original preparation and acceptance contract

Scope: Blissful Reverie only. Planning only; do not begin runtime edits before UIR-02 acceptance or explicit deferrals. Follow AGENTS.md, PROJECT_PROFILE.yaml, [handoff](current-project-handoff.md), [quality gates](QUALITY_GATES.md) and [baseline audit](ui-revision-baseline-audit.md).

## Source ownership and conflict

- Canonical CSS owner: styles/theme-foundation.css. Existing light/dark !important semantic declarations and compatibility aliases (clean-*, base-*, color-*, layers, glass, status, focus, radius, shadow). Change the owner, not an additional blanket override.
- index.html and styles/app.css supply initial static cascade. scripts/productivity-settings.js dynamically ensures theme-foundation and other reset/workspace styles. Baseline snapshot shows 33 top-level sheets and 15 imports; some duplicate import/direct links. Inspect computed winners before changing load strategy; no bulk deletion.
- scripts/app.js loadThemePreferences, generateThemeTokens, applyThemeTokens (5234), applyColorTheme (5244), updateThemePaletteValue (5312) and holiday handling remain authoritative for persisted appearance. applyThemeTokens calls root.style.setProperty without priority; CSS !important may override these inline values. Test actual custom/holiday overrides rather than assume behavior. Default palette changes must not overwrite explicit stored user palettes or holiday values. Preserve blissful-theme and blissful-holiday-themes shape and registry.
- Existing theme-utils.js is a small helper, not the palette owner. Preserve public event/DOM contracts and all feature behavior.

## Proposed semantic mapping

Map UI Revision 2.0 values in [design system](ui-design-system.md) to existing --brand-primary, --brand-soft, --surface-page/card/panel/raised, --text-primary/secondary/muted, --border-subtle and --main-contrast. Add strong/selected roles only if needed; prefer coherent aliases to duplicate families. Keep status success/warning/danger and focus independently distinguishable. Do not conflate inverse text with filled accent-button text (especially dark mode). Set intentional contrast-capable control borders and focus indicators, not just subtle dividers. Retain existing radii/layout behavior until component migration if token size changes would materially alter current layout; new spacing/radius roles can be introduced without sweeping selector edits.

## Source-only contrast calculation

WCAG relative luminance formula, calculated from proposed hex values, not computed application styles or certified accessibility results.

| Pair | Light | Dark |
| --- | ---: | ---: |
| Primary text/page | 14.23:1 | 14.54:1 |
| Secondary text/panel | 4.80:1 | 7.08:1 |
| Accent-button text/fill | 6.93:1 | 7.46:1 |
| Subtle border/card | 1.34:1 | 1.58:1 |
| Accent text/selected surface | 5.79:1 | 4.69:1 |

Subtle borders are decorative only, not sufficient interactive boundaries. Verify every actual text/control/state pair, including hover, selected, disabled (where applicable), icons, focus, tinted statuses, and palette variants. Use 4.5:1 normal text and 3:1 relevant controls/large text. This limited calculation does not settle all token values.

## Bounded implementation sequence

1. In repository-capable execution environment, use accepted baseline main SHA and isolated Node 24 Chromium. Record current default/persisted custom/holiday computed values and first paint, fresh and populated, light/dark; inspect matching CSS rule priority and inline styles. If historical compatibility gate not accepted, complete it first.
2. Prepare narrowly scoped feature branch/PR for canonical tokens and necessary owning palette logic only. Decide default-vs-explicit custom precedence and compatible interpretation of old saved defaults with evidence; do not silently rewrite existing palettes. Preserve aliases and status roles. No shell, workspace, recipe, pantry, data or persistence schema redesign.
3. Validate static/default first paint, reload, theme switch, custom/holiday round trip, alias resolution, contrast, keyboard focus, disabled/selected and overlay surfaces. Compare screenshots at 1440x900 and 375x812 in both modes; check 412px known overflow does not regress (do not fix in this pass).
4. Run focused source/behavior tests, npm test, npm run test:browser, PR Validate, and merged-main Validate when adopted. Record actual output and evidence. Retain historical/current fixture round trip. No arbitrary performance gate or unsupported claim.
5. On successful review, update handoff and prepare UIR-04 shared components separately. If custom theme behavior cannot be preserved without broad changes, split a tightly bounded compatibility pass and keep UIR-03 open.

GitHub connector handles source inspection, this work order and documentation/PR administration. Codex or hosted runner is reserved for execution-dependent token implementation and browser verification. No direct Codex task launch available from this chat.


## UIR-03P — source-only compatibility contract

Source inspected at `2873230fd57aad3b0cb3c7ac2efdae480a295cd7`; runtime baseline is main `86ac2ca40a6b6345eb3746218e587fc6d9e9613b`. This section is a proposed implementation contract, not evidence of a runtime fix.

### Exact palette inputs and ownership

| Existing persisted field | Accepted legacy input names (in priority order) | Existing generated inline CSS | Existing canonical CSS target through alias |
| --- | --- | --- | --- |
| brand | brand, primary, main | --brand | --brand-primary |
| neutral | neutral, background | --neutral | --surface-page |
| accent1 | accent1, accent | --accent-1 | --brand-success-soft |
| accent2 | accent2, accentSecondary | --accent-2 | --brand-accent-soft |

`sanitizeThemePalette` accepts normalized three/six-digit hex and resolvable CSS variable references; defaults supply absent/invalid values. `readPaletteFromTokens` temporarily switches root data-theme to read the four aliases, and `ensureDefaultPalettes` caches both modes. `generateThemeTokens` writes only these four alias properties; `applyThemeTokens` sets them without inline priority. Canonical CSS declares these aliases with !important. Thus saved control values, inline values and actual computed values can diverge. Do not merely remove every !important or increase inline priority: both approaches risk inconsistent canonical and legacy consumers. Test the actual cascade and define one effective palette source of truth.

The Settings inputs retain data-color-role background/main/accent1/accent2; color input events and text change events update the same mode palette; the latter rejects invalid values through normalization. Preserve label and event contracts. Mode buttons retain data-theme, aria-pressed and visible active state. Theme serialization stores `{mode,palettes:{light:{brand,accent1,accent2,neutral},dark:{...}}}` under blissful-theme. A mode change can persist a fully populated palette for both modes, even without a custom color edit. The storage shape contains no provenance flag distinguishing saved defaults from deliberate user choices.

**Conservative compatibility decision proposed:** treat valid existing saved colors as user-owned, including values that happen to match a historical default. Do not rewrite them merely because the new default changes. New or missing values may use new defaults. Document any migration or explicit reset-to-new-default affordance for separate approval; do not infer intent from a hex match. Keep light/dark palettes independent and the existing backup keys/version. Avoid altering storage simply by reading or rendering a theme.

### Token translation specification

| Existing canonical role | Proposed light | Proposed dark | Notes |
| --- | --- | --- | --- |
| --surface-page | #FAF9F6 | #181C18 | Default neutral |
| --surface-card | #FFFFFF | #222722 | Primary surface |
| --surface-panel | #F4F3ED | #2C332B | Secondary surface |
| --surface-raised | #F4F3ED | #2C332B | Initial candidate; validate against overlays and existing raised-card usage |
| --brand-primary | #46613A | #9CB58A | Default primary accent |
| --brand-soft | #E6EDDF | #354332 | Initial selected/tinted surface candidate; check chips as well |
| proposed strong accent role | #30472B | #ADC69A | Introduce only if needed by actual consumers |
| --text-primary | #242822 | #E9EDE5 | Primary text |
| --text-secondary | #666D63 | #B7C3AE | Secondary text |
| --border-subtle | #DEDFD6 | #3D483A | Decorative separation only |
| --main-contrast | #FFFFFF | #182018 | Text on primary filled accent, not generic inverse text |

The remaining existing roles (text-muted, text-inverse, panel-strong, brand accent and its soft counterpart, success/warning/danger, border-strong, focus, overlays and shadows) need explicit paired contrast evaluation; no unapproved hex value is locked here. Preserve their semantics and alias destinations initially. In particular, accent1 currently aliases a success-soft surface; translating user accent1 into success meaning or overriding semantic status colors requires deliberate compatibility review. Do not silently use custom palette choices as success/error colors. Map all existing clean/base/color/layer/glass aliases to the same canonical owner, keeping token names intact. Keep radius/spacing and selector migrations separate unless necessary to establish the token contract.

### Holiday semantics and special cases

`blissful-holiday-themes` stores enabled and an allowlisted array of stable holiday IDs. `getActiveHolidayThemeOverride` selects the first applicable enabled holiday for the current local date, mode and allowlist. `resolveHolidayPalette` accepts per-mode/default objects or shared preset names. Current calm/sunset/forest presets all clone defaults at initialization; do not invent distinct holiday palettes or assert existing distinct colors. Root data-holiday-theme and data-holiday-theme-label are presentation metadata; remove when override inactive. Preserve allowlist, date matching, enable/disable, base palette controls and base palette persistence. Holiday effective values must not overwrite the saved base colors. If a holiday preset is intentionally equivalent to default, validate behavior by state and computed values rather than requiring a visible color change.

### Required execution matrix (before and after implementation)

Use isolated loopback storage, fixed UTC date for holiday checks, record SHA/browser/viewport and actual expected/observed values. Use a genuine historical backup generated by the earlier app revision already identified in the baseline audit; do not fabricate one. Run the following scenarios before changing the owning palette code to identify existing defects, then repeat after narrowly scoped implementation.

| Case | Seed / user action | Required observation |
| --- | --- | --- |
| Fresh light and dark | No theme storage; switch mode through Settings | Computed defaults, canonical/alias agreement, controls, document data-theme/color-scheme; persist only when expected |
| Saved mode only / incomplete palettes | Valid mode with missing colors | Missing colors fallback without overwriting valid inputs; independent modes |
| Legacy names | primary/main/background/accent/accentSecondary, normalized short hex | Existing sanitization priority; preserve valid values and compatible normalized serialization |
| Invalid fields | Malformed theme JSON, invalid hex, unsupported mode | Safe documented fallback; no app crash or unrelated storage change |
| Explicit custom palette | Four distinct valid hex colors per mode | Settings edit, inline and computed roles, actual foreground/background pairs, reload and backup restore; do not treat control value alone as success |
| Legacy saved default-looking colors | Fully populated old palette | Preserve data; no automatic adoption based on equality; document explicit reset decision if needed |
| Holiday enabled / allowed | Fixed 2026-12-25 UTC, christmas-day allowed | Holiday metadata and effective preset; saved base unchanged; mode switch retains state |
| Holiday disabled / excluded / ordinary day | Same date with disabled or excluded holiday; nonholiday date | No active holiday metadata; base effective palette restored; settings persisted correctly |
| First paint | Fresh and stored dark/custom in clean contexts | Record pre/post script/theme visual state, paint timing when available; no claim from empty resource arrays |
| Representative controls | Both modes and custom values | Real computed text, filled button, selected, focus, borders, status badges, settings/overlays; contrast and keyboard checks |
| Persistence | Export/reload/import in new isolated context | Registered keys, theme/holiday values, unrelated family/plan/pantry data preserved |

Use desktop 1440x900 and mobile 375x812; 412px Pantry known issue remains documented, no production fix in token pass. Record computed style winners with CDP or equivalent; actual resource timing requires instrumentation that demonstrably returns entries. Include first-run, discovery, Restock, item settings, Family and backup overlay checks outstanding from UIR-02. Preserve the measured archive, keep fixture/test tooling isolated, and do not run token implementation ahead of those gates.

### UIR-02F observations before implementation

[Measured results](ui-revision-baseline-audit.md#uir-02f-results) confirm two independent barriers. Advanced appearance has computed `display: none` in both modes. Dispatching change on its hidden fields updates saved and inline colors, but all four computed aliases still follow important declarations in theme-foundation.css. Test keyboard access separately from persistence and rendered color. Preserve the saved base when Christmas supplies a preset. Include the initial light document and late dark switch in first-paint comparisons. Treat these as existing defects pending review. No runtime changes are authorized here.


### UIR-02G disposition and UIR-03 launch gate

See [baseline acceptance](ui-revision-baseline-audit.md#uir-02g-baseline-acceptance-and-defect-disposition). The UIR-03 execution scope specifically includes restoring visible Advanced appearance, resolving all four effective color inputs through canonical and compatibility aliases, and preventing incorrect first-paint theme. Preserve explicit stored palettes and existing holiday behavior. Use UIR-02F's native/held paint and palette cases as comparison, not a timing threshold. Do not redesign Settings beyond required appearance access. Separate #255 handles historical package metadata; no shopping/profile migration in UIR-03. Other modal defects remain assigned to their owning passes. Start only after final PR #254 Validate/merge and main validation; use a separate bounded feature branch and actual browser execution. No production changes in this acceptance pass.
