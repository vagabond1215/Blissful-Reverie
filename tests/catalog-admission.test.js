const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const admission = require('../scripts/catalog-admission.js');
const units = require('../scripts/inventory-units-core.js');
const { allowedIngredientCategories } = require('../scripts/data-validation.js');

const ingredients = [
  { slug: 'grain-test', name: 'Test Grain', category: 'Grain', tags: ['Vegetarian'], aliases: ['Example Grain'] },
  { slug: 'dairy-butter-salted', name: 'Butter (Salted)', category: 'Dairy', tags: ['Contains Dairy'] },
];

const matching = {
  createIngredientMatcherIndex: (items) => items,
  mapRecipesToIngredientMatches: (recipes) => ({
    recipeIngredientMatches: new Map(recipes.map((recipe) => {
      const matches = new Set();
      for (const entry of recipe.ingredients || []) {
        const item = String(entry.item || '').toLowerCase();
        if (item.includes('test grain')) matches.add('grain-test');
        if (item.includes('salted butter')) matches.add('dairy-butter-salted');
      }
      return [recipe.id, matches];
    })),
    ingredientUsage: new Map(),
  }),
};

const validIngredient = admission.validateCuratedIngredient({
  admissionVersion: 1,
  slug: 'dairy-test-milk',
  name: 'Test Milk',
  category: 'Dairy',
  tags: ['Contains Dairy'],
  aliases: ['Example Milk'],
  packageUnit: 'carton',
}, {
  existingIngredients: ingredients,
  allowedCategories: allowedIngredientCategories,
});
assert.deepEqual(validIngredient.errors, []);

const invalidIngredient = admission.validateCuratedIngredient({
  admissionVersion: 1,
  slug: 'grain-test',
  name: 'Test Grain',
  category: 'Not A Category',
  tags: 'Vegetarian',
  aliases: ['Test Grain', 'Same', 'same'],
  packageUnit: 'cup',
}, {
  existingIngredients: ingredients,
  allowedCategories: allowedIngredientCategories,
  inventoryProfiles: {
    'grain-test': { stockUnit: 'box', purchaseUnit: 'cup', unitsPerPurchase: 0 },
  },
});
assert(invalidIngredient.errors.some((error) => error.includes("slug 'grain-test' already exists")));
assert(invalidIngredient.errors.some((error) => error.includes("display name 'Test Grain' already exists")));
assert(invalidIngredient.errors.some((error) => error.includes("category 'Not A Category' is not canonical")));
assert(invalidIngredient.errors.some((error) => error.includes('tags must be an array')));
assert(invalidIngredient.errors.some((error) => error.includes("duplicates the display name")));
assert(invalidIngredient.errors.some((error) => error.includes("alias 'same' is duplicated")));
assert(invalidIngredient.errors.some((error) => error.includes("packageUnit 'cup'")));
assert(invalidIngredient.errors.some((error) => error.includes('stockUnit must be a recognized non-package unit')));
assert(invalidIngredient.errors.some((error) => error.includes('purchaseUnit must be a recognized purchase/package unit')));
assert(invalidIngredient.errors.some((error) => error.includes('unitsPerPurchase must be positive')));

const validRecipe = admission.validateCuratedRecipe({
  admissionVersion: 1,
  id: 'test-grain-bowl',
  name: 'Test Grain Bowl',
  baseServings: 2,
  ingredients: [
    { token: 'grain-test', item: 'test grain', quantity: 1, unit: 'cup' },
    { token: 'dairy-butter-salted', item: 'salted butter', quantity: 2, unit: 'tablespoons' },
  ],
  instructions: ['Cook the grain and finish with butter.'],
  equipment: [{ token: 'saucepan' }],
  tags: [],
  allergens: ['dairy'],
}, { ingredients, matching });
assert.deepEqual(validRecipe.errors, []);

const measuredTapWater = { token: 'recipe-ingredient-water', item: 'Tap water', quantity: 8, unit: 'cups', pantryExempt: true };
const batch = {
  id: 'test-grain-broth', name: 'Test Grain Broth', baseServings: 1,
  ingredients: [{ token: 'grain-test', item: 'test grain', quantity: 1, unit: 'cup' }, measuredTapWater],
  instructions: ['Simmer and strain.'], equipment: [], tags: [], allergens: [],
  makes: { processId: 'test-grain-broth', slug: 'test-broth', quantity: 6, unit: 'cup' },
};
assert.deepEqual(admission.validateCuratedRecipe(batch, { ingredients, matching }).errors, []);
for (const invalidBatch of [
  { ...batch, makes: undefined },
  { ...batch, ingredients: [{ ...measuredTapWater, token: 'grain-test' }] },
  { ...batch, ingredients: [{ ...measuredTapWater, unit: 'pound' }] },
]) {
  assert(admission.validateCuratedRecipe(invalidBatch, { ingredients, matching }).errors
    .some((error) => error.includes('may only exempt measured tap water')));
}


const invalidRecipe = admission.validateCuratedRecipe({
  admissionVersion: 1,
  id: 'bad-recipe',
  name: 'Bad Recipe',
  baseServings: 2,
  ingredients: [
    { token: 'mystery-powder', item: 'mystery powder', quantity: 1, unit: 'scoopfuls' },
  ],
  instructions: ['Mix.'],
  equipment: [],
  tags: [],
  allergens: [],
}, { ingredients, matching });
assert(invalidRecipe.errors.some((error) => error.includes("unit 'scoopfuls' is not recognized")));
assert(invalidRecipe.errors.some((error) => error.includes("token 'mystery-powder' does not resolve to a canonical ingredient")));

const customMinimal = admission.validateCustomIngredient({
  id: 'local-grandmas-chili-crisp',
  name: "Grandma's Chili Crisp",
  category: 'Things I Keep By The Stove',
  notes: 'Homemade',
});
assert.deepEqual(customMinimal.errors, []);

const customTracked = admission.validateCustomIngredient({
  id: 'local-farm-milk',
  name: 'Farm Milk',
  stockUnit: 'cup',
  purchaseUnit: 'bottle',
  unitsPerPurchase: 8,
  packagePurchasing: true,
});
assert.deepEqual(customTracked.errors, []);

const customInvalid = admission.validateCustomIngredient({
  id: 'local-butter',
  name: 'Local Butter',
  stockUnit: 'box',
  purchaseUnit: 'cup',
  unitsPerPurchase: 0,
  packagePurchasing: true,
});
assert(customInvalid.errors.some((error) => error.includes('stockUnit must be a recognized non-package unit')));
assert(customInvalid.errors.some((error) => error.includes('purchaseUnit must be a recognized purchase/package unit')));
assert(customInvalid.errors.some((error) => error.includes('unitsPerPurchase must be positive')));

assert.equal(admission.isStockUnit('cup'), true);
assert.equal(admission.isStockUnit('box'), false);
assert.equal(admission.isPurchaseUnit('box'), true);
assert.equal(admission.isPurchaseUnit('each'), true);
assert.equal(admission.isPurchaseUnit('cup'), false);
assert.equal(units.normalizeRecipeUnit('tablespoons', 2).unit, 'tbsp');

const criteria = fs.readFileSync(path.resolve(__dirname, '..', 'docs', 'catalog-admission-criteria.md'), 'utf8');
assert(criteria.includes('Curated ingredient admission'));
assert(criteria.includes('Curated recipe admission'));
assert(criteria.includes('User-created/custom ingredients'));
assert(criteria.includes('Promotion from custom to canonical'));
assert(criteria.includes('admissionVersion: 1'));

// The current catalog is a grandfathered baseline. Net-new entries must be versioned and strict-valid.
global.window = global;
require('../data/ingredients.js');
require('../data/recipes.js');
require('../scripts/ingredient-matching.js');
const catalogIngredients = global.BLISSFUL_INGREDIENTS || [];
const catalogRecipes = global.BLISSFUL_RECIPES || [];
const catalogMatching = global.BlissfulMatching || {};

const cheeseIngredients = new Map([
  ['turkey-and-ricotta-gnocchi-bake', 'dairy-cheese-ricotta'],
  ['lemon-ricotta-olive-oil-cake', 'dairy-cheese-ricotta'],
  ['fried-mozzarella-sticks', 'dairy-cheese-mozzarella'],
]);
const cheeseRecipes = catalogRecipes.filter(({ id }) => cheeseIngredients.has(id));
assert.equal(cheeseRecipes.length, cheeseIngredients.size);
const { recipeIngredientMatches: cheeseRecipeMatches } = catalogMatching.mapRecipesToIngredientMatches(
  cheeseRecipes,
  catalogMatching.createIngredientMatcherIndex(catalogIngredients),
);
cheeseIngredients.forEach((slug, recipeId) => {
  const recipeMatches = cheeseRecipeMatches.get(recipeId);
  assert(recipeMatches.has(slug), `${recipeId} must list its cheese in Smart Shopping`);
  assert(!recipeMatches.has('dairy-milk-whole'), `${recipeId} does not call for whole milk`);
});


const currentGate = admission.validateCatalogGrowth({
  ingredients: catalogIngredients,
  recipes: catalogRecipes,
  matching: catalogMatching,
  allowedCategories: allowedIngredientCategories,
});
assert.deepEqual(currentGate.errors, []);
assert.equal(currentGate.admittedIngredients.length, 378);
assert.equal(currentGate.admittedRecipes.length, 313);

const newIngredient = {
  admissionVersion: 1,
  slug: 'dairy-test-cultured-milk',
  name: 'Test Cultured Milk',
  category: 'Dairy',
  tags: ['Contains Dairy'],
  packageUnit: 'carton',
};
const newRecipe = {
  admissionVersion: 1,
  id: 'catalog-admission-test-grain',
  name: 'Catalog Admission Test Grain',
  baseServings: 2,
  ingredients: [{ token: 'grain-test', item: 'test grain', quantity: 1, unit: 'cup' }],
  instructions: ['Cook the grain.'],
  equipment: [],
  tags: [],
  allergens: [],
};
const syntheticGate = admission.validateCatalogGrowth({
  ingredients: [...ingredients, newIngredient],
  recipes: [newRecipe],
  matching,
  allowedCategories: allowedIngredientCategories,
  baselineCounts: { ingredients: ingredients.length, recipes: 0 },
});
assert.deepEqual(syntheticGate.errors, []);
assert.equal(syntheticGate.admittedIngredients.length, 1);
assert.equal(syntheticGate.admittedRecipes.length, 1);

const missingVersionGate = admission.validateCatalogGrowth({
  ingredients: [...ingredients, { ...newIngredient, admissionVersion: undefined }],
  recipes: [{ ...newRecipe, admissionVersion: undefined }],
  matching,
  allowedCategories: allowedIngredientCategories,
  baselineCounts: { ingredients: ingredients.length, recipes: 0 },
});
assert(missingVersionGate.errors.some((error) => error.includes('every net-new canonical ingredient must set admissionVersion: 1')));
assert(missingVersionGate.errors.some((error) => error.includes('every net-new curated recipe must set admissionVersion: 1')));

console.log(`Catalog admission and custom ingredient validation tests passed; legacy baseline is ${catalogIngredients.length} ingredients and ${catalogRecipes.length} recipes.`);
