"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "/images/hero.jpg",
    preview: "/images/dest-gobi.jpg",
    place: "МОНГОЛ",
    coordinate: "47°55′N · 106°55′E",
    note: "Тал нутгийн алтан гэрэл",
  },
  {
    image: "/images/hero-samarkand.jpg",
    preview: "/images/story-uzbekistan.jpg",
    place: "УЗБЕКИСТАН",
    coordinate: "39°39′N · 66°57′E",
    note: "Торгоны замын өв",
  },
  {
    image: "/images/hero-issykkul.jpg",
    preview: "/images/tour-issykkul.jpg",
    place: "ИССЫК-КУЛЬ",
    coordinate: "42°25′N · 77°15′E",
    note: "Амралт, эмчилгээ, сувилал",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      8000
    );
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section id="hero" className="relative h-[92vh] min-h-[680px] w-full overflow-hidden bg-deepocean" aria-label="Аяллын эхлэл">
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== active}
        >
          <Image
            src={s.image}
            alt={i === 0 ? "Монголын уулс, тал хээрийн байгаль" : s.place}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover hero-drift"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B2534]/88 via-[#0B2534]/45 to-[#0B2534]/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B2534]/70 to-transparent" />

      {/* foreground: real traveller photography, arch masked */}
      <div className="pointer-events-none absolute right-[4%] top-1/2 hidden h-[62%] w-[28%] max-w-[390px] -translate-y-1/2 lg:block">
        <div className="hero-arch relative h-full w-full overflow-hidden border border-white/25 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.9)]">
          <Image
            src="/images/traveler.jpg"
            alt="Аялагч онгоцны буудалд цүнхтэй зогсож байна"
            fill
            sizes="(min-width: 1024px) 28vw, 0px"
            className="object-cover"
          />
        </div>
        <p className="editorial-caption mt-3 text-right text-white/75">Аялал эндээс эхэлнэ.</p>
      </div>

      {/* airplane-window inspired detail on the international slide */}
      <div
        className={`pointer-events-none absolute right-[5%] top-[7%] hidden w-[190px] xl:block transition-all duration-700 ${active === 1 ? "translate-y-0 opacity-90" : "-translate-y-3 opacity-0"}`}
      >
        <div className="hero-window relative aspect-[4/3] overflow-hidden border-4 border-[#0B2534]/40">
          <Image src="/images/hero-clouds.jpg" alt="Хиймэл дагуулын цонхоор харагдах үүл" fill sizes="190px" className="object-cover" />
        </div>
        <p className="coordinate mt-2 text-right text-white/70">IN FLIGHT · 35,000 FT</p>
      </div>

      <div className="relative z-10 flex h-full items-end pb-20 md:items-center md:pb-0">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="max-w-3xl reveal-up">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-sunset" />
              <p className="eyebrow text-sunset">The art of traveling</p>
              <span className="coordinate text-white/55">{String(active + 1).padStart(2, "0")} / 03</span>
            </div>

            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/25 px-3 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-sunset" />
              <span className="coordinate text-white/85">{slide.place}</span>
              <span className="coordinate text-white/45">{slide.coordinate}</span>
            </div>

            <h1 className="display-tight max-w-3xl text-[clamp(2.8rem,7.2vw,6.4rem)] font-extrabold text-white">
              Дэлхий таныг
              <span className="block text-sunset">хүлээж байна.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg font-light text-white/90 md:text-2xl">
              Шинэ газар. Шинэ мэдрэмж. Мартагдашгүй дурсамж.
            </p>
            <p className="editorial-caption mt-2 max-w-lg text-white/70">
              {slide.note}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#tours"
                className="booking-button booking-button--sunset rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                <span className="booking-button-label">Аяллаа сонгох</span>
              </Link>
              <Link
                href="#booking"
                className="rounded-full border border-white/45 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
              >
                Аяллын зөвлөгөө авах
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* slide indicators with destination previews */}
      <div className="absolute bottom-6 left-6 z-20 flex items-end gap-3 md:left-10 lg:left-14">
        {slides.map((s, i) => (
          <button
            key={s.place}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${s.place} аяллыг харах`}
            aria-current={i === active}
            className={`group relative h-11 w-16 overflow-hidden rounded-sm border transition-all duration-500 md:h-14 md:w-24 ${
              i === active ? "border-sunset opacity-100" : "border-white/30 opacity-50 hover:opacity-90"
            }`}
          >
            <Image src={s.preview} alt="" fill sizes="96px" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-deepocean/70 px-1 py-0.5 text-[8px] tracking-widest text-white/90 md:text-[9px]">
              {s.place}
            </span>
          </button>
        ))}
      </div>

      <div className="absolute bottom-7 right-6 z-20 hidden flex-col items-center gap-2 text-white/55 md:flex">
        <span className="coordinate">SCROLL TO EXPLORE</span>
        <span className="screen-line h-px w-16" />
      </div>
    </section>
  );
}
