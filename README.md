# ⚡ Vinod Electrical Services (विनोद इलेक्ट्रिकल सर्विसेज) — Shahdol, MP

A high-performance, mobile-first React & TypeScript web application for **Vinod Electrical Services**, led by **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**. 

Designed for maximum trust, customer conversion, and local SEO performance. Features instant WhatsApp enquiry routing, bilingual (English & Hindi) support, light/dark theme toggle, interactive swipeable testimonial carousel, micro-animations, and Schema.org rich snippets for local search visibility.

---

## 🌟 Key Highlights & Business Invariants

- **Owner & Location:** Vinod Kumar Vishwakarma — Shahdol, Madhya Pradesh (and nearby service areas within 50+ km).
- **Owner-Confirmed Experience:** **"16 Years of Experience"** prominently highlighted in the hero section and trust badge.
- **Lead Generation First:** Sticky mobile action bar (Call & WhatsApp), instant pre-formatted WhatsApp enquiry generator, and prominent service CTAs.
- **Bilingual UI (English & Hindi):** Instant language switching with `localStorage` persistence (`vkv-lang`) and an optional first-visit language modal.
- **High-Contrast Dark & Light Theme:** Automatic theme detector with manual toggle, persisted locally.
- **Real Social Integrations:** Connected Instagram profile ([@vinod_kumar_vishwakarma_sdl](https://www.instagram.com/vinod_kumar_vishwakarma_sdl/)) and configurable LinkedIn link in central config.
- **Zero Secrets / Public Safety:** Purely client-side contact routing without exposing private server keys. Unconfigured channels hide gracefully without showing broken links.
- **Local SEO & Schema.org:** Embedded `LocalBusiness` (Electrician) and `FAQPage` JSON-LD structured data for Google Search rich snippets.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | UI component architecture and state management |
| **TypeScript** | Type-safe development and interface definitions |
| **Vite** | Blazing-fast development server and production bundler |
| **React Router v6** | Client-side routing with clean URL support (`/services`, `/about`, `/area`, `/faq`, `/contact`) |
| **Lucide React** | Modern, accessible SVG icon library |
| **CSS3 Design System** | Custom responsive tokens (Navy `#0B1C2C`, Electric Yellow `#F4BD32`, Light `#FFFFFF`, Dark `#0B121B`) |

---

## 📂 Project Architecture

```text
vinod-electrical-services/
├── public/                 # Static assets (logo, favicon, robots.txt, sitemap.xml)
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Header.tsx      # Responsive header with navigation & theme/language toggle
│   │   ├── Footer.tsx      # Shared footer with social links & quick navigation
│   │   ├── ContactBar.tsx  # Sticky quick-action bar for mobile (Call & WhatsApp)
│   │   ├── LangModal.tsx   # First-visit language preference modal
│   │   ├── ThemeToggle.tsx # Light/Dark mode switcher component
│   │   ├── TestimonialCarousel.tsx # Touch-swipeable client feedback carousel
│   │   ├── EnquiryForm.tsx # Lead capture form with WhatsApp message builder
│   │   └── CTASection.tsx  # High-conversion CTA banner
│   ├── context/            # Global React Contexts
│   │   ├── LanguageContext.tsx # English / Hindi state & persistence
│   │   └── ThemeContext.tsx    # Light / Dark theme state & persistence
│   ├── pages/              # Application views
│   │   ├── HomePage.tsx    # Hero, trust stats, services, testimonials, CTA
│   │   ├── ServicesPage.tsx# Full catalog of electrical solutions & pricing guide
│   │   ├── AboutPage.tsx   # 16-year background, work safety & owner profile
│   │   ├── AreaPage.tsx    # Shahdol & nearby covered locations
│   │   ├── FAQPage.tsx     # Frequently Asked Questions + FAQPage JSON-LD schema
│   │   └── ContactPage.tsx # Contact channels, location map info, enquiry form
│   ├── utils/              # Helper utilities
│   │   └── phone.ts        # Phone parsing & WhatsApp deep link builder
│   ├── config.ts           # Central TS config (syncs with window.VKV_CONFIG)
│   ├── index.css           # Global responsive styling & design tokens
│   ├── App.tsx             # Main router & layout container
│   └── main.tsx            # React application entry point
├── config.js               # External runtime JS config for quick non-recompile updates
├── index.html              # HTML entry with OpenGraph meta & LocalBusiness JSON-LD schema
├── package.json            # NPM scripts & dependencies
└── vite.config.ts          # Vite build & development server config
```

---

## ⚙️ Central Contact Configuration (`config.js` & `src/config.ts`)

Contact numbers, social links, and business parameters can be updated directly in `config.js` without recompiling the React source code:

```javascript
window.VKV_CONFIG = {
  // Electrician Details
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "9752399005",        // Format: 10 digits or 91XXXXXXXXXX
  electricianWhatsApp: "9752399005",     // Direct WhatsApp contact

  // Enquiry Coordinator
  coordinatorDisplayName: "Vinod Kumar Vishwakarma",
  coordinatorPhone: "9752399005",
  coordinatorWhatsApp: "9752399005",     // Enquiry form messages are routed here

  // Optional Social Profiles & Contact Channels
  businessEmail: "",
  instagramUrl: "https://www.instagram.com/vinod_kumar_vishwakarma_sdl/",
  linkedinUrl: "",

  // Service Area Customization
  serviceArea: "Shahdol, Madhya Pradesh and nearby areas"
};
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Local Installation & Development

1. **Clone or navigate to the repository:**
   ```bash
   cd vinod-electrical-services
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Vite development server:**
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

4. **Verify TypeScript & Code Integrity:**
   ```bash
   npm run lint
   # Runs: tsc --noEmit
   ```

5. **Build for Production:**
   ```bash
   npm run build
   ```
   The output files will be generated in the `dist/` directory ready for deployment.

---

## 📱 WhatsApp Enquiry Routing Workflow

1. Customer fills out the Enquiry Form (Name, Phone, Service, Area, Urgency).
2. The site validates inputs in the user's selected language (English or Hindi).
3. Clicking **"Send via WhatsApp"** formats a structured message:
   ```text
   *New Electrical Enquiry — Vinod Electrical Services*
   👤 Name: Rahul Sharma
   📞 Phone: 9876543210
   📍 Area: Burhar Road, Shahdol
   🛠️ Service: Wiring & Repair
   ⚡ Urgency: Normal
   ----------------------------------------
   Sent via Vinod Electrical Services Website
   ```
4. Opens WhatsApp (web or mobile app) addressed directly to the coordinator (`9752399005`).
5. Customer clicks **Send** in WhatsApp to deliver the enquiry directly.

---

## 🔍 SEO & Rich Snippets

The site includes Schema.org structured data out-of-the-box:

- **LocalBusiness / Electrician Schema** (`index.html`): Defines business type, geographical area (Shahdol, MP), telephone, image, and `sameAs` array linking to social profiles (Instagram).
- **FAQPage Schema** (`FAQPage.tsx`): Exposes standard FAQs in structured JSON-LD format so search engines can render direct Q&A rich accordion snippets in Google Search results.

---

## 🎨 Design System Palette

- **Primary Navy (`#0B1C2C`):** Professionalism, security, and trust.
- **Electric Yellow (`#F4BD32`):** Energy, attention, and high visibility CTAs.
- **Background Light (`#F8FAFC`):** Clean, legible reading surface in light mode.
- **Background Dark (`#0B121B`):** OLED-friendly high contrast dark mode.
- **Typography:** DM Sans, Manrope, Noto Sans Devanagari (Hindi).

---

## 📄 License & Ownership

**© Vinod Electrical Services.** All rights reserved.  
Maintained by **Vinod Kumar Vishwakarma**, Shahdol, Madhya Pradesh.
