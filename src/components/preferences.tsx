"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
let snapshot: Theme = "light";
let initialized = false;
const listeners = new Set<() => void>();

function publish(theme: Theme) {
  snapshot = theme;
  document.documentElement.dataset.theme = theme;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (!initialized) {
    initialized = true;
    snapshot = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
  listeners.add(listener);
  const media = matchMedia("(prefers-color-scheme: dark)");
  const sync = () => {
    try {
      const saved = localStorage.getItem("voltron-theme");
      publish(saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light");
    } catch {
      /* In-memory preferences remain available when storage is disabled. */
    }
  };
  window.addEventListener("storage", sync);
  media.addEventListener("change", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
    media.removeEventListener("change", sync);
  };
}

const Context = createContext({ theme: "light" as Theme, setTheme: (_theme: Theme) => {} });

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => "light" as Theme,
  );
  function setTheme(value: Theme) {
    try {
      localStorage.setItem("voltron-theme", value);
    } catch {
      /* Optional persistence. */
    }
    publish(value);
  }
  return <Context.Provider value={{ theme, setTheme }}>{children}</Context.Provider>;
}

export function usePreferences() {
  return useContext(Context);
}
