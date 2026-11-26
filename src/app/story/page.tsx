"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function StoryPage() {
  const { t } = useLanguage();
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-5 py-24 text-white sm:px-8">
        <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80" alt="Restaurant interior" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/55" />
        <Reveal className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/75">{t.story.eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{t.story.title}</h1>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">
        <Reveal>
          <div className="relative h-[420px] overflow-hidden rounded-sm shadow-soft sm:h-[520px]">
            <Image src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80" alt="Porto culinary heritage" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">{t.story.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl text-charcoal sm:text-5xl">{t.story.title}</h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
            </div>
            <div className="mt-8 inline-block bg-azulejo px-6 py-5 text-white shadow-lg">
              <p className="font-serif text-xl sm:text-2xl">{t.story.highlight}</p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}