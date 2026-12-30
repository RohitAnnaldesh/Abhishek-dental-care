# Abhishek Dental Care

Modern, mobile-first dental clinic website built with **Vite + React 19 + TypeScript + Vanilla CSS**.

## Features
- Responsive design tested across `360px`, `390px`, `430px`, `768px`, `1024px`, and `1440px`
- Smart hide-on-scroll sticky header with accessible mobile hamburger drawer
- Interactive 7-treatment services spotlight synced with the appointment enquiry form
- Clinic story, deep-navy Why Choose Us band, doctor profile, and honest verified-reviews layout
- Gallery with keyboard-accessible lightbox (`ArrowLeft` / `ArrowRight` / `Escape` + focus trap)
- Validated appointment enquiry form with pre-filled WhatsApp handoff
- 12 optimized responsive WebP images (`640w` + `1280w`) and lightweight CSS motion respecting `prefers-reduced-motion`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Typecheck

```bash
npm run typecheck
npm run build
npm run preview
```

## Before Publishing

Update the placeholder clinic details in [`src/data/clinic.ts`](./src/data/clinic.ts) with your verified information:
- Clinic phone number and WhatsApp number
- Street address, Google Maps link, and embed URL
- Opening hours
- Doctor name, qualifications, registration number, experience, and photograph
- Genuine patient reviews (`testimonials` array and/or `googleReviewsUrl`)
- Social media links
