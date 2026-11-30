import Image from "next/image";
import { company } from "@/lib/data";

const features = [
  {
    title: "Дотоод & гадаад аялал",
    text: "Монголын үзэсгэлэнт газруудаас Дундад Ази, Хятад, Турк хүртэл.",
  },
  {
    title: "Эмчилгээний аялал",
    text: "Иссык-Куль зэрэг сувиллын аяллуудаар эрүүлжиж, амрахад тань туслана.",
  },
  {
    title: "Бүлгийн & хувийн аялал",
    text: "Гэр бүл, найз нөхөд, байгууллагын хүсэлд тохирсон уян хатан хөтөлбөр.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-sand">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-ocean text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              ABOUT US
            </p>
            <h2 className="font-editorial display-tight text-[clamp(2.4rem,5vw,4.2rem)] font-semibold text-ocean">
              Бид аяллыг дурсамж болгодог.
            </h2>
            <p className="text-gray-700 mt-6 leading-relaxed">
              Happy Trip Mongolia нь {company.description.toLowerCase()} чиглэлээр
              үйл ажиллагаа явуулдаг Монголын аяллын агентлаг юм. Бид таны
              аяллыг эхнээс нь төлөвлөж, буцах хүртэл тань дэргэд байна.
            </p>
            <p className="text-gray-700 mt-4 leading-relaxed">
              Туршлагатай баг, найдвартай түншүүдтэйгээ хамт танд тохь тухтай,
              аюулгүй, мартагдашгүй аяллыг бэлтгэдэг.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl bg-white/70 border border-white p-4"
                >
                  <h3 className="font-semibold text-navy text-sm">{f.title}</h3>
                  <p className="text-gray-600 text-xs mt-2 leading-relaxed">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
            <Image
              src="/images/about-team.jpg"
              alt="Happy Trip Mongolia аялагчид"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 backdrop-blur px-4 py-3 shadow-sm">
              <p className="text-navy font-bold text-lg leading-none">15K+</p>
              <p className="text-gray-600 text-xs mt-1">Facebook дагагч</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
