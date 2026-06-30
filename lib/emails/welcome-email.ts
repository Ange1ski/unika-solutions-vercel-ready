type EmailLang = "ru" | "en" | "uz";

const translations = {
  ru: {
    subject: "Ваш 20-страничный AI-гайд готов! — UNIKA Solutions",
    greeting: "Добро пожаловать!",
    thanks: "Спасибо за подписку на рассылку UNIKA Solutions.",
    guideIntro: "Мы подготовили для вас 20-страничный гайд:",
    guideTitle: "AI-автоматизация для бизнеса: полное руководство",
    downloadBtn: "Скачать гайд (PDF, 20 стр)",
    expectTitle: "Что внутри гайда:",
    expect1: "5 отделов, где AI уже даёт 10× результат",
    expect2: "Пошаговый план внедрения на 90 дней с ROI-калькулятором",
    expect3: "7 ошибок при внедрении AI и как их избежать",
    ctaBtn: "Посетить сайт",
    footer: "Вы получили это письмо, потому что подписались на unika.solutions",
  },
  en: {
    subject: "Your 20-Page AI Guide is Ready! — UNIKA Solutions",
    greeting: "Welcome!",
    thanks: "Thank you for subscribing to UNIKA Solutions newsletter.",
    guideIntro: "We've prepared a 20-page guide for you:",
    guideTitle: "AI Automation for Business: The Complete Guide",
    downloadBtn: "Download Guide (PDF, 20 pages)",
    expectTitle: "What's inside:",
    expect1: "5 departments where AI delivers 10× results today",
    expect2: "90-day implementation plan with ROI calculator",
    expect3: "7 critical mistakes in AI adoption and how to avoid them",
    ctaBtn: "Visit Website",
    footer: "You received this email because you subscribed at unika.solutions",
  },
  uz: {
    subject: "20 sahifalik AI qo'llanmangiz tayyor! — UNIKA Solutions",
    greeting: "Xush kelibsiz!",
    thanks: "UNIKA Solutions yangiliklariga obuna bo'lganingiz uchun rahmat.",
    guideIntro: "Siz uchun 20 sahifalik qo'llanma tayyorladik:",
    guideTitle: "Biznes uchun AI avtomatlashtirish: to'liq qo'llanma",
    downloadBtn: "Qo'llanmani yuklab olish (PDF, 20 sahifa)",
    expectTitle: "Qo'llanma ichida:",
    expect1: "AI bugun 10× natija beradigan 5 ta bo'lim",
    expect2: "ROI kalkulyatori bilan 90 kunlik joriy etish rejasi",
    expect3: "AI joriy etishdagi 7 ta xato va ulardan qanday qochish",
    ctaBtn: "Saytga tashrif buyuring",
    footer: "Siz bu xatni unika.solutions saytida obuna bo'lganingiz uchun oldingiz",
  },
};

export function getWelcomeEmailSubject(lang: EmailLang): string {
  return translations[lang].subject;
}

export function getWelcomeEmailHtml(lang: EmailLang): string {
  const t = translations[lang];
  const pdfUrl = `https://www.unika.solutions/guides/ai-automation-guide-${lang}.pdf`;
  const siteUrl = "https://www.unika.solutions";

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t.subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#08080d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#08080d;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Logo -->
          <tr>
            <td style="padding-bottom:32px;text-align:center;">
              <span style="font-size:28px;font-weight:bold;background:linear-gradient(135deg,#6c5ce7,#00cec9);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">UNIKA</span>
              <span style="font-size:28px;font-weight:bold;color:#ffffff;"> SOLUTIONS</span>
            </td>
          </tr>

          <!-- Main Card -->
          <tr>
            <td style="background:linear-gradient(145deg,#12121f,#0a0a1a);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:40px 32px;">

              <!-- Greeting -->
              <h1 style="margin:0 0 8px;font-size:28px;font-weight:bold;color:#ffffff;">${t.greeting}</h1>
              <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:rgba(255,255,255,0.6);">${t.thanks}</p>

              <!-- Guide Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,rgba(108,92,231,0.15),rgba(0,206,201,0.15));border:1px solid rgba(108,92,231,0.3);border-radius:12px;margin-bottom:32px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 8px;font-size:14px;color:rgba(255,255,255,0.5);">${t.guideIntro}</p>
                    <h2 style="margin:0 0 16px;font-size:20px;font-weight:bold;color:#ffffff;">${t.guideTitle}</h2>
                    <a href="${pdfUrl}" style="display:inline-block;padding:12px 28px;background:linear-gradient(135deg,#6c5ce7,#00cec9);color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;border-radius:8px;">${t.downloadBtn}</a>
                  </td>
                </tr>
              </table>

              <!-- What to expect -->
              <h3 style="margin:0 0 16px;font-size:18px;font-weight:600;color:#ffffff;">${t.expectTitle}</h3>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:8px 0;font-size:15px;color:rgba(255,255,255,0.6);">&#x2728; ${t.expect1}</td></tr>
                <tr><td style="padding:8px 0;font-size:15px;color:rgba(255,255,255,0.6);">&#x1F4A1; ${t.expect2}</td></tr>
                <tr><td style="padding:8px 0;font-size:15px;color:rgba(255,255,255,0.6);">&#x1F4CA; ${t.expect3}</td></tr>
              </table>

              <!-- CTA -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="${siteUrl}" style="display:inline-block;padding:14px 32px;border:1px solid rgba(255,255,255,0.2);color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;border-radius:8px;">${t.ctaBtn}</a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding-top:24px;text-align:center;">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.25);">${t.footer}</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
