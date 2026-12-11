// Ingredient dataset is kept in single-line entries grouped by category for easier maintenance.
// Each ingredient includes a slug, display name, category, and descriptive tags for quick filtering.
window.BLISSFUL_INGREDIENTS = [
  // Pasta (generally contains gluten unless specified)
  { slug: 'pasta-spaghetti', name: 'Spaghetti', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-penne', name: 'Penne', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-fusilli', name: 'Fusilli', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-linguine', name: 'Linguine', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-macaroni', name: 'Macaroni', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-egg-noodles', name: 'Egg Noodles', category: 'Pasta', tags: ['Contains Gluten', 'Contains Eggs', 'Vegetarian'] },
  { slug: 'pasta-rice-noodles', name: 'Rice Noodles', category: 'Pasta', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'pasta-chickpea', name: 'Chickpea Pasta', category: 'Pasta', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'pasta-soba-buckwheat', name: 'Soba (Buckwheat)', category: 'Pasta', tags: ['May Contain Gluten', 'Vegetarian'] }, // many soba blends include wheat
  { slug: 'pasta-gluten-free-blend', name: 'Gluten-Free Pasta (corn/rice/quinoa)', category: 'Pasta', tags: ['Gluten-Free', 'Vegetarian'] },
  { slug: 'pasta-farfalle', name: 'Farfalle', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-lasagna-noodles', name: 'Lasagna Noodles', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-orzo', name: 'Orzo', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-ramen', name: 'Ramen Noodles', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-gnocchi', name: 'Potato Gnocchi', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-orecchiette', name: 'Orecchiette', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-shells', name: 'Pasta Shells', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-jumbo-shells', name: 'Jumbo Pasta Shells', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-rigatoni', name: 'Rigatoni', category: 'Pasta', tags: ['Contains Gluten', 'Vegetarian'] },

  // Dairy
  { slug: 'dairy-butter-unsalted', name: 'Butter (Unsalted)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-butter-salted', name: 'Butter (Salted)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cream-heavy', name: 'Heavy Cream', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cream-sour', name: 'Sour Cream', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-milk-whole', name: 'Milk (Whole)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-milk-2', name: 'Milk (2%)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-milk-skim', name: 'Milk (Skim)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-cheddar', name: 'Cheddar', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-mozzarella', name: 'Mozzarella', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-parmesan', name: 'Parmesan', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-yogurt-plain', name: 'Yogurt (Plain)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-ghee', name: 'Ghee', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cream-cheese', name: 'Cream Cheese', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-ricotta', name: 'Ricotta', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-yogurt-greek', name: 'Yogurt (Greek)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-buttermilk', name: 'Buttermilk', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-half-and-half', name: 'Half-and-Half (Cream)', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'], aliases: ['Half and Half'] },
  { slug: 'dairy-cheese-feta', name: 'Feta Cheese', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-monterey-jack', name: 'Monterey Jack Cheese', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cheese-queso-fresco', name: 'Queso Fresco', category: 'Dairy', tags: ['Contains Dairy', 'Vegetarian'] },

  // Dairy Alternatives
  {
    slug: 'alt-milk-almond',
    name: 'Almond Milk',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan', 'Contains Nuts'],
  },
  {
    slug: 'alt-milk-oat',
    name: 'Oat Milk',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-milk-soy',
    name: 'Soy Milk',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan', 'Contains Soy'],
  },
  {
    slug: 'alt-milk-pea',
    name: 'Pea Milk',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-butter-vegan',
    name: 'Vegan Butter',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-cheese-vegan',
    name: 'Vegan Cheese Shreds',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-yogurt-coconut',
    name: 'Coconut Yogurt',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-cream-cashew',
    name: 'Cashew Cream',
    category: 'Dairy Alternative',
    tags: ['Dairy-Free', 'Vegetarian', 'Vegan', 'Contains Nuts'],
  },

  // Meat (raw single-ingredient; suitability tags are general)
  { slug: 'meat-beef-ground-85', name: 'Ground Beef (85% Lean)', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'], aliases: ['Lean Ground Beef', 'Ground Beef'] },
  { slug: 'meat-beef-soup-bones', admissionVersion: 1, name: 'Beef Soup Bones', category: 'Meat', tags: ['Paleo'], aliases: ['Beef Stock Bones', 'Meaty Beef Bones'] },
  { slug: 'meat-beef-steak-ribeye', name: 'Beef Ribeye', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-beef-flank-steak', name: 'Beef Flank Steak', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-beef-sirloin-steak', name: 'Beef Sirloin Steak', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-chicken-breast', name: 'Chicken Breast', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-chicken-thigh', name: 'Chicken Thigh', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-pork-chop', name: 'Pork Chop', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-pork-shoulder', name: 'Pork Shoulder', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-turkey-ground', name: 'Ground Turkey', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-lamb-leg', name: 'Lamb Leg', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-bacon', name: 'Bacon', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-sausage-italian', name: 'Italian Sausage', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-ham', name: 'Ham', category: 'Meat', tags: [] },
  { slug: 'meat-chicken-drumstick', name: 'Chicken Drumsticks', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-chicken-wing', name: 'Chicken Wings', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-turkey-breast', name: 'Turkey Breast', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-turkey-thigh', name: 'Turkey Thighs', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-turkey-drumstick', name: 'Turkey Drumsticks', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-turkey-sausage', name: 'Turkey Sausage', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-venison-steak', name: 'Venison Steak', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-bison-ground', name: 'Ground Bison', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-veal-cutlet', name: 'Veal Cutlet', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-goat-shoulder', name: 'Goat Shoulder', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-duck-breast', name: 'Duck Breast', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-goose-leg', name: 'Goose Leg', category: 'Meat', tags: ['Halal-Friendly', 'Kosher-Friendly', 'Paleo'] },
  { slug: 'meat-chorizo', name: 'Chorizo', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-andouille-sausage', name: 'Andouille Sausage', category: 'Meat', tags: ['Paleo'] },
  { slug: 'meat-salami', name: 'Salami', category: 'Meat', tags: [] },
  { slug: 'meat-prosciutto', name: 'Prosciutto', category: 'Meat', tags: [] },
  { slug: 'meat-pepperoni', name: 'Pepperoni', category: 'Meat', tags: ['Paleo'] },

  // Seafood (included for completeness; mark pescatarian)
  { slug: 'seafood-salmon', name: 'Salmon', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-tuna', name: 'Tuna', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-shrimp', name: 'Shrimp', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-cod', name: 'Cod Fillets', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-scallops', name: 'Sea Scallops', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-mussels', name: 'Mussels', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-crab', name: 'Crab', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-lobster', name: 'Lobster', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-clams', name: 'Clams', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },

  // Herbs
  { slug: 'herb-basil', name: 'Basil', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-cilantro', name: 'Cilantro', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-dill', name: 'Dill', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-mint', name: 'Mint', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-oregano', name: 'Oregano', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-parsley', name: 'Parsley', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-rosemary', name: 'Rosemary', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-thyme', name: 'Thyme', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-chives', name: 'Chives', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-sage', name: 'Sage', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'herb-tarragon', name: 'Tarragon', category: 'Herb', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },

  // Spices
  { slug: 'spice-kosher-salt', name: 'Kosher Salt', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-black-pepper', name: 'Black Pepper', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-cayenne', name: 'Cayenne', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-chili-powder', name: 'Chili Powder', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-cinnamon', name: 'Cinnamon', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-cumin', name: 'Cumin', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-garam-masala', name: 'Garam Masala', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-garlic-powder', name: 'Garlic Powder', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'spice-onion-powder', name: 'Onion Powder', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'spice-cajun-seasoning', name: 'Cajun Seasoning', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-paprika', name: 'Paprika', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-turmeric', name: 'Turmeric', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-ginger-ground', name: 'Ginger (Ground)', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-bay-leaf', name: 'Bay Leaf', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-nutmeg-ground', name: 'Nutmeg (Ground)', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-smoked-paprika', name: 'Paprika (Smoked)', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-clove-ground', name: 'Cloves (Ground)', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-matcha-powder', name: 'Matcha Powder', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-instant-espresso', name: 'Instant Espresso Powder', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-taco-seasoning', name: 'Taco Seasoning', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'spice-lavender', name: 'Culinary Lavender', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-nutmeg-whole', name: 'Whole Nutmeg', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'spice-caraway-seed', name: 'Caraway Seeds', category: 'Spice', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },

  // Vegetables
  { slug: 'veg-asparagus', name: 'Asparagus', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-bell-pepper-red', name: 'Bell Pepper (Red)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade', 'Low-FODMAP'] },
  { slug: 'veg-bell-pepper', name: 'Bell Pepper', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'veg-broccoli', name: 'Broccoli', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-carrot', name: 'Carrot', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-cauliflower', name: 'Cauliflower', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-celery', name: 'Celery', category: 'Vegetable', tags: ['Contains Celery', 'Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-arugula-baby', name: 'Baby Arugula', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-corn', name: 'Corn', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-coleslaw-mix', name: 'Coleslaw Mix', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-cucumber', name: 'Cucumber', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-eggplant', name: 'Eggplant', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'veg-garlic', name: 'Garlic', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'veg-green-beans', name: 'Green Beans', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-kale', name: 'Kale', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-lettuce-romaine', name: 'Romaine Lettuce', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-mushroom-button', name: 'Button Mushroom', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-mushroom', name: 'Mushrooms', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-onion-yellow', name: 'Onion (Yellow)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'veg-pea-frozen', name: 'Peas (Frozen)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-potato-russet', name: 'Potato (Russet)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade', 'Low-FODMAP'] },
  { slug: 'veg-radish', name: 'Radishes', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-spinach', name: 'Spinach', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-sweet-potato', name: 'Sweet Potato', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-tomato-roma', name: 'Tomato (Roma)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'veg-zucchini', name: 'Zucchini', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'veg-pimento', name: 'Pimento Peppers', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },
  { slug: 'veg-artichoke', name: 'Artichoke Hearts', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-brussels-sprouts', name: 'Brussels Sprouts', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-cabbage-green', name: 'Green Cabbage', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-onion-red', name: 'Onion (Red)', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'veg-shallot', name: 'Shallot', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'veg-bok-choy', name: 'Bok Choy', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'veg-scallion', name: 'Scallions', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Allium'] },
  { slug: 'veg-jalapeno', name: 'Jalapeño Pepper', category: 'Vegetable', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Nightshade'] },

  // Fruits
  { slug: 'fruit-apple', name: 'Apple', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-avocado', name: 'Avocado', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-banana', name: 'Banana', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-blueberry', name: 'Blueberries', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-grapes', name: 'Grapes', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-lemon', name: 'Lemon', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-lime', name: 'Lime', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-orange', name: 'Orange', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-strawberry', name: 'Strawberries', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian', 'Low-FODMAP'] },
  { slug: 'fruit-pineapple', name: 'Pineapple', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-mango', name: 'Mango', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-peach', name: 'Peach', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-dried-cranberries', name: 'Dried Cranberries', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-raisins', name: 'Raisins', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },
  { slug: 'fruit-mixed-berries', name: 'Mixed Berries', category: 'Fruit', tags: ['Gluten-Free', 'Vegan', 'Vegetarian'] },

  // Nuts & Seeds
  { slug: 'nut-almond', name: 'Almonds', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-cashew', name: 'Cashews', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-peanut', name: 'Peanuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-pistachio', name: 'Pistachios', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'seed-chia', name: 'Chia Seeds', category: 'Nut/Seed', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'seed-flax', name: 'Flaxseed', category: 'Nut/Seed', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'seed-pumpkin', name: 'Pumpkin Seeds (Pepitas)', category: 'Nut/Seed', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'seed-sesame', name: 'Sesame Seeds', category: 'Nut/Seed', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Sesame'] },
  { slug: 'seed-sunflower', name: 'Sunflower Seeds', category: 'Nut/Seed', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-walnut', name: 'Walnuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-pecan', name: 'Pecans', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-hazelnut', name: 'Hazelnuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-macadamia', name: 'Macadamia Nuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nut-brazil', name: 'Brazil Nuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'seed-pine-nut', name: 'Pine Nuts', category: 'Nut/Seed', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Grains & Cereals
  { slug: 'grain-barley', name: 'Barley', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-bulgur', name: 'Bulgur', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-cornmeal', name: 'Cornmeal', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-farro', name: 'Farro', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-oats', name: 'Oats (standard)', category: 'Grain', tags: ['May Contain Gluten', 'Vegetarian', 'Vegan'] }, // cross-contact unless certified GF
  { slug: 'grain-oats-gf', name: 'Oats (Certified GF)', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-quinoa', name: 'Quinoa', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-rice-basmati', name: 'Rice (Basmati)', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Low-FODMAP'] },
  { slug: 'grain-rice-brown', name: 'Rice (Brown)', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-rice-cooked', name: 'Cooked Rice', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-wheat-flour-ap', name: 'Wheat Flour (All-Purpose)', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-couscous', name: 'Couscous', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-millet', name: 'Millet', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-polenta', name: 'Polenta', category: 'Grain', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-granola', name: 'Granola', category: 'Grain', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-tortilla-strips', name: 'Tortilla Strips', category: 'Grain', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },

  // Legumes & Plant Proteins
  { slug: 'legume-black-beans', name: 'Black Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-chickpea', name: 'Chickpeas', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-edamame', name: 'Edamame', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'legume-kidney-beans', name: 'Kidney Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-lentil-brown', name: 'Lentils (Brown)', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-peanut', name: 'Peanuts (Legume)', category: 'Legume', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-pinto-beans', name: 'Pinto Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-navy-beans', name: 'Navy Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-split-peas', name: 'Split Peas', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-cannellini-beans', name: 'Cannellini Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-great-northern-beans', name: 'Great Northern Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-black-eyed-peas', name: 'Black-Eyed Peas', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-lentil-red', name: 'Lentils (Red)', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-lima-beans', name: 'Lima Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-butter-beans', name: 'Butter Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-refried-beans', name: 'Refried Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-adzuki-beans', name: 'Adzuki Beans', category: 'Legume', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-tofu-extra-firm', name: 'Tofu (Extra-Firm)', category: 'Plant Protein', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'legume-tempeh', name: 'Tempeh', category: 'Plant Protein', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'legume-textured-vegetable-protein', name: 'Textured Vegetable Protein (TVP)', category: 'Plant Protein', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'legume-chickpea-flour', name: 'Chickpea Flour', category: 'Plant Protein', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Oils & Fats
  { slug: 'oil-avocado', name: 'Avocado Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-canola', name: 'Canola Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-coconut', name: 'Coconut Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-olive-extra-virgin', name: 'Olive Oil (Extra Virgin)', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-sesame', name: 'Sesame Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Sesame'] },
  { slug: 'fat-lard', name: 'Lard', category: 'Oil/Fat', tags: ['Gluten-Free', 'Paleo'] },
  { slug: 'oil-grapeseed', name: 'Grapeseed Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-peanut', name: 'Peanut Oil', category: 'Oil/Fat', tags: ['Contains Nuts', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-clarified-butter', name: 'Clarified Butter', category: 'Oil/Fat', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'oil-vegetable', name: 'Vegetable Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-sunflower', name: 'Sunflower Oil', category: 'Oil/Fat', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Sweeteners
  { slug: 'sweetener-brown-sugar', name: 'Brown Sugar', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'], aliases: ["Light Brown Sugar"] },
  { slug: 'sweetener-honey', name: 'Honey', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian'] }, // not vegan
  { slug: 'sweetener-maple-syrup', name: 'Maple Syrup', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-white-sugar', name: 'White Sugar', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'], aliases: ["White Granulated Sugar", "Granulated Sugar"] },
  { slug: 'sweetener-agave-nectar', name: 'Agave Nectar', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-coconut-sugar', name: 'Coconut Sugar', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-date-syrup', name: 'Date Syrup', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-molasses', name: 'Molasses', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-powdered-sugar', name: 'Powdered Sugar', category: 'Sweetener', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'], aliases: ["Confectioners Sugar", "Confectioner's Sugar", "Confectioners’ Sugar", "Icing Sugar", "Powdered Confectioners Sugar"] },

  // Baking
  { slug: 'baking-baking-powder', name: 'Baking Powder', category: 'Baking', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] }, // *many are GF; check brand
  { slug: 'baking-baking-soda', name: 'Baking Soda', category: 'Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baking-cocoa-powder', name: 'Cocoa Powder', category: 'Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baking-cornstarch', name: 'Cornstarch', category: 'Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Low-FODMAP'] },
  { slug: 'baking-egg', name: 'Eggs', category: 'Baking', tags: ['Contains Eggs'] },
  { slug: 'baking-sprinkles', name: 'Sprinkles', category: 'Baking', tags: ['Vegetarian'] },

  // Baking Alternatives
  {
    slug: 'alt-egg-flax',
    name: 'Flax Egg (1 tbsp ground flax + water)',
    category: 'Baking Alternative',
    tags: ['Egg-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-egg-chia',
    name: 'Chia Egg',
    category: 'Baking Alternative',
    tags: ['Egg-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-egg-applesauce',
    name: 'Unsweetened Applesauce (Egg Substitute)',
    category: 'Baking Alternative',
    tags: ['Egg-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-egg-aquafaba',
    name: 'Aquafaba (Whipped Chickpea Brine)',
    category: 'Baking Alternative',
    tags: ['Egg-Free', 'Vegetarian', 'Vegan', 'Legume'],
  },
  {
    slug: 'alt-flour-almond',
    name: 'Almond Flour',
    category: 'Baking Alternative',
    tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Nuts'],
  },
  {
    slug: 'alt-flour-coconut',
    name: 'Coconut Flour',
    category: 'Baking Alternative',
    tags: ['Gluten-Free', 'Vegetarian', 'Vegan'],
  },
  {
    slug: 'alt-flour-cassava',
    name: 'Cassava Flour',
    category: 'Baking Alternative',
    tags: ['Gluten-Free', 'Vegetarian', 'Vegan'],
  },
  { slug: 'baking-yeast-active-dry', name: 'Yeast (Active Dry)', category: 'Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baking-vanilla-extract', name: 'Vanilla Extract', category: 'Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baking-chocolate-chips', name: 'Chocolate Chips', category: 'Baking', tags: ['Contains Dairy', 'Vegetarian'] }, // many contain dairy
  { slug: 'baking-pie-crust', name: 'Pie Crust (Ready-Made)', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-panko-breadcrumbs', name: 'Panko Breadcrumbs', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-pizza-dough', name: 'Pizza Dough', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-brioche-buns', name: 'Brioche Buns', category: 'Baking', tags: ['Contains Gluten', 'Contains Dairy', 'Contains Eggs'] },
  { slug: 'baking-ciabatta-rolls', name: 'Ciabatta Rolls', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-biscuit-dough', name: 'Biscuit Dough (Refrigerated)', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-graham-crumbs', name: 'Graham Cracker Crumbs', category: 'Baking', tags: ['Contains Gluten'] },
  { slug: 'baking-mini-marshmallows', name: 'Mini Marshmallows', category: 'Baking', tags: ['Contains Gelatin'] },

  // Condiments & Sauces
  { slug: 'condiment-apple-cider-vinegar', name: 'Apple Cider Vinegar', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Low-FODMAP'] },
  { slug: 'condiment-balsamic-vinegar', name: 'Balsamic Vinegar', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-dijon-mustard', name: 'Dijon Mustard', category: 'Condiment/Sauce', tags: ['Contains Mustard', 'Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-ketchup', name: 'Ketchup', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-mayonnaise', name: 'Mayonnaise', category: 'Condiment/Sauce', tags: ['Contains Eggs', 'Gluten-Free*', 'Vegetarian'] },
  {
    slug: 'condiment-coconut-aminos',
    name: 'Coconut Aminos',
    category: 'Condiment/Sauce',
    tags: ['Gluten-Free', 'Soy-Free', 'Vegetarian', 'Vegan'],
  },
  { slug: 'condiment-soy-sauce', name: 'Soy Sauce', category: 'Condiment/Sauce', tags: ['Contains Soy', 'Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-tamari-gf', name: 'Tamari (GF)', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Contains Soy', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-wasabi-paste', name: 'Wasabi Paste', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-sriracha', name: 'Sriracha', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-hot-sauce', name: 'Hot Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-worcestershire', name: 'Worcestershire Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Contains Fish*', 'Vegetarian*'] }, // many contain anchovy; some are veg/GF
  { slug: 'condiment-fish-sauce', name: 'Fish Sauce', category: 'Condiment/Sauce', tags: ['Contains Fish', 'Gluten-Free*'] },
  { slug: 'condiment-oyster-sauce', name: 'Oyster Sauce', category: 'Condiment/Sauce', tags: ['Contains Shellfish', 'Contains Gluten'] },
  { slug: 'condiment-bbq-sauce', name: 'Barbecue Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-tahini', name: 'Tahini', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Sesame'] },
  { slug: 'condiment-hoisin-sauce', name: 'Hoisin Sauce', category: 'Condiment/Sauce', tags: ['Contains Gluten', 'Contains Soy', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-teriyaki-sauce', name: 'Teriyaki Sauce', category: 'Condiment/Sauce', tags: ['Contains Gluten', 'Contains Soy', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-chipotle-in-adobo', name: 'Chipotle in Adobo', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-mirin', name: 'Mirin', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-salsa', name: 'Salsa', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-salsa-verde', name: 'Salsa Verde', category: 'Condiment/Sauce', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-gochujang', name: 'Gochujang', category: 'Condiment/Sauce', tags: ['Contains Gluten', 'Contains Soy', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-pico-de-gallo', name: 'Pico de Gallo', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-caesar-dressing', name: 'Caesar Dressing', category: 'Condiment/Sauce', tags: ['Contains Dairy', 'Contains Eggs', 'Contains Fish', 'Gluten-Free*'] },
  { slug: 'condiment-ranch-dressing', name: 'Ranch Dressing', category: 'Condiment/Sauce', tags: ['Contains Dairy', 'Contains Eggs', 'Gluten-Free*'] },
  { slug: 'condiment-hummus', name: 'Hummus', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-capers', name: 'Capers', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sauce-classic-roux', name: 'Classic Roux (Butter & Flour)', category: 'Condiment/Sauce', tags: ['Contains Gluten', 'Contains Dairy', 'Vegetarian'] },
  { slug: 'sauce-alfredo', name: 'Creamy Alfredo Sauce', category: 'Condiment/Sauce', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'sauce-marinara', name: 'Marinara Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'sauce-bechamel', name: 'Béchamel Sauce', category: 'Condiment/Sauce', tags: ['Contains Gluten', 'Contains Dairy', 'Vegetarian'] },
  { slug: 'sauce-vodka', name: 'Vodka Sauce', category: 'Condiment/Sauce', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'sauce-pesto-genovese', name: 'Basil Pesto Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Contains Nuts'] },
  { slug: 'sauce-arrabbiata', name: 'Spicy Arrabbiata Sauce', category: 'Condiment/Sauce', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },

  // Beverages (common cooking uses: deglazing, marinades)
  { slug: 'bev-chicken-stock', name: 'Chicken Stock', category: 'Beverage', tags: ['May Contain Celery', 'Gluten-Free*', 'Stock'] },
  { slug: 'bev-vegetable-stock', name: 'Vegetable Stock', category: 'Beverage', tags: ['May Contain Celery', 'Gluten-Free*', 'Vegetarian', 'Vegan', 'Stock'] },
  { slug: 'bev-red-wine', name: 'Red Wine', category: 'Beverage', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'bev-white-wine', name: 'White Wine', category: 'Beverage', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'bev-beer', name: 'Beer (Standard)', category: 'Beverage', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'bev-beef-stock', name: 'Beef Stock', category: 'Beverage', tags: ['May Contain Celery', 'Gluten-Free*', 'Stock'] },
  { slug: 'bev-seafood-stock', name: 'Seafood Stock', category: 'Beverage', tags: ['Gluten-Free*', 'Pescatarian', 'Stock'] },
  { slug: 'bev-turkey-stock', name: 'Turkey Stock', category: 'Beverage', tags: ['May Contain Celery', 'Gluten-Free*', 'Stock'] },
  { slug: 'bev-bone-broth', name: 'Bone Broth', category: 'Beverage', tags: ['Gluten-Free*', 'Stock', 'Paleo'] },
  { slug: 'bev-mushroom-stock', name: 'Mushroom Stock', category: 'Beverage', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Stock'] },
  { slug: 'bev-chicken-bouillon', name: 'Chicken Bouillon', category: 'Beverage', tags: ['Gluten-Free*', 'Stock', 'Bouillon'] },
  { slug: 'bev-beef-bouillon', name: 'Beef Bouillon', category: 'Beverage', tags: ['Gluten-Free*', 'Stock', 'Bouillon'] },
  { slug: 'bev-vegetable-bouillon', name: 'Vegetable Bouillon', category: 'Beverage', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Stock', 'Bouillon'] },
  { slug: 'bev-coconut-water', name: 'Coconut Water', category: 'Beverage', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'bev-coconut-milk', name: 'Coconut Milk', category: 'Beverage', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'bev-sparkling-water', name: 'Sparkling Water', category: 'Beverage', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Baked Goods & Doughs (additional pantry items)
  { slug: 'baked-challah-bread', name: 'Challah Bread', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-sourdough-starter', name: 'Sourdough Starter', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-pita-whole-wheat', name: 'Whole Wheat Pita', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-naan-flatbread', name: 'Naan Flatbread', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-rye-sandwich-bread', name: 'Rye Sandwich Bread', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-lavash-bread', name: 'Lavash Bread', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-pretzel-dough', name: 'Pretzel Dough', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-arepa-dough', name: 'Arepa Dough', category: 'Baked Goods & Doughs', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baked-soda-bread', name: 'Soda Bread Loaf', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-phyllo-dough', name: 'Phyllo Dough Sheets', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-puff-pastry', name: 'Puff Pastry Sheets', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Contains Dairy', 'Vegetarian'] },
  { slug: 'baked-fresh-pasta-dough', name: 'Fresh Pasta Dough', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Contains Eggs', 'Vegetarian'] },
  { slug: 'baked-whole-wheat-pizza-dough', name: 'Whole Wheat Pizza Dough', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-gluten-free-pizza-dough', name: 'Gluten-Free Pizza Dough', category: 'Baked Goods & Doughs', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'baked-empanada-dough', name: 'Empanada Dough Discs', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-dumpling-wrappers', name: 'Dumpling Wrappers', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-bao-dough', name: 'Bao Dough', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'baked-crackers', name: 'Crackers', category: 'Baked Goods & Doughs', tags: ['Contains Gluten', 'Vegetarian'] },

  // Beverages & Mixers (non-stock)
  { slug: 'mix-tonic-water', name: 'Tonic Water', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-ginger-beer', name: 'Ginger Beer', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-cold-brew-coffee', name: 'Cold Brew Coffee', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-sparkling-lemonade', name: 'Sparkling Lemonade', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-pomegranate-juice', name: 'Pomegranate Juice', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-tamarind-agua-fresca', name: 'Tamarind Agua Fresca', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-thai-iced-tea', name: 'Thai Iced Tea', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian'] },
  { slug: 'mix-kombucha', name: 'Kombucha Drink', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-hibiscus-iced-tea', name: 'Hibiscus Iced Tea', category: 'Beverages & Mixers', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mix-horchata', name: 'Horchata Beverage', category: 'Beverages & Mixers', tags: ['Gluten-Free*', 'Vegetarian'] },

  // Cheeses (expanded selection)
  { slug: 'cheese-goat-crumbles', name: 'Goat Cheese Crumbles', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-camembert', name: 'Camembert Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-gouda', name: 'Gouda Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-havarti', name: 'Havarti Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-manchego', name: 'Manchego Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-halloumi', name: 'Halloumi Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-paneer', name: 'Paneer Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-gorgonzola', name: 'Gorgonzola Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-raclette', name: 'Raclette Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'cheese-emmental', name: 'Emmental Cheese', category: 'Cheese', tags: ['Contains Dairy', 'Vegetarian'] },

  // Condiments & Spreads
  { slug: 'condiment-sambal-oelek', name: 'Sambal Oelek', category: 'Condiments & Spreads', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-lemon-aioli', name: 'Lemon Aioli', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Contains Eggs', 'Vegetarian'] },
  { slug: 'condiment-mango-chutney', name: 'Mango Chutney', category: 'Condiments & Spreads', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-peanut-satay', name: 'Peanut Satay Sauce', category: 'Condiments & Spreads', tags: ['Gluten-Free*', 'Vegetarian*'] },
  { slug: 'condiment-roasted-garlic-spread', name: 'Roasted Garlic Spread', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Allium'] },
  { slug: 'condiment-salsa-macha', name: 'Salsa Macha', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'condiment-tamarind-chutney', name: 'Tamarind Chutney', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-chimichurri', name: 'Chimichurri Sauce', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'condiment-pepper-jelly', name: 'Pepper Jelly', category: 'Condiments & Spreads', tags: ['Gluten-Free*', 'Vegetarian'] },
  { slug: 'condiment-sunflower-seed-butter', name: 'Sunflower Seed Butter', category: 'Condiments & Spreads', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Sesame*'] },

  // Dairy & Refrigerated (non-cheese)
  { slug: 'dairy-clotted-cream', name: 'Clotted Cream', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-skyr', name: 'Skyr Yogurt', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-kefir', name: 'Kefir Drink', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-powdered-milk', name: 'Powdered Milk', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-lactose-free-milk', name: 'Lactose-Free Milk', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-goat-milk', name: 'Goat Milk', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-whipping-cream', name: 'Whipping Cream', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-cottage-cheese', name: 'Cottage Cheese', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-creme-fraiche', name: 'Crème Fraîche', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },
  { slug: 'dairy-quark', name: 'Quark Cheese', category: 'Dairy & Refrigerated', tags: ['Contains Dairy', 'Vegetarian'] },

  // Dried Fruits
  { slug: 'dried-cherries', name: 'Dried Cherries', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-figs', name: 'Dried Figs', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-mango', name: 'Dried Mango Slices', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-apple-rings', name: 'Dried Apple Rings', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-blueberries', name: 'Dried Blueberries', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-strawberries', name: 'Dried Strawberries', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-pineapple', name: 'Dried Pineapple Rings', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-pear-slices', name: 'Dried Pear Slices', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-papaya', name: 'Dried Papaya Spears', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'dried-currants', name: 'Dried Currants', category: 'Dried Fruits', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Fermented & Pickled
  { slug: 'fermented-curtido', name: 'Curtido Slaw', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fermented-pickled-cabbage', name: 'Pickled Cabbage', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fermented-pickled-serrano', name: 'Pickled Serrano Peppers', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'fermented-pickled-pearls', name: 'Pickled Pearl Onions', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Allium'] },
  { slug: 'fermented-pickled-ginger', name: 'Pickled Ginger', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fermented-doenjang', name: 'Doenjang Paste', category: 'Fermented & Pickled', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'fermented-black-garlic', name: 'Black Garlic', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Allium'] },
  { slug: 'fermented-black-beans', name: 'Fermented Black Beans', category: 'Fermented & Pickled', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Contains Soy'] },
  { slug: 'fermented-pickled-beets', name: 'Pickled Beets', category: 'Fermented & Pickled', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fermented-natto', name: 'Natto', category: 'Fermented & Pickled', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Contains Soy'] },

  // Fruits (expanded selection)
  { slug: 'fruit-honeydew', name: 'Honeydew Melon', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-watermelon', name: 'Watermelon', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-papaya', name: 'Papaya', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-kiwi', name: 'Kiwi', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-passion-fruit', name: 'Passion Fruit', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-plum', name: 'Plum', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-lychee', name: 'Lychee', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-grapefruit', name: 'Grapefruit', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-dragon-fruit', name: 'Dragon Fruit', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fruit-persimmon', name: 'Persimmon', category: 'Fruit', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Grains & Cereals
  { slug: 'grain-amaranth', name: 'Amaranth Grain', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-buckwheat-groats', name: 'Buckwheat Groats', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-freekeh', name: 'Freekeh', category: 'Grains & Cereals', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-sorghum', name: 'Sorghum Grain', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-teff', name: 'Teff Grain', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-spelt-berries', name: 'Spelt Berries', category: 'Grains & Cereals', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-fonio', name: 'Fonio Grain', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-black-rice', name: 'Black Rice', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-red-quinoa', name: 'Red Quinoa', category: 'Grains & Cereals', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'grain-kamut', name: 'Kamut Grain', category: 'Grains & Cereals', tags: ['Contains Gluten', 'Vegetarian', 'Vegan'] },

  // Herbs & Aromatics (expanded)
  { slug: 'herb-epazote', name: 'Epazote', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-culantro', name: 'Culantro Leaves', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-kaffir-lime', name: 'Kaffir Lime Leaves', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-curry-leaves', name: 'Curry Leaves', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-lovage', name: 'Lovage', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-marjoram', name: 'Marjoram', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-summer-savory', name: 'Summer Savory', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-fenugreek-leaves', name: 'Fenugreek Leaves', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-chervil', name: 'Chervil', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'herb-sorrel', name: 'Sorrel', category: 'Herbs & Aromatics', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Legumes & Pulses
  { slug: 'legume-borlotti', name: 'Borlotti Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-mung', name: 'Mung Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-fava', name: 'Fava Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-gigante', name: 'Gigante Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-flageolet', name: 'Flageolet Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-pigeon-peas', name: 'Pigeon Peas', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-black-lentils', name: 'Black Lentils', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-yellow-lentils', name: 'Yellow Lentils', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-chana-dal', name: 'Chana Dal', category: 'Legumes & Pulses', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'legume-lupini', name: 'Lupini Beans', category: 'Legumes & Pulses', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan'] },

  // Meat & Poultry (specialty)
  { slug: 'meat-beef-brisket', name: 'Beef Brisket', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-beef-short-rib', name: 'Beef Short Ribs', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-beef-tenderloin', name: 'Beef Tenderloin', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-chicken-livers', name: 'Chicken Livers', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-duck-confit', name: 'Duck Confit', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-pheasant', name: 'Pheasant Breast', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-quail', name: 'Quail Meat', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-rabbit-saddle', name: 'Rabbit Saddle', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-pork-belly', name: 'Pork Belly', category: 'Meat & Poultry', tags: ['Paleo'] },
  { slug: 'meat-cornish-hen', name: 'Cornish Hen', category: 'Meat & Poultry', tags: ['Paleo'] },

  // Mushrooms & Fungi
  { slug: 'mushroom-portobello', name: 'Portobello Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-maitake', name: 'Maitake Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-enoki', name: 'Enoki Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-oyster', name: 'Oyster Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-morel', name: 'Morel Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-porcini', name: 'Porcini Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-king-trumpet', name: 'King Trumpet Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-beech', name: 'Beech Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-black-trumpet', name: 'Black Trumpet Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'mushroom-chanterelle', name: 'Chanterelle Mushrooms', category: 'Mushrooms & Fungi', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Nuts & Seeds
  { slug: 'nuts-cashew-butter', name: 'Cashew Butter', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-hazelnut-meal', name: 'Hazelnut Meal', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-hemp-seeds', name: 'Hemp Seeds', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-nigella-seeds', name: 'Nigella Seeds', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-black-sesame', name: 'Black Sesame Seeds', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Sesame'] },
  { slug: 'nuts-sunflower-butter', name: 'Sunflower Seed Butter (Nut Section)', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-pili', name: 'Pili Nuts', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-hazelnut-butter', name: 'Hazelnut Butter', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Contains Nuts', 'Contains Tree Nuts'] },
  { slug: 'nuts-pumpkin-seed-butter', name: 'Pumpkin Seed Butter', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'nuts-watermelon-seeds', name: 'Watermelon Seeds', category: 'Nuts & Seeds', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Oils & Fats
  { slug: 'oil-walnut', name: 'Walnut Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-hazelnut', name: 'Hazelnut Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-rice-bran', name: 'Rice Bran Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-camelina', name: 'Camelina Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-cottonseed', name: 'Cottonseed Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'oil-palm', name: 'Palm Oil', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'fat-duck', name: 'Duck Fat', category: 'Oils & Fats', tags: ['Gluten-Free', 'Paleo'] },
  { slug: 'fat-beef-tallow', name: 'Beef Tallow', category: 'Oils & Fats', tags: ['Gluten-Free', 'Paleo'] },
  { slug: 'fat-chicken-schmaltz', name: 'Chicken Schmaltz', category: 'Oils & Fats', tags: ['Gluten-Free', 'Paleo'] },
  { slug: 'fat-cocoa-butter', name: 'Cocoa Butter', category: 'Oils & Fats', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Pasta & Noodles (specialty shapes)
  { slug: 'pasta-bucatini', name: 'Bucatini', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-tagliatelle', name: 'Tagliatelle', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-gemelli', name: 'Gemelli', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-cavatappi', name: 'Cavatappi', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-ditalini', name: 'Ditalini', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'pasta-tortellini', name: 'Tortellini', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Contains Dairy', 'Vegetarian'] },
  { slug: 'noodle-udon', name: 'Udon Noodles', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'noodle-glass', name: 'Glass Noodles', category: 'Pasta & Noodles', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'pasta-campanelle', name: 'Campanelle', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },
  { slug: 'noodle-somen', name: 'Somen Noodles', category: 'Pasta & Noodles', tags: ['Contains Gluten', 'Vegetarian'] },

  // Seafood (expanded selection)
  { slug: 'seafood-halibut', name: 'Halibut Fillets', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-swordfish', name: 'Swordfish Steaks', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-sardine-fillets', name: 'Sardine Fillets', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-tilapia', name: 'Tilapia Fillets', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-rainbow-trout', name: 'Rainbow Trout', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-arctic-char', name: 'Arctic Char', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-monkfish', name: 'Monkfish Tail', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-calamari', name: 'Calamari Rings', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free', 'Shellfish'] },
  { slug: 'seafood-octopus', name: 'Octopus Tentacles', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },
  { slug: 'seafood-barramundi', name: 'Barramundi Fillets', category: 'Seafood', tags: ['Pescatarian', 'Gluten-Free'] },

  // Spices & Seasonings (expanded)
  { slug: 'spice-sichuan-peppercorn', name: 'Sichuan Peppercorns', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-sumac', name: 'Sumac Spice', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-zaatar', name: 'Za\'atar Blend', category: 'Spices & Seasonings', tags: ['Gluten-Free*', 'Vegetarian', 'Vegan', 'Sesame'] },
  { slug: 'spice-fenugreek-seed', name: 'Fenugreek Seeds', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-mustard-powder', name: 'Mustard Powder', category: 'Spices & Seasonings', tags: ['Contains Mustard', 'Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-cardamom-pods', name: 'Cardamom Pods', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-aleppo-flakes', name: 'Aleppo Pepper Flakes', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan', 'Nightshade'] },
  { slug: 'spice-black-lime', name: 'Black Lime Powder', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-ajwain', name: 'Ajwain Seeds', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'spice-pink-peppercorn', name: 'Pink Peppercorns', category: 'Spices & Seasonings', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Sweeteners & Baking
  { slug: 'sweetener-brown-rice-syrup', name: 'Brown Rice Syrup', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-date-sugar', name: 'Date Sugar', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-golden-syrup', name: 'Golden Syrup', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-muscovado', name: 'Muscovado Sugar', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-palm-sugar', name: 'Palm Sugar', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-stevia', name: 'Stevia Extract', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-monk-fruit', name: 'Monk Fruit Sweetener', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-meringue-powder', name: 'Meringue Powder', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Contains Eggs', 'Vegetarian'] },
  { slug: 'sweetener-demerara', name: 'Demerara Sugar', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'sweetener-inverted-syrup', name: 'Inverted Sugar Syrup', category: 'Sweeteners & Baking', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },

  // Vegetables (expanded selection)
  { slug: 'veg-beetroot', name: 'Beetroot', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-fennel-bulb', name: 'Fennel Bulb', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-parsnip', name: 'Parsnip', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-turnip', name: 'Turnip', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-swiss-chard', name: 'Swiss Chard', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-romanesco', name: 'Romanesco Broccoli', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-kabocha', name: 'Kabocha Squash', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-celeriac', name: 'Celery Root', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-jicama', name: 'Jicama', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-hearts-of-palm', name: 'Hearts of Palm', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-cauliflower-rice', name: 'Riced Cauliflower', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  { slug: 'veg-mustard-greens', name: 'Mustard Greens', category: 'Vegetable', tags: ['Gluten-Free', 'Vegetarian', 'Vegan'] },
  {
    slug: 'fruit-jackfruit-young',
    name: 'Young Jackfruit (Canned)',
    category: 'Fruit',
    tags: ['Gluten-Free', 'Vegetarian', 'Vegan'],
  },
  {"slug": "baking-cake-flour-substitute", "admissionVersion": 1, "name": "Cake Flour Substitute (AP Flour & Cornstarch)", "category": "Baking", "tags": ["Contains Gluten", "Vegetarian", "Vegan"]},
  {"slug": "condiment-balsamic-vinaigrette", "admissionVersion": 1, "name": "Balsamic Vinaigrette", "category": "Condiment/Sauce", "tags": ["Vegetarian", "Vegan"]},
  {"slug": "spice-dried-basil", "admissionVersion": 1, "name": "Basil (Dried)", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-dried-oregano", "admissionVersion": 1, "name": "Oregano (Dried)", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-dried-parsley", "admissionVersion": 1, "name": "Parsley (Dried)", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-dried-rosemary", "admissionVersion": 1, "name": "Rosemary (Dried)", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-dried-thyme", "admissionVersion": 1, "name": "Thyme (Dried)", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-italian-seasoning", "admissionVersion": 1, "name": "Italian Seasoning", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug": "spice-pumpkin-pie-spice", "admissionVersion": 1, "name": "Pumpkin Pie Spice", "category": "Spice", "tags": ["Gluten-Free", "Vegetarian", "Vegan"]},
  {"slug":"baked-sandwich-bread","admissionVersion":1,"name":"Plain Sandwich Bread","category":"Baked Goods & Doughs","tags":["Contains Gluten"],"aliases":["Sandwich Bread"]},
  {"slug":"baking-breadcrumbs-plain","admissionVersion":1,"name":"Plain Dry Breadcrumbs","category":"Baking","tags":["Contains Gluten"],"aliases":["Plain Bread Crumbs","Dry Breadcrumbs"]},
  {"slug":"grain-oat-flour","admissionVersion":1,"name":"Oat Flour (Standard Oats)","category":"Grain","tags":["May Contain Gluten","Vegetarian","Vegan"],"aliases":["Ground Rolled Oats"]},
  {"slug":"baking-self-rising-flour","admissionVersion":1,"name":"Self-Rising Flour","category":"Baking","tags":["Contains Gluten","Vegetarian","Vegan"],"aliases":["Self-Raising Flour"]},
  {"slug":"spice-table-salt","admissionVersion":1,"name":"Fine Table Salt","category":"Spice","tags":[],"aliases":["Table Salt"]},
  {"slug":"veg-tomato-crushed-canned","admissionVersion":1,"name":"Crushed Tomatoes (Canned)","category":"Vegetable","tags":["Nightshade","Vegetarian","Vegan"],"aliases":["Canned Crushed Tomatoes"]},
  {"slug":"sauce-pizza","admissionVersion":1,"name":"Pizza Sauce","category":"Condiment/Sauce","tags":["Nightshade","Vegetarian","Vegan"],"aliases":["Tomato Pizza Sauce"]},
  {"slug":"sweetener-simple-syrup","admissionVersion":1,"name":"Simple Syrup (1:1)","category":"Sweetener","tags":[],"aliases":["Basic Sugar Syrup"]},
  {"slug":"condiment-lemon-vinaigrette","admissionVersion":1,"name":"Lemon Dijon Vinaigrette","category":"Condiment/Sauce","tags":["Contains Mustard","Vegetarian","Vegan"]},
  {"slug":"spice-dried-sage","admissionVersion":1,"name":"Sage (Dried)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Dried Sage","Rubbed Sage"]},
  {"slug":"spice-dried-marjoram","admissionVersion":1,"name":"Marjoram (Dried)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Dried Marjoram"]},
  {"slug":"spice-poultry-seasoning","admissionVersion":1,"name":"Poultry Seasoning","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Poultry Herb Blend"]},
  {"slug":"spice-fajita-seasoning","admissionVersion":1,"name":"Fajita Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"],"aliases":["Fajita Spice Mix"]},
  {"slug":"baking-vanilla-buttercream","admissionVersion":1,"name":"Vanilla Buttercream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-cream-cheese-frosting","admissionVersion":1,"name":"Cream Cheese Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-vanilla-glaze","admissionVersion":1,"name":"Vanilla Sugar Glaze","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-coriander-ground","admissionVersion":1,"name":"Coriander (Ground)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Ground Coriander"]},
  {"slug":"spice-allspice-ground","admissionVersion":1,"name":"Allspice (Ground)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Ground Allspice"]},
  {"slug":"spice-shawarma-seasoning","admissionVersion":1,"name":"Shawarma Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"spice-ras-el-hanout","admissionVersion":1,"name":"Ras el Hanout","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"spice-jerk-seasoning","admissionVersion":1,"name":"Jerk Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"baking-chocolate-buttercream","admissionVersion":1,"name":"Chocolate Buttercream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-maple-buttercream","admissionVersion":1,"name":"Maple Buttercream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-chocolate-sugar-glaze","admissionVersion":1,"name":"Chocolate Sugar Glaze","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-cardamom-ground","admissionVersion":1,"name":"Cardamom (Ground)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Ground Cardamom"]},
  {"slug":"baking-chocolate-semisweet-milk-soy-free","admissionVersion":1,"name":"Semisweet Baking Chocolate (Milk- and Soy-Free)","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-curry-powder","admissionVersion":1,"name":"Mild Curry Powder","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-greek-seasoning","admissionVersion":1,"name":"Greek-Style Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"baking-chocolate-cream-cheese-frosting","admissionVersion":1,"name":"Chocolate Cream Cheese Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-maple-sugar-glaze","admissionVersion":1,"name":"Maple Sugar Glaze","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-semisweet-ganache","admissionVersion":1,"name":"Semisweet Chocolate Ganache","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"seed-poppy","admissionVersion":1,"name":"Poppy Seeds","category":"Nut/Seed","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-dried-garlic-flakes","admissionVersion":1,"name":"Garlic Flakes (Dried)","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-dried-onion-flakes","admissionVersion":1,"name":"Onion Flakes (Dried)","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-dried-savory","admissionVersion":1,"name":"Savory (Dried)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-egg-whites-pasteurized","admissionVersion":1,"name":"Egg Whites (Pasteurized, Whippable)","category":"Baking","tags":["Contains Eggs","Vegetarian"]},
  {"slug":"fruit-lemon-juice","admissionVersion":1,"name":"Lemon Juice","category":"Fruit","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-creole-seasoning","admissionVersion":1,"name":"Creole Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"spice-everything-bagel-seasoning","admissionVersion":1,"name":"Everything Bagel Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Sesame","Allium"]},
  {"slug":"spice-herbes-de-provence","admissionVersion":1,"name":"Herbes de Provence","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-swiss-meringue-buttercream","admissionVersion":1,"name":"Swiss Meringue Buttercream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-ermine-frosting","admissionVersion":1,"name":"Ermine Frosting","category":"Baking","tags":["Contains Dairy","Contains Gluten","Vegetarian"]},
  {"slug":"baking-lemon-sugar-glaze","admissionVersion":1,"name":"Lemon Sugar Glaze","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"dairy-cheese-mascarpone","admissionVersion":1,"name":"Mascarpone Cheese","category":"Dairy","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"dairy-sweetened-condensed-milk","admissionVersion":1,"name":"Sweetened Condensed Milk","category":"Dairy","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-barbecue-dry-rub","admissionVersion":1,"name":"Sweet Smoky Barbecue Dry Rub","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"spice-blackening-seasoning","admissionVersion":1,"name":"Blackening Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"spice-seasoned-salt","admissionVersion":1,"name":"Seasoned Salt","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"baking-royal-icing","admissionVersion":1,"name":"Royal Icing (Pasteurized Egg White)","category":"Baking","tags":["Contains Eggs","Vegetarian"]},
  {"slug":"baking-russian-buttercream","admissionVersion":1,"name":"Russian Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-mascarpone-whipped-frosting","admissionVersion":1,"name":"Mascarpone-Stabilized Whipped Cream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-star-anise-ground","admissionVersion":1,"name":"Chinese Star Anise (Ground)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-fennel-ground","admissionVersion":1,"name":"Fennel Seed (Ground)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-sichuan-peppercorn-ground","admissionVersion":1,"name":"Sichuan Peppercorn (Ground)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-dill-seed","admissionVersion":1,"name":"Dill Seed","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-crushed-red-pepper","admissionVersion":1,"name":"Crushed Red Pepper Flakes","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"baking-egg-yolks","admissionVersion":1,"name":"Egg Yolks (Separated)","category":"Baking","tags":["Contains Eggs","Vegetarian"]},
  {"slug":"spice-chinese-five-spice","admissionVersion":1,"name":"Chinese Five-Spice Powder","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-montreal-steak-seasoning","admissionVersion":1,"name":"Montreal-Style Steak Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"baking-vanilla-pastry-cream","admissionVersion":1,"name":"Vanilla Pastry Cream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-german-buttercream","admissionVersion":1,"name":"German Buttercream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-diplomat-cream","admissionVersion":1,"name":"Diplomat Cream (Without Gelatin)","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"spice-lemon-peel-dried","admissionVersion":1,"name":"Lemon Peel (Dried)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"dairy-buttermilk-powder","admissionVersion":1,"name":"Buttermilk Powder","category":"Dairy","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-dried-chives","admissionVersion":1,"name":"Chives (Dried)","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-dried-dill","admissionVersion":1,"name":"Dill Weed (Dried)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-lemon-pepper-seasoning","admissionVersion":1,"name":"Lemon Pepper Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-chili-seasoning","admissionVersion":1,"name":"Chili Seasoning Mix","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-ranch-seasoning","admissionVersion":1,"name":"Buttermilk Ranch Seasoning Mix","category":"Spice","tags":["Contains Dairy","Vegetarian","Allium"]},
  {"slug":"baking-lemon-curd","admissionVersion":1,"name":"Lemon Curd","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-chocolate-pastry-cream","admissionVersion":1,"name":"Chocolate Pastry Cream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-salted-caramel-sauce","admissionVersion":1,"name":"Salted Caramel Sauce","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-annatto-ground","admissionVersion":1,"name":"Annatto (Ground)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Ground Annatto","Ground Achiote","Achiote Powder"]},
  {"slug":"baking-cream-of-tartar","admissionVersion":1,"name":"Cream of Tartar","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-egg-yolks-pasteurized","admissionVersion":1,"name":"Egg Yolks (Pasteurized)","category":"Baking","tags":["Contains Eggs","Vegetarian"],"aliases":["Pasteurized Egg Yolks"]},
  {"slug":"baking-marshmallow-creme","admissionVersion":1,"name":"Marshmallow Creme (Egg-Based)","category":"Baking","tags":["Contains Eggs","Vegetarian"],"aliases":["Marshmallow Fluff","Marshmallow Cream","Marshmallow Creme"]},
  {"slug":"spice-adobo-seasoning","admissionVersion":1,"name":"Adobo Seasoning (Dry)","category":"Spice","tags":["Vegetarian","Vegan","Allium"],"aliases":["Adobo Seasoning","Adobo Seco"]},
  {"slug":"spice-sazon-seasoning","admissionVersion":1,"name":"Sazón Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"],"aliases":["Sazon Seasoning","Sazón","Sazon"]},
  {"slug":"spice-baharat","admissionVersion":1,"name":"Baharat","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Lebanese Seven Spice","Baharat Spice Blend"]},
  {"slug":"baking-italian-meringue-buttercream","admissionVersion":1,"name":"Italian Meringue Buttercream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-french-buttercream","admissionVersion":1,"name":"French Buttercream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"baking-marshmallow-frosting","admissionVersion":1,"name":"Marshmallow Frosting","category":"Baking","tags":["Contains Dairy","Contains Eggs","Vegetarian"]},
  {"slug":"spice-fenugreek-ground","admissionVersion":1,"name":"Fenugreek (Ground)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Ground Fenugreek Seed","Fenugreek Powder"]},
  {"slug":"spice-amchur","admissionVersion":1,"name":"Amchur (Dried Mango Powder)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Amchoor","Dry Mango Powder"]},
  {"slug":"baking-gelatin-powder","admissionVersion":1,"name":"Unflavored Powdered Gelatin","category":"Baking","tags":["Contains Gelatin"],"aliases":["Gelatin Powder","Unflavored Gelatin"]},
  {"slug":"baking-vegetable-shortening","admissionVersion":1,"name":"Vegetable Shortening","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"sweetener-light-corn-syrup","admissionVersion":1,"name":"Light Corn Syrup","category":"Sweetener","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-food-grade-glycerin","admissionVersion":1,"name":"Food-Grade Vegetable Glycerin","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Bakers Glycerin","Food Grade Glycerol"]},
  {"slug":"baking-white-chocolate-soy","admissionVersion":1,"name":"White Baking Chocolate (Milk and Soy)","category":"Baking","tags":["Contains Dairy","Contains Soy","Vegetarian"],"aliases":["White Chocolate with Soy Lecithin"]},
  {"slug":"spice-berbere","admissionVersion":1,"name":"Berbere Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"spice-tandoori-masala","admissionVersion":1,"name":"Tandoori Masala","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"spice-jamaican-curry-powder","admissionVersion":1,"name":"Jamaican-Style Curry Powder","category":"Spice","tags":["Vegetarian","Vegan","Contains Mustard","Nightshade"],"aliases":["Jamaican Curry Powder"]},
  {"slug":"baking-marshmallow-fondant","admissionVersion":1,"name":"Marshmallow Fondant","category":"Baking","tags":["Contains Gelatin"]},
  {"slug":"baking-rolled-fondant","admissionVersion":1,"name":"Traditional Rolled Fondant","category":"Baking","tags":["Contains Gelatin"],"aliases":["Rolled Fondant"]},
  {"slug":"baking-white-chocolate-mirror-glaze","admissionVersion":1,"name":"White Chocolate Mirror Glaze","category":"Baking","tags":["Contains Gelatin","Contains Dairy","Contains Soy"],"aliases":["Mirror Glaze"]},
  {"slug":"spice-mustard-seed-yellow","admissionVersion":1,"name":"Yellow Mustard Seeds","category":"Spice","tags":["Vegetarian","Vegan","Contains Mustard"]},
  {"slug":"spice-coriander-seed-whole","admissionVersion":1,"name":"Whole Coriander Seeds","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-allspice-whole","admissionVersion":1,"name":"Whole Allspice Berries","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-black-peppercorn-whole","admissionVersion":1,"name":"Whole Black Peppercorns","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-cloves-whole","admissionVersion":1,"name":"Whole Cloves","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-celery-seed","admissionVersion":1,"name":"Celery Seed","category":"Spice","tags":["Vegetarian","Vegan","Contains Celery"]},
  {"slug":"spice-pickling-spice","admissionVersion":1,"name":"Pickling Spice","category":"Spice","tags":["Vegetarian","Vegan","Contains Mustard","Nightshade"]},
  {"slug":"spice-onion-soup-mix","admissionVersion":1,"name":"Dry Onion Soup Mix","category":"Spice","tags":["Allium","Contains Celery","Nightshade"],"aliases":["Onion Soup Mix"]},
  {"slug":"spice-garlic-herb-bread-seasoning","admissionVersion":1,"name":"Garlic Herb Bread Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"],"aliases":["Garlic Bread Seasoning"]},
  {"slug":"baking-bavarian-cream","admissionVersion":1,"name":"Vanilla Bavarian Cream","category":"Baking","tags":["Contains Dairy","Contains Eggs","Contains Gelatin"],"aliases":["Crème Bavaroise"]},
  {"slug":"baking-chocolate-mousse-filling","admissionVersion":1,"name":"Chocolate Mousse Filling","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-strawberry-pastry-filling","admissionVersion":1,"name":"Strawberry Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Strawberry Cake Filling"]},
  {"slug":"fruit-cherry","admissionVersion":1,"name":"Cherries","category":"Fruit","tags":["Vegetarian","Vegan"],"aliases":["Sweet Cherries","Fresh Cherries"]},
  {"slug":"fruit-raspberry","admissionVersion":1,"name":"Raspberries","category":"Fruit","tags":["Vegetarian","Vegan"],"aliases":["Fresh Raspberries"]},
  {"slug":"fruit-blackberry","admissionVersion":1,"name":"Blackberries","category":"Fruit","tags":["Vegetarian","Vegan"],"aliases":["Fresh Blackberries"]},
  {"slug":"baking-blueberry-pastry-filling","admissionVersion":1,"name":"Blueberry Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Blueberry Cake Filling"]},
  {"slug":"baking-cherry-pastry-filling","admissionVersion":1,"name":"Cherry Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Cherry Cake Filling"]},
  {"slug":"baking-raspberry-pastry-filling","admissionVersion":1,"name":"Raspberry Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Raspberry Cake Filling"]},
  {"slug":"baking-cinnamon-apple-pastry-filling","admissionVersion":1,"name":"Cinnamon Apple Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Cinnamon Apple Cake Filling"]},
  {"slug":"baking-peach-pastry-filling","admissionVersion":1,"name":"Peach Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Peach Cake Filling"]},
  {"slug":"baking-blackberry-pastry-filling","admissionVersion":1,"name":"Blackberry Pastry Filling","category":"Baking","tags":["Vegetarian","Vegan"],"aliases":["Blackberry Cake Filling"]},
  {"slug":"fruit-strawberry-freeze-dried-powder","admissionVersion":1,"name":"Freeze-Dried Strawberry Powder","category":"Fruit","tags":["Vegetarian","Vegan"],"aliases":["Freeze Dried Strawberry Powder"]},
  {"slug":"condiment-peanut-butter-smooth","admissionVersion":1,"name":"Smooth Peanut Butter","category":"Condiment/Sauce","tags":["Vegetarian","Vegan","Contains Peanuts"],"aliases":["Creamy Peanut Butter","Peanut Butter"]},
  {"slug":"spice-celery-seed-ground","admissionVersion":1,"name":"Ground Celery Seed","category":"Spice","tags":["Vegetarian","Vegan","Contains Celery"]},
  {"slug":"spice-breakfast-sausage-seasoning","admissionVersion":1,"name":"Breakfast Sausage Seasoning","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-rotisserie-chicken-seasoning","admissionVersion":1,"name":"Rotisserie Chicken Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Nightshade","Allium"]},
  {"slug":"spice-cheesesteak-seasoning","admissionVersion":1,"name":"Cheesesteak Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-ranch-popcorn-seasoning","admissionVersion":1,"name":"Ranch Popcorn Seasoning","category":"Spice","tags":["Contains Dairy","Vegetarian","Allium"]},
  {"slug":"spice-old-bay-style-seasoning","admissionVersion":1,"name":"Old Bay-Style Seafood Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Contains Celery","Contains Mustard","Nightshade"]},
  {"slug":"spice-salt-free-all-purpose-seasoning","admissionVersion":1,"name":"Salt-Free All-Purpose Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"baking-gelatin-stabilized-whipped-cream","admissionVersion":1,"name":"Gelatin-Stabilized Whipped Cream","category":"Baking","tags":["Contains Dairy","Contains Gelatin"]},
  {"slug":"baking-chocolate-mirror-glaze","admissionVersion":1,"name":"Chocolate Mirror Glaze (Cocoa)","category":"Baking","tags":["Contains Dairy","Contains Gelatin"]},
  {"slug":"baking-strawberry-buttercream","admissionVersion":1,"name":"Strawberry Buttercream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-peanut-butter-frosting","admissionVersion":1,"name":"Peanut Butter Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Peanuts"]},
  {"slug":"baking-cinnamon-roll-cream-cheese-glaze","admissionVersion":1,"name":"Cinnamon Roll Cream Cheese Glaze","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-creme-anglaise","admissionVersion":1,"name":"Crème Anglaise","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"],"aliases":["Creme Anglaise","Vanilla Custard Sauce"]},
  {"slug":"baking-chocolate-sandwich-cookies","admissionVersion":1,"name":"Chocolate Sandwich Cookies (Wheat and Soy)","category":"Baking","tags":["Contains Gluten","Contains Wheat","Contains Soy","Vegetarian"],"aliases":["Chocolate Creme Sandwich Cookies"]},
  {"slug":"baking-coconut-extract","admissionVersion":1,"name":"Coconut Extract","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-burger-seasoning","admissionVersion":1,"name":"Burger Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-meatloaf-seasoning","admissionVersion":1,"name":"Meatloaf Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade","Contains Mustard"]},
  {"slug":"spice-meatball-seasoning","admissionVersion":1,"name":"Italian-Style Meatball Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-french-fry-seasoning","admissionVersion":1,"name":"French Fry Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-lemon-herb-chicken-seasoning","admissionVersion":1,"name":"Lemon Herb Chicken Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-steakhouse-dry-rub","admissionVersion":1,"name":"Steakhouse Dry Rub","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade","Contains Mustard"]},
  {"slug":"baking-chocolate-whipped-cream","admissionVersion":1,"name":"Chocolate Whipped Cream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-salted-caramel-buttercream","admissionVersion":1,"name":"Salted Caramel Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-coffee-buttercream","admissionVersion":1,"name":"Coffee Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-cookies-and-cream-frosting","admissionVersion":1,"name":"Cookies and Cream Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Gluten","Contains Wheat","Contains Soy"]},
  {"slug":"baking-coconut-buttercream","admissionVersion":1,"name":"Coconut Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Coconut"]},
  {"slug":"baking-cream-cheese-cookie-icing","admissionVersion":1,"name":"Cream Cheese Cookie Icing","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"spice-vinegar-powder","admissionVersion":1,"name":"White Vinegar Powder (Corn-Based Carrier)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"sweetener-honey-powder","admissionVersion":1,"name":"Honey Powder (Honey and Cane Sugar)","category":"Sweetener","tags":["Vegetarian"]},
  {"slug":"spice-dried-mint","admissionVersion":1,"name":"Mint (Dried)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-orange-extract","admissionVersion":1,"name":"Orange Extract","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"fruit-raspberry-freeze-dried-powder","admissionVersion":1,"name":"Freeze-Dried Raspberry Powder","category":"Fruit","tags":["Vegetarian","Vegan"]},
  {"slug":"condiment-apricot-preserves","admissionVersion":1,"name":"Apricot Preserves","category":"Condiment/Sauce","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-pectin-powder","admissionVersion":1,"name":"Pure Powdered Pectin (High-Methoxyl)","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-nashville-hot-chicken-seasoning","admissionVersion":1,"name":"Nashville Hot Chicken Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-buffalo-wing-dry-seasoning","admissionVersion":1,"name":"Buffalo Wing Dry Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-mediterranean-herb-seasoning","admissionVersion":1,"name":"Greek-Style Mediterranean Herb Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-pizza-seasoning","admissionVersion":1,"name":"Pizza Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-salt-vinegar-seasoning","admissionVersion":1,"name":"Salt and Vinegar Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-honey-mustard-dry-seasoning","admissionVersion":1,"name":"Honey Mustard Dry Seasoning","category":"Spice","tags":["Vegetarian","Contains Mustard","Allium"]},
  {"slug":"baking-cinnamon-buttercream","admissionVersion":1,"name":"Cinnamon Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-brown-butter-frosting","admissionVersion":1,"name":"Brown Butter Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-orange-buttercream","admissionVersion":1,"name":"Orange Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-raspberry-buttercream","admissionVersion":1,"name":"Raspberry Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-chocolate-fudge-frosting","admissionVersion":1,"name":"Cooked Chocolate Fudge Frosting","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-apricot-pastry-glaze","admissionVersion":1,"name":"Apricot Pastry Glaze","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-neutral-fruit-tart-glaze","admissionVersion":1,"name":"Neutral Fruit Tart Glaze","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"baking-almond-cream-frangipane","admissionVersion":1,"name":"Almond Cream (Frangipane, Unbaked)","category":"Baking","tags":["Vegetarian","Contains Dairy","Contains Eggs","Contains Gluten","Contains Wheat","Contains Nuts","Contains Tree Nuts"]},
  {"slug":"spice-black-salt","admissionVersion":1,"name":"Black Salt (Kala Namak)","category":"Spice","tags":["Vegetarian","Vegan"],"aliases":["Kala Namak"]},
  {"slug":"spice-gochugaru","admissionVersion":1,"name":"Gochugaru (Korean Chile Flakes)","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"spice-sansho-ground","admissionVersion":1,"name":"Ground Sansho Pepper","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-orange-peel-dried","admissionVersion":1,"name":"Orange Peel (Dried)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"seaweed-nori-plain","admissionVersion":1,"name":"Plain Dried Nori Flakes","category":"Vegetable","tags":["Vegetarian","Vegan"],"aliases":["Unseasoned Nori Flakes"]},
  {"slug":"baking-pistachio-paste-pure","admissionVersion":1,"name":"Pure Unsweetened Pistachio Paste","category":"Baking","tags":["Vegetarian","Vegan","Contains Nuts","Contains Tree Nuts"]},
  {"slug":"baking-lemon-extract","admissionVersion":1,"name":"Lemon Extract","category":"Baking","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-harissa-dry-seasoning","admissionVersion":1,"name":"Harissa Dry Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-peri-peri-seasoning","admissionVersion":1,"name":"Peri-Peri Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-chaat-masala","admissionVersion":1,"name":"Chaat Masala","category":"Spice","tags":["Vegetarian","Vegan","Nightshade"]},
  {"slug":"spice-chinese-salt-pepper-seasoning","admissionVersion":1,"name":"Chinese Salt and Pepper Seasoning (Jiao Yan)","category":"Spice","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-shichimi-togarashi","admissionVersion":1,"name":"Shichimi Togarashi (Japanese Seven Spice)","category":"Spice","tags":["Vegetarian","Vegan","Sesame","Nightshade"]},
  {"slug":"spice-korean-bbq-dry-seasoning","admissionVersion":1,"name":"Korean BBQ Dry Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Sesame","Nightshade","Allium"]},
  {"slug":"spice-chimichurri-dry-mix","admissionVersion":1,"name":"Argentine-Style Chimichurri Dry Mix","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"baking-pistachio-buttercream","admissionVersion":1,"name":"Pistachio Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Nuts","Contains Tree Nuts"]},
  {"slug":"baking-lemon-buttercream","admissionVersion":1,"name":"Lemon Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian"]},
  {"slug":"baking-white-chocolate-buttercream","admissionVersion":1,"name":"White Chocolate Buttercream","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Soy"]},
  {"slug":"baking-chocolate-cremeux","admissionVersion":1,"name":"Chocolate Crémeux","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {"slug":"baking-peanut-butter-ganache","admissionVersion":1,"name":"Chocolate Peanut Butter Ganache","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Peanuts"]},
  {"slug":"baking-coconut-pastry-cream","admissionVersion":1,"name":"Coconut Pastry Cream","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs","Contains Coconut"]},
  {"slug":"fruit-orange-juice","admissionVersion":1,"name":"Orange Juice (Unsweetened)","category":"Fruit","tags":["Vegetarian","Vegan"]},
  {"slug":"fruit-lime-juice","admissionVersion":1,"name":"Lime Juice","category":"Fruit","tags":["Vegetarian","Vegan"]},
  {"slug":"fruit-passion-fruit-puree","admissionVersion":1,"name":"Passion Fruit Purée (Unsweetened, Seedless)","category":"Fruit","tags":["Vegetarian","Vegan"]},
  {"slug":"spice-kansas-city-bbq-rub","admissionVersion":1,"name":"Kansas City-Style BBQ Rub","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade","Contains Mustard","Contains Celery"]},
  {"slug":"spice-memphis-bbq-rub","admissionVersion":1,"name":"Memphis-Style BBQ Rub","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-texas-brisket-rub","admissionVersion":1,"name":"Texas-Style Brisket Rub","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"spice-carolina-bbq-rub","admissionVersion":1,"name":"South Carolina-Style Mustard BBQ Rub","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade","Contains Mustard"]},
  {"slug":"spice-blackened-seasoning","admissionVersion":1,"name":"Blackened Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium","Nightshade"]},
  {"slug":"spice-mediterranean-lamb-seasoning","admissionVersion":1,"name":"Mediterranean Lamb Seasoning","category":"Spice","tags":["Vegetarian","Vegan","Allium"]},
  {"slug":"baking-orange-curd","admissionVersion":1,"name":"Orange Curd","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {"slug":"baking-lime-curd","admissionVersion":1,"name":"Lime Curd","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {"slug":"baking-passion-fruit-curd","admissionVersion":1,"name":"Passion Fruit Curd","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {"slug":"baking-raspberry-curd","admissionVersion":1,"name":"Raspberry Curd","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {"slug":"baking-chocolate-hazelnut-ganache","admissionVersion":1,"name":"Chocolate Hazelnut Ganache","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Nuts","Contains Tree Nuts"]},
  {"slug":"baking-white-chocolate-ganache","admissionVersion":1,"name":"White Chocolate Ganache","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Soy"]},
  {"slug":"baking-caramel-pastry-cream","admissionVersion":1,"name":"Caramel Pastry Cream","category":"Baking","tags":["Contains Dairy","Vegetarian","Contains Eggs"]},
  {
    "slug": "spice-brown-gravy-mix",
    "admissionVersion": 1,
    "name": "Brown (Beef) Gravy Mix",
    "category": "Spice",
    "tags": [
      "Dry Mix",
      "Gravy Mix",
      "Contains Celery"
    ],
    "aliases": [
      "Brown Gravy Mix",
      "Beef Gravy Mix"
    ]
  },
  {
    "slug": "spice-chicken-gravy-mix",
    "admissionVersion": 1,
    "name": "Chicken Gravy Mix",
    "category": "Spice",
    "tags": [
      "Dry Mix",
      "Gravy Mix",
      "Contains Celery"
    ],
    "aliases": [
      "Dry Chicken Gravy Mix"
    ]
  },
  {"slug":"bev-chicken-broth","admissionVersion":1,"name":"Chicken Broth","category":"Beverage","tags":["Broth","May Contain Celery"]},
  {"slug":"bev-beef-broth","admissionVersion":1,"name":"Beef Broth","category":"Beverage","tags":["Broth","May Contain Celery"]},
  {"slug":"bev-vegetable-broth","admissionVersion":1,"name":"Vegetable Broth","category":"Beverage","tags":["Broth","May Contain Celery","Vegetarian","Vegan"]},
  {"slug":"bev-chicken-broth-low-sodium","admissionVersion":1,"name":"Low-Sodium Chicken Broth","category":"Beverage","tags":["Broth","May Contain Celery"]},
  {"slug":"bev-turkey-broth","admissionVersion":1,"name":"Turkey Broth","category":"Beverage","tags":["Broth","May Contain Celery"]},
  {
    "slug": "spice-lime-zest-dried",
    "admissionVersion": 1,
    "name": "Lime Zest (Commercially Dried)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-butterscotch-chips-milk-soy",
    "admissionVersion": 1,
    "name": "Butterscotch Baking Chips (Milk and Soy)",
    "category": "Baking",
    "tags": [
      "Contains Dairy",
      "Contains Soy",
      "Vegetarian"
    ]
  },
  {
    "slug": "baking-coconut-flakes-unsweetened",
    "admissionVersion": 1,
    "name": "Unsweetened Dried Coconut Flakes",
    "category": "Baking",
    "tags": [
      "Contains Coconut",
      "Vegetarian",
      "Vegan"
    ],
    "aliases": [
      "Unsweetened Shredded Coconut"
    ]
  },
  {
    "slug": "spice-cinnamon-sugar",
    "admissionVersion": 1,
    "name": "Cinnamon Sugar",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-chai-spice",
    "admissionVersion": 1,
    "name": "Chai Spice Blend",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-gingerbread-spice",
    "admissionVersion": 1,
    "name": "Gingerbread Spice",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-french-onion-dip-seasoning",
    "admissionVersion": 1,
    "name": "French Onion Dip Seasoning (Bouillon-Free)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Dry Mix"
    ]
  },
  {
    "slug": "spice-chili-lime-seasoning",
    "admissionVersion": 1,
    "name": "Chili Lime Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-sweet-heat-bbq-seasoning",
    "admissionVersion": 1,
    "name": "Sweet Heat Barbecue Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-dulce-de-leche",
    "admissionVersion": 1,
    "name": "Dulce de Leche",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-dulce-de-leche-buttercream",
    "admissionVersion": 1,
    "name": "Dulce de Leche Buttercream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-butterscotch-ganache",
    "admissionVersion": 1,
    "name": "Butterscotch Ganache-Style Filling",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Soy"
    ]
  },
  {
    "slug": "baking-butterscotch-pastry-cream",
    "admissionVersion": 1,
    "name": "Butterscotch Pastry Cream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-chocolate-marshmallow-frosting",
    "admissionVersion": 1,
    "name": "Chocolate Marshmallow Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-maple-cream-cheese-frosting",
    "admissionVersion": 1,
    "name": "Maple Cream Cheese Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-toasted-coconut-pastry-filling",
    "admissionVersion": 1,
    "name": "Toasted Coconut Pastry Filling",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs",
      "Contains Coconut"
    ]
  },
  {
    "slug": "dairy-sour-cream-powder",
    "admissionVersion": 1,
    "name": "Sour Cream Powder (Commercially Dried)",
    "category": "Dairy",
    "tags": [
      "Contains Dairy",
      "Vegetarian"
    ]
  },
  {
    "slug": "dairy-cheddar-cheese-powder",
    "admissionVersion": 1,
    "name": "Cheddar Cheese Powder (Commercially Dried)",
    "category": "Dairy",
    "tags": [
      "Contains Dairy",
      "Vegetarian"
    ]
  },
  {
    "slug": "spice-apple-pie-spice",
    "admissionVersion": 1,
    "name": "Apple Pie Spice",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-ginger-forward-pumpkin-spice",
    "admissionVersion": 1,
    "name": "Ginger-Forward Pumpkin Spice",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-no-added-salt-taco-seasoning",
    "admissionVersion": 1,
    "name": "No-Added-Salt Taco Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-dill-pickle-seasoning",
    "admissionVersion": 1,
    "name": "Dill Pickle Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-sour-cream-onion-seasoning",
    "admissionVersion": 1,
    "name": "Sour Cream and Onion Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium"
    ]
  },
  {
    "slug": "spice-cheddar-popcorn-seasoning",
    "admissionVersion": 1,
    "name": "Cheddar Popcorn Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-brown-sugar-buttercream",
    "admissionVersion": 1,
    "name": "Brown Sugar Buttercream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-cinnamon-cream-cheese-frosting",
    "admissionVersion": 1,
    "name": "Cinnamon Cream Cheese Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-strawberry-pastry-cream",
    "admissionVersion": 1,
    "name": "Strawberry Pastry Cream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-lemon-mascarpone-frosting",
    "admissionVersion": 1,
    "name": "Lemon Mascarpone Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-coffee-ganache",
    "admissionVersion": 1,
    "name": "Coffee Ganache",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-parmesan-style-cheese-powder",
    "admissionVersion": 1,
    "name": "Parmesan-Style Cheese Powder (Commercially Dried)",
    "category": "Dairy",
    "tags": [
      "Contains Dairy",
      "Vegetarian"
    ]
  },
  {
    "slug": "spice-jalapeno-powder",
    "admissionVersion": 1,
    "name": "Jalapeño Powder (Commercially Dried)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-porcini-powder",
    "admissionVersion": 1,
    "name": "Porcini Mushroom Powder (Commercially Dried)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-almond-paste-pure",
    "admissionVersion": 1,
    "name": "Pure Unsweetened Almond Paste",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "spice-garlic-parmesan-seasoning",
    "admissionVersion": 1,
    "name": "Garlic Parmesan-Style Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium"
    ]
  },
  {
    "slug": "spice-buffalo-ranch-seasoning",
    "admissionVersion": 1,
    "name": "Buffalo Ranch Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-nacho-cheese-seasoning",
    "admissionVersion": 1,
    "name": "Nacho Cheese Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-jalapeno-cheddar-seasoning",
    "admissionVersion": 1,
    "name": "Jalapeño Cheddar Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-vegetable-dip-seasoning",
    "admissionVersion": 1,
    "name": "Garden Vegetable Dip Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-mushroom-umami-seasoning",
    "admissionVersion": 1,
    "name": "Mushroom Umami Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-everything-ranch-seasoning",
    "admissionVersion": 1,
    "name": "Everything Ranch Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Sesame",
      "Allium"
    ]
  },
  {
    "slug": "spice-mexican-hot-chocolate-spice",
    "admissionVersion": 1,
    "name": "Mexican Hot Chocolate-Inspired Spice",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-peanut-butter-pastry-cream",
    "admissionVersion": 1,
    "name": "Peanut Butter Pastry Cream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs",
      "Contains Peanuts"
    ]
  },
  {
    "slug": "baking-strawberry-cream-cheese-frosting",
    "admissionVersion": 1,
    "name": "Strawberry Cream Cheese Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-raspberry-mascarpone-frosting",
    "admissionVersion": 1,
    "name": "Raspberry Mascarpone Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-pistachio-pastry-cream",
    "admissionVersion": 1,
    "name": "Pistachio Pastry Cream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-almond-buttercream",
    "admissionVersion": 1,
    "name": "Almond Buttercream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-orange-cream-cheese-frosting",
    "admissionVersion": 1,
    "name": "Orange Cream Cheese Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-cookies-and-cream-ganache",
    "admissionVersion": 1,
    "name": "Cookies and Cream Ganache",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Soy"
    ]
  },
  {
    "slug": "spice-chipotle-powder",
    "admissionVersion": 1,
    "name": "Chipotle Chile Powder (Pure Dried)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-malted-milk-powder",
    "admissionVersion": 1,
    "name": "Malted Milk Powder (Milk, Wheat and Barley)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-dark-chocolate-70-milk-soy-free",
    "admissionVersion": 1,
    "name": "Dark Baking Chocolate (70%, Milk- and Soy-Free)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-breakfast-potato-seasoning",
    "admissionVersion": 1,
    "name": "Breakfast Potato Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-greek-gyro-seasoning",
    "admissionVersion": 1,
    "name": "Greek-Style Gyro Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-smoky-chipotle-seasoning",
    "admissionVersion": 1,
    "name": "Smoky Chipotle Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-honey-barbecue-seasoning",
    "admissionVersion": 1,
    "name": "Honey Barbecue Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-hazelnut-buttercream",
    "admissionVersion": 1,
    "name": "Hazelnut Buttercream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-honey-buttercream",
    "admissionVersion": 1,
    "name": "Honey Buttercream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-malted-chocolate-frosting",
    "admissionVersion": 1,
    "name": "Malted Chocolate Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-mocha-cream-cheese-frosting",
    "admissionVersion": 1,
    "name": "Mocha Cream Cheese Frosting",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-banana-pastry-cream",
    "admissionVersion": 1,
    "name": "Banana Pastry Cream",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-lemon-diplomat-cream",
    "admissionVersion": 1,
    "name": "Lemon Diplomat Cream (Without Gelatin)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "baking-dark-chocolate-raspberry-ganache",
    "admissionVersion": 1,
    "name": "Dark Chocolate Raspberry Ganache",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-salted-caramel-ganache",
    "admissionVersion": 1,
    "name": "Salted Caramel Chocolate Ganache",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-vanilla-bean-powder-pure",
    "admissionVersion": 1,
    "name": "Pure Ground Vanilla Bean Powder",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "bev-bourbon-whiskey",
    "admissionVersion": 1,
    "name": "Bourbon Whiskey (Unflavored)",
    "category": "Beverage",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Alcohol"
    ]
  },
  {
    "slug": "spice-brazilian-churrasco-seasoning",
    "admissionVersion": 1,
    "name": "Brazilian Steakhouse-Inspired Churrasco Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-cuban-mojo-dry-seasoning",
    "admissionVersion": 1,
    "name": "Cuban Mojo-Inspired Dry Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-montreal-chicken-seasoning",
    "admissionVersion": 1,
    "name": "Montreal-Style Chicken Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-cajun-seafood-boil-seasoning",
    "admissionVersion": 1,
    "name": "Cajun Seafood Boil Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade",
      "Contains Mustard",
      "Contains Celery"
    ]
  },
  {
    "slug": "spice-roasted-vegetable-seasoning",
    "admissionVersion": 1,
    "name": "Roasted Vegetable Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-mediterranean-fish-seasoning",
    "admissionVersion": 1,
    "name": "Mediterranean Fish Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-french-herb-butter-seasoning",
    "admissionVersion": 1,
    "name": "French-Style Herb Butter Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "dairy-honey-cinnamon-butter",
    "admissionVersion": 1,
    "name": "Honey Cinnamon Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-vanilla-bean-dessert-sauce",
    "admissionVersion": 1,
    "name": "Vanilla Bean Dessert Sauce (Eggless)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-bourbon-caramel-sauce",
    "admissionVersion": 1,
    "name": "Bourbon Caramel Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Alcohol"
    ]
  },
  {
    "slug": "baking-chocolate-caramel-sauce",
    "admissionVersion": 1,
    "name": "Chocolate Caramel Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-raspberry-dessert-sauce",
    "admissionVersion": 1,
    "name": "Raspberry Dessert Sauce (Seedless Coulis)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-blueberry-dessert-sauce",
    "admissionVersion": 1,
    "name": "Blueberry Dessert Sauce (Without Starch)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-chocolate-creme-anglaise",
    "admissionVersion": 1,
    "name": "Chocolate Crème Anglaise",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Eggs"
    ]
  },
  {
    "slug": "spice-spanish-rice-seasoning",
    "admissionVersion": 1,
    "name": "Mexican-Style Spanish Rice Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-mexican-street-corn-seasoning",
    "admissionVersion": 1,
    "name": "Elote-Inspired Mexican Street Corn Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Allium",
      "Nightshade",
      "Contains Dairy"
    ]
  },
  {
    "slug": "spice-southwest-rice-seasoning",
    "admissionVersion": 1,
    "name": "Southwest Chipotle Lime Rice Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-mediterranean-rice-seasoning",
    "admissionVersion": 1,
    "name": "Mediterranean-Style Golden Rice Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-fried-rice-seasoning",
    "admissionVersion": 1,
    "name": "Fried Rice Dry Aromatic Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-lemon-dill-seasoning",
    "admissionVersion": 1,
    "name": "Lemon Dill Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-mushroom-risotto-seasoning",
    "admissionVersion": 1,
    "name": "Porcini and Cheese Risotto Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-garlic-herb-compound-butter",
    "admissionVersion": 1,
    "name": "Garlic Herb Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-steakhouse-compound-butter",
    "admissionVersion": 1,
    "name": "Steakhouse Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Nightshade",
      "Contains Dairy",
      "Contains Mustard"
    ]
  },
  {
    "slug": "dairy-maple-pecan-butter",
    "admissionVersion": 1,
    "name": "Maple Pecan Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-strawberry-dessert-sauce",
    "admissionVersion": 1,
    "name": "Strawberry Dessert Sauce (Without Starch)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-blackberry-coulis",
    "admissionVersion": 1,
    "name": "Blackberry Coulis (Seedless)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-hot-fudge-sauce",
    "admissionVersion": 1,
    "name": "Hot Fudge Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-white-chocolate-dessert-sauce",
    "admissionVersion": 1,
    "name": "White Chocolate Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Soy"
    ]
  },
  {
    "slug": "baking-peanut-butter-dessert-sauce",
    "admissionVersion": 1,
    "name": "Peanut Butter Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Peanuts"
    ]
  },
  {
    "slug": "spice-garlic-butter-rice-seasoning",
    "admissionVersion": 1,
    "name": "Garlic Rice Seasoning (Add Butter)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-lemon-herb-couscous-seasoning",
    "admissionVersion": 1,
    "name": "Lemon Mint Couscous Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-honey-roasted-carrot-seasoning",
    "admissionVersion": 1,
    "name": "Honey Ginger Carrot Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian"
    ]
  },
  {
    "slug": "spice-baked-potato-topping-seasoning",
    "admissionVersion": 1,
    "name": "Loaded Baked Potato Topping Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-brown-sugar-cinnamon-butter",
    "admissionVersion": 1,
    "name": "Brown Sugar Cinnamon Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-orange-honey-butter",
    "admissionVersion": 1,
    "name": "Orange Honey Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-blue-cheese-compound-butter",
    "admissionVersion": 1,
    "name": "Gorgonzola Chive Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-roasted-garlic-compound-butter",
    "admissionVersion": 1,
    "name": "Roasted Garlic Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-cherry-dessert-sauce",
    "admissionVersion": 1,
    "name": "Cherry Dessert Sauce (Without Starch)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-peach-dessert-sauce",
    "admissionVersion": 1,
    "name": "Peach Brown Sugar Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-cinnamon-dessert-sauce",
    "admissionVersion": 1,
    "name": "Cinnamon Vanilla Cream Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-butterscotch-sauce",
    "admissionVersion": 1,
    "name": "Brown Sugar Butterscotch Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "veg-sun-dried-tomato-dry",
    "admissionVersion": 1,
    "name": "Sun-Dried Tomatoes (Dry, Not Oil-Packed)",
    "category": "Vegetable",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ],
    "aliases": [
      "Dry-Packed Sun-Dried Tomatoes"
    ]
  },
  {
    "slug": "spice-biryani-masala",
    "admissionVersion": 1,
    "name": "Biryani-Style Masala",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-kabsa-seasoning",
    "admissionVersion": 1,
    "name": "Kabsa-Style Black Lime Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-jollof-rice-seasoning",
    "admissionVersion": 1,
    "name": "Jollof-Inspired Rice Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-persian-dill-rice-seasoning",
    "admissionVersion": 1,
    "name": "Persian-Style Dill Rice Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-jamaican-rice-and-peas-seasoning",
    "admissionVersion": 1,
    "name": "Jamaican Rice and Peas Aromatic Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-coconut-rice-seasoning",
    "admissionVersion": 1,
    "name": "Coconut Ginger Rice Dry Mix",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Coconut"
    ]
  },
  {
    "slug": "spice-mexican-black-bean-seasoning",
    "admissionVersion": 1,
    "name": "Mexican-Style Black Bean Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "dairy-chipotle-lime-compound-butter",
    "admissionVersion": 1,
    "name": "Chipotle Lime Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Nightshade",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-sun-dried-tomato-compound-butter",
    "admissionVersion": 1,
    "name": "Sun-Dried Tomato Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Nightshade",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-lemon-dill-compound-butter",
    "admissionVersion": 1,
    "name": "Lemon Dill Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-black-garlic-compound-butter",
    "admissionVersion": 1,
    "name": "Black Garlic Compound Butter",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-pineapple-dessert-sauce",
    "admissionVersion": 1,
    "name": "Pineapple Ginger Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-mango-coulis",
    "admissionVersion": 1,
    "name": "Mango Lime Coulis",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-mixed-berry-dessert-sauce",
    "admissionVersion": 1,
    "name": "Mixed Berry Dessert Sauce (Without Starch)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-espresso-dessert-sauce",
    "admissionVersion": 1,
    "name": "Espresso Vanilla Cream Dessert Sauce",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "spice-cumin-seed-whole",
    "admissionVersion": 1,
    "name": "Whole Cumin Seeds",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ],
    "aliases": [
      "Cumin Seeds (Whole)"
    ]
  },
  {
    "slug": "spice-fennel-seed-whole",
    "admissionVersion": 1,
    "name": "Whole Fennel Seeds",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ],
    "aliases": [
      "Fennel Seeds (Whole)"
    ]
  },
  {
    "slug": "spice-panch-phoron",
    "admissionVersion": 1,
    "name": "Panch Phoron (Bengali Five-Seed Blend)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Mustard"
    ]
  },
  {
    "slug": "spice-dukkah",
    "admissionVersion": 1,
    "name": "Egyptian-Style Hazelnut Dukkah",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Sesame",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "spice-gomashio",
    "admissionVersion": 1,
    "name": "Gomashio (Japanese Sesame Salt)",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Sesame"
    ]
  },
  {
    "slug": "condiment-whipped-tahini-feta-spread",
    "admissionVersion": 1,
    "name": "Whipped Tahini Feta Spread",
    "category": "Condiment/Sauce",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Sesame"
    ]
  },
  {
    "slug": "condiment-chocolate-hazelnut-spread",
    "admissionVersion": 1,
    "name": "Chocolate Hazelnut Spread (No Added Dairy)",
    "category": "Condiment/Sauce",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-orange-vanilla-dessert-syrup",
    "admissionVersion": 1,
    "name": "Orange Vanilla Dessert Syrup",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-lemon-ginger-dessert-syrup",
    "admissionVersion": 1,
    "name": "Lemon Ginger Dessert Syrup",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-brown-sugar-pancake-syrup",
    "admissionVersion": 1,
    "name": "Brown Sugar Vanilla Pancake Syrup",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "spice-caraway-cabbage-seasoning",
    "admissionVersion": 1,
    "name": "Caraway Cabbage Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium"
    ]
  },
  {
    "slug": "spice-sumac-onion-finishing-seasoning",
    "admissionVersion": 1,
    "name": "Sumac Onion Finishing Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "spice-mustard-dill-potato-salad-seasoning",
    "admissionVersion": 1,
    "name": "Mustard Dill Potato Salad Seasoning",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Allium",
      "Contains Mustard",
      "Contains Celery"
    ]
  },
  {
    "slug": "dairy-chive-onion-cream-cheese-spread",
    "admissionVersion": 1,
    "name": "Chive Onion Cream Cheese Spread",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy"
    ]
  },
  {
    "slug": "dairy-everything-bagel-cream-cheese-spread",
    "admissionVersion": 1,
    "name": "Everything Bagel Cream Cheese Spread",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Allium",
      "Contains Dairy",
      "Sesame"
    ]
  },
  {
    "slug": "dairy-cranberry-walnut-cream-cheese-spread",
    "admissionVersion": 1,
    "name": "Cranberry Walnut Cream Cheese Spread",
    "category": "Dairy",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-maple-tahini-dessert-drizzle",
    "admissionVersion": 1,
    "name": "Maple Tahini Dessert Drizzle",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Sesame"
    ]
  },
  {
    "slug": "baking-pistachio-cream-dessert-drizzle",
    "admissionVersion": 1,
    "name": "Pistachio Cream Dessert Drizzle",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-maple-candied-pecans",
    "admissionVersion": 1,
    "name": "Maple Candied Pecans",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-cranberry-pistachio-chocolate-bark",
    "admissionVersion": 1,
    "name": "Cranberry Pistachio Dark Chocolate Bark",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "spice-celery-salt",
    "admissionVersion": 1,
    "name": "Celery Salt",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Celery"
    ]
  },
  {
    "slug": "spice-rosemary-lemon-finishing-salt",
    "admissionVersion": 1,
    "name": "Rosemary Lemon Finishing Salt",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-coconut-candy-center",
    "admissionVersion": 1,
    "name": "Coconut Condensed Milk Candy Center",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Coconut",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-peanut-butter-candy-center",
    "admissionVersion": 1,
    "name": "Peanut Butter Candy Center",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Peanuts"
    ]
  },
  {
    "slug": "baking-hazelnut-praline-paste",
    "admissionVersion": 1,
    "name": "Hazelnut Praline Paste",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-chocolate-hazelnut-praline-filling",
    "admissionVersion": 1,
    "name": "Chocolate Hazelnut Praline Candy Filling",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-baked-cinnamon-streusel",
    "admissionVersion": 1,
    "name": "Baked Cinnamon Streusel Crumbs",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-baked-chocolate-crumbs",
    "admissionVersion": 1,
    "name": "Baked Chocolate Dessert Crumbs",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-baked-oat-crumble",
    "admissionVersion": 1,
    "name": "Baked Oat Maple Crumble Topping",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy"
    ]
  },
  {
    "slug": "spice-orange-cardamom-finishing-sugar",
    "admissionVersion": 1,
    "name": "Orange Cardamom Finishing Sugar",
    "category": "Spice",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-buttermilk-pancake-dry-mix",
    "admissionVersion": 1,
    "name": "Buttermilk Pancake Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Dairy",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-cornbread-dry-mix",
    "admissionVersion": 1,
    "name": "Cornbread Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-fudge-brownie-dry-mix",
    "admissionVersion": 1,
    "name": "Fudge Brownie Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-eggless-marzipan",
    "admissionVersion": 1,
    "name": "Eggless Marzipan",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-sweet-black-sesame-paste",
    "admissionVersion": 1,
    "name": "Sweet Black Sesame Confectionery Paste",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Sesame"
    ]
  },
  {
    "slug": "baking-sesame-caramel-crunch",
    "admissionVersion": 1,
    "name": "Sesame Caramel Crunch",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Sesame"
    ]
  },
  {
    "slug": "baking-chocolate-marzipan-candy-center",
    "admissionVersion": 1,
    "name": "Chocolate Marzipan Candy Center",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-muffin-dry-mix",
    "admissionVersion": 1,
    "name": "Basic Sweet Muffin Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-sugar-cookie-dry-mix",
    "admissionVersion": 1,
    "name": "Sugar Cookie Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-chocolate-cake-dry-mix",
    "admissionVersion": 1,
    "name": "Chocolate Cake Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-vanilla-pudding-cook-and-serve-mix",
    "admissionVersion": 1,
    "name": "Vanilla Cook-and-Serve Pudding Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-chocolate-pudding-cook-and-serve-mix",
    "admissionVersion": 1,
    "name": "Chocolate Cook-and-Serve Pudding Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-cornmeal-fish-fry-coating",
    "admissionVersion": 1,
    "name": "Cornmeal Fish Fry Dry Coating",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-tempura-batter-dry-mix",
    "admissionVersion": 1,
    "name": "Tempura Batter Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-italian-herb-panko-coating",
    "admissionVersion": 1,
    "name": "Italian Herb Panko Dry Coating",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Allium"
    ]
  },
  {
    "slug": "baking-buttermilk-biscuit-dry-mix",
    "admissionVersion": 1,
    "name": "Buttermilk Biscuit Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-sweet-scone-dry-mix",
    "admissionVersion": 1,
    "name": "Sweet Cream Scone Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-waffle-dry-mix",
    "admissionVersion": 1,
    "name": "Crisp Waffle Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-cinnamon-graham-crust-dry-mix",
    "admissionVersion": 1,
    "name": "Cinnamon Graham Cracker Crust Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-fruit-juice-gelatin-dessert-dry-base",
    "admissionVersion": 1,
    "name": "Fruit Juice Gelatin Dessert Dry Base",
    "category": "Baking",
    "tags": [
      "Contains Gelatin"
    ]
  },
  {
    "slug": "baking-seasoned-chicken-fry-flour",
    "admissionVersion": 1,
    "name": "Seasoned Chicken Fry Flour Dry Coating",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Allium",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-sesame-panko-coating",
    "admissionVersion": 1,
    "name": "Sesame Panko Dry Coating",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Sesame",
      "Allium"
    ]
  },
  {
    "slug": "baking-coconut-panko-coating",
    "admissionVersion": 1,
    "name": "Coconut Panko Dry Coating",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Coconut"
    ]
  },
  {
    "slug": "baking-pizza-crust-dry-mix",
    "admissionVersion": 1,
    "name": "Pizza Crust Dry Mix (Add Yeast)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-rosemary-focaccia-dry-mix",
    "admissionVersion": 1,
    "name": "Rosemary Focaccia Dry Mix (Add Yeast)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-irish-style-soda-bread-dry-mix",
    "admissionVersion": 1,
    "name": "Irish-Style Soda Bread Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-chocolate-syrup-dry-base",
    "admissionVersion": 1,
    "name": "Chocolate Syrup Dry Base",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-brown-sugar-dessert-sauce-dry-base",
    "admissionVersion": 1,
    "name": "Brown Sugar Dessert Sauce Dry Base",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-pakora-batter-dry-mix",
    "admissionVersion": 1,
    "name": "Pakora Chickpea Batter Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Nightshade"
    ]
  },
  {
    "slug": "baking-hush-puppy-dry-mix",
    "admissionVersion": 1,
    "name": "Southern Hush Puppy Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-pajeon-batter-dry-mix",
    "admissionVersion": 1,
    "name": "Korean Pajeon Scallion Pancake Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-banana-quick-bread-dry-mix",
    "admissionVersion": 1,
    "name": "Banana Quick Bread Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-pumpkin-quick-bread-dry-mix",
    "admissionVersion": 1,
    "name": "Pumpkin Spice Quick Bread Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-lemon-poppy-seed-quick-bread-dry-mix",
    "admissionVersion": 1,
    "name": "Lemon Poppy Seed Quick Bread Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-apple-pie-filling-dry-mix",
    "admissionVersion": 1,
    "name": "Cinnamon Apple Pie Filling Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-lemon-pie-filling-dry-mix",
    "admissionVersion": 1,
    "name": "Lemon Pie Filling Dry Mix (Eggless Base)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-corn-fritter-dry-mix",
    "admissionVersion": 1,
    "name": "Australian-Style Corn Fritter Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-accra-banana-fritter-dry-mix",
    "admissionVersion": 1,
    "name": "Cameroonian-Style Accra Banana Fritter Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-greek-zucchini-fritter-dry-mix",
    "admissionVersion": 1,
    "name": "Greek-Style Zucchini Fritter Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-vanilla-cake-dry-mix",
    "admissionVersion": 1,
    "name": "Vanilla Cake Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-gingerbread-cake-dry-mix",
    "admissionVersion": 1,
    "name": "Gingerbread Cake Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-all-butter-pie-crust-dry-mix",
    "admissionVersion": 1,
    "name": "Classic Pie Crust Dry Mix (Add Butter)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-almond-pie-crust-dry-mix",
    "admissionVersion": 1,
    "name": "Almond Wheat Pie Crust Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Nuts",
      "Contains Tree Nuts"
    ]
  },
  {
    "slug": "baking-vanilla-cheesecake-filling-dry-base",
    "admissionVersion": 1,
    "name": "Vanilla Baked Cheesecake Filling Dry Base",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-chocolate-cheesecake-filling-dry-base",
    "admissionVersion": 1,
    "name": "Chocolate Baked Cheesecake Filling Dry Base",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-cheddar-chive-biscuit-dry-mix",
    "admissionVersion": 1,
    "name": "Cheddar Chive Biscuit Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Dairy",
      "Allium"
    ]
  },
  {
    "slug": "baking-dill-herb-scone-dry-mix",
    "admissionVersion": 1,
    "name": "Dill Chive Savory Scone Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Allium"
    ]
  },
  {
    "slug": "baking-snickerdoodle-dry-mix",
    "admissionVersion": 1,
    "name": "Snickerdoodle Cookie Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-oatmeal-raisin-cookie-dry-mix",
    "admissionVersion": 1,
    "name": "Oatmeal Raisin Cookie Dry Mix (Add Raisins)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-brown-sugar-blondie-dry-mix",
    "admissionVersion": 1,
    "name": "Brown Sugar Blondie Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-lemon-bar-shortbread-crust-dry-mix",
    "admissionVersion": 1,
    "name": "Lemon Bar Shortbread Crust Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-sweet-crepe-dry-mix",
    "admissionVersion": 1,
    "name": "Sweet Breakfast Crepe Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-apple-cinnamon-baked-oatmeal-dry-mix",
    "admissionVersion": 1,
    "name": "Apple Cinnamon Baked Oatmeal Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan"
    ]
  },
  {
    "slug": "baking-rosemary-cracker-dry-mix",
    "admissionVersion": 1,
    "name": "Rosemary Olive Oil Cracker Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-sesame-cracker-dry-mix",
    "admissionVersion": 1,
    "name": "Sesame Seed Cracker Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Sesame"
    ]
  },
  {
    "slug": "baking-buttermilk-cake-doughnut-dry-mix",
    "admissionVersion": 1,
    "name": "Buttermilk Cake Doughnut Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Contains Gluten",
      "Contains Wheat",
      "Contains Dairy"
    ]
  },
  {
    "slug": "baking-chocolate-cake-doughnut-dry-mix",
    "admissionVersion": 1,
    "name": "Chocolate Cake Doughnut Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-sweet-tart-shell-dry-mix",
    "admissionVersion": 1,
    "name": "Sweet Tart Shell Dry Mix (Pâte Sucrée)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-cinnamon-roll-dough-dry-mix",
    "admissionVersion": 1,
    "name": "Cinnamon Roll Dough Dry Mix (Add Yeast)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-biscuit-cobbler-topping-dry-mix",
    "admissionVersion": 1,
    "name": "Sweet Biscuit Cobbler Topping Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-cake-cobbler-topping-dry-mix",
    "admissionVersion": 1,
    "name": "Brown Sugar Cake-Style Cobbler Topping Dry Mix",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-naan-flatbread-dry-mix",
    "admissionVersion": 1,
    "name": "Naan-Style Flatbread Dry Mix (Add Yeast)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat"
    ]
  },
  {
    "slug": "baking-garlic-herb-skillet-flatbread-dry-mix",
    "admissionVersion": 1,
    "name": "Garlic Herb Skillet Flatbread Dry Mix (No Yeast)",
    "category": "Baking",
    "tags": [
      "Vegetarian",
      "Vegan",
      "Contains Gluten",
      "Contains Wheat",
      "Allium"
    ]
  },
];
