"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, ChevronRight, Clock, MapPin, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { signatureDishes } from "@/lib/content";

export default function Home() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden text-white">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80"
          alt="Casa dos Sabores dining room"
          fill
          priority
          className="object-cover animate-slow-zoom"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center sm:px-8">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.35em] text-white/80 sm:text-sm" style={{ animationDelay: "80ms" }}>
            Porto, Portugal
          </p>
          <h1 className="mt-5 max-w-5xl animate-fade-up font-serif text-4xl font-medium leading-tight tracking-[0.03em] sm:text-5xl md:text-6xl lg:text-7xl" style={{ animationDelay: "180ms" }}>
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-white/90 sm:text-lg md:text-xl" style={{ animationDelay: "280ms" }}>
            {t.hero.subheadline}
          </p>
          <div className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row" style={{ animationDelay: "380ms" }}>
            <Link href="/reservations" className="rounded-sm bg-terracotta px-8 py-4 text-sm font-semibold tracking-[0.15em] text-white shadow-lg transition hover:brightness-110">
              {t.hero.reserve}
            </Link>
            <Link href="/menu" className="rounded-sm bg-azulejo px-8 py-4 text-sm font-semibold tracking-[0.15em] text-white shadow-lg transition hover:brightness-110">
              {t.hero.viewMenu}
            </Link>
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          <Reveal>
            <div>
              <div className="mb-5 flex items-end justify-between gap-4">
                <h2 className="font-serif text-2xl tracking-wide text-charcoal sm:text-[1.7rem]">{t.features.signature}</h2>
                <Link href="/menu" className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:underline">{lang === "pt" ? "Ver tudo" : "View all"} <ChevronRight size={16} /></Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
                {signatureDishes.map((dish) => (
                  <Link key={dish.id} href="/menu" className="group overflow-hidden rounded-sm bg-white shadow-soft transition hover:-translate-y-1">
                    <div className="relative h-36 w-full sm:h-28 lg:h-32">
                      <Image src={dish.image} alt={dish.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:1024px) 33vw, 12vw" />
                    </div>
                    <div className="p-3">
                      <p className="font-serif text-sm leading-snug text-charcoal">{dish.name}</p>
                      <p className="mt-1 text-sm font-semibold text-terracotta">{dish.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-sm border border-charcoal/10 bg-white p-6 shadow-soft">
              <h2 className="mb-5 font-serif text-2xl tracking-wide text-charcoal sm:text-[1.7rem]">{t.features.reservations}</h2>
              <p className="mb-6 text-sm leading-relaxed text-charcoal/70">
                {lang === "pt"
                  ? "Reserve a sua mesa em poucos segundos e receba confirmação da nossa equipa."
                  : "Book your table in seconds and receive confirmation from our team."}
              </p>
              <div className="space-y-3 text-sm text-charcoal/75">
                <p className="flex items-center gap-2"><Calendar size={16} className="text-terracotta" />{lang === "pt" ? "Escolha data e hora" : "Choose date and time"}</p>
                <p className="flex items-center gap-2"><Users size={16} className="text-terracotta" />{lang === "pt" ? "Indique o número de pessoas" : "Select number of guests"}</p>
                <p className="flex items-center gap-2"><Clock size={16} className="text-terracotta" />{lang === "pt" ? "Confirmação rápida" : "Quick confirmation"}</p>
              </div>
              <Link href="/reservations" className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-terracotta px-5 py-3.5 text-sm font-semibold tracking-[0.12em] text-white transition hover:brightness-110">
                {t.reservation.findTable}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="overflow-hidden rounded-sm bg-white shadow-soft">
              <div className="relative h-52 bg-[#efe7d8]">
                <iframe title="Casa dos Sabores location" src="https://www.google.com/maps?q=Rua+das+Flores+Porto&output=embed" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                <div className="pointer-events-none absolute left-4 top-4 rounded-sm bg-white/95 px-3 py-2 text-xs font-medium shadow">
                  <span className="inline-flex items-center gap-1 text-azulejo"><MapPin size={14} className="text-red-600" /> {t.visit.address}</span>
                </div>
              </div>
              <div className="p-5">
                <h2 className="mb-3 font-serif text-2xl tracking-wide text-charcoal">{t.features.visit}</h2>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-azulejo">{t.visit.hoursLabel}</p>
                <div className="space-y-2 text-sm text-charcoal/85">
                  <p>{t.visit.weekdays}</p>
                  <p>{t.visit.saturday}</p>
                  <p>{t.visit.sunday}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story teaser */}
      <section className="bg-white/60 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="relative h-[360px] overflow-hidden rounded-sm shadow-soft sm:h-[440px]">
              <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80" alt="Porto restaurant interior" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">{t.story.eyebrow}</p>
              <h2 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">{t.story.title}</h2>
              <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">{t.story.p1}</p>
              <Link href="/story" className="mt-8 inline-flex items-center gap-2 rounded-sm border border-azulejo px-6 py-3 text-sm font-semibold text-azulejo transition hover:bg-azulejo hover:text-white">
                {lang === "pt" ? "Conheça a nossa história" : "Discover our story"} <ChevronRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}