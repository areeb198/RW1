"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { allergenOptions, menuItems } from "@/lib/content";

type MenuCategory = keyof typeof menuItems;

export default function MenuPage() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<MenuCategory>("starters");
  const [activeAllergens, setActiveAllergens] = useState<string[]>([]);

  const labels: Record<MenuCategory, string> = {
    starters: t.menu.categories.starters,
    mains: t.menu.categories.mains,
    desserts: t.menu.categories.desserts,
    wines: t.menu.categories.wines,
  };

  const filtered = useMemo(() => {
    const items = menuItems[category];
    if (!activeAllergens.length) return items;
    return items.filter((i) => !i.allergens.some((a) => activeAllergens.includes(a)));
  }, [category, activeAllergens]);

  const toggle = (a: string) =>
    setActiveAllergens((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-5 py-24 text-center text-white sm:px-8">
        <Image src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1800&q=80" alt="Portuguese cuisine" fill priority className="object-cover animate-slow-zoom" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-azulejo/80 via-azulejo/60 to-azulejo/80" />
        <Reveal className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/75">Casa dos Sabores</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{t.menu.title}</h1>
          <p className="mt-4 text-white/85">{t.menu.subtitle}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {(Object.keys(menuItems) as MenuCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${category === cat ? "bg-azulejo text-white" : "bg-white text-charcoal hover:bg-azulejo/10"}`}
              >
                {labels[cat]}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mb-8 rounded-sm border border-charcoal/10 bg-white p-5 shadow-soft">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-charcoal/75">{t.menu.allergens}</p>
              {activeAllergens.length > 0 && (
                <button onClick={() => setActiveAllergens([])} className="text-sm font-medium text-terracotta underline underline-offset-2">{t.menu.clear}</button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {allergenOptions.map((a) => {
                const active = activeAllergens.includes(a);
                return (
                  <button
                    key={a}
                    onClick={() => toggle(a)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${active ? "border-terracotta bg-terracotta text-white" : "border-charcoal/15 bg-cream/40 text-charcoal hover:border-terracotta/50"}`}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item, i) => (
            <Reveal key={item.name.en} delay={i * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-charcoal/10 bg-white shadow-soft transition hover:-translate-y-0.5">
                <div className="relative h-48 w-full sm:h-56">
                  <Image src={item.image} alt={item.name[lang]} fill className="object-cover transition duration-500 hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl text-charcoal">{item.name[lang]}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{item.description[lang]}</p>
                    </div>
                    <span className="shrink-0 font-semibold text-terracotta">{item.price}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.allergens.map((a) => (
                      <span key={a} className="rounded-full bg-cream px-3 py-1 text-xs text-charcoal/70">{a}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="rounded-sm border border-dashed border-charcoal/20 bg-white p-8 text-center text-charcoal/65">{t.menu.noResults}</p>
        )}
      </section>
    </div>
  );
}