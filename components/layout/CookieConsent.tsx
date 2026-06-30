"use client";

import { useState, useEffect } from "react";

const t = {
  en: {
    text: "We use cookies for analytics and to improve our site. By continuing to use the site, you agree to our",
    privacy: "privacy policy",
    decline: "Decline",
    accept: "Accept",
  },
  ru: {
    text: "Мы используем cookie для аналитики и улучшения сайта. Продолжая использовать сайт, вы соглашаетесь с",
    privacy: "политикой конфиденциальности",
    decline: "Отклонить",
    accept: "Принять",
  },
  uz: {
    text: "Biz saytni tahlil qilish va yaxshilash uchun cookie fayllaridan foydalanamiz. Saytdan foydalanishni davom ettirib, siz",
    privacy: "maxfiylik siyosati",
    decline: "Rad etish",
    accept: "Qabul qilish",
  },
};

export default function CookieConsent({ lang = "ru" }: { lang?: string }) {
  const [show, setShow] = useState(false);
  const l = t[lang as keyof typeof t] || t.ru;
  const prefix = lang === "ru" ? "" : `/${lang}`;

  useEffect(() => {
    if (localStorage.getItem("cookie_consent") !== null) return;
    const timer = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const accept = () => {
    localStorage.setItem("cookie_consent", "granted");
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem("cookie_consent", "denied");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] p-4 animate-fade-in">
      <div className="mx-auto max-w-4xl rounded-2xl bg-[#0a0a1a] border border-white/10 p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm text-white/70 flex-1">
          {l.text}{" "}
          <a href={`${prefix}/privacy`} className="text-purple-400 underline hover:text-purple-300">
            {l.privacy}
          </a>.
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={decline}
            className="rounded-lg px-4 py-2 text-sm text-white/50 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
          >
            {l.decline}
          </button>
          <button
            onClick={accept}
            className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white hover:bg-purple-500 transition-colors"
          >
            {l.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
