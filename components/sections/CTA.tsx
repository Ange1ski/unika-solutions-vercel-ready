"use client";

import Link from "next/link";
import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight, MessageCircle } from "lucide-react";
import { track } from "@/lib/gtag";

export default function CTA({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.steps : content[lang].steps;
  const contact = lang === "ru" ? ruSiteCopy.contact : content[lang].contact;

  return (
    <section className="py-24 px-6">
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

        {/* Big CTA */}
        <RevealOnScroll direction="up" delay={0.3}>
          <div className="text-center">
            <div className="inline-block rounded-2xl bg-gradient-to-r from-[#6c5ce7]/10 to-[#00cec9]/10 border border-[rgba(255,255,255,0.06)] px-12 py-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 font-display">
                {contact.title}
              </h3>
              <p className="text-[#ededed]/60 mb-8 max-w-lg mx-auto">
                {contact.subtitle}
              </p>
              <Link href={`${lang === "ru" ? "" : `/${lang}`}/contact`} onClick={() => track.ctaClick("bottom_cta")} className="px-10 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold text-lg hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto inline-flex">
                {t.cta}
                <ArrowRight className="w-5 h-5" />
              </Link>
              {"ctaTelegram" in t && (
                <a
                  href={(t as typeof t & { telegramLink: string }).telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track.ctaClick("bottom_telegram")}
                  className="mt-4 inline-flex items-center gap-2 text-[#ededed]/60 hover:text-[#00cec9] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {(t as typeof t & { ctaTelegram: string }).ctaTelegram}
                </a>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
