"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import BookingButton from "@/components/layout/BookingButton";
import { ArrowRight } from "lucide-react";
import { track, trackEvent } from "@/lib/gtag";
import { getVariant, type Variant } from "@/lib/ab-test";

const ctaVariants: Record<string, { A: string; B: string }> = {
  en: { A: "Book a Free ROI Audit →", B: "Calculate Your ROI" },
  ru: { A: "Разобрать процесс →", B: "Найти потери" },
  uz: { A: "Bepul ROI audit →", B: "ROI ni hisoblash" },
};

export default function Hero({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.hero : content[lang].hero;
  const [variant, setVariant] = useState<Variant>("A");

  useEffect(() => {
    const v = getVariant("hero_cta");
    setVariant(v);
    trackEvent("ab_test_view", { event_label: `hero_cta_${v}` });
  }, []);

  const ctaText = lang === "ru" ? ruSiteCopy.hero.cta : ctaVariants[lang][variant];
  const prefix = lang === "ru" ? "" : `/${lang}`;
  const ctaHref =
    lang !== "ru" && variant === "B"
      ? "#roi-calculator"
      : `${prefix}/contact`;

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none bg-gradient-to-b from-[#6c5ce7]/10 to-transparent" />

      <div className="max-w-7xl mx-auto w-full relative z-10 pt-32 pb-24">
        <RevealOnScroll direction="up" delay={0}>
          <div className="flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-6">
              {t.tag}
            </Badge>

            <h1 className="font-display text-4xl md:text-6xl font-bold text-gradient max-w-5xl leading-tight mb-6">
              {t.title}
            </h1>

            <p className="text-lg md:text-xl text-[#ededed]/70 max-w-2xl mb-10">
              {t.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link
                href={ctaHref}
                onClick={() => track.ctaClick(`hero_primary_${variant}`)}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold text-lg hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                {ctaText}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href={`${prefix}/cases`}
                onClick={() => track.ctaClick("hero_secondary")}
                className="px-8 py-4 rounded-xl border border-[rgba(255,255,255,0.12)] text-[#ededed] font-semibold text-lg hover:bg-white/5 transition-colors text-center"
              >
                {t.ctaSecondary}
              </Link>
            </div>

            <div className="mb-16">
              <BookingButton lang={lang} />
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            {t.stats.map((stat, i) => (
              <div
                key={i}
                className="glass rounded-xl px-8 py-6 text-center min-w-[180px]"
              >
                <div className="text-3xl font-bold text-gradient font-display">
                  {stat.value}
                </div>
                <div className="text-sm text-[#ededed]/60 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
