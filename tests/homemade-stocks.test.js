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
assert(recipes.some((recipe) => !recipe.makes && recipe.ingredients.some(({ token }) => token === 'bev-chicken-broth-low-sodium')));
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
// CF-02C: preserve the reviewed consumer set, exact measurements, and distinct identities.
const matching = require('../scripts/ingredient-matching.js');
const {assessStock} = require('../scripts/planner-stock.js');
const canonicalIngredients = [...ingredients.values()];
const reviewedBrothLines = [
  ["roasted-vegetable-quinoa-bowls","bev-vegetable-broth",3,"cups"],
  ["spiced-lentil-vegetable-soup","bev-vegetable-broth",6,"cups"],
  ["moroccan-chickpea-red-lentil-stew","bev-vegetable-broth",6,"cups"],
  ["crispy-black-eyed-pea-tostadas","bev-vegetable-broth",1,"cup"],
  ["chicken-noodle-soup","bev-chicken-broth",8,"cups"],
  ["smoky-chicken-chili","bev-chicken-broth",3,"cups"],
  ["chicken-marsala-polenta","bev-chicken-broth",1,"cup"],
  ["chicken-pot-pie-hand-pies","bev-chicken-broth",1.5,"cups"],
  ["lemon-chicken-orzo-soup","bev-chicken-broth",8,"cups"],
  ["creamy-chicken-gnocchi-bake","bev-chicken-broth",2,"cups"],
  ["moroccan-apricot-chicken-tagine","bev-chicken-broth",2,"cups"],
  ["herb-roasted-turkey-breast","bev-chicken-broth",1,"cup"],
  ["turkey-shepherds-pie","bev-chicken-broth",1,"cup"],
  ["cajun-turkey-jambalaya","bev-chicken-broth",4,"cups"],
  ["turkey-soba-noodle-soup","bev-chicken-broth",6,"cups"],
  ["smoked-turkey-white-bean-soup","bev-chicken-broth",8,"cups"],
  ["herb-butter-spatchcocked-turkey","bev-chicken-broth",1,"cup"],
  ["turkey-skillet-pot-pie-biscuits","bev-chicken-broth",3,"cups"],
  ["southwestern-turkey-chilaquiles","bev-chicken-broth",1,"cup"],
  ["wild-rice-turkey-stuffed-squash","bev-chicken-broth",0.5,"cup"],
  ["ginger-turkey-ramen-bowls","bev-chicken-broth-low-sodium",8,"cups"],
  ["chipotle-turkey-corn-chowder","bev-chicken-broth",6,"cups"],
  ["turkey-pesto-orzo-skillet","bev-chicken-broth",3.5,"cups"],
  ["smoky-turkey-tortilla-soup","bev-chicken-broth",6,"cups"],
  ["turkey-mole-enchiladas","bev-chicken-broth",3,"cups"],
  ["coconut-turkey-cauliflower-curry","bev-chicken-broth",1,"cup"],
  ["turkey-pozole-verde","bev-chicken-broth",7,"cups"],
  ["turkey-bolognese-polenta","bev-chicken-broth",3,"cups"],
  ["turkey-marsala-skillet","bev-chicken-broth",1,"cup"],
  ["turkey-black-eyed-pea-stew","bev-chicken-broth",4,"cups"],
  ["lemon-herb-turkey-orzo-soup","bev-chicken-broth",8,"cups"],
  ["turkey-apple-butternut-soup","bev-chicken-broth",6,"cups"],
  ["rustic-potato-chowder","bev-chicken-broth",6,"cups"],
  ["warm-german-potato-salad","bev-chicken-broth",0.5,"cup"],
  ["curried-potato-cauliflower-stew","bev-vegetable-broth",4,"cups"],
  ["classic-beef-stew","bev-beef-broth",4,"cups"],
  ["beef-stroganoff","bev-beef-broth",1.5,"cups"],
  ["beef-ramen-soup","bev-beef-broth",6,"cups"],
  ["slow-cooker-barbacoa-beef","bev-beef-broth",1,"cup"],
  ["pork-ramen-bok-choy","bev-chicken-broth",6,"cups"],
  ["herb-butter-roasted-turkey","bev-chicken-broth",2,"cups"],
  ["classic-green-bean-casserole","bev-chicken-broth",2,"cups"],
  ["sage-sausage-stuffing","bev-chicken-broth-low-sodium",3,"cups"],
  ["citrus-herb-turkey-breast","bev-chicken-broth",1,"cup"],
  ["shrimp-and-grits-breakfast","bev-chicken-broth",3,"cups"],
  ["french-dip-au-jus","bev-beef-broth",4,"cups"],
  ["grilled-cheese-tomato-soup-combo","bev-vegetable-broth",3,"cups"],
  ["warm-spring-farro-salad","bev-vegetable-broth",3,"cups"],
];
for (const token of ["recipe-ingredient-chicken-broth","recipe-ingredient-vegetable-broth","recipe-ingredient-beef-broth","recipe-ingredient-low-sodium-chicken-broth"]) {
  assert(!recipes.some(r=>r.ingredients.some(line=>line.token===token)),token);
}
const brothSlugs = new Set(reviewedBrothLines.map(([,slug])=>slug));
assert.deepEqual(recipes.flatMap(r=>r.ingredients.filter(i=>brothSlugs.has(i.token)).map(i=>[r.id,i.token,i.quantity,i.unit])),reviewedBrothLines);
const index = matching.createIngredientMatcherIndex(canonicalIngredients);
const mapped = matching.mapRecipesToIngredientMatches(recipes,index).recipeIngredientMatches;
for (const [id,slug,quantity,unit] of reviewedBrothLines) {
  const recipe = recipes.find(r=>r.id===id);
  const entry = recipe.ingredients.find(i=>i.token===slug);
  assert(mapped.get(id).has(slug),id);
  assert.equal(inventory.mapRecipeEntryToSlug(entry,canonicalIngredients,matching),slug);
  assert.equal(inventory.normalizeRecipeUnit(unit,quantity).unit,'cup');
  assert(ingredients.get(slug).tags.includes('May Contain Celery'),slug);
  const request = {lines:[{slug,quantity,unit}],allowSubstitute:()=>false};
  const assess = (pantryInventory) => assessStock({requests:[request],pantryInventory,substitutionGraph:new Map()})[0];
  assert.deepEqual(assess({[slug]:{quantity:quantity*16,unit:'tbsp'}}).missing,[],id);
  assert.deepEqual(assess({[slug]:{quantity:quantity/2,unit:'cup'}}).missing,[slug],id);
  assert.deepEqual(assess({'bev-chicken-stock':{quantity:99,unit:'cup'}}).missing,[slug],id);
  if (slug==='bev-chicken-broth-low-sodium') assert.deepEqual(assess({'bev-chicken-broth':{quantity:99,unit:'cup'}}).missing,[slug],id);
  if (slug==='bev-chicken-broth') assert.deepEqual(assess({'bev-chicken-broth-low-sodium':{quantity:99,unit:'cup'}}).missing,[slug],id);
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
console.log('Verified five stocks, four broths, 48 migrated consumer lines, distinct identities, quantities and atomic Pantry processes.');
