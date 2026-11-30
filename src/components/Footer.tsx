import Image from "next/image";
import { company } from "@/lib/data";

const links = [
  { href: "#destinations", label: "Аяллууд" },
  { href: "#tours", label: "Аяллын календарь" },
  { href: "#stories", label: "Аяллын тэмдэглэл" },
  { href: "#moments", label: "Happy Moments" },
  { href: "#about", label: "Бидний тухай" },
  { href: "#contact", label: "Холбоо барих" },
];

export function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-deepocean">
      <Image
        src="/images/footer-panorama.jpg"
        alt="Нар жаргах үеийн уулын панорам"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2130] via-[#0A2130]/70 to-[#0A2130]/20" />

      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1400px] flex-col justify-end px-6 pb-10 pt-28 md:px-10 md:pb-12">
        <p className="eyebrow mb-6 text-sunset">The journey continues</p>
        <h2 className="font-editorial display-tight max-w-4xl text-[clamp(2.8rem,6.5vw,5.6rem)] font-semibold text-white">
          Дараагийн дурсамжаа хамт бүтээцгээе.
        </h2>

        <p className="pointer-events-none mt-8 select-none text-[clamp(3.4rem,13vw,12rem)] font-extrabold leading-[0.78] tracking-[-0.06em] text-white/10">
          ДӨЛГӨӨН ДАЛАЙ
        </p>

        <div className="mt-10 grid gap-10 border-t border-white/15 pt-8 text-white/80 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">{company.name}</h3>
            <p className="font-editorial text-xl italic text-white/65">{company.tagline}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/55">
              {company.description}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Холбоо барих</h3>
            <p className="text-sm">
              <a href={company.phoneHref} className="hover:text-sunset transition-colors">{company.phone}</a>
              {" · "}
              <a href={company.phone2Href} className="hover:text-sunset transition-colors">{company.phone2}</a>
            </p>
            <p className="mt-2 break-all text-sm">
              <a href={`mailto:${company.email}`} className="hover:text-sunset transition-colors">{company.email}</a>
            </p>
            <p className="mt-2 text-sm text-white/65">{company.address}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Аялал</h3>
            <ul className="grid gap-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-sunset transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Биднийг дагаарай</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-sunset transition-colors">Facebook ↗</a>
              <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-sunset transition-colors">Instagram ↗</a>
              <a href="#booking" className="mt-2 inline-flex w-fit rounded-full border border-white/35 px-4 py-2 text-xs font-semibold hover:border-sunset hover:text-sunset transition-colors">
                Аялал захиалах
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {company.name}. Бүх эрх хуулиар хамгаалагдсан.</span>
          <span className="coordinate">47°55′N · 106°55′E · ULAANBAATAR</span>
        </div>
      </div>
    </footer>
  );
}
