const assert = require('node:assert/strict');
const model = require('../scripts/equipment-model.js');
const catalog = require('../data/equipment.js');

const index = model.createIndex(catalog);
const bakingSheet = index.byToken.get('baking-sheet');
const halfSheet = bakingSheet.variants.find(({ label }) => label.includes('13 × 18 in')).id;
const stock = new Set([halfSheet, 'dutch-ovens', 'legacy-unsupported-token']);
const normalized = model.normalizeInventory(stock, index);
assert.deepEqual([...normalized], [halfSheet, 'dutch-oven', 'legacy-unsupported-token']);
assert.deepEqual([...model.getOwnedEquipmentTokens(stock, index)], ['baking-sheet', 'dutch-oven']);
assert.deepEqual([...stock], [halfSheet, 'dutch-ovens', 'legacy-unsupported-token'], 'Ownership rules must not rewrite saved IDs.');
assert.deepEqual([...model.getOwnedEquipmentTokens({ 'Sheet Pan': true, oven: false }, index)], ['baking-sheet']);
assert(model.requirementSatisfiedBy({ token: 'baking-sheet' }, [halfSheet], index));
assert(!model.requirementSatisfiedBy({ token: 'pizza-stone' }, [halfSheet], index));

const choice = { anyOf: ['baking-sheet', 'pizza-stone'] };
const oven = { token: 'oven' };
const unmapped = { token: 'unsupported-utensil' };
const flatbread = { equipment: [oven, choice, unmapped] };
assert.deepEqual(model.getMissingRecipeRequirements(flatbread, [halfSheet], index), [oven, unmapped]);
assert.deepEqual(model.getMissingRecipeRequirements(flatbread, ['oven'], index), [choice, unmapped]);
assert.deepEqual(model.getMissingRecipeRequirements(flatbread, ['oven', 'pizza-stone'], index), [unmapped]);
assert.deepEqual(model.getMissingRecipeRequirements(flatbread, []), [oven, choice, unmapped]);
assert.deepEqual(model.getMissingRecipeRequirements({}, ['oven'], index), []);

assert(!model.hasExcludedRecipeRequirement(flatbread, ['pizza-stone'], index));
assert(!model.hasExcludedRecipeRequirement(flatbread, ['baking-sheet'], index));
assert(model.hasExcludedRecipeRequirement(flatbread, new Set(['sheet pan', 'pizza-stone']), index));
assert(model.hasExcludedRecipeRequirement(flatbread, new Set(['oven']), index));
assert(!model.hasExcludedRecipeRequirement(flatbread, ['unsupported-utensil'], index));
const partial = { equipment: [{ anyOf: ['pizza-stone', 'unsupported-utensil'] }] };
assert(model.hasExcludedRecipeRequirement(partial, ['pizza-stone'], index), 'An unknown alternative is not a viable option.');

['13 x 18', '13×18', '13" x 18”', 'sheet pan 13 x 18', 'Bakeware half'].forEach((query) => {
  assert(model.matchesEquipmentSearch(bakingSheet, query), query);
});
assert(!model.matchesEquipmentSearch(bakingSheet, '9 x 18'), 'Sizes cannot be assembled from different variants.');
assert(!model.matchesEquipmentSearch(bakingSheet, '115 x 18'));
assert(model.matchesEquipmentSearch(index.byToken.get('measuring-spoons'), '¼ tsp'));
assert(model.matchesEquipmentSearch(index.byToken.get('measuring-spoons'), '1 / 4 TSP'));
assert(!model.matchesEquipmentSearch(index.byToken.get('measuring-spoons'), '3/4 tbps'));
assert.equal(model.normalizeEquipmentSearch('1½ tsp, pâtisserie'), '1 1/2 tsp patisserie');
assert(model.matchesEquipmentSearch({ name: 'Café scale', specialties: ['Baking & Bread'] }, 'cafe bread'));

console.log('Kitchen equipment ownership, recipe alternatives, and normalized catalog search passed.');
