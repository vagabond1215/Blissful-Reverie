;(function (global) {
  const units = global.BlissfulInventoryUnits
    || (typeof module !== 'undefined' && module.exports ? require('./inventory-units-core.js') : {});
  const fractionCharacters = {
    '¼': '1/4', '½': '1/2', '¾': '3/4', '⅐': '1/7', '⅑': '1/9', '⅒': '1/10',
    '⅓': '1/3', '⅔': '2/3', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5',
    '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8',
  };
  const toText = (value) => String(value ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
  const countLabels = new Set([
    'small', 'medium', 'large', 'whole', 'item', 'items', 'egg', 'eggs',
    'apple', 'apples', 'avocado', 'avocados', 'banana', 'bananas', 'carrot', 'carrots',
    'chile', 'chiles', 'chili', 'chilies', 'cucumber', 'cucumbers', 'eggplant', 'eggplants',
    'jalapeño', 'jalapeno', 'leek', 'leeks', 'onion', 'onions', 'pepper', 'peppers',
    'potato', 'potatoes', 'radish', 'radishes', 'shallot', 'shallots', 'tomatillo',
    'tomatillos', 'tomato', 'tomatoes', 'zucchini', 'zucchinis',
  ]);
  const unmeasuredLabels = new Set(['to taste', 'as needed', 'pinch', 'pinches', 'dash', 'dashes']);
  const comparableDimensions = new Set(['count', 'volume', 'mass']);

  const parseQuantity = (value) => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value !== 'string') return null;
    const text = toText(value.replace(/[⁄∕]/g, '/').replace(
      /[¼½¾⅐⅑⅒⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (character) => ` ${fractionCharacters[character]}`,
    ));
    if (/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) {
      const number = Number(text);
      return Number.isFinite(number) ? number : null;
    }
    const fraction = /^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(text);
    if (!fraction || Number(fraction[3]) === 0) return null;
    const number = Number(fraction[1] || 0) + Number(fraction[2]) / Number(fraction[3]);
    return Number.isFinite(number) ? number : null;
  };

  const getStockUnit = (value) => {
    const label = toText(value);
    return !label || countLabels.has(label) ? 'each' : units.normalizeUnit?.(label) || label;
  };

  const getRequirement = (line) => {
    const unitLabel = toText(line.unit);
    const quantityLabel = toText(line.quantity);
    const quantity = parseQuantity(line.quantity);
    if (quantity === 0) return { skip: true };
    if (quantity < 0) return {};
    if (unmeasuredLabels.has(unitLabel) || unmeasuredLabels.has(quantityLabel) || !quantityLabel) {
      return { unmeasured: true };
    }
    if (quantity === null) return {};
    // A recipe's explicit package weight can be compared to weighed stock. No
    // size is inferred from a bare "can"/"bag" or from a store default.
    const packageWeight = /^(?:cans?|jars?|bags?|packages?|packs?|boxes?|fillets?)\s*\((\d+(?:\.\d+)?)\s*(ounces?|oz|grams?|g)\s*(?:each)?\)$/.exec(unitLabel);
    if (packageWeight && Number(packageWeight[1]) > 0) {
      return { quantity: quantity * Number(packageWeight[1]), unit: getStockUnit(packageWeight[2]) };
    }
    return { quantity, unit: getStockUnit(line.unit) };
  };

  const determineStockNeeded = (requirement, stock, slug, profiles, swap) => {
    if (!stock || !(stock.quantity > 0) || !(requirement.quantity > 0) || !requirement.unit) return null;
    if (swap) {
      const requiredUnit = units.getUnit?.(requirement.unit);
      const stockUnit = units.getUnit?.(stock.unit);
      if (!requiredUnit || !stockUnit || !comparableDimensions.has(requiredUnit.dimension)
        || requiredUnit.dimension !== stockUnit.dimension) return null;
      return units.convertUniversal?.(requirement.quantity, requiredUnit.id, stockUnit.id) ?? null;
    }
    // Equality is valid for normalized units, including package counts where
    // both sides explicitly use the same unit. Differing units need a known conversion.
    if (requirement.unit === stock.unit) return requirement.quantity;
    const hasProfile = Object.hasOwn(profiles || {}, slug) || Object.hasOwn(units.DEFAULT_PROFILES || {}, slug);
    const profile = hasProfile ? units.resolveProfile?.(slug, profiles) : null;
    return units.convertQuantity?.(requirement.quantity, requirement.unit, stock.unit, profile) ?? null;
  };

  const assessStock = ({
    requests = [], pantryInventory = {}, substitutionGraph = new Map(), inventoryProfiles = {},
  } = {}) => {
    const stock = new Map();
    for (const [slug, entry] of Object.entries(pantryInventory || {})) {
      const measure = getRequirement(entry || {});
      if (measure.quantity > 0 && Number.isFinite(measure.quantity)) stock.set(slug, measure);
    }

    const outcomes = requests.map(() => ({ missing: [], substitutions: [] }));
    const remaining = [];
    const unmeasured = [];
    requests.forEach((request, index) => {
      for (const line of request?.lines || []) {
        const slug = toText(line?.slug);
        if (!slug) continue;
        const requirement = getRequirement(line);
        if (requirement.skip) continue;
        if (requirement.unmeasured) {
          unmeasured.push({ slug, index });
          continue;
        }
        const exact = stock.get(slug);
        const needed = determineStockNeeded(requirement, exact, slug, inventoryProfiles, false);
        if (needed > 0 && Number.isFinite(needed)) {
          if (exact.quantity >= needed * (1 - 1e-9)) {
            exact.quantity = Math.max(0, exact.quantity - needed);
            continue;
          }
          // An exact partial amount still belongs to this requirement, but
          // cannot be counted as a complete line or combined with a swap.
          exact.quantity = 0;
          remaining.push({ slug, requirement, index, maySwap: false });
        } else {
          remaining.push({ slug, requirement, index, maySwap: !(exact?.quantity > 0) });
        }
      }
    });

    const addMissing = (slug, index) => {
      if (!outcomes[index].missing.includes(slug)) outcomes[index].missing.push(slug);
    };

    // Check exact unmeasured requirements before swaps. Their consumption is
    // unknown, so don't assume any of that stock is free to use as a swap.
    const unmeasuredStock = new Set();
    for (const { slug, index } of unmeasured) {
      if (stock.get(slug)?.quantity > 0) unmeasuredStock.add(slug);
      else addMissing(slug, index);
    }

    for (const { slug, requirement, index, maySwap } of remaining) {
      const canUse = requests[index]?.allowSubstitute;
      const alternatives = substitutionGraph?.get?.(slug)?.members;
      let substitute = '';
      if (maySwap && typeof canUse === 'function' && alternatives instanceof Set) {
        for (const candidate of alternatives) {
          if (candidate === slug || unmeasuredStock.has(candidate) || !canUse(slug, candidate)) continue;
          const available = stock.get(candidate);
          const needed = determineStockNeeded(requirement, available, candidate, null, true);
          if (!(needed > 0) || !Number.isFinite(needed) || available.quantity < needed * (1 - 1e-9)) continue;
          available.quantity = Math.max(0, available.quantity - needed);
          substitute = candidate;
          break;
        }
      }
      if (substitute) {
        outcomes[index].substitutions.push({ requiredSlug: slug, substituteSlug: substitute });
      } else {
        addMissing(slug, index);
      }
    }
    return outcomes;
  };

  const api = { assessStock };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.BlissfulPlannerStock = api;
})(typeof window !== 'undefined' ? window : globalThis);
