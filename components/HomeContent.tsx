"use client";

import type { Lang } from "@/data/content";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Integrations from "@/components/sections/Integrations";
import Safety from "@/components/sections/Safety";
import CaseStudies from "@/components/sections/CaseStudies";
import Timeline from "@/components/sections/Timeline";
import Pricing from "@/components/sections/Pricing";
import Comparison from "@/components/sections/Comparison";
import ROICalculator from "@/components/sections/ROICalculator";
import FAQ from "@/components/sections/FAQ";
import Guarantees from "@/components/sections/Guarantees";
import CTA from "@/components/sections/CTA";

export default function HomeContent({ lang }: { lang: Lang }) {
  return (
    <>
      <Navbar lang={lang} />
      <main>
        <Hero lang={lang} />
        <SocialProof lang={lang} />
        <Problem lang={lang} />
        <Solution lang={lang} />
        <Safety lang={lang} />
        {lang !== "ru" && <Integrations lang={lang} />}
        <CaseStudies lang={lang} />
        <Timeline lang={lang} />
        <Pricing lang={lang} />
        {lang !== "ru" && <Comparison lang={lang} />}
        {lang !== "ru" && <ROICalculator lang={lang} />}
        <FAQ lang={lang} />
        <Guarantees lang={lang} />
        <CTA lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
