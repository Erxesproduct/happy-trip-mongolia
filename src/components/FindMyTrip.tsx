"use client";

import { useState } from "react";
import { tours } from "@/lib/data";

const questions = [
  { key: "region", label: "Хаашаа аялах сонирхолтой вэ?", options: ["Монгол", "Дундад Ази", "Аль ч"] },
  { key: "duration", label: "Хэдэн өдөр аялах вэ?", options: ["1-3 өдөр", "4-8 өдөр", "9+ өдөр"] },
  { key: "budget", label: "Төсөв хэд вэ?", options: ["5 саяас доош", "5-10 сая", "10 саяас дээш"] },
  { key: "travelers", label: "Хэдүүлээ аялах вэ?", options: ["1-2", "3-4", "5+"] },
  { key: "type", label: "Ямар төрлийн аялал?", options: ["Байгаль", "Соёл", "Сувилал", "Бүгд"] },
];

export function FindMyTrip() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function choose(val: string) {
    const q = questions[step];
    setAnswers({ ...answers, [q.key]: val });
    if (step + 1 < questions.length) setStep(step + 1);
    else setDone(true);
  }

  const results = done
    ? tours.filter((t) => {
        if (answers.region && answers.region !== "Аль ч" && !t.destination.includes(answers.region === "Монгол" ? "Монгол" : "Дундад")) return false;
        return true;
      }).slice(0, 4)
    : [];

  return (
    <section id="findtrip" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-[900px] px-6 md:px-10">
        <div className="mb-8 text-center">
          <p className="eyebrow text-sunset">Find my trip</p>
          <h2 className="display-tight mt-2 text-3xl font-bold text-ocean md:text-5xl">Өөрт тохирох аяллаа ол</h2>
        </div>
        {!done ? (
          <div className="rounded-2xl border border-ocean/10 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-ocean/50">
              Асуулт {step + 1} / {questions.length}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ocean">{questions[step].label}</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {questions[step].options.map((o) => (
                <button
                  key={o}
                  onClick={() => choose(o)}
                  className="rounded-xl border border-ocean/15 bg-cloud px-4 py-3 text-sm font-medium text-ocean transition-colors hover:border-sunset hover:bg-sunset/10"
                >
                  {o}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="mt-6 text-sm text-ocean/60 hover:text-ocean">
                ← Буцах
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-ocean/70">Таны сонголтод тохирох аяллууд:</p>
              <button onClick={() => { setDone(false); setStep(0); setAnswers({}); }} className="text-sm font-semibold text-sunset">
                Дахин эхлэх
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {results.map((t) => (
                <a key={t.slug} href="#tours" className="rounded-2xl border border-ocean/10 bg-white p-5 transition-shadow hover:shadow-md">
                  <h3 className="font-semibold text-ocean">{t.title}</h3>
                  <p className="text-sm text-ocean/60">{t.destination} · {t.duration}</p>
                  <p className="mt-2 text-sm font-semibold text-ocean">{t.price}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
