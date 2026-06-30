"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";
import type { CaseStudy } from "@/data/case-studies";
import type { Lang } from "@/data/content";
import { track } from "@/lib/gtag";
import ShareButtons from "@/components/ui/ShareButtons";
import TableOfContents, { extractHeadings, addHeadingIds } from "@/components/ui/TableOfContents";

const subscribeT = {
  ru: {
    title: "Подпишитесь на AI-инсайты",
    desc: "Кейсы, советы и тренды ИИ-автоматизации — раз в неделю",
    cta: "Подписаться",
    success: "Гайд отправлен на вашу почту!",
    sending: "Отправка...",
    error: "Ошибка. Попробуйте ещё раз.",
  },
  en: {
    title: "Subscribe to AI Insights",
    desc: "Case studies, tips and AI automation trends — weekly",
    cta: "Subscribe",
    success: "Guide sent to your email!",
    sending: "Sending...",
    error: "Error. Please try again.",
  },
  uz: {
    title: "AI yangiliklarga obuna bo'ling",
    desc: "Keyslar, maslahatlar va AI avtomatlashtirish trendlari — har hafta",
    cta: "Obuna bo'lish",
    success: "Qo'llanma emailingizga yuborildi!",
    sending: "Yuborilmoqda...",
    error: "Xatolik. Qayta urinib ko'ring.",
  },
};

const relatedT: Record<string, string> = {
  ru: "Похожие статьи",
  en: "Related Articles",
  uz: "O'xshash maqolalar",
};

const casesT: Record<string, string> = {
  ru: "Наши кейсы",
  en: "Our Case Studies",
  uz: "Bizning keyslar",
};

function getRelatedPosts(post: BlogPost, allPosts: BlogPost[]): BlogPost[] {
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const sameTag = others.filter((p) => p.tag === post.tag);
  if (sameTag.length >= 3) return sameTag.slice(0, 3);
  const rest = others.filter((p) => p.tag !== post.tag);
  return [...sameTag, ...rest].slice(0, 3);
}

export default function BlogArticle({
  post,
  lang,
  allPosts,
  caseStudies = [],
}: {
  post: BlogPost;
  lang: Lang;
  allPosts: BlogPost[];
  caseStudies?: CaseStudy[];
}) {
  const prefix = lang === "ru" ? "" : `/${lang}`;
  const st = subscribeT[lang];

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const contentWithIds = useMemo(() => addHeadingIds(post.content), [post.content]);
  const headings = useMemo(() => extractHeadings(post.content), [post.content]);
  const related = useMemo(() => getRelatedPosts(post, allPosts), [post, allPosts]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang }),
      });
      if (res.ok) {
        setStatus("sent");
        setEmail("");
        track.ctaClick("blog_subscribe");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <article className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href={`${prefix}/blog`}
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {{ en: "All articles", ru: "Все статьи", uz: "Barcha maqolalar" }[lang]}
        </Link>

        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary">{post.tag}</Badge>
            <span className="text-sm text-white/40">{post.date}</span>
            <span className="text-sm text-white/40">{post.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
            {post.title}
          </h1>
          <ShareButtons
            url={`https://www.unika.solutions${prefix}/blog/${post.slug}`}
            title={post.title}
            lang={lang}
          />
        </header>

        <TableOfContents headings={headings} lang={lang} />

        <div
          className="prose prose-invert prose-purple max-w-none
            prose-headings:font-display prose-headings:text-white
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-white/70 prose-p:leading-relaxed
            prose-li:text-white/70
            prose-strong:text-white
            prose-em:text-white/90
            prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
            prose-blockquote:not-italic prose-blockquote:font-normal
            prose-table:border-white/10
            prose-th:text-white prose-th:font-semibold
            prose-td:border-white/10 prose-td:px-4 prose-td:py-2 prose-td:text-white/70
            prose-tr:border-white/10
            prose-ul:space-y-1 prose-ol:space-y-1
            prose-hr:border-none prose-code:text-purple-300 prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm"
          dangerouslySetInnerHTML={{ __html: contentWithIds }}
        />

        {/* Subscribe Block */}
        <div className="mt-12 rounded-2xl border border-transparent bg-clip-padding p-[1px]" style={{ background: "linear-gradient(135deg, #6c5ce7, #00cec9)" }}>
          <div className="rounded-2xl bg-[#0a0a1a] p-8 text-center">
            <h3 className="text-xl font-display font-bold text-white mb-2">
              {st.title}
            </h3>
            <p className="text-white/60 mb-6">{st.desc}</p>

            {status === "sent" ? (
              <div className="flex items-center justify-center gap-2 text-green-400">
                <span className="text-lg">&#10003;</span>
                <span className="font-medium">{st.success}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-purple-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-lg bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 whitespace-nowrap"
                >
                  {status === "sending" ? st.sending : st.cta}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400 mt-3">{st.error}</p>
            )}
          </div>
        </div>

        {/* CTA Block */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="rounded-2xl bg-gradient-to-r from-purple-600/10 to-blue-500/10 border border-white/10 p-8 text-center">
            <h3 className="text-xl font-display font-bold text-white mb-2">
              {{ en: "Want similar results?", ru: "Хотите такие же результаты?", uz: "Shunga o'xshash natijalar xohlaysizmi?" }[lang]}
            </h3>
            <p className="text-white/60 mb-6">
              {{ en: "Get a free consultation and ROI calculation for your company", ru: "Получите бесплатную консультацию и расчёт ROI для вашей компании", uz: "Kompaniyangiz uchun bepul konsultatsiya va ROI hisoblashni oling" }[lang]}
            </p>
            <Link
              href={`${prefix}/contact`}
              className="inline-block rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-8 py-3 font-semibold text-white hover:opacity-90 transition-opacity"
            >
              {{ en: "Free Consultation", ru: "Бесплатная консультация", uz: "Bepul konsultatsiya" }[lang]}
            </Link>
          </div>
        </div>

        {/* Related Cases */}
        {caseStudies.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-xl font-display font-bold text-white mb-6">
              {casesT[lang]}
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`${prefix}/cases/${cs.slug}`}
                  className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-purple-500/40 transition-colors"
                >
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {cs.label}
                  </Badge>
                  <h4 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors leading-snug mb-2">
                    {cs.title}
                  </h4>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {cs.metrics.slice(0, 2).map((m, i) => (
                      <span key={i} className="text-xs text-[#00cec9]">{m.value} {m.label}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Posts */}
        {related.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-xl font-display font-bold text-white mb-6">
              {relatedT[lang]}
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`${prefix}/blog/${r.slug}`}
                  className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-purple-500/40 transition-colors"
                >
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {r.tag}
                  </Badge>
                  <h4 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors leading-snug mb-2">
                    {r.title}
                  </h4>
                  <p className="text-xs text-white/40 line-clamp-2">{r.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
