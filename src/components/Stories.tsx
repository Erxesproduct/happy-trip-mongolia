import Image from "next/image";
import { company, stories } from "@/lib/data";

export function Stories() {
  const [featured, ...rest] = stories;

  return (
    <section id="stories" className="paper-texture bg-ivory px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <header className="reveal-up mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-5 text-sunset">Chapter 03 — Travel journal</p>
            <h2 className="font-editorial display-tight max-w-3xl text-[clamp(2.8rem,6.5vw,5.6rem)] font-semibold text-ocean">
              Аялал дуусдаг.
              <span className="block italic text-sunset">Дурсамж үлддэг.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:pb-3">
            <p className="editorial-caption mb-4 text-ocean/60">
              Бодит аялал, бодит мэдрэмж.
            </p>
            <a
              href={company.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-sunset pb-1 text-xs font-semibold tracking-wide text-ocean hover:text-sunset transition-colors"
            >
              INSTAGRAM-ААС ҮЗЭХ <span className="arrow-shift">↗</span>
            </a>
          </div>
        </header>

        {/* Featured editorial story */}
        <article className="reveal-image mb-20 grid gap-8 md:grid-cols-12 md:items-center">
          <div className="relative md:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden rounded-sm">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-2 hidden aspect-[4/5] w-36 overflow-hidden border-[6px] border-ivory shadow-lg sm:block lg:w-48">
              <Image
                src="/images/tour-issykkul.jpg"
                alt="Нуурын эрэг дээрх амралт"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="coordinate mb-3 text-sunset">FEATURE · {featured.tag}</p>
            <h3 className="font-editorial text-4xl font-semibold leading-[1.05] text-ocean md:text-5xl">
              {featured.title}
            </h3>
            <p className="mt-6 text-sm leading-relaxed text-ocean/65">{featured.excerpt}</p>
            <p className="editorial-caption mt-5 text-ocean/45">Happy Trip Mongolia · Journal</p>
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ocean hover:text-sunset transition-colors"
            >
              Түүхийг унших <span className="arrow-shift">→</span>
            </a>
          </div>
        </article>

        {/* Two smaller stories, deliberately asymmetric */}
        <div className="grid gap-10 md:grid-cols-12">
          {rest.map((story, i) => (
            <article
              key={story.slug}
              className={i === 0 ? "md:col-span-7" : "md:col-span-4 md:col-start-9 md:pt-16"}
            >
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block relative overflow-hidden rounded-sm ${i === 0 ? "aspect-[16/9]" : "aspect-[3/4]"}`}
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-sm bg-ivory/90 px-2.5 py-1 coordinate text-ocean">
                  {story.tag}
                </span>
              </a>
              <h3 className={`font-editorial mt-5 font-semibold leading-none text-ocean ${i === 0 ? "text-4xl" : "text-3xl"}`}>
                {story.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ocean/60">{story.excerpt}</p>
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-sunset hover:text-ocean transition-colors"
              >
                ҮЗЭХ <span className="arrow-shift">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
