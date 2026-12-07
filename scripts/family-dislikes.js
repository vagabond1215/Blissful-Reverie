;(function (global) {
  const STORAGE_KEY = 'blissful-family-dislikes';
  const isRecord = (value) => value && typeof value === 'object' && !Array.isArray(value);
  const normalizeText = (value) => String(value || '').trim().toLowerCase();
  const slugify = (value) => normalizeText(value).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  const normalizeToken = (value) => {
    const source = isRecord(value) ? value : {};
    const kind = ['ingredient', 'category', 'meal-category', 'recipe'].includes(source.kind) ? source.kind : '';
    const key = String(source.key || '').trim();
    const label = String(source.label || '').trim();
    if (!kind || !key || !label) return null;
    return { kind, key, label };
  };

  const normalizeTokenList = (values) => {
    const seen = new Set();
    const result = [];
    (Array.isArray(values) ? values : []).forEach((value) => {
      const token = normalizeToken(value);
      if (!token) return;
      const signature = `${token.kind}:${token.key}`;
      if (seen.has(signature)) return;
      seen.add(signature);
      result.push(token);
    });
    return result;
  };

  const normalizeState = (value) => {
    const source = isRecord(value) ? value : {};
    const entries = isRecord(source.members) ? Object.entries(source.members) : [];
    const members = Object.fromEntries(entries
      .map(([id, tokens]) => [id.trim(), normalizeTokenList(tokens)])
      .filter(([id]) => id));
    return { version: 1, members };
  };

  const buildDislikeCatalog = (ingredients, recipes) => {
    const list = Array.isArray(ingredients) ? ingredients : [];
    const result = [];
    const categorySeen = new Set();
    list.forEach((ingredient) => {
      const slug = String(ingredient?.slug || '').trim();
      const name = String(ingredient?.name || '').trim();
      if (slug && name) {
        const aliases = Array.isArray(ingredient?.aliases) ? ingredient.aliases : [];
        result.push({
          kind: 'ingredient',
          key: slug,
          label: name,
          category: String(ingredient?.category || '').trim(),
          search: [name, slug, ...aliases].map(normalizeText).filter(Boolean),
        });
      }
      const category = String(ingredient?.category || '').trim();
      const categoryKey = slugify(category);
      if (category && categoryKey && !categorySeen.has(categoryKey)) {
        categorySeen.add(categoryKey);
        result.push({
          kind: 'category',
          key: categoryKey,
          label: category,
          category,
          search: [category].map(normalizeText),
        });
      }
    });
    const mealCategories = new Set();
    (Array.isArray(recipes) ? recipes : []).forEach((recipe) => {
      const id = String(recipe?.id || '').trim();
      const name = String(recipe?.name || '').trim();
      if (id && name) result.push({ kind: 'recipe', key: id, label: name, search: [name, id].map(normalizeText) });
      const label = String(recipe?.category || '').trim();
      const key = slugify(label);
      if (!key || mealCategories.has(key)) return;
      mealCategories.add(key);
      result.push({ kind: 'meal-category', key, label, search: [normalizeText(label)] });
    });
    return result.sort((a, b) => a.kind.localeCompare(b.kind) || a.label.localeCompare(b.label));
  };

  const recipeConflictsWithTokens = ({ recipe, recipeSlugs, tokens, ingredientBySlug } = {}) => {
    const slugs = recipeSlugs instanceof Set ? recipeSlugs : new Set(Array.isArray(recipeSlugs) ? recipeSlugs : []);
    for (const token of tokens || []) {
      if (token.kind === 'recipe' && token.key === recipe?.id) return true;
      if (token.kind === 'meal-category' && token.key === slugify(recipe?.category)) return true;
      if (token.kind === 'ingredient' && slugs.has(token.key)) return true;
      if (token.kind === 'category') {
        for (const slug of slugs) {
          const ingredient = ingredientBySlug instanceof Map ? ingredientBySlug.get(slug) : ingredientBySlug?.[slug];
          if (!ingredient) continue;
          if (slugify(ingredient.category) === token.key) return true;
        }
      }
    }
    return false;
  };

  // Older builds mirrored chips into an explicit "Dislikes:" summary. Ordinary notes
  // are not structured preferences. An explicit empty list means they were removed.
  const tokensForMember = (state, member, catalog) => {
    if (Object.hasOwn(state.members, member.id)) return state.members[member.id];
    const summary = /^dislikes\s*:\s*(.+)$/i.exec(String(member.preferences || '').trim());
    if (!summary) return [];
    const labels = new Set(summary[1].split(/[,;|]/).map(normalizeText));
    return normalizeTokenList(catalog.filter((token) =>
      (token.kind === 'ingredient' || token.kind === 'category') && labels.has(normalizeText(token.label))));
  };

  const searchDislikeCatalog = (catalog, query) => {
    const terms = normalizeText(query).split(/\s+/).filter(Boolean);
    const queryText = terms.join(' ');
    return catalog.filter((token) => terms.every((term) => token.search.some((field) => field.includes(term))))
      .sort((a, b) => {
        const rank = (token) => {
          const label = normalizeText(token.label);
          return label === queryText ? 0 : label.startsWith(queryText) ? 1 : 2;
        };
        return rank(a) - rank(b) || a.label.localeCompare(b.label);
      });
  };

  const readState = (storage) => {
    try { return normalizeState(JSON.parse(storage.getItem(STORAGE_KEY))); }
    catch (error) { return normalizeState(null); }
  };

  const writeState = (storage, state) => {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
      return true;
    } catch (error) {
      return false;
    }
  };

  const api = {
    STORAGE_KEY, normalizeToken, normalizeTokenList, normalizeState,
    buildDislikeCatalog, recipeConflictsWithTokens, tokensForMember, searchDislikeCatalog, readState, writeState,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.BlissfulFamilyDislikes = api;
})(typeof window !== 'undefined' ? window : globalThis);
