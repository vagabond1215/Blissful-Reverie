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
assert.equal(recipes.length, 187);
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

// CF-03A: weighed specialty dry mixes; sauce preparation is not dry crafting.
for (const [key,grams,dose,allergens] of [
  ['turkey-gravy-mix',72,18,['celery']],
  ['pork-gravy-mix',72,18,['celery']],
  ['country-white-gravy-mix',128,32,['gluten','dairy','wheat']],
  ['peppered-country-gravy-mix',128,32,['gluten','dairy','wheat']],
  ['mushroom-gravy-mix',80,20,[]],
  ['onion-gravy-mix',80,20,[]],
  ['au-jus-mix',36,9,['celery']],
]) {
  const id = 'homemade-'+key, slug='spice-'+key;
  const recipe=recipes.find(r=>r.id===id), process=processById.get(id);
  assert(recipe && process,id);
  assert.deepEqual(recipe.makes,{processId:id,slug,quantity:grams,unit:'gram'});
  assert.deepEqual(process.output,{slug,quantity:grams,unit:'gram'});
  assert.equal(recipe.category,'Seasoning Mixes');
  assert(recipe.tags.includes('Dry Mix') && recipe.tags.includes('Gravy Mix'));
  assert.deepEqual(recipe.allergens,allergens);
  for(const a of allergens) assert(canonical.get(slug).tags.includes({gluten:'Contains Gluten',dairy:'Contains Dairy',celery:'Contains Celery',wheat:'Contains Wheat'}[a]));
  assert(recipe.ingredients.every(i=>i.unit==='gram' && i.quantity>0 && !i.pantryExempt));
  assert.equal(recipe.ingredients.reduce((n,i)=>n+i.quantity,0),grams);
  assert.equal(dose*4,grams);
  assert(recipe.instructions.some(s=>s.includes(dose+' g of mix into 1 cup cold water')));
  assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
  assert(recipe.instructions.some(s=>s.includes('not shelf-stable')));
  assert.deepEqual(process.instructions,recipe.instructions);
  assert.deepEqual(process.inputs,recipe.ingredients.map(({token:slug,quantity,unit})=>({slug,quantity,unit})));
  const stock=Object.fromEntries(process.inputs.map(({slug,quantity,unit})=>[slug,{quantity:quantity*2,unit}]));
  const first=inventoryUnits.executeProcess({inventory:stock,process});
  assert(first.ok,id+': '+first.reason);
  assert.deepEqual(first.inventory[slug],{quantity:grams,unit:'gram'});
  const second=inventoryUnits.executeProcess({inventory:first.inventory,process});
  assert(second.ok,id+': '+second.reason);
  assert.deepEqual(second.inventory[slug],{quantity:grams*2,unit:'gram'});
  const third=inventoryUnits.executeProcess({inventory:second.inventory,process});
  assert(!third.ok,id);
  assert.deepEqual(third.inventory,second.inventory);
}
for (const key of ['turkey','pork']) {
  const recipe=recipes.find(r=>r.id==='homemade-'+key+'-gravy-mix');
  assert(recipe.ingredients.some(i=>i.token==='bev-'+key+'-bouillon' && i.quantity===16));
}
const mild=recipes.find(r=>r.id==='homemade-country-white-gravy-mix');
const peppered=recipes.find(r=>r.id==='homemade-peppered-country-gravy-mix');
assert(peppered.ingredients.find(i=>i.token==='spice-black-pepper').quantity > mild.ingredients.find(i=>i.token==='spice-black-pepper').quantity);
for(const recipe of [mild,peppered]) assert(recipe.instructions.some(s=>s.includes('cook the raw flour fully')));
const jus=recipes.find(r=>r.id==='homemade-au-jus-mix');
assert(jus.ingredients.find(i=>i.token==='baking-cornstarch').quantity < 48);
assert(jus.instructions.some(s=>s.includes('pourable and thin')));
// CF-03B: distinct weighed specialty dry mixes, exact inputs and atomic crafting.
for (const [key,grams,dose,allergens] of [
  [
    "sausage-gravy-base-mix",
    136,
    34,
    [
      "gluten",
      "dairy",
      "wheat"
    ]
  ],
  [
    "garlic-herb-gravy-mix",
    80,
    20,
    [
      "celery"
    ]
  ],
  [
    "onion-mushroom-gravy-mix",
    96,
    24,
    [
      "celery"
    ]
  ],
  [
    "vegetarian-brown-gravy-mix-no-added-salt",
    92,
    23,
    []
  ]
]) {
  const id='homemade-'+key, slug='spice-'+key;
  const recipe=recipes.find(r=>r.id===id), process=processById.get(id);
  assert(recipe && process,id);
  assert.deepEqual(recipe.makes,{processId:id,slug,quantity:grams,unit:'gram'});
  assert.deepEqual(process.output,{slug,quantity:grams,unit:'gram'});
  assert.equal(recipe.category,'Seasoning Mixes');
  assert(recipe.tags.includes('Dry Mix') && recipe.tags.includes('Gravy Mix'));
  assert.deepEqual(recipe.allergens,allergens);
  for(const a of allergens) assert(canonical.get(slug).tags.includes({gluten:'Contains Gluten',dairy:'Contains Dairy',celery:'Contains Celery',wheat:'Contains Wheat'}[a]));
  assert(recipe.ingredients.every(i=>i.unit==='gram' && i.quantity>0 && !i.pantryExempt));
  assert.equal(recipe.ingredients.reduce((n,i)=>n+i.quantity,0),grams);
  assert.equal(dose*4,grams);
  assert(recipe.instructions.some(s=>s.includes(dose+' g of mix into 1 cup cold water')));
  assert(recipe.instructions.some(s=>s.includes('not a tested shelf life')));
  assert(recipe.instructions.some(s=>s.includes('not shelf-stable')));
  assert.deepEqual(process.instructions,recipe.instructions);
  assert.deepEqual(process.inputs,recipe.ingredients.map(({token:slug,quantity,unit})=>({slug,quantity,unit})));
  const stock=Object.fromEntries(process.inputs.map(({slug,quantity,unit})=>[slug,{quantity:quantity*2,unit}]));
  const first=inventoryUnits.executeProcess({inventory:stock,process}); assert(first.ok,id);
  assert.deepEqual(first.inventory[slug],{quantity:grams,unit:'gram'});
  const second=inventoryUnits.executeProcess({inventory:first.inventory,process}); assert(second.ok,id);
  assert.deepEqual(second.inventory[slug],{quantity:grams*2,unit:'gram'});
  const third=inventoryUnits.executeProcess({inventory:second.inventory,process}); assert(!third.ok,id);
  assert.deepEqual(third.inventory,second.inventory);
}
const sausageBaseCF03B=recipes.find(r=>r.id==='homemade-sausage-gravy-base-mix');
assert(!sausageBaseCF03B.ingredients.some(i=>/sausage|pork/.test(i.token)));
assert(sausageBaseCF03B.instructions.some(s=>s.includes('160°F')));
assert(sausageBaseCF03B.instructions.some(s=>s.includes('cook the raw flour fully')));
const unsaltedCF03B=recipes.find(r=>r.id==='homemade-vegetarian-brown-gravy-mix-no-added-salt');
assert(!unsaltedCF03B.ingredients.some(i=>/bouillon|salt$/.test(i.token)&&i.token!=='spice-nutritional-yeast-unsalted'));
assert(unsaltedCF03B.ingredients.some(i=>i.token==='spice-nutritional-yeast-unsalted'));
assert(unsaltedCF03B.description.includes('not a verified low-sodium claim'));
assert(!unsaltedCF03B.tags.includes('Low Sodium'));

// CF-04A: exact dry-mix -> prepared gravy chains; water is measured but not deducted.
for (const [key,dose] of [["brown",18],["chicken",18],["turkey",18],["pork",18],["country-white",32],["peppered-country",32]]) {
  const dry=processById.get('homemade-'+key+'-gravy-mix');
  const id='homemade-prepared-'+key+'-gravy', recipe=recipes.find(r=>r.id===id), cooked=processById.get(id);
  assert(dry && recipe && cooked,id);
  assert.equal(recipe.category,'Homemade Sauces');
  assert.deepEqual(cooked.inputs,[{slug:dry.output.slug,quantity:dose,unit:'gram'}]);
  assert.deepEqual(recipe.ingredients.filter(i=>i.pantryExempt),[{token:'recipe-ingredient-water',item:'cold tap water',quantity:1,unit:'cup',pantryExempt:true}]);
  assert.deepEqual(cooked.output,{slug:'sauce-'+key+'-gravy',quantity:1,unit:'cup'});
  assert.equal(dry.output.quantity,dose*4);
  assert.notEqual(cooked.output.slug,dry.output.slug);
  assert(recipe.instructions.some(s=>s.includes('not shelf-stable')));
  assert(recipe.instructions.some(s=>s.includes('165°F')));
  if(key.includes('country')) {
    assert(recipe.allergens.includes('wheat') && recipe.allergens.includes('dairy') && recipe.allergens.includes('gluten'));
    assert(canonical.get(cooked.output.slug).tags.includes('Contains Wheat'));
    assert(recipe.instructions.some(s=>s.includes('cook the raw wheat flour fully')));
  } else assert.deepEqual(recipe.allergens,['celery']);
  const raw=Object.fromEntries(dry.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
  const blended=inventoryUnits.executeProcess({inventory:raw,process:dry}); assert(blended.ok,id);
  const snapshot=structuredClone(blended.inventory);
  let current=blended;
  for(let n=1;n<=4;n++){
    current=inventoryUnits.executeProcess({inventory:current.inventory,process:cooked}); assert(current.ok,id);
    assert.deepEqual(current.inventory[cooked.output.slug],{quantity:n,unit:'cup'});
    assert.equal(current.inventory[dry.output.slug]?.quantity||0,(4-n)*dose);
    assert(!current.inventory['recipe-ingredient-water']);
  }
  assert.deepEqual(blended.inventory,snapshot);
  const failed=inventoryUnits.executeProcess({inventory:current.inventory,process:cooked}); assert(!failed.ok,id);
  assert.deepEqual(failed.inventory,current.inventory);
}

// CF-04B: scratch stock and roux pathways retain distinct dietary identities.
for (const key of ['chicken','beef','turkey','mushroom']) {
  const id='homemade-'+key+'-roux-gravy', recipe=recipes.find(r=>r.id===id), gravy=processById.get(id);
  const roux=processById.get('make-classic-roux');
  const stock=processById.get('homemade-'+key+'-stock');
  assert(recipe && gravy && roux && stock,id);
  assert.deepEqual(gravy.inputs.find(i=>i.slug===roux.output.slug),{slug:'sauce-classic-roux',quantity:0.25,unit:'cup'});
  assert.deepEqual(gravy.inputs.find(i=>i.slug===stock.output.slug),{slug:stock.output.slug,quantity:2,unit:'cup'});
  assert(recipe.allergens.includes('wheat') && recipe.allergens.includes('gluten') && recipe.allergens.includes('dairy'));
  assert(canonical.get(gravy.output.slug).tags.includes('Contains Wheat'));
  const raw=Object.fromEntries(roux.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
  const made=inventoryUnits.executeProcess({inventory:raw,process:roux}); assert(made.ok,id);
  const supplied=structuredClone(made.inventory);
  for(const i of gravy.inputs.filter(i=>i.slug!==roux.output.slug)) {
    if(supplied[i.slug]){ assert.equal(supplied[i.slug].unit,i.unit); supplied[i.slug].quantity+=i.quantity; }
    else supplied[i.slug]={quantity:i.quantity,unit:i.unit};
  }
  const finished=inventoryUnits.executeProcess({inventory:supplied,process:gravy}); assert(finished.ok,id);
  assert.deepEqual(finished.inventory[gravy.output.slug],{quantity:gravy.output.quantity,unit:'cup'});
  assert.deepEqual(finished.inventory[roux.output.slug],{quantity:0.25,unit:'cup'});
  const insufficient={...supplied}; delete insufficient[stock.output.slug];
  const failed=inventoryUnits.executeProcess({inventory:insufficient,process:gravy}); assert(!failed.ok,id);
  assert.deepEqual(failed.inventory,insufficient);
}
const sausageCF04B=recipes.find(r=>r.id==='homemade-southern-sausage-gravy');
assert(sausageCF04B.instructions.some(s=>s.includes('160°F')));
assert(sausageCF04B.ingredients.some(i=>i.token==='meat-pork-breakfast-sausage'));
for(const key of ['country-white','peppered-country','sausage-gravy-base']) {
 const id=key==='sausage-gravy-base'?'homemade-sausage-gravy-base-mix':'homemade-'+key+'-gravy-mix';
 const recipe=recipes.find(r=>r.id===id);
 assert(recipe.allergens.includes('wheat'));
 assert(canonical.get(recipe.makes.slug).tags.includes('Contains Wheat'));
}

// CF-04C: specialty mixes yield measured cooked sauces with distinct dietary identities.
for(const [key,mix,dose,plant] of [["mushroom-gravy","mushroom-gravy-mix",20,true],["onion-gravy","onion-gravy-mix",20,true],["au-jus","au-jus-mix",9,false],["garlic-herb-gravy","garlic-herb-gravy-mix",20,false],["onion-mushroom-gravy","onion-mushroom-gravy-mix",24,false],["vegetarian-brown-gravy-no-added-salt","vegetarian-brown-gravy-mix-no-added-salt",23,true]]){
 const dry=processById.get('homemade-'+mix);
 const id='homemade-prepared-'+key, recipe=recipes.find(r=>r.id===id), cooked=processById.get(id);
 assert(dry && recipe && cooked,id);
 assert.deepEqual(cooked.inputs,[{slug:dry.output.slug,quantity:dose,unit:'gram'}]);
 assert.deepEqual(cooked.output,{slug:'sauce-'+key,quantity:1,unit:'cup'});
 assert.equal(dry.output.quantity,4*dose);
 assert.deepEqual(recipe.ingredients.filter(i=>i.pantryExempt),[{token:'recipe-ingredient-water',item:'cold tap water',quantity:1,unit:'cup',pantryExempt:true}]);
 assert.deepEqual(recipe.allergens,plant?[]:['celery']);
 assert.equal(recipe.tags.includes('Vegan'),plant);
 assert.equal(canonical.get(cooked.output.slug).tags.includes('Vegan'),plant);
 assert(recipe.instructions.some(s=>s.includes('not shelf-stable')));
 assert(recipe.instructions.some(s=>s.includes('165°F')));
 const raw=Object.fromEntries(dry.inputs.map(({slug,quantity,unit})=>[slug,{quantity,unit}]));
 const made=inventoryUnits.executeProcess({inventory:raw,process:dry}); assert(made.ok,id);
 const snapshot=structuredClone(made.inventory);
 let current=made;
 for(let n=1;n<=4;n++){
   current=inventoryUnits.executeProcess({inventory:current.inventory,process:cooked}); assert(current.ok,id);
   assert.deepEqual(current.inventory[cooked.output.slug],{quantity:n,unit:'cup'});
   assert.equal(current.inventory[dry.output.slug]?.quantity||0,(4-n)*dose);
   assert(!current.inventory['recipe-ingredient-water']);
 }
 assert.deepEqual(made.inventory,snapshot);
 const failed=inventoryUnits.executeProcess({inventory:current.inventory,process:cooked}); assert(!failed.ok,id);
 assert.deepEqual(failed.inventory,current.inventory);
}
const jusCF04C=recipes.find(r=>r.id==='homemade-prepared-au-jus');
assert(jusCF04C.tags.includes('Au Jus') && !jusCF04C.tags.includes('Gravy'));
assert(jusCF04C.instructions.some(s=>s.includes('thin and pourable')));
assert(recipes.find(r=>r.id==='homemade-prepared-vegetarian-brown-gravy-no-added-salt').description.includes('not a verified low-sodium'));

console.log('Verified all 187 homemade recipe cards, canonical inputs, batch yields and atomic Pantry processes.');
