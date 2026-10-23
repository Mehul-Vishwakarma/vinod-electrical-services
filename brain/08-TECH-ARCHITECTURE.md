# 08 — Technical architecture

All technical statements below were checked against the repository on 2026-10-23. Re-check after code changes.

## Stack

- **Plain static HTML, CSS, and vanilla JavaScript.** No framework, no bundler, no build step, no package manager, no `package.json`.
- **No backend, database, API, authentication, or server-side code.**
- **No automated tests.** Verification is manual ([10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)).
- External services at runtime: Google Fonts, WhatsApp (`wa.me`), optional FormSubmit endpoint, optional Instagram link.
- Live host: Vercel; the configuration is static and portable to any host ([11-DEPLOYMENT.md](./11-DEPLOYMENT.md)).

## Directory layout

```text
vkv-electrical services/
├── index.html              # Single page, all markup and bilingual copy
├── styles.css              # All styling, responsive rules, brand tokens
├── script.js               # Config wiring, language toggle, nav, form, WhatsApp, reveals
├── config.js               # Public runtime contact configuration
├── vercel.json             # Vercel security headers and internal-doc noindex
├── _headers                # Portable static-host security headers
├── robots.txt              # Crawl rules and sitemap URL
├── sitemap.xml             # Single-page sitemap
├── README.md               # Short project overview
├── README-HI-EN.md         # Original bilingual setup/launch guide
├── AGENTS.md               # Instructions for coding agents
├── brain/                  # This knowledge base
└── assets/
    ├── og-image.png        # 1200×630 social preview card
    └── projects/
        └── README.txt      # Photo instructions; no project photos present yet
```

`assets/logo.png` is expected by the code but **does not exist** yet; the inline monogram remains. `assets/projects/hero-project.jpg` is no longer referenced by the current design ([12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)).

## Load order

1. Google Fonts preconnect + stylesheet, then `styles.css` in `<head>`.
2. Body markup.
3. `config.js` — defines `window.VKV_CONFIG`; deferred at the end of `<body>`.
4. `script.js` — reads the config and wires the page; deferred after `config.js`, so execution order is preserved.

`script.js` uses `window.VKV_CONFIG || {}`, so a missing or broken config does not crash the page; contact actions simply stay hidden. Deferring avoids blocking HTML parsing.

## Configuration contract

`config.js` exports a single global object. See [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) for field semantics.

```js
window.VKV_CONFIG = {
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
3. **Contact wiring** — `setLink()` shows/hides buttons; rows and groups hide when neither action is valid. Generated WhatsApp links get `rel="noopener noreferrer"`.
4. **Hero direct actions** — `#heroCall` / `#heroWhatsApp` use the electrician numbers; `#heroDirect` stays hidden unless at least one is valid.
5. **Optional methods** — email and Instagram are shown only for valid patterns.
6. **Service area** — replaces every `[data-service-area]` and mirrors the value into `data-hi`/`data-en` so the language pass does not overwrite it.
7. **Mobile bar** — prefers coordinator number, then electrician.
8. **Mobile navigation** — toggle, close on link click, `Escape`, outside click, resize above 900px, `aria-expanded`.
9. **Logo probe** — loads `assets/logo.png`; on success replaces `.brand-mark` contents and the favicon.
10. **Form validation** — required fields, Indian mobile pattern, inline errors, focus management.
11. **WhatsApp message** — builds a localized multi-line message and opens `wa.me` with encoded text.
12. **Optional email** — native POST to FormSubmit when configured.
13. **Language toggle** — runs `applyLanguage("en")` on load (English default), swaps `[data-hi][data-en]` via `innerHTML`, and updates `<html lang>`, ARIA labels, and notices.
14. **Progressive reveals** — `IntersectionObserver` on `[data-reveal]`; only below-fold sections are hidden first, reduced motion is skipped, and a 5-second fallback reveals everything.
15. **Footer year** — current year at runtime.

## CSS architecture (`styles.css`)

- CSS custom properties in `:root` for the palette, width, and tokens.
- Mobile-first base. The original `max-width: 980px` / `700px` rules remain, with an additive layer using `900px` (nav/menu), `700px` (single-column layouts), `420px`, and `380px` compact adjustments.
- Google Fonts are loaded via preconnect + `<link>` in `index.html`, not CSS `@import`.
- `prefers-reduced-motion` disables transitions, smooth scroll, and reveal animation; `@media print` simplifies the page.
- A "component additions" block at the end holds the newer tokens, hero direct actions, service-card polish, area card, footer, contact readability, and progressive reveals.
- `body.has-bar` adds bottom padding on mobile when the contact bar is visible.

## Local development

Use a local HTTP server rather than opening the file directly, so relative asset probing and fonts behave like production.

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

Alternatives: VS Code Live Server, or any static file server. `file://` mostly works but is not representative.

Before changing contact behaviour, set test values in `config.js`, run the server, and test on a narrow viewport and a real phone.

## Implementation notes and known technical issues

- **`config.js` is tracked and served live** (HTTP `200`, all values empty). Keep it tracked so contact configuration ships.
- **Missing assets cause 404s:** `assets/logo.png` and `assets/projects/project-01..03.jpg` are absent. The UI degrades gracefully (inline monogram, placeholder panels), but the network panel will show failed requests.
- **The optional email path is untested** and shares the WhatsApp setup notice on an invalid submit; see [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md).
- **`innerHTML` is used for language switching.** Safe today because only static `data-*` copy is injected. Never put user input or remote content into those attributes.
- **No cache busting/versioning.** Static hosts may cache `styles.css`/`script.js`; use a hard refresh or invalidate the deployment after changes. A stale CSS cache caused a false mobile-menu failure during headless testing; disabling cache confirmed the rule was correct.
- **Security headers and CSP are in `vercel.json` and `_headers`** and were `VERIFIED` live on 2026-10-23; see [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md).
- **No service worker/PWA, no offline support.**
- **JavaScript is required for mobile navigation and contact actions.** Without JS the page still displays English content and desktop anchors work, but the hamburger, Hindi toggle, config-gated actions, and form do nothing. Reveals are not applied without JS, so content stays visible.
- **No dedicated tests or lint config.** `node --check script.js` and `node --check config.js` catch syntax errors; use the temporary static verifier for anchors/bilingual/local references.

## Change impact map

| Change | Also update |
|---|---|
| Contact fields or routing | `config.js`, [05](./05-CONTACT-AND-LEADS.md), [10](./10-TESTING-CHECKLIST.md), [14](./14-TASKS-AND-PROGRESS.md) |
| New visible copy | `index.html` + `script.js` if dynamic, [06](./06-CONTENT-HI-EN.md) |
| New section/anchor | `index.html`, nav links, [04](./04-WEBSITE-STRUCTURE.md) |
| New colours/fonts | `styles.css`, [03](./03-BRAND-IDENTITY.md) |
| New asset paths | [12](./12-ASSETS-AND-PHOTOS.md) |
| Deployment/domain | [07](./07-SEO-AND-LOCAL.md), [11](./11-DEPLOYMENT.md) |

## Related

- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
