"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggle: () => {},
});

// The theme lives on <html class="dark">, set before hydration by the inline
// script in app/layout.tsx. React reads it from there instead of keeping a
// second copy in state.
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";
const getServerSnapshot = (): Theme => "light";

/** Provides the current theme and a toggle that persists it. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // React can re-render <html> on the client (the 404 page does), which drops
  // the class the inline script set. Put it back from storage after mount.
  useEffect(() => {
    try {
      const dark = localStorage.getItem("theme") === "dark";
      if (dark !== document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.toggle("dark", dark);
        listeners.forEach((l) => l());
      }
    } catch {
      // Storage unavailable: keep whatever the page has.
    }
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the theme still switches.
    }
    listeners.forEach((l) => l());
  }, []);

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

/** The current theme and its toggle. */
export function useTheme() {
  return useContext(ThemeContext);
}
