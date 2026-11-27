import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
        alt="Mongolia landscape"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-center px-6">
        <div className="mx-auto max-w-7xl w-full">
          <p className="text-sunshine text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            YOUR NEXT ADVENTURE STARTS HERE
          </p>
          <h1 className="font-sans text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] max-w-3xl">
            Дэлхий таныг
            <br />
            <span className="text-sunshine">хүлээж байна.</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-xl mt-5 leading-relaxed">
            Шинэ газар. Шинэ мэдрэмж. Мартагдашгүй дурсамж.
          </p>
          <p className="text-white/70 text-sm md:text-base max-w-lg mt-3">
            Аяллынхаа дараагийн гайхамшигт түүхийг Happy Trip Mongolia-тай хамт
            эхлүүлээрэй.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="#tours"
              className="rounded-lg bg-sunshine text-navy px-7 py-3.5 text-sm font-semibold hover:bg-sunshine/90 transition-colors"
            >
              Аяллаа сонгох
            </Link>
            <Link
              href="#contact"
              className="rounded-lg border border-white/60 text-white px-7 py-3.5 text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Зөвлөгөө авах
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 flex flex-col items-center gap-1">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}