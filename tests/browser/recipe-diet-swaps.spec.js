const { test, expect } = require('@playwright/test');

const title = 'Crispy Smashed Potatoes with Herb Butter';
const id = 'crispy-smashed-potatoes-herb-butter';
const nav = (page, view) => page.locator(`#primary-nav [data-view-target="${view}"]`);
const seed = async (page, allergies = []) => {
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.addInitScript(({ title, allergies }) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals', familyMembers: [{ id: 'sam', name: 'Sam', diets: ['Vegan'], allergies }],
      mealFilters: { search: title, familyMembers: ['sam'] },
    }));
  }, { title, allergies });
  await page.goto('/');
};
const shopping = async (page) => {
  await nav(page, 'pantry').click();
  if (!(await page.getByRole('button', { name: 'Lists', exact: true }).isVisible())) {
    await page.getByRole('button', { name: 'More Pantry actions' }).click();
  }
  await page.getByRole('button', { name: 'Lists', exact: true }).click();
  const lists = page.getByRole('dialog', { name: 'Lists' });
  await lists.getByRole('button', { name: /^Smart Shopping/ }).click();
  return lists.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' });
};

test('family diet mode finds a reviewed swap without stock and saves that exact shopping requirement', async ({ page }) => {
  await seed(page);
  const card = page.locator(`#meal-grid [data-recipe-id="${id}"]`);
  const mode = page.getByRole('group', { name: 'Family diet matches' });
  const withSwaps = mode.getByRole('button', { name: 'Include reviewed swaps' });
  await expect(mode.getByRole('button', { name: 'As written' })).toHaveAttribute('aria-pressed', 'true');
  await expect(card).toHaveCount(0);
  await withSwaps.click();
  await expect(card).toBeVisible();
  await expect(card).toContainText(/meets selected diets with reviewed swaps/i);
  await expect(card).not.toContainText('Ready with swaps');
  await card.locator('summary').click();
  await expect(card.locator('.ingredient-list')).toContainText(/vegan butter/i);
  await expect(card.locator('.ingredient-list')).not.toContainText(/unsalted butter/i);
  await page.reload();
  await expect(withSwaps).toHaveAttribute('aria-pressed', 'true');
  await card.getByRole('button', { name: /add .*smashed potatoes.* to/i }).click();
  const dialog = page.getByRole('dialog', { name: 'Add to calendar' });
  await expect(dialog).toContainText(/This meal will use:.*vegan butter/i);
  await dialog.getByRole('button', { name: 'Add to calendar', exact: true }).click();
  await expect(dialog).toBeHidden();
  await page.reload();
  const panel = await shopping(page);
  await expect(panel.getByText(/vegan butter/i)).toBeVisible();
  await expect(panel.getByText(/Butter \(Unsalted\)/i)).toHaveCount(0);
});

test('include reviewed swaps does not clear recorded allergies', async ({ page }) => {
  await seed(page, ['dairy']);
  const card = page.locator(`#meal-grid [data-recipe-id="${id}"]`);
  const mode = page.getByRole('group', { name: 'Family diet matches' });
  await mode.getByRole('button', { name: 'Include reviewed swaps' }).click();
  await expect(card).toHaveCount(0);
  await expect(page.locator('#meal-grid')).toContainText('No recipes found');
});
