const assert = require('node:assert/strict');
const runtime = require('../scripts/recipe-inventory-runtime.js');

const original = {
  id: 'soup',
  baseServings: 4,
  ingredients: [
    { token: 'sample-base', item: 'Base', quantity: 1, unit: 'cup' },
    { token: 'sample-original', item: 'Original', quantity: 2, unit: 'tbsp' },
  ],
};
const recipe = {
  ...original,
  ingredients: [original.ingredients[0], { ...original.ingredients[1], token: 'sample-swap', item: 'Swap' }],
};
const swaps = [{ requiredSlug: 'sample-original', substituteSlug: 'sample-swap', instruction: 'Use an equal amount.' }];
const ingredients = ['sample-base', 'sample-original', 'sample-yield', 'sample-swap', 'sample-extra'].map((slug) => ({ slug }));
const pantry = {
  'sample-base': { quantity: 2, unit: 'cup' },
  'sample-original': { quantity: 3, unit: 'tbsp' },
  'sample-swap': { quantity: 1, unit: 'fl oz' },
};
const pantryData = structuredClone(pantry);
const action = runtime.executeRecipePantryAction({ inventory: pantry, recipe, swaps, ingredients });
assert.equal(action.ok, true);
assert.equal(action.inventory['sample-swap'], undefined, 'Own-unit swap conversion should debit the actual swap');
assert.equal(action.inventory['sample-base'].quantity, 1);
assert.deepEqual(action.inventory['sample-original'], pantry['sample-original'], 'Original stays unchanged');
assert.deepEqual(pantry, pantryData, 'Action assessment must not mutate the supplied inventory');
assert.equal(runtime.getServingScale(recipe, { servingOverrides: { soup: 2 } }), 0.5);

const understocked = { ...pantry, 'sample-swap': { quantity: 0.5, unit: 'fl oz' } };
const tooLittle = runtime.executeRecipePantryAction({ inventory: understocked, recipe, swaps, ingredients });
assert.equal(tooLittle.ok, false);
assert.deepEqual(tooLittle.inventory, understocked);
const noSwapPantry = { ...pantry };
delete noSwapPantry['sample-swap'];
const untrackedSwap = runtime.executeRecipePantryAction({ inventory: noSwapPantry, recipe, swaps, ingredients });
assert.equal(untrackedSwap.reason, 'unavailable-swap');
assert.deepEqual(untrackedSwap.inventory, noSwapPantry, 'An untracked swap must not result in a partial debit');

const process = {
  id: 'mix',
  name: 'Test mix',
  inputs: [
    { slug: 'sample-base', quantity: 1, unit: 'cup' },
    { slug: 'sample-extra', quantity: 1, unit: 'tsp' },
  ],
  output: { slug: 'sample-yield', quantity: 1, unit: 'cup' },
};
const homemade = {
  id: 'mix-recipe',
  baseServings: 1,
  ingredients: process.inputs.map(({ slug, quantity, unit }) => ({ token: slug, quantity, unit })),
  makes: { processId: 'mix', slug: 'sample-yield', quantity: 1, unit: 'cups' },
};
const inputStock = {
  'sample-base': { quantity: 3, unit: 'cup' },
  'sample-extra': { quantity: 7, unit: 'tsp' },
  'sample-yield': { quantity: 1, unit: 'cup' },
};
const made = runtime.executeRecipePantryAction({ inventory: inputStock, recipe: homemade, processes: [process], servingScale: 2 });
assert.equal(made.ok, true);
assert.equal(made.inventory['sample-base'].quantity, 1);
assert.equal(made.inventory['sample-extra'].quantity, 5);
assert.equal(made.inventory['sample-yield'].quantity, 3);
assert.equal(made.produced.amount, 2);
assert.equal(made.changes.length, 2, 'Only consumed inputs count as usage');
assert.match(runtime.summarizeConsumption(made), /added 2 cup to Pantry/);
assert.equal(inputStock['sample-base'].quantity, 3);

const missingInput = { ...inputStock };
delete missingInput['sample-extra'];
const unmade = runtime.executeRecipePantryAction({ inventory: missingInput, recipe: homemade, processes: [process] });
assert.equal(unmade.ok, false);
assert.deepEqual(unmade.inventory, missingInput, 'Stock and output must not change if later inputs are missing');
const incompatibleOutput = { ...inputStock, 'sample-yield': { quantity: 2, unit: 'bag' } };
const noConversion = runtime.executeRecipePantryAction({ inventory: incompatibleOutput, recipe: homemade, processes: [process] });
assert.equal(noConversion.ok, false);
assert.deepEqual(noConversion.inventory, incompatibleOutput, 'An incompatible output must roll back input debits');
const invalid = runtime.executeRecipePantryAction({ inventory: inputStock, recipe: { ...homemade, makes: { ...homemade.makes, quantity: 2 } }, processes: [process] });
assert.equal(invalid.reason, 'unavailable-make-process');
assert.deepEqual(invalid.inventory, inputStock, 'Recipe and process must agree on yield');
const changedInputs = runtime.executeRecipePantryAction({
  inventory: inputStock,
  recipe: { ...homemade, ingredients: [{ ...homemade.ingredients[0], quantity: 2 }, homemade.ingredients[1]] },
  processes: [process],
});
assert.equal(changedInputs.reason, 'unavailable-make-process');
assert.deepEqual(changedInputs.inventory, inputStock, 'Recipe and process must agree on the inputs too');
const unsupported = runtime.executeRecipePantryAction({ inventory: inputStock, recipe: homemade, swaps, processes: [process] });
assert.equal(unsupported.reason, 'unavailable-make-process', 'An authored process cannot debit a differently adapted batch');

const water = { token: 'recipe-ingredient-water', item: 'Tap water', pantryExempt: true, quantity: 8, unit: 'cups' };
const withWater = { ...homemade, ingredients: [...homemade.ingredients, water] };
const stockBatch = runtime.executeRecipePantryAction({ inventory: inputStock, recipe: withWater, processes: [process] });
assert.equal(stockBatch.ok, true, 'Measured tap water is never required from tracked stock.');
assert.deepEqual(stockBatch.inventory, {
  'sample-base': { quantity: 2, unit: 'cup' },
  'sample-extra': { quantity: 6, unit: 'tsp' },
  'sample-yield': { quantity: 2, unit: 'cup' },
});
for (const badLine of [{ ...water, token: 'sample-extra' }, { ...water, quantity: 0 }, { ...water, unit: 'pound' }]) {
  const forgedRecipe = { ...homemade, ingredients: [...homemade.ingredients, badLine] };
  const refused = runtime.executeRecipePantryAction({ inventory: inputStock, recipe: forgedRecipe, processes: [process] });
  assert.equal(refused.reason, 'unavailable-make-process');
  assert.deepEqual(refused.inventory, inputStock, 'An invalid exemption cannot credit output or consume inputs.');
}

global.BlissfulApp = { getEffectiveCookingRecipe: (id) => id === 'soup' ? { recipe, swaps } : null };
assert.deepEqual(runtime.getActionSelection(original), { recipe, swaps });
global.BlissfulApp = { getEffectiveCookingRecipe: () => ({ recipe: { ...recipe, id: 'other' }, swaps }) };
assert.deepEqual(runtime.getActionSelection(original), { recipe: original, swaps: [] });
delete global.BlissfulApp;
assert.deepEqual(runtime.getActionSelection(original), { recipe: original, swaps: [] });
console.log('Recipe Pantry actions verify exact swaps and atomic homemade batches.');
