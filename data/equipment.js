;(function (global) {
  const catalog = [
    {
      "token": "oven",
      "name": "Oven",
      "category": "Appliances",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "stovetop",
      "name": "Stovetop",
      "category": "Appliances",
      "everyday": true,
      "specialties": [
        "Rice & Steaming"
      ]
    },
    {
      "token": "broiler",
      "name": "Broiler",
      "category": "Appliances",
      "everyday": true
    },
    {
      "token": "grill",
      "name": "Grill",
      "category": "Appliances",
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "smoker",
      "name": "Smoker",
      "category": "Appliances",
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "microwave",
      "name": "Microwave",
      "category": "Appliances",
      "everyday": true
    },
    {
      "token": "refrigerator",
      "name": "Refrigerator",
      "category": "Appliances",
      "everyday": true
    },
    {
      "token": "freezer",
      "name": "Freezer",
      "category": "Appliances",
      "everyday": true
    },
    {
      "token": "air-fryer",
      "name": "Air Fryer",
      "category": "Small Appliances",
      "everyday": true
    },
    {
      "token": "blender",
      "name": "Blender",
      "category": "Small Appliances",
      "everyday": true,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "espresso-machine",
      "name": "Espresso Machine",
      "category": "Small Appliances",
      "everyday": false
    },
    {
      "token": "food-processor",
      "name": "Food Processor",
      "category": "Small Appliances",
      "everyday": true,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "hand-mixer",
      "name": "Hand Mixer",
      "category": "Small Appliances",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "ice-cream-maker",
      "name": "Ice Cream Maker",
      "category": "Small Appliances",
      "everyday": false
    },
    {
      "token": "immersion-blender",
      "name": "Immersion Blender",
      "category": "Small Appliances",
      "everyday": true,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "panini-press",
      "name": "Panini Press",
      "category": "Small Appliances",
      "everyday": false
    },
    {
      "token": "slow-cooker",
      "name": "Slow Cooker",
      "category": "Small Appliances",
      "everyday": true
    },
    {
      "token": "stand-mixer",
      "name": "Stand Mixer",
      "category": "Small Appliances",
      "everyday": false,
      "specialties": [
        "Baking & Bread",
        "Pasta & Dough"
      ]
    },
    {
      "token": "toaster",
      "name": "Toaster",
      "category": "Small Appliances",
      "everyday": true
    },
    {
      "token": "waffle-iron",
      "name": "Waffle Iron",
      "category": "Small Appliances",
      "everyday": false
    },
    {
      "token": "rice-cooker",
      "name": "Rice Cooker",
      "category": "Small Appliances",
      "everyday": false,
      "specialties": [
        "Rice & Steaming"
      ]
    },
    {
      "token": "pressure-cooker",
      "name": "Pressure Cooker",
      "category": "Small Appliances",
      "aliases": [
        "Electric Pressure Cooker",
        "Stovetop Pressure Cooker"
      ],
      "everyday": false
    },
    {
      "token": "cast-iron-skillet",
      "name": "Cast Iron Skillet",
      "category": "Cookware",
      "aliases": [
        "Cast-Iron Skillet"
      ],
      "everyday": true,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "double-boiler",
      "name": "Double Boiler",
      "category": "Cookware",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "dutch-oven",
      "name": "Dutch Oven",
      "legacyTokens": [
        "dutch-ovens"
      ],
      "category": "Cookware",
      "variants": [
        {
          "id": "dutch-ovens-5-qt",
          "label": "5 qt"
        },
        {
          "id": "dutch-ovens-7-qt",
          "label": "7 qt"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "fondue-pot",
      "name": "Fondue Pot",
      "category": "Cookware",
      "everyday": false
    },
    {
      "token": "griddle",
      "name": "Griddle",
      "category": "Cookware",
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "grill-pan",
      "name": "Grill Pan",
      "category": "Cookware",
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "nonstick-skillet",
      "name": "Nonstick Skillet",
      "category": "Cookware",
      "everyday": true
    },
    {
      "token": "oven-safe-skillet",
      "name": "Oven-Safe Skillet",
      "category": "Cookware",
      "everyday": true
    },
    {
      "token": "saucepan",
      "name": "Saucepan",
      "legacyTokens": [
        "saucepans"
      ],
      "category": "Cookware",
      "variants": [
        {
          "id": "saucepans-1-qt",
          "label": "1 qt"
        },
        {
          "id": "saucepans-2-qt",
          "label": "2 qt"
        },
        {
          "id": "saucepans-3-qt",
          "label": "3 qt"
        }
      ],
      "everyday": true,
      "specialties": [
        "Rice & Steaming",
        "Spices & Sauces"
      ]
    },
    {
      "token": "skillet",
      "name": "Skillet",
      "legacyTokens": [
        "skillets"
      ],
      "category": "Cookware",
      "aliases": [
        "Frying Pan"
      ],
      "variants": [
        {
          "id": "skillets-8-in",
          "label": "8 in"
        },
        {
          "id": "skillets-10-in",
          "label": "10 in"
        },
        {
          "id": "skillets-12-in",
          "label": "12 in"
        }
      ],
      "everyday": true
    },
    {
      "token": "stock-pot",
      "name": "Stock Pot",
      "legacyTokens": [
        "stock-pots",
        "stockpot"
      ],
      "category": "Cookware",
      "aliases": [
        "Stockpot"
      ],
      "variants": [
        {
          "id": "stock-pots-8-qt",
          "label": "8 qt"
        },
        {
          "id": "stock-pots-12-qt",
          "label": "12 qt"
        }
      ],
      "everyday": true,
      "specialties": [
        "Rice & Steaming",
        "Pasta & Dough",
        "Home Preserving"
      ]
    },
    {
      "token": "wok",
      "name": "Wok",
      "category": "Cookware",
      "everyday": false,
      "specialties": [
        "Rice & Steaming"
      ]
    },
    {
      "token": "steamer-basket",
      "name": "Steamer Basket",
      "category": "Cookware",
      "aliases": [
        "Vegetable Steamer Basket",
        "Metal Steamer Basket",
        "Steamer Insert"
      ],
      "everyday": false,
      "specialties": [
        "Rice & Steaming"
      ]
    },
    {
      "token": "bamboo-steamer",
      "name": "Bamboo Steamer",
      "category": "Cookware",
      "aliases": [
        "Bamboo Steamer Basket"
      ],
      "everyday": false,
      "specialties": [
        "Rice & Steaming"
      ]
    },
    {
      "token": "pressure-canner",
      "name": "Pressure Canner",
      "category": "Cookware",
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "water-bath-canner",
      "name": "Water-Bath Canner",
      "category": "Cookware",
      "aliases": [
        "Boiling Water Canner",
        "Water Bath Canner"
      ],
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "baking-dish",
      "name": "Baking Dish",
      "category": "Bakeware",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "baking-sheet",
      "name": "Baking Sheet",
      "category": "Bakeware",
      "aliases": [
        "Baking Sheets",
        "Sheet Pan",
        "Rimmed Baking Sheet",
        "Parchment Lined Tray"
      ],
      "legacyTokens": [
        "baking-sheets",
        "sheet-pan",
        "parchment-lined-tray"
      ],
      "variants": [
        {
          "id": "baking-sheets-quarter",
          "label": "Quarter sheet · 9 × 13 in"
        },
        {
          "id": "baking-sheets-half",
          "label": "Half sheet · 13 × 18 in"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "cake-pans",
      "name": "Cake Pans",
      "category": "Bakeware",
      "aliases": [
        "Cake Pan",
        "Round Cake Pan",
        "Round Cake Pans"
      ],
      "variants": [
        {
          "id": "cake-pans-8-in-round",
          "label": "8 in round"
        },
        {
          "id": "cake-pans-9-in-round",
          "label": "9 in round"
        },
        {
          "id": "cake-pans-9x13",
          "label": "9 × 13 in rectangular"
        }
      ],
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "loaf-pan",
      "name": "Loaf Pan",
      "category": "Bakeware",
      "aliases": [
        "Loaf Pans"
      ],
      "legacyTokens": [
        "loaf-pans"
      ],
      "variants": [
        {
          "id": "loaf-pans-8-5x4-5",
          "label": "8.5 × 4.5 in"
        },
        {
          "id": "loaf-pans-9x5",
          "label": "9 × 5 in"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "muffin-tin",
      "name": "Muffin Tin",
      "category": "Bakeware",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "pie-plate",
      "name": "Pie Plate",
      "category": "Bakeware",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "pizza-stone",
      "name": "Pizza Stone",
      "category": "Bakeware",
      "aliases": [
        "Stone"
      ],
      "everyday": false,
      "specialties": [
        "Pasta & Dough"
      ]
    },
    {
      "token": "ramekins",
      "name": "Ramekins",
      "category": "Bakeware",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "roasting-pan",
      "name": "Roasting Pan",
      "category": "Bakeware",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "springform-pan",
      "name": "Springform Pan",
      "category": "Bakeware",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "tart-pan",
      "name": "Tart Pan",
      "category": "Bakeware",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "wire-rack",
      "name": "Wire Rack",
      "category": "Bakeware",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ],
      "aliases": [
        "Cooling Rack",
        "Wire Cooling Rack"
      ]
    },
    {
      "token": "chef-knife",
      "name": "Chef's Knife",
      "category": "Prep & Measuring",
      "aliases": [
        "Chef Knife"
      ],
      "everyday": true
    },
    {
      "token": "citrus-juicer",
      "name": "Citrus Juicer",
      "category": "Prep & Measuring",
      "everyday": false,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "citrus-zester",
      "name": "Citrus Zester",
      "category": "Prep & Measuring",
      "everyday": true,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "colander",
      "name": "Colander",
      "category": "Prep & Measuring",
      "everyday": true,
      "specialties": [
        "Pasta & Dough"
      ]
    },
    {
      "token": "cutting-board",
      "name": "Cutting Board",
      "category": "Prep & Measuring",
      "everyday": true
    },
    {
      "token": "ice-bath",
      "name": "Ice Bath",
      "category": "Prep & Measuring",
      "everyday": false
    },
    {
      "token": "liquid-measuring-cups",
      "name": "Liquid Measuring Cups",
      "category": "Prep & Measuring",
      "aliases": [
        "Liquid Measuring Cup"
      ],
      "variants": [
        {
          "id": "liquid-measuring-cups-1-cup",
          "label": "1 cup"
        },
        {
          "id": "liquid-measuring-cups-2-cup",
          "label": "2 cup"
        },
        {
          "id": "liquid-measuring-cups-4-cup",
          "label": "4 cup"
        }
      ],
      "everyday": true
    },
    {
      "token": "mandoline",
      "name": "Mandoline",
      "category": "Prep & Measuring",
      "everyday": false
    },
    {
      "token": "measuring-cups",
      "name": "Measuring Cups",
      "category": "Prep & Measuring",
      "aliases": [
        "Measuring Cup",
        "Dry Measuring Cup",
        "Dry Measuring Cups"
      ],
      "variants": [
        {
          "id": "measuring-cups-1-4-cup",
          "label": "1/4 cup"
        },
        {
          "id": "measuring-cups-1-3-cup",
          "label": "1/3 cup"
        },
        {
          "id": "measuring-cups-1-2-cup",
          "label": "1/2 cup"
        },
        {
          "id": "measuring-cups-1-cup",
          "label": "1 cup"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "measuring-spoons",
      "name": "Measuring Spoons",
      "category": "Prep & Measuring",
      "aliases": [
        "Measuring Spoon"
      ],
      "variants": [
        {
          "id": "measuring-spoons-1-4-tsp",
          "label": "1/4 tsp"
        },
        {
          "id": "measuring-spoons-1-2-tsp",
          "label": "1/2 tsp"
        },
        {
          "id": "measuring-spoons-1-tsp",
          "label": "1 tsp"
        },
        {
          "id": "measuring-spoons-1-tbsp",
          "label": "1 tbsp"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "mixing-bowls",
      "name": "Mixing Bowls",
      "category": "Prep & Measuring",
      "aliases": [
        "Mixing Bowl"
      ],
      "variants": [
        {
          "id": "mixing-bowls-small",
          "label": "Small · about 1.5 qt"
        },
        {
          "id": "mixing-bowls-medium",
          "label": "Medium · about 3 qt"
        },
        {
          "id": "mixing-bowls-large",
          "label": "Large · about 5 qt"
        }
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread",
        "Pasta & Dough"
      ]
    },
    {
      "token": "potato-masher",
      "name": "Potato Masher",
      "category": "Prep & Measuring",
      "everyday": true
    },
    {
      "token": "potato-ricer",
      "name": "Potato Ricer",
      "category": "Prep & Measuring",
      "everyday": false
    },
    {
      "token": "rolling-pin",
      "name": "Rolling Pin",
      "category": "Prep & Measuring",
      "everyday": false,
      "specialties": [
        "Baking & Bread",
        "Pasta & Dough"
      ]
    },
    {
      "token": "sharp-knife",
      "name": "Sharp Knife",
      "category": "Prep & Measuring",
      "everyday": true
    },
    {
      "token": "small-bowls",
      "name": "Small Bowls",
      "category": "Prep & Measuring",
      "everyday": true,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "spiralizer",
      "name": "Spiralizer",
      "category": "Prep & Measuring",
      "everyday": false
    },
    {
      "token": "strainer",
      "name": "Strainer",
      "category": "Prep & Measuring",
      "everyday": true,
      "specialties": [
        "Rice & Steaming",
        "Spices & Sauces"
      ],
      "aliases": [
        "Sieve",
        "Fine Mesh Sieve",
        "Fine-Mesh Strainer",
        "Fine Mesh Strainer"
      ]
    },
    {
      "token": "vegetable-peeler",
      "name": "Vegetable Peeler",
      "category": "Prep & Measuring",
      "aliases": [
        "Peeler",
        "Potato Peeler"
      ],
      "everyday": true
    },
    {
      "token": "box-grater",
      "name": "Box Grater",
      "category": "Prep & Measuring",
      "aliases": [
        "Grater",
        "Cheese Grater"
      ],
      "everyday": true
    },
    {
      "token": "paring-knife",
      "name": "Paring Knife",
      "category": "Prep & Measuring",
      "everyday": true
    },
    {
      "token": "bread-knife",
      "name": "Serrated Bread Knife",
      "category": "Prep & Measuring",
      "aliases": [
        "Bread Knife",
        "Serrated Knife"
      ],
      "everyday": true
    },
    {
      "token": "kitchen-scale",
      "name": "Digital Kitchen Scale",
      "category": "Prep & Measuring",
      "aliases": [
        "Kitchen Scale",
        "Food Scale",
        "Digital Scale"
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "bench-scraper",
      "name": "Bench Scraper",
      "category": "Prep & Measuring",
      "aliases": [
        "Bench Knife",
        "Dough Scraper"
      ],
      "everyday": false,
      "specialties": [
        "Baking & Bread",
        "Pasta & Dough"
      ]
    },
    {
      "token": "flour-sifter",
      "name": "Flour Sifter",
      "category": "Prep & Measuring",
      "aliases": [
        "Sifter"
      ],
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "tortilla-press",
      "name": "Tortilla Press",
      "category": "Prep & Measuring",
      "everyday": false,
      "specialties": [
        "Pasta & Dough"
      ]
    },
    {
      "token": "pasta-roller",
      "name": "Pasta Roller",
      "category": "Prep & Measuring",
      "aliases": [
        "Pasta Machine",
        "Manual Pasta Machine"
      ],
      "everyday": false,
      "specialties": [
        "Pasta & Dough"
      ]
    },
    {
      "token": "mortar-and-pestle",
      "name": "Mortar and Pestle",
      "category": "Prep & Measuring",
      "aliases": [
        "Mortar & Pestle"
      ],
      "everyday": false,
      "specialties": [
        "Spices & Sauces"
      ]
    },
    {
      "token": "fryer-thermometer",
      "name": "Fryer Thermometer",
      "category": "Utensils & Tools",
      "everyday": false
    },
    {
      "token": "instant-read-thermometer",
      "name": "Instant-Read Thermometer",
      "category": "Utensils & Tools",
      "everyday": true,
      "specialties": [
        "Grilling & Smoking",
        "Home Preserving"
      ],
      "aliases": [
        "Instant Read Thermometer",
        "Instant Read Food Thermometer"
      ]
    },
    {
      "token": "kitchen-shears",
      "name": "Kitchen Shears",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "kitchen-torch",
      "name": "Kitchen Torch",
      "category": "Utensils & Tools",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "mixing-spoon",
      "name": "Mixing Spoon",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "pastry-brush",
      "name": "Pastry Brush",
      "category": "Utensils & Tools",
      "aliases": [
        "Basting Brush"
      ],
      "everyday": false,
      "specialties": [
        "Baking & Bread",
        "Grilling & Smoking"
      ]
    },
    {
      "token": "piping-bag",
      "name": "Piping Bag",
      "category": "Utensils & Tools",
      "everyday": false,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "pizza-peel",
      "name": "Pizza Peel",
      "category": "Utensils & Tools",
      "everyday": false,
      "specialties": [
        "Pasta & Dough"
      ]
    },
    {
      "token": "skewers",
      "name": "Skewers",
      "category": "Utensils & Tools",
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "slotted-spoon",
      "name": "Slotted Spoon",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "spatula",
      "name": "Spatula",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "spider-strainer",
      "name": "Spider Strainer",
      "category": "Utensils & Tools",
      "everyday": false
    },
    {
      "token": "spoon",
      "name": "Spoon",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "spreader",
      "name": "Spreader",
      "category": "Utensils & Tools",
      "everyday": false
    },
    {
      "token": "tongs",
      "name": "Tongs",
      "category": "Utensils & Tools",
      "everyday": true,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "whisk",
      "name": "Whisk",
      "category": "Utensils & Tools",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "wooden-spoon",
      "name": "Wooden Spoon",
      "category": "Utensils & Tools",
      "everyday": true
    },
    {
      "token": "can-opener",
      "name": "Can Opener",
      "category": "Utensils & Tools",
      "aliases": [
        "Tin Opener"
      ],
      "everyday": true
    },
    {
      "token": "ladle",
      "name": "Ladle",
      "category": "Utensils & Tools",
      "aliases": [
        "Soup Ladle"
      ],
      "everyday": true
    },
    {
      "token": "oven-mitts",
      "name": "Oven Mitts",
      "category": "Utensils & Tools",
      "aliases": [
        "Oven Mitt",
        "Oven Gloves",
        "Oven Glove"
      ],
      "everyday": true
    },
    {
      "token": "pot-holders",
      "name": "Pot Holders",
      "category": "Utensils & Tools",
      "aliases": [
        "Pot Holder",
        "Hot Pad",
        "Hot Pads"
      ],
      "everyday": true
    },
    {
      "token": "rubber-spatula",
      "name": "Flexible Spatula / Bowl Scraper",
      "category": "Utensils & Tools",
      "aliases": [
        "Rubber Spatula",
        "Silicone Spatula",
        "Bowl Scraper",
        "Flexible Spatula"
      ],
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "turner",
      "name": "Flat Turner",
      "category": "Utensils & Tools",
      "aliases": [
        "Turner",
        "Flipper",
        "Flipping Spatula",
        "Pancake Turner"
      ],
      "everyday": true
    },
    {
      "token": "probe-thermometer",
      "name": "Leave-In Probe Thermometer",
      "category": "Utensils & Tools",
      "aliases": [
        "Leave-In Thermometer",
        "Leave In Probe Thermometer",
        "Oven-Safe Probe Thermometer",
        "Grill Probe Thermometer"
      ],
      "everyday": false,
      "specialties": [
        "Grilling & Smoking"
      ]
    },
    {
      "token": "canning-rack",
      "name": "Canning Rack",
      "category": "Utensils & Tools",
      "aliases": [
        "Canning Jar Rack"
      ],
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "jar-lifter",
      "name": "Canning Jar Lifter",
      "category": "Utensils & Tools",
      "aliases": [
        "Jar Lifter",
        "Canning Tongs"
      ],
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "canning-funnel",
      "name": "Canning Funnel",
      "category": "Utensils & Tools",
      "aliases": [
        "Wide-Mouth Canning Funnel",
        "Jar Funnel"
      ],
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "pitcher",
      "name": "Pitcher",
      "category": "Storage & Serving",
      "everyday": true
    },
    {
      "token": "serving-board",
      "name": "Serving Board",
      "category": "Storage & Serving",
      "everyday": false
    },
    {
      "token": "serving-cups",
      "name": "Serving Cups",
      "category": "Storage & Serving",
      "everyday": false
    },
    {
      "token": "serving-glasses",
      "name": "Serving Glasses",
      "category": "Storage & Serving",
      "everyday": false
    },
    {
      "token": "serving-platter",
      "name": "Serving Platter",
      "category": "Storage & Serving",
      "aliases": [
        "Serving Platters"
      ],
      "everyday": false
    },
    {
      "token": "storage-bags",
      "name": "Storage Bags",
      "category": "Storage & Serving",
      "everyday": true
    },
    {
      "token": "storage-container",
      "name": "Storage Container",
      "category": "Storage & Serving",
      "aliases": [
        "Storage Containers"
      ],
      "everyday": true
    },
    {
      "token": "canning-jars",
      "name": "Canning Jars",
      "category": "Storage & Serving",
      "aliases": [
        "Canning Jar",
        "Mason Jar",
        "Mason Jars"
      ],
      "everyday": false,
      "specialties": [
        "Home Preserving"
      ]
    },
    {
      "token": "paper-towels",
      "name": "Paper Towels",
      "category": "Kitchen Supplies",
      "everyday": true
    },
    {
      "token": "parchment-paper",
      "name": "Parchment Paper",
      "category": "Kitchen Supplies",
      "everyday": true,
      "specialties": [
        "Baking & Bread"
      ]
    },
    {
      "token": "toothpicks",
      "name": "Toothpicks",
      "category": "Kitchen Supplies",
      "everyday": false
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = catalog;
  global.BLISSFUL_EQUIPMENT = catalog;
})(typeof window !== 'undefined' ? window : globalThis);
