const { test, expect } = require('@playwright/test');

async function enterWithStock(page, { search, pantryInventory, familyMembers, mealFilters }) {
  await page.addInitScript((fixture) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals',
      pantryInventory: fixture.pantryInventory,
      familyMembers: fixture.familyMembers || [],
      mealFilters: { search: fixture.search, ...(fixture.mealFilters || {}) },
    }));
  }, { search, pantryInventory, familyMembers, mealFilters });
  await page.goto('/');
}

const readPantry = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('blissful-app-state')).pantryInventory);

test('Cooking a reviewed family adaptation debits the substitute, not the authored ingredient', async ({ page }) => {
  await enterWithStock(page, {
    search: 'Crispy Smashed Potatoes with Herb Butter',
    familyMembers: [{ id: 'lea', name: 'Lea', diets: ['Vegan'] }],
    mealFilters: { familyMembers: ['lea'], familyDietMode: 'with-swaps' },
    pantryInventory: {
      'dairy-butter-unsalted': { quantity: 2, unit: 'cup' },
      'alt-butter-vegan': { quantity: 1, unit: 'cup' },
    },
  });
  const card = page.locator('#meal-grid .meal-card[data-recipe-id="crispy-smashed-potatoes-herb-butter"]');
  const cook = card.getByRole('button', { name: 'Cook with swaps & use Pantry' });
  await expect(cook).toBeVisible();
  const before = await readPantry(page);
  await cook.click();
  await expect(card.locator('.recipe-inventory-action__status')).toContainText('Used 1 tracked Pantry item');
  const inventory = await readPantry(page);
  expect(inventory['dairy-butter-unsalted']).toEqual(before['dairy-butter-unsalted']);
  expect(Number(inventory['alt-butter-vegan'].quantity)).toBeCloseTo(0.75, 8);
});

test('Making powdered sugar consumes the measured stock and credits the same batch yield on reload', async ({ page }) => {
  await enterWithStock(page, {
    search: 'Homemade Powdered Sugar',
    pantryInventory: {
      'sweetener-white-sugar': { quantity: 2, unit: 'cup' },
      'baking-cornstarch': { quantity: 2, unit: 'tbsp' },
    },
  });
  const card = page.locator('#meal-grid .meal-card[data-recipe-id="homemade-powdered-sugar"]');
  await card.getByRole('button', { name: 'Make & add to Pantry' }).click();
  await expect(card.locator('.recipe-inventory-action__status')).toContainText('added 1.75 cup to Pantry');
  await page.reload();
  const inventory = await readPantry(page);
  expect(Number(inventory['sweetener-white-sugar'].quantity)).toBeCloseTo(1, 8);
  expect(Number(inventory['baking-cornstarch'].quantity)).toBeCloseTo(1, 8);
  expect(Number(inventory['sweetener-powdered-sugar'].quantity)).toBeCloseTo(1.75, 8);
});
