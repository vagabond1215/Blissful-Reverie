
;(function () {
  const recipes = Array.isArray(window.BLISSFUL_RECIPES) ? window.BLISSFUL_RECIPES : [];
  const reviewedSubstitutions = window.BlissfulRecipeSubstitutions;
  const normalizeFamilyDietMode = (value) => value === 'with-swaps' ? value : 'as-written';
  const storedRecipeSwaps = (recipe, candidate) => {
    if (!recipe || !Array.isArray(candidate) || !candidate.length) return [];
    const reviewed = reviewedSubstitutions.getRecipeSwaps(recipe);
    const seen = new Set();
    const result = [];
    for (const entry of candidate) {
      const rule = reviewed.find((rule) => rule.requiredSlug === entry?.requiredSlug
        && rule.substituteSlug === entry?.substituteSlug);
      if (!rule || seen.has(rule.requiredSlug)) return [];
      seen.add(rule.requiredSlug);
      result.push(rule);
    }
    return result;
  };
  const ingredients = Array.isArray(window.BLISSFUL_INGREDIENTS) ? window.BLISSFUL_INGREDIENTS : [];
  const equipmentCatalog = Array.isArray(window.BLISSFUL_EQUIPMENT) ? window.BLISSFUL_EQUIPMENT : [];
  const equipmentModel = window.BlissfulEquipmentModel || {};
  const kitchenSpecialties = Array.from(new Set(equipmentCatalog.flatMap((item) => item.specialties || [])))
    .sort((a, b) => a.localeCompare(b));
  const equipmentIndex =
    typeof equipmentModel.createIndex === 'function'
      ? equipmentModel.createIndex(equipmentCatalog)
      : { catalog: equipmentCatalog, byToken: new Map(), legacyToToken: new Map(), variantIds: new Set() };
  const getEquipmentRequirementTokens = (requirement) =>
    typeof equipmentModel.getRequirementTokens === 'function'
      ? equipmentModel.getRequirementTokens(requirement, equipmentIndex)
      : [];
  const formatEquipmentRequirement = (requirement) =>
    typeof equipmentModel.formatRequirement === 'function'
      ? equipmentModel.formatRequirement(requirement, equipmentIndex)
      : '';
  const getRecipeEquipmentTokens = (recipe) =>
    typeof equipmentModel.collectRecipeTokens === 'function'
      ? equipmentModel.collectRecipeTokens(recipe, equipmentIndex)
      : new Set();

  const assignLayerAttributes = (node, depth = 1) => {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) {
      return;
    }
    node.setAttribute('data-layer', depth);
    const nextDepth = depth + 1;
    for (const child of node.children) {
      assignLayerAttributes(child, nextDepth);
    }
  };

  if (document?.documentElement) {
    assignLayerAttributes(document.documentElement, 1);
  }

  if (!recipes.length || !ingredients.length) {
    console.error('Blissful Reverie data could not be loaded.');
    return;
  }

  const matching = window.BlissfulMatching || {};
  const {
    createIngredientMatcherIndex,
    mapRecipesToIngredientMatches,
    buildTokenSet: matchingBuildTokenSet,
  } = matching;

  const getIngredientTokens =
    typeof matchingBuildTokenSet === 'function'
      ? (value) => matchingBuildTokenSet(value)
      : (value) => {
          const normalized = String(value || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
          if (!normalized) {
            return new Set();
          }
          return new Set(normalized.split(/\s+/));
        };

  const formatProteinLabel = (value) =>
    String(value || '')
      .replace(/[-_/]+/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  const PROTEIN_CATEGORY_SET = new Set(['Meat', 'Seafood', 'Meat & Poultry']);
  const PROTEIN_SECTION_PRIORITY = new Map([
    ['Meat', 0],
    ['Fish', 1],
    ['Shellfish', 2],
  ]);
  const PROTEIN_SECTION_ORDER = ['Meat', 'Fish', 'Shellfish'];
  const getProteinSectionLabel = (category) =>
    ({ Meat: 'Meat', Fish: 'Fish', Shellfish: 'Shellfish' }[category] || 'Protein');

  const classifyProteinCategory = (ingredient) => {
    if (!ingredient || typeof ingredient !== 'object') {
      return 'Meat';
    }
    if (ingredient.category === 'Seafood') {
      const tags = Array.isArray(ingredient.tags) ? ingredient.tags : [];
      return tags.some((tag) => String(tag || '').toLowerCase() === 'shellfish')
        ? 'Shellfish'
        : 'Fish';
    }
    return 'Meat';
  };
  const PROTEIN_BASE_OVERRIDES = new Map([
    ['meat-bacon', 'pork'],
    ['bacon', 'pork'],
  ]);
  const PROTEIN_BASE_KEYWORD_CONFIG = new Map([
    [
      'chicken',
      {
        label: 'Chicken',
        keywords: [
          'chicken',
          'breast',
          'thigh',
          'wing',
          'leg',
          'drumstick',
          'tender',
          'tenderloin',
          'cutlet',
          'rotisserie',
        ],
      },
    ],
    [
      'beef',
      {
        label: 'Beef',
        keywords: ['beef', 'steak', 'ground', 'ribeye', 'roast', 'short rib', 'sirloin'],
      },
    ],
    [
      'pork',
      {
        label: 'Pork',
        keywords: ['pork', 'bacon', 'shoulder', 'loin', 'chop', 'rib', 'tenderloin'],
      },
    ],
    [
      'turkey',
      {
        label: 'Turkey',
        keywords: ['turkey', 'ground', 'breast', 'thigh', 'drumstick', 'wing', 'tenderloin'],
      },
    ],
    [
      'lamb',
      {
        label: 'Lamb',
        keywords: ['lamb', 'leg', 'chop', 'shoulder', 'shank'],
      },
    ],
    [
      'venison',
      {
        label: 'Venison',
        keywords: ['venison', 'deer', 'backstrap', 'loin', 'steak'],
      },
    ],
    [
      'bison',
      {
        label: 'Bison',
        keywords: ['bison', 'buffalo', 'ground', 'steak'],
      },
    ],
    [
      'veal',
      {
        label: 'Veal',
        keywords: ['veal', 'cutlet', 'chop'],
      },
    ],
    [
      'goat',
      {
        label: 'Goat',
        keywords: ['goat', 'chevon', 'shoulder', 'curry'],
      },
    ],
    [
      'duck',
      {
        label: 'Duck',
        keywords: ['duck', 'breast', 'leg', 'confit'],
      },
    ],
    [
      'goose',
      {
        label: 'Goose',
        keywords: ['goose', 'breast', 'leg'],
      },
    ],
    [
      'chorizo',
      {
        label: 'Chorizo',
        keywords: ['chorizo', 'mexican chorizo', 'spanish chorizo'],
      },
    ],
    [
      'andouille',
      {
        label: 'Andouille',
        keywords: ['andouille'],
      },
    ],
    [
      'prosciutto',
      {
        label: 'Prosciutto',
        keywords: ['prosciutto'],
      },
    ],
    [
      'salami',
      {
        label: 'Salami',
        keywords: ['salami'],
      },
    ],
    ['salmon', { label: 'Salmon', keywords: ['salmon'] }],
    ['tuna', { label: 'Tuna', keywords: ['tuna'] }],
    ['shrimp', { label: 'Shrimp', keywords: ['shrimp', 'prawn'] }],
    ['cod', { label: 'Cod', keywords: ['cod'] }],
    ['scallops', { label: 'Scallops', keywords: ['scallop'] }],
    ['mussels', { label: 'Mussels', keywords: ['mussel'] }],
  ]);

  const createProteinBaseDefinitions = (ingredientList) => {
    const baseLookup = new Map();
    (Array.isArray(ingredientList) ? ingredientList : []).forEach((ingredient) => {
      if (!ingredient || !PROTEIN_CATEGORY_SET.has(ingredient.category)) {
        return;
      }
      const slug = String(ingredient.slug || '');
      if (!slug) return;
      const slugParts = slug.split('-').slice(1);
      if (!slugParts.length) return;
      const primaryToken = slugParts[0];
      const baseKey = String(
        PROTEIN_BASE_OVERRIDES.get(slug)
          || PROTEIN_BASE_OVERRIDES.get(primaryToken)
          || primaryToken,
      ).toLowerCase();
      if (!baseKey) return;
      let entry = baseLookup.get(baseKey);
      if (!entry) {
        const config = PROTEIN_BASE_KEYWORD_CONFIG.get(baseKey) || {};
        entry = {
          key: baseKey,
          label: config.label || formatProteinLabel(baseKey),
          category: ingredient.category === 'Seafood' ? 'Seafood' : 'Meat',
          keywords: new Set(
            Array.isArray(config.keywords)
              ? config.keywords
                  .map((keyword) => String(keyword || '').toLowerCase())
                  .filter(Boolean)
              : [],
          ),
          names: new Set(),
        };
        baseLookup.set(baseKey, entry);
      }
      const proteinCategory = classifyProteinCategory(ingredient);
      const existingPriority = PROTEIN_SECTION_PRIORITY.get(entry.category || 'Meat') || 0;
      const nextPriority = PROTEIN_SECTION_PRIORITY.get(proteinCategory) || 0;
      if (!entry.category || nextPriority >= existingPriority) {
        entry.category = proteinCategory;
      }
      entry.names.add(String(ingredient.name || '').toLowerCase());
      entry.names.add(slugParts.join(' '));
      entry.keywords.add(baseKey);
      slugParts.slice(1).forEach((part) => entry.keywords.add(String(part || '').toLowerCase()));
      const nameTokens = getIngredientTokens(ingredient.name);
      if (nameTokens && typeof nameTokens.forEach === 'function') {
        nameTokens.forEach((token) => entry.keywords.add(String(token || '').toLowerCase()));
      }
    });

    return Array.from(baseLookup.values()).map((entry) => {
      const slug = `protein-${entry.key}`;
      const phraseSet = new Set();
      const labelLower = entry.label.toLowerCase();
      phraseSet.add(labelLower);
      entry.names.forEach((name) => {
        const normalized = String(name || '')
          .toLowerCase()
          .replace(/[-_/]+/g, ' ')
          .trim();
        if (normalized) {
          phraseSet.add(normalized);
        }
      });
      entry.keywords.forEach((keyword) => {
        const normalized = String(keyword || '')
          .toLowerCase()
          .replace(/[-_/]+/g, ' ')
          .trim();
        if (!normalized) return;
        phraseSet.add(normalized);
        if (normalized !== labelLower) {
          phraseSet.add(`${labelLower} ${normalized}`);
        }
      });
    const searchPhrases = Array.from(phraseSet);
    const matcherName = entry.label;
    const matcherAliases = Array.from(
      new Set(
        searchPhrases
          .map((phrase) => formatProteinLabel(phrase))
          .filter((phrase) => phrase.toLowerCase() !== labelLower),
      ),
    );
    return {
      key: entry.key,
      slug,
      label: entry.label,
      category: entry.category,
      matcherIngredient: {
        slug,
        name: matcherName,
        category: entry.category,
        aliases: matcherAliases,
      },
    };
  });
};

  const toTitleCase = (value) =>
    String(value || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const slugify = (value) =>
    String(value || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .trim();

  const getIngredientDisplayName = (ingredient) =>
    toTitleCase(
      String(ingredient && ingredient.name ? ingredient.name : '')
        .replace(/\s*\([^)]*\)\s*/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    );

  const formatTagFromIngredient = (tag) => {
    const normalized = String(tag || '')
      .replace(/[*]+/g, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!normalized) return null;
    return toTitleCase(normalized);
  };

  const deriveAllergensFromIngredients = (ingredientList) => {
    const allergens = new Set();
    (Array.isArray(ingredientList) ? ingredientList : []).forEach((ingredient) => {
      const tags = Array.isArray(ingredient && ingredient.tags) ? ingredient.tags : [];
      tags.forEach((tag) => {
        const value = String(tag || '').toLowerCase();
        if (value.includes('contains dairy')) allergens.add('dairy');
        if (value.includes('contains gluten')) allergens.add('gluten');
        if (value.includes('contains nuts')) allergens.add('nuts');
        if (value.includes('contains soy')) allergens.add('soy');
        if (value.includes('contains eggs')) allergens.add('eggs');
        if (value.includes('shellfish')) allergens.add('shellfish');
        if (value === 'fish' || value.includes('contains fish')) allergens.add('fish');
        if (value === 'sesame' || value.includes('contains sesame')) allergens.add('sesame');
        if (value === 'contains celery' || value === 'may contain celery') allergens.add('celery');
        if (value === 'contains mustard' || value === 'may contain mustard') allergens.add('mustard');
      });
    });
    return Array.from(allergens);
  };

  const deriveDietTagsForIngredient = (ingredient) => {
    const tags = new Set();
    const ingredientTags = Array.isArray(ingredient && ingredient.tags) ? ingredient.tags : [];
    ingredientTags
      .map((tag) => formatTagFromIngredient(tag))
      .filter(Boolean)
      .forEach((tag) => tags.add(tag));

    const category = ingredient ? ingredient.category : '';
    const vegetarianFriendlyCategories = new Set([
      'Vegetable',
      'Fruit',
      'Herb',
      'Spice',
      'Grain',
      'Pasta',
      'Legume',
      'Plant Protein',
      'Nut/Seed',
      'Baking',
      'Sweetener',
      'Beverage',
      'Condiment/Sauce',
      'Oil/Fat',
      'Baked Goods & Doughs',
    ]);

    if (vegetarianFriendlyCategories.has(category)) {
      tags.add('Vegetarian');
      if (category !== 'Dairy' && category !== 'Baked Goods & Doughs') {
        tags.add('Vegan');
      }
    }
    if (category === 'Dairy') {
      tags.add('Vegetarian');
    }
    if (category === 'Legume' || category === 'Plant Protein' || category === 'Nut/Seed') {
      tags.add('High Protein');
    }
    if (category === 'Grain' || category === 'Pasta') {
      tags.add('Whole Grains');
    }
    if (category === 'Meat' || category === 'Seafood') {
      tags.add('High Protein');
      tags.add('Low Carb');
      tags.add('Low Sodium');
    }
    if (category !== 'Dairy') {
      tags.add('No Dairy');
      tags.add('Dairy Free');
    }
    if (category === 'Vegetable' || category === 'Fruit' || category === 'Herb' || category === 'Spice') {
      tags.add('Low Sodium');
    }

    if (!ingredientTags.some((tag) => /contains gluten/i.test(String(tag || '')))) {
      tags.add('Gluten Free');
    }

    return Array.from(tags);
  };

  const deriveSpotlightNutrition = (ingredient) => {
    const category = ingredient ? ingredient.category : '';
    switch (category) {
      case 'Meat':
      case 'Seafood':
        return { calories: 320, protein: 32, carbs: 6, fat: 16, fiber: 1, sugar: 2, sodium: 360 };
      case 'Legume':
      case 'Plant Protein':
      case 'Nut/Seed':
        return { calories: 280, protein: 18, carbs: 24, fat: 12, fiber: 8, sugar: 4, sodium: 220 };
      case 'Grain':
      case 'Pasta':
      case 'Baked Goods & Doughs':
        return { calories: 300, protein: 10, carbs: 52, fat: 6, fiber: 6, sugar: 6, sodium: 260 };
      case 'Dairy':
        return { calories: 260, protein: 14, carbs: 10, fat: 18, fiber: 0, sugar: 8, sodium: 240 };
      default:
        return { calories: 220, protein: 6, carbs: 26, fat: 8, fiber: 5, sugar: 6, sodium: 180 };
    }
  };

  const defaultEquipmentForIngredient = (ingredient) => {
    const category = ingredient ? ingredient.category : '';
    if (category === 'Beverage') {
      return [{ token: 'pitcher' }, { token: 'mixing-spoon' }, { token: 'citrus-juicer' }];
    }
    if (category === 'Baking' || category === 'Baked Goods & Doughs') {
      return [{ token: 'mixing-bowls' }, { token: 'baking-sheet' }, { token: 'parchment-paper' }];
    }
    if (category === 'Meat' || category === 'Seafood') {
      return [{ token: 'skillet' }, { token: 'tongs' }, { token: 'instant-read-thermometer' }];
    }
    return [{ token: 'skillet' }, { token: 'chef-knife' }, { token: 'cutting-board' }];
  };

  const ensureUniqueRecipeId = (baseId, lookup) => {
    let candidate = baseId;
    let counter = 2;
    while (lookup.has(candidate)) {
      candidate = `${baseId}-${counter++}`;
    }
    return candidate;
  };

  const ensureUniqueRecipeName = (baseName, lookup) => {
    let candidate = baseName;
    let counter = 2;
    while (lookup.has(candidate.toLowerCase())) {
      candidate = `${baseName} ${counter++}`;
    }
    return candidate;
  };

  const createIngredientSpotlightRecipe = (ingredient) => {
    if (!ingredient || !ingredient.slug) return null;
    const baseId = `ingredient-spotlight-${ingredient.slug}`;
    const displayName = getIngredientDisplayName(ingredient);
    const baseName = `${displayName} Spotlight Skillet`;
    const heroLower = displayName.toLowerCase();
    const tags = new Set(['Quick', 'Weeknight', 'Ingredient Spotlight']);
    deriveDietTagsForIngredient(ingredient).forEach((tag) => tags.add(tag));

    const ingredientsList = [
      { token: ingredient.slug, item: displayName },
      { token: 'oil-olive', item: 'olive oil (or preferred cooking fat)' },
      { token: 'recipe-ingredient-fresh-herbs-or-spices-of-choice', item: 'fresh herbs or spices of choice' },
      { token: 'recipe-ingredient-kosher-salt-and-black-pepper', item: 'kosher salt and black pepper' },
    ];

    const instructions = [
      `Prep the ${heroLower} by rinsing and trimming as needed for quick cooking.`,
      `Heat a skillet over medium heat with a drizzle of olive oil and add the ${heroLower}.`,
      `Season generously with salt, pepper, and your favorite herbs or spices, tossing until aromatic.`,
      `Serve the warm ${heroLower} as a simple main feature or fold into salads, grains, and bowls.`,
    ];

    const equipment = defaultEquipmentForIngredient(ingredient);
    const nutritionPerServing = deriveSpotlightNutrition(ingredient);
    const allergens = deriveAllergensFromIngredients([ingredient]);

    return {
      id: baseId,
      name: baseName,
      category: 'Ingredient Spotlight',
      description: `A quick, versatile preparation that highlights ${heroLower} with everyday pantry flavors.`,
      baseServings: 2,
      ingredients: ingredientsList,
      instructions,
      equipment,
      tags: Array.from(tags),
      nutritionPerServing,
      allergens,
    };
  };

  const ensureIngredientCoverage = (
    recipesList,
    ingredientList,
    ingredientUsage,
    recipeLookupById,
    recipeLookupByName,
  ) => {
    const generated = [];
    (Array.isArray(ingredientList) ? ingredientList : []).forEach((ingredient) => {
      if (ingredientUsage.get(ingredient.slug)) {
        return;
      }
      const recipe = createIngredientSpotlightRecipe(ingredient);
      if (!recipe) return;
      recipe.id = ensureUniqueRecipeId(recipe.id, recipeLookupById);
      recipe.name = ensureUniqueRecipeName(recipe.name, recipeLookupByName);
      recipeLookupById.set(recipe.id, recipe);
      recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
      generated.push(recipe);
    });
    return generated;
  };

  const REQUIRED_DIET_TAGS = [
    'Vegetarian',
    'Vegan',
    'Gluten Free',
    'Dairy Free',
    'No Dairy',
    'Low Carb',
    'Low Sodium',
    'Whole Grains',
    'High Protein',
  ];

  const MIN_DIET_RECIPES = 5;

  const DIET_TEMPLATE_INGREDIENTS = new Map([
    ['Vegetarian', ['veg-spinach', 'veg-tomato-roma', 'dairy-cheese-feta', 'grain-quinoa']],
    ['Vegan', ['veg-kale', 'legume-chickpea', 'grain-quinoa', 'veg-bell-pepper-red']],
    ['Gluten Free', ['veg-zucchini', 'veg-broccoli', 'meat-chicken-breast', 'grain-rice-brown']],
    ['Dairy Free', ['seafood-salmon', 'veg-asparagus', 'fruit-lemon']],
    ['No Dairy', ['veg-sweet-potato', 'legume-black-beans', 'herb-cilantro']],
    ['Low Carb', ['meat-chicken-thigh', 'veg-cauliflower', 'veg-broccoli']],
    ['Low Sodium', ['veg-green-beans', 'veg-carrot', 'veg-bok-choy']],
    ['Whole Grains', ['grain-quinoa', 'grain-rice-brown', 'veg-mushroom-button']],
    ['High Protein', ['meat-chicken-breast', 'legume-lentil-brown', 'veg-spinach']],
  ]);

  const countDietTagUsage = (recipesList) => {
    const counts = new Map();
    (Array.isArray(recipesList) ? recipesList : []).forEach((recipe) => {
      const tags = Array.isArray(recipe && recipe.tags) ? recipe.tags : [];
      tags.forEach((tag) => {
        if (!REQUIRED_DIET_TAGS.includes(tag)) return;
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    REQUIRED_DIET_TAGS.forEach((tag) => {
      if (!counts.has(tag)) counts.set(tag, 0);
    });
    return counts;
  };

  const createDietTemplateRecipe = (
    dietTag,
    sequenceNumber,
    ingredientOptions,
    recipeLookupById,
    recipeLookupByName,
  ) => {
    if (!ingredientOptions.length) return null;
    const primaryIndex = sequenceNumber % ingredientOptions.length;
    const primaryIngredient = ingredientOptions[primaryIndex];
    const supporting = ingredientOptions.filter((_, index) => index !== primaryIndex).slice(0, 2);
    const baseId = `diet-${slugify(dietTag)}-${sequenceNumber}`;
    const baseName = `${dietTag} Pantry Power Bowl ${sequenceNumber}`;

    const description = `A flexible ${dietTag.toLowerCase()} bowl featuring ${getIngredientDisplayName(
      primaryIngredient,
    ).toLowerCase()} with vibrant seasonal produce.`;

    const ingredientsList = [
      { token: primaryIngredient.slug, item: getIngredientDisplayName(primaryIngredient) },
      ...supporting.map((ingredient) => ({ token: ingredient.slug, item: getIngredientDisplayName(ingredient) })),
      { token: 'oil-olive', item: 'olive oil' },
      { token: 'fruit-lemon', item: 'lemon juice' },
      { token: 'recipe-ingredient-fresh-herbs-of-choice', item: 'fresh herbs of choice' },
    ];

    const instructions = [
      'Chop all produce into bite-sized pieces for even cooking.',
      `Toss the ingredients with olive oil, salt, pepper, and lemon juice, keeping the ${dietTag.toLowerCase()} focus in mind.`,
      'Roast or sauté until the vegetables are tender and lightly caramelized.',
      'Finish with fresh herbs and serve warm over greens or grains as desired.',
    ];

    const baseTags = new Set(['Dinner', 'Meal Prep', 'Quick', dietTag]);
    supporting
      .concat(primaryIngredient)
      .forEach((ingredient) => deriveDietTagsForIngredient(ingredient).forEach((tag) => baseTags.add(tag)));

    const allergens = deriveAllergensFromIngredients([primaryIngredient].concat(supporting));

    const nutritionPerServing = (() => {
      switch (dietTag) {
        case 'High Protein':
          return { calories: 420, protein: 32, carbs: 24, fat: 18, fiber: 7, sugar: 6, sodium: 540 };
        case 'Low Carb':
          return { calories: 360, protein: 28, carbs: 16, fat: 20, fiber: 6, sugar: 5, sodium: 420 };
        case 'Whole Grains':
          return { calories: 440, protein: 16, carbs: 58, fat: 12, fiber: 9, sugar: 7, sodium: 480 };
        default:
          return { calories: 400, protein: 18, carbs: 42, fat: 16, fiber: 8, sugar: 8, sodium: 460 };
      }
    })();

    const recipe = {
      id: ensureUniqueRecipeId(baseId, recipeLookupById),
      name: ensureUniqueRecipeName(baseName, recipeLookupByName),
      category: 'Diet Collection',
      description,
      baseServings: 4,
      ingredients: ingredientsList,
      instructions,
      equipment: [{ token: 'baking-sheet' }, { token: 'mixing-bowls' }, { token: 'chef-knife' }],
      tags: Array.from(baseTags),
      nutritionPerServing,
      allergens,
    };

    recipeLookupById.set(recipe.id, recipe);
    recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
    return recipe;
  };

  const ensureDietTemplateRecipes = (recipesList, recipeLookupById, recipeLookupByName, ingredientBySlug) => {
    const counts = countDietTagUsage(recipesList);
    const generated = [];
    REQUIRED_DIET_TAGS.forEach((dietTag) => {
      const current = counts.get(dietTag) || 0;
      const required = Math.max(0, MIN_DIET_RECIPES - current);
      if (!required) return;
      const ingredientSlugs = DIET_TEMPLATE_INGREDIENTS.get(dietTag) || [];
      const ingredientOptions = ingredientSlugs
        .map((slug) => ingredientBySlug.get(slug))
        .filter(Boolean);
      if (!ingredientOptions.length) return;
      for (let index = 0; index < required; index += 1) {
        const recipe = createDietTemplateRecipe(
          dietTag,
          current + index + 1,
          ingredientOptions,
          recipeLookupById,
          recipeLookupByName,
        );
        if (recipe) {
          generated.push(recipe);
        }
      }
    });
    return generated;
  };

  const MIN_PROTEIN_RECIPES = 3;

  const MIN_MENU_RECIPES = 3;
  const MIN_REGIONAL_RECIPES = 4;

  const MENU_TEMPLATE_DEFINITIONS = [
    {
      key: 'garden-brunch',
      name: 'Garden Brunch Menu',
      focus: 'Brunch',
      mealTag: 'Brunch',
      heroIngredient: 'baking-egg',
      description:
        'A breezy weekend spread celebrating market vegetables, bright herbs, and a sparkling refresher.',
      courses: [
        {
          label: 'Main',
          ingredientSlugs: ['baking-egg', 'veg-spinach', 'veg-bell-pepper-red', 'herb-basil'],
        },
        {
          label: 'Side Salad',
          ingredientSlugs: ['grain-quinoa', 'veg-asparagus', 'fruit-lemon', 'oil-olive-extra-virgin'],
        },
        {
          label: 'Sweet Finish',
          ingredientSlugs: ['fruit-strawberry', 'dairy-yogurt-greek', 'sweetener-honey'],
        },
        {
          label: 'Refreshment',
          ingredientSlugs: ['bev-sparkling-water', 'fruit-lemon', 'herb-mint'],
        },
      ],
      tags: ['Entertaining', 'Vegetarian Friendly'],
      baseServings: 6,
      nutritionPerServing: {
        calories: 640,
        protein: 32,
        carbs: 68,
        fat: 24,
        fiber: 11,
        sugar: 18,
        sodium: 720,
      },
    },
    {
      key: 'cozy-harvest-supper',
      name: 'Cozy Harvest Supper Menu',
      focus: 'Dinner',
      mealTag: 'Dinner',
      heroIngredient: 'meat-beef-steak-ribeye',
      description:
        'An autumnal supper anchored by seared beef, roasted roots, and maple-brushed greens.',
      courses: [
        {
          label: 'Main',
          ingredientSlugs: ['meat-beef-steak-ribeye', 'herb-rosemary', 'oil-olive-extra-virgin'],
        },
        {
          label: 'Roasted Vegetables',
          ingredientSlugs: ['veg-sweet-potato', 'veg-brussels-sprouts', 'sweetener-maple-syrup'],
        },
        {
          label: 'Comforting Grain',
          ingredientSlugs: ['grain-rice-brown', 'dairy-butter-unsalted', 'herb-thyme'],
        },
        {
          label: 'Table Garnish',
          ingredientSlugs: ['herb-parsley', 'fruit-orange'],
        },
      ],
      tags: ['Entertaining', 'Comfort Food'],
      baseServings: 6,
      nutritionPerServing: {
        calories: 780,
        protein: 38,
        carbs: 64,
        fat: 36,
        fiber: 9,
        sugar: 17,
        sodium: 810,
      },
    },
    {
      key: 'global-street-feast',
      name: 'Global Street Feast Menu',
      focus: 'Dinner',
      mealTag: 'Dinner',
      heroIngredient: 'meat-chicken-thigh',
      description:
        'A shareable menu inspired by bustling street markets with grilled chicken, smoky legumes, and bold sauces.',
      courses: [
        {
          label: 'Charred Skewers',
          ingredientSlugs: ['meat-chicken-thigh', 'herb-cilantro', 'fruit-lime', 'oil-olive-extra-virgin'],
        },
        {
          label: 'Warm Sides',
          ingredientSlugs: ['legume-chickpea', 'grain-rice-basmati', 'veg-bell-pepper-red'],
        },
        {
          label: 'Sauce Bar',
          ingredientSlugs: ['condiment-peanut-satay', 'fruit-lime', 'herb-parsley'],
        },
        {
          label: 'Crunchy Finish',
          ingredientSlugs: ['seed-sesame', 'veg-cucumber'],
        },
      ],
      tags: ['Entertaining', 'High Protein', 'Global'],
      baseServings: 6,
      nutritionPerServing: {
        calories: 710,
        protein: 40,
        carbs: 62,
        fat: 28,
        fiber: 12,
        sugar: 16,
        sodium: 760,
      },
    },
    {
      key: 'summer-picnic-spread',
      name: 'Summer Picnic Spread',
      focus: 'Lunch',
      mealTag: 'Lunch',
      heroIngredient: 'meat-chicken-breast',
      description:
        'A chill picnic basket lineup with citrusy grilled chicken, crisp produce, and cooling sips.',
      courses: [
        {
          label: 'Grill Basket',
          ingredientSlugs: ['meat-chicken-breast', 'veg-corn', 'fruit-lime'],
        },
        {
          label: 'Chilled Salad',
          ingredientSlugs: ['veg-cucumber', 'fruit-watermelon', 'herb-mint'],
        },
        {
          label: 'Snack Board',
          ingredientSlugs: ['nut-almond', 'veg-carrot', 'dairy-cheese-feta'],
        },
        {
          label: 'Coolers',
          ingredientSlugs: ['bev-sparkling-water', 'sweetener-honey', 'fruit-lemon'],
        },
      ],
      tags: ['Entertaining', 'Outdoor', 'Meal Prep'],
      baseServings: 6,
      nutritionPerServing: {
        calories: 600,
        protein: 34,
        carbs: 58,
        fat: 22,
        fiber: 9,
        sugar: 19,
        sodium: 650,
      },
    },
  ];

  const REGIONAL_TEMPLATE_DEFINITIONS = [
    {
      key: 'mediterranean-market',
      name: 'Mediterranean Market Platter',
      region: 'Mediterranean',
      heroIngredient: 'veg-eggplant',
      supportingIngredients: [
        'veg-zucchini',
        'herb-oregano',
        'dairy-cheese-feta',
        'fruit-lemon',
        'oil-olive-extra-virgin',
      ],
      accompaniments: ['grain-farro', 'herb-basil'],
      tags: ['Regional', 'Mediterranean', 'Vegetarian'],
      description:
        'Charred eggplant and zucchini layered with briny feta, warm farro, and citrus olive oil.',
      nutritionPerServing: {
        calories: 520,
        protein: 18,
        carbs: 54,
        fat: 26,
        fiber: 11,
        sugar: 12,
        sodium: 740,
      },
    },
    {
      key: 'andes-campfire',
      name: 'Andean Campfire Bowl',
      region: 'Latin American',
      heroIngredient: 'legume-black-beans',
      supportingIngredients: [
        'veg-sweet-potato',
        'grain-quinoa',
        'veg-bell-pepper-red',
        'fruit-lime',
        'herb-cilantro',
      ],
      accompaniments: ['fruit-avocado', 'veg-corn'],
      tags: ['Regional', 'Latin American', 'Vegan'],
      description: 'Smoky beans and roasted tubers with quinoa, lime, and crisp vegetables.',
      nutritionPerServing: {
        calories: 480,
        protein: 20,
        carbs: 62,
        fat: 14,
        fiber: 13,
        sugar: 11,
        sodium: 600,
      },
    },
    {
      key: 'spice-route-lentils',
      name: 'Spice Route Lentil Supper',
      region: 'South Asian',
      heroIngredient: 'legume-lentil-red',
      supportingIngredients: [
        'veg-cauliflower',
        'veg-carrot',
        'spice-garam-masala',
        'herb-curry-leaves',
        'oil-coconut',
      ],
      accompaniments: ['grain-rice-basmati', 'herb-mint'],
      tags: ['Regional', 'South Asian', 'Vegetarian'],
      description: 'Silky red lentils simmered with garam masala, coconut oil, and fragrant curry leaves.',
      nutritionPerServing: {
        calories: 460,
        protein: 22,
        carbs: 58,
        fat: 12,
        fiber: 14,
        sugar: 10,
        sodium: 580,
      },
    },
    {
      key: 'pacific-harvest',
      name: 'Pacific Harvest Salmon Set',
      region: 'Pacific Rim',
      heroIngredient: 'seafood-salmon',
      supportingIngredients: [
        'veg-bok-choy',
        'veg-carrot',
        'veg-scallion',
        'spice-ginger-ground',
        'oil-sesame',
      ],
      accompaniments: ['grain-rice-brown', 'seed-sesame', 'fruit-lime'],
      tags: ['Regional', 'Pacific Rim', 'Seafood'],
      description: 'Seared salmon with sesame vegetables, gingered rice, and citrus finish.',
      nutritionPerServing: {
        calories: 540,
        protein: 34,
        carbs: 44,
        fat: 20,
        fiber: 6,
        sugar: 8,
        sodium: 640,
      },
    },
  ];

  const getProteinRecipeCounts = (matches) => {
    const counts = new Map();
    matches.forEach((matchedSlugs) => {
      if (!(matchedSlugs instanceof Set)) return;
      matchedSlugs.forEach((slug) => {
        if (typeof slug === 'string' && slug.startsWith('protein-')) {
          counts.set(slug, (counts.get(slug) || 0) + 1);
        }
      });
    });
    return counts;
  };

  const getRepresentativeIngredientsForProtein = (baseKey, ingredientBySlug) => {
    const normalizedKey = String(baseKey || '').toLowerCase();
    const matches = [];
    ingredientBySlug.forEach((ingredient) => {
      const haystack = `${ingredient.slug} ${ingredient.name}`.toLowerCase();
      if (haystack.includes(normalizedKey)) {
        matches.push(ingredient);
      }
    });
    return matches;
  };

  const createProteinTemplateRecipe = (
    definition,
    candidateIngredients,
    sequenceNumber,
    recipeLookupById,
    recipeLookupByName,
  ) => {
    if (!candidateIngredients.length) return null;
    const selected = candidateIngredients[sequenceNumber % candidateIngredients.length];
    if (!selected) return null;
    const displayName = getIngredientDisplayName(selected);
    const heroLower = displayName.toLowerCase();
    const baseId = `protein-${definition.key}-favourite-${sequenceNumber}`;
    const baseName = `${definition.label} Weeknight Favourite ${sequenceNumber}`;

    const tags = new Set(['Dinner', 'High Protein', 'Low Carb', definition.label]);
    deriveDietTagsForIngredient(selected).forEach((tag) => tags.add(tag));

    const ingredientsList = [
      { token: selected.slug, item: displayName },
      { token: 'oil-olive', item: 'olive oil' },
      { token: 'veg-garlic', item: 'garlic cloves, minced' },
      { token: 'recipe-ingredient-fresh-herbs-such-as-rosemary-or-thyme', item: 'fresh herbs such as rosemary or thyme' },
      { token: 'fruit-lemon', item: 'lemon zest' },
      { token: 'recipe-ingredient-kosher-salt-and-cracked-black-pepper', item: 'kosher salt and cracked black pepper' },
    ];

    const instructions = [
      `Marinate the ${heroLower} with olive oil, garlic, herbs, lemon zest, salt, and pepper for 10 minutes.`,
      `Heat a skillet over medium-high heat and sear the ${heroLower} on both sides until deeply golden.`,
      `Finish cooking to your preferred doneness, letting the ${heroLower} rest briefly to retain juices.`,
      'Slice and serve with crisp vegetables or a simple salad for a satisfying plate.',
    ];

    const nutritionPerServing = { calories: 380, protein: 34, carbs: 10, fat: 22, fiber: 2, sugar: 3, sodium: 520 };
    const allergens = deriveAllergensFromIngredients([selected]);

    const recipe = {
      id: ensureUniqueRecipeId(baseId, recipeLookupById),
      name: ensureUniqueRecipeName(baseName, recipeLookupByName),
      category: 'Protein Favorites',
      description: `A dependable ${definition.label.toLowerCase()} preparation with bright herbs and citrus.`,
      baseServings: 4,
      ingredients: ingredientsList,
      instructions,
      equipment: [{ token: 'skillet' }, { token: 'tongs' }, { token: 'instant-read-thermometer' }],
      tags: Array.from(tags),
      nutritionPerServing,
      allergens,
    };

    recipeLookupById.set(recipe.id, recipe);
    recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
    return recipe;
  };

  const ensureProteinTemplateRecipes = (
    recipesList,
    proteinDefinitions,
    recipeIngredientMatches,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  ) => {
    const counts = getProteinRecipeCounts(recipeIngredientMatches);
    const generated = [];
    proteinDefinitions.forEach((definition) => {
      const slug = definition.slug;
      const current = counts.get(slug) || 0;
      const required = Math.max(0, MIN_PROTEIN_RECIPES - current);
      if (!required) return;
      const candidates = getRepresentativeIngredientsForProtein(definition.key, ingredientBySlug);
      if (!candidates.length) return;
      for (let index = 0; index < required; index += 1) {
        const recipe = createProteinTemplateRecipe(
          definition,
          candidates,
          current + index + 1,
          recipeLookupById,
          recipeLookupByName,
        );
        if (recipe) {
          generated.push(recipe);
        }
      }
    });
    return generated;
  };

  const countRecipesMatchingKeyword = (recipesList, keyword) => {
    const normalizedKeyword = String(keyword || '').toLowerCase();
    if (!normalizedKeyword) return 0;
    return (Array.isArray(recipesList) ? recipesList : []).reduce((count, recipe) => {
      if (!recipe || typeof recipe !== 'object') {
        return count;
      }
      const category = String(recipe.category || '').toLowerCase();
      if (category.includes(normalizedKeyword)) {
        return count + 1;
      }
      const tags = Array.isArray(recipe.tags) ? recipe.tags : [];
      if (
        tags.some((tag) => String(tag || '').toLowerCase().includes(normalizedKeyword))
      ) {
        return count + 1;
      }
      return count;
    }, 0);
  };

  const resolveIngredientList = (slugs, ingredientBySlug) =>
    (Array.isArray(slugs) ? slugs : [])
      .map((slug) => ingredientBySlug.get(slug))
      .filter(Boolean);

  const createMenuTemplateRecipe = (
    definition,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  ) => {
    if (!definition) return null;
    const courses = Array.isArray(definition.courses) ? definition.courses : [];
    const resolvedCourses = courses.map((course) => ({
      label: course.label || 'Course',
      ingredients: resolveIngredientList(course.ingredientSlugs, ingredientBySlug),
    }));

    const allIngredients = resolvedCourses.flatMap((course) => course.ingredients);
    if (!allIngredients.length) {
      return null;
    }

    const heroIngredientSlug =
      definition.heroIngredient || (courses[0] && courses[0].ingredientSlugs
        ? courses[0].ingredientSlugs[0]
        : null);
    const heroIngredient = heroIngredientSlug
      ? ingredientBySlug.get(heroIngredientSlug)
      : allIngredients[0];
    const heroName = heroIngredient
      ? getIngredientDisplayName(heroIngredient)
      : definition.name;
    const heroLower = String(heroName || '').toLowerCase();

    const ingredientsList = resolvedCourses.flatMap((course) =>
      course.ingredients.map((ingredient) => ({
        token: ingredient.slug,
        item: `${course.label}: ${getIngredientDisplayName(ingredient)}`,
      })),
    );

    const instructions = [
      `Organize mise en place for the ${heroLower} centerpiece and supporting courses.`,
    ];
    resolvedCourses.forEach((course) => {
      const names = course.ingredients.map((ingredient) => getIngredientDisplayName(ingredient));
      const labelLower = String(course.label || '').toLowerCase();
      if (names.length) {
        instructions.push(`Prepare the ${labelLower} featuring ${names.join(', ')}.`);
      } else {
        instructions.push(`Prepare the ${labelLower}.`);
      }
    });
    instructions.push('Plate everything family-style and garnish just before serving.');

    const tags = new Set(['Menu']);
    if (definition.focus) {
      tags.add(definition.focus);
    }
    if (definition.mealTag) {
      tags.add(definition.mealTag);
    }
    if (Array.isArray(definition.tags)) {
      definition.tags.forEach((tag) => {
        if (tag) tags.add(tag);
      });
    }
    allIngredients.forEach((ingredient) => {
      deriveDietTagsForIngredient(ingredient).forEach((tag) => tags.add(tag));
    });

    const allergens = deriveAllergensFromIngredients(allIngredients);
    const nutrition = definition.nutritionPerServing || {
      calories: 650,
      protein: 30,
      carbs: 66,
      fat: 24,
      fiber: 10,
      sugar: 16,
      sodium: 700,
    };

    const baseId = `menu-${slugify(definition.key || definition.name || heroName)}`;
    const baseName = definition.name || `${heroName} Menu`;

    const recipe = {
      id: ensureUniqueRecipeId(baseId, recipeLookupById),
      name: ensureUniqueRecipeName(baseName, recipeLookupByName),
      category: 'Menu Collection',
      description:
        definition.description ||
        `A composed menu highlighting ${heroLower} with complementary sides and sips.`,
      baseServings: definition.baseServings || 6,
      ingredients: ingredientsList,
      instructions,
      equipment: [{ token: 'serving-platter' }, { token: 'mixing-bowls' }, { token: 'chef-knife' }],
      tags: Array.from(tags),
      nutritionPerServing: nutrition,
      allergens,
    };

    recipeLookupById.set(recipe.id, recipe);
    recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
    return recipe;
  };

  const createRegionalTemplateRecipe = (
    definition,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  ) => {
    if (!definition) return null;
    const heroIngredient = ingredientBySlug.get(definition.heroIngredient);
    if (!heroIngredient) {
      return null;
    }
    const supporting = resolveIngredientList(definition.supportingIngredients, ingredientBySlug);
    const accompaniments = resolveIngredientList(definition.accompaniments, ingredientBySlug);
    const allIngredients = [heroIngredient]
      .concat(supporting)
      .concat(accompaniments)
      .filter(Boolean);

    const heroName = getIngredientDisplayName(heroIngredient);
    const heroLower = heroName.toLowerCase();
    const supportingNames = supporting.map((ingredient) => getIngredientDisplayName(ingredient));
    const accompanimentNames = accompaniments.map((ingredient) => getIngredientDisplayName(ingredient));

    const ingredientsList = allIngredients.map((ingredient) => ({
      token: ingredient.slug,
      item: getIngredientDisplayName(ingredient),
    }));

    const marinadeHighlights = supportingNames.slice(0, 2);
    const finishingHighlights = supportingNames.slice(2);

    const instructions = [
      marinadeHighlights.length
        ? `Marinate the ${heroLower} with ${marinadeHighlights.join(', ')} for a ${definition.region} profile.`
        : `Season the ${heroLower} generously for a ${definition.region} profile.`,
      finishingHighlights.length
        ? `Cook until the ${heroLower} is tender, then fold in ${finishingHighlights.join(', ')} for texture.`
        : `Cook until the ${heroLower} is tender and aromatic.`,
      accompanimentNames.length
        ? `Serve over ${accompanimentNames.join(', ')} and finish with fresh herbs.`
        : 'Plate immediately and garnish with fresh herbs.',
      'Share family-style to highlight the regional inspiration.',
    ];

    const tags = new Set(['Regional']);
    if (definition.region) {
      tags.add(definition.region);
    }
    if (Array.isArray(definition.tags)) {
      definition.tags.forEach((tag) => {
        if (tag) tags.add(tag);
      });
    }
    allIngredients.forEach((ingredient) => {
      deriveDietTagsForIngredient(ingredient).forEach((tag) => tags.add(tag));
    });

    const allergens = deriveAllergensFromIngredients(allIngredients);
    const nutrition = definition.nutritionPerServing || {
      calories: 500,
      protein: 24,
      carbs: 56,
      fat: 18,
      fiber: 10,
      sugar: 9,
      sodium: 620,
    };

    const baseId = `regional-${slugify(definition.key || definition.name || definition.region)}`;
    const baseName = definition.name || `${definition.region} Feature`;

    const recipe = {
      id: ensureUniqueRecipeId(baseId, recipeLookupById),
      name: ensureUniqueRecipeName(baseName, recipeLookupByName),
      category: 'Regional Collection',
      description:
        definition.description ||
        `A ${definition.region.toLowerCase()} inspired plate built around ${heroLower}.`,
      baseServings: definition.baseServings || 4,
      ingredients: ingredientsList,
      instructions,
      equipment: [{ token: 'skillet' }, { token: 'dutch-oven' }, { token: 'serving-platter' }],
      tags: Array.from(tags),
      nutritionPerServing: nutrition,
      allergens,
    };

    recipeLookupById.set(recipe.id, recipe);
    recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
    return recipe;
  };

  const ensureMenuRegionalTemplateRecipes = (
    recipesList,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  ) => {
    const generated = [];

    const menuCount = countRecipesMatchingKeyword(recipesList, 'menu');
    const requiredMenu = Math.max(0, MIN_MENU_RECIPES - menuCount);
    if (requiredMenu > 0) {
      const availableDefinitions = MENU_TEMPLATE_DEFINITIONS.filter((definition) => {
        const baseId = `menu-${slugify(definition.key || definition.name)}`;
        return !recipeLookupById.has(baseId);
      });
      for (let index = 0; index < requiredMenu && index < availableDefinitions.length; index += 1) {
        const recipe = createMenuTemplateRecipe(
          availableDefinitions[index],
          recipeLookupById,
          recipeLookupByName,
          ingredientBySlug,
        );
        if (recipe) {
          generated.push(recipe);
        }
      }
    }

    const regionalCount = countRecipesMatchingKeyword(recipesList, 'regional');
    const requiredRegional = Math.max(0, MIN_REGIONAL_RECIPES - regionalCount);
    if (requiredRegional > 0) {
      const availableRegional = REGIONAL_TEMPLATE_DEFINITIONS.filter((definition) => {
        const baseId = `regional-${slugify(definition.key || definition.name || definition.region)}`;
        return !recipeLookupById.has(baseId);
      });
      for (let index = 0; index < requiredRegional && index < availableRegional.length; index += 1) {
        const recipe = createRegionalTemplateRecipe(
          availableRegional[index],
          recipeLookupById,
          recipeLookupByName,
          ingredientBySlug,
        );
        if (recipe) {
          generated.push(recipe);
        }
      }
    }

    return generated;
  };

  const recipeLookupById = new Map();
  const recipeLookupByName = new Map();
  recipes.forEach((recipe) => {
    if (!recipe || typeof recipe !== 'object') return;
    if (typeof recipe.id === 'string' && recipe.id) {
      recipeLookupById.set(recipe.id, recipe);
    }
    if (typeof recipe.name === 'string' && recipe.name) {
      recipeLookupByName.set(recipe.name.toLowerCase(), recipe);
    }
  });
  if (
    typeof createIngredientMatcherIndex !== 'function'
    || typeof mapRecipesToIngredientMatches !== 'function'
  ) {
    console.error('Blissful Reverie ingredient matching utilities are unavailable.');
    return;
  }

  const THEME_STORAGE_KEY = 'blissful-theme';
  const HOLIDAY_THEME_STORAGE_KEY = 'blissful-holiday-themes';
  let lastPersistedHolidayThemes = null;
  const DEFAULT_THEME_PALETTES = { light: null, dark: null };

  const DEFAULT_MODE = 'light';
  const AVAILABLE_MODES = ['light', 'dark'];
  let lastPersistedTheme = null;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const clamp01 = (value) => clamp(value, 0, 1);

  const normalizeHexColor = (value) => {
    if (typeof value !== 'string') {
      return null;
    }
    let hex = value.trim();
    if (!hex) {
      return null;
    }
    if (!hex.startsWith('#')) {
      hex = `#${hex}`;
    }
    const match = hex.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (!match) {
      return null;
    }
    if (hex.length === 4) {
      hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
    }
    return hex.toUpperCase();
  };

  const componentToHex = (component) => Math.round(clamp(component, 0, 255)).toString(16).padStart(2, '0');

  const rgbToHex = ({ r, g, b }) => `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`.toUpperCase();

  const hexToRgb = (value) => {
    const normalized = normalizeHexColor(value);
    if (!normalized) {
      return null;
    }
    const r = parseInt(normalized.slice(1, 3), 16);
    const g = parseInt(normalized.slice(3, 5), 16);
    const b = parseInt(normalized.slice(5, 7), 16);
    return { r, g, b, hex: normalized };
  };

  const resolveThemeColor = (value, fallbackToken) => {
    const normalized = normalizeHexColor(value);
    if (normalized) {
      return normalized;
    }
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (root) {
        const style = getComputedStyle(root);
        if (typeof value === 'string') {
          const tokenMatch = value.trim().match(/^var\((--[\w-]+)\)$/);
          if (tokenMatch) {
            const tokenValue = style.getPropertyValue(tokenMatch[1]).trim();
            const tokenHex = normalizeHexColor(tokenValue);
            if (tokenHex) {
              return tokenHex;
            }
          }
        }
        if (fallbackToken) {
          const fallbackValue = style.getPropertyValue(fallbackToken).trim();
          const fallbackHex = normalizeHexColor(fallbackValue);
          if (fallbackHex) {
            return fallbackHex;
          }
        }
      }
    }
    return null;
  };

  const readPaletteFromTokens = (mode) => {
    if (typeof document === 'undefined') {
      return null;
    }
    const root = document.documentElement;
    if (!root) {
      return null;
    }
    const initialTheme = root.getAttribute('data-theme');
    const targetTheme = mode === 'dark' ? 'dark' : 'light';
    if (initialTheme !== targetTheme) {
      if (targetTheme) {
        root.setAttribute('data-theme', targetTheme);
      } else {
        root.removeAttribute('data-theme');
      }
    }
    const style = getComputedStyle(root);
    const palette = {
      brand: normalizeHexColor(style.getPropertyValue('--brand')) || undefined,
      accent1: normalizeHexColor(style.getPropertyValue('--accent-1')) || undefined,
      accent2: normalizeHexColor(style.getPropertyValue('--accent-2')) || undefined,
      neutral: normalizeHexColor(style.getPropertyValue('--neutral')) || undefined,
    };
    if (initialTheme !== targetTheme) {
      if (initialTheme) {
        root.setAttribute('data-theme', initialTheme);
      } else {
        root.removeAttribute('data-theme');
      }
    }
    return palette;
  };

  const ensureDefaultPalettes = () => {
    if (!DEFAULT_THEME_PALETTES.light) {
      DEFAULT_THEME_PALETTES.light = readPaletteFromTokens('light');
    }
    if (!DEFAULT_THEME_PALETTES.dark) {
      DEFAULT_THEME_PALETTES.dark = readPaletteFromTokens('dark');
    }
  };

  const rgbToHsl = ({ r, g, b }) => {
    const rNorm = r / 255;
    const gNorm = g / 255;
    const bNorm = b / 255;
    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const delta = max - min;
      s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
      switch (max) {
        case rNorm:
          h = (gNorm - bNorm) / delta + (gNorm < bNorm ? 6 : 0);
          break;
        case gNorm:
          h = (bNorm - rNorm) / delta + 2;
          break;
        default:
          h = (rNorm - gNorm) / delta + 4;
          break;
      }
      h /= 6;
    }
    return { h, s, l };
  };

  const hueToRgb = (p, q, t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const hslToRgb = ({ h, s, l }) => {
    const saturation = clamp01(s);
    const lightness = clamp01(l);
    if (saturation === 0) {
      const value = Math.round(lightness * 255);
      return { r: value, g: value, b: value };
    }
    const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
    const p = 2 * lightness - q;
    const r = Math.round(hueToRgb(p, q, h + 1 / 3) * 255);
    const g = Math.round(hueToRgb(p, q, h) * 255);
    const b = Math.round(hueToRgb(p, q, h - 1 / 3) * 255);
    return { r, g, b };
  };

  const adjustLightness = (rgb, amount) => {
    const hsl = rgbToHsl(rgb);
    return hslToRgb({ h: hsl.h, s: hsl.s, l: clamp01(hsl.l + amount) });
  };

  const adjustSaturation = (rgb, amount) => {
    const hsl = rgbToHsl(rgb);
    return hslToRgb({ h: hsl.h, s: clamp01(hsl.s + amount), l: hsl.l });
  };

  const mixColors = (a, b, amount) => {
    const t = clamp01(amount);
    return {
      r: Math.round(a.r + (b.r - a.r) * t),
      g: Math.round(a.g + (b.g - a.g) * t),
      b: Math.round(a.b + (b.b - a.b) * t),
    };
  };

  const toRgba = (rgb, alpha) => `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.round(clamp01(alpha) * 1000) / 1000})`;

  const relativeLuminance = ({ r, g, b }) => {
    const transform = (channel) => {
      const value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    };
    const rLin = transform(r);
    const gLin = transform(g);
    const bLin = transform(b);
    return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
  };

  const contrastRatio = (foreground, background) => {
    const lumA = relativeLuminance(foreground);
    const lumB = relativeLuminance(background);
    const light = Math.max(lumA, lumB);
    const dark = Math.min(lumA, lumB);
    return (light + 0.05) / (dark + 0.05);
  };

  const getReadableTextColor = (background, candidates) => {
    const palette = Array.isArray(candidates) && candidates.length
      ? candidates
      : [
          resolveThemeColor('var(--text)', '--text'),
          resolveThemeColor('var(--text-inverse)', '--text-inverse'),
          resolveThemeColor('var(--neutral)', '--neutral'),
          resolveThemeColor('var(--surface-0)', '--surface-0'),
        ].filter(Boolean);
    if (!palette.length) {
      return null;
    }
    let best = palette[0];
    let bestContrast = -Infinity;
    palette.forEach((candidate) => {
      const candidateRgb = hexToRgb(candidate);
      if (!candidateRgb) {
        return;
      }
      const contrast = contrastRatio(candidateRgb, background);
      if (contrast > bestContrast) {
        bestContrast = contrast;
        best = candidateRgb.hex;
      }
    });
    return best;
  };

  const alphaColor = (hex, alpha) => {
    const rgb = hexToRgb(hex);
    if (!rgb) {
      const fallback = resolveThemeColor('var(--neutral)', '--neutral');
      const fallbackRgb = fallback ? hexToRgb(fallback) : null;
      if (!fallbackRgb) {
        return null;
      }
      return toRgba(fallbackRgb, alpha);
    }
    return toRgba(rgb, alpha);
  };

  const sanitizeThemePalette = (palette, mode) => {
    ensureDefaultPalettes();
    const defaults = DEFAULT_THEME_PALETTES[mode] || DEFAULT_THEME_PALETTES.light || {};
    const brand =
      resolveThemeColor(palette?.brand)
      || resolveThemeColor(palette?.primary)
      || resolveThemeColor(palette?.main)
      || defaults.brand
      || resolveThemeColor('var(--brand)', '--brand');
    const accent1 =
      resolveThemeColor(palette?.accent1)
      || resolveThemeColor(palette?.accent)
      || defaults.accent1
      || resolveThemeColor('var(--accent-1)', '--accent-1');
    const accent2 =
      resolveThemeColor(palette?.accent2)
      || resolveThemeColor(palette?.accentSecondary)
      || defaults.accent2
      || resolveThemeColor('var(--accent-2)', '--accent-2');
    const neutral =
      resolveThemeColor(palette?.neutral)
      || resolveThemeColor(palette?.background)
      || defaults.neutral
      || resolveThemeColor('var(--neutral)', '--neutral');
    return { brand, accent1, accent2, neutral };
  };

  const sanitizeThemePalettes = (palettes) => {
    const result = {};
    AVAILABLE_MODES.forEach((mode) => {
      result[mode] = sanitizeThemePalette(palettes?.[mode], mode);
    });
    return result;
  };

  const resolvePaletteRoleKey = (role) => {
    switch (role) {
      case 'background':
      case 'neutral':
        return 'neutral';
      case 'main':
      case 'primary':
      case 'brand':
        return 'brand';
      case 'accent':
      case 'accent1':
        return 'accent1';
      case 'accent2':
      case 'accentSecondary':
        return 'accent2';
      default:
        return role && ['brand', 'accent1', 'accent2', 'neutral'].includes(role) ? role : null;
    }
  };

  const MEASUREMENT_STORAGE_KEY = 'blissful-measurement';
  const MEASUREMENT_SYSTEMS = ['imperial', 'metric'];
  const DEFAULT_MEASUREMENT_SYSTEM = 'imperial';

  const APP_STATE_STORAGE_KEY = 'blissful-app-state';
  const MEAL_PLAN_STORAGE_KEY = 'blissful-meal-plan';
  const MEAL_PLAN_VIEW_MODES = ['day', 'week', 'month'];
  const DEFAULT_MEAL_PLAN_MODE = 'month';
  const AVAILABLE_VIEWS = ['meals', 'kitchen', 'pantry', 'family', 'meal-plan'];
  const MEAL_PLAN_ENTRY_TYPES = [
    { value: 'meal', label: 'Meal' },
    { value: 'prep', label: 'Prep' },
    { value: 'drink', label: 'Drink' },
    { value: 'snack', label: 'Snack' },
  ];
  const FAMILY_ICON_OPTIONS = [
    '🧑',
    '👩',
    '👨',
    '🧑‍🍳',
    '🧑‍🌾',
    '🧑‍🎓',
    '🧑‍🔬',
    '🧑‍💻',
    '🧑‍🦽',
    '👵',
    '👴',
    '🧒',
    '👧',
    '👦',
    '👶',
    '🐾',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '🔴',
    '🟠',
    '🟡',
    '🟢',
    '🔵',
    '🟣',
    '🟤',
    '⚫',
    '⚪',
    '🐶',
    '🐱',
    '🐭',
    '🐹',
    '🐰',
    '🦊',
    '🐻',
    '🐼',
    '🐨',
    '🐯',
    '🦁',
    '🐮',
    '🐷',
    '🐸',
    '🐵',
    '🐤',
    '🐧',
    '🐦',
    '🦄',
    '🐢',
    '🦕',
    '🦖',
  ];

  const FAMILY_DIET_OPTIONS = [
    'Vegetarian',
    'Vegan',
    'Gluten Free',
    'Dairy Free',
    'Low Carb',
    'Low Sodium',
    'Whole Grains',
    'High Protein',
    'Pescatarian',
    'Keto',
  ];

  const createFamilyMemberId = () =>
    `member_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

  const createFamilyMember = (overrides = {}) => ({
    id:
      typeof overrides.id === 'string' && overrides.id
        ? overrides.id
        : createFamilyMemberId(),
    name: typeof overrides.name === 'string' && overrides.name ? overrides.name : 'Guest',
    icon:
      typeof overrides.icon === 'string' && overrides.icon
        ? overrides.icon
        : FAMILY_ICON_OPTIONS[0],
    targetCalories:
      Number.isFinite(overrides.targetCalories) && overrides.targetCalories >= 0
        ? Math.round(overrides.targetCalories)
        : null,
    allergies: Array.isArray(overrides.allergies) ? overrides.allergies : [],
    diets: Array.isArray(overrides.diets) ? overrides.diets : [],
    birthday: typeof overrides.birthday === 'string' ? overrides.birthday : '',
    preferences:
      typeof overrides.preferences === 'string' ? overrides.preferences.trim() : '',
  });

  const createDefaultFamilyMembers = () => [
    createFamilyMember({ name: 'Alex', icon: '🧑', targetCalories: 2100 }),
    createFamilyMember({ name: 'Riley', icon: '🧑‍🍳', targetCalories: 1800 }),
  ];
  const MACRO_KEYS = ['calories', 'protein', 'carbs', 'fat'];
  const MACRO_PRECISION = {
    calories: 0,
    protein: 1,
    carbs: 1,
    fat: 1,
  };
  const MACRO_LABELS = {
    calories: 'Calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
  };
  const MEAL_PLAN_WEEK_START = 0;
  const MEAL_PLAN_DAY_NAMES = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const resolveFallbackMode = () =>
    AVAILABLE_MODES.includes(DEFAULT_MODE) ? DEFAULT_MODE : AVAILABLE_MODES[0];

  const loadThemePreferences = () => {
    const fallbackMode = resolveFallbackMode();
    ensureDefaultPalettes();
    const fallbackPalettes = sanitizeThemePalettes(DEFAULT_THEME_PALETTES);
    const fallback = { mode: fallbackMode, palettes: fallbackPalettes };
    try {
      const storedRaw = localStorage.getItem(THEME_STORAGE_KEY);
      if (!storedRaw) {
        lastPersistedTheme = null;
        return fallback;
      }
      const stored = JSON.parse(storedRaw);
      if (!stored || typeof stored !== 'object') {
        lastPersistedTheme = null;
        return fallback;
      }
      const mode = AVAILABLE_MODES.includes(stored.mode) ? stored.mode : fallbackMode;
      const palettes = sanitizeThemePalettes(stored.palettes);
      lastPersistedTheme = JSON.stringify({ mode, palettes });
      return { mode, palettes };
    } catch (error) {
      console.warn('Unable to read saved theme preferences.', error);
      lastPersistedTheme = null;
      return fallback;
    }
  };

  const themePreferences = loadThemePreferences();

  const loadMeasurementPreference = () => {
    try {
      const stored = localStorage.getItem(MEASUREMENT_STORAGE_KEY);
      if (typeof stored === 'string' && MEASUREMENT_SYSTEMS.includes(stored)) {
        return stored;
      }
    } catch (error) {
      console.warn('Unable to read measurement preference.', error);
    }
    return DEFAULT_MEASUREMENT_SYSTEM;
  };

  const padNumber = (value) => String(value).padStart(2, '0');

  const toISODateString = (date) => {
    if (!(date instanceof Date)) {
      return '';
    }
    return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())}`;
  };

  const isValidISODateString = (value) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);

  const parseISODateString = (value) => {
    if (!isValidISODateString(value)) {
      return null;
    }
    const [yearStr, monthStr, dayStr] = value.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);
    if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
      return null;
    }
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year
      || date.getMonth() !== month - 1
      || date.getDate() !== day
    ) {
      return null;
    }
    return date;
  };

  const getStartOfDay = (date) => {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    return result;
  };

  const addDays = (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  };

  const addMonths = (date, months) => {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
  };

  const getNthWeekdayOfMonth = (year, monthIndex, weekday, occurrence) => {
    if (
      !Number.isFinite(year)
      || !Number.isFinite(monthIndex)
      || !Number.isFinite(weekday)
      || !Number.isFinite(occurrence)
    ) {
      return null;
    }
    const firstDay = new Date(year, monthIndex, 1);
    const offset = (weekday - firstDay.getDay() + 7) % 7;
    const day = 1 + offset + (occurrence - 1) * 7;
    return new Date(year, monthIndex, day);
  };

  const getLastWeekdayOfMonth = (year, monthIndex, weekday) => {
    if (!Number.isFinite(year) || !Number.isFinite(monthIndex) || !Number.isFinite(weekday)) {
      return null;
    }
    const lastDay = new Date(year, monthIndex + 1, 0);
    const diff = (lastDay.getDay() - weekday + 7) % 7;
    const day = lastDay.getDate() - diff;
    return new Date(year, monthIndex, day);
  };

  const HOLIDAY_DEFINITIONS = [
    { id: 'new-years-day', label: "New Year's Day", getDate: (year) => new Date(year, 0, 1) },
    {
      id: 'martin-luther-king-jr-day',
      label: 'Martin Luther King Jr. Day',
      getDate: (year) => getNthWeekdayOfMonth(year, 0, 1, 3),
    },
    { id: 'valentines-day', label: "Valentine's Day", getDate: (year) => new Date(year, 1, 14) },
    {
      id: 'presidents-day',
      label: "Presidents' Day",
      getDate: (year) => getNthWeekdayOfMonth(year, 1, 1, 3),
    },
    { id: 'st-patricks-day', label: "St. Patrick's Day", getDate: (year) => new Date(year, 2, 17) },
    {
      id: 'mothers-day',
      label: "Mother's Day",
      getDate: (year) => getNthWeekdayOfMonth(year, 4, 0, 2),
    },
    {
      id: 'memorial-day',
      label: 'Memorial Day',
      getDate: (year) => getLastWeekdayOfMonth(year, 4, 1),
    },
    { id: 'juneteenth', label: 'Juneteenth', getDate: (year) => new Date(year, 5, 19) },
    {
      id: 'independence-day',
      label: 'Independence Day',
      getDate: (year) => new Date(year, 6, 4),
    },
    {
      id: 'labor-day',
      label: 'Labor Day',
      getDate: (year) => getNthWeekdayOfMonth(year, 8, 1, 1),
    },
    { id: 'halloween', label: 'Halloween', getDate: (year) => new Date(year, 9, 31) },
    {
      id: 'thanksgiving-day',
      label: 'Thanksgiving',
      getDate: (year) => getNthWeekdayOfMonth(year, 10, 4, 4),
    },
    { id: 'christmas-eve', label: 'Christmas Eve', getDate: (year) => new Date(year, 11, 24) },
    { id: 'christmas-day', label: 'Christmas Day', getDate: (year) => new Date(year, 11, 25) },
    { id: 'new-years-eve', label: "New Year's Eve", getDate: (year) => new Date(year, 11, 31) },
  ];

  const holidayDefinitionLookup = new Map(
    HOLIDAY_DEFINITIONS.map((definition) => [definition.id, definition]),
  );
  const HOLIDAY_DEFAULT_SELECTIONS = HOLIDAY_DEFINITIONS.map((definition) => definition.id);

  const loadHolidayThemePreferences = () => {
    const fallback = { enabled: false, holidays: HOLIDAY_DEFAULT_SELECTIONS.slice() };
    try {
      const storedRaw = localStorage.getItem(HOLIDAY_THEME_STORAGE_KEY);
      if (!storedRaw) {
        lastPersistedHolidayThemes = null;
        return fallback;
      }
      const stored = JSON.parse(storedRaw);
      if (!stored || typeof stored !== 'object') {
        return fallback;
      }
      const enabled = stored.enabled === true;
      const holidays = Array.isArray(stored.holidays)
        ? stored.holidays.filter((id) => holidayDefinitionLookup.has(id))
        : fallback.holidays.slice();
      lastPersistedHolidayThemes = storedRaw;
      return { enabled, holidays };
    } catch (error) {
      console.warn('Unable to read holiday theme preferences.', error);
      return fallback;
    }
  };

  const holidayThemePreferences = loadHolidayThemePreferences();

  const clonePalette = (palette) => (palette ? { ...palette } : null);
  const createPresetFromDefaults = () => {
    ensureDefaultPalettes();
    return {
      light: clonePalette(DEFAULT_THEME_PALETTES.light),
      dark: clonePalette(DEFAULT_THEME_PALETTES.dark),
    };
  };

  const SHARED_THEME_PRESETS = {
    calm: createPresetFromDefaults(),
    sunset: createPresetFromDefaults(),
    forest: createPresetFromDefaults(),
  };

  const HOLIDAY_THEME_OVERRIDES = {
    'new-years-day': 'calm',
    'martin-luther-king-jr-day': 'calm',
    'valentines-day': 'sunset',
    'presidents-day': 'calm',
    'st-patricks-day': 'forest',
    'mothers-day': 'sunset',
    'memorial-day': 'calm',
    'juneteenth': 'sunset',
    'independence-day': 'calm',
    'labor-day': 'forest',
    halloween: 'sunset',
    'thanksgiving-day': 'forest',
    'christmas-eve': 'calm',
    'christmas-day': 'calm',
    'new-years-eve': 'calm',
  };

  const holidayCache = new Map();

  const getHolidaysForDate = (date) => {
    if (!(date instanceof Date)) {
      return [];
    }
    const year = date.getFullYear();
    if (!holidayCache.has(year)) {
      const yearMap = new Map();
      HOLIDAY_DEFINITIONS.forEach((definition) => {
        if (!definition || typeof definition.getDate !== 'function') {
          return;
        }
        const resolved = definition.getDate(year);
        if (!(resolved instanceof Date) || Number.isNaN(resolved.getTime())) {
          return;
        }
        const iso = toISODateString(resolved);
        if (!iso) {
          return;
        }
        const entries = yearMap.get(iso) || [];
        entries.push(definition);
        yearMap.set(iso, entries);
      });
      holidayCache.set(year, yearMap);
    }
    const iso = toISODateString(date);
    const entries = holidayCache.get(year).get(iso);
    return Array.isArray(entries) ? entries.slice() : [];
  };

  const getHolidayLabelsForDate = (date) =>
    getHolidaysForDate(date).map((holiday) => holiday.label);

  const getStartOfWeek = (date) => {
    const start = getStartOfDay(date);
    const diff = (start.getDay() - MEAL_PLAN_WEEK_START + 7) % 7;
    return addDays(start, -diff);
  };

  const getEndOfWeek = (date) => addDays(getStartOfWeek(date), 6);

  const getTodayIsoDate = () => toISODateString(new Date());

  const MEAL_PLAN_TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

  const normalizeMealPlanTime = (value) => {
    if (typeof value !== 'string') {
      return null;
    }
    const trimmed = value.trim();
    if (!MEAL_PLAN_TIME_PATTERN.test(trimmed)) {
      return null;
    }
    return trimmed;
  };

  const formatMealPlanTime = (value) => {
    const normalized = normalizeMealPlanTime(value);
    if (!normalized) {
      return '';
    }
    const [hourStr, minuteStr] = normalized.split(':');
    const hours = Number(hourStr);
    const minutes = Number(minuteStr);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
      return '';
    }
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 || 12;
    return `${displayHour}:${minuteStr} ${period}`;
  };

  const sortMealPlanEntries = (entries) => {
    if (!Array.isArray(entries)) {
      return [];
    }
    return entries.slice().sort((a, b) => {
      const timeA = normalizeMealPlanTime(a?.time);
      const timeB = normalizeMealPlanTime(b?.time);
      if (timeA && timeB && timeA !== timeB) {
        return timeA.localeCompare(timeB);
      }
      if (timeA && !timeB) {
        return -1;
      }
      if (!timeA && timeB) {
        return 1;
      }
      const titleA = typeof a?.title === 'string' ? a.title : '';
      const titleB = typeof b?.title === 'string' ? b.title : '';
      return titleA.localeCompare(titleB);
    });
  };

  const mealPlanEntryTypeLookup = new Map(
    MEAL_PLAN_ENTRY_TYPES.map(({ value, label }) => [value, label]),
  );

  const createMealPlanEntryId = () =>
    `entry_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

  const loadMealPlan = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(MEAL_PLAN_STORAGE_KEY));
      if (!stored || typeof stored !== 'object') {
        return {};
      }
      const normalized = {};
      Object.entries(stored).forEach(([dateKey, entries]) => {
        if (!isValidISODateString(dateKey)) {
          return;
        }
        const parsedDate = parseISODateString(dateKey);
        if (!parsedDate) {
          return;
        }
        const list = Array.isArray(entries) ? entries : [];
        const cleaned = [];
        list.forEach((entry) => {
          if (!entry || typeof entry !== 'object') return;
          const title = typeof entry.title === 'string' ? entry.title.trim() : '';
          if (!title) return;
          const type = mealPlanEntryTypeLookup.has(entry.type) ? entry.type : 'meal';
          const id = typeof entry.id === 'string' && entry.id ? entry.id : createMealPlanEntryId();
          const time = normalizeMealPlanTime(entry.time);
          const cleanedEntry = { id, type, title };
          if (time) {
            cleanedEntry.time = time;
          }
          let recipeId = typeof entry.recipeId === 'string' ? entry.recipeId : '';
          if (recipeId && !recipeLookupById.has(recipeId)) {
            recipeId = '';
          }
          if (!recipeId) {
            const matchedRecipe = recipeLookupByName.get(title.toLowerCase());
            if (matchedRecipe?.id) {
              recipeId = matchedRecipe.id;
            }
          }
          if (recipeId) {
            cleanedEntry.recipeId = recipeId;
            if (recipeLookupById.get(recipeId)?.makes) {
              cleanedEntry.batches = Math.min(99, Math.max(1, parseNonNegativeInteger(entry.batches, 1)));
            }
            if (Array.isArray(entry.recipeSwaps) && entry.recipeSwaps.length) {
              const known = storedRecipeSwaps(recipeLookupById.get(recipeId), entry.recipeSwaps);
              if (known.length) cleanedEntry.recipeSwaps = known.map(({ requiredSlug, substituteSlug }) => ({ requiredSlug, substituteSlug }));
              else cleanedEntry.swapReviewNeeded = true;
            } else if (entry.swapReviewNeeded) {
              cleanedEntry.swapReviewNeeded = true;
            }
          }
          cleanedEntry.attendance = sanitizeMealPlanAttendance(
            entry.attendance ?? entry.servings,
          );
          cleaned.push(cleanedEntry);
        });
        if (cleaned.length) {
          normalized[dateKey] = sortMealPlanEntries(cleaned);
        }
      });
      return normalized;
    } catch (error) {
      console.warn('Unable to read saved meal plan.', error);
      return {};
    }
  };

  const measurementPreference = loadMeasurementPreference();

  const FAVORITES_STORAGE_KEY = 'blissful-favorites';
  const PANTRY_FAVORITES_STORAGE_KEY = 'blissful-pantry-favorites';

  const recipeIdSet = new Set(recipes.map((recipe) => recipe.id));
  const ingredientSlugSet = new Set(
    ingredients.map((ingredient) => (ingredient && ingredient.slug ? ingredient.slug : null)).filter(Boolean),
  );

  const loadFavoriteRecipeIds = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY));
      if (!Array.isArray(stored)) {
        return [];
      }
      const filtered = new Set();
      stored.forEach((id) => {
        if (recipeIdSet.has(id)) {
          filtered.add(id);
        }
      });
      return Array.from(filtered);
    } catch (error) {
      console.warn('Unable to read favorite recipes.', error);
      return [];
    }
  };

  const favoriteRecipeIds = loadFavoriteRecipeIds();

  const loadFavoritePantrySlugs = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(PANTRY_FAVORITES_STORAGE_KEY));
      if (!Array.isArray(stored)) {
        return [];
      }
      const filtered = new Set();
      stored.forEach((slug) => {
        if (ingredientSlugSet.has(slug)) {
          filtered.add(slug);
        }
      });
      return Array.from(filtered);
    } catch (error) {
      console.warn('Unable to read favorite pantry items.', error);
      return [];
    }
  };

  const favoritePantrySlugs = loadFavoritePantrySlugs();

  const getDefaultMealFilters = () => ({
    search: '',
    categories: [],
    ingredients: [],
    ingredientsExcluded: [],
    tags: [],
    tagsExcluded: [],
    allergies: [],
    allergiesExcluded: [],
    equipment: [],
    equipmentExcluded: [],
    favoritesOnly: false,
    familyMembers: [],
    pantryOnly: false,
    substitutionsAllowed: false,
    familyDietMode: 'as-written',
  });

  const getDefaultPantryFilters = () => ({
    search: '',
    categories: [],
    tags: [],
    allergens: [],
  });

  const getDefaultKitchenFilters = () => ({
    search: '',
    categories: [],
    scope: 'everyday',
    specialty: '',
  });

  const toUniqueStringArray = (value) => {
    if (!Array.isArray(value)) {
      return [];
    }
    const unique = new Set();
    value.forEach((entry) => {
      if (typeof entry !== 'string') return;
      const trimmed = entry.trim();
      if (trimmed) {
        unique.add(trimmed);
      }
    });
    return Array.from(unique);
  };

  const normalizeTriStatePair = (includeList, excludeList) => {
    const includeSet = new Set(includeList);
    const excludeSet = new Set();
    excludeList.forEach((value) => {
      if (includeSet.has(value)) {
        includeSet.delete(value);
      } else {
        excludeSet.add(value);
      }
    });
    return { include: Array.from(includeSet), exclude: Array.from(excludeSet) };
  };

  const TRI_STATE_FILTER_KEYS = {
    ingredients: { include: 'ingredients', exclude: 'ingredientsExcluded' },
    tags: { include: 'tags', exclude: 'tagsExcluded' },
    allergies: { include: 'allergies', exclude: 'allergiesExcluded' },
    equipment: { include: 'equipment', exclude: 'equipmentExcluded' },
  };

  const getTriStateConfig = (field) => TRI_STATE_FILTER_KEYS[field] || null;

  const getTriStateState = (filters, field, value) => {
    const config = getTriStateConfig(field);
    if (!config) {
      return filters[field] && Array.isArray(filters[field]) && filters[field].includes(value)
        ? 'include'
        : 'off';
    }
    const includeSet = new Set(Array.isArray(filters[config.include]) ? filters[config.include] : []);
    if (includeSet.has(value)) {
      return 'include';
    }
    const excludeSet = new Set(Array.isArray(filters[config.exclude]) ? filters[config.exclude] : []);
    if (excludeSet.has(value)) {
      return 'exclude';
    }
    return 'off';
  };

  const setTriStateState = (filters, field, value, state) => {
    const config = getTriStateConfig(field);
    if (!config) {
      return;
    }
    if (!Array.isArray(filters[config.include])) {
      filters[config.include] = [];
    }
    if (!Array.isArray(filters[config.exclude])) {
      filters[config.exclude] = [];
    }
    const includeSet = new Set(filters[config.include]);
    const excludeSet = new Set(filters[config.exclude]);
    includeSet.delete(value);
    excludeSet.delete(value);
    if (state === 'include') {
      includeSet.add(value);
    } else if (state === 'exclude') {
      excludeSet.add(value);
    }
    filters[config.include] = Array.from(includeSet);
    filters[config.exclude] = Array.from(excludeSet);
  };

  const cycleTriStateState = (current) => {
    if (current === 'include') {
      return 'exclude';
    }
    if (current === 'exclude') {
      return 'off';
    }
    return 'include';
  };

  const describeTriStateState = (state) => {
    if (state === 'include') {
      return 'included';
    }
    if (state === 'exclude') {
      return 'excluded';
    }
    return 'not selected';
  };

  const updateTriStateButtonState = (button, state) => {
    if (!(button instanceof HTMLElement)) {
      return;
    }
    const normalizedState = state === 'include' || state === 'exclude' ? state : 'off';
    button.dataset.filterState = normalizedState;
    const ariaChecked = normalizedState === 'include' ? 'true' : normalizedState === 'exclude' ? 'mixed' : 'false';
    button.setAttribute('aria-checked', ariaChecked);
    const labelText = button.dataset.filterLabel || '';
    const title = labelText ? `${labelText}: ${describeTriStateState(normalizedState)}` : describeTriStateState(normalizedState);
    button.setAttribute('title', title);
    button.setAttribute('aria-label', title);
    const icon = button.querySelector('.filter-toggle__icon');
    if (icon) {
      if (normalizedState === 'include') {
        icon.textContent = '✓';
      } else if (normalizedState === 'exclude') {
        icon.textContent = '✕';
      } else {
        icon.textContent = '';
      }
    }
  };

  const createTriStateButton = (option, labelText, field, filters, onChange) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'checkbox-option filter-toggle';
    button.dataset.filterMode = 'tri';
    button.dataset.filterField = field;
    button.dataset.filterValue = option;
    button.dataset.filterLabel = labelText;
    button.setAttribute('role', 'checkbox');
    button.setAttribute('aria-checked', 'false');
    const icon = document.createElement('span');
    icon.className = 'filter-toggle__icon';
    button.appendChild(icon);
    const labelSpan = document.createElement('span');
    labelSpan.className = 'filter-toggle__label';
    labelSpan.textContent = labelText;
    button.appendChild(labelSpan);
    button.addEventListener('click', () => {
      if (button.disabled) {
        return;
      }
      const current = button.dataset.filterState || 'off';
      const next = cycleTriStateState(current);
      setTriStateState(filters, field, option, next);
      updateTriStateButtonState(button, next);
      if (typeof onChange === 'function') {
        onChange(next);
      }
    });
    return button;
  };

  const getTriStateSets = (filters, field) => {
    const config = getTriStateConfig(field);
    if (!config) {
      return { include: new Set(), exclude: new Set() };
    }
    const include = new Set(Array.isArray(filters[config.include]) ? filters[config.include] : []);
    const exclude = new Set(Array.isArray(filters[config.exclude]) ? filters[config.exclude] : []);
    return { include, exclude };
  };

  const sanitizeMealFilters = (value, members = []) => {
    const defaults = getDefaultMealFilters();
    if (!value || typeof value !== 'object') {
      return defaults;
    }
    const ingredientSelections = normalizeTriStatePair(
      toUniqueStringArray(value.ingredients),
      toUniqueStringArray(value.ingredientsExcluded),
    );
    const tagSelections = normalizeTriStatePair(
      toUniqueStringArray(value.tags),
      toUniqueStringArray(value.tagsExcluded),
    );
    const allergySelections = normalizeTriStatePair(
      toUniqueStringArray(value.allergies),
      toUniqueStringArray(value.allergiesExcluded),
    );
    const equipmentSelections = normalizeTriStatePair(
      toUniqueStringArray(value.equipment),
      toUniqueStringArray(value.equipmentExcluded),
    );
    const normalizedEquipment = typeof equipmentModel.normalizeFilterValues === 'function'
      ? {
          include: equipmentModel.normalizeFilterValues(equipmentSelections.include, equipmentIndex),
          exclude: equipmentModel.normalizeFilterValues(equipmentSelections.exclude, equipmentIndex),
        }
      : equipmentSelections;
    return {
      search: typeof value.search === 'string' ? value.search : defaults.search,
      categories: toUniqueStringArray(value.categories),
      ingredients: ingredientSelections.include,
      ingredientsExcluded: ingredientSelections.exclude,
      tags: tagSelections.include,
      tagsExcluded: tagSelections.exclude,
      allergies: allergySelections.include,
      allergiesExcluded: allergySelections.exclude,
      equipment: normalizedEquipment.include,
      equipmentExcluded: normalizedEquipment.exclude,
      favoritesOnly: Boolean(value.favoritesOnly),
      familyMembers: sanitizeMealFilterFamilyMembers(value.familyMembers, members),
      pantryOnly: Boolean(value.pantryOnly),
      substitutionsAllowed: Boolean(value.substitutionsAllowed),
      familyDietMode: normalizeFamilyDietMode(value.familyDietMode),
    };
  };

  const sanitizePantryFilters = (value) => {
    const defaults = getDefaultPantryFilters();
    if (!value || typeof value !== 'object') {
      return defaults;
    }
    return {
      search: typeof value.search === 'string' ? value.search : defaults.search,
      categories: toUniqueStringArray(value.categories),
      tags: toUniqueStringArray(value.tags),
      allergens: toUniqueStringArray(value.allergens),
    };
  };

  const sanitizeKitchenFilters = (value) => {
    const defaults = getDefaultKitchenFilters();
    if (!value || typeof value !== 'object') {
      return defaults;
    }
    return {
      search: typeof value.search === 'string' ? value.search : defaults.search,
      categories: toUniqueStringArray(value.categories),
      scope: value.scope === 'all' ? 'all' : defaults.scope,
      specialty: kitchenSpecialties.includes(value.specialty) ? value.specialty : '',
    };
  };

  const sanitizeKitchenInventory = (value) => {
    if (typeof equipmentModel.normalizeInventory === 'function') {
      return equipmentModel.normalizeInventory(value, equipmentIndex);
    }
    const owned = new Set();
    const addEntry = (entry) => {
      if (typeof entry !== 'string') return;
      const normalized = entry.trim();
      if (normalized) {
        owned.add(normalized);
      }
    };
    if (value instanceof Set) {
      value.forEach(addEntry);
    } else if (Array.isArray(value)) {
      value.forEach(addEntry);
    } else if (value && typeof value === 'object') {
      Object.entries(value).forEach(([key, flag]) => {
        if (flag) {
          addEntry(key);
        }
      });
    }
    return owned;
  };

  const sanitizeServingOverrides = (value) => {
    if (!value || typeof value !== 'object') {
      return {};
    }
    const overrides = {};
    Object.entries(value).forEach(([key, raw]) => {
      if (typeof key !== 'string' || !key) {
        return;
      }
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        overrides[key] = Math.max(1, Math.round(parsed));
      }
    });
    return overrides;
  };

  const sanitizeNotes = (value) => {
    if (!value || typeof value !== 'object') {
      return {};
    }
    const notes = {};
    Object.entries(value).forEach(([key, raw]) => {
      if (typeof key !== 'string' || !key || typeof raw !== 'string') {
        return;
      }
      notes[key] = raw;
    });
    return notes;
  };

  const sanitizeOpenNotes = (value) => {
    if (!value || typeof value !== 'object') {
      return {};
    }
    const open = {};
    Object.entries(value).forEach(([key, raw]) => {
      if (typeof key !== 'string' || !key) {
        return;
      }
      if (Boolean(raw)) {
        open[key] = true;
      }
    });
    return open;
  };

  const sanitizePantryInventory = (value) => {
    if (!value || typeof value !== 'object') {
      return {};
    }
    const inventory = {};
    Object.entries(value).forEach(([slug, entry]) => {
      if (typeof slug !== 'string' || !slug || !entry || typeof entry !== 'object') {
        return;
      }
      const quantityRaw = entry.quantity;
      const unitRaw = entry.unit;
      const quantity =
        quantityRaw === null || quantityRaw === undefined
          ? ''
          : typeof quantityRaw === 'string'
            ? quantityRaw.trim()
            : String(quantityRaw);
      const unit = typeof unitRaw === 'string' ? unitRaw.trim() : '';
      const hasQuantity = quantity !== '';
      const isDefaultUnit = unit.toLowerCase() === 'each';
      if (!hasQuantity && (!unit || isDefaultUnit)) {
        return;
      }
      inventory[slug] = {
        quantity: hasQuantity ? quantity : '',
        unit: unit || 'each',
      };
    });
    return inventory;
  };

  const normalizeStringArray = (value) => {
    const normalized = [];
    const pushValue = (input) => {
      if (typeof input !== 'string') return;
      const trimmed = input.trim();
      if (!trimmed) return;
      if (!normalized.includes(trimmed)) {
        normalized.push(trimmed);
      }
    };
    if (Array.isArray(value)) {
      value.forEach((entry) => pushValue(entry));
    } else if (typeof value === 'string') {
      value
        .split(/[\n,;]/)
        .map((item) => item.trim())
        .forEach((item) => pushValue(item));
    }
    return normalized;
  };

  const sanitizeFamilyMember = (value, fallbackName = 'Family member') => {
    const member = createFamilyMember({ id: value?.id });
    const preferredName =
      typeof value?.name === 'string' && value.name.trim() ? value.name.trim() : fallbackName;
    member.name = preferredName;
    const icon = typeof value?.icon === 'string' ? value.icon : '';
    member.icon = FAMILY_ICON_OPTIONS.includes(icon) ? icon : FAMILY_ICON_OPTIONS[0];
    const calories = Number(value?.targetCalories);
    member.targetCalories =
      Number.isFinite(calories) && calories >= 0 ? Math.round(calories) : null;
    const normalizeWithCanonical = (list, options = []) => {
      const normalizedList = normalizeStringArray(list);
      const result = [];
      const seen = new Set();
      normalizedList.forEach((entry) => {
        const key = typeof entry === 'string' ? entry.trim().toLowerCase() : '';
        if (!key || seen.has(key)) {
          return;
        }
        seen.add(key);
        if (Array.isArray(options) && options.length) {
          const match = options.find((option) => option.toLowerCase() === key);
          result.push(match || entry);
        } else {
          result.push(entry);
        }
      });
      return result;
    };
    member.allergies = normalizeWithCanonical(value?.allergies);
    member.diets = normalizeWithCanonical(value?.diets, FAMILY_DIET_OPTIONS);
    member.birthday = isValidISODateString(value?.birthday) ? value.birthday : '';
    member.preferences = typeof value?.preferences === 'string' ? value.preferences.trim() : '';
    return member;
  };

  const sanitizeFamilyMembers = (value) => {
    const list = Array.isArray(value) ? value : [];
    const sanitized = [];
    const usedIds = new Set();
    list.forEach((entry, index) => {
      const fallbackName = `Member ${index + 1}`;
      const member = sanitizeFamilyMember(entry, fallbackName);
      if (usedIds.has(member.id)) {
        member.id = createFamilyMemberId();
      }
      usedIds.add(member.id);
      sanitized.push(member);
    });
    if (!sanitized.length) {
      return createDefaultFamilyMembers();
    }
    return sanitized;
  };

  const sanitizeMealFilterFamilyMembers = (value, members) => {
    const availableIds = new Set(
      (Array.isArray(members) ? members : [])
        .map((member) => (member && member.id ? member.id : null))
        .filter(Boolean),
    );
    if (!Array.isArray(value) || !availableIds.size) {
      return [];
    }
    const unique = [];
    value.forEach((entry) => {
      if (typeof entry !== 'string') return;
      const trimmed = entry.trim();
      if (!trimmed || !availableIds.has(trimmed) || unique.includes(trimmed)) {
        return;
      }
      unique.push(trimmed);
    });
    return unique;
  };

  const sanitizeMealPlanMemberFilter = (value, members) => {
    const sourceMembers = Array.isArray(members)
      ? members
      : typeof state !== 'undefined' && Array.isArray(state.familyMembers)
        ? state.familyMembers
        : [];
    const availableIds = new Set(
      sourceMembers
        .map((member) => (typeof member?.id === 'string' ? member.id : ''))
        .filter(Boolean),
    );
    if (!availableIds.size) {
      return [];
    }
    const list = Array.isArray(value) ? value : [];
    const sanitized = [];
    list.forEach((entry) => {
      if (typeof entry !== 'string') return;
      const trimmed = entry.trim();
      if (!trimmed || sanitized.includes(trimmed) || !availableIds.has(trimmed)) {
        return;
      }
      sanitized.push(trimmed);
    });
    return sanitized;
  };

  const sanitizeMealPlanMacroSelection = (value, members) => {
    const sourceMembers = Array.isArray(members)
      ? members
      : typeof state !== 'undefined' && Array.isArray(state.familyMembers)
        ? state.familyMembers
        : [];
    const availableIds = new Set(['overall', 'guests']);
    sourceMembers.forEach((member) => {
      if (member && typeof member.id === 'string' && member.id) {
        availableIds.add(member.id);
      }
    });
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (availableIds.has(trimmed)) {
        return trimmed;
      }
    }
    const fallback = sourceMembers.find((member) => member && member.id);
    return fallback && fallback.id ? fallback.id : 'overall';
  };

  const sanitizeMealPlanAttendance = (value) => {
    const attendance = { members: [], guests: 0 };
    if (!value) {
      return attendance;
    }
    const uniqueMembers = new Set();
    const collectMember = (id) => {
      if (typeof id !== 'string' || !id.trim()) return;
      uniqueMembers.add(id.trim());
    };
    if (Array.isArray(value)) {
      value.forEach((item) => collectMember(item));
    }
    if (Array.isArray(value?.members)) {
      value.members.forEach((item) => collectMember(item));
    }
    attendance.members = Array.from(uniqueMembers);
    let guests = 0;
    if (value && typeof value === 'object') {
      guests += parseNonNegativeInteger(value.guests, 0);
      if ('adults' in value || 'kids' in value) {
        guests += parseNonNegativeInteger(value.adults, 0);
        guests += parseNonNegativeInteger(value.kids, 0);
      }
    } else if (typeof value === 'number') {
      guests += Math.max(0, Math.round(value));
    }
    attendance.guests = guests;
    return attendance;
  };

  const ensureFamilySanitized = () => {
    const sanitized = sanitizeFamilyMembers(state.familyMembers);
    const previousMembersSerialized = JSON.stringify(state.familyMembers);
    const sanitizedMembersSerialized = JSON.stringify(sanitized);
    const nextFilter = sanitizeMealPlanMemberFilter(state.mealPlanMemberFilter, sanitized);
    const previousFilterSerialized = JSON.stringify(state.mealPlanMemberFilter || []);
    const sanitizedFilterSerialized = JSON.stringify(nextFilter);
    const previousMealFilterFamily = JSON.stringify(state.mealFilters?.familyMembers || []);
    const nextMealFilterFamily = sanitizeMealFilterFamilyMembers(
      state.mealFilters?.familyMembers,
      sanitized,
    );
    const sanitizedMealFilterFamilySerialized = JSON.stringify(nextMealFilterFamily);
    const nextMacroSelection = sanitizeMealPlanMacroSelection(
      state.mealPlanMacroSelection,
      sanitized,
    );
    const selectionChanged = nextMacroSelection !== state.mealPlanMacroSelection;
    state.familyMembers = sanitized;
    state.mealPlanMemberFilter = nextFilter;
    state.mealPlanMacroSelection = nextMacroSelection;
    if (state.mealFilters) {
      state.mealFilters.familyMembers = nextMealFilterFamily;
    }
    if (
      sanitizedMembersSerialized !== previousMembersSerialized
      || sanitizedFilterSerialized !== previousFilterSerialized
      || sanitizedMealFilterFamilySerialized !== previousMealFilterFamily
      || selectionChanged
    ) {
      persistAppState();
    }
    return state.familyMembers;
  };

  const parseNonNegativeInteger = (value, fallback = 0) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed < 0) {
      return fallback;
    }
    return Math.round(parsed);
  };

  const formatMacroValue = (value, macroKey) => {
    const numeric = Number(value);
    const safe = Number.isFinite(numeric) ? numeric : 0;
    const decimals = MACRO_PRECISION[macroKey] ?? 0;
    return safe.toLocaleString(undefined, {
      minimumFractionDigits: decimals > 0 ? 1 : 0,
      maximumFractionDigits: decimals,
    });
  };

  const loadAppState = () => {
    const fallback = {
      activeView: 'meals',
      mealFilters: getDefaultMealFilters(),
      pantryFilters: getDefaultPantryFilters(),
      kitchenFilters: getDefaultKitchenFilters(),
      mealPlanViewMode: DEFAULT_MEAL_PLAN_MODE,
      mealPlanSelectedDate: getTodayIsoDate(),
      mealPlanMemberFilter: [],
      mealPlanMacroSelection: 'overall',
      servingOverrides: {},
      notes: {},
      openNotes: {},
      pantryInventory: {},
      kitchenInventory: [],
      familyMembers: createDefaultFamilyMembers(),
    };
    try {
      const stored = JSON.parse(localStorage.getItem(APP_STATE_STORAGE_KEY));
      if (!stored || typeof stored !== 'object') {
        return fallback;
      }
      const result = { ...fallback };
      if (AVAILABLE_VIEWS.includes(stored.activeView)) {
        result.activeView = stored.activeView;
      }
      if (stored.pantryFilters) {
        result.pantryFilters = sanitizePantryFilters(stored.pantryFilters);
      }
      if (stored.kitchenFilters) {
        result.kitchenFilters = sanitizeKitchenFilters(stored.kitchenFilters);
      }
      if (MEAL_PLAN_VIEW_MODES.includes(stored.mealPlanViewMode)) {
        result.mealPlanViewMode = stored.mealPlanViewMode;
      }
      if (isValidISODateString(stored.mealPlanSelectedDate)) {
        result.mealPlanSelectedDate = stored.mealPlanSelectedDate;
      }
      result.familyMembers = sanitizeFamilyMembers(stored.familyMembers);
      if (stored.mealFilters) {
        result.mealFilters = sanitizeMealFilters(stored.mealFilters, result.familyMembers);
      } else {
        result.mealFilters = sanitizeMealFilters(result.mealFilters, result.familyMembers);
      }
      result.mealPlanMemberFilter = sanitizeMealPlanMemberFilter(
        stored.mealPlanMemberFilter,
        result.familyMembers,
      );
      result.mealPlanMacroSelection = sanitizeMealPlanMacroSelection(
        stored.mealPlanMacroSelection,
        result.familyMembers,
      );
      result.servingOverrides = sanitizeServingOverrides(stored.servingOverrides);
      result.notes = sanitizeNotes(stored.notes);
      result.openNotes = sanitizeOpenNotes(stored.openNotes);
      result.pantryInventory = sanitizePantryInventory(stored.pantryInventory);
      result.kitchenInventory = sanitizeKitchenInventory(stored.kitchenInventory);
      return result;
    } catch (error) {
      console.warn('Unable to read saved application state.', error);
      return fallback;
    }
  };

  const storedAppState = loadAppState();

  const sanitizedFamilyMembers = sanitizeFamilyMembers(storedAppState.familyMembers);

  const state = {
    activeView: storedAppState.activeView,
    mealFilters: sanitizeMealFilters(storedAppState.mealFilters, sanitizedFamilyMembers),
    pantryFilters: sanitizePantryFilters(storedAppState.pantryFilters),
    kitchenFilters: sanitizeKitchenFilters(storedAppState.kitchenFilters),
    mealPlanViewMode: storedAppState.mealPlanViewMode,
    mealPlanSelectedDate: storedAppState.mealPlanSelectedDate,
    mealPlanMemberFilter: sanitizeMealPlanMemberFilter(
      storedAppState.mealPlanMemberFilter,
      sanitizedFamilyMembers,
    ),
    mealPlanMacroSelection: sanitizeMealPlanMacroSelection(
      storedAppState.mealPlanMacroSelection,
      sanitizedFamilyMembers,
    ),
    mealPlan: loadMealPlan(),
    servingOverrides: sanitizeServingOverrides(storedAppState.servingOverrides),
    notes: sanitizeNotes(storedAppState.notes),
    openNotes: sanitizeOpenNotes(storedAppState.openNotes),
    pantryInventory: sanitizePantryInventory(storedAppState.pantryInventory),
    kitchenInventory: sanitizeKitchenInventory(storedAppState.kitchenInventory),
    familyMembers: sanitizedFamilyMembers,
    themeMode: themePreferences.mode,
    themePalettes: sanitizeThemePalettes(themePreferences.palettes),
    holidayThemesEnabled: holidayThemePreferences.enabled,
    holidayThemeAllowList: new Set(holidayThemePreferences.holidays),
    measurementSystem: measurementPreference,
    favoriteRecipes: new Set(favoriteRecipeIds),
    favoritePantryItems: new Set(favoritePantrySlugs),
  };

  const equipmentOptions = equipmentCatalog.map((item) => item.token).filter(Boolean);
  const equipmentCategoryOptions = Array.from(
    new Set(equipmentCatalog.map((item) => String(item?.category || '').trim()).filter(Boolean)),
  );
  const equipmentUsageCounts = new Map(equipmentOptions.map((token) => [token, 0]));
  recipes.forEach((recipe) => {
    getRecipeEquipmentTokens(recipe).forEach((token) => {
      equipmentUsageCounts.set(token, (equipmentUsageCounts.get(token) || 0) + 1);
    });
  });
  const kitchenItems = equipmentCatalog
    .map((item) => ({ ...item, id: item.token, count: equipmentUsageCounts.get(item.token) || 0 }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const TAG_SYNONYM_DEFINITIONS = [
    { canonical: 'Autumn / Fall', tags: ['Autumn', 'Fall'] },
    { canonical: 'Bright', tags: ['Citrus'] },
    { canonical: 'Earthy', tags: ['Coffee', 'Matcha', 'Tea'] },
    { canonical: 'Nutty', tags: ['Nuts', 'Sesame'] },
    { canonical: 'Rich', tags: ['Dairy'] },
    { canonical: 'Savory', tags: ['Vegetable', 'Potato', 'Seafood'] },
    { canonical: 'Spicy', tags: ['Spicy'] },
    { canonical: 'Sweet', tags: ['Chocolate', 'Fruit'] },
    { canonical: 'Sweet & Savory', tags: ['Sweet Savory'] },
    { canonical: 'Tropical', tags: ['Tropical'] },
  ];

  const ALWAYS_AVAILABLE_TAGS = ['Spring', 'Winter'];

  const canonicalTagLookup = new Map();
  const tagToCanonical = new Map();

  const registerCanonicalTag = (canonical, tags) => {
    const normalizedCanonical = typeof canonical === 'string' ? canonical : '';
    if (!normalizedCanonical) return;
    let set = canonicalTagLookup.get(normalizedCanonical);
    if (!set) {
      set = new Set();
      canonicalTagLookup.set(normalizedCanonical, set);
    }
    (Array.isArray(tags) ? tags : []).forEach((tag) => {
      if (typeof tag !== 'string' || !tag) return;
      set.add(tag);
      tagToCanonical.set(tag, normalizedCanonical);
    });
  };

  TAG_SYNONYM_DEFINITIONS.forEach(({ canonical, tags }) => registerCanonicalTag(canonical, tags));

  const rawTagSet = new Set(
    recipes.flatMap((recipe) => (Array.isArray(recipe.tags) ? recipe.tags : [])),
  );
  ALWAYS_AVAILABLE_TAGS.forEach((tag) => rawTagSet.add(tag));
  TAG_SYNONYM_DEFINITIONS.forEach(({ canonical }) => rawTagSet.add(canonical));
  const rawTagOptions = Array.from(rawTagSet).sort((a, b) => a.localeCompare(b));

  const TAG_CATEGORY_DEFINITIONS = [
    {
      id: 'meal-time',
      label: 'Meal & Course',
      tags: ['Breakfast', 'Brunch', 'Lunch', 'Dinner', 'Snack', 'Side', 'Dessert', 'Tea Time'],
    },
    {
      id: 'seasonal',
      label: 'Seasonal',
      tags: ['Spring', 'Summer', 'Autumn / Fall', 'Winter'],
    },
    {
      id: 'cuisine',
      label: 'Cuisine & Region',
      tags: ['Asian Inspired', 'Indian', 'Italian', 'Mediterranean', 'North African', 'Tex-Mex', 'Tacos'],
    },
    {
      id: 'diet',
      label: 'Diet & Nutrition',
      tags: [
        'Vegetarian',
        'Vegan',
        'Gluten Free',
        'Dairy Free',
        'No Dairy',
        'Low Carb',
        'Low Sodium',
        'Whole Grains',
        'High Protein',
      ],
    },
    {
      id: 'occasion',
      label: 'Occasion & Lifestyle',
      tags: [
        'Comfort Food',
        'Elegant',
        'Freezer Friendly',
        'Make Ahead',
        'Meal Prep',
        'Party',
        'Picnic',
        'Quick',
        'Weeknight',
        'Kid Friendly',
        'Holiday',
      ],
    },
    {
      id: 'holiday',
      label: 'Holidays & Celebrations',
      tags: [
        'Christmas',
        'Thanksgiving',
        'Hanukkah',
        "New Year's",
        'Easter',
        "Valentine's Day",
        'Halloween',
        'Fourth of July',
        "Mother's Day",
        "Father's Day",
      ],
    },
    {
      id: 'technique',
      label: 'Technique & Prep',
      tags: ['Baked', 'Baking', 'No Bake', 'One Pan', 'One Pot', 'Stir Fry', 'Crispy', 'Frozen'],
    },
    {
      id: 'dish',
      label: 'Dish & Format',
      tags: ['Casserole', 'Pasta', 'Baked Pasta', 'Rice Bowl', 'Sandwich', 'Soup', 'Flatbread', 'Warm Salad', 'Cookies'],
    },
    {
      id: 'ingredients',
      label: 'Flavor',
      tags: ['Bright', 'Earthy', 'Nutty', 'Rich', 'Savory', 'Spicy', 'Sweet', 'Sweet & Savory', 'Tropical'],
    },
  ];

  const TAG_CATEGORY_LOOKUP = new Map();
  TAG_CATEGORY_DEFINITIONS.forEach((group) => {
    group.tags.forEach((tag) => {
      if (!TAG_CATEGORY_LOOKUP.has(tag)) {
        TAG_CATEGORY_LOOKUP.set(tag, group.id);
      }
      registerCanonicalTag(tag, [tag]);
    });
  });

  TAG_SYNONYM_DEFINITIONS.forEach(({ canonical, tags }) => {
    const groupId = TAG_CATEGORY_LOOKUP.get(canonical);
    if (!groupId) return;
    tags.forEach((tag) => {
      if (!TAG_CATEGORY_LOOKUP.has(tag)) {
        TAG_CATEGORY_LOOKUP.set(tag, groupId);
      }
    });
  });

  const ensureCanonicalTag = (value) => {
    const mapped = tagToCanonical.get(value);
    if (mapped) {
      registerCanonicalTag(mapped, [value]);
      return mapped;
    }
    registerCanonicalTag(value, [value]);
    return value;
  };

  const createTagGroups = (options) => {
    const baseGroups = TAG_CATEGORY_DEFINITIONS.map((group) => ({
      id: group.id,
      label: group.label,
      options: [],
    }));
    const defaultGroup = { id: 'other', label: 'Other Tags', options: [] };
    const groupIndex = new Map(baseGroups.map((group) => [group.id, group]));
    const canonicalEntries = new Map();

    const recordCanonicalOption = (canonical, tag, groupId) => {
      if (!canonical) return;
      const entry = canonicalEntries.get(canonical) || {
        tags: new Set(),
        groupIds: new Set(),
      };
      if (tag) entry.tags.add(tag);
      if (groupId) entry.groupIds.add(groupId);
      canonicalEntries.set(canonical, entry);
    };

    options.forEach((tag) => {
      const canonical = ensureCanonicalTag(tag);
      const groupId = TAG_CATEGORY_LOOKUP.get(tag);
      recordCanonicalOption(canonical, tag, groupId);
    });

    TAG_SYNONYM_DEFINITIONS.forEach(({ canonical, tags }) => {
      const groupId = TAG_CATEGORY_LOOKUP.get(canonical);
      tags.forEach((tag) => {
        recordCanonicalOption(canonical, tag, groupId);
      });
    });

    ALWAYS_AVAILABLE_TAGS.forEach((tag) => {
      const canonical = ensureCanonicalTag(tag);
      const groupId = TAG_CATEGORY_LOOKUP.get(canonical) || TAG_CATEGORY_LOOKUP.get(tag);
      recordCanonicalOption(canonical, tag, groupId);
    });

    canonicalEntries.forEach((entry, canonical) => {
      const actualTags = Array.from(canonicalTagLookup.get(canonical) || entry.tags || []);
      if (!actualTags.length) return;
      const preferredGroupId = Array.from(entry.groupIds).find((id) => groupIndex.has(id));
      const fallbackGroupId = actualTags
        .map((tag) => TAG_CATEGORY_LOOKUP.get(tag))
        .find((id) => id && groupIndex.has(id));
      const target = (preferredGroupId && groupIndex.get(preferredGroupId))
        || (fallbackGroupId && groupIndex.get(fallbackGroupId))
        || defaultGroup;
      if (!target) return;
      target.options.push({ value: canonical, label: canonical, tags: actualTags });
    });

    const populatedGroups = baseGroups
      .filter((group) => group.options.length > 0)
      .map((group) => ({
        ...group,
        options: group.options.sort((a, b) => a.label.localeCompare(b.label)),
      }));
    if (defaultGroup.options.length) {
      populatedGroups.push({
        ...defaultGroup,
        options: defaultGroup.options.sort((a, b) => a.label.localeCompare(b.label)),
      });
    }
    return populatedGroups;
  };

  const excludedTags = new Set();
  equipmentCatalog.forEach((item) => excludedTags.add(item.name));
  const tagOptions = rawTagOptions.filter((tag) => !excludedTags.has(tag));
  const mealTagGroups = createTagGroups(tagOptions);

  const allergyDefaults = ['celery', 'dairy', 'gluten', 'eggs', 'mustard', 'nuts', 'soy', 'fish', 'shellfish'];
  const allergyOptions = Array.from(
    new Set([
      ...allergyDefaults,
      ...recipes.flatMap((recipe) => (Array.isArray(recipe.allergens) ? recipe.allergens : [])),
    ]),
  ).sort((a, b) => a.localeCompare(b));

  const categoryOrder = (() => {
    const seen = new Set();
    const order = ['All'];
    ingredients.forEach((ingredient) => {
      if (!seen.has(ingredient.category)) {
        seen.add(ingredient.category);
        order.push(ingredient.category);
      }
    });
    return order;
  })();

  const categoryRanks = new Map();
  categoryOrder.slice(1).forEach((category, index) => {
    categoryRanks.set(category, index);
  });

  const ingredientCategoryOptions = categoryOrder.slice(1);
  const ingredientTagSet = new Set(
    ingredients.flatMap((ingredient) =>
      Array.isArray(ingredient.tags) ? ingredient.tags.map((tag) => String(tag)) : [],
    ),
  );
  const ingredientTagsSorted = Array.from(ingredientTagSet).sort((a, b) => a.localeCompare(b));
  const allergenTagPattern = /(contains|free)/i;
  const pantryAllergenOptions = ingredientTagsSorted.filter((tag) => allergenTagPattern.test(tag));
  const pantryTagOptions = ingredientTagsSorted.filter((tag) => !allergenTagPattern.test(tag));

  const LEGUME_CATEGORY_SET = new Set(['Legume', 'Plant Protein', 'Legumes & Pulses']);
  const GRAIN_CATEGORY_SET = new Set(['Grain', 'Grains & Cereals']);
  const NUT_SEED_CATEGORY_SET = new Set(['Nut/Seed', 'Nuts & Seeds']);
  const DAIRY_CATEGORY_SET = new Set(['Dairy', 'Dairy Alternative', 'Cheese', 'Dairy & Refrigerated']);
  const HERB_SPICE_CATEGORY_SET = new Set(['Herb', 'Spice', 'Herbs & Aromatics']);
  const OIL_CONDIMENT_CATEGORY_SET = new Set([
    'Oil/Fat',
    'Oils & Fats',
    'Condiment/Sauce',
    'Condiments & Spreads',
    'Fermented & Pickled',
  ]);
  const BAKING_CATEGORY_SET = new Set(['Baking', 'Baking Alternative', 'Baked Goods & Doughs', 'Sweetener']);
  const BROTH_KEYWORD_PATTERN = /\b(broth|stock|bouillon)\b/i;
  const NOODLE_KEYWORD_PATTERN = /\b(pasta|noodle|lasagna|linguine|spaghetti|fusilli|penne|orzo)\b/i;

  const hasKeyword = (value, pattern) => pattern.test(String(value || ''));
  const ingredientHasKeyword = (ingredient, pattern) =>
    hasKeyword(ingredient && ingredient.name, pattern) || hasKeyword(ingredient && ingredient.slug, pattern);
  const ingredientHasTag = (ingredient, pattern) =>
    (Array.isArray(ingredient && ingredient.tags) ? ingredient.tags : []).some((tag) => hasKeyword(tag, pattern));

  const isBrothOrStockIngredient = (ingredient) =>
    ingredient && ingredient.category === 'Beverage' &&
    (ingredientHasKeyword(ingredient, BROTH_KEYWORD_PATTERN) || ingredientHasTag(ingredient, BROTH_KEYWORD_PATTERN));

  const isPastaDough = (ingredient) =>
    ingredient && ingredient.category === 'Baked Goods & Doughs' && ingredientHasKeyword(ingredient, NOODLE_KEYWORD_PATTERN);

  const isEggIngredient = (ingredient) => String(ingredient && ingredient.slug ? ingredient.slug : '') === 'baking-egg';

  const INGREDIENT_FILTER_GROUPS = [
    { id: 'protein', label: 'Protein', categories: ['Meat', 'Seafood', 'Meat & Poultry'] },
    {
      id: 'legumes',
      label: 'Legumes',
      match: (ingredient) => ingredient && LEGUME_CATEGORY_SET.has(ingredient.category),
    },
    {
      id: 'grains',
      label: 'Grains',
      match: (ingredient) => ingredient && GRAIN_CATEGORY_SET.has(ingredient.category),
    },
    {
      id: 'nuts-seeds',
      label: 'Nuts & Seeds',
      match: (ingredient) => ingredient && NUT_SEED_CATEGORY_SET.has(ingredient.category),
    },
    {
      id: 'pasta',
      label: 'Pasta',
      match: (ingredient) =>
        ingredient &&
        (ingredient.category === 'Pasta' || ingredient.category === 'Baked Goods & Doughs') &&
        (ingredient.category === 'Pasta' || isPastaDough(ingredient)),
    },
    {
      id: 'dairy-eggs',
      label: 'Dairy & Eggs',
      match: (ingredient) =>
        ingredient && (DAIRY_CATEGORY_SET.has(ingredient.category) || isEggIngredient(ingredient)),
    },
    {
      id: 'broth-stock',
      label: 'Broth & Stock',
      match: (ingredient) => isBrothOrStockIngredient(ingredient),
    },
    {
      id: 'herbs-spices',
      label: 'Herbs & Spices',
      match: (ingredient) => ingredient && HERB_SPICE_CATEGORY_SET.has(ingredient.category),
    },
    {
      id: 'oil-condiments',
      label: 'Oil & Condiments',
      match: (ingredient) => ingredient && OIL_CONDIMENT_CATEGORY_SET.has(ingredient.category),
    },
    {
      id: 'baking-goods',
      label: 'Baking Goods',
      match: (ingredient) =>
        ingredient &&
        BAKING_CATEGORY_SET.has(ingredient.category) &&
        !isEggIngredient(ingredient) &&
        !isPastaDough(ingredient),
    },
    {
      id: 'drinks-juices',
      label: 'Drinks & Juices',
      match: (ingredient) =>
        ingredient &&
        ((ingredient.category === 'Beverage' && !isBrothOrStockIngredient(ingredient)) ||
          ingredient.category === 'Beverages & Mixers'),
    },
  ];

  const proteinFilterDefinitions = createProteinBaseDefinitions(ingredients);
  const proteinMatcherIngredients = proteinFilterDefinitions.map((definition) => definition.matcherIngredient);
  const matcherIngredients = ingredients.concat(proteinMatcherIngredients);
  const ingredientMatcherIndex = createIngredientMatcherIndex(matcherIngredients);
  let { recipeIngredientMatches, ingredientUsage } = mapRecipesToIngredientMatches(
    recipes,
    ingredientMatcherIndex,
  );
  const ingredientBySlug = new Map(
    ingredients.map((ingredient) => (ingredient && ingredient.slug ? [ingredient.slug, ingredient] : null)).filter(
      Boolean,
    ),
  );

  // Only reviewed, recipe-specific pairs enter the stock engine. Being in
  // the same broad ingredient category is not evidence of interchangeability.
  const recipeSwapIndex = new Map(recipes.map((recipe) => [recipe.id, reviewedSubstitutions.getRecipeSwaps(recipe)]));
  const substitutionGraph = new Map();
  recipeSwapIndex.forEach((rules) => rules.forEach(({ requiredSlug, substituteSlug }) => {
    if (!ingredientBySlug.has(requiredSlug) || !ingredientBySlug.has(substituteSlug)) return;
    if (!substitutionGraph.has(requiredSlug)) {
      substitutionGraph.set(requiredSlug, { label: 'Reviewed swap', members: new Set() });
    }
    substitutionGraph.get(requiredSlug).members.add(substituteSlug);
  }));

  const generatedIngredientCoverage = ensureIngredientCoverage(
    recipes,
    ingredients,
    ingredientUsage,
    recipeLookupById,
    recipeLookupByName,
  );
  if (generatedIngredientCoverage.length) {
    recipes.push(...generatedIngredientCoverage);
    ({ recipeIngredientMatches, ingredientUsage } = mapRecipesToIngredientMatches(
      recipes,
      ingredientMatcherIndex,
    ));
  }

  const generatedDietCoverage = ensureDietTemplateRecipes(
    recipes,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  );
  if (generatedDietCoverage.length) {
    recipes.push(...generatedDietCoverage);
    ({ recipeIngredientMatches, ingredientUsage } = mapRecipesToIngredientMatches(
      recipes,
      ingredientMatcherIndex,
    ));
  }

  const generatedProteinCoverage = ensureProteinTemplateRecipes(
    recipes,
    proteinFilterDefinitions,
    recipeIngredientMatches,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  );
  if (generatedProteinCoverage.length) {
    recipes.push(...generatedProteinCoverage);
    ({ recipeIngredientMatches, ingredientUsage } = mapRecipesToIngredientMatches(
      recipes,
      ingredientMatcherIndex,
    ));
  }

  const generatedMenuRegionalCoverage = ensureMenuRegionalTemplateRecipes(
    recipes,
    recipeLookupById,
    recipeLookupByName,
    ingredientBySlug,
  );
  if (generatedMenuRegionalCoverage.length) {
    recipes.push(...generatedMenuRegionalCoverage);
    ({ recipeIngredientMatches, ingredientUsage } = mapRecipesToIngredientMatches(
      recipes,
      ingredientMatcherIndex,
    ));
  }

  const familyDislikes = window.BlissfulFamilyDislikes;
  const dislikeCatalog = familyDislikes.buildDislikeCatalog(ingredients, recipes);
  const readFamilyDislikes = () => familyDislikes.readState(window.localStorage);
  const getMemberDislikes = (member, dislikes = readFamilyDislikes()) =>
    familyDislikes.tokensForMember(dislikes, member, dislikeCatalog);
  const recipeConflictsWithDislikes = (recipe, tokens) =>
    Boolean(recipe && tokens.length && familyDislikes.recipeConflictsWithTokens({
      recipe,
      recipeSlugs: recipeIngredientMatches.get(recipe.id),
      tokens,
      ingredientBySlug,
    }));
  const dislikePicker = window.BlissfulFamilyDislikesPicker.create({
    catalog: dislikeCatalog,
    getTokens: getMemberDislikes,
    saveTokens(member, tokens) {
      const dislikes = readFamilyDislikes();
      dislikes.members = { ...dislikes.members, [member.id]: tokens };
      if (!familyDislikes.writeState(window.localStorage, dislikes)) return false;
      window.dispatchEvent(new CustomEvent('blissful-family-dislikes-change', { detail: { memberId: member.id } }));
      refreshSmartShopping();
      return true;
    },
  });
  const removeMemberDislikes = (memberId) => {
    const dislikes = readFamilyDislikes();
    if (Object.hasOwn(dislikes.members, memberId)) {
      delete dislikes.members[memberId];
      familyDislikes.writeState(window.localStorage, dislikes);
    }
  };

  const recipeAllergenCache = new Map();
  const getRecipeAllergens = (recipe) => {
    if (!recipe) return new Set();
    if (!recipeAllergenCache.has(recipe.id)) {
      const ingredientRecords = Array.from(recipeIngredientMatches.get(recipe.id) || [])
        .map((slug) => ingredientBySlug.get(slug));
      recipeAllergenCache.set(recipe.id, new Set([
        ...(recipe.allergens || []).map((value) => value.trim().toLowerCase()),
        ...deriveAllergensFromIngredients(ingredientRecords),
      ]));
    }
    return recipeAllergenCache.get(recipe.id);
  };

  const getMemberConstraints = (ids) => {
    const dislikes = readFamilyDislikes();
    const members = new Set(ids || []);
    return state.familyMembers.filter((member) => members.has(member.id)).map((member) => ({
      ...member, dislikeTokens: getMemberDislikes(member, dislikes),
    }));
  };

  const getRecipeConflicts = (recipe, member) => {
    if (!recipe || !member) return [];
    const allergens = getRecipeAllergens(recipe);
    const reasons = (member.allergies || []).filter((value) => allergens.has(value.trim().toLowerCase()))
      .map((value) => `allergy: ${formatAllergenLabel(value)}`);
    if (recipeConflictsWithDislikes(recipe, member.dislikeTokens || getMemberDislikes(member))) {
      reasons.push('dislike');
    }
    return reasons;
  };

  const getUnmatchedMemberDiets = (recipe, constraints) => {
    const recipeTags = new Set(recipe.tags || []);
    const recipeAllergens = getRecipeAllergens(recipe);
    return Array.from(new Set(constraints.flatMap((member) => member.diets || []))).filter((diet) => {
      const tags = canonicalTagLookup.get(diet) || new Set([diet]);
      if (diet === 'Dairy Free' && recipeAllergens.has('dairy')) return true;
      if (diet === 'Gluten Free' && recipeAllergens.has('gluten')) return true;
      if (diet === 'Vegan' && ['dairy', 'eggs', 'fish', 'shellfish'].some((value) => recipeAllergens.has(value))) return true;
      return !Array.from(tags).some((tag) => recipeTags.has(tag));
    });
  };

  const canUseReviewedCandidate = (rule, constraints, excludedAllergens = new Set()) => {
    const ingredient = ingredientBySlug.get(rule.substituteSlug);
    if (!ingredient || rule.ratio !== 1) return false;
    const allergens = new Set(deriveAllergensFromIngredients([ingredient]));
    if (Array.from(allergens).some((allergen) => excludedAllergens.has(allergen))) return false;
    return constraints.every((member) => {
      if ((member.allergies || []).some((value) => allergens.has(value.trim().toLowerCase()))) return false;
      if (member.diets.includes('Dairy Free') && allergens.has('dairy')) return false;
      if (member.diets.includes('Gluten Free') && allergens.has('gluten')) return false;
      if (member.diets.includes('Vegan') && !(ingredient.tags || []).includes('Vegan')) return false;
      return !familyDislikes.recipeConflictsWithTokens({
        recipeSlugs: [rule.substituteSlug], tokens: member.dislikeTokens, ingredientBySlug,
      });
    });
  };

  const getRecipeDietPlan = (recipe, constraints, filters = ensureMealFilters()) => {
    const missingDiets = getUnmatchedMemberDiets(recipe, constraints);
    if (!missingDiets.length) return { ok: true, swaps: [], missingDiets };
    if (normalizeFamilyDietMode(filters.familyDietMode) !== 'with-swaps') return { ok: false, swaps: [], missingDiets };
    const rules = recipeSwapIndex.get(recipe.id) || [];
    if (!rules.length) return { ok: false, swaps: [], missingDiets };
    const excluded = getTriStateSets(filters, 'allergies').exclude;
    const allowed = rules.filter((rule) => canUseReviewedCandidate(rule, constraints, excluded));
    const stockedKeys = new Set();
    const stockLines = getStockLines(recipe, (state.servingOverrides[recipe.id] || recipe.baseServings || 1)
      / (recipe.baseServings || 1));
    const profiles = readStockProfiles();
    allowed.forEach((rule) => {
      const lines = stockLines.filter(({ slug }) => slug === rule.requiredSlug)
        .map((line) => ({ ...line, slug: rule.substituteSlug }));
      if (lines.length && !assessPlannerStock([{ lines }], profiles)[0].missing.length) {
        stockedKeys.add(`${rule.requiredSlug}:${rule.substituteSlug}`);
      }
    });
    // Prefer a sufficient on-hand choice in a reviewed group. If none is
    // stocked, the adapted recipe is still searchable and the choice is shoppable.
    const adaptation = reviewedSubstitutions.findDietAdaptation(recipe, missingDiets, (rule) => {
      const matches = allowed.filter(({ requiredSlug }) => requiredSlug === rule.requiredSlug);
      return matches.some(({ substituteSlug }) => substituteSlug === rule.substituteSlug)
        && (!matches.some(({ substituteSlug }) => stockedKeys.has(`${rule.requiredSlug}:${substituteSlug}`))
          || stockedKeys.has(`${rule.requiredSlug}:${rule.substituteSlug}`));
    });
    return { ok: Boolean(adaptation), swaps: adaptation?.swaps || [], missingDiets };
  };

  const canUseSavedSwaps = (recipe, swaps, constraints) => {
    if (!swaps.length || !swaps.every((rule) => canUseReviewedCandidate(rule, constraints))) return false;
    const missingDiets = getUnmatchedMemberDiets(recipe, constraints);
    if (!missingDiets.length) return true;
    const plan = reviewedSubstitutions.findDietAdaptation(recipe, missingDiets, (rule) =>
      swaps.some((saved) => saved.requiredSlug === rule.requiredSlug && saved.substituteSlug === rule.substituteSlug));
    return Boolean(plan && plan.swaps.length === swaps.length);
  };

  const describeSwap = (rule) => `${ingredientBySlug.get(rule.requiredSlug)?.name || rule.requiredSlug} → ${ingredientBySlug.get(rule.substituteSlug)?.name || rule.substituteSlug}`;

  const applyRecipeSwaps = (recipe, swaps) => {
    if (!swaps.length) return recipe;
    const byRequired = new Map(swaps.map((rule) => [rule.requiredSlug, rule]));
    return {
      ...recipe,
      ingredients: recipe.ingredients.map((line) => {
        const swap = byRequired.get(line.token);
        if (!swap) return line;
        const substitute = ingredientBySlug.get(swap.substituteSlug);
        return { ...line, token: substitute.slug, item: substitute.name };
      }),
    };
  };

  const requirementCache = new Map();
  const getStockLines = (recipe, scale) => {
    if (!requirementCache.has(recipe.id)) {
      const matched = recipeIngredientMatches.get(recipe.id) || new Set();
      const lines = [];
      const covered = new Set();
      (recipe.ingredients || []).forEach((line) => {
        if (!line?.token || !matched.has(line.token) || !ingredientBySlug.has(line.token)) return;
        lines.push({ slug: line.token, quantity: line.quantity, unit: line.unit });
        covered.add(line.token);
      });
      // Preserve legacy text-based matches even if they couldn't be attached to a
      // measured line. They can check exact stock, but cannot generate a swap.
      matched.forEach((slug) => {
        if (!covered.has(slug) && ingredientBySlug.has(slug)) lines.push({ slug });
      });
      requirementCache.set(recipe.id, lines);
    }
    const lines = requirementCache.get(recipe.id);
    if (scale === 1) return lines;
    return lines.map((line) => ({
      ...line, quantity: typeof line.quantity === 'number' ? line.quantity * scale : line.quantity,
    }));
  };

  const makeStockRequest = (recipe, servings, constraints, allowSubstitutions, excludedAllergens = new Set(), forcedSwaps = []) => {
    const required = new Map(forcedSwaps.map((rule) => [rule.requiredSlug, rule.substituteSlug]));
    const rules = recipeSwapIndex.get(recipe.id) || [];
    return {
      lines: getStockLines(recipe, (servings || recipe.baseServings || 1) / (recipe.baseServings || 1))
        .map((line) => required.has(line.slug) ? { ...line, slug: required.get(line.slug) } : line),
      allowSubstitute: (from, to) => allowSubstitutions && rules.some((rule) =>
        rule.requiredSlug === from && rule.substituteSlug === to
        && canUseReviewedCandidate(rule, constraints, excludedAllergens)),
    };
  };

  const readStockProfiles = () => {
    try {
      const units = window.BlissfulInventoryUnits;
      return units.normalizeProfiles(JSON.parse(localStorage.getItem(units.PROFILE_STORAGE_KEY)));
    } catch (error) {
      return {};
    }
  };

  const assessPlannerStock = (requests, inventoryProfiles = readStockProfiles()) => window.BlissfulPlannerStock.assessStock({
    requests, pantryInventory: state.pantryInventory, substitutionGraph, inventoryProfiles,
  });

  const proteinOptionsByCategory = new Map();
  proteinFilterDefinitions
    .filter((definition) => ingredientUsage.get(definition.slug))
    .forEach(({ slug, label, category }) => {
      const key = category || 'Meat';
      if (!proteinOptionsByCategory.has(key)) {
        proteinOptionsByCategory.set(key, []);
      }
      proteinOptionsByCategory.get(key).push({ slug, label });
    });

  const proteinFilterSections = PROTEIN_SECTION_ORDER.map((category) => {
    const options = (proteinOptionsByCategory.get(category) || []).sort((a, b) =>
      a.label.localeCompare(b.label),
    );
    return { id: category.toLowerCase(), label: getProteinSectionLabel(category), options };
  }).filter((section) => section.options.length);

  const ingredientFilterGroups = INGREDIENT_FILTER_GROUPS.map((group) => {
    if (group.id === 'protein') {
      return { id: group.id, label: group.label, sections: proteinFilterSections };
    }
    const matcher =
      typeof group.match === 'function'
        ? (ingredient) => group.match(ingredient)
        : (ingredient) =>
            Array.isArray(group.categories) && group.categories.includes(ingredient.category);
    const options = ingredients
      .filter((ingredient) => matcher(ingredient) && ingredientUsage.get(ingredient.slug))
      .map((ingredient) => ({ slug: ingredient.slug, label: ingredient.name }))
      .sort((a, b) => a.label.localeCompare(b.label));
    return { id: group.id, label: group.label, options };
  }).filter((group) => {
    if (Array.isArray(group.sections)) {
      return group.sections.some((section) => Array.isArray(section.options) && section.options.length);
    }
    return Array.isArray(group.options) && group.options.length;
  });

  const PANTRY_UNITS = [
    'each',
    'oz',
    'gram',
    'kilogram',
    'pound',
    'tsp',
    'tbsp',
    'cup',
    'quart',
    'liter',
    'ml',
    'jar',
    'box',
    'bag',
    'can',
    'bottle',
    'pack',
  ];

  const DEFAULT_PANTRY_UNIT = 'each';

  const MEASUREMENT_CONVERSIONS = {
    metric: {
      cup: { unit: 'mL', factor: 240 },
      cups: { unit: 'mL', factor: 240 },
      tablespoon: { unit: 'mL', factor: 15 },
      tablespoons: { unit: 'mL', factor: 15 },
      tbsp: { unit: 'mL', factor: 15 },
      teaspoon: { unit: 'mL', factor: 5 },
      teaspoons: { unit: 'mL', factor: 5 },
      tsp: { unit: 'mL', factor: 5 },
      ounce: { unit: 'g', factor: 28.3495 },
      ounces: { unit: 'g', factor: 28.3495 },
      oz: { unit: 'g', factor: 28.3495 },
      pound: { unit: 'g', factor: 453.592 },
      pounds: { unit: 'g', factor: 453.592 },
      lb: { unit: 'g', factor: 453.592 },
      lbs: { unit: 'g', factor: 453.592 },
      quart: { unit: 'mL', factor: 946.353 },
      quarts: { unit: 'mL', factor: 946.353 },
      pint: { unit: 'mL', factor: 473.176 },
      pints: { unit: 'mL', factor: 473.176 },
      gallon: { unit: 'L', factor: 3.78541 },
      gallons: { unit: 'L', factor: 3.78541 },
    },
    imperial: {
      gram: { unit: 'oz', factor: 0.035274 },
      grams: { unit: 'oz', factor: 0.035274 },
      g: { unit: 'oz', factor: 0.035274 },
      kilogram: { unit: 'lb', factor: 2.20462 },
      kilograms: { unit: 'lb', factor: 2.20462 },
      kg: { unit: 'lb', factor: 2.20462 },
      liter: { unit: 'cups', factor: 4.22675 },
      liters: { unit: 'cups', factor: 4.22675 },
      l: { unit: 'cups', factor: 4.22675 },
      milliliter: { unit: 'tsp', factor: 0.202884 },
      milliliters: { unit: 'tsp', factor: 0.202884 },
      ml: { unit: 'tsp', factor: 0.202884 },
    },
  };

  const MEASUREMENT_DISPLAY_PRECISION = {
    g: 0,
    ml: 1,
    l: 2,
    oz: 2,
    lb: 2,
    cups: 2,
    tsp: 1,
  };

  const checkboxRegistry = {
    meals: {
      categories: new Map(),
      ingredients: new Map(),
      tags: new Map(),
      allergies: new Map(),
      equipment: new Map(),
    },
    pantry: {
      categories: new Map(),
      tags: new Map(),
      allergens: new Map(),
    },
    kitchen: {
      categories: new Map(),
    },
  };

  const tagGroupSummaryRegistry = {
    meals: [],
    pantry: [],
    kitchen: [],
  };

  const elements = {};

  const holidayThemeDialogState = {
    root: null,
    panel: null,
    list: null,
    checkboxes: new Map(),
    previousFocus: null,
    backdrop: null,
    cancelButton: null,
    saveButton: null,
  };

  const scheduleDialogState = {
    root: null,
    form: null,
    recipeLabel: null,
    dateInput: null,
    timeInput: null,
    lastTimeValue: '',
    memberContainer: null,
    guestInput: null,
    selectedMembers: null,
    lastSelectedMembers: null,
    lastGuestCount: 0,
    currentRecipe: null,
  };

  const dayModalState = {
    root: null,
    backdrop: null,
    closeButton: null,
    body: null,
    title: null,
    subtitle: null,
    previousFocus: null,
    isOpen: false,
    requestedIso: null,
  };

  const closeRecipeScheduleDialog = () => {
    if (!scheduleDialogState.root) {
      return;
    }
    scheduleDialogState.root.hidden = true;
    scheduleDialogState.root.removeAttribute('data-open');
    scheduleDialogState.currentRecipe = null;
    document.removeEventListener('keydown', handleScheduleDialogKeydown);
  };

  const handleScheduleDialogKeydown = (event) => {
    if (event.key === 'Escape') {
      closeRecipeScheduleDialog();
    }
  };

  const updateScheduleDislikeWarning = () => {
    const { currentRecipe, selectedMembers, dislikeWarning, submitButton } = scheduleDialogState;
    if (!currentRecipe || !dislikeWarning || !submitButton) return false;
    const constraints = getMemberConstraints(selectedMembers);
    const conflicts = constraints
      .map((member) => ({ member, reasons: getRecipeConflicts(currentRecipe, member) }))
      .filter(({ reasons }) => reasons.length);
    const blocked = conflicts.length > 0;
    const hasAllergy = conflicts.some(({ reasons }) => reasons.some((reason) => reason.startsWith('allergy:')));
    dislikeWarning.hidden = !blocked;
    const names = conflicts.map(({ member, reasons }) => hasAllergy
      ? `${member.name} (${reasons.join(', ')})` : member.name);
    dislikeWarning.textContent = blocked
      ? `${hasAllergy ? 'Food' : 'Dislike'} conflict for ${names.join(', ')}. Remove the attendee or choose another meal.`
      : '';
    const diet = getRecipeDietPlan(currentRecipe, constraints);
    const { dietNote, requireDietAdaptation } = scheduleDialogState;
    const invalidAdaptation = Boolean(requireDietAdaptation && !diet.ok);
    scheduleDialogState.recipeSwaps = blocked || invalidAdaptation ? [] : diet.swaps;
    if (dietNote) {
      dietNote.hidden = blocked || (diet.ok && !diet.swaps.length);
      dietNote.textContent = invalidAdaptation
        ? 'No reviewed version meets all the selected attendees’ diets. Change attendance or choose another recipe.'
        : diet.swaps.length
          ? `This meal will use: ${diet.swaps.map(describeSwap).join('; ')}.`
          : !diet.ok ? `Check the selected diets before cooking: ${diet.missingDiets.join(', ')}.` : '';
    }
    submitButton.disabled = blocked || invalidAdaptation;
    return submitButton.disabled;
  };

  const renderScheduleDialogMembers = () => {
    const container = scheduleDialogState.memberContainer;
    if (!container) {
      return;
    }
    container.innerHTML = '';
    const members = Array.isArray(state.familyMembers) ? state.familyMembers : [];
    if (scheduleDialogState.selectedMembers instanceof Set) {
      const availableIds = new Set(members.map((member) => member?.id).filter(Boolean));
      scheduleDialogState.selectedMembers = new Set(
        Array.from(scheduleDialogState.selectedMembers).filter((id) => availableIds.has(id)),
      );
    }
    if (!members.length) {
      const empty = document.createElement('p');
      empty.className = 'schedule-dialog__members-empty';
      empty.textContent = 'Add family members from the Family menu to assign meals.';
      container.appendChild(empty);
      return;
    }
    members.forEach((member) => {
      if (!member || !member.id) {
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'schedule-dialog__member';
      button.dataset.scheduleMember = member.id;
      button.title = member.name;
      const icon = document.createElement('span');
      icon.className = 'schedule-dialog__member-icon';
      icon.textContent = member.icon || '👤';
      const name = document.createElement('span');
      name.className = 'schedule-dialog__member-name';
      name.textContent = member.name;
      if (scheduleDialogState.selectedMembers instanceof Set && scheduleDialogState.selectedMembers.has(member.id)) {
        button.classList.add('schedule-dialog__member--active');
      }
      button.setAttribute('aria-pressed', String(scheduleDialogState.selectedMembers?.has(member.id) ?? false));
      button.appendChild(icon);
      button.appendChild(name);
      container.appendChild(button);
    });
  };

  const submitRecipeScheduleDialog = () => {
    const { currentRecipe, dateInput, timeInput, guestInput } = scheduleDialogState;
    if (!currentRecipe || !dateInput || !timeInput) {
      return;
    }
    if (updateScheduleDislikeWarning()) return;
    const dateValue = dateInput.value;
    if (!isValidISODateString(dateValue)) {
      dateInput.focus();
      return;
    }
    const timeValue = normalizeMealPlanTime(timeInput.value);
    if (!timeValue) {
      timeInput.focus();
      return;
    }
    const recipeTitle = typeof currentRecipe.name === 'string' ? currentRecipe.name : '';
    const members = Array.from(scheduleDialogState.selectedMembers || []);
    const guests = guestInput
      ? Math.max(0, parseNonNegativeInteger(guestInput.value, 0))
      : 0;
    const metadata = {
      recipeId: typeof currentRecipe.id === 'string' ? currentRecipe.id : undefined,
      attendance: { members, guests },
      recipeSwaps: scheduleDialogState.recipeSwaps,
      batches: currentRecipe.makes ? state.servingOverrides[currentRecipe.id] || 1 : undefined,
    };
    const added = addMealPlanEntry(dateValue, currentRecipe.makes ? 'prep' : 'meal', recipeTitle, timeValue, metadata);
    if (!added) {
      return;
    }
    scheduleDialogState.lastTimeValue = timeValue;
    scheduleDialogState.lastSelectedMembers = members;
    scheduleDialogState.lastGuestCount = guests;
    setMealPlanSelectedDate(dateValue);
    closeRecipeScheduleDialog();
    if (state.activeView === 'meal-plan') {
      renderMealPlan();
    } else if (state.activeView === 'meals') {
      renderMeals();
    }
  };

  const refreshScheduleDialogMembersIfOpen = () => {
    if (scheduleDialogState.root && scheduleDialogState.root.dataset.open === 'true') {
      renderScheduleDialogMembers();
      updateScheduleDislikeWarning();
    }
  };

  const renderFamily = () => {
    if (!elements.familyMemberList) {
      return;
    }
    dislikePicker.close();
    let focusState = null;
    const activeElement = document.activeElement;
    if (
      activeElement instanceof HTMLInputElement
      || activeElement instanceof HTMLTextAreaElement
      || activeElement instanceof HTMLSelectElement
    ) {
      const card = activeElement.closest('[data-family-id]');
      const field = activeElement.dataset.familyField;
      if (card && field) {
        focusState = {
          memberId: card.dataset.familyId,
          field,
          start: 'selectionStart' in activeElement ? activeElement.selectionStart ?? 0 : 0,
          end: 'selectionEnd' in activeElement ? activeElement.selectionEnd ?? 0 : 0,
        };
      }
    }
    const members = ensureFamilySanitized();
    elements.familyMemberList.innerHTML = '';
    if (!members.length) {
      const empty = document.createElement('p');
      empty.className = 'family-panel__empty';
      empty.textContent = 'No family members yet. Add someone to personalize your plans.';
      elements.familyMemberList.appendChild(empty);
      return;
    }
    const buildToggleField = (labelText, fieldName, optionList, selectedValues, formatExtraLabel) => {
      const field = document.createElement('div');
      field.className = 'family-member-card__field family-member-card__field--toggles';
      const label = document.createElement('span');
      label.textContent = labelText;
      field.appendChild(label);

      const group = document.createElement('div');
      group.className = 'family-toggle-group';
      field.appendChild(group);

      const selectedLookup = new Map();
      if (Array.isArray(selectedValues)) {
        selectedValues.forEach((entry) => {
          if (typeof entry !== 'string') {
            return;
          }
          const key = entry.trim().toLowerCase();
          if (key) {
            selectedLookup.set(key, entry);
          }
        });
      }

      const seen = new Set();
      const finalOptions = [];
      optionList.forEach((option) => {
        if (!option || typeof option.value !== 'string') {
          return;
        }
        const value = option.value;
        const key = value.trim().toLowerCase();
        if (!key || seen.has(key)) {
          return;
        }
        seen.add(key);
        finalOptions.push({
          value,
          label: typeof option.label === 'string' && option.label ? option.label : value,
        });
      });
      if (Array.isArray(selectedValues)) {
        selectedValues.forEach((entry) => {
          if (typeof entry !== 'string') {
            return;
          }
          const key = entry.trim().toLowerCase();
          if (!key || seen.has(key)) {
            return;
          }
          seen.add(key);
          finalOptions.push({
            value: entry,
            label:
              typeof formatExtraLabel === 'function'
                ? formatExtraLabel(entry)
                : entry,
          });
        });
      }

      finalOptions.forEach((option) => {
        const toggleLabel = document.createElement('label');
        toggleLabel.className = 'family-toggle';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'family-toggle__checkbox';
        checkbox.dataset.familyField = fieldName;
        checkbox.value = option.value;
        const normalizedKey = option.value.trim().toLowerCase();
        const isChecked = normalizedKey ? selectedLookup.has(normalizedKey) : false;
        checkbox.checked = isChecked;
        const text = document.createElement('span');
        text.className = 'family-toggle__label';
        text.textContent = option.label;
        toggleLabel.appendChild(checkbox);
        toggleLabel.appendChild(text);
        if (isChecked) {
          toggleLabel.classList.add('family-toggle--active');
        }
        group.appendChild(toggleLabel);
      });

      return field;
    };
    members.forEach((member, index) => {
      if (!member || !member.id) {
        return;
      }
      const card = document.createElement('article');
      card.className = 'family-member-card';
      card.dataset.familyId = member.id;

      const header = document.createElement('div');
      header.className = 'family-member-card__header';
      const avatar = document.createElement('span');
      avatar.className = 'family-member-card__avatar';
      avatar.textContent = member.icon || '👤';
      header.appendChild(avatar);

      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'family-member-card__name';
      nameInput.value = member.name || `Member ${index + 1}`;
      nameInput.placeholder = 'Name';
      nameInput.dataset.familyField = 'name';
      card.appendChild(header);
      header.appendChild(nameInput);

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'family-member-card__remove';
      removeButton.dataset.removeFamily = member.id;
      removeButton.textContent = 'Remove';
      header.appendChild(removeButton);

      const fieldGrid = document.createElement('div');
      fieldGrid.className = 'family-member-card__fields';

      const iconField = document.createElement('label');
      iconField.className = 'family-member-card__field';
      const iconLabel = document.createElement('span');
      iconLabel.textContent = 'Icon';
      const iconSelect = document.createElement('select');
      iconSelect.className = 'family-member-card__icon-select';
      iconSelect.dataset.familyField = 'icon';
      FAMILY_ICON_OPTIONS.forEach((icon) => {
        const option = document.createElement('option');
        option.value = icon;
        option.textContent = icon;
        if (icon === member.icon) {
          option.selected = true;
        }
        iconSelect.appendChild(option);
      });
      iconField.appendChild(iconLabel);
      iconField.appendChild(iconSelect);
      fieldGrid.appendChild(iconField);

      const caloriesField = document.createElement('label');
      caloriesField.className = 'family-member-card__field';
      const caloriesLabel = document.createElement('span');
      caloriesLabel.textContent = 'Target calories';
      const caloriesInput = document.createElement('input');
      caloriesInput.type = 'number';
      caloriesInput.min = '0';
      caloriesInput.step = '50';
      caloriesInput.placeholder = 'e.g. 2000';
      caloriesInput.value =
        typeof member.targetCalories === 'number' && Number.isFinite(member.targetCalories)
          ? String(member.targetCalories)
          : '';
      caloriesInput.dataset.familyField = 'targetCalories';
      caloriesField.appendChild(caloriesLabel);
      caloriesField.appendChild(caloriesInput);
      fieldGrid.appendChild(caloriesField);

      const birthdayField = document.createElement('label');
      birthdayField.className = 'family-member-card__field';
      const birthdayLabel = document.createElement('span');
      birthdayLabel.textContent = 'Birthday';
      const birthdayInput = document.createElement('input');
      birthdayInput.type = 'date';
      birthdayInput.dataset.familyField = 'birthday';
      birthdayInput.value = isValidISODateString(member.birthday) ? member.birthday : '';
      birthdayField.appendChild(birthdayLabel);
      birthdayField.appendChild(birthdayInput);
      fieldGrid.appendChild(birthdayField);

      const dietsField = buildToggleField(
        'Diets',
        'diets',
        FAMILY_DIET_OPTIONS.map((value) => ({ value, label: value })),
        Array.isArray(member.diets) ? member.diets : [],
      );
      fieldGrid.appendChild(dietsField);

      const allergiesField = buildToggleField(
        'Allergies',
        'allergies',
        allergyOptions.map((value) => ({ value, label: formatAllergenLabel(value) })),
        Array.isArray(member.allergies) ? member.allergies : [],
        formatAllergenLabel,
      );
      fieldGrid.appendChild(allergiesField);

      fieldGrid.appendChild(dislikePicker.renderField(member));

      card.appendChild(fieldGrid);
      elements.familyMemberList.appendChild(card);
    });

    if (focusState) {
      const selector = `.family-member-card[data-family-id="${focusState.memberId}"] [data-family-field="${focusState.field}"]`;
      const restored = elements.familyMemberList.querySelector(selector);
      if (restored instanceof HTMLInputElement || restored instanceof HTMLTextAreaElement) {
        restored.focus();
        if (typeof restored.setSelectionRange === 'function') {
          const start = focusState.start ?? restored.value.length;
          const end = focusState.end ?? start;
          try {
            restored.setSelectionRange(start, end);
          } catch (error) {
            // ignore selection errors for inputs that do not support it
          }
        }
      } else if (restored instanceof HTMLSelectElement) {
        restored.focus();
      }
    }
  };

  const applyFamilyUpdate = (updater) => {
    const members = Array.isArray(state.familyMembers) ? state.familyMembers.slice() : [];
    const updated = updater(members);
    if (!updated) {
      return false;
    }
    const sanitized = sanitizeFamilyMembers(updated);
    const beforeMembers = JSON.stringify(state.familyMembers);
    const beforeFilter = JSON.stringify(state.mealPlanMemberFilter || []);
    const beforeSelection = state.mealPlanMacroSelection;
    const afterMembers = JSON.stringify(sanitized);
    const nextFilter = sanitizeMealPlanMemberFilter(state.mealPlanMemberFilter, sanitized);
    const afterFilter = JSON.stringify(nextFilter);
    const nextSelection = sanitizeMealPlanMacroSelection(beforeSelection, sanitized);
    state.familyMembers = sanitized;
    state.mealPlanMemberFilter = nextFilter;
    state.mealPlanMacroSelection = nextSelection;
    const selectionChanged = nextSelection !== beforeSelection;
    if (afterMembers !== beforeMembers || afterFilter !== beforeFilter || selectionChanged) {
      persistAppState();
    }
    refreshScheduleDialogMembersIfOpen();
    refreshSmartShopping();
    return afterMembers !== beforeMembers || afterFilter !== beforeFilter || selectionChanged;
  };

  const addFamilyMember = () => {
    const newMember = createFamilyMember({ name: `Member ${state.familyMembers.length + 1}` });
    applyFamilyUpdate((members) => [...members, newMember]);
    renderFamily();
    if (state.activeView === 'meal-plan') {
      renderMealPlan();
    }
    if (state.activeView === 'family') {
      window.requestAnimationFrame(() => {
        const selector = `.family-member-card[data-family-id="${newMember.id}"] .family-member-card__name`;
        const container = elements.familyView || document;
        const input = container.querySelector(selector);
        if (input instanceof HTMLElement) {
          input.focus();
          input.select?.();
        }
      });
    }
  };

  const updateFamilyMember = (memberId, field, value, options = {}) => {
    if (!memberId || !field) {
      return;
    }
    const changed = applyFamilyUpdate((members) => {
      const index = members.findIndex((member) => member.id === memberId);
      if (index === -1) {
        return members;
      }
      const next = { ...members[index] };
      if (field === 'name') {
        next.name = typeof value === 'string' ? value : '';
      } else if (field === 'icon') {
        next.icon = typeof value === 'string' ? value : next.icon;
      } else if (field === 'targetCalories') {
        const numeric = Number(value);
        next.targetCalories = Number.isFinite(numeric) && numeric > 0 ? Math.round(numeric) : null;
      } else if (field === 'diets') {
        next.diets = normalizeStringArray(value);
      } else if (field === 'allergies') {
        next.allergies = normalizeStringArray(value);
      } else if (field === 'birthday') {
        next.birthday = typeof value === 'string' && isValidISODateString(value) ? value : '';
      } else if (field === 'preferences') {
        next.preferences = typeof value === 'string' ? value : '';
      }
      members[index] = next;
      return members;
    });
    if (options.skipRender) {
      return;
    }
    renderFamily();
    if (state.activeView === 'meal-plan') {
      renderMealPlan();
    }
  };

  const removeFamilyMember = (memberId) => {
    if (!memberId) {
      return;
    }
    const changed = applyFamilyUpdate((members) => members.filter((member) => member.id !== memberId));
    if (!changed) {
      renderFamily();
      return;
    }
    removeMemberDislikes(memberId);
    if (Array.isArray(scheduleDialogState.lastSelectedMembers)) {
      scheduleDialogState.lastSelectedMembers = scheduleDialogState.lastSelectedMembers.filter(
        (id) => id !== memberId,
      );
    }
    if (scheduleDialogState.selectedMembers instanceof Set) {
      scheduleDialogState.selectedMembers.delete(memberId);
    }
    let mealPlanChanged = false;
    Object.entries(state.mealPlan).forEach(([dateKey, entries]) => {
      if (!Array.isArray(entries)) {
        return;
      }
      let entryChanged = false;
      entries.forEach((entry) => {
        const attendance = sanitizeMealPlanAttendance(entry.attendance ?? entry.servings);
        if (attendance.members.includes(memberId)) {
          attendance.members = attendance.members.filter((id) => id !== memberId);
          entry.attendance = attendance;
          entry.servings = attendance;
          entryChanged = true;
        }
      });
      if (entryChanged) {
        state.mealPlan[dateKey] = sortMealPlanEntries(entries);
        mealPlanChanged = true;
      }
    });
    if (mealPlanChanged) {
      persistMealPlan();
    }
    renderFamily();
    if (state.activeView === 'meal-plan') {
      renderMealPlan();
    }
  };

  const ensureRecipeScheduleDialog = () => {
    if (scheduleDialogState.root) {
      return scheduleDialogState;
    }
    const root = document.createElement('div');
    root.className = 'schedule-dialog';
    root.hidden = true;

    const form = document.createElement('form');
    form.className = 'schedule-dialog__panel';
    form.setAttribute('role', 'dialog');
    form.setAttribute('aria-modal', 'true');

    const title = document.createElement('h3');
    title.className = 'schedule-dialog__title';
    title.id = 'schedule-dialog-title';
    title.textContent = 'Add to calendar';
    form.appendChild(title);

    const recipeLabel = document.createElement('p');
    recipeLabel.className = 'schedule-dialog__recipe';
    recipeLabel.id = 'schedule-dialog-recipe';
    form.appendChild(recipeLabel);
    form.setAttribute('aria-labelledby', 'schedule-dialog-title');
    form.setAttribute('aria-describedby', 'schedule-dialog-recipe');

    const dateField = document.createElement('div');
    dateField.className = 'schedule-dialog__field';
    const dateLabel = document.createElement('label');
    dateLabel.className = 'schedule-dialog__label';
    dateLabel.setAttribute('for', 'schedule-dialog-date');
    dateLabel.textContent = 'Date';
    const dateInput = document.createElement('input');
    dateInput.type = 'date';
    dateInput.required = true;
    dateInput.id = 'schedule-dialog-date';
    dateInput.className = 'schedule-dialog__input';
    dateField.appendChild(dateLabel);
    dateField.appendChild(dateInput);
    form.appendChild(dateField);

    const timeField = document.createElement('div');
    timeField.className = 'schedule-dialog__field';
    const timeLabel = document.createElement('label');
    timeLabel.className = 'schedule-dialog__label';
    timeLabel.setAttribute('for', 'schedule-dialog-time');
    timeLabel.textContent = 'Time';
    const timeInput = document.createElement('input');
    timeInput.type = 'time';
    timeInput.required = true;
    timeInput.id = 'schedule-dialog-time';
    timeInput.className = 'schedule-dialog__input';
    timeField.appendChild(timeLabel);
    timeField.appendChild(timeInput);
    form.appendChild(timeField);

    const attendanceFieldset = document.createElement('fieldset');
    attendanceFieldset.className = 'schedule-dialog__fieldset';
    const attendanceLegend = document.createElement('legend');
    attendanceLegend.className = 'schedule-dialog__label';
    attendanceLegend.textContent = "Who's eating?";
    attendanceFieldset.appendChild(attendanceLegend);

    const memberContainer = document.createElement('div');
    memberContainer.className = 'schedule-dialog__members';
    attendanceFieldset.appendChild(memberContainer);

    const guestField = document.createElement('label');
    guestField.className = 'schedule-dialog__guest-field';
    guestField.setAttribute('for', 'schedule-dialog-guests');
    const guestLabel = document.createElement('span');
    guestLabel.textContent = 'Guests';
    const guestInput = document.createElement('input');
    guestInput.type = 'number';
    guestInput.min = '0';
    guestInput.step = '1';
    guestInput.id = 'schedule-dialog-guests';
    guestInput.className = 'schedule-dialog__guest-input';
    guestField.appendChild(guestLabel);
    guestField.appendChild(guestInput);
    attendanceFieldset.appendChild(guestField);

    form.appendChild(attendanceFieldset);

    memberContainer.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-schedule-member]') : null;
      if (!target) {
        return;
      }
      event.preventDefault();
      const { scheduleMember } = target.dataset;
      if (!scheduleMember) {
        return;
      }
      if (!(scheduleDialogState.selectedMembers instanceof Set)) {
        scheduleDialogState.selectedMembers = new Set();
      }
      if (scheduleDialogState.selectedMembers.has(scheduleMember)) {
        scheduleDialogState.selectedMembers.delete(scheduleMember);
        target.classList.remove('schedule-dialog__member--active');
      } else {
        scheduleDialogState.selectedMembers.add(scheduleMember);
        target.classList.add('schedule-dialog__member--active');
      }
      target.setAttribute('aria-pressed', String(scheduleDialogState.selectedMembers.has(scheduleMember)));
      updateScheduleDislikeWarning();
    });

    guestInput.addEventListener('input', () => {
      const normalized = Math.max(0, parseNonNegativeInteger(guestInput.value, 0));
      guestInput.value = String(normalized);
    });

    const actions = document.createElement('div');
    actions.className = 'schedule-dialog__actions';
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'schedule-dialog__button';
    cancelButton.textContent = 'Cancel';
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'schedule-dialog__button schedule-dialog__button--primary';
    submitButton.textContent = 'Add to calendar';
    const dislikeWarning = document.createElement('p');
    dislikeWarning.className = 'schedule-dialog__dislike-warning';
    dislikeWarning.setAttribute('role', 'status');
    dislikeWarning.hidden = true;
    form.appendChild(dislikeWarning);
    const dietNote = document.createElement('p');
    dietNote.className = 'schedule-dialog__diet-note';
    dietNote.setAttribute('aria-live', 'polite');
    dietNote.hidden = true;
    form.appendChild(dietNote);
    actions.appendChild(cancelButton);
    actions.appendChild(submitButton);
    form.appendChild(actions);

    root.appendChild(form);
    document.body.appendChild(root);

    root.addEventListener('click', (event) => {
      if (event.target === root) {
        closeRecipeScheduleDialog();
      }
    });

    cancelButton.addEventListener('click', () => {
      closeRecipeScheduleDialog();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitRecipeScheduleDialog();
    });

    scheduleDialogState.root = root;
    scheduleDialogState.form = form;
    scheduleDialogState.recipeLabel = recipeLabel;
    scheduleDialogState.dateInput = dateInput;
    scheduleDialogState.timeInput = timeInput;
    scheduleDialogState.memberContainer = memberContainer;
    scheduleDialogState.guestInput = guestInput;
    scheduleDialogState.dislikeWarning = dislikeWarning;
    scheduleDialogState.dietNote = dietNote;
    scheduleDialogState.submitButton = submitButton;

    return scheduleDialogState;
  };

  const openRecipeScheduleDialog = (recipe) => {
    if (!recipe) {
      return;
    }
    const dialog = ensureRecipeScheduleDialog();
    dialog.currentRecipe = recipe;
    const filterMembers = getMealFilterSelectedFamilyMemberIds();
    dialog.requireDietAdaptation = getRecipeDietPlan(recipe, getMemberConstraints(filterMembers)).swaps.length > 0;
    const recipeTitle = typeof recipe.name === 'string' ? recipe.name : 'Recipe';
    if (dialog.recipeLabel) {
      dialog.recipeLabel.textContent = recipeTitle;
    }
    const defaultDate = isValidISODateString(state.mealPlanSelectedDate)
      ? state.mealPlanSelectedDate
      : getTodayIsoDate();
    if (dialog.dateInput) {
      dialog.dateInput.value = defaultDate;
    }
    const defaultTime = normalizeMealPlanTime(dialog.lastTimeValue) || '18:00';
    if (dialog.timeInput) {
      dialog.timeInput.value = defaultTime;
    }
    const availableIds = state.familyMembers
      .map((member) => (member && member.id ? member.id : null))
      .filter(Boolean);
    let defaultMembers = Array.isArray(scheduleDialogState.lastSelectedMembers)
      ? scheduleDialogState.lastSelectedMembers.filter((id) => availableIds.includes(id))
      : [];
    if (filterMembers.length) defaultMembers = filterMembers.filter((id) => availableIds.includes(id));
    if (!defaultMembers.length) defaultMembers = availableIds.slice();
    if (recipe.makes) defaultMembers = [];
    scheduleDialogState.selectedMembers = new Set(defaultMembers);
    renderScheduleDialogMembers();
    updateScheduleDislikeWarning();
    if (dialog.guestInput) {
      const lastGuests = Math.max(0, parseNonNegativeInteger(scheduleDialogState.lastGuestCount, 0));
      dialog.guestInput.value = String(lastGuests);
    }
    dialog.root.hidden = false;
    dialog.root.dataset.open = 'true';
    document.addEventListener('keydown', handleScheduleDialogKeydown);
    window.requestAnimationFrame(() => {
      dialog.dateInput?.focus();
    });
  };
  let configuredFilterView = null;

  let primaryNavExpanded = false;

  const setPrimaryNavExpanded = (expanded) => {
    primaryNavExpanded = Boolean(expanded);
    if (elements.primaryNav) {
      elements.primaryNav.classList.toggle('nav-chip--open', primaryNavExpanded);
    }
    if (elements.primaryNavToggle) {
      elements.primaryNavToggle.setAttribute('aria-expanded', primaryNavExpanded ? 'true' : 'false');
      elements.primaryNavToggle.classList.toggle('nav-chip__toggle--active', primaryNavExpanded);
    }
  };

  const closePrimaryNav = () => {
    setPrimaryNavExpanded(false);
  };

  const togglePrimaryNav = () => {
    setPrimaryNavExpanded(!primaryNavExpanded);
  };

  const ensureMealFilters = () => {
    const current = state.mealFilters;
    const sanitized = sanitizeMealFilters(current, state.familyMembers);
    if (!current || typeof current !== 'object') {
      state.mealFilters = sanitized;
      return state.mealFilters;
    }
    Object.assign(current, sanitized);
    return current;
  };

  const ensureKitchenFilters = () => {
    const current = state.kitchenFilters;
    const sanitized = sanitizeKitchenFilters(current);
    if (!current || typeof current !== 'object') {
      state.kitchenFilters = sanitized;
      return state.kitchenFilters;
    }
    Object.assign(current, sanitized);
    return current;
  };

  const ensureKitchenInventory = () => {
    if (!(state.kitchenInventory instanceof Set)) {
      state.kitchenInventory = sanitizeKitchenInventory(state.kitchenInventory);
    }
    return state.kitchenInventory;
  };

  const getActiveFilters = () => {
    if (state.activeView === 'meals') {
      return ensureMealFilters();
    }
    if (state.activeView === 'kitchen') {
      return ensureKitchenFilters();
    }
    if (state.activeView === 'pantry') {
      return state.pantryFilters;
    }
    return null;
  };

  const setDocumentThemeAttributes = (mode) => {
    const theme = AVAILABLE_MODES.includes(mode) ? mode : DEFAULT_MODE;
    if (document.documentElement.dataset.theme !== theme) {
      document.documentElement.dataset.theme = theme;
    }
    delete document.documentElement.dataset.mode;
  };

  const ensureHolidayThemeAllowList = () => {
    if (state.holidayThemeAllowList instanceof Set) {
      return state.holidayThemeAllowList;
    }
    const values = Array.isArray(state.holidayThemeAllowList)
      ? state.holidayThemeAllowList.filter((id) => holidayDefinitionLookup.has(id))
      : [];
    const list = new Set(values);
    state.holidayThemeAllowList = list;
    return list;
  };

  const resolveHolidayPalette = (holidayId, mode) => {
    const override = HOLIDAY_THEME_OVERRIDES[holidayId];
    if (!override) {
      return null;
    }
    if (typeof override === 'object' && !Array.isArray(override)) {
      if (override[mode]) {
        return sanitizeThemePalette(override[mode], mode);
      }
      if (override.default) {
        return sanitizeThemePalette(override.default, mode);
      }
    }
    if (typeof override === 'string') {
      const preset = SHARED_THEME_PRESETS[override];
      if (preset) {
        const palette = preset[mode] || preset.default;
        if (palette) {
          return sanitizeThemePalette(palette, mode);
        }
      }
    }
    return null;
  };

  const getActiveHolidayThemeOverride = (date = new Date()) => {
    if (!state.holidayThemesEnabled) {
      return null;
    }
    const allowList = ensureHolidayThemeAllowList();
    if (!(allowList instanceof Set) || allowList.size === 0) {
      return null;
    }
    const holidaysToday = getHolidaysForDate(date);
    if (!holidaysToday.length) {
      return null;
    }
    const activeHoliday = holidaysToday.find((holiday) => allowList.has(holiday.id));
    if (!activeHoliday) {
      return null;
    }
    const palette = resolveHolidayPalette(activeHoliday.id, state.themeMode);
    if (!palette) {
      return null;
    }
    return { id: activeHoliday.id, label: activeHoliday.label, palette };
  };

  const applyHolidayThemeDataset = (override) => {
    if (override && override.id) {
      document.documentElement.dataset.holidayTheme = override.id;
      document.documentElement.setAttribute(
        'data-holiday-theme-label',
        override.label || '',
      );
    } else {
      delete document.documentElement.dataset.holidayTheme;
      document.documentElement.removeAttribute('data-holiday-theme-label');
    }
  };

  const renderHolidayThemeStatus = () => {
    if (!elements.holidayThemeStatus) {
      return;
    }
    const status = elements.holidayThemeStatus;
    const allowList = ensureHolidayThemeAllowList();
    const isEnabled = Boolean(state.holidayThemesEnabled);
    if (isEnabled) {
      const override = getActiveHolidayThemeOverride();
      if (override) {
        status.hidden = false;
        status.dataset.holidayActive = 'true';
        status.textContent = `${override.label} colors are active today.`;
        return;
      }
      delete status.dataset.holidayActive;
      if (allowList.size) {
        status.hidden = false;
        status.textContent =
          allowList.size === 1
            ? 'Themes will switch on your selected holiday.'
            : `Themes will switch on ${allowList.size} selected holidays.`;
      } else {
        status.hidden = false;
        status.textContent = 'Select at least one holiday to enable automatic themes.';
      }
      return;
    }
    delete status.dataset.holidayActive;
    if (allowList.size) {
      status.hidden = false;
      status.textContent =
        allowList.size === 1
          ? '1 holiday is ready for automatic themes.'
          : `${allowList.size} holidays are ready for automatic themes.`;
    } else {
      status.hidden = true;
      status.textContent = '';
    }
  };

  const updateHolidayThemeToggle = () => {
    if (elements.holidayThemeToggle) {
      elements.holidayThemeToggle.checked = Boolean(state.holidayThemesEnabled);
    }
  };

  const persistHolidayThemePreferences = () => {
    const allowList = Array.from(ensureHolidayThemeAllowList());
    const payload = {
      enabled: Boolean(state.holidayThemesEnabled),
      holidays: allowList,
    };
    const serialized = JSON.stringify(payload);
    if (serialized === lastPersistedHolidayThemes) {
      return;
    }
    try {
      localStorage.setItem(HOLIDAY_THEME_STORAGE_KEY, serialized);
      lastPersistedHolidayThemes = serialized;
    } catch (error) {
      console.warn('Unable to persist holiday theme preferences.', error);
    }
  };

  const getHolidayThemeDialogFocusableElements = () => {
    if (!holidayThemeDialogState.panel) {
      return [];
    }
    const selectors =
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    return Array.from(holidayThemeDialogState.panel.querySelectorAll(selectors)).filter(
      (element) =>
        element instanceof HTMLElement
        && !element.hasAttribute('disabled')
        && element.getAttribute('aria-hidden') !== 'true',
    );
  };

  const closeHolidayThemeDialog = ({ restoreFocus = false } = {}) => {
    if (!holidayThemeDialogState.root) {
      return;
    }
    holidayThemeDialogState.root.hidden = true;
    holidayThemeDialogState.root.removeAttribute('data-open');
    if (elements.holidayThemeSettings) {
      elements.holidayThemeSettings.setAttribute('aria-expanded', 'false');
    }
    if (restoreFocus && holidayThemeDialogState.previousFocus) {
      try {
        holidayThemeDialogState.previousFocus.focus();
      } catch (error) {
        // Focus restoration is best-effort.
      }
    }
    holidayThemeDialogState.previousFocus = null;
  };

  const handleHolidayThemeDialogKeydown = (event) => {
    if (!holidayThemeDialogState.root || holidayThemeDialogState.root.dataset.open !== 'true') {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      closeHolidayThemeDialog({ restoreFocus: true });
      return;
    }
    if (event.key !== 'Tab') {
      return;
    }
    const focusable = getHolidayThemeDialogFocusableElements();
    if (!focusable.length) {
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (!active || active === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const syncHolidayThemeDialogSelections = () => {
    const allowList = ensureHolidayThemeAllowList();
    holidayThemeDialogState.checkboxes.forEach((checkbox, id) => {
      if (!(checkbox instanceof HTMLInputElement)) {
        return;
      }
      const isChecked = allowList.has(id);
      checkbox.checked = isChecked;
      const item = checkbox.closest('.holiday-theme-dialog__item');
      if (item) {
        if (isChecked) {
          item.dataset.checked = 'true';
        } else {
          delete item.dataset.checked;
        }
      }
    });
  };

  const ensureHolidayThemeDialog = () => {
    if (holidayThemeDialogState.root) {
      return holidayThemeDialogState;
    }
    const root = document.createElement('div');
    root.className = 'holiday-theme-dialog';
    root.id = 'holiday-theme-dialog';
    root.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'holiday-theme-dialog__backdrop';

    const panel = document.createElement('form');
    panel.className = 'holiday-theme-dialog__panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'holiday-theme-dialog-title');
    panel.setAttribute('aria-describedby', 'holiday-theme-dialog-description');
    panel.tabIndex = -1;

    const title = document.createElement('h2');
    title.className = 'holiday-theme-dialog__title';
    title.id = 'holiday-theme-dialog-title';
    title.textContent = 'Holiday Themes';

    const description = document.createElement('p');
    description.className = 'holiday-theme-dialog__description';
    description.id = 'holiday-theme-dialog-description';
    description.textContent = 'Choose the holidays that should automatically switch the palette.';

    const list = document.createElement('div');
    list.className = 'holiday-theme-dialog__list';
    list.setAttribute('role', 'group');
    list.setAttribute('aria-labelledby', 'holiday-theme-dialog-title');

    holidayThemeDialogState.checkboxes = new Map();
    const currentYear = new Date().getFullYear();
    HOLIDAY_DEFINITIONS.forEach((definition) => {
      if (!definition || !definition.id) {
        return;
      }
      const item = document.createElement('label');
      item.className = 'holiday-theme-dialog__item';
      item.setAttribute('data-holiday-id', definition.id);

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'holiday-theme-dialog__checkbox';
      checkbox.value = definition.id;
      checkbox.id = `holiday-theme-${definition.id}`;

      const textWrapper = document.createElement('span');
      textWrapper.className = 'holiday-theme-dialog__item-text';

      const name = document.createElement('span');
      name.className = 'holiday-theme-dialog__item-name';
      name.textContent = definition.label;
      textWrapper.appendChild(name);

      const previewDate =
        typeof definition.getDate === 'function' ? definition.getDate(currentYear) : null;
      if (previewDate instanceof Date && !Number.isNaN(previewDate.getTime())) {
        const dateText = document.createElement('span');
        dateText.className = 'holiday-theme-dialog__item-date';
        dateText.textContent = previewDate.toLocaleDateString(undefined, {
          month: 'long',
          day: 'numeric',
        });
        textWrapper.appendChild(dateText);
      }

      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          item.dataset.checked = 'true';
        } else {
          delete item.dataset.checked;
        }
      });

      item.appendChild(checkbox);
      item.appendChild(textWrapper);
      list.appendChild(item);
      holidayThemeDialogState.checkboxes.set(definition.id, checkbox);
    });

    const actions = document.createElement('div');
    actions.className = 'holiday-theme-dialog__actions';

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'holiday-theme-dialog__button';
    cancelButton.textContent = 'Cancel';

    const saveButton = document.createElement('button');
    saveButton.type = 'submit';
    saveButton.className =
      'holiday-theme-dialog__button holiday-theme-dialog__button--primary';
    saveButton.textContent = 'Save';

    actions.appendChild(cancelButton);
    actions.appendChild(saveButton);

    panel.appendChild(title);
    panel.appendChild(description);
    panel.appendChild(list);
    panel.appendChild(actions);

    root.appendChild(backdrop);
    root.appendChild(panel);
    document.body.appendChild(root);

    backdrop.addEventListener('click', () => {
      closeHolidayThemeDialog({ restoreFocus: true });
    });

    cancelButton.addEventListener('click', () => {
      syncHolidayThemeDialogSelections();
      closeHolidayThemeDialog({ restoreFocus: true });
    });

    panel.addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = [];
      holidayThemeDialogState.checkboxes.forEach((checkbox, id) => {
        if (checkbox instanceof HTMLInputElement && checkbox.checked) {
          selected.push(id);
        }
      });
      const filtered = selected.filter((id) => holidayDefinitionLookup.has(id));
      state.holidayThemeAllowList = new Set(filtered);
      persistHolidayThemePreferences();
      applyColorTheme();
      updateHolidayThemeToggle();
      closeHolidayThemeDialog({ restoreFocus: true });
    });

    root.addEventListener('keydown', handleHolidayThemeDialogKeydown);

    holidayThemeDialogState.root = root;
    holidayThemeDialogState.panel = panel;
    holidayThemeDialogState.list = list;
    holidayThemeDialogState.backdrop = backdrop;
    holidayThemeDialogState.cancelButton = cancelButton;
    holidayThemeDialogState.saveButton = saveButton;

    syncHolidayThemeDialogSelections();

    return holidayThemeDialogState;
  };

  const openHolidayThemeDialog = () => {
    const dialog = ensureHolidayThemeDialog();
    if (!dialog.root) {
      return;
    }
    syncHolidayThemeDialogSelections();
    dialog.root.hidden = false;
    dialog.root.dataset.open = 'true';
    dialog.previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (elements.holidayThemeSettings) {
      elements.holidayThemeSettings.setAttribute('aria-expanded', 'true');
    }
    const firstCheckbox = dialog.list
      ? dialog.list.querySelector('.holiday-theme-dialog__checkbox')
      : null;
    const focusTarget =
      firstCheckbox instanceof HTMLElement ? firstCheckbox : dialog.panel || null;
    window.requestAnimationFrame(() => {
      if (focusTarget instanceof HTMLElement) {
        focusTarget.focus();
      } else if (dialog.panel instanceof HTMLElement) {
        dialog.panel.focus();
      }
    });
  };

  let lastPersistedMeasurement = null;
  let lastPersistedFavorites = JSON.stringify(favoriteRecipeIds);
  let lastPersistedPantryFavorites = JSON.stringify(favoritePantrySlugs);
  let lastPersistedMealPlan = JSON.stringify(state.mealPlan);
  let lastPersistedAppState = null;

  const createAppStateSnapshot = () => {
    const mealFilters = state.mealFilters || getDefaultMealFilters();
    const pantryFilters = state.pantryFilters || getDefaultPantryFilters();
    const snapshot = {
      activeView: AVAILABLE_VIEWS.includes(state.activeView) ? state.activeView : 'meals',
      mealFilters: {
        search: typeof mealFilters.search === 'string' ? mealFilters.search : '',
        categories: toUniqueStringArray(mealFilters.categories),
        ingredients: toUniqueStringArray(mealFilters.ingredients),
        ingredientsExcluded: toUniqueStringArray(mealFilters.ingredientsExcluded),
        tags: toUniqueStringArray(mealFilters.tags),
        tagsExcluded: toUniqueStringArray(mealFilters.tagsExcluded),
        allergies: toUniqueStringArray(mealFilters.allergies),
        allergiesExcluded: toUniqueStringArray(mealFilters.allergiesExcluded),
        equipment: toUniqueStringArray(mealFilters.equipment),
        equipmentExcluded: toUniqueStringArray(mealFilters.equipmentExcluded),
        favoritesOnly: Boolean(mealFilters.favoritesOnly),
        familyMembers: sanitizeMealFilterFamilyMembers(
          mealFilters.familyMembers,
          state.familyMembers,
        ),
        pantryOnly: Boolean(mealFilters.pantryOnly),
        substitutionsAllowed: Boolean(mealFilters.substitutionsAllowed),
        familyDietMode: normalizeFamilyDietMode(mealFilters.familyDietMode),
      },
      pantryFilters: {
        search: typeof pantryFilters.search === 'string' ? pantryFilters.search : '',
        categories: toUniqueStringArray(pantryFilters.categories),
        tags: toUniqueStringArray(pantryFilters.tags),
        allergens: toUniqueStringArray(pantryFilters.allergens),
      },
      kitchenFilters: sanitizeKitchenFilters(state.kitchenFilters),
      mealPlanViewMode: MEAL_PLAN_VIEW_MODES.includes(state.mealPlanViewMode)
        ? state.mealPlanViewMode
        : DEFAULT_MEAL_PLAN_MODE,
      mealPlanSelectedDate: isValidISODateString(state.mealPlanSelectedDate)
        ? state.mealPlanSelectedDate
        : getTodayIsoDate(),
      mealPlanMemberFilter: sanitizeMealPlanMemberFilter(state.mealPlanMemberFilter),
      mealPlanMacroSelection: sanitizeMealPlanMacroSelection(
        state.mealPlanMacroSelection,
        state.familyMembers,
      ),
      servingOverrides: {},
      notes: {},
      openNotes: {},
      pantryInventory: {},
    };

    Object.entries(state.servingOverrides || {}).forEach(([key, value]) => {
      if (typeof key !== 'string' || !key) return;
      const numeric = Number(value);
      if (Number.isFinite(numeric) && numeric > 0) {
        snapshot.servingOverrides[key] = Math.max(1, Math.round(numeric));
      }
    });

    Object.entries(state.notes || {}).forEach(([key, value]) => {
      if (typeof key === 'string' && key && typeof value === 'string') {
        snapshot.notes[key] = value;
      }
    });

    Object.entries(state.openNotes || {}).forEach(([key, value]) => {
      if (typeof key === 'string' && key && Boolean(value)) {
        snapshot.openNotes[key] = true;
      }
    });

    Object.entries(state.pantryInventory || {}).forEach(([slug, entry]) => {
      if (typeof slug !== 'string' || !slug || !entry || typeof entry !== 'object') {
        return;
      }
      const rawQuantity = entry.quantity;
      const rawUnit = entry.unit;
      const quantityText =
        rawQuantity === null || rawQuantity === undefined
          ? ''
          : typeof rawQuantity === 'string'
            ? rawQuantity.trim()
            : String(rawQuantity);
      const unitText = typeof rawUnit === 'string' ? rawUnit.trim() : '';
      const hasQuantity = quantityText !== '';
      const isDefaultUnit = unitText.toLowerCase() === 'each';
      if (!hasQuantity && (!unitText || isDefaultUnit)) {
        return;
      }
      snapshot.pantryInventory[slug] = {
        quantity: hasQuantity ? quantityText : '',
        unit: unitText || 'each',
      };
    });

    const kitchenOwned =
      state.kitchenInventory instanceof Set
        ? state.kitchenInventory
        : sanitizeKitchenInventory(state.kitchenInventory);
    snapshot.kitchenInventory = Array.from(kitchenOwned);

    snapshot.familyMembers = sanitizeFamilyMembers(state.familyMembers);

    return snapshot;
  };

  const persistAppState = () => {
    const serialized = JSON.stringify(createAppStateSnapshot());
    if (serialized === lastPersistedAppState) {
      return;
    }
    try {
      localStorage.setItem(APP_STATE_STORAGE_KEY, serialized);
      lastPersistedAppState = serialized;
    } catch (error) {
      console.warn('Unable to persist application state.', error);
    }
  };

  const persistMealPlan = () => {
    const serialized = JSON.stringify(state.mealPlan);
    if (serialized === lastPersistedMealPlan) {
      return;
    }
    try {
      localStorage.setItem(MEAL_PLAN_STORAGE_KEY, serialized);
      lastPersistedMealPlan = serialized;
    } catch (error) {
      console.warn('Unable to persist meal plan entries.', error);
    }
    refreshSmartShopping();
  };

  const persistFavoriteRecipeIds = () => {
    const serialized = JSON.stringify(Array.from(state.favoriteRecipes));
    if (serialized === lastPersistedFavorites) {
      return;
    }
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, serialized);
      lastPersistedFavorites = serialized;
    } catch (error) {
      console.warn('Unable to persist favorite recipes.', error);
    }
  };

  const persistFavoritePantrySlugs = () => {
    const serialized = JSON.stringify(Array.from(state.favoritePantryItems));
    if (serialized === lastPersistedPantryFavorites) {
      return;
    }
    try {
      localStorage.setItem(PANTRY_FAVORITES_STORAGE_KEY, serialized);
      lastPersistedPantryFavorites = serialized;
    } catch (error) {
      console.warn('Unable to persist favorite pantry items.', error);
    }
  };

  const getThemePaletteForMode = (mode) => {
    const resolvedMode = AVAILABLE_MODES.includes(mode) ? mode : resolveFallbackMode();
    if (!state.themePalettes || typeof state.themePalettes !== 'object') {
      state.themePalettes = {};
    }
    const existing = state.themePalettes[resolvedMode];
    const sanitized = sanitizeThemePalette(existing, resolvedMode);
    state.themePalettes[resolvedMode] = sanitized;
    return sanitized;
  };

  const generateThemeTokens = (mode, palette) => {
    const sanitized = sanitizeThemePalette(palette, mode);
    const { brand, accent1, accent2, neutral } = sanitized;
    return {
      '--brand': brand,
      '--accent-1': accent1,
      '--accent-2': accent2,
      '--neutral': neutral,
    };
  };

  const applyThemeTokens = (tokens) => {
    const root = document.documentElement;
    Object.entries(tokens).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  };

  const getSerializedThemeState = () =>
    JSON.stringify({ mode: state.themeMode, palettes: sanitizeThemePalettes(state.themePalettes) });

  const applyColorTheme = (shouldPersist = true) => {
    const mode = AVAILABLE_MODES.includes(state.themeMode) ? state.themeMode : resolveFallbackMode();
    if (state.themeMode !== mode) {
      state.themeMode = mode;
    }
    const basePalette = getThemePaletteForMode(mode);
    const holidayOverride = getActiveHolidayThemeOverride();
    const paletteToApply = holidayOverride?.palette
      ? sanitizeThemePalette(holidayOverride.palette, mode)
      : basePalette;
    const tokens = generateThemeTokens(mode, paletteToApply);
    applyThemeTokens(tokens);
    setDocumentThemeAttributes(mode);
    applyHolidayThemeDataset(holidayOverride);
    renderHolidayThemeStatus();
    if (!shouldPersist) {
      return;
    }
    const serialized = getSerializedThemeState();
    if (serialized === lastPersistedTheme) {
      return;
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, serialized);
      lastPersistedTheme = serialized;
    } catch (error) {
      console.warn('Unable to persist theme preferences.', error);
    }
  };

  const updateModeButtons = () => {
    if (!Array.isArray(elements.modeToggleButtons)) return;
    elements.modeToggleButtons.forEach((button) => {
      const mode = button.dataset.theme || button.dataset.mode;
      const isActive = mode === state.themeMode;
      button.classList.toggle('mode-toggle__button--active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  };

  const renderThemePaletteControls = () => {
    if (!elements.themePaletteControls) {
      return;
    }
    const palette = getThemePaletteForMode(state.themeMode);
    const assignValue = (input) => {
      if (!(input instanceof HTMLInputElement)) {
        return;
      }
      const role = input.dataset.colorRole;
      const key = resolvePaletteRoleKey(role);
      if (!key || !(key in palette)) {
        return;
      }
      if (input.type === 'color') {
        input.value = palette[key];
      } else {
        input.value = palette[key];
      }
    };
    if (Array.isArray(elements.themePaletteColorInputs)) {
      elements.themePaletteColorInputs.forEach(assignValue);
    }
    if (Array.isArray(elements.themePaletteTextInputs)) {
      elements.themePaletteTextInputs.forEach(assignValue);
    }
  };

  const updateThemePaletteValue = (role, value) => {
    const key = resolvePaletteRoleKey(role);
    if (!key) {
      return false;
    }
    const normalized = normalizeHexColor(value);
    if (!normalized) {
      return false;
    }
    const current = getThemePaletteForMode(state.themeMode);
    if (current[key] === normalized) {
      return false;
    }
    state.themePalettes[state.themeMode] = { ...current, [key]: normalized };
    return true;
  };

  const setThemeMode = (mode) => {
    if (!AVAILABLE_MODES.includes(mode) || state.themeMode === mode) return;
    state.themeMode = mode;
    renderThemePaletteControls();
    applyColorTheme();
    updateModeButtons();
  };

  const initThemeControls = () => {
    renderThemePaletteControls();
    applyColorTheme(false);
    updateModeButtons();
    updateHolidayThemeToggle();
  };

  const persistMeasurementPreference = () => {
    const preference = state.measurementSystem;
    if (preference === lastPersistedMeasurement) return;
    try {
      localStorage.setItem(MEASUREMENT_STORAGE_KEY, preference);
      lastPersistedMeasurement = preference;
    } catch (error) {
      console.warn('Unable to persist measurement preference.', error);
    }
  };

  const updateMeasurementButtons = () => {
    if (!Array.isArray(elements.measurementToggleButtons)) return;
    elements.measurementToggleButtons.forEach((button) => {
      const system = button.dataset.measurement;
      const isActive = system === state.measurementSystem;
      button.classList.toggle('mode-toggle__button--active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  };

  const setMeasurementSystem = (system) => {
    if (!MEASUREMENT_SYSTEMS.includes(system) || state.measurementSystem === system) return;
    state.measurementSystem = system;
    persistMeasurementPreference();
    updateMeasurementButtons();
    renderApp();
  };

  const initMeasurementControls = () => {
    updateMeasurementButtons();
  };

  const normalizeText = (value) => String(value || '').toLowerCase();

  const roundToPrecision = (value, decimals) => {
    if (!Number.isFinite(value) || !Number.isInteger(decimals) || decimals < 0) {
      return value;
    }
    const factor = 10 ** decimals;
    return Math.round(value * factor) / factor;
  };

  const formatQuantity = (quantity) => {
    if (quantity === null || quantity === undefined) return '';
    const rounded = Math.round(quantity * 100) / 100;
    if (Number.isInteger(rounded)) {
      return String(rounded);
    }
    return rounded.toFixed(2).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
  };

  const convertMeasurement = (quantity, unit, targetSystem) => {
    if (!Number.isFinite(quantity)) {
      return { quantity, unit };
    }
    const normalizedUnit = typeof unit === 'string' ? unit.trim().toLowerCase() : '';
    if (!normalizedUnit) {
      return { quantity, unit };
    }
    const conversions = MEASUREMENT_CONVERSIONS[targetSystem] || {};
    const conversion = conversions[normalizedUnit];
    if (!conversion) {
      return { quantity, unit };
    }
    return {
      quantity: quantity * conversion.factor,
      unit: conversion.unit,
    };
  };

  const formatIngredientMeasurement = (quantity, unit) => {
    const normalizedUnit = typeof unit === 'string' ? unit.trim() : '';
    if (!Number.isFinite(quantity)) {
      return {
        quantityText: typeof quantity === 'string' ? quantity : '',
        unitText: normalizedUnit,
      };
    }
    let convertedQuantity = quantity;
    let convertedUnit = normalizedUnit;
    if (MEASUREMENT_SYSTEMS.includes(state.measurementSystem)) {
      const result = convertMeasurement(quantity, normalizedUnit, state.measurementSystem);
      convertedQuantity = Number.isFinite(result.quantity) ? result.quantity : quantity;
      convertedUnit = result.unit || normalizedUnit;
    }
    const finalUnit = typeof convertedUnit === 'string' ? convertedUnit.trim() : '';
    const precisionKey = finalUnit.toLowerCase();
    const hasPrecision = Object.prototype.hasOwnProperty.call(
      MEASUREMENT_DISPLAY_PRECISION,
      precisionKey,
    );
    const precision = hasPrecision ? MEASUREMENT_DISPLAY_PRECISION[precisionKey] : null;
    const adjustedQuantity =
      hasPrecision && Number.isFinite(precision)
        ? roundToPrecision(convertedQuantity, precision)
        : convertedQuantity;
    return {
      quantityText: formatQuantity(adjustedQuantity),
      unitText: finalUnit,
    };
  };

  const formatBirthday = (value) => {
    if (!isValidISODateString(value)) {
      return '';
    }
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
  };

  const formatAllergenLabel = (value) => {
    const text = String(value || '').trim();
    if (!text) return '';
    return text
      .split(/([\s/_-]+)/)
      .map((segment) => {
        if (!segment) return segment;
        if (!/[a-z0-9]/i.test(segment)) {
          if (/^_+$/.test(segment)) {
            return ' ';
          }
          return segment;
        }
        const lower = segment.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
      })
      .join('');
  };

  const getPantryEntry = (slug) => state.pantryInventory[slug] || { quantity: '', unit: DEFAULT_PANTRY_UNIT };

  const updatePantryEntry = (slug, patch) => {
    const existing = getPantryEntry(slug);
    const next = { ...existing, ...patch };
    const quantityValue = typeof next.quantity === 'string' ? next.quantity.trim() : next.quantity;
    const unitValue = typeof next.unit === 'string' ? next.unit.trim() : next.unit;
    const isQuantityEmpty = quantityValue === '' || quantityValue === null || quantityValue === undefined;
    const normalizedUnit = unitValue || DEFAULT_PANTRY_UNIT;
    if (isQuantityEmpty && normalizedUnit === DEFAULT_PANTRY_UNIT) {
      delete state.pantryInventory[slug];
    } else {
      state.pantryInventory[slug] = {
        quantity: isQuantityEmpty ? '' : quantityValue,
        unit: normalizedUnit,
      };
    }
    persistAppState();
    refreshSmartShopping();
  };

  const getRecipeForEntry = (entry) => {
    if (!entry || typeof entry !== 'object') {
      return null;
    }
    if (entry.recipeId && recipeLookupById.has(entry.recipeId)) {
      return recipeLookupById.get(entry.recipeId);
    }
    const title = typeof entry.title === 'string' ? entry.title.toLowerCase() : '';
    if (!title) {
      return null;
    }
    return recipeLookupByName.get(title) || null;
  };

  const createMacroBucket = () => {
    const bucket = { servings: 0 };
    MACRO_KEYS.forEach((key) => {
      bucket[key] = 0;
    });
    return bucket;
  };

  const accumulateMacroBucket = (bucket, recipe, count) => {
    if (!bucket || !recipe || !recipe.nutritionPerServing) {
      return;
    }
    const servings = Math.max(0, Number(count) || 0);
    if (!servings) {
      return;
    }
    bucket.servings += servings;
    MACRO_KEYS.forEach((macro) => {
      const perServing = Number(recipe.nutritionPerServing?.[macro]) || 0;
      bucket[macro] += perServing * servings;
    });
  };

  const calculateDailyMacroSummary = (isoDate) => {
    const summary = {
      overall: createMacroBucket(),
      members: new Map(),
      guests: createMacroBucket(),
    };
    const entries = getMealPlanEntries(isoDate);
    const knownMembers = new Map();
    state.familyMembers.forEach((member) => {
      if (member?.id) {
        knownMembers.set(member.id, member);
      }
    });
    entries.forEach((entry) => {
      const recipe = getRecipeForEntry(entry);
      // Published nutrition is for the original recipe, not a changed dish or ingredient batch.
      if (!recipe || !recipe.nutritionPerServing || recipe.makes || entry.recipeSwaps?.length || entry.swapReviewNeeded) {
        return;
      }
      const attendance = sanitizeMealPlanAttendance(entry.attendance ?? entry.servings);
      attendance.members.forEach((memberId) => {
        if (!knownMembers.has(memberId)) {
          return;
        }
        const bucket = summary.members.get(memberId) || createMacroBucket();
        accumulateMacroBucket(bucket, recipe, 1);
        summary.members.set(memberId, bucket);
      });
      if (attendance.guests > 0) {
        accumulateMacroBucket(summary.guests, recipe, attendance.guests);
      }
    });
    summary.members.forEach((bucket) => {
      MACRO_KEYS.forEach((macro) => {
        summary.overall[macro] += bucket[macro];
      });
      summary.overall.servings += bucket.servings;
    });
    MACRO_KEYS.forEach((macro) => {
      summary.overall[macro] += summary.guests[macro];
    });
    summary.overall.servings += summary.guests.servings;
    return summary;
  };

  const getMealPlanEntries = (isoDate) => {
    if (!isValidISODateString(isoDate)) {
      return [];
    }
    const entries = state.mealPlan[isoDate];
    return Array.isArray(entries) ? sortMealPlanEntries(entries) : [];
  };

  const ensureMealPlanSelection = () => {
    if (!isValidISODateString(state.mealPlanSelectedDate)) {
      state.mealPlanSelectedDate = getTodayIsoDate();
    }
    return state.mealPlanSelectedDate;
  };

  const setMealPlanSelectedDate = (isoDate) => {
    if (isValidISODateString(isoDate)) {
      state.mealPlanSelectedDate = isoDate;
    } else {
      state.mealPlanSelectedDate = getTodayIsoDate();
    }
    persistAppState();
  };

  const ensureMealPlanMacroSelection = (availableIds = []) => {
    const validIds = Array.isArray(availableIds)
      ? availableIds.filter((id) => typeof id === 'string' && id)
      : [];
    const current = typeof state.mealPlanMacroSelection === 'string'
      ? state.mealPlanMacroSelection
      : '';
    if (validIds.length && validIds.includes(current)) {
      return current;
    }
    const fallback = validIds[0] || 'overall';
    if (fallback && current !== fallback) {
      state.mealPlanMacroSelection = fallback;
      persistAppState();
    }
    return fallback;
  };

  const setMealPlanMacroSelection = (selection, options = {}) => {
    const { shouldPersist = true, shouldRender = true } = options;
    const sanitized = sanitizeMealPlanMacroSelection(selection, state.familyMembers);
    if (sanitized === state.mealPlanMacroSelection) {
      return sanitized;
    }
    state.mealPlanMacroSelection = sanitized;
    if (shouldPersist) {
      persistAppState();
    }
    if (shouldRender) {
      const iso = ensureMealPlanSelection();
      renderMealPlanSummary(iso);
    }
    return sanitized;
  };

  const addMealPlanEntry = (isoDate, type, title, time, metadata = {}) => {
    const dateKey = isValidISODateString(isoDate) ? isoDate : ensureMealPlanSelection();
    const normalizedTitle = typeof title === 'string' ? title.trim() : '';
    if (!normalizedTitle) {
      return false;
    }
    const entryType = mealPlanEntryTypeLookup.has(type) ? type : 'meal';
    const normalizedTime = normalizeMealPlanTime(time);
    const nextEntries = getMealPlanEntries(dateKey).slice();
    const entry = { id: createMealPlanEntryId(), type: entryType, title: normalizedTitle };
    if (normalizedTime) {
      entry.time = normalizedTime;
    }
    if (metadata && typeof metadata === 'object') {
      const { recipeId } = metadata;
      if (typeof recipeId === 'string' && recipeLookupById.has(recipeId)) {
        entry.recipeId = recipeId;
        if (recipeLookupById.get(recipeId)?.makes) {
          entry.batches = Math.min(99, Math.max(1, parseNonNegativeInteger(metadata.batches, 1)));
        }
        const swaps = storedRecipeSwaps(recipeLookupById.get(recipeId), metadata.recipeSwaps);
        if (swaps.length) entry.recipeSwaps = swaps.map(({ requiredSlug, substituteSlug }) => ({ requiredSlug, substituteSlug }));
      }
    }
    let attendance = sanitizeMealPlanAttendance(metadata?.attendance ?? metadata?.servings);
    if (!metadata?.attendance && !metadata?.servings && state.familyMembers.length) {
      attendance = {
        ...attendance,
        members: state.familyMembers.map((member) => member.id).filter(Boolean),
      };
    }
    entry.attendance = attendance;
    entry.servings = attendance;
    nextEntries.push(entry);
    state.mealPlan[dateKey] = sortMealPlanEntries(nextEntries);
    persistMealPlan();
    return true;
  };

  const removeMealPlanEntry = (isoDate, entryId) => {
    if (!isValidISODateString(isoDate) || typeof entryId !== 'string' || !entryId) {
      return;
    }
    const currentEntries = getMealPlanEntries(isoDate);
    if (!currentEntries.length) {
      return;
    }
    const filtered = currentEntries.filter((entry) => entry.id !== entryId);
    if (filtered.length) {
      state.mealPlan[isoDate] = sortMealPlanEntries(filtered);
    } else {
      delete state.mealPlan[isoDate];
    }
    persistMealPlan();
  };

  const updateMealPlanEntryAttendance = (isoDate, entryId, updater) => {
    if (!isValidISODateString(isoDate) || typeof entryId !== 'string' || !entryId) {
      return;
    }
    const entries = state.mealPlan[isoDate];
    if (!Array.isArray(entries)) {
      return;
    }
    const target = entries.find((entry) => entry.id === entryId);
    if (!target) {
      return;
    }
    const current = sanitizeMealPlanAttendance(target.attendance ?? target.servings);
    const updated = updater({ members: current.members.slice(), guests: current.guests }, target);
    if (!updated) {
      return;
    }
    const normalized = sanitizeMealPlanAttendance(updated);
    target.attendance = normalized;
    target.servings = normalized;
    state.mealPlan[isoDate] = sortMealPlanEntries(entries);
    persistMealPlan();
  };

  const toggleMealPlanEntryMember = (isoDate, entryId, memberId) => {
    if (typeof memberId !== 'string' || !memberId) {
      return;
    }
    updateMealPlanEntryAttendance(isoDate, entryId, (attendance, entry) => {
      const members = new Set(attendance.members);
      if (members.has(memberId)) {
        members.delete(memberId);
      } else {
        const member = state.familyMembers.find((candidate) => candidate.id === memberId);
        const recipe = getRecipeForEntry(entry);
        if (!member || getRecipeConflicts(recipe, member).length) return null;
        if ((entry.recipeSwaps?.length || entry.swapReviewNeeded)
          && !canUseSavedSwaps(recipe, storedRecipeSwaps(recipe, entry.recipeSwaps),
            getMemberConstraints([...members, memberId]))) return null;
        members.add(memberId);
      }
      return { ...attendance, members: Array.from(members) };
    });
  };

  const setMealPlanEntryGuests = (isoDate, entryId, guests) => {
    updateMealPlanEntryAttendance(isoDate, entryId, (attendance) => ({
      ...attendance,
      guests: Math.max(0, parseNonNegativeInteger(guests, 0)),
    }));
  };

  const cacheElements = () => {
    elements.viewToggleButtons = Array.from(document.querySelectorAll('[data-view-target]'));
    elements.primaryNav = document.getElementById('primary-nav');
    elements.primaryNavToggle = document.getElementById('primary-nav-toggle');
    elements.appLayout = document.getElementById('app-layout');
    elements.filterPanel = document.getElementById('filter-panel');
    elements.mealView = document.getElementById('meal-view');
    elements.kitchenView = document.getElementById('kitchen-view');
    elements.pantryView = document.getElementById('pantry-view');
    elements.mealPlanView = document.getElementById('meal-plan-view');
    elements.mealPlanCalendar = document.getElementById('meal-plan-calendar');
    elements.mealPlanSidebar = document.getElementById('meal-plan-sidebar');
    elements.mealPlanDayDetails = document.getElementById('meal-plan-day-details');
    elements.mealPlanSummary = document.getElementById('meal-plan-summary');
    elements.mealPlanSummaryTitle = document.getElementById('meal-plan-summary-title');
    elements.mealPlanMacros = document.getElementById('meal-plan-macros');
    elements.mealPlanViewHeader = document.querySelector('.meal-plan-view__header');
    elements.mealPlanViewLayout = document.querySelector('.meal-plan-view__layout');
    elements.mealPlanModeButtons = Array.from(
      document.querySelectorAll('[data-meal-plan-mode]'),
    );
    elements.mealPlanPeriod = document.getElementById('meal-plan-period');
    elements.mealPlanFamilyFilter = document.getElementById('meal-plan-family-filter');
    elements.mealPlanPrevButton = document.getElementById('meal-plan-prev');
    elements.mealPlanNextButton = document.getElementById('meal-plan-next');
    elements.mealGrid = document.getElementById('meal-grid');
    elements.kitchenList = document.getElementById('kitchen-list');
    elements.kitchenCount = document.getElementById('kitchen-count');
    elements.pantryGrid = document.getElementById('pantry-grid');
    elements.pantryCount = document.getElementById('pantry-count');
    elements.filterSearch = document.getElementById('filter-search');
    elements.resetButton = document.getElementById('reset-filters');
    elements.favoriteFilterToggle = document.getElementById('favorite-filter');
    elements.recipeFamilyFilter = document.getElementById('recipe-family-filter');
    elements.pantryOnlyToggle = document.getElementById('pantry-only-toggle');
    elements.substitutionToggle = document.getElementById('substitution-toggle');
    elements.recipeActionChip = document.getElementById('recipe-action-chip');
    elements.ingredientSection = document.getElementById('ingredient-section');
    elements.tagSection = document.getElementById('tag-section');
    elements.allergySection = document.getElementById('allergy-section');
    elements.equipmentSection = document.getElementById('equipment-section');
    elements.ingredientSummary = document.getElementById('ingredient-summary');
    elements.tagSummary = document.getElementById('tag-summary');
    elements.allergySummary = document.getElementById('allergy-summary');
    elements.equipmentSummary = document.getElementById('equipment-summary');
    elements.ingredientOptions = document.getElementById('ingredient-options');
    elements.tagOptions = document.getElementById('tag-options');
    elements.allergyOptions = document.getElementById('allergy-options');
    elements.equipmentOptions = document.getElementById('equipment-options');
    elements.themePaletteControls = document.getElementById('theme-palette');
    elements.themePaletteColorInputs = Array.from(
      document.querySelectorAll('#theme-palette .theme-color-control__picker'),
    );
    elements.themePaletteTextInputs = Array.from(
      document.querySelectorAll('#theme-palette .theme-color-control__value'),
    );
    elements.holidayThemeToggle = document.getElementById('holiday-theme-toggle');
    elements.holidayThemeSettings = document.getElementById('holiday-theme-settings');
    elements.holidayThemeStatus = document.getElementById('holiday-theme-status');
    if (elements.holidayThemeSettings) {
      elements.holidayThemeSettings.setAttribute('aria-expanded', 'false');
    }
    elements.modeToggleButtons = Array.from(
      document.querySelectorAll('#mode-toggle .mode-toggle__button'),
    );
    elements.measurementToggleButtons = Array.from(
      document.querySelectorAll('#measurement-toggle .mode-toggle__button'),
    );
    elements.familyButton = document.getElementById('family-button');
    elements.familyView = document.getElementById('family-view');
    elements.familyMemberList = document.getElementById('family-member-list');
    elements.familyAddButton = document.getElementById('family-add-member');
    elements.mealPlanDayModal = document.getElementById('meal-plan-day-modal');
    elements.mealPlanDayModalBackdrop = document.getElementById('meal-plan-day-modal-backdrop');
    elements.mealPlanDayModalClose = document.getElementById('meal-plan-day-modal-close');
    elements.mealPlanDayModalBody = document.getElementById('meal-plan-day-modal-body');
    elements.mealPlanDayModalTitle = document.getElementById('meal-plan-day-modal-title');
    elements.mealPlanDayModalSubtitle = document.getElementById('meal-plan-day-modal-subtitle');
    dayModalState.root = elements.mealPlanDayModal;
    dayModalState.backdrop = elements.mealPlanDayModalBackdrop;
    dayModalState.closeButton = elements.mealPlanDayModalClose;
    dayModalState.body = elements.mealPlanDayModalBody;
    dayModalState.title = elements.mealPlanDayModalTitle;
    dayModalState.subtitle = elements.mealPlanDayModalSubtitle;
  };

  const getMealFilterSelectedFamilyMemberIds = () => {
    const selections = state.mealFilters?.familyMembers;
    if (!Array.isArray(selections) || !selections.length) {
      return [];
    }
    return selections.filter((id) => typeof id === 'string' && id);
  };

  const getRecipeFamilyFilterSelections = () => {
    const availableMembers = Array.isArray(state.familyMembers) ? state.familyMembers : [];
    const lookup = new Map();
    availableMembers.forEach((member) => {
      if (member && member.id) {
        lookup.set(member.id, member);
      }
    });
    const ids = getMealFilterSelectedFamilyMemberIds();
    const members = [];
    const allergies = new Set();
    const diets = new Set();
    ids.forEach((id) => {
      const member = lookup.get(id);
      if (!member) return;
      members.push(member);
      (Array.isArray(member.allergies) ? member.allergies : []).forEach((allergy) => {
        const normalized = typeof allergy === 'string' ? allergy.trim() : '';
        if (normalized) {
          allergies.add(normalized);
        }
      });
      (Array.isArray(member.diets) ? member.diets : []).forEach((diet) => {
        const normalized = typeof diet === 'string' ? diet.trim() : '';
        if (normalized) {
          diets.add(normalized);
        }
      });
    });
    return { ids, members, allergies, diets };
  };

  const toggleMealFilterFamilyMember = (memberId) => {
    if (typeof memberId !== 'string' || !memberId) {
      return;
    }
    const current = new Set(getMealFilterSelectedFamilyMemberIds());
    if (current.has(memberId)) {
      current.delete(memberId);
    } else {
      current.add(memberId);
    }
    const filters = ensureMealFilters();
    filters.familyMembers = sanitizeMealFilterFamilyMembers(
      Array.from(current),
      state.familyMembers,
    );
    renderApp();
  };

  const populateCheckboxGroup = (view, container, options, field, config) => {
    let spanClassName;
    let labelFormatter;
    if (typeof config === 'string') {
      spanClassName = config;
    } else if (config && typeof config === 'object') {
      spanClassName = config.spanClassName;
      labelFormatter = config.labelFormatter;
    }
    if (!container) return;
    const registry = checkboxRegistry[view]?.[field];
    if (!registry) return;
    const filters =
      view === 'meals'
        ? ensureMealFilters()
        : view === 'kitchen'
          ? ensureKitchenFilters()
          : state.pantryFilters || getDefaultPantryFilters();
    const triStateConfig = view === 'meals' ? getTriStateConfig(field) : null;
    if (triStateConfig) {
      if (!Array.isArray(filters[triStateConfig.include])) {
        filters[triStateConfig.include] = [];
      }
      if (!Array.isArray(filters[triStateConfig.exclude])) {
        filters[triStateConfig.exclude] = [];
      }
    } else if (!Array.isArray(filters[field])) {
      filters[field] = [];
    }
    const familySelections =
      view === 'meals' && field === 'allergies' ? getRecipeFamilyFilterSelections() : null;
    const familyAllergies = familySelections ? familySelections.allergies : new Set();
    container.innerHTML = '';
    registry.clear();
    options.forEach((option) => {
      const displayLabel =
        typeof labelFormatter === 'function' ? labelFormatter(option) : option;
      if (triStateConfig) {
        const button = createTriStateButton(option, displayLabel, field, filters, () => renderApp());
        const labelSpan = button.querySelector('.filter-toggle__label');
        if (spanClassName && labelSpan) {
          labelSpan.classList.add(spanClassName);
        }
        const isFamilySelection = familyAllergies instanceof Set && familyAllergies.has(option);
        const defaultState = isFamilySelection ? 'exclude' : getTriStateState(filters, field, option);
        updateTriStateButtonState(button, defaultState);
        if (isFamilySelection) {
          button.disabled = true;
          button.classList.add('checkbox-option--locked');
          button.dataset.familySelection = 'true';
        } else {
          button.disabled = false;
          button.classList.remove('checkbox-option--locked');
          delete button.dataset.familySelection;
        }
        container.appendChild(button);
        registry.set(option, button);
      } else {
        const label = document.createElement('label');
        label.className = 'checkbox-option';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.value = option;
        input.checked = filters[field].includes(option);
        input.addEventListener('change', () => {
          const current = new Set(filters[field]);
          if (input.checked) {
            current.add(option);
          } else {
            current.delete(option);
          }
          filters[field] = Array.from(current);
          renderApp();
        });
        label.appendChild(input);
        const span = document.createElement('span');
        if (spanClassName) {
          span.className = spanClassName;
        }
        span.textContent = displayLabel;
        label.appendChild(span);
        container.appendChild(label);
        registry.set(option, input);
      }
    });
  };

  const populateGroupedTagOptions = (view, container, groups, field) => {
    if (!container) return;
    const registry = checkboxRegistry[view]?.[field];
    if (!registry) return;
    const filters =
      view === 'meals' ? ensureMealFilters() : state.pantryFilters || getDefaultPantryFilters();
    const triStateConfig = view === 'meals' ? getTriStateConfig(field) : null;
    if (triStateConfig) {
      if (!Array.isArray(filters[triStateConfig.include])) {
        filters[triStateConfig.include] = [];
      }
      if (!Array.isArray(filters[triStateConfig.exclude])) {
        filters[triStateConfig.exclude] = [];
      }
    } else if (!Array.isArray(filters[field])) {
      filters[field] = [];
    }
    const familySelections = view === 'meals' ? getRecipeFamilyFilterSelections() : null;
    const familyDiets = familySelections ? familySelections.diets : new Set();
    tagGroupSummaryRegistry[view] = [];
    container.innerHTML = '';
    registry.clear();
    container.classList.add('tag-groups');
    container.classList.remove('checkbox-grid');
    groups.forEach((group, index) => {
      if (!group.options.length) return;
      const optionValues = group.options.map((option) => option.value);
      let selectedCount = 0;
      if (triStateConfig) {
        const activeValues = new Set();
        const { include, exclude } = getTriStateSets(filters, field);
        optionValues.forEach((value) => {
          if (include.has(value) || exclude.has(value) || (familyDiets instanceof Set && familyDiets.has(value))) {
            activeValues.add(value);
          }
        });
        selectedCount = activeValues.size;
      } else {
        selectedCount = optionValues.reduce(
          (count, value) =>
            filters[field].includes(value) || (familyDiets instanceof Set && familyDiets.has(value))
              ? count + 1
              : count,
          0,
        );
      }
      const details = document.createElement('details');
      details.className = 'tag-group';
      const hasSelection = selectedCount > 0;
      details.open = hasSelection || index === 0;
      const summary = document.createElement('summary');
      summary.className = 'tag-group__summary';
      const labelSpan = document.createElement('span');
      labelSpan.className = 'tag-group__summary-label';
      labelSpan.textContent = group.label;
      summary.appendChild(labelSpan);
      const countBadge = document.createElement('span');
      countBadge.className = 'tag-group__summary-count';
      summary.appendChild(countBadge);
      const updateSelectionDisplay = (count) => {
        if (count > 0) {
          countBadge.textContent = `${count} selected`;
          countBadge.hidden = false;
          summary.setAttribute('aria-label', `${group.label} (${count} selected)`);
        } else {
          countBadge.textContent = '';
          countBadge.hidden = true;
          summary.setAttribute('aria-label', `${group.label} (no tags selected)`);
        }
      };
      updateSelectionDisplay(selectedCount);
      details.appendChild(summary);
      const optionGrid = document.createElement('div');
      optionGrid.className = 'checkbox-grid';
      const optionGridId = `tag-group-${view}-${group.id || index}-options`;
      optionGrid.id = optionGridId;
      summary.setAttribute('aria-controls', optionGridId);
      const applyExpandedState = () => {
        summary.setAttribute('aria-expanded', details.open ? 'true' : 'false');
      };
      details.addEventListener('toggle', applyExpandedState);
      applyExpandedState();
      group.options.forEach((option) => {
        if (triStateConfig) {
          const button = createTriStateButton(option.value, option.label, field, filters, () => renderApp());
          const isFamilySelection = familyDiets instanceof Set && familyDiets.has(option.value);
          const defaultState = isFamilySelection ? 'include' : getTriStateState(filters, field, option.value);
          updateTriStateButtonState(button, defaultState);
          if (isFamilySelection) {
            button.disabled = true;
            button.classList.add('checkbox-option--locked');
            button.dataset.familySelection = 'true';
          } else {
            button.disabled = false;
            button.classList.remove('checkbox-option--locked');
            delete button.dataset.familySelection;
          }
          optionGrid.appendChild(button);
          registry.set(option.value, button);
        } else {
          const label = document.createElement('label');
          label.className = 'checkbox-option';
          const input = document.createElement('input');
          input.type = 'checkbox';
          input.value = option.value;
          const isFamilySelection = familyDiets instanceof Set && familyDiets.has(option.value);
          input.checked = filters[field].includes(option.value) || isFamilySelection;
          input.disabled = isFamilySelection;
          input.addEventListener('change', () => {
            const current = new Set(filters[field]);
            if (input.checked) {
              current.add(option.value);
            } else {
              current.delete(option.value);
            }
            filters[field] = Array.from(current);
            renderApp();
          });
          if (isFamilySelection) {
            label.classList.add('checkbox-option--locked');
            label.dataset.familySelection = 'true';
            input.dataset.familySelection = 'true';
          } else {
            label.classList.remove('checkbox-option--locked');
            delete label.dataset.familySelection;
            delete input.dataset.familySelection;
          }
          label.appendChild(input);
          const span = document.createElement('span');
          span.textContent = option.label;
          label.appendChild(span);
          optionGrid.appendChild(label);
          registry.set(option.value, input);
        }
      });
      details.appendChild(optionGrid);
      container.appendChild(details);
      tagGroupSummaryRegistry[view].push({
        summary,
        countBadge,
        label: group.label,
        field,
        optionValues,
        updateSelectionDisplay,
        triState: Boolean(triStateConfig),
      });
    });
  };

  const populateIngredientFilters = (container, groups) => {
    if (!container) return;
    const registry = checkboxRegistry.meals?.ingredients;
    if (!registry) return;
    const filters = ensureMealFilters();
    if (!Array.isArray(filters.ingredients)) {
      filters.ingredients = [];
    }
    if (!Array.isArray(filters.ingredientsExcluded)) {
      filters.ingredientsExcluded = [];
    }
    container.innerHTML = '';
    registry.clear();
    container.classList.add('ingredient-groups');
    container.classList.remove('checkbox-grid');
    const flattenGroupOptions = (group) => {
      if (Array.isArray(group.sections)) {
        return group.sections.flatMap((section) =>
          Array.isArray(section.options) ? section.options : [],
        );
      }
      return Array.isArray(group.options) ? group.options : [];
    };

    const renderOption = (option, optionGrid) => {
      if (!option || !option.slug) return;
      const button = createTriStateButton(option.slug, option.label, 'ingredients', filters, () => renderApp());
      const defaultState = getTriStateState(filters, 'ingredients', option.slug);
      updateTriStateButtonState(button, defaultState);
      optionGrid.appendChild(button);
      registry.set(option.slug, button);
    };

    groups.forEach((group, index) => {
      const allOptions = flattenGroupOptions(group);
      if (!allOptions.length) return;
      const details = document.createElement('details');
      details.className = 'ingredient-group';
      const { include, exclude } = getTriStateSets(filters, 'ingredients');
      const hasSelection = allOptions.some((option) => include.has(option.slug) || exclude.has(option.slug));
      details.open = hasSelection || index < 2;
      const summary = document.createElement('summary');
      summary.className = 'ingredient-group__summary';
      summary.textContent = group.label;
      details.appendChild(summary);

      if (Array.isArray(group.sections) && group.sections.length) {
        const sectionsContainer = document.createElement('div');
        sectionsContainer.className = 'ingredient-group__options';
        group.sections.forEach((section) => {
          if (!section || !Array.isArray(section.options) || !section.options.length) {
            return;
          }
          const sectionWrapper = document.createElement('div');
          sectionWrapper.className = 'ingredient-group__section';
          if (section.label) {
            const sectionTitle = document.createElement('h4');
            sectionTitle.className = 'ingredient-group__section-title';
            sectionTitle.textContent = section.label;
            sectionWrapper.appendChild(sectionTitle);
          }
          const optionGrid = document.createElement('div');
          optionGrid.className = 'checkbox-grid';
          section.options.forEach((option) => renderOption(option, optionGrid));
          if (optionGrid.childNodes.length) {
            sectionWrapper.appendChild(optionGrid);
            sectionsContainer.appendChild(sectionWrapper);
          }
        });
        if (sectionsContainer.childNodes.length) {
          details.appendChild(sectionsContainer);
        }
      } else {
        const optionGrid = document.createElement('div');
        optionGrid.className = 'checkbox-grid';
        allOptions.forEach((option) => renderOption(option, optionGrid));
        if (optionGrid.childNodes.length) {
          details.appendChild(optionGrid);
        }
      }

    container.appendChild(details);
    });
  };

  const renderRecipeFamilyFilter = () => {
    const container = elements.recipeFamilyFilter;
    const dietMode = document.getElementById('family-diet-mode');
    if (dietMode) {
      dietMode.hidden = state.activeView !== 'meals' || !getRecipeFamilyFilterSelections().diets.size;
      dietMode.querySelectorAll('[data-family-diet-mode]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.familyDietMode === ensureMealFilters().familyDietMode));
      });
    }
    if (!container) return;
    const isMealsView = state.activeView === 'meals';
    const members = ensureFamilySanitized();
    if (!isMealsView || !members.length) {
      container.hidden = true;
      container.setAttribute('aria-hidden', 'true');
      container.innerHTML = '';
      delete container.dataset.filterActive;
      return;
    }
    container.hidden = false;
    container.removeAttribute('aria-hidden');
    container.innerHTML = '';
    const { ids } = getRecipeFamilyFilterSelections();
    if (ids.length) {
      container.dataset.filterActive = 'true';
    } else {
      delete container.dataset.filterActive;
    }
    const list = document.createElement('div');
    list.className = 'recipe-family-filter__list';
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'Filter recipes by family member');
    const selectedSet = new Set(ids);
    members.forEach((member) => {
      if (!member || !member.id) {
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'recipe-family-filter__button icon-btn';
      const isActive = selectedSet.has(member.id);
      if (isActive) {
        button.classList.add('recipe-family-filter__button--active');
      }
      button.textContent = member.icon || '👤';
      const labelText = `Filter recipes for ${member.name}`;
      button.title = labelText;
      button.setAttribute('aria-label', isActive ? `${labelText} (active)` : labelText);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      button.addEventListener('click', () => {
        toggleMealFilterFamilyMember(member.id);
      });
      list.appendChild(button);
    });
    container.appendChild(list);
  };

  const configureFilterPanel = () => {
    const view = state.activeView;
    if (view === 'meal-plan' || view === 'family') {
      configuredFilterView = view;
      renderRecipeFamilyFilter();
      if (elements.pantryOnlyToggle) {
        elements.pantryOnlyToggle.hidden = true;
        elements.pantryOnlyToggle.disabled = true;
        elements.pantryOnlyToggle.setAttribute('aria-hidden', 'true');
      }
      if (elements.substitutionToggle) {
        elements.substitutionToggle.hidden = true;
        elements.substitutionToggle.disabled = true;
        elements.substitutionToggle.setAttribute('aria-hidden', 'true');
      }
      if (elements.favoriteFilterToggle) {
        elements.favoriteFilterToggle.hidden = true;
        elements.favoriteFilterToggle.disabled = true;
        elements.favoriteFilterToggle.setAttribute('aria-hidden', 'true');
      }
      return;
    }
    renderRecipeFamilyFilter();
    if (configuredFilterView === view) {
      syncFilterControls();
      return;
    }
    configuredFilterView = view;
    const isMealsView = view === 'meals';
    const isKitchenView = view === 'kitchen';
    const isPantryView = view === 'pantry';
    if (elements.pantryOnlyToggle) {
      if (isMealsView) {
        elements.pantryOnlyToggle.hidden = false;
        elements.pantryOnlyToggle.disabled = false;
        elements.pantryOnlyToggle.removeAttribute('aria-hidden');
      } else {
        elements.pantryOnlyToggle.hidden = true;
        elements.pantryOnlyToggle.disabled = true;
        elements.pantryOnlyToggle.setAttribute('aria-hidden', 'true');
      }
    }
    if (elements.substitutionToggle) {
      if (isMealsView) {
        elements.substitutionToggle.hidden = false;
        elements.substitutionToggle.disabled = false;
        elements.substitutionToggle.removeAttribute('aria-hidden');
      } else {
        elements.substitutionToggle.hidden = true;
        elements.substitutionToggle.disabled = true;
        elements.substitutionToggle.setAttribute('aria-hidden', 'true');
      }
    }
    if (elements.recipeActionChip) {
      if (isMealsView) {
        elements.recipeActionChip.hidden = false;
        elements.recipeActionChip.removeAttribute('aria-hidden');
      } else {
        elements.recipeActionChip.hidden = true;
        elements.recipeActionChip.setAttribute('aria-hidden', 'true');
      }
    }
    if (elements.filterSearch) {
      const searchPlaceholder = isMealsView
        ? 'Search by name, description, or tag'
        : isKitchenView
          ? 'Search equipment by name'
          : 'Search by ingredient name, slug, or tag';
      const searchLabel = isMealsView
        ? 'Search recipes'
        : isKitchenView
          ? 'Search kitchen equipment'
          : 'Search pantry';
      elements.filterSearch.placeholder = searchPlaceholder;
      elements.filterSearch.setAttribute('aria-label', searchLabel);
    }

    if (elements.ingredientSummary) {
      elements.ingredientSummary.textContent =
        isMealsView ? 'Ingredients' : (isPantryView || isKitchenView ? 'Categories' : '');
    }
    if (elements.tagSummary) {
      elements.tagSummary.textContent = isKitchenView ? '' : 'Tags';
    }
    if (elements.allergySummary) {
      if (isMealsView) {
        elements.allergySummary.textContent = 'Allergens';
      } else if (isPantryView) {
        elements.allergySummary.textContent = 'Allergens';
      } else {
        elements.allergySummary.textContent = '';
      }
    }
    if (elements.equipmentSummary) {
      elements.equipmentSummary.textContent = isMealsView ? 'Equipment' : '';
    }

    if (elements.equipmentSection) {
      elements.equipmentSection.hidden = !isMealsView;
    }

    if (elements.ingredientSection) {
      elements.ingredientSection.hidden = !isMealsView && !isPantryView && !isKitchenView;
    }
    if (elements.tagSection) {
      elements.tagSection.hidden = !isMealsView && !isPantryView;
    }
    if (elements.allergySection) {
      elements.allergySection.hidden = !isMealsView && !isPantryView;
    }

    if (elements.favoriteFilterToggle) {
      if (isMealsView) {
        elements.favoriteFilterToggle.hidden = false;
        elements.favoriteFilterToggle.disabled = false;
        elements.favoriteFilterToggle.removeAttribute('aria-hidden');
      } else {
        elements.favoriteFilterToggle.hidden = true;
        elements.favoriteFilterToggle.disabled = true;
        elements.favoriteFilterToggle.setAttribute('aria-hidden', 'true');
      }
    }

    if (isMealsView) {
      if (elements.ingredientOptions) {
        elements.ingredientOptions.classList.remove('ingredient-groups');
        elements.ingredientOptions.classList.add('checkbox-grid');
      }
      populateCheckboxGroup('meals', elements.ingredientOptions, ingredientCategoryOptions, 'categories');
      populateGroupedTagOptions('meals', elements.tagOptions, mealTagGroups, 'tags');
      populateCheckboxGroup('meals', elements.allergyOptions, allergyOptions, 'allergies', {
        labelFormatter: formatAllergenLabel,
      });
      populateCheckboxGroup('meals', elements.equipmentOptions, equipmentOptions, 'equipment', {
        labelFormatter: (token) => equipmentIndex.byToken.get(token)?.name || token,
      });
    } else if (isPantryView) {
      if (elements.ingredientOptions) {
        elements.ingredientOptions.classList.remove('ingredient-groups');
        elements.ingredientOptions.classList.add('checkbox-grid');
      }
      if (elements.tagOptions) {
        elements.tagOptions.classList.remove('tag-groups');
        elements.tagOptions.classList.add('checkbox-grid');
      }
      tagGroupSummaryRegistry.pantry = [];
      populateCheckboxGroup('pantry', elements.ingredientOptions, ingredientCategoryOptions, 'categories');
      populateCheckboxGroup('pantry', elements.tagOptions, pantryTagOptions, 'tags');
      populateCheckboxGroup(
        'pantry',
        elements.allergyOptions,
        pantryAllergenOptions,
        'allergens',
        { labelFormatter: formatAllergenLabel },
      );
      if (elements.equipmentOptions) {
        elements.equipmentOptions.innerHTML = '';
      }
    } else if (isKitchenView) {
      if (elements.ingredientOptions) {
        elements.ingredientOptions.classList.remove('ingredient-groups');
        elements.ingredientOptions.classList.add('checkbox-grid');
      }
      populateCheckboxGroup('kitchen', elements.ingredientOptions, equipmentCategoryOptions, 'categories');
      if (elements.tagOptions) elements.tagOptions.innerHTML = '';
      if (elements.allergyOptions) elements.allergyOptions.innerHTML = '';
      if (elements.equipmentOptions) elements.equipmentOptions.innerHTML = '';
    } else {
      if (elements.ingredientOptions) {
        elements.ingredientOptions.innerHTML = '';
        elements.ingredientOptions.classList.remove('ingredient-groups');
        elements.ingredientOptions.classList.remove('checkbox-grid');
      }
      if (elements.tagOptions) {
        elements.tagOptions.innerHTML = '';
        elements.tagOptions.classList.remove('tag-groups');
        elements.tagOptions.classList.remove('checkbox-grid');
      }
      if (elements.allergyOptions) {
        elements.allergyOptions.innerHTML = '';
      }
    }

    syncFilterControls();
  };

  const syncFilterControls = () => {
    if (!elements.filterSearch) return;
    const filters = getActiveFilters();
    const isMealsView = state.activeView === 'meals';
    const familySelections = isMealsView ? getRecipeFamilyFilterSelections() : null;
    const familyAllergies = familySelections ? familySelections.allergies : new Set();
    const familyDiets = familySelections ? familySelections.diets : new Set();
    const searchValue = filters && typeof filters.search === 'string' ? filters.search : '';
    elements.filterSearch.value = searchValue;
    if (elements.favoriteFilterToggle) {
      const favoritesOnly = isMealsView && Boolean(filters.favoritesOnly);
      elements.favoriteFilterToggle.setAttribute('aria-pressed', favoritesOnly ? 'true' : 'false');
      elements.favoriteFilterToggle.classList.toggle('favorite-filter--active', favoritesOnly);
      const favoriteCount = state.favoriteRecipes.size;
      const titleText = favoritesOnly
        ? favoriteCount
          ? `Showing ${favoriteCount} favorite${favoriteCount === 1 ? '' : 's'}`
          : 'Showing favorite recipes only'
        : favoriteCount
          ? `Filter to ${favoriteCount} favorite${favoriteCount === 1 ? '' : 's'}`
          : 'Filter by favorite recipes';
      elements.favoriteFilterToggle.setAttribute('title', titleText);
      elements.favoriteFilterToggle.setAttribute('aria-label', titleText);
    }
    if (elements.pantryOnlyToggle) {
      if (isMealsView) {
        const pantryOnly = Boolean(filters.pantryOnly);
        elements.pantryOnlyToggle.hidden = false;
        elements.pantryOnlyToggle.disabled = false;
        elements.pantryOnlyToggle.classList.toggle('pantry-only-filter--active', pantryOnly);
        elements.pantryOnlyToggle.setAttribute('aria-pressed', pantryOnly ? 'true' : 'false');
        const label = elements.pantryOnlyToggle.querySelector('.pantry-only-filter__label');
        if (label) {
          label.textContent = 'Pantry';
        }
        const title = pantryOnly
          ? 'Pantry filter on: showing only recipes you can make from your pantry'
          : 'Pantry filter off: include all recipes';
        elements.pantryOnlyToggle.setAttribute('title', title);
        elements.pantryOnlyToggle.setAttribute('aria-label', title);
      } else {
        elements.pantryOnlyToggle.hidden = true;
        elements.pantryOnlyToggle.disabled = true;
      }
    }
    if (elements.substitutionToggle) {
      if (isMealsView) {
        const substitutionsAllowed = Boolean(filters.substitutionsAllowed);
        elements.substitutionToggle.hidden = false;
        elements.substitutionToggle.disabled = false;
        elements.substitutionToggle.classList.toggle(
          'substitution-toggle--active',
          substitutionsAllowed,
        );
        elements.substitutionToggle.setAttribute('aria-pressed', substitutionsAllowed ? 'true' : 'false');
        const substitutionTitle = substitutionsAllowed
          ? 'Pantry swaps on: use measured, reviewed alternatives when stocked'
          : 'Pantry swaps off: only apply swaps chosen by the family diet view';
        elements.substitutionToggle.setAttribute('title', substitutionTitle);
        elements.substitutionToggle.setAttribute('aria-label', substitutionTitle);
      } else {
        elements.substitutionToggle.hidden = true;
        elements.substitutionToggle.disabled = true;
      }
    }
    const registry = checkboxRegistry[state.activeView];
    if (!registry) return;
    Object.entries(registry).forEach(([field, map]) => {
      map.forEach((control, option) => {
        const isFamilySelection =
          isMealsView
          && ((field === 'allergies' && familyAllergies.has(option))
            || (field === 'tags' && familyDiets.has(option)));
        if (control instanceof HTMLButtonElement) {
          let targetState = getTriStateState(filters, field, option);
          if (isFamilySelection) {
            targetState = field === 'allergies' ? 'exclude' : 'include';
          }
          updateTriStateButtonState(control, targetState);
          control.disabled = Boolean(isFamilySelection);
          if (isFamilySelection) {
            control.classList.add('checkbox-option--locked');
            control.dataset.familySelection = 'true';
          } else {
            control.classList.remove('checkbox-option--locked');
            delete control.dataset.familySelection;
          }
        } else if (control instanceof HTMLInputElement) {
          const selected = Array.isArray(filters[field]) ? filters[field] : [];
          control.checked = selected.includes(option) || isFamilySelection;
          control.disabled = Boolean(isFamilySelection);
          const label = control.parentElement instanceof HTMLElement ? control.parentElement : null;
          if (label && label.classList.contains('checkbox-option')) {
            if (isFamilySelection) {
              label.classList.add('checkbox-option--locked');
              label.dataset.familySelection = 'true';
              control.dataset.familySelection = 'true';
            } else {
              label.classList.remove('checkbox-option--locked');
              delete label.dataset.familySelection;
              delete control.dataset.familySelection;
            }
          }
        }
      });
    });
    const summaryEntries = tagGroupSummaryRegistry[state.activeView];
    if (Array.isArray(summaryEntries)) {
      summaryEntries.forEach((entry) => {
        if (!entry) return;
        let selectedCount = 0;
        if (entry.triState) {
          const activeValues = new Set();
          const { include, exclude } = getTriStateSets(filters, entry.field);
          entry.optionValues.forEach((value) => {
            if (include.has(value) || exclude.has(value)) {
              activeValues.add(value);
            }
            if (
              isMealsView
              && entry.field === 'tags'
              && familyDiets instanceof Set
              && familyDiets.has(value)
            ) {
              activeValues.add(value);
            }
          });
          selectedCount = activeValues.size;
        } else {
          const selectedValues = Array.isArray(filters[entry.field]) ? filters[entry.field] : [];
          selectedCount = entry.optionValues.reduce(
            (count, value) =>
              selectedValues.includes(value)
                || (isMealsView && entry.field === 'tags' && familyDiets.has(value))
                ? count + 1
                : count,
            0,
          );
        }
        if (typeof entry.updateSelectionDisplay === 'function') {
          entry.updateSelectionDisplay(selectedCount);
        } else if (entry.countBadge && entry.summary) {
          if (selectedCount > 0) {
            entry.countBadge.textContent = `${selectedCount} selected`;
            entry.countBadge.hidden = false;
            entry.summary.setAttribute('aria-label', `${entry.label} (${selectedCount} selected)`);
          } else {
            entry.countBadge.textContent = '';
            entry.countBadge.hidden = true;
            entry.summary.setAttribute('aria-label', `${entry.label} (no tags selected)`);
          }
        }
      });
    }
  };

  const formatMealPlanLongDate = (date) =>
    date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  const getOrdinalSuffix = (value) => {
    const remainderTen = value % 10;
    const remainderHundred = value % 100;
    if (remainderTen === 1 && remainderHundred !== 11) return 'st';
    if (remainderTen === 2 && remainderHundred !== 12) return 'nd';
    if (remainderTen === 3 && remainderHundred !== 13) return 'rd';
    return 'th';
  };

  const formatMealPlanSummaryHeading = (date, entryCount) => {
    if (!(date instanceof Date) || Number.isNaN(date.valueOf())) {
      return 'Daily Summary';
    }
    const monthLabel = date.toLocaleDateString(undefined, { month: 'long' });
    const day = date.getDate();
    const suffix = getOrdinalSuffix(day);
    const total = Number.isFinite(entryCount) ? entryCount : 0;
    const mealLabel = total === 1 ? 'Meal' : 'Meals';
    return `${monthLabel} ${day}${suffix} Summary - ${total} ${mealLabel}`;
  };

  const formatMealPlanMonthLabel = (date) =>
    date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  const formatMealPlanWeekLabel = (date) => {
    const start = getStartOfWeek(date);
    const end = getEndOfWeek(date);
    const sameYear = start.getFullYear() === end.getFullYear();
    const sameMonth = sameYear && start.getMonth() === end.getMonth();
    if (sameMonth) {
      const monthName = start.toLocaleDateString(undefined, { month: 'long' });
      return `${monthName} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`;
    }
    const startOptions = { month: 'short', day: 'numeric' };
    const endOptions = { month: 'short', day: 'numeric', year: 'numeric' };
    if (!sameYear) {
      startOptions.year = 'numeric';
    }
    const startLabel = start.toLocaleDateString(undefined, startOptions);
    const endLabel = end.toLocaleDateString(undefined, endOptions);
    return `${startLabel} – ${endLabel}`;
  };

  const createMealPlanDayNamesRow = () => {
    const row = document.createElement('div');
    row.className = 'meal-plan-calendar__day-names';
    for (let offset = 0; offset < 7; offset += 1) {
      const dayIndex = (MEAL_PLAN_WEEK_START + offset) % 7;
      const label = MEAL_PLAN_DAY_NAMES[dayIndex] || '';
      const cell = document.createElement('div');
      cell.className = 'meal-plan-calendar__day-name';
      cell.textContent = label.slice(0, 3);
      cell.title = label;
      row.appendChild(cell);
    }
    return row;
  };

  const createMealPlanCalendarEntry = (entry) => {
    const normalizedType = mealPlanEntryTypeLookup.has(entry.type) ? entry.type : 'meal';
    const typeLabel = mealPlanEntryTypeLookup.get(normalizedType) || 'Meal';
    const wrapper = document.createElement('div');
    wrapper.className = 'meal-plan-calendar__entry';
    const typeBadge = document.createElement('span');
    typeBadge.className = `meal-plan-calendar__entry-type meal-plan-calendar__entry-type--${normalizedType}`;
    typeBadge.textContent = typeLabel.charAt(0).toUpperCase();
    typeBadge.title = typeLabel;
    wrapper.appendChild(typeBadge);
    const timeLabel = formatMealPlanTime(entry.time);
    if (timeLabel) {
      const time = document.createElement('span');
      time.className = 'meal-plan-calendar__entry-time';
      time.textContent = timeLabel;
      wrapper.appendChild(time);
    }
    const title = document.createElement('span');
    title.className = 'meal-plan-calendar__entry-title';
    title.textContent = entry.title;
    wrapper.appendChild(title);
    applyMealPlanFilterToElement(wrapper, entry);
    return wrapper;
  };

  const createMealPlanEntryElement = (entry, options = {}) => {
    const { showRemove = false, dateKey, showMeta = true } = options;
    const normalizedType = mealPlanEntryTypeLookup.has(entry.type) ? entry.type : 'meal';
    const typeLabel = mealPlanEntryTypeLookup.get(normalizedType) || 'Meal';
    const article = document.createElement('article');
    article.className = 'meal-plan-entry';
    const main = document.createElement('div');
    main.className = 'meal-plan-entry__main';
    const badge = document.createElement('span');
    badge.className = `meal-plan-entry__type meal-plan-entry__type--${normalizedType}`;
    badge.textContent = typeLabel.charAt(0).toUpperCase();
    badge.title = typeLabel;
    main.appendChild(badge);
    const content = document.createElement('div');
    content.className = 'meal-plan-entry__content';
    const title = document.createElement('p');
    title.className = 'meal-plan-entry__title';
    title.textContent = entry.title;
    content.appendChild(title);
    const timeLabel = formatMealPlanTime(entry.time);
    if (timeLabel) {
      const time = document.createElement('p');
      time.className = 'meal-plan-entry__time';
      time.textContent = timeLabel;
      content.appendChild(time);
    }
    if (showMeta) {
      const meta = document.createElement('p');
      meta.className = 'meal-plan-entry__meta';
      meta.textContent = typeLabel;
      content.appendChild(meta);
    }
    main.appendChild(content);
    article.appendChild(main);
    if (showRemove && dateKey) {
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'meal-plan-entry__remove';
      removeButton.dataset.removeEntry = entry.id;
      removeButton.dataset.entryDate = dateKey;
      removeButton.textContent = 'Remove';
      main.appendChild(removeButton);
    }
    applyMealPlanFilterToElement(article, entry);
    return article;
  };

  const appendEntryAttendanceControls = (article, entry, dateKey) => {
    if (!(article instanceof HTMLElement) || !entry || !dateKey) {
      return;
    }
    const attendance = sanitizeMealPlanAttendance(entry.attendance ?? entry.servings);
    const controls = document.createElement('div');
    controls.className = 'meal-plan-entry__attendance';

    const memberList = document.createElement('div');
    memberList.className = 'meal-plan-entry__members';
    const recipe = getRecipeForEntry(entry);
    const dislikes = readFamilyDislikes();
    const savedSwaps = storedRecipeSwaps(recipe, entry.recipeSwaps);
    const conflictingAttendees = [];
    if (entry.swapReviewNeeded || (savedSwaps.length && !canUseSavedSwaps(recipe, savedSwaps, getMemberConstraints(attendance.members)))) {
      const note = document.createElement('p');
      note.className = 'schedule-dialog__dislike-warning';
      note.textContent = 'Review the saved swaps for the selected attendees before cooking.';
      controls.appendChild(note);
    } else if (savedSwaps.length) {
      const note = document.createElement('p');
      note.textContent = `Planned swaps: ${savedSwaps.map(describeSwap).join('; ')}.`;
      controls.appendChild(note);
    }
    state.familyMembers.forEach((member) => {
      if (!member || !member.id) {
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'meal-plan-entry__member';
      button.dataset.entryId = entry.id;
      button.dataset.entryDate = dateKey;
      button.dataset.entryMember = member.id;
      button.title = member.name;
      button.textContent = member.icon || '👤';
      const active = attendance.members.includes(member.id);
      const reasons = getRecipeConflicts(recipe, { ...member, dislikeTokens: getMemberDislikes(member, dislikes) });
      if (!active && (savedSwaps.length || entry.swapReviewNeeded)
        && !canUseSavedSwaps(recipe, savedSwaps, getMemberConstraints([...attendance.members, member.id]))) {
        reasons.push('saved swap requires review');
      }
      const conflict = reasons.length > 0;
      const conflictType = reasons.some((reason) => reason.startsWith('allergy:')) ? 'allergy'
        : reasons.includes('dislike') ? 'dislike' : 'swap';
      button.setAttribute('aria-label', conflict ? `${member.name} (${conflictType} conflict)` : member.name);
      button.setAttribute('aria-pressed', String(active));
      if (active) {
        button.classList.add('meal-plan-entry__member--active');
        if (conflict) conflictingAttendees.push({ name: member.name, reasons, conflictType });
      } else if (conflict) {
        button.disabled = true;
        button.title = `${member.name}: ${reasons.join(', ')}`;
      }
      memberList.appendChild(button);
    });
    if (memberList.childElementCount) {
      controls.appendChild(memberList);
    } else {
      const empty = document.createElement('p');
      empty.className = 'meal-plan-entry__no-members';
      empty.textContent = 'Add family members to assign meals.';
      controls.appendChild(empty);
    }

    const guestField = document.createElement('label');
    guestField.className = 'meal-plan-entry__guest-field';
    guestField.setAttribute('for', `meal-plan-guests-${entry.id}`);
    const guestLabel = document.createElement('span');
    guestLabel.className = 'meal-plan-entry__guest-label';
    guestLabel.textContent = 'Guests';
    const guestInput = document.createElement('input');
    guestInput.type = 'number';
    guestInput.min = '0';
    guestInput.step = '1';
    guestInput.id = `meal-plan-guests-${entry.id}`;
    guestInput.className = 'meal-plan-entry__guest-input';
    guestInput.value = String(attendance.guests || 0);
    guestInput.dataset.entryId = entry.id;
    guestInput.dataset.entryDate = dateKey;
    guestInput.dataset.entryGuests = 'true';
    guestField.appendChild(guestLabel);
    guestField.appendChild(guestInput);
    controls.appendChild(guestField);

    if (conflictingAttendees.length) {
      const warning = document.createElement('p');
      warning.className = 'schedule-dialog__dislike-warning';
      const allergy = conflictingAttendees.some(({ conflictType }) => conflictType === 'allergy');
      const names = conflictingAttendees.map(({ name, reasons }) => allergy ? `${name} (${reasons.join(', ')})` : name);
      warning.textContent = `${allergy ? 'Food' : 'Dislike'} conflict for ${names.join(', ')}.`;
      controls.appendChild(warning);
    }
    article.appendChild(controls);
  };

  const ensureMealPlanMemberFilter = () => {
    const previous = JSON.stringify(state.mealPlanMemberFilter || []);
    const sanitized = sanitizeMealPlanMemberFilter(state.mealPlanMemberFilter);
    const next = JSON.stringify(sanitized);
    if (next !== previous) {
      state.mealPlanMemberFilter = sanitized;
      persistAppState();
    }
    return sanitized;
  };

  const doesEntryMatchMemberFilter = (entry, memberFilter) => {
    const activeFilter = Array.isArray(memberFilter)
      ? memberFilter
      : Array.isArray(state.mealPlanMemberFilter)
        ? state.mealPlanMemberFilter
        : [];
    if (!entry || !activeFilter.length) {
      return true;
    }
    const attendance = sanitizeMealPlanAttendance(entry.attendance ?? entry.servings);
    if (!attendance.members.length) {
      return false;
    }
    return attendance.members.some((memberId) => activeFilter.includes(memberId));
  };

  const applyMealPlanFilterToElement = (element, entry, memberFilter) => {
    if (!(element instanceof HTMLElement)) {
      return;
    }
    const activeFilter = Array.isArray(memberFilter)
      ? memberFilter
      : Array.isArray(state.mealPlanMemberFilter)
        ? state.mealPlanMemberFilter
        : [];
    const shouldDim =
      activeFilter.length > 0 && !doesEntryMatchMemberFilter(entry, activeFilter);
    element.classList.toggle('meal-plan-item--dimmed', shouldDim);
  };

  const setMealPlanMemberFilter = (memberIds) => {
    const sanitized = sanitizeMealPlanMemberFilter(memberIds);
    const previous = JSON.stringify(state.mealPlanMemberFilter || []);
    const next = JSON.stringify(sanitized);
    if (previous === next) {
      return false;
    }
    state.mealPlanMemberFilter = sanitized;
    persistAppState();
    return true;
  };

  const toggleMealPlanMemberFilter = (memberId) => {
    if (typeof memberId !== 'string' || !memberId) {
      return;
    }
    const current = new Set(ensureMealPlanMemberFilter());
    if (current.has(memberId)) {
      current.delete(memberId);
    } else {
      current.add(memberId);
    }
    const changed = setMealPlanMemberFilter(Array.from(current));
    if (changed) {
      renderMealPlan();
    }
  };

  const createMealPlanCalendarCell = (date, options = {}) => {
    const iso = toISODateString(date);
    const today = getStartOfDay(new Date());
    const todayIso = toISODateString(today);
    const sourceEntries = Array.isArray(options.entries)
      ? options.entries
      : getMealPlanEntries(iso);
    const entries = sortMealPlanEntries(sourceEntries);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'meal-plan-calendar__cell';
    if (options.isCurrentMonth === false) {
      button.classList.add('meal-plan-calendar__cell--muted');
    }
    const isToday = iso === todayIso;
    const isSelected = iso === state.mealPlanSelectedDate;
    const isPast = date < today;
    if (isToday) {
      button.classList.add('meal-plan-calendar__cell--today');
    }
    if (isSelected) {
      button.classList.add('meal-plan-calendar__cell--selected');
      button.setAttribute('aria-current', 'date');
    } else if (isToday) {
      button.setAttribute('aria-current', 'date');
    }
    if (isPast && !isToday && !isSelected) {
      button.classList.add('meal-plan-calendar__cell--past');
    }
    if (isSelected && !isToday) {
      button.classList.add('meal-plan-calendar__cell--selected-outline');
    }
    if (entries.length) {
      button.classList.add('meal-plan-calendar__cell--has-entries');
    }
    const holidayLabels = getHolidayLabelsForDate(date);
    if (holidayLabels.length) {
      button.classList.add('meal-plan-calendar__cell--holiday');
    }
    const descriptiveLabel = `${formatMealPlanLongDate(date)}${holidayLabels.length
      ? `, ${holidayLabels.join(' and ')}`
      : ''}${entries.length
      ? `, ${entries.length} planned ${entries.length === 1 ? 'item' : 'items'}`
      : ', no planned items'}`;
    button.setAttribute('aria-label', descriptiveLabel);
    button.dataset.date = iso;
    button.addEventListener('click', () => {
      const shouldOpenModal = state.mealPlanViewMode !== 'day';
      if (state.mealPlanSelectedDate !== iso) {
        setMealPlanSelectedDate(iso);
        renderMealPlan();
      }
      if (shouldOpenModal) {
        openMealPlanDayModal(iso);
      }
    });
    const dateContainer = document.createElement('div');
    dateContainer.className = 'meal-plan-calendar__date';
    const number = document.createElement('span');
    number.className = 'meal-plan-calendar__date-number';
    number.textContent = String(date.getDate());
    dateContainer.appendChild(number);
    if (holidayLabels.length) {
      const holiday = document.createElement('span');
      holiday.className = 'meal-plan-calendar__holiday';
      holiday.textContent = holidayLabels.join(' • ');
      dateContainer.appendChild(holiday);
    }
    button.appendChild(dateContainer);
    const list = document.createElement('div');
    list.className = 'meal-plan-calendar__entries';
    const maxEntries = typeof options.maxEntries === 'number' ? options.maxEntries : 3;
    entries.slice(0, maxEntries).forEach((entry) => {
      list.appendChild(createMealPlanCalendarEntry(entry));
    });
    if (entries.length > maxEntries) {
      const more = document.createElement('span');
      more.className = 'meal-plan-calendar__more';
      more.textContent = `+${entries.length - maxEntries} more`;
      list.appendChild(more);
    }
    button.appendChild(list);
    return button;
  };

  const renderMealPlanFamilyFilter = (memberFilter = ensureMealPlanMemberFilter()) => {
    if (!elements.mealPlanFamilyFilter) {
      return;
    }
    const container = elements.mealPlanFamilyFilter;
    const members = ensureFamilySanitized();
    container.innerHTML = '';
    if (!members.length) {
      container.hidden = true;
      container.removeAttribute('data-filter-active');
      return;
    }
    container.hidden = false;
    if (memberFilter.length) {
      container.dataset.filterActive = 'true';
    } else {
      delete container.dataset.filterActive;
    }
    const label = document.createElement('span');
    label.className = 'meal-plan-family-filter__label';
    label.textContent = 'Family';
    container.appendChild(label);
    const list = document.createElement('div');
    list.className = 'meal-plan-family-filter__list';
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'Filter meal plan by family member');
    members.forEach((member) => {
      if (!member || !member.id) {
        return;
      }
      const isActive = memberFilter.includes(member.id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'meal-plan-family-filter__button';
      if (isActive) {
        button.classList.add('meal-plan-family-filter__button--active');
      }
      button.textContent = member.icon || '👤';
      const labelText = `Filter meals for ${member.name}`;
      button.title = labelText;
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      button.setAttribute('aria-label', isActive ? `${labelText} (active)` : labelText);
      button.addEventListener('click', () => {
        toggleMealPlanMemberFilter(member.id);
      });
      list.appendChild(button);
    });
    container.appendChild(list);
  };

  const renderMealPlanMonthView = (selectedDate) => {
    const container = document.createElement('div');
    container.className = 'meal-plan-calendar__month';
    container.appendChild(createMealPlanDayNamesRow());
    const monthStart = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    const monthEnd = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
    let cursor = getStartOfWeek(monthStart);
    const gridEnd = getEndOfWeek(monthEnd);
    while (cursor <= gridEnd) {
      const weekRow = document.createElement('div');
      weekRow.className = 'meal-plan-calendar__week';
      for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
        const currentDate = new Date(cursor);
        const iso = toISODateString(currentDate);
        weekRow.appendChild(
          createMealPlanCalendarCell(currentDate, {
            isCurrentMonth: currentDate.getMonth() === selectedDate.getMonth(),
            entries: getMealPlanEntries(iso),
            maxEntries: 3,
          }),
        );
        cursor = addDays(cursor, 1);
      }
      container.appendChild(weekRow);
    }
    return container;
  };

  const renderMealPlanWeekView = (selectedDate) => {
    const container = document.createElement('div');
    container.className = 'meal-plan-calendar__week-view';
    const header = document.createElement('div');
    header.className = 'meal-plan-calendar__week-header';
    const weekStart = getStartOfWeek(selectedDate);
    for (let offset = 0; offset < 7; offset += 1) {
      const dayIndex = (MEAL_PLAN_WEEK_START + offset) % 7;
      const day = addDays(weekStart, offset);
      const cell = document.createElement('div');
      cell.className = 'meal-plan-calendar__week-header-cell';
      const name = document.createElement('span');
      name.className = 'meal-plan-calendar__day-name';
      const label = MEAL_PLAN_DAY_NAMES[dayIndex] || '';
      name.textContent = label.slice(0, 3);
      name.title = label;
      cell.appendChild(name);
      const dateLabel = document.createElement('span');
      dateLabel.className = 'meal-plan-calendar__week-header-date';
      dateLabel.textContent = day.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      cell.appendChild(dateLabel);
      header.appendChild(cell);
    }
    container.appendChild(header);
    const body = document.createElement('div');
    body.className = 'meal-plan-calendar__week';
    for (let offset = 0; offset < 7; offset += 1) {
      const day = addDays(weekStart, offset);
      const iso = toISODateString(day);
      body.appendChild(
        createMealPlanCalendarCell(day, {
          isCurrentMonth: true,
          entries: getMealPlanEntries(iso),
          maxEntries: 4,
        }),
      );
    }
    container.appendChild(body);
    return container;
  };

  const createMealPlanDayDetailsContent = (selectedDate, selectedIso, options = {}) => {
    const {
      allowAttendance = false,
      allowRemoval = false,
      showMeta = true,
      showHeader = true,
      headingId,
      showEntries = true,
    } = options;
    const entries = sortMealPlanEntries(getMealPlanEntries(selectedIso));
    const wrapper = document.createElement('div');
    wrapper.className = 'meal-plan-day';
    const titleText = formatMealPlanLongDate(selectedDate);
    const subtitleText = entries.length
      ? `${entries.length} planned ${entries.length === 1 ? 'item' : 'items'}`
      : 'No meals planned yet.';
    if (showHeader) {
      const header = document.createElement('div');
      header.className = 'meal-plan-day__header';
      const title = document.createElement('h3');
      title.className = 'meal-plan-day__title';
      if (headingId) {
        title.id = headingId;
      }
      title.textContent = titleText;
      header.appendChild(title);
      const subtitle = document.createElement('p');
      subtitle.className = 'meal-plan-day__subtitle';
      subtitle.textContent = subtitleText;
      header.appendChild(subtitle);
      wrapper.appendChild(header);
    }
    if (!entries.length) {
      if (!showEntries) {
        return { container: wrapper, titleText, subtitleText, entryCount: entries.length };
      }
      const empty = document.createElement('p');
      empty.className = 'meal-plan-empty';
      empty.textContent = 'Add meals, drinks, or snacks to fill this day.';
      wrapper.appendChild(empty);
      return { container: wrapper, titleText, subtitleText, entryCount: entries.length };
    }
    if (!showEntries) {
      return { container: wrapper, titleText, subtitleText, entryCount: entries.length };
    }
    const list = document.createElement('div');
    list.className = 'meal-plan-day__list';
    entries.forEach((entry) => {
      const article = createMealPlanEntryElement(entry, {
        showRemove: allowRemoval,
        dateKey: allowRemoval ? selectedIso : undefined,
        showMeta,
      });
      if (allowAttendance) {
        appendEntryAttendanceControls(article, entry, selectedIso);
      }
      list.appendChild(article);
    });
    wrapper.appendChild(list);
    return { container: wrapper, titleText, subtitleText, entryCount: entries.length };
  };

  const renderMealPlanDayView = (selectedIso) => {
    const container = document.createElement('div');
    container.className = 'meal-plan-calendar__day';
    const selectedDate = parseISODateString(selectedIso) || new Date();
    const { container: content } = createMealPlanDayDetailsContent(selectedDate, selectedIso, {
      allowAttendance: false,
      allowRemoval: false,
      showMeta: true,
      showHeader: true,
    });
    container.appendChild(content);
    return container;
  };

  const renderMealPlanDayDetails = (selectedDate, selectedIso) => {
    if (!elements.mealPlanDayDetails) return;
    const container = elements.mealPlanDayDetails;
    container.innerHTML = '';
    const { container: content } = createMealPlanDayDetailsContent(selectedDate, selectedIso, {
      allowAttendance: false,
      allowRemoval: false,
      showMeta: false,
      showHeader: false,
      showEntries: false,
    });
    container.appendChild(content);
  };

  const renderMealPlanDayModal = (selectedDate, selectedIso) => {
    if (!dayModalState.body || !dayModalState.root) {
      return;
    }
    const { container, titleText, subtitleText } = createMealPlanDayDetailsContent(
      selectedDate,
      selectedIso,
      {
        allowAttendance: true,
        allowRemoval: true,
        showMeta: true,
        showHeader: false,
      },
    );
    dayModalState.requestedIso = selectedIso;
    dayModalState.body.innerHTML = '';
    dayModalState.body.appendChild(container);
    if (dayModalState.title) {
      dayModalState.title.textContent = titleText;
    }
    if (dayModalState.subtitle) {
      dayModalState.subtitle.textContent = subtitleText;
    }
    dayModalState.body.scrollTop = 0;
  };

  const refreshMealPlanDaySections = () => {
    const currentIso = state.mealPlanSelectedDate;
    const currentDate = parseISODateString(currentIso) || new Date();
    renderMealPlanDayDetails(currentDate, currentIso);
    renderMealPlanSummary(currentIso);
    if (dayModalState.isOpen) {
      renderMealPlanDayModal(currentDate, currentIso);
    }
  };

  const handleMealPlanDayModalKeydown = (event) => {
    if (event.key === 'Escape') {
      closeMealPlanDayModal();
    }
  };

  const openMealPlanDayModal = (selectedIso) => {
    if (!dayModalState.root) {
      return;
    }
    const iso = isValidISODateString(selectedIso) ? selectedIso : state.mealPlanSelectedDate;
    const selectedDate = parseISODateString(iso) || new Date();
    dayModalState.root.hidden = false;
    dayModalState.root.dataset.open = 'true';
    if (dayModalState.isOpen) {
      renderMealPlanDayModal(selectedDate, iso);
      return;
    }
    dayModalState.previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dayModalState.isOpen = true;
    renderMealPlanDayModal(selectedDate, iso);
    document.addEventListener('keydown', handleMealPlanDayModalKeydown);
    if (dayModalState.closeButton) {
      dayModalState.closeButton.focus();
    }
  };

  const closeMealPlanDayModal = () => {
    if (!dayModalState.root) {
      return;
    }
    dayModalState.root.hidden = true;
    dayModalState.root.removeAttribute('data-open');
    dayModalState.requestedIso = null;
    if (dayModalState.isOpen) {
      dayModalState.isOpen = false;
      document.removeEventListener('keydown', handleMealPlanDayModalKeydown);
      const { previousFocus } = dayModalState;
      dayModalState.previousFocus = null;
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    }
  };

  const handleMealPlanDayContainerClick = (event) => {
    const currentTarget = event.currentTarget instanceof Element ? event.currentTarget : null;
    const targetElement = event.target instanceof Element ? event.target : null;
    if (!currentTarget || !targetElement) return;
    const removeTarget = targetElement.closest('[data-remove-entry]');
    if (removeTarget && currentTarget.contains(removeTarget)) {
      const { removeEntry, entryDate } = removeTarget.dataset;
      if (removeEntry && entryDate) {
        removeMealPlanEntry(entryDate, removeEntry);
        renderMealPlan();
      }
      return;
    }
    const memberButton = targetElement.closest('[data-entry-member]');
    if (memberButton && currentTarget.contains(memberButton)) {
      const { entryMember, entryDate, entryId } = memberButton.dataset;
      if (entryMember && entryDate && entryId) {
        toggleMealPlanEntryMember(entryDate, entryId, entryMember);
        refreshMealPlanDaySections();
      }
    }
  };

  const handleMealPlanDayContainerChange = (event) => {
    const input = event.target instanceof HTMLInputElement ? event.target : null;
    if (!input) return;
    if (input.dataset.entryGuests && input.dataset.entryDate && input.dataset.entryId) {
      const normalized = Math.max(0, parseNonNegativeInteger(input.value, 0));
      input.value = String(normalized);
      setMealPlanEntryGuests(input.dataset.entryDate, input.dataset.entryId, normalized);
      refreshMealPlanDaySections();
    }
  };

  const renderMealPlanSummary = (selectedIso) => {
    if (!elements.mealPlanSummary || !elements.mealPlanMacros) {
      return;
    }
    const macrosContainer = elements.mealPlanMacros;
    macrosContainer.innerHTML = '';
    const selectedDate = parseISODateString(selectedIso) || new Date();
    const entries = getMealPlanEntries(selectedIso);
    if (elements.mealPlanSummaryTitle) {
      elements.mealPlanSummaryTitle.textContent = formatMealPlanSummaryHeading(
        selectedDate,
        entries.length,
      );
    }
    const familyMembers = ensureFamilySanitized();
    const macroSummary = calculateDailyMacroSummary(selectedIso);
    const hasMacroData = entries.some((entry) => {
      const recipe = getRecipeForEntry(entry);
      return recipe && recipe.nutritionPerServing;
    });
    if (!hasMacroData) {
      const empty = document.createElement('p');
      empty.className = 'meal-plan-summary__empty';
      empty.textContent = 'Schedule recipes with nutrition details to see daily macros.';
      macrosContainer.appendChild(empty);
      return;
    }

    const totalPeople = macroSummary.overall.servings;
    const macroOptions = [];
    macroOptions.push({
      id: 'overall',
      label: 'Daily total',
      icon: '👥',
      bucket: macroSummary.overall,
      note: totalPeople
        ? `${totalPeople} ${totalPeople === 1 ? 'person' : 'people'} scheduled`
        : undefined,
    });

    familyMembers.forEach((member) => {
      const bucket = macroSummary.members.get(member.id) || createMacroBucket();
      const noteParts = [];
      if (member.allergies.length) {
        noteParts.push(`Allergies: ${member.allergies.join(', ')}`);
      }
      if (member.diets.length) {
        noteParts.push(`Diets: ${member.diets.join(', ')}`);
      }
      if (member.birthday) {
        const birthdayText = formatBirthday(member.birthday);
        if (birthdayText) {
          noteParts.push(`Birthday: ${birthdayText}`);
        }
      }
      if (member.preferences) {
        noteParts.push(member.preferences);
      }
      const note = noteParts.length ? noteParts.join(' • ') : undefined;
      macroOptions.push({
        id: member.id,
        label: member.name,
        icon: member.icon,
        bucket,
        note,
        targetCalories: member.targetCalories || undefined,
      });
    });

    if (macroSummary.guests.servings > 0) {
      macroOptions.push({
        id: 'guests',
        label: 'Guests',
        icon: '🎉',
        bucket: macroSummary.guests,
        note: 'Adjust guest count per meal entry.',
      });
    }

    const availableIds = macroOptions.map((option) => option.id);
    const activeId = ensureMealPlanMacroSelection(availableIds);
    const activeOption = macroOptions.find((option) => option.id === activeId) || macroOptions[0];

    if (macroOptions.length) {
      const iconRow = document.createElement('div');
      iconRow.className = 'meal-plan-macro-icons';
      macroOptions.forEach((option) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'meal-plan-macro-icons__button';
        const isActive = option.id === activeId;
        if (isActive) {
          button.classList.add('meal-plan-macro-icons__button--active');
        }
        const icon = option.icon || '👤';
        button.textContent = icon;
        const labelText = option.label || 'Family member';
        button.title = labelText;
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        button.setAttribute(
          'aria-label',
          isActive ? `${labelText} macros selected` : `Show macros for ${labelText}`,
        );
        button.addEventListener('click', () => {
          setMealPlanMacroSelection(option.id);
        });
        iconRow.appendChild(button);
      });
      macrosContainer.appendChild(iconRow);
    }

    const buildCard = (config) => {
      const { label, icon, bucket, note, targetCalories } = config;
      const section = document.createElement('section');
      section.className = 'meal-plan-summary__group';
      if (icon) {
        const avatar = document.createElement('span');
        avatar.className = 'meal-plan-summary__group-icon';
        avatar.textContent = icon;
        section.appendChild(avatar);
      }
      const heading = document.createElement('h4');
      heading.className = 'meal-plan-summary__group-title';
      heading.textContent = label;
      section.appendChild(heading);
      const subtitle = document.createElement('p');
      subtitle.className = 'meal-plan-summary__group-subtitle';
      subtitle.textContent = `Servings planned: ${bucket.servings || 0}`;
      section.appendChild(subtitle);
      if (note) {
        const noteEl = document.createElement('p');
        noteEl.className = 'meal-plan-summary__group-note';
        noteEl.textContent = note;
        section.appendChild(noteEl);
      }
      const statList = document.createElement('dl');
      statList.className = 'meal-plan-summary__stat-list';
      MACRO_KEYS.forEach((macro) => {
        const stat = document.createElement('div');
        stat.className = 'meal-plan-summary__stat';
        const dt = document.createElement('dt');
        dt.textContent = MACRO_LABELS[macro] || macro;
        const dd = document.createElement('dd');
        dd.textContent = `${formatMacroValue(bucket[macro], macro)} total`;
        if (bucket.servings > 0) {
          const perPerson = bucket[macro] / bucket.servings;
          const noteSpan = document.createElement('span');
          noteSpan.className = 'meal-plan-summary__stat-note';
          noteSpan.textContent = `${formatMacroValue(perPerson, macro)} each`;
          dd.appendChild(noteSpan);
        }
        stat.appendChild(dt);
        stat.appendChild(dd);
        statList.appendChild(stat);
      });
      if (typeof targetCalories === 'number' && bucket.servings > 0) {
        const totalCalories = bucket.calories || 0;
        const diff = targetCalories - totalCalories;
        const diffNote = document.createElement('div');
        diffNote.className = 'meal-plan-summary__target';
        diffNote.textContent = `Target: ${formatMacroValue(targetCalories, 'calories')} kcal · ${
          diff === 0
            ? 'on track'
            : `${diff > 0 ? '+' : ''}${formatMacroValue(diff, 'calories')} ${diff > 0 ? 'remaining' : 'over'}`
        }`;
        statList.appendChild(diffNote);
      }
      section.appendChild(statList);
      return section;
    };

    if (activeOption) {
      macrosContainer.appendChild(buildCard(activeOption));
    }
  };

  const updateMealPlanModeButtons = () => {
    if (!Array.isArray(elements.mealPlanModeButtons)) return;
    elements.mealPlanModeButtons.forEach((button) => {
      const mode = button.dataset.mealPlanMode;
      const isActive = mode === state.mealPlanViewMode;
      button.classList.toggle('view-toggle__button--active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  };

  const updateMealPlanPeriodLabel = (selectedDate) => {
    if (!elements.mealPlanPeriod) return;
    let label = '';
    if (state.mealPlanViewMode === 'week') {
      label = formatMealPlanWeekLabel(selectedDate);
    } else if (state.mealPlanViewMode === 'day') {
      label = formatMealPlanLongDate(selectedDate);
    } else {
      label = formatMealPlanMonthLabel(selectedDate);
    }
    elements.mealPlanPeriod.textContent = label;
  };

  const isLandscapeViewport = () => {
    const width = window.innerWidth || document.documentElement?.clientWidth || 0;
    const height = window.innerHeight || document.documentElement?.clientHeight || 0;
    if (width >= 1024) {
      return true;
    }
    if (!width || !height) {
      return false;
    }
    return width > height;
  };

  const resetMealPlanLayoutHeight = () => {
    if (!elements.mealPlanView) {
      return;
    }
    elements.mealPlanView.classList.remove('meal-plan-view--auto-height');
    elements.mealPlanView.style.removeProperty('--meal-plan-view-height');
    elements.mealPlanView.style.removeProperty('--meal-plan-layout-height');
  };

  let pendingMealPlanLayoutUpdate = false;

  const updateMealPlanLayoutHeight = () => {
    if (!elements.mealPlanView || !elements.mealPlanViewLayout) {
      return;
    }
    if (state.activeView !== 'meal-plan' || !isLandscapeViewport()) {
      resetMealPlanLayoutHeight();
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement?.clientHeight || 0;
    if (!viewportHeight) {
      resetMealPlanLayoutHeight();
      return;
    }

    const viewRect = elements.mealPlanView.getBoundingClientRect();
    const bottomSpacing = 16;
    const availableHeight = viewportHeight - viewRect.top - bottomSpacing;
    if (availableHeight <= 0) {
      resetMealPlanLayoutHeight();
      return;
    }

    const viewStyles = window.getComputedStyle(elements.mealPlanView);
    const paddingTop = Number.parseFloat(viewStyles.paddingTop) || 0;
    const paddingBottom = Number.parseFloat(viewStyles.paddingBottom) || 0;
    const gap = Number.parseFloat(viewStyles.rowGap || viewStyles.gap) || 0;
    const headerHeight = elements.mealPlanViewHeader
      ? elements.mealPlanViewHeader.getBoundingClientRect().height
      : 0;

    const layoutHeight = availableHeight - paddingTop - paddingBottom - gap - headerHeight;
    if (layoutHeight <= 0) {
      resetMealPlanLayoutHeight();
      return;
    }

    const resolvedLayoutHeight = Math.max(layoutHeight, 0);
    const resolvedViewHeight =
      resolvedLayoutHeight + paddingTop + paddingBottom + gap + headerHeight;

    elements.mealPlanView.classList.add('meal-plan-view--auto-height');
    elements.mealPlanView.style.setProperty(
      '--meal-plan-view-height',
      `${Math.round(resolvedViewHeight)}px`,
    );
    elements.mealPlanView.style.setProperty(
      '--meal-plan-layout-height',
      `${Math.round(resolvedLayoutHeight)}px`,
    );
  };

  const scheduleMealPlanLayoutUpdate = () => {
    if (pendingMealPlanLayoutUpdate) {
      return;
    }
    pendingMealPlanLayoutUpdate = true;
    window.requestAnimationFrame(() => {
      pendingMealPlanLayoutUpdate = false;
      updateMealPlanLayoutHeight();
    });
  };

  const renderMealPlanCalendar = (selectedDate, selectedIso) => {
    if (!elements.mealPlanCalendar) return;
    elements.mealPlanCalendar.innerHTML = '';
    elements.mealPlanCalendar.dataset.viewMode = state.mealPlanViewMode;
    let view;
    if (state.mealPlanViewMode === 'week') {
      view = renderMealPlanWeekView(selectedDate);
    } else if (state.mealPlanViewMode === 'day') {
      view = renderMealPlanDayView(selectedIso);
    } else {
      view = renderMealPlanMonthView(selectedDate);
    }
    if (view) {
      elements.mealPlanCalendar.appendChild(view);
    }
  };

  const renderMealPlan = () => {
    const selectedIso = ensureMealPlanSelection();
    const selectedDate = parseISODateString(selectedIso) || new Date();
    const memberFilter = ensureMealPlanMemberFilter();
    if (elements.mealPlanView) {
      if (memberFilter.length) {
        elements.mealPlanView.dataset.memberFilter = 'active';
      } else {
        delete elements.mealPlanView.dataset.memberFilter;
      }
    }
    renderMealPlanFamilyFilter(memberFilter);
    updateMealPlanModeButtons();
    updateMealPlanPeriodLabel(selectedDate);
    renderMealPlanCalendar(selectedDate, selectedIso);
    renderMealPlanDayDetails(selectedDate, selectedIso);
    renderMealPlanSummary(selectedIso);
    if (state.mealPlanViewMode === 'day') {
      closeMealPlanDayModal();
    } else if (dayModalState.isOpen) {
      renderMealPlanDayModal(selectedDate, selectedIso);
    }
    scheduleMealPlanLayoutUpdate();
  };

  const setMealPlanViewMode = (mode) => {
    if (!MEAL_PLAN_VIEW_MODES.includes(mode) || state.mealPlanViewMode === mode) {
      return;
    }
    state.mealPlanViewMode = mode;
    if (mode === 'day') {
      closeMealPlanDayModal();
    }
    renderMealPlan();
    persistAppState();
  };

  const adjustMealPlanSelection = (step) => {
    if (!Number.isInteger(step) || step === 0) {
      return;
    }
    const current = parseISODateString(ensureMealPlanSelection());
    if (!current) {
      return;
    }
    let nextDate;
    if (state.mealPlanViewMode === 'month') {
      nextDate = addMonths(current, step);
    } else if (state.mealPlanViewMode === 'week') {
      nextDate = addDays(current, step * 7);
    } else {
      nextDate = addDays(current, step);
    }
    setMealPlanSelectedDate(toISODateString(nextDate));
    renderMealPlan();
  };

  const getRecipeStockFit = (recipe, filters, constraints, inventoryProfiles, diet = getRecipeDietPlan(recipe, constraints, filters)) => {
    const excludedAllergens = new Set(Array.from(getTriStateSets(filters, 'allergies').exclude,
      (value) => value.trim().toLowerCase()));
    const request = makeStockRequest(
      recipe, state.servingOverrides[recipe.id], constraints, Boolean(filters.substitutionsAllowed), excludedAllergens, diet.swaps,
    );
    const [fit] = assessPlannerStock([request], inventoryProfiles);
    const total = new Set(request.lines.map(({ slug }) => slug)).size;
    const optional = fit.substitutions.map(({ requiredSlug, substituteSlug }) =>
      (recipeSwapIndex.get(recipe.id) || []).find((rule) => rule.requiredSlug === requiredSlug && rule.substituteSlug === substituteSlug))
      .filter(Boolean);
    const substitutions = [...diet.swaps, ...optional];
    const status = !total ? 'unknown' : fit.missing.length
      ? fit.missing.length <= 2 ? 'nearly-ready' : 'needs-shopping'
      : substitutions.length ? 'ready-with-substitutions' : 'ready';
    return {
      ...fit, recipeId: recipe.id, total, available: total - fit.missing.length, status, substitutions,
      substituted: substitutions.map(({ requiredSlug, substituteSlug }) => ({ requested: requiredSlug, substitute: substituteSlug })),
    };
  };

  let lastShoppingContextSignature = '';
  const refreshSmartShopping = () => {
    const ui = window.BlissfulProductivityUI;
    if (typeof ui?.renderShopping !== 'function') return;
    const candidates = [];
    const requests = [];
    const allowSubstitutions = Boolean(state.mealFilters?.substitutionsAllowed);
    const today = getTodayIsoDate();
    Object.keys(state.mealPlan).sort().forEach((date) => {
      if (date < today) return;
      getMealPlanEntries(date).forEach((entry) => {
        const recipe = getRecipeForEntry(entry);
        if (!recipe) return;
        const attendance = sanitizeMealPlanAttendance(entry.attendance ?? entry.servings);
        const constraints = getMemberConstraints(attendance.members);
        const servings = recipe.makes ? entry.batches || 1
          : constraints.length + attendance.guests || state.servingOverrides[recipe.id] || recipe.baseServings;
        const swaps = storedRecipeSwaps(recipe, entry.recipeSwaps);
        const foodConflict = constraints.some((member) => getRecipeConflicts(recipe, member).length);
        const settled = swaps.length && !foodConflict && canUseSavedSwaps(recipe, swaps, constraints);
        candidates.push(recipe);
        requests.push(makeStockRequest(recipe, servings, constraints,
          allowSubstitutions && !foodConflict && !entry.recipeSwaps?.length && !entry.swapReviewNeeded,
          new Set(), settled ? swaps : []));
      });
    });
    const missingBySlug = new Map();
    assessPlannerStock(requests).forEach(({ missing }, index) => {
      missing.forEach((slug) => {
        const ingredient = ingredientBySlug.get(slug);
        if (!missingBySlug.has(slug)) {
          missingBySlug.set(slug, { slug, name: ingredient?.name || slug, category: ingredient?.category || 'Other', recipes: [] });
        }
        const names = missingBySlug.get(slug).recipes;
        if (!names.includes(candidates[index].name)) names.push(candidates[index].name);
      });
    });
    const shoppingItems = Array.from(missingBySlug.values()).sort((a, b) =>
      a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
    const plannedIngredientSlugs = Array.from(new Set(requests.flatMap(({ lines }) => lines.map(({ slug }) => slug))));
    const signature = JSON.stringify([shoppingItems, plannedIngredientSlugs, candidates.map(({ id }) => id)]);
    if (signature === lastShoppingContextSignature) return;
    ui.renderShopping({ shoppingItems, plannedIngredientSlugs, plannedRecipes: candidates });
    lastShoppingContextSignature = signature;
  };

  const matchesMealFilters = (recipe, getStockFit) => {
    const filters = ensureMealFilters();
    const haystack = `${recipe.name} ${recipe.description} ${(recipe.tags || []).join(' ')} ${recipe.category}`.toLowerCase();
    if (filters.search && !haystack.includes(filters.search.toLowerCase())) {
      return false;
    }
    const { allergies: familyAllergies } = getRecipeFamilyFilterSelections();
    const selectedCategories = new Set(Array.isArray(filters.categories) ? filters.categories : []);
    if (selectedCategories.size) {
      const matchedIngredients = recipeIngredientMatches.get(recipe.id) || new Set();
      const hasSelectedCategory = Array.from(matchedIngredients).some((slug) => {
        const category = ingredientBySlug.get(slug)?.category;
        return category && selectedCategories.has(category);
      });
      if (!hasSelectedCategory) return false;
    }
    const tagSelections = getTriStateSets(filters, 'tags');
    if (tagSelections.include.size) {
      const recipeTags = Array.isArray(recipe.tags) ? recipe.tags : [];
      const hasAllTagSelections = Array.from(tagSelections.include).every((selected) => {
        const candidateSet = canonicalTagLookup.get(selected);
        const available = candidateSet instanceof Set ? Array.from(candidateSet) : [selected];
        return available.some((tag) => recipeTags.includes(tag));
      });
      if (!hasAllTagSelections) {
        return false;
      }
    }
    if (tagSelections.exclude.size) {
      const recipeTags = Array.isArray(recipe.tags) ? recipe.tags : [];
      const hasExcludedTag = Array.from(tagSelections.exclude).some((selected) => {
        const candidateSet = canonicalTagLookup.get(selected);
        const available = candidateSet instanceof Set ? Array.from(candidateSet) : [selected];
        return available.some((tag) => recipeTags.includes(tag));
      });
      if (hasExcludedTag) {
        return false;
      }
    }
    const allergySelections = getTriStateSets(filters, 'allergies');
    if (familyAllergies instanceof Set) {
      familyAllergies.forEach((allergen) => {
        allergySelections.exclude.add(allergen);
        allergySelections.include.delete(allergen);
      });
    }
    if (allergySelections.include.size) {
      const recipeAllergens = getRecipeAllergens(recipe);
      const hasAllIncluded = Array.from(allergySelections.include).every((allergen) => recipeAllergens.has(allergen));
      if (!hasAllIncluded) {
        return false;
      }
    }
    if (
      allergySelections.exclude.size
      && Array.from(getRecipeAllergens(recipe)).some((allergen) => allergySelections.exclude.has(allergen))
    ) {
      return false;
    }
    const equipmentSelections = getTriStateSets(filters, 'equipment');
    const recipeEquipment = getRecipeEquipmentTokens(recipe);
    if (equipmentSelections.include.size) {
      const hasAllEquipment = Array.from(equipmentSelections.include).every((item) => recipeEquipment.has(item));
      if (!hasAllEquipment) {
        return false;
      }
    }
    if (equipmentSelections.exclude.size) {
      const hasExcludedEquipment = equipmentModel.hasExcludedRecipeRequirement(recipe, equipmentSelections.exclude, equipmentIndex);
      if (hasExcludedEquipment) {
        return false;
      }
    }
    if (filters.favoritesOnly && !state.favoriteRecipes.has(recipe.id)) {
      return false;
    }
    if (filters.pantryOnly && !['ready', 'ready-with-substitutions'].includes(getStockFit(recipe).status)) {
      return false;
    }
    return true;
  };

  const isRecipeFavorite = (recipeId) => state.favoriteRecipes.has(recipeId);

  const isPantryFavorite = (slug) => state.favoritePantryItems.has(slug);

  const toggleFavoriteRecipe = (recipeId) => {
    if (!recipeId) return;
    if (state.favoriteRecipes.has(recipeId)) {
      state.favoriteRecipes.delete(recipeId);
    } else {
      state.favoriteRecipes.add(recipeId);
    }
    persistFavoriteRecipeIds();
    renderApp();
  };

  const togglePantryFavorite = (slug) => {
    if (typeof slug !== 'string' || !slug) {
      return;
    }
    const favorites = state.favoritePantryItems;
    if (favorites.has(slug)) {
      favorites.delete(slug);
    } else if (ingredientSlugSet.has(slug)) {
      favorites.add(slug);
    }
    persistFavoritePantrySlugs();
    if (state.activeView === 'pantry') {
      renderPantry();
    } else {
      renderApp();
    }
  };

  const RECIPE_PAGE_SIZE = 24;
  let recipePage = 1;
  let recipeFilterSignature = '';
  const expandedRecipeIds = new Set();

  const buildMealCardDetails = (recipe, currentServings, scale) => {
    const body = document.createElement('div');
    body.className = 'meal-card__detail-body';
    body.dataset.recipeDetailsBuilt = 'true';

    const filters = ensureMealFilters();
    const constraints = getMemberConstraints(getMealFilterSelectedFamilyMemberIds());
    const effective = getEffectiveCookingRecipe(recipe.id);
    const swaps = effective?.swaps || [];
    const applied = new Set(swaps.map(({ requiredSlug }) => requiredSlug));
    const excluded = getTriStateSets(filters, 'allergies').exclude;
    const suggested = (recipeSwapIndex.get(recipe.id) || []).filter((rule) =>
      !applied.has(rule.requiredSlug) && canUseReviewedCandidate(rule, constraints, excluded));

    const ingredientSection = document.createElement('section');
    ingredientSection.className = 'meal-card__section';
    const ingredientHeading = document.createElement('h4');
    ingredientHeading.textContent = recipe.makes
      ? `Ingredients for ${currentServings} ${currentServings === 1 ? 'batch' : 'batches'}` : 'Ingredients';
    ingredientSection.appendChild(ingredientHeading);
    if (recipe.makes) {
      const yieldLine = document.createElement('p');
      yieldLine.textContent = `Makes ${formatQuantity(recipe.makes.quantity * scale)} ${recipe.makes.unit}.`;
      ingredientSection.appendChild(yieldLine);
      if (typeof recipe.sourceUrl === 'string' && recipe.sourceUrl.startsWith('https://')) {
        const source = document.createElement('a');
        source.href = recipe.sourceUrl;
        source.textContent = 'Recipe reference';
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        ingredientSection.appendChild(source);
      }
    }
    const appendSwaps = (title, list) => {
      if (!list.length) return;
      const section = document.createElement('section');
      section.className = 'meal-card__substitution-notice';
      const label = document.createElement('h5');
      label.className = 'meal-card__substitution-title';
      label.textContent = title;
      section.appendChild(label);
      const items = document.createElement('ul');
      items.className = 'meal-card__substitution-list';
      list.forEach((rule) => {
        const item = document.createElement('li');
        item.textContent = `${describeSwap(rule)}. ${rule.instruction}`;
        items.appendChild(item);
      });
      section.appendChild(items);
      ingredientSection.appendChild(section);
    };
    appendSwaps('Swaps applied to this recipe', swaps);
    appendSwaps(swaps.length ? 'Other reviewed suggestions (not applied)' : 'Reviewed swap suggestions (not applied)', suggested);
    const ingredientList = document.createElement('ul');
    ingredientList.className = 'ingredient-list';
    (effective?.recipe || recipe).ingredients.forEach((ingredient) => {
      const item = document.createElement('li');
      const quantity = document.createElement('span');
      quantity.className = 'ingredient-quantity';
      const rawQuantity = ingredient.quantity;
      const scaledQuantity = typeof rawQuantity === 'number' ? rawQuantity * scale : rawQuantity;
      const measurement = formatIngredientMeasurement(scaledQuantity, ingredient.unit);
      quantity.textContent = [measurement.quantityText, measurement.unitText]
        .filter(Boolean)
        .join(' ');
      const name = document.createElement('span');
      name.className = 'ingredient-name';
      name.textContent = ingredient.item;
      item.append(quantity, name);
      ingredientList.appendChild(item);
    });
    ingredientSection.appendChild(ingredientList);
    body.appendChild(ingredientSection);

    const instructionSection = document.createElement('section');
    instructionSection.className = 'meal-card__section';
    const instructionHeading = document.createElement('h4');
    instructionHeading.textContent = 'Instructions';
    instructionSection.appendChild(instructionHeading);
    const instructionList = document.createElement('ol');
    instructionList.className = 'instruction-list';
    recipe.instructions.forEach((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      instructionList.appendChild(item);
    });
    instructionSection.appendChild(instructionList);
    body.appendChild(instructionSection);

    const details = document.createElement('section');
    details.className = 'meal-card__details';
    const equipmentBlock = document.createElement('div');
    const equipmentHeading = document.createElement('h4');
    equipmentHeading.textContent = 'Equipment';
    equipmentBlock.appendChild(equipmentHeading);
    const equipmentList = document.createElement('ul');
    equipmentList.className = 'inline-list';
    (recipe.equipment || []).forEach((item) => {
      const listItem = document.createElement('li');
      listItem.textContent = formatEquipmentRequirement(item);
      equipmentList.appendChild(listItem);
    });
    equipmentBlock.appendChild(equipmentList);
    details.appendChild(equipmentBlock);

    const allergenBlock = document.createElement('div');
    const allergenHeading = document.createElement('h4');
    allergenHeading.textContent = swaps.length ? 'Allergens listed for the original recipe' : 'Allergens';
    allergenBlock.appendChild(allergenHeading);
    const allergenList = document.createElement('ul');
    allergenList.className = 'inline-list';
    const allergens = Array.from(getRecipeAllergens(recipe));
    (allergens.length ? allergens : ['None listed']).forEach((allergen) => {
      const item = document.createElement('li');
      item.className = 'badge badge-soft';
      item.textContent = allergen === 'None listed' ? allergen : formatAllergenLabel(allergen);
      allergenList.appendChild(item);
    });
    allergenBlock.appendChild(allergenList);
    details.appendChild(allergenBlock);
    body.appendChild(details);

    if (recipe.nutritionPerServing) {
      const nutritionSection = document.createElement('section');
      nutritionSection.className = 'meal-card__section nutrition';
      const nutritionHeading = document.createElement('h4');
      nutritionHeading.textContent = recipe.makes ? 'Nutrition per batch (estimated)' : swaps.length ? 'Nutrition for the original recipe' : 'Nutrition';
      nutritionSection.appendChild(nutritionHeading);
      const grid = document.createElement('div');
      grid.className = 'nutrition-grid';
      Object.entries(recipe.nutritionPerServing).forEach(([key, value]) => {
        const cell = document.createElement('div');
        const label = document.createElement('span');
        label.className = 'nutrition-label';
        label.textContent = key;
        const perServing = document.createElement('span');
        perServing.className = 'nutrition-value';
        perServing.textContent = `${value} / ${recipe.makes ? 'batch' : 'serving'}`;
        const total = document.createElement('span');
        total.className = 'nutrition-total';
        total.textContent = `${Math.round(value * currentServings * 10) / 10} total`;
        cell.append(label, perServing, total);
        grid.appendChild(cell);
      });
      nutritionSection.appendChild(grid);
      body.appendChild(nutritionSection);
    }

    const footer = document.createElement('footer');
    footer.className = 'meal-card__footer';
    const notesButton = document.createElement('button');
    notesButton.type = 'button';
    const syncNotes = () => {
      const isOpen = Boolean(state.openNotes[recipe.id]);
      notesButton.textContent = isOpen ? 'Hide notes' : 'Add notes';
      notesButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      footer.querySelector('textarea')?.remove();
      if (!isOpen) return;
      const textarea = document.createElement('textarea');
      textarea.value = state.notes[recipe.id] || '';
      textarea.placeholder = 'Add personal notes, timing adjustments, or plating ideas';
      textarea.setAttribute('aria-label', `Notes for ${recipe.name}`);
      textarea.addEventListener('input', (event) => {
        state.notes[recipe.id] = event.target.value;
        persistAppState();
      });
      footer.appendChild(textarea);
    };
    notesButton.addEventListener('click', (event) => {
      event.stopPropagation();
      if (state.openNotes[recipe.id]) delete state.openNotes[recipe.id];
      else state.openNotes[recipe.id] = true;
      persistAppState();
      syncNotes();
      footer.querySelector('textarea')?.focus();
    });
    footer.appendChild(notesButton);
    syncNotes();
    body.appendChild(footer);
    return body;
  };

  const createMealCard = (recipe) => {
    const card = document.createElement('article');
    card.className = 'meal-card';
    card.dataset.recipeId = recipe.id;

    const favorite = isRecipeFavorite(recipe.id);
    if (favorite) {
      card.classList.add('meal-card--favorite');
    }

    const currentServings = state.servingOverrides[recipe.id] ?? recipe.baseServings;
    const scale = recipe.baseServings ? currentServings / recipe.baseServings : 1;

    const header = document.createElement('header');
    header.className = 'meal-card__header';

    const headerInfo = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = recipe.name;
    headerInfo.appendChild(title);

    const description = document.createElement('p');
    description.className = 'meal-card__description';
    description.textContent = recipe.description;
    headerInfo.appendChild(description);

    const tagList = document.createElement('div');
    tagList.className = 'tag-list';
    (recipe.tags || []).forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'badge';
      span.textContent = tag;
      tagList.appendChild(span);
    });
    headerInfo.appendChild(tagList);
    header.appendChild(headerInfo);

    const headerActions = document.createElement('div');
    headerActions.className = 'meal-card__header-actions';

    const scheduleButton = document.createElement('button');
    scheduleButton.type = 'button';
    scheduleButton.className = 'meal-card__schedule-button';
    const recipeNameForLabel = typeof recipe.name === 'string' ? recipe.name : 'this recipe';
    scheduleButton.setAttribute('aria-label', `Add ${recipeNameForLabel} to calendar`);
    scheduleButton.title = 'Schedule recipe';
    scheduleButton.innerHTML = `
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="3.75" y="4.5" width="16.5" height="15" rx="2" stroke="currentColor" stroke-width="1.5" />
        <path d="M8 2.75v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        <path d="M16 2.75v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
        <path d="M3.75 9h16.5" stroke="currentColor" stroke-width="1.5" />
        <circle cx="12" cy="14.5" r="3" stroke="currentColor" stroke-width="1.5" />
        <path d="M12 13v2l1.25.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `;
    scheduleButton.addEventListener('click', (event) => {
      event.stopPropagation();
      openRecipeScheduleDialog(recipe);
    });
    headerActions.appendChild(scheduleButton);

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.className = 'meal-card__favorite-button';
    favoriteButton.setAttribute('aria-pressed', favorite ? 'true' : 'false');
    favoriteButton.setAttribute(
      'aria-label',
      favorite ? 'Remove from favorites' : 'Add to favorites',
    );
    favoriteButton.title = favorite ? 'Remove from favorites' : 'Add to favorites';
    if (favorite) {
      favoriteButton.classList.add('meal-card__favorite-button--active');
    }
    favoriteButton.textContent = '♥';
    favoriteButton.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleFavoriteRecipe(recipe.id);
    });
    headerActions.appendChild(favoriteButton);

    const baseServings = Math.max(1, Number(recipe.baseServings) || 1);
    const updateServings = (delta) => {
      const currentValue = state.servingOverrides[recipe.id] ?? baseServings;
      const nextValue = Math.max(1, Math.round(currentValue + delta));
      if (nextValue === currentValue) {
        return;
      }
      if (nextValue === baseServings) {
        delete state.servingOverrides[recipe.id];
      } else {
        state.servingOverrides[recipe.id] = nextValue;
      }
      renderApp();
    };

    const controls = document.createElement('div');
    controls.className = 'serving-controls';
    const increaseButton = document.createElement('button');
    increaseButton.type = 'button';
    increaseButton.className = 'serving-controls__chevron';
    increaseButton.textContent = '⌃';
    increaseButton.setAttribute('aria-label', `Increase servings for ${recipeNameForLabel}`);
    increaseButton.addEventListener('click', (event) => {
      event.stopPropagation();
      updateServings(1);
    });
    controls.appendChild(increaseButton);

    const display = document.createElement('div');
    display.className = 'serving-controls__display';
    display.textContent = `[${currentServings}] ${recipe.makes ? 'Batches' : 'Servings'}`;
    controls.appendChild(display);

    const decreaseButton = document.createElement('button');
    decreaseButton.type = 'button';
    decreaseButton.className = 'serving-controls__chevron';
    decreaseButton.textContent = '⌄';
    decreaseButton.setAttribute('aria-label', `Decrease servings for ${recipeNameForLabel}`);
    decreaseButton.addEventListener('click', (event) => {
      event.stopPropagation();
      updateServings(-1);
    });
    controls.appendChild(decreaseButton);
    headerActions.appendChild(controls);
    header.appendChild(headerActions);
    card.appendChild(header);

    const disclosure = document.createElement('details');
    disclosure.className = 'meal-card__disclosure';
    const summary = document.createElement('summary');
    summary.className = 'meal-card__details-toggle';
    summary.textContent = 'View recipe details';
    disclosure.appendChild(summary);

    const buildDetails = () => {
      if (disclosure.querySelector('[data-recipe-details-built="true"]')) return;
      disclosure.appendChild(buildMealCardDetails(recipe, currentServings, scale));
    };
    disclosure.addEventListener('toggle', () => {
      if (disclosure.open) {
        expandedRecipeIds.add(recipe.id);
        buildDetails();
      } else {
        expandedRecipeIds.delete(recipe.id);
      }
      summary.textContent = disclosure.open ? 'Hide recipe details' : 'View recipe details';
    });
    if (expandedRecipeIds.has(recipe.id)) {
      disclosure.open = true;
      summary.textContent = 'Hide recipe details';
      buildDetails();
    }
    card.appendChild(disclosure);

    return card;
  };

  const createPantryCard = (ingredient) => {
    const card = document.createElement('article');
    card.className = 'pantry-card';

    const entry = getPantryEntry(ingredient.slug);
    const favorite = isPantryFavorite(ingredient.slug);
    if (favorite) {
      card.classList.add('pantry-card--favorite');
    }

    const details = document.createElement('div');
    details.className = 'pantry-card__details';

    const header = document.createElement('div');
    header.className = 'pantry-card__header';

    const title = document.createElement('h3');
    title.className = 'pantry-card__name';
    title.textContent = ingredient.name;
    header.appendChild(title);

    const headerActions = document.createElement('div');
    headerActions.className = 'pantry-card__header-actions';

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.className = 'pantry-card__favorite-button';
    favoriteButton.innerHTML = '<span aria-hidden="true">♥</span>';
    const favoriteLabel = favorite
      ? `Remove ${ingredient.name} from favorite pantry items`
      : `Mark ${ingredient.name} as a favorite pantry item`;
    favoriteButton.setAttribute('aria-label', favoriteLabel);
    favoriteButton.title = favoriteLabel;
    favoriteButton.setAttribute('aria-pressed', favorite ? 'true' : 'false');
    if (favorite) {
      favoriteButton.classList.add('pantry-card__favorite-button--active');
    }
    favoriteButton.addEventListener('click', (event) => {
      event.preventDefault();
      togglePantryFavorite(ingredient.slug);
    });
    headerActions.appendChild(favoriteButton);

    const inlineControls = document.createElement('div');
    inlineControls.className = 'pantry-card__inline-controls';

    const quantityInput = document.createElement('input');
    quantityInput.className = 'pantry-card__inline-input pantry-card__inline-input--quantity';
    quantityInput.type = 'number';
    quantityInput.min = '0';
    quantityInput.step = '0.25';
    quantityInput.inputMode = 'decimal';
    quantityInput.autocomplete = 'off';
    quantityInput.setAttribute('aria-label', `Quantity for ${ingredient.name}`);
    quantityInput.title = `Quantity for ${ingredient.name}`;
    if (entry.quantity !== undefined && entry.quantity !== '') {
      quantityInput.value = entry.quantity;
    } else {
      quantityInput.value = '';
    }
    quantityInput.placeholder = '0';
    quantityInput.addEventListener('input', (event) => {
      updatePantryEntry(ingredient.slug, { quantity: event.target.value });
    });
    inlineControls.appendChild(quantityInput);

    const unitInput = document.createElement('input');
    unitInput.className = 'pantry-card__inline-input pantry-card__inline-input--unit';
    unitInput.type = 'text';
    unitInput.setAttribute('list', 'pantry-unit-options');
    unitInput.placeholder = DEFAULT_PANTRY_UNIT;
    const normalizedUnit = entry.unit || DEFAULT_PANTRY_UNIT;
    unitInput.value = normalizedUnit === DEFAULT_PANTRY_UNIT ? '' : normalizedUnit;
    unitInput.autocomplete = 'off';
    unitInput.spellcheck = false;
    unitInput.setAttribute('aria-label', `Unit for ${ingredient.name}`);
    unitInput.title = `Unit for ${ingredient.name}`;
    const handleUnitChange = (event) => {
      updatePantryEntry(ingredient.slug, { unit: event.target.value });
    };
    unitInput.addEventListener('input', handleUnitChange);
    unitInput.addEventListener('change', handleUnitChange);
    inlineControls.appendChild(unitInput);
    headerActions.appendChild(inlineControls);
    header.appendChild(headerActions);
    details.appendChild(header);

    if (Array.isArray(ingredient.tags) && ingredient.tags.length) {
      const tags = document.createElement('div');
      tags.className = 'pantry-card__tags';
      ingredient.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        tags.appendChild(span);
      });
      details.appendChild(tags);
    }

    card.appendChild(details);

    return card;
  };

  const ensureRecipePaginationControls = (pageState) => {
    let navigation = document.getElementById('recipe-pagination');
    if (!(navigation instanceof HTMLElement)) {
      navigation = document.createElement('nav');
      navigation.id = 'recipe-pagination';
      navigation.className = 'recipe-pagination';
      navigation.setAttribute('aria-label', 'Recipe result pages');

      const previous = document.createElement('button');
      previous.type = 'button';
      previous.className = 'recipe-pagination__button';
      previous.dataset.recipePageAction = 'previous';
      previous.textContent = 'Previous';
      previous.addEventListener('click', () => {
        recipePage = Math.max(1, recipePage - 1);
        renderMeals();
        elements.mealGrid?.scrollIntoView?.({ block: 'start' });
      });

      const status = document.createElement('span');
      status.className = 'recipe-pagination__status';
      status.setAttribute('aria-live', 'polite');

      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'recipe-pagination__button';
      next.dataset.recipePageAction = 'next';
      next.textContent = 'Next';
      next.addEventListener('click', () => {
        recipePage += 1;
        renderMeals();
        elements.mealGrid?.scrollIntoView?.({ block: 'start' });
      });

      navigation.append(previous, status, next);
      elements.mealGrid.insertAdjacentElement('afterend', navigation);
    }

    const previous = navigation.querySelector('[data-recipe-page-action="previous"]');
    const next = navigation.querySelector('[data-recipe-page-action="next"]');
    const status = navigation.querySelector('.recipe-pagination__status');
    navigation.hidden = pageState.totalItems === 0;
    if (previous instanceof HTMLButtonElement) previous.disabled = pageState.currentPage <= 1;
    if (next instanceof HTMLButtonElement) next.disabled = pageState.currentPage >= pageState.pageCount;
    if (status instanceof HTMLElement) {
      const start = pageState.totalItems ? pageState.startIndex + 1 : 0;
      status.textContent = `Showing ${start.toLocaleString()}–${pageState.endIndex.toLocaleString()} of ${pageState.totalItems.toLocaleString()} · Page ${pageState.currentPage} of ${pageState.pageCount}`;
    }
    return navigation;
  };

  const renderMeals = () => {
    if (!elements.mealGrid) {
      return;
    }
    const filters = ensureMealFilters();
    const ids = getMealFilterSelectedFamilyMemberIds();
    const constraints = getMemberConstraints(ids);
    const tokens = familyDislikes.normalizeTokenList(constraints.flatMap(({ dislikeTokens }) => dislikeTokens));
    const inventoryProfiles = readStockProfiles();
    const ownedGear = equipmentModel.getOwnedEquipmentTokens(ensureKitchenInventory(), equipmentIndex);
    const excludedGear = getTriStateSets(filters, 'equipment').exclude;
    const eligibleGear = new Set(Array.from(ownedGear).filter((token) => !excludedGear.has(token)));
    const getEquipmentFit = (recipe) => {
      const missing = equipmentModel.getMissingRecipeRequirements(recipe, eligibleGear, equipmentIndex);
      return {
        status: !missing.length ? 'ready' : ownedGear.size ? 'missing' : 'unchecked',
        missingLabels: missing.map((requirement) => getEquipmentRequirementTokens(requirement)
          .filter((token) => !excludedGear.has(token))
          .map((token) => equipmentIndex.byToken.get(token).name).join(' or ')
          || formatEquipmentRequirement(requirement) || 'Unlisted equipment'),
      };
    };
    const dietPlans = new Map();
    const getDietPlan = (recipe) => {
      if (!dietPlans.has(recipe.id)) dietPlans.set(recipe.id, getRecipeDietPlan(recipe, constraints, filters));
      return dietPlans.get(recipe.id);
    };
    const stockFitCache = new Map();
    const getStockFit = (recipe) => {
      if (!stockFitCache.has(recipe.id)) stockFitCache.set(recipe.id, getRecipeStockFit(recipe, filters, constraints, inventoryProfiles, getDietPlan(recipe)));
      return stockFitCache.get(recipe.id);
    };
    const familyRecipes = constraints.length
      ? recipes.filter((recipe) => !constraints.some((member) => getRecipeConflicts(recipe, member).length) && getDietPlan(recipe).ok)
      : recipes;
    const filteredRecipes = familyRecipes.filter((recipe) => matchesMealFilters(recipe, getStockFit));
    const nextFilterSignature = JSON.stringify([filters, tokens]);
    if (recipeFilterSignature && recipeFilterSignature !== nextFilterSignature) {
      recipePage = 1;
      expandedRecipeIds.clear();
    }
    recipeFilterSignature = nextFilterSignature;
    const pagination = window.BlissfulRecipePagination?.paginateItems?.(
      filteredRecipes,
      recipePage,
      RECIPE_PAGE_SIZE,
    ) || {
      items: filteredRecipes.slice(0, RECIPE_PAGE_SIZE),
      currentPage: 1,
      pageCount: 1,
      pageSize: RECIPE_PAGE_SIZE,
      totalItems: filteredRecipes.length,
      startIndex: 0,
      endIndex: Math.min(filteredRecipes.length, RECIPE_PAGE_SIZE),
    };
    recipePage = pagination.currentPage;
    elements.mealGrid.innerHTML = '';
    elements.mealGrid.dataset.totalResults = String(pagination.totalItems);
    elements.mealGrid.dataset.page = String(pagination.currentPage);
    elements.mealGrid.dataset.pageSize = String(pagination.pageSize);
    if (pagination.items.length) {
      pagination.items.forEach((recipe) => {
        const card = createMealCard(recipe);
        if (getDietPlan(recipe).swaps.length) {
          const note = document.createElement('p');
          note.className = 'meal-card__diet-adaptation';
          note.textContent = `Meets selected diets with reviewed swaps: ${getDietPlan(recipe).swaps.map(describeSwap).join('; ')}.`;
          card.appendChild(note);
        }
        elements.mealGrid.appendChild(card);
      });
    } else {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const heading = document.createElement('h3');
      const paragraph = document.createElement('p');
      if (filters.favoritesOnly) {
        heading.textContent = 'No favorite recipes yet';
        paragraph.textContent =
          'Tap the heart icon on any recipe to save it as a favorite and quickly find it here.';
      } else {
        heading.textContent = 'No recipes found';
        paragraph.textContent =
          'Try removing a filter or adding more pantry items to expand your options.';
      }
      empty.appendChild(heading);
      empty.appendChild(paragraph);
      elements.mealGrid.appendChild(empty);
    }
    ensureRecipePaginationControls(pagination);
    window.dispatchEvent(new CustomEvent('blissful-recipe-results-change', {
      detail: {
        totalResults: pagination.totalItems,
        page: pagination.currentPage,
        pageSize: pagination.pageSize,
      },
    }));

    const productivityUi = window.BlissfulProductivityUI;
    if (productivityUi && typeof productivityUi.render === 'function') {
      productivityUi.render({
        recipes,
        discoveryRecipes: familyRecipes,
        getRecipeFit: getStockFit,
        getEquipmentFit,
        recipeById: recipeLookupById,
        recipeIngredientMatches,
        ingredientBySlug,
        substitutionGraph,
        pantryInventory: state.pantryInventory,
        substitutionsAllowed: Boolean(filters.substitutionsAllowed),
      });
    }
  };

  // Keep category disclosure separate from persistent ownership and browse filters.
  const kitchenCategoryDisclosure = new Map();
  const defaultOpenKitchenCategories = new Set(['Cookware', 'Prep & Measuring']);

  const setKitchenItemOwned = (itemId, owned) => {
    if (!equipmentIndex.byToken.has(itemId)) return;
    const inventory = ensureKitchenInventory();
    if (owned) inventory.add(itemId);
    else inventory.delete(itemId);
    persistAppState();
    renderKitchen();
    const replacement = elements.kitchenList.querySelector(`[data-kitchen-id="${CSS.escape(itemId)}"]`);
    (replacement || document.querySelector('#kitchen-browse [aria-pressed="true"]'))?.focus({ preventScroll: true });
  };

  const setKitchenInventory = (next) => {
    state.kitchenInventory = sanitizeKitchenInventory(next);
    persistAppState();
    if (state.activeView === 'kitchen') renderKitchen();
    else if (state.activeView === 'meals') renderMeals();
  };

  const createKitchenItemRow = (item, owned) => {
    const li = document.createElement('li');
    li.className = 'kitchen-list__item';
    const label = document.createElement('label');
    label.className = 'kitchen-list__label';
    if (owned) label.dataset.owned = 'true';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'kitchen-list__checkbox';
    input.dataset.kitchenId = item.id;
    input.checked = owned;
    input.value = item.id;
    const name = document.createElement('span');
    name.className = 'kitchen-list__name';
    name.textContent = item.name;
    const usage = document.createElement('span');
    usage.className = 'kitchen-list__usage';
    usage.textContent = item.count
      ? `Listed by ${item.count.toLocaleString()} ${item.count === 1 ? 'recipe' : 'recipes'}` : '';
    label.append(input, name, usage);
    li.appendChild(label);
    return li;
  };

  const renderKitchen = () => {
    if (!elements.kitchenList || !elements.kitchenCount) return;
    const filters = ensureKitchenFilters();
    const query = filters.search.trim();
    const isSearching = Boolean(equipmentModel.normalizeEquipmentSearch(query));
    const all = filters.scope === 'all';
    const owned = equipmentModel.getOwnedEquipmentTokens(ensureKitchenInventory(), equipmentIndex);
    const selectedCategories = new Set(filters.categories);
    const filteredItems = kitchenItems.filter((item) => {
      // Search spans scopes and specialty/category filters so a known item is findable.
      if (isSearching) return equipmentModel.matchesEquipmentSearch(item, query);
      if (selectedCategories.size && !selectedCategories.has(item.category)) return false;
      if (!all) return Boolean(item.everyday || owned.has(item.id));
      return !filters.specialty || (item.specialties || []).includes(filters.specialty);
    });

    const browse = document.getElementById('kitchen-browse');
    browse?.querySelectorAll('[data-kitchen-scope]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.kitchenScope === filters.scope));
    });
    const specialties = document.getElementById('kitchen-specialties');
    if (specialties) {
      specialties.hidden = !all || isSearching;
      specialties.querySelectorAll('[data-kitchen-specialty]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.kitchenSpecialty === filters.specialty));
      });
    }
    const status = document.getElementById('kitchen-browse-status');
    if (status) {
      status.textContent = isSearching
        ? `Searching all equipment · ${filteredItems.length} results`
        : `${filteredItems.length} shown${all ? '' : ' · Everyday tools plus what you own'}`;
    }

    elements.kitchenCount.textContent = owned.size.toLocaleString();
    elements.kitchenCount.setAttribute('aria-label', `${owned.size.toLocaleString()} equipment types marked owned`);
    elements.kitchenList.replaceChildren();

    if (!filteredItems.length) {
      const empty = document.createElement('li');
      empty.className = 'empty-state kitchen-list__empty';
      const heading = document.createElement('h3');
      heading.textContent = 'No kitchen tools found';
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Try another search or clear the filters.';
      empty.append(heading, paragraph);
      elements.kitchenList.append(empty);
      return;
    }

    const byCategory = new Map(equipmentCategoryOptions.map((category) => [category, []]));
    filteredItems.forEach((item) => byCategory.get(item.category)?.push(item));
    const fragment = document.createDocumentFragment();
    for (const [category, items] of byCategory) {
      if (!items.length) continue;
      const group = document.createElement('li');
      group.className = 'kitchen-category';
      const details = document.createElement('details');
      details.className = 'kitchen-category__details';
      const forcedOpen = isSearching || Boolean(all && filters.specialty) || selectedCategories.size > 0;
      const initialOpen = forcedOpen || (kitchenCategoryDisclosure.get(category)
        ?? (defaultOpenKitchenCategories.has(category) || items.some((item) => owned.has(item.id))));
      details.open = initialOpen;
      const summary = document.createElement('summary');
      summary.className = 'kitchen-category__summary';
      summary.textContent = category;
      const count = document.createElement('span');
      count.className = 'kitchen-category__count';
      count.textContent = `${items.filter((item) => owned.has(item.id)).length} / ${items.length} owned`;
      summary.append(count);
      const rows = document.createElement('ul');
      rows.className = 'kitchen-category__items';
      items.forEach((item) => rows.append(createKitchenItemRow(item, owned.has(item.id))));
      details.append(summary, rows);
      summary.addEventListener('click', () => {
        if (!forcedOpen) kitchenCategoryDisclosure.set(category, !details.open);
      });
      group.append(details);
      fragment.append(group);
    }
    elements.kitchenList.append(fragment);
  };

  const bindKitchenBrowse = () => {
    const browse = document.getElementById('kitchen-browse');
    const specialties = document.getElementById('kitchen-specialties');
    if (!browse || !specialties) return;
    ['', ...kitchenSpecialties].forEach((value) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.kitchenSpecialty = value;
      button.textContent = value || 'All specialties';
      specialties.append(button);
    });
    browse.addEventListener('click', (event) => {
      const button = event.target instanceof Element
        ? event.target.closest('[data-kitchen-scope], [data-kitchen-specialty]')
        : null;
      if (!button) return;
      const filters = ensureKitchenFilters();
      if (button.hasAttribute('data-kitchen-scope')) {
        filters.scope = button.dataset.kitchenScope === 'all' ? 'all' : 'everyday';
      } else {
        filters.specialty = button.dataset.kitchenSpecialty;
      }
      renderKitchen();
      persistAppState();
    });
  };

  const renderPantry = () => {
    if (!elements.pantryGrid || !elements.pantryCount) return;
    const { search, categories, tags, allergens } = state.pantryFilters;
    const query = search.trim().toLowerCase();
    const favorites = state.favoritePantryItems instanceof Set ? state.favoritePantryItems : new Set();
    const filteredItems = ingredients
      .filter((ingredient) => {
        const ingredientTags = Array.isArray(ingredient.tags) ? ingredient.tags : [];
        const category = ingredient.category;
        if (categories.length && (!category || !categories.includes(category))) return false;
        if (tags.length && !tags.every((tag) => ingredientTags.includes(tag))) return false;
        if (allergens.length && !allergens.every((tag) => ingredientTags.includes(tag))) return false;
        if (!query) return true;
        const haystack = `${ingredient.name} ${ingredient.slug} ${ingredientTags.join(' ')}`.toLowerCase();
        return haystack.includes(query);
      })
      .sort((a, b) => {
        const rankA = categoryRanks.get(a.category) ?? 0;
        const rankB = categoryRanks.get(b.category) ?? 0;
        if (rankA !== rankB) return rankA - rankB;
        const favoriteA = favorites.has(a.slug) ? 1 : 0;
        const favoriteB = favorites.has(b.slug) ? 1 : 0;
        if (favoriteA !== favoriteB) return favoriteB - favoriteA;
        return a.name.localeCompare(b.name);
      });

    elements.pantryCount.textContent = filteredItems.length;
    elements.pantryGrid.innerHTML = '';
    if (!filteredItems.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const heading = document.createElement('h3');
      heading.textContent = 'No pantry items found';
      const paragraph = document.createElement('p');
      paragraph.textContent = 'Try adjusting your filters or search to find more ingredients.';
      empty.appendChild(heading);
      empty.appendChild(paragraph);
      elements.pantryGrid.appendChild(empty);
      return;
    }

    const groupedItems = [];
    filteredItems.forEach((ingredient) => {
      const categoryName = ingredient.category || 'Uncategorized';
      const previous = groupedItems[groupedItems.length - 1];
      if (!previous || previous.category !== categoryName) {
        groupedItems.push({ category: categoryName, items: [ingredient] });
      } else {
        previous.items.push(ingredient);
      }
    });

    groupedItems.forEach((group) => {
      const section = document.createElement('section');
      section.className = 'pantry-category';

      const heading = document.createElement('h3');
      heading.className = 'pantry-category__title';
      heading.textContent = group.category;
      section.appendChild(heading);

      const list = document.createElement('div');
      list.className = 'pantry-category__list';
      group.items.forEach((ingredient) => {
        list.appendChild(createPantryCard(ingredient));
      });
      section.appendChild(list);

      elements.pantryGrid.appendChild(section);
    });
  };

  const updateView = () => {
    elements.viewToggleButtons.forEach((button) => {
      const target = button.dataset.viewTarget;
      const isActive = target === state.activeView;
      button.classList.toggle('view-toggle__button--active', isActive);
      if (isActive) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });
    const hideFilter = state.activeView === 'meal-plan' || state.activeView === 'family';
    if (elements.mealView) {
      elements.mealView.hidden = state.activeView !== 'meals';
    }
    if (elements.kitchenView) {
      elements.kitchenView.hidden = state.activeView !== 'kitchen';
    }
    if (elements.pantryView) {
      elements.pantryView.hidden = state.activeView !== 'pantry';
    }
    if (elements.familyView) {
      elements.familyView.hidden = state.activeView !== 'family';
    }
    if (elements.mealPlanView) {
      elements.mealPlanView.hidden = state.activeView !== 'meal-plan';
    }
    if (state.activeView !== 'meal-plan') {
      closeMealPlanDayModal();
    }
    if (elements.appLayout) {
      elements.appLayout.classList.toggle('layout--single-column', hideFilter);
    }
    if (elements.filterPanel) {
      elements.filterPanel.hidden = hideFilter;
      if (hideFilter) {
        elements.filterPanel.setAttribute('aria-hidden', 'true');
      } else {
        elements.filterPanel.removeAttribute('aria-hidden');
      }
    }
    closePrimaryNav();
    scheduleMealPlanLayoutUpdate();
  };

  const renderApp = () => {
    applyColorTheme(false);
    configureFilterPanel();
    if (state.activeView === 'meals') {
      renderMeals();
    } else if (state.activeView === 'kitchen') {
      renderKitchen();
    } else if (state.activeView === 'pantry') {
      renderPantry();
    } else if (state.activeView === 'family') {
      renderFamily();
    } else {
      renderMealPlan();
    }
    updateView();
    persistAppState();
    refreshSmartShopping();
  };

  const applyStarterState = (starterState) => {
    if (!starterState || typeof starterState !== 'object') {
      return false;
    }

    const familyMembers = sanitizeFamilyMembers(starterState.familyMembers);
    state.activeView = AVAILABLE_VIEWS.includes(starterState.activeView)
      ? starterState.activeView
      : 'meals';
    state.familyMembers = familyMembers;
    state.mealFilters = sanitizeMealFilters(starterState.mealFilters, familyMembers);
    state.pantryFilters = sanitizePantryFilters(starterState.pantryFilters);
    state.kitchenFilters = sanitizeKitchenFilters(starterState.kitchenFilters);
    state.mealPlanViewMode = MEAL_PLAN_VIEW_MODES.includes(starterState.mealPlanViewMode)
      ? starterState.mealPlanViewMode
      : DEFAULT_MEAL_PLAN_MODE;
    state.mealPlanMemberFilter = sanitizeMealPlanMemberFilter(
      starterState.mealPlanMemberFilter,
      familyMembers,
    );
    state.mealPlanMacroSelection = sanitizeMealPlanMacroSelection(
      starterState.mealPlanMacroSelection,
      familyMembers,
    );
    state.servingOverrides = sanitizeServingOverrides(starterState.servingOverrides);
    state.notes = sanitizeNotes(starterState.notes);
    state.openNotes = sanitizeOpenNotes(starterState.openNotes);
    state.pantryInventory = sanitizePantryInventory(starterState.pantryInventory);
    state.kitchenInventory = sanitizeKitchenInventory(starterState.kitchenInventory);
    renderApp();
    return true;
  };

  const getEffectiveCookingRecipe = (recipeId) => {
    const recipe = recipeLookupById.get(recipeId);
    if (!recipe) return null;
    const filters = ensureMealFilters();
    const constraints = getMemberConstraints(getMealFilterSelectedFamilyMemberIds());
    const swaps = constraints.some((member) => getRecipeConflicts(recipe, member).length)
      ? [] : getRecipeStockFit(recipe, filters, constraints).substitutions;
    return { recipe: applyRecipeSwaps(recipe, swaps), swaps };
  };

  window.BlissfulApp = Object.assign({}, window.BlissfulApp || {}, {
    applyStarterState,
    setKitchenInventory,
    getEffectiveCookingRecipe,
    removeMemberDislikes,
  });

  const enhanceRecipesHeader = () => {
    const headerRow = document.querySelector('#recipes-page .topbar__row');
    if (!headerRow) {
      return;
    }

    const ensureChipRole = (selector, role) => {
      const chip = headerRow.querySelector(selector);
      if (chip && !chip.hasAttribute('data-chip')) {
        chip.setAttribute('data-chip', role);
      }
      return chip;
    };

    ensureChipRole('.nav-chip--settings', 'settings');
    ensureChipRole('.nav-chip--tabs', 'tabs');
    ensureChipRole('.nav-chip--filters', 'filters');
    ensureChipRole('.nav-chip--actions', 'actions');

    const settingsPanel = headerRow.querySelector('#settings-panel');
    if (settingsPanel) {
      settingsPanel.classList.remove('icon-btn', 'tab');
      const settingsSummary = settingsPanel.querySelector('summary');
      if (settingsSummary) {
        settingsSummary.classList.add('settings-btn');
        settingsSummary.classList.remove('icon-btn', 'tab');
      }

      const topbar = headerRow.closest('.topbar');
      const updateSettingsOverflow = () => {
        const isOpen = settingsPanel.hasAttribute('open');
        headerRow.classList.toggle('topbar__row--settings-open', isOpen);
        if (topbar) {
          topbar.classList.toggle('topbar--settings-open', isOpen);
        }
      };

      settingsPanel.addEventListener('toggle', updateSettingsOverflow);
      updateSettingsOverflow();
    }

    const tabsChip =
      headerRow.querySelector('[data-chip="tabs"]') || headerRow.querySelector('.nav-chip--tabs');
    if (tabsChip) {
      let tabsList = tabsChip.querySelector('.tabs-list');
      if (!tabsList) {
        tabsList = document.createElement('div');
        tabsList.className = 'tabs-list';
        const tabButtons = Array.from(tabsChip.querySelectorAll('button.tab, a.tab'));
        tabButtons.forEach((button) => tabsList.appendChild(button));
        tabsChip.insertBefore(tabsList, tabsChip.firstChild || null);
      }

      const gear = tabsChip.querySelector('.settings-btn');
      if (gear) {
        gear.classList.add('settings-btn');
        gear.classList.remove('icon-btn', 'tab');
      }
    }

    const quickFilters =
      document.querySelector('#quick-filters') ||
      document.querySelector('.quick-filters');
    if (quickFilters && !quickFilters.closest('.nav-chip')) {
      const controls = Array.from(quickFilters.querySelectorAll('button, a'));
      if (controls.length) {
        const chip = document.createElement('div');
        chip.className = 'nav-chip nav-chip--filters';
        chip.setAttribute('data-chip', 'filters');
        controls.forEach((control) => {
          control.classList.add('icon-btn');
        });
        chip.append(...controls);
        headerRow.insertBefore(chip, headerRow.children[1] || null);
      }
    }

    const holidayButton =
      document.querySelector('#holiday-settings-button') ||
      document.querySelector('#holiday-theme-settings') ||
      headerRow.querySelector('.holiday-settings-btn');
    if (holidayButton instanceof HTMLElement) {
      holidayButton.classList.add('holiday-settings-btn');
      if (!holidayButton.querySelector('svg .gear-hole')) {
        holidayButton.innerHTML = `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19.14 12.94a7.9 7.9 0 0 0 .05-.94 7.9 7.9 0 0 0-.05-.94l2.02-1.57a.6.6 0 0 0 .14-.77l-1.91-3.3a.6.6 0 0 0-.72-.27l-2.38.96a7.53 7.53 0 0 0-1.63-.95l-.36-2.54A.6.6 0 0 0 13.1 1h-3.2a.6.6 0 0 0-.59.52l-.36 2.54c-.58.24-1.13.55-1.63.95l-2.38-.96a.6.6 0 0 0-.72.27L2.31 8.12a.6.6 0 0 0 .14.77l2.02 1.57c-.03.31-.05.62-.05.94s.02.63.05.94L2.45 14.9a.6.6 0 0 0-.14.77l1.91 3.3c.16.28.5.4.8.27l2.38-.96c.5.4 1.05.71 1.63.95l.36 2.54c.05.29.3.53.59.53h3.2c.29 0 .54-.24.59-.53l.36-2.54c.58-.24 1.13-.55 1.63-.95l2.38.96c.3.13.64.01.8-.27l1.91-3.3a.6.6 0 0 0-.14-.77l-2.02-1.57Z" />
            <circle class="gear-hole" cx="12" cy="12" r="3.2" />
          </svg>
        `.trim();
      }
    }
  };

  const bindEvents = () => {
    bindKitchenBrowse();
    document.getElementById('family-diet-mode')?.addEventListener('click', (event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-family-diet-mode]') : null;
      if (!button) return;
      ensureMealFilters().familyDietMode = normalizeFamilyDietMode(button.dataset.familyDietMode);
      renderApp();
    });
    const refreshStockProfile = () => {
      refreshSmartShopping();
      if (state.activeView === 'meals') renderMeals();
    };
    window.addEventListener('blissful-inventory-unit-profile-change', refreshStockProfile);
    window.addEventListener('storage', (event) => {
      if (event.key === window.BlissfulInventoryUnits.PROFILE_STORAGE_KEY) {
        refreshStockProfile();
        return;
      }
      if (event.key !== familyDislikes.STORAGE_KEY) return;
      refreshScheduleDialogMembersIfOpen();
      refreshSmartShopping();
      if (state.activeView === 'meals') renderMeals();
      else if (state.activeView === 'family') renderFamily();
      else if (state.activeView === 'meal-plan') renderMealPlan();
    });

    elements.viewToggleButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const target = button.dataset.viewTarget;
        if (target && target !== state.activeView) {
          state.activeView = target;
          configuredFilterView = null;
          renderApp();
          closePrimaryNav();
        }
      });
    });

    if (elements.primaryNavToggle) {
      elements.primaryNavToggle.addEventListener('click', () => {
        togglePrimaryNav();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closePrimaryNav();
      }
    });

    document.addEventListener('click', (event) => {
      if (!primaryNavExpanded) {
        return;
      }
      const target = event.target;
      if (
        (elements.primaryNav && elements.primaryNav.contains(target))
        || (elements.primaryNavToggle && elements.primaryNavToggle.contains(target))
      ) {
        return;
      }
      closePrimaryNav();
    });

    if (Array.isArray(elements.mealPlanModeButtons)) {
      elements.mealPlanModeButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const mode = button.dataset.mealPlanMode;
          if (mode) {
            setMealPlanViewMode(mode);
          }
        });
      });
    }

    if (elements.mealPlanPrevButton) {
      elements.mealPlanPrevButton.addEventListener('click', () => {
        adjustMealPlanSelection(-1);
      });
    }

    if (elements.mealPlanNextButton) {
      elements.mealPlanNextButton.addEventListener('click', () => {
        adjustMealPlanSelection(1);
      });
    }

    if (elements.mealPlanDayDetails) {
      elements.mealPlanDayDetails.addEventListener('click', handleMealPlanDayContainerClick);
      elements.mealPlanDayDetails.addEventListener('change', handleMealPlanDayContainerChange);
    }

    if (dayModalState.body) {
      dayModalState.body.addEventListener('click', handleMealPlanDayContainerClick);
      dayModalState.body.addEventListener('change', handleMealPlanDayContainerChange);
    }

    if (dayModalState.backdrop) {
      dayModalState.backdrop.addEventListener('click', () => {
        closeMealPlanDayModal();
      });
    }

    if (dayModalState.closeButton) {
      dayModalState.closeButton.addEventListener('click', () => {
        closeMealPlanDayModal();
      });
    }

    if (elements.filterSearch) {
      elements.filterSearch.addEventListener('input', (event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement)) {
          return;
        }
        const filters = getActiveFilters();
        if (!filters) {
          input.value = '';
          return;
        }
        filters.search = input.value;
        renderApp();
      });
    }

    if (elements.resetButton) {
      elements.resetButton.addEventListener('click', () => {
        if (state.activeView === 'meals') {
          state.mealFilters = getDefaultMealFilters();
        } else if (state.activeView === 'pantry') {
          state.pantryFilters = getDefaultPantryFilters();
        } else if (state.activeView === 'kitchen') {
          state.kitchenFilters = getDefaultKitchenFilters();
        }
        renderApp();
      });
    }

    if (elements.favoriteFilterToggle) {
      elements.favoriteFilterToggle.addEventListener('click', () => {
        if (state.activeView !== 'meals') return;
        const filters = ensureMealFilters();
        filters.favoritesOnly = !filters.favoritesOnly;
        renderApp();
      });
    }

    if (elements.pantryOnlyToggle) {
      elements.pantryOnlyToggle.addEventListener('click', () => {
        if (state.activeView !== 'meals') return;
        const filters = ensureMealFilters();
        filters.pantryOnly = !filters.pantryOnly;
        renderApp();
      });
    }

    if (elements.substitutionToggle) {
      elements.substitutionToggle.addEventListener('click', () => {
        if (state.activeView !== 'meals') return;
        const filters = ensureMealFilters();
        filters.substitutionsAllowed = !filters.substitutionsAllowed;
        renderApp();
      });
    }

    if (elements.familyAddButton) {
      elements.familyAddButton.addEventListener('click', () => {
        addFamilyMember();
      });
    }

    if (elements.familyMemberList) {
      elements.familyMemberList.addEventListener('input', (event) => {
        const target = event.target;
        if (
          !(
            target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
          )
        ) {
          return;
        }
        if (target instanceof HTMLInputElement && target.type === 'checkbox') {
          return;
        }
        const field = target.dataset.familyField;
        const card = target.closest('[data-family-id]');
        if (!field || !card) {
          return;
        }
        updateFamilyMember(card.dataset.familyId, field, target.value, { skipRender: true });
      });
      elements.familyMemberList.addEventListener('change', (event) => {
        const target = event.target;
        if (
          !(
            target instanceof HTMLInputElement
            || target instanceof HTMLSelectElement
            || target instanceof HTMLTextAreaElement
          )
        ) {
          return;
        }
        const field = target.dataset.familyField;
        const card = target.closest('[data-family-id]');
        if (!field || !card) {
          return;
        }
        if (
          target instanceof HTMLInputElement
          && target.type === 'checkbox'
          && (field === 'diets' || field === 'allergies')
        ) {
          const values = Array.from(
            card.querySelectorAll(`input[data-family-field="${field}"]`),
          )
            .filter((input) => input instanceof HTMLInputElement && input.checked)
            .map((input) => input.value);
          updateFamilyMember(card.dataset.familyId, field, values);
          return;
        }
        updateFamilyMember(card.dataset.familyId, field, target.value);
      });
      elements.familyMemberList.addEventListener('click', (event) => {
        const removeButton =
          event.target instanceof Element ? event.target.closest('[data-remove-family]') : null;
        if (removeButton) {
          const { removeFamily } = removeButton.dataset;
          if (removeFamily) {
            removeFamilyMember(removeFamily);
          }
        }
      });
    }

    if (elements.kitchenList) {
      elements.kitchenList.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement) || target.type !== 'checkbox') {
          return;
        }
        const itemId = target.dataset.kitchenId || target.value;
        setKitchenItemOwned(itemId, target.checked);
      });
    }

    if (Array.isArray(elements.modeToggleButtons)) {
      elements.modeToggleButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const mode = button.dataset.theme || button.dataset.mode;
          if (mode) {
            setThemeMode(mode);
          }
        });
      });
    }

    if (Array.isArray(elements.themePaletteColorInputs)) {
      elements.themePaletteColorInputs.forEach((input) => {
        input.addEventListener('input', (event) => {
          const target = event.target;
          if (!(target instanceof HTMLInputElement)) {
            return;
          }
          const role = target.dataset.colorRole;
          if (!role) {
            return;
          }
          const changed = updateThemePaletteValue(role, target.value);
          if (changed) {
            applyColorTheme();
          }
          renderThemePaletteControls();
        });
      });
    }

    if (Array.isArray(elements.themePaletteTextInputs)) {
      elements.themePaletteTextInputs.forEach((input) => {
        input.addEventListener('change', (event) => {
          const target = event.target;
          if (!(target instanceof HTMLInputElement)) {
            return;
          }
          const role = target.dataset.colorRole;
          if (!role) {
            return;
          }
          const changed = updateThemePaletteValue(role, target.value);
          if (changed) {
            applyColorTheme();
          }
          renderThemePaletteControls();
        });
      });
    }

    if (elements.holidayThemeToggle) {
      elements.holidayThemeToggle.addEventListener('change', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement)) {
          return;
        }
        state.holidayThemesEnabled = Boolean(target.checked);
        persistHolidayThemePreferences();
        updateHolidayThemeToggle();
        applyColorTheme();
      });
    }

    if (elements.holidayThemeSettings) {
      elements.holidayThemeSettings.addEventListener('click', () => {
        openHolidayThemeDialog();
      });
    }

    if (Array.isArray(elements.measurementToggleButtons)) {
      elements.measurementToggleButtons.forEach((button) => {
        button.addEventListener('click', () => {
          const system = button.dataset.measurement;
          if (system) {
            setMeasurementSystem(system);
          }
        });
      });
    }

    window.addEventListener('resize', scheduleMealPlanLayoutUpdate);
    try {
      const orientationQuery = window.matchMedia('(orientation: landscape)');
      if (orientationQuery) {
        const listener = scheduleMealPlanLayoutUpdate;
        if (typeof orientationQuery.addEventListener === 'function') {
          orientationQuery.addEventListener('change', listener);
        } else if (typeof orientationQuery.addListener === 'function') {
          orientationQuery.addListener(listener);
        }
      }
    } catch (error) {
      // Orientation queries may not be supported in all environments; ignore errors.
    }
  };

  const init = () => {
    cacheElements();
    enhanceRecipesHeader();
    bindEvents();
    initThemeControls();
    initMeasurementControls();
    renderApp();

    const isDevEnv =
      typeof process === 'undefined'
        ? true
        : !process || !process.env || process.env.NODE_ENV !== 'production';
    if (isDevEnv && typeof document !== 'undefined') {
      const violate = [];
      document
        .querySelectorAll('.card, .panel, .filter-category, .filter-chip')
        .forEach((el) => {
          const cs = window.getComputedStyle(el);
          const fill = cs.backgroundColor;
          const border = cs.borderTopColor;
          if (fill && border && fill === border) {
            violate.push(el);
          }
        });
      if (violate.length) {
        console.warn('[Theme] Same-color adjacency detected on', violate);
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
