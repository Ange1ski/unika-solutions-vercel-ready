"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Calculator, Users, DollarSign, TrendingUp } from "lucide-react";
import type { Lang } from "@/data/content";

const t: Record<string, {
  tag: string; title: string; subtitle: string; employees: string;
  avgSalary: string; departments: string; deptOptions: string[];
  results: string; investment: string; savings: string; roi: string;
  payback: string; months: string; cta: string;
}> = {
  en: {
    tag: "ROI Calculator",
    title: "Calculate Your Savings",
    subtitle: "See how much AI automation can save your company per year",
    employees: "Number of Employees",
    avgSalary: "Avg. Monthly Salary ($)",
    departments: "Departments to Automate",
    deptOptions: ["Marketing", "HR", "Finance", "IT", "Product"],
    results: "Estimated Annual Savings",
    investment: "Investment (Professional)",
    savings: "Savings / Year",
    roi: "ROI",
    payback: "Payback Period",
    months: "months",
    cta: "Get a Detailed Report",
  },
  ru: {
    tag: "Калькулятор ROI",
    title: "Рассчитайте вашу экономию",
    subtitle: "Узнайте, сколько ИИ-автоматизация сэкономит вашей компании за год",
    employees: "Количество сотрудников",
    avgSalary: "Средняя зарплата ($/мес)",
    departments: "Отделы для автоматизации",
    deptOptions: ["Маркетинг", "HR", "Финансы", "IT", "Продукт"],
    results: "Примерная годовая экономия",
    investment: "Инвестиция (Professional)",
    savings: "Экономия / год",
    roi: "ROI",
    payback: "Окупаемость",
    months: "мес",
    cta: "Получить детальный расчёт",
  },
  uz: {
    tag: "ROI Kalkulyator",
    title: "Tejamkorligingizni hisoblang",
    subtitle: "SI-avtomatizatsiya kompaniyangizga yiliga qancha tejash mumkinligini bilib oling",
    employees: "Xodimlar soni",
    avgSalary: "O'rtacha maosh ($/oy)",
    departments: "Avtomatlashtirilayotgan bo'limlar",
    deptOptions: ["Marketing", "HR", "Moliya", "IT", "Mahsulot"],
    results: "Taxminiy yillik tejamkorlik",
    investment: "Investitsiya (Professional)",
    savings: "Tejamkorlik / yil",
    roi: "ROI",
    payback: "Qoplanish muddati",
    months: "oy",
    cta: "Batafsil hisobot olish",
  },
};

export default function ROICalculator({ lang }: { lang: Lang }) {
  const c = t[lang] || t.en;
  const [employees, setEmployees] = useState(20);
  const [salary, setSalary] = useState(800);
  const [depts, setDepts] = useState<boolean[]>([true, true, true, false, false]);

  const activeDepts = depts.filter(Boolean).length;
  // Each automated department saves ~30% of time for ~(employees/5) people
  const peoplePerDept = Math.max(1, Math.round(employees / 5));
  const savingsPerPerson = salary * 12 * 0.3; // 30% time saved
  const totalSavings = activeDepts * peoplePerDept * savingsPerPerson;
  const investment = 7000; // Professional package + support
  const roi = totalSavings > 0 ? Math.round(((totalSavings - investment) / investment) * 100) : 0;
  const paybackMonths = totalSavings > 0 ? Math.max(1, Math.round((investment / totalSavings) * 12)) : 0;

  const toggleDept = (i: number) => {
    setDepts((prev) => prev.map((v, j) => (j === i ? !v : v)));
  };

  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSent, setLeadSent] = useState(false);
  const [leadLoading, setLeadLoading] = useState(false);

  const fmt = (n: number) =>
    n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${n.toLocaleString()}`;

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadEmail,
          email: leadEmail,
          message: `ROI Report Request: ${employees} employees, $${salary}/mo salary, ${activeDepts} depts → ${fmt(totalSavings)}/yr savings, ${roi}% ROI, ${paybackMonths}mo payback`,
        }),
      });
      setLeadSent(true);
    } catch {
      // silently fail
    } finally {
      setLeadLoading(false);
    }
  };

  return (
    <section id="roi-calculator" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Calculator className="w-3.5 h-3.5 mr-1.5" />
              {c.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              {c.title}
            </h2>
            <p className="text-[#ededed]/60 max-w-xl mx-auto">{c.subtitle}</p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delay={0.15}>
          <div className="glass rounded-2xl p-8 md:p-10">
            {/* Inputs */}
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Employees */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#ededed]/80 mb-3">
                  <Users className="w-4 h-4 text-[#6c5ce7]" />
                  {c.employees}
                </label>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full accent-[#6c5ce7] mb-2"
                />
                <div className="text-2xl font-bold text-gradient font-display text-center">
                  {employees}
                </div>
              </div>

              {/* Salary */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#ededed]/80 mb-3">
                  <DollarSign className="w-4 h-4 text-[#00cec9]" />
                  {c.avgSalary}
                </label>
                <input
                  type="range"
                  min={300}
                  max={3000}
                  step={100}
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full accent-[#00cec9] mb-2"
                />
                <div className="text-2xl font-bold text-gradient font-display text-center">
                  ${salary}
                </div>
              </div>
            </div>

            {/* Department toggles */}
            <div className="mb-10">
              <p className="text-sm font-medium text-[#ededed]/80 mb-3">{c.departments}</p>
              <div className="flex flex-wrap gap-3">
                {c.deptOptions.map((dept, i) => (
                  <button
                    key={i}
                    onClick={() => toggleDept(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      depts[i]
                        ? "bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white"
                        : "border border-[rgba(255,255,255,0.12)] text-[#ededed]/50 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 mb-8" />

            {/* Results */}
            <p className="text-sm font-medium text-[#ededed]/60 mb-4 uppercase tracking-wider">
              {c.results}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-xs text-[#ededed]/50 mb-1">{c.investment}</p>
                <p className="text-xl font-bold text-white font-display">${investment.toLocaleString()}</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-xs text-[#ededed]/50 mb-1">{c.savings}</p>
                <p className="text-xl font-bold text-gradient font-display">{fmt(totalSavings)}</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-xs text-[#ededed]/50 mb-1">{c.roi}</p>
                <p className="text-xl font-bold font-display" style={{ color: roi > 0 ? "#00cec9" : "#ededed" }}>
                  {roi > 0 ? `${roi}%` : "—"}
                </p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-xs text-[#ededed]/50 mb-1">{c.payback}</p>
                <p className="text-xl font-bold text-white font-display flex items-center justify-center gap-1">
                  <TrendingUp className="w-4 h-4 text-[#00cec9]" />
                  {paybackMonths > 0 ? `${paybackMonths} ${c.months}` : "—"}
                </p>
              </div>
            </div>

            {/* Lead Magnet CTA */}
            <div className="mt-8 text-center">
              {!showLeadForm ? (
                <button
                  onClick={() => setShowLeadForm(true)}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  {c.cta}
                </button>
              ) : leadSent ? (
                <div className="glass rounded-xl p-6">
                  <p className="text-green-400 font-semibold">
                    {{ en: "Sent! We'll send the report to your email.", ru: "Отправлено! Мы пришлём расчёт на ваш email.", uz: "Yuborildi! Hisobotni emailingizga yuboramiz." }[lang]}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="glass rounded-xl p-6 max-w-md mx-auto">
                  <p className="text-sm text-white/60 mb-3">
                    {{ en: "Enter your email — we'll send a detailed PDF report with ROI calculations for your company", ru: "Введите email — мы пришлём детальный PDF-отчёт с расчётом ROI для вашей компании", uz: "Emailingizni kiriting — kompaniyangiz uchun ROI hisobi bilan batafsil PDF-hisobot yuboramiz" }[lang]}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-white placeholder:text-white/30 focus:border-purple-500 focus:outline-none text-sm"
                    />
                    <button
                      type="submit"
                      disabled={leadLoading}
                      className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {leadLoading
                        ? "..."
                        : ({ en: "Send", ru: "Отправить", uz: "Yuborish" } as Record<string, string>)[lang]}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
