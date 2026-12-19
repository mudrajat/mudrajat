"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { ui } from "../content/i18n";

const LocaleContext = createContext({
  locale: "ar",
  dir: "rtl",
  setLocale: () => {},
  toggleLocale: () => {},
  t: ui.ar,
});

const STORAGE_KEY = "mudrajat-locale";

export function LocaleProvider({ children }) {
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
  const t = ui[locale] || ui.ar;

  return (
    <LocaleContext.Provider value={{ locale, dir, setLocale, toggleLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
