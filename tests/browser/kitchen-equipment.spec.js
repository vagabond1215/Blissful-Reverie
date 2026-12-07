const { test, expect } = require('@playwright/test');

const nav = (page, view) => page.locator(`#primary-nav [data-view-target="${view}"]`);
const scope = (page, name) => page.getByRole('group', { name: 'Equipment view' }).getByRole('button', { name, exact: true });

test('Everyday and All preserve owned specialty tools, search and disclosure', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name.includes('mobile')) {
    await page.locator('#settings-panel > summary').click();
    await page.getByRole('button', { name: 'Dark', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#settings-panel > summary').click();
  }
  await nav(page, 'kitchen').click();
  await expect(scope(page, 'Everyday')).toHaveAttribute('aria-pressed', 'true');
  const kitchen = page.locator('#kitchen-list');
  await expect(kitchen.getByText('Can Opener', { exact: true })).toHaveCount(1);
  await expect(kitchen.getByText('Rice Cooker', { exact: true })).toHaveCount(0);
  const cookware = kitchen.locator('details').filter({ has: page.locator('summary').filter({ hasText: /^Cookware/ }) });
  const cookwareSummary = cookware.locator('summary');
  await expect(cookware).toHaveJSProperty('open', true);
  await cookwareSummary.focus();
  await cookwareSummary.press('Enter');
  await expect(cookware).not.toHaveJSProperty('open', true);

  await scope(page, 'All Equipment').click();
  await expect(cookware).not.toHaveJSProperty('open', true);
  const specialties = page.getByRole('group', { name: 'Equipment specialties' });
  await specialties.getByRole('button', { name: 'Rice & Steaming', exact: true }).click();
  await expect(kitchen.getByText('Can Opener', { exact: true })).toHaveCount(0);
  const rice = kitchen.getByRole('checkbox', { name: /^Rice Cooker/ });
  await rice.check();
  await expect(rice).toBeChecked();
  await scope(page, 'Everyday').click();
  await expect(rice).toBeChecked();
  await expect(page.locator('#kitchen-count')).toHaveText('1');

  const search = page.getByRole('searchbox', { name: 'Search kitchen equipment' });
  await search.fill('pressure canner');
  await expect(kitchen.getByRole('checkbox', { name: /^Pressure Canner/ })).toBeVisible();
  await search.fill('13 x 18');
  const sheet = kitchen.locator('[data-kitchen-group="baking-sheet"]');
  await expect(sheet.getByRole('checkbox', { name: /Half sheet/ })).toBeVisible();
  await sheet.getByRole('checkbox', { name: /Half sheet/ }).check();
  await expect(sheet.getByRole('checkbox', { name: /Half sheet/ })).toBeChecked();
  await search.fill('sieve');
  await expect(kitchen.getByRole('checkbox', { name: /^Strainer/ })).toBeVisible();
  await search.fill('');
  await page.reload();
  await expect(scope(page, 'Everyday')).toHaveAttribute('aria-pressed', 'true');
  await expect(rice).toBeChecked();
  await expect(page.locator('#kitchen-count')).toHaveText('2');
  await scope(page, 'All Equipment').click();
  await page.reload();
  await expect(scope(page, 'All Equipment')).toHaveAttribute('aria-pressed', 'true');
  await expect(specialties.getByRole('button', { name: 'Rice & Steaming', exact: true }))
    .toHaveAttribute('aria-pressed', 'true');
  await expect(rice).toBeChecked();
});

test('equipment alternatives and owned sizes determine recipe readiness', async ({ page }) => {
  const recipe = 'Whole Wheat Marinara Flatbread';
  await page.addInitScript((title) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals',
      kitchenInventory: [],
      mealFilters: { search: title, equipmentExcluded: ['pizza-stone'] },
    }));
  }, recipe);
  await page.goto('/');
  const flatbread = page.locator('#meal-grid .meal-card[data-recipe-id="whole-wheat-marinara-flatbread"]');
  await expect(flatbread).toBeVisible();
  await page.evaluate(() => {
    const recipe = window.BLISSFUL_RECIPES.find((item) => item.id === 'whole-wheat-marinara-flatbread');
    const ingredients = new Set(window.BLISSFUL_INGREDIENTS.map(({ slug }) => slug));
    const pantryInventory = Object.fromEntries(recipe.ingredients.filter((item) => ingredients.has(item.token)).map((item) =>
      [item.token, { quantity: 100, unit: item.unit || 'each' }]));
    const key = 'blissful-app-state';
    const state = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({ ...state, pantryInventory }));
  });
  await page.reload();
  await expect(flatbread).toContainText('Ingredients ready');
  await expect(flatbread).toContainText('Check equipment');
  await expect(flatbread).not.toContainText('Ready to cook');
  await page.evaluate(() => {
    const key = 'blissful-app-state';
    const state = JSON.parse(localStorage.getItem(key));
    state.kitchenInventory = ['pizza-stone'];
    localStorage.setItem(key, JSON.stringify(state));
  });
  await page.reload();
  await expect(flatbread).toContainText('Equipment not marked owned');
  await expect(flatbread).not.toContainText('Ready to cook');

  await nav(page, 'kitchen').click();
  const search = page.getByRole('searchbox', { name: 'Search kitchen equipment' });
  await search.fill('13 x 18');
  await page.locator('[data-kitchen-group="baking-sheet"]').getByRole('checkbox', { name: /Half sheet/ }).check();
  await search.fill('oven');
  await page.locator('input[data-kitchen-id="oven"]').check();
  await search.fill('mixing bowls');
  await page.locator('[data-kitchen-group="mixing-bowls"]').getByRole('button', { name: 'Expand Mixing Bowls' }).click();
  await page.locator('[data-kitchen-group="mixing-bowls"] [data-kitchen-variant-id]').first().check();
  await nav(page, 'meals').click();
  await expect(flatbread).toContainText('Ready to cook');
  await expect(flatbread).not.toContainText('Check equipment');
});
