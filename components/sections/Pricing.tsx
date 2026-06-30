"use client";

import Link from "next/link";
import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Check, ArrowRight, AlertCircle } from "lucide-react";
import { track } from "@/lib/gtag";

const scarcityText: Record<string, string> = {
  en: "We take on 3 projects per month to ensure quality. 1 slot left for May.",
  ru: "Берём ограниченное число проектов, чтобы лично контролировать качество.",
  uz: "Sifatni ta'minlash uchun oyiga 3 ta loyiha qabul qilamiz. Mayga 1 ta joy qoldi.",
};

export default function Pricing({ lang }: { lang: Lang }) {
  const t = content[lang].pricing;

  if (lang === "ru") {
    const engagement = ruSiteCopy.engagement;

    return (
      <section className="py-24 px-6" id="pricing">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll direction="up">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">
                {engagement.tag}
              </Badge>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                {engagement.title}
              </h2>
              <p className="text-lg text-[#ededed]/70 max-w-3xl mx-auto">
                {engagement.subtitle}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {engagement.steps.map((step, i) => (
              <RevealOnScroll key={step.name} direction="up" delay={i * 0.15}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#1a1a24] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00cec9]/35 hover:shadow-[0_18px_60px_rgba(0,206,201,0.08)]">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <p className="text-sm text-[#00cec9] font-semibold mb-2">
                        {step.timing}
                      </p>
                      <h3 className="text-2xl font-display font-bold text-white">
                        {step.name}
                      </h3>
                    </div>
                    <div className="w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-sm font-bold text-white/70">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>

                  <p className="text-sm text-[#ededed]/65 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  <ul className="space-y-3">
                    {step.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#ededed]/75">
                        <Check className="w-4 h-4 text-[#00cec9] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll direction="up" delay={0.25}>
            <div className="mt-12 text-center">
              <Link
                href="/contact"
                onClick={() => track.ctaClick("engagement_cta")}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold hover:opacity-90 transition-opacity"
              >
                {engagement.cta}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6" id="pricing">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              {t.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              {t.title}
            </h2>
            {"subtitle" in t && (
              <p className="text-lg text-[#ededed]/70 max-w-2xl mx-auto">
                {(t as typeof t & { subtitle: string }).subtitle}
              </p>
            )}
          </div>
        </RevealOnScroll>

        {/* Scarcity banner */}
        <RevealOnScroll direction="up" delay={0.1}>
          <div className="mb-8 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#e17055]/10 border border-[#e17055]/20 text-[#e17055] text-sm font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {scarcityText[lang] || scarcityText.en}
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {t.tiers.map((tier, i) => (
            <RevealOnScroll key={i} direction="up" delay={i * 0.15}>
              <div
                className={`rounded-2xl h-full flex flex-col ${
                  tier.popular
                    ? "gradient-border p-[2px]"
                    : "border border-[rgba(255,255,255,0.06)] p-[1px]"
                }`}
              >
                <div className="bg-[#1a1a24] rounded-2xl p-8 flex flex-col h-full">
                  {/* Header */}
                  <div className="mb-6">
                    {tier.popular && (
                      <Badge className="mb-3 bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] border-0">
                        {{ en: "Most Popular", ru: "Популярный", uz: "Eng mashhur" }[lang]}
                      </Badge>
                    )}
                    <h3 className="text-2xl font-bold text-white font-display">
                      {tier.name}
                    </h3>
                    <div className="mt-3">
                      <span className="text-4xl font-bold text-gradient">
                        {tier.price}
                      </span>
                      <span className="text-[#ededed]/50 text-sm ml-2">
                        {tier.period}
                      </span>
                    </div>
                    {"bestFor" in tier && (
                      <p className="text-sm text-[#ededed]/50 mt-2">
                        {{ en: "Best for:", ru: "Для:", uz: "Kimga:" }[lang]}{" "}
                        {(tier as typeof tier & { bestFor: string }).bestFor}
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="flex-1 space-y-3 mb-8">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#00cec9] shrink-0 mt-0.5" />
                        <span className="text-[#ededed]/80 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* ROI badge */}
                  <div className="bg-[#00cec9]/10 rounded-lg px-4 py-2 mb-4 border border-[#00cec9]/20">
                    <p className="text-sm text-[#00cec9] font-semibold">
                      {tier.roi}
                    </p>
                  </div>

                  {/* Guarantee */}
                  {"guarantee" in tier && (tier as typeof tier & { guarantee: string }).guarantee && (
                    <p className="text-xs text-[#ededed]/40 mb-4">
                      {(tier as typeof tier & { guarantee: string }).guarantee}
                    </p>
                  )}

                  {/* CTA button */}
                  <Link
                    href={`/${lang}/contact`}
                    onClick={() => track.pricingClick(tier.name)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                      tier.popular
                        ? "bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white hover:opacity-90"
                        : "border border-[rgba(255,255,255,0.12)] text-[#ededed] hover:bg-white/5"
                    }`}
                  >
                    {{ en: "Get Started", ru: "Начать", uz: "Boshlash" }[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
