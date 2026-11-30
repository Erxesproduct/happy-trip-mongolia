"use client";

import { useState, type FormEvent } from "react";
import { company, tours } from "@/lib/data";

export function Contact() {
  const [tour, setTour] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const people = String(form.get("people") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = `Аяллын захиалгын хүсэлт${tour ? `: ${tour}` : ""}`;
    const body = [
      "Сайтаас ирсэн захиалгын хүсэлт:",
      "",
      `Нэр: ${name}`,
      `Утас: ${phone}`,
      email ? `И-мэйл: ${email}` : "",
      tour ? `Сонгосон аялал: ${tour}` : "",
      people ? `Аялагчдын тоо: ${people}` : "",
      message ? `Нэмэлт хүсэлт: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section id="contact" className="py-20 px-6 bg-cloud">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              CONTACT
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-navy">
              Дараагийн дурсамжаа хамт бүтээцгээе.
            </h2>
            <p className="text-gray-600 mt-4 max-w-lg leading-relaxed">
              Аяллын чиглэл, үнэ, огнооны талаар асуух зүйл байвал бидэнтэй
              холбогдоорой. Бид танд тохирох хөтөлбөрийг санал болгоно.
            </p>

            <div className="mt-8 space-y-4 text-gray-700">
              <p>
                <strong>Утас:</strong>{" "}
                <a href={company.phoneHref} className="hover:text-ocean">
                  {company.phone}
                </a>
                {" · "}
                <a href={company.phone2Href} className="hover:text-ocean">
                  {company.phone2}
                </a>
              </p>
              <p>
                <strong>И-мэйл:</strong>{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-ocean break-all"
                >
                  {company.email}
                </a>
              </p>
              <p>
                <strong>Хаяг:</strong> {company.address}
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href={company.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean hover:underline"
                >
                  Facebook
                </a>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ocean hover:underline"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <form
            id="booking"
            onSubmit={handleSubmit}
            className="bg-white rounded-xl p-6 shadow-sm space-y-4"
          >
            <h3 className="text-xl font-bold text-navy mb-4">
              Захиалгын хүсэлт
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-name" className="sr-only">
                  Нэр
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Нэр *"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className="sr-only">
                  Утас
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Утас *"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-email" className="sr-only">
                И-мэйл
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                placeholder="И-мэйл"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-tour" className="sr-only">
                  Аялал
                </label>
                <select
                  id="booking-tour"
                  name="tour"
                  value={tour}
                  onChange={(event) => setTour(event.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-white focus:outline-none focus:border-ocean"
                >
                  <option value="">Аялал сонгох</option>
                  {tours.map((t) => (
                    <option key={t.slug} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="booking-people" className="sr-only">
                  Аялагчдын тоо
                </label>
                <input
                  id="booking-people"
                  name="people"
                  type="number"
                  min={1}
                  placeholder="Аялагчдын тоо"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-message" className="sr-only">
                Нэмэлт хүсэлт
              </label>
              <textarea
                id="booking-message"
                name="message"
                placeholder="Нэмэлт хүсэлт"
                rows={4}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-ocean"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-ocean text-white py-3 font-medium hover:bg-deepocean transition-colors"
            >
              Илгээх
            </button>

            {sent && (
              <p className="text-sm text-forest bg-sand rounded-lg px-4 py-3">
                Таны хүсэлтийг и-мэйл програмд бэлдлээ. Хэрэв илгээх цонх
                нээгдээгүй бол{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="underline font-medium"
                >
                  {company.email}
                </a>{" "}
                хаягаар шууд бичээрэй.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
