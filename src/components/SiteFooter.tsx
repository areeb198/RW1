"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function SiteFooter() {
  const { lang, t } = useLanguage();
  return (
    <footer id="contact" className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-10">
        <div>
          <p className="font-serif text-3xl leading-none">Casa dos<br />Sabores</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            {lang === "pt"
              ? "Cozinha portuguesa autêntica com um toque moderno, no coração do Porto."
              : "Authentic Portuguese cuisine with a modern twist, in the heart of Porto."}
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 p-2.5 text-sm font-semibold text-white/80 transition hover:border-terracotta hover:text-terracotta" aria-label="Instagram">IG</a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 p-2.5 text-sm font-semibold text-white/80 transition hover:border-terracotta hover:text-terracotta" aria-label="Facebook">FB</a>
          </div>
        </div>
        <div className="space-y-4 text-sm text-white/80">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{lang === "pt" ? "Contacto" : "Contact"}</p>
          <p className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-terracotta" /><span>{t.footer.address}</span></p>
          <p className="flex items-center gap-3"><Phone size={16} className="shrink-0 text-terracotta" /><a href="tel:+351221234567" className="hover:text-white">{t.footer.phone}</a></p>
          <a href="https://wa.me/351221234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-terracotta px-4 py-2.5 font-medium text-white transition hover:brightness-110">
            <MessageCircle size={16} /> {t.footer.whatsapp}
          </a>
        </div>
        <div className="space-y-3 text-sm text-white/80">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{lang === "pt" ? "Páginas" : "Pages"}</p>
          <div className="flex flex-col gap-2">
            <Link href="/menu" className="hover:text-terracotta transition">{t.nav.menu}</Link>
            <Link href="/reservations" className="hover:text-terracotta transition">{t.nav.reservations}</Link>
            <Link href="/contact" className="hover:text-terracotta transition">{t.nav.contact}</Link>
          </div>
          <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer" className="block pt-2 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-terracotta">
            {t.footer.complaints}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45 sm:px-8">
        © {new Date().getFullYear()} Casa dos Sabores. {t.footer.rights}
      </div>
    </footer>
  );
}