# UNIKA Solutions

AI automation consulting website — [unika.solutions](https://www.unika.solutions)

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, Tailwind 4, Radix UI, GSAP
- **Validation:** Zod 4
- **Email:** Resend API
- **AI Chat:** Claude Haiku 4.5 (Anthropic API)
- **Analytics:** Google Analytics 4 (Consent Mode v2)
- **Booking:** Cal.com
- **Deploy:** Vercel (auto-deploy on push to `main`)

## Languages

Trilingual: Russian (default), English (`/en`), Uzbek (`/uz`)

## Pages

| Page | Route |
|------|-------|
| Homepage | `/` |
| Services | `/services` |
| Cases | `/cases` |
| About | `/about` |
| Blog | `/blog` |
| Contact | `/contact` |
| Pricing | `/pricing` |
| Privacy | `/privacy` |
| Terms | `/terms` |

Each page is available in 3 languages = 104 static pages at build time.

## Blog

15 articles x 3 languages = 45 blog posts. RSS feed at `/feed.xml`.

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in env vars (see below)
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token for contact form |
| `TELEGRAM_CHAT_ID` | Telegram chat ID for notifications |
| `RESEND_API_KEY` | Resend API key for email |
| `RESEND_AUDIENCE_ID` | Resend audience list ID |
| `ANTHROPIC_API_KEY` | Anthropic API key for AI chatbot |
| `CRM_WEBHOOK_URL` | Optional webhook for sending leads to your sales system |

## Scripts

```bash
npm run dev      # Dev server (Turbopack)
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```

## Features

- AI chatbot (Claude Haiku 4.5)
- Email subscription with welcome email + PDF guide
- Cal.com booking integration
- ROI calculator
- Exit-intent modal (desktop + mobile)
- Cookie consent (GDPR, GA4 Consent Mode v2)
- Scroll depth tracking (25/50/75/100%)
- A/B testing framework
- Share buttons (LinkedIn, Telegram, Copy)
- Dynamic OG images
- JSON-LD schema (Organization, Service, Article, FAQ, Breadcrumb)
- Security headers (CSP, HSTS, X-Frame-Options)
- Rate limiting + honeypot on forms
- Floating Telegram + WhatsApp buttons
