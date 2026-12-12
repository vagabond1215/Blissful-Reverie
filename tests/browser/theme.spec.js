const { test, expect } = require('@playwright/test');

const theme = 'blissful-theme';
const holiday = 'blissful-holiday-themes';
const light = ['#46613a', '#faf9f6', '#e6eddf', '#f4e6d3'];
const dark = ['#9cb58a', '#181c18', '#354332', '#493d2f'];
const custom = ['#abd123', '#154365', '#987654', '#acdeff'];
const legacy = { main: '#abd123', background: '#154365', accent: '#987654', accentSecondary: '#acdeff' };

async function checkPalette(page, mode, values) {
  const actual = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    const tokens = names => names.map(name => css.getPropertyValue('--' + name).trim().toLowerCase());
    return [
      document.documentElement.dataset.theme, css.colorScheme,
      tokens(['brand-primary', 'surface-page', 'brand-tint', 'brand-accent-soft']),
      tokens(['brand', 'neutral', 'accent-1', 'accent-2']),
      tokens(['main', 'bg', 'base-accent', 'clean-page']),
    ];
  });
  expect(actual).toEqual([mode, mode, values, values, [...values.slice(0, 2), ...values.slice(0, 2)]]);
}

test('native first paint uses the saved palette before deferred initialization', async ({ page }) => {
  const saved = JSON.stringify({ mode: 'dark', palettes: { dark: legacy } });
  await page.addInitScript(value => localStorage.setItem('blissful-theme', value), saved);
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route('**/scripts/app.js', async route => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto('/', { waitUntil: 'commit' });
    await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length);
    expect(await page.evaluate(() => !!window.BlissfulApp)).toBe(false);
    await checkPalette(page, 'dark', custom);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(21, 67, 101)');
  } finally {
    release();
  }
  await page.waitForLoadState('load');
  await checkPalette(page, 'dark', custom);
  expect(await page.evaluate(key => localStorage.getItem(key), theme)).toBe(saved);
});

test('keyboard appearance edits are independent and survive reload', async ({ page }) => {
  await page.goto('/');
  await checkPalette(page, 'light', light);
  expect(await page.evaluate(key => localStorage.getItem(key), theme)).toBeNull();
  await page.locator('#settings-panel > summary').press('Enter');
  const advanced = page.locator('#productivity-settings-advanced > summary');
  await expect(advanced).toBeVisible();
  await advanced.press('Space');
  await page.keyboard.press('Tab');
  await expect(page.locator('#theme-palette input[type=color]').first()).toBeFocused();
  for (let i = 0; i < 9; i++) await page.keyboard.press('Tab');
  const gear = page.locator('#holiday-theme-settings');
  await expect(gear).toBeFocused();
  await expect(gear).toHaveCSS('outline-style', 'solid');
  await gear.press('Enter');
  await page.keyboard.press('Escape');
  await expect(gear).toBeFocused();
  const field = page.locator('#theme-palette input[type=text][data-color-role=main]');
  await field.fill('#135');
  await field.press('Tab');
  const edited = ['#113355', ...light.slice(1)];
  await checkPalette(page, 'light', edited);
  await page.locator('#mode-toggle [data-theme=dark]').press('Enter');
  await checkPalette(page, 'dark', dark);
  await page.reload();
  await checkPalette(page, 'dark', dark);
  await page.locator('#settings-panel > summary').press('Enter');
  await page.locator('#mode-toggle [data-theme=light]').press('Enter');
  await checkPalette(page, 'light', edited);
});

test('legacy colors, incomplete fields and malformed storage are read without rewrites', async ({ page }) => {
  await page.goto('/');
  for (const [value, expected] of [
    ['{broken', light],
    [JSON.stringify({ mode: 'unknown', palettes: { light: {
      brand: 123, primary: '#abc', main: '#111', neutral: 'invalid', accent: '#123', accent2: {},
    } } }), ['#aabbcc', light[1], '#112233', light[3]]],
    [JSON.stringify({ mode: 'light', palettes: { light: {
      brand: '#6D3B58', neutral: '#F6F0E5', accent1: '#DDE9DD', accent2: '#F4DED3',
    } } }), ['#6d3b58', '#f6f0e5', '#dde9dd', '#f4ded3']],
  ]) {
    await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [theme, value]);
    await page.reload();
    await checkPalette(page, 'light', expected);
    expect(await page.evaluate(key => localStorage.getItem(key), theme)).toBe(value);
  }
});

test('Christmas uses mode defaults without replacing custom base colors in backups', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00Z'));
  await page.goto('/');
  const saved = JSON.stringify({ mode: 'dark', palettes: { dark: legacy } });
  const prefs = JSON.stringify({ enabled: true, holidays: ['christmas-day'] });
  await page.evaluate(([value, prefs]) => {
    localStorage.setItem('blissful-theme', value);
    localStorage.setItem('blissful-holiday-themes', prefs);
  }, [saved, prefs]);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-holiday-theme', 'christmas-day');
  await checkPalette(page, 'dark', dark);
  await page.locator('#settings-panel > summary').press('Enter');
  await page.locator('#productivity-settings-advanced > summary').press('Enter');
  await page.locator('#holiday-theme-toggle').press('Space');
  await checkPalette(page, 'dark', custom);
  expect(await page.evaluate(key => localStorage.getItem(key), theme)).toBe(saved);
  await page.locator('#holiday-theme-toggle').press('Space');
  const data = await page.evaluate(() => {
    const backup = BlissfulProductivity.createBackup(localStorage);
    localStorage.removeItem('blissful-theme');
    localStorage.removeItem('blissful-holiday-themes');
    BlissfulProductivity.restoreBackup(backup, localStorage);
    return backup.data;
  });
  expect(data[theme]).toBe(saved);
  expect(data[holiday]).toBe(prefs);
  await page.reload();
  await checkPalette(page, 'dark', dark);
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00Z'));
  await page.reload();
  await checkPalette(page, 'dark', custom);
});

test('blocked storage still paints the default theme and renders Recipes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Storage unavailable', 'SecurityError'); },
  }));
  await page.goto('/');
  await checkPalette(page, 'light', light);
  await expect(page.locator('#meal-grid .meal-card').first()).toBeVisible();
  expect(errors).toEqual([]);
});
