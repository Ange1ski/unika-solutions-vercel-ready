"use client";

import { Calendar, MessageCircle, Shield, Phone, CheckCircle, ArrowRight } from "lucide-react";
import { track } from "@/lib/gtag";
import type { Lang } from "@/data/content";

const CAL_LINK = "https://cal.com/unika-solutions/roi-audit";
const TG_LINK = "https://t.me/digital_nick111";

const t = {
  en: {
    hero: "Free ROI Audit: We'll Find Where AI Saves You 3+ Hours a Day",
    heroSub: "30-minute call. Specific recommendations. No pitch, no obligation.",
    ctaCal: "Book a Free Audit",
    ctaTg: "Or message us on Telegram",
    casesTitle: "What We've Already Done",
    cases: [
      { emoji: "📝", title: "Content production", result: "4 → 14 posts/week + LinkedIn + SEO blog. 10 hours/week saved." },
      { emoji: "🏠", title: "Real estate agency", result: "Zero lost leads. AI agent in Trello + CRM tracks every inquiry." },
      { emoji: "🛍️", title: "Online store", result: "AI consultant in Instagram DMs. −3 hours/day of routine." },
    ],
    howTitle: "How It Works",
    steps: [
      { num: "1", title: "Leave a request", desc: "Book a slot via Cal.com or message us on Telegram." },
      { num: "2", title: "30-min call", desc: "We analyze your processes and find the top 3 automation opportunities." },
      { num: "3", title: "You get a plan", desc: "Specific recommendations with projected savings. Yours to keep either way." },
    ],
    guaranteeTitle: "Guarantee",
    guarantee: "100% money-back within 30 days if there are no measurable results. No questions asked.",
    finalCta: "Book Your Free ROI Audit",
  },
  ru: {
    hero: "Бесплатный ROI-аудит: найдём, где ИИ сэкономит вам 3+ часа в день",
    heroSub: "30-минутный звонок. Конкретные рекомендации. Без продаж, без обязательств.",
    ctaCal: "Записаться на аудит",
    ctaTg: "Или напишите в Telegram",
    casesTitle: "Что мы уже сделали",
    cases: [
      { emoji: "📝", title: "Контент-продакшен", result: "4 → 14 постов/нед + LinkedIn + SEO-блог. 10 часов/нед экономии." },
      { emoji: "🏠", title: "Агентство недвижимости", result: "Ноль потерянных лидов. ИИ-агент в Trello + CRM отслеживает каждую заявку." },
      { emoji: "🛍️", title: "Интернет-магазин", result: "ИИ-консультант в Instagram DM. −3 часа рутины в день." },
    ],
    howTitle: "Как это работает",
    steps: [
      { num: "1", title: "Оставьте заявку", desc: "Забронируйте слот через Cal.com или напишите в Telegram." },
      { num: "2", title: "30-минутный звонок", desc: "Анализируем ваши процессы и находим топ-3 возможности автоматизации." },
      { num: "3", title: "Получаете план", desc: "Конкретные рекомендации с прогнозом экономии. План остаётся у вас в любом случае." },
    ],
    guaranteeTitle: "Гарантия",
    guarantee: "100% возврат денег в течение 30 дней, если нет измеримых результатов. Без вопросов.",
    finalCta: "Записаться на бесплатный ROI-аудит",
  },
  uz: {
    hero: "Bepul ROI audit: SI sizga kuniga 3+ soat qaerda tejashini topamiz",
    heroSub: "30 daqiqalik qo'ng'iroq. Aniq tavsiyalar. Sotishsiz, majburiyatsiz.",
    ctaCal: "Auditga yozilish",
    ctaTg: "Yoki Telegram da yozing",
    casesTitle: "Biz allaqachon nima qildik",
    cases: [
      { emoji: "📝", title: "Kontent ishlab chiqarish", result: "4 → 14 post/hafta + LinkedIn + SEO blog. Haftasiga 10 soat tejash." },
      { emoji: "🏠", title: "Ko'chmas mulk agentligi", result: "Nol yo'qotilgan lid. Trello + CRM da SI-agent har bir so'rovni kuzatadi." },
      { emoji: "🛍️", title: "Internet do'kon", result: "Instagram DM da SI-maslahatchi. Kuniga −3 soat rutin." },
    ],
    howTitle: "Bu qanday ishlaydi",
    steps: [
      { num: "1", title: "So'rov qoldiring", desc: "Cal.com orqali slot band qiling yoki Telegram da yozing." },
      { num: "2", title: "30 daqiqalik qo'ng'iroq", desc: "Jarayonlaringizni tahlil qilamiz va top-3 avtomatizatsiya imkoniyatini topamiz." },
      { num: "3", title: "Reja olasiz", desc: "Tejash prognozi bilan aniq tavsiyalar. Reja har qanday holatda sizda qoladi." },
    ],
    guaranteeTitle: "Kafolat",
    guarantee: "O'lchanadigan natijalar bo'lmasa 30 kun ichida 100% pulni qaytarish. Savollarsiz.",
    finalCta: "Bepul ROI auditga yozilish",
  },
};

export default function AuditLanding({ lang }: { lang: Lang }) {
  const c = t[lang] || t.ru;

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white">
      {/* Hero */}
      <section className="px-6 pt-20 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#6c5ce7]/30 bg-[#6c5ce7]/10 text-[#6c5ce7] text-sm font-medium">
            UNIKA SOLUTIONS
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            {c.hero}
          </h1>
          <p className="text-lg text-[#ededed]/60 mb-10 max-w-2xl mx-auto">
            {c.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track.ctaClick("audit_hero_cal")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              <Calendar className="w-5 h-5" />
              {c.ctaCal}
            </a>
            <a
              href={TG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track.ctaClick("audit_hero_tg")}
              className="inline-flex items-center gap-2 text-[#ededed]/60 hover:text-[#00cec9] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {c.ctaTg}
            </a>
          </div>
        </div>
      </section>

      {/* Mini cases */}
      <section className="px-6 py-16 bg-[#0d0d14]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            {c.casesTitle}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {c.cases.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-[#1a1a24] p-6"
              >
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[#ededed]/60">{item.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            {c.howTitle}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {c.steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-[#ededed]/60">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="px-6 py-16 bg-[#0d0d14]">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="w-12 h-12 text-[#00cec9] mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {c.guaranteeTitle}
          </h2>
          <p className="text-lg text-[#ededed]/70">
            {c.guarantee}
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex flex-col items-center gap-4">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track.ctaClick("audit_bottom_cal")}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              <Calendar className="w-5 h-5" />
              {c.finalCta}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href={TG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track.ctaClick("audit_bottom_tg")}
              className="inline-flex items-center gap-2 text-[#ededed]/60 hover:text-[#00cec9] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {c.ctaTg}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
