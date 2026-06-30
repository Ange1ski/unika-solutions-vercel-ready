"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Badge } from "@/components/ui/badge";

export default function SocialProof({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.socialProof : content[lang].socialProof;

  return (
    <section className="py-12 px-6 bg-[#0d0d14]">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll direction="up">
          {/* Industry chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {t.chips.map((chip, i) => (
              <Badge
                key={i}
                variant="outline"
                className="text-sm px-4 py-1.5 text-[#ededed]/70 border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)]"
              >
                {chip}
              </Badge>
            ))}
          </div>

          {/* Quotes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.quotes.map((quote, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 border border-[rgba(255,255,255,0.06)]"
              >
                <p className="text-[#ededed]/80 text-sm italic leading-relaxed mb-3">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <p className="text-xs text-[#ededed]/40">
                  — {quote.author}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
