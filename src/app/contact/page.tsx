"use client";

import Image from "next/image";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { lang, t } = useLanguage();
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-5 py-24 text-center text-white sm:px-8">
        <Image src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80" alt="Restaurant interior with wine" fill priority className="object-cover animate-slow-zoom" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-azulejo/85 via-azulejo/65 to-azulejo/85" />
        <Reveal className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/75">Casa dos Sabores</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{t.nav.contact}</h1>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pt-12 sm:px-8 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="rounded-sm bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-serif text-3xl text-charcoal">{lang === "pt" ? "Fale connosco" : "Get in touch"}</h2>
            <div className="mt-6 space-y-5 text-charcoal/80">
              <p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-terracotta" /><span>{t.footer.address}</span></p>
              <p className="flex items-center gap-3"><Phone size={18} className="shrink-0 text-terracotta" /><a href="tel:+351221234567" className="hover:text-terracotta">{t.footer.phone}</a></p>
              <a href="https://wa.me/351221234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm bg-terracotta px-5 py-3 font-medium text-white transition hover:brightness-110">
                <MessageCircle size={18} /> {t.footer.whatsapp}
              </a>
            </div>
            <div className="mt-8 border-t border-charcoal/10 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-azulejo">{t.visit.hoursLabel}</p>
              <div className="mt-3 space-y-2 text-sm text-charcoal/75">
                <p>{t.visit.weekdays}</p>
                <p>{t.visit.saturday}</p>
                <p>{t.visit.sunday}</p>
              </div>
            </div>
            <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm underline decoration-charcoal/30 underline-offset-4 hover:text-terracotta">
              {t.footer.complaints}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-sm bg-white shadow-soft">
            <iframe title="Casa dos Sabores map" src="https://www.google.com/maps?q=Rua+das+Flores+Porto&output=embed" className="h-[420px] w-full border-0 sm:h-full sm:min-h-[520px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}