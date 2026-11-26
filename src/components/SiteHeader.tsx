"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const navItems = [
  { href: "/", key: "home" },
  { href: "/menu", key: "menu" },
  { href: "/story", key: "story" },
  { href: "/gallery", key: "gallery" },
  { href: "/reservations", key: "reservations" },
  { href: "/contact", key: "contact" },
] as const;

export default function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const labels: Record<string, string> = {
    home: lang === "pt" ? "Início" : "Home",
    menu: t.nav.menu,
    story: t.nav.story,
    gallery: t.nav.gallery,
    reservations: t.nav.reservations,
    contact: t.nav.contact,
  };

  return (
    <header className="sticky top-0 z-40 w-full overflow-hidden rounded-b-xl border-b border-charcoal/10 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="font-serif text-xl leading-tight tracking-wide text-charcoal sm:text-2xl" onClick={() => setOpen(false)}>
          Casa dos Sabores
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-6">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition hover:text-terracotta ${active ? "text-terracotta" : "text-charcoal/80"}`}
              >
                {labels[item.key]}
              </Link>
            );
          })}
          <div className="flex items-center gap-2 border-l border-charcoal/15 pl-4 text-sm font-semibold">
            <button onClick={() => setLang("pt")} className={lang === "pt" ? "text-charcoal" : "text-charcoal/45 hover:text-charcoal"}>PT</button>
            <span className="text-charcoal/30">|</span>
            <button onClick={() => setLang("en")} className={lang === "en" ? "text-charcoal" : "text-charcoal/45 hover:text-charcoal"}>EN</button>
          </div>
        </nav>

        <button className="md:hidden text-charcoal" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`overflow-hidden transition-all duration-300 md:hidden ${open ? "max-h-96 border-t border-charcoal/10" : "max-h-0"}`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-sm px-3 py-2.5 text-sm font-medium transition ${active ? "bg-terracotta/10 text-terracotta" : "text-charcoal/80 hover:bg-charcoal/5"}`}
              >
                {labels[item.key]}
              </Link>
            );
          })}
          <div className="mt-2 flex items-center gap-3 px-3 pt-2 text-sm font-semibold">
            <button onClick={() => { setLang("pt"); setOpen(false); }} className={lang === "pt" ? "text-terracotta" : "text-charcoal/50"}>PT</button>
            <span className="text-charcoal/30">|</span>
            <button onClick={() => { setLang("en"); setOpen(false); }} className={lang === "en" ? "text-terracotta" : "text-charcoal/50"}>EN</button>
          </div>
        </div>
      </div>
    </header>
  );
}