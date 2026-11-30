import Image from "next/image";
import Link from "next/link";
import { tours } from "@/lib/data";

export default function ToursPage() {
  return (
    <main className="min-h-screen bg-cloud pt-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <h1 className="display-tight text-4xl font-bold text-ocean md:text-6xl">Аяллууд</h1>
        <p className="mt-3 text-ocean/70">Бүх аяллын багцууд</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((t) => (
            <Link key={t.slug} href={`/tours/${t.slug}`} className="group overflow-hidden rounded-2xl border border-ocean/10 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="relative h-48">
                <Image src={t.image} alt={t.title} fill sizes="33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-ocean">{t.title}</h3>
                <p className="text-sm text-ocean/60">{t.destination} · {t.duration}</p>
                <p className="mt-2 text-sm font-semibold text-ocean">{t.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
