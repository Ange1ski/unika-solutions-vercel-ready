import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Foydalanish shartlari — AI avtomatlashtirish xizmatlari",
  description: "UNIKA Solutions xizmatlaridan foydalanish shartlari: to'lov, qaytarish kafolati, intellektual mulk huquqlari. Starter, Professional va Enterprise uchun shartlar.",
  openGraph: {
    title: "Foydalanish shartlari — AI avtomatlashtirish xizmatlari | UNIKA",
    description: "UNIKA Solutions xizmatlaridan foydalanish shartlari: to'lov, qaytarish kafolati, intellektual mulk huquqlari. Starter, Professional va Enterprise uchun shartlar.",
    url: "https://www.unika.solutions/uz/terms",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=Foydalanish+Shartlari&subtitle=To'lov+•+Kafolatlar+•+Intellektual+mulk", width: 1200, height: 630, alt: "UNIKA — Foydalanish shartlari" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/terms",
    languages: {
      "x-default": "https://www.unika.solutions/terms",
      ru: "https://www.unika.solutions/terms",
      en: "https://www.unika.solutions/en/terms",
      uz: "https://www.unika.solutions/uz/terms",
    },
  },
};

export default function TermsUz() {
  return (
    <>
      <Navbar lang="uz" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Foydalanish shartlari</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Oxirgi yangilanish: 2026-yil 16-mart</p>

            <h2 className="text-xl font-semibold text-white mt-8">1. Xizmatlar</h2>
            <p>{`UNIKA SI avtomatlashtirish bo'yicha konsalting va joriy etish xizmatlarini ko'rsatadi. Xizmatlar hajmi, natijalari va muddatlari individual loyiha shartnomalarda belgilanadi.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">{`2. To'lov shartlari`}</h2>
            <p>{`Barcha to'plamlar boshqacha kelishilmagan holda bir martalik to'lov asosida taqdim etiladi. To'lov loyiha boshlanishida amalga oshiriladi. Enterprise to'plam uchun bosqichma-bosqich to'lov mumkin.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">3. Kafolatlar</h2>
            <ul>
              <li><strong>Starter:</strong>{` 30 kunlik faol foydalanishdan keyin natija bo'lmasa, 100% pul qaytarish.`}</li>
              <li><strong>Professional / Enterprise:</strong>{` tezlashtirish 3x dan kam bo'lsa, bepul qayta ishlash; 12 oy ichida ROI 200% dan kam bo'lsa, 50% qaytarish.`}</li>
            </ul>

            <h2 className="text-xl font-semibold text-white mt-8">4. Intellektual mulk</h2>
            <p>{`Mijoz uchun ishlab chiqilgan barcha SI-agentlar, jarayonlar va konfiguratsiyalar to'liq to'lovdan keyin mijozning mulkiga aylanadi. UNIKA anonimizatsiya qilingan keyslar va metodologiyalardan foydalanish huquqini saqlab qoladi.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Javobgarlikni cheklash</h2>
            <p>{`UNIKA javobgarligi xizmatlar uchun to'langan summa bilan cheklangan. Biz bilvosita, tasodifiy yoki keyingi zararlar uchun javobgar emasmiz.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">{`6. Texnik qo'llab-quvvatlash`}</h2>
            <p>{`Qo'llab-quvvatlash muddati tanlangan to'plamga bog'liq. Qo'llab-quvvatlash tugagandan keyin agentlar ishlashda davom etadi. Qo'shimcha oylik qo'llab-quvvatlashni alohida sotib olish mumkin.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Aloqa</h2>
            <p>{`Shartlar bo'yicha savollar uchun murojaat qiling: contact@unika-digital.com`}</p>
          </div>
        </div>
      </main>
      <Footer lang="uz" />
    </>
  );
}
