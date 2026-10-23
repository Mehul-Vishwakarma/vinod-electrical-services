# Vinod Electrical Services — website

A static, mobile-first website for **Vinod Electrical Services**, the electrical business of **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**. English is the default language, with a Hindi toggle and a first-visit language popup on the home page. The site is built for enquiries, not e-commerce.

**Stack:** plain HTML, CSS, and JavaScript. No framework, build step, backend, or database. The site has six pages that repeat the shared header, footer, and scripts by hand.

## Status

The six-page site is implemented with the owner-supplied contact number configured, but it is **not end-to-end tested or deployed**.

- The owner-supplied electrician/enquiry number is set in `config.js` (no separate coordinator; the owner receives all enquiries); email and Instagram stay empty and their buttons stay hidden.
- `config.js` is tracked in Git.
- Contact links and the form still need one real-phone test with a complete WhatsApp enquiry.
- The owner's circular logo is in place at `assets/logo.png` (320×320 PNG, auto-loads in the header/footer/favicon).
- The projects/photos section has been removed, so no project photos are requested.
- A live Vercel deployment exists at `https://vinod-electrical-services.vercel.app/`, but it serves an older release; the six-page upgrade is **not deployed**. The owner has placed a deployment hold, and no custom domain is recorded.

Do not describe the site as live or launch-ready until the checks in `brain/10-TESTING-CHECKLIST.md` pass.

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Hero with the "16 Years of Experience" badge, trust strip, CTA band, services overview |
| Services | `services.html` | Page intro and the four service cards |
| About | `about.html` | Page intro and the "How It Works" process |
| Service Area | `area.html` | Page intro and the Shahdol/directions section |
| FAQ | `faq.html` | Page intro, six FAQs, and the `FAQPage` JSON-LD |
| Contact | `contact.html` | Page intro, contact cards, and the enquiry form |

## Language behaviour

English is always the default. On a first visit to the home page, a popup offers **English**, **हिंदी**, or **Skip (English)**. The choice is stored in `localStorage` under `vkv-lang`, so it persists across all six pages. You can also force it with `?lang=hi` or `?lang=en`. Escape or clicking the backdrop skips to English. The header toggle shows `हि` while English is active and remembers the new choice.

## Run locally

```powershell
python -m http.server 8000
# open http://localhost:8000/ (the site root)
```

You can also use VS Code Live Server. Navigate between the six pages from the header or footer. Opening `index.html` directly works for a quick look but is not representative.

## Configure

Edit `config.js` only. Use digits-only numbers in `91XXXXXXXXXX` format. Key fields:

- `electricianPhone`, `electricianWhatsApp`
- `coordinatorDisplayName`, `coordinatorPhone`, `coordinatorWhatsApp` (the form target)
- optional `businessEmail`, `instagramUrl`, `serviceArea`, `emailFormEndpoint`

Never put secrets in `config.js`; it is public.

## Project knowledge base

Start with [`brain/00-START-HERE.md`](brain/00-START-HERE.md). It maps every document so a future session can understand the business, requirements, design, implementation, and open questions without re-asking.

Key entry points:

- [Business profile](brain/01-BUSINESS-PROFILE.md)
- [Goals and scope](brain/02-GOALS-AND-SCOPE.md)
- [Contact and leads](brain/05-CONTACT-AND-LEADS.md)
- [Technical architecture](brain/08-TECH-ARCHITECTURE.md)
- [Testing checklist](brain/10-TESTING-CHECKLIST.md)
- [Deployment](brain/11-DEPLOYMENT.md)
- [Tasks and progress](brain/14-TASKS-AND-PROGRESS.md)

The original bilingual setup guide is [`README-HI-EN.md`](README-HI-EN.md). It contains the detailed FormSubmit/Cloudflare notes; verify them against current code before relying on them.

## Files

```text
index.html        home page: hero, experience badge, trust strip, CTA band, services overview
services.html     services page
about.html        "How It Works" process page
area.html         service-area page
faq.html          FAQ page and FAQPage JSON-LD
contact.html      contact/enquiry page
styles.css        all styling, responsive rules, and view transitions
script.js         language popup/toggle, navigation, form, contact wiring
config.js         public contact configuration
sitemap.xml       six page URLs
assets/           social share image and the site logo
brain/            persistent project knowledge base
```

There is no templating: the header, contact bar, footer, and script tags are duplicated in all six HTML files. Apply shared-markup changes to every page.

## Honesty rules

- No invented phone numbers, addresses, prices, reviews, hours, certifications, or completed-work claims. "16 Years of Experience" is the only experience claim, and it is owner-confirmed.
- The form prepares a WhatsApp message; the visitor must press Send. The website does not store the enquiry or send email silently.
- Placeholders are not proof of completed work. The projects/photos section was removed; do not present the inline logo badge or any stock image as real completed work.

## Ownership

No license is declared. Do not reuse the business name, site copy, or photographs without the owner's permission.
