# ⚡ Vinod Electrical Services (विनोद इलेक्ट्रिकल सर्विसेज) — Shahdol, MP

A mobile-first **React 18 + TypeScript + Vite** website for **Vinod Electrical Services**, run by **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**.

The site is a lead-generation tool: visitors can call, open WhatsApp, or fill a short form that prepares a WhatsApp message. There is no backend, database, login or online payment.

## About the Business

**Vinod Electrical Services** is a Shahdol, Madhya Pradesh-based electrical installation, repair, and maintenance business run by **Vinod Kumar Vishwakarma** with **16 years of experience**. We serve residential and commercial customers across Shahdol and nearby areas, offering switchboard fitting, fan and geyser repair, LED and sensor lighting, inverter and battery work, MCB and distribution board services, water pump and motor electrical work, new wiring, and complete house/building electrical work.

Our website is a mobile-first lead-generation tool that lets customers call, WhatsApp, or send an enquiry directly to the owner — no backend, no database, no online payments. Every enquiry reaches Vinod Kumar Vishwakarma personally via WhatsApp.

---

## Key features

- **Owner-confirmed experience claim:** “16 Years of Experience” (no “+”).
- **Bilingual UI:** English default, Hindi toggle, persisted in `localStorage` (`rkv-lang`); `?lang=hi` / `?lang=en` supported. **First-visit modal auto-selects English after 3 seconds** if no choice is made (Escape/backdrop also defaults to English).
- **Light / dark theme:** persisted in `localStorage` (`rkv-theme`), applied before paint by `public/theme-init.js`.
- **WhatsApp enquiry form:** validates in the selected language, builds a structured message, opens WhatsApp, and shows a manual fallback link. The visitor must press **Send**.
- **Direct contact actions:** Call, WhatsApp and Instagram links are rendered from central config; unconfigured channels stay hidden.
- **Per-route SEO:** title, description, canonical, Open Graph, Twitter and robots are updated by `src/utils/usePageMeta.ts`.
- **Device-local schedule book:** `/admin` is an optional localStorage tool for the owner. It is **not** a server dashboard and does not receive website enquiries.
- **Compact hero CTA row:** Primary amber pill "Book Work Online", glass pill with phone number, subtle WhatsApp green pill, helper copy underneath; inline SVG icons, no heavy card blocks.

---

## Technology

| Technology | Purpose |
| :--- | :--- |
| React 18 | UI components and state |
| TypeScript | Type safety (`npm run lint` = `tsc --noEmit`) |
| Vite 6 | Dev server and production build |
| React Router v6 | SPA routes `/`, `/services`, `/about`, `/area`, `/faq`, `/contact` (plus `*.html` aliases) |
| Custom CSS | Design tokens: Navy `#0B1C2C`, Electric Yellow `#F4BD32`, white/dark surfaces |

No icon library is bundled; icons are inline SVG.

---

## Project architecture

```text
ravi-electrical-services/
├── public/
│   ├── assets/logo.png        # Brand logo + favicon
│   ├── assets/og-image.png    # 1200×630 social image
│   ├── config.js              # Runtime contact config (window.RKV_CONFIG)
│   ├── theme-init.js          # Pre-paint theme application (no flash)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/            # Header, Footer, ContactBar, EnquiryForm,
│   │                          # EnquiryModal, LangModal, CTASection, ErrorBoundary
│   ├── context/               # Language, Theme, EnquiryModal providers
│   ├── pages/                 # Home, Services, About, Area, FAQ, Contact,
│   │                          # RaviSchedules (admin), NotFound
│   ├── utils/                 # phone/message helpers, page meta, reveals, storage
│   ├── config.ts              # Typed config defaults (+ RKV_CONFIG override)
│   ├── index.css              # Design system and responsive styles
│   ├── App.tsx                # Router and layout
│   └── main.tsx               # Entry point
├── index.html                 # HTML shell, base meta, JSON-LD, script loading
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json                # SPA rewrite + security headers
```

---

## Contact configuration

Edit **`public/config.js`** (runtime, no rebuild needed for a deploy) and keep the defaults in **`src/config.ts`** in sync:

```javascript
window.RKV_CONFIG = {
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "9752399005",
  electricianWhatsApp: "9752399005",

  coordinatorDisplayName: "Vinod Kumar Vishwakarma",
  coordinatorPhone: "9752399005",
  coordinatorWhatsApp: "9752399005",

  businessEmail: "",
  instagramUrl: "https://www.instagram.com/vinod_kumar_vishwakarma_sdl/",
  linkedinUrl: "",
  serviceArea: "Shahdol, Madhya Pradesh and nearby areas",
  emailFormEndpoint: ""
};
```

A 10-digit Indian mobile is accepted; country code `91` is added for `tel:` and `wa.me` links. Empty optional values hide the related UI. Never put secrets in this public file.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit
npm run build    # production build in dist/
npm run preview  # preview the build on port 3000
```

Requires Node.js 18+ and npm 9+.

---

## WhatsApp enquiry flow

1. Visitor fills in name, work needed, mobile number, area/address, optional date and details.
2. The form validates locally (name, 10-digit Indian mobile, work, area).
3. The message is built with only the fields the visitor supplied.
4. WhatsApp opens addressed to the coordinator number.
5. The visitor presses **Send** in WhatsApp. The site does not send or store the enquiry.

---

## Admin schedule book (`/admin`)

- Protected by a local PIN (`localStorage`), with a 60-second inactivity lock.
- Data is stored **only in that browser**; it is not synced and not sent anywhere.
- The public forms do not write to it. Add bookings manually or reply to WhatsApp enquiries.
- The route is `noindex, nofollow` and is disallowed in `robots.txt`.

---

## Deployment

- Host: **Vercel**, auto-deploy from `main`.
- `vercel.json` rewrites SPA routes to `index.html` and sets CSP/HSTS/frame/referrer headers.
- `.vercelignore` keeps internal docs (`brain/`, `AGENTS.md`, READMEs) out of the deployed output.

---

**© Vinod Electrical Services — Shahdol, Madhya Pradesh.**
