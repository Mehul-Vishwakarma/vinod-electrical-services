# START HERE — Vinod Electrical Services knowledge base

**Read this file before any significant coding, content, or deployment work.** It is the entry point to the project's persistent knowledge base ("the brain"). It is intentionally short.

Last reviewed: 2026-10-26

## What this project is

A six-page, English-first lead-generation website for **Vinod Electrical Services**, the electrical business of **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**. It is a **React 18 + TypeScript + Vite** single-page app: routes `/`, `/services`, `/about`, `/area`, `/faq`, `/contact` (the old `*.html` URLs are aliases). English is the default; Hindi is available through a toggle, and a first-visit popup on the home page stores the visitor's choice. The site has no backend, database, or e-commerce. Its job is to help a visitor call, WhatsApp, or send an enquiry.

Current reality: the site is **LIVE** at `https://vinod-electrical-services.vercel.app/` and auto-deploys from `main`. The live build is the React/Vite app with the owner-supplied contact number, "16 Years of Experience" highlight, first-visit language popup, service-area section, hero direct actions, per-route metadata, six-URL sitemap and the real logo at `public/assets/logo.png`. Still open: the **real-phone pass** (contact links, popup on a phone, one complete WhatsApp enquiry) and the published landmark is unverified. Do not describe the site as launch-complete or end-to-end verified until those pass.

## Source-of-truth order

When documents disagree, use this order for **intent**, and treat code as evidence of **current implementation**:

1. **Owner-confirmed facts and decisions in this brain** — labelled `CONFIRMED`. This is what the site should be.
2. **Verified code and live behaviour** — `src/` (pages, components, contexts), `src/config.ts`, `public/config.js`, `public/sitemap.xml`. This is what the site currently does. If it conflicts with a confirmed fact, treat the code as a bug or an open task, not as permission to rewrite the requirement.
3. **This brain's requirements and proposals** — labelled `PROPOSED` or `PENDING`.
4. **`README-HI-EN.md`** — setup and deployment guide. Useful, but older than code changes; verify before relying on it.
5. **`README.md`** — short project overview for humans.

`public/config.js` is the runtime source of truth for contact values; keep `src/config.ts` defaults in sync. Do not duplicate numbers elsewhere — derive display text from `config`.

Never turn an assumption into a fact. Never invent phone numbers, addresses, prices, reviews, certificates, hours, staff, or URLs. If two documents conflict, write a `CONFLICT` note in [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md) and ask the owner; do not silently pick one.

## Status labels

| Label | Meaning |
|---|---|
| `CONFIRMED` | Explicitly established by the owner/brief. Safe to build on. |
| `PROPOSED` | A recommendation not yet approved. Do not present as decided. |
| `PENDING` | Required information, asset, or action is missing. |
| `VERIFIED` | Checked in this repository and/or tested. State what was checked and when. |

`IMPLEMENTED` may be used for code that exists but has not been tested end-to-end or approved.

## Document map — where to look

| If the task is about… | Read |
|---|---|
| Business facts, services, unknowns | [01-BUSINESS-PROFILE.md](./01-BUSINESS-PROFILE.md) |
| Why the site exists, scope, non-goals | [02-GOALS-AND-SCOPE.md](./02-GOALS-AND-SCOPE.md) |
| Logo, colours, fonts, tone | [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md) |
| Sections, navigation, user journey | [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md) |
| Phone/WhatsApp, form, enquiry flow | [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) |
| Hindi/English copy | [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md) |
| Title, meta, local SEO, schema | [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md) |
| Files, config, how to run, code notes | [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md) |
| Privacy, public repo, secrets | [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md) |
| What to test before launch | [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md) |
| GitHub, Vercel (or alternative static host), go-live | [11-DEPLOYMENT.md](./11-DEPLOYMENT.md) |
| Logo, favicon, photos, alt text | [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md) |
| Why a decision was made | [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md) |
| What is done, blocked, next | [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md) |

Also read [`../README.md`](../README.md) for a human-facing overview and [`../README-HI-EN.md`](../README-HI-EN.md) for the original setup guide.

## Rules for updating the brain

1. **Update the owning document**, not every document. Link instead of duplicating.
2. When a decision changes, update the owning document **and** add an entry to [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md).
3. When code changes behaviour, update the affected brain file(s) in the same work session.
4. Update [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md) only at meaningful milestones, and never mark something complete without a test result or direct verification.
5. Keep `public/config.js` as the single runtime source of contact values (`src/config.ts` mirrors the defaults). Do not hard-code numbers in components, HTML or docs.
6. Never put passwords, tokens, API keys, private customer data, or full personal contact details in this brain or in Git.
7. Record unknown values as `PENDING`, not as plausible placeholders.
8. Keep the master short. Detailed tables belong in the specific document.

## Task routing (quick)

- **Adding a service or changing service copy** → [01](./01-BUSINESS-PROFILE.md), [06](./06-CONTENT-HI-EN.md), [04](./04-WEBSITE-STRUCTURE.md), [14](./14-TASKS-AND-PROGRESS.md)
- **Editing contact numbers or coordinator** → [05](./05-CONTACT-AND-LEADS.md), `config.js`, [10](./10-TESTING-CHECKLIST.md), [14](./14-TASKS-AND-PROGRESS.md)
- **Changing colours, fonts, logo** → [03](./03-BRAND-IDENTITY.md), [12](./12-ASSETS-AND-PHOTOS.md)
- **SEO / domain / schema** → [07](./07-SEO-AND-LOCAL.md), [11](./11-DEPLOYMENT.md)
- **Going live** → [09](./09-SECURITY-AND-PRIVACY.md), [10](./10-TESTING-CHECKLIST.md), [11](./11-DEPLOYMENT.md)
- **Adding photos** → [12](./12-ASSETS-AND-PHOTOS.md), then test with [10](./10-TESTING-CHECKLIST.md)

## Non-negotiable product rules

- English is the default language; Hindi is the alternate view on the same page.
- The enquiry form prepares a WhatsApp message for the **enquiry coordinator**; the visitor must press **Send** in WhatsApp.
- The website does **not** save enquiries, send email silently, or confirm bookings. Never claim that it does.
- Unconfigured contact actions stay hidden or show an honest setup message.
- Placeholder panels are not proof of completed work. Only real, permission-cleared photos may be labelled as completed work.
- Do not add fake testimonials, ratings, sample customers or seeded demo bookings. The `/admin` schedule book is device-local, not a server database.
- `public/config.js` is public client-side code. No secrets belong there.
