"use client";

import { useState } from "react";
import Link from "next/link";
import { Linkedin, Instagram, Send } from "lucide-react";
import { content } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import type { Lang } from "@/data/content";
import { track } from "@/lib/gtag";

const subscribeT = {
  ru: {
    title: "Получите короткий чек-лист для поиска рутины",
    desc: "Покажем, какие процессы стоит проверить перед автоматизацией и где чаще всего теряется время команды",
    cta: "Получить чек-лист",
    success: "Гайд отправлен на вашу почту!",
    sending: "Отправка...",
    error: "Ошибка. Попробуйте ещё раз.",
  },
  en: {
    title: "Get a Free 20-Page AI Guide",
    desc: "ROI calculator, 90-day plan, real case studies with numbers, and 7 adoption mistakes to avoid",
    cta: "Get the Guide",
    success: "Guide sent to your email!",
    sending: "Sending...",
    error: "Error. Please try again.",
  },
  uz: {
    title: "Bepul 20 sahifalik AI qo'llanma oling",
    desc: "ROI kalkulyator, 90 kunlik reja, raqamli keyslar va 7 ta joriy etish xatosi",
    cta: "Qo'llanma olish",
    success: "Qo'llanma emailingizga yuborildi!",
    sending: "Yuborilmoqda...",
    error: "Xatolik. Qayta urinib ko'ring.",
  },
};

export default function Footer({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.footer : content[lang].footer;
  const prefix = lang === "ru" ? "" : `/${lang}`;
  const st = subscribeT[lang];

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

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
        track.ctaClick("footer_subscribe");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="border-t border-white/5 bg-[#08080d]">
      {/* Ticker */}
      <div className="hidden overflow-hidden py-8 border-b border-white/5 md:block">
        <div className="flex whitespace-nowrap animate-[ticker_20s_linear_infinite]">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-6xl md:text-8xl font-display font-bold text-white/[0.02] mx-8 select-none"
            >
              UNIKA SOLUTIONS
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href={prefix || "/"} className="text-2xl font-bold font-display">
              <span className="text-gradient">UNIKA</span>
            </Link>
            <p className="mt-3 text-sm text-white/40">{t.tagline}</p>
            <div className="flex gap-4 mt-4">
              <a href="https://www.linkedin.com/company/unika-solutions" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/unika.solutions" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://t.me/digital_nick111" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors" aria-label="Telegram">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Columns */}
          {t.columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm text-white/60 uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => {
                  const isObj = typeof link === "object";
                  const label = isObj ? link.label : link;
                  const href = isObj ? `${prefix}${link.href}` : "#";
                  return (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-white/40 hover:text-white transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Social proof line */}
        {"socialProof" in t && (
          <div className="mt-12 text-center">
            <p className="text-sm text-white/30">
              {(t as typeof t & { socialProof: string }).socialProof}
            </p>
          </div>
        )}

        {/* Subscribe Section */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-xl font-display font-bold text-white mb-2">
              {st.title}
            </h3>
            <p className="text-sm text-white/50 mb-6">{st.desc}</p>

            {status === "sent" ? (
              <div className="flex items-center justify-center gap-2 text-green-400">
                <span className="text-lg">&#10003;</span>
                <span className="font-medium">{st.success}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 max-w-md mx-auto sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === "ru" ? "Почта" : "Email"}
                  aria-label={lang === "ru" ? "Почта" : "Email"}
                  className="flex-1 rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-purple-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full rounded-lg bg-gradient-to-r from-[#6c5ce7] to-[#00cec9] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 whitespace-nowrap sm:w-auto"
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

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">{t.copyright}</p>
          <div className="flex gap-6">
            <Link href={`${prefix}/privacy`} className="text-xs text-white/30 hover:text-white/60 transition-colors">
              {{ en: "Privacy", ru: "Конфиденциальность", uz: "Maxfiylik" }[lang]}
            </Link>
            <Link href={`${prefix}/terms`} className="text-xs text-white/30 hover:text-white/60 transition-colors">
              {{ en: "Terms", ru: "Условия", uz: "Shartlar" }[lang]}
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </footer>
  );
}
