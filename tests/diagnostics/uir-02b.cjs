// UIR-02B diagnostic collector. Test tooling only; never touches a live household.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn, execFileSync } = require('node:child_process');
const { performance } = require('node:perf_hooks');
const { chromium } = require('@playwright/test');

const root = path.resolve(__dirname, '../..');
const out = path.resolve(process.env.UIR_BASELINE_OUTPUT || path.join(root, 'test-results', 'uir-02b'));
fs.mkdirSync(out, { recursive: true });
const report = {
  sha: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  node: process.version, os: os.platform() + ' ' + os.release(),
  fixedDate: '2026-12-07T12:00:00Z', timezone: 'UTC', errors: [], screenshots: [],
  matrix: [], samples: {}, lifecycle: [], persistence: {}, overflow: [], fixture: {}
};
const baseURL = 'http://127.0.0.1:4173';
const viewNames = ['meals', 'kitchen', 'pantry', 'meal-plan', 'family'];
const viewId = v => v === 'meals' ? '#meal-view' : '#' + v + '-view';
const save = () => fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
const note = (label, error) => { report.errors.push({ label, error: String(error.message || error).slice(0, 2000) }); save(); };
const tryStep = async (label, fn) => { try { return await fn(); } catch (e) { note(label, e); return null; } };
const pause = async page => {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
};
const nav = async (page, name) => {
  await page.locator('#primary-nav [data-view-target="' + name + '"]').click();
  await page.locator(viewId(name)).waitFor({ state: 'visible' });
  await pause(page);
};
const snap = async (page, name) => {
  const file = name + '.png';
  await page.screenshot({ path: path.join(out, file), animations: 'disabled', timeout: 15000 });
  report.screenshots.push(file);
  save();
};
const metrics = page => page.evaluate(() => {
  const html = document.documentElement;
  return {
    nodes: document.querySelectorAll('*').length,
    cards: document.querySelectorAll('#meal-grid .meal-card').length,
    openDetails: document.querySelectorAll('#meal-grid details[open]').length,
    pantryRows: document.querySelector('#pantry-grid')?.children.length || 0,
    resultCount: document.querySelector('#meal-grid')?.dataset.totalResults,
    viewport: { width: innerWidth, height: innerHeight },
    scrollWidth: html.scrollWidth, scrollHeight: html.scrollHeight,
    dialogs: [...document.querySelectorAll('dialog,[role="dialog"]')].filter(e => e.getClientRects().length > 0).length,
    theme: html.dataset.theme,
    heap: performance.memory?.usedJSHeapSize ?? null
  };
});
const assets = page => page.evaluate(() => {
  const style = getComputedStyle(document.documentElement);
  const tokenNames = ['--brand-primary','--brand-soft','--brand-accent','--surface-page','--surface-card','--surface-panel','--text-primary','--text-secondary','--text-muted','--border-subtle','--border-strong','--focus-ring','--radius-md'];
  const imports = sheet => {
    try { return [...sheet.cssRules].filter(r => r.type === CSSRule.IMPORT_RULE).map(r => ({ href: r.href, imports: r.styleSheet ? imports(r.styleSheet) : [] })); }
    catch (e) { return [{ error: String(e) }]; }
  };
  return {
    styles: [...document.styleSheets].map(s => ({ href: s.href, imports: imports(s) })),
    scripts: [...document.scripts].map(s => ({ src: s.src, defer: s.defer, async: s.async })),
    resources: performance.getEntriesByType('resource').filter(e => /\/(styles|scripts|data)\//.test(e.name)).map(e => ({ name: e.name, start: e.startTime, duration: e.duration, responseEnd: e.responseEnd })),
    tokens: Object.fromEntries(tokenNames.map(t => [t, style.getPropertyValue(t).trim()]))
  };
});
const theme = async (page, target) => {
  if (await page.locator('html').getAttribute('data-theme') === target) return;
  const settings = page.locator('#settings-panel');
  if (!(await settings.evaluate(e => e.open))) await settings.locator('summary').first().click();
  await settings.getByRole('button', { name: target === 'dark' ? 'Dark' : 'Light', exact: true }).click();
  await page.waitForFunction(t => document.documentElement.dataset.theme === t, target);
  if (await settings.evaluate(e => e.open)) await settings.locator('summary').first().click();
  await pause(page);
};
const search = async (page, value) => {
  const input = page.locator('#filter-search');
  await input.fill(value);
  await pause(page);
};
const schedule = async (page, card, date) => {
  await card.getByRole('button', { name: /add .* to calendar/i }).click();
  const dialog = page.getByRole('dialog', { name: 'Add to calendar' });
  await dialog.getByLabel('Date', { exact: true }).fill(date);
  await dialog.getByRole('button', { name: 'Add to calendar', exact: true }).click();
  await dialog.waitFor({ state: 'hidden' });
};
const openShopping = async page => {
  const list = page.getByRole('button', { name: 'Lists', exact: true });
  if (!(await list.isVisible())) await page.getByRole('button', { name: 'More Pantry actions' }).click();
  await list.click();
  const modal = page.getByRole('dialog', { name: 'Lists' });
  await modal.getByRole('button', { name: /^Smart Shopping/ }).click();
  await modal.getByRole('region', { name: 'Missing or Low Meal Plan Ingredients' }).waitFor({ state: 'visible' });
  return modal;
};
const seed = {
  'blissful-onboarding-dismissed': 'true',
  'blissful-measurement': 'metric',
  'blissful-app-state': JSON.stringify({
    activeView: 'meals',
    familyMembers: [{ id: 'synthetic-sam', name: 'Synthetic Sam', diets: ['Vegan'], birthday: '02-29' },
      { id: 'synthetic-lee', name: 'Synthetic Lee', preferences: 'Dislikes: Cauliflower' }],
    pantryInventory: { 'dairy-butter-unsalted': { quantity: 2, unit: 'cup' }, 'alt-butter-vegan': { quantity: 1, unit: 'cup' }, 'veg-cauliflower': { quantity: 0, unit: 'cup' } },
    mealFilters: { search: 'Crispy Smashed Potatoes with Herb Butter', familyMembers: ['synthetic-sam'], familyDietMode: 'with-swaps' }
  })
};
let browser, server;
async function context(viewport, data, mobile = false) {
  const ctx = await browser.newContext({ viewport, timezoneId: 'UTC', isMobile: mobile, hasTouch: mobile });
  await ctx.addInitScript(data => {
    if (location.origin !== 'http://127.0.0.1:4173' || localStorage.getItem('blissful-app-state')) return;
    Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
  }, data);
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  await page.clock.setFixedTime(new Date(report.fixedDate));
  page.on('pageerror', error => note('pageerror', error));
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.locator('#meal-grid').waitFor({ state: 'visible' });
  await page.waitForFunction(() => !!window.BlissfulApp && !!document.querySelector('#meal-grid')?.dataset.totalResults);
  return { ctx, page };
}
async function measure(label, repetitions, action, reset) {
  const times = [];
  for (let i = 0; i < repetitions + 3; i++) {
    if (reset) await reset(i);
    const start = performance.now();
    await action(i);
    if (i >= 3) times.push(performance.now() - start);
  }
  const ordered = times.slice().sort((a,b) => a-b);
  const median = (ordered[Math.floor((ordered.length - 1)/2)] + ordered[Math.ceil((ordered.length - 1)/2)])/2;
  report.samples[label] = { unit: 'ms', warmups: 3, n: times.length, samples: times, median, min: ordered[0], max: ordered.at(-1) };
  save();
}
async function run() {
  if (!process.version.startsWith('v24.')) throw new Error('Node 24 required');
  server = spawn(process.execPath, ['tests/browser/server.cjs'], { cwd: root, stdio: 'inherit' });
  for (let i=0; i<60; i++) {
    try { if ((await fetch(baseURL)).ok) break; } catch {}
    if (i === 59) throw new Error('Loopback server not available');
    await new Promise(r => setTimeout(r, 200));
  }
  browser = await chromium.launch();
  report.chromium = browser.version();
  const desktop = { width: 1440, height: 900 };
  let backup = null;
  const fixtureContext = await context(desktop, seed);
  try {
    const page = fixtureContext.page;
    await tryStep('fixture schedule reviewed recipe', async () => {
      const card = page.locator('#meal-grid [data-recipe-id="crispy-smashed-potatoes-herb-butter"]');
      await card.waitFor({ state: 'visible' });
      await card.getByRole('button', { name: 'Add to favorites', exact: true }).click();
      await schedule(page, card, '2026-12-07');
      await schedule(page, card, '2026-12-08');
      // Past date may be restricted; capture actual behavior, do not fabricate.
      await tryStep('fixture past schedule', () => schedule(page, card, '2026-12-06'));
    });
    await tryStep('fixture owned equipment', async () => {
      await nav(page, 'kitchen');
      const checkbox = page.locator('#kitchen-view input[type="checkbox"]:visible').first();
      await checkbox.check();
      await nav(page, 'meals');
    });
    await tryStep('fixture backup export', async () => {
      await search(page, '');
      await theme(page, 'dark');
      backup = await page.evaluate(() => window.BlissfulProductivity.createBackup(localStorage));
      fs.writeFileSync(path.join(out, 'synthetic-current-backup.json'), JSON.stringify(backup, null, 2));
      report.fixture.keys = Object.keys(backup.data);
      report.fixture.origin = 'Current checked-out SHA; synthetic seed plus actual UI actions; not an older-version export';
    });
    if (backup) await tryStep('backup round trip', async () => {
      const restored = await context(desktop, { 'blissful-onboarding-dismissed': 'true' });
      try {
        report.persistence = await restored.page.evaluate(backup => {
          const tools = window.BlissfulProductivity;
          tools.restoreBackup(backup, localStorage);
          const immediately = tools.createBackup(localStorage);
          const equalBeforeReload = Object.entries(backup.data).every(([k,v]) => immediately.data[k] === v);
          let rejected = false;
          try { tools.restoreBackup({ ...backup, data: { ...backup.data, 'blissful-app-state': '[]' } }, localStorage); } catch { rejected = true; }
          const afterInvalid = tools.createBackup(localStorage);
          const invalidUnchanged = JSON.stringify(immediately.data) === JSON.stringify(afterInvalid.data);
          tools.restoreBackup({ ...backup, data: { ...backup.data, 'uir-unknown-synthetic': 'discard' } }, localStorage);
          return { equalBeforeReload, rejected, invalidUnchanged, unknownExcluded: localStorage.getItem('uir-unknown-synthetic') === null };
        }, backup);
        await restored.page.reload({ waitUntil: 'networkidle' });
        const after = await restored.page.evaluate(() => window.BlissfulProductivity.createBackup(localStorage));
        report.persistence.changedKeysAfterReload = Object.keys(backup.data).filter(k => backup.data[k] !== after.data[k]);
        fs.writeFileSync(path.join(out,'synthetic-restored-backup.json'), JSON.stringify(after,null,2));
      } finally { await restored.ctx.close(); }
    });
  } finally { await fixtureContext.ctx.close(); }
  const fresh = { 'blissful-onboarding-dismissed': 'true' };
  const states = [['fresh',fresh]];
  if (backup) states.push(['populated',backup.data]);
  for (const [state,data] of states) for (const [width,height] of [[1920,1080],[1440,900],[375,812],[412,915]]) for (const mode of ['light','dark']) {
    const label = state + '-' + width + 'x' + height + '-' + mode;
    await tryStep(label, async () => {
      const {ctx,page} = await context({width,height},data,width<768);
      try {
        await theme(page,mode);
        for (const view of viewNames) await tryStep(label + '-' + view, async () => {
          await nav(page,view);
          await page.evaluate(() => scrollTo(0,0));
          await snap(page,label + '-' + view);
          report.matrix.push({ state, width, height, mode, view, ...await metrics(page) });
        });
        if (width === 1440) await tryStep(label + '-assets', async () => {
          fs.writeFileSync(path.join(out,label+'-assets.json'),JSON.stringify(await assets(page),null,2));
          await nav(page,'meals');
          const summary = page.locator('#meal-grid .meal-card summary').first();
          if (await summary.isVisible()) { await summary.click(); await snap(page,label+'-recipe-detail'); }
          await page.locator('#settings-panel > summary').click();
          await snap(page,label+'-settings');
          await page.locator('#settings-panel > summary').click();
        });
        if (width===412) await tryStep(label+'-overflow', async () => {
          await nav(page,'pantry');
          const button = page.getByRole('button',{name:'More Pantry actions'});
          if (!(await button.isVisible())) { report.overflow.push({label,visible:false}); return; }
          await button.scrollIntoViewIfNeeded();
          const hit = await button.evaluate(el => {
            const r=el.getBoundingClientRect(), top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
            return { rect:{x:r.x,y:r.y,width:r.width,height:r.height}, hit:top?.outerHTML.slice(0,300), belongsToButton: !!top && (el===top || el.contains(top)) };
          });
          let clicked=true,error=null;
          try { await button.click({timeout:2500}); } catch(e) { clicked=false; error=String(e.message).slice(0,1500); }
          report.overflow.push({label,visible:true,hit,clicked,error});
          await snap(page,label+'-pantry-overflow');
        });
      } finally { await ctx.close(); }
    });
  }
  await tryStep('desktop performance and lifecycle', async () => {
    const {ctx,page} = await context(desktop,backup?.data || fresh);
    try {
      await theme(page,'light');
      await nav(page,'meals');
      await search(page,'');
      await tryStep('search timings',()=>measure('recipe-search',10,async()=>{await search(page,'quinoa');},async()=>{await search(page,'');}));
      await search(page,'');
      const fav = page.locator('#favorite-filter');
      await tryStep('filter timings',()=>measure('favorite-filter-toggle',10,async()=>{await fav.click();await pause(page);}));
      if (await fav.getAttribute('aria-pressed')==='true') await fav.click();
      await tryStep('pagination timings',()=>measure('recipe-next-page',10,async()=>{await page.locator('[data-recipe-page-action="next"]').click();await pause(page);},async()=>{const prev=page.locator('[data-recipe-page-action="previous"]');if(await prev.isEnabled())await prev.click();}));
      await tryStep('recipe detail timings',()=>measure('recipe-detail-toggle',10,async()=>{await page.locator('#meal-grid .meal-card summary').first().click();await pause(page);}));
      await tryStep('initial usable render timings',()=>measure('reload-to-meal-grid',10,async()=>{await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!document.querySelector('#meal-grid')?.dataset.totalResults);await pause(page);}));
      await nav(page,'pantry');
      await tryStep('pantry search timings',()=>measure('pantry-search',10,async()=>{await search(page,'butter');},async()=>{await search(page,'');}));
      await search(page,'');
      for(let i=0;i<10;i++){
        for(const view of viewNames) await nav(page,view);
        await nav(page,'pantry');
        await tryStep('shopping cycle '+i,async()=>{
          const start=performance.now();
          const lists=await openShopping(page);
          const duration=performance.now()-start;
          if(i===0) await snap(page,'desktop-smart-shopping');
          await page.keyboard.press('Escape');
          if(await lists.isVisible()) {
            const close=lists.getByRole('button',{name:/close/i}).first();
            await close.click();
          }
          await lists.waitFor({state:'hidden'});
          report.lifecycle.push({cycle:i,shoppingOpenMs:duration,...await metrics(page)});
        });
      }
    } finally { await ctx.close(); }
  });
  report.historicalCompatibility = 'No genuine earlier-version exported fixture generated by this collector. Current-version round trip only.';
  save();
}
run().catch(e=>note('fatal',e)).finally(async()=>{
  if(browser)await browser.close();
  if(server)server.kill();
  save();
  console.log('UIR_BASELINE_SUMMARY '+JSON.stringify({sha:report.sha,node:report.node,chromium:report.chromium,screenshots:report.screenshots.length,matrix:report.matrix.length,samples:Object.fromEntries(Object.entries(report.samples).map(([k,v])=>[k,{n:v.n,median:v.median,min:v.min,max:v.max}])),persistence:report.persistence,overflow:report.overflow,lifecycle:report.lifecycle,errors:report.errors}));
  if(report.errors.length || report.matrix.length!==80 || !report.persistence.equalBeforeReload || !report.persistence.rejected || !report.persistence.invalidUnchanged || !report.persistence.unknownExcluded) process.exitCode=1;
});
