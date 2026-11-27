"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { company } from "@/lib/data";

const items = [
  { href: "#destinations", label: "Аяллууд" },
  { href: "#tours", label: "Аяллын календарь" },
  { href: "#stories", label: "Аяллын тэмдэглэл" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#contact", label: "Холбоо барих" },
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
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.png"
            alt={company.name}
            width={200}
            height={60}
            className="h-8 md:h-10 w-auto object-contain"
            priority
          />
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="text-sm text-gray-600 hover:text-ocean transition-colors"
            >
              {it.label}
            </a>
          ))}
          <a
            href={`tel:${company.phone}`}
            className="text-sm text-ocean font-medium"
          >
            {company.phone}
          </a>
          <a
            href="#booking"
            className="rounded-lg bg-ocean text-white px-5 py-2 text-sm font-medium hover:bg-deepocean transition-colors"
          >
            Аялал захиалах
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-ocean"
          aria-label="Цэс"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              onClick={() => setOpen(false)}
              className="text-gray-700 hover:text-ocean py-2 border-b border-gray-50"
            >
              {it.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="rounded-lg bg-ocean text-white px-5 py-3 text-sm font-medium text-center mt-2"
          >
            Аялал захиалах
          </a>
        </nav>
      )}
    </header>
  );
}