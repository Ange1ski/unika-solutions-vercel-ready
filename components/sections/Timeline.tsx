"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function Timeline({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.timeline : content[lang].timeline;

  return (
    <section className="py-24 px-6" id="timeline">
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

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-8 md:left-10 top-0 bottom-0 w-px bg-gradient-to-b from-[#6c5ce7] via-[#00cec9] to-[#6c5ce7] opacity-30" />

          <div className="flex flex-col gap-12">
            {t.phases.map((phase, i) => (
              <RevealOnScroll key={i} direction="left" delay={i * 0.2}>
                <div className="flex gap-6 md:gap-8 relative">
                  {/* Phase number circle */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center">
                      <span className="text-xl md:text-2xl font-bold text-white font-display">
                        {phase.phase}
                      </span>
                    </div>
                  </div>

                  {/* Phase content */}
                  <div className="pt-2 md:pt-4 flex-1">
                    <Badge
                      variant="outline"
                      className="mb-3 text-[#00cec9] border-[#00cec9]/30"
                    >
                      {lang === "ru" ? phase.days : `${{ en: "Days", ru: "Дни", uz: "Kunlar" }[lang]} ${phase.days}`}
                    </Badge>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-display">
                      {phase.title}
                    </h3>
                    <p className="text-[#ededed]/60 leading-relaxed mb-4">
                      {phase.desc}
                    </p>

                    {/* Metric bar */}
                    {"metricBar" in phase && (
                      <div className="bg-gradient-to-r from-[#6c5ce7]/10 to-[#00cec9]/10 rounded-lg px-4 py-2 border border-[rgba(255,255,255,0.06)] inline-block">
                        <p className="text-sm text-[#00cec9] font-medium">
                          {(phase as typeof phase & { metricBar: string }).metricBar}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
