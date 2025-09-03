export const STORAGE_KEY = 'krishi_app_data_v1';
export const TAB_STORAGE_KEY = 'krishi_app_active_tab_v1';
export const ALLOWED_TABS = ['dashboard', 'crops', 'weather', 'prices', 'farmers', 'inventory'] as const;

export type AllowedTab = typeof ALLOWED_TABS[number];

export const loadPersistedData = <T,>(fallback: T): T => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const isArray = Array.isArray;
    if (
      !parsed ||
      !isArray(parsed.crops) ||
      !isArray(parsed.farmers) ||
      !isArray(parsed.marketPrices) ||
      !isArray(parsed.inventory) ||
      typeof parsed.weather !== 'object' || parsed.weather === null
    ) {
      return fallback;
    }
    return parsed as T;
  } catch (_) {
    return fallback;
  }
};

export const loadActiveTab = (fallback: AllowedTab): AllowedTab => {
  try {
    const saved = localStorage.getItem(TAB_STORAGE_KEY) as AllowedTab | null;
    return saved && (ALLOWED_TABS as readonly string[]).includes(saved) ? saved as AllowedTab : fallback;
  } catch (_) {
    return fallback;
  }
};

export const persistData = (data: unknown): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {
    // no-op
  }
};

export const persistActiveTab = (tab: AllowedTab): void => {
  try {
    localStorage.setItem(TAB_STORAGE_KEY, tab);
  } catch (_) {
    // no-op
  }
};


