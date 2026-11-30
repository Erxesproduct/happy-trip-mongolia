"use client";

import { useState } from "react";
import { company } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

export function BookingRequest() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    tour: "",
    date: "",
    travelers: "2",
    name: "",
    phone: "",
    email: "",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Нэр оруулна уу";
    if (!form.phone.trim()) e.phone = "Утасны дугаар оруулна уу";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Имэйл буруу";
    if (!form.tour.trim()) e.tour = "Аялал сонгоно уу";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    // No backend yet: simulate request. CRM-ready: replace with API call.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <section id="booking" className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-[720px] px-6 text-center">
          <div className="rounded-2xl border border-ocean/10 bg-white p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-ocean">Захиалгын хүсэлт илгээгдлээ</h2>
            <p className="mt-3 text-ocean/70">
              Бид тантай удахгүй холбогдоно. Яаралтай бол {company.phone} дугаарт залгана уу.
            </p>
            <button
              onClick={() => { setStatus("idle"); setForm({ tour: "", date: "", travelers: "2", name: "", phone: "", email: "", note: "" }); }}
              className="mt-6 rounded-full bg-sunset px-6 py-2.5 text-sm font-semibold text-deepocean"
            >
              Шинэ хүсэлт
            </button>
          </div>
        </div>
      </section>
    );
  }

  const field = (key: keyof typeof form, label: string, type = "text", required = false) => (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">
        {label}{required ? " *" : ""}
      </span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
      />
      {errors[key] && <span className="text-xs text-red-600">{errors[key]}</span>}
    </label>
  );

  return (
    <section id="booking" className="bg-cloud py-20 md:py-28">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <div className="mb-8 text-center">
          <p className="eyebrow text-sunset">Booking request</p>
          <h2 className="display-tight mt-2 text-3xl font-bold text-ocean md:text-5xl">Аяллын захиалгын хүсэлт</h2>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-ocean/10 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Сонгосон аялал *</span>
            <input
              value={form.tour}
              onChange={(e) => setForm({ ...form, tour: e.target.value })}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
              placeholder="Аяллын нэр"
            />
            {errors.tour && <span className="text-xs text-red-600">{errors.tour}</span>}
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Аялах огноо</span>
            <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Аялагчийн тоо</span>
            <select value={form.travelers} onChange={(e) => setForm({ ...form, travelers: e.target.value })} className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none">
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} хүн</option>)}
            </select>
          </label>
          {field("name", "Нэр", "text", true)}
          {field("phone", "Утас", "tel", true)}
          {field("email", "Имэйл", "email")}
          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-ocean/60">Нэмэлт хүсэлт</span>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows={3}
              className="rounded-lg border border-ocean/15 bg-cloud px-3 py-2.5 text-sm text-ocean focus:border-sunset focus:outline-none"
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-lg bg-sunset px-4 py-3 text-sm font-semibold text-deepocean transition-colors hover:bg-sunset/90 disabled:opacity-60"
            >
              {status === "loading" ? "Илгээж байна..." : "Хүсэлт илгээх"}
            </button>
            {status === "error" && <p className="mt-2 text-sm text-red-600">Алдаа гарлаа. Дахин оролдоно уу.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
