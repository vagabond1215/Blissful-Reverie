const { test, expect } = require('@playwright/test');

global.window = global;
require('../../data/ingredients.js');
require('../../data/recipes.js');
const matching = require('../../scripts/ingredient-matching.js');
delete global.window;
const { recipeIngredientMatches } = matching.mapRecipesToIngredientMatches(
  global.BLISSFUL_RECIPES, matching.createIngredientMatcherIndex(global.BLISSFUL_INGREDIENTS),
);
const byId = new Map(global.BLISSFUL_RECIPES.map((recipe) => [recipe.id, recipe]));
const today = '2026-12-07';
const tomorrow = '2026-12-08';
const pesto = 'chicken-pesto-pasta';
const marsala = 'chicken-marsala-polenta';
const quinoa = 'roasted-vegetable-quinoa-bowls';
const member = { id: 'sam', name: 'Sam', allergies: ['nuts'] };
const midwinter = new Date(`${today}T12:00:00Z`);
const nav = (page, view) => page.locator(`#primary-nav [data-view-target="${view}"]`);
const card = (page, recipe) => page.locator(`#meal-grid [data-recipe-id="${recipe}"]`);
const stockFor = (id) => {
  const lines = byId.get(id).ingredients;
  return Object.fromEntries(Array.from(recipeIngredientMatches.get(id), (slug) => [
    slug, { quantity: '99', unit: lines.find((line) => line.token === slug)?.unit || 'each' },
  ]));
};
const entry = (id, members = []) => ({
  id: 'test-' + id, recipeId: id, title: byId.get(id).name, type: 'meal', time: '18:00',
  attendance: { members, guests: 0 },
});
async function enter(page, { recipe, pantry = {}, family = [], selected = [], plan = {}, substitutionsAllowed = false } = {}) {
  await page.clock.setFixedTime(midwinter);
  await page.addInitScript(({ title, pantry, family, selected, plan, substitutionsAllowed }) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals', pantryInventory: pantry, familyMembers: family,
      mealFilters: { search: title, substitutionsAllowed, familyMembers: selected },
    }));
    localStorage.setItem('blissful-meal-plan', JSON.stringify(plan));
  }, { title: byId.get(recipe)?.name || '', pantry, family, selected, plan, substitutionsAllowed });
  await page.goto('/');
}
async function shopping(page) {
  await nav(page, 'pantry').click();
  const openLists = page.getByRole('button', { name: 'Lists', exact: true });
  if (!(await openLists.isVisible())) await page.getByRole('button', { name: 'More Pantry actions' }).click();
  await openLists.click();
  const lists = page.getByRole('dialog', { name: 'Lists' });
  await lists.getByRole('button', { name: /^Smart Shopping/ }).click();
  return lists.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' });
}

test('recipe filters and scheduling apply the same existing food allergy; calendar flags a saved conflict', async ({ page }) => {
  await enter(page, { recipe: pesto, family: [member], plan: { [tomorrow]: [entry(pesto, ['sam'])] } });
  const filter = page.getByRole('button', { name: /^Filter recipes for Sam/ });
  await filter.click();
  await expect(card(page, pesto)).toHaveCount(0);
  await filter.click();
  await card(page, pesto).getByRole('button', { name: /add chicken pesto pasta to/i }).click();
  const schedule = page.getByRole('dialog', { name: 'Add to calendar' });
  const submit = schedule.getByRole('button', { name: 'Add to calendar', exact: true });
  await expect(submit).toBeDisabled();
  await expect(schedule.getByRole('status')).toContainText(/Sam.*allergy:.*nuts/i);
  await schedule.getByRole('button', { name: /Sam/ }).click();
  await expect(submit).toBeEnabled();
  await schedule.getByRole('button', { name: 'Cancel' }).click();

  await nav(page, 'meal-plan').click();
  await page.getByRole('button', { name: 'Tuesday, December 8, 2026, 1 planned item' }).click();
  const day = page.locator('#meal-plan-day-modal');
  await expect(day.getByText(/Sam.*allergy:.*nuts/i)).toBeVisible();
  await day.getByRole('button', { name: 'Sam (allergy conflict)' }).click();
  await expect(day.getByRole('button', { name: 'Sam (allergy conflict)' })).toBeDisabled();
});

test('milk swaps require the right amount and are rechecked against actual attendees in shopping', async ({ page }) => {
  const pantry = stockFor(marsala);
  delete pantry['dairy-milk-whole'];
  pantry['alt-milk-almond'] = { quantity: '¼', unit: 'cup' };
  pantry['alt-milk-oat'] = { quantity: '0', unit: 'cup' };
  await enter(page, {
    recipe: marsala, pantry, family: [member], selected: ['sam'], substitutionsAllowed: true,
    plan: { [today]: [entry(marsala, ['sam'])] },
  });
  await expect(card(page, marsala)).toContainText('Missing 1 item');
  const panel = await shopping(page);
  await expect(panel.getByText('Milk (Whole)', { exact: true })).toBeVisible();
  await page.getByRole('dialog', { name: 'Lists' }).getByRole('button', { name: /close/i }).click();

  // Use a reload to emulate stocked inventory, not a change to the saved recipe.
  await page.evaluate(() => {
    const key = 'blissful-app-state';
    const state = JSON.parse(localStorage.getItem(key));
    state.pantryInventory['alt-milk-almond'] = { quantity: '1', unit: 'cup' };
    state.pantryInventory['alt-milk-oat'] = { quantity: '8', unit: 'fl oz' };
    localStorage.setItem(key, JSON.stringify(state));
  });
  await page.reload();
  await nav(page, 'meals').click();
  await expect(card(page, marsala)).toContainText('Ingredients ready with swaps');
  await card(page, marsala).locator('summary').click();
  await expect(card(page, marsala).locator('.meal-card__substitution-list')).toContainText('Oat Milk');
  await expect(card(page, marsala).locator('.meal-card__substitution-list')).not.toContainText('Almond Milk');
  await expect((await shopping(page)).getByText('Milk (Whole)', { exact: true })).toHaveCount(0);
});

test('zero-quantity pantry stock remains on the shopping list', async ({ page }) => {
  const pantry = stockFor(quinoa);
  pantry['veg-cauliflower'] = { quantity: '0', unit: 'cup' };
  await enter(page, { recipe: quinoa, pantry, plan: { [today]: [entry(quinoa)] } });
  await expect(card(page, quinoa)).toContainText('Missing 1 item');
  await expect((await shopping(page)).getByText('Cauliflower', { exact: true })).toBeVisible();
});
