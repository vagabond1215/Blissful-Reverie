const { test, expect } = require('@playwright/test');

const recipe = 'Roasted Vegetable Quinoa Bowls';
const navigation = (page, label) => page.locator('#primary-nav').getByRole('button', { name: label, exact: true });

test('Kitchen equipment variants expand into visually distinct, keyboard-operable rows', async ({ page }) => {
  await page.goto('/');
  await navigation(page, 'Kitchen').click();
  const group = page.locator('#kitchen-view [data-kitchen-group]').first();
  const toggle = group.getByRole('button', { name: /^Expand / });
  const variants = group.locator('.kitchen-equipment-group__children');
  await expect(toggle).toBeVisible();
  await expect(variants).toBeHidden();

  await toggle.focus();
  await toggle.press('Enter');
  const collapse = group.getByRole('button', { name: /^Collapse / });
  await expect(collapse).toHaveAttribute('aria-expanded', 'true');
  const child = variants.getByRole('checkbox').first();
  await expect(child).toBeVisible();
  await expect.poll(async () => group.evaluate((row) => {
    const parent = row.querySelector('.kitchen-equipment-group__label').getBoundingClientRect();
    const childRow = row.querySelector('.kitchen-equipment-group__child').getBoundingClientRect();
    return { tallerParent: parent.height > childRow.height, indentedChild: childRow.left > parent.left };
  })).toEqual({ tallerParent: true, indentedChild: true });
  await collapse.press('Space');
  await expect(variants).toBeHidden();
});

test('a recipe scheduled today feeds Smart Shopping and survives reload', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-09-15T12:00:00Z'));
  await page.goto('/');
  const card = page.locator('.meal-card').filter({ has: page.getByRole('heading', { name: recipe, exact: true }) });
  await expect(card).toBeVisible();
  await card.getByRole('button', { name: /add roasted vegetable quinoa bowls to/i }).click();
  const schedule = page.getByRole('dialog', { name: 'Add to calendar' });
  await expect(schedule).toBeVisible();
  await expect(schedule.getByLabel('Date', { exact: true })).toHaveValue('2026-09-15');
  await schedule.getByRole('button', { name: 'Add to calendar', exact: true }).click();
  await expect(schedule).toBeHidden();

  await page.reload();
  await navigation(page, 'Meal Plan').click();
  const scheduledDay = page.locator('#meal-plan-view').getByRole('button', { name: 'Tuesday, September 15, 2026, 1 planned item' });
  await expect(scheduledDay).toBeVisible();
  await expect(scheduledDay).toContainText(recipe);
  await navigation(page, 'Pantry').click();
  const openLists = page.getByRole('button', { name: 'Lists', exact: true });
  // Narrow layouts can expose the Lists action directly in the top bar.
  if (!(await openLists.isVisible())) {
    await page.getByRole('button', { name: 'More Pantry actions' }).click();
  }
  await openLists.click();
  const lists = page.getByRole('dialog', { name: 'Lists' });
  await lists.getByRole('button', { name: /^Smart Shopping/ }).click();
  await expect(lists.getByRole('heading', { name: 'Missing or Low Meal Plan Ingredients' })).toBeVisible();
  const shopping = lists.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' });
  await expect(shopping.getByText('Cauliflower', { exact: true })).toBeVisible();
  await expect(shopping.getByText('Quinoa', { exact: true })).toBeVisible();
  await expect(shopping.getByText('Shrimp', { exact: true })).toHaveCount(0);
});
