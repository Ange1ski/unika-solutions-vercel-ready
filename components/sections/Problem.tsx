"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  Clock,
  FileEdit,
  Hourglass,
  TrendingUp,
  BarChart3,
  DollarSign,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Clock,
  FileEdit,
  Hourglass,
  TrendingUp,
  BarChart3,
  DollarSign,
};

export default function Problem({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.problem : content[lang].problem;

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll direction="up">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              {t.tag}
            </Badge>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              {t.title}
            </h2>
            <Badge className="text-lg px-6 py-2 bg-[#6c5ce7]/20 border-[#6c5ce7]/40 text-[#6c5ce7]">
              <span className="text-3xl font-bold text-gradient mr-2">{t.stat.value}</span>
              {t.stat.label}
            </Badge>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {t.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <RevealOnScroll key={i} direction="up" delay={i * 0.1}>
                <Card className="h-full hover:border-[#6c5ce7]/30 transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-[#6c5ce7]/10 flex items-center justify-center mb-3">
                      {Icon && <Icon className="w-6 h-6 text-[#6c5ce7]" />}
                    </div>
                    <CardTitle>{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{card.desc}</CardDescription>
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
