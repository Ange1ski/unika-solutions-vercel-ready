"use client";

import Link from "next/link";
import type { Lang } from "@/data/content";
import { getAllBlogPosts } from "@/data/blog-posts";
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
import { ArrowRight } from "lucide-react";

export default function BlogPage({ lang }: { lang: Lang }) {
  const posts = getAllBlogPosts(lang);
  const title = { en: "Blog", ru: "Блог", uz: "Blog" }[lang];
  const subtitle = {
    en: "Insights on AI automation, productivity, and business transformation",
    ru: "Статьи об ИИ-автоматизации, продуктивности и трансформации бизнеса",
    uz: "SI-avtomatizatsiya, samaradorlik va biznesni o'zgartirish haqida maqolalar",
  }[lang];

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-4">
              {title}
            </h1>
            <p className="text-lg text-[#ededed]/60 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <RevealOnScroll key={post.slug} delay={i * 0.15}>
              <Link
                href={`${lang === "ru" ? "" : `/${lang}`}/blog/${post.slug}`}
                className="block h-full"
              >
                <Card className="gradient-border h-full flex flex-col group hover:border-[#6c5ce7]/40 transition-colors duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {post.tag}
                      </Badge>
                      <span className="text-xs text-[#ededed]/40">
                        {post.date}
                      </span>
                    </div>
                    <CardTitle className="text-lg md:text-xl font-display leading-tight group-hover:text-gradient transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <CardDescription className="text-sm leading-relaxed">
                      {post.excerpt}
                    </CardDescription>
                  </CardContent>

                  <CardFooter>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#6c5ce7] hover:text-[#00cec9] transition-colors group/link">
                      {{ en: "Read More", ru: "Читать далее", uz: "Batafsil" }[lang]}
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
