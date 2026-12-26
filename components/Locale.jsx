"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ui } from "../content/i18n";

const LocaleContext = createContext({
  locale: "ar",
  dir: "rtl",
  setLocale: () => {},
  toggleLocale: () => {},
  t: ui.ar,
});

const STORAGE_KEY = "mudrajat-locale";

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function mergeUi(base, custom) {
  if (!custom || typeof custom !== "object") return base;
  const merged = { ...base };
  for (const [k, v] of Object.entries(custom)) {
    if (FORBIDDEN_KEYS.has(k) || typeof v !== "string" || v.trim() === "") continue;
    if (k.startsWith("searchKinds.")) {
      const sub = k.slice("searchKinds.".length);
      if (
        !FORBIDDEN_KEYS.has(sub) &&
        base.searchKinds &&
        Object.hasOwn(base.searchKinds, sub) &&
        typeof base.searchKinds[sub] === "string"
      ) {
        merged.searchKinds = { ...(merged.searchKinds || {}), [sub]: v };
      }
    } else if (Object.hasOwn(base, k) && typeof base[k] === "string") {
      merged[k] = v;
    }
  }
  return merged;
}

export function LocaleProvider({ children, overrides = null }) {
  const [locale, setLocaleState] = useState("ar");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial =
        urlLang === "en" || urlLang === "ar"
          ? urlLang
          : saved === "en" || saved === "ar"
          ? saved
          : "ar";
      setLocaleState(initial);
    } catch {
      // Ignore storage access errors in restricted environments.
    }
  }, []);

  useEffect(() => {
    const dir = locale === "en" ? "ltr" : "rtl";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors.
    }
  }, [locale]);

  function setLocale(next) {
    if (next === "ar" || next === "en") {
      setLocaleState(next);
    }
  }

  function toggleLocale() {
    setLocaleState((prev) => (prev === "ar" ? "en" : "ar"));
  }

  const dir = locale === "en" ? "ltr" : "rtl";
  const t = useMemo(
    () => mergeUi(ui[locale] || ui.ar, overrides?.[locale]),
    [locale, overrides]
  );

  return (
    <LocaleContext.Provider value={{ locale, dir, setLocale, toggleLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
