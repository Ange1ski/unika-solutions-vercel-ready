"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  Lock,
  BarChart3,
  Zap,
  Target,
} from "lucide-react";
const iconMap: Record<string, React.ElementType> = {
  Lock,
  BarChart3,
  Zap,
  Target,
  DollarSign: Lock,
  Settings: Zap,
};

export default function Guarantees({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.guarantees : content[lang].guarantees;

  return (
    <section className="py-24 px-6" id="guarantees">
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

        {/* Guarantee cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {t.items.map((item, i) => {
            const Icon = iconMap[item.icon] || Lock;
            return (
              <RevealOnScroll key={i} direction="up" delay={i * 0.15}>
                <Card className="h-full hover:border-[#00cec9]/30 transition-colors text-center">
                  <CardHeader className="items-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6c5ce7]/20 to-[#00cec9]/20 flex items-center justify-center mb-3">
                      <Icon className="w-8 h-8 text-[#00cec9]" />
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {item.desc}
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
