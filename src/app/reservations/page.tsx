"use client";

import Image from "next/image";
import { useState } from "react";
import { Calendar, ChevronDown, Clock, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";

export default function ReservationsPage() {
  const { t } = useLanguage();
  const [booking, setBooking] = useState({ date: "2026-11-28", time: "19:30", guests: "2" });
  const [confirmed, setConfirmed] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden px-5 py-24 text-center text-white sm:px-8">
        <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80" alt="Restaurant dining room" fill priority className="object-cover animate-slow-zoom" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-terracotta/85 via-terracotta/65 to-terracotta/85" />
        <Reveal className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/85">Casa dos Sabores</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl">{t.features.reservations}</h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-5 pt-12 sm:px-8">
        <Reveal>
          <form onSubmit={submit} className="rounded-sm border border-charcoal/10 bg-white p-6 shadow-soft sm:p-8">
            <label className="mb-5 block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-charcoal/80"><Calendar size={16} className="text-terracotta" />{t.reservation.date}</span>
              <input type="date" value={booking.date} onChange={(e) => { setBooking({ ...booking, date: e.target.value }); setConfirmed(false); }} className="w-full rounded-sm border border-charcoal/15 bg-cream/40 px-4 py-3 text-sm outline-none focus:border-terracotta" required />
            </label>
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-medium text-charcoal/80"><Clock size={16} className="text-terracotta" />{t.reservation.time}</span>
                <div className="relative">
                  <select value={booking.time} onChange={(e) => { setBooking({ ...booking, time: e.target.value }); setConfirmed(false); }} className="w-full appearance-none rounded-sm border border-charcoal/15 bg-cream/40 px-4 py-3 text-sm outline-none focus:border-terracotta">
                    {["12:00","12:30","13:00","19:00","19:30","20:00","20:30","21:00"].map((time) => <option key={time} value={time}>{time}</option>)}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/50" />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-medium text-charcoal/80"><Users size={16} className="text-terracotta" />{t.reservation.guests}</span>
                <div className="relative">
                  <select value={booking.guests} onChange={(e) => { setBooking({ ...booking, guests: e.target.value }); setConfirmed(false); }} className="w-full appearance-none rounded-sm border border-charcoal/15 bg-cream/40 px-4 py-3 text-sm outline-none focus:border-terracotta">
                    {["1","2","3","4","5","6","7","8"].map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/50" />
                </div>
              </label>
            </div>
            <button type="submit" className="w-full rounded-sm bg-terracotta px-5 py-3.5 text-sm font-semibold tracking-[0.12em] text-white transition hover:brightness-110">
              {t.reservation.findTable}
            </button>
            {confirmed && (
              <p className="mt-4 animate-fade-up rounded-sm bg-terracotta/10 px-4 py-3 text-sm text-charcoal" role="status">
                {t.reservation.confirmed}
              </p>
            )}
          </form>
        </Reveal>
      </section>
    </div>
  );
}