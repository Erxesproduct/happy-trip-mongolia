"use client";

import { useState, useMemo } from "react";
import { tours } from "@/lib/data";

const MONTHS = ["1-р сар","2-р сар","3-р сар","4-р сар","5-р сар","6-р сар","7-р сар","8-р сар","9-р сар","10-р сар","11-р сар","12-р сар"];

export function TravelCalendar() {
  const [month, setMonth] = useState(new Date().getMonth());
  const [dest, setDest] = useState("");
  const [type, setType] = useState("");

  const filtered = useMemo(() => tours.filter((t) => {
    if (dest && !t.destination.toLowerCase().includes(dest.toLowerCase())) return false;
    return true;
  }), [dest]);

  return (
    <section id="calendar" className="bg-cloud py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-sunset">Travel calendar</p>
            <h2 className="display-tight mt-2 text-3xl font-bold text-ocean md:text-5xl">Аяллын хуваарь</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="rounded-lg border border-ocean/15 bg-white px-3 py-2 text-sm text-ocean">
              {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
            </select>
            <select value={dest} onChange={(e) => setDest(e.target.value)} className="rounded-lg border border-ocean/15 bg-white px-3 py-2 text-sm text-ocean">
              <option value="">Бүх чиглэл</option>
              <option value="Монгол">Монгол</option>
              <option value="Дундад">Дундад Ази</option>
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-lg border border-ocean/15 bg-white px-3 py-2 text-sm text-ocean">
              <option value="">Бүх төрөл</option>
              <option value="сувилал">Сувилал</option>
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <div key={t.slug} className="rounded-2xl border border-ocean/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-sunset">{MONTHS[month]}</p>
              <h3 className="mt-2 text-lg font-semibold text-ocean">{t.title}</h3>
              <p className="text-sm text-ocean/60">{t.destination} · {t.duration}</p>
              <p className="mt-2 text-sm font-semibold text-ocean">{t.price}</p>
              <a href="#booking" className="mt-3 inline-block text-sm font-semibold text-sunset hover:underline">Захиалгын хүсэлт →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
