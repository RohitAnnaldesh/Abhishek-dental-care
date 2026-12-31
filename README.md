# Abhishek Dental Care & Poly Clinic — Dr. Motika Abhishek (BDS., MPH.)

Full-stack **Next.js 15 (App Router)** website for **Dr. Motika Abhishek** and **Abhishek Dental Care & Poly Clinic** (Parsigutta X Roads, Musheerabad, Hyderabad) featuring clinical appointment booking, symptom-to-treatment guidance, humanitarian camp requests (**ADC Smiles** & **WCWO**), and verified patient stories.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript (`strict`)
- Tailwind CSS v4 + self-hosted variable `Plus Jakarta Sans` & `Inter`
- Framer Motion + Lenis smooth scrolling + Lucide icons
- Zod server-side validation, rate limiting, honeypot + optional Cloudflare Turnstile

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run seo:check
```

## Environment Variables (Vercel / Cloudflare)
Copy `.env.example` and configure in your deployment dashboard:
- `NEXT_PUBLIC_SITE_URL` — Live canonical URL (e.g. `https://abhishekdentalcare.com`)
- `GOOGLE_SHEETS_WEBHOOK_URL` — Deployed Web App URL from [`docs/google-apps-script.gs`](./docs/google-apps-script.gs)
- Optional: `GOOGLE_SHEETS_BOOKINGS_WEBHOOK_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`, `TWILIO_WHATSAPP_TO`, `CLINIC_WHATSAPP_WEBHOOK_URL`
