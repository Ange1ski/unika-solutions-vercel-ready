"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  Bot,
  Link as LinkIcon,
  GraduationCap,
  Wrench,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Bot,
  Link: LinkIcon,
  GraduationCap,
  Wrench,
};

export default function Solution({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.solution : content[lang].solution;

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              {t.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              {t.title}
            </h2>
            <p className="text-lg text-[#ededed]/70 max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <RevealOnScroll key={i} direction="up" delay={i * 0.1}>
                <Card className="glass h-full hover:border-[#00cec9]/30 transition-colors">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#6c5ce7]/20 to-[#00cec9]/20 flex items-center justify-center mb-3">
                      {Icon && <Icon className="w-7 h-7 text-[#00cec9]" />}
                    </div>
                    <CardTitle className="text-xl">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {card.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
