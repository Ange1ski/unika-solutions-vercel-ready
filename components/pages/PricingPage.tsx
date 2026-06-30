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
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

export default function PricingPage({ lang }: { lang: Lang }) {
  const pricing = content[lang].pricing;
  const faq = content[lang].pricingFaq;

  if (lang === "ru") {
    const engagement = ruSiteCopy.engagement;
    const ruFaq = ruSiteCopy.pricingFaq;

    return (
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <div className="text-center mb-16">
              <Badge className="mb-4">{engagement.tag}</Badge>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
                {engagement.title}
              </h1>
              <p className="text-lg text-[#ededed]/65 max-w-3xl mx-auto">
                {engagement.subtitle}
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {engagement.steps.map((step, i) => (
              <RevealOnScroll key={step.name} delay={i * 0.15}>
                <Card className="h-full flex flex-col border-white/10 bg-white/[0.03] hover:border-[#00cec9]/35 transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-4 text-[#00cec9] border-[#00cec9]/30">
                      {step.timing}
                    </Badge>
                    <CardTitle className="text-2xl font-display mb-2">
                      {step.name}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {step.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#ededed]/80">
                          <Check className="w-4 h-4 mt-0.5 text-[#00cec9] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white text-center mb-8">
                Часто задаваемые вопросы
              </h2>

              <Accordion type="single" collapsible className="w-full">
                {ruFaq.map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-base">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#ededed]/70 text-sm leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-10 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  {engagement.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <RevealOnScroll>
          <div className="text-center mb-16">
            <Badge className="mb-4">{pricing.tag}</Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient">
              {pricing.title}
            </h1>
          </div>
        </RevealOnScroll>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {pricing.tiers.map((tier, i) => (
            <RevealOnScroll key={i} delay={i * 0.15}>
              <Card
                className={`h-full flex flex-col relative ${
                  tier.popular
                    ? "border-[#6c5ce7] glow-purple"
                    : "gradient-border"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] border-0 text-white px-4">
                      {{ en: "Most Popular", ru: "Популярный", uz: "Eng mashhur" }[lang]}
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pt-8">
                  <CardTitle className="text-xl font-display mb-2">
                    {tier.name}
                  </CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl md:text-5xl font-display font-bold text-gradient">
                      {tier.price}
                    </span>
                  </div>
                  <CardDescription className="text-sm">
                    {tier.period}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map((feature, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm text-[#ededed]/80"
                      >
                        <Check className="w-4 h-4 mt-0.5 text-[#00cec9] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.06)]">
                    <p className="text-sm font-semibold text-[#00cec9] text-center">
                      {tier.roi}
                    </p>
                  </div>
                </CardContent>

                <CardFooter className="pb-8">
                  <Link
                    href={`/${lang}/contact`}
                    className={`w-full py-3 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90 ${
                      tier.popular
                        ? "bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white"
                        : "border border-[#6c5ce7]/40 text-[#6c5ce7] hover:bg-[#6c5ce7]/10"
                    }`}
                  >
                    {{ en: "Get Started", ru: "Начать", uz: "Boshlash" }[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardFooter>
              </Card>
            </RevealOnScroll>
          ))}
        </div>

        {/* FAQ Section */}
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white text-center mb-8">
              {{ en: "Frequently Asked Questions", ru: "Часто задаваемые вопросы", uz: "Ko'p beriladigan savollar" }[lang]}
            </h2>

            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#ededed]/70 text-sm leading-relaxed">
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
