const assert = require('node:assert/strict');
const inventoryUnits = require('../scripts/inventory-units-core.js');
const equipmentModel = require('../scripts/equipment-model.js');
const equipmentCatalog = require('../data/equipment.js');

global.window = global;
require('../data/ingredients.js');
require('../data/recipes.js');
const matching = require('../scripts/ingredient-matching.js');
const processes = require('../data/ingredient-processes.js');

const canonical = new Map(global.BLISSFUL_INGREDIENTS.map((ingredient) => [ingredient.slug, ingredient]));
const processById = new Map(processes.map((process) => [process.id, process]));
const recipes = global.BLISSFUL_RECIPES.filter((recipe) => recipe.tags.includes('Make It Yourself'));
const { recipeIngredientMatches } = matching.mapRecipesToIngredientMatches(
  recipes, matching.createIngredientMatcherIndex(global.BLISSFUL_INGREDIENTS),
);
const equipmentIndex = equipmentModel.createIndex(equipmentCatalog);
assert.equal(recipes.length, 357);
assert.deepEqual(new Set(recipes.map(({ category }) => category)), new Set([
  'Baking Basics', 'Homemade Sauces', 'Dressings', 'Seasoning Mixes', 'Stocks & Broths', 'Drink Mixers', 'Frostings & Glazes',
]));
assert.equal(new Set(recipes.map(({ makes }) => makes.slug)).size, recipes.length, 'Each card makes a unique tracked output');
for (const recipe of recipes) {
  const { processId, ...output } = recipe.makes;
  const process = processById.get(processId);
  assert(process, `Missing Pantry process for ${recipe.id}`);
  assert.equal(recipe.baseServings, 1, `${recipe.id} starts as one batch`);
  assert.deepEqual(process.output, output, `Recipe and Pantry output mismatch for ${recipe.id}`);
  assert.deepEqual(process.inputs, recipe.ingredients.filter((entry) => !inventoryUnits.isPantryExemptRecipeLine(entry))
    .map(({ token: slug, quantity, unit }) => ({ slug, quantity, unit })));
  assert.deepEqual(process.instructions, recipe.instructions);
  assert.deepEqual(inventoryUnits.validateProcess(process, new Set(canonical.keys())), []);
  assert.deepEqual([...recipeIngredientMatches.get(recipe.id)], recipe.ingredients.filter((entry) => !inventoryUnits.isPantryExemptRecipeLine(entry)).map(({ token }) => token));
  assert(recipe.equipment.every((item) => equipmentModel.getRequirementTokens(item, equipmentIndex).length));
  assert.match(recipe.sourceUrl, /^https:\/\//);

  const inventory = Object.fromEntries(process.inputs.map(({ slug, quantity, unit }) => [slug, { quantity, unit }]));
  const snapshot = structuredClone(inventory);
  const result = inventoryUnits.executeProcess({ inventory, process });
  assert(result.ok, `Compatible ingredients should produce ${recipe.id}: ${result.reason}`);
  assert.deepEqual(inventory, snapshot, 'Assessing a process must not mutate input stock');
  assert.equal(result.consumed.length, process.inputs.length);
  assert.deepEqual(result.inventory[output.slug], { quantity: output.quantity, unit: output.unit });

  const exhausted = { ...inventory };
  delete exhausted[process.inputs[0].slug];
  const failed = inventoryUnits.executeProcess({ inventory: exhausted, process });
  assert.equal(failed.ok, false);
  assert.deepEqual(failed.inventory, exhausted, 'A missing ingredient must not consume or produce anything');
}
for (const id of ['homemade-vanilla-buttercream', 'homemade-cream-cheese-frosting', 'homemade-vanilla-glaze', 'homemade-chocolate-buttercream', 'homemade-maple-buttercream', 'homemade-chocolate-sugar-glaze', 'homemade-chocolate-cream-cheese-frosting', 'homemade-maple-sugar-glaze', 'homemade-semisweet-ganache']) {
  const frosting = recipes.find((recipe) => recipe.id === id);
  assert(frosting, id);
  assert.deepEqual(frosting.allergens, ['dairy']);
  assert(canonical.get(frosting.makes.slug).tags.includes('Contains Dairy'));
  assert.equal(frosting.makes.unit, 'gram');
  assert.equal(frosting.makes.quantity, frosting.ingredients.reduce((sum, line) => sum + line.quantity, 0));
}
const flour = recipes.find((recipe) => recipe.id === 'homemade-cake-flour-substitute');
assert(flour.allergens.includes('wheat') && flour.allergens.includes('gluten'));
assert(!flour.tags.includes('Gluten Free'));
const ranch = recipes.find((recipe) => recipe.id === 'homemade-ranch-dressing');
assert.deepEqual(ranch.allergens, ['dairy', 'eggs']);
const teriyaki = recipes.find((recipe) => recipe.id === 'homemade-teriyaki-sauce');
assert.deepEqual(teriyaki.allergens, ['gluten', 'soy']);

assert.equal(
  recipes.filter(({ makes }) => makes.slug === 'sweetener-powdered-sugar').length,
  1,
  'Confectioners’ sugar and powdered sugar are the same makeable ingredient.',
);
assert(canonical.get('sweetener-powdered-sugar').aliases.includes('Confectioners Sugar'));
for (const [legacy, tracked] of [
  ['recipe-ingredient-shawarma-spice-blend', 'spice-shawarma-seasoning'],
  ['recipe-ingredient-ras-el-hanout-spice-blend', 'spice-ras-el-hanout'],
  ['recipe-ingredient-jerk-seasoning', 'spice-jerk-seasoning'],
  ['recipe-ingredient-curry-powder', 'spice-curry-powder'],
  ['recipe-ingredient-mascarpone-cheese', 'dairy-cheese-mascarpone'],
  ['recipe-ingredient-sweetened-condensed-milk', 'dairy-sweetened-condensed-milk'],
  ['recipe-ingredient-za-atar-seasoning', 'spice-zaatar'],
  ['recipe-ingredient-fajita-seasoning', 'spice-fajita-seasoning'],
  ['recipe-ingredient-balsamic-vinaigrette', 'condiment-balsamic-vinaigrette'],
  ['recipe-ingredient-italian-seasoning', 'spice-italian-seasoning'],
  ['recipe-ingredient-pumpkin-pie-spice', 'spice-pumpkin-pie-spice'],
]) {
  const mealInputs = global.BLISSFUL_RECIPES.filter(({ makes }) => !makes).flatMap(({ ingredients }) => ingredients);
  assert(mealInputs.some(({ token }) => token === tracked));
  assert(!mealInputs.some(({ token }) => token === legacy));
}

for (const [id, allergens, expectedYield] of [
  ['homemade-swiss-meringue-buttercream', ['dairy', 'eggs'], 530],
  ['homemade-ermine-frosting', ['dairy', 'gluten', 'wheat'], 560],
  ['homemade-lemon-sugar-glaze', [], 145],
]) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert(recipe, id);
  assert.deepEqual(recipe.allergens, allergens);
  assert.equal(recipe.makes.unit, 'gram');
  assert.equal(recipe.makes.quantity, expectedYield);
  const inputMass = recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0);
  assert(recipe.makes.quantity <= inputMass);
}
const swiss = recipes.find((entry) => entry.id === 'homemade-swiss-meringue-buttercream');
assert(swiss.equipment.some((item) => item.token === 'instant-read-thermometer'));
assert(swiss.instructions.some((step) => step.includes('161°F')));
assert(canonical.get(swiss.makes.slug).tags.includes('Contains Eggs'));
const ermine = recipes.find((entry) => entry.id === 'homemade-ermine-frosting');
assert(canonical.get(ermine.makes.slug).tags.includes('Contains Gluten'));
const everything = recipes.find((entry) => entry.id === 'homemade-everything-bagel-seasoning');
assert.deepEqual(everything.allergens, ['sesame']);
assert(canonical.get(everything.makes.slug).tags.includes('Sesame'));


const royal = recipes.find((entry) => entry.id === 'homemade-royal-icing');
assert.deepEqual(royal.allergens, ['eggs']);
assert(canonical.get(royal.makes.slug).tags.includes('Contains Eggs'));
assert(royal.ingredients.some((line) => line.token === 'baking-egg-whites-pasteurized'));
for (const id of ['homemade-russian-buttercream', 'homemade-mascarpone-whipped-frosting']) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert.deepEqual(recipe.allergens, ['dairy']);
  assert(canonical.get(recipe.makes.slug).tags.includes('Contains Dairy'));
  assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
}


const zaatar = recipes.find((entry) => entry.id === 'homemade-zaatar');
assert.deepEqual(zaatar.allergens, ['sesame']);
assert(canonical.get('spice-zaatar').tags.includes('Sesame'));
assert(global.BLISSFUL_RECIPES.find((entry) => entry.id === 'zaatar-chicken-cauliflower').allergens.includes('sesame'));
for (const id of ['homemade-vanilla-pastry-cream', 'homemade-german-buttercream', 'homemade-diplomat-cream']) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert.deepEqual(recipe.allergens, ['dairy', 'eggs']);
  assert(canonical.get(recipe.makes.slug).tags.includes('Contains Dairy'));
  assert(canonical.get(recipe.makes.slug).tags.includes('Contains Eggs'));
  assert(recipe.makes.quantity <= recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
}
for (const id of ['homemade-german-buttercream', 'homemade-diplomat-cream']) {
  assert(recipes.find((entry) => entry.id === id).ingredients.some((line) => line.token === 'baking-vanilla-pastry-cream'));
}

// A prepared batch can supply two explicit downstream crafting actions without double counting.
const pastryProcess = processById.get('homemade-vanilla-pastry-cream');
const germanProcess = processById.get('homemade-german-buttercream');
const diplomatProcess = processById.get('homemade-diplomat-cream');
const rawStock = Object.fromEntries(pastryProcess.inputs.map(({ slug, quantity, unit }) => [slug, { quantity, unit }]));
rawStock['dairy-butter-unsalted'].quantity += 170;
rawStock['dairy-cream-heavy'] = { quantity: 100, unit: 'gram' };
const madePastry = inventoryUnits.executeProcess({ inventory: rawStock, process: pastryProcess });
assert(madePastry.ok, 'Pastry cream must be craftable from raw stock');
const madeGerman = inventoryUnits.executeProcess({ inventory: madePastry.inventory, process: germanProcess });
assert(madeGerman.ok, 'German buttercream must consume prepared pastry cream');
const madeDiplomat = inventoryUnits.executeProcess({ inventory: madeGerman.inventory, process: diplomatProcess });
assert(madeDiplomat.ok, 'Diplomat cream must consume the remaining prepared pastry cream');
assert.deepEqual(madeDiplomat.inventory['baking-vanilla-pastry-cream'], { quantity: 65, unit: 'gram' });
assert.deepEqual(madeDiplomat.inventory['baking-german-buttercream'], { quantity: 370, unit: 'gram' });
assert.deepEqual(madeDiplomat.inventory['baking-diplomat-cream'], { quantity: 300, unit: 'gram' });
const insufficient = inventoryUnits.executeProcess({ inventory: madeDiplomat.inventory, process: germanProcess });
assert.equal(insufficient.ok, false, 'Do not produce another batch from insufficient stock');
assert.deepEqual(insufficient.inventory, madeDiplomat.inventory);


const dryRanch = recipes.find((entry) => entry.id === 'homemade-ranch-seasoning');
assert.deepEqual(dryRanch.allergens, ['dairy']);
assert(canonical.get(dryRanch.makes.slug).tags.includes('Contains Dairy'));
assert(!dryRanch.tags.includes('Vegan'));
for (const id of ['homemade-lemon-curd', 'homemade-chocolate-pastry-cream']) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert.deepEqual(recipe.allergens, ['dairy', 'eggs']);
  assert(canonical.get(recipe.makes.slug).tags.includes('Contains Eggs'));
  assert(recipe.makes.quantity <= recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
}
assert(recipes.find((entry) => entry.id === 'homemade-chocolate-pastry-cream').ingredients.some((line) => line.token === 'baking-vanilla-pastry-cream'));
const caramel = recipes.find((entry) => entry.id === 'homemade-salted-caramel-sauce');
assert.deepEqual(caramel.allergens, ['dairy']);
assert(caramel.ingredients.some((line) => inventoryUnits.isPantryExemptRecipeLine(line)));
assert(!processById.get(caramel.makes.processId).inputs.some((line) => line.slug === 'recipe-ingredient-water'));


const wave8 = [
  {
    "id": "homemade-adobo-seasoning",
    "slug": "spice-adobo-seasoning",
    "quantity": 19.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-sazon-seasoning",
    "slug": "spice-sazon-seasoning",
    "quantity": 17.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-baharat",
    "slug": "spice-baharat",
    "quantity": 11.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-italian-meringue-buttercream",
    "slug": "baking-italian-meringue-buttercream",
    "quantity": 630,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-french-buttercream",
    "slug": "baking-french-buttercream",
    "quantity": 430,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-marshmallow-frosting",
    "slug": "baking-marshmallow-frosting",
    "quantity": 337,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  }
];
for (const expected of wave8) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, expected.unit);
  assert.deepEqual(recipe.allergens, expected.allergens);
  if (recipe.category === 'Seasoning Mixes') {
    assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
  } else {
    assert(canonical.get(expected.slug).tags.includes('Contains Dairy'));
    assert(canonical.get(expected.slug).tags.includes('Contains Eggs'));
    assert(!recipe.tags.includes('Vegan'));
  }
}
for (const [id, token] of [
  ['homemade-italian-meringue-buttercream', 'baking-egg-whites-pasteurized'],
  ['homemade-french-buttercream', 'baking-egg-yolks-pasteurized'],
]) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert(recipe.ingredients.some((line) => line.token === token));
  assert(recipe.instructions.some((step) => step.includes('240°F')));
  assert.equal(recipe.ingredients.filter(inventoryUnits.isPantryExemptRecipeLine).length, 1);
  assert(!processById.get(id).inputs.some((line) => line.slug === 'recipe-ingredient-water'));
}
assert(recipes.find((entry) => entry.id === 'homemade-marshmallow-frosting').ingredients.some((line) => line.token === 'baking-marshmallow-creme'));
assert(canonical.get('baking-marshmallow-creme').tags.includes('Contains Eggs'));
assert(recipes.find((entry) => entry.id === 'homemade-sazon-seasoning').ingredients.some((line) => line.token === 'spice-annatto-ground'));


const wave9 = [
  {
    "id": "homemade-berbere",
    "slug": "spice-berbere",
    "quantity": 17.75,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-tandoori-masala",
    "slug": "spice-tandoori-masala",
    "quantity": 21.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-jamaican-curry-powder",
    "slug": "spice-jamaican-curry-powder",
    "quantity": 21.5,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-marshmallow-fondant",
    "slug": "baking-marshmallow-fondant",
    "quantity": 700,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-rolled-fondant",
    "slug": "baking-rolled-fondant",
    "quantity": 610,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-white-chocolate-mirror-glaze",
    "slug": "baking-white-chocolate-mirror-glaze",
    "quantity": 640,
    "unit": "gram",
    "allergens": [
      "dairy",
      "soy"
    ]
  }
];
for (const expected of wave9) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, expected.unit);
  assert.deepEqual(recipe.allergens, expected.allergens);
  if (recipe.category === 'Seasoning Mixes') {
    assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
  } else {
    assert(canonical.get(expected.slug).tags.includes('Contains Gelatin'));
    assert(!recipe.tags.includes('Vegetarian') && !recipe.tags.includes('Vegan'));
    assert.equal(recipe.ingredients.filter(inventoryUnits.isPantryExemptRecipeLine).length, 1);
    assert(!processById.get(recipe.id).inputs.some((line) => line.slug === 'recipe-ingredient-water'));
  }
}
assert(canonical.get('spice-jamaican-curry-powder').tags.includes('Contains Mustard'));
assert(recipes.find((entry) => entry.id === 'homemade-jamaican-curry-powder').ingredients.some((line) => line.token === 'spice-mustard-powder'));
assert(recipes.find((entry) => entry.id === 'homemade-marshmallow-fondant').ingredients.some((line) => line.token === 'baking-mini-marshmallows'));
assert(recipes.find((entry) => entry.id === 'homemade-rolled-fondant').ingredients.some((line) => line.token === 'baking-food-grade-glycerin'));
const mirror = recipes.find((entry) => entry.id === 'homemade-white-chocolate-mirror-glaze');
assert(canonical.get(mirror.makes.slug).tags.includes('Contains Dairy'));
assert(canonical.get(mirror.makes.slug).tags.includes('Contains Soy'));
assert(mirror.ingredients.some((line) => line.token === 'baking-white-chocolate-soy'));
assert(mirror.instructions.some((step) => step.includes('90–95°F')));


const wave10 = [
  {
    "id": "homemade-pickling-spice",
    "slug": "spice-pickling-spice",
    "quantity": 15,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-onion-soup-mix",
    "slug": "spice-onion-soup-mix",
    "quantity": 12,
    "unit": "tsp",
    "allergens": [
      "celery"
    ]
  },
  {
    "id": "homemade-garlic-herb-bread-seasoning",
    "slug": "spice-garlic-herb-bread-seasoning",
    "quantity": 15.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-bavarian-cream",
    "slug": "baking-bavarian-cream",
    "quantity": 540,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-chocolate-mousse-filling",
    "slug": "baking-chocolate-mousse-filling",
    "quantity": 426,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-strawberry-pastry-filling",
    "slug": "baking-strawberry-pastry-filling",
    "quantity": 320,
    "unit": "gram",
    "allergens": []
  }
];
for (const expected of wave10) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, expected.unit);
  assert.deepEqual(recipe.allergens, expected.allergens);
  if (recipe.category === 'Seasoning Mixes') {
    assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
  }
}
assert(canonical.get('spice-pickling-spice').tags.includes('Contains Mustard'));
assert(canonical.get('spice-onion-soup-mix').tags.includes('Contains Celery'));
assert(!recipes.find((entry) => entry.id === 'homemade-onion-soup-mix').tags.includes('Vegetarian'));
assert(canonical.get('baking-bavarian-cream').tags.includes('Contains Gelatin'));
assert(!recipes.find((entry) => entry.id === 'homemade-bavarian-cream').tags.includes('Vegetarian'));
const frenchDip = global.BLISSFUL_RECIPES.find((entry) => entry.id === 'french-dip-au-jus');
assert.deepEqual(frenchDip.ingredients.find((line) => line.token === 'spice-onion-soup-mix'), {token:'spice-onion-soup-mix',item:'dry onion soup mix',quantity:12,unit:'tsp'});
assert(frenchDip.allergens.includes('celery'));
assert(!frenchDip.ingredients.some((line) => line.token === 'recipe-ingredient-dry-onion-soup-mix'));
const ganacheProcess = processById.get('homemade-semisweet-ganache');
const mousseProcess = processById.get('homemade-chocolate-mousse-filling');
const mousseStock = Object.fromEntries(ganacheProcess.inputs.map(({slug,quantity,unit}) => [slug,{quantity,unit}]));
mousseStock['dairy-cream-heavy'].quantity += 200;
const ganacheMade = inventoryUnits.executeProcess({inventory:mousseStock,process:ganacheProcess});
assert(ganacheMade.ok);
const mousseMade = inventoryUnits.executeProcess({inventory:ganacheMade.inventory,process:mousseProcess});
assert(mousseMade.ok);
assert.deepEqual(mousseMade.inventory['baking-chocolate-mousse-filling'],{quantity:426,unit:'gram'});
assert(!mousseMade.inventory['baking-semisweet-ganache'] || mousseMade.inventory['baking-semisweet-ganache'].quantity === 0);
for (const id of ['homemade-bavarian-cream','homemade-strawberry-pastry-filling']) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert.equal(recipe.ingredients.filter(inventoryUnits.isPantryExemptRecipeLine).length,1);
  assert(!processById.get(id).inputs.some((line) => line.slug === 'recipe-ingredient-water'));
}


const wave11 = [
  {
    "id": "homemade-blueberry-pastry-filling",
    "slug": "baking-blueberry-pastry-filling",
    "fruit": "fruit-blueberry",
    "quantity": 335
  },
  {
    "id": "homemade-cherry-pastry-filling",
    "slug": "baking-cherry-pastry-filling",
    "fruit": "fruit-cherry",
    "quantity": 345
  },
  {
    "id": "homemade-raspberry-pastry-filling",
    "slug": "baking-raspberry-pastry-filling",
    "fruit": "fruit-raspberry",
    "quantity": 330
  },
  {
    "id": "homemade-cinnamon-apple-pastry-filling",
    "slug": "baking-cinnamon-apple-pastry-filling",
    "fruit": "fruit-apple",
    "quantity": 350
  },
  {
    "id": "homemade-peach-pastry-filling",
    "slug": "baking-peach-pastry-filling",
    "fruit": "fruit-peach",
    "quantity": 335
  },
  {
    "id": "homemade-blackberry-pastry-filling",
    "slug": "baking-blackberry-pastry-filling",
    "fruit": "fruit-blackberry",
    "quantity": 330
  }
];
for (const expected of wave11) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, 'gram');
  assert.deepEqual(recipe.allergens, []);
  assert(recipe.tags.includes('Vegetarian') && recipe.tags.includes('Vegan'));
  assert(canonical.get(expected.slug).tags.includes('Vegan'));
  assert(recipe.ingredients.some((line) => line.token === expected.fruit && line.quantity === 300 && line.unit === 'gram'));
  assert.equal(recipe.ingredients.filter(inventoryUnits.isPantryExemptRecipeLine).length, 1);
  assert(!processById.get(expected.id).inputs.some((line) => line.slug === 'recipe-ingredient-water'));
  assert(recipe.instructions.some((step) => step.includes('refrigerate within 2 hours')));
  assert(recipe.instructions.some((step) => step.includes('not a tested home-canning recipe')));
  const maxMass = recipe.ingredients.reduce((sum, line) => sum + (line.pantryExempt ? line.quantity * 15 : line.quantity), 0);
  assert(recipe.makes.quantity <= maxMass, 'Recovered filling cannot exceed total input mass');
}
assert.equal(new Set(wave11.map(({fruit}) => fruit)).size, 6);
for (const slug of ['fruit-cherry','fruit-raspberry','fruit-blackberry']) {
  assert.equal(canonical.get(slug).category,'Fruit');
  assert.equal(canonical.get(slug).admissionVersion,1);
}


const wave12 = [
  {
    "id": "homemade-breakfast-sausage-seasoning",
    "slug": "spice-breakfast-sausage-seasoning",
    "quantity": 14.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-rotisserie-chicken-seasoning",
    "slug": "spice-rotisserie-chicken-seasoning",
    "quantity": 15.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-cheesesteak-seasoning",
    "slug": "spice-cheesesteak-seasoning",
    "quantity": 12.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-ranch-popcorn-seasoning",
    "slug": "spice-ranch-popcorn-seasoning",
    "quantity": 8,
    "unit": "tsp",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-old-bay-style-seasoning",
    "slug": "spice-old-bay-style-seasoning",
    "quantity": 14.25,
    "unit": "tsp",
    "allergens": [
      "celery",
      "mustard"
    ]
  },
  {
    "id": "homemade-salt-free-all-purpose-seasoning",
    "slug": "spice-salt-free-all-purpose-seasoning",
    "quantity": 16,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-gelatin-stabilized-whipped-cream",
    "slug": "baking-gelatin-stabilized-whipped-cream",
    "quantity": 270,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-chocolate-mirror-glaze",
    "slug": "baking-chocolate-mirror-glaze",
    "quantity": 350,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-strawberry-buttercream",
    "slug": "baking-strawberry-buttercream",
    "quantity": 367,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-peanut-butter-frosting",
    "slug": "baking-peanut-butter-frosting",
    "quantity": 370,
    "unit": "gram",
    "allergens": [
      "dairy",
      "peanuts"
    ]
  },
  {
    "id": "homemade-cinnamon-roll-cream-cheese-glaze",
    "slug": "baking-cinnamon-roll-cream-cheese-glaze",
    "quantity": 190,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-creme-anglaise",
    "slug": "baking-creme-anglaise",
    "quantity": 345,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  }
];
for (const expected of wave12) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, expected.unit);
  assert.deepEqual(recipe.allergens, expected.allergens);
  if (recipe.category === 'Seasoning Mixes') {
    assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0));
  } else {
    const maxMass = recipe.ingredients.reduce((sum, line) => sum + (line.pantryExempt ? line.quantity * 15 : line.quantity), 0);
    assert(recipe.makes.quantity <= maxMass);
  }
}
for (const id of ['homemade-gelatin-stabilized-whipped-cream','homemade-chocolate-mirror-glaze']) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert(canonical.get(recipe.makes.slug).tags.includes('Contains Gelatin'));
  assert(!recipe.tags.includes('Vegetarian') && !recipe.tags.includes('Vegan'));
  assert.equal(recipe.ingredients.filter(inventoryUnits.isPantryExemptRecipeLine).length,1);
  assert(!processById.get(id).inputs.some((line) => line.slug === 'recipe-ingredient-water'));
}
assert(canonical.get('spice-old-bay-style-seasoning').tags.includes('Contains Celery'));
assert(canonical.get('spice-old-bay-style-seasoning').tags.includes('Contains Mustard'));
assert(canonical.get('baking-peanut-butter-frosting').tags.includes('Contains Peanuts'));
assert(!recipes.find((entry) => entry.id === 'homemade-salt-free-all-purpose-seasoning').ingredients.some((line) => /salt/.test(line.token)));
const ranchBase = processById.get('homemade-ranch-seasoning');
const popcornRanch = processById.get('homemade-ranch-popcorn-seasoning');
assert(ranchBase && popcornRanch);
const ranchInputs = Object.fromEntries(ranchBase.inputs.map(({slug,quantity,unit}) => [slug,{quantity,unit}]));
for (const input of popcornRanch.inputs.filter((line) => line.slug !== ranchBase.output.slug)) {
  const previous = ranchInputs[input.slug];
  if (previous) { assert.equal(previous.unit,input.unit); previous.quantity += input.quantity; }
  else ranchInputs[input.slug] = {quantity:input.quantity,unit:input.unit};
}
const ranchBatch = inventoryUnits.executeProcess({inventory:ranchInputs,process:ranchBase});
assert(ranchBatch.ok);
const popcornBatch = inventoryUnits.executeProcess({inventory:ranchBatch.inventory,process:popcornRanch});
assert(popcornBatch.ok);
assert.deepEqual(popcornBatch.inventory[popcornRanch.output.slug],{quantity:8,unit:'tsp'});
const ranchLeft = ranchBase.output.quantity - 6;
assert.equal(popcornBatch.inventory[ranchBase.output.slug]?.quantity || 0,ranchLeft);


const wave13 = [
  {
    "id": "homemade-burger-seasoning",
    "slug": "spice-burger-seasoning",
    "quantity": 15.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-meatloaf-seasoning",
    "slug": "spice-meatloaf-seasoning",
    "quantity": 17,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-meatball-seasoning",
    "slug": "spice-meatball-seasoning",
    "quantity": 18.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-french-fry-seasoning",
    "slug": "spice-french-fry-seasoning",
    "quantity": 12.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-lemon-herb-chicken-seasoning",
    "slug": "spice-lemon-herb-chicken-seasoning",
    "quantity": 13,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-steakhouse-dry-rub",
    "slug": "spice-steakhouse-dry-rub",
    "quantity": 16.25,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-chocolate-whipped-cream",
    "slug": "baking-chocolate-whipped-cream",
    "quantity": 290,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-salted-caramel-buttercream",
    "slug": "baking-salted-caramel-buttercream",
    "quantity": 423,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-coffee-buttercream",
    "slug": "baking-coffee-buttercream",
    "quantity": 340,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cookies-and-cream-frosting",
    "slug": "baking-cookies-and-cream-frosting",
    "quantity": 423,
    "unit": "gram",
    "allergens": [
      "dairy",
      "gluten",
      "wheat",
      "soy"
    ]
  },
  {
    "id": "homemade-coconut-buttercream",
    "slug": "baking-coconut-buttercream",
    "quantity": 360,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cream-cheese-cookie-icing",
    "slug": "baking-cream-cheese-cookie-icing",
    "quantity": 235,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  }
];
for (const expected of wave13) {
  const recipe = recipes.find((entry) => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.equal(recipe.makes.slug, expected.slug);
  assert.equal(recipe.makes.quantity, expected.quantity);
  assert.equal(recipe.makes.unit, expected.unit);
  assert.deepEqual(recipe.allergens, expected.allergens);
  assert.equal(recipe.makes.quantity, recipe.ingredients.reduce((sum,line) => sum + line.quantity,0));
}
for (const slug of ['spice-meatloaf-seasoning','spice-steakhouse-dry-rub']) assert(canonical.get(slug).tags.includes('Contains Mustard'));
for (const tag of ['Contains Gluten','Contains Wheat','Contains Soy','Contains Dairy']) assert(canonical.get('baking-cookies-and-cream-frosting').tags.includes(tag));
assert(canonical.get('baking-coconut-buttercream').tags.includes('Contains Coconut'));
assert(recipes.find((r) => r.id === 'homemade-coffee-buttercream').description.includes('caffeine'));
assert(recipes.find((r) => r.id === 'homemade-cream-cheese-cookie-icing').description.includes('does not dry hard'));
const caramelBase = processById.get('homemade-salted-caramel-sauce');
const vanillaBase = processById.get('homemade-vanilla-buttercream');
const caramelFrosting = processById.get('homemade-salted-caramel-buttercream');
const caramelRaw = {};
for (const process of [caramelBase,vanillaBase]) for (const input of process.inputs) {
  if (caramelRaw[input.slug]) { assert.equal(caramelRaw[input.slug].unit,input.unit); caramelRaw[input.slug].quantity += input.quantity; }
  else caramelRaw[input.slug] = {quantity:input.quantity,unit:input.unit};
}
const madeCaramel = inventoryUnits.executeProcess({inventory:caramelRaw,process:caramelBase});
assert(madeCaramel.ok);
const madeVanilla = inventoryUnits.executeProcess({inventory:madeCaramel.inventory,process:vanillaBase});
assert(madeVanilla.ok);
const madeCaramelFrosting = inventoryUnits.executeProcess({inventory:madeVanilla.inventory,process:caramelFrosting});
assert(madeCaramelFrosting.ok);
assert.deepEqual(madeCaramelFrosting.inventory[caramelFrosting.output.slug],{quantity:423,unit:'gram'});
assert.deepEqual(madeCaramelFrosting.inventory[caramelBase.output.slug],{quantity:130,unit:'gram'});
assert.equal(madeCaramelFrosting.inventory[vanillaBase.output.slug]?.quantity || 0,0);
const cookieFrosting = processById.get('homemade-cookies-and-cream-frosting');
const cookieRaw = Object.fromEntries(vanillaBase.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
cookieRaw['baking-chocolate-sandwich-cookies'] = {quantity:65,unit:'gram'};
const vanillaForCookies = inventoryUnits.executeProcess({inventory:cookieRaw,process:vanillaBase});
assert(vanillaForCookies.ok);
const cookiesMade = inventoryUnits.executeProcess({inventory:vanillaForCookies.inventory,process:cookieFrosting});
assert(cookiesMade.ok);
assert.deepEqual(cookiesMade.inventory[cookieFrosting.output.slug],{quantity:423,unit:'gram'});
assert.equal(cookiesMade.inventory[vanillaBase.output.slug]?.quantity || 0,0);


const wave14 = [
  {
    "id": "homemade-nashville-hot-chicken-seasoning",
    "slug": "spice-nashville-hot-chicken-seasoning",
    "quantity": 17,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-buffalo-wing-dry-seasoning",
    "slug": "spice-buffalo-wing-dry-seasoning",
    "quantity": 14,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-mediterranean-herb-seasoning",
    "slug": "spice-mediterranean-herb-seasoning",
    "quantity": 15,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-pizza-seasoning",
    "slug": "spice-pizza-seasoning",
    "quantity": 13.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-salt-vinegar-seasoning",
    "slug": "spice-salt-vinegar-seasoning",
    "quantity": 8.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-honey-mustard-dry-seasoning",
    "slug": "spice-honey-mustard-dry-seasoning",
    "quantity": 12.5,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-cinnamon-buttercream",
    "slug": "baking-cinnamon-buttercream",
    "quantity": 363,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-brown-butter-frosting",
    "slug": "baking-brown-butter-frosting",
    "quantity": 338,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-orange-buttercream",
    "slug": "baking-orange-buttercream",
    "quantity": 361,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-raspberry-buttercream",
    "slug": "baking-raspberry-buttercream",
    "quantity": 375,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-chocolate-fudge-frosting",
    "slug": "baking-chocolate-fudge-frosting",
    "quantity": 330,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-apricot-pastry-glaze",
    "slug": "baking-apricot-pastry-glaze",
    "quantity": 125,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-neutral-fruit-tart-glaze",
    "slug": "baking-neutral-fruit-tart-glaze",
    "quantity": 280,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-almond-cream-frangipane",
    "slug": "baking-almond-cream-frangipane",
    "quantity": 350,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs",
      "gluten",
      "wheat",
      "nuts",
      "tree nuts"
    ]
  }
];
for (const expected of wave14) {
  const recipe = recipes.find(r=>r.id===expected.id);
  assert(recipe,expected.id);
  assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:expected.unit});
  assert.deepEqual(recipe.allergens,expected.allergens);
  if (recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,recipe.ingredients.reduce((s,l)=>s+l.quantity,0));
  else assert(recipe.makes.quantity <= recipe.ingredients.reduce((s,l)=>s+(l.pantryExempt?l.quantity*15:l.unit==='each'?l.quantity*50:l.quantity),0));
}
assert(canonical.get('spice-honey-mustard-dry-seasoning').tags.includes('Contains Mustard'));
assert(!recipes.find(r=>r.id==='homemade-honey-mustard-dry-seasoning').tags.includes('Vegan'));
for (const id of ['homemade-neutral-fruit-tart-glaze','homemade-apricot-pastry-glaze']) {
  const recipe=recipes.find(r=>r.id===id);
  assert(recipe.ingredients.some(inventoryUnits.isPantryExemptRecipeLine));
  assert(!processById.get(id).inputs.some(i=>i.slug==='recipe-ingredient-water'));
}
const almondCream=recipes.find(r=>r.id==='homemade-almond-cream-frangipane');
assert(almondCream.instructions.some(s=>s.includes('160°F')));
assert(almondCream.instructions.some(s=>s.includes('24 hours')));
assert(almondCream.allergens.includes('tree nuts'));
const cinnamonProcess=processById.get('homemade-cinnamon-buttercream');
const cinnamonRaw=Object.fromEntries(vanillaBase.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
cinnamonRaw['spice-cinnamon']={quantity:5,unit:'gram'};
const cinnamonVanilla=inventoryUnits.executeProcess({inventory:cinnamonRaw,process:vanillaBase});
assert(cinnamonVanilla.ok);
const cinnamonMade=inventoryUnits.executeProcess({inventory:cinnamonVanilla.inventory,process:cinnamonProcess});
assert(cinnamonMade.ok);
assert.deepEqual(cinnamonMade.inventory[cinnamonProcess.output.slug],{quantity:363,unit:'gram'});
assert.equal(cinnamonMade.inventory[vanillaBase.output.slug]?.quantity||0,0);


const wave15 = [
  {
    "id": "homemade-harissa-dry-seasoning",
    "slug": "spice-harissa-dry-seasoning",
    "quantity": 14,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-peri-peri-seasoning",
    "slug": "spice-peri-peri-seasoning",
    "quantity": 16.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-chaat-masala",
    "slug": "spice-chaat-masala",
    "quantity": 15.25,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-chinese-salt-pepper-seasoning",
    "slug": "spice-chinese-salt-pepper-seasoning",
    "quantity": 8,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-shichimi-togarashi",
    "slug": "spice-shichimi-togarashi",
    "quantity": 12,
    "unit": "tsp",
    "allergens": [
      "sesame"
    ]
  },
  {
    "id": "homemade-korean-bbq-dry-seasoning",
    "slug": "spice-korean-bbq-dry-seasoning",
    "quantity": 18,
    "unit": "tsp",
    "allergens": [
      "sesame"
    ]
  },
  {
    "id": "homemade-chimichurri-dry-mix",
    "slug": "spice-chimichurri-dry-mix",
    "quantity": 14,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-pistachio-buttercream",
    "slug": "baking-pistachio-buttercream",
    "quantity": 418,
    "unit": "gram",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-lemon-buttercream",
    "slug": "baking-lemon-buttercream",
    "quantity": 361,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-white-chocolate-buttercream",
    "slug": "baking-white-chocolate-buttercream",
    "quantity": 443,
    "unit": "gram",
    "allergens": [
      "dairy",
      "soy"
    ]
  },
  {
    "id": "homemade-chocolate-cremeux",
    "slug": "baking-chocolate-cremeux",
    "quantity": 515,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-peanut-butter-ganache",
    "slug": "baking-peanut-butter-ganache",
    "quantity": 276,
    "unit": "gram",
    "allergens": [
      "dairy",
      "peanuts"
    ]
  },
  {
    "id": "homemade-coconut-pastry-cream",
    "slug": "baking-coconut-pastry-cream",
    "quantity": 430,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  }
];
for (const expected of wave15) {
  const recipe = recipes.find(r=>r.id===expected.id);
  assert(recipe,expected.id);
  assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:expected.unit});
  assert.deepEqual(recipe.allergens,expected.allergens);
  const total=recipe.ingredients.reduce((s,l)=>s+l.quantity,0);
  if (recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,total);
  else assert(recipe.makes.quantity<=total);
}
for (const id of ['homemade-shawarma-seasoning','homemade-german-buttercream','homemade-diplomat-cream']) assert(recipes.some(r=>r.id===id));
for (const id of ['homemade-shichimi-togarashi','homemade-korean-bbq-dry-seasoning']) assert(recipes.find(r=>r.id===id).allergens.includes('sesame'));
assert(canonical.get('baking-pistachio-buttercream').tags.includes('Contains Tree Nuts'));
assert(canonical.get('baking-coconut-pastry-cream').tags.includes('Contains Coconut'));
for (const [baseId,outputId] of [
  ['homemade-creme-anglaise','homemade-chocolate-cremeux'],
  ['homemade-semisweet-ganache','homemade-peanut-butter-ganache'],
  ['homemade-vanilla-buttercream','homemade-pistachio-buttercream']
]) {
  const from=processById.get(baseId), to=processById.get(outputId);
  const raw=Object.fromEntries(from.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
  for (const input of to.inputs.filter(i=>i.slug!==from.output.slug)) {
    if(raw[input.slug]) {assert.equal(raw[input.slug].unit,input.unit);raw[input.slug].quantity+=input.quantity;}
    else raw[input.slug]={quantity:input.quantity,unit:input.unit};
  }
  const prepared=inventoryUnits.executeProcess({inventory:raw,process:from});
  assert(prepared.ok);
  const finished=inventoryUnits.executeProcess({inventory:prepared.inventory,process:to});
  assert(finished.ok);
  assert.deepEqual(finished.inventory[to.output.slug],{quantity:to.output.quantity,unit:to.output.unit});
  assert.equal(finished.inventory[from.output.slug]?.quantity||0,0);
}


const wave16 = [
  {
    "id": "homemade-kansas-city-bbq-rub",
    "slug": "spice-kansas-city-bbq-rub",
    "quantity": 19.75,
    "unit": "tsp",
    "allergens": [
      "mustard",
      "celery"
    ]
  },
  {
    "id": "homemade-memphis-bbq-rub",
    "slug": "spice-memphis-bbq-rub",
    "quantity": 17.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-texas-brisket-rub",
    "slug": "spice-texas-brisket-rub",
    "quantity": 13,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-carolina-bbq-rub",
    "slug": "spice-carolina-bbq-rub",
    "quantity": 18.5,
    "unit": "tsp",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-blackened-seasoning",
    "slug": "spice-blackened-seasoning",
    "quantity": 17.5,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-mediterranean-lamb-seasoning",
    "slug": "spice-mediterranean-lamb-seasoning",
    "quantity": 15,
    "unit": "tsp",
    "allergens": []
  },
  {
    "id": "homemade-orange-curd",
    "slug": "baking-orange-curd",
    "quantity": 295,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-lime-curd",
    "slug": "baking-lime-curd",
    "quantity": 295,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-passion-fruit-curd",
    "slug": "baking-passion-fruit-curd",
    "quantity": 305,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-raspberry-curd",
    "slug": "baking-raspberry-curd",
    "quantity": 300,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-chocolate-hazelnut-ganache",
    "slug": "baking-chocolate-hazelnut-ganache",
    "quantity": 276,
    "unit": "gram",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-white-chocolate-ganache",
    "slug": "baking-white-chocolate-ganache",
    "quantity": 240,
    "unit": "gram",
    "allergens": [
      "dairy",
      "soy"
    ]
  },
  {
    "id": "homemade-caramel-pastry-cream",
    "slug": "baking-caramel-pastry-cream",
    "quantity": 545,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-marshmallow-creme",
    "slug": "baking-marshmallow-creme",
    "quantity": 350,
    "unit": "gram",
    "allergens": [
      "eggs"
    ]
  }
];
for (const expected of wave16) {
  const recipe=recipes.find(r=>r.id===expected.id);
  assert(recipe,expected.id);
  assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:expected.unit});
  assert.deepEqual(recipe.allergens,expected.allergens);
  if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,recipe.ingredients.reduce((s,l)=>s+l.quantity,0));
  else assert(recipe.makes.quantity<=recipe.ingredients.reduce((s,l)=>s+(l.pantryExempt?l.quantity*15:l.quantity),0));
}
for (const id of ['homemade-orange-curd','homemade-lime-curd','homemade-passion-fruit-curd','homemade-raspberry-curd']) {
  const recipe=recipes.find(r=>r.id===id);
  assert(recipe.instructions.some(s=>s.includes('170°F')));
  assert(recipe.instructions.some(s=>s.includes('not a shelf-stable')));
}
const cremeProcess=processById.get('homemade-marshmallow-creme');
const frostingProcess=processById.get('homemade-marshmallow-frosting');
assert.equal(cremeProcess.output.slug,'baking-marshmallow-creme');
assert(cremeProcess.inputs.some(i=>i.slug==='baking-egg-whites-pasteurized'));
assert(!cremeProcess.inputs.some(i=>i.slug==='recipe-ingredient-water'));
assert(cremeProcess.instructions.some(s=>s.includes('240°F')));
const cremeRaw=Object.fromEntries(cremeProcess.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
for (const i of frostingProcess.inputs.filter(i=>i.slug!==cremeProcess.output.slug)) {
  if(cremeRaw[i.slug]) {assert.equal(cremeRaw[i.slug].unit,i.unit);cremeRaw[i.slug].quantity+=i.quantity;}
  else cremeRaw[i.slug]={quantity:i.quantity,unit:i.unit};
}
const cremeMade=inventoryUnits.executeProcess({inventory:cremeRaw,process:cremeProcess});
assert(cremeMade.ok);
const frostingMade=inventoryUnits.executeProcess({inventory:cremeMade.inventory,process:frostingProcess});
assert(frostingMade.ok);
assert.deepEqual(frostingMade.inventory[cremeProcess.output.slug],{quantity:250,unit:'gram'});
assert.deepEqual(frostingMade.inventory[frostingProcess.output.slug],{quantity:337,unit:'gram'});
const custardBase16=processById.get('homemade-vanilla-pastry-cream');
const caramelBase16=processById.get('homemade-salted-caramel-sauce');
const custardRaw16={};
for(const p of [custardBase16,caramelBase16]) for(const i of p.inputs){
  if(custardRaw16[i.slug]){assert.equal(custardRaw16[i.slug].unit,i.unit);custardRaw16[i.slug].quantity+=i.quantity;}
  else custardRaw16[i.slug]={quantity:i.quantity,unit:i.unit};
}
const custardMade16=inventoryUnits.executeProcess({inventory:custardRaw16,process:custardBase16});assert(custardMade16.ok);
const caramelMade16=inventoryUnits.executeProcess({inventory:custardMade16.inventory,process:caramelBase16});assert(caramelMade16.ok);
const caramelCustard16=processById.get('homemade-caramel-pastry-cream');
const finalCustard16=inventoryUnits.executeProcess({inventory:caramelMade16.inventory,process:caramelCustard16});assert(finalCustard16.ok);
assert.deepEqual(finalCustard16.inventory[caramelCustard16.output.slug],{quantity:545,unit:'gram'});
assert.deepEqual(finalCustard16.inventory[caramelBase16.output.slug],{quantity:115,unit:'gram'});
assert.equal(finalCustard16.inventory[custardBase16.output.slug]?.quantity||0,0);

// CF-01: Dry gravy mixes are distinct from prepared gravy. Weigh all inputs and the recovered batch.
for (const [id, slug, bouillon] of [
  ['homemade-brown-gravy-mix', 'spice-brown-gravy-mix', 'bev-beef-bouillon'],
  ['homemade-chicken-gravy-mix', 'spice-chicken-gravy-mix', 'bev-chicken-bouillon'],
]) {
  const recipe = recipes.find((entry) => entry.id === id);
  assert(recipe, id);
  assert.deepEqual(recipe.makes, {processId:id, slug, quantity:72, unit:'gram'});
  assert.equal(recipe.category, 'Seasoning Mixes');
  assert(recipe.tags.includes('Dry Mix') && recipe.tags.includes('Gravy Mix'));
  assert(canonical.get(slug).tags.includes('Contains Celery'));
  assert.deepEqual(recipe.allergens, ['celery']);
  assert(recipe.ingredients.every((line) => line.unit === 'gram'));
  assert.equal(recipe.ingredients.reduce((sum, line) => sum + line.quantity, 0), 72);
  assert(recipe.ingredients.some((line) => line.token === bouillon && line.quantity === 16));
  assert(recipe.instructions.some((step) => step.includes('18 g of mix into 1 cup cold water')));
  assert(recipe.instructions.some((step) => step.includes('not a tested shelf life')));
  const process = processById.get(id);
  const stock = Object.fromEntries(process.inputs.map(({slug,quantity,unit}) => [slug,{quantity:quantity*2,unit}]));
  const first = inventoryUnits.executeProcess({inventory:stock,process});
  assert(first.ok);
  const second = inventoryUnits.executeProcess({inventory:first.inventory,process});
  assert(second.ok);
  assert.deepEqual(second.inventory[slug],{quantity:144,unit:'gram'});
  const third = inventoryUnits.executeProcess({inventory:second.inventory,process});
  assert(!third.ok);
  assert.deepEqual(third.inventory,second.inventory);
}

// Wave 17: weighed sweet and savory blends and specialty bakery components.
const wave17 = [
  {
    "id": "homemade-cinnamon-sugar",
    "slug": "spice-cinnamon-sugar",
    "quantity": 56,
    "allergens": []
  },
  {
    "id": "homemade-chai-spice",
    "slug": "spice-chai-spice",
    "quantity": 32,
    "allergens": []
  },
  {
    "id": "homemade-gingerbread-spice",
    "slug": "spice-gingerbread-spice",
    "quantity": 26,
    "allergens": []
  },
  {
    "id": "homemade-french-onion-dip-seasoning",
    "slug": "spice-french-onion-dip-seasoning",
    "quantity": 28,
    "allergens": []
  },
  {
    "id": "homemade-chili-lime-seasoning",
    "slug": "spice-chili-lime-seasoning",
    "quantity": 25,
    "allergens": []
  },
  {
    "id": "homemade-sweet-heat-bbq-seasoning",
    "slug": "spice-sweet-heat-bbq-seasoning",
    "quantity": 60,
    "allergens": []
  },
  {
    "id": "homemade-dulce-de-leche",
    "slug": "baking-dulce-de-leche",
    "quantity": 360,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-dulce-de-leche-buttercream",
    "slug": "baking-dulce-de-leche-buttercream",
    "quantity": 356,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-butterscotch-ganache",
    "slug": "baking-butterscotch-ganache",
    "quantity": 240,
    "allergens": [
      "dairy",
      "soy"
    ]
  },
  {
    "id": "homemade-butterscotch-pastry-cream",
    "slug": "baking-butterscotch-pastry-cream",
    "quantity": 465,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-chocolate-marshmallow-frosting",
    "slug": "baking-chocolate-marshmallow-frosting",
    "quantity": 347,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-maple-cream-cheese-frosting",
    "slug": "baking-maple-cream-cheese-frosting",
    "quantity": 475,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-toasted-coconut-pastry-filling",
    "slug": "baking-toasted-coconut-pastry-filling",
    "quantity": 463,
    "allergens": [
      "dairy",
      "eggs"
    ]
  }
];
for (const expected of wave17) {
  const recipe = recipes.find(entry => entry.id === expected.id);
  assert(recipe, expected.id);
  assert.deepEqual(recipe.makes, {processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
  assert.deepEqual(recipe.allergens, expected.allergens);
  assert(recipe.ingredients.every(line => line.unit === 'gram'));
  const mass = recipe.ingredients.reduce((sum,line) => sum + line.quantity,0);
  assert(recipe.makes.quantity <= mass);
  if (recipe.category === 'Seasoning Mixes') {
    assert.equal(recipe.makes.quantity,mass);
    assert(recipe.instructions.some(step => step.includes('not a tested shelf life')));
  } else assert(recipe.instructions.some(step => step.includes('Not shelf-stable')));
}
assert(global.BLISSFUL_RECIPES.some(recipe => !recipe.makes && recipe.ingredients.some(line => line.token === 'spice-chai-spice')));
assert(!global.BLISSFUL_RECIPES.some(recipe => recipe.ingredients.some(line => line.token === 'recipe-ingredient-chai-spice-blend')));
assert(canonical.get('baking-toasted-coconut-pastry-filling').tags.includes('Contains Coconut'));
assert.deepEqual(processById.get('homemade-dulce-de-leche-buttercream').inputs.find(i => i.slug === 'baking-dulce-de-leche'), {slug:'baking-dulce-de-leche',quantity:120,unit:'gram'});
assert(processById.get('homemade-chocolate-marshmallow-frosting').inputs.some(i=>i.slug==='baking-marshmallow-creme'));
assert(processById.get('homemade-toasted-coconut-pastry-filling').inputs.some(i=>i.slug==='baking-coconut-pastry-cream'));
const dulceProcess17 = processById.get('homemade-dulce-de-leche');
const dulceFrosting17 = processById.get('homemade-dulce-de-leche-buttercream');
const raw17 = Object.fromEntries([...dulceProcess17.inputs,...dulceFrosting17.inputs.filter(i=>i.slug!==dulceProcess17.output.slug)].map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
const madeDulce17 = inventoryUnits.executeProcess({inventory:raw17,process:dulceProcess17});
assert(madeDulce17.ok);
const madeFrosting17 = inventoryUnits.executeProcess({inventory:madeDulce17.inventory,process:dulceFrosting17});
assert(madeFrosting17.ok);
assert.deepEqual(madeFrosting17.inventory['baking-dulce-de-leche'],{quantity:240,unit:'gram'});
assert.deepEqual(madeFrosting17.inventory['baking-dulce-de-leche-buttercream'],{quantity:356,unit:'gram'});

// Wave 18: measured snack seasonings and specialty bakery components.
const wave18 = [
  {
    "id": "homemade-apple-pie-spice",
    "slug": "spice-apple-pie-spice",
    "quantity": 20,
    "allergens": []
  },
  {
    "id": "homemade-ginger-forward-pumpkin-spice",
    "slug": "spice-ginger-forward-pumpkin-spice",
    "quantity": 24,
    "allergens": []
  },
  {
    "id": "homemade-no-added-salt-taco-seasoning",
    "slug": "spice-no-added-salt-taco-seasoning",
    "quantity": 36,
    "allergens": []
  },
  {
    "id": "homemade-dill-pickle-seasoning",
    "slug": "spice-dill-pickle-seasoning",
    "quantity": 34,
    "allergens": []
  },
  {
    "id": "homemade-sour-cream-onion-seasoning",
    "slug": "spice-sour-cream-onion-seasoning",
    "quantity": 51,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cheddar-popcorn-seasoning",
    "slug": "spice-cheddar-popcorn-seasoning",
    "quantity": 48,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-brown-sugar-buttercream",
    "slug": "baking-brown-sugar-buttercream",
    "quantity": 420,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cinnamon-cream-cheese-frosting",
    "slug": "baking-cinnamon-cream-cheese-frosting",
    "quantity": 470,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-strawberry-pastry-cream",
    "slug": "baking-strawberry-pastry-cream",
    "quantity": 490,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-lemon-mascarpone-frosting",
    "slug": "baking-lemon-mascarpone-frosting",
    "quantity": 505,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-coffee-ganache",
    "slug": "baking-coffee-ganache",
    "quantity": 284,
    "allergens": [
      "dairy"
    ]
  }
];
for(const expected of wave18) {
  const recipe=recipes.find(entry=>entry.id===expected.id);
  assert(recipe, expected.id);
  assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
  assert.deepEqual(recipe.allergens,expected.allergens);
  assert(recipe.ingredients.every(line=>line.unit==='gram'));
  const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
  assert(recipe.makes.quantity<=mass);
  if(recipe.category==='Seasoning Mixes') {
    assert.equal(recipe.makes.quantity,mass);
    assert(recipe.instructions.some(step=>step.includes('not a tested shelf life')));
  } else assert(recipe.instructions.some(step=>step.includes('Not shelf-stable')));
}
for(const slug of ['spice-sour-cream-onion-seasoning','spice-cheddar-popcorn-seasoning']) {
  assert(canonical.get(slug).tags.includes('Contains Dairy'));
  assert.deepEqual(recipes.find(recipe=>recipe.makes.slug===slug).allergens,['dairy']);
}
assert.deepEqual(recipes.find(recipe=>recipe.id==='homemade-lemon-mascarpone-frosting').allergens,['dairy','eggs']);
assert(processById.get('homemade-lemon-mascarpone-frosting').inputs.some(input=>input.slug==='baking-lemon-curd'&&input.quantity===80));
assert(processById.get('homemade-no-added-salt-taco-seasoning').inputs.every(input=>!input.slug.includes('salt')));
assert(recipes.some(recipe=>recipe.id==='homemade-pumpkin-pie-spice'));
assert(recipes.some(recipe=>recipe.id==='homemade-gingerbread-spice'));
assert(recipes.some(recipe=>recipe.id==='homemade-strawberry-pastry-filling'));
const lemonBase18=processById.get('homemade-lemon-curd');
const lemonFrosting18=processById.get('homemade-lemon-mascarpone-frosting');
const lemonStock18={};
for(const input of [...lemonBase18.inputs,...lemonFrosting18.inputs.filter(input=>input.slug!=='baking-lemon-curd')]) {
 if(lemonStock18[input.slug]) {assert.equal(lemonStock18[input.slug].unit,input.unit);lemonStock18[input.slug].quantity+=input.quantity;}
 else lemonStock18[input.slug]={quantity:input.quantity,unit:input.unit};
}
const madeLemon18=inventoryUnits.executeProcess({inventory:lemonStock18,process:lemonBase18});assert(madeLemon18.ok);
const madeFrosting18=inventoryUnits.executeProcess({inventory:madeLemon18.inventory,process:lemonFrosting18});assert(madeFrosting18.ok);
assert.deepEqual(madeFrosting18.inventory['baking-lemon-mascarpone-frosting'],{quantity:505,unit:'gram'});
assert.deepEqual(madeFrosting18.inventory['baking-lemon-curd'],{quantity:lemonBase18.output.quantity-80,unit:'gram'});

// Wave 19: convenience blends and confectionery components.
const wave19 = [
  {
    "id": "homemade-garlic-parmesan-seasoning",
    "slug": "spice-garlic-parmesan-seasoning",
    "quantity": 41,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-buffalo-ranch-seasoning",
    "slug": "spice-buffalo-ranch-seasoning",
    "quantity": 15,
    "unit": "tsp",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-nacho-cheese-seasoning",
    "slug": "spice-nacho-cheese-seasoning",
    "quantity": 53,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-jalapeno-cheddar-seasoning",
    "slug": "spice-jalapeno-cheddar-seasoning",
    "quantity": 48,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-vegetable-dip-seasoning",
    "slug": "spice-vegetable-dip-seasoning",
    "quantity": 27,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-mushroom-umami-seasoning",
    "slug": "spice-mushroom-umami-seasoning",
    "quantity": 35,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-everything-ranch-seasoning",
    "slug": "spice-everything-ranch-seasoning",
    "quantity": 15,
    "unit": "tsp",
    "allergens": [
      "dairy",
      "sesame"
    ]
  },
  {
    "id": "homemade-mexican-hot-chocolate-spice",
    "slug": "spice-mexican-hot-chocolate-spice",
    "quantity": 15,
    "unit": "gram",
    "allergens": []
  },
  {
    "id": "homemade-peanut-butter-pastry-cream",
    "slug": "baking-peanut-butter-pastry-cream",
    "quantity": 550,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs",
      "peanuts"
    ]
  },
  {
    "id": "homemade-strawberry-cream-cheese-frosting",
    "slug": "baking-strawberry-cream-cheese-frosting",
    "quantity": 419,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-raspberry-mascarpone-frosting",
    "slug": "baking-raspberry-mascarpone-frosting",
    "quantity": 505,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-pistachio-pastry-cream",
    "slug": "baking-pistachio-pastry-cream",
    "quantity": 525,
    "unit": "gram",
    "allergens": [
      "dairy",
      "eggs",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-almond-buttercream",
    "slug": "baking-almond-buttercream",
    "quantity": 413,
    "unit": "gram",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-orange-cream-cheese-frosting",
    "slug": "baking-orange-cream-cheese-frosting",
    "quantity": 402,
    "unit": "gram",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cookies-and-cream-ganache",
    "slug": "baking-cookies-and-cream-ganache",
    "quantity": 280,
    "unit": "gram",
    "allergens": [
      "dairy",
      "gluten",
      "wheat",
      "soy"
    ]
  }
];
for(const expected of wave19) {
 const recipe=recipes.find(entry=>entry.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:expected.unit});
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit===expected.unit));
 const total=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=total);
 if(recipe.category==='Seasoning Mixes') {
   assert.equal(recipe.makes.quantity,total);
   assert(recipe.instructions.some(step=>step.includes('not a tested shelf life')));
 } else assert(recipe.instructions.some(step=>step.includes('Not shelf-stable')));
}
for(const id of ['homemade-garlic-parmesan-seasoning','homemade-buffalo-ranch-seasoning','homemade-nacho-cheese-seasoning','homemade-jalapeno-cheddar-seasoning','homemade-everything-ranch-seasoning']) {
 const recipe=recipes.find(entry=>entry.id===id);
 assert(recipe.allergens.includes('dairy'));
 assert(canonical.get(recipe.makes.slug).tags.includes('Contains Dairy'));
}
assert(canonical.get('spice-everything-ranch-seasoning').tags.includes('Contains Sesame'));
assert(canonical.get('baking-almond-buttercream').tags.includes('Contains Tree Nuts'));
assert(recipes.find(entry=>entry.id==='homemade-mushroom-umami-seasoning').instructions.some(step=>step.includes('ready-to-eat')));
assert(recipes.some(entry=>entry.id==='homemade-chocolate-sugar-glaze'));
// Exercise composition using the same units as each producer, with non-mutating exact-stock deductions.
for(const [baseId,finalId] of [
 ['homemade-vanilla-pastry-cream','homemade-peanut-butter-pastry-cream'],
 ['homemade-vanilla-pastry-cream','homemade-pistachio-pastry-cream'],
 ['homemade-cream-cheese-frosting','homemade-strawberry-cream-cheese-frosting'],
 ['homemade-cream-cheese-frosting','homemade-orange-cream-cheese-frosting'],
 ['homemade-raspberry-curd','homemade-raspberry-mascarpone-frosting'],
 ['homemade-vanilla-buttercream','homemade-almond-buttercream'],
 ['homemade-white-chocolate-ganache','homemade-cookies-and-cream-ganache'],
 ['homemade-ranch-seasoning','homemade-buffalo-ranch-seasoning'],
 ['homemade-ranch-seasoning','homemade-everything-ranch-seasoning'],
]) {
 const base=processById.get(baseId), final=processById.get(finalId);
 const consumed=final.inputs.find(input=>input.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(input=>input.slug!==base.output.slug)]) {
   if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
   else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}

// Wave 20: measured seasoning and bakery components, plus legacy seafood consumer reconciliation.
const wave20 = [
  {
    "id": "homemade-breakfast-potato-seasoning",
    "slug": "spice-breakfast-potato-seasoning",
    "quantity": 32,
    "allergens": []
  },
  {
    "id": "homemade-greek-gyro-seasoning",
    "slug": "spice-greek-gyro-seasoning",
    "quantity": 37,
    "allergens": []
  },
  {
    "id": "homemade-smoky-chipotle-seasoning",
    "slug": "spice-smoky-chipotle-seasoning",
    "quantity": 38,
    "allergens": []
  },
  {
    "id": "homemade-honey-barbecue-seasoning",
    "slug": "spice-honey-barbecue-seasoning",
    "quantity": 52,
    "allergens": []
  },
  {
    "id": "homemade-hazelnut-buttercream",
    "slug": "baking-hazelnut-buttercream",
    "quantity": 418,
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-honey-buttercream",
    "slug": "baking-honey-buttercream",
    "quantity": 341,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-malted-chocolate-frosting",
    "slug": "baking-malted-chocolate-frosting",
    "quantity": 433,
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ]
  },
  {
    "id": "homemade-mocha-cream-cheese-frosting",
    "slug": "baking-mocha-cream-cheese-frosting",
    "quantity": 381,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-banana-pastry-cream",
    "slug": "baking-banana-pastry-cream",
    "quantity": 510,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-lemon-diplomat-cream",
    "slug": "baking-lemon-diplomat-cream",
    "quantity": 360,
    "allergens": [
      "dairy",
      "eggs"
    ]
  },
  {
    "id": "homemade-dark-chocolate-raspberry-ganache",
    "slug": "baking-dark-chocolate-raspberry-ganache",
    "quantity": 287,
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-salted-caramel-ganache",
    "slug": "baking-salted-caramel-ganache",
    "quantity": 300,
    "allergens": [
      "dairy"
    ]
  }
];
for(const expected of wave20) {
 const recipe=recipes.find(entry=>entry.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(recipe.category==='Seasoning Mixes') {
   assert.equal(recipe.makes.quantity,mass);
   assert(recipe.instructions.some(step=>step.includes('not a tested shelf life')));
 } else assert(recipe.instructions.some(step=>step.includes('Not shelf-stable')));
}
assert(canonical.get('nuts-hazelnut-butter').tags.includes('Contains Tree Nuts'));
assert(canonical.get('baking-malted-chocolate-frosting').tags.includes('Contains Wheat'));
assert(!recipes.find(entry=>entry.id==='homemade-honey-barbecue-seasoning').tags.includes('Vegan'));
const seafood20 = [
  {
    "id": "mini-crab-cakes-remoulade",
    "quantity": 2,
    "unit": "teaspoons",
    "allergens": [
      "shellfish",
      "gluten",
      "eggs",
      "celery",
      "mustard"
    ]
  },
  {
    "id": "shrimp-cocktail-platter",
    "quantity": 1,
    "unit": "tablespoon",
    "allergens": [
      "shellfish",
      "celery",
      "mustard"
    ]
  },
  {
    "id": "fried-calamari-marinara",
    "quantity": 1,
    "unit": "teaspoon",
    "allergens": [
      "gluten",
      "shellfish",
      "dairy",
      "celery",
      "mustard"
    ]
  },
  {
    "id": "lobster-mac-cheese-bites",
    "quantity": 1,
    "unit": "teaspoon",
    "allergens": [
      "gluten",
      "dairy",
      "eggs",
      "shellfish",
      "celery",
      "mustard"
    ]
  },
  {
    "id": "deviled-crab-dip",
    "quantity": 1.5,
    "unit": "teaspoons",
    "allergens": [
      "shellfish",
      "dairy",
      "gluten",
      "celery",
      "mustard"
    ]
  }
];
for(const expected of seafood20) {
 const recipe=global.BLISSFUL_RECIPES.find(entry=>entry.id===expected.id);
 assert(recipe,expected.id);
 const lines=recipe.ingredients.filter(line=>line.token==='spice-old-bay-style-seasoning');
 assert.equal(lines.length,1);
 assert.equal(lines[0].quantity,expected.quantity);
 assert.equal(lines[0].unit,expected.unit);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(!recipe.ingredients.some(line=>line.token==='recipe-ingredient-old-bay-seasoning'));
 const matches=matching.mapRecipesToIngredientMatches([recipe],matching.createIngredientMatcherIndex(global.BLISSFUL_INGREDIENTS)).recipeIngredientMatches;
 assert(matches.get(recipe.id).has('spice-old-bay-style-seasoning'));
}
assert(!global.BLISSFUL_RECIPES.some(entry=>entry.ingredients.some(line=>line.token==='recipe-ingredient-old-bay-seasoning')));
for(const [baseId,finalId] of [
 ['homemade-vanilla-buttercream','homemade-hazelnut-buttercream'],
 ['homemade-chocolate-buttercream','homemade-malted-chocolate-frosting'],
 ['homemade-chocolate-cream-cheese-frosting','homemade-mocha-cream-cheese-frosting'],
 ['homemade-lemon-curd','homemade-lemon-diplomat-cream'],
 ['homemade-salted-caramel-sauce','homemade-salted-caramel-ganache'],
]) {
 const base=processById.get(baseId),final=processById.get(finalId);
 const consumed=final.inputs.find(input=>input.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(input=>input.slug!==base.output.slug)]) {
   if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
   else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}

// Wave 21: regional dry blends, finishing butter and dessert sauces.
const wave21 = [
  {
    "id": "homemade-brazilian-churrasco-seasoning",
    "slug": "spice-brazilian-churrasco-seasoning",
    "quantity": 35,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-cuban-mojo-dry-seasoning",
    "slug": "spice-cuban-mojo-dry-seasoning",
    "quantity": 40,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-montreal-chicken-seasoning",
    "slug": "spice-montreal-chicken-seasoning",
    "quantity": 45,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-cajun-seafood-boil-seasoning",
    "slug": "spice-cajun-seafood-boil-seasoning",
    "quantity": 59,
    "category": "Seasoning Mixes",
    "allergens": [
      "celery",
      "mustard"
    ]
  },
  {
    "id": "homemade-roasted-vegetable-seasoning",
    "slug": "spice-roasted-vegetable-seasoning",
    "quantity": 31,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mediterranean-fish-seasoning",
    "slug": "spice-mediterranean-fish-seasoning",
    "quantity": 31,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-french-herb-butter-seasoning",
    "slug": "spice-french-herb-butter-seasoning",
    "quantity": 21,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-honey-cinnamon-butter",
    "slug": "dairy-honey-cinnamon-butter",
    "quantity": 146,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-vanilla-bean-dessert-sauce",
    "slug": "baking-vanilla-bean-dessert-sauce",
    "quantity": 385,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-bourbon-caramel-sauce",
    "slug": "baking-bourbon-caramel-sauce",
    "quantity": 210,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-chocolate-caramel-sauce",
    "slug": "baking-chocolate-caramel-sauce",
    "quantity": 285,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-raspberry-dessert-sauce",
    "slug": "baking-raspberry-dessert-sauce",
    "quantity": 280,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-blueberry-dessert-sauce",
    "slug": "baking-blueberry-dessert-sauce",
    "quantity": 300,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-chocolate-creme-anglaise",
    "slug": "baking-chocolate-creme-anglaise",
    "quantity": 380,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "eggs"
    ]
  }
];
for(const expected of wave21) {
 const recipe=recipes.find(entry=>entry.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(recipe.category==='Seasoning Mixes') {
   assert.equal(recipe.makes.quantity,mass);
   assert(recipe.instructions.some(step=>step.includes('not a tested shelf life')));
 } else assert(recipe.instructions.some(step=>step.includes('Not shelf-stable')));
}
assert(canonical.get('baking-bourbon-caramel-sauce').tags.includes('Contains Alcohol'));
assert(canonical.get('spice-cajun-seafood-boil-seasoning').tags.includes('Contains Mustard'));
assert(canonical.get('spice-cajun-seafood-boil-seasoning').tags.includes('Contains Celery'));
assert(recipes.find(entry=>entry.id==='homemade-bourbon-caramel-sauce').instructions.some(step=>step.includes('residual alcohol')));
for(const id of ['homemade-raspberry-dessert-sauce','homemade-blueberry-dessert-sauce']) assert(!recipes.find(entry=>entry.id===id).ingredients.some(line=>line.token==='baking-cornstarch'));
assert(recipes.some(entry=>entry.id==='homemade-chimichurri-dry-mix'));
assert(recipes.some(entry=>entry.id==='homemade-creme-anglaise'));
for(const [baseId,finalId] of [
 ['homemade-salted-caramel-sauce','homemade-bourbon-caramel-sauce'],
 ['homemade-salted-caramel-sauce','homemade-chocolate-caramel-sauce'],
 ['homemade-creme-anglaise','homemade-chocolate-creme-anglaise'],
]) {
 const base=processById.get(baseId),final=processById.get(finalId);
 const consumed=final.inputs.find(input=>input.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(input=>input.slug!==base.output.slug)]) {
   if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
   else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}

// Wave 22: regional rice and vegetable blends, compound butters, dessert sauces.
const wave22 = [
  {
    "id": "homemade-spanish-rice-seasoning",
    "slug": "spice-spanish-rice-seasoning",
    "quantity": 38,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mexican-street-corn-seasoning",
    "slug": "spice-mexican-street-corn-seasoning",
    "quantity": 33,
    "category": "Seasoning Mixes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-southwest-rice-seasoning",
    "slug": "spice-southwest-rice-seasoning",
    "quantity": 39,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mediterranean-rice-seasoning",
    "slug": "spice-mediterranean-rice-seasoning",
    "quantity": 37,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-fried-rice-seasoning",
    "slug": "spice-fried-rice-seasoning",
    "quantity": 38,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-lemon-dill-seasoning",
    "slug": "spice-lemon-dill-seasoning",
    "quantity": 27,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mushroom-risotto-seasoning",
    "slug": "spice-mushroom-risotto-seasoning",
    "quantity": 45,
    "category": "Seasoning Mixes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-garlic-herb-compound-butter",
    "slug": "dairy-garlic-herb-compound-butter",
    "quantity": 118,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-steakhouse-compound-butter",
    "slug": "dairy-steakhouse-compound-butter",
    "quantity": 116,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy",
      "mustard"
    ]
  },
  {
    "id": "homemade-maple-pecan-butter",
    "slug": "dairy-maple-pecan-butter",
    "quantity": 164,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-strawberry-dessert-sauce",
    "slug": "baking-strawberry-dessert-sauce",
    "quantity": 310,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-blackberry-coulis",
    "slug": "baking-blackberry-coulis",
    "quantity": 265,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-hot-fudge-sauce",
    "slug": "baking-hot-fudge-sauce",
    "quantity": 295,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-white-chocolate-dessert-sauce",
    "slug": "baking-white-chocolate-dessert-sauce",
    "quantity": 275,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "soy"
    ]
  },
  {
    "id": "homemade-peanut-butter-dessert-sauce",
    "slug": "baking-peanut-butter-dessert-sauce",
    "quantity": 235,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "peanuts"
    ]
  }
];
for (const expected of wave22) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 if (recipe.ingredients.every(line=>line.unit==='gram')) {
   const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
   assert(recipe.makes.quantity<=mass);
   if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 }
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
for (const [baseId, finalId] of [
 ['homemade-chili-lime-seasoning','homemade-mexican-street-corn-seasoning'],
 ['homemade-french-herb-butter-seasoning','homemade-garlic-herb-compound-butter'],
 ['homemade-steakhouse-dry-rub','homemade-steakhouse-compound-butter']
]) {
 const base=processById.get(baseId), final=processById.get(finalId);
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
assert(canonical.get('dairy-maple-pecan-butter').tags.includes('Contains Tree Nuts'));
assert(canonical.get('baking-white-chocolate-dessert-sauce').tags.includes('Contains Soy'));
// Wave 23: side-dish blends, finishing butters and dessert toppings.
const wave23 = [
  {
    "id": "homemade-garlic-butter-rice-seasoning",
    "slug": "spice-garlic-butter-rice-seasoning",
    "quantity": 35,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-lemon-herb-couscous-seasoning",
    "slug": "spice-lemon-herb-couscous-seasoning",
    "quantity": 30,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-honey-roasted-carrot-seasoning",
    "slug": "spice-honey-roasted-carrot-seasoning",
    "quantity": 39,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-baked-potato-topping-seasoning",
    "slug": "spice-baked-potato-topping-seasoning",
    "quantity": 44,
    "category": "Seasoning Mixes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-brown-sugar-cinnamon-butter",
    "slug": "dairy-brown-sugar-cinnamon-butter",
    "quantity": 140,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-orange-honey-butter",
    "slug": "dairy-orange-honey-butter",
    "quantity": 140,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-blue-cheese-compound-butter",
    "slug": "dairy-blue-cheese-compound-butter",
    "quantity": 166,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-roasted-garlic-compound-butter",
    "slug": "dairy-roasted-garlic-compound-butter",
    "quantity": 140,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-cherry-dessert-sauce",
    "slug": "baking-cherry-dessert-sauce",
    "quantity": 300,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-peach-dessert-sauce",
    "slug": "baking-peach-dessert-sauce",
    "quantity": 300,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-cinnamon-dessert-sauce",
    "slug": "baking-cinnamon-dessert-sauce",
    "quantity": 250,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-butterscotch-sauce",
    "slug": "baking-butterscotch-sauce",
    "quantity": 270,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  }
];
for (const expected of wave23) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
assert(!canonical.get('spice-honey-roasted-carrot-seasoning').tags.includes('Vegan'));
assert(!recipes.find(r=>r.id==='homemade-honey-roasted-carrot-seasoning').tags.includes('Vegan'));
for(const id of ['homemade-cherry-dessert-sauce','homemade-peach-dessert-sauce']) assert(!recipes.find(r=>r.id===id).ingredients.some(i=>i.token==='baking-cornstarch'));
{
 const base=processById.get('homemade-vanilla-bean-dessert-sauce'),final=processById.get('homemade-cinnamon-dessert-sauce');
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 24: international grain blends, compound butters, fruit and coffee sauces.
const wave24 = [
  {
    "id": "homemade-biryani-masala",
    "slug": "spice-biryani-masala",
    "quantity": 40,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-kabsa-seasoning",
    "slug": "spice-kabsa-seasoning",
    "quantity": 35,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-jollof-rice-seasoning",
    "slug": "spice-jollof-rice-seasoning",
    "quantity": 38,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-persian-dill-rice-seasoning",
    "slug": "spice-persian-dill-rice-seasoning",
    "quantity": 26,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-jamaican-rice-and-peas-seasoning",
    "slug": "spice-jamaican-rice-and-peas-seasoning",
    "quantity": 31,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-coconut-rice-seasoning",
    "slug": "spice-coconut-rice-seasoning",
    "quantity": 43,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mexican-black-bean-seasoning",
    "slug": "spice-mexican-black-bean-seasoning",
    "quantity": 36,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-chipotle-lime-compound-butter",
    "slug": "dairy-chipotle-lime-compound-butter",
    "quantity": 120,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-sun-dried-tomato-compound-butter",
    "slug": "dairy-sun-dried-tomato-compound-butter",
    "quantity": 137,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-lemon-dill-compound-butter",
    "slug": "dairy-lemon-dill-compound-butter",
    "quantity": 118,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-black-garlic-compound-butter",
    "slug": "dairy-black-garlic-compound-butter",
    "quantity": 136,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-pineapple-dessert-sauce",
    "slug": "baking-pineapple-dessert-sauce",
    "quantity": 295,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-mango-coulis",
    "slug": "baking-mango-coulis",
    "quantity": 320,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-mixed-berry-dessert-sauce",
    "slug": "baking-mixed-berry-dessert-sauce",
    "quantity": 300,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-espresso-dessert-sauce",
    "slug": "baking-espresso-dessert-sauce",
    "quantity": 250,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  }
];
for (const expected of wave24) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
assert(canonical.get('spice-coconut-rice-seasoning').tags.includes('Contains Coconut'));
assert(canonical.get('veg-sun-dried-tomato-dry').tags.includes('Nightshade'));
assert(recipes.find(r=>r.id==='homemade-kabsa-seasoning').ingredients.some(i=>i.token==='spice-black-lime'));
assert(recipes.find(r=>r.id==='homemade-espresso-dessert-sauce').instructions.some(step=>step.includes('caffeine')));
for(const [baseId,finalId] of [
 ['homemade-chili-lime-seasoning','homemade-chipotle-lime-compound-butter'],
 ['homemade-lemon-dill-seasoning','homemade-lemon-dill-compound-butter'],
 ['homemade-vanilla-bean-dessert-sauce','homemade-espresso-dessert-sauce']
]) {
 const base=processById.get(baseId),final=processById.get(finalId);
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 25: vegetable blends, spreads and dessert syrups.
const wave25 = [
  {
    "id": "homemade-panch-phoron",
    "slug": "spice-panch-phoron",
    "quantity": 46,
    "category": "Seasoning Mixes",
    "allergens": [
      "mustard"
    ]
  },
  {
    "id": "homemade-dukkah",
    "slug": "spice-dukkah",
    "quantity": 78,
    "category": "Seasoning Mixes",
    "allergens": [
      "nuts",
      "sesame",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-gomashio",
    "slug": "spice-gomashio",
    "quantity": 55,
    "category": "Seasoning Mixes",
    "allergens": [
      "sesame"
    ]
  },
  {
    "id": "homemade-whipped-tahini-feta-spread",
    "slug": "condiment-whipped-tahini-feta-spread",
    "quantity": 225,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy",
      "sesame"
    ]
  },
  {
    "id": "homemade-chocolate-hazelnut-spread",
    "slug": "condiment-chocolate-hazelnut-spread",
    "quantity": 172,
    "category": "Homemade Sauces",
    "allergens": [
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-orange-vanilla-dessert-syrup",
    "slug": "baking-orange-vanilla-dessert-syrup",
    "quantity": 235,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-lemon-ginger-dessert-syrup",
    "slug": "baking-lemon-ginger-dessert-syrup",
    "quantity": 175,
    "category": "Frostings & Glazes",
    "allergens": []
  },
  {
    "id": "homemade-brown-sugar-pancake-syrup",
    "slug": "baking-brown-sugar-pancake-syrup",
    "quantity": 210,
    "category": "Frostings & Glazes",
    "allergens": []
  }
];
for (const expected of wave25) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 if(recipe.ingredients.every(line=>line.unit==='gram')) {
  const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
  assert(recipe.makes.quantity<=mass);
  if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 }
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
assert(canonical.get('spice-dukkah').tags.includes('Contains Tree Nuts'));
assert(canonical.get('spice-gomashio').tags.includes('Sesame'));
assert(canonical.get('spice-panch-phoron').tags.includes('Contains Mustard'));
for(const [baseId,finalId] of [
 ['homemade-tahini','homemade-whipped-tahini-feta-spread'],
 ['homemade-simple-syrup','homemade-brown-sugar-pancake-syrup']
]) {
 const base=processById.get(baseId),final=processById.get(finalId);
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 26: specialty blends, cream cheese spreads, dessert drizzles and crunchy toppings.
const wave26 = [
  {
    "id": "homemade-caraway-cabbage-seasoning",
    "slug": "spice-caraway-cabbage-seasoning",
    "quantity": 35,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-sumac-onion-finishing-seasoning",
    "slug": "spice-sumac-onion-finishing-seasoning",
    "quantity": 36,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-mustard-dill-potato-salad-seasoning",
    "slug": "spice-mustard-dill-potato-salad-seasoning",
    "quantity": 32,
    "category": "Seasoning Mixes",
    "allergens": [
      "mustard",
      "celery"
    ]
  },
  {
    "id": "homemade-chive-onion-cream-cheese-spread",
    "slug": "dairy-chive-onion-cream-cheese-spread",
    "quantity": 207,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-everything-bagel-cream-cheese-spread",
    "slug": "dairy-everything-bagel-cream-cheese-spread",
    "quantity": 206,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy",
      "sesame"
    ]
  },
  {
    "id": "homemade-cranberry-walnut-cream-cheese-spread",
    "slug": "dairy-cranberry-walnut-cream-cheese-spread",
    "quantity": 256,
    "category": "Homemade Sauces",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-maple-tahini-dessert-drizzle",
    "slug": "baking-maple-tahini-dessert-drizzle",
    "quantity": 110,
    "category": "Frostings & Glazes",
    "allergens": [
      "sesame"
    ]
  },
  {
    "id": "homemade-pistachio-cream-dessert-drizzle",
    "slug": "baking-pistachio-cream-dessert-drizzle",
    "quantity": 285,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-maple-candied-pecans",
    "slug": "baking-maple-candied-pecans",
    "quantity": 136,
    "category": "Frostings & Glazes",
    "allergens": [
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-cranberry-pistachio-chocolate-bark",
    "slug": "baking-cranberry-pistachio-chocolate-bark",
    "quantity": 218,
    "category": "Frostings & Glazes",
    "allergens": [
      "nuts",
      "tree nuts"
    ]
  }
];
for (const expected of wave26) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 if(recipe.ingredients.every(line=>line.unit==='gram')) {
  const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
  assert(recipe.makes.quantity<=mass);
  if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 }
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
assert(canonical.get('spice-mustard-dill-potato-salad-seasoning').tags.includes('Contains Mustard'));
assert(canonical.get('spice-mustard-dill-potato-salad-seasoning').tags.includes('Contains Celery'));
assert(canonical.get('dairy-cranberry-walnut-cream-cheese-spread').tags.includes('Contains Tree Nuts'));
assert(canonical.get('dairy-everything-bagel-cream-cheese-spread').tags.includes('Sesame'));
for(const [baseId,finalId] of [
 ['homemade-everything-bagel-seasoning','homemade-everything-bagel-cream-cheese-spread'],
 ['homemade-tahini','homemade-maple-tahini-dessert-drizzle'],
 ['homemade-vanilla-bean-dessert-sauce','homemade-pistachio-cream-dessert-drizzle']
]) {
 const base=processById.get(baseId),final=processById.get(finalId);
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity,finalId);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok,baseId);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok,finalId);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 27: finishing salts, candy centers, praline paste and baked crumbs.
const wave27 = [
  {
    "id": "homemade-celery-salt",
    "slug": "spice-celery-salt",
    "quantity": 32,
    "category": "Seasoning Mixes",
    "allergens": [
      "celery"
    ]
  },
  {
    "id": "homemade-rosemary-lemon-finishing-salt",
    "slug": "spice-rosemary-lemon-finishing-salt",
    "quantity": 40,
    "category": "Seasoning Mixes",
    "allergens": []
  },
  {
    "id": "homemade-coconut-candy-center",
    "slug": "baking-coconut-candy-center",
    "quantity": 237,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  },
  {
    "id": "homemade-peanut-butter-candy-center",
    "slug": "baking-peanut-butter-candy-center",
    "quantity": 166,
    "category": "Frostings & Glazes",
    "allergens": [
      "peanuts"
    ]
  },
  {
    "id": "homemade-hazelnut-praline-paste",
    "slug": "baking-hazelnut-praline-paste",
    "quantity": 200,
    "category": "Baking Basics",
    "allergens": [
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-chocolate-hazelnut-praline-filling",
    "slug": "baking-chocolate-hazelnut-praline-filling",
    "quantity": 177,
    "category": "Frostings & Glazes",
    "allergens": [
      "nuts",
      "tree nuts"
    ]
  },
  {
    "id": "homemade-baked-cinnamon-streusel",
    "slug": "baking-baked-cinnamon-streusel",
    "quantity": 210,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ]
  },
  {
    "id": "homemade-baked-chocolate-crumbs",
    "slug": "baking-baked-chocolate-crumbs",
    "quantity": 225,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ]
  },
  {
    "id": "homemade-baked-oat-crumble",
    "slug": "baking-baked-oat-crumble",
    "quantity": 175,
    "category": "Frostings & Glazes",
    "allergens": [
      "dairy"
    ]
  }
];
for (const expected of wave27) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(recipe.category==='Seasoning Mixes') assert.equal(recipe.makes.quantity,mass);
 assert(recipe.instructions.some(step=>step.includes(recipe.category==='Seasoning Mixes'?'not a tested shelf life':'Not shelf-stable')));
}
assert(canonical.get('spice-celery-salt').tags.includes('Contains Celery'));
assert(canonical.get('baking-peanut-butter-candy-center').tags.includes('Contains Peanuts'));
assert(canonical.get('baking-hazelnut-praline-paste').tags.includes('Contains Tree Nuts'));
assert(canonical.get('baking-coconut-candy-center').tags.includes('Contains Coconut'));
for(const id of ['homemade-baked-cinnamon-streusel','homemade-baked-chocolate-crumbs']) {
 const recipe=recipes.find(r=>r.id===id);
 assert(recipe.equipment.some(e=>e.token==='oven'));
 assert(recipe.instructions.some(step=>/raw flour/i.test(step)));
 assert(canonical.get(recipe.makes.slug).tags.includes('Contains Wheat'));
}
{
 const base=processById.get('homemade-hazelnut-praline-paste'),final=processById.get('homemade-chocolate-hazelnut-praline-filling');
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 28: baking dry mixes, finishing sugar and confectionery components.
const wave28 = [
  {
    "id": "homemade-orange-cardamom-finishing-sugar",
    "slug": "spice-orange-cardamom-finishing-sugar",
    "quantity": 57,
    "category": "Seasoning Mixes",
    "allergens": [],
    "isDry": true
  },
  {
    "id": "homemade-buttermilk-pancake-dry-mix",
    "slug": "baking-buttermilk-pancake-dry-mix",
    "quantity": 309,
    "category": "Baking Basics",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ],
    "isDry": true
  },
  {
    "id": "homemade-cornbread-dry-mix",
    "slug": "baking-cornbread-dry-mix",
    "quantity": 281,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "isDry": true
  },
  {
    "id": "homemade-fudge-brownie-dry-mix",
    "slug": "baking-fudge-brownie-dry-mix",
    "quantity": 362,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "isDry": true
  },
  {
    "id": "homemade-eggless-marzipan",
    "slug": "baking-eggless-marzipan",
    "quantity": 255,
    "category": "Baking Basics",
    "allergens": [
      "nuts",
      "tree nuts"
    ],
    "isDry": false
  },
  {
    "id": "homemade-sweet-black-sesame-paste",
    "slug": "baking-sweet-black-sesame-paste",
    "quantity": 150,
    "category": "Baking Basics",
    "allergens": [
      "sesame"
    ],
    "isDry": false
  },
  {
    "id": "homemade-sesame-caramel-crunch",
    "slug": "baking-sesame-caramel-crunch",
    "quantity": 175,
    "category": "Frostings & Glazes",
    "allergens": [
      "sesame"
    ],
    "isDry": false
  },
  {
    "id": "homemade-chocolate-marzipan-candy-center",
    "slug": "baking-chocolate-marzipan-candy-center",
    "quantity": 170,
    "category": "Frostings & Glazes",
    "allergens": [
      "nuts",
      "tree nuts"
    ],
    "isDry": false
  }
];
for (const expected of wave28) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(line=>line.unit==='gram'));
 const mass=recipe.ingredients.reduce((sum,line)=>sum+line.quantity,0);
 assert(recipe.makes.quantity<=mass);
 if(expected.isDry) assert.equal(recipe.makes.quantity,mass);
 assert(recipe.instructions.some(step=>step.includes(expected.isDry?'not a tested shelf life':'Not shelf-stable')));
}
for(const id of ['homemade-buttermilk-pancake-dry-mix','homemade-cornbread-dry-mix','homemade-fudge-brownie-dry-mix']) {
 const recipe=recipes.find(r=>r.id===id);
 assert(recipe.instructions.some(step=>step.includes('Do not taste raw batter')));
 assert(canonical.get(recipe.makes.slug).tags.includes('Contains Wheat'));
 assert(!recipe.allergens.includes('eggs'));
 assert(recipe.instructions.some(step=>/egg and dairy/i.test(step)));
}
assert(canonical.get('baking-sweet-black-sesame-paste').tags.includes('Sesame'));
assert(canonical.get('baking-eggless-marzipan').tags.includes('Contains Tree Nuts'));
{
 const base=processById.get('homemade-eggless-marzipan'),final=processById.get('homemade-chocolate-marzipan-candy-center');
 const consumed=final.inputs.find(i=>i.slug===base.output.slug);
 assert(consumed && consumed.unit===base.output.unit && consumed.quantity<=base.output.quantity);
 const stock={};
 for(const input of [...base.inputs,...final.inputs.filter(i=>i.slug!==base.output.slug)]) {
  if(stock[input.slug]) {assert.equal(stock[input.slug].unit,input.unit);stock[input.slug].quantity+=input.quantity;}
  else stock[input.slug]={quantity:input.quantity,unit:input.unit};
 }
 const first=inventoryUnits.executeProcess({inventory:stock,process:base});assert(first.ok);
 const next=inventoryUnits.executeProcess({inventory:first.inventory,process:final});assert(next.ok);
 assert.deepEqual(next.inventory[final.output.slug],{quantity:final.output.quantity,unit:final.output.unit});
 assert.equal(next.inventory[base.output.slug]?.quantity||0,base.output.quantity-consumed.quantity);
}
// Wave 29: convenience baking, cook-and-serve desserts and savory coatings.
const wave29 = [
  {
    "id": "homemade-muffin-dry-mix",
    "slug": "baking-muffin-dry-mix",
    "quantity": 353,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-sugar-cookie-dry-mix",
    "slug": "baking-sugar-cookie-dry-mix",
    "quantity": 406,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-chocolate-cake-dry-mix",
    "slug": "baking-chocolate-cake-dry-mix",
    "quantity": 434,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-vanilla-pudding-cook-and-serve-mix",
    "slug": "baking-vanilla-pudding-cook-and-serve-mix",
    "quantity": 96,
    "category": "Baking Basics",
    "allergens": [],
    "type": "pudding"
  },
  {
    "id": "homemade-chocolate-pudding-cook-and-serve-mix",
    "slug": "baking-chocolate-pudding-cook-and-serve-mix",
    "quantity": 131,
    "category": "Baking Basics",
    "allergens": [],
    "type": "pudding"
  },
  {
    "id": "homemade-cornmeal-fish-fry-coating",
    "slug": "baking-cornmeal-fish-fry-coating",
    "quantity": 194,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "coat"
  },
  {
    "id": "homemade-tempura-batter-dry-mix",
    "slug": "baking-tempura-batter-dry-mix",
    "quantity": 132,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "coat"
  },
  {
    "id": "homemade-italian-herb-panko-coating",
    "slug": "baking-italian-herb-panko-coating",
    "quantity": 115,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "coat"
  }
];
for (const expected of wave29) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 if(expected.allergens.includes('wheat')) assert(canonical.get(expected.slug).tags.includes('Contains Wheat'));
 if(expected.type==='bake') {
  assert(recipe.instructions.some(s=>s.includes('Do not taste raw dough or batter')));
  assert(recipe.instructions.some(s=>s.includes('egg and dairy')));
 }
 if(expected.type==='pudding') {
  assert(recipe.instructions.some(s=>s.includes('not instant pudding')));
  assert(recipe.instructions.some(s=>s.includes('Refrigerate prepared pudding')));
  assert(!recipe.allergens.includes('dairy'));
 }
 if(expected.type==='coat') {
  assert(recipe.instructions.some(s=>s.includes('Discard any mix that has contacted raw')));
  assert(!recipe.allergens.includes('fish'));
 }
}
// Wave 30: specialty baking mixes, dessert bases and savory coatings.
const wave30 = [
  {
    "id": "homemade-buttermilk-biscuit-dry-mix",
    "slug": "baking-buttermilk-biscuit-dry-mix",
    "quantity": 280,
    "category": "Baking Basics",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-sweet-scone-dry-mix",
    "slug": "baking-sweet-scone-dry-mix",
    "quantity": 318,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-waffle-dry-mix",
    "slug": "baking-waffle-dry-mix",
    "quantity": 277,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bake"
  },
  {
    "id": "homemade-cinnamon-graham-crust-dry-mix",
    "slug": "baking-cinnamon-graham-crust-dry-mix",
    "quantity": 177,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "crust"
  },
  {
    "id": "homemade-fruit-juice-gelatin-dessert-dry-base",
    "slug": "baking-fruit-juice-gelatin-dessert-dry-base",
    "quantity": 37,
    "category": "Baking Basics",
    "allergens": [],
    "type": "gelatin"
  },
  {
    "id": "homemade-seasoned-chicken-fry-flour",
    "slug": "baking-seasoned-chicken-fry-flour",
    "quantity": 199,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "coat"
  },
  {
    "id": "homemade-sesame-panko-coating",
    "slug": "baking-sesame-panko-coating",
    "quantity": 140,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat",
      "sesame"
    ],
    "type": "coat"
  },
  {
    "id": "homemade-coconut-panko-coating",
    "slug": "baking-coconut-panko-coating",
    "quantity": 143,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "coat"
  }
];
for (const expected of wave30) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 const tags=canonical.get(expected.slug).tags;
 if(expected.allergens.includes('wheat')) assert(tags.includes('Contains Wheat'));
 if(expected.allergens.includes('dairy')) {assert(tags.includes('Contains Dairy'));assert(!recipe.tags.includes('Vegan'));}
 if(expected.allergens.includes('sesame')) assert(tags.includes('Sesame'));
 if(expected.id==='homemade-coconut-panko-coating') {assert(tags.includes('Contains Coconut'));assert(recipe.description.includes('Contains coconut'));}
 if(expected.type==='bake') assert(recipe.instructions.some(s=>s.includes('Do not taste raw dough or batter')));
 if(expected.type==='coat') {
  assert(recipe.instructions.some(s=>s.includes('Discard any portion that has contacted raw')));
  assert(!recipe.allergens.includes('eggs'));
 }
 if(expected.type==='gelatin') {
  assert(tags.includes('Contains Gelatin'));
  assert(!recipe.tags.includes('Vegetarian')&&!recipe.tags.includes('Vegan'));
  assert(recipe.instructions.some(s=>s.includes('Refrigerate the prepared dessert')));
 }
}
// Wave 31: bread, dessert sauce bases and regional batters.
const wave31 = [
  {
    "id": "homemade-pizza-crust-dry-mix",
    "slug": "baking-pizza-crust-dry-mix",
    "quantity": 311,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-rosemary-focaccia-dry-mix",
    "slug": "baking-rosemary-focaccia-dry-mix",
    "quantity": 370,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-irish-style-soda-bread-dry-mix",
    "slug": "baking-irish-style-soda-bread-dry-mix",
    "quantity": 410,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-chocolate-syrup-dry-base",
    "slug": "baking-chocolate-syrup-dry-base",
    "quantity": 196,
    "category": "Frostings & Glazes",
    "allergens": [],
    "type": "sauce"
  },
  {
    "id": "homemade-brown-sugar-dessert-sauce-dry-base",
    "slug": "baking-brown-sugar-dessert-sauce-dry-base",
    "quantity": 111,
    "category": "Frostings & Glazes",
    "allergens": [],
    "type": "sauce"
  },
  {
    "id": "homemade-pakora-batter-dry-mix",
    "slug": "baking-pakora-batter-dry-mix",
    "quantity": 180,
    "category": "Seasoning Mixes",
    "allergens": [],
    "type": "batter"
  },
  {
    "id": "homemade-hush-puppy-dry-mix",
    "slug": "baking-hush-puppy-dry-mix",
    "quantity": 249,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "batter"
  },
  {
    "id": "homemade-pajeon-batter-dry-mix",
    "slug": "baking-pajeon-batter-dry-mix",
    "quantity": 160,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "batter"
  }
];
for (const expected of wave31) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 if(expected.allergens.includes('wheat')) assert(canonical.get(expected.slug).tags.includes('Contains Wheat'));
 if(expected.type==='bread') assert(recipe.instructions.some(s=>s.includes('Do not taste raw dough')));
 if(expected.type==='sauce') assert(recipe.instructions.some(s=>s.includes('Refrigerate prepared sauce')));
 if(expected.type==='batter') assert(recipe.instructions.some(s=>s.includes('Do not taste raw batter')));
 assert(!recipe.allergens.includes('dairy')&&!recipe.allergens.includes('eggs'));
}
for(const id of ['homemade-pizza-crust-dry-mix','homemade-rosemary-focaccia-dry-mix']) {
 const recipe=recipes.find(r=>r.id===id);
 assert(!recipe.ingredients.some(i=>i.token==='baking-yeast-active-dry'));
 assert(recipe.instructions.some(s=>s.includes('Yeast is a separate addition')));
}
// Wave 32: quick breads, pie filling bases and international fritters.
const wave32 = [
  {
    "id": "homemade-banana-quick-bread-dry-mix",
    "slug": "baking-banana-quick-bread-dry-mix",
    "quantity": 378,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-pumpkin-quick-bread-dry-mix",
    "slug": "baking-pumpkin-quick-bread-dry-mix",
    "quantity": 408,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-lemon-poppy-seed-quick-bread-dry-mix",
    "slug": "baking-lemon-poppy-seed-quick-bread-dry-mix",
    "quantity": 416,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bread"
  },
  {
    "id": "homemade-apple-pie-filling-dry-mix",
    "slug": "baking-apple-pie-filling-dry-mix",
    "quantity": 130,
    "category": "Baking Basics",
    "allergens": [],
    "type": "filling"
  },
  {
    "id": "homemade-lemon-pie-filling-dry-mix",
    "slug": "baking-lemon-pie-filling-dry-mix",
    "quantity": 196,
    "category": "Baking Basics",
    "allergens": [],
    "type": "filling"
  },
  {
    "id": "homemade-corn-fritter-dry-mix",
    "slug": "baking-corn-fritter-dry-mix",
    "quantity": 133,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "fritter"
  },
  {
    "id": "homemade-accra-banana-fritter-dry-mix",
    "slug": "baking-accra-banana-fritter-dry-mix",
    "quantity": 177,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "sweet-fritter"
  },
  {
    "id": "homemade-greek-zucchini-fritter-dry-mix",
    "slug": "baking-greek-zucchini-fritter-dry-mix",
    "quantity": 134,
    "category": "Seasoning Mixes",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "fritter"
  }
];
for (const expected of wave32) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 if(expected.allergens.includes('wheat')) assert(canonical.get(expected.slug).tags.includes('Contains Wheat'));
 if(expected.type==='bread'||expected.type.includes('fritter')) assert(recipe.instructions.some(s=>/Do not taste raw/.test(s)));
 if(expected.type==='filling') {
  assert(recipe.instructions.some(s=>s.includes('Refrigerate prepared filling')));
  assert(recipe.instructions.some(s=>s.includes('Not shelf-stable or intended for canning')));
 }
 assert(!recipe.allergens.includes('dairy')&&!recipe.allergens.includes('eggs'));
}
// Wave 33: cake, pastry crust, cheesecake filling and savory baking mixes.
const wave33 = [
  {
    "id": "homemade-vanilla-cake-dry-mix",
    "slug": "baking-vanilla-cake-dry-mix",
    "quantity": 431,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cake"
  },
  {
    "id": "homemade-gingerbread-cake-dry-mix",
    "slug": "baking-gingerbread-cake-dry-mix",
    "quantity": 335,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cake"
  },
  {
    "id": "homemade-all-butter-pie-crust-dry-mix",
    "slug": "baking-all-butter-pie-crust-dry-mix",
    "quantity": 305,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "crust"
  },
  {
    "id": "homemade-almond-pie-crust-dry-mix",
    "slug": "baking-almond-pie-crust-dry-mix",
    "quantity": 172,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat",
      "nuts",
      "tree nuts"
    ],
    "type": "crust"
  },
  {
    "id": "homemade-vanilla-cheesecake-filling-dry-base",
    "slug": "baking-vanilla-cheesecake-filling-dry-base",
    "quantity": 138,
    "category": "Baking Basics",
    "allergens": [],
    "type": "cheesecake"
  },
  {
    "id": "homemade-chocolate-cheesecake-filling-dry-base",
    "slug": "baking-chocolate-cheesecake-filling-dry-base",
    "quantity": 184,
    "category": "Baking Basics",
    "allergens": [],
    "type": "cheesecake"
  },
  {
    "id": "homemade-cheddar-chive-biscuit-dry-mix",
    "slug": "baking-cheddar-chive-biscuit-dry-mix",
    "quantity": 286,
    "category": "Baking Basics",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ],
    "type": "savory"
  },
  {
    "id": "homemade-dill-herb-scone-dry-mix",
    "slug": "baking-dill-herb-scone-dry-mix",
    "quantity": 277,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "savory"
  }
];
for (const expected of wave33) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 const tags=canonical.get(expected.slug).tags;
 if(expected.allergens.includes('wheat')) assert(tags.includes('Contains Wheat'));
 if(expected.allergens.includes('tree nuts')) assert(tags.includes('Contains Tree Nuts'));
 if(expected.allergens.includes('dairy')) {assert(tags.includes('Contains Dairy'));assert(!recipe.tags.includes('Vegan'));}
 assert(recipe.instructions.some(s=>s.includes('Do not taste raw')));
 if(expected.type==='cheesecake') {
  assert(recipe.instructions.some(s=>s.includes('160°F/71°C')));
  assert(recipe.instructions.some(s=>s.includes('refrigerate within 2 hours')));
  assert(!recipe.allergens.includes('dairy')&&!recipe.allergens.includes('eggs'));
 }
}
// Wave 34: cookies, dessert bar bases, breakfast and crackers.
const wave34 = [
  {
    "id": "homemade-snickerdoodle-dry-mix",
    "slug": "baking-snickerdoodle-dry-mix",
    "quantity": 401,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cookie"
  },
  {
    "id": "homemade-oatmeal-raisin-cookie-dry-mix",
    "slug": "baking-oatmeal-raisin-cookie-dry-mix",
    "quantity": 428,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cookie"
  },
  {
    "id": "homemade-brown-sugar-blondie-dry-mix",
    "slug": "baking-brown-sugar-blondie-dry-mix",
    "quantity": 355,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bar"
  },
  {
    "id": "homemade-lemon-bar-shortbread-crust-dry-mix",
    "slug": "baking-lemon-bar-shortbread-crust-dry-mix",
    "quantity": 201,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "bar"
  },
  {
    "id": "homemade-sweet-crepe-dry-mix",
    "slug": "baking-sweet-crepe-dry-mix",
    "quantity": 167,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "breakfast"
  },
  {
    "id": "homemade-apple-cinnamon-baked-oatmeal-dry-mix",
    "slug": "baking-apple-cinnamon-baked-oatmeal-dry-mix",
    "quantity": 230,
    "category": "Baking Basics",
    "allergens": [],
    "type": "oat"
  },
  {
    "id": "homemade-rosemary-cracker-dry-mix",
    "slug": "baking-rosemary-cracker-dry-mix",
    "quantity": 208,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cracker"
  },
  {
    "id": "homemade-sesame-cracker-dry-mix",
    "slug": "baking-sesame-cracker-dry-mix",
    "quantity": 220,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat",
      "sesame"
    ],
    "type": "cracker"
  }
];
for (const expected of wave34) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 const tags=canonical.get(expected.slug).tags;
 if(expected.allergens.includes('wheat')) assert(tags.includes('Contains Wheat'));
 if(expected.allergens.includes('sesame')) assert(tags.includes('Sesame'));
 assert(recipe.instructions.some(s=>s.includes('Do not taste raw')));
 assert(!recipe.allergens.includes('eggs')&&!recipe.allergens.includes('dairy'));
 if(expected.type==='oat') {
  assert(recipe.ingredients.some(i=>i.token==='grain-oats-gf'));
  assert(recipe.instructions.some(s=>s.includes('160°F/71°C')));
 }
}
const raisinMix34=recipes.find(r=>r.id==='homemade-oatmeal-raisin-cookie-dry-mix');
assert(!raisinMix34.ingredients.some(i=>i.token==='fruit-raisins'));
assert(raisinMix34.instructions.some(s=>s.includes('Raisins are added separately')));
// Wave 35: doughnut, pastry, cobbler and flatbread mixes.
const wave35 = [
  {
    "id": "homemade-buttermilk-cake-doughnut-dry-mix",
    "slug": "baking-buttermilk-cake-doughnut-dry-mix",
    "quantity": 379,
    "category": "Baking Basics",
    "allergens": [
      "dairy",
      "gluten",
      "wheat"
    ],
    "type": "doughnut"
  },
  {
    "id": "homemade-chocolate-cake-doughnut-dry-mix",
    "slug": "baking-chocolate-cake-doughnut-dry-mix",
    "quantity": 354,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "doughnut"
  },
  {
    "id": "homemade-sweet-tart-shell-dry-mix",
    "slug": "baking-sweet-tart-shell-dry-mix",
    "quantity": 272,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "pastry"
  },
  {
    "id": "homemade-cinnamon-roll-dough-dry-mix",
    "slug": "baking-cinnamon-roll-dough-dry-mix",
    "quantity": 410,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "pastry"
  },
  {
    "id": "homemade-biscuit-cobbler-topping-dry-mix",
    "slug": "baking-biscuit-cobbler-topping-dry-mix",
    "quantity": 234,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cobbler"
  },
  {
    "id": "homemade-cake-cobbler-topping-dry-mix",
    "slug": "baking-cake-cobbler-topping-dry-mix",
    "quantity": 290,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "cobbler"
  },
  {
    "id": "homemade-naan-flatbread-dry-mix",
    "slug": "baking-naan-flatbread-dry-mix",
    "quantity": 313,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "flatbread"
  },
  {
    "id": "homemade-garlic-herb-skillet-flatbread-dry-mix",
    "slug": "baking-garlic-herb-skillet-flatbread-dry-mix",
    "quantity": 269,
    "category": "Baking Basics",
    "allergens": [
      "gluten",
      "wheat"
    ],
    "type": "flatbread"
  }
];
for (const expected of wave35) {
 const recipe=recipes.find(r=>r.id===expected.id);
 assert(recipe,expected.id);
 assert.deepEqual(recipe.makes,{processId:expected.id,slug:expected.slug,quantity:expected.quantity,unit:'gram'});
 assert.equal(recipe.category,expected.category);
 assert.deepEqual(recipe.allergens,expected.allergens);
 assert(recipe.ingredients.every(i=>i.unit==='gram'));
 assert.equal(recipe.ingredients.reduce((sum,i)=>sum+i.quantity,0),expected.quantity);
 assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
 assert(recipe.instructions.some(s=>s.includes('separate from dry-mix nutrition and Pantry deductions')));
 const tags=canonical.get(expected.slug).tags;
 assert(tags.includes('Contains Wheat'));
 if(expected.allergens.includes('dairy')) {assert(tags.includes('Contains Dairy'));assert(!recipe.tags.includes('Vegan'));}
 assert(recipe.instructions.some(s=>s.includes('Do not taste raw')));
 assert(!recipe.allergens.includes('eggs'));
 if(expected.type==='cobbler') {
  assert(recipe.instructions.some(s=>s.includes('Refrigerate prepared cobbler')));
  assert(recipe.instructions.some(s=>s.includes('fruit filling are separate')));
 }
}
for(const id of ['homemade-cinnamon-roll-dough-dry-mix','homemade-naan-flatbread-dry-mix']) {
 const recipe=recipes.find(r=>r.id===id);
 assert(!recipe.ingredients.some(i=>i.token==='baking-yeast-active-dry'));
 assert(recipe.instructions.some(s=>/Yeast (and filling are|is a) separate addition/.test(s)));
}
console.log('Verified all 357 homemade recipe cards, canonical inputs, batch yields and atomic Pantry processes.');
