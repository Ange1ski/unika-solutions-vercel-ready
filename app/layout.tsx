import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Script from "next/script";
import { headers } from "next/headers";
import { LocalBusinessSchema } from "@/components/seo/JsonLd";
import FloatingTelegram from "@/components/layout/FloatingTelegram";
import ExitIntent from "@/components/layout/ExitIntent";
import CookieConsent from "@/components/layout/CookieConsent";
import ScrollTracker from "@/components/analytics/ScrollTracker";
import ChatWidget from "@/components/layout/ChatWidget";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const BASE_URL = "https://www.unika.solutions";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const YM_ID = process.env.NEXT_PUBLIC_YM_ID;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "UNIKA | Автоматизация рутины для бизнеса",
    template: "%s | UNIKA",
  },
  description:
    "Автоматизируем рутину и возвращаем команде до 100 часов в месяц. Разбираем процессы, находим потери и запускаем измеримый пилот.",
  keywords: [
    "ИИ автоматизация Ташкент",
    "автоматизация бизнес-процессов Ташкент",
    "ИИ агенты Узбекистан",
    "автоматизация бизнеса Узбекистан",
    "ИИ консалтинг Ташкент",
    "business automation Uzbekistan",
    "UNIKA",
    "ИИ автоматизация маркетинга",
    "автоматизация подбора сотрудников",
    "искусственный интеллект Узбекистан",
  ],
  icons: {
    icon: "/icon.svg",
  },
  authors: [{ name: "UNIKA" }],
  creator: "UNIKA",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["en_US", "uz_UZ"],
    siteName: "UNIKA",
    title: "UNIKA | Автоматизация рутины для бизнеса",
    description:
      "Автоматизируем рутину и возвращаем команде до 100 часов в месяц. Разбор процессов, пилот и поддержка после запуска.",
    url: BASE_URL,
    images: [{ url: "/api/og?title=Автоматизация+рутины&subtitle=До+100+часов+в+месяц+обратно+команде", width: 1200, height: 630, alt: "UNIKA — автоматизация рутины" }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "x-default": BASE_URL,
      ru: BASE_URL,
      en: `${BASE_URL}/en`,
      uz: `${BASE_URL}/uz`,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = (await headers()).get("x-lang") || "ru";
  return (
    <html lang={lang} className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="UNIKA Solutions Blog" href="/feed.xml" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "UNIKA",
              url: "https://www.unika.solutions",
              description:
                "Business automation agency. We remove repetitive work from sales, support, finance, operations, and hiring.",
              foundingDate: "2025",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "sales",
                email: "contact@unika-digital.com",
                availableLanguage: ["English", "Russian", "Uzbek"],
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tashkent",
                addressCountry: "UZ",
              },
            }),
          }}
        />
        <LocalBusinessSchema />

        {/* Consent Mode defaults */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer=window.dataLayer||[];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent','default',{
                analytics_storage:'denied',
                ad_storage:'denied',
                ad_user_data:'denied',
                ad_personalization:'denied',
                wait_for_update:500
              });
            `,
          }}
        />

        {/* GA4 */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer=window.dataLayer||[];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js',new Date());
                  gtag('config','${GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Yandex Metrika */}
        {YM_ID && (
          <>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                  m[i].l=1*new Date();
                  for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}
                  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
                  (window,document,"script","https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}","ym");
                  ym(${YM_ID},"init",{ssr:true,webvisor:true,clickmap:true,trackLinks:true,accurateTrackBounce:true,referrer:document.referrer,url:location.href});
                `,
              }}
            />
            <noscript>
              <div>
                <img src={`https://mc.yandex.ru/watch/${YM_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
              </div>
            </noscript>
          </>
        )}

        {children}
        <FloatingTelegram />
        <ExitIntent lang={lang} />
        <CookieConsent lang={lang} />
        <ScrollTracker />
        <ChatWidget lang={lang} />
      </body>
    </html>
  );
}
