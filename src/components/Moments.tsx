import Image from "next/image";

const moments = [
  { image: "/images/moment-group.jpg", alt: "Аялагчид нисэх онгоцны буудалд", note: "Эхлэл", span: "md:col-span-5", rotate: "-rotate-2" },
  { image: "/images/moment-travelers.jpg", alt: "Аялагчид аяллын машинтай", note: "Хамтдаа", span: "md:col-span-4 md:mt-16", rotate: "rotate-1" },
  { image: "/images/moment-gathering.jpg", alt: "Дөлгөөн Далай уулзалт", note: "Уулзалт", span: "md:col-span-3", rotate: "rotate-2" },
  { image: "/images/moment-lounge.jpg", alt: "Аяллын хүлээлтийн өрөө", note: "Хүлээлт", span: "md:col-span-4 md:-mt-10", rotate: "rotate-1" },
  { image: "/images/about-team.jpg", alt: "Аялагчдын бүлэг зураг", note: "Дурсамж", span: "md:col-span-5 md:mt-8", rotate: "-rotate-1" },
];

export function Moments() {
  return (
    <section id="moments" className="paper-texture bg-sand px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <header className="reveal-up mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-[#A85C2C]">Chapter 04 — Happy moments</p>
            <h2 className="font-editorial display-tight text-[clamp(2.6rem,6vw,5rem)] font-semibold text-ocean">
              Бидний хамт өнгөрүүлсэн өдрүүд.
            </h2>
          </div>
          <p className="editorial-caption max-w-xs text-ocean/55">
            Зургууд — манай аялагчдын бодит дурсамжаас.
          </p>
        </header>

        <div className="relative grid grid-cols-2 items-start gap-6 md:grid-cols-12 md:gap-8">
          {moments.map((m) => (
            <figure key={m.image} className={`polaroid ${m.span} ${m.rotate}`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={m.image}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="editorial-caption mt-2 text-center text-ocean/70">
                {m.note}
              </figcaption>
            </figure>
          ))}

          <div className="stamp pointer-events-none absolute -top-8 right-1 hidden rounded-sm px-4 py-2 text-[10px] font-semibold md:block">
            ДӨЛГӨӨН ДАЛАЙ · MGL
          </div>
        </div>
      </div>
    </section>
  );
}
