const assert = require('node:assert/strict');
const inventory = require('../scripts/inventory-units-core.js');
const equipment = require('../scripts/equipment-model.js');
const equipmentIndex = equipment.createIndex(require('../data/equipment.js'));
global.window = global;
require('../data/ingredients.js');
require('../data/recipes.js');
const processes = require('../data/ingredient-processes.js');

const ingredients = new Map(global.BLISSFUL_INGREDIENTS.map((item) => [item.slug, item]));
const recipes = global.BLISSFUL_RECIPES;
const stockCards = recipes.filter((recipe) => recipe.category === 'Stocks & Broths');
assert.equal(stockCards.length, 4);
for (const [kind, cups, waterCups, plantBased, celery] of [
  ['chicken', 6, 8, false, true],
  ['beef', 6, 10, false, true],
  ['vegetable', 6, 8, true, true],
  ['mushroom', 4, 6, true, false],
]) {
  const id = `homemade-${kind}-stock`;
  const recipe = stockCards.find((item) => item.id === id);
  const process = processes.find((item) => item.id === id);
  const output = { slug: `bev-${kind}-stock`, quantity: cups, unit: 'cup' };
  assert(ingredients.has(output.slug));
  assert.equal(recipe.admissionVersion, 1);
  assert.equal(recipe.baseServings, 1);
  assert(recipe.tags.includes('Make It Yourself'));
  assert.equal(recipe.tags.includes('Vegan'), plantBased);
  assert.equal(recipe.ingredients.some((line) => line.token === 'veg-celery'), celery);
  assert.equal(recipe.description.includes('Contains celery.'), celery);
  assert.match(recipe.sourceUrl, /^https:\/\//);
  assert.deepEqual(recipe.makes, { processId: id, ...output });
  assert.deepEqual(process.output, output);
  assert.deepEqual(recipe.ingredients.filter((line) => line.pantryExempt), [
    { token: 'recipe-ingredient-water', item: 'cold tap water', quantity: waterCups, unit: 'cup', pantryExempt: true },
  ]);
  assert.deepEqual(
    process.inputs,
    recipe.ingredients.filter((line) => !line.pantryExempt).map(({ token: slug, quantity, unit }) => ({ slug, quantity, unit })),
  );
  assert.deepEqual(inventory.validateProcess(process, new Set(ingredients.keys())), []);
  assert.deepEqual(process.instructions, recipe.instructions);
  assert(recipe.instructions.some((step) => /shallow containers.*within 2 hours.*freeze/i.test(step)));
  assert(recipe.equipment.every((item) => equipment.getRequirementTokens(item, equipmentIndex).length === 1));

  const before = Object.fromEntries(process.inputs.map(({ slug, quantity, unit }) => [slug, { quantity, unit }]));
  const result = inventory.executeProcess({ inventory: before, process });
  assert(result.ok, `${id}: ${result.reason}`);
  assert.deepEqual(result.inventory[output.slug], { quantity: cups, unit: 'cup' });
  assert.equal(result.consumed.length, process.inputs.length);

  const insufficient = { ...before };
  delete insufficient[process.inputs[0].slug];
  const failure = inventory.executeProcess({ inventory: insufficient, process });
  assert.equal(failure.ok, false);
  assert.deepEqual(failure.inventory, insufficient);
}
assert.equal(ingredients.get('meat-beef-soup-bones').admissionVersion, 1);
assert(recipes.some((recipe) => !recipe.makes && recipe.ingredients.some(({ token }) => token === 'bev-chicken-stock')));
assert(recipes.some((recipe) => !recipe.makes && recipe.ingredients.some(({ token }) => token === 'recipe-ingredient-low-sodium-chicken-broth')));
console.log('Verified four stock recipes with measured tap water, canonical outputs, safety notes and atomic Pantry processes.');
