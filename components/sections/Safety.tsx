"use client";

import { ruSiteCopy } from "@/data/ru-site-copy";
import type { Lang } from "@/data/content";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Check, ShieldCheck } from "lucide-react";

export default function Safety({ lang }: { lang: Lang }) {
  if (lang !== "ru") return null;

  const t = ruSiteCopy.safety;

  return (
    <section className="py-24 px-6 bg-[#0d0d14]" id="safety">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4">
              {t.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              {t.title}
            </h2>
            <p className="text-lg text-[#ededed]/65 max-w-3xl mx-auto">
              Автоматизация должна помогать команде, а не создавать новый риск для владельца.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-stretch">
          <RevealOnScroll direction="left">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#e17055]/10 text-[#e17055] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">
                  Что обычно беспокоит владельца
                </h3>
              </div>
              <div className="space-y-3">
                {t.fears.map((fear) => (
                  <div
                    key={fear}
                    className="rounded-xl border border-white/10 bg-[#0a0a0f]/70 px-4 py-3 text-sm text-[#ededed]/70"
                  >
                    {fear}
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delay={0.1}>
            <div className="h-full rounded-2xl border border-[#00cec9]/20 bg-[#00cec9]/[0.04] p-7">
              <h3 className="text-xl font-display font-bold text-white mb-6">
                Как мы это контролируем
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {t.controls.map((control) => (
                  <div key={control} className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-4">
                    <Check className="w-5 h-5 text-[#00cec9] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#ededed]/75 leading-relaxed">{control}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
