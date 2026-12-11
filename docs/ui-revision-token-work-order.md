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
