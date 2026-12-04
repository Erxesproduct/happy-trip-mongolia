import Image from "next/image";
import { destinations, tours } from "@/lib/data";

const international = tours.find((t) => t.slug === "uzbekistan-kazakhstan");
const wellness = tours.find((t) => t.slug === "issykkul-wellness");

export function Destinations() {
  const [terelj, gobi, khuvsgul, orkhon, western, northern] = destinations;

  return (
    <section id="destinations" className="paper-texture bg-ivory px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <header className="reveal-up mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5 text-sunset">Chapter 01 — Discover</p>
            <h2 className="font-editorial display-tight max-w-3xl text-[clamp(2.6rem,6vw,5.2rem)] font-semibold text-ocean">
              Таны дараагийн очих газар хаана вэ?
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ocean/65 md:col-span-4 md:pb-2">
            Гурван өөр аяллын ертөнц — Монголын тал нутаг, Торгоны замын
            хот суурин, нуурын эргийн сувилал.
          </p>
        </header>

        {/* ---------- Chapter I · Domestic ---------- */}
        <div className="mb-28">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-ocean/10 pb-4">
            <div>
              <p className="coordinate mb-1 text-sunset">01 / DOMESTIC</p>
              <h3 className="font-editorial text-4xl font-semibold text-ocean md:text-5xl">
                Дотоод аялал
              </h3>
            </div>
            <p className="hidden text-xs tracking-[0.2em] text-ocean/45 uppercase sm:block">
              Монгол · 6 чиглэл
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-12">
            <a href="#tours" className="group relative md:col-span-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                <span className="ghost-word absolute -top-2 left-1 z-10 text-[clamp(3rem,9vw,9rem)]">EXPLORE</span>
                <Image
                  src={terelj.image}
                  alt={`${terelj.name} — ${terelj.country}`}
                  fill
                  sizes="(min-width: 768px) 66vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deepocean/65 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="coordinate mb-1 text-white/70">47°55′N · 107°27′E</p>
                  <p className="font-editorial text-5xl leading-none">{terelj.name}</p>
                  <p className="mt-2 text-xs tracking-[0.2em] text-white/75 uppercase">
                    {terelj.tours} аялал · харах
                  </p>
                </div>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-5 md:col-span-4 md:grid-cols-1">
              {[gobi, khuvsgul].map((d) => (
                <a key={d.slug} href="#tours" className="group block">
                  <div className="arch-mask relative aspect-[4/3] md:aspect-[4/5]">
                    <Image
                      src={d.image}
                      alt={`${d.name} — ${d.country}`}
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <h4 className="font-editorial text-3xl text-ocean">{d.name}</h4>
                    <span className="coordinate text-sunset">{d.tours} АЯЛАЛ</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-x-8 border-t border-ocean/10 pt-2 sm:grid-cols-3">
            {[orkhon, western, northern].map((d) => (
              <a
                key={d.slug}
                href="#tours"
                className="group flex items-center justify-between border-b border-ocean/10 py-4 text-ocean"
              >
                <span className="text-sm font-medium">{d.name}</span>
                <span className="arrow-shift text-sunset">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* ---------- Chapter II · International ---------- */}
        <div className="relative mb-28 bg-sand px-6 py-16 md:px-14 md:py-20">
          <span className="ghost-word pointer-events-none absolute -top-3 right-4 text-[clamp(3.5rem,10vw,10rem)]">DISCOVER</span>
          <div className="relative grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="coordinate mb-2 text-sunset">02 / INTERNATIONAL</p>
              <h3 className="font-editorial text-4xl font-semibold leading-none text-ocean md:text-6xl">
                Гадаад аялал
              </h3>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ocean/70">
                {international?.title} — {international?.destination}. Торгоны
                замын түүх, архитектур, соёлын {international?.duration}.
              </p>
              <div className="mt-7 flex items-center gap-5">
                <a
                  href="#tours"
                  className="booking-button rounded-full px-6 py-3 text-xs font-semibold"
                >
                  <span className="booking-button-label">Аяллыг харах</span>
                </a>
                <span className="font-editorial text-2xl italic text-sunset">
                  {international?.price}
                </span>
              </div>
            </div>

            <div className="relative md:col-span-7">
              <div className="relative ml-auto aspect-[16/10] w-[92%] overflow-hidden rounded-sm">
                <Image
                  src="/images/hero-samarkand.jpg"
                  alt="Самаркандын архитектур нар жаргах үед"
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-2 aspect-[3/4] w-32 overflow-hidden border-4 border-sand shadow-lg md:w-44">
                <Image
                  src="/images/story-uzbekistan.jpg"
                  alt="Узбекистаны архитектур"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
              <p className="editorial-caption absolute bottom-3 right-4 text-white/90 drop-shadow">
                Самарканд · Бухара · Алматы
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Chapter III · Wellness ---------- */}
        <div className="mt-28">
          <div className="relative grid items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-5 md:pb-6">
              <p className="coordinate mb-2 text-sunset">03 / WELLNESS</p>
              <h3 className="font-editorial text-4xl font-semibold leading-none text-ocean md:text-6xl">
                Эмчилгээний аялал
              </h3>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ocean/70">
                {wellness?.title} — {wellness?.duration}. Аялал, сувилал,
                амралт, шоппинг. Нуурын эрэгт өнгөрүүлэх тайван өдрүүд.
              </p>
              <a
                href="#tours"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ocean hover:text-sunset transition-colors"
              >
                Дэлгэрэнгүй <span className="arrow-shift">→</span>
              </a>
            </div>

            <div className="relative md:col-span-7">
              <span className="ghost-word pointer-events-none absolute -top-10 right-2 text-[clamp(3rem,9vw,8rem)]">EXPERIENCE</span>
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
                <Image
                  src="/images/hero-issykkul.jpg"
                  alt="Иссык-Куль нуурын жаргах нар"
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-deepocean/20 to-transparent" />
                <p className="coordinate absolute bottom-4 left-5 text-white/85">
                  42°25′N · 77°15′E · ИССЫК-КУЛЬ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
