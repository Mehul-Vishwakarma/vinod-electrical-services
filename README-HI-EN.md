# Vinod Electrical Services website (Shahdol, Madhya Pradesh)

A static, mobile-first, six-page website for the electrical service of **Vinod Kumar Vishwakarma** in Shahdol, MP. Navy `#0B1C2C` / yellow `#F4BD32` styling, English-first with a Hindi toggle and a first-visit language popup, contact cards for the electrician and the enquiry role (currently both the owner — no separate coordinator), and an enquiry form routed by WhatsApp.

Pages: `index.html` (home), `services.html`, `about.html`, `area.html`, `faq.html`, `contact.html`. They share duplicated header, footer, and script markup; there is no build step.

## Important before launch

No contact details are invented anywhere. Numbers are blank in `config.js`. The projects/photos section has been removed, so there is no gallery and no project-photo placeholder to fill. Fill the real values, test, then publish.

## 1. Set the two contact persons in `config.js`

| Field | Purpose |
|---|---|
| `electricianDisplayName` | shown on the contact card (default: Vinod Kumar Vishwakarma) |
| `electricianPhone` | the "Call" button for Vinod ji |
| `electricianWhatsApp` | the "WhatsApp" button for Vinod ji |
| `coordinatorDisplayName` | shown on the enquiry-coordinator card |
| `coordinatorPhone` | the "Call" button for the enquiry coordinator |
| `coordinatorWhatsApp` | **the form enquiry is routed to this WhatsApp** |
| `businessEmail` | optional; shown as a mailto link |
| `instagramUrl` | optional; shown only if it starts with `https://` |
| `serviceArea` | optional; replaces the default service-area text |
| `emailFormEndpoint` | optional legacy email form (FormSubmit); email button hidden while empty |

Number format: **digits only, country code 91**, e.g. `"91XXXXXXXXXX"` (12 digits). A plain 10-digit Indian mobile starting with 6–9 is also accepted — the site adds `91` automatically for WhatsApp links. Keep unknown values as `""` (empty): the related buttons simply stay hidden, so visitors never see broken links.

## 2. WhatsApp behaviour

- The enquiry form builds a readable message (name, phone, area, service, optional details, preferred contact method) and opens WhatsApp for the **coordinator's** number.
- A website cannot send WhatsApp messages silently. The visitor must **press Send** in WhatsApp — the form says this in plain language, and the site never claims the enquiry was stored or emailed.
- If the coordinator's WhatsApp number is not configured, the form shows a clear setup message instead of failing silently.
- Visitor details are used only for the enquiry; nothing is logged server-side (this is a fully static site) and no secrets belong in `config.js`.

## 3. Logo

Drop the circular logo file at `assets/logo.png` and every page automatically uses it in the header, footer and favicon. Until then a clearly-documented navy/yellow round badge stands in.

## 4. Project photos — removed

The "Our Work" / projects gallery was removed from the site, including all navigation and footer links. `assets/projects/project-01..03.jpg` are no longer referenced or requested. Do not re-add project photo slots or the `.project-*` markup without an owner decision. The `.project-grid`, `.project-placeholder`, and `.project-image` CSS remains as unused dead CSS.

## 5. Test locally

Open the site root with VS Code's Live Server or `python -m http.server`, then navigate the six pages. Check:

- mobile and desktop layout, hamburger menu, fixed bottom Call/WhatsApp bar on mobile
- first-visit language popup on the home page (English, हिंदी, Skip, Escape), and that the choice persists across pages
- English/Hindi toggle (all text switches; English is the default)
- form validation errors in the current language, and the WhatsApp message detail after filling the form
- contact buttons after adding valid numbers in `config.js`
- keyboard navigation (Tab through links/buttons; Escape closes the mobile menu)

## 6. Deploy free on Cloudflare Pages (GitHub)

1. Create a new GitHub repository, e.g. `vinod-electrical-services`.
2. Upload the contents of this folder to the repository root; all six HTML pages (including `index.html`) must be at the root.
3. Sign in to Cloudflare → **Workers & Pages** → **Create application → Pages → Connect to Git**, authorize GitHub, choose the repository.
4. For plain static HTML: build command `exit 0`, output directory `/` (or repository root, per the current dashboard).
5. Deploy — you get a `*.pages.dev` URL.
6. On the live URL: test mobile + desktop, one test WhatsApp enquiry, all buttons.
7. Never put secrets in `config.js` — it is public client-side code. Keep the repo private if you don't want the source visible.

Guide: https://developers.cloudflare.com/pages/get-started/git-integration/

## 7. First-release checklist

- [x] Electrician call + WhatsApp numbers set in `config.js` (owner-supplied, 2026-10-23)
- [x] Enquiry coordinator name, call + WhatsApp numbers set (no separate coordinator — the owner's number receives the form enquiries)
- [ ] Optional: business email, Instagram URL, service-area text
- [ ] Logo file at `assets/logo.png`
- [ ] Every advertised service actually offered
- [ ] Every contact link tested on a real phone
- [ ] One test WhatsApp enquiry sent end-to-end
- [ ] Only then share the URL

## Technical notes

- Plain HTML/CSS/JS — no framework, no build step, no database, no backend.
- Six static pages with duplicated header/footer markup. Edit shared markup in all six files.
- English is the default; the first-visit popup stores the choice in `localStorage` (`vkv-lang`) and `?lang=hi` / `?lang=en` is also supported.
- Nothing is sent or stored automatically; the visitor always presses Send in WhatsApp.
- No fake testimonials, ratings, guarantees, certifications, working hours or emergency-service claims appear anywhere.
- No invented contact details; unconfigured actions are hidden.
