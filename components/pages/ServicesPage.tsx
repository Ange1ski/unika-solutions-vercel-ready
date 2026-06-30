"use client";

import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  Megaphone,
  Users,
  DollarSign,
  Target,
  Code,
  Check,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Megaphone,
  Users,
  DollarSign,
  Target,
  Code,
};

const accentColors = [
  "text-[#6c5ce7]",
  "text-[#00cec9]",
  "text-[#6c5ce7]",
  "text-[#00cec9]",
  "text-[#6c5ce7]",
];

const accentBorders = [
  "border-[#6c5ce7]/30",
  "border-[#00cec9]/30",
  "border-[#6c5ce7]/30",
  "border-[#00cec9]/30",
  "border-[#6c5ce7]/30",
];

export default function ServicesPage({ lang }: { lang: Lang }) {
  const t = content[lang].servicesPage;

  if (lang === "ru") {
    const ru = ruSiteCopy.servicesPage;

    return (
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
                {ru.title}
              </h1>
              <p className="text-lg text-[#ededed]/60 max-w-3xl mx-auto">
                {ru.subtitle}
              </p>
            </div>
          </RevealOnScroll>

          <div className="flex flex-col gap-8">
            {ru.items.map((service, i) => {
              const Icon = iconMap[service.icon] || Code;
              const accent = accentColors[i % accentColors.length];

              return (
                <RevealOnScroll key={service.name} delay={i * 0.1}>
                  <Card className="border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-[#00cec9]/35 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-start gap-4 mb-2">
                        <div
                          className={`w-12 h-12 rounded-xl bg-[#0a0a0f] flex items-center justify-center ${accent} shrink-0`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <CardTitle className="text-xl md:text-2xl font-display mb-2">
                            {service.name}
                          </CardTitle>
                          <CardDescription className="text-base leading-relaxed">
                            {service.desc}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="grid md:grid-cols-[1fr_0.75fr] gap-8">
                        <div>
                          <h3 className="text-sm font-semibold text-white/80 mb-4">
                            Что можно автоматизировать
                          </h3>
                          <ul className="grid sm:grid-cols-2 gap-3">
                            {service.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-sm text-[#ededed]/70"
                              >
                                <Check className="w-4 h-4 mt-0.5 text-[#00cec9] shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[#00cec9]/20 bg-[#00cec9]/[0.04] p-5">
                          <h3 className="text-sm font-semibold text-white/80 mb-3">
                            Какой результат измеряем
                          </h3>
                          <p className="text-sm font-medium text-[#00cec9] leading-relaxed">
                            {service.results}
                          </p>
                        </div>
                      </div>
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

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
              {t.title}
            </h1>
            <p className="text-lg text-[#ededed]/60 max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-10">
          {t.items.map((service, i) => {
            const Icon = iconMap[service.icon] || Code;
            const accent = accentColors[i % accentColors.length];
            const borderAccent = accentBorders[i % accentBorders.length];

            return (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <Card className={`gradient-border ${borderAccent}`}>
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2">
                      <div
                        className={`w-12 h-12 rounded-xl bg-[#0a0a0f] flex items-center justify-center ${accent}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl md:text-2xl font-display">
                          {service.name}
                        </CardTitle>
                        <Badge variant="secondary">{service.speed}</Badge>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {service.desc}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Features list */}
                      <div>
                        <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">
                          {{ en: "Features", ru: "Возможности", uz: "Imkoniyatlar" }[lang]}
                        </h3>
                        <ul className="space-y-2">
                          {service.features.map((feature, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm text-[#ededed]/70"
                            >
                              <Check className="w-4 h-4 mt-0.5 text-[#00cec9] shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools & Results */}
                      <div className="flex flex-col gap-6">
                        <div>
                          <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-3">
                            {{ en: "Tools", ru: "Инструменты", uz: "Vositalar" }[lang]}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {service.tools.map((tool, j) => (
                              <Badge key={j} variant="outline">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-3">
                            {{ en: "Results", ru: "Результаты", uz: "Natijalar" }[lang]}
                          </h3>
                          <p className={`text-sm font-medium ${accent}`}>
                            {service.results}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter>
                    <div className="line-gradient w-full" />
                  </CardFooter>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
