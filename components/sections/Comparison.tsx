"use client";

import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Check, X, Minus } from "lucide-react";
import type { Lang } from "@/data/content";

type Cell = "yes" | "no" | "partial" | string;

const t: Record<string, {
  tag: string; title: string; subtitle: string;
  cols: string[];
  rows: { label: string; values: Cell[] }[];
}> = {
  en: {
    tag: "Comparison",
    title: "UNIKA vs Doing It Yourself vs Hiring",
    subtitle: "Why outsourcing AI automation to us makes more sense",
    cols: ["UNIKA", "DIY (In-House)", "Hire a Developer"],
    rows: [
      { label: "Time to launch", values: ["2–4 weeks", "3–6 months", "1–3 months"] },
      { label: "Cost", values: ["$2K–$10K one-time", "$50K–$150K/year", "$2K–$5K/month"] },
      { label: "AI expertise", values: ["yes", "no", "partial"] },
      { label: "Business process audit", values: ["yes", "no", "no"] },
      { label: "Multi-agent orchestration", values: ["yes", "no", "partial"] },
      { label: "Ongoing optimization", values: ["yes", "partial", "partial"] },
      { label: "Team training", values: ["yes", "no", "no"] },
      { label: "Money-back guarantee", values: ["yes", "no", "no"] },
      { label: "Scales without hiring", values: ["yes", "no", "no"] },
    ],
  },
  ru: {
    tag: "Сравнение",
    title: "UNIKA vs Сделать самим vs Нанять разработчика",
    subtitle: "Почему аутсорсинг ИИ-автоматизации нам — выгоднее",
    cols: ["UNIKA", "Своими силами", "Нанять разработчика"],
    rows: [
      { label: "Время до запуска", values: ["2–4 недели", "3–6 месяцев", "1–3 месяца"] },
      { label: "Стоимость", values: ["$2K–$10K разово", "$50K–$150K/год", "$2K–$5K/мес"] },
      { label: "Экспертиза в ИИ", values: ["yes", "no", "partial"] },
      { label: "Аудит бизнес-процессов", values: ["yes", "no", "no"] },
      { label: "Мультиагентная оркестрация", values: ["yes", "no", "partial"] },
      { label: "Постоянная оптимизация", values: ["yes", "partial", "partial"] },
      { label: "Обучение команды", values: ["yes", "no", "no"] },
      { label: "Гарантия возврата", values: ["yes", "no", "no"] },
      { label: "Масштабируется без найма", values: ["yes", "no", "no"] },
    ],
  },
  uz: {
    tag: "Taqqoslash",
    title: "UNIKA vs O'zingiz qiling vs Dasturchi yollash",
    subtitle: "Nima uchun SI-avtomatizatsiyani bizga topshirish foydaliroq",
    cols: ["UNIKA", "O'zingiz", "Dasturchi yollash"],
    rows: [
      { label: "Ishga tushirish vaqti", values: ["2–4 hafta", "3–6 oy", "1–3 oy"] },
      { label: "Narx", values: ["$2K–$10K bir marta", "$50K–$150K/yil", "$2K–$5K/oy"] },
      { label: "SI ekspertizasi", values: ["yes", "no", "partial"] },
      { label: "Biznes jarayonlar auditi", values: ["yes", "no", "no"] },
      { label: "Ko'p agentli orkestratsiya", values: ["yes", "no", "partial"] },
      { label: "Doimiy optimallashtirish", values: ["yes", "partial", "partial"] },
      { label: "Jamoa o'qitish", values: ["yes", "no", "no"] },
      { label: "Pulni qaytarish kafolati", values: ["yes", "no", "no"] },
      { label: "Yollamasdan kengayadi", values: ["yes", "no", "no"] },
    ],
  },
};

function CellIcon({ value }: { value: Cell }) {
  if (value === "yes") return <Check className="w-5 h-5 text-[#00cec9]" />;
  if (value === "no") return <X className="w-5 h-5 text-[#e17055]/60" />;
  if (value === "partial") return <Minus className="w-5 h-5 text-yellow-500/60" />;
  return <span className="text-sm text-[#ededed]/70">{value}</span>;
}

export default function Comparison({ lang }: { lang: Lang }) {
  const c = t[lang] || t.en;

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{c.tag}</Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              {c.title}
            </h2>
            <p className="text-[#ededed]/60 max-w-2xl mx-auto">{c.subtitle}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delay={0.15}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 text-sm text-[#ededed]/40 font-normal" />
                  {c.cols.map((col, i) => (
                    <th
                      key={i}
                      className={`p-4 text-center text-sm font-semibold ${
                        i === 0 ? "text-[#00cec9]" : "text-[#ededed]/60"
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? "bg-white/[0.02]" : ""}
                  >
                    <td className="p-4 text-sm text-[#ededed]/80 font-medium">
                      {row.label}
                    </td>
                    {row.values.map((val, j) => (
                      <td
                        key={j}
                        className={`p-4 text-center ${
                          j === 0 ? "bg-[#6c5ce7]/5" : ""
                        }`}
                      >
                        <div className="flex items-center justify-center">
                          <CellIcon value={val} />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
