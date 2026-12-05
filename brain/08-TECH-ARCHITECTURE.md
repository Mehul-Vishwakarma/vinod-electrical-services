# 08 — Technical architecture

> **2026-10-26 reality check:** most of the static-era detail below is historical. The live app is **React 18 + TypeScript + Vite** (`src/`), with `public/config.js` as the runtime contact config and `vercel.json` rewriting SPA routes to `index.html`. Use [README.md](../README.md) and `AGENTS.md` for the current stack. The old `styles.css`, `script.js` and six static HTML pages are no longer the running app.

All static-era statements below were checked against the repository on 2026-10-23. Re-check after code changes.

## Stack

- **Plain static HTML, CSS, and vanilla JavaScript.** No framework, no bundler, no build step, no package manager, no `package.json`.
- **No backend, database, API, authentication, or server-side code.**
- **Automated tests exist:** `npm test` (Vitest + Testing Library, `tests/`). See [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md).
- External services at runtime: Google Fonts, WhatsApp (`wa.me`), optional FormSubmit endpoint, optional Instagram link.
- Live host: Vercel; the configuration is static and portable to any host ([11-DEPLOYMENT.md](./11-DEPLOYMENT.md)).

## Directory layout

```text
vinod-electrical services/
├── index.html              # Home page
├── services.html           # Services listing page
├── about.html              # Process ("how it works") page
├── area.html               # Service area page
├── faq.html                # FAQ page; carries the FAQPage JSON-LD
├── contact.html            # Contact/enquiry page
├── styles.css              # All styling, responsive rules, brand tokens
├── script.js               # Config wiring, language popup/toggle, nav, form, WhatsApp, reveals
├── config.js               # Public runtime contact configuration
├── vercel.json             # Vercel security headers and internal-doc noindex
├── _headers                # Portable static-host security headers
├── robots.txt              # Crawl rules and sitemap URL
├── sitemap.xml             # Six-URL sitemap (one per page)
├── README.md               # Short project overview
├── README-HI-EN.md         # Original bilingual setup/launch guide
├── AGENTS.md               # Instructions for coding agents
├── brain/                  # This knowledge base
└── assets/
    ├── og-image.png        # 1200×630 social preview card
    └── projects/
        └── README.txt      # Legacy notes folder; the gallery was removed
```

The six pages share the same header, contact bar, footer, and script tags, **duplicated by hand** — there is no build step or templating, so shared-markup edits must be applied to every page. `assets/logo.png` (owner's circular logo, 320×320 PNG) exists and is auto-loaded by the logo probe. No project photo assets are referenced anymore.

## Load order

1. Google Fonts preconnect + stylesheet, then `styles.css` in `<head>`.
2. Body markup.
3. `config.js` — defines `window.RKV_CONFIG`; deferred at the end of `<body>`.
4. `script.js` — reads the config and wires the page; deferred after `config.js`, so execution order is preserved.

`script.js` uses `window.RKV_CONFIG || {}`, so a missing or broken config does not crash the page; contact actions simply stay hidden. Deferring avoids blocking HTML parsing.

## Configuration contract

`config.js` exports a single global object. See [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) for field semantics.

```js
window.RKV_CONFIG = {
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "",
  electricianWhatsApp: "",
  coordinatorDisplayName: "",
  coordinatorPhone: "",
  coordinatorWhatsApp: "",
  businessEmail: "",
  instagramUrl: "",
  serviceArea: "",
  emailFormEndpoint: ""
};
```

Rules:

- Public client-side code. **No secrets, tokens, private customer data, or credentials.**
- Empty strings are valid and intentional; related UI is hidden.
- `config.js` is the only place contact values should be edited.

## JavaScript behaviour (`script.js`)

An IIFE with `"use strict"`, about 480 lines:

1. **Translation dictionary** `T.hi` / `T.en` for dynamic strings (errors, notices, labels).
2. **Number normalisation** — `whatsappHref()` and `telHref()` validate and build links.
3. **Contact wiring** — `setLink()` shows/hides buttons; rows and groups hide when neither action is valid. Generated WhatsApp links get `rel="noopener noreferrer"`. All page-only lookups (`electricianRow`, `coordinatorRow`, `methodEmail`, `methodInstagram`, form elements, person names, contact bar) are null-guarded, so the same script runs safely on every page.
4. **Hero direct actions** — `#heroCall` / `#heroWhatsApp` use the electrician numbers; `#heroDirect` stays hidden unless at least one is valid (home page only the hero exists there).
5. **Optional methods** — email and Instagram are shown only for valid patterns (contact page only).
6. **Service area** — replaces every `[data-service-area]` and mirrors the value into `data-hi`/`data-en` so the language pass does not overwrite it.
7. **Mobile bar** — present on every page; prefers coordinator number, then electrician.
8. **Mobile navigation** — toggle, close on link click, `Escape`, outside click, resize above 900px, `aria-expanded`.
9. **Logo probe** — loads `assets/logo.png`; on success replaces `.brand-mark` contents and the favicon.
10. **Form validation** (contact page only, null-guarded) — required fields, Indian mobile pattern, inline errors, focus management.
11. **WhatsApp message** — builds a localized multi-line message and opens `wa.me` with encoded text.
12. **Optional email** — native POST to FormSubmit when configured.
13. **Language persistence + toggle** — `savedLanguage()` reads `?lang=` then `localStorage` (`rkv-lang`); `rememberLanguage()` stores the choice; `applyLanguage(initialLanguage || "en")` runs on load (English default), swaps `[data-hi][data-en]` via `innerHTML`, and updates `<html lang>`, ARIA labels, and notices. `#langModal` on the home page shows the first-visit popup (English / हिंदी / Skip (English), Escape or backdrop = Skip) whenever no choice is stored; Escape also unlocks scroll via `body.modal-open`.
14. **Progressive reveals** — `IntersectionObserver` on `[data-reveal]`; only below-fold sections are hidden first, reduced motion is skipped, and a 5-second fallback reveals everything.
15. **Footer year** — current year at runtime.

## CSS architecture (`styles.css`)

- CSS custom properties in `:root` for the palette, width, and tokens.
- Mobile-first base. The original `max-width: 980px` / `700px` rules remain, with an additive layer using `900px` (nav/menu), `700px` (single-column layouts), `420px`, and `380px` compact adjustments.
- Google Fonts are loaded via preconnect + `<link>` in every page's `<head>`, not CSS `@import`.
- `prefers-reduced-motion` disables transitions, smooth scroll, and reveal animation; `@media print` simplifies the page.
- A "component additions" block at the end holds the newer tokens, hero direct actions, service-card polish, area card, footer, contact readability, progressive reveals, the multi-page layer (`@view-transition` cross-document navigation, `.page-hero`, `.trust-strip`, `.cta-band`, `.hero-badge`), and the language popup styles.
- `body.has-bar` adds bottom padding on mobile when the contact bar is visible; `body.modal-open` locks scroll during the language popup.

## Local development

Use a local HTTP server rather than opening the file directly, so relative asset probing and fonts behave like production.

```powershell
npm install
npm run dev     # Vite on http://localhost:3000
npm test        # Vitest suite
```

Alternatives: VS Code Live Server, or any static file server. `file://` mostly works but is not representative.

Before changing contact behaviour, set test values in `config.js`, run the server, and test on a narrow viewport and a real phone.

## Implementation notes and known technical issues

- **`config.js` is tracked and served live** (HTTP `200`). It currently holds the owner-supplied electrician/enquiry number (D-023); email, Instagram, and the form endpoint stay empty. Keep it tracked so contact configuration ships.
- **Local assets:** `assets/logo.png` (present) and `assets/og-image.png` (present). The only asset that can 404 is the logo if it gets deleted; the UI degrades to the inline monogram. No project photos are referenced.
- **The optional email path is untested** and shares the WhatsApp setup notice on an invalid submit; see [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md).
- **`innerHTML` is used for language switching.** Safe today because only static `data-*` copy is injected. Never put user input or remote content into those attributes.
- **Shared markup is duplicated by hand across six pages.** Any header/footer/nav/contact-bar edit must be repeated on every page or navigation diverges silently.
- **Language persistence relies on `localStorage`** (`rkv-lang`); private/incognito modes that clear storage re-show the popup, which is acceptable. `?lang=` overrides are remembered on next visit through the same key.
- **No cache busting/versioning.** Static hosts may cache `styles.css`/`script.js`; use a hard refresh or invalidate the deployment after changes. A stale CSS cache caused a false mobile-menu failure during headless testing; disabling cache confirmed the rule was correct.
- **Security headers and CSP are in `vercel.json` and `_headers`** and were `VERIFIED` live on 2026-10-23; see [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md).
- **No service worker/PWA, no offline support.**
- **JavaScript is required for mobile navigation, contact actions, and the language toggle.** Without JS every page still displays English content and page links work, but the hamburger, popup/toggle, config-gated actions, and form do nothing. Reveals are not applied without JS, so content stays visible.
- **Tests:** a Vitest + Testing Library suite lives in `tests/` (outside `src`, so `tsc --noEmit` and `vite build` ignore it). Run `npm test` or `npm run test:watch`; `npm run lint` is `tsc --noEmit`. The suite mocks Storage because Node 26 ships an experimental `localStorage` global that shadows jsdom's.

## Change impact map

| Change | Also update |
|---|---|
| Contact fields or routing | `config.js`, [05](./05-CONTACT-AND-LEADS.md), [10](./10-TESTING-CHECKLIST.md), [14](./14-TASKS-AND-PROGRESS.md) |
| New visible copy | The relevant page(s) + `script.js` if dynamic, [06](./06-CONTENT-HI-EN.md) — remember `data-hi`/`data-en` pairs |
| Shared header/footer/nav/contact-bar edit | All six HTML pages, [04](./04-WEBSITE-STRUCTURE.md) |
| New page | New HTML file, nav links on all six pages, `sitemap.xml`, [04](./04-WEBSITE-STRUCTURE.md), [07](./07-SEO-AND-LOCAL.md) |
| New colours/fonts | `styles.css`, [03](./03-BRAND-IDENTITY.md) |
| New asset paths | [12](./12-ASSETS-AND-PHOTOS.md) |
| Deployment/domain | [07](./07-SEO-AND-LOCAL.md), [11](./11-DEPLOYMENT.md) |

## Related

- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
