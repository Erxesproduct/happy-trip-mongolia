import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, tours } from "@/lib/data";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) notFound();
  const related = tours.filter((t) => t.destination.toLowerCase().includes(dest.name.toLowerCase()) || t.destination.toLowerCase().includes(dest.slug));

  return (
    <main className="min-h-screen bg-cloud">
      <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <Image src={dest.image} alt={dest.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deepocean/80 via-deepocean/30 to-transparent" />
        <div className="absolute bottom-8 left-6 md:left-10 lg:left-14">
          <p className="eyebrow text-sunset">{dest.country}</p>
          <h1 className="display-tight mt-2 text-4xl font-bold text-white md:text-6xl">{dest.name}</h1>
          <p className="mt-2 text-white/80">{dest.tours} аялал боломжтой</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-10">
        <h2 className="text-2xl font-bold text-ocean">Аяллын багцууд</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.length === 0 && <p className="text-ocean/60">Энэ чиглэлд аялал байхгүй байна.</p>}
          {related.map((t) => (
            <Link key={t.slug} href={`/tours/${t.slug}`} className="group overflow-hidden rounded-2xl border border-ocean/10 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="relative h-44">
                <Image src={t.image} alt={t.title} fill sizes="33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-ocean">{t.title}</h3>
                <p className="text-sm text-ocean/60">{t.duration}</p>
                <p className="mt-2 text-sm font-semibold text-ocean">{t.price}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/#booking" className="rounded-full bg-sunset px-6 py-3 text-sm font-semibold text-deepocean">Захиалгын хүсэлт илгээх</Link>
        </div>
      </div>
    </main>
  );
}
