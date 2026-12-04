"use client";

import { useState } from "react";
import Image from "next/image";

const markers = [
  { name: "Монгол", x: 78, y: 32, tours: 12, next: "2026-12-15", price: "Үнэ лавлах", image: "/images/dest-gobi.jpg" },
  { name: "Иссык-Куль", x: 62, y: 38, tours: 3, next: "2026-12-20", price: "Үнэ лавлах", image: "/images/tour-issykkul.jpg" },
  { name: "Узбекистан", x: 58, y: 40, tours: 2, next: "2026-11-30", price: "5,489,000₮", image: "/images/story-uzbekistan.jpg" },
  { name: "Турк", x: 52, y: 42, tours: 4, next: "2027-01-10", price: "Үнэ лавлах", image: "/images/hero.jpg" },
];

export function WorldMap() {
  const [active, setActive] = useState(markers[0]);

  return (
    <section id="worldmap" className="bg-deepocean py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-10">
          <p className="eyebrow text-sunset">Interactive world map</p>
          <h2 className="display-tight mt-2 text-3xl font-bold text-white md:text-5xl">Бидний аяллын газрын зураг</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E2B39]">
            {/* simplified world outline */}
            <svg viewBox="0 0 100 50" className="h-full w-full" aria-hidden>
              <path d="M2,25 Q15,10 30,18 T60,20 T90,25 T98,35" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.4" />
              <path d="M5,30 Q20,40 40,32 T70,35 T95,40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4" />
            </svg>
            {/* route line from UB */}
            <svg viewBox="0 0 100 50" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              {markers.slice(1).map((m) => (
                <path
                  key={m.name}
                  d={`M ${markers[0].x} ${markers[0].y} Q ${(markers[0].x + m.x) / 2} ${Math.min(markers[0].y, m.y) - 6} ${m.x} ${m.y}`}
                  fill="none"
                  stroke="rgba(255,152,97,0.5)"
                  strokeWidth="0.3"
                  strokeDasharray="1 1"
                />
              ))}
            </svg>
            {markers.map((m) => (
              <button
                key={m.name}
                onClick={() => setActive(m)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all ${active.name === m.name ? "h-5 w-5 border-sunset bg-sunset" : "h-3.5 w-3.5 border-white bg-white/80 hover:scale-125"}`}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                aria-label={m.name}
              />
            ))}
            <div className="absolute left-[78%] top-[32%] -translate-x-1/2 -translate-y-6 text-[10px] tracking-widest text-white/70">Улаанбаатар</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="relative h-40 overflow-hidden rounded-xl">
              <Image src={active.image} alt={active.name} fill sizes="320px" className="object-cover" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">{active.name}</h3>
            <p className="text-sm text-white/70">Боломжит аяллууд: {active.tours}</p>
            <p className="text-sm text-white/70">Дараагийн огноо: {active.next}</p>
            <p className="mt-2 text-sm font-semibold text-sunset">{active.price}</p>
            <a href="#booking" className="mt-4 inline-block rounded-full bg-sunset px-5 py-2 text-sm font-semibold text-deepocean">
              Дэлгэрэнгүй үзэх
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
