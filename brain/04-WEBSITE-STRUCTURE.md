# 04 — Website structure

The site is a React 18 + TypeScript + Vite SPA (`src/`), with routes `/`, `/services`, `/about`, `/area`, `/faq`, `/contact`; the legacy `*.html` URLs are aliases in `src/App.tsx`. Header, contact bar and footer are shared components, not duplicated markup. See [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md) for file ownership.

## Page map

| Page | Purpose | Main sections |
|---|---|---|
| `index.html` | Home and first conversion | Hero (with "16 Years of Experience" badge), trust strip, CTA band, services overview |
| `services.html` | Full service listing | Page intro + four grouped service cards + availability disclaimer |
| `about.html` | "How it works" process | Page intro + three-step process (not an owner biography) |
| `area.html` | Service area and directions | Page intro + area layout with owner-supplied landmark + Maps link |
| `faq.html` | Practical pre-enquiry answers | Page intro + six-question FAQ; carries the `FAQPage` JSON-LD |
| `contact.html` | Contact and enquiry | Page intro + contact methods, checklist, contact-person cards, enquiry form |

Every route renders the same app shell: Header, routed page content, Footer and ContactBar (`src/App.tsx`). Shared-layout edits happen once in those components.

The former `#projects` "Our Work" section and its photo placeholders were removed; the site has no project/photo gallery.

## Per-page sections

| Order | Section | Lives on | Purpose |
|---|---|---|---|
| 1 | Header | every page | Brand, desktop nav, language toggle, request-service CTA, mobile menu |
| 2 | Language popup | `index.html` | First-visit English/Hindi choice with Skip (English) |
| 3 | Hero | `index.html` | "16 Years of Experience" badge, positioning, CTAs, direct actions, service strip |
| 4 | Trust strip | `index.html` | Highlighted experience item + coverage + direct contact |
| 5 | CTA band | `index.html` | Enquiry/services links to `contact.html`, `services.html` |
| 6 | Services | `index.html` (overview) + `services.html` | Four grouped service cards + disclaimer |
| 7 | Process | `about.html` | Three-step "how it works" explanation |
| 8 | Service area | `area.html` | Location context, directions landmark, Google Maps search link |
| 9 | FAQ | `faq.html` | Six honest questions; `FAQPage` JSON-LD in this page's head |
| 10 | Contact | `contact.html` | Contact methods, checklist, two contact-person cards, enquiry form |
| 11 | Mobile contact bar | every page except /admin | Fixed bottom Call / Book Work / WhatsApp bar on small screens (when configured), revealed after 360px of scroll; hidden from 761px up |
| 12 | Footer | every page | Brand, nav (Services, About, Service Area, FAQ, Contact), back-to-top, category line, year |

`#about` is a **process** section, not an owner biography. Do not add personal history unless the owner supplies it. The nav label is "About" in English and "हमारे बारे में" in Hindi.

## Navigation

- Desktop nav: Services, About, Area, FAQ, Contact (`NavLink` active state, `aria-current="page"`); the desktop nav is hidden at ≤900px.
- Mobile nav: same links in a panel toggled by the hamburger; `aria-expanded` is maintained and the panel closes on link click, `Escape`, or a route change. The theme toggle moves into the mobile panel at ≤560px, and the header Book button becomes icon-only at ≤1060px to keep the header on one line.
- Language toggle: segmented English/हिंदी control, switches all `t(en, hi)` strings, updates `<html lang>`, and persists the choice in `localStorage` (`rkv-lang`). At ≤560px only the language the visitor can switch to is shown.
- First-visit popup: on the home route only, the language modal offers English / हिंदी / "Skip (English)"; Escape or the backdrop also skips to English; the choice is stored under `rkv-lang` and is also honoured from `?lang=hi` / `?lang=en`.
- Header CTA: "Book Work" opens the enquiry modal. It becomes an icon-only button between 901px and 1060px and is hidden below 900px, where the mobile panel carries Book / Call / WhatsApp.
- Skip link: jumps to `#main` for keyboard users. The brand links to `/`; footer links use React Router `Link`.
- The fixed mobile contact bar is wired from the runtime config and hidden entirely when no valid number exists. It prefers the coordinator, then the electrician. It shows Call / Book Work / WhatsApp (Instagram lives in the footer), appears only after 360px of scroll on public routes, and does not render on `/admin` or `/schedules`.
- Home hero CTA hierarchy: one full-width primary "Book Work Online" button, then Call and WhatsApp as a compact two-up pair, then Instagram as a subtle text link (`.ios-hero-cta`, `.ios-hero-primary`, `.ios-hero-secondary`, `.ios-contact-btn`, `.ios-insta-link`). The pair stacks only below 360px; the old four-equal-button grid (`.ios-hero-cta-grid`) is retired on the home page.
- Section headings carry no decorative uppercase "kicker"/"eyebrow" labels: the page `h1`/`h2` leads directly. The old `.eyebrow`, `.ios-kicker` and `.not-found-kicker` styling was removed along with the labels in the page components.
- The mobile header exposes only the alternate language button and the menu button below 560px. Both are 44×44px touch targets; the brand truncates safely instead of overflowing at 320–390px.
- WhatsApp actions use a darker green (`#0f7a3d`–`#0f7f3f`) rather than `#25D366` so white button text keeps readable contrast. The navy surfaces use explicit `#fff` text so dark-mode token overrides cannot hide headings.
- Side-stripe accent borders (left/top colored bars on cards and notices) are retired; highlights now use a full border or a soft tinted background.

## Layout and motion

- Sections marked `data-reveal` fade/rise once as they enter the viewport. Only sections below the fold are initially hidden, so the hero remains visible without JavaScript.
- Reveals are skipped for `prefers-reduced-motion: reduce`, disabled before first paint if `IntersectionObserver` is missing, and force-completed after 5 seconds.
- Cross-document View Transitions are enabled in CSS (`@view-transition{navigation:auto}`, 0.24s root animation) for smoother multi-page navigation in supporting browsers.
- Main responsive breakpoints are 900px (nav), 700px (single-column layouts), 420px, and 380px (compact header/CTA adjustments).

## Component responsibilities

| Area | Responsibility | Main elements |
|---|---|---|
| Brand | Header/footer identity and home link | `.brand`, `.brand-mark`, `.brand-copy` |
| Language | Popup + toggle Hindi/English text | `#langModal`, `[data-hi]`, `[data-en]`, `#langToggle` |
| Experience highlight | Owner-confirmed 16-year claim at the top of the home page | `.hero-badge`, `.trust-strip`, `.trust-item.is-highlight` |
| Page intro | Dark intro heading on section pages | `.page-hero` |
| Home CTA band | Enquiry/services links | `.cta-band`, `.cta-band-actions` |
| Hero | Value proposition, first action and branded electrical graphic | `.hero`, `.hero-actions`, `.hero-visual`, `.visual-bolt` |
| Hero direct actions | Config-gated electrician Call/WhatsApp above the fold | `#heroDirect`, `#heroCall`, `#heroWhatsApp` |
| Service grid | Scope at a glance | `.service-grid`, `.service-card` |
| Process | Set expectations | `.process-grid` |
| Service area | Local context and directions landmark | `#area`, `.area-layout`, `.area-card` |
| FAQ | Answer practical pre-enquiry questions honestly | `.faq-list`, `#faq details` |
| Contact methods | Area, pricing line, email, Instagram | `.contact-methods`, `#methodEmail`, `#methodInstagram` |
| Contact checklist | Tell visitors which details help | `.contact-prep` |
| Contact persons | Electrician and coordinator actions | `#electricianRow`, `#coordinatorRow` |
| Enquiry form | Collect details and prepare WhatsApp | `#enquiryForm`, `#waFromForm`, `#emailSubmit` |
| WhatsApp fallback | Re-open a blocked prepared message | `#waFallback`, `#waFallbackLink` |
| Contact bar | Persistent mobile conversion | `#contactBar`, `#barCall`, `#barWhatsApp` |
| Footer | Closing identity, navigation and year | `.site-footer`, `.footer-main`, `.footer-nav`, `.footer-meta`, `#year` |

## Customer journey

1. Visitor lands on the home hero and sees the "16 Years of Experience" highlight, Shahdol + electrical services + a clear enquiry CTA. If the electrician's number is configured, direct Call/WhatsApp actions also appear there.
2. A first-visit popup may offer the language choice (English default, Skip supported); the choice then persists across all pages.
3. They scan the trust strip and the four service cards on the home page, then can open `services.html` for the full listing.
4. `about.html` explains that work is confirmed only after details, availability, and an estimate.
5. `area.html` explains that work happens at the customer's location and shows the owner-supplied landmark for directions. It explicitly says the landmark is not a shop, office, or public address.
6. `faq.html` answers common questions about area, photos, cost, scope, booking and callbacks.
7. At `contact.html`, they see a short checklist, then choose:
   - call/WhatsApp the electrician directly;
   - call/WhatsApp the enquiry coordinator;
   - or fill the form, which prepares a WhatsApp message to the coordinator.
8. The visitor must press Send inside WhatsApp. Nothing is saved or emailed by the site. A fallback link re-opens the prepared chat if the new tab is blocked.
9. On mobile, the bottom bar keeps Call/WhatsApp reachable at all times when configured.

## Form structure

Fields: name, phone, area/locality, service, optional details, preferred contact method. Required inputs now carry the native `required` attribute as well as custom validation. Service options cover all 12 confirmed services, grouped into practical choices. Inline errors appear under each field, focus moves to the first invalid field, and error text follows the current language. See [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) for validation rules.

## Location block

`area.html` presents the owner-supplied landmark **Opposite Lagan Palace, Station Road, Transformer Wali Gali, Shahdol, Madhya Pradesh** and links to a Google Maps search query. The landmark is `PENDING` owner confirmation and must not be treated as verified NAP, a shop address, or structured-data `address`. See [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md).

## Current visual placeholders

- Hero visual: a deliberately designed navy/yellow electrical panel (grid, overlay and bolt SVG), not a missing photo. It does not point at any absent image file.
- Project/photo panels: none. The gallery was removed; no photo slots exist without an owner decision.
- Logo: inline `V ⚡ K` monogram (horizontal, not stacked); replaced automatically if `assets/logo.png` exists.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
