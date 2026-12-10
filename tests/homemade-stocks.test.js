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
const stockCards = recipes.filter((recipe) => recipe.category === 'Stocks & Broths' && recipe.makes?.slug.endsWith('-stock'));
const brothCards = recipes.filter((recipe) => recipe.category === 'Stocks & Broths' && recipe.tags.includes('Broth'));
assert.equal(brothCards.length, 4);
assert.equal(stockCards.length, 5);
for (const [kind, cups, waterCups, plantBased, celery] of [
  ['chicken', 6, 8, false, true],
  ['beef', 6, 10, false, true],
  ['vegetable', 6, 8, true, true],
  ['mushroom', 4, 6, true, false],
  ['turkey', 6, 8, false, true],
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
const turkeyStock = stockCards.find(({id}) => id === 'homemade-turkey-stock');
assert(turkeyStock.ingredients.some(({token,quantity,unit}) => token === 'meat-turkey-drumstick' && quantity === 2 && unit === 'lb'));
assert.deepEqual(turkeyStock.allergens,['celery']);
assert(turkeyStock.instructions.some(step => step.includes('165°F')));
assert(ingredients.get('bev-turkey-stock').tags.includes('May Contain Celery'));
for (const [slug,name] of [
  ['bev-chicken-broth','Chicken Broth'],
  ['bev-beef-broth','Beef Broth'],
  ['bev-vegetable-broth','Vegetable Broth'],
  ['bev-turkey-broth','Turkey Broth'],
  ['bev-chicken-broth-low-sodium','Low-Sodium Chicken Broth'],
]) {
  const entry = ingredients.get(slug);
  assert(entry, slug);
  assert.equal(entry.name,name);
  assert.equal(entry.admissionVersion,1);
  assert.equal(entry.category,'Beverage');
  assert(entry.tags.includes('Broth'));
  assert(!entry.tags.includes('Stock'));
  assert.equal(processes.filter(p => p.output.slug === slug).length, slug === 'bev-chicken-broth-low-sodium' ? 0 : 1);
}
assert.notEqual(ingredients.get('bev-chicken-broth-low-sodium').slug,ingredients.get('bev-chicken-broth').slug);
for (const [token,count] of [
  ['recipe-ingredient-chicken-broth',34],
  ['recipe-ingredient-vegetable-broth',7],
  ['recipe-ingredient-beef-broth',5],
  ['recipe-ingredient-low-sodium-chicken-broth',2],
]) {
  assert.equal(recipes.flatMap(r=>r.ingredients).filter(line=>line.token===token).length,count,'Legacy broth lines stay unchanged until reviewed migration');
}
// CF-02B: four seasoned broths with distinct outputs, not stock aliases.
for (const [kind, waterCups, meatSlug] of [
  ['chicken', 8, 'meat-chicken-thigh'],
  ['beef', 9, 'meat-beef-short-rib'],
  ['turkey', 8, 'meat-turkey-thigh'],
  ['vegetable', 8, null],
]) {
  const id = 'homemade-' + kind + '-broth';
  const recipe = brothCards.find(r => r.id === id);
  const process = processes.find(p => p.id === id);
  const output = {slug:'bev-' + kind + '-broth',quantity:6,unit:'cup'};
  assert(recipe,id);
  assert.deepEqual(recipe.makes,{processId:id,...output});
  assert.deepEqual(process.output,output);
  assert.equal(recipe.admissionVersion,1);
  assert.equal(recipe.baseServings,1);
  assert.deepEqual(recipe.allergens,['celery']);
  assert.equal(recipe.tags.includes('Vegan'),!meatSlug);
  assert(!recipe.tags.includes('Low Sodium'));
  assert(recipe.ingredients.some(i => i.token === 'spice-kosher-salt' && i.quantity === 4 && i.unit === 'gram'));
  if (meatSlug) assert(recipe.ingredients.some(i => i.token === meatSlug));
  else assert(!recipe.ingredients.some(i => i.token.startsWith('meat-')));
  assert.deepEqual(recipe.ingredients.filter(i => i.pantryExempt),[{token:'recipe-ingredient-water',item:'cold tap water',quantity:waterCups,unit:'cup',pantryExempt:true}]);
  assert.deepEqual(process.inputs,recipe.ingredients.filter(i => !i.pantryExempt).map(({token:slug,quantity,unit}) => ({slug,quantity,unit})));
  assert.deepEqual(process.instructions,recipe.instructions);
  assert.deepEqual(inventory.validateProcess(process,new Set(ingredients.keys())),[]);
  assert(recipe.equipment.every(i => equipment.getRequirementTokens(i,equipmentIndex).length === 1));
  assert(recipe.instructions.some(step => /shallow containers.*within 2 hours.*freeze/i.test(step)));
  assert(recipe.instructions.some(step => step.includes('not shelf-stable')));
  const before = Object.fromEntries(process.inputs.map(({slug,quantity,unit}) => [slug,{quantity:quantity*2,unit}]));
  const first = inventory.executeProcess({inventory:before,process});
  assert(first.ok,id + ': ' + first.reason);
  assert.deepEqual(first.inventory[output.slug],{quantity:6,unit:'cup'});
  for (const {slug,quantity,unit} of process.inputs) {
    const profile = inventory.DEFAULT_PROFILES[slug]
      ? inventory.resolveProfile(slug,{})
      : inventory.normalizeProfile({stockUnit:inventory.normalizeUnit(unit)});
    const expected = inventory.normalizeInventoryEntry({quantity,unit},profile);
    const remaining = first.inventory[slug];
    assert(expected.convertible && remaining,slug);
    assert.equal(remaining.unit,expected.unit,slug + ' normalized unit');
    assert(Math.abs(remaining.quantity-expected.quantity) < 1e-5,slug + ' remaining quantity');
  }
  assert(!first.inventory['recipe-ingredient-water']);
  const second = inventory.executeProcess({inventory:first.inventory,process});
  assert(second.ok,id);
  assert.deepEqual(second.inventory[output.slug],{quantity:12,unit:'cup'});
  const third = inventory.executeProcess({inventory:second.inventory,process});
  assert(!third.ok);
  assert.deepEqual(third.inventory,second.inventory);
}
console.log('Verified five stocks and four seasoned broths, distinct canonical identities, measured water, safe storage and atomic Pantry processes.');
