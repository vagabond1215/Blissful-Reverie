const { test, expect } = require('@playwright/test');

test('finds new desserts and respects a family dairy allergy', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals',
      familyMembers: [{ id: 'mia', name: 'Mia', allergies: ['dairy'] }],
      mealFilters: { search: 'donut' },
    }));
  });
  await page.goto('/');
  const card = (id) => page.locator(`#meal-grid [data-recipe-id="${id}"]`);
  const search = page.locator('#recipe-topbar-search-input');
  const family = page.getByRole('button', { name: /^Filter recipes for Mia/ });
  await expect(card('vanilla-glazed-yeast-doughnuts')).toBeVisible();
  await expect(card('cinnamon-sugar-doughnut-muffins')).toBeVisible();
  await family.click();
  await expect(card('vanilla-glazed-yeast-doughnuts')).toHaveCount(0);
  await expect(card('cinnamon-sugar-doughnut-muffins')).toHaveCount(0);
  await family.click();
  for (const [query, id] of [
    ['classic vanilla layer cake', 'classic-vanilla-layer-cake'],
    ['chewy chocolate chip cookies', 'chewy-chocolate-chip-cookies'],
    ['blueberry cream cheese danish', 'blueberry-cream-cheese-danish'],
    ['double-crust apple pie', 'double-crust-apple-pie'],
  ]) {
    await search.fill(query);
    await expect(card(id)).toBeVisible();
  }
});
