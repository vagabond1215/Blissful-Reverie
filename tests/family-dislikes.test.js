const assert = require('node:assert/strict');
const dislikes = require('../scripts/family-dislikes.js');
const tools = require('../scripts/productivity-tools.js');

const ingredients = [
  { slug: 'veg-eggplant', name: 'Eggplant', category: 'Vegetable', aliases: ['Aubergine'] },
  { slug: 'dairy-ricotta', name: 'Ricotta', category: 'Dairy' },
];
const recipes = [
  { id: 'eggplant-bake', name: 'Sunset Bake', category: 'Vegetarian' },
  { id: 'ricotta-bake', name: 'Ricotta Bake', category: 'Vegetarian' },
  { id: 'pork-chops', name: 'Pork Chops', category: 'Pork' },
];
const catalog = dislikes.buildDislikeCatalog(ingredients, recipes);
const ingredientBySlug = new Map(ingredients.map((ingredient) => [ingredient.slug, ingredient]));
const recipeIngredientMatches = new Map([
  ['eggplant-bake', new Set(['veg-eggplant'])],
  ['ricotta-bake', new Set(['dairy-ricotta'])],
]);
const find = (kind, key) => catalog.find((token) => token.kind === kind && token.key === key);
const ingredient = find('ingredient', 'veg-eggplant');
const category = find('category', 'dairy');
const recipeToken = find('recipe', 'pork-chops');
const mealCategory = find('meal-category', 'vegetarian');
assert.deepEqual(dislikes.searchDislikeCatalog(catalog, 'auBer gine'), [ingredient]);
assert.deepEqual(dislikes.searchDislikeCatalog(catalog, ' sunset Bake '), [find('recipe', 'eggplant-bake')]);
assert.deepEqual(dislikes.searchDislikeCatalog(catalog, 'not-a-match'), []);
assert.equal(dislikes.searchDislikeCatalog(catalog, 'ricotta')[0].label, 'Ricotta');

const eligible = (tokens) => recipes.filter((recipe) => !dislikes.recipeConflictsWithTokens({
  recipe, recipeSlugs: recipeIngredientMatches.get(recipe.id), tokens, ingredientBySlug,
})).map(({ id }) => id);
assert.deepEqual(eligible([]), ['eggplant-bake', 'ricotta-bake', 'pork-chops']);
assert.deepEqual(eligible([ingredient]), ['ricotta-bake', 'pork-chops']);
assert.deepEqual(eligible([ingredient, category]), ['pork-chops']);
assert.deepEqual(eligible([recipeToken]), ['eggplant-bake', 'ricotta-bake'], 'exact recipe matches without an ingredient index');
assert.deepEqual(eligible([mealCategory]), ['pork-chops']);

const sam = { id: 'sam', preferences: 'Dislikes: Eggplant; Dairy' };
const legacyTokens = dislikes.normalizeTokenList([category, ingredient]);
assert.deepEqual(dislikes.tokensForMember(dislikes.normalizeState(null), sam, catalog), legacyTokens);
assert.deepEqual(dislikes.tokensForMember(dislikes.normalizeState(null), { ...sam, preferences: 'Serve the eggplant first' }, catalog), []);
assert.deepEqual(dislikes.tokensForMember(dislikes.normalizeState({ members: { sam: [] } }), sam, catalog), []);

const storage = () => {
  const map = new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
};
const source = storage();
const prefs = { members: { sam: [ingredient, category, mealCategory, recipeToken, recipeToken], lee: [] } };
assert.equal(dislikes.writeState(source, prefs), true);
const restored = storage();
tools.restoreBackup(tools.createBackup(source), restored);
assert.deepEqual(dislikes.readState(restored), dislikes.normalizeState(prefs));
assert.equal(dislikes.readState(restored).members.sam.length, 4);
assert.equal(dislikes.writeState({ setItem() { throw Error('quota'); } }, prefs), false);
console.log('Family dislike search, match rules, legacy preferences, and backup round-trip passed.');
