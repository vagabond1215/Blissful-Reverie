const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const catalog = require('../data/equipment.js');
const equipment = require('../scripts/equipment-model.js');

assert.deepEqual(equipment.validateCatalog(catalog), []);
const index = equipment.createIndex(catalog);
const byToken = index.byToken;

const essentials = [
  'can-opener', 'vegetable-peeler', 'ladle', 'box-grater', 'paring-knife',
  'bread-knife', 'oven-mitts', 'kitchen-scale', 'rubber-spatula', 'turner',
];
for (const token of essentials) {
  assert.equal(byToken.get(token)?.everyday, true, `${token} should be visible in Everyday.`);
}

const specialtyExamples = {
  'bench-scraper': 'Baking & Bread',
  'flour-sifter': 'Baking & Bread',
  'probe-thermometer': 'Grilling & Smoking',
  'rice-cooker': 'Rice & Steaming',
  'bamboo-steamer': 'Rice & Steaming',
  'tortilla-press': 'Pasta & Dough',
  'mortar-and-pestle': 'Spices & Sauces',
  'pressure-canner': 'Home Preserving',
  'water-bath-canner': 'Home Preserving',
  'jar-lifter': 'Home Preserving',
};
for (const [token, specialty] of Object.entries(specialtyExamples)) {
  const item = byToken.get(token);
  assert.equal(item?.everyday, false, `${token} should be an optional household specialty.`);
  assert(item.specialties.includes(specialty), `${token} should be tagged ${specialty}.`);
}
assert(byToken.has('pressure-cooker'));
assert(!byToken.get('pressure-cooker').specialties?.includes('Home Preserving'));
assert.equal(equipment.resolveToken('pressure canner', index), 'pressure-canner');
assert.equal(equipment.resolveToken('pressure cooker', index), 'pressure-cooker');
assert.equal(equipment.resolveToken('sieve', index), 'strainer');
assert.equal(equipment.resolveToken('sifter', index), 'flour-sifter');
assert.equal(equipment.resolveToken('spatula', index), 'spatula');
assert.equal(equipment.resolveToken('rubber spatula', index), 'rubber-spatula');
assert.equal(equipment.resolveToken('pancake turner', index), 'turner');

const names = new Map();
const variantIds = new Set();
for (const item of catalog) {
  assert.equal(typeof item.everyday, 'boolean', `${item.token} must explicitly opt in or out of Everyday.`);
  if (item.specialties !== undefined) {
    assert(Array.isArray(item.specialties) && item.specialties.length > 0);
    assert.equal(new Set(item.specialties).size, item.specialties.length);
    item.specialties.forEach((specialty) => {
      assert(typeof specialty === 'string' && specialty.trim() === specialty && specialty);
    });
  }
  for (const name of [item.name, item.token, ...(item.aliases || []), ...(item.legacyTokens || [])]) {
    const key = equipment.normalizeLabel(name);
    assert(!names.has(key) || names.get(key) === item.token, `Catalog synonym "${name}" points to two equipment entries.`);
    names.set(key, item.token);
  }
  for (const variant of item.variants || []) {
    assert(!variantIds.has(variant.id), `Duplicate owned variant token ${variant.id}.`);
    variantIds.add(variant.id);
  }
}

const previousVariantIds = {
  'dutch-oven': 'dutch-ovens-5-qt dutch-ovens-7-qt',
  saucepan: 'saucepans-1-qt saucepans-2-qt saucepans-3-qt',
  skillet: 'skillets-8-in skillets-10-in skillets-12-in',
  'stock-pot': 'stock-pots-8-qt stock-pots-12-qt',
  'baking-sheet': 'baking-sheets-quarter baking-sheets-half',
  'cake-pans': 'cake-pans-8-in-round cake-pans-9-in-round cake-pans-9x13',
  'loaf-pan': 'loaf-pans-8-5x4-5 loaf-pans-9x5',
  'liquid-measuring-cups': 'liquid-measuring-cups-1-cup liquid-measuring-cups-2-cup liquid-measuring-cups-4-cup',
  'measuring-cups': 'measuring-cups-1-4-cup measuring-cups-1-3-cup measuring-cups-1-2-cup measuring-cups-1-cup',
  'measuring-spoons': 'measuring-spoons-1-4-tsp measuring-spoons-1-2-tsp measuring-spoons-1-tsp measuring-spoons-1-tbsp',
  'mixing-bowls': 'mixing-bowls-small mixing-bowls-medium mixing-bowls-large',
};
for (const [token, previous] of Object.entries(previousVariantIds)) {
  const ids = new Set(byToken.get(token)?.variants?.map((variant) => variant.id));
  previous.split(' ').forEach((id) => assert(ids.has(id), `Preserve ${id} under ${token} for saved ownership.`));
}

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.resolve(__dirname, '../data/recipes.js'), 'utf8'), sandbox);
for (const recipe of sandbox.window.BLISSFUL_RECIPES) {
  for (const requirement of recipe.equipment) {
    const tokens = typeof requirement.token === 'string' ? [requirement.token] : requirement.anyOf;
    assert(tokens?.length, `${recipe.id} must have an equipment token for each requirement.`);
    tokens.forEach((token) => assert(byToken.has(token), `${recipe.id} references unknown equipment ${token}.`));
  }
}
console.log('Household equipment catalog, specialties, aliases, and stable ownership IDs passed.');
