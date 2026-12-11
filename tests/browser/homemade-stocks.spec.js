const { test, expect } = require('@playwright/test');
const processes = require('../../data/ingredient-processes.js');

const output = 'bev-chicken-stock';
const process = processes.find((entry) => entry.output?.slug === output && /^homemade-/.test(entry.id));
const nav = (page, view) => page.locator(`#primary-nav [data-view-target="${view}"]`);
const smartShopping = async (page) => {
  const open = page.getByRole('button', { name: 'Lists', exact: true });
  if (!(await open.isVisible())) await page.getByRole('button', { name: 'More Pantry actions' }).click();
  await open.click();
  const lists = page.getByRole('dialog', { name: 'Lists' });
  await lists.getByRole('button', { name: /^Smart Shopping/ }).click();
  return { lists, panel: lists.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' }) };
};

test('a homemade chicken stock batch supplies a planned recipe after a reload', async ({ page }) => {
  test.setTimeout(75_000);
  expect(process).toBeDefined();
  expect(process.output.quantity).toBeGreaterThanOrEqual(2);
  const pantryInventory = Object.fromEntries(process.inputs.map(({ slug, quantity, unit }) => [
    slug, { quantity, unit },
  ]));
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.addInitScript((inventory) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'pantry',
      pantryInventory: inventory,
      mealFilters: { search: 'Homemade Chicken Stock' },
    }));
    localStorage.setItem('blissful-meal-plan', JSON.stringify({
      '2026-12-07': [{
        id: 'test-chicken-stock-consumer', type: 'meal',
        recipeId: 'chicken-alfredo-puff-pastry-pot-pie', title: 'Chicken Alfredo Puff Pastry Pot Pie',
      }],
    }));
  }, pantryInventory);
  await page.goto('/');
  const before = await smartShopping(page);
  await expect(before.panel.getByText('Chicken Stock', { exact: true })).toBeVisible();
  await before.lists.getByRole('button', { name: /close/i }).click();

  await nav(page, 'meals').click();
  const recipe = page.locator('#meal-grid .meal-card[data-recipe-id="homemade-chicken-stock"]');
  await expect(recipe).toBeVisible();
  await recipe.getByRole('button', { name: 'Make & add to Pantry' }).click();
  await expect(recipe.locator('.recipe-inventory-action__status')).toContainText(/added .* to Pantry/);
  await page.reload();

  const inventory = await page.evaluate(() => JSON.parse(localStorage.getItem('blissful-app-state')).pantryInventory);
  expect(Number(inventory[output].quantity)).toBeCloseTo(process.output.quantity, 6);
  expect(inventory['recipe-ingredient-water']).toBeUndefined();
  process.inputs.forEach(({ slug }) => expect(inventory[slug]).toBeUndefined());
  await nav(page, 'pantry').click();
  const after = await smartShopping(page);
  await expect(after.panel.getByText('Chicken Stock', { exact: true })).toHaveCount(0);
  await expect(after.panel.locator('.productivity-shopping__item-name').first()).toBeVisible();
});

test('new stock and dressing ingredients honor saved celery and mustard allergies', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView: 'meals',
      familyMembers: [{ id: 'kit', name: 'Kit', allergies: ['celery', 'mustard'] }],
      mealFilters: { search: 'Homemade Chicken Stock' },
    }));
  });
  await page.goto('/');
  const member = page.getByRole('button', { name: /^Filter recipes for Kit/ });
  const stock = page.locator('#meal-grid [data-recipe-id="homemade-chicken-stock"]');
  await expect(stock).toBeVisible();
  await member.click();
  await expect(stock).toHaveCount(0);

  const search = page.locator('#recipe-topbar-search-input');
  await search.fill('Lemon Dijon Vinaigrette');
  const dressing = page.locator('#meal-grid [data-recipe-id="homemade-lemon-vinaigrette"]');
  await expect(dressing).toHaveCount(0);
  await member.click();
  await expect(dressing).toBeVisible();
});

test('homemade broth covers a migrated meal but not a low-sodium broth requirement', async ({ page }) => {
  test.setTimeout(75_000);
  const broth = processes.find(entry => entry.id === 'homemade-chicken-broth');
  expect(broth).toBeDefined();
  const raw = Object.fromEntries(broth.inputs.map(({slug,quantity,unit}) => [slug,{quantity,unit}]));
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.addInitScript((inventory) => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state', JSON.stringify({
      activeView:'pantry',pantryInventory:inventory,mealFilters:{search:'Homemade Chicken Broth'},
    }));
    localStorage.setItem('blissful-meal-plan', JSON.stringify({
      '2026-12-07':[
        {id:'regular-broth-consumer',type:'meal',recipeId:'chicken-marsala-polenta',title:'Chicken Marsala with Parmesan Polenta'},
        {id:'low-sodium-broth-consumer',type:'meal',recipeId:'ginger-turkey-ramen-bowls',title:'Ginger Turkey Ramen Bowls'},
      ],
    }));
  },raw);
  await page.goto('/');
  const before = await smartShopping(page);
  await expect(before.panel.getByText('Chicken Broth',{exact:true})).toBeVisible();
  await expect(before.panel.getByText('Low-Sodium Chicken Broth',{exact:true})).toBeVisible();
  await before.lists.getByRole('button',{name:/close/i}).click();
  await nav(page,'meals').click();
  const card = page.locator('#meal-grid .meal-card[data-recipe-id="homemade-chicken-broth"]');
  await expect(card).toBeVisible();
  await card.getByRole('button',{name:'Make & add to Pantry'}).click();
  await expect(card.locator('.recipe-inventory-action__status')).toContainText(/added .* to Pantry/);
  await page.reload();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('blissful-app-state')).pantryInventory);
  expect(Number(saved['bev-chicken-broth'].quantity)).toBeCloseTo(6,6);
  expect(saved['bev-chicken-broth-low-sodium']).toBeUndefined();
  expect(saved['bev-chicken-stock']).toBeUndefined();
  expect(saved['recipe-ingredient-water']).toBeUndefined();
  await nav(page,'pantry').click();
  const after = await smartShopping(page);
  await expect(after.panel.getByText('Chicken Broth',{exact:true})).toHaveCount(0);
  await expect(after.panel.getByText('Low-Sodium Chicken Broth',{exact:true})).toBeVisible();
});

test('migrated broth consumer honors saved celery allergy metadata', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('blissful-app-state')) return;
    localStorage.setItem('blissful-app-state',JSON.stringify({
      activeView:'meals',
      familyMembers:[{id:'kit',name:'Kit',allergies:['celery']}],
      mealFilters:{search:'Chicken Marsala with Parmesan Polenta'},
    }));
  });
  await page.goto('/');
  const card = page.locator('#meal-grid [data-recipe-id="chicken-marsala-polenta"]');
  const member = page.getByRole('button',{name:/^Filter recipes for Kit/});
  await expect(card).toBeVisible();
  await member.click();
  await expect(card).toHaveCount(0);
  await member.click();
  await expect(card).toBeVisible();
});
