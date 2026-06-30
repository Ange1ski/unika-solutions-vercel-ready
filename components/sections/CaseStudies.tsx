"use client";

import Link from "next/link";
import { content, type Lang } from "@/data/content";
import { getAllCaseStudies } from "@/data/case-studies";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "lucide-react";

export default function CaseStudies({ lang }: { lang: Lang }) {
  const t =
    lang === "ru"
      ? { tag: "Кейсы", title: "Нормальные кейсы: что болело, что сделали, какой результат" }
      : content[lang].cases;
  const caseStudies = getAllCaseStudies(lang).slice(0, 3);
  const prefix = lang === "ru" ? "" : `/${lang}`;

  return (
    <section className="py-24 px-6" id="cases">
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
              <p className="text-lg text-[#ededed]/70 max-w-3xl mx-auto">
                {(t as typeof t & { subtitle: string }).subtitle}
              </p>
            )}
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-8">
          {caseStudies.map((item, i) => (
            <RevealOnScroll key={i} direction="up" delay={i * 0.1}>
              <div className="gradient-border rounded-2xl p-[1px]">
                <div className="bg-[#1a1a24] rounded-2xl p-8">
                  {/* Label + Title */}
                  <Badge variant="outline" className="mb-3 text-xs text-[#ededed]/50">
                    {item.label}
                  </Badge>
                  <h3 className="text-2xl font-bold text-white mb-6 font-display">
                    {item.title}
                  </h3>

                  {/* Problem + Built */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#e17055] mb-2">
                        {{ en: "The Problem", ru: "Что болело", uz: "Muammo" }[lang]}
                      </h4>
                      <p className="text-sm text-[#ededed]/60 leading-relaxed">
                        {item.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#00b894] mb-2">
                        {{ en: "What We Built", ru: "Что изменили", uz: "Biz yaratgan" }[lang]}
                      </h4>
                      <p className="text-sm text-[#ededed]/60 leading-relaxed">
                        {item.built}
                      </p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {item.metrics.map((metric, j) => (
                      <div key={j} className="glass rounded-xl p-4 text-center">
                        <div className={`text-2xl font-bold ${j % 2 === 0 ? "text-[#6c5ce7]" : "text-[#00cec9]"}`}>
                          {metric.value}
                        </div>
                        <div className="text-xs text-[#ededed]/50 mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm italic text-[#ededed]/50 border-l-2 border-[#6c5ce7]/30 pl-4 mb-4">
                    {item.quote}
                  </p>

                  {/* Read more link */}
                  <Link
                    href={`${prefix}/cases/${item.slug}`}
                    className="inline-flex items-center gap-1 text-sm text-[#6c5ce7] hover:text-[#00cec9] transition-colors"
                  >
                    {{ en: "Read full case study", ru: "Читать полный кейс", uz: "To'liq keysni o'qish" }[lang]}
                    <ArrowRight className="w-3.5 h-3.5" />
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
