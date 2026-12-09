const assert = require('node:assert/strict');
const preview = require('../scripts/discovery-preview-actions.js');

const recipes = [
  {
    id: 'tomato-pasta',
    name: 'Tomato Pasta',
    description: 'Fast pantry pasta.',
    tags: ['Weeknight'],
    ingredients: [{ token: 'pasta-spaghetti', quantity: 8, unit: 'oz', item: 'Pasta' }],
    instructions: ['Boil pasta.', 'Add sauce.'],
    equipment: [{ token: 'saucepan' }],
    allergens: ['gluten'],
    nutritionPerServing: { calories: 420 },
  },
];

assert.equal(preview.normalizeRecipeName('  TOMATO Pasta  '), 'tomato pasta');
assert.equal(preview.getRecipeForChipLabel(recipes, 'Tomato Pasta')?.id, 'tomato-pasta');
assert.equal(preview.getRecipeForChipLabel(recipes, 'Missing'), null);
assert.equal(preview.getRecipeById(recipes, 'tomato-pasta')?.name, 'Tomato Pasta');
assert.equal(preview.getRecipeById(recipes, 'missing'), null);

const lateCatalog = recipes.slice();
lateCatalog.push({ id: 'ingredient-spotlight-late', name: 'Late Spotlight' });
assert.equal(
  preview.getRecipeById(lateCatalog, 'ingredient-spotlight-late')?.name,
  'Late Spotlight',
  'Recipe lookup should resolve entries appended after the initial catalog snapshot.',
);

const model = preview.buildPreviewModel(recipes[0]);
assert.equal(model.id, 'tomato-pasta');
assert.equal(model.ingredients[0].token, 'pasta-spaghetti');
assert.equal(model.ingredients[0].item, 'Pasta');
assert.deepEqual(model.instructions, ['Boil pasta.', 'Add sauce.']);
assert.deepEqual(model.equipment, ['Saucepan']);
assert.equal(model.nutrition.calories, 420);

const effectiveRecipe = {
  ...recipes[0],
  ingredients: [{ token: 'pasta-rice', quantity: 8, unit: 'oz', item: 'Rice Pasta' }],
  allergens: [],
  nutritionPerServing: { calories: 999 },
};
const selection = {
  recipe: effectiveRecipe,
  swaps: [{ requiredSlug: 'pasta-spaghetti', substituteSlug: 'pasta-rice', instruction: 'Follow the package cooking time.' }],
};
const catalog = [{ slug: 'pasta-spaghetti', name: 'Spaghetti' }, { slug: 'pasta-rice', name: 'Rice Pasta' }];
const effective = preview.buildPreviewModel(recipes[0], selection, catalog);
assert.equal(effective.ingredients[0].token, 'pasta-rice');
assert.deepEqual(effective.swapNotes, ['Spaghetti → Rice Pasta. Follow the package cooking time.']);
assert.deepEqual(effective.allergens, ['gluten'], 'Preview must not imply branded ingredients are allergy-safe.');
assert.equal(effective.nutrition.calories, 420, 'Authored nutrition is not recomputed from tool stock.');
assert.deepEqual(preview.buildPreviewModel(recipes[0], { ...selection, recipe: { ...effectiveRecipe, id: 'other' } }).swapNotes, []);

assert.equal(preview.normalizePageNumber('3'), 3);
assert.equal(preview.normalizePageNumber('not-a-page'), 1);
let restoredPage = 1;
const reachedPage = preview.advanceToPage({
  targetPage: 3,
  getCurrentPage: () => restoredPage,
  clickNext: () => {
    restoredPage += 1;
    return true;
  },
});
assert.equal(reachedPage, 3);
assert.equal(restoredPage, 3, 'Discovery restoration should advance back to the previously selected recipe page.');

let blockedPage = 1;
assert.equal(preview.advanceToPage({
  targetPage: 4,
  getCurrentPage: () => blockedPage,
  clickNext: () => false,
}), 1, 'Page restoration should stop safely when no next page is available.');

console.log('Discovery preview action tests passed.');
