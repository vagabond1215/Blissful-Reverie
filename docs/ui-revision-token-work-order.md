# UIR-03 preparation — canonical token ownership work order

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
