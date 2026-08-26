"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Locale = "en" | "ar";
const LocaleContext = createContext({ locale: "en" as Locale, setLocale: (_locale: Locale) => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  function updateLocale(next: Locale) {
    setLocale(next);
  }
  return <LocaleContext.Provider value={{ locale, setLocale: updateLocale }}><div dir={locale === "ar" ? "rtl" : "ltr"} className="site-root">{children}</div></LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);
