"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { company } from "@/lib/data";

const items = [
  { href: "#destinations", label: "Аяллууд", code: "01" },
  { href: "#tours", label: "Аяллын календарь", code: "02" },
  { href: "#stories", label: "Аяллын тэмдэглэл", code: "03" },
  { href: "#moments", label: "Happy Moments", code: "04" },
  { href: "#about", label: "Бидний тухай", code: "05" },
  { href: "#contact", label: "Холбоо барих", code: "06" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-[1000] px-7 md:top-[18px] md:px-8">
      <div
        className={`pointer-events-auto mx-auto max-w-[1400px] overflow-hidden rounded-[22px] border backdrop-blur-[18px] transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
          scrolled
            ? "border-ocean/[0.12] bg-[rgba(250,247,240,0.98)] shadow-[0_18px_42px_-28px_rgba(23,62,82,0.6)]"
            : "border-ocean/[0.08] bg-[rgba(250,247,240,0.94)] shadow-[0_10px_30px_-26px_rgba(23,62,82,0.45)]"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 px-4 transition-[height] duration-300 ease-out md:px-7 ${
            scrolled ? "h-[68px] md:h-[72px]" : "h-[72px] md:h-[76px]"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label={company.name}>
            <Image
              src="/logo.png"
              alt={company.name}
              width={200}
              height={60}
              className="h-9 w-auto object-contain md:h-11"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Үндсэн цэс">
            {items.map((it) => (
              <a key={it.href} href={it.href} className="nav-link whitespace-nowrap text-[13px] font-medium">
                {it.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <div className="hidden xl:block text-right leading-tight">
              <span className="eyebrow block text-[9px] text-ocean/45">Аяллын шугам</span>
              <a href={company.phoneHref} className="text-[13px] font-semibold text-ocean hover:text-sunset transition-colors">
                {company.phone}
              </a>
            </div>
            <a
              href="#booking"
              className="booking-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <span className="booking-button-label">Аялал захиалах</span>
              <span className="booking-button-label text-base leading-none">↗</span>
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="#booking"
              className="booking-button rounded-full px-4 py-2 text-xs font-semibold"
            >
              <span className="booking-button-label">Захиалах</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 text-ocean"
              aria-label="Цэс"
              aria-expanded={open}
            >
              {open ? <X size={23} strokeWidth={1.6} /> : <Menu size={23} strokeWidth={1.6} />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            aria-label="Мобайл цэс"
            className="paper-texture border-t border-ocean/10 px-5 pb-6 pt-4 lg:hidden"
          >
            <p className="coordinate mb-4 text-ocean/45">ДӨЛГӨӨН ДАЛАЙ · MOBILE INDEX</p>
            <div className="grid gap-1">
              {items.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-ocean/10 py-3 text-ocean"
                >
                  <span className="font-editorial text-[26px] leading-none">{it.label}</span>
                  <span className="coordinate text-sunset">{it.code}</span>
                </a>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <a href={company.phoneHref} className="text-sm font-semibold text-ocean">
                {company.phone}
              </a>
              <a href="#booking" onClick={() => setOpen(false)} className="text-sm font-semibold text-sunset">
                Захиалга эхлүүлэх →
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
