// Targeted baseline only. See docs/ui-revision-baseline-audit.md for reproduction.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');
const { chromium } = require('@playwright/test');
const { nav, pause, schedule, seed, theme, openShopping } = require('./uir-02b.cjs');

const old = '73ab0c95eb75a112b9c9f75dace2a48b4f87c998';
const root = path.resolve(__dirname, '../..');
const history = path.resolve(process.env.UIR_HISTORY || 'work.local/old');
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const out = path.join(root, 'test-results/uir-02f');
fs.mkdirSync(out, { recursive: true });
const write = (name, data) => fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(data, null, 2) + '\n');
const desktop = { width: 1440, height: 900 }, mobile = { width: 375, height: 812 };
const env = { sha: git(root,'rev-parse','HEAD'), node: process.version, os: process.platform + ' ' + require('node:os').release(), timezone: 'UTC' };
const app = 'blissful-app-state', appearance = 'blissful-theme', holiday = 'blissful-holiday-themes';
const recipe = 'crispy-smashed-potatoes-herb-butter';
const sentinel = { 'blissful-pantry-lists': JSON.stringify({}) };
const base = { 'blissful-onboarding-dismissed': 'true', 'uir-unrelated': 'keep' };
const day = '2026-12-07', christmas = '2026-12-25';
const holidaySeed = (enabled = true, holidays = ['christmas-day']) => JSON.stringify({ enabled, holidays });
const errors = [];
let browser;
const servers = [];
async function serve(dir) {
  const server = http.createServer((req, res) => {
    const file = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
    if (!/^(index\.html|favicon\.svg|(scripts|styles|data)\/[\w.-]+\.(css|js))$/.test(file)) return res.writeHead(404).end();
    fs.readFile(path.join(dir, file), (err, data) => {
      if (err) return res.writeHead(404).end();
      res.setHeader('Content-Type', {'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'}[path.extname(file)]);
      res.end(data);
    });
  });
  await new Promise((resolve,reject) => server.once('error',reject).listen(0,'127.0.0.1',resolve));
  servers.push(server);
  return 'http://127.0.0.1:' + server.address().port;
}
let current;
async function visit(data, fn, { viewport = desktop, url = current, date = day, hold = false } = {}) {
  const context = await browser.newContext({viewport, timezoneId:'UTC', isMobile:viewport === mobile, hasTouch:viewport === mobile,
    storageState:{ cookies:[], origins:[{origin:url,localStorage:Object.entries(data).map(([name,value])=>({name,value}))}] } });
  try {
    const p = await context.newPage();
    p.setDefaultTimeout(20000);
    p.on('pageerror', e => errors.push(String(e)));
    // Keep native Performance and timers. Only calendar time is fixed.
    await p.addInitScript(date => {
      const Real = Date, now = Real.parse(date + 'T12:00:00Z');
      window.Date = new Proxy(Real, {
        construct:(target,args) => new Real(...(args.length ? args : [now])),
        apply:() => new Real(now).toString(),
        get:(target,key) => key === 'now' ? () => now : target[key]
      });
      performance.setResourceTimingBufferSize(2000);
      window.themeEvents = [];
      new MutationObserver(() => window.themeEvents.push([performance.now(),document.documentElement.dataset.theme]))
        .observe(document,{subtree:true,attributes:true,attributeFilter:['data-theme']});
    },date);
    let release;
    if (hold) {
      const gate = new Promise(resolve => { release = resolve; });
      // Allow the parser-blocking appearance bootstrap, hold all deferred application work.
      await p.route('**/*.js*', async route => {
        if (!route.request().url().endsWith('/theme-startup.js')) await gate;
        await route.continue();
      });
    }
    const loading = p.goto(url,{waitUntil:'networkidle'});
    if (hold) {
      try {
        await p.locator('#settings-panel > summary').waitFor();
        await pause(p);
        await hold(p);
      } finally {
        release();
        await loading;
      }
    } else await loading;
    await p.waitForFunction(() => !!window.BlissfulProductivity && !!window.BlissfulApp);
    await pause(p);
    return await fn(p);
  } finally { await context.close(); }
}
const shot = (p,name) => p.screenshot({path:path.join(out,name + '.png'),timeout:15000});
const backup = p => p.evaluate(() => BlissfulProductivity.createBackup(localStorage));
const store = p => p.evaluate(() => ({...localStorage}));
const restore = (p,b) => p.evaluate(b => BlissfulProductivity.restoreBackup(b,localStorage),b);
const reload = async p => { await p.reload({waitUntil:'networkidle'}); await pause(p); };
const diff = (a,b) => [...new Set([...Object.keys(a),...Object.keys(b)])].filter(k => a[k] !== b[k]);
async function historical() {
  if (git(history,'rev-parse','HEAD') !== old || git(history,'status','--porcelain')) throw Error('Need clean historical checkout');
  const url = await serve(history);
  const initial = {...seed, [holiday]:holidaySeed(), 'blissful-pantry-favorites':'["veg-cauliflower"]'};
  const state = JSON.parse(seed[app]);
  state.mealFilters = { search: state.mealFilters.search };
  initial[app] = JSON.stringify(state);
  const b = await visit(initial, async p => {
    for (const d of ['07','08','06']) await schedule(p,p.locator('#meal-grid [data-recipe-id="'+recipe+'"]'),'2026-12-'+d,d==='08'?1:0);
    await nav(p,'kitchen');
    await p.locator('#kitchen-view input[type=checkbox]:visible').first().check();
    await nav(p,'pantry');
    const list = p.locator('#pantry-grid .pantry-list-selector:visible').first();
    await list.selectOption(await list.locator('option').evaluateAll(opts=>opts.find(o=>o.value).value));
    await nav(p,'meals');
    await theme(p,'dark');
    const b = await backup(p);
    write('historical-backup',b);
    write('origin',{old,initial,storage:await store(p),omitted:diff(await store(p),b.data)});
    return b;
  },{url});
  await verifyHistorical(b);
}
async function verifyHistorical(b = require('./fixtures/73ab0c9-backup.json')) {
  await visit({...base,...sentinel},async p => {
    const before = await store(p);
    await restore(p,b);
    const immediate = await store(p);
    await reload(p);
    const after = await store(p), exported = await backup(p);
    const result = {before,immediate,after,exported,immediateMismatch:diff(b.data,immediate).filter(k=>k in b.data),
      changes:diff(b.data,exported.data), unrelated:after['uir-unrelated']};
    write('restore',result);
    await nav(p,'meal-plan');
    await shot(p,'historical-plan');
    await nav(p,'pantry');
    p.setDefaultTimeout(60000);
    await openShopping(p);
    await shot(p,'historical-shopping');
  });
}


const settings = '#settings-panel > summary';
async function openSettings(p) {
  if (!await p.locator('#settings-panel').evaluate(e=>e.open)) await p.locator(settings).click();
}
async function snapshot(p) {
  await pause(p);
  return p.evaluate(() => {
    const root = document.documentElement, css = getComputedStyle(root);
    const aliases = ['--brand','--neutral','--accent-1','--accent-2'];
    const roles = [...aliases,'--brand-tint','--palette-brand','--palette-page','--palette-accent-1','--palette-accent-2','--brand-primary','--surface-page','--brand-success-soft','--brand-accent-soft','--text-primary','--focus-ring'];
    const values = s => Object.fromEntries(roles.map(k=>[k,s.getPropertyValue(k).trim()]));
    const controls = {};
    for (const selector of ['body','#primary-nav [aria-current=page]','.meal-card__schedule-button','.productivity-badge',
      '.settings-panel__content','#mode-toggle [aria-pressed=true]',':focus-visible','[role=dialog]','dialog[open]']) {
      const el = [...document.querySelectorAll(selector)].find(e=>e.getClientRects().length);
      if (!el) continue;
      const s = getComputedStyle(el);
      let bg = null;
      for (let n=el;n;n=n.parentElement) {
        const c = getComputedStyle(n);
        if (c.backgroundImage !== 'none' || c.backgroundColor.startsWith('rgba') && !c.backgroundColor.endsWith(', 0)')) break;
        if (c.backgroundColor.startsWith('rgb(')) { bg=c.backgroundColor; break; }
      }
      const lum = color => color.match(/[\d.]+/g).map(Number).reduce((sum,v,i)=>{
        v/=255;
        return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      },0)+.05;
      const ratio = c => bg && c.startsWith('rgb(') ? +Math.max(lum(c)/lum(bg),lum(bg)/lum(c)).toFixed(2) : null;
      controls[selector] = {text:el.innerText.slice(0,35),color:s.color,fill:s.backgroundColor,bg,border:s.borderTop,
        outline:s.outline,ratio:ratio(s.color),borderVsFill:ratio(s.borderTopColor)};
    }
    return {mode:root.dataset.theme,scheme:css.colorScheme,holiday:root.dataset.holidayTheme||null,label:root.dataset.holidayThemeLabel,
      stored:localStorage['blissful-theme'],preferences:localStorage['blissful-holiday-themes'],sentinel:localStorage['uir-unrelated'],
      inputs:[...document.querySelectorAll('#theme-palette input[type=text]')].map(e=>[e.dataset.colorRole,e.value]),
      selected:document.querySelector('#mode-toggle [aria-pressed=true]')?.dataset.theme,
      inline:values(root.style),computed:values(css),controls};
  });
}
async function timings(p) {
  return p.evaluate(() => {
    const resources = performance.getEntriesByType('resource').filter(e=>/\.(css|js)(\?|$)/.test(e.name))
      .map(e=>[new URL(e.name).pathname,e.initiatorType,e.startTime,e.responseEnd,e.duration,e.transferSize]);
    const matching = [];
    for (const sheet of document.styleSheets) for (const rule of sheet.cssRules) {
      if (!rule.selectorText || !document.documentElement.matches(rule.selectorText)) continue;
      for (const key of ['--brand','--neutral','--accent-1','--accent-2','--brand-primary','--surface-page','--brand-success-soft','--brand-accent-soft']) {
        if (rule.style.getPropertyValue(key)) matching.push([sheet.href?.split('/').pop(),rule.selectorText,key,rule.style.getPropertyValue(key),rule.style.getPropertyPriority(key)]);
      }
    }
    return {resources,matching,paints:performance.getEntriesByType('paint').map(e=>[e.name,e.startTime]),themeEvents,
      initialized:!!window.BlissfulApp};
  });
}
const custom = {
  light:{main:'#13579b',background:'#feaabc',accent1:'#127755',accent2:'#bc2356'},
  dark:{main:'#abd123',background:'#154365',accent1:'#987654',accent2:'#acdeff'}
};
async function themes() {
  for (const viewport of [desktop,mobile]) {
    const prefix = viewport.width+'-', results = {};
    const record = async (p,key) => {
      results[key] = await snapshot(p);
      write(prefix+'themes',results);
    };
    let saved, defaults;
    await visit(base,async p=>{
      await record(p,'fresh');
      await theme(p,'dark');
      await record(p,'switch');
      await reload(p);
      await record(p,'reload');
      defaults = (await store(p))[appearance];
    },{viewport});
    await visit({...seed,...base,[holiday]:holidaySeed()},async p=>{
      await openSettings(p);
      for (const mode of ['light','dark']) {
        await p.locator('#mode-toggle [data-theme='+mode+']').click();
        for (const [role,color] of Object.entries(custom[mode])) {
          const field = p.locator('input[type=text][data-color-role='+role+']');
          await openSettings(p);
          const advanced = p.locator('#productivity-settings-advanced');
          results.advancedDisplay = await advanced.evaluate(e=>getComputedStyle(e).display);
          if (await advanced.isVisible() && !await advanced.evaluate(e=>e.open)) await advanced.locator('summary').click();
          const visible = await field.isVisible();
          results[mode+'-'+role+'-visible'] = visible;
          if (visible) {
            await field.fill(color);
            await field.press('Tab');
          } else {
            await field.evaluate((e,color)=>{ e.value=color; e.dispatchEvent(new Event('change',{bubbles:true})); },color);
          }
        }
        await openSettings(p);
        await record(p,'edit-'+mode);
        await shot(p,prefix+'palette-'+mode);
      }
      await reload(p);
      await record(p,'custom-reload');
      saved = await backup(p);
    },{viewport});
    const palette = saved.data[appearance];
    await visit(base,async p=>{
      await restore(p,saved);
      await reload(p);
      await record(p,'import');
      results.backupChanges = diff(saved.data,(await backup(p)).data);
    },{viewport});
    const cases = {
      mode:{mode:'dark'}, partial:{mode:'light',palettes:{light:{brand:'#123'}}},
      legacy:{mode:'light',palettes:{light:{primary:'#abc',main:'#bbb',background:'#def',accent:'#456',accentSecondary:'#789'},dark:{main:'#123'}}},
      invalid:{mode:'invalid',palettes:{light:{brand:'#12',neutral:'bogus',accent1:'#abcdef',accent2:'#zzzzzz'}}},
      malformed:'{broken', defaults, allowed:palette, disabled:palette, excluded:palette, ordinary:palette
    };
    for (const [key,v] of Object.entries(cases)) {
      const prefs = holidaySeed(key!=='disabled',key==='excluded'?['new-years-day']:['christmas-day']);
      const data = {...base,[appearance]:typeof v==='string'?v:JSON.stringify(v),[holiday]:prefs};
      await visit(data,async p=>{
        await record(p,key);
        if (['allowed','legacy','ordinary','disabled','excluded','partial','invalid'].includes(key)) {
          await theme(p,results[key].mode==='light'?'dark':'light');
          await record(p,key+'-switch');
        }
      },{viewport,date:['allowed','disabled','excluded'].includes(key)?christmas:day});
    }
    for (const [key,value] of Object.entries({fresh:null,dark:defaults,custom:palette})) {
      const data = value ? {...seed,[appearance]:value} : {};
      const id = prefix+key;
      const capture = async (p,phase) => {
        await shot(p,id+'-'+phase);
        const timing = await timings(p);
        write(id+'-'+phase,{...timing,state:await snapshot(p)});
        if (phase==='native' && !['.css','.js'].every(ext=>timing.resources.some(r=>r[0].endsWith(ext)))) throw Error('Missing resource timings');
      };
      await visit(data,p=>capture(p,'native'),{viewport});
      await visit(data,p=>capture(p,'released'),{viewport,hold:p=>capture(p,'before')});
    }
  }
}
const dialogs = [
  ['preview','meals','.productivity-dashboard__recipe-chip','#recipe-preview-dialog'],
  ['restock','pantry','.pantry-workspace__add-item','#pantry-restock-wizard'],
  ['item','pantry','.pantry-item-settings__trigger','#pantry-item-settings-dialog'],
  ['manage','family','[aria-controls=family-manage-dialog]','#family-manage-dialog'],
  ['dislike','family','button[aria-label^="Add dislikes for"]','dialog.family-dislikes-picker']
      ];
async function overlays() {
  for (const viewport of [desktop,mobile]) for (const mode of ['light','dark']) {
    const prefix = viewport.width+'-'+mode+'-';
    const results = {};
    async function step(key,fn) {
      try { await fn(); } catch (e) { errors.push(prefix+key+': '+e.message.slice(0,320)); }
      write(prefix+key,results[key] || {});
      console.log(prefix+key,errors.at(-1)||'');
    }
    const appearanceValue = JSON.stringify({mode,palettes:Object.fromEntries(Object.entries(custom).map(([key,c])=>
      [key,{brand:c.main,neutral:c.background,accent1:c.accent1,accent2:c.accent2}]))});
    await step('setup',async()=>{
      results.setup=[];
      for (const action of ['skip','save']) await visit({},async p=>{
        if (mode==='dark') await theme(p,mode);
        const card = p.locator('#productivity-onboarding');
        await card.waitFor({timeout:3500});
        await card.scrollIntoViewIfNeeded();
        const field = card.locator('input[name=householdName]');
        await field.focus();
        const row = {action,count:await card.count(),y:await p.evaluate(()=>scrollY)};
        await shot(p,prefix+'setup-'+action);
        await p.keyboard.press('Escape');
        row.afterEscape=await card.isVisible();
        if (action==='save') await field.fill('Synthetic Home');
        await card.locator('.productivity-onboarding__'+(action==='skip'?'dismiss':'submit')).press('Enter');
        await card.waitFor({state:'hidden'});
        row.after=await p.evaluate(()=>[scrollY,document.activeElement.tagName,localStorage['blissful-onboarding-dismissed']]);
        await reload(p);
        row.afterReload=await card.count();
        row.saved=(await store(p))[app].includes('Synthetic Home');
        results.setup.push(row);
      },{viewport});
    });
    await visit({...seed,[appearance]:appearanceValue,[holiday]:holidaySeed()},async p=>{
      p.setDefaultTimeout(12000);
      for (const [key,view,trigger,selector] of dialogs) await step(key,async()=>{
        await nav(p,view);
        const button = p.locator(trigger+':visible').first(), panel = p.locator(selector);
        const rows = results[key] = [];
        const focus = () => panel.evaluate(e=>({inside:e.contains(document.activeElement),
          active:document.activeElement.className,y:scrollY}));
        for (const keypress of ['Enter','Space']) {
          await button.waitFor({timeout:4000});
          await button.evaluate(e=>{e.scrollIntoView({block:'center'});e.focus({preventScroll:true});});
          await pause(p);
          const row = {keypress,before:await p.evaluate(()=>scrollY)};
          rows.push(row);
          await p.keyboard.press(keypress);
          await panel.first().waitFor({timeout:4500});
          await pause(p);
          row.count=await panel.count();
          row.open=await focus();
          if (keypress==='Enter') {
            await shot(p,prefix+key);
            row.state=await snapshot(p);
          }
          const tabStops=panel.locator('button:visible:enabled,input:visible:enabled,select:visible:enabled,a[href]:visible,textarea:visible:enabled');
          for (const [key,stop] of [['Tab',tabStops.last()],['Shift+Tab',tabStops.first()]]) {
            await stop.focus();
            await p.keyboard.press(key);
            row[key]=await focus();
          }
          await p.keyboard.press('Escape');
          await pause(p);
          row.escapeClosed=!await panel.isVisible();
          if (!row.escapeClosed) await panel.locator('button[aria-label^=Close]').first().click();
          await pause(p);
          row.after=await button.evaluate(e=>({returned:e===document.activeElement,y:scrollY,
            dialogs:[...document.querySelectorAll('dialog,[role=dialog]')].filter(d=>d.getClientRects().length).length}));
        }
      });
      await step('backup',async()=>{
        await nav(p,'meals');
        const rows = results.backup = [];
        const summary = p.locator(settings), details=p.locator('.productivity-backup');
        for (let i=0;i<2;i++) {
          const row = {before:await p.evaluate(()=>scrollY)};
          rows.push(row);
          if (await p.locator('#settings-panel').evaluate(e=>e.open)) await summary.click();
          await summary.press('Enter');
          if (!await details.evaluate(e=>e.open)) await details.locator('summary').press('Enter');
          row.count=await details.count();
          const exp=details.getByText('Export backup',{exact:true});
          await exp.scrollIntoViewIfNeeded();
          await shot(p,prefix+'backup-'+i);
          const [download]=await Promise.all([p.waitForEvent('download'),exp.press('Enter')]);
          const file=await download.path();
          const b=JSON.parse(fs.readFileSync(file,'utf8'));
          row.keys=Object.keys(b.data);
          await p.keyboard.press('Escape');
          await pause(p);
          row.escape=await summary.evaluate(e=>({closed:!e.parentElement.open,returned:e===document.activeElement,y:scrollY}));
          await openSettings(p);
          if (!await details.evaluate(e=>e.open)) await details.locator('summary').press('Enter');
          await p.evaluate(()=>localStorage.removeItem('blissful-theme'));
          const [chooser]=await Promise.all([p.waitForEvent('filechooser'),details.getByText('Import backup',{exact:true}).press('Enter')]);
          await Promise.all([p.waitForEvent('load'),chooser.setFiles(file)]);
          await p.waitForLoadState('networkidle');
          row.status=await p.locator('.productivity-backup__status').textContent();
          row.changes=diff(b.data,(await backup(p)).data);
          row.reloaded=await p.evaluate(()=>[scrollY,document.activeElement.tagName,document.documentElement.dataset.theme]);
          await openSettings(p);
          await details.scrollIntoViewIfNeeded();
          await shot(p,prefix+'import-'+i);
        }
      });
    },{viewport});
  }
}

async function historicalChecks() {
  const fixture = process.argv[2] ? require('./fixtures/73ab0c9-backup.json') : require(path.join(out,'historical-backup.json'));
  await visit(base,async p=>{
    const before=await store(p);
    const malformed=structuredClone(fixture);
    malformed.data[app]='{broken';
    const result={};
    try { await restore(p,malformed); } catch(e) { result.rejected=e.message; }
    result.mutations=diff(before,await store(p));
    const extra=structuredClone(fixture);
    extra.data['uir-unrelated']='overwrite';
    await restore(p,extra);
    result.sentinel=(await store(p))['uir-unrelated'];
    await reload(p);
    await nav(p,'meal-plan');
    await p.getByRole('button',{name:'Tuesday, December 8, 2026, 1 planned item'}).click();
    const modal=p.locator('#meal-plan-day-modal');
    result.detail=await modal.innerText();
    result.attendance=await modal.locator('button').evaluateAll(buttons=>buttons.map(b=>[b.ariaLabel,b.disabled]));
    await shot(p,'historical-attendance');
    write('historical-checks',result);
  });
}

// Separate direct Escape from the effects of tabbing out of a dialog.
async function focusChecks() {
  for (const viewport of [desktop,mobile]) {
    const result={};
    await visit(seed,async p=>{
      for (const [key,view,trigger,selector] of dialogs) {
        await nav(p,view);
        const buttons=p.locator(trigger+':visible');
        const button=key==='item'?buttons.nth(20):buttons.first();
        const panel=p.locator(selector);
        await button.evaluate(e=>{e.scrollIntoView({block:'center'}); e.focus({preventScroll:true});});
        await pause(p);
        const state=()=>button.evaluate(e=>({y:scrollY,returned:document.activeElement===e,
          focus:document.activeElement.tagName,active:document.activeElement.className,documentFocus:document.hasFocus()}));
        const row=result[key]={before:await state()};
        await p.keyboard.press('Enter');
        await panel.waitFor();
        await pause(p);
        row.open=await state();
        await p.keyboard.press('Escape');
        await panel.waitFor({state:'hidden'});
        await pause(p);
        row.after=await state();
        write(viewport.width+'-direct',result);
        if (key==='dislike') {
          await button.press('Enter');
          await panel.waitFor();
          row.modal=await panel.evaluate(e=>e.matches(':modal'));
          await panel.locator('button:enabled:visible').last().focus();
          row.loop=[];
          for (let i=0;i<3;i++) {
            await p.keyboard.press('Tab');
            row.loop.push(await panel.evaluate(e=>[document.hasFocus(),document.activeElement.tagName,e.contains(document.activeElement)]));
          }
          await p.keyboard.press('Escape');
          write(viewport.width+'-direct',result);
        }
      }
    },{viewport});
  }
}

async function main() {
  if (!process.version.startsWith('v24.')) throw Error('Use Node 24');
  const sections = [historical, historicalChecks, themes, overlays, focusChecks];
  const requested = process.argv[2];
  const selected = requested ? [...sections, verifyHistorical].filter(fn=>fn.name===requested) : sections;
  if (!selected.length) throw Error('Unknown diagnostic section: '+requested);
  current = await serve(root);
  browser = await chromium.launch();
  env.chromium = browser.version();
  // A successful section means collection completed. Inspect the recorded product outcomes separately.
  for (const task of selected) {
    if (task===historicalChecks && selected.includes(historical) && process.exitCode) continue;
    try { await task(); } catch (e) { errors.push(e.stack); }
    write(task.name+'-run',{...env,errors});
    console.log(task.name, errors);
    if (errors.length) process.exitCode = 1;
    errors.length = 0;
  }
}
main().finally(async () => {
  await Promise.all(servers.map(s=>new Promise(resolve=>{
    s.close(resolve);
    s.closeAllConnections();
  })));
  await browser?.close();
});
