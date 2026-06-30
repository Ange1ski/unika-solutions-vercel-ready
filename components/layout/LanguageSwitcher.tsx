"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const langs = [
  { code: "en", label: "EN", ariaLabel: "Switch to English" },
  { code: "ru", label: "RU", ariaLabel: "Переключить на русский" },
  { code: "uz", label: "UZ", ariaLabel: "O'zbek tiliga o'tish" },
] as const;

export default function LanguageSwitcher({ lang }: { lang: string }) {
  const pathname = usePathname();

  const getLocalizedPath = (targetLang: string) => {
    const cleanPath = pathname.replace(/^\/(en|ru|uz)/, "") || "/";
    if (targetLang === "ru") return cleanPath;
    if (cleanPath === "/") return `/${targetLang}`;
    return `/${targetLang}${cleanPath}`;
  };

  return (
    <div className="flex items-center gap-1 text-sm" role="navigation" aria-label="Language switcher">
      {langs.map((l, i) => (
        <span key={l.code} className="flex items-center">
          {i > 0 && <span className="text-white/20 mx-0.5" aria-hidden="true">|</span>}
          <Link
            href={getLocalizedPath(l.code)}
            lang={l.code}
            aria-current={lang === l.code ? "page" : undefined}
            aria-label={l.ariaLabel}
            className={`px-2 py-1 rounded transition-colors ${
              lang === l.code
                ? "text-white bg-white/10"
                : "text-white/50 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        </span>
      ))}
    </div>
  );
}
