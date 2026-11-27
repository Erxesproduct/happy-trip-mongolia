import Image from "next/image";
import { tours } from "@/lib/data";

export function Tours() {
  return (
    <section id="tours" className="py-20 px-6 bg-cloud">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            TOURS
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-navy">
            Дараагийн аялал таныг хүлээж байна.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.map((t) => (
            <div
              key={t.slug}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={t.image}
                  alt={t.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 right-3 bg-sunshine text-navy text-xs font-bold px-3 py-1 rounded-full">
                  {t.duration}
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-ocean uppercase tracking-widest font-semibold">
                  {t.destination}
                </p>
                <h3 className="text-lg font-bold text-navy mt-1">{t.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{t.price}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm text-ocean font-medium hover:underline"
                >
                  Дэлгэрэнгүй →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}