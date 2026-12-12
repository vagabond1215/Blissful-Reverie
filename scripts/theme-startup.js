// Runs synchronously after the static styles and before body parsing.
// Only Settings persists changes. Both startup and subsequent edits use this resolver.
window.BlissfulTheme = (() => {
  const root = document.documentElement;
  const THEME_STORAGE_KEY = 'blissful-theme';
  const HOLIDAY_THEME_STORAGE_KEY = 'blissful-holiday-themes';
  const DEFAULT_THEME_PALETTES = { light: null, dark: null };

  const DEFAULT_MODE = 'light';
  const AVAILABLE_MODES = ['light', 'dark'];

  const normalizeHexColor = (value) => {
    if (typeof value !== 'string') {
      return null;
    }
    let hex = value.trim();
    if (!hex) {
      return null;
    }
    if (!hex.startsWith('#')) {
      hex = `#${hex}`;
    }
    const match = hex.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (!match) {
      return null;
    }
    if (hex.length === 4) {
      hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
    }
    return hex.toUpperCase();
  };

  const hexToRgb = (value) => {
    const normalized = normalizeHexColor(value);
    if (!normalized) {
      return null;
    }
    const r = parseInt(normalized.slice(1, 3), 16);
    const g = parseInt(normalized.slice(3, 5), 16);
    const b = parseInt(normalized.slice(5, 7), 16);
    return { r, g, b, hex: normalized };
  };

  const resolveThemeColor = (value, fallbackToken) => {
    const normalized = normalizeHexColor(value);
    if (normalized) {
      return normalized;
    }
    const match = typeof value === 'string' && value.trim().match(/^var\((--[\w-]+)\)$/);
    const style = match || fallbackToken ? getComputedStyle(root) : null;
    return (match && normalizeHexColor(style.getPropertyValue(match[1])))
      || (fallbackToken && normalizeHexColor(style.getPropertyValue(fallbackToken)))
      || null;
  };

  const relativeLuminance = ({ r, g, b }) => {
    const transform = (channel) => {
      const value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    };
    const rLin = transform(r);
    const gLin = transform(g);
    const bLin = transform(b);
    return 0.2126 * rLin + 0.7152 * gLin + 0.0722 * bLin;
  };

  const contrastRatio = (foreground, background) => {
    const lumA = relativeLuminance(foreground);
    const lumB = relativeLuminance(background);
    const light = Math.max(lumA, lumB);
    const dark = Math.min(lumA, lumB);
    return (light + 0.05) / (dark + 0.05);
  };

  const resolveFallbackMode = () =>
    AVAILABLE_MODES.includes(DEFAULT_MODE) ? DEFAULT_MODE : AVAILABLE_MODES[0];

  const sanitizeThemePalette = (palette, mode) => {
    const defaults = DEFAULT_THEME_PALETTES[mode];
    return {
      brand: resolveThemeColor(palette?.brand) || resolveThemeColor(palette?.primary)
        || resolveThemeColor(palette?.main) || defaults.brand,
      accent1: resolveThemeColor(palette?.accent1) || resolveThemeColor(palette?.accent) || defaults.accent1,
      accent2: resolveThemeColor(palette?.accent2) || resolveThemeColor(palette?.accentSecondary) || defaults.accent2,
      neutral: resolveThemeColor(palette?.neutral) || resolveThemeColor(palette?.background) || defaults.neutral,
    };
  };

  const sanitizeThemePalettes = (palettes) => {
    const result = {};
    AVAILABLE_MODES.forEach((mode) => {
      result[mode] = sanitizeThemePalette(palettes?.[mode], mode);
    });
    return result;
  };

  const readPreferences = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  };

  // Resolve legacy var() references in their own mode, before setting any
  // custom values. No application content exists during these two CSS reads.
  const stored = readPreferences(THEME_STORAGE_KEY);
  const mode = AVAILABLE_MODES.includes(stored?.mode) ? stored.mode : DEFAULT_MODE;
  const palettes = {};
  for (const key of AVAILABLE_MODES) {
    root.dataset.theme = key;
    const style = getComputedStyle(root);
    const color = name => normalizeHexColor(style.getPropertyValue(name));
    DEFAULT_THEME_PALETTES[key] = {
      brand: color('--brand'), accent1: color('--accent-1'),
      accent2: color('--accent-2'), neutral: color('--neutral'),
    };
    palettes[key] = sanitizeThemePalette(stored?.palettes?.[key], key);
  }
  const themePreferences = { mode, palettes };

  const getNthWeekdayOfMonth = (year, monthIndex, weekday, occurrence) => {
    if (
      !Number.isFinite(year)
      || !Number.isFinite(monthIndex)
      || !Number.isFinite(weekday)
      || !Number.isFinite(occurrence)
    ) {
      return null;
    }
    const firstDay = new Date(year, monthIndex, 1);
    const offset = (weekday - firstDay.getDay() + 7) % 7;
    const day = 1 + offset + (occurrence - 1) * 7;
    return new Date(year, monthIndex, day);
  };

  const getLastWeekdayOfMonth = (year, monthIndex, weekday) => {
    if (!Number.isFinite(year) || !Number.isFinite(monthIndex) || !Number.isFinite(weekday)) {
      return null;
    }
    const lastDay = new Date(year, monthIndex + 1, 0);
    const diff = (lastDay.getDay() - weekday + 7) % 7;
    const day = lastDay.getDate() - diff;
    return new Date(year, monthIndex, day);
  };

  const HOLIDAY_DEFINITIONS = [
    { id: 'new-years-day', label: "New Year's Day", getDate: (year) => new Date(year, 0, 1) },
    {
      id: 'martin-luther-king-jr-day',
      label: 'Martin Luther King Jr. Day',
      getDate: (year) => getNthWeekdayOfMonth(year, 0, 1, 3),
    },
    { id: 'valentines-day', label: "Valentine's Day", getDate: (year) => new Date(year, 1, 14) },
    {
      id: 'presidents-day',
      label: "Presidents' Day",
      getDate: (year) => getNthWeekdayOfMonth(year, 1, 1, 3),
    },
    { id: 'st-patricks-day', label: "St. Patrick's Day", getDate: (year) => new Date(year, 2, 17) },
    {
      id: 'mothers-day',
      label: "Mother's Day",
      getDate: (year) => getNthWeekdayOfMonth(year, 4, 0, 2),
    },
    {
      id: 'memorial-day',
      label: 'Memorial Day',
      getDate: (year) => getLastWeekdayOfMonth(year, 4, 1),
    },
    { id: 'juneteenth', label: 'Juneteenth', getDate: (year) => new Date(year, 5, 19) },
    {
      id: 'independence-day',
      label: 'Independence Day',
      getDate: (year) => new Date(year, 6, 4),
    },
    {
      id: 'labor-day',
      label: 'Labor Day',
      getDate: (year) => getNthWeekdayOfMonth(year, 8, 1, 1),
    },
    { id: 'halloween', label: 'Halloween', getDate: (year) => new Date(year, 9, 31) },
    {
      id: 'thanksgiving-day',
      label: 'Thanksgiving',
      getDate: (year) => getNthWeekdayOfMonth(year, 10, 4, 4),
    },
    { id: 'christmas-eve', label: 'Christmas Eve', getDate: (year) => new Date(year, 11, 24) },
    { id: 'christmas-day', label: 'Christmas Day', getDate: (year) => new Date(year, 11, 25) },
    { id: 'new-years-eve', label: "New Year's Eve", getDate: (year) => new Date(year, 11, 31) },
  ];

  const holidayDefinitionLookup = new Map(
    HOLIDAY_DEFINITIONS.map((definition) => [definition.id, definition]),
  );
  const HOLIDAY_DEFAULT_SELECTIONS = HOLIDAY_DEFINITIONS.map((definition) => definition.id);

  const holiday = readPreferences(HOLIDAY_THEME_STORAGE_KEY);
  const holidayThemePreferences = {
    enabled: holiday?.enabled === true,
    holidays: Array.isArray(holiday?.holidays)
      ? holiday.holidays.filter(id => holidayDefinitionLookup.has(id))
      : HOLIDAY_DEFAULT_SELECTIONS.slice(),
  };

  const clonePalette = (palette) => (palette ? { ...palette } : null);
  const createPresetFromDefaults = () => {
    return {
      light: clonePalette(DEFAULT_THEME_PALETTES.light),
      dark: clonePalette(DEFAULT_THEME_PALETTES.dark),
    };
  };

  const SHARED_THEME_PRESETS = {
    calm: createPresetFromDefaults(),
    sunset: createPresetFromDefaults(),
    forest: createPresetFromDefaults(),
  };

  const HOLIDAY_THEME_OVERRIDES = {
    'new-years-day': 'calm',
    'martin-luther-king-jr-day': 'calm',
    'valentines-day': 'sunset',
    'presidents-day': 'calm',
    'st-patricks-day': 'forest',
    'mothers-day': 'sunset',
    'memorial-day': 'calm',
    'juneteenth': 'sunset',
    'independence-day': 'calm',
    'labor-day': 'forest',
    halloween: 'sunset',
    'thanksgiving-day': 'forest',
    'christmas-eve': 'calm',
    'christmas-day': 'calm',
    'new-years-eve': 'calm',
  };

  const holidayCache = new Map();

  const dateKey = date => date.getMonth() + '-' + date.getDate();
  const getHolidaysForDate = (date) => {
    if (!(date instanceof Date)) {
      return [];
    }
    const year = date.getFullYear();
    if (!holidayCache.has(year)) {
      const yearMap = new Map();
      HOLIDAY_DEFINITIONS.forEach((definition) => {
        if (!definition || typeof definition.getDate !== 'function') {
          return;
        }
        const resolved = definition.getDate(year);
        if (!(resolved instanceof Date) || Number.isNaN(resolved.getTime())) {
          return;
        }
        const key = dateKey(resolved);
        const entries = yearMap.get(key) || [];
        entries.push(definition);
        yearMap.set(key, entries);
      });
      holidayCache.set(year, yearMap);
    }
    const key = dateKey(date);
    const entries = holidayCache.get(year).get(key);
    return Array.isArray(entries) ? entries.slice() : [];
  };

  const resolveHolidayPalette = (holidayId, mode) => {
    const override = HOLIDAY_THEME_OVERRIDES[holidayId];
    if (!override) {
      return null;
    }
    if (typeof override === 'object' && !Array.isArray(override)) {
      if (override[mode]) {
        return sanitizeThemePalette(override[mode], mode);
      }
      if (override.default) {
        return sanitizeThemePalette(override.default, mode);
      }
    }
    if (typeof override === 'string') {
      const preset = SHARED_THEME_PRESETS[override];
      if (preset) {
        const palette = preset[mode] || preset.default;
        if (palette) {
          return sanitizeThemePalette(palette, mode);
        }
      }
    }
    return null;
  };

  const resolveHolidayOverride = (mode, enabled, allowList, date = new Date()) => {
    if (!enabled || !allowList.size) return null;
    const active = getHolidaysForDate(date).find(entry => allowList.has(entry.id));
    if (!active) return null;
    const palette = resolveHolidayPalette(active.id, mode);
    return palette ? { id: active.id, label: active.label, palette } : null;
  };

  const applyAppearance = (mode, base, override) => {
    const { brand, neutral, accent1, accent2 } = override?.palette || base;
    if (root.dataset.theme !== mode) root.dataset.theme = mode;
    delete root.dataset.mode;
    if (override) {
      root.dataset.holidayTheme = override.id;
      root.dataset.holidayThemeLabel = override.label;
    } else {
      delete root.dataset.holidayTheme;
      delete root.dataset.holidayThemeLabel;
    }

    // Only these inputs vary. Canonical roles and all aliases remain CSS-owned.
    root.style.setProperty('--palette-brand', brand);
    root.style.setProperty('--palette-page', neutral);
    root.style.setProperty('--palette-accent-1', accent1);
    root.style.setProperty('--palette-accent-2', accent2);
    root.style.removeProperty('--palette-contrast');
    if (brand && brand !== DEFAULT_THEME_PALETTES[mode].brand) {
      const fill = hexToRgb(brand);
      const white = contrastRatio(hexToRgb('#fff'), fill);
      root.style.setProperty('--palette-contrast', white >= 4.5 ? '#fff' : '#000');
    }
  };

  applyAppearance(mode, palettes[mode], resolveHolidayOverride(
    mode, holidayThemePreferences.enabled, new Set(holidayThemePreferences.holidays),
  ));

  return {
    THEME_STORAGE_KEY, HOLIDAY_THEME_STORAGE_KEY, AVAILABLE_MODES, resolveFallbackMode,
    normalizeHexColor, resolveThemeColor, hexToRgb, contrastRatio, sanitizeThemePalette, sanitizeThemePalettes,
    themePreferences, holidayThemePreferences, HOLIDAY_DEFINITIONS, holidayDefinitionLookup,
    getHolidaysForDate, resolveHolidayOverride, applyAppearance,
  };
})();
