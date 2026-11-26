"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

const images = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
];

export default function GalleryPage() {
  const { t } = useLanguage();
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-5 py-24 text-center text-white sm:px-8">
        <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80" alt="Casa dos Sabores dining room" fill priority className="object-cover animate-slow-zoom" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70" />
        <Reveal className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">Casa dos Sabores</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{t.gallery.title}</h1>
          <p className="mt-4 text-white/80">{t.gallery.subtitle}</p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, i) => (
            <Reveal key={src} delay={i * 70}>
              <div className="group relative h-72 overflow-hidden rounded-sm shadow-soft sm:h-80">
                <Image src={src} alt={`Gallery image ${i + 1}`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/15" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}