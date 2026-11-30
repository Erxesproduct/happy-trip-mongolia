import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tours } from "@/lib/data";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) notFound();

  return (
    <main className="min-h-screen bg-cloud">
      <div className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
        <Image src={tour.image} alt={tour.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deepocean/85 via-deepocean/30 to-transparent" />
        <div className="absolute bottom-8 left-6 md:left-10 lg:left-14">
          <p className="eyebrow text-sunset">{tour.destination}</p>
          <h1 className="display-tight mt-2 text-4xl font-bold text-white md:text-6xl">{tour.title}</h1>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-white/85">
            <span className="rounded-full border border-white/30 px-3 py-1">{tour.duration}</span>
            <span className="rounded-full border border-white/30 px-3 py-1">{tour.price}</span>
            {tour.badge && <span className="rounded-full bg-sunset px-3 py-1 font-semibold text-deepocean">{tour.badge}</span>}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-ocean">Аяллын хөтөлбөр</h2>
            <p className="mt-3 text-ocean/70">
              Дэлгэрэнгүй хөтөлбөр удахгүй нэмэгдэнэ. Одоогоор бидэнтэй холбогдож дэлгэрэнгүй мэдээлэл авна уу.
            </p>
            <div className="mt-8 space-y-4">
              {["Үнэд багтсан үйлчилгээ", "Үнэд багтаагүй үйлчилгээ", "Нислэгийн мэдээлэл", "Буудлын мэдээлэл", "Захиалгын нөхцөл", "Цуцлалтын нөхцөл"].map((s) => (
                <div key={s} className="rounded-xl border border-ocean/10 bg-white p-4">
                  <h3 className="font-semibold text-ocean">{s}</h3>
                  <p className="mt-1 text-sm text-ocean/60">Дэлгэрэнгүй мэдээллийг лавлана уу.</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-ocean">Түгээмэл асуултууд</h2>
              <p className="mt-3 text-ocean/70">Аяллын талаарх түгээмэл асуултуудын хариултыг нүүр хуудасны FAQ хэсгээс үзнэ үү.</p>
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-ocean/10 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h3 className="text-lg font-semibold text-ocean">Захиалга</h3>
            <p className="mt-2 text-2xl font-bold text-ocean">{tour.price}</p>
            <p className="text-sm text-ocean/60">{tour.duration}</p>
            <Link href="/#booking" className="mt-4 block w-full rounded-full bg-sunset px-5 py-3 text-center text-sm font-semibold text-deepocean">
              Захиалгын хүсэлт илгээх
            </Link>
            <Link href="tel:+97689080839" className="mt-2 block w-full rounded-full border border-ocean/20 px-5 py-3 text-center text-sm font-semibold text-ocean">
              Залгах
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
