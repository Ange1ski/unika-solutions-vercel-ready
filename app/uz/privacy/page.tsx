import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Maxfiylik siyosati — ma'lumotlarni himoya qilish",
  description: "UNIKA Solutions maxfiylik siyosati. Biz sizning shaxsiy ma'lumotlaringizni qanday yig'amiz, ishlatamiz va himoya qilamiz. SSL shifrlash, GDPR muvofiqlik.",
  openGraph: {
    title: "Maxfiylik siyosati — ma'lumotlarni himoya qilish | UNIKA",
    description: "UNIKA Solutions maxfiylik siyosati. Biz sizning shaxsiy ma'lumotlaringizni qanday yig'amiz, ishlatamiz va himoya qilamiz. SSL shifrlash, GDPR muvofiqlik.",
    url: "https://www.unika.solutions/uz/privacy",
    type: "website",
    siteName: "UNIKA",
    locale: "uz_UZ",
    images: [{ url: "/api/og?title=Maxfiylik+Siyosati&subtitle=Ma'lumotlaringizni+himoya+qilamiz", width: 1200, height: 630, alt: "UNIKA — Maxfiylik siyosati" }],
  },
  alternates: {
    canonical: "https://www.unika.solutions/uz/privacy",
    languages: {
      "x-default": "https://www.unika.solutions/privacy",
      ru: "https://www.unika.solutions/privacy",
      en: "https://www.unika.solutions/en/privacy",
      uz: "https://www.unika.solutions/uz/privacy",
    },
  },
};

export default function PrivacyUz() {
  return (
    <>
      <Navbar lang="uz" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold font-display mb-8">Maxfiylik siyosati</h1>
          <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/70">
            <p>Oxirgi yangilanish: 2026-yil 16-mart</p>

            <h2 className="text-xl font-semibold text-white mt-8">{`1. Qanday ma'lumotlarni yig'amiz`}</h2>
            <p>{`Biz siz to'g'ridan-to'g'ri taqdim etgan ma'lumotlarni yig'amiz: ism, email, telefon raqami, kompaniya nomi va aloqa formasini to'ldirishda xabar matni.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">{`2. Ma'lumotlarni qanday ishlatamiz`}</h2>
            <p>{`Biz ma'lumotlarni sizning so'rovlaringizga javob berish, SI avtomatlashtirish xizmatlarini ko'rsatish va tegishli biznes xabarlarni yuborish uchun ishlatamiz. Biz sizning ma'lumotlaringizni uchinchi shaxslarga sotmaymiz va bermaymiz.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">{`3. Ma'lumotlar xavfsizligi`}</h2>
            <p>{`Biz shaxsiy ma'lumotlaringizni himoya qilish uchun tegishli xavfsizlik choralarini qo'llaymiz. Saytimiz orqali uzatiladigan barcha ma'lumotlar SSL/TLS yordamida shifrlangan.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">4. Analitika</h2>
            <p>{`Biz tashrif buyuruvchilar saytimiz bilan qanday munosabatda bo'lishini tushunish uchun Google Analytics dan rozilik rejimida foydalanamiz. Siz istalgan vaqtda cookie banneri orqali analitik kuzatuvdan voz kechishingiz mumkin.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">5. Cookie fayllar</h2>
            <p>{`Saytimiz saytning ishlashi uchun texnik cookie fayllar va sizning roziliggingiz bilan analitik cookie fayllar (Google Analytics) ishlatadi. Siz birinchi tashrifda cookie banneri orqali sozlamalarni boshqarishingiz mumkin.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">6. Sizning huquqlaringiz</h2>
            <p>{`Siz ma'lumotlaringizga kirish, ularni tuzatish yoki o'chirish huquqiga egasiz. Buning uchun bizga email orqali murojaat qiling.`}</p>

            <h2 className="text-xl font-semibold text-white mt-8">7. Aloqa</h2>
            <p>{`Maxfiylik bo'yicha savollar uchun murojaat qiling: contact@unika-digital.com`}</p>
          </div>
        </div>
      </main>
      <Footer lang="uz" />
    </>
  );
}
