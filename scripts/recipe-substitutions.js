;(function (global) {
  // Reviewed against these specific methods and complete ingredient lists. These
  // are cooking suggestions and diet adaptations, never allergy clearances.
  const DAIRY_FREE = Object.freeze(['Dairy Free']);
  const PLANT_BASED = Object.freeze(['Vegan', 'Dairy Free']);
  const SOURCES = {
    butter: 'https://www.kingarthurbaking.com/blog/2021/07/19/baking-trials-butter-vs-vegan-butter',
    milk: 'https://www.kingarthurbaking.com/blog/2024/08/12/best-non-dairy-milk-for-baking',
  };
  const rule = (requiredSlug, substituteSlug, instruction, source) => ({
    requiredSlug, substituteSlug, instruction, source, ratio: 1,
  });
  const veganButter = (instruction) =>
    rule('dairy-butter-unsalted', 'alt-butter-vegan', instruction, SOURCES.butter);

  const plainPlantMilks = (instructions) => ['oat', 'soy', 'almond'].map((milk) =>
    rule('dairy-milk-whole', `alt-milk-${milk}`, instructions(milk), SOURCES.milk));

  const catalog = {
    'crispy-smashed-potatoes-herb-butter': {
      dietNames: PLANT_BASED,
      reviewedIngredients: [
        'recipe-ingredient-baby-potatoes', 'dairy-butter-unsalted', 'oil-olive-extra-virgin',
        'veg-garlic', 'herb-rosemary', 'herb-parsley', 'fruit-lemon', 'spice-kosher-salt', 'spice-black-pepper',
      ],
      groups: [[veganButter(
        'Melt the same amount of unsalted vegan butter and use it in the garlic-herb toss after roasting. Check the package for ingredients and allergens.',
      )]],
    },
    'brown-sugar-candied-yams': {
      dietNames: DAIRY_FREE,
      reviewedIngredients: [
        'veg-sweet-potato', 'dairy-butter-unsalted', 'sweetener-brown-sugar', 'sweetener-maple-syrup',
        'spice-cinnamon', 'spice-nutmeg-ground', 'spice-kosher-salt', 'fruit-orange', 'baking-vanilla-extract',
      ],
      groups: [[veganButter(
        'Use the same amount of unsalted vegan butter for the glaze and use vegan butter to grease the dish. Check the package for ingredients and allergens.',
      )]],
    },
    'maple-pecan-oatmeal': {
      dietNames: PLANT_BASED,
      reviewedIngredients: [
        'grain-oats', 'recipe-ingredient-water', 'dairy-milk-whole', 'sweetener-maple-syrup',
        'nut-pecan', 'spice-cinnamon', 'dairy-butter-unsalted', 'spice-kosher-salt', 'baking-vanilla-extract',
      ],
      groups: [
        plainPlantMilks((milk) =>
          `Simmer the oats with the same amount of plain, unsweetened ${milk} milk. Check the package for ingredients and allergens; use milk labeled gluten-free if required. The pecans remain in the recipe.`),
        [veganButter(
          'Toast the pecans with the same amount of unsalted vegan butter on moderate heat. Check the package for ingredients and allergens.',
        )],
      ],
    },
    'chicken-marsala-polenta': {
      dietNames: [],
      reviewedIngredients: [
        'recipe-ingredient-chicken-cutlets', 'veg-mushroom', 'veg-shallot', 'veg-garlic',
        'recipe-ingredient-marsala-wine', 'recipe-ingredient-chicken-broth', 'dairy-butter-unsalted',
        'oil-olive-extra-virgin', 'herb-thyme', 'grain-cornmeal', 'dairy-milk-whole',
        'recipe-ingredient-water', 'dairy-cheese-parmesan', 'spice-kosher-salt', 'spice-black-pepper',
      ],
      groups: [plainPlantMilks((milk) =>
        `Use the same amount of plain, unsweetened ${milk} milk in the polenta. This changes only the milk: the recipe still contains butter, Parmesan, and chicken.`)],
    },
  };

  const normalizeDietName = (value) =>
    String(value || '').trim().toLowerCase().replace(/[-\s]+/g, ' ');

  // An ingredient edit invalidates the reviewed plan until the rule is checked
  // again. A recipe must have a single positive, measured, volume line for each
  // reviewed substitution; don't silently assign the recipe's count/mass unit.
  const getReviewedEntry = (recipe) => {
    if (!Object.hasOwn(catalog, recipe?.id)) return null;
    const entry = catalog[recipe.id];
    const lines = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
    if (lines.length !== entry.reviewedIngredients.length) return null;
    const tokens = new Set(lines.map((line) => line?.token));
    if (tokens.size !== lines.length || entry.reviewedIngredients.some((slug) => !tokens.has(slug))) return null;
    if (entry.groups.some(([choice]) => !lines.some((line) => line.token === choice.requiredSlug
      && Number.isFinite(line.quantity) && line.quantity > 0
      && /^(cups?|tablespoons?|teaspoons?)$/i.test(line.unit)))) return null;
    return entry;
  };

  const getRecipeSwaps = (recipe) => (getReviewedEntry(recipe)?.groups || []).flat()
    .map((choice) => ({ ...choice }));

  const findDietAdaptation = (recipe, missingDietNames, allowCandidate) => {
    const requested = Array.from(new Set(Array.from(missingDietNames || [], normalizeDietName).filter(Boolean)));
    const entry = getReviewedEntry(recipe);
    if (!entry || !requested.length || typeof allowCandidate !== 'function') return null;
    const reviewed = new Set(entry.dietNames.map(normalizeDietName));
    if (!requested.every((name) => reviewed.has(name))) return null;
    const swaps = entry.groups.map((choices) => choices.find((choice) => allowCandidate({ ...choice })));
    if (swaps.some((choice) => !choice)) return null;
    return { swaps: swaps.map((choice) => ({ ...choice })), dietNames: [...entry.dietNames] };
  };

  const api = { getRecipeSwaps, findDietAdaptation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.BlissfulRecipeSubstitutions = api;
})(typeof window !== 'undefined' ? window : globalThis);
