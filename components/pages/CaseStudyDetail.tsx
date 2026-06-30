"use client";

import Link from "next/link";
import type { Lang } from "@/data/content";
import type { CaseStudy } from "@/data/case-studies";
import type { BlogPost } from "@/data/blog-posts";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowLeft, Check, Calendar, Wrench } from "lucide-react";
import { track } from "@/lib/gtag";

const ctaText: Record<string, { back: string; cta: string; timeline: string; tools: string; results: string; relatedArticles: string }> = {
  en: { back: "All Cases", cta: "Get Similar Results →", timeline: "Timeline", tools: "Tools Used", results: "Key Results", relatedArticles: "Related Articles" },
  ru: { back: "Все кейсы", cta: "Разобрать похожий процесс →", timeline: "Сроки", tools: "Что было под контролем", results: "Ключевые результаты", relatedArticles: "Статьи по теме" },
  uz: { back: "Barcha keyslar", cta: "Shunga o'xshash natijalar olish →", timeline: "Muddatlar", tools: "Vositalar", results: "Asosiy natijalar", relatedArticles: "Tegishli maqolalar" },
};

export default function CaseStudyDetail({ study, lang, relatedPosts = [] }: { study: CaseStudy; lang: Lang; relatedPosts?: BlogPost[] }) {
  const t = ctaText[lang] || ctaText.en;
  const prefix = lang === "ru" ? "" : `/${lang}`;

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <RevealOnScroll>
          <Link
            href={`${prefix}/cases`}
            className="inline-flex items-center gap-2 text-[#ededed]/50 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.back}
          </Link>

          <Badge variant="outline" className="mb-4">{study.label}</Badge>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-gradient mb-8">
            {study.title}
          </h1>
        </RevealOnScroll>

        {/* Problem + Solution */}
        <RevealOnScroll direction="up" delay={0.1}>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass rounded-xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#e17055] mb-3">
                {{ en: "The Problem", ru: "Что болело", uz: "Muammo" }[lang]}
              </h2>
              <p className="text-[#ededed]/70 leading-relaxed">{study.problem}</p>
            </div>
            <div className="glass rounded-xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#00b894] mb-3">
                {{ en: "What We Built", ru: "Что изменили", uz: "Biz yaratgan" }[lang]}
              </h2>
              <p className="text-[#ededed]/70 leading-relaxed">{study.built}</p>
            </div>
          </div>
        </RevealOnScroll>

        {/* Metrics */}
        <RevealOnScroll direction="up" delay={0.2}>
          <div className="grid grid-cols-3 gap-4 mb-12">
            {study.metrics.map((m, i) => (
              <div key={i} className="glass rounded-xl p-6 text-center">
                <div className={`text-3xl md:text-4xl font-bold font-display ${i % 2 === 0 ? "text-[#6c5ce7]" : "text-[#00cec9]"}`}>
                  {m.value}
                </div>
                <div className="text-sm text-[#ededed]/50 mt-2">{m.label}</div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Quote */}
        <RevealOnScroll direction="up" delay={0.25}>
          <blockquote className="border-l-4 border-[#6c5ce7]/40 pl-6 py-4 mb-12">
            <p className="text-lg italic text-[#ededed]/70">"{study.quote}"</p>
          </blockquote>
        </RevealOnScroll>

        {/* Timeline + Tools */}
        <RevealOnScroll direction="up" delay={0.3}>
          <div className={`grid ${lang === "ru" ? "md:grid-cols-1" : "md:grid-cols-2"} gap-6 mb-12`}>
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="w-4 h-4 text-[#6c5ce7]" />
                <h3 className="font-semibold text-white">{t.timeline}</h3>
              </div>
              <p className="text-[#ededed]/60">{study.timeline}</p>
            </div>
            {lang !== "ru" && (
              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-[#00cec9]" />
                  <h3 className="font-semibold text-white">{t.tools}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.tools.map((tool) => (
                    <span key={tool} className="px-3 py-1 rounded-lg text-xs bg-white/5 border border-white/10 text-[#ededed]/70">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </RevealOnScroll>

        {/* Detailed Content */}
        {study.content && (
          <RevealOnScroll direction="up" delay={0.33}>
            <div
              className="prose prose-invert prose-purple max-w-none mb-12 prose-headings:font-display prose-headings:text-white prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-white/70 prose-p:leading-relaxed prose-li:text-white/70 prose-strong:text-white prose-em:text-white/90 prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline prose-blockquote:not-italic prose-blockquote:font-normal prose-table:border-white/10 prose-th:text-white prose-th:font-semibold prose-code:text-purple-300 prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-ul:space-y-1 prose-ol:space-y-1"
              dangerouslySetInnerHTML={{ __html: study.content }}
            />
          </RevealOnScroll>
        )}

        {/* Results */}
        <RevealOnScroll direction="up" delay={0.35}>
          <div className="glass rounded-xl p-8 mb-12">
            <h3 className="font-display font-bold text-xl text-white mb-6">{t.results}</h3>
            <ul className="space-y-3">
              {study.results.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#00cec9] shrink-0 mt-0.5" />
                  <span className="text-[#ededed]/70">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>

        {/* CTA */}
        <RevealOnScroll direction="up" delay={0.4}>
          <div className="text-center">
            <Link
              href={`${prefix}/contact`}
              onClick={() => track.ctaClick("case_study_cta")}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] text-white font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              {t.cta}
            </Link>
          </div>
        </RevealOnScroll>

        {/* Related Articles */}
        {lang !== "ru" && relatedPosts.length > 0 && (
          <RevealOnScroll direction="up" delay={0.45}>
            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-xl font-display font-bold text-white mb-6">
                {t.relatedArticles}
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`${prefix}/blog/${post.slug}`}
                    className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-purple-500/40 transition-colors"
                  >
                    <Badge variant="secondary" className="mb-3 text-xs">
                      {post.tag}
                    </Badge>
                    <h4 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors leading-snug mb-2">
                      {post.title}
                    </h4>
                    <p className="text-xs text-white/40 line-clamp-2">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
