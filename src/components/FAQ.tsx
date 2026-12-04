"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="py-20 px-6 bg-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold text-ocean mb-10 text-center">
          Түгээмэл асуултууд
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-5 py-4 flex justify-between items-center hover:bg-gray-50"
              >
                <span className="font-medium text-navy">{f.q}</span>
                <span className="text-ocean text-xl">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="px-5 py-4 text-gray-600 border-t border-gray-100">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}