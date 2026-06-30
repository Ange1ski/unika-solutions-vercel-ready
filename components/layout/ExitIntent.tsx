"use client";

import { useState, useEffect, useRef } from "react";
import { track } from "@/lib/gtag";

const t = {
  en: {
    close: "Close",
    thanks: "Thank you!",
    thanksDesc: "20-page guide sent to your email!",
    wait: "Wait!",
    getA: "Get a",
    freeGuide: "free 20-page AI guide",
    desc: "— ROI calculator, 90-day implementation plan, real case studies with before/after numbers, and 7 critical mistakes to avoid.",
    sending: "Sending...",
    cta: "Get the Guide",
    noSpam: "No spam. Your data is safe.",
  },
  ru: {
    close: "Закрыть",
    thanks: "Спасибо!",
    thanksDesc: "Чек-лист отправлен на почту!",
    wait: "Подождите!",
    getA: "Получите",
    freeGuide: "короткий чек-лист для поиска рутины",
    desc: "— где команда теряет время, какие процессы проверить первыми и как подготовиться к пилоту.",
    sending: "Отправка...",
    cta: "Получить чек-лист",
    noSpam: "Без спама. Ваши данные в безопасности.",
  },
  uz: {
    close: "Yopish",
    thanks: "Rahmat!",
    thanksDesc: "20 sahifalik qo'llanma emailingizga yuborildi!",
    wait: "Kutib turing!",
    getA: "",
    freeGuide: "Bepul 20 sahifalik AI qo'llanma",
    desc: "— ROI kalkulyator, 90 kunlik joriy etish rejasi, haqiqiy keyslar oldin/keyin raqamlari bilan va qochish kerak bo'lgan 7 ta xato.",
    sending: "Yuborilmoqda...",
    cta: "Qo'llanma olish",
    noSpam: "Spam yo'q. Ma'lumotlaringiz xavfsiz.",
  },
};

export default function ExitIntent({ lang = "ru" }: { lang?: string }) {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const triggered = useRef(false);
  const l = t[lang as keyof typeof t] || t.ru;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("exit_intent_dismissed")) return;

    // Desktop: mouse leaves viewport top
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !triggered.current) {
        triggered.current = true;
        setShow(true);
        track.ctaClick("exit_intent_shown");
      }
    };

    // Mobile: rapid scroll up (user pulling to go back / leave)
    let lastScrollY = window.scrollY;
    let scrollUpDistance = 0;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < lastScrollY) {
        scrollUpDistance += lastScrollY - currentY;
      } else {
        scrollUpDistance = 0;
      }
      lastScrollY = currentY;

      // If user scrolled up 300px quickly and is past first screen
      if (scrollUpDistance > 300 && currentY > 500 && !triggered.current) {
        triggered.current = true;
        setShow(true);
        track.ctaClick("exit_intent_mobile_shown");
      }
    };

    const isMobile = window.innerWidth < 768;
    const timer = setTimeout(() => {
      if (isMobile) {
        window.addEventListener("scroll", handleScroll, { passive: true });
      } else {
        document.addEventListener("mouseleave", handleMouseLeave);
      }
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const close = () => {
    setShow(false);
    localStorage.setItem("exit_intent_dismissed", "1");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;

    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang }),
      });
      setSubmitted(true);
      track.ctaClick("exit_intent_subscribe");
      localStorage.setItem("exit_intent_dismissed", "1");
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="relative mx-4 w-full max-w-md rounded-2xl bg-[#0a0a1a] border border-white/10 p-8 shadow-2xl">
        <button
          onClick={close}
          className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors text-2xl leading-none"
          aria-label={l.close}
        >
          &times;
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <div className="text-4xl mb-4">&#10003;</div>
            <h3 className="text-xl font-bold text-white mb-2">{l.thanks}</h3>
            <p className="text-white/60">{l.thanksDesc}</p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-white mb-2">
              {l.wait}
            </h3>
            <p className="text-white/60 mb-6">
              {l.getA}{l.getA ? " " : ""}<span className="text-purple-400 font-semibold">{l.freeGuide}</span> {l.desc}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="email"
                type="email"
                required
                placeholder={lang === "ru" ? "Почта" : "Email"}
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-purple-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 py-3 font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? l.sending : l.cta}
              </button>
            </form>

            <p className="text-white/30 text-xs mt-4 text-center">
              {l.noSpam}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
