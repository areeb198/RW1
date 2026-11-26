"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function CookieNotice() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem("cds-cookie-accepted")) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-sm border border-charcoal/10 bg-white p-4 shadow-2xl sm:flex sm:items-center sm:justify-between sm:gap-4 animate-fade-up">
      <div className="flex items-start gap-3 text-sm text-charcoal/75">
        <Cookie className="mt-0.5 shrink-0 text-terracotta" size={18} />
        <p>{t.footer.cookie}</p>
      </div>
      <button
        onClick={() => { window.localStorage.setItem("cds-cookie-accepted", "true"); setVisible(false); }}
        className="mt-3 w-full rounded-sm bg-azulejo px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 sm:mt-0 sm:w-auto"
      >
        {t.footer.accept}
      </button>
    </div>
  );
}