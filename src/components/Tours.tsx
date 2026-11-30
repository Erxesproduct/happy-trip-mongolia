import Image from "next/image";
import { tours } from "@/lib/data";

function codeFor(slug: string) {
  return slug.slice(0, 3).toUpperCase();
}

function TourCard({ tour, featured = false }: { tour: (typeof tours)[number]; featured?: boolean }) {
  return (
    <article className={`ticket-card group ${featured ? "lg:col-span-2" : ""}`}>
      <div className={`grid ${featured ? "sm:grid-cols-2" : ""}`}>
        <div className={`ticket-photo relative overflow-hidden ${featured ? "aspect-[4/3] sm:aspect-auto sm:min-h-[300px]" : "aspect-[16/10]"}`}>
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            sizes={featured ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <span className="rounded-sm bg-ivory/95 px-2.5 py-1 coordinate text-ocean">
              {codeFor(tour.slug)} · {tour.destination.slice(0, 14).toUpperCase()}
            </span>
            {tour.badge && (
              <span className="rounded-sm bg-sunset px-2.5 py-1 text-[10px] font-semibold tracking-wide text-navy">
                {tour.badge}
              </span>
            )}
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-deepocean/80 px-3 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur">
            {tour.duration}
          </span>
        </div>

        <div className="flex flex-col justify-between p-5 md:p-6">
          <div>
            <p className="eyebrow text-sunset">{tour.destination}</p>
            <h3 className={`font-editorial mt-2 font-semibold leading-none text-ocean ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}>
              {tour.title}
            </h3>
            <p className="mt-3 text-xs text-ocean/55">{tour.duration} · {codeFor(tour.slug)}</p>
          </div>

          <div className="ticket-perforation mt-6 pt-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="coordinate text-ocean/45">АЯЛЛЫН ҮНЭ</p>
                <p className="mt-1 text-sm font-semibold text-ocean">{tour.price}</p>
              </div>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 text-xs font-semibold text-sunset hover:text-ocean transition-colors"
              >
                Захиалах <span className="arrow-shift text-base leading-none">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Tours() {
  return (
    <section id="tours" className="paper-texture bg-cloud px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <header className="reveal-up mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-sunset">Chapter 02 — The journeys</p>
            <h2 className="font-editorial display-tight max-w-3xl text-[clamp(2.6rem,6vw,5rem)] font-semibold text-ocean">
              Дараагийн аялал таныг хүлээж байна.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ocean/55">
            Үнэ болон огноог бидэнтэй холбогдон лавлана уу. Зургууд нь
            чиглэлийг харуулах жишээ зураг болно; бодит хөтөлбөрийг бидэнтэй
            тохирно.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour, i) => (
            <TourCard key={tour.slug} tour={tour} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
