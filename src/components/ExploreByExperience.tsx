import Image from "next/image";

const categories = [
  { title: "Далайн эргийн амралт", image: "/images/hero-issykkul.jpg", count: 6 },
  { title: "Хотын аялал", image: "/images/story-uzbekistan.jpg", count: 4 },
  { title: "Байгалийн аялал", image: "/images/dest-gobi.jpg", count: 8 },
  { title: "Гэр бүлийн аялал", image: "/images/moment-gathering.jpg", count: 5 },
  { title: "Соёлын аялал", image: "/images/story-terelj.jpg", count: 3 },
  { title: "Байгууллагын аялал", image: "/images/moment-group.jpg", count: 2 },
];

export function ExploreByExperience() {
  return (
    <section id="experiences" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-sunset">Explore by experience</p>
            <h2 className="display-tight mt-2 text-3xl font-bold text-ocean md:text-5xl">
              Сонирхлоороо аяллаа сонго
            </h2>
          </div>
          <p className="max-w-md text-sm text-ocean/70 md:text-base">
            Аяллын төрөл бүр өөрийн гэсэн cinematic зураг, хөтөлбөртэй.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <a
              key={c.title}
              href="#tours"
              className="group relative h-56 overflow-hidden rounded-2xl"
            >
              <Image src={c.image} alt={c.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-deepocean/80 via-deepocean/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="text-xs text-white/70">{c.count} аялал</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
