const { test, expect } = require('@playwright/test');

const shoppingNames = [
  'Cauliflower', 'Sweet Potato', 'Onion (Red)', 'Chickpeas', 'Olive Oil (Extra Virgin)',
  'Paprika (Smoked)', 'Cumin', 'Kosher Salt', 'Black Pepper', 'Quinoa', 'Tahini', 'Lemon',
  'Maple Syrup', 'Parsley', 'Cremini Mushrooms (Baby Bella)', 'Shallot', 'Garlic',
  'Butter (Unsalted)', 'Thyme', 'Cornmeal', 'Milk (Whole)', 'Parmesan', 'Chicken Breast',
  'Basil Pesto Sauce', 'Baby Spinach (Fresh)', 'Pine Nuts',
];

const openSmartShopping = async (page) => {
  const openLists = page.getByRole('button', { name: 'Lists', exact: true });
  if (!(await openLists.isVisible())) {
    await page.getByRole('button', { name: 'More Pantry actions' }).click();
  }
  await openLists.click();
  const lists = page.getByRole('dialog', { name: 'Lists' });
  await lists.getByRole('button', { name: /^Smart Shopping/ }).click();
  const panel = lists.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' });
  await expect(panel.getByRole('heading', { name: 'Missing or Low Meal Plan Ingredients' })).toBeVisible();
  return panel;
};

test('Pantry shows and copies all outstanding ingredients across a direct load and refresh', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.addInitScript(() => {
    // Inspect the actual copy button output without requiring system clipboard access.
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: async (text) => { window.testShoppingClipboard = text; },
    });
    if (localStorage.getItem('blissful-app-state')) return;
    const meal = (recipeId, title) => ({ id: `test-${recipeId}`, type: 'meal', recipeId, title });
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'pantry', pantryInventory: {},
    }));
    localStorage.setItem('blissful-meal-plan', JSON.stringify({
      '2026-11-26': [meal('garlic-butter-shrimp-scampi', 'Garlic Butter Shrimp Scampi')],
      '2026-12-07': [meal('roasted-vegetable-quinoa-bowls', 'Roasted Vegetable Quinoa Bowls')],
      '2026-12-08': [meal('chicken-marsala-polenta', 'Chicken Marsala with Parmesan Polenta')],
      '2026-12-09': [meal('chicken-pesto-pasta', 'Chicken Pesto Pasta')],
    }));
  });

  await page.goto('/');
  await expect(page.locator('#pantry-view')).toBeVisible();
  let panel = await openSmartShopping(page);
  const names = () => panel.locator('.productivity-shopping__item-name');
  await expect.poll(() => names().allTextContents()).toEqual(expect.arrayContaining(shoppingNames));
  const shoppingBeforeReload = (await names().allTextContents()).sort();
  await expect(panel.getByText(/shrimp/i)).toHaveCount(0);
  await expect(page.locator('#pantry-smart-shopping')).toHaveCount(1);
  await panel.getByRole('button', { name: 'Copy list' }).click();
  const copied = await page.evaluate(() => window.testShoppingClipboard);
  const copiedNames = copied.split('\n').filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).split(' — ')[0].trim());
  expect(copiedNames.sort()).toEqual(shoppingBeforeReload);

  await page.reload();
  await expect(page.locator('#pantry-view')).toBeVisible();
  panel = await openSmartShopping(page);
  await expect.poll(async () => (await names().allTextContents()).sort()).toEqual(shoppingBeforeReload);
  await expect(page.locator('#pantry-smart-shopping')).toHaveCount(1);
});
