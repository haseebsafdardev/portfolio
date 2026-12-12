export const THEMES = [
  { id: "midnight", label: "Modern dark" },
  { id: "vibrant", label: "Vibrant accent" },
  { id: "light", label: "Light" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
export const THEME_STORAGE_KEY = "haseeb-portfolio-theme";
export const DEFAULT_THEME: ThemeId = "midnight";

export function normalizeTheme(value: unknown): ThemeId {
  return THEMES.some((t) => t.id === value) ? (value as ThemeId) : DEFAULT_THEME;
}

export function readStoredTheme(storage: Pick<Storage, "getItem"> | undefined): ThemeId {
  try {
    return normalizeTheme(storage?.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

export function storeTheme(storage: Pick<Storage, "setItem"> | undefined, theme: ThemeId) {
  try {
    storage?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}

/** Runs before paint so the stored theme applies without a flash. */
export const themeBootScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="midnight"||t==="vibrant"||t==="light"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;
