const assert = require('node:assert/strict');
const units = require('../scripts/inventory-units-core.js');
global.window = global;
require('../data/ingredients.js');
require('../data/recipes.js');
const matching = require('../scripts/ingredient-matching.js');
const processes = require('../data/ingredient-processes.js');
const recipeOutputIds = new Map([
  ['homemade-dry-breadcrumbs', 'baking-breadcrumbs-plain'],
  ['homemade-oat-flour', 'grain-oat-flour'],
  ['homemade-self-rising-flour', 'baking-self-rising-flour'],
  ['homemade-pizza-sauce', 'sauce-pizza'],
  ['homemade-simple-syrup', 'sweetener-simple-syrup'],
  ['homemade-tahini', 'condiment-tahini'],
  ['homemade-lemon-vinaigrette', 'condiment-lemon-vinaigrette'],
  ['homemade-poultry-seasoning', 'spice-poultry-seasoning'],
]);
const allRecipes = global.BLISSFUL_RECIPES;
const recipes = allRecipes.filter(({ id }) => recipeOutputIds.has(id));
const ingredients = new Set(global.BLISSFUL_INGREDIENTS.map(({ slug }) => slug));
const processById = new Map(processes.map((process) => [process.id, process]));
const { recipeIngredientMatches } = matching.mapRecipesToIngredientMatches(
  recipes, matching.createIngredientMatcherIndex(global.BLISSFUL_INGREDIENTS),
);
assert.equal(recipes.length, recipeOutputIds.size);
for (const recipe of recipes) {
  assert(recipe.tags.includes('Make It Yourself') && recipe.tags.includes(recipe.category));
  assert.equal(recipe.admissionVersion, 1);
  assert.equal(recipe.baseServings, 1);
  assert.match(recipe.sourceUrl, /^https:\/\//);
  const { processId, ...output } = recipe.makes;
  assert.equal(output.slug, recipeOutputIds.get(recipe.id));
  const process = processById.get(processId);
  assert(process, `${recipe.id} must have a corresponding Pantry process`);
  assert.deepEqual(process.output, output);
  assert.deepEqual(process.instructions, recipe.instructions);
  const tracked = recipe.ingredients.filter((line) => !units.isPantryExemptRecipeLine(line));
  assert.deepEqual(process.inputs, tracked.map(({ token: slug, quantity, unit }) => ({ slug, quantity, unit })));
  assert.deepEqual([...recipeIngredientMatches.get(recipe.id)], tracked.map(({ token }) => token));
  assert.deepEqual(units.validateProcess(process, ingredients), []);

  const inputPantry = Object.fromEntries(process.inputs.map(({ slug, quantity, unit }) => [slug, { quantity, unit }]));
  const outcome = units.executeProcess({ inventory: inputPantry, process });
  assert(outcome.ok, `${recipe.id} must complete with its exact stock: ${outcome.reason}`);
  assert.deepEqual(outcome.inventory[output.slug], { quantity: output.quantity, unit: output.unit });
  assert.equal(outcome.consumed.length, process.inputs.length);
  const shortage = structuredClone(inputPantry);
  delete shortage[process.inputs[0].slug];
  const unsuccessful = units.executeProcess({ inventory: shortage, process });
  assert(!unsuccessful.ok);
  assert.deepEqual(unsuccessful.inventory, shortage);
}
const find = (id) => recipes.find((recipe) => recipe.id === `homemade-${id}`);
assert.deepEqual(find('tahini').allergens, ['sesame']);
assert.deepEqual(find('lemon-vinaigrette').allergens, ['mustard']);
assert(find('oat-flour').allergens.includes('gluten'));
assert(!find('oat-flour').tags.includes('Gluten Free'));
assert.equal(find('simple-syrup').ingredients.filter(units.isPantryExemptRecipeLine).length, 1);
assert.deepEqual(processById.get('homemade-simple-syrup').inputs.map(({ slug }) => slug), ['sweetener-white-sugar']);
for (const [name, canonical] of [
  ['pizza sauce', 'sauce-pizza'],
  ['self-rising flour', 'baking-self-rising-flour'],
  ['crushed tomatoes', 'veg-tomato-crushed-canned'],
]) {
  const uses = allRecipes.filter(({ makes }) => !makes).flatMap(({ ingredients: lines }) => lines)
    .filter(({ item }) => item === name);
  assert(uses.length && uses.every(({ token }) => token === canonical), `${name} must remain trackable across recipes`);
}
console.log('Verified eight additional make-it-yourself staples and matching atomic Pantry batches.');
