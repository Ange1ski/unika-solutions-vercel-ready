"use client";

import { content, type Lang } from "@/data/content";
import { getAllCaseStudies } from "@/data/case-studies";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CasesPage({ lang }: { lang: Lang }) {
  const t =
    lang === "ru"
      ? { tag: "Кейсы", title: "Кейсы с понятным результатом" }
      : content[lang].cases;
  const caseItems = getAllCaseStudies(lang);
  const prefix = lang === "ru" ? "" : `/${lang}`;

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <Badge className="mb-4">{t.tag}</Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient">
              {t.title}
            </h1>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-10">
          {caseItems.map((caseItem, i) => (
            <RevealOnScroll key={i} delay={i * 0.15}>
              <Card className="gradient-border overflow-hidden">
                <CardHeader className="pb-4">
                  <Badge
                    variant="outline"
                    className="w-fit mb-3 text-[#00cec9] border-[#00cec9]/30"
                  >
                    {caseItem.label}
                  </Badge>
                  <CardTitle className="text-2xl md:text-3xl font-display">
                    {caseItem.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#e17055] mb-2">
                        {{ en: "The Problem", ru: "Что болело", uz: "Muammo" }[lang]}
                      </h4>
                      <p className="text-sm text-[#ededed]/60 leading-relaxed">
                        {caseItem.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#00b894] mb-2">
                        {{ en: "What We Built", ru: "Что изменили", uz: "Biz yaratgan" }[lang]}
                      </h4>
                      <p className="text-sm text-[#ededed]/60 leading-relaxed">
                        {caseItem.built}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">
                    {caseItem.metrics.map((metric, j) => (
                      <div
                        key={j}
                        className="glass rounded-xl p-6 text-center"
                      >
                        <p
                          className={`text-3xl md:text-4xl font-display font-bold ${
                            j % 2 === 0 ? "text-[#6c5ce7]" : "text-[#00cec9]"
                          }`}
                        >
                          {metric.value}
                        </p>
                        <p className="text-sm text-[#ededed]/60 mt-2">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm italic text-[#ededed]/50 border-l-2 border-[#6c5ce7]/30 pl-4 mt-6">
                    {caseItem.quote}
                  </p>

                  <Link
                    href={`${prefix}/cases/${caseItem.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#6c5ce7] hover:text-[#00cec9] transition-colors"
                  >
                    {{ en: "Read full case study", ru: "Читать полный кейс", uz: "To'liq keysni o'qish" }[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
