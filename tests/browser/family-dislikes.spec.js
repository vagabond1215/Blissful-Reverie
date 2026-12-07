const { test, expect } = require('@playwright/test');

const meal = 'Roasted Vegetable Quinoa Bowls';
const nav = (page, view) => page.locator(`#primary-nav [data-view-target="${view}"]`);
const mealCard = (page) => page.locator('#meal-grid .meal-card')
  .filter({ has: page.getByRole('heading', { name: meal, exact: true }) });

test('Family dislikes search, persist and govern recipes and meal-plan attendance', async ({ page }, testInfo) => {
  await page.clock.setFixedTime(new Date('2026-09-15T12:00:00Z'));
  const dark = testInfo.project.name.includes('mobile');
  await page.addInitScript(({ dark }) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals',
      themeMode: dark ? 'dark' : 'light',
      familyMembers: [
        { id: 'sam', name: 'Sam', preferences: 'Save this note.' },
        { id: 'lee', name: 'Lee' },
      ],
    }));
    localStorage.setItem('blissful-family-dislikes', JSON.stringify({
      version: 1, members: { lee: [{ kind: 'ingredient', key: 'veg-cauliflower', label: 'Cauliflower' }] },
    }));
  }, { dark });
  await page.goto('/');
  if (dark) {
    await page.locator('#settings-panel > summary').click();
    await page.getByRole('button', { name: 'Dark', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#settings-panel > summary').click();
  }
  await nav(page, 'family').click();
  const add = page.getByRole('button', { name: 'Add dislikes for Sam' });
  const picker = page.getByRole('dialog', { name: 'Add dislikes for Sam' });
  await add.press('Enter');
  const search = picker.getByRole('searchbox');
  await expect(search).toBeFocused();
  const rect = await picker.boundingBox();
  const { width, height } = page.viewportSize();
  expect(rect.x).toBeGreaterThanOrEqual(0);
  expect(rect.y).toBeGreaterThanOrEqual(0);
  expect(rect.x + rect.width).toBeLessThanOrEqual(width + 1);
  expect(rect.y + rect.height).toBeLessThanOrEqual(height + 1);

  await search.fill('cauli');
  const cauliflower = picker.getByRole('button', { name: 'Cauliflower (Ingredient)', exact: true });
  await cauliflower.press('Enter');
  await expect(cauliflower).toBeFocused();
  await expect(cauliflower).toHaveAttribute('aria-pressed', 'true');
  await search.fill('dairy');
  const category = picker.getByRole('button', { name: 'Dairy (Ingredient category)', exact: true });
  await category.click();
  await expect(category).toHaveAttribute('aria-pressed', 'true');
  await category.click();
  await expect(category).toHaveAttribute('aria-pressed', 'false');
  await search.fill('vegetarian');
  const mealCategory = picker.getByRole('button', { name: 'Vegetarian (Meal category)', exact: true });
  await mealCategory.click();
  await expect(mealCategory).toHaveAttribute('aria-pressed', 'true');
  await search.fill('roasted quinoa bowls');
  await picker.getByRole('button', { name: `${meal} (Meal)`, exact: true }).click();
  await search.fill('no-such-catalog-entry');
  await expect(picker.getByRole('status')).toContainText('No matching');
  await search.press('Escape');
  await expect(picker).toBeHidden();
  await expect(add).toBeFocused();
  await add.click();
  await picker.getByRole('button', { name: 'Close dislike picker' }).click();
  await expect(add).toBeFocused();
  await expect(page.locator('dialog.family-dislikes-picker')).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole('button', { name: `Remove dislike ${meal} (Meal)` })).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('blissful-app-state')).familyMembers[0].preferences))
    .toBe('Save this note.');

  await nav(page, 'meals').click();
  await expect(mealCard(page)).toBeVisible();
  const results = page.locator('#meal-grid');
  const unfiltered = Number(await results.getAttribute('data-total-results'));
  const samFilter = page.getByRole('button', { name: /^Filter recipes for Sam/ });
  await samFilter.click();
  await expect(mealCard(page)).toHaveCount(0);
  expect(Number(await results.getAttribute('data-total-results'))).toBeLessThan(unfiltered);
  await samFilter.click();
  await expect(mealCard(page)).toBeVisible();

  await mealCard(page).getByRole('button', { name: /add roasted vegetable quinoa bowls to/i }).click();
  const schedule = page.getByRole('dialog', { name: 'Add to calendar' });
  const submit = schedule.getByRole('button', { name: 'Add to calendar', exact: true });
  await expect(schedule.getByRole('status')).toContainText('Sam, Lee');
  await expect(submit).toBeDisabled();
  await schedule.getByRole('button', { name: /Sam/ }).click();
  await expect(schedule.getByRole('status')).toContainText('Lee');
  await schedule.getByRole('button', { name: /Lee/ }).click();
  await expect(submit).toBeEnabled();
  await submit.click();
  await expect(schedule).toBeHidden();

  await nav(page, 'meal-plan').click();
  const day = page.locator('#meal-plan-view').getByRole('button', { name: 'Tuesday, September 15, 2026, 1 planned item' });
  await expect(day).toContainText(meal);
  await day.click();
  const entry = page.locator('#meal-plan-day-modal .meal-plan-entry').filter({ hasText: meal });
  await expect(entry.getByRole('button', { name: 'Sam (dislike conflict)' })).toBeDisabled();
  await expect(entry.getByRole('button', { name: 'Lee (dislike conflict)' })).toBeDisabled();
  await page.locator('#meal-plan-day-modal-close').click();

  await nav(page, 'family').click();
  const sam = page.locator('[data-family-id="sam"]');
  await sam.getByRole('button', { name: 'Remove dislike Cauliflower (Ingredient)' }).click();
  await sam.getByRole('button', { name: `Remove dislike ${meal} (Meal)` }).click();
  await sam.getByRole('button', { name: 'Remove dislike Vegetarian (Meal category)' }).click();
  await expect(sam.locator('.family-dislikes__tokens')).toHaveText('None');
  await nav(page, 'meals').click();
  await samFilter.click();
  await expect(mealCard(page)).toBeVisible();

  // Saved meals are not removed when someone's dislikes change later.
  await nav(page, 'meal-plan').click();
  await day.click();
  await entry.getByRole('button', { name: 'Sam', exact: true }).click();
  await expect(entry.getByRole('button', { name: 'Sam', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#meal-plan-day-modal-close').click();
  await nav(page, 'family').click();
  await add.click();
  await search.fill('roasted quinoa bowls');
  await picker.getByRole('button', { name: `${meal} (Meal)`, exact: true }).click();
  await search.press('Escape');
  await nav(page, 'meal-plan').click();
  await day.click();
  await expect(entry.getByText('Dislike conflict for Sam.')).toBeVisible();
  await entry.getByRole('button', { name: 'Sam (dislike conflict)' }).click();
  await expect(entry.getByRole('button', { name: 'Sam (dislike conflict)' })).toBeDisabled();
});
