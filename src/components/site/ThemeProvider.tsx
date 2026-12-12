import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_THEME, readStoredTheme, storeTheme, THEMES, type ThemeId } from "@/lib/theme";

interface ThemeCtx {
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  cycleTheme: () => void;
}

const Ctx = createContext<ThemeCtx>({ theme: DEFAULT_THEME, setTheme: () => {}, cycleTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    setThemeState(readStoredTheme(window.localStorage));
  }, []);

  const setTheme = useCallback((t: ThemeId) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    storeTheme(window.localStorage, t);
  }, []);

  const cycleTheme = useCallback(() => {
    const i = THEMES.findIndex((t) => t.id === theme);
    setTheme(THEMES[(i + 1) % THEMES.length]!.id);
  }, [theme, setTheme]);

  return <Ctx.Provider value={{ theme, setTheme, cycleTheme }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
