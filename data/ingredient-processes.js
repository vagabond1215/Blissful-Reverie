;(function (global) {
  const processes = [
    {
      id: 'hot-smoked-salmon',
      name: 'Hot-Smoked Salmon',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'seafood-salmon', quantity: 1, unit: 'pound' },
        { slug: 'spice-kosher-salt', quantity: 1, unit: 'tbsp' },
        { slug: 'sweetener-brown-sugar', quantity: 1, unit: 'tbsp' },
      ],
      output: { slug: 'seafood-salmon-smoked', quantity: 12, unit: 'oz' },
      equipment: ['Smoker or covered grill', 'Food thermometer'],
      instructions: [
        'Season the salmon with salt and brown sugar and refrigerate while the smoker or grill is prepared.',
        'Hot-smoke over indirect heat until the center of the thickest portion reaches 145°F (63°C).',
        'Cool promptly, portion, and refrigerate the finished smoked salmon.',
      ],
    },
    {
      id: 'cook-jasmine-rice',
      name: 'Cook Jasmine Rice',
      kind: 'cook',
      buyable: true,
      inputs: [{ slug: 'grain-rice-jasmine', quantity: 1, unit: 'cup' }],
      output: { slug: 'grain-rice-cooked', quantity: 3, unit: 'cup' },
      equipment: ['Saucepan with lid'],
      instructions: [
        'Rinse the rice if desired and cook it with the appropriate amount of water for the selected rice.',
        'Rest covered after cooking, then fluff and cool promptly if it will be stored for later use.',
      ],
    },
    {
      id: 'season-salted-butter',
      name: 'Salted Butter from Unsalted Butter',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'dairy-butter-unsalted', quantity: 4, unit: 'stick' },
        { slug: 'spice-kosher-salt', quantity: 0.25, unit: 'tsp' },
      ],
      output: { slug: 'dairy-butter-salted', quantity: 4, unit: 'stick' },
      equipment: ['Mixing bowl'],
      instructions: [
        'Soften the unsalted butter enough to mix without melting it.',
        'Mix in the salt evenly, reshape or portion the butter, and refrigerate until firm.',
      ],
    },
    {
      id: 'make-ghee',
      name: 'Ghee from Butter',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'dairy-butter-unsalted', quantity: 4, unit: 'stick' }],
      output: { slug: 'dairy-ghee', quantity: 1.5, unit: 'cup' },
      equipment: ['Saucepan', 'Fine-mesh strainer'],
      instructions: [
        'Melt the butter gently and continue cooking until the milk solids separate and lightly brown.',
        'Strain the clear butterfat through a fine filter into a clean heat-safe container.',
      ],
    },
    {
      id: 'make-clarified-butter',
      name: 'Clarified Butter',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'dairy-butter-unsalted', quantity: 2, unit: 'stick' }],
      output: { slug: 'oil-clarified-butter', quantity: 0.75, unit: 'cup' },
      equipment: ['Saucepan', 'Fine-mesh strainer'],
      instructions: [
        'Melt butter over low heat without browning the milk solids.',
        'Skim foam and strain away the separated milk solids, keeping the clear butterfat.',
      ],
    },
    {
      id: 'dice-spiral-ham',
      name: 'Dice Spiral-Cut Ham',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'meat-ham-spiral-cut', quantity: 1, unit: 'pound' }],
      output: { slug: 'meat-ham', quantity: 2, unit: 'cup' },
      equipment: ['Cutting board', 'Knife'],
      instructions: [
        'Remove usable slices from the spiral-cut ham and trim away bone or large pieces of exterior fat as desired.',
        'Dice the ham into recipe-ready pieces and refrigerate promptly.',
      ],
    },
    {
      id: 'dice-smoked-ham',
      name: 'Dice Smoked Ham Slices',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'meat-ham-smoked-sliced', quantity: 8, unit: 'oz' }],
      output: { slug: 'meat-ham', quantity: 1, unit: 'cup' },
      equipment: ['Cutting board', 'Knife'],
      instructions: [
        'Stack the smoked ham slices and cut them into strips.',
        'Cut across the strips to make recipe-ready diced ham and keep refrigerated.',
      ],
    },
    {
      id: 'make-refried-beans',
      name: 'Refried Pinto Beans',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'legume-pinto-beans', quantity: 1, unit: 'can' },
        { slug: 'oil-canola', quantity: 1, unit: 'tbsp' },
        { slug: 'spice-cumin', quantity: 0.5, unit: 'tsp' },
      ],
      output: { slug: 'legume-refried-beans', quantity: 1.5, unit: 'cup' },
      equipment: ['Skillet', 'Potato masher'],
      instructions: [
        'Warm the oil and cumin, then add drained pinto beans with a splash of water.',
        'Mash while heating until the beans reach the desired refried-bean consistency.',
      ],
    },
    {
      id: 'make-hummus',
      name: 'Hummus',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'legume-chickpea', quantity: 1, unit: 'can' },
        { slug: 'condiment-tahini', quantity: 0.25, unit: 'cup' },
        { slug: 'fruit-lemon', quantity: 1, unit: 'each' },
        { slug: 'oil-olive-extra-virgin', quantity: 2, unit: 'tbsp' },
      ],
      output: { slug: 'condiment-hummus', quantity: 2, unit: 'cup' },
      equipment: ['Food processor or blender'],
      instructions: [
        'Drain the chickpeas and blend them with tahini, lemon juice, and olive oil.',
        'Add a small amount of water as needed and blend until smooth; refrigerate after making.',
      ],
    },
    {
      id: 'make-basil-pesto',
      name: 'Basil Pesto',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'herb-basil', quantity: 2, unit: 'cup' },
        { slug: 'seed-pine-nut', quantity: 0.25, unit: 'cup' },
        { slug: 'dairy-cheese-parmesan', quantity: 0.5, unit: 'cup' },
        { slug: 'oil-olive-extra-virgin', quantity: 0.5, unit: 'cup' },
        { slug: 'veg-garlic', quantity: 2, unit: 'clove' },
      ],
      output: { slug: 'sauce-pesto-genovese', quantity: 1, unit: 'cup' },
      equipment: ['Food processor or mortar and pestle'],
      instructions: [
        'Pulse or crush the basil, pine nuts, Parmesan, and garlic until finely chopped.',
        'Work in the olive oil until the pesto reaches the desired consistency and refrigerate after making.',
      ],
    },
    {
      id: 'make-classic-roux',
      name: 'Classic Roux',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'dairy-butter-unsalted', quantity: 4, unit: 'tbsp' },
        { slug: 'grain-wheat-flour-ap', quantity: 0.25, unit: 'cup' },
      ],
      output: { slug: 'sauce-classic-roux', quantity: 0.5, unit: 'cup' },
      equipment: ['Saucepan', 'Whisk'],
      instructions: [
        'Melt the butter, whisk in the flour, and cook while stirring until the raw-flour aroma is gone.',
        'Use immediately for a sauce or cool before storing.',
      ],
    },
    {
      id: 'make-bechamel',
      name: 'Béchamel Sauce',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'sauce-classic-roux', quantity: 0.25, unit: 'cup' },
        { slug: 'dairy-milk-whole', quantity: 2, unit: 'cup' },
      ],
      output: { slug: 'sauce-bechamel', quantity: 2, unit: 'cup' },
      equipment: ['Saucepan', 'Whisk'],
      instructions: [
        'Warm the roux and gradually whisk in the milk until smooth.',
        'Simmer gently while whisking until the sauce thickens; cool promptly if not using immediately.',
      ],
    },
    {
      id: 'make-alfredo',
      name: 'Creamy Alfredo Sauce',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'dairy-butter-unsalted', quantity: 4, unit: 'tbsp' },
        { slug: 'dairy-cream-heavy', quantity: 1, unit: 'cup' },
        { slug: 'dairy-cheese-parmesan', quantity: 1, unit: 'cup' },
      ],
      output: { slug: 'sauce-alfredo', quantity: 2, unit: 'cup' },
      equipment: ['Saucepan', 'Whisk'],
      instructions: [
        'Melt the butter with the cream and warm gently without scorching.',
        'Whisk in Parmesan until smooth and use warm or cool promptly for refrigeration.',
      ],
    },
    {
      id: 'make-marinara',
      name: 'Marinara Sauce',
      kind: 'cook',
      buyable: true,
      inputs: [
        { slug: 'veg-tomato-roma', quantity: 2, unit: 'pound' },
        { slug: 'oil-olive-extra-virgin', quantity: 2, unit: 'tbsp' },
        { slug: 'veg-garlic', quantity: 3, unit: 'clove' },
        { slug: 'herb-basil', quantity: 0.25, unit: 'cup' },
      ],
      output: { slug: 'sauce-marinara', quantity: 4, unit: 'cup' },
      equipment: ['Saucepan', 'Blender or masher'],
      instructions: [
        'Cook the tomatoes with olive oil and garlic until broken down and saucy.',
        'Finish with basil, blend or mash to the desired texture, and refrigerate or freeze after cooling.',
      ],
    },
    {
      id: 'make-salsa',
      name: 'Fresh Salsa',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'veg-tomato-roma', quantity: 6, unit: 'each' },
        { slug: 'veg-onion-red', quantity: 0.5, unit: 'each' },
        { slug: 'veg-jalapeno', quantity: 1, unit: 'each' },
        { slug: 'herb-cilantro', quantity: 0.25, unit: 'cup' },
        { slug: 'fruit-lime', quantity: 1, unit: 'each' },
      ],
      output: { slug: 'condiment-salsa', quantity: 2, unit: 'cup' },
      equipment: ['Cutting board', 'Knife or food processor'],
      instructions: [
        'Chop or pulse the tomatoes, onion, jalapeño, and cilantro to the desired texture.',
        'Stir in lime juice and refrigerate until serving.',
      ],
    },
    {
      id: 'make-pico-de-gallo',
      name: 'Pico de Gallo',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'veg-tomato-roma', quantity: 4, unit: 'each' },
        { slug: 'veg-onion-red', quantity: 0.5, unit: 'each' },
        { slug: 'veg-jalapeno', quantity: 1, unit: 'each' },
        { slug: 'herb-cilantro', quantity: 0.25, unit: 'cup' },
        { slug: 'fruit-lime', quantity: 1, unit: 'each' },
      ],
      output: { slug: 'condiment-pico-de-gallo', quantity: 2, unit: 'cup' },
      equipment: ['Cutting board', 'Knife'],
      instructions: [
        'Dice the tomatoes, onion, and jalapeño and chop the cilantro.',
        'Toss with lime juice and refrigerate until serving.',
      ],
    },
    {
      id: 'make-chimichurri',
      name: 'Chimichurri Sauce',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'herb-parsley', quantity: 1, unit: 'cup' },
        { slug: 'oil-olive-extra-virgin', quantity: 0.5, unit: 'cup' },
        { slug: 'condiment-apple-cider-vinegar', quantity: 0.25, unit: 'cup' },
        { slug: 'veg-garlic', quantity: 3, unit: 'clove' },
      ],
      output: { slug: 'condiment-chimichurri', quantity: 1, unit: 'cup' },
      equipment: ['Knife or food processor', 'Mixing bowl'],
      instructions: [
        'Finely chop the parsley and garlic.',
        'Stir with olive oil and vinegar and refrigerate after making.',
      ],
    },
    {
      id: 'make-cashew-butter',
      name: 'Cashew Butter',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'nut-cashew', quantity: 2, unit: 'cup' }],
      output: { slug: 'nuts-cashew-butter', quantity: 1, unit: 'cup' },
      equipment: ['Food processor'],
      instructions: [
        'Process the cashews, stopping to scrape the bowl, until the released oils form a smooth butter.',
        'Transfer to a clean covered container for storage.',
      ],
    },
    {
      id: 'make-hazelnut-butter',
      name: 'Hazelnut Butter',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'nut-hazelnut', quantity: 2, unit: 'cup' }],
      output: { slug: 'nuts-hazelnut-butter', quantity: 1, unit: 'cup' },
      equipment: ['Food processor'],
      instructions: [
        'Process the hazelnuts, stopping to scrape the bowl, until the released oils form a smooth butter.',
        'Transfer to a clean covered container for storage.',
      ],
    },
    {
      id: 'make-pumpkin-seed-butter',
      name: 'Pumpkin Seed Butter',
      kind: 'process',
      buyable: true,
      inputs: [{ slug: 'seed-pumpkin', quantity: 2, unit: 'cup' }],
      output: { slug: 'nuts-pumpkin-seed-butter', quantity: 1, unit: 'cup' },
      equipment: ['Food processor'],
      instructions: [
        'Process the pumpkin seeds, stopping to scrape the bowl, until they release enough oil to form a spread.',
        'Transfer to a clean covered container for storage.',
      ],
    },
    {
      id: 'marinate-artichoke-hearts',
      name: 'Marinated Artichoke Hearts',
      kind: 'process',
      buyable: true,
      inputs: [
        { slug: 'veg-artichoke', quantity: 1, unit: 'can' },
        { slug: 'oil-olive-extra-virgin', quantity: 0.25, unit: 'cup' },
        { slug: 'condiment-apple-cider-vinegar', quantity: 2, unit: 'tbsp' },
      ],
      output: { slug: 'veg-artichoke-hearts-marinated', quantity: 1.5, unit: 'cup' },
      equipment: ['Mixing bowl', 'Covered refrigerator container'],
      instructions: [
        'Drain the artichoke hearts and toss them with oil and vinegar.',
        'Refrigerate in a covered container so the flavors can meld before use.',
      ],
    },
    {
      id: 'roast-red-peppers',
      name: 'Roasted Red Peppers',
      kind: 'cook',
      buyable: true,
      inputs: [{ slug: 'veg-bell-pepper-red', quantity: 4, unit: 'each' }],
      output: { slug: 'veg-roasted-red-peppers-jarred', quantity: 2, unit: 'cup' },
      equipment: ['Oven or broiler', 'Baking sheet'],
      instructions: [
        'Char the peppers under a broiler or in a hot oven, turning until the skins are blistered.',
        'Cover briefly to steam, then peel, seed, and slice. Refrigerate rather than shelf-canning.',
      ],
    },
    {
      id: 'freeze-mixed-berries',
      name: 'Freeze Mixed Berries',
      kind: 'preserve',
      buyable: true,
      inputs: [{ slug: 'fruit-mixed-berries', quantity: 3, unit: 'cup' }],
      output: { slug: 'fruit-mixed-berries-frozen', quantity: 3, unit: 'cup' },
      equipment: ['Sheet pan', 'Freezer-safe bag or container'],
      instructions: [
        'Dry the berries well and freeze them in a single layer until firm.',
        'Transfer the frozen berries to a freezer-safe bag or container.',
      ],
    },
    {
      id: 'freeze-chopped-spinach',
      name: 'Frozen Chopped Spinach',
      kind: 'preserve',
      buyable: true,
      inputs: [{ slug: 'veg-spinach', quantity: 16, unit: 'oz' }],
      output: { slug: 'veg-spinach-frozen-chopped', quantity: 10, unit: 'oz' },
      equipment: ['Pot', 'Ice bath', 'Freezer-safe bag'],
      instructions: [
        'Blanch the spinach briefly, chill it immediately, drain thoroughly, and chop it.',
        'Portion into a freezer-safe bag, remove excess air, and freeze.',
      ],
    },
    {
      id: 'freeze-corn-kernels',
      name: 'Frozen Corn Kernels',
      kind: 'preserve',
      buyable: true,
      inputs: [{ slug: 'veg-corn-ear-fresh', quantity: 4, unit: 'each' }],
      output: { slug: 'veg-corn-kernels-frozen', quantity: 3, unit: 'cup' },
      equipment: ['Pot', 'Ice bath', 'Knife', 'Freezer-safe bag'],
      instructions: [
        'Blanch the corn ears, chill them immediately, and cut the kernels from the cobs.',
        'Dry, portion, and freeze the kernels in a freezer-safe bag.',
      ],
    },
      {
        "id": "homemade-powdered-sugar",
        "name": "Homemade Powdered Sugar (Confectioners’ Sugar)",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "sweetener-white-sugar",
            "quantity": 1,
            "unit": "cup"
          },
          {
            "slug": "baking-cornstarch",
            "quantity": 1,
            "unit": "tbsp"
          }
        ],
        "output": {
          "slug": "sweetener-powdered-sugar",
          "quantity": 1.75,
          "unit": "cup"
        },
        "equipment": [
          "Blender or Food Processor",
          "Measuring Cups",
          "Measuring Spoons"
        ],
        "instructions": [
          "Add the measured sugar and cornstarch to a dry blender or food processor. Blend until the sugar is a fine powder, pausing as needed to let the machine rest.",
          "Wait for the dust to settle before opening. Sift if you need to remove coarse grains.",
          "Measure by weight in a dough or batter. Use commercial powdered sugar if a satin-smooth icing is important."
        ]
      },
      {
        "id": "homemade-light-brown-sugar",
        "name": "Homemade Light Brown Sugar",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "sweetener-white-sugar",
            "quantity": 1,
            "unit": "cup"
          },
          {
            "slug": "sweetener-molasses",
            "quantity": 2,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "sweetener-brown-sugar",
          "quantity": 1,
          "unit": "cup"
        },
        "equipment": [
          "Mixing Bowls",
          "Measuring Cups",
          "Measuring Spoons"
        ],
        "instructions": [
          "Put the sugar and molasses in a bowl. Press and mix them with a fork until the color is even and no dark clumps remain.",
          "If a recipe calls for packed light brown sugar, pack this mixture in the measuring cup just as you would the packaged kind."
        ]
      },
      {
        "id": "homemade-cake-flour-substitute",
        "name": "DIY Cake Flour Substitute",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "grain-wheat-flour-ap",
            "quantity": 0.875,
            "unit": "cup"
          },
          {
            "slug": "baking-cornstarch",
            "quantity": 2,
            "unit": "tbsp"
          }
        ],
        "output": {
          "slug": "baking-cake-flour-substitute",
          "quantity": 1,
          "unit": "cup"
        },
        "equipment": [
          "Mixing Bowls",
          "Whisk",
          "Measuring Cups",
          "Measuring Spoons"
        ],
        "instructions": [
          "Measure ¾ cup plus 2 tablespoons of all-purpose flour (105 g) and add 2 tablespoons of cornstarch (14 g).",
          "Whisk thoroughly to distribute the starch across the batch, or sift the two powders together.",
          "Use in a baked recipe that tolerates a cake-flour blend. The texture and rise can differ from commercial cake flour, especially in delicate cakes. Do not taste the raw blend."
        ]
      },
      {
        "id": "homemade-bbq-sauce",
        "name": "Quick Pantry Barbecue Sauce",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "condiment-ketchup",
            "quantity": 0.5,
            "unit": "cup"
          },
          {
            "slug": "condiment-apple-cider-vinegar",
            "quantity": 1,
            "unit": "tbsp"
          },
          {
            "slug": "sweetener-brown-sugar",
            "quantity": 1,
            "unit": "tbsp"
          },
          {
            "slug": "spice-smoked-paprika",
            "quantity": 0.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-garlic-powder",
            "quantity": 0.25,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "condiment-bbq-sauce",
          "quantity": 10,
          "unit": "tbsp"
        },
        "equipment": [
          "Mixing Bowls",
          "Whisk",
          "Measuring Cups",
          "Measuring Spoons"
        ],
        "instructions": [
          "Whisk the ketchup and vinegar together. Stir in the brown sugar and spices until the sauce is smooth and the sugar is no longer gritty.",
          "Taste before using it as a dipping or glazing sauce. Refrigerate leftovers; this is not a canning recipe."
        ]
      },
      {
        "id": "homemade-teriyaki-sauce",
        "name": "Three-Ingredient Teriyaki Sauce",
        "kind": "cook",
        "buyable": true,
        "inputs": [
          {
            "slug": "condiment-soy-sauce",
            "quantity": 3,
            "unit": "tbsp"
          },
          {
            "slug": "condiment-mirin",
            "quantity": 3,
            "unit": "tbsp"
          },
          {
            "slug": "sweetener-white-sugar",
            "quantity": 2,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "condiment-teriyaki-sauce",
          "quantity": 5,
          "unit": "tbsp"
        },
        "equipment": [
          "Saucepan",
          "Mixing Spoon",
          "Measuring Spoons"
        ],
        "instructions": [
          "Stir the soy sauce, mirin, and sugar in a small saucepan. Heat gently and stir until the sugar dissolves.",
          "Simmer to about 5 tablespoons. Cool before measuring, and use as a cooking glaze or refrigerate."
        ]
      },
      {
        "id": "homemade-balsamic-vinaigrette",
        "name": "Everyday Balsamic Vinaigrette",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "oil-olive-extra-virgin",
            "quantity": 6,
            "unit": "tbsp"
          },
          {
            "slug": "condiment-balsamic-vinegar",
            "quantity": 2,
            "unit": "tbsp"
          },
          {
            "slug": "condiment-dijon-mustard",
            "quantity": 1,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "condiment-balsamic-vinaigrette",
          "quantity": 0.5,
          "unit": "cup"
        },
        "equipment": [
          "Mixing Bowls",
          "Whisk",
          "Measuring Spoons"
        ],
        "instructions": [
          "Whisk the vinegar and mustard in a bowl. Drizzle in the oil gradually while whisking.",
          "Use immediately, or refrigerate and whisk again before dressing a salad."
        ]
      },
      {
        "id": "homemade-ranch-dressing",
        "name": "Homemade Buttermilk Ranch Dressing",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "condiment-mayonnaise",
            "quantity": 0.25,
            "unit": "cup"
          },
          {
            "slug": "dairy-buttermilk",
            "quantity": 0.5,
            "unit": "cup"
          },
          {
            "slug": "spice-dried-parsley",
            "quantity": 1,
            "unit": "tsp"
          },
          {
            "slug": "spice-garlic-powder",
            "quantity": 1,
            "unit": "tsp"
          },
          {
            "slug": "spice-onion-powder",
            "quantity": 0.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-kosher-salt",
            "quantity": 0.25,
            "unit": "tsp"
          },
          {
            "slug": "spice-black-pepper",
            "quantity": 0.25,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "condiment-ranch-dressing",
          "quantity": 0.75,
          "unit": "cup"
        },
        "equipment": [
          "Mixing Bowls",
          "Whisk",
          "Measuring Cups",
          "Measuring Spoons"
        ],
        "instructions": [
          "Whisk the mayonnaise and seasonings in a small bowl. Gradually whisk in the cold buttermilk until smooth.",
          "Cover and chill until serving. Return leftovers to the refrigerator promptly."
        ]
      },
      {
        "id": "homemade-taco-seasoning",
        "name": "Homemade Mild Taco Seasoning",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "spice-chili-powder",
            "quantity": 1,
            "unit": "tbsp"
          },
          {
            "slug": "spice-cumin",
            "quantity": 1.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-paprika",
            "quantity": 0.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-garlic-powder",
            "quantity": 0.25,
            "unit": "tsp"
          },
          {
            "slug": "spice-onion-powder",
            "quantity": 0.25,
            "unit": "tsp"
          },
          {
            "slug": "spice-dried-oregano",
            "quantity": 0.25,
            "unit": "tsp"
          },
          {
            "slug": "spice-kosher-salt",
            "quantity": 0.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-black-pepper",
            "quantity": 1,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "spice-taco-seasoning",
          "quantity": 7.25,
          "unit": "tsp"
        },
        "equipment": [
          "Mixing Bowls",
          "Measuring Spoons"
        ],
        "instructions": [
          "Measure the spices into a dry bowl and break up any lumps as you stir.",
          "Season to taste rather than assuming a spoonful equals one commercial packet. Chili powders differ in heat and salt."
        ]
      },
      {
        "id": "homemade-italian-seasoning",
        "name": "Homemade Italian Seasoning",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "spice-dried-basil",
            "quantity": 2,
            "unit": "tbsp"
          },
          {
            "slug": "spice-dried-oregano",
            "quantity": 2,
            "unit": "tbsp"
          },
          {
            "slug": "spice-dried-parsley",
            "quantity": 2,
            "unit": "tbsp"
          },
          {
            "slug": "spice-dried-rosemary",
            "quantity": 1,
            "unit": "tbsp"
          },
          {
            "slug": "spice-dried-thyme",
            "quantity": 1,
            "unit": "tbsp"
          }
        ],
        "output": {
          "slug": "spice-italian-seasoning",
          "quantity": 0.5,
          "unit": "cup"
        },
        "equipment": [
          "Mixing Bowls",
          "Measuring Spoons"
        ],
        "instructions": [
          "Break up larger rosemary needles with your fingers. Combine the five dried herbs in a dry bowl.",
          "Stir the blend again before measuring so the smaller flakes are evenly distributed."
        ]
      },
      {
        "id": "homemade-pumpkin-pie-spice",
        "name": "Homemade Pumpkin Pie Spice",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "spice-cinnamon",
            "quantity": 1,
            "unit": "tsp"
          },
          {
            "slug": "spice-ginger-ground",
            "quantity": 0.5,
            "unit": "tsp"
          },
          {
            "slug": "spice-clove-ground",
            "quantity": 0.25,
            "unit": "tsp"
          },
          {
            "slug": "spice-nutmeg-ground",
            "quantity": 0.25,
            "unit": "tsp"
          }
        ],
        "output": {
          "slug": "spice-pumpkin-pie-spice",
          "quantity": 2,
          "unit": "tsp"
        },
        "equipment": [
          "Mixing Bowls",
          "Measuring Spoons"
        ],
        "instructions": [
          "Stir the four ground spices in a dry bowl, smoothing out any small clumps.",
          "Stir again before measuring; use only the amount your recipe calls for."
        ]
      },
    {
      "id": "homemade-dry-breadcrumbs",
      "name": "Homemade Plain Dry Breadcrumbs",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baked-sandwich-bread",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-breadcrumbs-plain",
        "quantity": 65,
        "unit": "gram"
      },
      "equipment": [
        "Oven",
        "Baking Sheet",
        "Food Processor",
        "Digital Kitchen Scale"
      ],
      "instructions": [
        "Heat the oven to 350°F (177°C). Tear stale, non-moldy bread into pieces and pulse it in a food processor to the crumb size you want.",
        "Spread in a thin layer on a baking sheet. Toast until dry and lightly golden, stirring occasionally. Cool completely and freeze in a covered container if not using right away.",
        "Weigh the cooled crumbs if the exact yield matters. These are plain crumbs, not coarse panko. Check your bread’s label for any additional allergens."
      ]
    },
    {
      "id": "homemade-oat-flour",
      "name": "Homemade Oat Flour from Rolled Oats",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-oats",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "grain-oat-flour",
        "quantity": 100,
        "unit": "gram"
      },
      "equipment": [
        "Blender",
        "Digital Kitchen Scale"
      ],
      "instructions": [
        "Weigh plain rolled oats and put them in a clean, dry blender. Blend until powdery, stopping to shake or scrape the container as needed.",
        "Let the dust settle before opening the lid. Use in a recipe designed for oat flour and cook or bake before eating.",
        "This Pantry output represents standard oats. For a gluten-free need, verify the oats’ labeling and use clean equipment; this card does not certify the result."
      ]
    },
    {
      "id": "homemade-self-rising-flour",
      "name": "Homemade Self-Rising Flour",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 1,
          "unit": "cup"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "baking-self-rising-flour",
        "quantity": 1,
        "unit": "cup"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Cups",
        "Measuring Spoons",
        "Whisk"
      ],
      "instructions": [
        "Measure the flour, baking powder, and fine table salt into a dry bowl. Whisk well so the leavener is evenly spread.",
        "Use in a recipe that calls for self-rising flour; do not add a second portion of baking powder or salt for this blend. Do not taste raw flour."
      ]
    },
    {
      "id": "homemade-pizza-sauce",
      "name": "Quick No-Cook Pizza Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "veg-tomato-crushed-canned",
          "quantity": 1,
          "unit": "cup"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 0.125,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "sauce-pizza",
        "quantity": 1,
        "unit": "cup"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Cups",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "If the crushed tomatoes are watery, strain off enough liquid to make them spreadable. Measure the thick tomatoes after draining.",
        "Stir in the oregano, garlic powder and salt. Use a thin layer on pizza before baking. Refrigerate or freeze any unused sauce promptly; this is not a canning recipe."
      ]
    },
    {
      "id": "homemade-simple-syrup",
      "name": "Simple Syrup (Equal Parts Sugar and Water)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 0.5,
          "unit": "cup"
        }
      ],
      "output": {
        "slug": "sweetener-simple-syrup",
        "quantity": 0.75,
        "unit": "cup"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Measuring Cups",
        "Liquid Measuring Cups",
        "Mixing Spoon"
      ],
      "instructions": [
        "Warm equal volumes of granulated sugar and water in a small saucepan while stirring, just until the sugar dissolves. Remove from the heat rather than boiling it down.",
        "Let it cool briefly, then pour into a clean, covered container and refrigerate promptly. Use chilled for drinks or as a cake soak."
      ]
    },
    {
      "id": "homemade-tahini",
      "name": "Homemade Tahini from Sesame Seeds",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "seed-sesame",
          "quantity": 1,
          "unit": "cup"
        },
        {
          "slug": "oil-canola",
          "quantity": 2,
          "unit": "tbsp"
        }
      ],
      "output": {
        "slug": "condiment-tahini",
        "quantity": 0.75,
        "unit": "cup"
      },
      "equipment": [
        "Skillet",
        "Stovetop",
        "Food Processor",
        "Measuring Cups",
        "Measuring Spoons"
      ],
      "instructions": [
        "Stir the sesame seeds in a dry skillet over medium-low heat until lightly golden and fragrant. Transfer them to a plate to cool before grinding.",
        "Process the cooled seeds to a paste. Add the oil and blend until smooth, scraping down the bowl as needed.",
        "Transfer to a clean covered container and refrigerate promptly. Stir before use if the oil separates."
      ]
    },
    {
      "id": "homemade-lemon-vinaigrette",
      "name": "Lemon Dijon Vinaigrette",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-lemon",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "oil-olive-extra-virgin",
          "quantity": 4,
          "unit": "tbsp"
        },
        {
          "slug": "condiment-dijon-mustard",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "condiment-lemon-vinaigrette",
        "quantity": 6,
        "unit": "tbsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Whisk"
      ],
      "instructions": [
        "Squeeze the lemon and measure 2 tablespoons of its juice. Whisk the juice and mustard, then add the olive oil in a thin stream while whisking.",
        "Use immediately or refrigerate promptly in a covered container. Whisk again before serving. Check the mustard’s label for any additional ingredients."
      ]
    },
    {
      "id": "homemade-poultry-seasoning",
      "name": "Homemade Poultry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-sage",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-marjoram",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-poultry-seasoning",
        "quantity": 6,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Rub the rosemary and any large herb flakes between your fingers before measuring. Mix the herbs and spices in a clean, dry bowl.",
        "Stir again before measuring out the amount needed; this is an herb blend and does not replace a recipe’s salt."
      ]
    },
      {
        "id": "homemade-chicken-stock",
        "name": "Homemade Chicken Stock",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "meat-chicken-wing",
            "quantity": 2,
            "unit": "lb"
          },
          {
            "slug": "veg-onion-yellow",
            "quantity": 1,
            "unit": "each"
          },
          {
            "slug": "veg-carrot",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "veg-celery",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "spice-bay-leaf",
            "quantity": 1,
            "unit": "each"
          }
        ],
        "output": {
          "slug": "bev-chicken-stock",
          "quantity": 6,
          "unit": "cup"
        },
        "equipment": [
          "Stock Pot",
          "Chef Knife",
          "Cutting Board",
          "Strainer",
          "Liquid Measuring Cups",
          "Mixing Bowls"
        ],
        "instructions": [
          "Put the wings, onion, carrots, celery and bay leaf in a stockpot with the measured cold water. Bring just to a boil, then lower to a gentle simmer. Skim off foam.",
          "Simmer gently with the lid ajar for about 2½ to 3 hours, adding a little hot water only if the solids are no longer mostly covered.",
          "Strain into a heatproof bowl or pot, then measure. Simmer the strained stock down if you have more than 6 cups, or top up with a little boiling water if slightly short. If the volume is very low, log your actual yield manually in Pantry instead of using the fixed-yield action.",
          "Use immediately or cool promptly in shallow containers; use an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C), and use refrigerated stock within 3 to 4 days or freeze it."
        ]
      },
      {
        "id": "homemade-beef-stock",
        "name": "Homemade Roasted Beef Stock",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "meat-beef-soup-bones",
            "quantity": 3,
            "unit": "lb"
          },
          {
            "slug": "veg-onion-yellow",
            "quantity": 1,
            "unit": "each"
          },
          {
            "slug": "veg-carrot",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "veg-celery",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "spice-bay-leaf",
            "quantity": 1,
            "unit": "each"
          }
        ],
        "output": {
          "slug": "bev-beef-stock",
          "quantity": 6,
          "unit": "cup"
        },
        "equipment": [
          "Stock Pot",
          "Chef Knife",
          "Cutting Board",
          "Strainer",
          "Liquid Measuring Cups",
          "Mixing Bowls",
          "Roasting Pan"
        ],
        "instructions": [
          "Heat the oven to 425°F (220°C). Spread the beef bones in a roasting pan and roast for 30 to 40 minutes, turning once, until well browned.",
          "Move the bones to a stockpot. Carefully use some of the measured water to loosen the browned bits from the pan; add them and the remaining measured water to the pot. Bring just to a boil, skim, then reduce to a gentle simmer.",
          "Simmer with the lid ajar for 4 to 5 hours. Add the onion, carrot, celery and bay leaf for the final hour. Add a little hot water during cooking only if needed to keep the bones mostly covered.",
          "Strain into a heatproof bowl or pot, then measure. Simmer the strained stock down if you have more than 6 cups, or top up with a little boiling water if slightly short. If the volume is very low, log your actual yield manually in Pantry instead of using the fixed-yield action.",
          "Use immediately or cool promptly in shallow containers; use an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C), and use refrigerated stock within 3 to 4 days or freeze it."
        ]
      },
      {
        "id": "homemade-vegetable-stock",
        "name": "Homemade Vegetable Stock",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "veg-onion-yellow",
            "quantity": 1,
            "unit": "each"
          },
          {
            "slug": "veg-carrot",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "veg-celery",
            "quantity": 2,
            "unit": "each"
          },
          {
            "slug": "veg-garlic",
            "quantity": 2,
            "unit": "clove"
          },
          {
            "slug": "spice-bay-leaf",
            "quantity": 1,
            "unit": "each"
          }
        ],
        "output": {
          "slug": "bev-vegetable-stock",
          "quantity": 6,
          "unit": "cup"
        },
        "equipment": [
          "Stock Pot",
          "Chef Knife",
          "Cutting Board",
          "Strainer",
          "Liquid Measuring Cups",
          "Mixing Bowls"
        ],
        "instructions": [
          "Wash and chop the vegetables. Put them in a stockpot with the garlic, bay leaf and measured cold water.",
          "Bring to a boil, then cover partially and simmer gently for 45 to 60 minutes, until the vegetables have given the stock their flavor.",
          "Strain into a heatproof bowl or pot, then measure. Simmer the strained stock down if you have more than 6 cups, or top up with a little boiling water if slightly short. If the volume is very low, log your actual yield manually in Pantry instead of using the fixed-yield action.",
          "Use immediately or cool promptly in shallow containers; use an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C), and use refrigerated stock within 3 to 4 days or freeze it."
        ]
      },
      {
        "id": "homemade-mushroom-stock",
        "name": "Homemade Mushroom Stock",
        "kind": "process",
        "buyable": true,
        "inputs": [
          {
            "slug": "veg-mushroom-button",
            "quantity": 1,
            "unit": "lb"
          },
          {
            "slug": "veg-onion-yellow",
            "quantity": 1,
            "unit": "each"
          },
          {
            "slug": "veg-garlic",
            "quantity": 2,
            "unit": "clove"
          },
          {
            "slug": "spice-bay-leaf",
            "quantity": 1,
            "unit": "each"
          }
        ],
        "output": {
          "slug": "bev-mushroom-stock",
          "quantity": 4,
          "unit": "cup"
        },
        "equipment": [
          "Stock Pot",
          "Chef Knife",
          "Cutting Board",
          "Strainer",
          "Liquid Measuring Cups",
          "Mixing Bowls"
        ],
        "instructions": [
          "Wipe the mushrooms clean and slice them, including the stems. Put the mushrooms, onion, garlic and bay leaf in a stockpot with the measured water.",
          "Bring to a boil, then simmer gently with the lid ajar for 50 to 60 minutes. Press the mushrooms down if they float above the liquid.",
          "Strain into a heatproof bowl or pot, then measure. Simmer the strained stock down if you have more than 4 cups, or top up with a little boiling water if slightly short. If the volume is very low, log your actual yield manually in Pantry instead of using the fixed-yield action.",
          "Use immediately or cool promptly in shallow containers; use an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C), and use refrigerated stock within 3 to 4 days or freeze it."
        ]
      },
    {
      "id": "homemade-cajun-seasoning",
      "name": "Homemade Cajun Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-cajun-seasoning",
        "quantity": 8.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Measure the listed spices into a clean, dry bowl and mix until evenly distributed.",
        "Transfer to a dry airtight container, label and store in a cool, dark cupboard. Stir before use. Check packaged spice labels for allergens, added salt and other ingredients.",
        "Season the finished dish to taste; this blend is not a fixed equivalent of a commercial packet. The measured batch yield is approximate."
      ]
    },
    {
      "id": "homemade-fajita-seasoning",
      "name": "Homemade Fajita Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-chili-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-fajita-seasoning",
        "quantity": 9,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Measure the listed spices into a clean, dry bowl and mix until evenly distributed.",
        "Transfer to a dry airtight container, label and store in a cool, dark cupboard. Stir before use. Check packaged spice labels for allergens, added salt and other ingredients.",
        "Season the finished dish to taste; this blend is not a fixed equivalent of a commercial packet. The measured batch yield is approximate."
      ]
    },
    {
      "id": "homemade-vanilla-buttercream",
      "name": "Homemade Vanilla Buttercream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-buttercream",
        "quantity": 358,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the softened butter until smooth and light. Add the powdered sugar gradually on low speed.",
        "Beat in the measured milk and vanilla, then whip on medium speed until fluffy.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "The batch yield is based on weighed ingredients; if extra ingredients were added or actual recovered weight differs materially, record the actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cream-cheese-frosting",
      "name": "Homemade Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cream-cheese-frosting",
        "quantity": 399,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the butter and cream cheese together until smooth. Mix in the vanilla.",
        "Add powdered sugar a little at a time on low speed, then beat just until evenly combined. Avoid prolonged beating if the frosting starts to soften.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "The batch yield is based on weighed ingredients; if extra ingredients were added or actual recovered weight differs materially, record the actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vanilla-glaze",
      "name": "Homemade Vanilla Sugar Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-glaze",
        "quantity": 142,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Sift or break up any lumps in the powdered sugar. Whisk in the measured milk and vanilla until smooth.",
        "Drizzle over cooled baked goods or dip doughnuts. Let the surface set before serving.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "The batch yield is based on weighed ingredients; if extra ingredients were added or actual recovered weight differs materially, record the actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-shawarma-seasoning",
      "name": "Homemade Shawarma Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-shawarma-seasoning",
        "quantity": 8,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients. Season dishes to taste; commercial blends differ."
      ]
    },
    {
      "id": "homemade-ras-el-hanout",
      "name": "Homemade Ras el Hanout",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-ginger-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-ras-el-hanout",
        "quantity": 8.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients. Season dishes to taste; commercial blends differ."
      ]
    },
    {
      "id": "homemade-jerk-seasoning",
      "name": "Homemade Jerk Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-allspice-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-jerk-seasoning",
        "quantity": 7.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients. Season dishes to taste; commercial blends differ."
      ]
    },
    {
      "id": "homemade-chocolate-buttercream",
      "name": "Homemade Chocolate Buttercream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-buttercream",
        "quantity": 403,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the butter until smooth. Combine the powdered sugar and cocoa separately.",
        "Gradually beat the dry mixture into the butter on low speed. Add the measured milk and vanilla, then whip until smooth.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "If additional ingredients were added or the recovered weight differs materially from the estimate, record actual quantities manually instead of using the fixed-yield action."
      ]
    },
    {
      "id": "homemade-maple-buttercream",
      "name": "Homemade Maple Buttercream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-maple-buttercream",
        "quantity": 381,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter until smooth. Gradually mix in the powdered sugar on low speed.",
        "Add the maple syrup and vanilla and beat until light.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "If additional ingredients were added or the recovered weight differs materially from the estimate, record actual quantities manually instead of using the fixed-yield action."
      ]
    },
    {
      "id": "homemade-chocolate-sugar-glaze",
      "name": "Homemade Chocolate Sugar Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-sugar-glaze",
        "quantity": 167,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk the powdered sugar and cocoa together to remove lumps.",
        "Stir in the measured milk and vanilla until smooth; drizzle over cooled baked goods.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate frosted items as well.",
        "If additional ingredients were added or the recovered weight differs materially from the estimate, record actual quantities manually instead of using the fixed-yield action."
      ]
    },
    {
      "id": "homemade-garam-masala",
      "name": "Homemade Garam Masala",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-coriander-ground",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-garam-masala",
        "quantity": 8.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients; adjust seasoning to taste when using."
      ]
    },
    {
      "id": "homemade-curry-powder",
      "name": "Homemade Mild Curry Powder",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-turmeric",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-curry-powder",
        "quantity": 8,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients; adjust seasoning to taste when using."
      ]
    },
    {
      "id": "homemade-greek-seasoning",
      "name": "Homemade Greek-Style Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-oregano",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-greek-seasoning",
        "quantity": 7.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix all measured spices in a dry bowl until evenly distributed.",
        "Store in a labeled airtight jar in a cool, dark cupboard. Check packaged spice labels for allergens and added ingredients; adjust seasoning to taste when using."
      ]
    },
    {
      "id": "homemade-chocolate-cream-cheese-frosting",
      "name": "Homemade Chocolate Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-cream-cheese-frosting",
        "quantity": 378,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter and cream cheese just until smooth. Sift the sugar and cocoa to break up lumps.",
        "Mix in the sugar and cocoa gradually at low speed, then add vanilla and beat just until smooth.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as well.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-maple-sugar-glaze",
      "name": "Homemade Maple Sugar Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-maple-sugar-glaze",
        "quantity": 162,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Break up lumps in the powdered sugar, then whisk in maple syrup, milk and vanilla until smooth.",
        "Drizzle onto cooled baked goods and allow the surface to set.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as well.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-semisweet-ganache",
      "name": "Homemade Semisweet Chocolate Ganache",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-chocolate-semisweet-milk-soy-free",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 113,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-semisweet-ganache",
        "quantity": 226,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Stovetop",
        "Saucepan",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Check the chocolate label for milk, soy and any cross-contact concerns. Put the finely chopped chocolate in a dry heatproof bowl.",
        "Heat the cream in a saucepan just until steaming and beginning to simmer at the edges. Pour over chocolate and rest for several minutes.",
        "Stir gently from the center outward until smooth and glossy. Use warm as a glaze or cool until spreadable.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as well.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-creole-seasoning",
      "name": "Homemade Creole Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 2.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-creole-seasoning",
        "quantity": 10,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a bowl and mix thoroughly.",
        "Keep in a labeled airtight container in a cool, dry cupboard. Check packaged ingredient labels for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-everything-bagel-seasoning",
      "name": "Homemade Everything Bagel Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "seed-sesame",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "nuts-black-sesame",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "seed-poppy",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-garlic-flakes",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-everything-bagel-seasoning",
        "quantity": 10,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a bowl and mix thoroughly.",
        "Keep in a labeled airtight container in a cool, dry cupboard. Check packaged ingredient labels for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-herbes-de-provence",
      "name": "Homemade Herbes de Provence",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-marjoram",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-savory",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-herbes-de-provence",
        "quantity": 8,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a bowl and mix thoroughly.",
        "Keep in a labeled airtight container in a cool, dry cupboard. Check packaged ingredient labels for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-swiss-meringue-buttercream",
      "name": "Homemade Swiss Meringue Buttercream",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-whites-pasteurized",
          "quantity": 70,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 165,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-swiss-meringue-buttercream",
        "quantity": 530,
        "unit": "gram"
      },
      "equipment": [
        "Stovetop",
        "Saucepan",
        "Mixing Bowls",
        "Kitchen Scale",
        "Instant-Read Thermometer",
        "Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk the egg whites and sugar together in a clean heatproof bowl. Set it over gently simmering water in a saucepan without letting the bowl touch the water.",
        "Whisk constantly until the sugar dissolves and the mixture reaches 161°F (72°C) on an instant-read thermometer. Do not skip the temperature check.",
        "Remove from heat. Whip with the stand mixer until stiff and cooled to room temperature. Gradually beat in softened butter, then vanilla. Whip until smooth.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as appropriate.",
        "If extra ingredients were added or recovered weight differs materially from the estimated yield, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-ermine-frosting",
      "name": "Homemade Ermine Frosting",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 149,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 170,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 8,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-ermine-frosting",
        "quantity": 560,
        "unit": "gram"
      },
      "equipment": [
        "Stovetop",
        "Saucepan",
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Instant-Read Thermometer",
        "Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Mix sugar and flour in a saucepan, whisk in milk and cook over medium heat while whisking until it boils and becomes thick.",
        "Transfer to a clean mixing bowl and cool promptly to below 80°F (27°C), stirring to prevent a skin. Beat until smooth.",
        "Gradually beat in softened butter with the mixer, add vanilla, then whip until fluffy.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as appropriate.",
        "If extra ingredients were added or recovered weight differs materially from the estimated yield, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-sugar-glaze",
      "name": "Homemade Lemon Sugar Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 25,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-sugar-glaze",
        "quantity": 145,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk powdered sugar with measured lemon juice until smooth. Drizzle onto cooled baked goods and allow to set.",
        "Use promptly or refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days. Refrigerate finished items as appropriate.",
        "If extra ingredients were added or recovered weight differs materially from the estimated yield, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-barbecue-dry-rub",
      "name": "Homemade Sweet Smoky Barbecue Dry Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-chili-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-barbecue-dry-rub",
        "quantity": 12.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Break up any lumps and mix the measured ingredients in a dry bowl.",
        "Store in a labeled airtight container in a cool dry cupboard. Use clean dry utensils; check packaged ingredients for allergen cross-contact."
      ]
    },
    {
      "id": "homemade-blackening-seasoning",
      "name": "Homemade Blackening Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-blackening-seasoning",
        "quantity": 8.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Break up any lumps and mix the measured ingredients in a dry bowl.",
        "Store in a labeled airtight container in a cool dry cupboard. Use clean dry utensils; check packaged ingredients for allergen cross-contact."
      ]
    },
    {
      "id": "homemade-seasoned-salt",
      "name": "Homemade Seasoned Salt",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-table-salt",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-seasoned-salt",
        "quantity": 9.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Break up any lumps and mix the measured ingredients in a dry bowl.",
        "Store in a labeled airtight container in a cool dry cupboard. Use clean dry utensils; check packaged ingredients for allergen cross-contact."
      ]
    },
    {
      "id": "homemade-royal-icing",
      "name": "Homemade Royal Icing (Pasteurized Egg White)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-whites-pasteurized",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 170,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 0.75,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-royal-icing",
        "quantity": 205.75,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the pasteurized whites, sifted sugar, lemon juice and salt in a clean grease-free bowl until the icing holds firm peaks.",
        "Cover the surface to prevent drying. Pipe onto cookies or gingerbread; the decoration hardens as it dries.",
        "Refrigerate unused wet icing promptly in a sealed container and use within 2 days.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-russian-buttercream",
      "name": "Homemade Russian Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "dairy-sweetened-condensed-milk",
          "quantity": 198,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-russian-buttercream",
        "quantity": 317,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Whip softened butter until pale and airy. Mix in salt and vanilla.",
        "With the mixer running at medium speed, add the condensed milk gradually in several additions. Continue beating until the emulsion is smooth.",
        "Use immediately or refrigerate covered within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mascarpone-whipped-frosting",
      "name": "Homemade Mascarpone-Stabilized Whipped Cream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheese-mascarpone",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-mascarpone-whipped-frosting",
        "quantity": 265,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Chill the mixing bowl and keep the cream and mascarpone cold. Briefly mix the mascarpone until smooth.",
        "Gradually incorporate cream, then add sugar and vanilla. Whip just until firm peaks form; stop before the mixture becomes grainy.",
        "Use on cooled cakes or desserts. Keep refrigerated, including finished desserts, and use within 3 days.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chinese-five-spice",
      "name": "Homemade Chinese Five-Spice Powder",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-star-anise-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-fennel-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-sichuan-peppercorn-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-chinese-five-spice",
        "quantity": 7.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix the measured dry ingredients in a bowl until evenly distributed.",
        "Transfer to a labeled airtight container and keep in a cool dry cupboard. Check ingredient packaging for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-zaatar",
      "name": "Homemade Za'atar Blend",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-sumac",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "seed-sesame",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-zaatar",
        "quantity": 8.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix the measured dry ingredients in a bowl until evenly distributed.",
        "Transfer to a labeled airtight container and keep in a cool dry cupboard. Check ingredient packaging for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-montreal-steak-seasoning",
      "name": "Homemade Montreal-Style Steak Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dill-seed",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-montreal-steak-seasoning",
        "quantity": 12,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix the measured dry ingredients in a bowl until evenly distributed.",
        "Transfer to a labeled airtight container and keep in a cool dry cupboard. Check ingredient packaging for allergens and cross-contact. Use to taste."
      ]
    },
    {
      "id": "homemade-vanilla-pastry-cream",
      "name": "Homemade Vanilla Pastry Cream",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-milk-whole",
          "quantity": 284,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 66,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 14,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 0.75,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-pastry-cream",
        "quantity": 465,
        "unit": "gram"
      },
      "equipment": [
        "Stovetop",
        "Saucepan",
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Strainer",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Warm the milk in a saucepan until steaming. In a separate bowl whisk sugar, cornstarch, salt and yolks until smooth.",
        "Gradually whisk some hot milk into the yolks, then return everything to the pan. Cook while whisking until the custard bubbles in the center; continue whisking for 1 minute and verify 190–200°F (88–93°C).",
        "Strain into a clean bowl and stir in vanilla and butter until smooth. Cool promptly in an ice bath, cover directly on the surface, refrigerate within 2 hours and chill completely before using. Use within 3 days.",
        "If additional ingredients were used or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-german-buttercream",
      "name": "Homemade German Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 170,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-german-buttercream",
        "quantity": 370,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Use fresh chilled pastry cream; stir until smooth and allow it to soften briefly, keeping total time out of refrigeration under 2 hours.",
        "Beat softened butter until light. Add pastry cream in small additions, beating between additions until emulsified and smooth. Butter and pastry cream should be close in temperature.",
        "Use promptly, refrigerate the finished dessert, and use within 3 days or the remaining storage life of the original pastry cream, whichever is shorter.",
        "If additional ingredients were used or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-diplomat-cream",
      "name": "Homemade Diplomat Cream (Without Gelatin)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-diplomat-cream",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Stir cold pastry cream until smooth. In a separate chilled bowl whip the cold cream to medium-firm peaks.",
        "Fold the whipped cream into the pastry cream in two or three additions without deflating it. Use as a soft filling for cream puffs or tarts.",
        "Keep chilled and use within 2 days or the remaining storage life of the original pastry cream, whichever is shorter.",
        "If additional ingredients were used or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-pepper-seasoning",
      "name": "Homemade Lemon Pepper Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-lemon-pepper-seasoning",
        "quantity": 10,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix the measured dry ingredients thoroughly in a dry bowl.",
        "Store in a labeled airtight container in a cool dry cupboard. Check packaged ingredients for allergens and cross-contact; use to taste."
      ]
    },
    {
      "id": "homemade-chili-seasoning",
      "name": "Homemade Chili Seasoning Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-chili-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-chili-seasoning",
        "quantity": 7.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons"
      ],
      "instructions": [
        "Mix the measured dry ingredients thoroughly in a dry bowl.",
        "Store in a labeled airtight container in a cool dry cupboard. Check packaged ingredients for allergens and cross-contact; use to taste."
      ]
    },
    {
      "id": "homemade-ranch-seasoning",
      "name": "Homemade Buttermilk Ranch Seasoning Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-buttermilk-powder",
          "quantity": 8,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-ranch-seasoning",
        "quantity": 17.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Refrigerator"
      ],
      "instructions": [
        "Mix the measured dry ingredients thoroughly in a dry bowl.",
        "Store airtight in the refrigerator; follow the opened buttermilk powder storage instructions and earliest use-by date. Use a clean dry spoon and check ingredient labels for allergens."
      ]
    },
    {
      "id": "homemade-lemon-curd",
      "name": "Homemade Lemon Curd",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-yolks",
          "quantity": 72,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-curd",
        "quantity": 295,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Stovetop",
        "Saucepan",
        "Whisk",
        "Strainer",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk yolks, sugar and lemon juice in a heatproof bowl. Set it over gently simmering water without letting the bowl touch the water.",
        "Whisk constantly until thickened and the center reaches 170°F (77°C); do not boil. Remove from heat, strain into a clean bowl and whisk in the butter until smooth.",
        "Cool promptly, refrigerate within 2 hours and use within 4 days. This is a refrigerated or frozen preparation, not a canning recipe.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-pastry-cream",
      "name": "Homemade Chocolate Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "baking-chocolate-semisweet-milk-soy-free",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-pastry-cream",
        "quantity": 400,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Measure freshly prepared warm pastry cream and the chopped chocolate. Check chocolate packaging for allergens and cross-contact.",
        "Stir chocolate into the still-warm custard until melted and uniform. Cool promptly in a clean shallow container over an ice bath; refrigerate within 2 hours.",
        "Use within 3 days or the remaining refrigerated life of the pastry cream, whichever is shorter.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-salted-caramel-sauce",
      "name": "Homemade Salted Caramel Sauce",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 99,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 42.5,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 56.5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1.5,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-salted-caramel-sauce",
        "quantity": 195,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "In a deep heavy-bottomed saucepan of at least 1.5 quarts, stir together the sugar, salt and water. Heat over medium heat until boiling, then gently swirl the pan as the syrup turns amber; do not stir.",
        "Take the saucepan off the heat. Carefully stir in the butter in small additions, followed by the cream, then vanilla. Hot caramel can bubble violently; keep hands and face away and never touch or taste it while hot.",
        "Transfer after it has cooled somewhat to a heatproof container, refrigerate within 2 hours and use within 4 days. Warm gently before serving.",
        "If extra ingredients were added or recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-adobo-seasoning",
      "name": "Homemade Puerto Rican-Style Adobo Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-garlic-powder",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 1.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-adobo-seasoning",
        "quantity": 19.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir all measured ground spices together in a clean, dry bowl until uniformly mixed.",
        "Keep in a labeled airtight jar away from heat, light and moisture. For best flavor use within 3 months or before the oldest ingredient loses its aroma; check packaged spices for allergens."
      ]
    },
    {
      "id": "homemade-sazon-seasoning",
      "name": "Homemade Sazón Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-annatto-ground",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-sazon-seasoning",
        "quantity": 17.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir all measured ground spices together in a clean, dry bowl until uniformly mixed.",
        "Keep in a labeled airtight jar away from heat, light and moisture. For best flavor use within 3 months or before the oldest ingredient loses its aroma; check packaged spices for allergens."
      ]
    },
    {
      "id": "homemade-baharat",
      "name": "Homemade Baharat",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-allspice-ground",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.375,
          "unit": "tsp"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 0.375,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-baharat",
        "quantity": 11.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir all measured ground spices together in a clean, dry bowl until uniformly mixed.",
        "Keep in a labeled airtight jar away from heat, light and moisture. For best flavor use within 3 months or before the oldest ingredient loses its aroma; check packaged spices for allergens."
      ]
    },
    {
      "id": "homemade-italian-meringue-buttercream",
      "name": "Homemade Italian Meringue Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 156,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-whites-pasteurized",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "baking-cream-of-tartar",
          "quantity": 1.5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1.5,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 340,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-italian-meringue-buttercream",
        "quantity": 630,
        "unit": "gram"
      },
      "equipment": [
        "Stand Mixer",
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Measuring Spoons",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Measure out 32 g of the sugar for the whites. Put the remaining 124 g sugar and the measured tap water in a small saucepan; dissolve over medium heat, then boil undisturbed to 240°F (116°C), using a thermometer rated for hot syrup.",
        "Whip the pasteurized whites with cream of tartar and salt in a stand mixer, slowly adding the reserved sugar until glossy peaks hold. With the mixer on low, carefully stream the hot syrup into the whites between the whisk and bowl wall; keep hands clear of splashes.",
        "Whip until the meringue is about 80°F (27°C) or cooler. Add the softened butter gradually, then vanilla; continue beating until smooth. Do not rely on syrup alone to pasteurize raw eggs.",
        "Refrigerate in a covered container within 2 hours and use within 4 days, or freeze. Thaw in the refrigerator, then soften briefly and rewhip before use.",
        "The batch weight is an estimate. If the recovered weight differs materially or extra ingredients were used, record actual amounts manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-french-buttercream",
      "name": "Homemade French Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-yolks-pasteurized",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1.5,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-french-buttercream",
        "quantity": 430,
        "unit": "gram"
      },
      "equipment": [
        "Stand Mixer",
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Measuring Spoons",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Whip the pasteurized yolks in a stand mixer until thick and pale. Combine sugar, salt and measured tap water in a saucepan and heat until dissolved; bring to a boil and cook to 240°F (116°C), checking with a hot-syrup-rated thermometer.",
        "With the mixer running on medium-low, carefully pour the hot syrup between the whisk and bowl wall. Continue whipping until the yolk foam cools to about 68–72°F (20–22°C). Keep clear of splashes and do not substitute unpasteurized yolks.",
        "Beat in softened butter a little at a time, then vanilla, until the mixture is smooth and spreadable.",
        "Refrigerate in a covered container within 2 hours and use within 4 days, or freeze. Thaw in the refrigerator, then soften briefly and rewhip before use.",
        "The batch weight is an estimate. If the recovered weight differs materially or extra ingredients were used, record actual amounts manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-marshmallow-frosting",
      "name": "Homemade Marshmallow Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "baking-marshmallow-creme",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-marshmallow-frosting",
        "quantity": 337,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter until creamy, then incorporate the marshmallow creme and vanilla. Add sifted powdered sugar in several additions on low speed.",
        "Whip briefly on medium speed until fluffy. Use for spreading or piping soft swirls; do not add milk unless recording a modified batch manually.",
        "Refrigerate in a covered container within 2 hours and use within 4 days or the remaining refrigerated life of the marshmallow creme, whichever is shorter. If freezing, freeze promptly while fresh, thaw in the refrigerator, and use the remaining storage life; soften briefly and rewhip before use.",
        "The batch weight is an estimate. If the recovered weight differs materially or extra ingredients were used, record actual amounts manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-berbere",
      "name": "Homemade Berbere Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 9,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-fenugreek-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-berbere",
        "quantity": 17.75,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir together the measured ground spices until evenly distributed in a dry mixing bowl.",
        "Store in a labeled, airtight jar in a cool dark cupboard; use within 3 months for best aroma. Check spice labels for allergens and season the dish separately."
      ]
    },
    {
      "id": "homemade-tandoori-masala",
      "name": "Homemade Tandoori Masala",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-amchur",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-tandoori-masala",
        "quantity": 21.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir together the measured ground spices until evenly distributed in a dry mixing bowl.",
        "Store in a labeled, airtight jar in a cool dark cupboard; use within 3 months for best aroma. Check spice labels for allergens and season the dish separately."
      ]
    },
    {
      "id": "homemade-jamaican-curry-powder",
      "name": "Homemade Jamaican-Style Curry Powder",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-turmeric",
          "quantity": 9,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-fenugreek-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-jamaican-curry-powder",
        "quantity": 21.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir together the measured ground spices until evenly distributed in a dry mixing bowl.",
        "Store in a labeled, airtight jar in a cool dark cupboard; use within 3 months for best aroma. Check spice labels for allergens and season the dish separately."
      ]
    },
    {
      "id": "homemade-marshmallow-fondant",
      "name": "Homemade Marshmallow Fondant",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-mini-marshmallows",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 454,
          "unit": "gram"
        },
        {
          "slug": "baking-vegetable-shortening",
          "quantity": 20,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-marshmallow-fondant",
        "quantity": 700,
        "unit": "gram"
      },
      "equipment": [
        "Microwave",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Rubber Spatula"
      ],
      "instructions": [
        "Set aside a small portion of the measured shortening for kneading. Microwave the marshmallows and measured water in a large microwave-safe bowl in 20-second bursts, stirring between bursts until smooth. Let the hot mixture cool enough to handle safely.",
        "Work in most of the sifted sugar with a spatula, then knead on a clean surface lightly greased with the reserved shortening. Incorporate the remaining measured sugar gradually until pliable. Wrap tightly and rest overnight before rolling.",
        "Store tightly wrapped in a clean airtight container at cool room temperature for up to a week; refrigerate for longer storage and let soften before kneading. Keep decorated cakes refrigerated if their fillings require it.",
        "Weigh the recovered batch before adding to Pantry. If you adjust water, sugar or other ingredients, or if the recovered weight differs materially, record the actual quantities manually instead of the fixed-yield action."
      ]
    },
    {
      "id": "homemade-rolled-fondant",
      "name": "Homemade Traditional Rolled Fondant",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-gelatin-powder",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "baking-vegetable-shortening",
          "quantity": 14,
          "unit": "gram"
        },
        {
          "slug": "baking-food-grade-glycerin",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 475,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-rolled-fondant",
        "quantity": 610,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Sprinkle gelatin over the measured cold water and let hydrate for 5 minutes. Warm gently in a heatproof bowl over simmering water until dissolved; avoid boiling.",
        "Mix the corn syrup and shortening into the gelatin, then remove from the heat and add glycerin and vanilla. Let cool to lukewarm. Gradually incorporate the sifted sugar, using a small amount of the measured sugar to dust the work surface as you knead until smooth.",
        "Wrap tightly to prevent drying and allow to rest before rolling. Keep in an airtight container at cool room temperature for up to a week; refrigerate for longer storage and bring to room temperature before kneading. Do not freeze.",
        "Weigh the recovered batch before adding to Pantry. If you adjust water, sugar or other ingredients, or if the recovered weight differs materially, record the actual quantities manually instead of the fixed-yield action."
      ]
    },
    {
      "id": "homemade-white-chocolate-mirror-glaze",
      "name": "Homemade White Chocolate Mirror Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-gelatin-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "dairy-sweetened-condensed-milk",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-white-chocolate-soy",
          "quantity": 150,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-white-chocolate-mirror-glaze",
        "quantity": 640,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Instant-Read Thermometer",
        "Immersion Blender",
        "Strainer",
        "Refrigerator"
      ],
      "instructions": [
        "Use 3 tablespoons of the measured cold tap water to bloom the gelatin for 5–10 minutes. Combine the remaining 4 tablespoons with sugar and corn syrup in a saucepan. Heat to 217°F (103°C), using a thermometer rated for hot syrup.",
        "Remove from the heat, stir in condensed milk and hydrated gelatin, and pour over the chopped chocolate. Let stand briefly; blend with an immersion blender held below the surface to minimize air bubbles. Strain into a clean container.",
        "Cool to about 90–95°F (32–35°C), then pour over a fully frozen smooth cake set on a rack. This is the prepared glaze yield, not the amount retained on the cake. Do not return used glaze or cake-contact drips to Pantry.",
        "If not using immediately, cool promptly and refrigerate covered within 2 hours for up to 3 days. Rewarm gently and check the pouring temperature before use; keep glazed perishable cakes refrigerated.",
        "Weigh the recovered batch before adding to Pantry. If you adjust water, sugar or other ingredients, or if the recovered weight differs materially, record the actual quantities manually instead of the fixed-yield action."
      ]
    },
    {
      "id": "homemade-pickling-spice",
      "name": "Homemade Pickling Spice",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-mustard-seed-yellow",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-seed-whole",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-whole",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-peppercorn-whole",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cloves-whole",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dill-seed",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-pickling-spice",
        "quantity": 15,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix the measured whole spices in a dry bowl. Stir before each use, as different-sized spices settle.",
        "For cooking, place in a spice bag or strain out whole spices before eating. For shelf-stable canning, follow a separately tested recipe exactly; this blend provides flavor only and does not replace required vinegar, salt, processing or other safety controls.",
        "Store in a labeled airtight container away from heat and moisture; use within 3 months for best flavor or sooner if an ingredient's label requires it."
      ]
    },
    {
      "id": "homemade-onion-soup-mix",
      "name": "Homemade Dry Onion Soup Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 8,
          "unit": "tsp"
        },
        {
          "slug": "bev-beef-bouillon",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 0.75,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-celery-seed",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-onion-soup-mix",
        "quantity": 12,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix the dry ingredients thoroughly, using granulated bouillon rather than paste or cubes. Check the bouillon label for allergens and sodium; if the formulation differs from the declared ingredients, do not rely on this card for allergy safety.",
        "For au jus, start with half the batch in 4 cups of broth and add the rest to taste; simmer until the onion flakes soften. One 12-tsp batch is an approximate substitute for a dry soup mix envelope.",
        "Store in a labeled airtight container away from heat and moisture; use within 3 months for best flavor or sooner if an ingredient's label requires it."
      ]
    },
    {
      "id": "homemade-garlic-herb-bread-seasoning",
      "name": "Homemade Garlic Herb Bread Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-garlic-powder",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-garlic-herb-bread-seasoning",
        "quantity": 15.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry herbs and spices. For garlic bread, stir 1–2 tsp into 4 tbsp softened butter or olive oil and season with salt to taste, then spread on bread and toast.",
        "Store the dry mix separately; do not store homemade garlic-in-oil mixtures at room temperature.",
        "Store in a labeled airtight container away from heat and moisture; use within 3 months for best flavor or sooner if an ingredient's label requires it."
      ]
    },
    {
      "id": "homemade-bavarian-cream",
      "name": "Homemade Vanilla Bavarian Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-milk-whole",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "baking-gelatin-powder",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 200,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-bavarian-cream",
        "quantity": 540,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Whisk",
        "Strainer",
        "Instant-Read Thermometer",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Sprinkle gelatin over the cold measured water and let hydrate for 5 minutes. Warm milk until steaming; separately whisk yolks with sugar.",
        "Gradually temper the yolks with warm milk, return to the saucepan and stir over low heat until the custard coats a spoon and reaches 170–175°F (77–79°C). Do not boil. Remove from heat, stir in gelatin until dissolved, strain and add vanilla.",
        "Cool the custard in an ice bath, stirring until cool and starting to thicken but still fluid. Whip the cold cream to soft peaks and gently fold into the custard. Transfer to a mold or supported cake ring; refrigerate promptly and chill at least 4 hours.",
        "Refrigerate within 2 hours and use within 3 days. Keep assembled desserts chilled.",
        "Weigh the recovered batch. If extra ingredients were added or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-mousse-filling",
      "name": "Homemade Chocolate Mousse Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-semisweet-ganache",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 200,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-mousse-filling",
        "quantity": 426,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Saucepan",
        "Stovetop",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Gently warm prepared ganache just until fluid, then cool until barely warm and still pourable. If using chilled ganache, warm only the measured amount needed.",
        "Whip the cold cream to medium peaks. Stir a small portion into the ganache to lighten it, then gently fold in the remaining whipped cream. Use in a cake ring or within a buttercream dam before it sets.",
        "Refrigerate within 2 hours and chill at least 4 hours before slicing. Use within 3 days or the remaining storage life of the original ganache, whichever is shorter. Keep filled cakes refrigerated.",
        "Weigh the recovered batch. If extra ingredients were added or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-strawberry-pastry-filling",
      "name": "Homemade Strawberry Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-strawberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-strawberry-pastry-filling",
        "quantity": 320,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Combine strawberries, sugar and lemon juice in a saucepan. Cook over medium heat until juicy and softened, stirring occasionally.",
        "Mix cornstarch with the measured cold water until smooth. Stir into the fruit and bring to a gentle boil; stir until thickened and glossy, about 1 minute. Cook further as needed to reach a thick filling consistency.",
        "Cool promptly in a shallow covered container and refrigerate within 2 hours. Use chilled within 4 days. Use a buttercream dam for layer cakes and keep filled desserts refrigerated; this is not a canning recipe.",
        "Weigh the recovered batch. If extra ingredients were added or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-blueberry-pastry-filling",
      "name": "Homemade Blueberry Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-blueberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 48,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-blueberry-pastry-filling",
        "quantity": 335,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Heat two-thirds of the berries with sugar and lemon juice until they release juice. Fold in the remaining berries just before thickening.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cherry-pastry-filling",
      "name": "Homemade Cherry Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-cherry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cherry-pastry-filling",
        "quantity": 345,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Heat the cherries with sugar and lemon juice until they release their juices and are tender, stirring gently to keep some fruit pieces intact.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-raspberry-pastry-filling",
      "name": "Homemade Raspberry Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-raspberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-raspberry-pastry-filling",
        "quantity": 330,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Cook the raspberries, sugar and lemon juice together until the fruit breaks down, crushing gently with the spoon. Do not strain this measured batch unless recording the actual reduced yield manually.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-apple-pastry-filling",
      "name": "Homemade Cinnamon Apple Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-apple",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 9,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-apple-pastry-filling",
        "quantity": 350,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Toss diced apples with sugar, lemon juice and cinnamon. Cover and cook over medium-low heat until the apples are nearly tender, stirring to avoid scorching; uncover and allow excess liquid to reduce.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peach-pastry-filling",
      "name": "Homemade Peach Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-peach",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peach-pastry-filling",
        "quantity": 335,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Simmer the peaches with sugar and lemon juice until they begin to soften and release juice, keeping the fruit pieces intact.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-blackberry-pastry-filling",
      "name": "Homemade Blackberry Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-blackberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-blackberry-pastry-filling",
        "quantity": 330,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Simmer blackberries, sugar and lemon juice until the berries soften, lightly crushing some of the fruit. Keep the seeds for this measured batch; if straining, record the actual recovered yield manually.",
        "Whisk the cornstarch into the measured cold water until smooth. Stir the slurry into the hot fruit and bring to a gentle bubbling boil, stirring for about 1 minute until glossy and thickened. Avoid prolonged boiling after adding starch.",
        "Transfer to a clean shallow container and refrigerate within 2 hours (1 hour above 90°F/32°C). Use within 4 days. Chill thoroughly before filling pastries; use a frosting dam for cake layers and keep filled cakes refrigerated.",
        "This is not a tested home-canning recipe. Do not store at room temperature. If freezing, thaw in the refrigerator; cornstarch-thickened filling may weep or change texture.",
        "Weigh the recovered batch before recording it. If the weight differs materially, the fruit is strained, or ingredients are adjusted, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-breakfast-sausage-seasoning",
      "name": "Homemade Breakfast Sausage Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-sage",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-marjoram",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-fennel-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-breakfast-sausage-seasoning",
        "quantity": 14.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Start with 2 to 3 tsp per pound of ground meat; cook a small test patty before adjusting the seasoning. Cook ground pork or beef to 160°F (71°C) and ground poultry to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-rotisserie-chicken-seasoning",
      "name": "Homemade Rotisserie Chicken Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-rotisserie-chicken-seasoning",
        "quantity": 15.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Start with 1 to 2 tsp per pound of chicken. Apply to the meat just before roasting; cook poultry to 165°F (74°C) and discard seasoning that contacted raw poultry.",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-cheesesteak-seasoning",
      "name": "Homemade Cheesesteak Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-cheesesteak-seasoning",
        "quantity": 12.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Start with 1 to 2 tsp per pound of beef; adjust to taste after accounting for salty cheese. Cook ground beef to 160°F (71°C).",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-ranch-popcorn-seasoning",
      "name": "Homemade Ranch Popcorn Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-ranch-seasoning",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-ranch-popcorn-seasoning",
        "quantity": 8,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Crush any large dried herb pieces with the back of a spoon before mixing. Sprinkle about 1 to 2 tsp over 4 cups of warm, lightly oiled popcorn; adjust to taste. Check the ranch mix's remaining shelf life.",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-old-bay-style-seasoning",
      "name": "Homemade Old Bay-Style Seafood Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-celery-seed-ground",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 1.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-old-bay-style-seasoning",
        "quantity": 14.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Start with 1 to 2 tsp per pound of seafood or potatoes. Contains celery and mustard; the dry spice mix itself does not contain seafood.",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-salt-free-all-purpose-seasoning",
      "name": "Homemade Salt-Free All-Purpose Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-salt-free-all-purpose-seasoning",
        "quantity": 16,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Mix all measured dry ingredients thoroughly in a clean, dry bowl.",
        "Start with 1 to 2 tsp per pound of food. Use individual spices with no added salt; this is not a sodium-free guarantee.",
        "Store in a labeled airtight jar in a cool dark cupboard; follow the shortest ingredient storage instructions, including refrigeration if required by powdered dairy. Use within 3 months for best quality or sooner if required by the ingredient label."
      ]
    },
    {
      "id": "homemade-gelatin-stabilized-whipped-cream",
      "name": "Homemade Gelatin-Stabilized Whipped Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-heavy",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "baking-gelatin-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-gelatin-stabilized-whipped-cream",
        "quantity": 270,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator",
        "Microwave",
        "Measuring Spoons"
      ],
      "instructions": [
        "Sprinkle gelatin over the measured cold water and let hydrate 5 minutes. Warm gently in a microwave-safe bowl in short bursts until just dissolved; cool to lukewarm without allowing it to set.",
        "Reserve a spoonful of the measured cream to temper the gelatin. Whip the remaining cold cream with sugar and vanilla until soft peaks form. Stir the reserved cream into the gelatin, drizzle into the whipping cream while mixing, then beat to medium-firm peaks.",
        "Use immediately for piping or spreading. Refrigerate within 2 hours and use within 2 days; keep decorated desserts chilled.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-mirror-glaze",
      "name": "Homemade Chocolate Mirror Glaze (Cocoa)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-gelatin-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 105,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-mirror-glaze",
        "quantity": 350,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Whisk",
        "Strainer",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Bloom gelatin in 2 tbsp of the measured cold water. In a saucepan combine cocoa with the remaining 3 tbsp water, then stir in sugar and cream until smooth.",
        "Heat gently, stirring without incorporating air, until the sugar dissolves and the mixture reaches a gentle simmer. Remove from heat and stir in the hydrated gelatin until fully dissolved. Strain into a clean container.",
        "Cool to about 86°F (30°C) and pour over a smooth, thoroughly chilled or frozen cake. Do not count glaze that contacted the cake or dripped into a used tray as unused Pantry stock.",
        "Refrigerate unused clean glaze within 2 hours and use within 3 days; warm gently and check pouring temperature before reuse.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-strawberry-buttercream",
      "name": "Homemade Strawberry Buttercream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 220,
          "unit": "gram"
        },
        {
          "slug": "fruit-strawberry-freeze-dried-powder",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 17,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-strawberry-buttercream",
        "quantity": 367,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat butter until smooth. Sift the strawberry powder together with powdered sugar and gradually mix into the butter.",
        "Beat in the measured cream and vanilla until smooth and fluffy; use for spreading or piping.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days. Keep finished pastries refrigerated and soften briefly before spreading.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peanut-butter-frosting",
      "name": "Homemade Peanut Butter Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "condiment-peanut-butter-smooth",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 135,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peanut-butter-frosting",
        "quantity": 370,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter and peanut butter together until smooth. Add sifted sugar gradually at low speed.",
        "Mix in the measured cream and vanilla, then beat until fluffy. Use on cooled cakes or cupcakes.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days. Keep finished pastries refrigerated and soften briefly before spreading.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-roll-cream-cheese-glaze",
      "name": "Homemade Cinnamon Roll Cream Cheese Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 14,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 18,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-roll-cream-cheese-glaze",
        "quantity": 190,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat cream cheese and butter until completely smooth. Add the powdered sugar, then measured milk and vanilla to make a spreadable glaze.",
        "Spread over warm, not piping-hot, rolls. For a different consistency, record the adjusted batch manually.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days. Keep finished pastries refrigerated and soften briefly before spreading.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-creme-anglaise",
      "name": "Homemade Classic Crème Anglaise",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-milk-whole",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-creme-anglaise",
        "quantity": 345,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Strainer",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Heat milk and cream until steaming. Whisk yolks and sugar until smooth; gradually whisk in some hot dairy to temper the yolks.",
        "Return to the saucepan and stir continuously over low heat until the sauce coats a spoon and reaches 170–175°F (77–79°C). Do not boil. Remove from heat, stir in vanilla and strain into a clean bowl.",
        "Cool promptly over an ice bath and refrigerate within 2 hours. Use within 3 days; serve chilled or gently warmed. Do not leave at room temperature.",
        "Weigh the recovered batch. If ingredients were adjusted or the recovered weight differs materially, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-burger-seasoning",
      "name": "Homemade Burger Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-burger-seasoning",
        "quantity": 15.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Season the outside of patties with about 1 to 2 tsp per pound of ground meat to start. Cook ground beef to 160°F (71°C) and ground poultry to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-meatloaf-seasoning",
      "name": "Homemade Meatloaf Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-meatloaf-seasoning",
        "quantity": 17,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Start with 2 to 3 tsp per pound of ground meat, accounting for salt in other ingredients. Cook beef or pork meatloaf to 160°F (71°C) or poultry meatloaf to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-meatball-seasoning",
      "name": "Homemade Italian-Style Meatball Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-oregano",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-marjoram",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-meatball-seasoning",
        "quantity": 18.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Start with 2 to 3 tsp per pound of ground meat; adjust for salty cheese. Cook ground beef or pork to 160°F (71°C) and ground poultry to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-french-fry-seasoning",
      "name": "Homemade French Fry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-french-fry-seasoning",
        "quantity": 12.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Toss freshly cooked fries with about 1 tsp seasoning per pound to start; add more to taste.",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-lemon-herb-chicken-seasoning",
      "name": "Homemade Lemon Herb Chicken Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-lemon-herb-chicken-seasoning",
        "quantity": 13,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Rub 1 to 2 tsp per pound of chicken before cooking; cook poultry to 165°F (74°C). Use only commercially dried peel in the stored blend.",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-steakhouse-dry-rub",
      "name": "Homemade Steakhouse Dry Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-black-pepper",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-steakhouse-dry-rub",
        "quantity": 16.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine the measured dry ingredients in a clean dry bowl; break up any lumps and stir until evenly mixed.",
        "Season whole steaks with about 1 to 2 tsp per pound to start. Cook whole cuts of beef to at least 145°F (63°C) with a 3-minute rest.",
        "Store in a labeled airtight jar in a cool, dry cupboard. Use within 3 months for best flavor or sooner if required by an ingredient label. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-chocolate-whipped-cream",
      "name": "Homemade Chocolate Whipped Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-heavy",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 18,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-whipped-cream",
        "quantity": 290,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Chill the bowl and beaters. Sift cocoa and powdered sugar together, then whisk with a small portion of the measured cream to make a smooth paste.",
        "Add the remaining cream and vanilla and whip on medium speed until medium-firm peaks form. Stop before it becomes grainy.",
        "Use immediately or refrigerate within 2 hours and use within 1 day. Keep finished desserts chilled.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-salted-caramel-buttercream",
      "name": "Homemade Salted Caramel Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-salted-caramel-sauce",
          "quantity": 65,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-salted-caramel-buttercream",
        "quantity": 423,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the softened prepared vanilla buttercream until smooth. Stir in the cooled, pourable caramel sauce in several small additions until evenly blended.",
        "Use for spreading and piping on cooled baked goods. Do not add hot caramel, which can melt the frosting.",
        "Refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days or the shortest remaining storage life of any prepared ingredient. Keep decorated desserts refrigerated.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coffee-buttercream",
      "name": "Homemade Coffee Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-instant-espresso",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coffee-buttercream",
        "quantity": 340,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Dissolve the instant espresso in the measured cream, stirring until smooth. Beat softened butter until creamy, then gradually add the powdered sugar.",
        "Beat in the espresso mixture and vanilla until smooth and fluffy. Use on cooled baked goods.",
        "Refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days or the shortest remaining storage life of any prepared ingredient. Keep decorated desserts refrigerated.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cookies-and-cream-frosting",
      "name": "Homemade Cookies and Cream Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-chocolate-sandwich-cookies",
          "quantity": 65,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cookies-and-cream-frosting",
        "quantity": 423,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator",
        "Rolling Pin"
      ],
      "instructions": [
        "Beat prepared vanilla buttercream until smooth. Crush the measured sandwich cookies into fine crumbs using a clean bag and rolling pin or the back of a spoon.",
        "Fold crumbs into the buttercream. Use a wide piping tip or spread with a spatula; larger crumbs can clog piping tips.",
        "Refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days or the shortest remaining storage life of any prepared ingredient. Keep decorated desserts refrigerated.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coconut-buttercream",
      "name": "Homemade Coconut Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 220,
          "unit": "gram"
        },
        {
          "slug": "bev-coconut-milk",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-coconut-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coconut-buttercream",
        "quantity": 360,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter until smooth. Gradually add powdered sugar, followed by the measured coconut milk and extract.",
        "Beat until fluffy and spreadable. Check coconut milk and extract labels for other allergens; avoid serving to anyone with a coconut allergy.",
        "Refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days or the shortest remaining storage life of any prepared ingredient. Keep decorated desserts refrigerated.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cream-cheese-cookie-icing",
      "name": "Homemade Cream Cheese Cookie Icing",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 85,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 140,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cream-cheese-cookie-icing",
        "quantity": 235,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat cream cheese until smooth. Gradually incorporate powdered sugar at low speed, then mix in the measured milk and vanilla until spreadable.",
        "Spread thinly on fully cooled cookies. This icing stays soft; do not stack or package as shelf-stable decorated cookies.",
        "Refrigerate in a covered container within 2 hours (1 hour above 90°F/32°C); use within 4 days or the shortest remaining storage life of any prepared ingredient. Keep decorated desserts refrigerated.",
        "If the recovered batch weight differs materially or you change the ingredients, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-nashville-hot-chicken-seasoning",
      "name": "Homemade Nashville Hot Chicken Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cayenne",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-nashville-hot-chicken-seasoning",
        "quantity": 17,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Start with 1 tsp per pound of poultry; increase cautiously for heat. For Nashville-style finishing, mix a measured portion with warm cooking oil immediately before serving. Cook poultry to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-buffalo-wing-dry-seasoning",
      "name": "Homemade Buffalo Wing Dry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-vinegar-powder",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-buffalo-wing-dry-seasoning",
        "quantity": 14,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Use food-grade white vinegar powder with a corn-based carrier and check the label for additional allergens. Start with 1 to 2 tsp per pound of wings, cook poultry to 165°F (74°C), and toss cooked wings with more clean seasoning if desired.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-mediterranean-herb-seasoning",
      "name": "Homemade Greek-Style Mediterranean Herb Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-oregano",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-mint",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-mediterranean-herb-seasoning",
        "quantity": 15,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Start with 1 to 2 tsp per pound of vegetables or meat. Add salt separately.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-pizza-seasoning",
      "name": "Homemade Pizza Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-oregano",
          "quantity": 5,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-fennel-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-pizza-seasoning",
        "quantity": 13.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Sprinkle 1 to 2 tsp over pizza or stir into a cup of tomato sauce; salt separately.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-salt-vinegar-seasoning",
      "name": "Homemade Salt and Vinegar Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-vinegar-powder",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-salt-vinegar-seasoning",
        "quantity": 8.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Use commercially prepared food-grade white vinegar powder with a corn-based carrier. Start with 1/2 tsp per four cups of popcorn or a pound of cooked potatoes; adjust to taste.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-honey-mustard-dry-seasoning",
      "name": "Homemade Honey Mustard Dry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-honey-powder",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-vinegar-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-honey-mustard-dry-seasoning",
        "quantity": 12.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured dry ingredients together in a clean dry bowl, breaking up lumps.",
        "Check the powder labels for carriers and other allergens. Sprinkle lightly on pretzels, potatoes or cooked poultry. Never substitute liquid honey into the stored mix; honey-containing food is not for infants under 12 months.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-cinnamon-buttercream",
      "name": "Homemade Cinnamon Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-buttercream",
        "quantity": 363,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened buttercream briefly until smooth, sift in cinnamon and beat until evenly blended. Use on cooled cakes or buns.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-butter-frosting",
      "name": "Homemade Brown Butter Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 220,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-brown-butter-frosting",
        "quantity": 338,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator",
        "Saucepan",
        "Stovetop"
      ],
      "instructions": [
        "Melt butter in a light-colored saucepan over medium heat, stirring until the milk solids turn golden brown and smell toasted. Pour into a heatproof bowl immediately, including browned solids.",
        "Cool until soft but no longer liquid. Beat in powdered sugar, cream and vanilla until spreadable.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-orange-buttercream",
      "name": "Homemade Orange Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-orange-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-orange-buttercream",
        "quantity": 361,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened vanilla buttercream until smooth and blend in measured orange extract. Use on cooled baked goods.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-raspberry-buttercream",
      "name": "Homemade Raspberry Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "fruit-raspberry-freeze-dried-powder",
          "quantity": 17,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-raspberry-buttercream",
        "quantity": 375,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Sift raspberry powder to remove large lumps, then beat it into the softened vanilla buttercream until uniform. Use immediately for piping or spreading.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-fudge-frosting",
      "name": "Homemade Cooked Chocolate Fudge Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56.5,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 10.5,
          "unit": "gram"
        },
        {
          "slug": "dairy-yogurt-plain",
          "quantity": 42.5,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-fudge-frosting",
        "quantity": 330,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Melt butter in a saucepan, whisk in cocoa and yogurt and heat until just bubbling. Reduce heat to low; whisk in sifted powdered sugar and vanilla until smooth.",
        "Use while warm and pourable over cooled cake; it firms as it cools. Cool unused frosting promptly before refrigeration.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-apricot-pastry-glaze",
      "name": "Homemade Apricot Pastry Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "condiment-apricot-preserves",
          "quantity": 125,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-apricot-pastry-glaze",
        "quantity": 125,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Measuring Spoons",
        "Strainer"
      ],
      "instructions": [
        "Warm preserves with the measured water over low heat until fluid. Strain through a fine sieve, discarding solids. Brush a thin layer on cooled tarts or pastries.",
        "Refrigerate clean unused glaze within 2 hours and use within 4 days. Do not return glaze that touched fruit or pastry to the storage container. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-neutral-fruit-tart-glaze",
      "name": "Homemade Neutral Fruit Tart Glaze",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "baking-pectin-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 16,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-neutral-fruit-tart-glaze",
        "quantity": 280,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Measuring Spoons",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Dry-blend sugar and pure pectin. Warm measured water to about 113°F (45°C), whisk in the sugar-pectin mixture, and boil gently for 3 minutes while stirring.",
        "Remove from heat and stir in lemon juice. Cool to around 95°F (35°C) and brush thinly over fruit. Pectin formulations vary; do not substitute a premixed jam-setting product without adjusting and recording actual yield.",
        "Refrigerate unused clean glaze within 2 hours and use within 4 days. Rewarm gently once if needed; this is not a canning or shelf-stable recipe.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-almond-cream-frangipane",
      "name": "Homemade Almond Cream (Frangipane, Unbaked)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 85,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 99,
          "unit": "gram"
        },
        {
          "slug": "alt-flour-almond",
          "quantity": 96,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 23,
          "unit": "gram"
        },
        {
          "slug": "baking-egg",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1.5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-almond-cream-frangipane",
        "quantity": 350,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened butter, sugar and salt until fluffy. Beat in the egg and vanilla, then mix in the almond flour and wheat flour until smooth.",
        "Use immediately in a tart shell or pastry and bake until fully set and cooked through; the center must reach at least 160°F (71°C) and the flour must be fully cooked. Never taste or serve this raw mixture.",
        "Refrigerate the raw filling immediately if not baking straight away and bake within 24 hours. Wash utensils and surfaces after contact with raw egg and flour.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-harissa-dry-seasoning",
      "name": "Homemade Harissa Dry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-harissa-dry-seasoning",
        "quantity": 14,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Start with 1 tsp per pound of meat or vegetables. For a sauce, mix with oil or water immediately before use; do not store the hydrated mixture at room temperature.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-peri-peri-seasoning",
      "name": "Homemade Peri-Peri Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-peri-peri-seasoning",
        "quantity": 16.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Start with 1 tsp per pound of poultry or vegetables; cook poultry to 165°F (74°C).",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-chaat-masala",
      "name": "Homemade Chaat Masala",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cumin",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-amchur",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-mint",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-chaat-masala",
        "quantity": 15.25,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Sprinkle a small pinch over fruit, chickpeas, potatoes or yogurt just before serving. Kala namak contributes sodium; do not treat this blend as salt-free.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-chinese-salt-pepper-seasoning",
      "name": "Homemade Chinese Salt and Pepper Seasoning (Jiao Yan)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-sichuan-peppercorn-ground",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-chinese-salt-pepper-seasoning",
        "quantity": 8,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Sprinkle sparingly over fried tofu, chicken or potatoes. Sichuan pepper has a characteristic tingling sensation; adjust to taste.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-shichimi-togarashi",
      "name": "Homemade Shichimi Togarashi (Japanese Seven Spice)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-sansho-ground",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "seed-sesame",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "nuts-black-sesame",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "seaweed-nori-plain",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "seed-poppy",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-shichimi-togarashi",
        "quantity": 12,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Use small pinches on noodles, rice or grilled foods. Use unseasoned plain nori, not seaweed snacks with additional oils or allergens; sesame is present.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-korean-bbq-dry-seasoning",
      "name": "Homemade Korean BBQ Dry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-gochugaru",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "seed-sesame",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-korean-bbq-dry-seasoning",
        "quantity": 18,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "Start with 1 to 2 tsp per pound of meat or vegetables. The sugar may scorch over high heat; use moderate heat. Contains sesame.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-chimichurri-dry-mix",
      "name": "Homemade Argentine-Style Chimichurri Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-parsley",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-chimichurri-dry-mix",
        "quantity": 14,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir measured commercially dried ingredients together in a clean dry bowl until evenly distributed.",
        "To make a sauce, combine a portion with vinegar, water and olive oil immediately before serving. Refrigerate any hydrated mixture promptly and use within 3 days; do not store garlic-in-oil mixtures at room temperature.",
        "Store in a labeled airtight jar in a cool dry cupboard. Follow the shortest ingredient storage guidance; use within 3 months for best quality. Do not return seasoning that touched raw meat to the jar."
      ]
    },
    {
      "id": "homemade-pistachio-buttercream",
      "name": "Homemade Pistachio Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-pistachio-paste-pure",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pistachio-buttercream",
        "quantity": 418,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened vanilla buttercream until smooth. Gradually beat in measured pistachio paste until evenly blended. Use on cooled cakes.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-buttercream",
      "name": "Homemade Lemon Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-lemon-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-buttercream",
        "quantity": 361,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat softened prepared vanilla buttercream until smooth; blend in measured lemon extract and whip briefly. Use on cooled baked goods.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-white-chocolate-buttercream",
      "name": "Homemade White Chocolate Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-white-chocolate-soy",
          "quantity": 85,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-white-chocolate-buttercream",
        "quantity": 443,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Rubber Spatula",
        "Hand Mixer or Stand Mixer",
        "Refrigerator",
        "Microwave"
      ],
      "instructions": [
        "Melt chopped chocolate in a microwave-safe bowl in 15-second intervals, stirring between each. Cool until barely warm and still fluid; do not add hot chocolate to buttercream.",
        "Beat softened buttercream and slowly incorporate chocolate until smooth. Use on cooled desserts.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-cremeux",
      "name": "Homemade Chocolate Crémeux",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-creme-anglaise",
          "quantity": 345,
          "unit": "gram"
        },
        {
          "slug": "baking-chocolate-semisweet-milk-soy-free",
          "quantity": 170,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-cremeux",
        "quantity": 515,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Instant-Read Thermometer",
        "Immersion Blender"
      ],
      "instructions": [
        "Warm the prepared crème anglaise gently until steaming (about 160–170°F/71–77°C); stir constantly and do not boil. Pour over chopped chocolate in a heatproof bowl and let stand briefly.",
        "Stir gently from the center until smooth; blend briefly with an immersion blender held under the surface. Pour into a clean shallow container, cover and refrigerate within 2 hours. Chill until set, at least 4 hours.",
        "Use within 3 days or the remaining storage life of the crème anglaise, whichever is shorter. Keep filled desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peanut-butter-ganache",
      "name": "Homemade Chocolate Peanut Butter Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-semisweet-ganache",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "condiment-peanut-butter-smooth",
          "quantity": 50,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peanut-butter-ganache",
        "quantity": 276,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Gently warm the measured ganache until fluid but not hot. Stir in smooth peanut butter until emulsified. Use warm for drips or cool for fillings.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 4 days or the shortest remaining life of any prepared ingredient; keep finished desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coconut-pastry-cream",
      "name": "Homemade Coconut Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "bev-coconut-milk",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 28,
          "unit": "gram"
        },
        {
          "slug": "baking-coconut-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coconut-pastry-cream",
        "quantity": 430,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Warm coconut milk until steaming. Separately whisk yolks, sugar and cornstarch until smooth; gradually whisk in some hot coconut milk to temper, then return to the saucepan.",
        "Whisk over medium heat until the custard bubbles in the center, then continue whisking for 1 minute and verify 190–200°F (88–93°C). Remove from heat, stir in butter and coconut extract, and strain.",
        "Cool promptly in a shallow container over an ice bath, cover the surface and refrigerate within 2 hours. Use within 3 days. Contains coconut; do not serve to anyone with a coconut allergy.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-kansas-city-bbq-rub",
      "name": "Homemade Kansas City-Style BBQ Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 8,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-celery-seed-ground",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.25,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-kansas-city-bbq-rub",
        "quantity": 19.75,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Start with 2 to 3 tsp per pound of ribs or pork shoulder. Use indirect heat to avoid scorching the sugar.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-memphis-bbq-rub",
      "name": "Homemade Memphis-Style BBQ Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-memphis-bbq-rub",
        "quantity": 17.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Start with 2 to 3 tsp per pound of ribs and cook with indirect heat. Reserve a clean portion for a finishing sprinkle if desired.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-texas-brisket-rub",
      "name": "Homemade Texas-Style Brisket Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-kosher-salt",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 6,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-texas-brisket-rub",
        "quantity": 13,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Apply sparingly to brisket, starting at 1 to 2 tsp per pound; salt crystal sizes vary, so adjust to taste and account for any pre-salting.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-carolina-bbq-rub",
      "name": "Homemade South Carolina-Style Mustard BBQ Rub",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-mustard-powder",
          "quantity": 5,
          "unit": "tsp"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 4,
          "unit": "tsp"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-carolina-bbq-rub",
        "quantity": 18.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Start with 2 tsp per pound of pork. Use indirect heat for sugar-containing rub; add vinegar or mustard sauce separately if desired.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-blackened-seasoning",
      "name": "Homemade Blackened Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "tsp"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-blackened-seasoning",
        "quantity": 17.5,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Start with 1 to 2 tsp per pound of fish or chicken. Cook in a well-ventilated kitchen using suitable oil and avoid burning the spices. Cook fish to 145°F and poultry to 165°F.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-mediterranean-lamb-seasoning",
      "name": "Homemade Mediterranean Lamb Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-rosemary",
          "quantity": 3,
          "unit": "tsp"
        },
        {
          "slug": "spice-cumin",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-dried-mint",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-sumac",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "tsp"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-mediterranean-lamb-seasoning",
        "quantity": 15,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Combine measured dry ingredients in a clean dry bowl; break up sugar lumps if present.",
        "Start with 1 to 2 tsp per pound of lamb. Cook whole lamb cuts to at least 145°F with a 3-minute rest and ground lamb to 160°F.",
        "Store in a labeled airtight jar in a cool dry cupboard. Use within 3 months for best flavor or sooner if an ingredient label requires it. Do not return seasoning that contacted raw meat to the jar."
      ]
    },
    {
      "id": "homemade-orange-curd",
      "name": "Homemade Orange Curd",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-yolks",
          "quantity": 72,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "fruit-orange-juice",
          "quantity": 75,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-orange-curd",
        "quantity": 295,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Whisk yolks, sugar and the measured juice or purée together in a heatproof bowl over gently simmering water; do not let the bowl touch the water.",
        "Whisk constantly until thickened enough to coat a spoon and the mixture reaches 170°F (77°C). Do not boil. Remove from heat, strain into a clean bowl, then whisk in the butter until smooth.",
        "Cool promptly in a shallow container over an ice bath, cover the surface and refrigerate within 2 hours. Use within 3 days. This is not a shelf-stable or home-canning recipe.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lime-curd",
      "name": "Homemade Lime Curd",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-yolks",
          "quantity": 72,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "fruit-lime-juice",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lime-curd",
        "quantity": 295,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Whisk yolks, sugar and the measured juice or purée together in a heatproof bowl over gently simmering water; do not let the bowl touch the water.",
        "Whisk constantly until thickened enough to coat a spoon and the mixture reaches 170°F (77°C). Do not boil. Remove from heat, strain into a clean bowl, then whisk in the butter until smooth.",
        "Cool promptly in a shallow container over an ice bath, cover the surface and refrigerate within 2 hours. Use within 3 days. This is not a shelf-stable or home-canning recipe.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-passion-fruit-curd",
      "name": "Homemade Passion Fruit Curd",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-yolks",
          "quantity": 72,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 95,
          "unit": "gram"
        },
        {
          "slug": "fruit-passion-fruit-puree",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-passion-fruit-curd",
        "quantity": 305,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Whisk yolks, sugar and the measured juice or purée together in a heatproof bowl over gently simmering water; do not let the bowl touch the water.",
        "Whisk constantly until thickened enough to coat a spoon and the mixture reaches 170°F (77°C). Do not boil. Remove from heat, strain into a clean bowl, then whisk in the butter until smooth.",
        "Cool promptly in a shallow container over an ice bath, cover the surface and refrigerate within 2 hours. Use within 3 days. This is not a shelf-stable or home-canning recipe.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-raspberry-curd",
      "name": "Homemade Raspberry Curd",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-raspberry",
          "quantity": 160,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 72,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-raspberry-curd",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Mash raspberries and press through a fine sieve into a bowl; discard seeds. Use the recovered purée from the measured berries.",
        "Whisk yolks, sugar and the recovered raspberry purée and measured lemon juice together in a heatproof bowl over gently simmering water; do not let the bowl touch the water.",
        "Whisk constantly until thickened enough to coat a spoon and the mixture reaches 170°F (77°C). Do not boil. Remove from heat, strain into a clean bowl, then whisk in the butter until smooth.",
        "Cool promptly in a shallow container over an ice bath, cover the surface and refrigerate within 2 hours. Use within 3 days. This is not a shelf-stable or home-canning recipe.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-hazelnut-ganache",
      "name": "Homemade Chocolate Hazelnut Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-semisweet-ganache",
          "quantity": 226,
          "unit": "gram"
        },
        {
          "slug": "nuts-hazelnut-butter",
          "quantity": 50,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-hazelnut-ganache",
        "quantity": 276,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Gently warm ganache until fluid, then stir in the measured smooth hazelnut butter until emulsified. Use warm for drips or cool for filling.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 3 days or the shortest remaining life of any prepared ingredient; keep filled desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-white-chocolate-ganache",
      "name": "Homemade White Chocolate Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-white-chocolate-soy",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-white-chocolate-ganache",
        "quantity": 240,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Kitchen Scale",
        "Mixing Bowls",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Heat cream until steaming; do not boil. Pour over chopped white chocolate, let stand briefly, then stir gently until smooth. Warm gently if needed to melt remaining pieces.",
        "Use warm as a coating or allow to cool until spreadable. Check the chocolate label for other allergens.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 3 days or the shortest remaining life of any prepared ingredient; keep filled desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-caramel-pastry-cream",
      "name": "Homemade Caramel Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 465,
          "unit": "gram"
        },
        {
          "slug": "baking-salted-caramel-sauce",
          "quantity": 80,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-caramel-pastry-cream",
        "quantity": 545,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk the pastry cream briefly until smooth. Gradually whisk in the cool, pourable caramel sauce until evenly blended. Do not heat unnecessarily; use immediately in chilled pastries.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C). Use within 3 days or the shortest remaining life of any prepared ingredient; keep filled desserts refrigerated.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-marshmallow-creme",
      "name": "Homemade Marshmallow Creme (Egg-Based)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-egg-whites-pasteurized",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-cream-of-tartar",
          "quantity": 1.5,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-marshmallow-creme",
        "quantity": 350,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Kitchen Scale",
        "Measuring Spoons",
        "Instant-Read Thermometer",
        "Stand Mixer",
        "Rubber Spatula",
        "Refrigerator"
      ],
      "instructions": [
        "Use only pasteurized egg whites suitable for whipping; hot syrup alone does not guarantee that raw egg whites reach a safe temperature. Combine sugar, corn syrup and measured water in a saucepan and heat until dissolved.",
        "When syrup reaches about 225°F, beat the pasteurized whites with cream of tartar to soft peaks. Heat the syrup to 240°F (116°C), then remove from heat. With the stand mixer running at low speed, slowly stream the syrup down the side of the bowl, avoiding the whisk and skin.",
        "Increase speed and whip until thick, glossy and cool enough to handle; mix in vanilla. Transfer to a clean covered container. Refrigerate within 2 hours and use within 3 days. This homemade egg-based spread is not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-gravy-mix",
      "name": "Homemade Brown (Beef) Gravy Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-cornstarch",
          "quantity": 48,
          "unit": "gram"
        },
        {
          "slug": "bev-beef-bouillon",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-brown-gravy-mix",
        "quantity": 72,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh the dry ingredients into a clean, completely dry mixing bowl. Stir thoroughly, breaking up clumps. Use only commercially dried, shelf-stable powder and spices; no fresh ingredients, liquid bouillon, paste, meat, fat or dairy. Check every package for allergens, sodium, storage directions and dates. The specified bouillon is formulated at 4 g per cup and contains celery; a different formulation changes the recipe and allergen profile.",
        "Transfer to a clean dry airtight container. Label with name, batch date, ingredients and allergens. Keep cool, dark and dry; use a dry spoon and stir before measuring. For best quality use within 3 months or sooner if any component label requires it. This is a conservative quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "To prepare approximately 1 cup gravy, whisk 18 g of mix into 1 cup cold water in a saucepan. Bring to a gentle boil over medium heat, whisking, and cook about 1 minute until thickened. Serve hot; adjust the thickness with water as needed. Do not add salt without tasting. The full 72 g batch makes approximately 4 cups prepared gravy.",
        "Cool any cooked gravy promptly in shallow containers and refrigerate within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days at 40°F/4°C or below, or freeze. Reheat to 165°F/74°C and bring gravy to a rolling boil while stirring. Prepared gravy is not shelf-stable.",
        "Weigh the recovered dry batch. Use Make & add to Pantry for the measured 72 g batch; if recovered weight or ingredients differ materially, record actual quantities manually."
      ]
    },
    {
      "id": "homemade-chicken-gravy-mix",
      "name": "Homemade Chicken Gravy Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-cornstarch",
          "quantity": 48,
          "unit": "gram"
        },
        {
          "slug": "bev-chicken-bouillon",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-chicken-gravy-mix",
        "quantity": 72,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh the dry ingredients into a clean, completely dry mixing bowl. Stir thoroughly, breaking up clumps. Use only commercially dried, shelf-stable powder and spices; no fresh ingredients, liquid bouillon, paste, meat, fat or dairy. Check every package for allergens, sodium, storage directions and dates. The specified bouillon is formulated at 4 g per cup and contains celery; a different formulation changes the recipe and allergen profile.",
        "Transfer to a clean dry airtight container. Label with name, batch date, ingredients and allergens. Keep cool, dark and dry; use a dry spoon and stir before measuring. For best quality use within 3 months or sooner if any component label requires it. This is a conservative quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "To prepare approximately 1 cup gravy, whisk 18 g of mix into 1 cup cold water in a saucepan. Bring to a gentle boil over medium heat, whisking, and cook about 1 minute until thickened. Serve hot; adjust the thickness with water as needed. Do not add salt without tasting. The full 72 g batch makes approximately 4 cups prepared gravy.",
        "Cool any cooked gravy promptly in shallow containers and refrigerate within 2 hours (1 hour above 90°F/32°C); use within 3 to 4 days at 40°F/4°C or below, or freeze. Reheat to 165°F/74°C and bring gravy to a rolling boil while stirring. Prepared gravy is not shelf-stable.",
        "Weigh the recovered dry batch. Use Make & add to Pantry for the measured 72 g batch; if recovered weight or ingredients differ materially, record actual quantities manually."
      ]
    },
    {
      "id": "homemade-turkey-stock",
      "name": "Homemade Turkey Stock",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "meat-turkey-drumstick",
          "quantity": 2,
          "unit": "lb"
        },
        {
          "slug": "veg-onion-yellow",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "veg-carrot",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-celery",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "spice-bay-leaf",
          "quantity": 1,
          "unit": "each"
        }
      ],
      "output": {
        "slug": "bev-turkey-stock",
        "quantity": 6,
        "unit": "cup"
      },
      "equipment": [
        "Stock Pot",
        "Chef Knife",
        "Cutting Board",
        "Strainer",
        "Liquid Measuring Cups",
        "Mixing Bowls",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Place the raw turkey drumsticks, onion, carrot, celery and bay leaf in a stockpot. Pour in the measured cold water. Bring to a boil, skim any foam, then reduce to a gentle simmer.",
        "Simmer with the lid slightly open for about 2½ to 3 hours. Confirm the thickest part of the meat reaches at least 165°F (74°C), away from the bone. If water drops below the solids, add enough hot water to keep them mostly covered.",
        "Lift out the turkey and vegetables. Strain the liquid into a clean heatproof vessel, skim surface fat, and measure the stock. Reduce gently if above 6 cups; if slightly short, top up with a little boiling water. If the yield differs materially or requires significant dilution, enter the actual amount manually rather than using the fixed-yield Pantry action. The cooked meat is not automatically credited by this process.",
        "Use immediately or cool promptly in shallow containers; an ice-water bath helps speed cooling. Refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below, and use within 3 to 4 days or freeze. Reheat to 165°F/74°C and bring to a boil before serving. This stock is not shelf-stable. If saving the cooked turkey meat, refrigerate it promptly under the same time limits."
      ]
    },
    {
      "id": "homemade-chicken-broth",
      "name": "Homemade Chicken Broth",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "meat-chicken-thigh",
          "quantity": 2,
          "unit": "lb"
        },
        {
          "slug": "veg-onion-yellow",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "veg-carrot",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-celery",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-garlic",
          "quantity": 2,
          "unit": "clove"
        },
        {
          "slug": "spice-bay-leaf",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-peppercorn-whole",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "bev-chicken-broth",
        "quantity": 6,
        "unit": "cup"
      },
      "equipment": [
        "Stock Pot",
        "Chef Knife",
        "Cutting Board",
        "Strainer",
        "Liquid Measuring Cups",
        "Mixing Bowls",
        "Measuring Spoons",
        "Kitchen Scale",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Place the raw chicken and vegetables in a stockpot. Add bay leaf, thyme and peppercorns, then cover with measured cold water. Reserve the salt until straining. Do not rinse raw meat.",
        "Bring just to a boil, skim foam if present, then reduce to a gentle simmer with the lid ajar for 75 to 90 minutes. Confirm the chicken reaches at least 165°F (74°C) away from bone. Add hot water only if needed to keep the solids mostly submerged.",
        "Remove meat and bones, strain into a clean heatproof vessel and skim visible fat. If saving cooked meat, cool it promptly in a separate shallow container; the Pantry process credits only broth.",
        "Measure the strained broth. Reduce gently if above 6 cups or top up with boiling water if slightly short; if materially short, record actual yield manually instead of the fixed-yield Pantry action. Stir in the measured 4 g salt until dissolved. Season the final dish separately. Record actual quantities manually if changing ingredients or concentration materially.",
        "Cool promptly in shallow containers, using an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below and use within 3 to 4 days, or freeze in measured portions. Reheat to 165°F/74°C and bring to a boil. This broth is not shelf-stable."
      ]
    },
    {
      "id": "homemade-beef-broth",
      "name": "Homemade Beef Broth",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "meat-beef-short-rib",
          "quantity": 2.5,
          "unit": "lb"
        },
        {
          "slug": "veg-onion-yellow",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "veg-carrot",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-celery",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-garlic",
          "quantity": 2,
          "unit": "clove"
        },
        {
          "slug": "spice-bay-leaf",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-peppercorn-whole",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "bev-beef-broth",
        "quantity": 6,
        "unit": "cup"
      },
      "equipment": [
        "Stock Pot",
        "Chef Knife",
        "Cutting Board",
        "Strainer",
        "Liquid Measuring Cups",
        "Mixing Bowls",
        "Measuring Spoons",
        "Kitchen Scale",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Place the raw beef and vegetables in a stockpot. Add bay leaf, thyme and peppercorns, then cover with measured cold water. Reserve the salt until straining. Do not rinse raw meat.",
        "Bring just to a boil, skim foam if present, then reduce to a gentle simmer with the lid ajar for 2 to 3 hours. Cook until the beef is tender and fully cooked; whole cuts must reach at least 145°F (63°C) with a 3-minute rest. Add hot water only if needed to keep the solids mostly submerged.",
        "Remove meat and bones, strain into a clean heatproof vessel and skim visible fat. If saving cooked meat, cool it promptly in a separate shallow container; the Pantry process credits only broth.",
        "Measure the strained broth. Reduce gently if above 6 cups or top up with boiling water if slightly short; if materially short, record actual yield manually instead of the fixed-yield Pantry action. Stir in the measured 4 g salt until dissolved. Season the final dish separately. Record actual quantities manually if changing ingredients or concentration materially.",
        "Cool promptly in shallow containers, using an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below and use within 3 to 4 days, or freeze in measured portions. Reheat to 165°F/74°C and bring to a boil. This broth is not shelf-stable."
      ]
    },
    {
      "id": "homemade-turkey-broth",
      "name": "Homemade Turkey Broth",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "meat-turkey-thigh",
          "quantity": 2,
          "unit": "lb"
        },
        {
          "slug": "veg-onion-yellow",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "veg-carrot",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-celery",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-garlic",
          "quantity": 2,
          "unit": "clove"
        },
        {
          "slug": "spice-bay-leaf",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-peppercorn-whole",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "bev-turkey-broth",
        "quantity": 6,
        "unit": "cup"
      },
      "equipment": [
        "Stock Pot",
        "Chef Knife",
        "Cutting Board",
        "Strainer",
        "Liquid Measuring Cups",
        "Mixing Bowls",
        "Measuring Spoons",
        "Kitchen Scale",
        "Instant-Read Thermometer"
      ],
      "instructions": [
        "Place the raw turkey and vegetables in a stockpot. Add bay leaf, thyme and peppercorns, then cover with measured cold water. Reserve the salt until straining. Do not rinse raw meat.",
        "Bring just to a boil, skim foam if present, then reduce to a gentle simmer with the lid ajar for 90 minutes to 2 hours. Confirm the turkey reaches at least 165°F (74°C) away from bone. Add hot water only if needed to keep the solids mostly submerged.",
        "Remove meat and bones, strain into a clean heatproof vessel and skim visible fat. If saving cooked meat, cool it promptly in a separate shallow container; the Pantry process credits only broth.",
        "Measure the strained broth. Reduce gently if above 6 cups or top up with boiling water if slightly short; if materially short, record actual yield manually instead of the fixed-yield Pantry action. Stir in the measured 4 g salt until dissolved. Season the final dish separately. Record actual quantities manually if changing ingredients or concentration materially.",
        "Cool promptly in shallow containers, using an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below and use within 3 to 4 days, or freeze in measured portions. Reheat to 165°F/74°C and bring to a boil. This broth is not shelf-stable."
      ]
    },
    {
      "id": "homemade-vegetable-broth",
      "name": "Homemade Vegetable Broth",
      "kind": "cook",
      "buyable": true,
      "inputs": [
        {
          "slug": "veg-onion-yellow",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "veg-carrot",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-celery",
          "quantity": 2,
          "unit": "each"
        },
        {
          "slug": "veg-garlic",
          "quantity": 2,
          "unit": "clove"
        },
        {
          "slug": "spice-bay-leaf",
          "quantity": 1,
          "unit": "each"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-black-peppercorn-whole",
          "quantity": 0.5,
          "unit": "tsp"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "bev-vegetable-broth",
        "quantity": 6,
        "unit": "cup"
      },
      "equipment": [
        "Stock Pot",
        "Chef Knife",
        "Cutting Board",
        "Strainer",
        "Liquid Measuring Cups",
        "Mixing Bowls",
        "Measuring Spoons",
        "Kitchen Scale"
      ],
      "instructions": [
        "Wash and roughly chop the vegetables. Combine with bay leaf, thyme, peppercorns and measured cold water in a stockpot. Reserve salt until straining.",
        "Bring just to a boil, skim foam if present, then reduce to a gentle simmer with the lid ajar for 45 to 60 minutes. Cook until the vegetables are soft and the liquid is fragrant. Add hot water only if needed to keep the solids mostly submerged.",
        "Strain into a clean heatproof vessel without pressing the vegetables hard. Discard or separately use the vegetables; Pantry credits only broth.",
        "Measure the strained broth. Reduce gently if above 6 cups or top up with boiling water if slightly short; if materially short, record actual yield manually instead of the fixed-yield Pantry action. Stir in the measured 4 g salt until dissolved. Season the final dish separately. Record actual quantities manually if changing ingredients or concentration materially.",
        "Cool promptly in shallow containers, using an ice-water bath if needed. Refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below and use within 3 to 4 days, or freeze in measured portions. Reheat to 165°F/74°C and bring to a boil. This broth is not shelf-stable."
      ]
    },
    {
      "id": "homemade-cinnamon-sugar",
      "name": "Homemade Cinnamon Sugar",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 48,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 8,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-cinnamon-sugar",
        "quantity": 56,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "Sprinkle lightly over buttered toast, oatmeal or warm baked goods; use the amount called for in a recipe.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chai-spice",
      "name": "Homemade Chai Spice Blend",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cinnamon",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-chai-spice",
        "quantity": 32,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "Start with 1/4 teaspoon per cup of milk tea or use to flavor baking as directed. Add tea and sweetener separately.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-gingerbread-spice",
      "name": "Homemade Gingerbread Spice",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-ginger-ground",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-gingerbread-spice",
        "quantity": 26,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "Use as directed in gingerbread recipes, or start with 1 teaspoon per cup of flour for a warm baking spice.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-french-onion-dip-seasoning",
      "name": "Homemade French Onion Dip Seasoning (Bouillon-Free)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-french-onion-dip-seasoning",
        "quantity": 28,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "For a quick dip, stir about 14 g into 1 cup sour cream or plain yogurt and chill 30 to 60 minutes. Prepared dip contains dairy; refrigerate within 2 hours and use within 3 days. Only the dry mix is credited to Pantry.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chili-lime-seasoning",
      "name": "Homemade Chili Lime Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-lime-zest-dried",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-chili-lime-seasoning",
        "quantity": 25,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "Use a light sprinkle on fruit or corn. Do not substitute fresh zest or juice in a stored dry blend.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sweet-heat-bbq-seasoning",
      "name": "Homemade Sweet Heat Barbecue Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 32,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-sweet-heat-bbq-seasoning",
        "quantity": 60,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Mix thoroughly and break up clumps. Check labels for allergens and storage instructions.",
        "Start with 1 to 2 teaspoons per pound of meat or vegetables; apply with a clean spoon. Cook over indirect or moderate heat so sugar does not burn; cook meat to its safe internal temperature.",
        "Store in a clean, labeled, airtight jar in a cool, dry cupboard. Use a dry spoon; do not return mix that has contacted raw food. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dulce-de-leche",
      "name": "Homemade Dulce de Leche",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-sweetened-condensed-milk",
          "quantity": 396,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-dulce-de-leche",
        "quantity": 360,
        "unit": "gram"
      },
      "equipment": [
        "Oven",
        "Baking Dish",
        "Roasting Pan",
        "Oven Mitts",
        "Whisk",
        "Digital Kitchen Scale",
        "Refrigerator"
      ],
      "instructions": [
        "Preheat the oven to 425°F (220°C). Pour the milk into a heatproof baking dish, cover with foil and set the dish in a roasting pan. Never heat an unopened can.",
        "Add hot water to the outer pan to about halfway up the dish. Bake about 60 to 90 minutes, checking the water level carefully and replenishing with hot water if needed; continue until thick and caramel-colored. Use oven mitts and avoid spilling hot water.",
        "Remove the inner dish carefully, uncover away from your face, whisk the warm caramel smooth and cool promptly.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dulce-de-leche-buttercream",
      "name": "Homemade Dulce de Leche Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "baking-dulce-de-leche",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-dulce-de-leche-buttercream",
        "quantity": 356,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Cream butter until smooth. Beat in cooled dulce de leche a little at a time.",
        "Add powdered sugar slowly with the mixer on low, then vanilla. Beat briefly until spreadable. Use at cool room temperature; do not add milk to the fixed-yield batch.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-butterscotch-ganache",
      "name": "Homemade Butterscotch Ganache-Style Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-butterscotch-chips-milk-soy",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-butterscotch-ganache",
        "quantity": 240,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream until steaming but not boiling. Pour over the chips in a heatproof bowl, cover briefly, and stir gently until smooth. If needed, warm the bowl gently over a pan of hot water and stir; avoid overheating.",
        "Cool until thick enough to spread or pipe. Do not add other ingredients unless recording the modified batch manually.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-butterscotch-pastry-cream",
      "name": "Homemade Butterscotch Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-milk-whole",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 75,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 22,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-butterscotch-pastry-cream",
        "quantity": 465,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Instant-Read Thermometer",
        "Strainer",
        "Refrigerator"
      ],
      "instructions": [
        "Heat milk until steaming. Whisk yolks, brown sugar and cornstarch together until smooth; temper with some hot milk while whisking.",
        "Return everything to the saucepan. Whisk continuously over medium heat until bubbling throughout, then cook for 1 minute; verify 190–200°F (88–93°C). Remove from heat and whisk in butter, vanilla and salt.",
        "Strain into a shallow container. Cool promptly over an ice bath, cover the surface and refrigerate.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-marshmallow-frosting",
      "name": "Homemade Chocolate Marshmallow Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "baking-marshmallow-creme",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 110,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-marshmallow-frosting",
        "quantity": 347,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat the butter until smooth. Incorporate marshmallow creme and vanilla.",
        "Sift cocoa and powdered sugar together; add gradually at low speed, then beat until fluffy. Spread or pipe soft swirls.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-maple-cream-cheese-frosting",
      "name": "Homemade Maple Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-maple-cream-cheese-frosting",
        "quantity": 475,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat butter and powdered sugar until creamy, then beat in the maple syrup and vanilla.",
        "Add the cream cheese in pieces and mix briefly just until smooth; avoid overbeating. Chill to firm if necessary.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-toasted-coconut-pastry-filling",
      "name": "Homemade Toasted Coconut Pastry Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-coconut-pastry-cream",
          "quantity": 430,
          "unit": "gram"
        },
        {
          "slug": "baking-coconut-flakes-unsweetened",
          "quantity": 35,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-toasted-coconut-pastry-filling",
        "quantity": 463,
        "unit": "gram"
      },
      "equipment": [
        "Oven",
        "Baking Sheet",
        "Oven Mitts",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Spatula",
        "Refrigerator"
      ],
      "instructions": [
        "Spread the dry coconut flakes on a baking sheet. Toast at 325°F (163°C), stirring frequently until lightly golden; watch carefully to prevent scorching. Cool completely on a clean tray.",
        "Whisk chilled coconut pastry cream until smooth, then fold in the cooled flakes. Use in chilled pastries. Contains coconut; avoid serving to anyone allergic to coconut.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) and use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If the yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-apple-pie-spice",
      "name": "Homemade Apple Pie Spice",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cinnamon",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-apple-pie-spice",
        "quantity": 20,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Use in apple pies, crisps and oatmeal, starting with the amount called for by the recipe.",
        "Transfer to a labeled airtight jar. Store cool, dark and dry; use a clean dry spoon. Use within 3 months for best quality or sooner if a component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-ginger-forward-pumpkin-spice",
      "name": "Homemade Ginger-Forward Pumpkin Spice",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cinnamon",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 9,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-ginger-forward-pumpkin-spice",
        "quantity": 24,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Use for pumpkin bread, lattes and squash; start with less than the usual pumpkin pie spice amount and adjust to taste.",
        "Transfer to a labeled airtight jar. Store cool, dark and dry; use a clean dry spoon. Use within 3 months for best quality or sooner if a component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-no-added-salt-taco-seasoning",
      "name": "Homemade No-Added-Salt Taco Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-no-added-salt-taco-seasoning",
        "quantity": 36,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Use 10 to 15 g per pound of meat or beans. Choose single-ingredient spices without added salt; sodium varies by label. Season the finished dish separately if needed.",
        "Transfer to a labeled airtight jar. Store cool, dark and dry; use a clean dry spoon. Use within 3 months for best quality or sooner if a component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dill-pickle-seasoning",
      "name": "Homemade Dill Pickle Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-vinegar-powder",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-dill-pickle-seasoning",
        "quantity": 34,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Sprinkle sparingly over popcorn, fries or roasted vegetables. Vinegar powder strength varies; do not substitute liquid vinegar in the stored blend.",
        "Transfer to a labeled airtight jar. Store cool, dark and dry; use a clean dry spoon. Use within 3 months for best quality or sooner if a component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sour-cream-onion-seasoning",
      "name": "Homemade Sour Cream and Onion Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-sour-cream-powder",
          "quantity": 24,
          "unit": "gram"
        },
        {
          "slug": "dairy-buttermilk-powder",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-sour-cream-onion-seasoning",
        "quantity": 51,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Shake onto freshly popped popcorn or hot fries. Check dairy powder labels for other allergens; if formulations differ, record a modified batch manually.",
        "Use only commercially dried dairy powders whose labels permit room-temperature storage after opening; never use fresh dairy or homemade dehydrated cheese or cream. Store in a clean, labeled airtight container in a cool dry cupboard only if every component label permits it. Follow the shortest opened-package storage instructions and use within 1 month for best quality. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cheddar-popcorn-seasoning",
      "name": "Homemade Cheddar Popcorn Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheddar-cheese-powder",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-cheddar-popcorn-seasoning",
        "quantity": 48,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check each package for ingredients, allergens, cross-contact, storage instructions and dates.",
        "Toss a small amount with warm popcorn lightly coated in melted butter or oil, added separately. Check cheese powder labels for other allergens and sodium before use.",
        "Use only commercially dried dairy powders whose labels permit room-temperature storage after opening; never use fresh dairy or homemade dehydrated cheese or cream. Store in a clean, labeled airtight container in a cool dry cupboard only if every component label permits it. Follow the shortest opened-package storage instructions and use within 1 month for best quality. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-sugar-buttercream",
      "name": "Homemade Brown Sugar Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-brown-sugar-buttercream",
        "quantity": 420,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator",
        "Saucepan",
        "Stovetop"
      ],
      "instructions": [
        "Melt butter with brown sugar in a saucepan over medium-low heat, stirring until smooth. Gradually stir in milk; bring to a gentle boil and cook for about 1 minute while stirring. Avoid splashes from hot sugar.",
        "Transfer to a heatproof mixing bowl and cool until lukewarm, not hot. Add powdered sugar in stages with mixer on low, then vanilla. Beat until spreadable; use promptly or chill.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-cream-cheese-frosting",
      "name": "Homemade Cinnamon Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 227,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 56,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-cream-cheese-frosting",
        "quantity": 470,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat butter with powdered sugar, cinnamon and vanilla until creamy.",
        "Add cream cheese in pieces and mix briefly until smooth. Do not overbeat; chill to firm before piping.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-strawberry-pastry-cream",
      "name": "Homemade Strawberry Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-strawberry",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 220,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-strawberry-pastry-cream",
        "quantity": 490,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Instant-Read Thermometer",
        "Strainer",
        "Refrigerator",
        "Blender"
      ],
      "instructions": [
        "Puree strawberries until smooth. Heat the puree and milk in a saucepan until steaming, whisking to combine.",
        "Whisk yolks, sugar and cornstarch until smooth. Gradually whisk in a portion of the hot mixture to temper, then return to the pan. Stir continuously over medium heat until bubbling throughout; cook 1 minute and verify 190–200°F (88–93°C). Remove from heat and whisk in butter and vanilla.",
        "Strain if desired into a shallow clean container, cover the surface, and cool promptly in an ice bath before refrigerating.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-mascarpone-frosting",
      "name": "Homemade Lemon Mascarpone Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheese-mascarpone",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-lemon-curd",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 25,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-mascarpone-frosting",
        "quantity": 505,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Mix mascarpone and cold lemon curd gently until smooth. In a separate chilled bowl, whip cream with powdered sugar to medium peaks.",
        "Fold whipped cream into the mascarpone mixture in stages until uniform. Do not overmix; refrigerate before using.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coffee-ganache",
      "name": "Homemade Coffee Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-chocolate-semisweet-milk-soy-free",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "spice-instant-espresso",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coffee-ganache",
        "quantity": 284,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream until steaming. Whisk in espresso powder until dissolved.",
        "Pour hot cream over finely chopped chocolate, rest briefly and stir gently until smooth. Cool until spreadable, then refrigerate. Contains caffeine; intensity depends on the espresso powder.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually instead of using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-garlic-parmesan-seasoning",
      "name": "Homemade Garlic Parmesan-Style Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-parmesan-style-cheese-powder",
          "quantity": 32,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-garlic-parmesan-seasoning",
        "quantity": 41,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Sprinkle lightly over hot popcorn or cooked vegetables. Choose cheese powder labeled for the intended use, not freshly grated cheese; add butter or oil separately.",
        "Use only commercially dried dairy powders and prepared dry blends whose ingredient labels permit room-temperature storage after opening; never use fresh dairy or home-dehydrated cheese. Store in a clean labeled airtight container according to the strictest opened-package directions (refrigerate if required). Use within 1 month for best quality or the shortest remaining storage life of an input. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-buffalo-ranch-seasoning",
      "name": "Homemade Buffalo Ranch Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-ranch-seasoning",
          "quantity": 10,
          "unit": "tsp"
        },
        {
          "slug": "spice-buffalo-wing-dry-seasoning",
          "quantity": 5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-buffalo-ranch-seasoning",
        "quantity": 15,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Start with 1 teaspoon over cooked chicken or popcorn. For a creamy dip, stir into sour cream to taste and refrigerate the prepared dip promptly; use within 3 days. Only the dry mix is credited to Pantry.",
        "Use only commercially dried dairy powders and prepared dry blends whose ingredient labels permit room-temperature storage after opening; never use fresh dairy or home-dehydrated cheese. Store in a clean labeled airtight container according to the strictest opened-package directions (refrigerate if required). Use within 1 month for best quality or the shortest remaining storage life of an input. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-nacho-cheese-seasoning",
      "name": "Homemade Nacho Cheese Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheddar-cheese-powder",
          "quantity": 36,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-nacho-cheese-seasoning",
        "quantity": 53,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Sprinkle over cooked tortilla chips or popcorn; add oil separately. Not an exact branded formula.",
        "Use only commercially dried dairy powders and prepared dry blends whose ingredient labels permit room-temperature storage after opening; never use fresh dairy or home-dehydrated cheese. Store in a clean labeled airtight container according to the strictest opened-package directions (refrigerate if required). Use within 1 month for best quality or the shortest remaining storage life of an input. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-jalapeno-cheddar-seasoning",
      "name": "Homemade Jalapeño Cheddar Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheddar-cheese-powder",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "spice-jalapeno-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-jalapeno-cheddar-seasoning",
        "quantity": 48,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Start with a light sprinkle on cooked popcorn, potatoes or crackers. Jalapeño powders vary in heat; avoid breathing the dust. Do not use fresh chile in the stored blend.",
        "Use only commercially dried dairy powders and prepared dry blends whose ingredient labels permit room-temperature storage after opening; never use fresh dairy or home-dehydrated cheese. Store in a clean labeled airtight container according to the strictest opened-package directions (refrigerate if required). Use within 1 month for best quality or the shortest remaining storage life of an input. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vegetable-dip-seasoning",
      "name": "Homemade Garden Vegetable Dip Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-parsley",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-vegetable-dip-seasoning",
        "quantity": 27,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Mix about 8 g into 1 cup sour cream or plain yogurt; chill 30 minutes and adjust to taste. The prepared dairy dip contains milk, must be refrigerated and used within 3 days. Only the dry mix is credited to Pantry.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mushroom-umami-seasoning",
      "name": "Homemade Mushroom Umami Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-porcini-powder",
          "quantity": 24,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mushroom-umami-seasoning",
        "quantity": 35,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Stir 1 to 2 teaspoons into soups, stocks, gravies or sauces during cooking; bring to a simmer and follow the mushroom powder's cooking directions. Do not use for uncooked sprinkle applications unless the manufacturer specifically identifies the powder as ready-to-eat.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-everything-ranch-seasoning",
      "name": "Homemade Everything Ranch Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-ranch-seasoning",
          "quantity": 10,
          "unit": "tsp"
        },
        {
          "slug": "spice-everything-bagel-seasoning",
          "quantity": 5,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "spice-everything-ranch-seasoning",
        "quantity": 15,
        "unit": "tsp"
      },
      "equipment": [
        "Mixing Bowls",
        "Measuring Spoons",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Use on cooked potatoes or in dips. Stir before measuring because seeds settle. For dairy dip, refrigerate promptly and use within 3 days.",
        "Use only commercially dried dairy powders and prepared dry blends whose ingredient labels permit room-temperature storage after opening; never use fresh dairy or home-dehydrated cheese. Store in a clean labeled airtight container according to the strictest opened-package directions (refrigerate if required). Use within 1 month for best quality or the shortest remaining storage life of an input. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mexican-hot-chocolate-spice",
      "name": "Homemade Mexican Hot Chocolate-Inspired Spice",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cinnamon",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mexican-hot-chocolate-spice",
        "quantity": 15,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Measure commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact, and storage directions.",
        "Start with a small pinch per mug of hot chocolate, prepared separately with cocoa, milk and sugar as desired. Whisk into the hot drink; cayenne heat varies.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peanut-butter-pastry-cream",
      "name": "Homemade Peanut Butter Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 465,
          "unit": "gram"
        },
        {
          "slug": "condiment-peanut-butter-smooth",
          "quantity": 85,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peanut-butter-pastry-cream",
        "quantity": 550,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Let the custard and peanut butter soften briefly while keeping them cool. Whisk peanut butter until smooth.",
        "Whisk in a little custard at a time until uniform. Use as a chilled pastry filling; do not add unmeasured milk.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-strawberry-cream-cheese-frosting",
      "name": "Homemade Strawberry Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-cream-cheese-frosting",
          "quantity": 399,
          "unit": "gram"
        },
        {
          "slug": "fruit-strawberry-freeze-dried-powder",
          "quantity": 20,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-strawberry-cream-cheese-frosting",
        "quantity": 419,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Let frosting soften briefly until workable but still cool. Sift strawberry powder over it in stages.",
        "Mix gently until evenly pink and smooth; chill to firm before spreading or piping.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-raspberry-mascarpone-frosting",
      "name": "Homemade Raspberry Mascarpone Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheese-mascarpone",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-raspberry-curd",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 25,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-raspberry-mascarpone-frosting",
        "quantity": 505,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Stir mascarpone with cold raspberry curd gently until smooth. Separately whip cream and powdered sugar to medium peaks in a chilled bowl.",
        "Fold the whipped cream into the mascarpone mixture in stages until uniform; avoid overmixing. Chill before use.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pistachio-pastry-cream",
      "name": "Homemade Pistachio Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 465,
          "unit": "gram"
        },
        {
          "slug": "baking-pistachio-paste-pure",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pistachio-pastry-cream",
        "quantity": 525,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk pistachio paste with a small amount of the custard to loosen it.",
        "Gradually whisk the remaining chilled custard into the mixture until smooth and uniform. Chill before filling pastries.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-almond-buttercream",
      "name": "Homemade Almond Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "baking-almond-paste-pure",
          "quantity": 55,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-almond-buttercream",
        "quantity": 413,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Stir the smooth almond paste first. Beat the prepared buttercream briefly until pliable, then add the paste in small portions.",
        "Mix on low until smooth, then whip briefly. If the mixture is too stiff, record any additional ingredients as a modified batch.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-orange-cream-cheese-frosting",
      "name": "Homemade Orange Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-cream-cheese-frosting",
          "quantity": 399,
          "unit": "gram"
        },
        {
          "slug": "baking-orange-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-orange-cream-cheese-frosting",
        "quantity": 402,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Allow prepared frosting to soften briefly but keep it cool. Mix in orange extract on low speed.",
        "Beat just until smooth; chill before piping. Extract strengths vary; any changes should be recorded manually.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cookies-and-cream-ganache",
      "name": "Homemade Cookies and Cream Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-white-chocolate-ganache",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "baking-chocolate-sandwich-cookies",
          "quantity": 40,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cookies-and-cream-ganache",
        "quantity": 280,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Allow the prepared ganache to soften briefly until stirrable; warm very gently only if needed. Do not add more cream.",
        "Fold in finely crushed cookies. Use as a spreadable filling; chill until set. Cookie pieces soften during storage.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Measure the recovered batch in the stated output unit. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-breakfast-potato-seasoning",
      "name": "Homemade Breakfast Potato Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-crushed-red-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-breakfast-potato-seasoning",
        "quantity": 32,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly, break up clumps, and check package labels for allergens and storage instructions.",
        "Start with 5 g per pound of diced potatoes. Toss with cooking oil added separately and roast or skillet-cook until tender and crisp; adjust to taste.",
        "Store in a labeled airtight jar in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-greek-gyro-seasoning",
      "name": "Homemade Greek-Style Gyro Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-oregano",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-marjoram",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-greek-gyro-seasoning",
        "quantity": 37,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly, break up clumps, and check package labels for allergens and storage instructions.",
        "Start with 8 to 12 g per pound of meat. Mix into ground meat or use with oil added separately for grilled meat; cook to the safe temperature for the meat used.",
        "Store in a labeled airtight jar in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-smoky-chipotle-seasoning",
      "name": "Homemade Smoky Chipotle Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-chipotle-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-smoky-chipotle-seasoning",
        "quantity": 38,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly, break up clumps, and check package labels for allergens and storage instructions.",
        "Begin with a small sprinkle on beans or meat; pure chipotle powders vary in heat. Avoid breathing the dust; add oil separately if needed.",
        "Store in a labeled airtight jar in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-honey-barbecue-seasoning",
      "name": "Homemade Honey Barbecue Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-honey-powder",
          "quantity": 28,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-chipotle-powder",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-honey-barbecue-seasoning",
        "quantity": 52,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly, break up clumps, and check package labels for allergens and storage instructions.",
        "Start with 8 g per pound of meat or vegetables; use moderate or indirect heat to prevent sugar scorching. Honey is not suitable for infants under 12 months.",
        "Store in a labeled airtight jar in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or sooner if any ingredient label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-hazelnut-buttercream",
      "name": "Homemade Hazelnut Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-buttercream",
          "quantity": 358,
          "unit": "gram"
        },
        {
          "slug": "nuts-hazelnut-butter",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-hazelnut-buttercream",
        "quantity": 418,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Allow buttercream to soften briefly. Stir the hazelnut butter until smooth, then beat it into the frosting in several additions.",
        "Mix just until uniform and spreadable; chill before storing.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-honey-buttercream",
      "name": "Homemade Honey Buttercream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-honey",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-honey-buttercream",
        "quantity": 341,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Beat butter until creamy. Slowly incorporate powdered sugar at low speed.",
        "Drizzle in honey and vanilla; beat until smooth. Honey softens frosting, so chill briefly before piping. Do not feed to infants under 12 months.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-malted-chocolate-frosting",
      "name": "Homemade Malted Chocolate Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-chocolate-buttercream",
          "quantity": 403,
          "unit": "gram"
        },
        {
          "slug": "baking-malted-milk-powder",
          "quantity": 30,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-malted-chocolate-frosting",
        "quantity": 433,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Sift malted milk powder to remove lumps. Soften the buttercream briefly until workable.",
        "Beat powder into the frosting gradually on low speed, then whip briefly until smooth. Do not use barley malt syrup as a direct replacement.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mocha-cream-cheese-frosting",
      "name": "Homemade Mocha Cream Cheese Frosting",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-chocolate-cream-cheese-frosting",
          "quantity": 378,
          "unit": "gram"
        },
        {
          "slug": "spice-instant-espresso",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-mocha-cream-cheese-frosting",
        "quantity": 381,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Crush espresso powder if necessary to make it fine. Soften frosting briefly while keeping it cool.",
        "Mix in the espresso powder on low speed until dispersed; chill briefly before piping. Espresso strength varies.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-banana-pastry-cream",
      "name": "Homemade Banana Pastry Cream",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-banana",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "dairy-milk-whole",
          "quantity": 260,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 55,
          "unit": "gram"
        },
        {
          "slug": "baking-egg-yolks",
          "quantity": 54,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 22,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-banana-pastry-cream",
        "quantity": 510,
        "unit": "gram"
      },
      "equipment": [
        "Blender",
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Instant-Read Thermometer",
        "Refrigerator"
      ],
      "instructions": [
        "Puree the peeled banana with milk until smooth and heat in a saucepan until steaming. Whisk yolks, sugar and starch in a separate bowl.",
        "Temper yolks with a portion of hot banana milk, whisking, then return to saucepan. Cook over medium heat while whisking until bubbling throughout, continue 1 minute, and verify 190–200°F (88–93°C). Remove from heat and whisk in butter and vanilla.",
        "Transfer to a shallow clean container, cover the surface and cool promptly in an ice bath. Refrigerate; natural banana browning may occur.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-diplomat-cream",
      "name": "Homemade Lemon Diplomat Cream (Without Gelatin)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-pastry-cream",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-lemon-curd",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-diplomat-cream",
        "quantity": 360,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Hand Mixer or Stand Mixer",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk cold pastry cream and lemon curd gently until smooth. Whip cold cream in a chilled bowl to medium peaks.",
        "Fold whipped cream into the lemon custard in two or three additions. Use as a soft chilled filling; not a room-temperature structural frosting.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dark-chocolate-raspberry-ganache",
      "name": "Homemade Dark Chocolate Raspberry Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 95,
          "unit": "gram"
        },
        {
          "slug": "fruit-raspberry-freeze-dried-powder",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-dark-chocolate-raspberry-ganache",
        "quantity": 287,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream until steaming, stir in sifted raspberry powder and pour over chopped chocolate. Allow to stand briefly.",
        "Stir gently until smooth and glossy. Cool until spreadable; chill to set. This fresh-cream ganache is not shelf-stable confectionery.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-salted-caramel-ganache",
      "name": "Homemade Salted Caramel Chocolate Ganache",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "baking-salted-caramel-sauce",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-salted-caramel-ganache",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream and caramel sauce together until smooth and steaming, without boiling vigorously.",
        "Pour over chopped chocolate, rest briefly, then stir gently until glossy. Cool until spreadable; use as a chilled cake or pastry filling.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Keep filled or frosted desserts refrigerated. Not shelf-stable.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brazilian-churrasco-seasoning",
      "name": "Homemade Brazilian Steakhouse-Inspired Churrasco Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-kosher-salt",
          "quantity": 24,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-brazilian-churrasco-seasoning",
        "quantity": 35,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Use sparingly, starting with 3 to 5 g per pound of beef. Grill or roast using suitable heat and cook whole beef cuts to at least 145°F/63°C with a 3-minute rest; do not return any rub that contacted raw meat to the jar.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cuban-mojo-dry-seasoning",
      "name": "Homemade Cuban Mojo-Inspired Dry Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-garlic-powder",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-lime-zest-dried",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-cuban-mojo-dry-seasoning",
        "quantity": 40,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Start with 6 to 10 g per pound of pork or chicken. For a fresh marinade, combine the measured mix with citrus juice and oil added separately and refrigerate while marinating. Discard marinade that contacted raw meat; do not return it to the dry jar.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-montreal-chicken-seasoning",
      "name": "Homemade Montreal-Style Chicken Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-garlic-flakes",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-kosher-salt",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-montreal-chicken-seasoning",
        "quantity": 45,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Start with 5 to 8 g per pound of chicken; cook poultry to 165°F/74°C. This is a homemade adaptation rather than an exact commercial formula.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cajun-seafood-boil-seasoning",
      "name": "Homemade Cajun Seafood Boil Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 14,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-mustard-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-celery-seed-ground",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-cajun-seafood-boil-seasoning",
        "quantity": 59,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Begin with 12 g per liter of boil water, adjusting to taste before adding seafood. Cook seafood to 145°F/63°C or until appropriate doneness for the shellfish used. The dry mix contains celery and mustard; the prepared seafood dish has its own additional allergens.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-roasted-vegetable-seasoning",
      "name": "Homemade Roasted Vegetable Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-parsley",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-roasted-vegetable-seasoning",
        "quantity": 31,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Toss 5 to 7 g with about 1 pound of vegetables and oil added separately; roast until tender and browned.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mediterranean-fish-seasoning",
      "name": "Homemade Mediterranean Fish Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-dill",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mediterranean-fish-seasoning",
        "quantity": 31,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Start with 4 to 6 g per pound of fish; add oil or lemon juice separately and cook fish to 145°F/63°C. Salt separately as needed.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-french-herb-butter-seasoning",
      "name": "Homemade French-Style Herb Butter Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-parsley",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-french-herb-butter-seasoning",
        "quantity": 21,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry mixing bowl. Stir thoroughly and break up clumps. Check package labels for allergens, cross-contact and storage instructions.",
        "Blend about 4 g into 113 g softened butter added separately; refrigerate the prepared butter promptly and use within 3 days. Only the dry seasoning is credited to Pantry; prepared butter contains dairy.",
        "Store in a clean labeled airtight jar in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or sooner if any component label requires it. This is a quality target, not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-honey-cinnamon-butter",
      "name": "Homemade Honey Cinnamon Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-honey",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-honey-cinnamon-butter",
        "quantity": 146,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Mix softened butter, honey, cinnamon and salt until smooth. Transfer immediately to a clean covered container. Honey is not suitable for infants under 12 months.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vanilla-bean-dessert-sauce",
      "name": "Homemade Vanilla Bean Dessert Sauce (Eggless)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-milk-whole",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-bean-powder-pure",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-bean-dessert-sauce",
        "quantity": 385,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk starch into a portion of the cold measured milk. Warm remaining milk, cream, sugar and vanilla powder until steaming.",
        "Whisk in the slurry and bring to a gentle bubble while stirring. Cook about 1 minute, until lightly thickened but pourable. Transfer to a shallow clean container and cool over an ice bath.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-bourbon-caramel-sauce",
      "name": "Homemade Bourbon Caramel Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-salted-caramel-sauce",
          "quantity": 195,
          "unit": "gram"
        },
        {
          "slug": "bev-bourbon-whiskey",
          "quantity": 15,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-bourbon-caramel-sauce",
        "quantity": 210,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm caramel sauce gently until pourable. Remove from the heat and away from flames or hot burners before stirring in measured bourbon. Do not flambé.",
        "Whisk until smooth. Contains residual alcohol; do not serve to children or anyone avoiding alcohol. Cool promptly.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-caramel-sauce",
      "name": "Homemade Chocolate Caramel Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-salted-caramel-sauce",
          "quantity": 195,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 25,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-caramel-sauce",
        "quantity": 285,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Gently warm the caramel and cream until smooth and steaming. Remove from heat, add chopped chocolate and stir until melted and glossy.",
        "Use as a pourable topping, not a firm frosting. Cool and refrigerate; rewarm gently if needed.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-raspberry-dessert-sauce",
      "name": "Homemade Raspberry Dessert Sauce (Seedless Coulis)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-raspberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-raspberry-dessert-sauce",
        "quantity": 280,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Strainer",
        "Spatula",
        "Refrigerator"
      ],
      "instructions": [
        "Combine berries, sugar and lemon juice in a saucepan and simmer gently until fruit breaks down, stirring frequently.",
        "Press through a fine mesh strainer with a clean spatula; discard the seeds. Cool promptly in a shallow clean container. Yield varies with fruit and straining.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-blueberry-dessert-sauce",
      "name": "Homemade Blueberry Dessert Sauce (Without Starch)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-blueberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-blueberry-dessert-sauce",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Combine berries, sugar and lemon juice in a saucepan. Cook gently, crushing some berries, until juices release and the sauce thickens slightly. Leave some whole berries for texture.",
        "Transfer to a shallow clean container and cool promptly. The sauce thickens slightly on cooling; do not cook to jam consistency.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-creme-anglaise",
      "name": "Homemade Chocolate Crème Anglaise",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-creme-anglaise",
          "quantity": 345,
          "unit": "gram"
        },
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 35,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-creme-anglaise",
        "quantity": 380,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm the prepared custard gently while stirring; do not boil or hold warm. Remove from heat when steaming and pour over finely chopped chocolate.",
        "Whisk until melted and smooth. Serve immediately or cool promptly over an ice bath in a shallow clean container. Keep refrigerated.",
        "Cool promptly if warmed. Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining refrigerated life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-spanish-rice-seasoning",
      "name": "Homemade Mexican-Style Spanish Rice Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-paprika",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-annatto-ground",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-spanish-rice-seasoning",
        "quantity": 38,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Toast rice in oil, then start with 5 to 7 g blend per cup of uncooked rice; add tomato sauce or paste and the recipe's liquid separately. Adjust salt if using broth.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mexican-street-corn-seasoning",
      "name": "Homemade Elote-Inspired Mexican Street Corn Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-parmesan-style-cheese-powder",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-chili-lime-seasoning",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mexican-street-corn-seasoning",
        "quantity": 33,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 3 to 5 g per ear of cooked corn; add fresh lime and mayonnaise separately if desired. This is a dry cheese-powder adaptation, not a replacement for fresh cotija.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-southwest-rice-seasoning",
      "name": "Homemade Southwest Chipotle Lime Rice Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-chipotle-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-smoked-paprika",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-lime-zest-dried",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-southwest-rice-seasoning",
        "quantity": 39,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 4 to 6 g per cup of uncooked rice; simmer with the recipe's liquid, then finish with fresh lime or cilantro as desired. Chipotle heat varies.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mediterranean-rice-seasoning",
      "name": "Homemade Mediterranean-Style Golden Rice Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-turmeric",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mediterranean-rice-seasoning",
        "quantity": 37,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 4 to 6 g per cup of uncooked rice for a golden pilaf; add broth or water according to the rice package and finish with fresh lemon if desired.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-fried-rice-seasoning",
      "name": "Homemade Fried Rice Dry Aromatic Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-garlic-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-porcini-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-fried-rice-seasoning",
        "quantity": 38,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 3 to 5 g per 2 cups of cooked rice. Add to the hot pan with the rice; add soy sauce and sesame oil separately if desired and check those ingredients for allergens. This dry blend contains no added soy sauce or salt.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-dill-seasoning",
      "name": "Homemade Lemon Dill Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-dill",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-lemon-dill-seasoning",
        "quantity": 27,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 3 g per pound of vegetables or fish, or stir a small amount into yogurt dressing. Adjust to taste.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mushroom-risotto-seasoning",
      "name": "Homemade Porcini and Cheese Risotto Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-porcini-powder",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "dairy-parmesan-style-cheese-powder",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mushroom-risotto-seasoning",
        "quantity": 45,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable inputs into a clean, completely dry bowl. Mix thoroughly and break up clumps; review ingredient labels for allergens and storage directions.",
        "Start with 6 to 8 g per cup of uncooked risotto rice; stir in during cooking and add stock gradually. Adjust salt and add fresh cheese if desired. This is a dry seasoning, not instant risotto.",
        "Store airtight in a cool dry cupboard with a clean dry spoon. Use within 3 months for best quality or earlier if any ingredient label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-garlic-herb-compound-butter",
      "name": "Homemade Garlic Herb Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "spice-french-herb-butter-seasoning",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-garlic-herb-compound-butter",
        "quantity": 118,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Mix softened butter with the measured prepared dry herb butter seasoning until evenly distributed. Shape into a log or spoon into a clean covered container; chill before slicing.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-steakhouse-compound-butter",
      "name": "Homemade Steakhouse Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "spice-steakhouse-dry-rub",
          "quantity": 1,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "dairy-steakhouse-compound-butter",
        "quantity": 116,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Measuring Spoons"
      ],
      "instructions": [
        "Blend the measured teaspoon of prepared steakhouse rub into softened butter. Shape or spoon into a clean covered container and chill; melt a slice over cooked steak or vegetables. The final weight is estimated because the dry rub is measured by volume.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-maple-pecan-butter",
      "name": "Homemade Maple Pecan Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "nut-pecan",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-maple-pecan-butter",
        "quantity": 164,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Chop the pecans finely. Beat softened butter with maple syrup and salt, then fold in pecans. Spoon into a covered container and chill. Serve on pancakes or rolls; this is dairy compound butter, not ground pecan nut butter.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-strawberry-dessert-sauce",
      "name": "Homemade Strawberry Dessert Sauce (Without Starch)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-strawberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-strawberry-dessert-sauce",
        "quantity": 310,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Hull and weigh the berries, chop them, then gently simmer with sugar and lemon juice until the fruit softens and the juices become syrupy. Leave some fruit pieces; stop before the consistency becomes jamlike.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-blackberry-coulis",
      "name": "Homemade Blackberry Coulis (Seedless)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-blackberry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-blackberry-coulis",
        "quantity": 265,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Strainer",
        "Spatula"
      ],
      "instructions": [
        "Simmer blackberries, sugar and lemon juice until the berries collapse. Press through a fine mesh strainer and discard seeds. The recovered yield varies by fruit; cool in a shallow container.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-hot-fudge-sauce",
      "name": "Homemade Hot Fudge Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-heavy",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 25,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-hot-fudge-sauce",
        "quantity": 295,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream, sugar, corn syrup and butter gently while stirring until the sugar dissolves. Whisk in cocoa, remove from heat and stir in chopped chocolate until smooth. Serve warm, not boiling; rewarm small portions gently.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-white-chocolate-dessert-sauce",
      "name": "Homemade White Chocolate Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-white-chocolate-soy",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 180,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-white-chocolate-dessert-sauce",
        "quantity": 275,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream just until steaming. Remove from heat, add finely chopped white chocolate and whisk until completely smooth. This deliberately cream-rich sauce pours more readily than ganache when gently warmed.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peanut-butter-dessert-sauce",
      "name": "Homemade Peanut Butter Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "condiment-peanut-butter-smooth",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 30,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peanut-butter-dessert-sauce",
        "quantity": 235,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm cream and corn syrup over low heat, then whisk in smooth peanut butter until evenly blended. Do not boil. Serve warm over ice cream; this is a pourable sweet topping, not frosting or satay sauce.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-garlic-butter-rice-seasoning",
      "name": "Homemade Garlic Rice Seasoning (Add Butter)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-garlic-flakes",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-garlic-butter-rice-seasoning",
        "quantity": 35,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 5 g per cup of uncooked rice. Soften the flakes in a little cooking liquid, then cook with rice according to package directions. Add butter separately for garlic butter rice; the dry blend itself contains no butter.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-herb-couscous-seasoning",
      "name": "Homemade Lemon Mint Couscous Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-mint",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-lemon-herb-couscous-seasoning",
        "quantity": 30,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 4 g per cup of dry couscous; add to the cooking liquid and finish with olive oil and fresh lemon juice separately. Contains no couscous; check the grain separately for wheat and gluten.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-honey-roasted-carrot-seasoning",
      "name": "Homemade Honey Ginger Carrot Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-honey-powder",
          "quantity": 24,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-honey-roasted-carrot-seasoning",
        "quantity": 39,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Toss carrots with oil, then 5 to 7 g of the blend per pound. Roast until tender, stirring as needed and watching for excessive browning from the honey powder. Add any liquid honey separately.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-baked-potato-topping-seasoning",
      "name": "Homemade Loaded Baked Potato Topping Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheddar-cheese-powder",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "dairy-sour-cream-powder",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-baked-potato-topping-seasoning",
        "quantity": 44,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Mix 4 to 6 g into sour cream or butter and spoon over a hot baked potato. This is a dry cheese and sour cream blend, without bacon; verify any optional toppings separately.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-sugar-cinnamon-butter",
      "name": "Homemade Brown Sugar Cinnamon Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-brown-sugar-cinnamon-butter",
        "quantity": 140,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Stir softened butter with finely crumbled brown sugar and cinnamon until evenly blended. Spoon into a covered container and chill. Serve with rolls or sweet potatoes.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-orange-honey-butter",
      "name": "Homemade Orange Honey Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "sweetener-honey",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-orange-honey-butter",
        "quantity": 140,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Crush the finely dried orange peel if coarse. Stir into softened butter with honey, then cover and chill to allow the citrus flavor to develop. Serve with toast or muffins.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-blue-cheese-compound-butter",
      "name": "Homemade Gorgonzola Chive Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "cheese-gorgonzola",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-blue-cheese-compound-butter",
        "quantity": 166,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Mash softened butter and crumbled Gorgonzola until spreadable, then mix in chives and pepper. Use cheese made with vegetarian rennet if vegetarian suitability is needed. Chill before serving.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-roasted-garlic-compound-butter",
      "name": "Homemade Roasted Garlic Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "veg-garlic",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-roasted-garlic-compound-butter",
        "quantity": 140,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Oven",
        "Baking Sheet"
      ],
      "instructions": [
        "Wrap peeled garlic cloves in foil and roast at 375°F/190°C until soft, about 30 to 40 minutes. Cool promptly, mash and stir into softened butter with salt. Refrigerate immediately after mixing; do not store garlic butter at room temperature.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cherry-dessert-sauce",
      "name": "Homemade Cherry Dessert Sauce (Without Starch)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-cherry",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cherry-dessert-sauce",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Pit cherries before weighing. Simmer with sugar and lemon juice until soft and lightly syrupy, crushing a few cherries to release juice. Leave some fruit intact; avoid cooking to a jam or pastry-filling consistency.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peach-dessert-sauce",
      "name": "Homemade Peach Brown Sugar Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-peach",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peach-dessert-sauce",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Pit and peel peaches before weighing, then dice and simmer gently with brown sugar, lemon juice and cinnamon. Stop when the fruit is soft and syrup is pourable; cool promptly.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-dessert-sauce",
      "name": "Homemade Cinnamon Vanilla Cream Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-bean-dessert-sauce",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-dessert-sauce",
        "quantity": 250,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Whisk cinnamon into the prepared vanilla sauce while warming gently. Remove from heat once smooth and steaming; do not boil. Serve warm or cool promptly. Use within the remaining refrigerated life of the base sauce.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-butterscotch-sauce",
      "name": "Homemade Brown Sugar Butterscotch Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-heavy",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-butterscotch-sauce",
        "quantity": 270,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Melt butter and brown sugar together over medium-low heat in a deep saucepan. Add cream slowly while whisking, allowing for sputtering, then simmer gently until slightly thickened. Remove from heat and stir in vanilla and salt. Sauce thickens on cooling.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-biryani-masala",
      "name": "Homemade Biryani-Style Masala",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-coriander-ground",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-fennel-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-star-anise-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-amchur",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-biryani-masala",
        "quantity": 40,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Use 4 to 6 g per cup of uncooked rice in a biryani recipe with separately added aromatics and other ingredients. This simplified ground-spice blend is an adaptation, not a complete biryani masala tradition.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-kabsa-seasoning",
      "name": "Homemade Kabsa-Style Black Lime Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-black-lime",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-clove-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-kabsa-seasoning",
        "quantity": 35,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 4 to 6 g per cup of uncooked rice for kabsa, adding tomato, onion, stock and salt separately. Black lime is a distinctive sour aromatic; adjust to taste.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-jollof-rice-seasoning",
      "name": "Homemade Jollof-Inspired Rice Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-thyme",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-curry-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-jollof-rice-seasoning",
        "quantity": 38,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 5 g per cup of uncooked rice in a separately prepared tomato, onion and pepper base. Add salt and cooking liquid separately. This is a convenience blend inspired by jollof, not a substitute for its cooked base.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-persian-dill-rice-seasoning",
      "name": "Homemade Persian-Style Dill Rice Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-dill",
          "quantity": 18,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-mint",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-persian-dill-rice-seasoning",
        "quantity": 26,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 4 g per cup of uncooked rice. Layer with the rice and cooked fava beans when making a baghali polo-inspired pilaf; add butter or oil separately. This dill-forward dry adaptation does not include beans or saffron.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-jamaican-rice-and-peas-seasoning",
      "name": "Homemade Jamaican Rice and Peas Aromatic Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-dried-thyme",
          "quantity": 9,
          "unit": "gram"
        },
        {
          "slug": "spice-allspice-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-jamaican-rice-and-peas-seasoning",
        "quantity": 31,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 4 to 6 g per cup of uncooked rice. Cook with coconut milk, fully cooked kidney beans, scallions and salt as called for in the rice recipe. This dry adaptation uses cayenne; Scotch bonnet may be added separately for its characteristic flavor.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coconut-rice-seasoning",
      "name": "Homemade Coconut Ginger Rice Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-coconut-flakes-unsweetened",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-lime-zest-dried",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-coconut-rice-seasoning",
        "quantity": 43,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 8 g per cup of uncooked rice; stir into the rice and its cooking liquid, adding coconut milk separately for a richer result. Use commercially dried unsweetened coconut, never fresh coconut in the stored blend.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mexican-black-bean-seasoning",
      "name": "Homemade Mexican-Style Black Bean Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cumin",
          "quantity": 9,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-jalapeno-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mexican-black-bean-seasoning",
        "quantity": 36,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix thoroughly; check each label for allergens and storage requirements.",
        "Start with 4 g per 400 g of cooked black beans. Simmer briefly with a little cooking liquid or broth and finish with fresh lime if desired. Cook dry beans fully before using this finishing seasoning.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chipotle-lime-compound-butter",
      "name": "Homemade Chipotle Lime Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "spice-chili-lime-seasoning",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-chipotle-powder",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-chipotle-lime-compound-butter",
        "quantity": 120,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Stir the prepared chili lime seasoning and chipotle powder into softened butter. Shape into a log or spoon into a covered container, then refrigerate. Melt over cooked corn or vegetables.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sun-dried-tomato-compound-butter",
      "name": "Homemade Sun-Dried Tomato Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "veg-sun-dried-tomato-dry",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-basil",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-sun-dried-tomato-compound-butter",
        "quantity": 137,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Finely chop soft commercially dried tomatoes (not oil-packed), then blend into softened butter with basil and garlic powder. Cover and refrigerate immediately. Use on cooked pasta or bread.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-dill-compound-butter",
      "name": "Homemade Lemon Dill Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "spice-lemon-dill-seasoning",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-lemon-dill-compound-butter",
        "quantity": 118,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Blend the prepared lemon dill seasoning into softened butter, shape or spoon into a covered container and chill. Serve a thin slice over cooked fish or vegetables.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-black-garlic-compound-butter",
      "name": "Homemade Black Garlic Compound Butter",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 113,
          "unit": "gram"
        },
        {
          "slug": "fermented-black-garlic",
          "quantity": 22,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-black-garlic-compound-butter",
        "quantity": 136,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Mash commercially prepared peeled black garlic into a paste, stir into softened butter with salt until well distributed, and refrigerate promptly in a covered container.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pineapple-dessert-sauce",
      "name": "Homemade Pineapple Ginger Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-pineapple",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "fruit-lime-juice",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pineapple-dessert-sauce",
        "quantity": 295,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Peel and core pineapple before weighing, then dice. Gently simmer with sugar, lime juice and ginger, crushing some fruit until lightly syrupy; retain some pieces. Transfer to a shallow container to cool.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mango-coulis",
      "name": "Homemade Mango Lime Coulis",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-mango",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "fruit-lime-juice",
          "quantity": 15,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-mango-coulis",
        "quantity": 320,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife",
        "Blender",
        "Strainer",
        "Spatula"
      ],
      "instructions": [
        "Peel and pit mango before weighing. Puree with sugar and lime juice, then press through a fine sieve if fibrous. Warm briefly while stirring if needed to dissolve sugar, then chill. This is a pourable coulis, not a preserved jam.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mixed-berry-dessert-sauce",
      "name": "Homemade Mixed Berry Dessert Sauce (Without Starch)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-strawberry",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "fruit-blueberry",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "fruit-raspberry",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 12,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-mixed-berry-dessert-sauce",
        "quantity": 300,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Cutting Board",
        "Chef's Knife"
      ],
      "instructions": [
        "Hull strawberries before weighing and chop. Combine with blueberries, raspberries, sugar and lemon juice. Simmer gently until berries release juices and sauce is lightly syrupy, retaining some whole berries. Cool promptly.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-espresso-dessert-sauce",
      "name": "Homemade Espresso Vanilla Cream Dessert Sauce",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-bean-dessert-sauce",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "spice-instant-espresso",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-espresso-dessert-sauce",
        "quantity": 250,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Warm prepared vanilla bean sauce gently while whisking in instant espresso powder until dissolved. Do not boil. Serve warm or cool promptly; contains caffeine and must be used within the remaining refrigerated life of the base sauce.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-panch-phoron",
      "name": "Homemade Panch Phoron (Bengali Five-Seed Blend)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-cumin-seed-whole",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-fennel-seed-whole",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-mustard-seed-yellow",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "nuts-nigella-seeds",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-fenugreek-seed",
          "quantity": 6,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-panch-phoron",
        "quantity": 46,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Check each label for allergens and storage requirements.",
        "Mix whole seeds without grinding. Temper about 3 g in cooking oil until fragrant before adding vegetables or lentils; watch closely to avoid burning. Yellow mustard and the reduced fenugreek proportion are this adaptation's choices.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dukkah",
      "name": "Homemade Egyptian-Style Hazelnut Dukkah",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "nut-hazelnut",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "seed-sesame",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-coriander-ground",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-dukkah",
        "quantity": 78,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Mortar and Pestle"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Check each label for allergens and storage requirements.",
        "Use commercially roasted unsalted hazelnuts and commercially toasted sesame. Crush coarsely in a mortar and mix with dry ground spices and salt; do not grind to a paste. Sprinkle over roasted vegetables or serve with bread and oil separately.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 2 weeks for best quality or earlier if any component label requires it; nuts and crushed seeds can become rancid. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-gomashio",
      "name": "Homemade Gomashio (Japanese Sesame Salt)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "seed-sesame",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-gomashio",
        "quantity": 55,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Mortar and Pestle"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Check each label for allergens and storage requirements.",
        "Use commercially toasted unsalted sesame seeds. Crush lightly with salt using a dry mortar; retain some whole seeds. Sprinkle sparingly over cooked greens or rice.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 2 weeks for best quality or earlier if any component label requires it; nuts and crushed seeds can become rancid. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-whipped-tahini-feta-spread",
      "name": "Homemade Whipped Tahini Feta Spread",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cheese-feta",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-cream-cheese",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "condiment-tahini",
          "quantity": 0.25,
          "unit": "cup"
        },
        {
          "slug": "fruit-lemon-juice",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "condiment-whipped-tahini-feta-spread",
        "quantity": 225,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Food Processor",
        "Measuring Cups"
      ],
      "instructions": [
        "Use feta made with vegetarian rennet if needed. Blend feta, softened cream cheese, measured tahini and lemon juice until smooth, scraping the bowl as necessary. Transfer to a covered container and refrigerate promptly. Yield varies with tahini density.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-hazelnut-spread",
      "name": "Homemade Chocolate Hazelnut Spread (No Added Dairy)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "nuts-hazelnut-butter",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "condiment-chocolate-hazelnut-spread",
        "quantity": 172,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Stir smooth hazelnut butter with cocoa, maple syrup and vanilla until evenly blended; check package labels for milk and other allergens. This spread is not ganache and contains no added cream. Refrigerate in a clean covered jar.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-orange-vanilla-dessert-syrup",
      "name": "Homemade Orange Vanilla Dessert Syrup",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-orange-juice",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-orange-vanilla-dessert-syrup",
        "quantity": 235,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Simmer orange juice and sugar gently in a saucepan, stirring until dissolved and lightly syrupy. Remove from heat, stir in vanilla, and cool promptly. Drizzle over cakes or pancakes.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-ginger-dessert-syrup",
      "name": "Homemade Lemon Ginger Dessert Syrup",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "fruit-lemon-juice",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-ginger-dessert-syrup",
        "quantity": 175,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator"
      ],
      "instructions": [
        "Combine lemon juice, sugar and ground ginger over low heat, stirring until sugar dissolves; simmer briefly until lightly syrupy. Cool promptly; use a little over fruit or pancakes. This concentrated juice-based adaptation is tart.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-sugar-pancake-syrup",
      "name": "Homemade Brown Sugar Vanilla Pancake Syrup",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-simple-syrup",
          "quantity": 0.5,
          "unit": "cup"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 75,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-brown-sugar-pancake-syrup",
        "quantity": 210,
        "unit": "gram"
      },
      "equipment": [
        "Saucepan",
        "Stovetop",
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk",
        "Refrigerator",
        "Measuring Cups"
      ],
      "instructions": [
        "Warm the prepared simple syrup with brown sugar over low heat, stirring until dissolved. Simmer briefly, remove from heat and stir in vanilla. This syrup contains no butter or cream and is not butterscotch or maple syrup. Yield varies with base syrup density.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-caraway-cabbage-seasoning",
      "name": "Homemade Caraway Cabbage Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-caraway-seed",
          "quantity": 16,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-thyme",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-caraway-cabbage-seasoning",
        "quantity": 35,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix well; check labels for allergens and storage requirements.",
        "Mix whole caraway seeds with the dried aromatics. Start with 3 to 4 g per pound of cabbage; briefly warm in cooking oil, add cabbage and cook until tender. Adjust salt to taste.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sumac-onion-finishing-seasoning",
      "name": "Homemade Sumac Onion Finishing Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-sumac",
          "quantity": 18,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-onion-flakes",
          "quantity": 9,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-aleppo-flakes",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-sumac-onion-finishing-seasoning",
        "quantity": 36,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix well; check labels for allergens and storage requirements.",
        "Use pure unsalted ground sumac and commercially dried onion. Sprinkle 2 to 4 g over roasted vegetables or stir into fresh sliced onions with oil and lemon juice separately. The dry mix is inspired by sumac-onion preparations, not a pickling mix or traditional za'atar.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-mustard-dill-potato-salad-seasoning",
      "name": "Homemade Mustard Dill Potato Salad Seasoning",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-mustard-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-celery-seed-ground",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-mustard-dill-potato-salad-seasoning",
        "quantity": 32,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean and completely dry mixing bowl. Mix well; check labels for allergens and storage requirements.",
        "Whisk 3 to 5 g into mayonnaise or a vinegar-and-oil dressing before tossing with one pound of cooked potatoes. Adjust to taste; prepared dressing and potatoes must be refrigerated promptly. The dry mix contains no mayonnaise.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chive-onion-cream-cheese-spread",
      "name": "Homemade Chive Onion Cream Cheese Spread",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-chive-onion-cream-cheese-spread",
        "quantity": 207,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator"
      ],
      "instructions": [
        "Stir dried chives, onion powder and pepper into softened cream cheese until smooth. Cover and refrigerate immediately; allow flavors to develop in the refrigerator before serving. This is a savory spread, not cream cheese frosting.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-everything-bagel-cream-cheese-spread",
      "name": "Homemade Everything Bagel Cream Cheese Spread",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "spice-everything-bagel-seasoning",
          "quantity": 2,
          "unit": "tsp"
        }
      ],
      "output": {
        "slug": "dairy-everything-bagel-cream-cheese-spread",
        "quantity": 206,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Measuring Spoons"
      ],
      "instructions": [
        "Fold measured prepared everything bagel seasoning into softened cream cheese. Cover and chill promptly. The recovered mass is estimated because the seasoning is measured by volume.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cranberry-walnut-cream-cheese-spread",
      "name": "Homemade Cranberry Walnut Cream Cheese Spread",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "dairy-cream-cheese",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "fruit-dried-cranberries",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "nut-walnut",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "dairy-cranberry-walnut-cream-cheese-spread",
        "quantity": 256,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Chef's Knife",
        "Cutting Board"
      ],
      "instructions": [
        "Finely chop dried cranberries and walnuts. Fold into softened cream cheese with cinnamon, then transfer to a clean covered container and refrigerate. Serve with bagels or crackers.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-maple-tahini-dessert-drizzle",
      "name": "Homemade Maple Tahini Dessert Drizzle",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "condiment-tahini",
          "quantity": 0.25,
          "unit": "cup"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-maple-tahini-dessert-drizzle",
        "quantity": 110,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Measuring Cups",
        "Saucepan",
        "Stovetop",
        "Whisk"
      ],
      "instructions": [
        "Whisk well-stirred tahini with maple syrup and salt until smooth. If needed, gently warm the covered mixture in a warm water bath, avoiding water entering the sauce. Drizzle over fruit or ice cream. Yield varies with tahini density.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pistachio-cream-dessert-drizzle",
      "name": "Homemade Pistachio Cream Dessert Drizzle",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-vanilla-bean-dessert-sauce",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "baking-pistachio-paste-pure",
          "quantity": 40,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pistachio-cream-dessert-drizzle",
        "quantity": 285,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Saucepan",
        "Stovetop",
        "Whisk"
      ],
      "instructions": [
        "Warm prepared vanilla sauce gently, whisk in pure unsweetened pistachio paste until smooth and remove from heat. Do not boil. Serve warm or chill promptly; use within the remaining refrigerated life of the base. A pourable sauce, not pistachio pastry cream.",
        "Refrigerate in a clean covered container within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Cool warmed mixtures promptly in a shallow container. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-maple-candied-pecans",
      "name": "Homemade Maple Candied Pecans",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "nut-pecan",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-maple-candied-pecans",
        "quantity": 136,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Oven",
        "Baking Sheet",
        "Oven Mitts",
        "Spatula"
      ],
      "instructions": [
        "Heat oven to 325°F/163°C. Toss pecans with maple syrup, cinnamon and salt. Spread on a parchment-lined baking sheet and bake for about 12 to 18 minutes, stirring halfway and checking frequently to avoid scorching. Cool fully on the tray before separating; the hot coating can burn.",
        "Cool completely and refrigerate airtight within 2 hours at 40°F/4°C or below. Use within 3 days for this conservative catalog storage guidance or sooner if an ingredient label requires it. Not shelf-stable by a tested process; discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cranberry-pistachio-chocolate-bark",
      "name": "Homemade Cranberry Pistachio Dark Chocolate Bark",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 160,
          "unit": "gram"
        },
        {
          "slug": "fruit-dried-cranberries",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "nut-pistachio",
          "quantity": 30,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cranberry-pistachio-chocolate-bark",
        "quantity": 218,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon",
        "Refrigerator",
        "Microwave",
        "Baking Sheet",
        "Spatula",
        "Chef's Knife",
        "Cutting Board"
      ],
      "instructions": [
        "Finely chop chocolate and melt gently in a microwave-safe bowl in short intervals, stirring between each. Spread over a parchment-lined tray, scatter chopped pistachios and dried cranberries, then chill until set. Break into pieces. This untempered home version may soften or bloom at room temperature; verify chocolate labels for milk and soy cross-contact.",
        "Cool completely and refrigerate airtight within 2 hours at 40°F/4°C or below. Use within 3 days for this conservative catalog storage guidance or sooner if an ingredient label requires it. Not shelf-stable by a tested process; discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-celery-salt",
      "name": "Homemade Celery Salt",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-table-salt",
          "quantity": 24,
          "unit": "gram"
        },
        {
          "slug": "spice-celery-seed-ground",
          "quantity": 8,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-celery-salt",
        "quantity": 32,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Check all ingredient labels for allergens and storage requirements.",
        "Stir fine salt and ground celery seed until evenly distributed. Use in small pinches in soups, potato salads or tomato juice; substitute for part of the salt rather than adding to an already salted dish.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-rosemary-lemon-finishing-salt",
      "name": "Homemade Rosemary Lemon Finishing Salt",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "spice-table-salt",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-lemon-peel-dried",
          "quantity": 6,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-rosemary-lemon-finishing-salt",
        "quantity": 40,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mortar and Pestle",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean, completely dry bowl. Check all ingredient labels for allergens and storage requirements.",
        "Crush the commercially dried rosemary and lemon peel finely in a dry mortar. Mix with fine salt and use sparingly as a finishing salt for vegetables or roasted potatoes. Do not substitute fresh zest or herbs for the dried ingredients in the stored batch.",
        "Store airtight in a cool dry cupboard; use a clean dry spoon. Use within 3 months for best quality or earlier if any component label requires it. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coconut-candy-center",
      "name": "Homemade Coconut Condensed Milk Candy Center",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-coconut-flakes-unsweetened",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-sweetened-condensed-milk",
          "quantity": 115,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-vanilla-extract",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coconut-candy-center",
        "quantity": 237,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir unsweetened dried coconut, condensed milk, powdered sugar and vanilla until evenly combined and cohesive. Chill until firm enough to shape, then use as the center of chocolate-coated candies. This unbaked candy center is firmer than toasted coconut pastry filling.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-peanut-butter-candy-center",
      "name": "Homemade Peanut Butter Candy Center",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "condiment-peanut-butter-smooth",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-peanut-butter-candy-center",
        "quantity": 166,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Mixing Spoon"
      ],
      "instructions": [
        "Stir smooth peanut butter, powdered sugar and salt until a soft dough forms. Chill until firm enough to portion into candy shells. Use a clean utensil and verify peanut butter labels; this center is a firm confectionery filling, not a frosting or pourable sauce.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-hazelnut-praline-paste",
      "name": "Homemade Hazelnut Praline Paste",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "nut-hazelnut",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 90,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-hazelnut-praline-paste",
        "quantity": 200,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Saucepan",
        "Stovetop",
        "Baking Sheet",
        "Spatula",
        "Food Processor",
        "Oven Mitts"
      ],
      "instructions": [
        "Use commercially roasted unsalted hazelnuts. Prepare a parchment-lined metal tray. Melt sugar gradually in a heavy dry saucepan over medium-low heat until amber, swirling carefully; avoid splashes and never touch hot caramel. Remove from heat, stir in nuts with a heat-resistant spatula and carefully spread on the tray. Let cool fully. Break into small pieces and process in a food processor rated for nuts and hard ingredients until a paste forms, pausing if the motor heats. This sweet caramelized paste is distinct from unsweetened hazelnut butter.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-hazelnut-praline-filling",
      "name": "Homemade Chocolate Hazelnut Praline Candy Filling",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-hazelnut-praline-paste",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-dark-chocolate-70-milk-soy-free",
          "quantity": 60,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-hazelnut-praline-filling",
        "quantity": 177,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Microwave",
        "Spatula"
      ],
      "instructions": [
        "Melt finely chopped dark chocolate gently in a microwave-safe bowl using short intervals. Stir in the prepared hazelnut praline paste until smooth. Cool until pipeable or scoopable, then use as a confectionery center. This cream-free filling is not chocolate hazelnut ganache; check chocolate labels for milk and soy cross-contact.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-baked-cinnamon-streusel",
      "name": "Homemade Baked Cinnamon Streusel Crumbs",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-baked-cinnamon-streusel",
        "quantity": 210,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Oven",
        "Baking Sheet",
        "Oven Mitts",
        "Spatula"
      ],
      "instructions": [
        "Heat the oven to 350°F/177°C. Rub cold cubed butter into flour, brown sugar, cinnamon and salt until irregular crumbs form. Spread on a parchment-lined tray and bake 18 to 25 minutes, stirring once, until golden and thoroughly baked. Cool completely; never taste raw flour mixture. Use as a ready-to-eat topping rather than unbaked streusel.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-baked-chocolate-crumbs",
      "name": "Homemade Baked Chocolate Dessert Crumbs",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 90,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-baked-chocolate-crumbs",
        "quantity": 225,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Oven",
        "Baking Sheet",
        "Oven Mitts",
        "Spatula"
      ],
      "instructions": [
        "Heat oven to 325°F/163°C. Mix flour, cocoa, sugar and salt; stir in melted butter to make small clusters. Spread on a parchment-lined tray and bake for 20 to 25 minutes, stirring halfway, until the crumbs are cooked and set. Cool completely before serving; do not taste raw flour mixture. Use as a crunchy topping for cakes or ice cream.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-baked-oat-crumble",
      "name": "Homemade Baked Oat Maple Crumble Topping",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-oats-gf",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-maple-syrup",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "dairy-butter-unsalted",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-baked-oat-crumble",
        "quantity": 175,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Oven",
        "Baking Sheet",
        "Oven Mitts",
        "Spatula"
      ],
      "instructions": [
        "Heat oven to 325°F/163°C. Toss certified gluten-free oats with melted butter, maple syrup, cinnamon and salt. Spread thinly on a parchment-lined tray and bake 20 to 25 minutes, stirring halfway, until evenly toasted. Cool fully to crisp. Use certified gluten-free oats and check cross-contact on all labels if gluten avoidance is needed.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-orange-cardamom-finishing-sugar",
      "name": "Homemade Orange Cardamom Finishing Sugar",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-orange-peel-dried",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cardamom-ground",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "spice-orange-cardamom-finishing-sugar",
        "quantity": 57,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Mortar and Pestle",
        "Mixing Spoon"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean completely dry bowl. Check labels for allergens and storage requirements.",
        "Crush commercially dried orange peel finely and mix with sugar and cardamom. Sprinkle lightly on baked cookies, fruit or warm toast. Do not use fresh zest in the stored blend.",
        "Store airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier if any component label requires a shorter storage period; follow any refrigeration requirement on the component labels. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-buttermilk-pancake-dry-mix",
      "name": "Homemade Buttermilk Pancake Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "dairy-buttermilk-powder",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-buttermilk-pancake-dry-mix",
        "quantity": 309,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean completely dry bowl. Check labels for allergens and storage requirements.",
        "Whisk to distribute the dry ingredients evenly. Label as one batch of mix, not ready-to-eat pancakes. Suggested untested preparation: whisk two eggs, 360 g water and 30 g melted butter separately, then fold into the full batch of mix. Adjust batter consistency with water as needed and cook on a greased griddle until both sides are golden and centers fully set. Wet additions are separate from mix nutrition and Pantry deductions and contain egg and dairy. Do not taste raw batter.",
        "Store airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier if any component label requires a shorter storage period; follow any refrigeration requirement on the component labels. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cornbread-dry-mix",
      "name": "Homemade Cornbread Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-cornmeal",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cornbread-dry-mix",
        "quantity": 281,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean completely dry bowl. Check labels for allergens and storage requirements.",
        "Whisk the dry ingredients and label as one batch. Suggested untested preparation: combine the whole batch with one egg, 240 g milk and 45 g neutral oil. Bake in a greased 8-inch square pan at 400°F/204°C for about 20 to 25 minutes until golden and a tester comes out clean. Wet additions are separate from mix nutrition and Pantry deductions and contain egg and dairy. Do not taste raw batter.",
        "Store airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier if any component label requires a shorter storage period; follow any refrigeration requirement on the component labels. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-fudge-brownie-dry-mix",
      "name": "Homemade Fudge Brownie Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-fudge-brownie-dry-mix",
        "quantity": 362,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried, shelf-stable ingredients into a clean completely dry bowl. Check labels for allergens and storage requirements.",
        "Whisk dry ingredients until cocoa is evenly dispersed and label as one batch. Suggested untested preparation: stir the full batch with two eggs, 115 g melted butter and 5 g vanilla extract; spread in a parchment-lined 8-inch square pan. Bake at 350°F/177°C for about 22 to 30 minutes until edges are set and a tester shows moist crumbs, not liquid batter. Cool before cutting. Wet additions are separate from mix nutrition and Pantry deductions and contain egg and dairy. Do not taste raw batter.",
        "Store airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier if any component label requires a shorter storage period; follow any refrigeration requirement on the component labels. This is not a tested shelf life. Discard if moisture enters or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-eggless-marzipan",
      "name": "Homemade Eggless Marzipan",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "alt-flour-almond",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 125,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 30,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-eggless-marzipan",
        "quantity": 255,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Food Processor",
        "Spatula"
      ],
      "instructions": [
        "Use commercially blanched almond flour labeled suitable for ready-to-eat use. Pulse with powdered sugar in a food processor, then add corn syrup gradually until a smooth moldable dough forms. Knead with clean hands, wrap and refrigerate. This sweet modeling confection differs from unsweetened almond paste; no raw egg is used.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sweet-black-sesame-paste",
      "name": "Homemade Sweet Black Sesame Confectionery Paste",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "nuts-black-sesame",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "oil-sesame",
          "quantity": 10,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sweet-black-sesame-paste",
        "quantity": 150,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Food Processor",
        "Spatula"
      ],
      "instructions": [
        "Use commercially toasted black sesame seeds labeled ready to eat. Grind in a food processor rated for seeds until fine, pausing to scrape and protect the motor. Add powdered sugar and sesame oil and blend to a thick paste. Use in dessert fillings or ice cream; this sweet paste differs from plain tahini.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sesame-caramel-crunch",
      "name": "Homemade Sesame Caramel Crunch",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "seed-sesame",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sesame-caramel-crunch",
        "quantity": 175,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Saucepan",
        "Stovetop",
        "Baking Sheet",
        "Spatula",
        "Oven Mitts"
      ],
      "instructions": [
        "Prepare a parchment-lined metal tray on a heatproof surface. Use commercially toasted unsalted sesame seeds. Melt sugar in a heavy dry saucepan over medium-low heat, swirling carefully until amber. Remove from heat and carefully fold in seeds with a heat-resistant spatula. Spread thinly on the tray and cool completely before breaking. Hot caramel can cause severe burns; do not touch or taste until cool.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-marzipan-candy-center",
      "name": "Homemade Chocolate Marzipan Candy Center",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-eggless-marzipan",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "sweetener-light-corn-syrup",
          "quantity": 8,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-marzipan-candy-center",
        "quantity": 170,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Refrigerator",
        "Mixing Spoon"
      ],
      "instructions": [
        "Use cocoa powder suitable for ready-to-eat preparations. Knead prepared eggless marzipan with cocoa and measured corn syrup until evenly colored and pliable. Shape into small centers for coated confectionery. Cover and refrigerate promptly; use within the remaining refrigerated life of the marzipan. This is a moldable candy center, not frosting.",
        "Transfer to a clean covered container; refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below. Use within 3 days or the shortest remaining storage life of any prepared ingredient. Not shelf-stable; not a tested home-canning recipe.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-muffin-dry-mix",
      "name": "Homemade Basic Sweet Muffin Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-muffin-dry-mix",
        "quantity": 353,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Combine the whole batch with 2 eggs, 180 g milk, 75 g neutral oil and 5 g vanilla. Fold gently, divide among 12 lined muffin cups and bake at 375°F/191°C for 18–23 minutes until a tester comes out clean. Added ingredients contain egg and dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sugar-cookie-dry-mix",
      "name": "Homemade Sugar Cookie Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sugar-cookie-dry-mix",
        "quantity": 406,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Beat 115 g softened butter with one egg and 5 g vanilla, then mix in the whole dry batch; chill until firm. Roll into small balls, flatten slightly and bake at 350°F/177°C for 10–14 minutes until edges are lightly golden and centers set. Added ingredients contain egg and dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-cake-dry-mix",
      "name": "Homemade Chocolate Cake Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-cake-dry-mix",
        "quantity": 434,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the full batch with 2 eggs, 180 g milk, 80 g neutral oil and 5 g vanilla. Pour into a greased 9-inch round pan and bake at 350°F/177°C for 30–40 minutes until a tester comes out clean. Added ingredients contain egg and dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vanilla-pudding-cook-and-serve-mix",
      "name": "Homemade Vanilla Cook-and-Serve Pudding Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 65,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-pudding-cook-and-serve-mix",
        "quantity": 96,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the whole batch into 500 g cold milk in a saucepan. Heat over medium, stirring until gently bubbling and thickened; cook about 1 minute, stirring constantly. Remove from heat and add 5 g vanilla extract. Added milk contains dairy. This is a cook-and-serve base, not instant pudding.",
        "Refrigerate prepared pudding in shallow covered portions within 2 hours (1 hour above 90°F/32°C), at 40°F/4°C or below; use within 3 days. Added milk and flavorings are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-pudding-cook-and-serve-mix",
      "name": "Homemade Chocolate Cook-and-Serve Pudding Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-pudding-cook-and-serve-mix",
        "quantity": 131,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the whole batch into 500 g cold milk, heat while stirring until gently bubbling and thickened, then cook about 1 minute, stirring constantly. Remove from heat; add 5 g vanilla if desired. Added milk contains dairy. This is a cook-and-serve base, not instant pudding.",
        "Refrigerate prepared pudding in shallow covered portions within 2 hours (1 hour above 90°F/32°C), at 40°F/4°C or below; use within 3 days. Added milk and flavorings are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cornmeal-fish-fry-coating",
      "name": "Homemade Cornmeal Fish Fry Dry Coating",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-cornmeal",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cornmeal-fish-fry-coating",
        "quantity": 194,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Portion out the coating needed, dredge fish fillets and fry in neutral oil until the coating is cooked and fish reaches 145°F/63°C. Fish is a separate allergen; the dry coating contains no fish ingredient.",
        "Do not taste raw coating or batter. Discard any mix that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to the stored batch. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-tempura-batter-dry-mix",
      "name": "Homemade Tempura Batter Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-tempura-batter-dry-mix",
        "quantity": 132,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Lightly stir the full mix into about 160 g ice-cold water and one beaten egg, adding cold water if needed; use immediately. Dip dry vegetables or seafood and fry in small batches until coating is cooked; fish must reach 145°F/63°C, and shellfish flesh should be pearly and opaque. Egg and seafood are separate allergens.",
        "Do not taste raw coating or batter. Discard any mix that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to the stored batch. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-italian-herb-panko-coating",
      "name": "Homemade Italian Herb Panko Dry Coating",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-panko-breadcrumbs",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-parsley",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-italian-herb-panko-coating",
        "quantity": 115,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use only products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain dry panko confirmed by its label to contain wheat but no additional allergen ingredients or animal-derived ingredients. Portion out coating, dip chicken or vegetables in beaten egg, press into crumbs and bake or fry until cooked through; chicken must reach 165°F/74°C. Added egg is an allergen.",
        "Do not taste raw coating or batter. Discard any mix that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to the stored batch. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-buttermilk-biscuit-dry-mix",
      "name": "Homemade Buttermilk Biscuit Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "dairy-buttermilk-powder",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-buttermilk-biscuit-dry-mix",
        "quantity": 280,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 85 g cold butter into the batch, stir in about 165 g cold water until a shaggy dough forms. Pat and fold gently, cut biscuits and bake at 425°F/218°C for 12–18 minutes until golden and baked through. Added butter contains dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sweet-scone-dry-mix",
      "name": "Homemade Sweet Cream Scone Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 55,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sweet-scone-dry-mix",
        "quantity": 318,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 85 g cold butter into the mix, then stir in one egg and 100 g cold heavy cream; add a little more cream if dry. Pat into a disc, cut wedges, chill briefly and bake at 400°F/204°C for 18–24 minutes until golden and fully baked. Added ingredients contain egg and dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-waffle-dry-mix",
      "name": "Homemade Crisp Waffle Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 9,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-waffle-dry-mix",
        "quantity": 277,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs with 300 g milk and 60 g neutral oil; stir into the full batch until just combined. Cook in a preheated waffle iron according to its instructions until golden, crisp and fully cooked. Added ingredients contain egg and dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-graham-crust-dry-mix",
      "name": "Homemade Cinnamon Graham Cracker Crust Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-graham-crumbs",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-graham-crust-dry-mix",
        "quantity": 177,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain ready-to-eat graham crumbs whose label lists wheat but no other allergens or nonvegetarian ingredients. Stir the batch with 75 g melted butter, press into a 9-inch pie plate and bake at 350°F/177°C for about 8–10 minutes until fragrant and set; cool before filling. Added butter contains dairy; the dry mix does not include it.",
        "Use the prepared crust according to the filling recipe; refrigerate perishable fillings promptly. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-fruit-juice-gelatin-dessert-dry-base",
      "name": "Homemade Fruit Juice Gelatin Dessert Dry Base",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-gelatin-powder",
          "quantity": 7,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-fruit-juice-gelatin-dessert-dry-base",
        "quantity": 37,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Sprinkle the batch evenly over 120 g cold pasteurized fruit juice, let stand 5 minutes, then stir in 360 g hot juice until completely dissolved. Use juice such as grape or apple; avoid fresh pineapple, kiwi and papaya because their enzymes can prevent setting. Portion and chill until set. Gelatin is animal-derived; this base is not vegetarian or vegan.",
        "Refrigerate the prepared dessert in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below and use within 3 days. Juice and other preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-seasoned-chicken-fry-flour",
      "name": "Homemade Seasoned Chicken Fry Flour Dry Coating",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-paprika",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-onion-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-seasoned-chicken-fry-flour",
        "quantity": 199,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Portion out coating, dip chicken in buttermilk, dredge in the seasoned flour and fry in neutral oil until fully cooked; chicken must reach 165°F/74°C. Added buttermilk contains dairy; the dry blend contains no chicken or dairy ingredient.",
        "Do not taste raw coating or batter. Discard any portion that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to stored mix. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sesame-panko-coating",
      "name": "Homemade Sesame Panko Dry Coating",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-panko-breadcrumbs",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "seed-sesame",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sesame-panko-coating",
        "quantity": 140,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain panko verified by its label to contain wheat without additional allergen or animal-derived ingredients. Portion out mix, dip chicken or vegetables in beaten egg and press into crumbs; bake or fry until cooked, with chicken reaching 165°F/74°C. Added egg is an allergen.",
        "Do not taste raw coating or batter. Discard any portion that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to stored mix. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-coconut-panko-coating",
      "name": "Homemade Coconut Panko Dry Coating",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "baking-panko-breadcrumbs",
          "quantity": 80,
          "unit": "gram"
        },
        {
          "slug": "baking-coconut-flakes-unsweetened",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-coconut-panko-coating",
        "quantity": 143,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain panko verified by its label to contain wheat without additional allergen or animal-derived ingredients, and unsweetened commercially dried coconut. Portion out mix, dip chicken or shrimp in beaten egg and press into crumbs; bake or fry until cooked, with chicken reaching 165°F/74°C and shrimp flesh pearly and opaque. Added egg and shrimp (shellfish) are separate allergens.",
        "Do not taste raw coating or batter. Discard any portion that has contacted raw meat, seafood, eggs or contaminated utensils; never return used coating to stored mix. Preparation additions and oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pizza-crust-dry-mix",
      "name": "Homemade Pizza Crust Dry Mix (Add Yeast)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 6,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pizza-crust-dry-mix",
        "quantity": 311,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Dissolve 5 g active dry yeast in 190 g warm water according to its package instructions. Mix with the dry batch and 15 g olive oil; knead until smooth, cover and let rise until roughly doubled. Shape one large pizza or two small pizzas, top and bake at 450°F/232°C until crust is browned and fully baked, about 12–18 minutes. Yeast is a separate addition, not included in the stored mix.",
        "Do not taste raw dough. Preparation additions, including any separately added yeast, are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-rosemary-focaccia-dry-mix",
      "name": "Homemade Rosemary Focaccia Dry Mix (Add Yeast)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 360,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-rosemary-focaccia-dry-mix",
        "quantity": 370,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Dissolve 6 g active dry yeast in 280 g warm water according to package instructions. Mix into the batch with 20 g olive oil, cover and allow to rise until puffy. Spread into a well-oiled 9-by-13-inch pan and let rise again until bubbly. Dimple with oiled fingertips, drizzle with olive oil and bake at 425°F/218°C for 20–28 minutes until golden and cooked through. Yeast is a separate addition, not included in the stored mix.",
        "Do not taste raw dough. Preparation additions, including any separately added yeast, are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-irish-style-soda-bread-dry-mix",
      "name": "Homemade Irish-Style Soda Bread Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 400,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-irish-style-soda-bread-dry-mix",
        "quantity": 410,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir in about 320–350 g buttermilk until a soft, shaggy dough forms. Shape a round without overkneading, slash the top and bake on a parchment-lined tray at 425°F/218°C for about 35–45 minutes until golden and baked through. Added buttermilk contains dairy. Bake promptly after mixing.",
        "Do not taste raw dough. Preparation additions, including any separately added yeast, are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-syrup-dry-base",
      "name": "Homemade Chocolate Syrup Dry Base",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-syrup-dry-base",
        "quantity": 196,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the full batch into 150 g water in a saucepan. Bring to a gentle simmer while stirring and cook for about 2 minutes until dissolved and slightly thickened. Remove from heat, add 5 g vanilla extract if desired and cool; it will thicken further. This is a pourable cocoa syrup, not a dairy hot fudge sauce.",
        "Refrigerate prepared sauce in a clean covered container within 2 hours (1 hour above 90°F/32°C), at 40°F/4°C or below and use within 3 days; not shelf-stable. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-sugar-dessert-sauce-dry-base",
      "name": "Homemade Brown Sugar Dessert Sauce Dry Base",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-brown-sugar-dessert-sauce-dry-base",
        "quantity": 111,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Break up any normal brown-sugar lumps and whisk the full batch into 200 g cold water. Bring to a gentle boil while stirring and cook until glossy and thickened, about 1 minute. Remove from heat and whisk in 20 g butter and 5 g vanilla extract. Added butter contains dairy. This is a starch-thickened sauce, not caramelized sugar.",
        "Refrigerate prepared sauce in a clean covered container within 2 hours (1 hour above 90°F/32°C), at 40°F/4°C or below and use within 3 days; not shelf-stable. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pakora-batter-dry-mix",
      "name": "Homemade Pakora Chickpea Batter Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "legume-chickpea-flour",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "spice-cumin",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-turmeric",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-cayenne",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pakora-batter-dry-mix",
        "quantity": 180,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the full mix with 150–180 g cold water to a thick, coating consistency. Fold in sliced onion or coat dry vegetable pieces, then fry small portions in oil at about 350°F/177°C until crisp and the batter is cooked through. Do not overcrowd the pan. Check chickpea flour and starch labels for wheat cross-contact if relevant.",
        "Do not taste raw batter. Discard any batter that has contacted raw eggs, seafood or contaminated utensils; do not return it to stored mix. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-hush-puppy-dry-mix",
      "name": "Homemade Southern Hush Puppy Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-cornmeal",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 75,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-hush-puppy-dry-mix",
        "quantity": 249,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir in one egg, about 160 g buttermilk and 50 g finely chopped onion to form a thick spoonable batter. Let rest briefly, then fry small spoonfuls in oil at about 350°F/177°C until golden and fully cooked inside. Added egg and buttermilk contain egg and dairy allergens.",
        "Do not taste raw batter. Discard any batter that has contacted raw eggs, seafood or contaminated utensils; do not return it to stored mix. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pajeon-batter-dry-mix",
      "name": "Homemade Korean Pajeon Scallion Pancake Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pajeon-batter-dry-mix",
        "quantity": 160,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the mix with about 180 g ice-cold water, adjusting to a thin pourable batter. Fold in sliced scallions, then spread a thin layer in a hot oiled skillet. Cook both sides until crisp, golden and fully set. Optional egg, seafood or soy-based dipping sauce introduce separate allergens and are not included in this dry mix.",
        "Do not taste raw batter. Discard any batter that has contacted raw eggs, seafood or contaminated utensils; do not return it to stored mix. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-banana-quick-bread-dry-mix",
      "name": "Homemade Banana Quick Bread Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 125,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-banana-quick-bread-dry-mix",
        "quantity": 378,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir 300 g mashed ripe banana, two eggs and 80 g neutral oil together. Fold in the full dry batch, transfer to a greased 9-by-5-inch loaf pan and bake at 350°F/177°C for about 50–65 minutes, until a tester comes out without wet batter. Added eggs are an allergen.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-pumpkin-quick-bread-dry-mix",
      "name": "Homemade Pumpkin Spice Quick Bread Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-pumpkin-quick-bread-dry-mix",
        "quantity": 408,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk 250 g plain canned pumpkin puree (not pie filling), two eggs and 90 g neutral oil. Fold in the full batch; bake in a greased 9-by-5-inch loaf pan at 350°F/177°C for about 50–65 minutes, until a tester comes out without wet batter. Added eggs are an allergen.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-poppy-seed-quick-bread-dry-mix",
      "name": "Homemade Lemon Poppy Seed Quick Bread Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "seed-poppy",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-poppy-seed-quick-bread-dry-mix",
        "quantity": 416,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs, 150 g plain yogurt, 75 g neutral oil, 30 g lemon juice and the zest of one washed lemon. Fold in the full batch, transfer to a greased loaf pan and bake at 350°F/177°C for about 45–60 minutes until fully baked. Added egg and yogurt contain egg and dairy allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-apple-pie-filling-dry-mix",
      "name": "Homemade Cinnamon Apple Pie Filling Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-apple-pie-filling-dry-mix",
        "quantity": 130,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Toss 850 g peeled sliced apples with 25 g lemon juice and the full dry mix. Fill an unbaked pie shell and cover or vent as appropriate. Bake according to the crust recipe, ensuring juices bubble in the center and apples are tender before removing; cool to set. Adjust sugar or starch manually for unusually juicy fruit. This is a dry filling base, not a complete filling. Check crust allergens separately.",
        "Refrigerate prepared filling or filled dessert in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Not shelf-stable or intended for canning. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-pie-filling-dry-mix",
      "name": "Homemade Lemon Pie Filling Dry Mix (Eggless Base)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-pie-filling-dry-mix",
        "quantity": 196,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk the full mix into 280 g cold water in a saucepan. Heat while stirring until bubbling and thick, cook about 1 minute, remove from heat and stir in 90 g lemon juice and finely grated zest of one washed lemon. Pour into a fully baked pie shell or dessert cups and chill until set. This is an eggless starch-set lemon filling adaptation, not lemon curd. Check crust allergens separately.",
        "Refrigerate prepared filling or filled dessert in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Not shelf-stable or intended for canning. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-corn-fritter-dry-mix",
      "name": "Homemade Australian-Style Corn Fritter Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-corn-fritter-dry-mix",
        "quantity": 133,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Combine one beaten egg, 60 g milk, 300 g drained corn kernels and sliced scallions, then fold in the dry batch; adjust with a little water if necessary. Pan-fry small spoonfuls in oil until golden on both sides and cooked through. Added milk and egg are allergens.",
        "Do not taste raw batter. Keep the stored mix away from wet ingredients and contaminated utensils; discard unused wet batter. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-accra-banana-fritter-dry-mix",
      "name": "Homemade Cameroonian-Style Accra Banana Fritter Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-cornmeal",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 60,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-accra-banana-fritter-dry-mix",
        "quantity": 177,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Mix the full batch into 300 g mashed very ripe banana, adjusting with a spoonful of water if needed to form a thick scoopable batter. Fry small portions at about 350°F/177°C until golden and cooked through; drain and serve warm. This cornmeal-and-wheat variation is a home adaptation of accra banana.",
        "Do not taste raw batter. Keep the stored mix away from wet ingredients and contaminated utensils; discard unused wet batter. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-greek-zucchini-fritter-dry-mix",
      "name": "Homemade Greek-Style Zucchini Fritter Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-breadcrumbs-plain",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-black-pepper",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-greek-zucchini-fritter-dry-mix",
        "quantity": 134,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain dry breadcrumbs labeled wheat without other allergen or animal-derived ingredients. Squeeze excess moisture from 400 g grated zucchini; combine with 100 g crumbled feta, one egg, fresh dill, mint and scallions. Add the dry mix gradually to form scoopable patties; pan-fry until golden and fully cooked. Added egg and feta contain egg and dairy allergens.",
        "Do not taste raw batter. Keep the stored mix away from wet ingredients and contaminated utensils; discard unused wet batter. Preparation additions and cooking oil are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vanilla-cake-dry-mix",
      "name": "Homemade Vanilla Cake Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 220,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 20,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-cake-dry-mix",
        "quantity": 431,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs with 170 g milk, 85 g neutral oil and 8 g vanilla extract. Add the full dry batch and mix just until smooth. Bake in a greased 9-inch round pan at 350°F/177°C for about 30–40 minutes until a tester comes out clean. Added milk and eggs contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-gingerbread-cake-dry-mix",
      "name": "Homemade Gingerbread Cake Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 75,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-ginger-ground",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-gingerbread-cake-dry-mix",
        "quantity": 335,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk one egg, 120 g molasses, 150 g milk and 85 g melted butter; stir into the full dry batch just until combined. Bake in a greased 9-inch square pan at 350°F/177°C for 30–40 minutes until fully baked. Added butter, milk and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-all-butter-pie-crust-dry-mix",
      "name": "Homemade Classic Pie Crust Dry Mix (Add Butter)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-all-butter-pie-crust-dry-mix",
        "quantity": 305,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 225 g cold unsalted butter into the full mix, leaving some pea-sized pieces. Stir in 90–120 g ice water gradually until dough holds together. Divide in two, wrap and chill before rolling. Makes two 9-inch crusts; bake fully according to the chosen filling or blind-baking instructions. Added butter contains dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-almond-pie-crust-dry-mix",
      "name": "Homemade Almond Wheat Pie Crust Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "alt-flour-almond",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-almond-pie-crust-dry-mix",
        "quantity": 172,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 110 g cold unsalted butter into the full mix, then add 50–70 g ice water gradually until dough holds together. Chill, roll and line one 9-inch pie plate; bake according to the filling or blind-baking instructions until fully cooked. Almond is a tree nut; added butter contains dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-vanilla-cheesecake-filling-dry-base",
      "name": "Homemade Vanilla Baked Cheesecake Filling Dry Base",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 125,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 12,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-vanilla-cheesecake-filling-dry-base",
        "quantity": 138,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Beat 450 g softened cream cheese with the full dry mix and 5 g vanilla extract. Mix in two eggs just until incorporated. Pour into a prepared 9-inch crust and bake at 325°F/163°C until the outer portion is set and the center reaches 160°F/71°C; begin checking at 35 minutes. Added cream cheese and eggs contain dairy and egg allergens; check crust allergens separately.",
        "Do not taste raw filling. Cool baked cheesecake promptly and refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions and crust are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-cheesecake-filling-dry-base",
      "name": "Homemade Chocolate Baked Cheesecake Filling Dry Base",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "sweetener-white-sugar",
          "quantity": 145,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-cornstarch",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-cheesecake-filling-dry-base",
        "quantity": 184,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Beat 450 g softened cream cheese with the sifted full dry batch, then mix in 60 g sour cream, 5 g vanilla extract and two eggs just until incorporated. Pour into a prepared 9-inch crust and bake at 325°F/163°C until outer portion is set and center reaches 160°F/71°C; begin checking at 35 minutes. Added dairy and eggs are allergens; check crust separately. Cocoa adaptation of a baked cheesecake base.",
        "Do not taste raw filling. Cool baked cheesecake promptly and refrigerate within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions and crust are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cheddar-chive-biscuit-dry-mix",
      "name": "Homemade Cheddar Chive Biscuit Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "dairy-cheddar-cheese-powder",
          "quantity": 30,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 4,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cheddar-chive-biscuit-dry-mix",
        "quantity": 286,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use cheddar powder labeled milk without other allergens and made with vegetarian-compatible ingredients. Cut 80 g cold butter into the mix, stir in about 175 g cold milk and drop spoonfuls onto a lined tray. Bake at 425°F/218°C for 12–17 minutes until golden and cooked through. The mix and added milk and butter contain dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-dill-herb-scone-dry-mix",
      "name": "Homemade Dill Chive Savory Scone Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 10,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-dill",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-chives",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 8,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-dill-herb-scone-dry-mix",
        "quantity": 277,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 85 g cold butter into the mix; stir in one egg and about 115 g heavy cream. Shape a disc, cut wedges and chill briefly; bake at 400°F/204°C for 18–24 minutes until golden and cooked through. Added cream, butter and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-snickerdoodle-dry-mix",
      "name": "Homemade Snickerdoodle Cookie Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "baking-cream-of-tartar",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-snickerdoodle-dry-mix",
        "quantity": 401,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cream 115 g softened butter with one egg and 5 g vanilla extract; mix in the dry batch until a dough forms. Roll small balls in a separate mixture of 25 g sugar and 3 g cinnamon. Bake at 375°F/191°C for 9–12 minutes until the edges and centers are set. Added butter and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-oatmeal-raisin-cookie-dry-mix",
      "name": "Homemade Oatmeal Raisin Cookie Dry Mix (Add Raisins)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "grain-oats-gf",
          "quantity": 120,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-oatmeal-raisin-cookie-dry-mix",
        "quantity": 428,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use plain rolled oats. Beat 115 g softened butter, one egg and 5 g vanilla extract, then stir in the dry batch and 100 g raisins. Portion onto lined trays and bake at 350°F/177°C for 12–16 minutes until golden and set. Raisins are added separately to keep the stored mix dry. Added butter and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-brown-sugar-blondie-dry-mix",
      "name": "Homemade Brown Sugar Blondie Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 160,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 190,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-brown-sugar-blondie-dry-mix",
        "quantity": 355,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk 115 g melted butter, one egg and 5 g vanilla extract; stir in the full dry mix, breaking up ordinary brown sugar lumps. Spread in a lined 8-inch square pan and bake at 350°F/177°C for 22–30 minutes until edges are set and a tester shows moist crumbs but no wet batter. Cool before cutting. Added egg and butter contain egg and dairy allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-lemon-bar-shortbread-crust-dry-mix",
      "name": "Homemade Lemon Bar Shortbread Crust Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 50,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 1,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-lemon-bar-shortbread-crust-dry-mix",
        "quantity": 201,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Work 115 g cold butter into the batch until crumbly. Press evenly into a lined 8-inch square pan and bake at 350°F/177°C for 15–20 minutes until lightly golden. Add a separately prepared lemon filling and finish baking according to its recipe. This is the crust only, not a complete lemon bar mix; added butter contains dairy, and fillings may contain eggs or other allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sweet-crepe-dry-mix",
      "name": "Homemade Sweet Breakfast Crepe Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 150,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 15,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sweet-crepe-dry-mix",
        "quantity": 167,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs, 300 g milk, 15 g melted butter and 5 g vanilla extract; gradually whisk in the dry mix. Rest covered in the refrigerator for 20 minutes. Thin with a little water if needed. Swirl a thin layer in a lightly greased skillet and cook both sides until fully set. Added milk, butter and eggs contain dairy and egg allergens.",
        "Do not taste raw batter. Refrigerate prepared food in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-apple-cinnamon-baked-oatmeal-dry-mix",
      "name": "Homemade Apple Cinnamon Baked Oatmeal Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-oats-gf",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 40,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 5,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-apple-cinnamon-baked-oatmeal-dry-mix",
        "quantity": 230,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Use certified gluten-free rolled oats. Combine the dry batch with 300 g milk, one beaten egg, 30 g melted butter and 180 g chopped apple. Bake in a greased 8-inch square dish at 350°F/177°C for 30–40 minutes until set and the center reaches 160°F/71°C. Added egg and dairy are allergens. Verify all product labels for cross-contact when necessary.",
        "Do not taste raw batter. Refrigerate prepared food in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-rosemary-cracker-dry-mix",
      "name": "Homemade Rosemary Olive Oil Cracker Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-rosemary-cracker-dry-mix",
        "quantity": 208,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir in 40 g olive oil and 85–100 g water to make a workable dough. Roll thinly on parchment, cut into small squares and prick with a fork. Bake at 400°F/204°C for about 10–16 minutes until golden and crisp throughout, checking thin edges frequently. Cool completely.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sesame-cracker-dry-mix",
      "name": "Homemade Sesame Seed Cracker Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "seed-sesame",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sesame-cracker-dry-mix",
        "quantity": 220,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Mix with 30 g neutral oil and 85–100 g water until a workable dough forms. Roll very thin on parchment, cut into squares and prick with a fork. Bake at 400°F/204°C for about 10–16 minutes until golden and crisp, watching closely to prevent scorching. Cool completely. Contains sesame.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-buttermilk-cake-doughnut-dry-mix",
      "name": "Homemade Buttermilk Cake Doughnut Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 240,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "dairy-buttermilk-powder",
          "quantity": 25,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-soda",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-nutmeg-ground",
          "quantity": 1,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-buttermilk-cake-doughnut-dry-mix",
        "quantity": 379,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs with 160 g water, 60 g melted butter and 5 g vanilla extract. Stir in the full batch just until combined. Spoon into greased doughnut molds and bake at 375°F/191°C for about 10–15 minutes until the tops spring back and a tester comes out clean. Added butter and eggs contain dairy and egg allergens; the dry mix already contains dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-chocolate-cake-doughnut-dry-mix",
      "name": "Homemade Chocolate Cake Doughnut Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "baking-cocoa-powder",
          "quantity": 35,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 130,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 3,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-chocolate-cake-doughnut-dry-mix",
        "quantity": 354,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Whisk two eggs with 160 g milk, 60 g neutral oil and 5 g vanilla extract. Mix in the dry batch just until smooth; fill greased doughnut molds about two-thirds full and bake at 350°F/177°C for 12–16 minutes until a tester comes out clean. Added milk and eggs contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-sweet-tart-shell-dry-mix",
      "name": "Homemade Sweet Tart Shell Dry Mix (Pâte Sucrée)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 200,
          "unit": "gram"
        },
        {
          "slug": "sweetener-powdered-sugar",
          "quantity": 70,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-sweet-tart-shell-dry-mix",
        "quantity": 272,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Work 120 g softened unsalted butter into the dry batch, then mix in one egg until the dough holds together. Flatten, wrap and refrigerate until firm. Roll and line a 9-inch tart pan, chill again, then blind bake at 350°F/177°C with parchment and pie weights until set; remove weights and continue until fully baked and golden if the filling requires a fully baked shell. Added butter and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cinnamon-roll-dough-dry-mix",
      "name": "Homemade Cinnamon Roll Dough Dry Mix (Add Yeast)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 360,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cinnamon-roll-dough-dry-mix",
        "quantity": 410,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Activate 6 g active dry yeast in 180 g warm milk according to its label. Mix with the dry batch, one egg and 60 g softened butter, knead until smooth and allow to rise until puffy. Roll out, spread with a separate filling of softened butter, brown sugar and cinnamon, roll up and slice. Let rise again and bake at 350°F/177°C for about 22–30 minutes until cooked through. Yeast and filling are separate additions; milk, butter and egg contain dairy and egg allergens.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-biscuit-cobbler-topping-dry-mix",
      "name": "Homemade Sweet Biscuit Cobbler Topping Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 45,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 7,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-biscuit-cobbler-topping-dry-mix",
        "quantity": 234,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Cut 70 g cold butter into the dry batch and stir in about 120 g milk to make soft drop-biscuit dough. Spoon over a separately prepared fruit filling in a baking dish. Bake at 375°F/191°C for about 30–45 minutes until the fruit bubbles and the biscuits are golden and baked through. Added butter and milk contain dairy.",
        "Do not taste raw dough or batter. Refrigerate prepared cobbler in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions and fruit filling are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-cake-cobbler-topping-dry-mix",
      "name": "Homemade Brown Sugar Cake-Style Cobbler Topping Dry Mix",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 180,
          "unit": "gram"
        },
        {
          "slug": "sweetener-brown-sugar",
          "quantity": 100,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 6,
          "unit": "gram"
        },
        {
          "slug": "spice-cinnamon",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 2,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-cake-cobbler-topping-dry-mix",
        "quantity": 290,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir the batch with 180 g milk and 65 g melted butter until just combined. Spread over separately prepared fruit in a greased baking dish and bake at 350°F/177°C for about 35–50 minutes until the fruit bubbles and the cake topping tests done. Added milk and butter contain dairy. This is topping only, not a fruit filling.",
        "Do not taste raw dough or batter. Refrigerate prepared cobbler in covered portions within 2 hours (1 hour above 90°F/32°C) at 40°F/4°C or below; use within 3 days. Preparation additions and fruit filling are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-naan-flatbread-dry-mix",
      "name": "Homemade Naan-Style Flatbread Dry Mix (Add Yeast)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 300,
          "unit": "gram"
        },
        {
          "slug": "sweetener-white-sugar",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 5,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-naan-flatbread-dry-mix",
        "quantity": 313,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Activate 4 g active dry yeast in 105 g warm water according to its package instructions. Mix with the dry batch, 100 g plain yogurt and 15 g neutral oil; knead until smooth and let rise until puffy. Divide into six balls, roll into ovals and cook on a hot skillet on both sides until puffed, browned and fully cooked. Yeast is a separate addition; yogurt contains dairy.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
    {
      "id": "homemade-garlic-herb-skillet-flatbread-dry-mix",
      "name": "Homemade Garlic Herb Skillet Flatbread Dry Mix (No Yeast)",
      "kind": "process",
      "buyable": true,
      "inputs": [
        {
          "slug": "grain-wheat-flour-ap",
          "quantity": 250,
          "unit": "gram"
        },
        {
          "slug": "baking-baking-powder",
          "quantity": 8,
          "unit": "gram"
        },
        {
          "slug": "spice-garlic-powder",
          "quantity": 3,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-oregano",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-dried-rosemary",
          "quantity": 2,
          "unit": "gram"
        },
        {
          "slug": "spice-table-salt",
          "quantity": 4,
          "unit": "gram"
        }
      ],
      "output": {
        "slug": "baking-garlic-herb-skillet-flatbread-dry-mix",
        "quantity": 269,
        "unit": "gram"
      },
      "equipment": [
        "Mixing Bowls",
        "Digital Kitchen Scale",
        "Whisk"
      ],
      "instructions": [
        "Weigh commercially dried ingredients into a clean, completely dry bowl. Check component labels for allergens and storage requirements; use products consistent with the listed ingredients.",
        "Whisk thoroughly and label the dry batch. Suggested untested preparation: Stir the batch with about 155 g water and 25 g olive oil; knead briefly into a soft dough. Rest covered for 15 minutes, divide into six balls and roll thinly. Cook in a preheated skillet on both sides until browned and fully cooked, adjusting heat to prevent burning. No yeast is needed.",
        "Do not taste raw dough or batter. Preparation additions are separate from dry-mix nutrition and Pantry deductions.",
        "Store unused dry mix airtight in a cool dry cupboard using a clean dry spoon. Use within 1 month for best quality or earlier according to the shortest component label; follow any component refrigeration requirement. This is not a tested shelf life. Discard if damp or spoilage is suspected.",
        "Weigh the recovered batch. If yield differs materially or ingredients were changed, record actual quantities manually rather than using the fixed-yield Pantry action."
      ]
    },
  ];

  global.BLISSFUL_INGREDIENT_PROCESSES = processes;
  if (typeof module !== 'undefined' && module.exports) module.exports = processes;
})(typeof window !== 'undefined' ? window : globalThis);
