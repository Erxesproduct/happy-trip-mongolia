export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-sand">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              ABOUT US
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-navy">
              Бид аяллыг дурсамж болгодог.
            </h2>
            <p className="text-gray-700 mt-6 leading-relaxed">
              Happy Trip Mongolia нь Монголын аяллын агентлаг бөгөөд дэлхийн
              өнцөг булан бүрээр аялахад тань тусална. Бидний зорилго бол
              танд мартагдашгүй дурсамж бүтээх явдал юм.
            </p>
            <p className="text-gray-700 mt-4 leading-relaxed">
              Манай баг туршлагатай, мэргэжлийн хүмүүсээс бүрдсэн бөгөөд таны
              аяллыг төлөвлөхөд бүх талын дэмжлэг үзүүлнэ.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              Company photo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}