# UI Revision 2.0 — workspace specifications

> Scope: `vagabond1215/Blissful-Reverie` only. Follow [repository instructions](../AGENTS.md), [project profile](../PROJECT_PROFILE.yaml), and the [current handoff](current-project-handoff.md). This is a design target, not a claim of implemented or validated behavior.

Refer to [design system](ui-design-system.md), [desktop reference](design/blissful-reverie-desktop-reference.svg), and [acceptance criteria](ui-revision-acceptance.md). Illustrative labels/recipes/nutrition in the mockup are not catalog data.

## Recipes: master/detail

Left: collapsible Categories, Ingredients, Tags, Allergies to Avoid, Equipment with active counts, searchable long lists, Show more/less and Clear all; preserve current predicate semantics and family controls. Center: heading/result count, full-catalog search, supported sort, quick filters (All Recipes, Favorites, Quick & Easy where backed by metadata, Make It Yourself), existing family selection and As written/Include reviewed swaps mode. Quick filters use same state as rail. Discovery compact above results; rows show title, metadata/category, actual pantry status/missing count, favorite and clear selection. Keep 24 default page size and true filtered total; no eager detail bodies. Keep current scroll/page on selection, favor stable recipe ID over index; if filter removes selection, clear detail or show a documented empty state, never stale incompatible details. Discovery selection can be outside current page; preserve underlying page and selection context. On narrow screens, details have explicit Back with restored scroll/focus; keyboard row activation, favorite separately operable, selected row announced, no nested buttons.

Right: title, favorite, actual source (curated/generated/ingredient idea), readiness, servings or batch yield, contextual primary action, per-serving macros where valid, aligned quantity/unit and names, numbered instructions, required/alternative equipment, allergen information, reviewed substitutions, notes, linked preparation/reference and storage where supplied. Mount one detail at a time; reuse authoritative scaling/matching/planning methods and event ownership. Do not infer data from display strings. Show a useful empty detail state before selection. No hardcoded percentages, nutrition or allergy guarantees.

**Corrections to approved mockup:** 92% pantry fit cannot imply Ready to cook: required pantry quantities and owned equipment must actually satisfy rules. Discovery is automatic, always calculated, zero missing under substitution-aware rules, excludes recipes on past dates (not today/future), shows qualifying *recipe* chips and equipment caveat; no Find Recipes button or eligibility toggle. Collapsing discovery is presentation-only. Favorites is not family-specific unless a real feature exists. All category labels and counts are generated from supported metadata; any new browse families are display mappings (Meals, Soups & stews, Culinary foundations, Sauces/dressings/gravies, Seasonings/blends, Baking/desserts, other homemade preparations); no schema change in UIR. Make It Yourself stays cross-category.

Meal recipes: existing Plan & shop workflow, selected family/guests/servings, reviewed recipe-specific swaps and diet plans. Preserve source labeling and allergy/dislike rules across discovery, scheduling and attendee edits. Never clear a recorded allergy based on substitution. For household diet selection As written remains default. Homemade preparation: measured batch yield, existing Make & add to Pantry transaction checks tracked inputs, debits inputs and credits canonical output only on actual preparation; no stock deduction on planning, no unverified meal macros; preserve safe storage guidance and tap-water handling. No automatic deduction for scheduled meals.

## Pantry

Flat inventory table, consistent filters/search, live item count, favorite | ingredient | quantity | compatible unit | List; optional secondary tags and item-settings action. Keep sorting, stock/usage/favorite filtering, lists, store metadata and history. Add Item routes to existing Restock. Keep Pantry ownership of Lists, Smart Shopping and Restock; do not add primary destinations or duplicate state. Advanced unit profiles, conversions and processes mount only in item settings; legacy Buy as fields remain internal. No nested category-list scrollbars. Repair known 412px overflow issue only with browser evidence in its owning pass.

Smart Shopping label remains Missing or Low Meal Plan Ingredients; derive today/future only including direct Pantry load, shared planning consumption for repeated meals (not stock deduction), guests/family scaling, zero stock exclusion, compatible sufficient reviewed swaps, saved diet adaptations, relevant usage-based low stock only; preserve category/store grouping, recipe references, copy same items. Do not revive Closest recipes or old source selector. General restock is distinct.

## Kitchen

Independent navigation. Everyday default: common plus owned specialty equipment; All Equipment includes broader home-use catalog and specialty filters. Collapsible categories, compact checkbox/variant rows; search full catalog including aliases and dimensions. Preserve canonical IDs, variant ownership implying generic requirement only, explicit anyOf alternatives, selection persistence and recipe readiness integration.

## Meal Plan

Calendar occupies main area with existing period controls and family selection; selected-day sidebar shows actual scheduled meals, attendees/guests, serving quantities, verified nutrition, current conflicts and a route to existing Pantry shopping. Existing calendar modes only; week/agenda/drag-drop/recurrence/templates separate approval. Keep historical meals and flag current conflicts, persist reviewed adaptation plan, preserve existing scheduling and edit flow. No duplicate meal-plan state or silent stock deduction.

## Family

Compact member rows: avatar, name, calorie target, birthday month/day (including Feb 29); secondary Diet, Allergies and Dislikes chips. Manage Family dialog remains add/remove owner, permanent-removal confirmation. Avatar opens matrix picker. Dislike search across names/aliases, ingredient and meal categories and meals; preserve legacy notes and recognized stored chips. Keep shared allergy/diet/dislike rules and guest planning. Distinguish no recorded allergen from proof of safety (metadata does not establish label or cross-contact safety).

## Settings and onboarding

Utility accessible from all workspaces: appearance (light/dark), Advanced appearance (custom/holiday), existing application preferences, local JSON backup export/transactional restore and onboarding. Preserve browser-local data, existing preferences and stable identifiers. No account, bell or notification controls. Shared overlay semantics as in design system.
