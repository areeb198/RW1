"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content, type Language } from "@/lib/content";

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof content)[Language];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("pt");

  useEffect(() => {
    const saved = window.localStorage.getItem("cds-lang");
    if (saved === "pt" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    window.localStorage.setItem("cds-lang", next);
  };

  const value = useMemo(() => ({ lang, setLang, t: content[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}