# Vinod Electrical Services — React Application

A modern, mobile-first React SPA for **Vinod Electrical Services**, the electrical business of **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**. English is the default language, with a Hindi toggle and a first-visit language popup on the home page. The application is built for lead enquiries and direct contact, with WhatsApp message routing.

**Stack:** React 18, TypeScript, Vite, React Router, custom CSS design system.

## Invariants & Features

- **Owner-Confirmed Experience:** "16 Years of Experience" (highlighted without "+").
- **Multi-Route Structure:** `/` (Home), `/services`, `/about`, `/area`, `/faq`, and `/contact` (with `.html` aliases supported).
- **Language Support:** English default, with instant Hindi switching via `LanguageProvider`. Visitor's preference is saved in `localStorage` under `vkv-lang` and can be set with `?lang=hi` / `?lang=en`.
- **First-Visit Language Modal:** Pops up on first visit on `/` to let users pick English or Hindi.
- **Enquiry Form & WhatsApp Routing:** Validates fields (name, phone, area, service, property type, preferred contact method) and generates a pre-formatted WhatsApp message directly to the owner/coordinator (`9752399005`).
- **Dynamic Contact Display:** Hides unconfigured channels; shows sticky mobile contact bar when phone/WhatsApp numbers are present.
- **Design System:** Navy (`#0B1C2C`), electric yellow (`#F4BD32`), white, with Manrope, DM Sans, and Noto Sans Devanagari typography.

## Project Structure

```text
├── public/               Static public assets (logo, OG image, robots.txt, sitemap.xml)
├── src/
│   ├── components/       Header, Footer, ContactBar, LangModal, CTASection, EnquiryForm
│   ├── context/          LanguageContext (English/Hindi state and persistence)
│   ├── pages/            HomePage, ServicesPage, AboutPage, AreaPage, FAQPage, ContactPage
│   ├── utils/            phone.ts (number parsing and WhatsApp message formatting)
│   ├── config.ts         Contact configuration (syncs with window.VKV_CONFIG)
│   ├── index.css         Complete responsive design system
│   ├── App.tsx           Routes and layout assembly
│   └── main.tsx          React application entry point
├── brain/                Persistent project knowledge base
├── index.html            Vite HTML entry with SEO, meta tags, and LocalBusiness JSON-LD schema
├── package.json          Vite + React scripts and dependencies
├── tsconfig.json         TypeScript configuration
└── vite.config.ts        Vite build and dev server config (port 3000, 0.0.0.0)
```

## Running the Application

```bash
npm run dev
# Starts Vite dev server on http://localhost:3000
```

To build for production:

```bash
npm run build
```
