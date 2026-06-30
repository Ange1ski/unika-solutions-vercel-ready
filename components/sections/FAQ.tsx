"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQ({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.faq : content[lang].faq;

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              {t.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              {t.title}
            </h2>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delay={0.2}>
          <div className="glass rounded-2xl p-6 md:p-8 border border-[rgba(255,255,255,0.06)]">
            <Accordion type="single" collapsible className="w-full">
              {t.items.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#ededed]/70 leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
