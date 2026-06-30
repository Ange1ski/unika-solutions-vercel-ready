"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import { track } from "@/lib/gtag";
import type { Lang } from "@/data/content";

const CAL_LINK = "https://cal.com/unika-solutions/roi-audit";

const t: Record<string, { button: string; title: string; subtitle: string; open: string }> = {
  en: {
    button: "Book a Free Call",
    title: "Book a 30-min consultation",
    subtitle: "Choose a time that works for you. No commitment.",
    open: "Open booking page",
  },
  ru: {
    button: "Забронировать звонок",
    title: "Забронируйте 30-минутную консультацию",
    subtitle: "Выберите удобное время. Без обязательств.",
    open: "Открыть страницу бронирования",
  },
  uz: {
    button: "Bepul qo'ng'iroq",
    title: "30 daqiqalik konsultatsiya",
    subtitle: "Sizga qulay vaqtni tanlang. Majburiyatsiz.",
    open: "Bron sahifasini ochish",
  },
};

export default function BookingButton({ lang }: { lang: Lang }) {
  const [showModal, setShowModal] = useState(false);
  const c = t[lang] || t.en;

  const handleOpen = () => {
    track.ctaClick("booking_opened");
    setShowModal(true);
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
      >
        <Calendar className="w-4 h-4" />
        {c.button}
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="relative mx-4 w-full max-w-lg rounded-2xl bg-[#0a0a1a] border border-white/10 p-8 shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors text-2xl leading-none"
              aria-label="Close"
            >
              &times;
            </button>

            <div className="text-center">
              <Calendar className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">{c.title}</h3>
              <p className="text-white/60 mb-6">{c.subtitle}</p>
              <a
                href={CAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track.ctaClick("booking_external")}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold hover:opacity-90 transition-opacity"
              >
                <Calendar className="w-5 h-5" />
                {c.open}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
