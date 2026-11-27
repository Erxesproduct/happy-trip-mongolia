import Image from "next/image";
import { destinations } from "@/lib/data";

export function Destinations() {
  return (
    <section id="destinations" className="py-20 px-6 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            DESTINATIONS
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-navy">
            Таны дараагийн очих газар хаана вэ?
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl">
            Дэлхийн гайхамшигт газруудыг бидэнтэй хамт нээгээрэй.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <a
              key={d.slug}
              href="#tours"
              className="group relative overflow-hidden rounded-xl aspect-[4/3] block"
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">
                  {d.country}
                </p>
                <h3 className="text-xl font-bold">{d.name}</h3>
                <p className="text-sm opacity-80">{d.tours} аялал</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}