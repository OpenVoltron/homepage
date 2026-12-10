"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { Language } from "@/lib/site";

type Theme = "light" | "dark";
type Preferences = { language: Language; theme: Theme };
const defaults: Preferences = { language: "en", theme: "light" };
let snapshot: Preferences = defaults;
let initialized = false;
const listeners = new Set<() => void>();

function publish(preferences: Preferences) {
  snapshot = preferences;
  document.documentElement.lang = preferences.language;
  document.documentElement.dataset.theme = preferences.theme;
  listeners.forEach((listener) => listener());
}

function initialize() {
  if (initialized) return;
  initialized = true;
  snapshot = {
    language: document.documentElement.lang === "zh" ? "zh" : "en",
    theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  };
}

function subscribe(listener: () => void) {
  initialize();
  listeners.add(listener);
  const sync = () => {
    try {
      publish({
        language: localStorage.getItem("voltron-language") === "zh" ? "zh" : "en",
        theme:
          (localStorage.getItem("voltron-theme") as Theme | null) ??
          (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      });
    } catch {
      /* In-memory preferences remain available when storage is disabled. */
    }
  };
  const media = matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", sync);
  media.addEventListener("change", sync);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", sync);
    media.removeEventListener("change", sync);
  };
}

const Context = createContext({
  ...defaults,
  setLanguage: (_language: Language) => {},
  setTheme: (_theme: Theme) => {},
});

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const preferences = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => defaults,
  );
  function update(key: "language" | "theme", value: Language | Theme) {
    try {
      localStorage.setItem(`voltron-${key}`, value);
    } catch {
      /* Optional persistence. */
    }
    publish({ ...snapshot, [key]: value });
  }
  return (
    <Context.Provider
      value={{
        ...preferences,
        setLanguage: (value) => update("language", value),
        setTheme: (value) => update("theme", value),
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function usePreferences() {
  return useContext(Context);
}
export function useText() {
  const { language } = usePreferences();
  return (en: string, zh: string) => (language === "zh" ? zh : en);
}
