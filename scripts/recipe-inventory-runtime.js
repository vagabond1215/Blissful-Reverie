;(function (global) {
  const core = global.BlissfulInventoryUnits || (typeof require === 'function' ? require('./inventory-units-core.js') : {});
  const APP_STATE_KEY = 'blissful-app-state';
  const PROFILE_KEY = core.PROFILE_STORAGE_KEY || 'blissful-inventory-unit-profiles';
  const USAGE_KEY = 'blissful-pantry-usage';
  const recipes = Array.isArray(global.BLISSFUL_RECIPES) ? global.BLISSFUL_RECIPES : [];
  const ingredients = Array.isArray(global.BLISSFUL_INGREDIENTS) ? global.BLISSFUL_INGREDIENTS : [];
  const ingredientBySlug = new Map(ingredients.map((ingredient) => [ingredient?.slug, ingredient]));
  const recipeById = new Map(recipes.filter((recipe) => recipe?.id).map((recipe) => [String(recipe.id), recipe]));

  const isRecord = (value) => value && typeof value === 'object' && !Array.isArray(value);
  const readJson = (key, fallback) => {
    try { const raw = global.localStorage?.getItem?.(key); return raw ? JSON.parse(raw) : fallback; } catch (error) { return fallback; }
  };
  const writeJson = (key, value) => {
    try { global.localStorage?.setItem?.(key, JSON.stringify(value)); return true; } catch (error) { return false; }
  };
  const getState = () => {
    const value = readJson(APP_STATE_KEY, {});
    return isRecord(value) ? value : {};
  };
  const getProfiles = () => core.normalizeProfiles?.(readJson(PROFILE_KEY, {})) || {};
  const getServingScale = (recipe, state) => {
    const base = Number(recipe?.baseServings) || 1;
    const override = Number(state?.servingOverrides?.[recipe?.id]);
    return Number.isFinite(override) && override > 0 ? override / base : 1;
  };

  const commitInventory = (inventory) => {
    const state = getState();
    state.pantryInventory = isRecord(inventory) ? inventory : {};
    if (!writeJson(APP_STATE_KEY, state)) return false;
    if (typeof global.BlissfulApp?.applyStarterState === 'function') {
      try { global.BlissfulApp.applyStarterState(state); } catch (error) {}
    }
    global.dispatchEvent?.(new CustomEvent('blissful-inventory-change', { detail: { inventory: state.pantryInventory } }));
    return true;
  };

  const recordUsage = (changes) => {
    const append = global.BlissfulShopping?.appendUsageEvent;
    if (typeof append !== 'function' || !Array.isArray(changes) || !changes.length) return;
    let history = readJson(USAGE_KEY, {});
    changes.forEach((change) => {
      history = append(history, {
        slug: change.slug,
        before: change.before,
        after: change.after,
        unit: change.unit,
      });
    });
    writeJson(USAGE_KEY, history);
  };

  const summarizeConsumption = (result) => {
    if (!result?.ok) {
      if (result?.reason === 'unavailable-make-process') return 'This homemade batch cannot be added to Pantry. No quantities changed.';
      if (result?.reason === 'unavailable-swap') return 'The shown swap cannot be applied to tracked Pantry stock. No quantities changed.';
      if (result?.reason === 'insufficient-stock') return 'Not enough tracked Pantry stock to apply this recipe.';
      if (result?.reason === 'incompatible-existing-unit' || result?.reason === 'incompatible-unit') {
        return 'A tracked Pantry item needs a compatible unit or package conversion first.';
      }
      return 'Pantry quantities were not changed.';
    }
    if (result.produced) {
      const { slug, amount, unit } = result.produced;
      const name = ingredientBySlug.get(slug)?.name || result.outputName || slug;
      return `Made ${name}: added ${amount} ${unit} to Pantry and used the batch ingredients.`;
    }
    const changed = result.changes?.length || 0;
    const skipped = result.skipped?.length || 0;
    if (!changed) return skipped ? 'No tracked, convertible Pantry quantities were changed.' : 'No Pantry quantities were needed.';
    return skipped
      ? `Used ${changed} tracked Pantry item${changed === 1 ? '' : 's'}; ${skipped} untracked/unsupported item${skipped === 1 ? '' : 's'} left unchanged.`
      : `Used ${changed} tracked Pantry item${changed === 1 ? '' : 's'}.`;
  };

  const getActionSelection = (authoredRecipe) => {
    const selection = global.BlissfulApp?.getEffectiveCookingRecipe?.(authoredRecipe?.id);
    if (authoredRecipe?.id && selection?.recipe?.id === authoredRecipe.id) {
      return { recipe: selection.recipe, swaps: Array.isArray(selection.swaps) ? selection.swaps : [] };
    }
    return { recipe: authoredRecipe, swaps: [] };
  };

  const prepareMakeProcess = (recipe, processes, servingScale) => {
    const requested = recipe?.makes;
    const process = (Array.isArray(processes) ? processes : []).find((entry) => entry?.id === requested?.processId);
    const normalizeUnit = core.normalizeUnit;
    if (!requested || !process?.output || !Array.isArray(process.inputs) || !Array.isArray(recipe.ingredients)
      || typeof normalizeUnit !== 'function'
      || !normalizeUnit(requested.unit)
      || process.output.slug !== requested.slug
      || Number(process.output.quantity) !== Number(requested.quantity)
      || normalizeUnit(process.output.unit) !== normalizeUnit(requested.unit)
      || !Number.isFinite(servingScale) || servingScale <= 0) return null;
    const inputKey = (slug, quantity, unit) => JSON.stringify([slug, Number(quantity), normalizeUnit(unit)]);
    if (recipe.ingredients.some((item) => item.pantryExempt === true && !core.isPantryExemptRecipeLine(item))) return null;
    const recipeInputs = recipe.ingredients.filter((item) => !core.isPantryExemptRecipeLine(item))
      .map((item) => inputKey(item.token, item.quantity, item.unit)).sort();
    const processInputs = process.inputs.map((item) => inputKey(item.slug, item.quantity, item.unit)).sort();
    if (recipeInputs.length !== processInputs.length || recipeInputs.some((item, index) => item !== processInputs[index])) return null;
    return {
      ...process,
      inputs: process.inputs.map((item) => ({ ...item, quantity: Number(item.quantity) * servingScale })),
      output: { ...process.output, quantity: Number(process.output.quantity) * servingScale },
    };
  };

  const executeRecipePantryAction = ({
    inventory = {}, recipe, swaps = [], processes = [], ingredients: catalog = [], matching = {}, profiles = {}, servingScale = 1,
  } = {}) => {
    if (recipe?.makes) {
      const process = !swaps.length && prepareMakeProcess(recipe, processes, servingScale);
      if (!process || typeof core.executeProcess !== 'function') {
        return { ok: false, reason: 'unavailable-make-process', inventory };
      }
      const result = core.executeProcess({ inventory, process, profiles });
      return result?.ok ? { ...result, changes: result.consumed, outputName: process.name } : result;
    }

    const result = core.consumeRecipe?.({ inventory, recipe, ingredients: catalog, matching, profiles, servingScale });
    if (!result?.ok || !swaps.length) return result;

    // The legacy cook path may skip untracked lines. Never debit other items if
    // a swap explicitly shown to the user would be skipped or be unverified.
    const swappedSlugs = new Set(swaps.map((swap) => swap.substituteSlug));
    const changedSlugs = new Set(result.changes.map((change) => change.slug));
    if (result.skipped.some((item) => swappedSlugs.has(item.slug || item.entry?.token))
      || [...swappedSlugs].some((slug) => !slug || !changedSlugs.has(slug))) {
      return { ok: false, reason: 'unavailable-swap', inventory };
    }
    return result;
  };

  const cookRecipe = (authoredRecipe) => {
    const state = getState();
    const { recipe, swaps } = getActionSelection(authoredRecipe);
    const inventory = isRecord(state.pantryInventory) ? state.pantryInventory : {};
    const result = executeRecipePantryAction({
      inventory, recipe, swaps, processes: global.BLISSFUL_INGREDIENT_PROCESSES,
      ingredients, matching: global.BlissfulMatching || {}, profiles: getProfiles(),
      servingScale: getServingScale(recipe, state),
    });
    if (result?.ok && (result.changes?.length || result.produced)) {
      if (!commitInventory(result.inventory)) return { ok: false, reason: 'storage-unavailable', inventory };
      recordUsage(result.changes);
    }
    return result;
  };

  const enhanceCard = (card) => {
    if (!(card instanceof HTMLElement) || card.querySelector('.recipe-inventory-action')) return;
    const recipe = recipeById.get(String(card.dataset.recipeId || ''));
    if (!recipe) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'recipe-inventory-action';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'recipe-inventory-action__button';
    const selection = getActionSelection(recipe);
    button.textContent = recipe.makes ? 'Make & add to Pantry'
      : selection.swaps.length ? 'Cook with swaps & use Pantry' : 'Cook & use Pantry';
    button.title = recipe.makes ? 'Use one batch of ingredients, scaled to the serving selection, and add the yield to Pantry.'
      : selection.swaps.length
        ? selection.swaps.map(({ requiredSlug, substituteSlug }) =>
          `${ingredientBySlug.get(requiredSlug)?.name || requiredSlug} → ${ingredientBySlug.get(substituteSlug)?.name || substituteSlug}`).join('; ')
        : 'Explicitly consume tracked Pantry quantities for this recipe. Planning a meal never consumes inventory.';
    const status = document.createElement('span');
    status.className = 'recipe-inventory-action__status';
    status.setAttribute('aria-live', 'polite');
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const restoreFocus = document.activeElement === button;
      const result = cookRecipe(recipe);
      const message = summarizeConsumption(result);
      if (status.isConnected) {
        status.textContent = message;
        return;
      }
      const replacement = document.querySelector(`#meal-grid .meal-card[data-recipe-id="${CSS.escape(recipe.id)}"]`);
      if (replacement instanceof HTMLElement) {
        enhanceCard(replacement);
        const replacementStatus = replacement.querySelector('.recipe-inventory-action__status');
        if (replacementStatus) replacementStatus.textContent = message;
        if (restoreFocus) replacement.querySelector('.recipe-inventory-action__button')?.focus({ preventScroll: true });
      } else {
        let notice = document.getElementById('recipe-inventory-global-status');
        if (!notice) {
          notice = document.createElement('p');
          notice.id = 'recipe-inventory-global-status';
          notice.className = 'recipe-inventory-action__status';
          notice.setAttribute('role', 'status');
          document.getElementById('meal-grid')?.before(notice);
        }
        notice.textContent = message;
      }
    });
    wrapper.addEventListener('click', (event) => event.stopPropagation());
    wrapper.append(button, status);
    // Put the primary prep action with the title, rather than below a tall
    // recipe card. It remains reachable before details on narrow screens.
    const heading = recipe.makes && card.querySelector('.meal-card__header h3');
    if (heading) {
      wrapper.classList.add('recipe-inventory-action--prep');
      heading.after(wrapper);
    } else {
      card.appendChild(wrapper);
    }
  };

  const api = { getServingScale, getActionSelection, prepareMakeProcess, executeRecipePantryAction, summarizeConsumption, cookRecipe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.BlissfulRecipeInventory = Object.assign({}, global.BlissfulRecipeInventory || {}, api);
  if (typeof document === 'undefined') return;

  let scheduled = false;
  const sync = () => document.querySelectorAll('#meal-grid .meal-card').forEach(enhanceCard);
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    global.requestAnimationFrame(() => {
      scheduled = false;
      sync();
    });
  };
  const start = () => {
    sync();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})(typeof window !== 'undefined' ? window : globalThis);
