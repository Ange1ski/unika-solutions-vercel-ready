"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

const navLabels = {
  en: ["Services", "Cases", "Pricing", "About", "Blog", "Contact"],
  ru: ["Услуги", "Кейсы", "Как работаем", "О нас", "Блог", "Контакты"],
  uz: ["Xizmatlar", "Keyslar", "Tariflar", "Biz haqimizda", "Blog", "Kontaktlar"],
};

const navPaths = ["/services", "/cases", "/pricing", "/about", "/blog", "/contact"];

const ctaLabels: Record<string, string> = { en: "Book a Call", ru: "Разобрать процесс", uz: "Konsultatsiya" };

export default function Navbar({ lang }: { lang: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefix = lang === "ru" ? "" : `/${lang}`;
  const labels = navLabels[lang as keyof typeof navLabels] || navLabels.en;
  const links = labels.map((label, i) => ({ label, href: `${prefix}${navPaths[i]}` }));
  const homeHref = prefix || "/";
  const ctaLabel = ctaLabels[lang] || ctaLabels.en;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on ESC
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href={homeHref} className="text-xl font-bold font-display tracking-tight">
          <span className="text-gradient">UNIKA</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-sm text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher lang={lang} />
          <Link
            href={`${prefix}/contact`}
            className="px-5 py-2 text-sm font-medium rounded-full text-white transition-all hover:shadow-lg hover:shadow-purple-500/20"
            style={{ background: "linear-gradient(135deg, #6c5ce7, #00cec9)" }}
          >
            {ctaLabel}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/70 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-strong mt-2 mx-4 rounded-2xl p-6 animate-slide-down">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <LanguageSwitcher lang={lang} />
              <Link
                href={`${prefix}/contact`}
                className="px-5 py-2 text-sm font-medium rounded-full text-white"
                style={{ background: "linear-gradient(135deg, #6c5ce7, #00cec9)" }}
                onClick={() => setMobileOpen(false)}
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
