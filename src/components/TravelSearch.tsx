"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const destinations = [
  "Монгол",
  "Иссык-Куль",
  "Узбекистан",
  "Казахстан",
  "Турк",
];
const types = ["Дотоод аялал", "Гадаад аялал", "Сувилал", "Соёлын аялал", "Байгалийн аялал"];

export function TravelSearch() {
  const router = useRouter();
  const [to, setTo] = useState("");
  const [when, setWhen] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [type, setType] = useState("");

  return (
    <section id="search" className="relative -mt-12 z-20 px-6 md:px-10 lg:px-14">
      <div className="mx-auto max-w-[1200px]">
        <form
          className="grid gap-3 rounded-2xl border border-ocean/10 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(7,59,76,0.35)] md:grid-cols-5 md:gap-4 md:p-5"
          onSubmit={(e) => {
            e.preventDefault();
            const params = new URLSearchParams();
            if (to) params.set("to", to);
            if (when) params.set("when", when);
            if (travelers) params.set("travelers", travelers);
            if (type) params.set("type", type);
            router.push(`/tours?${params.toString()}`);
          }}
        >
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Хаашаа аялах вэ?</span>
            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
            >
              <option value="">Аль ч чиглэл</option>
              {destinations.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Хэзээ аялах вэ?</span>
            <input
              type="date"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Аялагчийн тоо</span>
            <select
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                <option key={n} value={n}>{n} хүн</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Аяллын төрөл</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
            >
              <option value="">Бүх төрөл</option>
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-sunset px-4 py-2.5 text-sm font-semibold text-deepocean transition-colors hover:bg-sunset/90"
            >
              <Search className="h-4 w-4" />
              Аялал хайх
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
