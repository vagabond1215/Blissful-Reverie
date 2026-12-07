const assert = require('node:assert/strict');
const { getRecipeSwaps, findDietAdaptation } = require('../scripts/recipe-substitutions.js');

global.window = global;
require('../data/ingredients.js');
require('../data/recipes.js');
delete global.window;

const byId = new Map(global.BLISSFUL_RECIPES.map((recipe) => [recipe.id, recipe]));
const ingredients = new Set(global.BLISSFUL_INGREDIENTS.map(({ slug }) => slug));
const accepts = () => true;
const keyPairs = (swaps) => swaps.map(({ requiredSlug, substituteSlug }) => [requiredSlug, substituteSlug]);

const smashed = byId.get('crispy-smashed-potatoes-herb-butter');
const oatmeal = byId.get('maple-pecan-oatmeal');
const yams = byId.get('brown-sugar-candied-yams');
const marsala = byId.get('chicken-marsala-polenta');

for (const recipe of [smashed, oatmeal, yams, marsala]) {
  const swaps = getRecipeSwaps(recipe);
  assert(swaps.length, `${recipe.id} must still match its reviewed ingredients`);
  for (const { requiredSlug, substituteSlug, instruction, ratio, source } of swaps) {
    assert(recipe.ingredients.some(({ token }) => token === requiredSlug));
    assert(ingredients.has(requiredSlug) && ingredients.has(substituteSlug));
    assert.notEqual(requiredSlug, substituteSlug);
    assert.equal(ratio, 1);
    assert(instruction.length > 15);
    assert.match(source, /^https:\/\//);
  }
}

assert.deepEqual(keyPairs(findDietAdaptation(smashed, new Set(['Vegan', 'Dairy-Free']), accepts).swaps), [
  ['dairy-butter-unsalted', 'alt-butter-vegan'],
]);
assert.deepEqual(keyPairs(findDietAdaptation(oatmeal, ['Vegan'], ({ substituteSlug }) =>
  substituteSlug !== 'alt-milk-oat' && substituteSlug !== 'alt-milk-soy').swaps), [
  ['dairy-milk-whole', 'alt-milk-almond'], ['dairy-butter-unsalted', 'alt-butter-vegan'],
]);
assert.equal(findDietAdaptation(oatmeal, ['Vegan'], ({ substituteSlug }) =>
  substituteSlug !== 'alt-butter-vegan'), null, 'A partial oatmeal plan must not be labeled vegan.');
assert.equal(findDietAdaptation(oatmeal, ['Dairy Free'], ({ substituteSlug }) =>
  substituteSlug === 'alt-butter-vegan'), null, 'A family restriction may reject every milk alternative.');
assert.equal(findDietAdaptation(smashed, ['Vegan', 'Low Sodium'], accepts), null);
assert.equal(findDietAdaptation(smashed, ['Keto'], accepts), null);
assert.equal(findDietAdaptation(smashed, [], accepts), null);
assert.equal(findDietAdaptation(smashed, ['Vegan']), null, 'Caller must supply a restriction policy.');
assert(findDietAdaptation(yams, ['Dairy Free'], accepts));
assert.equal(findDietAdaptation(yams, ['Vegan'], accepts), null, 'The original brown sugar is not certified vegan.');
assert.equal(findDietAdaptation(marsala, ['Dairy Free'], accepts), null);
assert.equal(findDietAdaptation(marsala, ['Vegan'], accepts), null);
assert.equal(getRecipeSwaps(marsala).length, 3);
assert.deepEqual(getRecipeSwaps(byId.get('classic-buttermilk-pancakes')), []);
assert.deepEqual(getRecipeSwaps({ ...smashed, ingredients: [...smashed.ingredients, { token: 'dairy-cream-heavy' }] }), []);
assert.equal(findDietAdaptation({
  ...smashed,
  ingredients: smashed.ingredients.map((line) => line.token === 'dairy-butter-unsalted'
    ? { ...line, quantity: 0 } : line),
}, ['Vegan'], accepts), null);
console.log('Reviewed substitutions: measured choices, all-or-nothing diet plans, and refusal of unreviewed diets passed.');
